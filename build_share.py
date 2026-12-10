#!/usr/bin/env python3
"""Прописывает адрес сайта в превью для соцсетей.
Тест лежит в type/, гадание в fortune/. Скрипт создаёт type/r/<коза>/ и fortune/r/p1..p13/
(страницы с превью для ссылок «Поделиться»), вписывает адрес в type/index.html и fortune/index.html,
а корневой index.html делает переходом на тест.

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
T = os.path.join(here, 'type')
TB = BASE + 'type/'
TPL = '''<!DOCTYPE html>
<html lang="ru" prefix="og: https://ogp.me/ns#"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title>
<meta name="description" content="{d}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Тест: Какая вы коза?">
<meta property="og:locale" content="ru_RU">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{img}">
<meta property="og:image:secure_url" content="{img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:image" content="{img}">
<link rel="canonical" href="{url}">
<link rel="icon" href="{base}favicon.ico">
<script>location.replace('{base}');</script>
</head><body><p><a href="{base}">Пройти тест «Какая вы коза?»</a></p><img src="{img}" alt="" width="600"></body></html>
'''
for k, name in R.items():
    t = html.escape('Я — %s. А вы какая коза?' % name)
    page = TPL.format(t=t, d=html.escape(DESC), img=TB + 'share/%s.jpg' % k, url=TB + 'r/%s/' % k, base=TB)
    os.makedirs(os.path.join(T, 'r', k), exist_ok=True)
    open(os.path.join(T, 'r', k, 'index.html'), 'w', encoding='utf-8').write(page)
    # старые ссылки вида r/<коза>/ и r/<коза>.html в корне тоже работают
    os.makedirs(os.path.join(here, 'r', k), exist_ok=True)
    open(os.path.join(here, 'r', k, 'index.html'), 'w', encoding='utf-8').write(page)
    open(os.path.join(here, 'r', k + '.html'), 'w', encoding='utf-8').write(page)
p = os.path.join(T, 'index.html'); s = open(p, encoding='utf-8').read()
s = re.sub(r'<meta property="og:image" content="[^"]*">', '<meta property="og:image" content="%sshare/cover.jpg">' % TB, s)
s = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s">' % TB, s)
s = re.sub(r'(og:image:secure_url" content="|twitter:image" content=")[^"]*', r'\g<1>' + TB + 'share/cover.jpg', s)
s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s">' % TB, s)
open(p, 'w', encoding='utf-8').write(s)
# корень сайта: переход на тест (с превью теста)
root = TPL.format(t='Тест: Какая вы коза?', d=html.escape(DESC), img=TB + 'share/cover.jpg', url=TB, base=TB)
open(os.path.join(here, 'index.html'), 'w', encoding='utf-8').write(root)
print('Тест:', TB)

# ---------- Гадание (папка fortune/) ----------
F = os.path.join(here, 'fortune')
if os.path.isdir(F):
    FB = BASE + 'fortune/'
    FT = ['Огненная коза складывает ногу на ногу и заваривает черничный чай', 'Огненная коза застряла в сугробе',
          'Кто-то растопил камин огненной козой', 'Из огненной козы сделали копилку',
          'Огненная коза стала изюминкой Венецианской биеннале', 'Огненной козе дорисовали яблок',
          'Огненная коза попала в руки коллекционеру', 'Огненную козу покрыли лаком',
          'Огненная коза начала светиться в темноте', 'Огненную козу передали по наследству',
          'Огненная коза долго стояла в воде, отчего разбухла', 'Огненная коза превратилась в рабочую лошадку',
          'Вот такая коза, собачка']  # 13-я — секретная
    FD = 'Гадание на козе. А что ждёт вас в 2027 году?'
    for i, ft in enumerate(FT, 1):
        page = TPL.format(t=html.escape('Мой 2027 год: «%s»' % ft), d=html.escape(FD),
                          img=FB + 'share/p%d.jpg' % i, url=FB + 'r/p%d/' % i, base=FB)
        page = page.replace('Тест: Какая вы коза?', 'Гадание на козе').replace('Пройти тест «Какая вы коза?»', 'Погадать на козе')
        os.makedirs(os.path.join(F, 'r', 'p%d' % i), exist_ok=True)
        open(os.path.join(F, 'r', 'p%d' % i, 'index.html'), 'w', encoding='utf-8').write(page)
    p = os.path.join(F, 'index.html'); s = open(p, encoding='utf-8').read()
    s = re.sub(r'<meta property="og:image" content="[^"]*">', '<meta property="og:image" content="%sshare/cover.jpg">' % FB, s)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s">' % FB, s)
    s = re.sub(r'(og:image:secure_url" content="|twitter:image" content=")[^"]*', r'\g<1>' + FB + 'share/cover.jpg', s)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s">' % FB, s)
    open(p, 'w', encoding='utf-8').write(s)
    print('Гадание:', FB)
# перекрёстные ссылки между тестом и гаданием
p = os.path.join(T, 'app.js'); s = open(p, encoding='utf-8').read()
s = re.sub(r"var FORTUNE_URL = '[^']*'", "var FORTUNE_URL = '%sfortune/'" % BASE, s)
open(p, 'w', encoding='utf-8').write(s)
p = os.path.join(here, 'fortune', 'index.html')
if os.path.exists(p):
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'<a class="totest" href="[^"]*">', '<a class="totest" href="%stype/">' % BASE, s)
    open(p, 'w', encoding='utf-8').write(s)
print('Готово, адрес сайта:', BASE)
