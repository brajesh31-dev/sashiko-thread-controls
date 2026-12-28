"""Create separately tracked lossless, bounded-DPR derivatives of exact original crops.
The original PNG and all original crop bytes remain unchanged."""
from pathlib import Path
from PIL import Image,ImageChops
import hashlib,json,math
ROOT=Path(__file__).resolve().parents[2];HERE=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
# Maximum fit within 450px stage. Runtime sizes are intentionally above DPR2 except
# frontal square stage which is exactly 900 wide. Stretched fold/ribbon use independently
# bounded test rectangles matching max CSS allocation, with source aspect retained in derivative.
configs={
 'corner-pin':((55,190),(25,90)),
 'tile-indigo':((340,340),(300,300)),
 'tile-linen':((340,340),(300,300)),
 'tile-ochre':((340,340),(300,300)),
 'tile-jade':((340,340),(300,300)),
 'majority-frame':((220,220),(148,110)),
 'parity-cursor':((128,160),(78,98)),
 'period-tab':((96,215),(56,128)),
 'region-ring':((235,235),(170,170))
}
res=Image.Resampling.LANCZOS
def resize(im,size):return im.resize(size,resample=res)
def fit(im,size):
 r=min(size[0]/im.width,size[1]/im.height)
 return resize(im,(max(1,round(im.width*r)),max(1,round(im.height*r))))
def composite(im,bg):
 b=Image.new('RGBA',im.size,bg+(255,));return Image.alpha_composite(b,im).convert('RGB')
def psnr(a,b):
 dif=ImageChops.difference(a,b);hist=dif.histogram()
 mse=sum((i%256)**2*n for i,n in enumerate(hist))/(a.width*a.height*3)
 return round(10*math.log10(255**2/mse),3) if mse else 'exact'
rows=[]
for name,(limit,testsize) in configs.items():
 orig=ROOT/'assets'/('sashiko-d-'+name+'.webp');im=Image.open(orig).convert('RGBA')
 out=fit(im,limit)
 dest=ROOT/'assets/runtime'/('sashiko-d-'+name+'.webp');out.save(dest,lossless=True,method=6,exact=True)
 decoded=Image.open(dest).convert('RGBA');assert decoded.tobytes()==out.tobytes()
 ref=resize(im,testsize);cand=resize(decoded,testsize);aa=ref.getchannel('A');bb=cand.getchannel('A')
 mask_a=aa.point(lambda x:255 if x>=128 else 0);mask_b=bb.point(lambda x:255 if x>=128 else 0)
 inter=ImageChops.darker(mask_a,mask_b).histogram()[255];union=ImageChops.lighter(mask_a,mask_b).histogram()[255]
 iou=inter/union if union else 1.0
 delta=ImageChops.difference(aa,bb);alpha_mae=sum(i*n for i,n in enumerate(delta.histogram()))/(ref.width*ref.height)
 metrics=[psnr(composite(ref,bg),composite(cand,bg)) for bg in [(16,28,41),(233,222,198)]]
 assert iou>=.985 and alpha_mae<=2 and all(v=='exact' or v>=36 for v in metrics),(name,iou,alpha_mae,metrics)
 row={'source':str(orig.relative_to(ROOT)),'sourceSha256':sha(orig),'sourceSize':list(im.size),'runtime':str(dest.relative_to(ROOT)),'runtimeSha256':sha(dest),'runtimeSize':list(out.size),'sourceBytes':orig.stat().st_size,'runtimeBytes':dest.stat().st_size,'filter':'Pillow RGBA LANCZOS; lossless WebP, exact decoded output','testedDPR2Rectangle':list(testsize),'alphaThreshold128IoU':round(iou,6),'alphaMAE':round(alpha_mae,6),'compositePSNRDarkLight':metrics}
 rows.append(row)
 print(name,im.size,'→',out.size,orig.stat().st_size,'→',dest.stat().st_size,'IoU',round(iou,5),'alpha MAE',round(alpha_mae,4),'PSNR',metrics)
(HERE/'runtime-lineage.json').write_text(json.dumps({'schema':1,'maxStageCSSWidth':450,'runtimeDerivatives':rows},indent=2)+'\n')
