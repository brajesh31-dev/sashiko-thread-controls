from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('warp-rectangle-sum-board',(8,50,511,550)),('stitch-projection-ledger',(535,12,1017,567)),('motif-multiset-coverage',(1025,145,1535,530)),('spool-inversion-witness',(0,645,512,960)),('thread-residue-rack',(522,625,1008,946)),('loom-run-histogram',(1018,625,1535,954))]),
 ('atlas-b.png',[('patch-indigo',(0,0,420,390)),('patch-linen',(425,0,833,390)),('patch-rust',(838,0,1261,390)),('ring',(0,400,365,790)),('pointer',(367,523,900,657)),('spool',(907,407,1261,797)),('tile-ring',(0,804,419,1247)),('tile-stripe',(423,804,838,1247)),('tile-cross',(842,804,1261,1247))])]

for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==((1536,1024) if src=="atlas-a.png" else (1261,1247)) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-h-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
