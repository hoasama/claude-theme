"""Chép nét từ tranh-gojo-geto.svg sang theme. Chạy: python cong-cu/chep-gojo-geto.py

Sửa tranh bằng Inkscape rồi chạy lại. Chỉ thay GOJO và GETO trong hooks/gojo-geto/scene.ts.
"""
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
GIUA = 360  # nét bắt đầu bên trái mốc này là Gojo, bên phải là Geto


def tach(d):
    """Tách một path thành hai nửa. Điểm đầu của mỗi nét đổi sang tọa độ tuyệt đối."""
    nua, x, y = ['', ''], 0.0, 0.0
    for net in re.split(r'(?<=[zZ])\s*(?=\S)', d.strip()):
        m = re.fullmatch(r'([mM])\s*(-?[\d.]+(?:e-?\d+)?)[\s,]*(-?[\d.]+(?:e-?\d+)?)(.*[zZ])', net, re.S)
        if not m:
            sys.exit(f'Net khong khep kin hoac sai dang: {net[:60]}')
        a, b = float(m[2]), float(m[3])
        x, y = (x + a, y + b) if m[1] == 'm' else (a, b)
        con_lai = m[4]
        if re.match(r'[\s,]*[-.\d]', con_lai):
            con_lai = ('l' if m[1] == 'm' else 'L') + con_lai
        nua[x >= GIUA] += f'M{x:.3f} {y:.3f}{con_lai}'
    return nua


assert tach('m 1,2 3,4 z m 400,0 h 5 z') == ['M1.000 2.000l 3,4 z', 'M401.000 2.000 h 5 z']

hinh = ['', '']
for e in ET.parse(GOC / 'tranh-gojo-geto.svg').getroot().iter():
    the = e.tag.split('}')[-1]
    if e.get('transform'):
        sys.exit(f'{e.get("id")} con transform: trong Inkscape hay bo nhom (Ungroup) roi luu lai.')
    if the in ('circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'image', 'use') or (the == 'rect' and e.get('id') != 'nen'):
        sys.exit(f'{e.get("id")} la <{the}>: trong Inkscape hay doi sang path (Object to Path).')
    if the != 'path':
        continue
    kieu = dict(k.split(':', 1) for k in e.get('style', '').replace(' ', '').split(';') if ':' in k)
    mau = kieu.get('fill', e.get('fill', '#000'))
    if kieu.get('stroke', e.get('stroke', 'none')) != 'none' or not re.fullmatch(r'#\w+|[a-z]+', mau):
        sys.exit(f'{e.get("id")} co net vien hoac mau chuyen: dung Stroke to Path va mau phang.')
    for i, d in enumerate(tach(e.get('d'))):
        if d:
            hinh[i] += f'<path fill="{mau}" d="{d}"/>'

if not all(hinh):
    sys.exit('Thieu mot nhan vat, khong ghi gi.')

dich = GOC / 'hooks/gojo-geto/scene.ts'
ma = dich.read_text(encoding='utf-8')
for ten, noi_dung in zip(('GOJO', 'GETO'), hinh):
    ma, so = re.subn(rf"const {ten} = '[^']*'", lambda _: f"const {ten} = '{noi_dung}'", ma)
    if so != 1:
        sys.exit(f'Khong tim thay {ten} trong scene.ts.')
dich.write_text(ma, encoding='utf-8', newline='\n')
print('Da ghi hooks/gojo-geto/scene.ts')
