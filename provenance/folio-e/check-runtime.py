from pathlib import Path
from PIL import Image,ImageChops
import hashlib,json,math
ROOT=Path(__file__).resolve().parents[2];HERE=Path(__file__).resolve().parent
j=json.loads((HERE/'runtime-lineage.json').read_text());assert j['maxStageCSSWidth']==450 and len(j['runtimeDerivatives'])==8
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
for r in j['runtimeDerivatives']:
 src=ROOT/r['source'];dst=ROOT/r['runtime'];a=Image.open(src).convert('RGBA');b=Image.open(dst).convert('RGBA')
 assert sha(src)==r['sourceSha256'] and sha(dst)==r['runtimeSha256']
 assert list(a.size)==r['sourceSize'] and list(b.size)==r['runtimeSize']
 assert a.resize(b.size,Image.Resampling.LANCZOS).tobytes()==b.tobytes()
 assert src.stat().st_size==r['sourceBytes'] and dst.stat().st_size==r['runtimeBytes'] and dst.stat().st_size<src.stat().st_size
 x=a.resize(r['testedDPR2Rectangle'],Image.Resampling.LANCZOS);y=b.resize(r['testedDPR2Rectangle'],Image.Resampling.LANCZOS)
 ax=x.getchannel('A');ay=y.getchannel('A');mx=ax.point(lambda n:255 if n>=128 else 0);my=ay.point(lambda n:255 if n>=128 else 0)
 union=ImageChops.lighter(mx,my).histogram()[255];inter=ImageChops.darker(mx,my).histogram()[255];assert round(inter/union if union else 1,6)==r['alphaThreshold128IoU']
 d=ImageChops.difference(ax,ay);assert round(sum(i*n for i,n in enumerate(d.histogram()))/(x.width*x.height),6)==r['alphaMAE']
 ps=[]
 for bg in [(16,28,41),(233,222,198)]:
  def final(v):return Image.alpha_composite(Image.new('RGBA',v.size,bg+(255,)),v).convert('RGB')
  hist=ImageChops.difference(final(x),final(y)).histogram();mse=sum((i%256)**2*n for i,n in enumerate(hist))/(x.width*x.height*3)
  ps.append(round(10*math.log10(255**2/mse),3) if mse else 'exact')
 assert ps==r['compositePSNRDarkLight']
 assert r['alphaThreshold128IoU']>=.985 and r['alphaMAE']<=2 and all(v=='exact' or v>=36 for v in ps)
print('Eight separately derived runtime-size lossless RGBA images: exact source, decoded derivative, measured DPR2 composited and alpha fidelity verified.')
