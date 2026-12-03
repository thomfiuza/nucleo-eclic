#!/usr/bin/env python3
"""Gera nucleo-eclic.html: o site inteiro em um único arquivo.

Lê index.html, embute o CSS e o JavaScript de assets/ e grava o resultado ao lado
do index.html. O arquivo gerado funciona sem servidor e sem internet: basta abrir
com dois cliques. Os PDFs (docs/) e os CSVs (modelos/) continuam fora dele.

Uso:  python3 gerar-site-unico.py
"""
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent
SAIDA = RAIZ / 'nucleo-eclic.html'

AVISO_PDF = (
    '<p class="lab-lead"><b>Arquivo único.</b> Os PDFs dos manuais e os CSVs de exemplo não estão '
    'incluídos neste arquivo. Se as pastas <code>docs/</code> e <code>modelos/</code> estiverem ao '
    'lado dele, os links abrem; se não, o resto do site funciona normalmente.</p>'
)


def embuter(html: str) -> str:
    def css(m):
        caminho = RAIZ / m.group(1)
        return '<style>\n/* ' + m.group(1) + ' */\n' + caminho.read_text(encoding='utf-8') + '\n</style>'

    def js(m):
        caminho = RAIZ / m.group(1)
        return '<script>\n/* ' + m.group(1) + ' */\n' + caminho.read_text(encoding='utf-8') + '\n</script>'

    html, n_css = re.subn(r'<link rel="stylesheet" href="(assets/[^"]+\.css)">', css, html)
    html, n_js = re.subn(r'<script src="(assets/[^"]+\.js)"></script>', js, html)
    if n_css != 2 or n_js != 9:
        sys.exit('contagem inesperada: %d CSS, %d JS' % (n_css, n_js))

    # o aviso de carregamento muda: no arquivo único basta baixar e abrir
    antigo = ('Se esta mensagem não sumir em alguns segundos, os scripts não foram carregados. '
              'A visualização do arquivo não executa o site. Abra pela prévia ao vivo da conversa, '
              'ou baixe a pasta <code>nucleo-eclic</code> e abra o <code>index.html</code> com dois cliques.')
    novo = ('Se esta mensagem não sumir em alguns segundos, os scripts não foram carregados. '
            'Baixe este arquivo e abra com dois cliques: ele funciona sem internet e sem servidor.')
    if antigo not in html:
        sys.exit('não achei o aviso de carregamento para adaptar')
    html = html.replace(antigo, novo, 1)

    marca = '<h3 class="bib-sub">Manuais</h3>'
    if marca not in html:
        sys.exit('não achei a seção de manuais para inserir o aviso')
    html = html.replace(marca, marca + '\n    ' + AVISO_PDF, 1)

    if 'src="assets/' in html or 'href="assets/' in html:
        sys.exit('sobrou referência a assets/ no arquivo gerado')
    return html


def main() -> None:
    html = embuter((RAIZ / 'index.html').read_text(encoding='utf-8'))
    SAIDA.write_text(html, encoding='utf-8')
    print('%s: %.0f KB' % (SAIDA.name, SAIDA.stat().st_size / 1024))


if __name__ == '__main__':
    main()
