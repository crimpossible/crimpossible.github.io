# pack.py in.bin out.bin : the same model at about half the size. Each number is stored as the step from the one before, bytes sorted by kind, then gzipped. drafts/src/rig.js opens it
import sys, struct, json, gzip, numpy as np
b = open(sys.argv[1], 'rb').read(); n = struct.unpack_from('<I', b, 4)[0]; h = json.loads(b[8:8 + n]); S = 16 if 'names' in h else 24; h['S'] = S; o = 8 + n
q = np.frombuffer(b, '<i2', h['v'] * S // 2, o).reshape(-1, S // 2); ix = np.frombuffer(b, '<i2', offset=o + h['v'] * S); h['i'] = len(ix); step = lambda a: np.diff(a, prepend=np.int16(0)).astype('<i2'); by = lambda a: np.frombuffer(a.tobytes(), np.uint8).reshape(-1, 2).T.tobytes()
j = json.dumps(h, separators=(',', ':')).encode(); z = gzip.compress(struct.pack('<I', len(j)) + j + b''.join(by(step(q[:, k])) for k in range(S // 2)) + by(step(ix)), 9, mtime=0); open(sys.argv[2], 'wb').write(z); print(sys.argv[2], len(b), '->', len(z))
