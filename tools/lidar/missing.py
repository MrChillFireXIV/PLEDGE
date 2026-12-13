# real buildings (LiDAR) inside the map that no kept game building covers -> UCD.B-style entries in game coordinates
import sys,json,numpy as np,cv2
sys.path.insert(0,'.')
from mosaic import mosaic; from fit import g2px,G
from scipy import ndimage
FICT={'kto','dlp','tz','opd','asr','kan','lxa','gwz','diner','pawn','police','anchor','hank','herald','pdt','tchi','pkp','pka','sae','ksig','kkg','tri','tpa','sam','chio','stau','phimu','kd','atht','btp','dtd','psr'}
M=mosaic(); F=json.load(open('fit.json')); H,W=M['bm'].shape; bm=M['bm']; nd=M['ndsm']
gm=np.zeros((H,W),np.uint8)
def fill(p,img,v=1):
    x,y=g2px(F,p[:,0],p[:,1]); cv2.fillPoly(img,[np.round(np.stack([x,y],1)).astype(np.int32)],v)
for u in G['U']:
    if len(u['p'])>=3: fill(np.array(u['p'],float),gm)
for b in G['B']:
    if b['id'] not in FICT and len(b['p'])>=3: fill(np.array(b['p'],float),gm)
gm=ndimage.binary_dilation(gm.astype(bool),iterations=2)
em=np.zeros((H,W),np.uint8); fill(np.array([[2,2],[738,2],[738,718],[2,718]],float),em)
# inverse transform: mosaic px -> game
c,s_=np.cos(F['th']),np.sin(F['th']); S=F['s']
def px2g(px,py):
    X=(np.asarray(px)-F['tx'])/S; Y=(np.asarray(py)-F['ty'])/S
    x=c*X+s_*Y; y=-s_*X+c*Y; return x,-y
lab,n=ndimage.label(bm&em.astype(bool))
out=[]
for i in range(1,n+1):
    ci=lab==i; a=ci.sum()
    if a<150: continue
    if (ci&gm).sum()>0.25*a: continue
    # split away parts under kept buildings
    ci=ci&~gm
    if ci.sum()<150: continue
    cs,_=cv2.findContours(ci.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    cnt=max(cs,key=cv2.contourArea)
    ap=cv2.approxPolyDP(cnt,1.2,True)[:,0,:].astype(float)
    if len(ap)<3: continue
    gx,gz=px2g(ap[:,0],ap[:,1]); poly=np.stack([gx,gz],1)
    er=ndimage.binary_erosion(ci,iterations=1)
    h=float(np.percentile(nd[er if er.sum()>10 else ci],75))
    if h<2.6: continue
    # polygon winding: keep as-is; area in game units
    A=0.5*abs(np.dot(poly[:,0],np.roll(poly[:,1],1))-np.dot(poly[:,1],np.roll(poly[:,0],1)))
    rect=cv2.minAreaRect(poly.astype(np.float32))
    cx,cz=poly.mean(0)
    # front: the longest edge, its outward normal
    best=None
    for k in range(len(poly)):
        p0=poly[k]; p1=poly[(k+1)%len(poly)]; L=np.hypot(*(p1-p0))
        if best is None or L>best[0]: best=(L,p0,p1)
    L,p0,p1=best; mid=(p0+p1)/2; nrm=np.array([p1[1]-p0[1],-(p1[0]-p0[0])])/max(L,1e-6)
    if np.dot(mid+nrm-[cx,cz],nrm)<np.dot(mid-[cx,cz],nrm): nrm=-nrm
    if np.dot(mid-[cx,cz],nrm)<0: nrm=-nrm
    out.append(dict(n='',s='brick' if h>9 else 'siding',h=round(h,1),r='flat',k='',f=None,po=0,
        p=[[round(float(v),2) for v in poly.ravel()]],ho=[],rect=[round(float(rect[0][0]),2),round(float(rect[0][1]),2),round(float(rect[1][0]),2),round(float(rect[1][1]),2),round(float(rect[2]),1)],
        rn=0.7,c=[round(float(cx),2),round(float(cz),2)],fp=[round(float(mid[0]),2),round(float(mid[1]),2)],fn=[round(float(nrm[0]),3),round(float(nrm[1]),3)],sg=0,a=int(A),t='no',u=0,tour=1))
json.dump(out,open('missing_bld.json','w'))
print(len(out),'buildings, total game-unit area',sum(o['a'] for o in out))
xs=[o['c'] for o in out]; print('x<141:',sum(1 for c in xs if c[0]<141),'south z>540:',sum(1 for c in xs if c[1]>540))
