from PIL import Image
from pathlib import Path
base=Path('../dist/software');base.mkdir(exist_ok=True)
rest=Image.new('RGBA',(480*4,640))
for i in range(4):
 a=Image.new('RGBA',(480*8,640*4))
 for j in range(32):
  im=Image.frombytes('RGBA',(480,640),Path(f'frame-{i}-{j}.rgba').read_bytes());a.paste(im,((j%8)*480,(j//8)*640))
  if j==31:rest.paste(im,(i*480,0))
 a.save(base/f'print-{i}.webp',quality=84,method=4)
rest.save(base/'rest.webp',quality=86,method=5)
