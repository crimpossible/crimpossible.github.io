# The pictures the game loads, squeezed, with small ones to start from. fig.webp, mop.webp and their small ones come from tex_kit.py
import cv2, os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../gym/files/'); O = '/tmp/crimpossible-art/out/'
rd = lambda f: cv2.imread(O + f, -1); w = lambda f, a, q: (cv2.imwrite(F + f, a, [cv2.IMWRITE_WEBP_QUALITY, q]), print(f, os.path.getsize(F + f)))
w('fig_n.webp', rd('c_fig_n.webp'), 80); w('wall.webp', rd('b_wall.webp'), 62); w('hall.webp', rd('b_hall.webp'), 58); w('folk.webp', rd('b_folk.webp'), 72); w('wall_s.webp', cv2.resize(rd('b_wall.webp'), (256, 256), interpolation=cv2.INTER_AREA), 50)
