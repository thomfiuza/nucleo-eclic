/* Núcleo · E-CLIC — módulo de Cadastro.
   Fonte: "Manual de Uso do E-CLIC · Módulo de Cadastro · Revisão 3" (12 páginas). */
(function () {
  'use strict';
  var N = (window.NUCLEO = window.NUCLEO || {});
  N.modulos = N.modulos || {};

  N.modulos.cad = {
    id: 'cad', nome: 'Cadastro', cor: 'cad',
    resumo: 'Clientes, fornecedores, colaboradores, projetos, disciplinas, usuários e tabelas de apoio.',
    fonte: 'Manual de Cadastro · Rev. 3',
    topicos: [
      {
        id: 'cad-1', n: 1, titulo: 'Acesso e visão geral',
        resumo: 'O que o módulo guarda e como a tela funciona',
        fonte: 'Manual de Cadastro · Rev. 3 · p. 2–4',
        chamada: 'O módulo de Cadastro é a base de todos os outros: tudo o que é lançado em Documentos, Planejamento e Horas & Despesas depende do que foi cadastrado aqui.',
        secoes: [
          { v: 'conceito', t: 'O que é o E-CLIC', p: 'É um sistema 100% web, composto por módulos integrados, que permite a colaboração e a gestão das informações nos projetos de engenharia. As vantagens destacadas no manual: implantação rápida, muito prático e intuitivo e possibilidade de customização.' },
          { v: 'conceito', t: 'O que o módulo de Cadastro faz', p: 'Permite o cadastramento de projetos, clientes, fornecedores e colaboradores. As informações cadastradas neste módulo serão utilizadas nos demais. Também é aqui que são cadastrados os usuários do sistema e definidas suas permissões.' },
          { v: 'conceito', t: 'Acesso', p: 'O E-CLIC permite total mobilidade no acesso aos documentos: basta usar computador, tablet ou smartphone com acesso à internet. O sistema é compatível com a última versão de todos os navegadores (Chrome, Firefox, Safari, Edge). Se a versão não for compatível, aparece uma mensagem pedindo a atualização. Para acessar: digite o endereço do sistema no navegador e informe usuário e senha na tela de acesso.' },
          { v: 'conceito', t: 'Senha', p: 'O botão na tela de login permite alterar a senha. É recomendada a alteração no primeiro acesso. Quem não souber usuário e senha deve solicitá-los ao administrador do sistema.' },
          { v: 'conceito', t: 'Como abrir o módulo', p: 'Após o login, para acessar o módulo de Cadastro, basta selecionar o botão com o mesmo nome na tela inicial.' },
          { v: 'conceito', t: 'Informações gerais: a tela', p: 'As informações estão distribuídas da seguinte maneira:', lista: ['Na parte superior esquerda ficam os links para as funcionalidades do sistema', 'Após acessar um dos links, as informações são detalhadas na parte central da tela', 'Na parte superior da tela há um ícone que abre o manual do sistema em PDF', 'Para atualizar os dados da lista, use o botão de atualizar na parte inferior; para ver registros em outras páginas, use os botões de navegação; para mudar o número de registros exibidos, use a caixa de seleção', 'Botões de ação: adicionar, editar e excluir registros'] },

          { v: 'passo', t: 'Primeiro acesso ao ambiente', passos: ['Digite o endereço do sistema no navegador.', 'Informe usuário e senha na tela de acesso.', 'Troque a senha no primeiro acesso pelo botão da tela de login.', 'Na tela inicial, selecione o botão CADASTRO.', 'Atualize os dados da lista pelo botão de atualizar sempre que quiser recarregar a tela.'], nota: 'Se o sistema ficar em "Carregando" por muito tempo ou não responder, pressione F5 ou o botão de atualizar do navegador; se persistir, informe ao administrador do sistema.' }
        ],
        tabela: {
          titulo: 'O que usar e quando',
          cols: ['Elemento da tela', 'Para quê', 'Quando usar'],
          linhas: [
            ['Links superiores esquerdos', 'Navegar entre as funcionalidades', 'Sempre que trocar de cadastro'],
            ['Ícone do manual', 'Abrir o manual do sistema em PDF', 'Dúvida sobre a tela atual'],
            ['Botão de atualizar', 'Recarregar os dados da lista', 'Depois de incluir ou alterar registros'],
            ['Botões de navegação', 'Ver registros em outras páginas', 'Listas longas'],
            ['Caixa de registros', 'Mudar quantos registros aparecem', 'Preferência de visualização'],
            ['Adicionar, editar, excluir', 'Manter os registros', 'Rotina de cadastro']
          ]
        },
        lentes: {
          enxergar: 'O Cadastro é o cartório do sistema. Antes de um documento existir, um projeto existir ou uma hora ser lançada, alguém precisa ter registrado cliente, projeto, disciplina, colaborador e usuário.',
          passo: ['Entre com seu usuário.', 'Abra o módulo de Cadastro.', 'Localize a funcionalidade nos links da esquerda.', 'Use adicionar, editar e excluir para manter os registros.', 'Atualize a lista quando algo mudar.'],
          dia: 'A tela é a mesma em todas as funcionalidades: links à esquerda, conteúdo no centro, manual no topo e botões de ação no rodapé. Aprendida uma, aprendidas todas.',
          trabalho: 'Na implantação, o cadastro é a primeira tarefa dos administradores: cliente, projeto, disciplinas, colaboradores, usuários e permissões. Sem isso, o projeto piloto não anda.',
          erro: 'Deixar a senha inicial sem trocar, tentar lançar horas em um projeto sem disciplina cadastrada e esquecer de atualizar a lista depois de incluir um registro.'
        },
        lab: null
      },

      {
        id: 'cad-2', n: 2, titulo: 'Cadastros',
        resumo: 'Clientes, fornecedores, colaboradores, projetos, disciplinas e usuários',
        fonte: 'Manual de Cadastro · Rev. 3 · p. 5–9',
        chamada: 'Seis cadastros sustentam o resto do sistema. Em cada um, o manual diz o caminho e quais campos são obrigatórios.',
        secoes: [
          { v: 'conceito', t: 'Clientes', p: 'Tela usada para cadastrar os clientes da empresa, como pessoa jurídica ou pessoa física. <b>Pessoa jurídica</b>: Cadastro >> Clientes >> Pessoa Jurídica, Adicionar, informar os dados (apenas Razão Social e Nome Fantasia são obrigatórios) e Salvar. <b>Pessoa física</b>: Cadastro >> Clientes >> Pessoa Física, Adicionar, informar os dados (apenas Empresa, Nome, Cargo, Área de Atuação e E-mail são obrigatórios) e Salvar.' },
          { v: 'conceito', t: 'Fornecedores', p: 'Tela usada para cadastrar os fornecedores da empresa, como pessoa jurídica ou pessoa física. <b>Pessoa jurídica</b>: Cadastro >> Fornecedor >> Pessoa Jurídica, Adicionar, informar os dados (apenas Razão Social e Nome Fantasia são obrigatórios) e Salvar. <b>Pessoa física</b>: o mesmo caminho, com os mesmos campos obrigatórios.' },
          { v: 'conceito', t: 'Colaboradores', p: 'Tela usada para cadastrar os colaboradores e funcionários da empresa. Campos obrigatórios: Nome Completo, Cargo, Área de Atuação, E-mail, Carga Horária, Valor Hora e o grupo de valores sobre percentual. Os campos de percentuais (serviços adicionais, sábado e domingo/feriado) definem o percentual que deve ser acrescido no valor de hora do profissional em cada situação. É obrigatório preencher o e-mail com um endereço válido, porque ele terá que ser validado pelo usuário para receber as mensagens do sistema.' },
          { v: 'conceito', t: 'Colaboradores em lote', p: 'O botão "Cadastrar em lote" permite importar um arquivo CSV. O arquivo deve ter as colunas nesta ordem: Nome; Cargo; Área; Telefone*; Celular*; E-mail; Endereço*; Carga Horária; Valor Hora; Licença / Férias 1*; Licença / Féria 2*; Serviços Adicionais; Sábado e Domingo/Feriado. As colunas com asterisco são opcionais. Se houver algum erro que impeça o cadastramento, é apresentada uma mensagem indicando o motivo.' },
          { v: 'conceito', t: 'Projetos', p: 'Tela usada para cadastrar os projetos da empresa. Selecione o cliente, clique em Adicionar, preencha os dados básicos (código, projeto, data inicial e data final) e salve. O campo cliente já é preenchido automaticamente e não é editável. Os Dados Complementares são opcionais. Os dados nos campos Código e Projeto são usados com frequência no E-CLIC: recomenda-se nomes de fácil indicação e reconhecimento.' },
          { v: 'conceito', t: 'Disciplinas', p: 'Tela usada para cadastrar as disciplinas do projeto. Selecione o projeto, clique em Adicionar, preencha o nome da disciplina e salve. Para copiar as disciplinas já cadastradas em outro projeto: selecione o projeto que vai receber, clique em "Copiar do Projeto", selecione o projeto de origem e salve.' },
          { v: 'conceito', t: 'Usuários e permissões', p: 'Tela usada para cadastrar os usuários do E-CLIC e definir as permissões de cada um aos módulos contratados. Clique em Adicionar, preencha categoria e usuário e salve. Para definir permissões: clique no usuário, clique em "Permissões nos Módulos", selecione nos painéis correspondentes aos módulos as permissões que deseja conceder e salve.' },
          { v: 'conceito', t: 'E-mail de verificação', p: 'Caso o usuário não tenha recebido o e-mail de verificação, é possível enviá-lo novamente clicando no botão "Enviar e-mail de verificação". O e-mail pode levar até dois minutos para ser enviado.' },

          { v: 'passo', t: 'Cadastrar um cliente pessoa jurídica', passos: ['Selecione Cadastro >> Clientes >> Pessoa Jurídica.', 'Clique em Adicionar.', 'Informe os dados do cliente. Apenas Razão Social e Nome Fantasia são obrigatórios.', 'Clique em Salvar.'] },
          { v: 'passo', t: 'Cadastrar um cliente pessoa física', passos: ['Selecione Cadastro >> Clientes >> Pessoa Física.', 'Clique em Adicionar.', 'Informe os dados: Empresa, Nome, Cargo, Área de Atuação e E-mail são obrigatórios.', 'Clique em Salvar.'] },
          { v: 'passo', t: 'Cadastrar um colaborador', passos: ['Selecione Cadastro >> Colaboradores.', 'Clique em Adicionar.', 'Preencha Nome Completo, Cargo, Área de Atuação, E-mail, Carga Horária, Valor Hora e os percentuais.', 'Clique em Salvar.', 'Peça ao colaborador para validar o e-mail recebido, para que ele passe a receber as mensagens do sistema.'], nota: 'Para muitos colaboradores, use o cadastro em lote com o arquivo CSV na ordem de colunas do manual.' },
          { v: 'passo', t: 'Cadastrar um projeto', passos: ['Selecione Cadastro >> Projeto.', 'Selecione o cliente.', 'Clique em Adicionar.', 'Preencha código, projeto, data inicial e data final.', 'Clique em Salvar.'], nota: 'O cliente é preenchido automaticamente e não pode ser editado. Código e nome do projeto aparecem em quase todas as telas: use nomes fáceis de reconhecer.' },
          { v: 'passo', t: 'Cadastrar as disciplinas do projeto', passos: ['Selecione o projeto.', 'Clique em Adicionar.', 'Preencha o nome da disciplina.', 'Clique em Salvar.', 'Para reaproveitar a lista de outro projeto: clique em "Copiar do Projeto", escolha o projeto de origem e salve.'] },
          { v: 'passo', t: 'Cadastrar um usuário e dar permissões', passos: ['Clique em Adicionar.', 'Preencha categoria e usuário.', 'Clique em Salvar.', 'Clique no usuário e depois em "Permissões nos Módulos".', 'Selecione nos painéis de cada módulo as permissões que deseja conceder.', 'Clique em Salvar.'] },

          { v: 'planilha', t: 'Colaboradores em lote (CSV)', cols: ['Coluna', 'Obrigatória', 'Observação'], linhas: [['Nome', 'Sim', 'Nome completo'], ['Cargo', 'Sim', 'Deve existir em Tabelas Auxiliares > Cargos'], ['Área', 'Sim', 'Deve existir em Tabelas Auxiliares > Área de Atuação'], ['Telefone*', 'Não', 'O asterisco indica coluna opcional'], ['Celular*', 'Não', ''], ['E-mail', 'Sim', 'Precisa ser válido: será validado pelo usuário'], ['Endereço*', 'Não', ''], ['Carga Horária', 'Sim', 'Obrigatória no cadastro individual'], ['Valor Hora', 'Sim', 'Obrigatório no cadastro individual'], ['Licença / Férias 1*', 'Não', ''], ['Licença / Féria 2*', 'Não', 'Nome como está no manual'], ['Serviços Adicionais', 'Sim', 'Percentual que acresce ao valor da hora'], ['Sábado', 'Sim', 'Percentual que acresce ao valor da hora'], ['Domingo/Feriado', 'Sim', 'Percentual que acresce ao valor da hora']], nota: 'A ordem das colunas é a do manual. Use o gerador de planilhas do laboratório para montar o arquivo.', tpl: 'colab' }
        ],
        tabela: {
          titulo: 'Campos obrigatórios por cadastro',
          cols: ['Cadastro', 'Obrigatórios', 'Quando usar'],
          linhas: [
            ['Cliente pessoa jurídica', 'Razão Social e Nome Fantasia', 'Empresas contratantes'],
            ['Cliente pessoa física', 'Empresa, Nome, Cargo, Área de Atuação e E-mail', 'Contatos e pessoas físicas'],
            ['Fornecedor pessoa jurídica', 'Razão Social e Nome Fantasia', 'Empresas fornecedoras'],
            ['Fornecedor pessoa física', 'Razão Social e Nome Fantasia', 'Fornecedores pessoa física'],
            ['Colaborador', 'Nome Completo, Cargo, Área de Atuação, E-mail, Carga Horária, Valor Hora e percentuais', 'Quem lança horas e trabalha nos projetos'],
            ['Projeto', 'Código, projeto, data inicial e data final', 'Cada projeto da empresa'],
            ['Disciplina', 'Nome da disciplina', 'Cada disciplina do projeto'],
            ['Usuário', 'Categoria e usuário', 'Quem acessa o sistema']
          ]
        },
        lentes: {
          enxergar: 'Cadastro é o registro civil do sistema. Cliente e fornecedor são as pontas da relação; projeto e disciplina são o endereço do trabalho; colaborador é quem faz; usuário é quem entra.',
          passo: ['Cadastre as tabelas auxiliares: cargos, status, áreas de atuação, feriados.', 'Cadastre clientes e fornecedores.', 'Cadastre colaboradores, um a um ou em lote.', 'Cadastre o projeto e as disciplinas.', 'Cadastre os usuários e conceda permissões por módulo.'],
          dia: 'Disciplinas e usuários são os cadastros que mais mudam. Copiar disciplinas de outro projeto economiza tempo quando os projetos têm a mesma estrutura.',
          trabalho: 'A lista de 25 disciplinas do projeto (Administração, Arquitetura, Barragens, Civil, Elétrica, Mecânica, Tubulação...) pode ser copiada de um projeto para outro em vez de digitada de novo.',
          erro: 'Cadastrar e-mail inválido (o colaborador não recebe mensagens), esquecer os percentuais de sábado, domingo/feriado e serviços adicionais, criar projeto sem cliente e dar permissão de módulo a quem não deveria ter.'
        },
        lab: 'csv'
      },

      {
        id: 'cad-3', n: 3, titulo: 'Tabelas auxiliares',
        resumo: 'Cargos, status, área de atuação, recesso e feriado',
        fonte: 'Manual de Cadastro · Rev. 3 · p. 10–11',
        chamada: 'As tabelas auxiliares são tabelas de suporte para outros campos do E-CLIC. Sem elas, os cadastros ficam sem opções para escolher.',
        secoes: [
          { v: 'conceito', t: 'O que são', p: 'Tabelas de suporte para outros campos do E-CLIC, que fornecem informações importantes para o funcionamento do sistema.' },
          { v: 'conceito', t: 'Cargos', p: 'Cadastra os cargos da empresa. Clique em Adicionar, indique o nome do cargo e salve. O cargo é campo obrigatório no cadastro de colaborador.' },
          { v: 'conceito', t: 'Status', p: 'Cadastra os diversos status dos projetos. Clique em Adicionar, indique o nome do status e salve.' },
          { v: 'conceito', t: 'Área de atuação', p: 'Cadastra as áreas de atuação dentro da empresa. Clique em Adicionar, indique o nome da área e salve. A área é campo obrigatório no cadastro de colaborador.' },
          { v: 'conceito', t: 'Recesso / feriado', p: 'Cadastra os recessos e feriados do ano vigente, a fim de facilitar o controle de horas e despesas, além do andamento do projeto. Clique em Adicionar, preencha data, quantidade de horas, tipo e descrição, e salve.' },
          { v: 'conceito', t: 'Por que os feriados importam', p: 'No módulo de Documentos, o prazo de uma atividade pode ser contado em dias corridos ou em dias úteis, e a configuração de feriados é feita aqui, no módulo de Cadastro. No módulo de Horas & Despesas, os recessos e feriados ajudam no controle de horas e no andamento do projeto.' },

          { v: 'passo', t: 'Cadastrar um cargo, status ou área', passos: ['Abra a tabela auxiliar desejada.', 'Clique em Adicionar.', 'Indique o nome.', 'Clique em Salvar.'], nota: 'O procedimento é o mesmo nas três telas.' },
          { v: 'passo', t: 'Cadastrar um recesso ou feriado', passos: ['Abra Recesso / Feriado.', 'Clique em Adicionar.', 'Preencha data, quantidade de horas, tipo e descrição.', 'Clique em Salvar.'] }
        ],
        tabela: {
          titulo: 'O que usar e quando',
          cols: ['Tabela', 'Alimenta', 'Quando cadastrar'],
          linhas: [
            ['Cargos', 'Campo Cargo do colaborador', 'Antes de cadastrar colaboradores'],
            ['Status', 'Status dos projetos', 'Na definição do fluxo de status do projeto'],
            ['Área de atuação', 'Campo Área do colaborador', 'Antes de cadastrar colaboradores'],
            ['Recesso / Feriado', 'Contagem de dias úteis, controle de horas e andamento do projeto', 'No início do ano ou quando o calendário mudar']
          ]
        },
        lentes: {
          enxergar: 'Tabela auxiliar é a lista de opções que aparece numa combo. Se a lista está vazia, o cadastro trava. Por isso ela vem antes do cadastro.',
          passo: ['Levante cargos e áreas de atuação do quadro atual.', 'Cadastre a lista de status dos projetos.', 'Cadastre o calendário de recessos e feriados do ano.', 'Só então cadastre colaboradores e projetos.'],
          dia: 'Feriados e recessos precisam estar atualizados: eles mudam a contagem de dias úteis dos prazos e o controle de horas.',
          trabalho: 'Com 25 disciplinas no projeto, vale alinhar a lista de áreas de atuação com essas mesmas áreas, para que o colaborador e a disciplina falem a mesma língua.',
          erro: 'Cadastrar colaboradores antes de cargos e áreas, esquecer os feriados do ano e deixar a lista de status com nomes que ninguém usa.'
        },
        lab: null
      }
    ]
  };
})();
