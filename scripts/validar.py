#!/usr/bin/env python3
"""Valida estructura de la web y, cuando esté activo, hash de EXE local."""
import re, hashlib, sys
from pathlib import Path
from html.parser import HTMLParser
ROOT = Path(__file__).resolve().parents[1]
FILES = ['index.html','privacidad.html','terminos.html','notas.html','styles.css','app.js','config.js','favicon.ico','assets/nexora.png','robots.txt']
errs=[]
for rel in FILES:
 if not (ROOT/rel).is_file(): errs.append(f'Falta {rel}')
class Assets(HTMLParser):
 def __init__(self): super().__init__(); self.urls=[]
 def handle_starttag(self, tag, attrs):
  a=dict(attrs)
  for key in ('src','href'):
   v=a.get(key,'')
   if v and not (v.startswith(('#','http:','https:','mailto:','tel:','data:'))): self.urls.append(v.split('#')[0].split('?')[0])
for fn in ['index.html','privacidad.html','terminos.html','notas.html']:
 f=ROOT/fn
 if not f.is_file():continue
 p=Assets();p.feed(f.read_text('utf8'))
 for url in p.urls:
  if url and not (ROOT/url).exists(): errs.append(f'En {fn} falta referencia: {url}')
conf=(ROOT/'config.js').read_text('utf8')
def value(key):
 m=re.search(r'^\s*'+re.escape(key)+r"\s*:\s*'([^']*)'",conf, re.M)
 return m.group(1) if m else ''
url=value('downloadUrl'); sha=value('sha256'); name=value('installerFileName')
if url:
 if not sha or not re.fullmatch(r'[a-fA-F0-9]{64}',sha): errs.append('Descarga configurada sin hash SHA-256 valido')
 if not name or not name.lower().endswith('.exe'):errs.append('Descarga configurada sin nombre EXE valido')
 if url.startswith('./downloads/'):
  exe=ROOT/url[2:]
  if not exe.is_file():errs.append(f'Instalador local no encontrado: {exe}')
  else:
   digest=hashlib.sha256(exe.read_bytes()).hexdigest()
   if digest.lower()!=sha.lower(): errs.append('SHA-256 NO coincide con instalador local')
 elif not url.startswith('https://'): errs.append('URL de descarga debe ser HTTPS o ./downloads/...')
else:
 if sha or name:errs.append('Se configuró hash o nombre sin URL de descarga')
print('NEXORA Web: '+ ('ERROR' if errs else 'OK'))
for e in errs:print(' -',e)
print('Modo:', 'descarga configurada' if url else 'prelanzamiento sin descarga publica')
sys.exit(1 if errs else 0)
