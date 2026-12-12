from pathlib import Path
from base64 import b64encode
import re
import tarfile

with tarfile.open("work/three.tgz") as archive:
    def source(name):
        return archive.extractfile("package/" + name).read().decode()
    core = source("build/three.core.min.js")
    renderer = source("build/three.module.min.js")
    license_text = source("LICENSE")

def bindings(words, exported=False):
    declarations = []
    for pair in words.split(","):
        parts = pair.strip().split(" as ")
        internal, external = (parts + parts[:1])[:2]
        key, value = (external, internal) if exported else (internal, external)
        declarations.append(key + ": " + value)
    return ", ".join(declarations)

def wrap(code, name, intro=""):
    body, exports = code.rsplit("export{", 1)
    exports, tail = exports.split("};", 1)
    assert not tail.strip()
    return "const " + name + " = (() => {\n" + intro + body + "\nreturn {" + bindings(exports, exported=True) + "};\n})();"

renderer, count = re.subn(r'import\{([^}]+)\}from["\']\./three\.core\.min\.js["\'];',
                          lambda m: "const {" + bindings(m[1]) + "} = ThreeCore;", renderer)
assert count == 1
renderer, count = re.subn(r'export\{[^}]+\}from["\']\./three\.core\.min\.js["\'];', "", renderer)
assert count == 1
vendor = "/*\n" + license_text + "\n*/\n" + wrap(core, "ThreeCore") + "\n" + wrap(renderer, "ThreeRenderer")
vendor += "\nconst THREE = {...ThreeCore, ...ThreeRenderer};\n"
def module(code, name, deps):
    for source_name, target in deps.items():
        pattern = r"import\s*\{([^}]+)\}\s*from\s*['\"]" + re.escape(source_name) + r"['\"];"
        code, n = re.subn(pattern, lambda m: "const {" + ", ".join(b for b in bindings(m[1]).split(", ") if b.strip(": ")) + "} = " + target + ";", code)
        assert n == 1, (name, source_name)
    code, n = re.subn(r"export\s*\{([^}]+)\};?\s*$", lambda m: "return {" + ", ".join(b for b in bindings(m[1], exported=True).split(", ") if b.strip(": ")) + "};", code.rstrip())
    assert n == 1, name
    assert "import " not in code.split("\n", 3)[0]
    return "const " + name + " = (() => {\n" + code + "\n})();\n"
with tarfile.open("work/three.tgz") as archive:
    addon = lambda n: archive.extractfile("package/examples/jsm/" + n).read().decode()
    vendor += module(addon("utils/BufferGeometryUtils.js"), "BufferGeometryUtils", {"three": "THREE"})
    vendor += module(addon("loaders/GLTFLoader.js"), "GLTFLoaderModule", {"three": "THREE", "../utils/BufferGeometryUtils.js": "BufferGeometryUtils"})
    vendor += module(addon("utils/SkeletonUtils.js"), "SkeletonUtils", {"three": "THREE"})
    post = lambda n: addon("postprocessing/" + n + ".js")
    shader = lambda n: addon("shaders/" + n + ".js")
    vendor += module(shader("CopyShader"), "CopyShaderModule", {})
    vendor += module(shader("LuminosityHighPassShader"), "LuminosityModule", {"three": "THREE"})
    vendor += module(shader("OutputShader"), "OutputShaderModule", {})
    vendor += module(post("Pass"), "PassModule", {"three": "THREE"})
    vendor += module(post("ShaderPass"), "ShaderPassModule", {"three": "THREE", "./Pass.js": "PassModule"})
    vendor += module(post("MaskPass"), "MaskPassModule", {"./Pass.js": "PassModule"})
    vendor += module(post("EffectComposer"), "EffectComposerModule", {"three": "THREE", "../shaders/CopyShader.js": "CopyShaderModule", "./ShaderPass.js": "ShaderPassModule", "./MaskPass.js": "MaskPassModule"})
    vendor += module(post("RenderPass"), "RenderPassModule", {"three": "THREE", "./Pass.js": "PassModule"})
    vendor += module(post("UnrealBloomPass"), "BloomModule", {"three": "THREE", "./Pass.js": "PassModule", "../shaders/CopyShader.js": "CopyShaderModule", "../shaders/LuminosityHighPassShader.js": "LuminosityModule"})
    vendor += module(post("OutputPass"), "OutputPassModule", {"three": "THREE", "./Pass.js": "PassModule", "../shaders/OutputShader.js": "OutputShaderModule"})
soldier = b64encode(Path("work/soldier-download/Soldier.glb").read_bytes()).decode("ascii")
vendor += '\nconst SOLDIER_GLB = "' + soldier + '";\n'
# Story narrator recordings (made by work/make-voice.py). Missing files = browser voice.
clips = sorted(Path("work/voice").glob("line-*.m4a")) if Path("work/voice").is_dir() else []
vendor += "\nconst STORY_VOICE = [" + ",".join('"' + b64encode(c.read_bytes()).decode("ascii") + '"' for c in clips) + "];\n"

assert "</script" not in vendor.lower()
Path("work/vr-vendor.js").write_text(vendor)
page = Path("work/vr-shell.html").read_text()
photo = b64encode(Path("work/expedition.jpg").read_bytes()).decode("ascii")
page = page.replace("__EXPEDITION_IMAGE__", "data:image/jpeg;base64," + photo)
page = page.replace("<body>", '<body class="expedition">')
game = Path("work/vr-game.js").read_text()
assert "</script" not in game.lower()
bundled = page.replace("<!-- GAME_SCRIPTS -->", "<script>\n" + vendor + "</script>\n<script>\n" + game + "</script>")
Path("outputs").mkdir(exist_ok=True)
Path("outputs/mountain-of-death.html").write_text(bundled)
