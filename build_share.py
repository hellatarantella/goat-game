#!/usr/bin/env python3
"""Генерирует страницы r/<коза>.html с превью для соцсетей и вписывает адрес сайта в index.html.

Запуск: python3 build_share.py https://ваш-домен/путь/
Соцсети показывают картинку превью только по полному адресу, поэтому после переезда
на свой сервер запустите скрипт с новым адресом.
"""
import sys, os, re, html
BASE = (sys.argv[1] if len(sys.argv) > 1 else 'https://hellatarantella.github.io/goat-game/').rstrip('/') + '/'
DESC = '2027-й — год Огненной козы. Проверим, имеете ли вы к этому отношение.'
R = {'bol': 'Коза больничная', 'bab': 'Бабушкина коза', 'pet': 'Коза-петарда',
     'dom': 'Коза домашняя обыкновенная', 'der': 'Коза-дереза'}
here = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(here, 'r'), exist_ok=True)
TPL = '''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8">
<title>{t}</title>
<meta name="description" content="{d}">
<meta property="og:type" content="website">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{img}">
<link rel="icon" href="../favicon.ico">
<meta http-equiv="refresh" content="0; url=../">
<script>location.replace('../');</script>
</head><body><a href="../">Пройти тест «Какая вы коза?»</a></body></html>
'''
for k, name in R.items():
    t = html.escape('Я — %s. А вы какая коза?' % name)
    open(os.path.join(here, 'r', k + '.html'), 'w', encoding='utf-8').write(
        TPL.format(t=t, d=html.escape(DESC), img=BASE + 'share/%s.jpg' % k, url=BASE + 'r/%s.html' % k))
p = os.path.join(here, 'index.html'); s = open(p, encoding='utf-8').read()
s = re.sub(r'<meta property="og:image" content="[^"]*">', '<meta property="og:image" content="%sshare/cover.jpg">' % BASE, s)
s = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s">' % BASE, s)
open(p, 'w', encoding='utf-8').write(s)
print('Готово, адрес сайта:', BASE)
