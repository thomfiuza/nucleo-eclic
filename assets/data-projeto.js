/* Núcleo · E-CLIC — dados do projeto: etapas de implantação, planilhas modelo,
   listas do projeto, manuais e leituras complementares.
   Fontes: "E-CLIC - Plan e H&D - Kick-Off - R3" (Profits Consulting),
   manuais de Documentos (Rev. 8), Cadastro (Rev. 3) e Horas e Despesas (Rev. 3),
   blog e FAQ públicos do E-CLIC (e-clic.net). */
(function () {
  'use strict';
  var N = (window.NUCLEO = window.NUCLEO || {});

  N.projeto = {
    nome: 'E-CLIC',
    apelido: 'SAPROD',
    github: 'https://github.com/thomfiuza',
    autor: 'Thomaz Fiuza',
    suporte: { email: 'suporte@profitsconsulting.com.br', tel: '(21) 4105-5441' },

    /* As sete etapas do kick-off (slide 4). */
    etapas: [
      {
        n: 1, t: 'Reunião de Kick-Off', resp: 'Profits / Cliente', dur: 'esta reunião', quem: 'ambos',
        resumo: 'Apresentação do escopo: módulos Planejamento e Horas & Despesas, equipe, etapas e próximos passos.',
        entregas: ['Coordenador do projeto definido', 'Administradores do sistema escolhidos'],
        topicos: ['doc-1', 'cad-1']
      },
      {
        n: 2, t: 'Instalação e Homologação do Ambiente', resp: 'Profits', dur: 'até 5 dias úteis após a confirmação da hospedagem', quem: 'profits',
        resumo: 'O ambiente é instalado e homologado. O prazo começa a contar quando a hospedagem é confirmada.',
        entregas: ['Hospedagem confirmada', 'Ambiente acessível em empresa.e-clic.net', 'Primeiro acesso feito e senha trocada'],
        topicos: ['cad-1', 'hd-1']
      },
      {
        n: 3, t: 'Treinamento dos Administradores', resp: 'Profits / Cliente', dur: 'reunião de até 2 horas', quem: 'ambos',
        resumo: 'Capacitação de quem vai configurar o sistema: Cadastro, Planejamento e Horas & Despesas.',
        entregas: ['Permissões dos colaboradores configuradas', 'Fornecedores cadastrados', 'Feriados e recessos cadastrados', 'Aprovadores, bloqueios e alertas definidos'],
        topicos: ['cad-2', 'cad-3', 'hd-2', 'plan-1']
      },
      {
        n: 4, t: 'Configuração do Projeto Piloto', resp: 'Cliente (com apoio do Suporte Técnico)', dur: 'a definir', quem: 'cliente',
        resumo: 'Um projeto real é configurado de ponta a ponta para validar o que foi aprendido no treinamento.',
        entregas: ['Projeto, disciplinas e usuários cadastrados', 'Diretórios, fluxos e revisões definidos', 'Planilhas de carga preenchidas', 'Horas e despesas de teste lançadas'],
        topicos: ['doc-2', 'plan-2', 'hd-3']
      },
      {
        n: 5, t: 'Consultoria com Especialista', resp: 'Profits / Cliente', dur: 'reunião de até 2 horas', quem: 'ambos',
        resumo: 'Validação da configuração do projeto piloto por um especialista da Profits.',
        entregas: ['Configuração revisada', 'Ajustes anotados', 'Dúvidas abertas registradas'],
        topicos: ['doc-3', 'hd-4', 'plan-3']
      },
      {
        n: 6, t: 'Treinamento dos Usuários', resp: 'Profits / Cliente', dur: 'reunião de até 2 horas', quem: 'ambos',
        resumo: 'As turmas são montadas pelo coordenador do projeto. Aqui entram os usuários finais de cada módulo.',
        entregas: ['Turmas e agenda definidas pelo coordenador', 'Manual interno de uso entregue', 'Ensaio no simulado feito'],
        topicos: ['doc-3', 'doc-4', 'hd-3', 'hd-4']
      },
      {
        n: 7, t: 'Operação Assistida', resp: 'Profits', dur: 'tempo necessário', quem: 'profits',
        resumo: 'Acompanhamento do uso real: dúvidas, ajustes de configuração e leitura dos primeiros relatórios.',
        entregues: [],
        entregas: ['Primeiros relatórios e indicadores lidos', 'Dúvidas frequentes viram manual interno', 'Canal com o suporte definido'],
        topicos: ['doc-5', 'hd-5', 'hd-6', 'doc-6']
      }
    ],

    /* "Para hoje": o que estudar em cada etapa. */
    hoje: {
      1: [
        { m: 'doc', t: 'doc-1', txt: 'Conhecer o sistema: acesso, app e validador' },
        { m: 'cad', t: 'cad-1', txt: 'Ver o que o módulo de Cadastro guarda' }
      ],
      2: [
        { m: 'cad', t: 'cad-1', txt: 'Primeiro acesso: trocar a senha 123456 e validar o e-mail' },
        { m: 'hd', t: 'hd-1', txt: 'Abrir o dashboard de Horas & Despesas e ler o layout' }
      ],
      3: [
        { m: 'cad', t: 'cad-2', txt: 'Cadastrar usuários e permissões por módulo' },
        { m: 'hd', t: 'hd-2', txt: 'Configurar aprovadores, mensagens e bloqueios' },
        { m: 'plan', t: 'plan-1', txt: 'Entender o que o módulo de Planejamento faz' }
      ],
      4: [
        { m: 'doc', t: 'doc-2', txt: 'Configurar diretórios, fluxos, revisões e codificação' },
        { m: 'plan', t: 'plan-2', txt: 'Preencher as planilhas de carga no gerador' },
        { m: 'hd', t: 'hd-3', txt: 'Lançar horas, despesas e subcontratações de teste' }
      ],
      5: [
        { m: 'doc', t: 'doc-3', txt: 'Revisar check-out, check-in, fluxo e ações em lote' },
        { m: 'hd', t: 'hd-4', txt: 'Revisar o fluxo de aprovação' },
        { m: 'plan', t: 'plan-3', txt: 'Escrever o manual interno de lançamento' }
      ],
      6: [
        { m: 'doc', t: 'doc-4', txt: 'Emitir documentos: GRD, distribuição e mídia' },
        { m: 'hd', t: 'hd-3', txt: 'Treinar o lançamento de horas no dia a dia' },
        { m: 'doc', t: 'doc-3', txt: 'Fazer o ensaio no simulado' }
      ],
      7: [
        { m: 'doc', t: 'doc-5', txt: 'Ler relatórios e indicadores do projeto' },
        { m: 'hd', t: 'hd-5', txt: 'Acompanhar saldos e horas não aprovadas' },
        { m: 'doc', t: 'doc-6', txt: 'Conectar o Power BI e revisar as perguntas frequentes' }
      ]
    },

    /* Planilhas modelo. As três primeiras são os arquivos enviados; as demais
       saem das colunas descritas nos manuais de Cadastro, H&D e Documentos. */
    templates: [
      {
        id: 'datas', nome: 'Datas e Custos', modulo: 'plan', arquivo: 'modelos/Datas e Custos.csv',
        origem: 'Planilha enviada (Planejamento)',
        sep: ';', cabecalho: 'CÓDIGO;DATA INÍCIO;DATA FIM;CUSTO DIRETO;DIRETÓRIO', fim: '',
        nota: 'No arquivo enviado, a linha de exemplo termina com ponto e vírgula: o campo DIRETÓRIO está vazio. O gerador mantém a mesma quantidade de separadores do cabeçalho.',
        cols: [
          { k: 'codigo', t: 'CÓDIGO', tipo: 'txt', obrig: true, ex: 'pr.1001-com-aaa-ad-001', dica: 'Código do documento, igual ao do E-CLIC' },
          { k: 'inicio', t: 'DATA INÍCIO', tipo: 'data', obrig: true, ex: '18/12/2025' },
          { k: 'fim', t: 'DATA FIM', tipo: 'data', obrig: true, ex: '18/12/2025' },
          { k: 'custo', t: 'CUSTO DIRETO', tipo: 'num', obrig: true, ex: '100' },
          { k: 'dir', t: 'DIRETÓRIO', tipo: 'txt', obrig: false, ex: '', dica: 'Opcional no exemplo enviado' }
        ],
        exemplo: [{ codigo: 'pr.1001-com-aaa-ad-001', inicio: '18/12/2025', fim: '18/12/2025', custo: '100', dir: '' }]
      },
      {
        id: 'atividades', nome: 'Planejamento de atividades', modulo: 'plan', arquivo: 'modelos/Planejamento_Atividade.csv',
        origem: 'Planilha enviada (Planejamento)',
        sep: ';', cabecalho: 'Disciplina; Atividade; Data Inicial; Data Final; Status; Produtiva; Custo Direto;', fim: ';',
        nota: 'O cabeçalho do arquivo enviado tem espaço depois de cada ponto e vírgula e um separador no fim. O gerador reproduz o cabeçalho como está. Os valores aceitos em Status e Produtiva não estão no material: confirme com o administrador do sistema.',
        cols: [
          { k: 'disc', t: 'Disciplina', tipo: 'lista', opcoes: 'disciplinas', obrig: true, ex: 'Elétrica' },
          { k: 'ativ', t: 'Atividade', tipo: 'txt', obrig: true, ex: 'Elaboração' },
          { k: 'inicio', t: 'Data Inicial', tipo: 'data', obrig: true, ex: '05/01/2026' },
          { k: 'fim', t: 'Data Final', tipo: 'data', obrig: true, ex: '16/01/2026' },
          { k: 'status', t: 'Status', tipo: 'txt', obrig: false, ex: '', dica: 'Valores a confirmar' },
          { k: 'prod', t: 'Produtiva', tipo: 'txt', obrig: false, ex: '', dica: 'Valores a confirmar' },
          { k: 'custo', t: 'Custo Direto', tipo: 'num', obrig: false, ex: '100' }
        ],
        exemplo: []
      },
      {
        id: 'subplan', nome: 'Subcontratações (planejamento)', modulo: 'plan', arquivo: 'modelos/Subcontratações.csv',
        origem: 'Planilha enviada (Planejamento)',
        sep: ';', cabecalho: 'Item;Subitem;Data da Conclusão;Valor;Observações', fim: '',
        nota: 'O arquivo enviado tem só o cabeçalho. Item e Subitem são os mesmos campos usados no lançamento de horas.',
        cols: [
          { k: 'item', t: 'Item', tipo: 'txt', obrig: true, ex: '' },
          { k: 'subitem', t: 'Subitem', tipo: 'txt', obrig: false, ex: '' },
          { k: 'data', t: 'Data da Conclusão', tipo: 'data', obrig: true, ex: '20/02/2026' },
          { k: 'valor', t: 'Valor', tipo: 'num', obrig: true, ex: '1500' },
          { k: 'obs', t: 'Observações', tipo: 'txt', obrig: false, ex: '' }
        ],
        exemplo: []
      },
      {
        id: 'colab', nome: 'Colaboradores em lote', modulo: 'cad', arquivo: null,
        origem: 'Manual de Cadastro · Rev. 3 · p. 7',
        sep: ';', cabecalho: 'Nome;Cargo;Área;Telefone*;Celular*;E-mail;Endereço*;Carga Horária;Valor Hora;Licença / Férias 1*;Licença / Féria 2*;Serviços Adicionais;Sábado;Domingo/Feriado', fim: '',
        nota: 'Colunas na ordem exata do manual. As que têm asterisco são opcionais. Carga Horária e Valor Hora são obrigatórias no cadastro individual; os percentuais (Serviços Adicionais, Sábado, Domingo/Feriado) acrescem ao valor da hora.',
        cols: [
          { k: 'nome', t: 'Nome', tipo: 'txt', obrig: true, ex: 'Maria Silva' },
          { k: 'cargo', t: 'Cargo', tipo: 'txt', obrig: true, ex: 'Engenheira' },
          { k: 'area', t: 'Área', tipo: 'txt', obrig: true, ex: 'Elétrica' },
          { k: 'tel', t: 'Telefone*', tipo: 'txt', obrig: false, ex: '' },
          { k: 'cel', t: 'Celular*', tipo: 'txt', obrig: false, ex: '' },
          { k: 'email', t: 'E-mail', tipo: 'email', obrig: true, ex: 'maria@empresa.com.br' },
          { k: 'end', t: 'Endereço*', tipo: 'txt', obrig: false, ex: '' },
          { k: 'ch', t: 'Carga Horária', tipo: 'num', obrig: true, ex: '40' },
          { k: 'vh', t: 'Valor Hora', tipo: 'num', obrig: true, ex: '120' },
          { k: 'lic1', t: 'Licença / Férias 1*', tipo: 'txt', obrig: false, ex: '' },
          { k: 'lic2', t: 'Licença / Féria 2*', tipo: 'txt', obrig: false, ex: '' },
          { k: 'adic', t: 'Serviços Adicionais', tipo: 'num', obrig: false, ex: '0' },
          { k: 'sab', t: 'Sábado', tipo: 'num', obrig: false, ex: '0' },
          { k: 'dom', t: 'Domingo/Feriado', tipo: 'num', obrig: false, ex: '0' }
        ],
        exemplo: []
      },
      {
        id: 'subhd', nome: 'Subcontratações em lote', modulo: 'hd', arquivo: null,
        origem: 'Manual de Horas e Despesas · Rev. 3 · p. 13',
        sep: ';', cabecalho: 'Solicitação Pagamento;Disciplina; Categoria;Nome;Item;Subitem;Aprovador;Data da Conclusão;Valor;Observações', fim: '',
        nota: 'As colunas são as mesmas do cadastro individual de subcontratações. " Categoria" aparece com espaço antes no manual; o gerador mantém o cabeçalho como está.',
        cols: [
          { k: 'sol', t: 'Solicitação Pagamento', tipo: 'txt', obrig: true, ex: 'SP-001' },
          { k: 'disc', t: 'Disciplina', tipo: 'lista', opcoes: 'disciplinas', obrig: true, ex: 'Elétrica' },
          { k: 'cat', t: 'Categoria', tipo: 'txt', obrig: true, ex: '' },
          { k: 'nome', t: 'Nome', tipo: 'txt', obrig: true, ex: 'Fornecedor X' },
          { k: 'item', t: 'Item', tipo: 'txt', obrig: true, ex: '' },
          { k: 'subitem', t: 'Subitem', tipo: 'txt', obrig: false, ex: '' },
          { k: 'apr', t: 'Aprovador', tipo: 'txt', obrig: true, ex: '' },
          { k: 'data', t: 'Data da Conclusão', tipo: 'data', obrig: true, ex: '20/02/2026' },
          { k: 'valor', t: 'Valor', tipo: 'num', obrig: true, ex: '1500' },
          { k: 'obs', t: 'Observações', tipo: 'txt', obrig: false, ex: '' }
        ],
        exemplo: []
      },
      {
        id: 'revisoes', nome: 'Tabela de revisões', modulo: 'doc', arquivo: null,
        origem: 'Manual de Documentos · Rev. 8 · p. 47',
        sep: ';', cabecalho: 'revisão;ordem', fim: '',
        nota: 'Duas colunas: revisão e ordem. O modelo pode ser baixado no próprio sistema. Revisões em uso não podem ser excluídas e o nome não muda depois de criado: para mudar, exclua e crie outra.',
        cols: [
          { k: 'rev', t: 'revisão', tipo: 'txt', obrig: true, ex: '0' },
          { k: 'ordem', t: 'ordem', tipo: 'num', obrig: true, ex: '1' }
        ],
        exemplo: [{ rev: '0', ordem: '1' }, { rev: 'A', ordem: '2' }, { rev: 'B', ordem: '3' }]
      },
      {
        id: 'checklist', nome: 'Checklist padrão (perguntas)', modulo: 'doc', arquivo: null,
        origem: 'Manual de Documentos · Rev. 8 · p. 76',
        sep: ';', cabecalho: 'pergunta', fim: '',
        nota: 'Coluna única, com uma pergunta por linha. A planilha em branco é baixada no sistema, em Tabelas Auxiliares > Checklist Padrão.',
        cols: [
          { k: 'pergunta', t: 'pergunta', tipo: 'txt', obrig: true, ex: 'O título do documento confere com a lista de documentos?' }
        ],
        exemplo: []
      }
    ],

    disciplinas: ['Administração', 'Arquitetura', 'Barragens', 'Civil', 'Coordenação e Gerenciamento', 'Elétrica', 'Engenharia Ambiental', 'Engenharia de Processos', 'Eng. Seg. Higiene do Trabalho', 'Engenharia Geral', 'Estrutura Metálica', 'Estruturas', 'Gerencia de Empreendimento', 'Gestão da Qualidade', 'Instrumentação e Controle', 'Mecânica', 'Mecânica Solos', 'Processo', 'Projeto Básico', 'Serviço de apoio Eng. Civil', 'Sistema de Gestão Integrada', 'Sistemas', 'Suprimentos', 'Testes de produtos', 'Tubulação'],

    tiposDoc: ['ANALISE DE BI', 'ANÁLISE DE VIABILIDADE TÉCNICA', 'ATAS DE REUNIÃO', 'BALANÇO DE MASSAS', 'CARTA CONVITE', 'CHECK LIST', 'CRITÉRIOS DE PROJETO', 'CRONOGRAMA', 'CURVA S', 'DADOS DE ENTRADA DO PROJETO', 'DATA BOOK', 'DESCRIÇÃO DO PROCESSO', 'DESENHO', 'DIAGRAMA DE COMANDO', 'DOC. TÉCNICO DE CONTRATAÇÃO', 'E-MAIL', 'ESPECIFICAÇÃO TÉCNICA', 'ESTUDOS', 'FLUXOGRAMA DE PROCESSO', 'FOLHA DE DADOS', 'LISTA DE CABOS', 'LISTA DE CARGAS ELETRICAS', 'LISTA DE DOCUMENTOS DO PROJETO', 'LISTA DE EQUIPAMENTOS', 'LISTA DE INSTRUMENTOS', 'LISTA DE MATERIAIS COMERCIAIS', 'LISTA DE MOTORES', 'LISTA DE PENDÊNCIAS DO PROJETO', 'LISTA DE SOBRESSALENTES', 'MANUAL DE OPERAÇÃO', 'MEMÓRIA DE CÁLCULO', 'MEMORIAL DESCRITIVO', 'NORMAS E PROCEDIMENTOS', 'ORDEM DE COMPRA', 'PARECER COMERCIAL', 'PARECER TÉCNICO', 'PEDIDO DE COMPRA', 'PLANO DE INSPEÇÃO E TESTE', 'PROCEDIMENTO', 'PROPOSTA COMERCIAL', 'RELATORIO DE AVANÇO', 'RELATÓRIO FOTOGRÁFICO', 'RELATÓRIO TÉCNICO', 'RELATÓRIO TECNICO DE PESQUISA', 'REQUISIÇÃO DE COMPRA', 'REQUISIÇÃO TÉCNICA', 'ROMANEIO', 'TERMO DE ACEITE', 'TERMO DE GARANTIA'],

    manuais: [
      { id: 'doc', t: 'Manual do Sistema · Módulo de Documentos', rev: 'Revisão 8', pgs: 105, arq: 'docs/Manual_Documento.pdf', cor: 'doc', resumo: 'Acesso, configurações, controle, emissão, relatórios, indicadores, plugins e perguntas frequentes.' },
      { id: 'cad', t: 'Manual de Uso · Módulo de Cadastro', rev: 'Revisão 3', pgs: 12, arq: 'docs/Manual_Saprod_CADASTRO.pdf', cor: 'cad', resumo: 'Clientes, fornecedores, colaboradores, projetos, disciplinas, usuários e tabelas auxiliares.' },
      { id: 'hd', t: 'Manual de Uso · Módulo de Horas e Despesas', rev: 'Revisão 3', pgs: 22, arq: 'docs/Manual_Saprod_HORAS_E_DESPESAS.pdf', cor: 'hd', resumo: 'Configurações, lançamento, aprovação, relatórios de saldo e perguntas frequentes.' },
      { id: 'kick', t: 'Kick-Off · Planejamento + Horas & Despesas', rev: 'R3', pgs: 7, arq: 'docs/E-CLIC - Plan e H&D - Kick-Off - R3.pdf', cor: 'plan', resumo: 'Equipe, etapas da implantação, conteúdo do treinamento dos administradores e próximos passos.' }
    ],

    /* Material público do E-CLIC que complementa os manuais. */
    leituras: [
      { t: 'Controle de Versão de Documentos: Tudo o que Você Precisa Saber', fonte: 'Blog E-CLIC · 25/06/2026', url: 'https://e-clic.net/blog/controle-de-versao-de-documentos-tudo-o-que-voce-precisa-saber/', resumo: 'Revisões numéricas, alfabéticas ou combinadas; check-in e check-out; aprovação; histórico e auditoria. Liga o versionamento a integridade, confidencialidade, disponibilidade e rastreabilidade.' },
      { t: 'Conformidade documental em ambientes de engenharia', fonte: 'Blog E-CLIC · 04/08/2026', url: 'https://e-clic.net/blog/conformidade-documental-em-ambientes-de-engenharia-como-fortalecer-controles-reduzir-riscos-e-apoiar-auditorias/', resumo: 'O que é conformidade documental e como ela se apoia em ISO 9001 (informação documentada), ISO 55001 (gestão de ativos) e ISO/IEC 27001 (segurança da informação), além de normas de contratantes.' },
      { t: 'Como aumentar a eficiência operacional com a gestão das informações de engenharia', fonte: 'Blog E-CLIC · 22/07/2026', url: 'https://e-clic.net/blog/como-aumentar-a-eficiencia-operacional-por-meio-da-gestao-estrategica-das-informacoes-de-engenharia/', resumo: 'Padronização, metadados, fluxos de aprovação, permissões e busca por conteúdo: por que GED e EDMS são mais do que pastas compartilhadas.' },
      { t: 'Onde os gerentes de projeto se encaixam na gestão da informação', fonte: 'Blog E-CLIC · 30/06/2026', url: 'https://e-clic.net/blog/onde-os-gerentes-de-projeto-se-encaixam-na-gestao-da-informacao-ao-longo-do-ciclo-de-vida-de-ativos/', resumo: 'O papel do gerente na consistência da informação, na integração entre equipes e na transição do projeto para a operação (dossiê técnico completo).' },
      { t: 'O verdadeiro custo da gestão "gratuita" de documentos de engenharia', fonte: 'Blog E-CLIC · 11/08/2026', url: 'https://e-clic.net/blog/o-verdadeiro-custo-da-gestao-gratuita-de-documentos-de-engenharia/', resumo: 'Por que repositórios genéricos não atendem à engenharia: revisões frequentes, aprovação formal, uso simultâneo e ciclo de vida dos ativos.' },
      { t: 'Perguntas frequentes do E-CLIC', fonte: 'e-clic.net/duvidas', url: 'https://e-clic.net/duvidas/', resumo: 'Hospedagem, suporte, customização, modelos de assinatura e compra, migração, tipos de arquivo aceitos, PWA, atualizações e licenças.' },
      { t: 'Módulos do E-CLIC', fonte: 'e-clic.net/modulos', url: 'https://e-clic.net/modulos/', resumo: 'Além de Documentos, Horas e Despesas e Planejamento: Produtividade, Inspeção de Soldas, Fabricação e Montagem, Admissão, Segurança e Medicina e Gestão de Projetos.' }
    ],

    /* Papéis do kick-off (sem dados pessoais: os contatos estão no próprio kick-off). */
    equipe: [
      { papel: 'Coordenação / ponto focal', quem: 'Profits', nota: 'Ponto focal para fatos, comunicações e solicitações do projeto; coordena as definições da configuração inicial; monta turmas e agenda treinamentos.' },
      { papel: 'Treinamento', quem: 'Profits', nota: 'Conduz os treinamentos de administradores e usuários.' },
      { papel: 'Apoio', quem: 'Suporte Profits', nota: 'suporte@profitsconsulting.com.br · (21) 4105-5441, em horário comercial.' },
      { papel: 'Coordenador do projeto', quem: 'Cliente', nota: 'Ponto focal do lado do cliente; define a configuração inicial junto com a Profits.' },
      { papel: 'Administradores do sistema', quem: 'Cliente', nota: 'Configuram novos projetos e áreas, esclarecem dúvidas, falam com o suporte e treinam novos colaboradores.' }
    ]
  };
})();
