"""Vẽ cảnh theme Giáng sinh. Chạy: python cong-cu/ve-giang-sinh.py

Ghi đè hooks/giang-sinh/scene.ts và tranh-giang-sinh.svg, nên muốn đổi hình thì sửa ở đây.
Tọa độ theo ảnh mẫu 1200x675. C là màu (sáng, tối), T là các tầng lá, D là mép vùng tối của từng tầng.
"""
import math, random
from pathlib import Path
random.seed(12)
# lớp: (sáng, tối)
C=dict(sky=('#ecdfd0','#262a3d'),glow=('#f0dcd0','#313349'),far=('#ffffff','#7d86a6'),near=('#f8f5ef','#626b8c'),shade=('#b9c0d3','#454d6b'),
 g1=('#91b189','#5f8f78'),g2=('#5c9c84','#3f7a6b'),g3=('#418173','#2b5c55'),gs=('#4c8672','#2a5a50'),
 tr=('#5b4038','#4a332e'),trd=('#452f2a','#35241f'),st=('#f6a62d','#ffc255'),std=('#e2851f','#e99a35'),red=('#df5a2c','#d2552f'),redd=('#bd4420','#a33d22'),
 rib=('#f4dcae','#ecd09c'),ribd=('#dcb981','#c9a56c'),w=('#ffffff','#e9edf8'),hi=('#ffd9bd','#ffd9bd'),sprig=('#5c9c84','#7fb59d'))
LN=('#26332f','#10161c')
def css(m,p=''):
    return ''.join(f'{p}.{k}{{fill:{v[m]}}}' for k,v in C.items())+f'{p}.ln{{fill:none;stroke:{LN[m]};stroke-width:2;stroke-linejoin:round;stroke-linecap:round}}{p}.sp{{fill:none;stroke:{C["sprig"][m]};stroke-width:2;stroke-linecap:round}}{p}.bw{{stroke:{LN[m]};stroke-width:1.4;stroke-linejoin:round}}'
ANIM='.roi{animation:roi 40s linear infinite}@keyframes roi{to{transform:translateY(675px)}}@media (prefers-reduced-motion:reduce){.roi{animation:none}}'
f=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
P=lambda *a:' '.join(f(v) for v in a)
# tầng lá: đỉnh trái/phải, mút trái/phải, độ võng, số thùy
def tang(tl,tr,l,r,vong,n):
    ts=[0];
    for i in range(n): ts.append(ts[-1]+random.uniform(.8,1.25))
    ts=[t/ts[-1] for t in ts]
    pt=[(l[0]+(r[0]-l[0])*t, l[1]+(r[1]-l[1])*t+vong*(1-(2*t-1)**2)) for t in ts]
    d=f'M{P(*tl)}C{P(tl[0]-(tl[0]-l[0])*.28,tl[1]+(l[1]-tl[1])*.5,l[0]+(tl[0]-l[0])*.3,l[1]-(l[1]-tl[1])*.18,l[0],l[1]-6)}Q{P(l[0]-5,l[1]+3,*pt[0])}'
    for (x0,y0),(x1,y1) in zip(pt,pt[1:]):
        w=x1-x0; b=w*random.uniform(.30,.42)
        d+=f'C{P(x0+w*.12,y0+b,x1-w*.22,y1+b,x1,y1)}'
    d+=f'Q{P(r[0]+5,r[1]-3,r[0]-3,r[1]-9)}C{P(r[0]-(r[0]-tr[0])*.33,r[1]-(r[1]-tr[1])*.24,tr[0]+(r[0]-tr[0])*.3,tr[1]+(r[1]-tr[1])*.52,*tr)}Z'
    return d
T=[tang((909,137),(918,137),(838,250),(994,246),10,6),
   tang((868,240),(962,240),(811,317),(1016,311),10,6),
   tang((862,302),(974,302),(806,362),(1034,355),6,6),
   tang((838,345),(1000,345),(763,416),(1067,420),14,7),
   tang((820,412),(1016,412),(734,489),(1087,488),26,8)]
# mép vùng tối bên phải của từng tầng
D=[[(921,137),(925,180),(935,205),(938,228),(955,240),(948,275)],[(925,240),(940,262),(932,285),(945,300),(938,335)],[(965,300),(958,325),(975,340),(968,380)],[(955,345),(945,372),(965,392),(985,410),(975,450)],[(1000,410),(985,440),(1005,462),(1030,478),(1022,530)]]
def toi(p):
    d=f'M{P(*p[0])}'
    for (x0,y0),(x1,y1) in zip(p,p[1:]): d+=f'Q{P(x0+(9 if x1>x0 else -7),(y0+y1)/2,x1,y1)}'
    return d+f'L1110 {p[-1][1]}V{p[0][1]}Z'
def dom(ps): return ''.join(f'<circle class="w" cx="{f(x)}" cy="{f(y)}" r="{f(r)}"/>' for x,y,r in ps)
defs=''.join(f'<clipPath id="ct{i}"><path d="{d}"/></clipPath>' for i,d in enumerate(T))
la=''
for i in (4,3,2,1,0):
    a,b=('g2','g3') if i==4 else ('g1','g2')
    if i==3: b='g3'
    la+=f'<g id="tang-{i+1}"><path class="{a}" d="{T[i]}"/><g clip-path="url(#ct{i})"><path class="{b}" d="{toi(D[i])}"/>'
    if i: la+=f'<path class="{"g3" if i==4 else "gs"}" opacity=".6" transform="translate(5 9)" d="{T[i-1]}"/>'
    la+=f'</g><path class="ln" d="{T[i]}"/></g>'
def sao(cx,cy,R,r): return [(cx+(R if k%2==0 else r)*math.sin(k*math.pi/5),cy-(R if k%2==0 else r)*math.cos(k*math.pi/5)) for k in range(10)]
s=sao(913,118,22,10.5); poly=lambda p:'M'+'L'.join(P(*q) for q in p)+'Z'
sao_=f'<g id="sao"><path class="st" d="{poly(s)}"/>'+''.join(f'<path class="std" d="{poly([(913,118),s[k],s[k+1]])}"/>' for k in range(0,10,2))+f'<path class="ln" d="{poly(s)}"/></g>'
def cau(x,y,r): return f'<ellipse class="g3" cx="{x+5}" cy="{y+5}" rx="{r}" ry="{r}"/><path class="ln" d="M{x} {y-r}v-4"/><circle class="red" cx="{x}" cy="{y}" r="{r}"/><path class="redd" d="M{x+r*.5:.1f} {y-r*.87:.1f}A{r} {r} 0 0 1 {x-r*.5:.1f} {y+r*.87:.1f}A{r*1.5} {r*1.5} 0 0 0 {x+r*.5:.1f} {y-r*.87:.1f}Z"/><circle class="ln" cx="{x}" cy="{y}" r="{r}"/><circle class="hi" cx="{x-r*.35:.1f}" cy="{y-r*.35:.1f}" r="{r*.2:.1f}"/>'
tuyet_la='<path class="w" d="M907 141C900 150 898 158 893 166C889 172 890 178 884 184C880 190 881 196 875 201C870 207 871 212 864 217C860 224 852 228 847 236C841 241 842 249 849 250C856 252 859 247 864 246C870 247 873 241 877 238C884 238 885 231 889 227C896 225 895 217 899 212C905 208 903 200 906 194C912 188 907 180 909 173C908 162 912 152 910 142Z"/><path class="w" d="M858 349C850 343 842 348 836 349C828 348 824 355 819 359C812 362 810 369 804 374C797 378 796 384 791 388C786 393 791 397 797 395C804 396 807 390 813 389C819 389 822 383 828 380C834 381 838 376 843 373C850 374 855 369 859 364C862 358 862 353 858 349Z"/>'
tren=[(945,239,6),(924,201,4.5),(974,337,5),(996,391,7),(995,458,9.5),(937,476,6),(859,394,5),(827,483,3.5),(1023,467,3.5),(919,191,2.5),(788,404,3.5),(889,347,2.5),(865,470,2.5),(959,497,3),(1046,417,3),(903,235,2),(951,196,2),(985,300,2)]
for _ in range(34):
    t=random.random(); y=190+t*310; x=913+(random.random()-.5)*2*(20+t*125); tren.append((x,y,random.uniform(.8,1.7)))
nhanh=''
for x,y in ((793,352),(757,453),(740,520),(1073,395),(1083,509),(950,197)):
    for k in range(6):
        a=k*math.pi/3+.4; nhanh+=f'M{P(x+4.5*math.cos(a),y+4.5*math.sin(a))}L{P(x+8.5*math.cos(a),y+8.5*math.sin(a))}'
nen_tuyet=[(80,495,8.5),(208,529,8.5),(99,525,5.5),(35,501,4),(15,483,3),(143,511,2.5),(370,542,4.5),(358,559,3),(239,538,2.5),(126,521,1.8),(687,519,6),(680,535,4),(717,535,4.5),(616,520,2.5),(714,430,2.5),(1122,487,4.5),(1113,505,4.5),(1158,523,4.5),(1165,506,3.5),(1086,506,5),(1184,466,2.5)]
roi=[(974,172,4.5),(1010,215,5.5),(790,293,3)]+[(random.uniform(0,1200),random.uniform(0,675),random.choice((1.4,1.8,2.4,3.2,4.2))) for _ in range(46)]
qua=('<path class="shade" d="M770 612C800 606 842 610 845 615C842 622 800 621 768 620Z"/>'
 '<path class="red" d="M725 592L761 598V619L725 615Z"/><path class="redd" d="M761 598L796 591V613L761 619Z"/>'
 '<path class="red" d="M721 583L758 577L799 581L762 588Z"/><path class="red" d="M721 583L762 588V600L721 595Z"/><path class="redd" d="M762 588L799 581V592L762 600Z"/>'
 '<path class="rib" d="M735 585L744 586V617L736 616ZM778 585L786 584V615L778 616Z"/><path class="rib" d="M735 585L772 578L781 579L744 586ZM742 580L749 579L786 584L778 585Z"/>'
 '<path class="ln" d="M721 583L758 577L799 581L762 588ZM721 583V595L725 596V615L761 619L796 613V593L799 592V581M762 588V619M725 595L762 600L796 593"/>'
 '<g class="bw"><path class="rib" d="M762 582C748 584 738 578 740 570C743 562 757 566 762 582Z"/><path class="rib" d="M762 582C764 566 778 558 783 566C786 575 774 582 762 582Z"/><path class="ribd" d="M757 580C757 575 767 575 767 580C767 585 757 585 757 580Z"/></g><path class="ln" d="M766 577C768 562 774 552 782 556C788 560 780 566 777 560C775 552 784 547 793 551" style="stroke-width:1.4"/>')
than='<g id="than-cay"><path class="tr" d="M902 490C903 530 901 565 898 598C908 603 920 603 929 599C925 565 924 530 925 490Z"/><path class="trd" d="M902 490H925L924.5 528C918 520 910 526 902 519ZM917 527C918 555 919 580 921 602C925 601 927 600 929 599C925 565 924.500 540 924.500 527Z"/><path class="ln" d="M902 500C902 535 901 565 898 598M925 500C924 530 925 565 929 599"/><path class="w" d="M864 603C876 595 890 599 899 595C905 588 911 596 917 594C926 588 930 595 938 592C948 592 953 598 957 604C935 608 885 608 864 603Z"/></g>'
NEN=('<g id="nen"><path class="sky" d="M-1200 -900H2400V1575H-1200Z"/><g opacity=".5"><path class="glow" d="M80 210C160 130 420 110 560 200C680 290 660 430 520 480C380 520 180 500 110 410C60 340 40 270 80 210Z"/></g></g>'
 '<g id="doi-tuyet"><path class="far" d="M-1200 440C-700 430 -250 455 0 517C50 535 80 542 120 543C200 548 260 565 330 571V680H-1200Z"/><path class="near" d="M-1200 640C-500 640 -200 600 0 588C90 572 170 560 250 562C330 568 380 578 460 579C560 578 640 556 740 545C860 534 1000 527 1200 534C1600 548 2000 520 2400 540V1575H-1200Z"/>'
 '</g>'
 +f'<g id="tuyet-dong">{dom(nen_tuyet)}</g><g class="roi" id="tuyet-roi">{dom(roi)}{dom([(x,y-675,r) for x,y,r in roi])}</g>'
)
CAY=('<path class="shade" d="M868 600C905 580 990 578 1060 584C1120 588 1170 595 1204 599C1160 604 1110 602 1060 607C990 616 925 614 868 607Q845 604 868 600ZM815 587Q845 584 858 588Q838 590 815 587ZM662 609Q680 605 696 610Q680 613 662 609ZM624 613Q640 609 651 613Q640 617 624 613ZM696 605Q708 602 716 606Q708 609 696 605Z"/>'
 +f'<g id="hop-qua" transform="translate(40 0)">{qua}</g><g id="cay-thong">{than}{la}<g id="tuyet-tren-cay">{tuyet_la}{dom(tren)}</g>'
 +f'<g id="qua-cau">{cau(876,285,10)}{cau(968,287,10)}{cau(829,449,11)}</g>{sao_}</g><path class="sp" d="{nhanh}"/>')

KIEU=f'{css(0)}@media (prefers-color-scheme:dark){{{css(1)}}}'
ts=f"""// Đồi tuyết và cây thông, vẽ bằng `cong-cu/ve-giang-sinh.py`, đừng sửa tay. Hai chế độ dùng chung nét vẽ, chỉ đổi màu.
// Vị trí theo cảnh Yato: 546px = 136 (thanh bên trái mở đẩy khung chat) + 384 (nửa khung chat) + 26 để tránh lớp mờ cạnh khung.
// Mỗi mốc: cây rộng 362 x scale, vừa khoảng trống còn lại bên phải (nửa cửa sổ - 546px).
const at = (scale: number) => `.cay{{transform:translate(min(546px,50vw - 114px),-85px) scale(${{scale}}) translate(-728px,-605px)}}`
const STYLE = `{KIEU}
{ANIM}
${{at(0.3)}}
@media (min-width:1430px){{${{at(0.46)}}}}
@media (min-width:1520px){{${{at(0.58)}}}}
@media (min-width:1600px){{${{at(0.69)}}}}
@media (min-width:1760px) and (min-height:640px){{${{at(0.91)}}}}
@media (min-width:1900px) and (min-height:760px){{${{at(1.1)}}}}
@media (min-width:2200px) and (min-height:960px){{${{at(1.45)}}}}`

const DEFS = `<defs>{defs}</defs>`

const NEN = `{NEN}`

const CAY = `{CAY}`

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><style>${{STYLE}}</style>${{DEFS}}<svg width="100%" height="100%" viewBox="0 0 1200 675" preserveAspectRatio="xMidYMax slice">${{NEN}}</svg><svg x="50%" y="100%" overflow="visible"><g class="cay">${{CAY}}</g></svg></svg>`
"""
goc=Path(__file__).resolve().parent.parent
def ghi(f,s): (goc/f).write_text(s,encoding='utf8',newline='\n')
ghi('hooks/giang-sinh/scene.ts',ts)
ghi('tranh-giang-sinh.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675"><style>{KIEU}</style><defs>{defs}</defs>{NEN}{CAY}</svg>')
