// ============================================================
// GUIA DIDÁTICO: DOM, EVENTOS E FUNÇÕES EM JAVASCRIPT
// ============================================================

// CONCEITO 1: SELEÇÃO DE ELEMENTOS (DOM)
// ------------------------------------------------
// O DOM (Document Object Model) é a representação da página
// como objetos. document.getElementById() busca um elemento pelo
// seu ID único na página HTML.

// Seleção dos botões da primeira navegação
const botaoSom = document.getElementById('btnSom');
const botaoFrequencia = document.getElementById('btnFrequencia');
const botaoVibracao = document.getElementById('btnVibracao');
const botaoMusica = document.getElementById('btnMusica');

// Seleção dos containers onde o conteúdo será exibido
const containerSom = document.getElementById('containerSom');
const containerFrequencia = document.getElementById('containerFrequencia');
const containerVibracao = document.getElementById('containerVibracao');
const containerMusica = document.getElementById('containerMusica');

// CONCEITO 2: OBJETOS PARA ARMAZENAR DADOS
// ------------------------------------------------
// Objetos em JavaScript servem para armazenar dados de forma
// organizada, usando pares chave-valor. É como um dicionário:
// onde cada "chave" guarda um "valor" relacionado.

// Objeto: Primeiro conjunto de conteúdos (tabs principais)
// Chaves: IDs dos botões que ativam cada conteúdo
// Valores: Textos HTML a serem exibidos
const conteudos = {
  'btnSom': `A música tem a capacidade de influenciar diretamente 
a variabilidade da frequência cardíaca (HRV) através de um fenômeno 
chamado "entrainment" (sincronização). O poder do som e das frequências 
quando o ser humano percebe elas — especialmente como a música influencia 
diretamente a variabilidade da frequência cardíaca (HRV) pelo fenômeno 
de entrainment (sincronização).`,

  'btnFrequencia': `O entrainment é quando um ritmo externo (como o da 
música) "puxa" e sincroniza ritmos internos do corpo: ondas cerebrais, 
respiração, pressão arterial e batimentos cardíacos. Músicas com 
ritmo lento (cerca de 60-80 bpm, próximo da frequência cardíaca de 
repouso) ou frases musicais de ~10 segundos sincronizam as "ondas de 
Mayer" (oscilações naturais da pressão arterial a cada 10s).`,

  'btnVibracao': `Frequências baixas (40-100 Hz, como tigelas tibetanas 
ou vibroacústica) ressoam diretamente com ritmos cardíacos e elevam 
o índice vagal. O som → emoção (via amígdala) → modulação do eixo 
HPA (estresse) → menos cortisol + mais GABA (calmante) → melhor HRV.`,

  'btnMusica': `A música ativa o sistema de recompensa cerebral, 
liberando dopamina e criando sensações de prazer. Meta-análise de 
2026 (24 ensaios clínicos, 1.295 participantes): a música aumentou 
significativamente o componente de alta frequência normalizado 
(HFnu — marcador de parassimpático/relaxamento) em +7,05 unidades.`
};

// CONCEITO 3: CRIAÇÃO DE ELEMENTOS (document.createElement)
// ------------------------------------------------
// document.createElement('tag') cria um novo elemento HTML no DOM.
// É o primeiro passo para adicionar conteúdo dinamicamente.

// Função que cria um elemento DIV com classes e conteúdo
// Parâmetro: texto (o conteúdo a ser exibido dentro do elemento)
// Retorna: um elemento DIV pronto para ser inserido na página
function criarElemento(texto) {
  // Cria um novo elemento <div>
  const div = document.createElement('div');
  
  // Define a classe CSS para animação (opacidade)
  div.className = 'mostra-conteudo';
  
  // Define o conteúdo HTML interno
  // Template literal (`: permite quebrar linhas e usar variáveis
  div.innerHTML = `<p class="p-3 bg-text-dark fs-2">${texto}</p>`;
  
  // Retorna o elemento criado para uso posterior
  return div;
}

// CONCEITO 4: EVENT LISTENERS (addEventListener)
// ------------------------------------------------
// addEventListener() "escuta" eventos no elemento (click, mouseover,
// keydown, etc.) e executa uma função quando o evento ocorre.
// Sintaxe: elemento.addEventListener('evento', funçãoCallback)

// Função principal: exibe conteúdo ao passar o mouse sobre o botão
// Parâmetros: botao (elemento), container (elemento), chaveConteudo (string)
// Esta função segue o padrão DRY (Don't Repeat Yourself)
function mostrarConteudo(botao, container, chaveConteudo) {
  // Adiciona listener para evento 'mouseover' (mouse passando por cima)
  botao.addEventListener('mouseover', () => {
    // Limpa o conteúdo anterior do container
    container.innerHTML = '';
    
    // Cria o novo elemento com o conteúdo desejado
    const elemento = criarElemento(conteudos[chaveConteudo]);
    
    // Adiciona classe 'ativa' para ativar a animação CSS
    elemento.classList.add('ativa');
    
    // Insere o elemento no container
    container.appendChild(elemento);
  });
}

// CONCEITO 5: ASSOCIAÇÃO DE EVENTOS AOS ELEMENTOS
// ------------------------------------------------
// Aqui chamamos a função para cada par botão-container.
// Passamos os elementos reais (não só seus IDs).

// Botão 1: Som
mostrarConteudo(botaoSom, containerSom, 'btnSom');

// Botão 2: Frequência
mostrarConteudo(botaoFrequencia, containerFrequencia, 'btnFrequencia');

// Botão 3: Vibração
mostrarConteudo(botaoVibracao, containerVibracao, 'btnVibracao');

// Botão 4: Música
mostrarConteudo(botaoMusica, containerMusica, 'btnMusica');

// ============================================================
// SEGUNDA NAVEGAÇÃO (Comprovações científicas)
// ============================================================

// Seleção dos botões da segunda navegação
const btnComprovacoes = document.getElementById('contentComprovacoes');
const btnOutros = document.getElementById('contentOutros');

// Seleção dos containers da segunda navegação
const contentorComprovacoes = document.getElementById('contentorComprovacoes');
const contentorOutros = document.getElementById('contentorOutros');

// Segundo objeto: conteúdo das abas científicas
const conteudo2 = {
  'contentComprovacoes': `
    <h4>Aqui vão as principais evidências recentes (de 2020 pra cá, incluindo meta-análises de 2026):</h4>
    <p><strong>Meta-análise de 2026</strong> (24 ensaios clínicos randomizados, 1.295 participantes): Publicada na Frontiers in Psychology. A música aumentou significativamente o componente de alta frequência normalizado (HFnu — marcador de parassimpático/relaxamento) em +7,05 unidades e diminuiu o de baixa frequência (LFnu — simpático/estresse) em -4,94 unidades, comparado a controles. Efeitos mais fortes em pessoas com estresse, ansiedade, medo ou distúrbios do sono. Sessões curtas (≤30 min) e música elegido pelo próprio participante funcionam melhor. Qualidade da evidência: moderada. Conclusão clara: "A música melhora a HRV, especialmente em distúrbios emocionais".</p>
    <p><strong>Revisão sistemática de 2020</strong> (29 estudos, 1.368 participantes): Música aumenta a atividade parassimpática e a HRV em saudáveis, pacientes psiquiátricos, cirurgias, pós-exercício etc. Só 3 estudos não acharam efeito (por amostra pequena ou duração curta). Conclusão: a música é um estímulo real pro sistema nervoso autônomo cardíaco.</p>
    <p><strong>Estudos clássicos de Bernardi/Sleight</strong> (2001-2012, repetidamente citados): Músicas com ritmo de 6 respirações/min (frases de ~10s, como mantras ou árias de Verdi) sincronizam respiração, pressão arterial e batimentos. Aumenta a sensibilidade do barorreflexo e a variabilidade cardíaca (HRV). Efeito igual em músicos e não-músicos — não depende do gosto pessoal. Silêncio ou música lenta também ajuda, mas o entrainment rítmico amplifica.</p>`,

  'contentOutros': `
    <h4>Outros achados consistentes</h4>
    <p><strong>Música clássica lenta ou barroca</strong> → aumenta HRV mais que eletrônica ou música pessoal (em alguns estudos).</p>
    <p><strong>Ruído branco</strong> (som constante) às vezes supera músicas em aumentar HRV, por ser monótono e indutor de relaxamento.</p>
    <p><strong>Frequências baixas</strong> (40-100 Hz, como tigelas tibetanas ou vibroacústica) ressoam diretamente com ritmos cardíacos e elevam o índice vagal.</p>
    <p><strong>Depois de exercício intenso</strong>, música allegretto (alegre, moderada) restaura HRV mais rápido que lento ou moderato.</p>`
};

// Função para criar elementos da segunda seção
function criarElemento2(texto) {
  const div = document.createElement('div');
  div.className = 'mostra-conteudo2';
  div.innerHTML = `<p class="p-3 fs-5">${texto}</p>`;
  return div;
}

// Função para exibir conteúdo da segunda seção
function mostrarConteudo2(botao, contentor, chave) {
  botao.addEventListener('mouseover', () => {
    contentor.innerHTML = '';
    const elemento = criarElemento2(conteudo2[chave]);
    elemento.classList.add('ativa');
    contentor.appendChild(elemento);
  });
}

// Associa os eventos da segunda navegação
mostrarConteudo2(btnComprovacoes, contentorComprovacoes, 'contentComprovacoes');
mostrarConteudo2(btnOutros, contentorOutros, 'contentOutros');