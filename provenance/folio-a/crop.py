from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('running-stitch-seam',(0,43,525,445)),('pleat-fold-rack',(533,28,1022,445)),('weave-interlacer',(1029,0,1536,476)),('button-spacing-placket',(8,466,499,1010)),('embroidery-hoop-path',(501,463,965,1004))]),
 ('atlas-b.png',[('stitch-needle',(175,0,378,580)),('pleat-strip',(614,0,895,573)),('warp-ribbon',(1151,0,1355,561)),('placket-button',(60,588,499,1024)),('hoop-eyelet',(578,624,941,996)),('winder-spool',(1015,577,1485,1024))]),
 ('atlas-c.png',[('spool-winder',(22,20,1232,1238))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==((1254,1254) if src=='atlas-c.png' else (1536,1024)) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-a-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
