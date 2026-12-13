# grid each LiDAR tile to 1 m cells in EPSG:6551 metres: ground (lowest class-2 point) and surface (highest point), heights in metres
import laspy, numpy as np, glob, os, sys
FT=0.3048006096012192
os.makedirs('/home/claude/gisdata/work/tiles',exist_ok=True)
for f in sorted(glob.glob('/home/claude/gisdata/lidar/*.laz')):
    t=os.path.basename(f)[:-4]; out=f'/home/claude/gisdata/work/tiles/{t}.npz'
    if os.path.exists(out): continue
    if t in open('/home/claude/gisdata/work/partial.txt').read().split(): continue
    with open(f,'rb') as q:
        if q.read(4)!=b'LASF': continue
    try: L=laspy.read(f)
    except Exception as e: print('skip',t,e); continue
    x=np.asarray(L.x)*FT; y=np.asarray(L.y)*FT; z=np.asarray(L.z)*FT; c=np.asarray(L.classification)
    keep=(c!=7)&(c!=18)
    x,y,z,c=x[keep],y[keep],z[keep],c[keep]
    x0=np.floor(x.min()); y0=np.floor(y.min()); W=int(np.ceil(x.max()-x0))+1; H=int(np.ceil(y.max()-y0))+1
    i=((y-y0).astype(int))*W+((x-x0).astype(int))
    dsm=np.full(W*H,-1e9); np.maximum.at(dsm,i,z)
    g=c==2; gr=np.full(W*H,1e9); np.minimum.at(gr,i[g],z[g])
    np.savez_compressed(out,x0=x0,y0=y0,W=W,H=H,dsm=dsm.reshape(H,W).astype(np.float32),gr=gr.reshape(H,W).astype(np.float32))
    print('gridded',t,W,H)
