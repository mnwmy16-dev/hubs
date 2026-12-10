import os,io,json,struct
from PIL import Image
def shrink(p):
 if os.path.getsize(p)<3*1024*1024:return
 d=open(p,"rb").read();m,v,tl=struct.unpack("<III",d[:12])
 if m!=0x46546C67:return
 jl,jt=struct.unpack("<II",d[12:20]);g=json.loads(d[20:20+jl]);bl,bt=struct.unpack("<II",d[20+jl:28+jl]);bd=d[28+jl:28+jl+bl]
 ib={i["bufferView"] for i in g.get("images",[]) if "bufferView" in i};nb=bytearray()
 for i,bv in enumerate(g.get("bufferViews",[])):
  c=bd[bv.get("byteOffset",0):bv.get("byteOffset",0)+bv["byteLength"]]
  if i in ib:
   try:
    im=Image.open(io.BytesIO(c));im.thumbnail((384,384),Image.Resampling.LANCZOS);o=io.BytesIO()
    im.save(o,format="PNG",optimize=True) if im.mode in("RGBA","LA") else im.convert("RGB").save(o,format="JPEG",quality=78)
    if len(o.getvalue())<len(c):c=o.getvalue()
   except:pass
  bv["byteOffset"]=len(nb);bv["byteLength"]=len(c);nb.extend(c)
  while len(nb)%4:nb.append(0)
 g["buffers"][0]["byteLength"]=len(nb);nj=json.dumps(g,separators=(",",":")).encode()
 while len(nj)%4:nj+=b" "
 open(p,"wb").write(struct.pack("<III",m,v,12+8+len(nj)+8+len(nb))+struct.pack("<II",len(nj),jt)+nj+struct.pack("<II",len(nb),bt)+nb)
[shrink(os.path.join(r,f)) for r,_,fs in os.walk("public") for f in fs if f.endswith((".glb",".vrm"))]
