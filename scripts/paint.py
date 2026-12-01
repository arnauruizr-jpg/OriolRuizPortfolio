import cv2, numpy as np, sys
def paint(src, dst, size=6, dyn=5):
    im = cv2.imread(src); im = cv2.resize(im,(2000,1250),interpolation=cv2.INTER_CUBIC)
    o = cv2.xphoto.oilPainting(im, size, dyn)
    o = cv2.edgePreservingFilter(o, flags=1, sigma_s=40, sigma_r=0.25)
    # painterly canvas texture + saturation + slight contrast
    hsv = cv2.cvtColor(o, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[...,1]*=1.12; hsv[...,1]=np.clip(hsv[...,1],0,255)
    o = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    rng=np.random.default_rng(1); n=cv2.GaussianBlur(rng.normal(0,1,o.shape[:2]).astype(np.float32),(0,0),1.6)
    o = np.clip(o.astype(np.float32)*(1+0.035*n[...,None]),0,255).astype(np.uint8)
    # outline accent from original edges
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY); e=cv2.Canny(cv2.GaussianBlur(g,(0,0),1.6),40,110); e=cv2.GaussianBlur(e,(0,0),0.8)
    o=(o.astype(np.float32)*(1-0.22*(e[...,None]/255))).astype(np.uint8)
    cv2.imwrite(dst,o,[cv2.IMWRITE_JPEG_QUALITY,92])
paint(sys.argv[1],sys.argv[2])
