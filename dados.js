/* Conteúdo do portfólio. Para incluir um projeto, copie um bloco de PROJETOS e troque os textos. */
const L = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const LINHA = {
  fibra: L('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.7"/><circle cx="8.5" cy="14" r="1.7"/><circle cx="15.5" cy="14" r="1.7"/>'),
  olt: L('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8v8M11 8v8M15 8v8M18 8h.01M18 12h.01"/>'),
  splitter: L('<path d="M3 12h6M9 12c5 0 4-7 12-7M9 12h12M9 12c5 0 4 7 12 7"/>'),
  roteador: L('<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 16.5h.01M11 16.5h.01M17 13V8M8 6a6 6 0 0 1 8 0"/>'),
  switch: L('<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 11v2M10 11v2M14 11v2M18 11v2"/>'),
  pc: L('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  wifi: L('<path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4.5 4.5 0 0 1 6 0M12 19.5h.01"/>'),
  mapa: L('<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  doc: L('<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4"/>'),
  quadro: L('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 16v-4M12 16V8M16 16v-6"/>'),
  fala: L('<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'),
  campo: L('<path d="M14 6a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-2.500 2.500-2.500-.500-.500-2.500z"/>'),
  suporte: L('<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H5a1 1 0 0 1-1-1zM20 13h-3v6h2a1 1 0 0 0 1-1z"/>'),
  projeto: L('<path d="M4 20 16 8l-4-4L4 12zM12 20h8v-8"/>'),
  chave: L('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l3 3"/>')
};
const TELA = (fundo, dentro, rotulo) => `<svg viewBox="0 0 640 400" role="img" aria-label="${rotulo}"><rect width="640" height="400" fill="${fundo}"/>${dentro}</svg>`;
const ARTE = {
  ecs: TELA('#3d52d5', `<circle cx="560" cy="60" r="150" fill="#5a6ef0"/><rect x="70" y="50" width="220" height="300" rx="14" fill="#fff"/><g fill="#d3d9f2"><rect x="96" y="80" width="120" height="13" rx="4"/><rect x="96" y="112" width="168" height="8" rx="4"/><rect x="96" y="164" width="168" height="8" rx="4"/><rect x="96" y="216" width="168" height="8" rx="4"/><rect x="96" y="268" width="168" height="8" rx="4"/><rect x="96" y="310" width="110" height="8" rx="4"/></g><g fill="#ff9c86"><rect x="96" y="134" width="130" height="16" rx="5"/><rect x="130" y="186" width="134" height="16" rx="5"/><rect x="96" y="238" width="96" height="16" rx="5"/></g><g fill="none" stroke="#ff9c86" stroke-width="4" stroke-linecap="round"><path d="M226 142C310 142 300 112 372 112"/><path d="M264 194C320 194 320 200 372 200"/><path d="M192 246C300 246 300 288 372 288"/></g><g fill="#fff"><rect x="372" y="78" width="200" height="68" rx="14"/><rect x="372" y="166" width="200" height="68" rx="14"/><rect x="372" y="254" width="200" height="68" rx="14"/></g><g font-family="Figtree,sans-serif" fill="#19204a"><g font-size="16"><text x="392" y="104">Parceiro</text><text x="392" y="192">Capacidade</text><text x="392" y="280">Vigência</text></g><g font-size="21" font-weight="700"><text x="392" y="130">Operadora Alfa</text><text x="392" y="218">10 Gbps</text><text x="392" y="306">60 meses</text></g></g>`, 'Ilustração: trechos de um contrato virando campos organizados'),
  jogo: TELA('#ffc9ad', `<circle cx="470" cy="150" r="62" fill="#fff0dc"/><path d="M0 250Q120 160 250 230T470 200 640 240V400H0Z" fill="#8d83c9"/><path d="M0 300Q180 250 340 295T640 285V400H0Z" fill="#4f9d85"/><g><path d="M80 190l60-30 60 30v110l-60 30-60-30z" fill="#3d52d5"/><path d="M140 220l60-30v110l-60 30z" fill="#2b3a9e"/><path d="M80 190l60-30 60 30-60 30z" fill="#6f80ee"/><g fill="#ffd9a0"><path d="M92 216l36 18v12l-36-18zM92 244l36 18v12l-36-18z"/></g></g><g id="c"><path d="M290 290l40-20 40 20v44l-40 20-40-20z" fill="#fff3e2"/><path d="M330 310l40-20v44l-40 20z" fill="#e2d3dc"/><path d="M282 290l48-46 48 46-48 24z" fill="#e5646a"/></g><g transform="translate(130 34)"><path d="M290 290l40-20 40 20v44l-40 20-40-20z" fill="#dfe6ff"/><path d="M330 310l40-20v44l-40 20z" fill="#b8c2ec"/><path d="M282 290l48-46 48 46-48 24z" fill="#3d52d5"/></g><g transform="translate(236 -14)"><path d="M290 290l40-20 40 20v44l-40 20-40-20z" fill="#fff3e2"/><path d="M330 310l40-20v44l-40 20z" fill="#e2d3dc"/><path d="M282 290l48-46 48 46-48 24z" fill="#ff8f78"/></g><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M200 210Q260 170 330 250"/><path d="M200 210Q340 130 460 284"/><path d="M200 210Q400 90 566 236"/></g>`, 'Ilustração: cidade de brinquedo ligada por fibra a um data center'),
  comanda: TELA('#ff9c86', `<circle cx="90" cy="350" r="170" fill="#ffb3a0"/><g transform="rotate(-7 320 200)"><rect x="110" y="56" width="420" height="284" rx="26" fill="#19204a"/><rect x="126" y="72" width="388" height="252" rx="14" fill="#fff"/><rect x="126" y="72" width="388" height="46" rx="14" fill="#3d52d5"/><text x="146" y="102" font-family="Outfit,sans-serif" font-size="21" font-weight="600" fill="#fff">Mesa 7</text><g>${[0,1,2,3].map(i => `<rect x="${146+i%2*116}" y="${136+Math.floor(i/2)*90}" width="104" height="78" rx="12" fill="#f2f4fd"/><circle cx="${198+i%2*116}" cy="${165+Math.floor(i/2)*90}" r="19" fill="${['#ffb347','#5aa583','#e5646a','#8d83c9'][i]}"/><rect x="${166+i%2*116}" y="${193+Math.floor(i/2)*90}" width="64" height="8" rx="4" fill="#c3cae8"/>`).join('')}</g><rect x="384" y="136" width="114" height="168" rx="12" fill="#f2f4fd"/><g fill="#c3cae8"><rect x="398" y="154" width="70" height="8" rx="4"/><rect x="398" y="178" width="84" height="8" rx="4"/><rect x="398" y="202" width="60" height="8" rx="4"/></g><rect x="398" y="262" width="86" height="28" rx="9" fill="#ff8f78"/></g>`, 'Ilustração: tablet com a comanda de uma mesa'),
  loja: TELA('#6a5fc0', `<circle cx="590" cy="380" r="190" fill="#7d73d1"/><rect x="80" y="54" width="400" height="290" rx="18" fill="#fff"/><path d="M80 72a18 18 0 0 1 18-18h364a18 18 0 0 1 18 18v28H80z" fill="#19204a"/><g fill="#ff9c86"><circle cx="104" cy="77" r="6"/><circle cx="124" cy="77" r="6"/></g><rect x="104" y="118" width="352" height="74" rx="12" fill="#ffd9cc"/><rect x="124" y="138" width="130" height="13" rx="6" fill="#19204a"/><rect x="124" y="160" width="84" height="9" rx="4" fill="#8a7fa8"/>${[0,1,2].map(i => `<rect x="${104+i*120}" y="208" width="112" height="114" rx="12" fill="#f2f4fd"/><rect x="${122+i*120}" y="222" width="76" height="52" rx="10" fill="${['#8fc7ff','#ffb3a0','#a7dcc4'][i]}"/><rect x="${122+i*120}" y="286" width="60" height="8" rx="4" fill="#b7bfe2"/><rect x="${122+i*120}" y="301" width="40" height="8" rx="4" fill="#3d52d5"/>`).join('')}<g transform="translate(420 150)"><rect width="150" height="210" rx="20" fill="#19204a"/><rect x="9" y="9" width="132" height="192" rx="13" fill="#fff"/><path d="M34 60h12l12 48h42l11-34H52" fill="none" stroke="#3d52d5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="64" cy="124" r="7" fill="#3d52d5"/><circle cx="95" cy="124" r="7" fill="#3d52d5"/><rect x="26" y="154" width="98" height="28" rx="9" fill="#ff8f78"/></g>`, 'Ilustração: loja virtual no computador e no celular')
};

const PROJETOS = [
  { id:'swap', destaque:true, nome:'Gestão de SWAPs',
    chamada:'Toda a troca de infraestrutura entre operadoras, do contrato ao equipamento, em uma única visão.',
    resumo:'Cada circuito ganhou uma ficha viva: parceiro, rota, capacidade, equipamentos, mapa, documentos e o que ainda precisa ser conferido. O que antes exigia abrir contrato, planilha e mapa passa a caber em uma tela.',
    papel:'Atuei no desenvolvimento do módulo de ponta a ponta: da leitura automática de contratos à vistoria, dos relatórios ao mapa.',
    tags:['Inteligência documental','Mapas de rota','Rastreabilidade'],
    desafio:'Um SWAP reúne duas empresas, um contrato, uma rota de fibra, equipamentos nas pontas e prazos longos. Quando cada parte mora em um arquivo diferente, uma pergunta simples vira horas de procura.',
    funciona:['Ficha completa por circuito, com topologia visual entre as duas pontas','Leitura automática de contratos, inclusive digitalizados, que preenche os campos e guarda a origem da informação','Mapa interativo com rotas, conversão de coordenadas e arquivos usados pela engenharia','Identificação de rotas compartilhadas e de pendências de documentação','Relatórios profissionais em PDF e Excel','Vistoria técnica com registro fotográfico e níveis de permissão'],
    participacao:'Conheço esse processo por dentro, porque trabalho com contratos de SWAP. Traduzi essa experiência em regras, telas e fluxos. Participei da renovação da interface e desenvolvi a leitura automática de documentos, as ferramentas de gestão, os relatórios, a vistoria e recursos do mapa.',
    feito:'O módulo cresceu em ciclos curtos, sempre a partir de situações do trabalho. Cada regra importante ganhou testes automatizados, e a IA acelerou a construção sem substituir a conferência humana.',
    tec:'JavaScript, Vite, PostgreSQL, MapLibre, OCR', link:['Ver demonstração','https://lnkd.in/d9dVsFDY'],
    fotos:[['swap-lista','Visão geral dos circuitos, com destaque para a rota'],['swap-circuito','Ficha do circuito, com rota compartilhada e topologia']] },
  { id:'vetnesis', destaque:true, nome:'VetNesis',
    chamada:'A clínica veterinária inteira organizada em um só lugar, sem instalar nada.',
    resumo:'Uma plataforma por assinatura que acompanha o animal da primeira consulta à próxima vacina e ainda cuida da agenda, das receitas, da equipe e do financeiro.',
    papel:'Idealizei e desenvolvi o produto: experiência, telas, regras de negócio, segurança e pagamentos.',
    tags:['SaaS','Multiclínica','Acessibilidade'],
    desafio:'Clínicas costumam dividir a rotina entre agenda de papel, planilhas e mensagens. O resultado são vacinas esquecidas, histórico incompleto e pouca clareza sobre o faturamento.',
    funciona:['Histórico completo de tutores e animais, com busca rápida','Agenda de consultas, retornos, exames e cirurgias','Controle de vacinas com avisos de vencimento','Receitas a partir de modelos prontos','Precificação de serviços e indicadores financeiros em gráficos','Equipe com níveis de acesso e dados isolados por clínica','Backup em Excel, tema escuro e modos para daltonismo'],
    participacao:'Fui responsável por todo o produto, da ideia à implementação. Defini os planos, desenhei a navegação, construí a interface e a API e cuidei para que limites e permissões fossem conferidos no servidor.',
    feito:'Comecei pela rotina da clínica e só depois pensei nas telas. A base usa componentes reaproveitáveis, regras centralizadas e um guia escrito para a IA, com foco em mudanças pequenas, seguras e testadas.',
    tec:'React, Vite, Node.js, Express, Firebase',
    fotos:[['vetnesis-inicio','Painel inicial com o resumo do dia'],['vetnesis-animais','Pacientes com busca e filtros']] },
  { id:'impellere', destaque:true, nome:'IMPELLERE',
    chamada:'Um motor que observa ofertas, separa o que vale a pena e transforma dados em decisão.',
    resumo:'Plataforma de inteligência comercial que coleta produtos de várias fontes, padroniza informações, analisa preços e prepara a divulgação por programas de afiliados.',
    papel:'Criei a arquitetura, o backend, a interface, a automação e a infraestrutura.',
    tags:['Automação','Inteligência de preços','Resiliência'],
    desafio:'Um desconto anunciado nem sempre é um bom preço. Descobrir isso à mão, em milhares de produtos, é inviável. O sistema precisa buscar, comparar e desconfiar por conta própria.',
    funciona:['Coleta e padronização de dados vindos de fontes diferentes','Análise de preço baseada em histórico, não só no desconto anunciado','Filtros de confiança que barram ofertas suspeitas','Agentes especializados, cada um com função e limites próprios','Painel de operação com auditoria e botão de parada geral','Recuperação automática após falhas'],
    participacao:'É o projeto em que reúno tudo o que estudo: arquitetura de software, banco de dados, filas, segurança, interface e nuvem. Tomei as decisões técnicas, registrei cada uma e conduzi a construção em fases.',
    feito:'A IA participou como parceira de engenharia, seguindo regras que escrevi. São mais de 1.500 testes automatizados no backend, integração contínua e uma regra que não muda: qualquer gasto depende de aprovação humana.',
    tec:'Python, FastAPI, PostgreSQL, Redis, React, TypeScript, Docker',
    fotos:[['impellere-inicio','Apresentação da plataforma']] },
  { id:'painel', nome:'Painel de Projetos',
    chamada:'Indicadores que mostram, em segundos, onde a operação de telecom precisa de atenção.',
    tags:['Visão gerencial','Mapas','Tempo real'],
    desafio:'Projetos, prazos, ocupação de portas, postes e estoque geram dados todos os dias. Sem uma visão comum, cada área enxerga apenas o próprio pedaço.',
    funciona:['Projetos por status, prioridade, equipe e valor','Ocupação de portas por cidade e regional','Postes ocupados e licenciados em mapa interativo','Estoque, torres e SWAPs no mesmo ambiente','Modo TV, busca geral e alertas','Demonstração completa com dados fictícios'],
    participacao:'Integro a equipe que construiu o painel. Minha principal contribuição é o módulo de SWAPs, além de melhorias de interface, filtros, permissões e relatórios.',
    feito:'Trabalho em equipe com versionamento, revisão e testes. A proximidade com quem usa o painel ajudou a transformar pedidos do dia a dia em indicadores simples de ler.',
    tec:'JavaScript, Vite, PostgreSQL, ECharts, MapLibre', link:['Ver demonstração','https://lnkd.in/d9dVsFDY'],
    fotos:[['painel-b2b','Projetos por mês, status, prioridade e equipe'],['painel-viabilidade','Ocupação de portas por cidade e regional'],['painel-postes','Postes e rota no mapa']] },
  { id:'ecs', nome:'Extrator de Contratos SWAP',
    chamada:'Páginas de contrato viram informação clara em poucos passos, sem sair do computador.',
    tags:['Leitura inteligente','Privacidade','Uso sem internet'],
    desafio:'Contratos têm formatos diferentes, cláusulas longas e valores que mudam de sentido conforme quem paga. Além disso, documentos sensíveis nem sempre podem ir para um serviço externo.',
    funciona:['Leitura de PDF, Word e documentos digitalizados','Identificação de parceiros, prazos, capacidade e valores','Clareza sobre qual parceiro paga cada quantia','Processamento local, sem enviar o documento para a internet','Programa independente para Windows, com interface objetiva'],
    participacao:'Concebi a ferramenta a partir da minha rotina com contratos. Defini o que precisa ser encontrado, como apresentar cada dado e como manter a pessoa no controle da conferência.',
    feito:'O desenho partiu de uma restrição real: computadores corporativos sem permissão para instalar componentes. Por isso, tudo o que o programa precisa vai junto com ele.',
    tec:'Aplicativo Windows, extração de texto, OCR', arte:'ecs' },
  { id:'fibrauai', nome:'Fibra Uai',
    chamada:'Um jogo 3D em que você comanda um provedor e conecta o Brasil por fibra óptica.',
    tags:['Jogo 3D','Simulação','Aprender jogando'],
    desafio:'Explicar uma rede de fibra pode ser cansativo. Em um jogo, a pessoa entende a função de cada peça porque precisa dela para crescer.',
    funciona:['Mapa por municípios de todo o Brasil','Instalação de data center, CEOs e CTOs em cidades 3D','Projetistas contratados que definem prazos','Clientes, rompimentos, receitas e despesas','Parcerias e SWAP com outras operadoras','Ciclo de dia e noite e relatório mensal'],
    participacao:'Criei o conceito, as regras e o equilíbrio entre diversão e realidade técnica. Meu trabalho com FTTH é a base de cada decisão do jogo.',
    feito:'A primeira versão validou a ideia. Depois, o projeto evoluiu para 3D, com a IA ajudando a experimentar mecânicas e a refinar a cena rapidamente.',
    tec:'JavaScript, Three.js', arte:'jogo' },
  { id:'comanda', nome:'Comanda',
    chamada:'Do pedido na mesa ao prato na cozinha, sem papel perdido e sem correria.',
    tags:['Agilidade','Funciona sem internet','Marca própria'],
    desafio:'No horário de pico, segundos importam. O garçom precisa de poucos toques, a cozinha precisa de clareza e o restaurante não pode parar se a internet cair.',
    funciona:['Abertura de mesas e pedidos com fotos do cardápio','Acompanhamento de cozinha, balcão, retirada e caixa','Funções separadas para administrador, garçom, cozinha e balcão','Uso contínuo mesmo sem internet','Nome, logotipo e temas adaptados ao restaurante'],
    participacao:'Defini o produto pensando em quem trabalha em pé e com pressa: fluxo do atendimento, papéis da equipe, personalização e prioridades de cada tela.',
    feito:'Cada tela foi pensada para o toque e para leitura rápida. Usei IA para testar variações do fluxo e da identidade visual com agilidade.',
    tec:'JavaScript, HTML, CSS', arte:'comanda' },
  { id:'matiola', nome:'Matiola',
    chamada:'Uma base de loja virtual para vendedores terem marca, painel e recebimento próprios.',
    tags:['E-commerce','Várias lojas','Pix'],
    desafio:'Pequenos vendedores dependem de redes sociais ou de plataformas com taxas. A proposta é oferecer uma loja própria e simples de administrar.',
    funciona:['Vitrine com produtos, busca e carrinho','Painel para o lojista cuidar da própria loja','Gestão central de lojistas e acessos','Pagamento direcionado à conta do vendedor','Visual adaptado à marca de cada loja'],
    participacao:'Idealizei o modelo de negócio e a experiência dos três públicos: quem compra, quem vende e quem administra a plataforma.',
    feito:'O projeto nasceu como um estudo de interface em HTML, CSS e JavaScript e cresceu para uma plataforma que pode atender vários vendedores.',
    tec:'HTML, CSS, JavaScript, Bootstrap', link:['Ver a origem no GitHub','https://github.com/dusoup/MatiolaSite'], arte:'loja' },
  { id:'warriors', nome:'Warriors Fighter',
    chamada:'A gestão de uma academia de jiu-jitsu, da faixa do aluno à mensalidade.',
    tags:['Gestão de alunos','Presença','Relatórios'],
    desafio:'Fichas de papel dificultam saber quem está presente, quem está em dia e quem merece atenção.',
    funciona:['Cadastro com faixa, grau e responsável','Lista de presença por dia de aula','Acompanhamento das contribuições mensais','Aviso de pendências e aniversariantes','Exportação em PDF e CSV'],
    participacao:'Desenvolvi o sistema em parceria com Mayky Oliveira, atuando nas telas, nas regras e na ligação com o banco de dados.',
    feito:'Trabalhamos em dupla com Git, partindo das fichas usadas na academia. As cores das faixas viraram parte da própria interface.',
    tec:'JavaScript, Node.js, HTML, CSS', link:['Ver código no GitHub','https://github.com/MaykyCOliveira/AdmWarriorsFigtherBJJ'],
    fotos:[['warriors-contribuicoes','Contribuições por aluno e mês'],['warriors-frequencia','Ficha de frequência']] }
];

/* Paradas do passeio 3D */
const PASSEIO = [
  ['datacenter','Data center','É o coração do provedor. Aqui ficam os equipamentos que recebem a internet das grandes rotas e distribuem para as cidades, com energia protegida e refrigeração.'],
  ['dio','DIO','O distribuidor interno óptico organiza a chegada dos cabos. Cada fibra tem uma posição e uma cor, o que facilita encontrar e manobrar a conexão certa.'],
  ['olt','OLT','É o equipamento que coloca o sinal óptico na rede. Uma única porta da OLT pode atender dezenas de clientes ao mesmo tempo.'],
  ['cordoalha','Cordoalha','O cabo de aço preso entre os postes. Ele sustenta o cabo de fibra, que é leve e não deve carregar o próprio peso. O rolo no poste é a reserva usada em reparos.'],
  ['ceo','CEO e splitter','A caixa de emenda óptica protege as fibras unidas por fusão. Dentro dela, o splitter divide a luz de uma fibra para várias, alimentando as CTOs.'],
  ['cto','CTO','A caixa de terminação óptica fica perto dos clientes. Dela saem os cabos finos que entram em cada casa.'],
  ['casa','Casa do cliente','No fim do caminho, a ONU transforma luz em internet e o roteador espalha o Wi-Fi pela casa.']
];

const MODELOS = [
  ['fibra','Redes ópticas','Fibra óptica e FTTH','Planejo e analiso o caminho da luz, do data center até a casa, escolhendo cabos, caixas e divisões de sinal.',['Projetos FTTH, GPON e EPON','OLT, DIO, CEO, CTO e splitters','Cálculo de sinal e viabilidade','SWAP e infraestrutura compartilhada']],
  ['roteador','Roteadores e Wi-Fi','Roteadores de diversos modelos','Uma boa conexão também depende do que acontece dentro da casa ou da empresa: equipamento certo, bem configurado e bem posicionado.',['Configuração de roteadores e ONUs','Redes sem fio e cobertura','Diagnóstico de lentidão e quedas','Senhas e segurança básica da rede']],
  ['computador','Computadores','Técnico de informática','Conheço a máquina por dentro. Isso ajuda a resolver o problema na origem e a desenvolver software que respeita o equipamento.',['Montagem e troca de componentes','Manutenção e diagnóstico','Instalação de sistemas e programas','Suporte ao usuário']],
  ['switch','Redes internas','Cabeamento e switches','Organizo a rede que conecta computadores, servidores e outros equipamentos com clareza e espaço para crescer.',['Redes locais e cabeamento','Switches e organização de rack','Endereçamento e conectividade','Documentação da rede']]
];

const TECNOLOGIAS = [
  ['Desenvolvimento',[['python','Python','Linguagem versátil para sistemas, automações e dados. Base do backend do IMPELLERE.'],['fastapi','FastAPI','Ferramenta em Python para criar APIs, a ponte entre telas, dados e outros sistemas.'],['nodedotjs','Node.js','Executa JavaScript no servidor. Usado no VetNesis.'],['express','Express','Estrutura enxuta para criar servidores e APIs com Node.js.'],['javascript','JavaScript','Linguagem que dá vida às páginas da web.'],['typescript','TypeScript','JavaScript com verificação de tipos, que evita erros antes da execução.'],['react','React','Biblioteca para montar telas com peças reaproveitáveis.'],['vite','Vite','Prepara e acelera projetos web durante o desenvolvimento.'],['html5','HTML5','Define a estrutura de uma página.'],['css','CSS','Define cores, espaços, movimento e adaptação ao celular.'],['bootstrap','Bootstrap','Conjunto de componentes prontos para interfaces.'],['threedotjs','Three.js','Cria cenas 3D no navegador, como a cidade desta página.']]],
  ['Dados, nuvem e ferramentas',[['postgresql','PostgreSQL','Banco de dados relacional confiável para sistemas de todos os tamanhos.'],['redis','Redis','Memória muito rápida para filas e dados temporários.'],['firebase','Firebase','Serviços de nuvem do Google para login, banco de dados e hospedagem.'],['docker','Docker','Empacota o sistema para rodar igual em qualquer servidor.'],['git','Git','Guarda o histórico e as versões do código.'],['github','GitHub','Hospeda o código e organiza o trabalho em equipe.'],['githubactions','GitHub Actions','Executa testes e entregas de forma automática.'],['cloudflare','Cloudflare','Publica e protege sites perto do visitante.'],['claude','Claude','IA que uso como parceira de desenvolvimento, sempre com revisão.']]],
  ['Redes e informática',[['fibra','Fibra óptica FTTH','Internet por luz, com fibra até a casa do cliente.'],['olt','OLT','Equipamento central que envia o sinal óptico aos clientes.'],['splitter','Splitter','Divide a luz de uma fibra para várias.'],['roteador','Roteadores','Ligam a rede local à internet e distribuem a conexão.'],['switch','Switches','Conectam vários equipamentos na mesma rede.'],['wifi','Wi-Fi','Rede sem fio, com alcance e interferência bem planejados.'],['pc','Computadores','Montagem, manutenção e diagnóstico.'],['mapa','Mapas e KMZ','Rotas, postes e caixas em mapas geográficos.']]]
];

const PRODUTOS = [
  ['fala','Central de atendimento inteligente','Reúne pedidos de clientes e equipes, entende o assunto, indica o setor e acompanha o prazo até a solução.'],
  ['doc','Leitor de contratos','Transforma contratos de infraestrutura em dados organizados, com alerta de vencimento e de informação ausente.'],
  ['quadro','Painel de projetos','Mostra andamento, custo, prazo e ocupação da rede em uma tela que gestores e técnicos entendem.'],
  ['mapa','Viabilidade por endereço','O vendedor informa o endereço e recebe a caixa mais próxima, a distância e uma estimativa para atender o cliente.']
];

/* Frases que treinam o organizador de mensagens */
const TREINO = {
  'Cabo rompido':['cabo rompido na rua sem sinal','caminhão arrancou o cabo do poste','bairro inteiro sem internet','fibra partida depois da chuva','queda geral clientes parados','poste caiu e derrubou a rede','cortaram o cabo óptico','todos os vizinhos sem internet','árvore caiu em cima do cabo','fio caído na rua'],
  'Internet lenta':['internet lenta à noite','sinal fraco na sala','conexão oscilando muito','internet cai várias vezes ao dia','velocidade menor que a contratada','luz vermelha piscando no aparelho','jogo travando com atraso','wifi caindo toda hora','lentidão para abrir vídeo','o filme fica travando','roteador com sinal ruim no quarto','wifi não chega nos quartos','internet ruim e instável'],
  'Quero contratar':['quero instalar internet no endereço','vocês atendem minha rua','tem cobertura neste bairro','empresa quer link dedicado orçamento','condomínio novo quer fibra','qual o preço do plano','prédio comercial deseja contratar','quanto custa a instalação','gostaria de assinar um plano','mudei de casa quero levar a internet'],
  'Mapa ou projeto':['atualizar o mapa da rede','enviar o arquivo do trajeto','lista de materiais do projeto','corrigir desenho no cadastro','aprovação de projeto na concessionária','licenciamento de postes','relatório técnico da obra','revisar memorial descritivo','planta desatualizada da caixa','documento do contrato de swap'],
  'Acesso ao sistema':['não consigo entrar no sistema','esqueci a senha do painel','liberar acesso para novo colaborador','usuário bloqueado','erro ao fazer login','criar conta de e-mail','tela de erro no sistema','permissão negada ao abrir relatório','computador não liga','instalar programa no notebook']
};
const SETORES = {
  'Cabo rompido':['campo','Equipe de rua','Vai até o local e emenda a fibra'],
  'Internet lenta':['suporte','Suporte técnico','Testa o sinal com o cliente'],
  'Quero contratar':['mapa','Comercial','Confere se a rede chega ao endereço'],
  'Mapa ou projeto':['projeto','Engenharia','Atualiza mapas e documentos'],
  'Acesso ao sistema':['chave','Informática','Resolve senhas e computadores']
};
const EXEMPLOS = ['Um caminhão arrancou o cabo e a rua toda ficou sem internet','O filme fica travando toda noite','Vocês atendem a minha rua? Quero contratar','Esqueci a senha do sistema'];

const CONTRATO_A = `CONTRATO DE PERMUTA DE INFRAESTRUTURA (SWAP) Nº 041/2026

CEDENTE: Operadora Alfa Fibra Ltda.
CESSIONÁRIA: Rede Horizonte Telecom S.A.

1. OBJETO: cessão recíproca de capacidade de 10 Gbps entre Cidade Alta/MG e Vale Verde/MG, em rota de 84,5 km.
2. VALOR: a CESSIONÁRIA pagará à CEDENTE R$ 3.250,00 mensais.
3. VIGÊNCIA: 60 meses, contados da assinatura.
4. MULTA: 20% sobre o saldo em caso de rescisão antecipada.

Assinado em 14/03/2026.`;
const CONTRATO_B = `CONTRATO DE CESSÃO DE FIBRA APAGADA Nº 107/2026

CEDENTE: Beta Redes Ltda.
CESSIONÁRIA: Rede Horizonte Telecom S.A.

1. OBJETO: cessão de um par de fibra apagada entre Serra Azul/MG e Porto Claro/SP.
2. VALOR: sem pagamento entre as partes, por se tratar de permuta.
3. VIGÊNCIA: conforme anexo.`;
