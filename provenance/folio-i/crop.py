from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('loom-missing-link-certificate',(0,0,505,500)),('weft-coverage-depth',(507,20,1126,503)),('thread-weighted-quantile',(1127,17,1774,507)),('stitch-prefix-failure-board',(0,501,493,887)),('motif-subsequence-counter',(500,501,1067,887)),('selvedge-balance-marker',(1068,540,1774,887))]),
 ('atlas-b.png',[('tile-circle',(18,50,509,395)),('tile-diamond',(527,50,1010,395)),('tile-bar',(1024,50,1536,395)),('strip-indigo',(0,445,515,610)),('strip-linen',(522,445,1016,610)),('strip-ochre',(1021,445,1536,610)),('bobbin',(0,700,520,931)),('ring',(590,635,937,1000)),('pointer',(992,735,1536,886))])]

for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==((1774,887) if src=="atlas-a.png" else (1536,1024)) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-i-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
