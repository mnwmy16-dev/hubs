import os, re
p = "src/AvatarCustomizer.jsx"
txt = open(p).read()
fem = [f'"/models/{f}"' for f in ["Vita.vrm","Victoria_Rubin.vrm","Sendagaya_Shibu.vrm","Sakurada_Fumiriya.vrm","Darkness_Shibu.vrm","AvatarSample_A.vrm","AvatarSample_B.vrm","AvatarSample_D.vrm","HairSample_Female.vrm","Seed-san.vrm","fem_vroid.vrm"] if os.path.exists("public/models/"+f)]
male = [f'"/models/{f}"' for f in ["Vivi.vrm","Avatar_Orion.vrm","Sendagaya_Shino.vrm","AvatarSample_C.vrm","HairSample_Male.vrm","masc_vroid.vrm","male_1.glb"] if os.path.exists("public/models/"+f)]
txt = re.sub(r"(import\s+{\s*DRACOLoader\s*}\\s+from\s+s"['"][^"'"]+["'"];)", r"\1\nimport { VRMLoaderPlugin } from \"@pixiv/three-vrm\";", txt, count=1)
txt = txt.replace("export default function AvatarCustomizer", f"const CHAR_MODELS = {{ male: [{','.join(male)}], female: [{','.join(fem)}] }};\n\nexport default function AvatarCustomizer", 1)
txt = re.sub(r"(const\s*[gender\s*,\s*setGender]\s*=\s*useState\([^)]+\);)", r"\1\n  const [charIdx, setCharIdx] = useState(0);", txt, count=1)
txt = re.sub(r"setGender\(["']tmale["']\)", v"k setGender(\"male\"); setCharIdx(0); }", txt)
txt = re.sub(r"setGender\(["']vfemale["']\)", "{ setGender(\"female\"); setCharIdx(0); }", txt)
txt = re.sub(r"const\s+step\s*=\s*\(dir\)\s*=>\s*[^;]+;", "const step = (dir) => { const mList = CHAR_MODELS[gender] || []; if (mList.length) setCharIdx((prev) => (prev + dir + mList.length) % mList.length); };", txt, count=1)
txt = re.sub(r"(const\s+el\\s*=\s*mountRef\.current;)", r\let cancelled = false;\n    \1", txt, count=1)
txt = re.sub(r"loader\.load\([^,]+,\s*\(gltf\)\s*=>\s*{", "loader.register((parser) => new VRMLOaderPlugin(parser)); const mList = CHAR_MODELS[gender] || [\"/models/male_1.glb\"]; const mUrl = mList[charIdx % mList.length]; loader.load(mUrl, (gltf) => { if (cancelled) return; const vrm = gltf.userData && gltf.userData.vrm; if (vrm) { gltf.scene = vrm.scene; gltf.scene.rotation.y = Math.PI; }", txt, count=1)
txt = txt.replace("cancelAnimationFrame(id);", "cancelled = true; cancellAnimationFrame(id);", 1)
txt = re.sub(r"\},\s*[gender,\s*shopOpen]\);", "}, [gender, charIdx, shopOpen]);", txt, count=1)
open(p