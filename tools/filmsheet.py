# tools/filmsheet.py DIR OUT.png: contact sheet of a `tools/lv film` run (each frame captioned with its line). Used by tools/live.js.
import sys,json,os,textwrap
from PIL import Image,ImageDraw,ImageFont
d,out=sys.argv[1],sys.argv[2];caps=json.load(open(os.path.join(d,'captions.json')))
if not caps: print('no frames');sys.exit()
W,H,CH=480,270,54;cols=int(os.environ.get('FILM_COLS',3));rows=(len(caps)+cols-1)//cols
try: font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
except Exception: font=ImageFont.load_default()
o=Image.new('RGB',(W*cols,(H+CH)*rows),(20,20,24))
for i,c in enumerate(caps):
    im=Image.open(c['f']).convert('RGB').resize((W,H));x,y=(i%cols)*W,(i//cols)*(H+CH);o.paste(im,(x,y));g=ImageDraw.Draw(o)
    g.rectangle([x,y,x+26,y+18],fill=(0,0,0));g.text((x+4,y+2),'%02d'%i,fill=(255,220,90),font=font)
    for j,t in enumerate(textwrap.wrap(c['c'],64)[:3]): g.text((x+6,y+H+3+j*16),t,fill=(235,235,235),font=font)
o.save(out);print(out,len(caps),'frames')
