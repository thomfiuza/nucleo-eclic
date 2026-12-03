/* Núcleo · E-CLIC — módulo de Horas e Despesas.
   Fonte: "Manual de Uso do E-CLIC · Módulo de Horas e Despesas · Revisão 3" (22 páginas). */
(function () {
  'use strict';
  var N = (window.NUCLEO = window.NUCLEO || {});
  N.modulos = N.modulos || {};

  N.modulos.hd = {
    id: 'hd', nome: 'Horas e Despesas', cor: 'hd',
    resumo: 'Lançamento e aprovação de horas, despesas e subcontratações, com controle de saldo.',
    fonte: 'Manual de Horas e Despesas · Rev. 3',
    topicos: [
      {
        id: 'hd-1', n: 1, titulo: 'Acesso e dashboard',
        resumo: 'O que o módulo faz e o que o painel mostra',
        fonte: 'Manual de Horas e Despesas · Rev. 3 · p. 3–7',
        chamada: 'O módulo de Horas e Despesas planeja e acompanha as horas trabalhadas por documento e as despesas dos projetos. É a base da gestão de custos.',
        secoes: [
          { v: 'conceito', t: 'O que o módulo faz', p: 'Permite o planejamento e o acompanhamento de horas trabalhadas (por documento) e despesas nos projetos de engenharia. Suas funcionalidades são essenciais para a gestão dos custos dos projetos.' },
          { v: 'conceito', t: 'Funcionalidades', p: 'Seis frentes, todas ligadas entre si:', lista: ['<b>Planejamento dos custos</b>: custos referentes às atividades, documentos e despesas gerais', '<b>Planejamento de alocação</b>: alocação dos profissionais que irão atuar nos projetos', '<b>Integração com o módulo de Documentos</b>: cadastramento automático das informações dos documentos a partir do módulo de Documentos, o que permite o controle das horas trabalhadas por documento', '<b>Horas, despesas e subcontratações</b>: cadastramento e fluxo de aprovação', '<b>Controle de saldo do orçamento</b>: saldo dos valores orçados para as atividades, os documentos e as despesas gerais', '<b>Bloqueio de horas e despesas</b>: bloqueio de lançamentos com base em critérios pré-definidos', '<b>Mensagens automáticas</b>: notificações por e-mail, como aprovações pendentes e horas de serviços adicionais'] },
          { v: 'conceito', t: 'Acesso', p: 'O acesso é pelo mesmo endereço do sistema, com usuário e senha. O sistema é compatível com a última versão de todos os navegadores e permite acesso por computador, tablet ou smartphone. O botão da tela de login permite alterar a senha, e recomenda-se alterá-la no primeiro acesso. Após o login, para acessar o módulo de Horas e Despesas, basta selecionar o botão com o mesmo nome na tela inicial.' },
          { v: 'conceito', t: 'Dashboard', p: 'Traz um breve resumo do status de todas as horas sob responsabilidade do usuário, com gráficos, alertas de prazo e outras informações úteis. É a primeira tela depois do login no módulo.' },
          { v: 'conceito', t: 'Informações básicas: a tela', p: 'Como nos outros módulos: links das funcionalidades na parte superior esquerda; conteúdo detalhado na parte central; ícone que abre o manual em PDF na parte superior; botão de atualizar na parte inferior, botões de navegação e caixa de seleção do número de registros; botões de ação para adicionar, editar e excluir.' },

          { v: 'passo', t: 'Entrar no módulo e ler o dashboard', passos: ['Digite o endereço do sistema e informe usuário e senha.', 'Na tela inicial, selecione o botão HORAS E DESPESAS.', 'Leia o dashboard: status das horas sob sua responsabilidade, gráficos e alertas de prazo.', 'Use os links da parte superior esquerda para ir às telas de configuração, cadastro, aprovação e relatórios.'] }
        ],
        tabela: {
          titulo: 'O que usar e quando',
          cols: ['Tela', 'Para quê', 'Quando usar'],
          linhas: [
            ['Dashboard', 'Resumo das horas sob responsabilidade do usuário', 'Todo dia, ao abrir o módulo'],
            ['Configurações', 'Período de cadastro, ciclo de pagamento, aprovadores, mensagens e bloqueios', 'Na implantação e quando o projeto mudar'],
            ['Cadastro', 'Lançar horas, despesas e subcontratações', 'Rotina do colaborador'],
            ['Aprovação', 'Aprovar horas, despesas e subcontratações', 'Rotina do aprovador'],
            ['Tabelas auxiliares', 'Tipos de despesas e tipos de atividades', 'Antes do primeiro lançamento'],
            ['Relatórios', 'Resumos, saldos e históricos', 'Acompanhamento e fechamento']
          ]
        },
        lentes: {
          enxergar: 'Horas & Despesas é a folha de ponto do projeto. Cada hora lançada aponta para um item e um subitem, que são as atividades e os documentos planejados. Por isso o módulo conversa tanto com Documentos quanto com Planejamento.',
          passo: ['Entre no sistema.', 'Abra Horas e Despesas.', 'Veja o dashboard.', 'Configure o módulo antes de lançar.', 'Lance, aprove e acompanhe os saldos.'],
          dia: 'O dashboard é o ponto de partida: mostra o que está pendente, o que está perto do prazo e o que já foi aprovado.',
          trabalho: 'Como o módulo importa automaticamente as informações dos documentos cadastrados, o código do documento vira a referência para lançar horas. A lista de 49 tipos de documento do projeto ajuda a padronizar o que será planejado.',
          erro: 'Começar a lançar horas antes de configurar aprovadores e bloqueios, e esquecer que o projeto concluído (avanço acumulado em 100%) não aceita mais horas.'
        },
        lab: null
      },

      {
        id: 'hd-2', n: 2, titulo: 'Configurações',
        resumo: 'Período de cadastro, ciclo de pagamento, aprovadores, mensagens e bloqueios',
        fonte: 'Manual de Horas e Despesas · Rev. 3 · p. 8–11',
        chamada: 'Cinco telas definem como o módulo funciona: quando se pode lançar, quem aprova, quem é avisado e quando o lançamento é bloqueado.',
        secoes: [
          { v: 'conceito', t: 'Geral: período de cadastramento de horas', p: 'Configura o sistema em relação ao período de cadastramento de horas e ao ciclo de pagamento da empresa. Três campos:', lista: ['<b>Padrão</b>: o período de tempo retroativo durante o qual o usuário poderá cadastrar horas. Qualquer data fora desse período não estará disponível para cadastro', '<b>Ampliados</b>: número de dias que ficarão habilitados quando o cadastro ampliado for liberado', '<b>Permanência</b>: número de dias em que o cadastro ampliado ficará habilitado para o usuário'] },
          { v: 'conceito', t: 'Cadastro ampliado', p: 'Se for necessário cadastrar horas em alguma data fora do período padrão, o cadastro ampliado de horas deve ser habilitado no módulo Cadastro. Quando essa permissão é habilitada, o período retroativo disponível passa a ser o número de dias indicado no campo "Ampliados". Após o prazo de permanência configurado, a liberação do cadastro ampliado é desabilitada automaticamente.' },
          { v: 'conceito', t: 'Ciclo de pagamento', p: 'Preencha a data de início e a data de término e clique em Salvar. Caso o ciclo de pagamento da empresa seja do primeiro ao último dia do mês, basta marcar a caixa "Do 1º dia útil do mês".' },
          { v: 'conceito', t: 'Aprovadores', p: 'Cadastra os aprovadores de horas, despesas e subcontratações das disciplinas de cada projeto. Selecione o projeto, clique em Adicionar, indique aprovador, disciplina e tipo de aprovação, e salve. É possível selecionar mais de um aprovador e mais de uma disciplina por vez.' },
          { v: 'conceito', t: 'Mensagens por projeto', p: 'Configura as mensagens de e-mail enviadas aos usuários por projeto. Selecione o projeto no filtro da parte superior, escolha a mensagem desejada no grid, clique em Adicionar, selecione o(s) usuário(s) na lista e salve.' },
          { v: 'conceito', t: 'Mensagens por usuário', p: 'Configura as mensagens enviadas aos usuários individualmente. No momento, só é possível configurar mensagens sobre o bloqueio de cadastro de horas, que ocorre caso o funcionário não tenha cadastrado regularmente suas horas na semana e o período de cadastro esteja próximo do fim. Selecione a mensagem, clique em Adicionar, escolha o(s) usuário(s) e salve.' },
          { v: 'conceito', t: 'Bloqueios', p: 'Configura os possíveis bloqueios de cadastro de horas e/ou despesas de cada projeto. Selecione o projeto e preencha:', lista: ['<b>Configuração Bloqueio Atividades e Documentos</b>: "Bloquear quando estiver com % do total orçado", "Bloquear cadastramento dos tipos de horas" e "Bloquear cadastramento dos status"', '<b>Configuração Bloqueio Despesas Gerais</b>: "Bloquear quando estiver com % do total orçado"', '<b>Bloquear o botão de conclusão</b>: caixa de seleção', 'Salve'] },

          { v: 'passo', t: 'Configurar o período de cadastro de horas', passos: ['Abra Configurações > Geral.', 'Preencha "Padrão" com o período retroativo em que o usuário pode cadastrar horas.', 'Preencha "Ampliados" com o número de dias do cadastro ampliado.', 'Preencha "Permanência" com o número de dias em que o cadastro ampliado fica habilitado.', 'Clique em Salvar.'] },
          { v: 'passo', t: 'Configurar o ciclo de pagamento', passos: ['Abra Configurações > Geral.', 'Preencha a data de início e a data de término.', 'Clique em Salvar.', 'Se o ciclo for do primeiro ao último dia do mês, marque a caixa "Do 1º dia útil do mês".'] },
          { v: 'passo', t: 'Adicionar um aprovador', passos: ['Abra Configurações > Aprovadores.', 'Selecione o projeto.', 'Clique em Adicionar.', 'Indique aprovador, disciplina e tipo de aprovação.', 'Clique em Salvar.'], nota: 'É possível selecionar mais de um aprovador e mais de uma disciplina por vez.' },
          { v: 'passo', t: 'Configurar mensagens por projeto', passos: ['Abra Configurações > Mensagens por projeto.', 'Selecione o projeto no filtro superior.', 'Selecione a mensagem desejada no grid.', 'Clique em Adicionar.', 'Selecione o(s) usuário(s) na lista.', 'Clique em Salvar.'] },
          { v: 'passo', t: 'Configurar bloqueios do projeto', passos: ['Abra Configurações > Bloqueios.', 'Selecione o projeto.', 'Em "Configuração Bloqueio Atividades e Documentos", preencha o percentual do total orçado e marque os tipos de horas e os status que ficam bloqueados.', 'Em "Configuração Bloqueio Despesas Gerais", preencha o percentual do total orçado.', 'Se quiser, marque a opção de bloquear o botão de conclusão.', 'Clique em Salvar.'] }
        ],
        tabela: {
          titulo: 'Configurações: o que usar e quando',
          cols: ['Tela', 'O que define', 'Quando mexer'],
          linhas: [
            ['Geral · Padrão', 'Período retroativo de cadastro de horas', 'Na implantação e na revisão da política de lançamento'],
            ['Geral · Ampliados', 'Dias liberados com o cadastro ampliado', 'Quando há exceções justificadas'],
            ['Geral · Permanência', 'Por quantos dias o ampliado fica habilitado', 'Junto com a política de lançamento retroativo'],
            ['Geral · Ciclo de pagamento', 'Início e fim do ciclo', 'Uma vez por empresa, ou quando o ciclo mudar'],
            ['Aprovadores', 'Quem aprova o quê, por projeto e disciplina', 'A cada novo projeto ou disciplina'],
            ['Mensagens por projeto', 'E-mails automáticos do projeto', 'Na entrada de novos usuários'],
            ['Mensagens por usuário', 'Aviso de bloqueio de cadastro de horas', 'Para quem costuma atrasar o lançamento'],
            ['Bloqueios', 'Percentual orçado, tipos de horas, status e botão de conclusão', 'Quando o orçamento estoura ou o projeto fecha']
          ]
        },
        lentes: {
          enxergar: 'Estas cinco telas são a política de horas da empresa traduzida em campos. Padrão, Ampliados e Permanência formam a janela de lançamento; aprovadores e mensagens formam a cadeia de responsabilidade; bloqueios são o teto de gastos.',
          passo: ['Defina a janela de lançamento com a política interna.', 'Defina o ciclo de pagamento.', 'Cadastre aprovadores por projeto e disciplina.', 'Ligue as mensagens de prazo e de bloqueio.', 'Configure os bloqueios por percentual orçado.'],
          dia: 'A janela de horas é o que mais impacta a rotina: fora do prazo padrão, a data não aparece para o colaborador. O cadastro ampliado é a exceção, habilitada no módulo de Cadastro e com validade limitada.',
          trabalho: 'A lista de 25 disciplinas do projeto é a base para cadastrar aprovadores: cada disciplina pode ter um aprovador diferente para horas, despesas e subcontratações.',
          erro: 'Esquecer de cadastrar o aprovador (o campo não aparece no lançamento), deixar o ampliado habilitado para sempre, não configurar mensagens de bloqueio e não prever que o botão de conclusão pode ser bloqueado.'
        },
        lab: 'janela'
      },

      {
        id: 'hd-3', n: 3, titulo: 'Cadastro',
        resumo: 'Lançamento de horas, despesas e subcontratações',
        fonte: 'Manual de Horas e Despesas · Rev. 3 · p. 12–13',
        chamada: 'Três telas de lançamento. Em todas, o caminho é o mesmo: adicionar, preencher os campos e salvar. A diferença está nos campos e no que acontece depois.',
        secoes: [
          { v: 'conceito', t: 'Horas', p: 'Cadastra as horas gastas, pelo colaborador, em cada atividade. Clique em Adicionar, preencha os campos e salve. Campos: <b>Projeto</b>, <b>Item</b>, <b>Subitem</b>, <b>Aprovador</b>, <b>Data</b>, <b>Horas</b> e <b>Observação</b>.', alerta: 'Se o projeto estiver com avanço acumulado em 100% (concluído), não será possível lançar mais nenhuma hora trabalhada. Se o colaborador não cadastrar suas horas e o lançamento estiver próximo de ser bloqueado, ele e os usuários com acesso à janela "Cadastro Ampliado de Horas" são notificados.' },
          { v: 'conceito', t: 'Despesas', p: 'Cadastra as despesas de um projeto. Selecione o projeto, clique em Adicionar, preencha e salve. Campos: <b>Solicitação Pagamento</b>, <b>Disciplina</b>, <b>Tipo de Despesa</b>, <b>Aprovador</b>, <b>Valor</b>, <b>Data de Conclusão</b> e <b>Observações</b>. Após o cadastro, é possível emitir pelo próprio E-CLIC uma solicitação de liberação de pagamento: selecione uma das despesas cadastradas e clique em "Gerar solicitação".' },
          { v: 'conceito', t: 'Subcontratações', p: 'Cadastra as subcontratações de um projeto. Selecione o projeto, clique em Adicionar, preencha e salve. Campos: <b>Solicitação Pagamento</b>, <b>Disciplina</b>, <b>Categoria</b>, <b>Nome</b>, <b>Item</b>, <b>Subitem</b>, <b>Aprovador</b>, <b>Data da Conclusão</b>, <b>Valor</b> e <b>Observações</b>. Também é possível gerar a solicitação de liberação de pagamento selecionando um registro e clicando em "Gerar solicitação".' },
          { v: 'conceito', t: 'Subcontratações em lote', p: 'O botão "Cadastrar em lote" importa um arquivo CSV com as mesmas colunas do cadastro individual: Solicitação Pagamento; Disciplina; Categoria; Nome; Item; Subitem; Aprovador; Data da Conclusão; Valor e Observações. Clique em "Abrir" para iniciar. Se algum erro for detectado, ele é informado assim que os arquivos terminarem de ser incluídos.' },
          { v: 'conceito', t: 'Item e subitem', p: 'Item e subitem são os campos que ligam a hora lançada ao que foi planejado: atividades e documentos do projeto. É por eles que o relatório "Horas por item" e os relatórios de saldo conseguem comparar o previsto com o realizado.' },

          { v: 'passo', t: 'Lançar horas', passos: ['Abra Cadastro > Horas.', 'Clique em Adicionar.', 'Preencha Projeto, Item, Subitem, Aprovador, Data, Horas e Observação.', 'Clique em Salvar.'], nota: 'Se a data que você quer não aparece, a janela de horas está fechada para cadastros fora do prazo padrão: fale com seu gerente para solicitar a abertura.' },
          { v: 'passo', t: 'Lançar uma despesa', passos: ['Abra Cadastro > Despesas.', 'Selecione o projeto.', 'Clique em Adicionar.', 'Preencha Solicitação Pagamento, Disciplina, Tipo de Despesa, Aprovador, Valor, Data de Conclusão e Observações.', 'Clique em Salvar.', 'Para pedir a liberação do pagamento, selecione a despesa e clique em "Gerar solicitação".'] },
          { v: 'passo', t: 'Lançar uma subcontratação', passos: ['Abra Cadastro > Subcontratações.', 'Selecione o projeto.', 'Clique em Adicionar.', 'Preencha Solicitação Pagamento, Disciplina, Categoria, Nome, Item, Subitem, Aprovador, Data da Conclusão, Valor e Observações.', 'Clique em Salvar.', 'Para pedir a liberação do pagamento, selecione o registro e clique em "Gerar solicitação".'] },

          { v: 'planilha', t: 'Subcontratações em lote (CSV)', cols: ['Coluna', 'Obrigatória no individual', 'Observação'], linhas: [['Solicitação Pagamento', 'Sim', 'Identificador da solicitação'], ['Disciplina', 'Sim', 'Disciplina do projeto'], ['Categoria', 'Sim', 'No manual, a coluna aparece com espaço antes'], ['Nome', 'Sim', 'Nome do fornecedor ou subcontratado'], ['Item', 'Sim', 'Item do planejamento'], ['Subitem', 'Sim', 'Subitem do planejamento'], ['Aprovador', 'Sim', 'Precisa estar cadastrado em Configurações > Aprovadores'], ['Data da Conclusão', 'Sim', 'Formato de data do padrão regional'], ['Valor', 'Sim', 'Número'], ['Observações', 'Sim', 'Texto livre, sem quebras de linha']], nota: 'O gerador de planilhas do laboratório monta o arquivo com essas colunas.', tpl: 'subhd' }
        ],
        tabela: {
          titulo: 'Campos de cada lançamento',
          cols: ['Lançamento', 'Campos', 'Depois do cadastro'],
          linhas: [
            ['Horas', 'Projeto, Item, Subitem, Aprovador, Data, Horas, Observação', 'Segue para aprovação'],
            ['Despesas', 'Solicitação Pagamento, Disciplina, Tipo de Despesa, Aprovador, Valor, Data de Conclusão, Observações', 'Pode gerar solicitação de liberação de pagamento'],
            ['Subcontratações', 'Solicitação Pagamento, Disciplina, Categoria, Nome, Item, Subitem, Aprovador, Data da Conclusão, Valor, Observações', 'Pode gerar solicitação de liberação de pagamento; tem cadastro em lote']
          ]
        },
        lentes: {
          enxergar: 'Lançar é apontar o trabalho para o que foi planejado. Sem item e subitem, a hora vira um número solto; com eles, vira consumo de orçamento de uma atividade ou de um documento.',
          passo: ['Escolha o projeto.', 'Escolha item e subitem.', 'Escolha o aprovador.', 'Informe data e horas.', 'Escreva uma observação curta e útil.', 'Salve.'],
          dia: 'A recomendação do kick-off é registrar as atividades diária ou semanalmente, para não perder informações. Quanto mais perto do fato, melhor a observação.',
          trabalho: 'No projeto, o item costuma ser a atividade ou o documento, e o subitem o detalhamento. A planilha "Subcontratações" enviada usa exatamente Item e Subitem, o que mostra que o vocabulário é o mesmo do planejamento.',
          erro: 'Lançar horas em projeto concluído (não aceita), escolher item que não existe na lista (fale com o responsável pelo projeto), não encontrar o aprovador (provável erro no cadastro de colaboradores) e deixar a data fora da janela de horas.'
        },
        lab: 'csv'
      },

      {
        id: 'hd-4', n: 4, titulo: 'Aprovação',
        resumo: 'Aprovar horas, despesas e subcontratações',
        fonte: 'Manual de Horas e Despesas · Rev. 3 · p. 14–15',
        chamada: 'A aprovação é a conferência do que foi lançado. O procedimento é o mesmo nas três telas: localizar, verificar e marcar a caixa no canto direito.',
        secoes: [
          { v: 'conceito', t: 'Horas', p: 'Localize o colaborador, verifique se as horas são condizentes com o que foi combinado ou realizado, deslize a barra de rolagem até o canto direito e marque a caixa do campo "Aprovação".' },
          { v: 'conceito', t: 'Despesas', p: 'Localize o colaborador, verifique se as despesas são condizentes com o que foi combinado ou realizado e marque a caixa do campo "Aprovação" no canto direito.' },
          { v: 'conceito', t: 'Subcontratações', p: 'Localize a solicitação de pagamento, verifique se os dados são condizentes com o que foi combinado ou realizado e marque a caixa do campo "Aprovação" no canto direito.' },
          { v: 'conceito', t: 'Filtros', p: 'Nas três telas é possível filtrar pelo campo "Aprovação" no menu superior: aprovadas, não aprovadas ou todas. Também é possível buscar por períodos de tempo no menu superior.' },

          { v: 'passo', t: 'Aprovar horas de um colaborador', passos: ['Abra Aprovação > Horas.', 'Use o filtro de período, se necessário.', 'Localize o colaborador na lista.', 'Verifique se as horas são condizentes com o que foi combinado ou realizado.', 'Deslize a barra de rolagem até o canto direito.', 'Marque a caixa do campo "Aprovação".'], nota: 'Use o filtro "Aprovação" para ver só o que está pendente.' },
          { v: 'passo', t: 'Aprovar despesas', passos: ['Abra Aprovação > Despesas.', 'Localize o colaborador.', 'Verifique se as despesas são condizentes.', 'Deslize a barra até o canto direito e marque a caixa "Aprovação".'] },
          { v: 'passo', t: 'Aprovar subcontratações', passos: ['Abra Aprovação > Subcontratações.', 'Localize a solicitação de pagamento.', 'Verifique se os dados são condizentes.', 'Deslize a barra até o canto direito e marque a caixa "Aprovação".'] }
        ],
        tabela: {
          titulo: 'O que usar e quando',
          cols: ['Tela', 'O que conferir', 'Filtro útil'],
          linhas: [
            ['Aprovação > Horas', 'Se as horas são condizentes com o combinado ou realizado', 'Aprovação: não aprovadas'],
            ['Aprovação > Despesas', 'Se as despesas são condizentes com o combinado ou realizado', 'Aprovação: não aprovadas'],
            ['Aprovação > Subcontratações', 'Se os dados da solicitação são condizentes', 'Aprovação: não aprovadas'],
            ['Período', 'Data inicial e final', 'Fechamento do ciclo']
          ]
        },
        lentes: {
          enxergar: 'Aprovar é a última chance de corrigir antes de o lançamento virar custo. A caixa fica no canto direito da tela, depois da barra de rolagem: quem não rola até o fim, não aprova.',
          passo: ['Filtre por período e por "não aprovadas".', 'Localize o colaborador ou a solicitação.', 'Confira os valores com o que foi combinado.', 'Role até o canto direito.', 'Marque a caixa "Aprovação".'],
          dia: 'A aprovação costuma acompanhar o ciclo de pagamento. O relatório "Horas não aprovadas" mostra o que ainda está pendente em todos os usuários.',
          trabalho: 'Com aprovadores por disciplina, cada líder aprova o que é da sua área. O cadastro é feito em Configurações > Aprovadores, com projeto, disciplina e tipo de aprovação.',
          erro: 'Aprovar sem conferir item e subitem, não rolar a barra até o canto direito e achar que o filtro de aprovação já aprova (ele só filtra).'
        },
        lab: null
      },

      {
        id: 'hd-5', n: 5, titulo: 'Tabelas e relatórios',
        resumo: 'Tipos de despesas, tipos de atividades e 14 relatórios',
        fonte: 'Manual de Horas e Despesas · Rev. 3 · p. 16–19',
        chamada: 'Duas tabelas auxiliares alimentam os lançamentos. Catorze relatórios mostram cadastros, horas e saldos, quase todos exportáveis para Excel.',
        secoes: [
          { v: 'conceito', t: 'Tipos de despesas', p: 'Cadastra as despesas que poderão ser utilizadas nos projetos. Clique em Adicionar, preencha o campo "Tipo de Despesa" e salve. É a lista que aparece no lançamento de despesas.' },
          { v: 'conceito', t: 'Tipo de atividades', p: 'Cadastra as atividades que poderão ser utilizadas nos projetos. Clique em Adicionar, preencha o campo "Atividade" e salve.' },
          { v: 'conceito', t: 'Relatórios de cadastro', p: 'Resumos do que foi lançado em um projeto. Selecione o projeto no filtro superior. Exportáveis para Excel: <b>Cadastro – Horas</b>, <b>Cadastro – Despesas</b> e <b>Cadastro – Subcontratações</b>. O <b>Histórico de mensagem</b> mostra as mensagens enviadas em um projeto.' },
          { v: 'conceito', t: 'Relatórios de horas', p: 'Visões por período ou por usuário. <b>Horas – Cadastradas</b>: resumo das horas de todos os usuários, por período, exportável para Excel. <b>Horas – Não aprovadas</b>: o que ainda não foi aprovado, por período, exportável para Excel. <b>Horas – Por item</b>: horas por item, por período, exportável para Excel. <b>Horas – Previstas por projeto</b>: horas previstas para cada usuário, com exportação para Excel, PDF e Word. <b>Horas – Adicionais por projeto</b>: horas adicionais por usuário, com exportação para Excel, PDF e Word. <b>Horas – Desbloqueio janela de dias</b>: todas as vezes em que a janela de dias foi desbloqueada, com os colaboradores que mais solicitaram, exportável para Excel.' },
          { v: 'conceito', t: 'Relatórios de saldo', p: 'Comparam o orçado com o realizado. <b>Saldo – Despesas</b>: saldo de despesas por projeto (Excel, PDF e Word). <b>Saldo – Atividades</b>: saldo de atividades de cada projeto (Excel). <b>Saldo – Documentos</b>: saldo de documentos de cada projeto (Excel). <b>Saldo – Projeto</b>: saldo de cada projeto (Excel).' },

          { v: 'passo', t: 'Cadastrar um tipo de despesa', passos: ['Abra Tabelas Auxiliares > Tipos de Despesas.', 'Clique em Adicionar.', 'Preencha o campo "Tipo de Despesa".', 'Clique em Salvar.'] },
          { v: 'passo', t: 'Cadastrar um tipo de atividade', passos: ['Abra Tabelas Auxiliares > Tipo de Atividades.', 'Clique em Adicionar.', 'Preencha o campo "Atividade".', 'Clique em Salvar.'] },
          { v: 'passo', t: 'Exportar um relatório', passos: ['Abra o relatório desejado.', 'Selecione o projeto, o usuário ou o período no filtro superior, conforme o relatório.', 'Confira os dados na tela.', 'Use a opção de exportar para Excel (ou PDF e Word, nos relatórios que oferecem).'] }
        ],
        tabela: {
          titulo: 'Os 14 relatórios',
          cols: ['Relatório', 'Filtro', 'Exportação'],
          linhas: [
            ['Cadastro – Horas', 'Projeto', 'Excel'],
            ['Cadastro – Despesas', 'Projeto', 'Excel'],
            ['Cadastro – Subcontratações', 'Projeto', 'Excel'],
            ['Histórico de mensagem', 'Projeto', 'Não informada no manual'],
            ['Horas – Cadastradas', 'Período (data inicial e final)', 'Excel'],
            ['Horas – Não aprovadas', 'Período (data inicial e final)', 'Excel'],
            ['Horas – Por item', 'Período (data inicial e final)', 'Excel'],
            ['Horas – Previstas por projeto', 'Usuário', 'Excel, PDF e Word'],
            ['Horas – Adicionais por projeto', 'Usuário', 'Excel, PDF e Word'],
            ['Horas – Desbloqueio janela de dias', 'Sem filtro de projeto', 'Excel'],
            ['Saldo – Despesas', 'Usuário (segundo o manual)', 'Excel, PDF e Word'],
            ['Saldo – Atividades', 'Usuário (segundo o manual)', 'Excel'],
            ['Saldo – Documentos', 'Usuário (segundo o manual)', 'Excel'],
            ['Saldo – Projeto', 'Usuário (segundo o manual)', 'Excel']
          ],
          nota: 'Nos quatro relatórios de saldo, o manual pede para selecionar o usuário no filtro superior, embora o texto fale em saldo por projeto. Confirme com a Profits se o filtro correto é o projeto.'
        },
        lentes: {
          enxergar: 'Os relatórios de cadastro respondem "o que foi lançado". Os de horas respondem "quanto e quando". Os de saldo respondem "quanto ainda cabe no orçamento". O de desbloqueio responde "quem está pedindo exceção".',
          passo: ['Cadastre tipos de despesas e de atividades antes do primeiro lançamento.', 'Use os relatórios de cadastro para conferir o que entrou.', 'Acompanhe horas não aprovadas no fechamento.', 'Leia os saldos por projeto, atividades, documentos e despesas.'],
          dia: 'O relatório de desbloqueio da janela de dias é um termômetro da disciplina de lançamento: quem pede exceção com frequência precisa de ajuste na rotina ou na política.',
          trabalho: 'Os relatórios de saldo são a ponte com o módulo de Planejamento: eles mostram quanto do orçamento de cada atividade, documento e despesa já foi consumido.',
          erro: 'Lançar despesas sem ter cadastrado o tipo, esquecer de filtrar o período, e não perceber que alguns relatórios de saldo filtram por usuário, não por projeto.'
        },
        lab: null
      },

      {
        id: 'hd-6', n: 6, titulo: 'Perguntas frequentes',
        resumo: 'O que fazer quando algo não funciona no lançamento',
        fonte: 'Manual de Horas e Despesas · Rev. 3 · p. 20–21',
        chamada: 'O anexo do manual responde às sete dúvidas mais comuns do módulo. A maioria termina em uma conversa com o responsável pelo projeto.',
        secoes: [
          { v: 'conceito', t: 'Quando o problema é do sistema', p: 'Se aparecer a mensagem "Carregando" por longo tempo ou o sistema não responder a determinados comandos, pressione F5 ou o botão de atualizar do navegador para recarregar. Se persistir, informe ao administrador do sistema.' },
          { v: 'conceito', t: 'Quando falta um campo', p: 'Item, subitem e aprovador não aparecem no cadastro de horas: entre em contato com o responsável pelo projeto, que poderá verificar os dados do projeto e corrigir os campos de cadastro. Se o item não está na lista, provavelmente houve algum engano no cadastramento de atividades. Se o aprovador não está na lista, provavelmente houve algum engano no cadastramento de colaboradores.' },
          { v: 'conceito', t: 'Quando a data não aparece', p: 'Sua janela de horas está fechada para cadastros fora do prazo padrão: contate seu gerente para solicitar a abertura da janela de horas. Se a data aparece mas não é possível cadastrar e o sistema indica "Esta data não se encontra no seu período de alocação do projeto", fale com o gestor do projeto, que poderá tirar dúvidas sobre as datas em que você está ou não alocado.' },
          { v: 'conceito', t: 'Quando a despesa não se encaixa', p: 'Se a despesa não se enquadra em nenhuma das categorias disponíveis, entre em contato com o responsável pelo projeto, verifique se esse tipo de gasto é passível de reembolso e, se for, solicite a inclusão do tipo de despesa.' },

          { v: 'passo', t: 'Roteiro rápido de quem procurar', passos: ['Sistema lento ou travado: F5; se persistir, administrador do sistema.', 'Item, subitem ou aprovador não aparecem: responsável pelo projeto.', 'Data fora da janela: gerente.', 'Data fora do período de alocação: gestor do projeto.', 'Tipo de despesa inexistente: responsável pelo projeto.', 'Melhoria ou customização: suporte da Profits.'] }
        ],
        tabela: {
          titulo: 'Sintoma, causa e encaminhamento',
          cols: ['Sintoma', 'Causa provável', 'Encaminhamento'],
          linhas: [
            ['"Carregando" por muito tempo', 'Sessão ou página desatualizada', 'F5 ou atualizar; depois, administrador do sistema'],
            ['Item ou subitem não aparecem', 'Erro no cadastro de atividades', 'Responsável pelo projeto'],
            ['Aprovador não aparece', 'Erro no cadastro de colaboradores', 'Responsável pelo projeto'],
            ['Data não aparece', 'Janela de horas fechada fora do prazo padrão', 'Gerente'],
            ['"Esta data não se encontra no seu período de alocação"', 'Você não está alocado no projeto naquela data', 'Gestor do projeto'],
            ['Despesa sem categoria', 'Tipo de despesa não cadastrado', 'Responsável pelo projeto']
          ]
        },
        lentes: {
          enxergar: 'Quase todo problema de lançamento é um problema de cadastro ou de configuração feito antes. Por isso a resposta do manual quase sempre é "fale com o responsável pelo projeto".',
          passo: ['Recarregue a página.', 'Verifique se o problema é de campo, data ou categoria.', 'Identifique quem cuida do projeto.', 'Explique o sintoma exato e a tela.', 'Se for melhoria do sistema, fale com o suporte.'],
          dia: 'Guardar o print da tela com a mensagem ajuda muito quem vai investigar. No tira-dúvidas deste site dá para colar a imagem e copiar o texto pronto para enviar.',
          trabalho: 'Um manual interno com esses encaminhamentos evita que cada colaborador descubra sozinho quem procurar.',
          erro: 'Tentar contornar a janela de horas lançando em outra data, pedir ao suporte da Profits um ajuste que é de cadastro do projeto, e não recarregar a página antes de relatar o problema.'
        },
        lab: 'janela'
      }
    ]
  };
})();
