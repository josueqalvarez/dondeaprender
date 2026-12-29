"""Genera las plantillas HTML de las imágenes Open Graph (1200x630) y del logotipo.
Uso: python3 scripts/og/generar-og.py <carpeta_salida>
Después, cada HTML se captura con Chrome sin interfaz, por ejemplo:
  chrome --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=salida.png plantilla.html
"""
import base64, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
ILU = ROOT / 'public' / 'images' / 'ilustraciones'
FOTOS = ROOT / 'public' / 'images' / 'fotos'
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'og-build')
out.mkdir(parents=True, exist_ok=True)

BOOK = '<svg viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="15" fill="#2563eb"/><g fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 21c-4-3-10-4-16-4v27c6 0 12 1 16 4 4-3 10-4 16-4V17c-6 0-12 1-16 4z"/><path d="M32 21v27"/></g></svg>'

PAGES = {
  'dondeaprender-og': ('Te decimos dónde aprender y cómo estudiar mejor', 'como-elegir-un-curso-online.svg'),
  'categorias-ia-y-programacion-og': ('Temas para aprender en internet', 'aprender-en-grupo-con-portatiles.webp'),
  'aprender-inteligencia-artificial-og': ('Dónde aprender inteligencia artificial desde cero', 'usar-inteligencia-artificial-en-el-portatil.webp'),
  'aprender-programacion-og': ('Dónde aprender programación desde cero', 'programadora-escribiendo-codigo.webp'),
  'aprender-a-emprender-og': ('Dónde aprender a emprender desde cero', 'emprender-preparando-pedidos.webp'),
  'cursos-ia-programacion-og': ('Cómo elegir un curso online paso a paso', 'estudiar-un-curso-online-en-casa.webp'),
  'sobre-dondeaprender-og': ('Un proyecto independiente y transparente', 'proyecto-independiente-dondeaprender.svg'),
}

CSS = """
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@500&display=block');
*{margin:0;box-sizing:border-box}html,body{width:1200px;height:630px;overflow:hidden}
body{background:linear-gradient(135deg,#1d2645,#101725 70%);font-family:'Plus Jakarta Sans',sans-serif;color:#f0f4ff;position:relative}
.glow{position:absolute;width:700px;height:700px;border-radius:50%;background:radial-gradient(#7544e866,#7544e800 70%);right:-160px;top:-200px}
.wrap{position:relative;display:grid;grid-template-columns:600px 1fr;gap:40px;align-items:center;height:100%;padding:0 64px}
.brand{display:flex;align-items:center;gap:16px;font-size:34px;font-weight:700;letter-spacing:-.03em}
.brand svg{width:56px;height:56px}
h1{margin-top:44px;font-size:56px;line-height:1.12;font-weight:800;letter-spacing:-.035em}
p{margin-top:28px;font-family:Inter,sans-serif;font-size:24px;color:#b2c0d7}
.bar{margin-top:36px;width:120px;height:8px;border-radius:4px;background:linear-gradient(90deg,#bc9cff,#2563eb)}
.art{width:100%;border-radius:22px;border:2px solid #34445b;box-shadow:0 30px 60px #0008}
"""

for name, (title, art) in PAGES.items():
    style = 'style="display:block;width:100%;height:auto;border-radius:20px"'
    if art.endswith('.webp'):
        figure = f'<img {style} src="data:image/webp;base64,{base64.b64encode((FOTOS / art).read_bytes()).decode()}">'
    else:
        figure = (ILU / art).read_text(encoding='utf-8').replace('<svg ', f'<svg {style} ', 1)
    html = f"""<!doctype html><html lang="es"><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="glow"></div><div class="wrap"><div><div class="brand">{BOOK}dondeaprender</div><h1>{title}</h1><div class="bar"></div><p>Guía independiente en español · dondeaprender.com</p></div><div class="art">{figure}</div></div></body></html>"""
    (out / f'{name}.html').write_text(html, encoding='utf-8')

logo = f"""<!doctype html><html><head><style>*{{margin:0}}html,body{{width:512px;height:512px;overflow:hidden;background:transparent}}svg{{display:block;width:512px;height:512px}}</style></head><body>{BOOK}</body></html>"""
(out / 'dondeaprender-logo.html').write_text(logo, encoding='utf-8')
print('\n'.join(sorted(p.name for p in out.iterdir())))
