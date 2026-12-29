from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('patch-hole-census',(12,80,448,521)),('palette-cumulative-remap',(450,104,1002,505)),('loom-pair-matching',(1004,108,1535,507)),('spool-deficit-waterfall',(0,564,515,956)),('needle-transition-tally',(515,563,1002,992)),('fiber-coupon-ledger',(1005,564,1535,950))]),
 ('atlas-b.png',[('patch',(13,0,429,419)),('ring',(434,0,861,432)),('swatch',(865,0,1312,425)),('connector-tag',(34,480,416,695)),('spool',(466,434,813,772)),('pointer',(888,445,1268,763)),('tile-ring',(12,775,427,1190)),('tile-stripe',(440,775,847,1190)),('tile-cross',(865,775,1312,1190))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==((1536,1024) if src=="atlas-a.png" else (1312,1199)) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-g-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
