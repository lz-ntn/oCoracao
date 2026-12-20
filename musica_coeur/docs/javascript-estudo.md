# JavaScript - Aprendizado Prático com Projeto

Este documento ensina os conceitos fundamentais de JavaScript usando o projeto "Música e Frequência Cardíaca" como exemplo.

---

## 1. Selecionar Elementos do HTML

Antes de manipular elementos HTML, precisamos "pegá-los" do documento.

```javascript
// Pegar elemento pelo ID
const botao = document.getElementById('btn-som');
const container = document.getElementById('container-som');
```

**Conceito:** `document` é o objeto que representa toda a página. `getElementById()` busca um elemento pelo seu atributo `id`.

---

## 2. Objetos - Armazenar Dados

Objetos servem para guardar informações organizadas em chave-valor.

```javascript
const conteudos = {
  'btn-som': 'Texto sobre som...',
  'btn-frequencia': 'Texto sobre frequência...',
  'btn-vibracao': 'Texto sobre vibração...'
};

// Acessar valores
conteudos['btn-som']  // retorna o texto do som
```

**Dica:** Evite usar hífens nas chaves. Use camelCase: `btnSom` em vez de `btn-som`.

---

## 3. Criar Elementos Dynamicamente

Podemos criar novos elementos HTML com JavaScript:

```javascript
function criarElemento(texto) {
  const div = document.createElement('div');  // cria uma <div>
  div.className = 'mostra-conteudo';          // adiciona classe CSS
  div.innerHTML = `<p>${texto}</p>`;         // adiciona conteúdo HTML
  return div;                                 // retorna o elemento criado
}
```

**Conceitos:**
- `createElement('tag')` - cria um elemento HTML
- `className` - define a classe do elemento
- `innerHTML` - insere conteúdo HTML dentro do elemento

---

## 4. Adicionar Elementos ao DOM

Depois de criar um elemento, precisamos colocá-lo na página:

```javascript
container.appendChild(div);
// container é o elemento pai
// div é o elemento filho que será adicionado
```

---

## 5. Event Listeners - Detectar Ações do Usuário

Event listeners "ouvem" eventos como cliques, mouseover, etc.

```javascript
botao.addEventListener('mouseover', () => {
  // código executado quando o mouse passa sobre o botão
});
```

**Eventos comuns:**
- `click` - clique do mouse
- `mouseover` - mouse passa sobre o elemento
- `mouseout` - mouse sai do elemento
- `keyup` - tecla é solta
- `submit` - formulário é enviado

---

## 6. classList.toggle - Alternar Classes

Serve para adicionar ou remover uma classe CSS dinamicamente:

```javascript
elemento.classList.toggle('ativa');
// Se 'ativa' existe → remove
// Se 'ativa' não existe → adiciona
```

**Outros métodos do classList:**
- `classList.add('classe')` - adiciona
- `classList.remove('classe')` - remove
- `classList.contains('classe')` - verifica se tem

---

## 7. Funções - Código Reutilizável

Funções permitem criar código reutilizável:

```javascript
function mostrarConteudo(botaoId, containerId) {
  const botao = document.getElementById(botaoId);
  const container = document.getElementById(containerId);

  botao.addEventListener('mouseover', () => {
    container.innerHTML = '';
    const elemento = criarElemento(conteudos[botaoId]);
    elemento.classList.toggle('ativa');
    container.appendChild(elemento);
  });
}

// Chamar a função para cada botão
mostrarConteudo('btn-som', 'container-som');
mostrarConteudo('btn-frequencia', 'container-frequencia');
```

**Benefícios:**
- ✅ Código não se repete
- ✅ Fácil de manter
- ✅ Fácil de expandir

---

## 8. CSS - Animações com Transitions

O JavaScript adiciona classes, o CSS faz a animação:

```css
.mostra-conteudo {
  opacity: 0;
  transition: opacity 0.5s ease;
}

.mostra-conteudo.ativa {
  opacity: 1;
}
```

**Conceito:** `transition` define que mudanças de opacity serão animadas suavemente por 0.5 segundos.

---

## Fluxo Completo do Projeto

1. **HTML** define botões e containers vazios
2. **JS** seleciona os elementos
3. **JS** cria função para fazer elementos com conteúdo
4. **JS** adiciona event listener em cada botão
5. **JS** cria elemento, adiciona classe toggle, coloca na página
6. **CSS** faz a transição de opacity

---

## Próximos Passos para Aprendizado

Sugestões de temas para continuar estudando:

1. **Arrays e Loops** - trabalhar com listas de dados
2. **Fetch API** - buscar dados de servidores
3. **LocalStorage** - salvar dados no navegador
4. **DOM - innerHTML vs createElement** - diferenças de performance
5. **Async/Await** - programação assíncrona
6. **Event Delegation** - otimizar event listeners

---

## Referência Rápida

| Método | Descrição |
|--------|-----------|
| `document.getElementById()` | Seleciona elemento por ID |
| `document.createElement()` | Cria novo elemento |
| `elemento.innerHTML` | Lê/altera HTML interno |
| `elemento.appendChild()` | Adiciona elemento filho |
| `elemento.classList.toggle()` | Alterna classe CSS |
| `elemento.addEventListener()` | Adiciona evento |

---

Estudo baseado no projeto: Música e Frequência Cardíaca do Coração