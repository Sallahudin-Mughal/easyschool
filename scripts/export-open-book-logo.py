from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output' / 'pdf'
OUT.mkdir(parents=True, exist_ok=True)
pdfmetrics.registerFont(TTFont('EasySchoolInter', str(ROOT / 'app/fonts/inter-700.ttf')))
target = OUT / 'EasySchool-Open-Book-Vector.pdf'
c = canvas.Canvas(str(target), pagesize=(1254,1254), pageCompression=1)
c.setTitle('EasySchool - Open Book Logo')
c.setAuthor('EasySchool')
c.setSubject('Vector redraw of selected Open Book concept; forest and fresh green.')

# Pure vector paths recreate the selected concept without the presentation labels.
# Coordinates follow the concept artwork's upper-left origin.
c.saveState()
c.translate(0,1254-126)
c.scale(1,-1)

def shape(color, commands):
    p=c.beginPath()
    for op,args in commands:
        getattr(p,op)(*args)
    p.close()
    c.setFillColor(HexColor(color))
    c.drawPath(p,stroke=0,fill=1)

forest='#164B35'
green='#408F4A'
shape(forest,[('moveTo',(422,492)),('lineTo',(422,280)),('curveTo',(422,269,428,267,439,267)),('curveTo',(526,266,605,303,618,342)),('lineTo',(618,365)),('curveTo',(580,337,540,347,507,369)),('curveTo',(461,399,442,449,433,492))])
shape(forest,[('moveTo',(486,457)),('curveTo',(499,410,538,380,574,387)),('curveTo',(600,391,616,407,618,423))])
shape(forest,[('moveTo',(474,483)),('lineTo',(618,451)),('lineTo',(618,548)),('curveTo',(578,519,541,498,474,483))])
shape(forest,[('moveTo',(421,515)),('curveTo',(501,512,577,536,618,580)),('curveTo',(554,552,500,552,443,548)),('curveTo',(427,548,421,542,421,532))])
shape(green,[('moveTo',(636,339)),('curveTo',(677,281,757,264,818,266)),('curveTo',(831,266,832,270,832,281)),('lineTo',(832,492)),('curveTo',(753,490,688,510,636,550))])
shape(green,[('moveTo',(642,580)),('curveTo',(694,533,759,513,832,514)),('lineTo',(832,528)),('curveTo',(832,540,827,546,817,548)),('curveTo',(750,550,693,557,642,580))])
c.restoreState()

size=112
full_width=pdfmetrics.stringWidth('EasySchool','EasySchoolInter',size)
size*=840/full_width
left=(1254-840)/2
baseline=1254-(736+126)
c.setFont('EasySchoolInter',size)
c.setFillColor(HexColor(forest))
c.drawString(left,baseline,'Easy')
c.setFillColor(HexColor(green))
c.drawString(left+pdfmetrics.stringWidth('Easy','EasySchoolInter',size),baseline,'School')
c.showPage()
c.save()
reader=PdfReader(str(target))
assert len(reader.pages)==1
assert 'Easy' in reader.pages[0].extract_text()
assert not reader.pages[0].get('/Resources',{}).get('/XObject')
print(f'Vector PDF: {target}')
