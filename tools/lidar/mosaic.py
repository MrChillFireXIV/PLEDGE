# mosaic the gridded tiles into one 1 m raster (EPSG:6551 metres), fill ground holes, nDSM, building mask
import numpy as np, glob
def mosaic():
    T=[np.load(f) for f in sorted(glob.glob('/home/claude/gisdata/work/tiles/*.npz'))]
    X0=min(float(t['x0']) for t in T); Y0=min(float(t['y0']) for t in T)
    X1=max(float(t['x0'])+int(t['W']) for t in T); Y1=max(float(t['y0'])+int(t['H']) for t in T)
    W=int(X1-X0); H=int(Y1-Y0)
    dsm=np.full((H,W),-1e9,np.float32); gr=np.full((H,W),1e9,np.float32)
    for t in T:
        ox=int(float(t['x0'])-X0); oy=int(float(t['y0'])-Y0); h,w=t['dsm'].shape
        np.maximum(dsm[oy:oy+h,ox:ox+w],t['dsm'],out=dsm[oy:oy+h,ox:ox+w])
        np.minimum(gr[oy:oy+h,ox:ox+w],t['gr'],out=gr[oy:oy+h,ox:ox+w])
    have=dsm>-1e8
    # fill ground holes (under buildings) by repeated neighbour averaging of known ground
    g=np.where(gr<1e8,gr,np.nan)
    from scipy import ndimage
    known=~np.isnan(g)
    if known.any():
        idx=ndimage.distance_transform_edt(~known,return_distances=False,return_indices=True)
        gf=g[tuple(idx)]
        gf=ndimage.uniform_filter(gf,9)  # soften the nearest-neighbour steps
        gf=np.where(known,g,gf)
    else: gf=np.zeros_like(dsm)
    dsm=np.where(have,dsm,gf)
    ndsm=dsm-gf
    # buildings: tall and smooth (trees are tall but rough)
    # buildings: tall, and the laser never reaches the ground through them (it does through tree canopies)
    gfrac=ndimage.uniform_filter(known.astype(np.float32),5)
    bm=(ndsm>2.5)&(gfrac<0.04)&have
    bm=ndimage.binary_opening(bm,iterations=2)
    bm=ndimage.binary_dilation(bm,iterations=3)&(ndsm>2.5)  # grow back to the walls (the ground test eats the edges)
    return dict(X0=X0,Y0=Y0,W=W,H=H,dsm=dsm,gr=gf,ndsm=ndsm,bm=bm,have=have)
