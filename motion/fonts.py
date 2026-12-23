"""Generate static instances of the licensed brand typeface for the offline renderer."""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

output = Path('motion/tmp')
output.mkdir(exist_ok=True)
for w in (500,600,700,800):
    font = TTFont('assets/plus-jakarta-sans.woff2')
    inst = instantiateVariableFont(font, {'wght': w}, updateFontNames=True)
    inst.flavor = None
    inst.save(output/f'P{w}.ttf')
