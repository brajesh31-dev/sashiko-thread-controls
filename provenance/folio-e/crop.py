from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('stitch-legend-cascade',(8,110,502,500)),('window-census-ribbon',(510,112,1023,500)),('seam-dependency-tickets',(1030,110,1535,500)),('cross-stitch-pair-ledger',(12,540,493,955)),('motif-permutation-rank',(500,566,1040,955)),('nearest-mark-field',(1050,555,1535,955))]),
 ('atlas-b.png',[('origin-tab',(65,45,435,241)),('window-frame',(486,42,1040,262)),('ticket',(1070,32,1480,265)),('diagonal-shuttle',(68,316,469,622)),('tile-indigo',(594,304,934,634)),('tile-linen',(1100,305,1435,635)),('tile-ochre',(90,658,432,996)),('tile-jade',(597,658,942,996)),('inspection-ring',(1108,657,1434,996))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==(1536,1024) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-e-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
