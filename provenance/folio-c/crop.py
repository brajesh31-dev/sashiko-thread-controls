from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('chart-reading-shuttle',(27,20,542,507)),('darning-patch-planner',(580,20,1040,490)),('motif-legend-key',(1080,56,1768,475)),('selvedge-sampling-rail',(0,590,576,810)),('nested-stitch-expansion-card',(580,535,1077,861)),('colorwork-float-inspector',(1090,515,1774,862))]),
 ('atlas-b.png',[('reading-shuttle',(10,225,530,344)),('repair-patch',(543,48,989,488)),('legend-tab',(1018,137,1524,404)),('sampling-pin',(44,702,499,821)),('expansion-token',(548,545,986,973)),('float-marker',(1020,716,1511,846))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==((1774,887) if src=="atlas-a.png" else (1536,1024)) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-c-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
