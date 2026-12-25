import cv2, os, sys
F='/home/user/crimpossible.github.io/drafts/files/'; O='/tmp/claude-0/s/264281742879/scratchpad/work/out/'
rd=lambda f: cv2.imread(O+f,-1); w=lambda f,a,q: (cv2.imwrite(F+f,a,[cv2.IMWRITE_WEBP_QUALITY,q]), print(f, os.path.getsize(F+f)))
w('b_fig.webp',rd('b_fig.webp'),72); w('b_fig_n.webp',rd('c_fig_n.webp'),80); w('b_wall.webp',rd('b_wall.webp'),62); w('b_hall.webp',rd('b_hall.webp'),58); w('b_folk.webp',rd('b_folk.webp'),72)
r=lambda a,n: cv2.resize(a,(n,n),interpolation=cv2.INTER_AREA); w('s_fig.webp',r(rd('b_fig.webp'),512),60); w('s_wall.webp',r(rd('b_wall.webp'),256),50)
