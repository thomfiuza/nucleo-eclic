# Núcleo · E-CLIC

Portal de estudo dos módulos do E-CLIC (SAPROD), da Profits Consulting: **Documentos**, **Cadastro**, **Horas e Despesas** e **Planejamento**. É um site estático: HTML, CSS e JavaScript, sem build e sem dependências externas. Tudo roda no navegador e o progresso fica em `localStorage`.

O visual e a estrutura seguem o portal "Núcleo · Semestre 2" (`hmconsultoriarp.github.io/nucleo-banco-de-dados-s2`).

## O que tem no site

| Seção | O que faz |
|---|---|
| Hoje | Etapa atual da implantação, o que estudar nela e o atalho para continuar de onde parou |
| Trilhas | As sete etapas do kick-off à operação assistida; você escolhe qual é a atual |
| Estudar | 18 tópicos em 4 módulos, cada um com conceito, passo a passo, planilhas, cinco lentes de leitura, dúvidas e laboratório |
| Simulado | 70 questões de múltipla escolha em 7 modos, com justificativa e revisão comentada |
| Tira-dúvidas | Busca em linguagem livre ("descreva sua dúvida com suas palavras") que procura nos tópicos, nas 40 respostas dos manuais e do FAQ público, no vocabulário e nas questões do simulado; o formulário guarda a dúvida no navegador para você copiar e enviar |
| Vocabulário | 73 termos, com onde aparecem e com o que não confundir |
| Biblioteca | Os 4 manuais e os 5 CSVs do projeto (quando as pastas `docs/` e `modelos/` estão presentes), as listas de disciplinas e tipos de documento e leituras do blog do E-CLIC |
| Laboratório | Gerador de planilhas de carga (CSV em Windows-1252 ou UTF-8), leitor de código, calculadora de indicadores e simulador da janela de horas |

## Estrutura

```
index.html                 página única
nucleo-eclic.html          o site inteiro em um arquivo (gerado por gerar-site-unico.py)
gerar-site-unico.py        script que monta o arquivo único
assets/
  style.css                base visual (referência "Núcleo")
  style-extra.css          extensões: acento por módulo, laboratório, glossário, biblioteca
  app.js                   aplicação
  data-projeto.js         etapas, templates de planilha, disciplinas, tipos de documento, manuais, leituras
  data-documentos.js       módulo de Documentos (6 tópicos)
  data-cadastro.js         módulo de Cadastro (3 tópicos)
  data-horas.js            módulo de Horas e Despesas (6 tópicos)
  data-planejamento.js     módulo de Planejamento (3 tópicos, prévia)
  data-quiz.js             70 questões
  data-duvidas.js          40 dúvidas respondidas
  data-glossario.js        73 termos
```

As pastas `docs/` (4 PDFs) e `modelos/` (5 CSVs) ficam só na cópia local e não são versionadas: estão no `.gitignore`. Sem elas, o site funciona igual e os links dos manuais mostram "PDF fora deste site".

## Rodar localmente

Abra `index.html` direto no navegador ou sirva a pasta:

```bash
python3 -m http.server 8080
# depois acesse http://localhost:8080
```

## Arquivo único (offline)

`nucleo-eclic.html` tem o site inteiro em um arquivo: CSS, JavaScript e conteúdo embutidos. Baixe e abra com dois cliques; não precisa de servidor nem de internet. Os PDFs e os CSVs ficam de fora.

Para regerar depois de editar o conteúdo:

```bash
python3 gerar-site-unico.py
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo `nucleo-eclic`) e envie esta pasta para a branch `main`.
2. Em **Settings > Pages**, em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. O endereço fica `https://<seu-usuario>.github.io/<nome-do-repositorio>/`.

O arquivo `.nojekyll` já está na pasta para o GitHub servir tudo como está. Todos os caminhos do site são relativos, então ele funciona em qualquer subpasta.

## Atualizar o conteúdo

Todo o conteúdo está nos arquivos `assets/data-*.js`, em português e sem ferramenta de build:

- **Novo tópico:** acrescente um objeto em `N.modulos.<módulo>.topicos` com `id`, `n`, `titulo`, `resumo`, `fonte`, `chamada`, `secoes`, `tabela`, `lentes` e `lab`.
- **Nova questão:** acrescente um objeto em `N.quiz` com `id`, `m` (módulo), `t` (tópico), `q`, `a` (alternativas), `c` (índice da correta), `e` (explicação) e `r` (onde se erra).
- **Nova dúvida ou termo:** acrescente em `N.duvidas` ou `N.glossario`.
- **Novo modelo de planilha:** acrescente um objeto em `N.projeto.templates`, com `cabecalho`, `cols` e `exemplo`.

Depois de editar, confira a sintaxe com `node --check assets/app.js` e cada `assets/data-*.js`, e regere o arquivo único.

## Fontes

- Manual do Sistema · Módulo de Documentos (Rev. 8), Manual de Uso · Módulo de Cadastro (Rev. 3), Manual de Uso · Módulo de Horas e Despesas (Rev. 3) e Kick-Off · Planejamento + Horas & Despesas (R3).
- Planilhas `DISCIPLINAS.csv`, `TIPO DOCUMENTO.csv`, `Datas e Custos.csv`, `Planejamento_Atividade.csv` e `Subcontratações.csv`.
- Blog e FAQ públicos do E-CLIC (`e-clic.net`) e página da Profits Consulting.

O módulo de Planejamento não tem manual entre os arquivos do projeto: os três tópicos dele estão marcados como **prévia** e foram montados a partir do kick-off e dos cabeçalhos das planilhas.

## Aviso

Material de estudo independente, não é documentação oficial. Os PDFs e CSVs do projeto não são publicados neste repositório.
