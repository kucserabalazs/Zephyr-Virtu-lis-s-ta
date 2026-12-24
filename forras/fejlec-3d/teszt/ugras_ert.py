import sys, pickle, numpy as np, cv2
z = pickle.load(open(sys.argv[1], 'rb')); D = z['D'].astype(np.float32); ta = z['ta']; B = 24; ki = []
for i in range(2, len(D) - 2):
    e = np.maximum.reduce([cv2.dilate(D[i + j], np.ones((5, 5))) for j in (-2, -1, 1, 2)])
    s = np.where(D[i] > 9, D[i] - 2.2 * e, 0); m = s.max()
    if m > 6: y, x = np.unravel_index(s.argmax(), s.shape); ki.append((round(ta + (i + 2) / 30, 2), round(float(m), 1), int(x * B + B / 2), int(y * B + B / 2)))
print(len(ki)); print(ki[:90])
if len(sys.argv) > 2:      # python3 ugras_ert.py x.pkl ido:x:y[,...] ki.jpg  -> a kérdéses hely 5 egymás utáni kockája
    R = []
    for q in sys.argv[2].split(','):
        t, x, y = q.split(':'); k = round((float(t) - ta) * 30) - 1; x, y = int(float(x)), int(float(y)); th = []
        for j in range(-3, 4):
            im = cv2.imdecode(np.frombuffer(z['J'][min(len(z['J']) - 1, max(0, k + j))], np.uint8), 1); H, W = im.shape[:2]; x0, y0 = min(max(0, x - 80), W - 160), min(max(0, y - 50), H - 100); c = cv2.resize(im[y0:y0 + 100, x0:x0 + 160], None, fx=1.7, fy=1.7, interpolation=cv2.INTER_CUBIC); cv2.putText(c, '%.2f' % (ta + (k + j + 1) / 30), (4, 16), cv2.FONT_HERSHEY_SIMPLEX, .5, (0, 255, 255) if j else (0, 0, 255), 1); th.append(cv2.copyMakeBorder(c, 0, 2, 0, 2, cv2.BORDER_CONSTANT))
        R.append(np.hstack(th))
    cv2.imwrite(sys.argv[3], np.vstack(R), [1, 90])
