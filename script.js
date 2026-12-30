{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = (n, d = 1) => n.toLocaleString('pt-BR', {minimumFractionDigits:d, maximumFractionDigits:d}).replace('-', '−');
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Tema */
$('#tema').onclick = () => {
  const r = document.documentElement, escuro = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme = escuro ? 'light' : 'dark';
  try { localStorage.setItem('tema', r.dataset.theme); } catch {}
};

/* Passeio pela rede */
const hero = $('.hero'), cartao = $('#cartao-rede'); let parada = -1;
$('#paradas').innerHTML = PASSEIO.map(([id, n], i) => `<button type="button" data-i="${i}" aria-pressed="false">${n}</button>`).join('');
const visita = i => {
  parada = i; const p = PASSEIO[i];
  $$('#paradas button').forEach((b, n) => { b.setAttribute('aria-pressed', n === i); if (n === i) { const t = $('#paradas'); t.scrollTo({left:b.offsetLeft - t.clientWidth / 2 + b.clientWidth / 2, behavior:calmo ? 'auto' : 'smooth'}); } });
  hero.classList.toggle('passeando', !!p); cartao.hidden = true;
  if (p) { cartao.innerHTML = `<h2>${p[1]}</h2><p>${p[2]}</p><p class="acoes">${i < PASSEIO.length - 1 ? `<button class="btn cheio" type="button" data-ir="${i + 1}">Próximo</button>` : ''}<button class="btn" type="button" data-ir="-1">Voltar à cidade</button></p>`; void cartao.offsetWidth; cartao.hidden = false; }
  window.passeio3d?.(p ? p[0] : 'geral');
};
$('#paradas').onclick = e => { const b = e.target.closest('[data-i]'); if (b) visita(+b.dataset.i === parada ? -1 : +b.dataset.i); };
cartao.onclick = e => { const b = e.target.closest('[data-ir]'); if (b) { const i = +b.dataset.ir; visita(i); (i < 0 ? $('#paradas button') : cartao.querySelector('button')).focus({preventScroll:true}); } };
addEventListener('cena-pronta', () => { if (parada >= 0) window.passeio3d(PASSEIO[parada][0]); });

/* Projetos */
const porId = id => PROJETOS.find(p => p.id === id);
const capa = p => p.arte ? ARTE[p.arte] : `<img src="img/${p.fotos[0][0]}.webp" alt="" width="1280" height="800" loading="lazy">`;
const tela = p => `<button type="button" class="tela" data-abre="${p.id}" aria-label="Abrir detalhes de ${esc(p.nome)}"><span>${capa(p)}</span></button>`;
$('#destaques').innerHTML = PROJETOS.filter(p => p.destaque).map(p => `<article class="destaque">${tela(p)}<div><h3>${p.nome}</h3><p class="chamada">${p.chamada}</p><p class="corpo">${p.resumo}</p><p class="meu">${p.papel}</p><p class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</p><p class="mais"><button type="button" class="btn" data-abre="${p.id}">Conhecer a história</button></p></div></article>`).join('');
$('#grade').innerHTML = PROJETOS.filter(p => !p.destaque).map(p => `<article class="proj">${tela(p)}<h3>${p.nome}</h3><p>${p.chamada}</p><button type="button" class="link" data-abre="${p.id}">Conhecer a história</button></article>`).join('');
const abre = id => {
  const p = porId(id), fotos = p.fotos || [], lista = l => `<ul>${l.map(i => `<li>${i}</li>`).join('')}</ul>`;
  $('#d-corpo').innerHTML = `<h2 id="d-nome">${p.nome}</h2>
    <div class="galeria" tabindex="0" aria-label="Imagens do projeto">${p.arte ? `<figure>${ARTE[p.arte]}<figcaption>Ilustração do conceito</figcaption></figure>` : fotos.map(f => `<figure><img src="img/${f[0]}.webp" alt="${f[1]}" width="1280" height="800"><figcaption>${f[1]}</figcaption></figure>`).join('')}</div>
    ${fotos.length > 1 ? '<div class="setas"><button type="button" data-p="-1">Anterior</button><button type="button" data-p="1">Próxima</button></div>' : ''}
    <p class="chamada">${p.chamada}</p><p class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</p>
    <div class="ficha"><div><h3>O desafio</h3><p>${p.desafio}</p></div><div><h3>O que ele faz</h3>${lista(p.funciona)}</div>
    <div class="largo meu"><h3>Minha participação</h3><p>${p.participacao}</p></div>
    <div><h3>Como foi feito</h3><p>${p.feito}</p></div><div><h3>Tecnologias</h3><p>${p.tec}</p></div></div>
    ${p.link ? `<p class="acoes"><a class="btn cheio" href="${p.link[1]}" target="_blank" rel="noopener">${p.link[0]}</a></p>` : ''}`;
  $('#detalhe').showModal(); $('#detalhe').scrollTop = 0;
};
$('#projetos').addEventListener('click', e => { const b = e.target.closest('[data-abre]'); if (b) abre(b.dataset.abre); });
if (!calmo && matchMedia('(hover:hover)').matches) $$('.tela').forEach(t => {
  t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); t.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 10 + 'deg'); });
  t.addEventListener('pointerleave', () => { t.style.removeProperty('--ry'); t.style.removeProperty('--rx'); });
});
const passa = n => { const g = $('.galeria'); g.scrollBy({left:n * (g.clientWidth + 12), behavior:calmo ? 'auto' : 'smooth'}); };
$('#d-corpo').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) passa(+b.dataset.p); });
$('#d-corpo').addEventListener('keydown', e => { const n = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (n) { e.preventDefault(); passa(n); } });
$('.fechar').onclick = () => $('#detalhe').close();
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

/* Domínio técnico */
$('#abas-modelo').innerHTML = MODELOS.map((m, i) => `<button type="button" role="tab" id="m-${m[0]}" data-modelo="${m[0]}" aria-controls="bancada" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${m[1]}</button>`).join('');
const modelo3 = id => { const m = MODELOS.find(x => x[0] === id); $$('[data-modelo]').forEach(b => { const s = b.dataset.modelo === id; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; }); $('#bancada').setAttribute('aria-labelledby', 'm-' + id); $('#modelo-texto').innerHTML = `<h3>${m[2]}</h3><p>${m[3]}</p><ul>${m[4].map(x => `<li>${x}</li>`).join('')}</ul>`; window.mostraModelo?.(id); };
$('#abas-modelo').onclick = e => { const b = e.target.closest('[data-modelo]'); if (b) modelo3(b.dataset.modelo); };
$('#abas-modelo').onkeydown = e => { const n = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (!n) return; const i = (MODELOS.findIndex(m => $('#m-' + m[0]).tabIndex === 0) + n + MODELOS.length) % MODELOS.length; modelo3(MODELOS[i][0]); $('#m-' + MODELOS[i][0]).focus(); };
modelo3('fibra');

/* Tecnologias: ícone com explicação ao passar o mouse, focar ou tocar */
const marca = id => MARCAS[id] ? `<svg viewBox="0 0 24 24" fill="${MARCAS[id][0]}" aria-hidden="true"><path d="${MARCAS[id][1]}"/></svg>` : LINHA[id].replace('<svg', '<svg style="color:#3d52d5"');
$('#tec').innerHTML = TECNOLOGIAS.map(([g, l]) => `<div class="grupo-tec"><h3>${g}</h3><div class="icones">${l.map(t => `<button type="button" aria-label="${t[1]}: ${t[2]}" data-t="${t[0]}">${marca(t[0])}</button>`).join('')}</div></div>`).join('');
const dica = $('#dica'), TEC = Object.fromEntries(TECNOLOGIAS.flatMap(g => g[1]).map(t => [t[0], t]));
const mostraDica = b => {
  const t = TEC[b.dataset.t]; $$('.icones .on').forEach(x => x.classList.remove('on')); b.classList.add('on');
  dica.innerHTML = `<b>${t[1]}</b>${t[2]}`; dica.hidden = false;
  const r = b.getBoundingClientRect(), w = dica.offsetWidth, h = dica.offsetHeight;
  dica.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px'; dica.style.top = (r.top - h - 14 > 70 ? r.top - h - 14 : r.bottom + 14) + 'px';
};
const tiraDica = () => { dica.hidden = true; $$('.icones .on').forEach(x => x.classList.remove('on')); };
$('#tec').addEventListener('pointerover', e => { const b = e.target.closest('[data-t]'); if (b && e.pointerType === 'mouse') mostraDica(b); });
$('#tec').addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && !e.relatedTarget?.closest?.('[data-t]')) tiraDica(); });
$('#tec').addEventListener('focusin', e => { const b = e.target.closest('[data-t]'); if (b) mostraDica(b); });
$('#tec').addEventListener('focusout', tiraDica);
$('#tec').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) mostraDica(b); });
addEventListener('scroll', () => { if (!dica.hidden) tiraDica(); }, {passive:true}); addEventListener('keydown', e => { if (e.key === 'Escape') tiraDica(); });

/* Organizador de mensagens: classificador Naive Bayes */
const PARADAS_TXT = new Set('a o e as os de do da dos das em no na nos nas um uma que para por com se ao mais muito meu minha esta este está foi ser ter tem toda todo cerca ficou fica ate'.split(' '));
const limpa = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const palavras = t => (t.match(/[\p{L}]+/gu) || []).map(w => ({w, r:limpa(w)})).filter(x => x.r.length > 2 && !PARADAS_TXT.has(x.r)).map(x => ({w:x.w, r:x.r.slice(0, 6)}));
const modelo = {}, vocab = new Set(); let total = 0;
const treina = (texto, c) => { const m = modelo[c] ||= {n:0, soma:0, f:{}}; m.n++; total++; palavras(texto).forEach(({r}) => { m.f[r] = (m.f[r] || 0) + 1; m.soma++; vocab.add(r); }); };
Object.entries(TREINO).forEach(([c, l]) => l.forEach(t => treina(t, c)));
const chance = (r, m) => Math.log(((m.f[r] || 0) + 1) / (m.soma + vocab.size));
const preve = texto => {
  const ps = palavras(texto).filter(p => vocab.has(p.r)), cs = Object.keys(modelo);
  const logs = cs.map(c => Math.log(modelo[c].n / total) + ps.reduce((s, p) => s + chance(p.r, modelo[c]), 0)), mx = Math.max(...logs);
  const ex = logs.map(l => Math.exp(l - mx)), s = ex.reduce((a, b) => a + b), i = logs.indexOf(mx), top = cs[i];
  const pistas = [...new Map(ps.map(p => [p.r, {w:p.w, v:chance(p.r, modelo[top]) - Math.max(...cs.filter(c => c !== top).map(c => chance(p.r, modelo[c])))}])).values()].filter(p => p.v > 0).sort((a, b) => b.v - a.v).slice(0, 3);
  return {cat:top, p:ex[i] / s, pistas, sabe:ps.length > 0};
};
$('#setores').innerHTML = Object.entries(SETORES).map(([c, s]) => `<div class="setor" data-c="${c}">${LINHA[s[0]]}<span>${s[1]}<small>${s[2]}</small></span></div>`).join('');
$('#exemplos').innerHTML = EXEMPLOS.map(x => `<button type="button">${x}</button>`).join('');
const entende = () => {
  const texto = $('#mensagem').value.trim(), r = preve(texto), certo = r.sabe && r.p > .34;
  $$('#exemplos button').forEach(b => b.setAttribute('aria-pressed', b.textContent === texto));
  $$('.setor').forEach(s => s.classList.toggle('on', certo && s.dataset.c === r.cat));
  if (!certo) { $('#entendeu').innerHTML = `<p class="grande">${texto ? 'Ainda não entendi' : 'Esperando a mensagem'}</p><p>${texto ? 'Conte com outras palavras o que aconteceu.' : 'Escolha um exemplo ou escreva a sua.'}</p>`; return; }
  const urgente = r.cat === 'Cabo rompido' || /urgente|hospital|parad|toda a rua|rua toda|bairro/.test(limpa(texto)) && r.cat !== 'Quero contratar';
  $('#entendeu').innerHTML = `<p class="grande">${r.cat}</p><div class="certeza"><i style="width:${r.p * 100}%"></i></div><p>${Math.round(r.p * 100)}% de certeza sobre o assunto.</p>${r.pistas.length ? `<p>Palavras que ajudaram: ${r.pistas.map(p => `<mark>${esc(p.w)}</mark>`).join(' ')}</p>` : ''}<p>${urgente ? '<b>Urgente:</b> entra na frente da fila.' : 'Segue a ordem normal da fila.'}</p>`;
};
$('#exemplos').onclick = e => { const b = e.target.closest('button'); if (b) { $('#mensagem').value = b.textContent; entende(); } };
$('#mensagem').addEventListener('input', entende); $('#mensagem').value = EXEMPLOS[0]; entende();

/* Leitor de contratos */
const CAMPOS = [
  ['Tipo', /fibra apagada|capacidade|lambda|colocation|transporte|link ip/i, m => m[0][0].toUpperCase() + m[0].slice(1).toLowerCase()],
  ['Cedente', /CEDENTE:\s*([^\n]+)/, m => m[1]], ['Cessionária', /CESSIONÁRIA:\s*([^\n]+)/, m => m[1]],
  ['Rota', /entre\s+([\p{L} ]+\/[A-Z]{2})\s+e\s+([\p{L} ]+\/[A-Z]{2})/u, m => `${m[1]} a ${m[2]}`],
  ['Capacidade', /\d+(?:[.,]\d+)?\s*[GMT]bps/i, m => m[0]], ['Distância', /\d+(?:[.,]\d+)?\s*km\b/i, m => m[0]],
  ['Valor mensal', /R\$\s*[\d.]+(?:,\d{2})?|sem pagamento entre as partes/i, m => m[0]], ['Vigência', /(\d+)\s*(meses|anos)/i, m => m[0]],
  ['Assinatura', /assinado em\s*(\d{2}\/\d{2}\/\d{4})/i, m => m[1]]];
const leContrato = () => {
  const t = $('#contrato-texto').value; let falta = 0;
  const h = CAMPOS.filter(([n]) => !(n === 'Capacidade' && /fibra apagada/i.test(t))).map(([n, re, f]) => { const m = t.match(re); if (!m) falta++; return `<button type="button" ${m ? `data-a="${m.index}" data-b="${m.index + m[0].length}"` : 'disabled class="falta"'}><span>${n}</span><b>${m ? esc(f(m).trim()) : 'Não encontrado'}</b></button>`; });
  $('#contrato-campos').innerHTML = h.join('');
  $('#contrato-resumo').textContent = falta ? `${h.length - falta} de ${h.length} campos encontrados. Falta conferir ${falta}.` : `Todos os ${h.length} campos encontrados. Nada ficou de fora.`;
};
$('#contrato-campos').onclick = e => { const b = e.target.closest('[data-a]'); if (b) { const t = $('#contrato-texto'); t.focus(); t.setSelectionRange(+b.dataset.a, +b.dataset.b); } };
const carrega = c => { $('#contrato-texto').value = c; leContrato(); };
$('#contrato-a').onclick = () => carrega(CONTRATO_A); $('#contrato-b').onclick = () => carrega(CONTRATO_B);
$('#contrato-texto').addEventListener('input', leContrato); carrega(CONTRATO_A);

/* Orçamento óptico */
const SPL = {'Sem splitter':0, '1:2':3.7, '1:4':7.3, '1:8':10.5, '1:16':13.7, '1:32':17.1};
['#o-s1', '#o-s2'].forEach(s => { $(s).innerHTML = Object.keys(SPL).map(k => `<option${k === '1:8' ? ' selected' : ''}>${k}</option>`).join(''); });
const calcula = () => {
  const v = i => +$('#o-'+i).value, s1 = $('#o-s1').value, s2 = $('#o-s2').value;
  $('#v-pot').textContent = num(v('pot')) + ' dBm'; $('#v-km').textContent = num(v('km')) + ' km'; $('#v-fus').textContent = v('fus'); $('#v-con').textContent = v('con');
  const p = [['Fibra', v('km') * .35], ['Splitter na CEO', SPL[s1]], ['Splitter na CTO', SPL[s2]], ['Fusões', v('fus') * .1], ['Conectores', v('con') * .5]];
  const perda = p.reduce((s, x) => s + x[1], 0), rx = v('pot') - perda, folga = rx + 27, e = $('#o-veredito');
  $('#o-rx').textContent = num(rx) + ' dBm na casa do cliente';
  const [c, t] = rx > -8 ? ['ruim', 'Sinal forte demais: pode saturar a ONU. Use um atenuador ou mais divisão.'] : folga < 0 ? ['ruim', `Não atende: faltam ${num(-folga)} dB.`] : folga < 3 ? ['', `Atende no limite, com só ${num(folga)} dB de folga. O ideal é ter 3 dB.`] : ['bom', `Atende, com ${num(folga)} dB de folga.`];
  e.className = c; e.textContent = t;
  $('#o-ponteiro').style.left = Math.min(100, Math.max(0, rx <= -27 ? (rx + 30) / 3 * 12 : rx >= -8 ? 88 + (rx + 8) / 4 * 12 : 12 + (rx + 27) / 19 * 76)) + '%';
  $('#o-perdas').innerHTML = p.map(([n, x]) => `<div class="barra"><span>${n}</span><i style="width:${x / 17.1 * 100}%"></i><b>${num(x)} dB</b></div>`).join('') + `<div class="barra"><span><b style="text-align:left">Perda total</b></span><span></span><b>${num(perda)} dB</b></div>`;
};
$('#optica-form').addEventListener('input', calcula); $('#optica-form').addEventListener('submit', e => e.preventDefault()); calcula();

/* Soluções */
$('#lista-produtos').innerHTML = PRODUTOS.map(([i, n, t]) => `<article class="produto">${LINHA[i]}<div><h3>${n}</h3><p>${t}</p></div></article>`).join('');

$('#copiar').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('eduardosousapereira157@gmail.com'); b.textContent = 'E-mail copiado'; } catch { getSelection().selectAllChildren($('.email')); b.textContent = 'Selecionado: copie com Ctrl C'; } setTimeout(() => b.textContent = 'Copiar e-mail', 2500); };

/* Busca */
const vaiPara = id => () => $(id).scrollIntoView();
const ITENS = [...PROJETOS.map(p => ({t:p.nome, s:p.chamada, k:[p.tec, p.desafio, ...p.tags, ...p.funciona].join(' '), f:() => abre(p.id)})),
  ...MODELOS.map(m => ({t:m[2], s:'Domínio técnico', k:m[4].join(' '), f:() => { modelo3(m[0]); $('#dominio').scrollIntoView(); }})),
  ...PASSEIO.map((p, i) => ({t:p[1], s:'Passeio 3D pela rede', k:p[2], f:() => { $('#inicio').scrollIntoView(); visita(i); }})),
  {t:'Tecnologias', s:'Linguagens, dados, nuvem e redes', k:TECNOLOGIAS.flatMap(g => g[1].map(t => t[1])).join(' '), f:vaiPara('#tecnologias')},
  {t:'IA no dia a dia', s:'Demonstrações interativas', k:'mensagem atendimento contrato inteligência artificial', f:vaiPara('#ia')},
  {t:'Soluções para empresas', s:'Atendimento, contratos, painel e viabilidade', k:'produto sinal cálculo dbm', f:vaiPara('#produtos')},
  {t:'Experiência e formação', s:'Tecnologia da informação e projetos FTTH', k:'currículo sobre computação', f:vaiPara('#sobre')},
  {t:'Contato', s:'E-mail, LinkedIn e GitHub', k:'contratar falar', f:vaiPara('#contato')}];
let achados = [], foco = 0;
const pintaBusca = () => { $('#busca-lista').innerHTML = achados.map((x, i) => `<button type="button" class="${i === foco ? 'on' : ''}" data-n="${i}">${x.t}<small>${x.s}</small></button>`).join('') || '<p class="vazio">Nada encontrado. Tente “fibra”, “React” ou “contrato”.</p>'; };
const procura = () => { const q = limpa($('#busca-campo').value).split(/\s+/).filter(Boolean); achados = ITENS.filter(x => q.every(p => limpa(`${x.t} ${x.s} ${x.k}`).includes(p))).slice(0, 6); foco = 0; pintaBusca(); };
const vai = i => { if (achados[i]) { const f = achados[i].f; $('#busca').close(); f(); } };
const abreBusca = () => { if ($('#busca').open) return; $('#detalhe').close(); $('#busca-campo').value = ''; procura(); $('#busca').showModal(); $('#busca-campo').focus(); };
$('#abrir-busca').onclick = abreBusca; $('#busca-campo').oninput = procura;
$('#busca-campo').onkeydown = e => { if (/Arrow(Up|Down)/.test(e.key) && achados.length) { e.preventDefault(); foco = (foco + (e.key === 'ArrowDown' ? 1 : -1) + achados.length) % achados.length; pintaBusca(); } else if (e.key === 'Enter') { e.preventDefault(); vai(foco); } };
$('#busca-lista').onclick = e => { const b = e.target.closest('[data-n]'); if (b) vai(+b.dataset.n); };
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abreBusca(); } });

/* Seção atual no menu */
const links = [...document.querySelectorAll('.topo nav a')];
const vista = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.hash === '#'+e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), {rootMargin:'-40% 0px -55%'});
document.querySelectorAll('main section').forEach(s => vista.observe(s));
}
