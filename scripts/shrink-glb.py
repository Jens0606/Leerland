#!/usr/bin/env python3
"""Makes a Meshy GLB lighter for the zoo: keeps the mesh, the base colour picture and the normal picture, shrinks the pictures
to at most 1024 px, drops the metal/roughness picture (the zoo does not use it) and stores the indices as 16 bit when the mesh is small enough.
Usage: python3 scripts/shrink-glb.py in.glb out.glb [size=1024]   (needs Pillow)"""
import io, json, struct, sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
size = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
d = open(src, 'rb').read()
jl = struct.unpack('<I', d[12:16])[0]
j = json.loads(d[20:20 + jl])
bo = 20 + jl + 8
bin_ = d[bo:]
views = j['bufferViews']
def view(i): v = views[i]; return bin_[v.get('byteOffset', 0): v.get('byteOffset', 0) + v['byteLength']]

out = bytearray()
newviews = []
def add(data, target=None):
    while len(out) % 4: out.append(0)
    v = {'buffer': 0, 'byteOffset': len(out), 'byteLength': len(data)}
    if target: v['target'] = target
    out.extend(data)
    newviews.append(v)
    return len(newviews) - 1

prim = j['meshes'][0]['primitives'][0]
acc = j['accessors']
mat = j['materials'][0]
newacc = []
def copy_acc(i):
    a = dict(acc[i]); bv = views[a['bufferView']]
    a['bufferView'] = add(view(a['bufferView'])[a.get('byteOffset', 0):], bv.get('target')); a['byteOffset'] = 0
    newacc.append(a); return len(newacc) - 1
attrs = {k: copy_acc(v) for k, v in prim['attributes'].items()}
ia = dict(acc[prim['indices']])
raw = view(ia['bufferView'])[ia.get('byteOffset', 0):]
if ia['componentType'] == 5125 and acc[prim['attributes']['POSITION']]['count'] < 65535:
    n = ia['count']; vals = struct.unpack('<%dI' % n, raw[:n * 4]); raw = struct.pack('<%dH' % n, *vals); ia['componentType'] = 5123
ia['bufferView'] = add(raw, 34963); ia['byteOffset'] = 0
newacc.append(ia)
prim['attributes'] = attrs; prim['indices'] = len(newacc) - 1

def pic(imgidx, fmt):
    im = Image.open(io.BytesIO(view(j['images'][imgidx]['bufferView'])))
    if max(im.size) > size: im = im.resize((size, size), Image.LANCZOS)
    b = io.BytesIO()
    if fmt == 'jpeg': im.convert('RGB').save(b, 'JPEG', quality=88, optimize=True)
    else: im.convert('RGB').save(b, 'PNG', optimize=True)
    return add(b.getvalue())
images = []; textures = []
bc = mat['pbrMetallicRoughness']['baseColorTexture']['index']
images.append({'mimeType': 'image/jpeg', 'bufferView': pic(j['textures'][bc]['source'], 'jpeg')})
textures.append({'sampler': 0, 'source': 0})
mat['pbrMetallicRoughness'] = {'baseColorFactor': [1, 1, 1, 1], 'metallicFactor': 0.0, 'roughnessFactor': 1.0, 'baseColorTexture': {'index': 0, 'texCoord': 0}}
if 'normalTexture' in mat:
    nt = mat['normalTexture']['index']
    images.append({'mimeType': 'image/png', 'bufferView': pic(j['textures'][nt]['source'], 'png')})
    textures.append({'sampler': 0, 'source': 1})
    mat['normalTexture'] = {'index': 1, 'texCoord': 0}
j['accessors'] = newacc; j['bufferViews'] = newviews; j['images'] = images; j['textures'] = textures
j['samplers'] = [j['samplers'][0]]; j['buffers'] = [{'byteLength': len(out)}]
js = json.dumps(j, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
while len(out) % 4: out.append(0)
total = 12 + 8 + len(js) + 8 + len(out)
open(dst, 'wb').write(struct.pack('<4sII', b'glTF', 2, total) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(out), b'BIN\0') + bytes(out))
print(src, '->', dst, total, 'bytes')
