from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('patch-boundary-register',(5,42,438,480)),('spool-suffix-reservations',(452,166,1030,405)),('motif-rotation-canonicalizer',(1050,212,1535,350)),('stitch-orbit-partition',(5,535,440,970)),('palette-graduated-threshold-tray',(472,672,1065,847)),('fiber-allocation-exchange',(1100,540,1527,970))]),
 ('atlas-b.png',[('patch',(120,4,464,341)),('spool',(595,4,940,341)),('pointer',(1054,18,1420,332)),('tile-circle',(119,343,462,676)),('tile-diamond',(596,343,941,676)),('tile-cross',(1070,343,1425,676)),('orbit-frame',(126,690,450,1021)),('boundary-tab',(716,679,819,1021)),('skein',(1025,749,1450,957))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==(1536,1024) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-f-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
