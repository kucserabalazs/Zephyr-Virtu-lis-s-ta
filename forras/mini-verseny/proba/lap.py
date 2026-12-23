import cv2, sys, glob, numpy as np
ki, osz, *f = sys.argv[1:]; osz = int(osz); I = [cv2.imread(x) for x in f]; h = max(i.shape[0] for i in I); w = max(i.shape[1] for i in I)
I = [cv2.copyMakeBorder(i, 0, h - i.shape[0], 0, w - i.shape[1], cv2.BORDER_CONSTANT) for i in I]
while len(I) % osz: I.append(np.zeros_like(I[0]))
cv2.imwrite(ki, np.vstack([np.hstack(I[k:k+osz]) for k in range(0, len(I), osz)]), [1, 88])
