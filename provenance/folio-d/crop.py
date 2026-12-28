from pathlib import Path
from PIL import Image
import hashlib,json
ROOT=Path(__file__).resolve().parents[2]; HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[];assets=[]
spec=[
 ('atlas-a.png',[('corner-stitch-register',(8,108,568,464)),('patch-edge-match-tray',(573,91,955,487)),('block-majority-proof',(960,110,1536,466)),('parity-chart-proof',(8,525,429,932)),('motif-period-finder',(432,645,1110,845)),('defect-region-inspector',(1115,525,1530,932))]),
 ('atlas-b.png',[('corner-pin',(170,10,282,413)),('tile-indigo',(427,15,834,402)),('tile-linen',(841,10,1247,406)),('tile-ochre',(32,410,429,803)),('tile-jade',(437,412,838,801)),('majority-frame',(840,410,1250,808)),('parity-cursor',(100,822,369,1178)),('period-tab',(544,800,728,1221)),('region-ring',(840,807,1243,1210))])
]
for src,boxes in spec:
 p=HERE/src;im=Image.open(p).convert('RGBA');a=im.getchannel('A');assert im.size==((1536,1024) if src=="atlas-a.png" else (1277,1231)) and a.histogram()[0]>10000,(src,a.getextrema(),a.histogram()[0])
 relative=str(p.relative_to(ROOT));sources.append({'source':relative,'sha256':sha(p),'size':list(im.size),'fullyTransparentPixels':a.histogram()[0]})
 for name,box in boxes:
  crop=im.crop(box);alpha=crop.getchannel('A');assert alpha.histogram()[0]>0 and alpha.getextrema()[1]>200,(name,alpha.getextrema())
  path=ROOT/'assets'/('sashiko-d-'+name+'.webp');crop.save(path,lossless=True,method=6,exact=True);assert Image.open(path).convert('RGBA').tobytes()==crop.tobytes()
  assets.append({'asset':str(path.relative_to(ROOT)),'source':relative,'box':list(box),'size':list(crop.size),'fullyTransparentPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'sha256':sha(path)})
(HERE/'lineage.json').write_text(json.dumps({'sources':sources,'assets':assets},indent=2)+'\n')
