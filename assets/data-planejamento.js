/* Núcleo · E-CLIC — módulo de Planejamento (prévia).
   Não há manual deste módulo entre os arquivos enviados. O conteúdo vem do
   kick-off "E-CLIC - Plan e H&D - Kick-Off - R3", das planilhas de carga enviadas
   e dos relatórios de saldo descritos no manual de Horas e Despesas.
   Tudo o que tem selo de prévia muda quando o manual do módulo chegar. */
(function () {
  'use strict';
  var N = (window.NUCLEO = window.NUCLEO || {});
  N.modulos = N.modulos || {};

  N.modulos.plan = {
    id: 'plan', nome: 'Planejamento', cor: 'plan',
    resumo: 'Alocação de usuários, planejamento de atividades, documentos, despesas gerais e fornecedores.',
    fonte: 'Kick-Off R3 + planilhas de carga (prévia)',
    topicos: [
      {
        id: 'plan-1', n: 1, titulo: 'O que o módulo faz',
        resumo: 'As cinco frentes do treinamento dos administradores',
        previa: true,
        fonte: 'Kick-Off R3 · slides 4 e 5 · site e-clic.net/modulos',
        chamada: 'O módulo de Planejamento é apresentado no kick-off como "planejamento de documentos e atividades". O treinamento dos administradores cobre cinco frentes. O manual detalhado deste módulo não está entre os arquivos enviados: este tópico é uma prévia.',
        secoes: [
          { v: 'conceito', t: 'Planejamento de documentos e atividades', p: 'Na página pública de módulos do E-CLIC, o módulo de Planejamento é descrito como "planejamento de documentos e atividades". No kick-off, ele aparece ao lado de Horas & Despesas, e os dois são implantados juntos.' },
          { v: 'conceito', t: 'As cinco frentes do treinamento', p: 'O conteúdo do treinamento dos administradores para o módulo de Planejamento, conforme o kick-off:', lista: ['Alocação de usuários', 'Planejamento de atividades', 'Planejamento de documentos', 'Planejamento de despesas gerais', 'Alocação de fornecedores'] },
          { v: 'conceito', t: 'Planejamento dos custos', p: 'O manual de Horas e Despesas descreve o planejamento dos custos referentes às atividades, aos documentos e às despesas gerais, e o planejamento da alocação dos profissionais que irão atuar nos projetos. São os mesmos objetos que aparecem nas planilhas de carga enviadas.' },
          { v: 'conceito', t: 'A ponte com Horas & Despesas', p: 'O que é planejado aqui é consumido lá. O módulo de Horas e Despesas traz o controle de saldo dos valores orçados para as atividades, os documentos e as despesas gerais, e os relatórios de saldo mostram o resultado: Saldo – Atividades, Saldo – Documentos, Saldo – Despesas e Saldo – Projeto.' },
          { v: 'conceito', t: 'A ponte com Documentos', p: 'O planejamento de documentos parte dos documentos cadastrados no módulo de Documentos. No módulo de Horas e Despesas, as informações dos documentos são cadastradas automaticamente a partir do módulo de Documentos, o que permite controlar as horas trabalhadas por documento. A planilha "Datas e Custos" usa o CÓDIGO do documento como chave.' },
          { v: 'conceito', t: 'O que ainda falta', p: 'O material enviado não traz telas, campos ou regras do módulo de Planejamento. Antes de configurar o projeto piloto, peça à Profits o manual do módulo ou registre as decisões na consultoria com especialista (etapa 5).' },

          { v: 'passo', t: 'Roteiro de preparação para o treinamento', passos: ['Liste os usuários que serão alocados e em quais projetos.', 'Liste as atividades que serão planejadas, por disciplina.', 'Reúna os documentos do projeto que terão datas e custos planejados.', 'Liste as despesas gerais previstas.', 'Liste os fornecedores que serão alocados.', 'Leve as listas para o treinamento dos administradores.'] }
        ],
        tabela: {
          titulo: 'O que planejar e onde isso aparece',
          cols: ['Objeto do planejamento', 'Onde é usado depois', 'Evidência no material'],
          linhas: [
            ['Alocação de usuários', 'Define quem pode lançar horas no período em que está alocado', 'Kick-Off, slide 5; FAQ do manual de H&D sobre período de alocação'],
            ['Atividades', 'Itens e subitens do lançamento de horas; Saldo – Atividades', 'Kick-Off, slide 5; planilha Planejamento_Atividade'],
            ['Documentos', 'Horas por documento; Saldo – Documentos', 'Kick-Off, slide 5; planilha Datas e Custos'],
            ['Despesas gerais', 'Lançamento de despesas; Saldo – Despesas', 'Kick-Off, slide 5; manual de H&D'],
            ['Fornecedores', 'Subcontratações e alocação de fornecedores', 'Kick-Off, slide 5; planilha Subcontratações']
          ]
        },
        lentes: {
          enxergar: 'Planejar é decidir antes quanto tempo, quanto dinheiro e quem vai gastar em cada atividade e em cada documento. Horas & Despesas só consegue medir o realizado porque alguém planejou o previsto.',
          passo: ['Liste usuários, atividades, documentos, despesas e fornecedores.', 'Defina datas e custos.', 'Carregue as planilhas de carga.', 'Acompanhe os saldos em Horas & Despesas.'],
          dia: 'O planejamento é feito no início do projeto e ajustado quando o escopo muda. Os saldos mostram se o ajuste está dentro do orçamento.',
          trabalho: 'A planilha "Datas e Custos" enviada tem uma linha de exemplo com o código pr.1001-com-aaa-ad-001, datas de início e fim em 18/12/2025 e custo direto 100. É o formato que o gerador deste site reproduz.',
          erro: 'Querer lançar horas sem ter planejado item e subitem, planejar documentos que não estão cadastrados no módulo de Documentos e tratar o planejamento como algo que se faz uma única vez.'
        },
        lab: 'csv'
      },

      {
        id: 'plan-2', n: 2, titulo: 'Planilhas de carga',
        resumo: 'Datas e Custos, Planejamento de atividades e Subcontratações',
        previa: true,
        fonte: 'Planilhas enviadas + Manual de Documentos · Rev. 8 · p. 58–59',
        chamada: 'As três planilhas enviadas mostram o formato esperado pelo módulo de Planejamento. O gerador do laboratório monta arquivos CSV com os mesmos cabeçalhos.',
        secoes: [
          { v: 'conceito', t: 'Datas e Custos', p: 'Cabeçalho: <code>CÓDIGO;DATA INÍCIO;DATA FIM;CUSTO DIRETO;DIRETÓRIO</code>. A linha de exemplo é <code>pr.1001-com-aaa-ad-001;18/12/2025;18/12/2025;100;</code>, com o campo DIRETÓRIO vazio. Cada linha liga um documento do projeto a uma janela de datas e a um custo direto.', alerta: 'O exemplo termina com ponto e vírgula porque o último campo está vazio. O gerador mantém a mesma quantidade de separadores do cabeçalho.' },
          { v: 'conceito', t: 'Planejamento de atividades', p: 'Cabeçalho: <code>Disciplina; Atividade; Data Inicial; Data Final; Status; Produtiva; Custo Direto;</code>. O arquivo enviado tem apenas o cabeçalho, com espaço depois de cada ponto e vírgula e um separador no fim. Os valores aceitos em Status e Produtiva não aparecem no material: confirme com o administrador do sistema.' },
          { v: 'conceito', t: 'Subcontratações', p: 'Cabeçalho: <code>Item;Subitem;Data da Conclusão;Valor;Observações</code>. O arquivo enviado tem apenas o cabeçalho. Item e Subitem são os mesmos campos usados no lançamento de horas.' },
          { v: 'conceito', t: 'O que o manual de Documentos diz sobre planilhas', p: 'O manual de Documentos explica a lógica geral das planilhas de carga: os modelos são baixados no botão "?" das ações em lote; a planilha de cadastro não exige arquivo, apenas o registro; se o projeto tiver atributos adicionais, eles devem constar no fim da planilha; e a planilha precisa estar em CSV, sem quebras de linha dentro das células. A mensagem "quantidade diferente de registros" indica colunas a mais ou a menos.' },
          { v: 'conceito', t: 'Codificação e diretório', p: 'A planilha Datas e Custos tem uma coluna DIRETÓRIO. No módulo de Documentos, diretório é a pasta onde o documento fica, e a regra de codificação pode gerar o código automaticamente. Se o projeto usar codificação automática, o código da planilha precisa seguir a mesma regra.' },

          { v: 'passo', t: 'Montar uma planilha de carga', passos: ['Escolha o modelo: Datas e Custos, Planejamento de atividades ou Subcontratações.', 'Preencha uma linha por documento, atividade ou subcontratação.', 'Use datas no formato do padrão regional da empresa (dd/mm/aaaa no exemplo enviado).', 'Não use quebra de linha dentro de uma célula.', 'Salve em CSV, com o separador do padrão regional.', 'Confira se a quantidade de colunas é a mesma do cabeçalho.'], nota: 'O gerador do laboratório faz a validação e a exportação com o separador ponto e vírgula, que é o padrão dos arquivos enviados.' },

          { v: 'planilha', t: 'Datas e Custos', cols: ['Coluna', 'Conteúdo', 'Exemplo'], linhas: [['CÓDIGO', 'Código do documento', 'pr.1001-com-aaa-ad-001'], ['DATA INÍCIO', 'Data de início planejada', '18/12/2025'], ['DATA FIM', 'Data de fim planejada', '18/12/2025'], ['CUSTO DIRETO', 'Custo direto planejado', '100'], ['DIRETÓRIO', 'Pasta do documento (vazio no exemplo)', '']], nota: 'Arquivo original: modelos/Datas e Custos.csv', tpl: 'datas' },
          { v: 'planilha', t: 'Planejamento de atividades', cols: ['Coluna', 'Conteúdo', 'Exemplo'], linhas: [['Disciplina', 'Disciplina do projeto', 'Elétrica'], ['Atividade', 'Atividade a planejar', 'Elaboração'], ['Data Inicial', 'Início planejado', '05/01/2026'], ['Data Final', 'Fim planejado', '16/01/2026'], ['Status', 'Valores a confirmar', ''], ['Produtiva', 'Valores a confirmar', ''], ['Custo Direto', 'Custo direto planejado', '100']], nota: 'Arquivo original: modelos/Planejamento_Atividade.csv', tpl: 'atividades' },
          { v: 'planilha', t: 'Subcontratações', cols: ['Coluna', 'Conteúdo', 'Exemplo'], linhas: [['Item', 'Item do planejamento', ''], ['Subitem', 'Subitem do planejamento', ''], ['Data da Conclusão', 'Data prevista de conclusão', '20/02/2026'], ['Valor', 'Valor da subcontratação', '1500'], ['Observações', 'Texto livre, sem quebras de linha', '']], nota: 'Arquivo original: modelos/Subcontratações.csv', tpl: 'subplan' }
        ],
        tabela: {
          titulo: 'As três planilhas enviadas',
          cols: ['Planilha', 'Chave', 'Para quê'],
          linhas: [
            ['Datas e Custos', 'CÓDIGO do documento', 'Planejar datas e custo direto dos documentos'],
            ['Planejamento de atividades', 'Disciplina + Atividade', 'Planejar atividades com datas, status e custo'],
            ['Subcontratações', 'Item + Subitem', 'Planejar subcontratações com data de conclusão e valor']
          ]
        },
        lentes: {
          enxergar: 'Planilha de carga é a ponte entre a planilha de controle da equipe e o sistema. A regra é simples: mesma ordem de colunas, mesma quantidade de colunas, sem quebra de linha, em CSV.',
          passo: ['Baixe ou gere o modelo.', 'Preencha as linhas.', 'Valide datas e números.', 'Exporte em CSV.', 'Carregue no sistema.'],
          dia: 'Quem mantém a planilha de controle do projeto costuma ser quem preenche a carga. Vale ter um arquivo por projeto, versionado, para saber o que foi enviado.',
          trabalho: 'O gerador deste site já vem com a linha de exemplo da planilha Datas e Custos e com as 25 disciplinas na lista da coluna Disciplina.',
          erro: 'Trocar a ordem das colunas, usar ponto e vírgula dentro de uma observação sem aspas, deixar uma data em formato americano, colocar quebra de linha numa célula e esquecer colunas de atributos adicionais do projeto.'
        },
        lab: 'csv'
      },

      {
        id: 'plan-3', n: 3, titulo: 'Boas práticas e próximos passos',
        resumo: 'Manual interno, rotina de lançamento e quem procurar',
        previa: true,
        fonte: 'Kick-Off R3 · slides 3, 5 e 6',
        chamada: 'O kick-off deixa três recados: escreva um manual interno de uso, combine a rotina de lançamento e defina quem responde por cada frente.',
        secoes: [
          { v: 'conceito', t: 'Manual interno de uso', p: 'A Profits recomenda elaborar um manual interno de uso do sistema, contemplando:', lista: ['Orientações para lançamento de férias, recesso, apoio, reuniões e atividades fora de escopo', 'Exemplos práticos e regras por tipo de atividade', 'Política de lançamento retroativo, com prazos e exceções bem definidos', 'Incentivo ao registro diário ou semanal das atividades, evitando perda de informações'] },
          { v: 'conceito', t: 'Política de lançamento retroativo', p: 'No módulo de Horas e Despesas, o período de cadastro é configurado em Configurações > Geral, com os campos Padrão, Ampliados e Permanência. A política interna deve dizer quantos dias são aceitos, quem libera o cadastro ampliado e em que casos. O relatório "Horas – Desbloqueio janela de dias" mostra quem solicitou mais vezes.' },
          { v: 'conceito', t: 'Coordenador do projeto', p: 'É o ponto focal para todos os fatos, comunicações e solicitações referentes ao projeto. Coordena as definições para a configuração inicial do sistema e monta as turmas e agenda os treinamentos.' },
          { v: 'conceito', t: 'Administradores do sistema', p: 'Realizam as configurações de novos projetos e áreas no sistema, esclarecem dúvidas dos usuários, entram em contato com a equipe de Suporte Profits e realizam treinamento do sistema para novos colaboradores.' },
          { v: 'conceito', t: 'Próximos passos do kick-off', p: 'Dois passos imediatos: 1) definir os administradores, caso não tenham sido definidos; 2) entrar em contato para agendar a reunião do treinamento de administradores.' },

          { v: 'passo', t: 'Escrever o manual interno em uma tarde', passos: ['Reúna as regras que já existem na prática: o que é hora produtiva, o que é apoio, o que é reunião.', 'Defina a política de lançamento retroativo: prazo padrão, quem libera, exceções.', 'Escreva exemplos por tipo de atividade, com item e subitem.', 'Explique o que fazer em férias, recesso e feriados.', 'Defina a rotina: lançamento diário ou semanal, e quem aprova.', 'Publique em um diretório do próprio E-CLIC e avise a equipe.'] }
        ],
        tabela: {
          titulo: 'Quem faz o quê',
          cols: ['Papel', 'Responsabilidades', 'Quando acionar'],
          linhas: [
            ['Coordenador do projeto', 'Ponto focal; coordena a configuração inicial; monta turmas e agenda treinamentos', 'Decisões de escopo, agenda e comunicação'],
            ['Administradores do sistema', 'Configuram projetos e áreas, esclarecem dúvidas, falam com o suporte, treinam novos colaboradores', 'Dúvidas de uso e novos cadastros'],
            ['Responsável pelo projeto', 'Corrige dados de item, subitem, aprovador e alocação', 'Campos que não aparecem no lançamento'],
            ['Gerente', 'Solicita a abertura da janela de horas', 'Data fora do prazo padrão'],
            ['Suporte Profits', 'Manutenção, customizações e tempo de inatividade', 'Problema que o administrador não resolve']
          ]
        },
        lentes: {
          enxergar: 'Sistema novo não muda rotina sozinho. O manual interno é o que transforma a configuração do sistema em hábito da equipe.',
          passo: ['Defina os administradores.', 'Agende o treinamento dos administradores.', 'Escreva o manual interno.', 'Treine os usuários com exemplos reais.', 'Acompanhe os primeiros meses.'],
          dia: 'A rotina de lançamento precisa ser combinada: quem lança, com que frequência, quem aprova e o que acontece quando alguém atrasa.',
          trabalho: 'O manual interno pode ficar em um diretório do tipo Simples ou Template no próprio E-CLIC, para que todos acessem a versão atual.',
          erro: 'Deixar o manual interno para depois do treinamento dos usuários, não definir quem libera o cadastro ampliado e centralizar tudo no suporte da Profits.'
        },
        lab: null
      }
    ]
  };
})();
