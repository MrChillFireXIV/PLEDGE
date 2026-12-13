# measure the game campus against the LiDAR: per-building footprint overlap, roof height, offset; missing buildings; terrain
import sys, json, numpy as np, cv2
sys.path.insert(0,'/home/claude/gisdata/work')
from mosaic import mosaic
from fit import g2px, G
from scipy import ndimage
M=mosaic(); F=json.load(open('fit.json'))
bm=M['bm']; nd=M['ndsm']; have=M['have']; H,W=bm.shape
lab,nlab=ndimage.label(bm)
HG=np.array([[ord(ch)-48 for ch in row] for row in G['hg']],float)
# game buildings: real-data footprints (UCD) by name, with the height the game actually builds (B) when it has one
gb={}
for b in G['B']:
    if b['n']: gb[b['n']]=b
items=[]
seen=set()
for u in G['U']:
    if len(u['p'])<3: continue
    nm=u['n']; key=nm or ('#'+str(len(items)))
    h=gb[nm]['h'] if nm in gb and gb[nm].get('h') else u['h']
    items.append(dict(name=nm,p=np.array(u['p'],float),gh=h,src='map data'))
    seen.add(nm)
for b in G['B']:
    if b['n'] and b['n'] not in seen and len(b['p'])>=3:
        items.append(dict(name=b['n'],p=np.array(b['p'],float),gh=b['h'],src='game'))
used=np.zeros(nlab+1,bool)
rows=[]
for it in items:
    cx,cy=g2px(F,it['p'][:,0],it['p'][:,1])
    poly=np.stack([cx,cy],1)
    if poly[:,0].max()<0 or poly[:,1].max()<0 or poly[:,0].min()>=W or poly[:,1].min()>=H: continue
    m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.round(poly).astype(np.int32)],1); m=m.astype(bool)
    area=m.sum()
    if area<20: continue
    cov=have[m].mean()
    if cov<0.9: it['status']='outside LiDAR'; rows.append(it); continue
    win=ndimage.binary_dilation(m,iterations=4)
    real=bm&win
    inter=(m&real).sum(); uni=(m|real).sum()
    iou=inter/uni if uni else 0
    for i in np.unique(lab[m&bm]):
        if i>0: used[i]=True
    er=ndimage.binary_erosion(m,iterations=1)&bm
    lh=float(np.percentile(nd[er],75)) if er.sum()>10 else (float(np.percentile(nd[m&bm],75)) if (m&bm).sum()>10 else 0.0)
    gcy,gcx=np.argwhere(m).mean(0)
    off=float(np.hypot(*(np.argwhere(real).mean(0)-[gcy,gcx]))) if real.sum()>20 else None
    # the height the game actually builds there: the collision height grid inside the footprint (2 game units a cell)
    p=it['p']; hgm=np.zeros((len(HG),len(HG[0])),np.uint8)
    cv2.fillPoly(hgm,[np.round(p/2).astype(np.int32)],1)
    hv=HG[hgm.astype(bool)]; hv=hv[hv>0]
    rh=float(np.percentile(hv,90)) if hv.size else 0.0
    it.update(status='ok' if inter>0.2*area else 'no building in LiDAR',iou=float(iou),lh=lh,area=float(area),off=off,rh=rh)
    rows.append(it)
# LiDAR buildings no game footprint covers (bigger than 150 m^2)
gm=np.zeros((H,W),np.uint8)
for it in items:
    cx,cy=g2px(F,it['p'][:,0],it['p'][:,1]); cv2.fillPoly(gm,[np.round(np.stack([cx,cy],1)).astype(np.int32)],1)
# limit "missing" to the game's area
ext=np.array([[0,0],[G['WW'],0],[G['WW'],G['OD']],[0,G['OD']]],float); ex,ey=g2px(F,ext[:,0],ext[:,1])
em=np.zeros((H,W),np.uint8); cv2.fillPoly(em,[np.round(np.stack([ex,ey],1)).astype(np.int32)],1)
missing=[]
for i in range(1,nlab+1):
    ci=lab==i; a=ci.sum()
    if a<150: continue
    if (ci&em.astype(bool)).sum()<0.8*a: continue
    if (ci&gm.astype(bool)).sum()>0.25*a: continue
    cy,cx=np.argwhere(ci).mean(0); missing.append(dict(area=int(a),h=float(np.percentile(nd[ci],90)),px=[float(cx),float(cy)]))
# terrain: game ground vs LiDAR ground, both relative to their own campus average
T=np.array(G['T']); gz,gx=np.mgrid[0:T.shape[0],0:T.shape[1]]*4
px,py=g2px(F,gx.ravel(),gz.ravel()); ok=(px>=0)&(py>=0)&(px<W)&(py<H)
lg=M['gr'][py[ok].astype(int),px[ok].astype(int)]; gg=T.ravel()[ok]
d=(gg-gg.mean())-(lg-lg.mean())
terr=dict(n=int(ok.sum()),rmse=float(np.sqrt((d**2).mean())),relief_game=float(np.ptp(gg)),relief_real=float(np.percentile(lg,98)-np.percentile(lg,2)))
json.dump(dict(fit=F,rows=[{k:(v.tolist() if isinstance(v,np.ndarray) else v) for k,v in r.items()} for r in rows],missing=missing,terrain=terr),open('report.json','w'))
ok=[r for r in rows if r.get('status')=='ok']
print('buildings measured',len(ok),'outside',sum(r.get('status')=='outside LiDAR' for r in rows),'no lidar bldg',sum(r.get('status')=='no building in LiDAR' for r in rows))
print('median IoU',np.median([r['iou'] for r in ok]) if ok else None)
print('missing',len(missing),'terrain',terr)
