# find the similarity transform from game (x, z) to LiDAR metres (EPSG:6551): scale, rotation, shift
import sys, json, numpy as np, cv2
sys.path.insert(0,'/home/claude/gisdata/work'); from mosaic import mosaic
G=json.load(open('/tmp/claude-0/-home-claude/1f29c3f8-51d2-565d-9d6b-9eb8ea446e7c/scratchpad/gdump.json'))
def game_mask_polys():
    return [np.array(u['p'],float) for u in G['U'] if len(u['p'])>=3]
def template(polys,s,th):
    c,sn=np.cos(th),np.sin(th)
    P=[]
    for p in polys:
        x=p[:,0]; y=-p[:,1]
        P.append(np.stack([s*(c*x-sn*y), s*(sn*x+c*y)],1))
    a=np.concatenate(P); mn=a.min(0); mx=a.max(0)
    W=int(mx[0]-mn[0])+3; H=int(mx[1]-mn[1])+3
    img=np.zeros((H,W),np.uint8)
    for q in P: cv2.fillPoly(img,[np.round(q-mn).astype(np.int32)],1)
    return img,mn
def fit(M,scales,thetas,verbose=1,ds=2):
    from scipy.signal import fftconvolve
    L=M['bm'].astype(np.float32)
    if ds>1: L=cv2.resize(L,(L.shape[1]//ds,L.shape[0]//ds),interpolation=cv2.INTER_AREA)
    ones=np.ones_like(L); nL=L.sum()
    polys=game_mask_polys(); best=None
    for s in scales:
        for th in thetas:
            T,mn=template(polys,s/ds,th); T=T.astype(np.float32)
            # full cross-correlation: C[shift] = sum L*T, Cnt = template pixels landing inside the LiDAR area
            Tf=T[::-1,::-1]
            C=fftconvolve(L,Tf,mode='full'); Cnt=fftconvolve(ones,Tf,mode='full')
            sc=C/np.sqrt(np.maximum(Cnt,0.25*T.sum())*nL)
            k=np.unravel_index(np.argmax(sc),sc.shape); v=sc[k]
            # shift: template origin lands at (k[1]-T.shape[1]+1, k[0]-T.shape[0]+1) in L pixels
            off=((k[1]-T.shape[1]+1)*ds,(k[0]-T.shape[0]+1)*ds)
            if best is None or v>best[0]: best=(v,s,th,off,mn*ds)
            if verbose>1: print(f'{s:.3f} {np.degrees(th):6.2f} {v:.4f}')
    v,s,th,off,mn=best
    tx=off[0]-mn[0]; ty=off[1]-mn[1]
    return dict(score=float(v),s=float(s),th=float(th),tx=float(tx),ty=float(ty),X0=M['X0'],Y0=M['Y0'])
def g2px(F,x,z):
    c,sn=np.cos(F['th']),np.sin(F['th']); y=-np.asarray(z,float); x=np.asarray(x,float)
    return F['s']*(c*x-sn*y)+F['tx'], F['s']*(sn*x+c*y)+F['ty']
if __name__=='__main__':
    M=mosaic()
    F=fit(M,np.arange(0.6,1.61,0.05),np.radians(np.arange(-12,12.1,2)))
    print('coarse',F)
    F=fit(M,np.arange(F['s']-0.05,F['s']+0.051,0.01),np.radians(np.arange(np.degrees(F['th'])-2,np.degrees(F['th'])+2.01,0.25)),ds=1)
    print('fine',F)
    json.dump(F,open('fit.json','w'))
