# Tutorial JavaScript: Do Básico ao Funcional

Este guia explica cada conceito usado no projeto `musica_coeur`, de forma didática e prática.

---

## 1. DOM (Document Object Model)

### O que é?
O DOM é a representação da página HTML como uma árvore de objetos. Cada tag HTML (`<div>`, `<p>`, `<button>`) vira um objeto que o JavaScript pode manipular.

### Para que serve?
Permite selecionar, modificar e criar elementos na página dinamicamente.

### Método principal: `document.getElementById()`
Busca um elemento pelo seu ID único:

```javascript
// Seleção dos botões da primeira navegação
const botaoSom = document.getElementById('btnSom');
const botaoFrequencia = document.getElementById('btnFrequencia');

// Seleção dos containers onde o conteúdo será exibido
const containerSom = document.getElementById('containerSom');
```

**Analogia:** É como procurar um livro numa biblioteca pelo seu código de barras. O ID é único e garante que você encontrou o elemento certo.

---

## 2. Objetos JavaScript: Armazenando Dados

### O que é?
Objeto é uma estrutura de dados que guarda informações organizadas em **chave: valor**.

```javascript
const conteudos = {
  'btnSom': 'texto sobre som...',
  'btnFrequencia': 'texto sobre frequência...',
  'btnVibracao': 'texto sobre vibração...',
  'btnMusica': 'texto sobre música...'
};
```

### Para que serve?
Separar os dados da lógica. Assim, você pode mudar o conteúdo sem mexer no código que exibe na tela.

### Acessando valores:
```javascript
// Pela chave (string)
conteudos['btnSom']

// Ou pela notação de ponto
conteudos.btnSom
```

**Analogia:** É como um dicionário. Você procura uma palavra (chave) e encontra a definição (valor).

---

## 3. Funções: Código Reutilizável

### O que é?
Função é um bloco de código nomeado que pode ser executado quando necessário. Evita repetição (padrão DRY - Don't Repeat Yourself).

### Criando uma função:
```javascript
function criarElemento(texto) {
  const div = document.createElement('div');
  div.className = 'mostra-conteudo';
  div.innerHTML = `<p class="p-3 bg-text-dark fs-2">${texto}</p>`;
  return div;
}
```

### Parâmetros e retorno:
- **Parâmetro** (`texto`): Dado que a função recebe para trabalhar
- **Retorno** (`return`): O resultado que a função devolve

```javascript
// Chamando a função
const elemento = criarElemento('Olá mundo!');
// Agora 'elemento' é um <div> pronto para ser usado
```

---

## 4. Criando Elementos: `document.createElement()`

### O que é?
Cria um novo elemento HTML no JavaScript (ainda não está na página).

```javascript
const div = document.createElement('div');
```

### Propriedades importantes:
```javascript
// Define a classe CSS
div.className = 'mostra-conteudo';

// Define o conteúdo HTML interno
div.innerHTML = '<p>Meu texto</p>';
```

### Inserindo na página:
```javascript
// depois de criar, adicione ao DOM
container.appendChild(div);
```

**Fluxo completo:**
```javascript
function criarElemento(texto) {
  const div = document.createElement('div');  // 1. Cria
  div.className = 'mostra-conteudo';      // 2. Estiliza
  div.innerHTML = `<p>${texto}</p>`;    // 3. Conteúdo
  return div;                          // 4. Retorna
}

// Uso:
const elem = criarElemento('Meu texto');
container.appendChild(elem);  // 5. Insere na página
```

---

## 5. Event Listeners: `addEventListener()`

### O que é?
Faz o elemento "escutar" uma ação e executar código quando ela acontece.

### Sintaxe:
```javascript
elemento.addEventListener('evento', funçãoCallback);
```

### Eventos comuns:
| Evento | Quando dispara |
|-------|---------------|
| `click` | Clique do mouse |
| `mouseover` | Mouse passa por cima |
| `mouseout` | Mouse sai de cima |
| `keydown` | Tecla pressionada |
| `load` | Página carregou |

### Exemplo no projeto:
```javascript
botaoSom.addEventListener('mouseover', () => {
  containerSom.innerHTML = '';
  const elemento = criarElemento(conteudos['btnSom']);
  elemento.classList.add('ativa');
  containerSom.appendChild(elemento);
});
```

**Analogia:** É como colocar uma campainha na porta. Quando alguém toca (evento), você executa uma ação (função).

---

## 6. Manipulando Classes: `classList`

### O que é?
Propriedade que permite adicionar, remover ou verificar classes CSS.

```javascript
// Adicionar classe
elemento.classList.add('ativa');

// Remover classe
elemento.classList.remove('ativa');

// Alternar (se existe, remove; se não existe, adiciona)
elemento.classList.toggle('ativa');

// Verificar se tem
elemento.classList.contains('ativa'); // true ou false
```

### Para que serve?
Controlar o estado visual do elemento (animações, ativa/inativo, etc.)

---

## 7. Template Literals: crases

### O que é?
Permite criar strings com múltiplas linhas e inserir variáveis.

```javascript
const nome = 'Maria';
const idade = 25;

// Template literal (crases invertidas)
const texto = `Olá, meu nome é ${nome} e tenho ${idade} anos.`;
```

### Com HTML:
```javascript
div.innerHTML = `<p class="p-3">${texto}</p>`;
```

---

## 8. Padrão do Projeto: Função Genérica

### O problema original:
Se você tinha 4 botões, precisava repetir o mesmo código 4 vezes:

```javascript
// Repetição - código ruim
botaoSom.addEventListener('mouseover', () => {
  containerSom.innerHTML = '';
  const elemento = criarElemento(conteudos['btnSom']);
  elemento.classList.add('ativa');
  containerSom.appendChild(elemento);
});

botaoFrequencia.addEventListener('mouseover', () => {
  // mesmo código...
});
// ... mais 2 repetições
```

### A solução - função genérica:
```javascript
function mostrarConteudo(botao, container, chaveConteudo) {
  botao.addEventListener('mouseover', () => {
    container.innerHTML = '';
    const elemento = criarElemento(conteudos[chaveConteudo]);
    elemento.classList.add('ativa');
    container.appendChild(elemento);
  });
}

// Agora é só chamar:
mostrarConteudo(botaoSom, containerSom, 'btnSom');
mostrarConteudo(botaoFrequencia, containerFrequencia, 'btnFrequencia');
// ... fácil de adicionar mais!
```

**Benefícios:**
- Código menor
- Mais fácil de manter
- Mais fácil de estender

---

## Resumo dos Conceitos

| Conceito | Método/Propriedade | Para que serve |
|---------|-------------------|----------------|
| Selecionar | `document.getElementById()` | Buscar elemento na página |
| Armazenar | `{ chave: valor }` | Guardar dados organizados |
| Criar elemento | `document.createElement()` | Gerar novo elemento HTML |
| Inserir na página | `elemento.appendChild()` | Tornar visível na tela |
| Conteúdo interno | `elemento.innerHTML` | Definir HTML dentro do elemento |
| Estilos | `elemento.className` | Definir classes CSS |
| Classes dinâmicas | `classList.add/remove` | Controlar estado visual |
| Eventos | `addEventListener()` | Executar código em ações |
| Template literal | `` `${variavel}` `` | Criar strings com variáveis |

---

## Próximos Passos para Aprender

1. **Pratique:** Mude os textos no objeto `conteudos` e veja a página atualizar
2. **Experimente:** Troque `mouseover` por `click` e veja a diferença
3. **Adicione:** Crie mais uma aba (ex: "Pesquisa") seguindo o padrão
4. **Refatore:** Tente usar arrow functions (=>) no lugar de function()

---

## Arquivo Original (com bugs)

O código tinha alguns erros:

1. **Linha 35**: `'container-som'` não existe no HTML (era `'containerSom'`)
2. **Linha 21**: `appendChild` fora da função (não funcionava)
3. **Linha 58**: Erro de sintaxe (`div.className` deveria ser `div1.className`)
4. **Linha 67**: Função incompleta

O código refatorado corrige todos esses erros e adiciona comentários didáticos.