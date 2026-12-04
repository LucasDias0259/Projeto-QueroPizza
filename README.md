# 🍕 QueroPizza — Site de Pizzaria

Site de uma pizzaria desenvolvido para praticar **HTML, CSS e JavaScript**.

O projeto apresenta o cardápio de pizzas e bebidas, um filtro de pesquisa, um formulário de pedido com cálculo de total e pagamento simulado, e um formulário de suporte com validação.

---

## 📋 Sobre o projeto

O **QueroPizza** é um site de pizzaria com interface simples, responsiva e acessível.

O cliente pode:

- 🏠 Acessar a página inicial
- 🌙 Alternar entre tema claro e escuro
- 🍕 Visualizar o cardápio de pizzas
- 🥤 Visualizar as bebidas disponíveis
- 🔎 Pesquisar pizzas e bebidas pelo nome ou descrição
- 📝 Escolher uma pizza
- 🔢 Informar a quantidade
- 🥤 Escolher bebidas e quantidades
- 👤 Informar nome, telefone e endereço
- 💳 Escolher cartão de crédito, cartão de débito ou dinheiro
- 💬 Enviar uma mensagem pelo formulário de suporte

O projeto é **apenas front-end**. Nenhum pedido, mensagem ou dado de cartão é enviado para um servidor.

---

## 🛠️ Tecnologias utilizadas

- **HTML5** — estrutura semântica das páginas
- **CSS3** — identidade visual, layout e responsividade
- **JavaScript** — eventos, filtro, cálculo de total e validação
- **Git e GitHub** — versionamento do projeto
- **GitHub Pages** — publicação do site

---

## 📁 Estrutura do projeto

```text
QueroPizza/
│
├── index.html
├── cardapio.html
├── pedido.html
├── contato.html
├── css/
│   ├── reset.css
│   ├── style.css
│   └── contato.css
├── js/
│   ├── script.js
│   ├── cardapio.js
│   ├── pedido.js
│   ├── validacao.js
│   └── utils.js
├── images/
├── docs/
│   └── capturas/
├── Wireframe/
├── README.md
└── LICENSE
```

### Páginas

- `index.html` — página inicial
- `cardapio.html` — pizzas, bebidas e filtro de pesquisa
- `pedido.html` — formulário de pedido, bebidas, pagamento e total
- `contato.html` — formulário de suporte com validação

### `css/`

- `reset.css` — normalização dos estilos do navegador
- `style.css` — estilos principais, tema escuro e componentes
- `contato.css` — estilos específicos da página de contato

### `js/`

- `script.js` — alternância de tema em todas as páginas
- `cardapio.js` — filtro de pesquisa e botões de pedido
- `pedido.js` — total, bebidas, pagamento simulado e confirmação
- `validacao.js` — validação do formulário de suporte
- `utils.js` — funções compartilhadas de exibição e limpeza de erros

---

## ⚙️ Funcionalidades com JavaScript

### 1. Alternância de tema claro/escuro

**Objetivo:** permitir que o visitante escolha entre o tema claro e o tema escuro, mantendo a preferência ao navegar entre as páginas.

- **Página:** todas (`index.html`, `cardapio.html`, `pedido.html` e `contato.html`)
- **Evento utilizado:** `click`
- **Elementos do DOM manipulados:**
  - botão `#alternar-tema`;
  - `document.body`, com a classe `tema-escuro`;
  - `localStorage`, para salvar a preferência.
- **Conceitos aplicados:** `querySelector()`, `addEventListener()`, `classList.toggle()`, `setAttribute()` e `localStorage`.

**Como testar:**

1. Abra a página inicial.
2. Clique em **Tema escuro**.
3. Confira a mudança de cores e o texto do botão passando para **Tema claro**.
4. Navegue para outra página e confirme que o tema escolhido continua ativo.

![Tema escuro](docs/capturas/index-tema-escuro.png)

---

### 2. Filtro de pesquisa do cardápio

**Objetivo:** encontrar pizzas e bebidas pelo nome ou pela descrição, escondendo os itens que não correspondem ao termo.

- **Página:** `cardapio.html`
- **Evento utilizado:** `input`
- **Elementos do DOM manipulados:**
  - campo `#busca`;
  - cards `.card[data-tipo]`;
  - grupos `.grupo-cardapio`;
  - contador `#contador-resultados`;
  - mensagem `#sem-resultados`.
- **Conceitos aplicados:** `querySelectorAll()`, `addEventListener()`, `value`, `textContent`, `toLowerCase()`, `includes()`, `classList` e `forEach()`.

**Comportamentos implementados:**

- A pesquisa ignora diferenças entre letras maiúsculas e minúsculas.
- A pesquisa também ignora acentos, pois o texto é normalizado com `normalize("NFD")`.
- Pizzas e bebidas são pesquisadas juntas.
- Os cards incompatíveis recebem a classe `card--oculto`.
- Quando uma seção fica sem resultados, o título e o espaço dela são escondidos.
- Quando nada é encontrado, aparece a mensagem “Nenhum item encontrado”.
- Ao apagar a busca, todos os itens voltam a aparecer.

**Como testar:**

1. Abra o cardápio.
2. Digite `calabresa` e confirme que apenas a pizza de calabresa aparece.
3. Digite `QUEIJO` e confirme que a busca funciona mesmo com letras maiúsculas.
4. Digite `refrigerante` e confirme que as bebidas são encontradas.
5. Digite `xyz` e confirme que a mensagem de nenhum resultado aparece.
6. Apague o campo e confirme que os 10 itens voltam.

![Filtro de pesquisa](docs/capturas/cardapio-filtro.png)

---

### 3. Validação do formulário de suporte

**Objetivo:** impedir o envio de mensagens com dados inválidos e orientar o visitante sobre o que precisa ser corrigido.

- **Página:** `contato.html`
- **Evento utilizado:** `submit`, com `event.preventDefault()`
- **Elementos do DOM manipulados:**
  - formulário `#contatoForm`;
  - campos `#nome`, `#email`, `#assunto` e `#mensagem`;
  - mensagens `#erro-nome`, `#erro-email`, `#erro-assunto` e `#erro-mensagem`;
  - região de confirmação `#resultado`.
- **Conceitos aplicados:** `addEventListener()`, `preventDefault()`, `value`, `trim()`, expressão regular, `classList`, `setAttribute()`, `removeAttribute()` e `focus()`.

**Regras de validação:**

- Nome obrigatório com pelo menos 3 caracteres.
- E-mail obrigatório em formato válido.
- Assunto obrigatório.
- Mensagem obrigatória com pelo menos 10 caracteres.
- O envio é interrompido enquanto houver erro.
- As mensagens aparecem abaixo de cada campo.
- O foco vai para o primeiro campo inválido.
- Quando tudo está correto, a confirmação aparece na própria página.

**Acessibilidade:**

- Os campos usam `aria-describedby` para se ligarem às mensagens de erro.
- Os campos inválidos recebem `aria-invalid="true"`.
- A confirmação usa `role="status"` e `aria-live="polite"`.
- Os erros usam `role="alert"`.

**Como testar:**

1. Abra a página de suporte.
2. Clique em **Enviar mensagem** com o formulário vazio e confira os quatro erros.
3. Preencha com nome curto, e-mail inválido e mensagem curta e confirme que o envio continua bloqueado.
4. Preencha tudo corretamente e confirme que a mensagem de sucesso aparece e o formulário é limpo.

![Validação do formulário](docs/capturas/contato-validacao.png)

---

### 4. Funcionalidades complementares do pedido

**Objetivo:** calcular o total da pizza com as bebidas, apresentar as formas de pagamento e simular os dados do cartão.

- **Página:** `pedido.html`
- **Eventos utilizados:** `change`, `input` e `submit`
- **Elementos do DOM manipulados:**
  - `#pizzaEscolhida`, `#quantidade` e `#total`;
  - inputs `.quantidade-bebida`;
  - radios `input[name="pagamento"]`;
  - containers `#dados-cartao` e `#dados-dinheiro`;
  - campos `#numeroCartao`, `#nomeCartao`, `#validadeCartao`, `#cvvCartao` e `#troco`;
  - região de confirmação `#resultado`.
- **Conceitos aplicados:** `URLSearchParams`, `parseInt()`, `parseFloat()`, `toLocaleString()`, `forEach()`, `hidden`, `classList` e validação condicional.

**Comportamentos implementados:**

- A pizza escolhida no cardápio chega à página de pedido pela URL.
- O total é recalculado ao mudar a pizza, a quantidade ou as bebidas.
- O cartão de crédito e o cartão de débito exibem os campos simulados.
- O pagamento em dinheiro exibe o campo de troco.
- O troco, quando informado, precisa ser igual ou maior que o total.
- O cartão é validado apenas no formato: 16 dígitos, nome, validade futura e CVV.
- A confirmação mostra apenas os quatro últimos dígitos do cartão.
- Nenhum dado de cartão é enviado, salvo ou exibido no console.

> ⚠️ **Simulação:** use apenas números fictícios. Para testar, pode ser usado `4111 1111 1111 1111`, validade futura (ex.: `12/30`) e CVV `123`.

**Como testar:**

1. No cardápio, clique em **Pedir a pizza**.
2. Altere a quantidade e escolha bebidas; confira o total.
3. Selecione **Cartão de crédito** e tente enviar sem preencher o cartão.
4. Preencha os dados fictícios e confirme o pedido.
5. Selecione **Dinheiro**, informe um troco menor que o total e confira o erro.
6. Informe um troco válido e finalize.

![Pedido com pagamento simulado](docs/capturas/pedido-pagamento.png)

---

## 🍕 Cardápio

### Pizzas

| Pizza | Ingredientes | Preço |
|---|---|---|
| Margherita | Molho de tomate, mussarela, tomate e manjericão | R$ 39,90 |
| Calabresa | Molho de tomate, mussarela, calabresa e cebola | R$ 42,90 |
| Frango com Catupiry | Frango desfiado, mussarela e catupiry | R$ 44,90 |
| Quatro Queijos | Mussarela, provolone, parmesão e gorgonzola | R$ 46,90 |
| Pizza de Atum | Molho de tomate, mussarela, atum, cebola e azeitona | R$ 42,90 |

### Bebidas

| Bebida | Volume | Preço |
|---|---|---|
| Refrigerante Cola | Lata 350 ml | R$ 6,00 |
| Guaraná | Lata 350 ml | R$ 5,50 |
| Refrigerante Laranja | Lata 350 ml | R$ 5,50 |
| Água mineral | Garrafa 500 ml | R$ 3,00 |
| Suco de laranja | Garrafa 300 ml | R$ 7,00 |

---

## 📝 Formulário de pedidos

O formulário de pedido possui:

```text
Nome
Telefone
Pizza
Quantidade de pizzas
Bebidas
Endereço de entrega
Forma de pagamento
Observação
```

O JavaScript calcula o total, valida os dados do cartão simulado e mostra a confirmação na tela.

**Observação:** como o projeto não possui backend, os dados não são processados nem enviados para a pizzaria. O cartão é apenas uma simulação de interface.

---

## ✅ Checklist da atividade

- [x] JavaScript em arquivos externos
- [x] Scripts conectados às páginas
- [x] Evento que altera a interface (tema claro/escuro)
- [x] Filtro que encontra e oculta conteúdos
- [x] Filtro informa quando não há resultados
- [x] Formulário impede o envio de dados inválidos
- [x] Mensagens de erro próximas aos campos
- [x] Console sem erros
- [x] Interface responsiva
- [x] README atualizado
- [x] Commits registrando a evolução
- [x] Publicação atualizada no GitHub Pages

---

## 📱 Responsividade

O site foi desenvolvido para se adaptar a diferentes tamanhos de tela:

- 💻 Computadores
- 💻 Notebooks
- 📱 Celulares
- 📱 Tablets

O CSS utiliza **Media Queries** para adaptar o cabeçalho, o hero, os cards, os formulários e os campos de pagamento.

![Cardápio no celular](docs/capturas/mobile-cardapio.png)

---

## ⚠️ Limitações atuais

O projeto é apenas um **front-end estático**.

Não possui:

- ❌ Banco de dados
- ❌ Servidor/backend
- ❌ Processamento real de pagamento
- ❌ Envio de pedidos para a pizzaria
- ❌ Armazenamento permanente dos pedidos
- ❌ Sistema de login

O cartão de crédito/débito é **simulado** e não deve receber dados reais.

---

## 🚀 Como executar

Não é necessário instalar nenhum programa especial.

### 1. Baixe o projeto

Baixe ou clone a pasta do repositório.

### 2. Abra a pasta

```text
QueroPizza/
```

### 3. Abra o arquivo

```text
index.html
```

Você pode clicar duas vezes no arquivo para abrir o site no navegador.

Para testar com um servidor local, também é possível usar a extensão **Live Server** no VS Code.

---

## 💻 Usando o VS Code

Abra a pasta do projeto no **Visual Studio Code** e depois abra `index.html`.

Para facilitar o desenvolvimento, pode ser utilizada a extensão **Live Server**.

---

## 🎯 Objetivo do projeto

O projeto foi criado para praticar conceitos de desenvolvimento web:

- HTML5 e tags semânticas
- Links e navegação entre páginas
- Formulários, inputs, select e textarea
- CSS3, Flexbox e CSS Grid
- Variáveis CSS e temas
- Responsividade com Media Queries
- DOM e seletores
- Eventos com `addEventListener()`
- Funções e organização em arquivos
- Validação de formulários no lado do cliente
- Git e GitHub Pages

---

## 🧠 Dificuldades encontradas e soluções

- **Mensagens de erro no formulário:** o navegador mostrava apenas os balões nativos. A solução foi usar `novalidate` no formulário de contato e controlar a validação com JavaScript, exibindo mensagens abaixo de cada campo.
- **Acessibilidade das mensagens:** foram usados `aria-describedby`, `aria-invalid`, `role="alert"` e uma região `aria-live` para que leitores de tela recebam os erros e a confirmação.
- **Pesquisa com acentos:** o filtro normaliza o texto com `normalize("NFD")`, permitindo que `queijo` encontre “Queijos” e que `agua` encontre “Água”.
- **Seções vazias no filtro:** quando uma busca não encontra pizzas, o título “Pizzas” e seu espaço são escondidos; o mesmo acontece com “Bebidas”.
- **Contraste do tema escuro:** as cores foram ajustadas com variáveis e regras específicas para manter a leitura confortável sem perder a paleta verde e vermelha da pizzaria.
- **Cartão sem backend:** os campos são apenas simulados. O JavaScript valida o formato, mascara o número na confirmação e nunca envia ou salva os dados.
- **Scripts inline:** os códigos que estavam dentro do HTML foram movidos para arquivos externos. Os botões do cardápio deixaram de usar `onclick` e passaram a usar `addEventListener`.
- **Preferência de tema:** o `localStorage` é acessado com `try/catch` para que o tema continue funcionando mesmo se o navegador bloquear o armazenamento.

---

## 📸 Capturas de tela

As capturas abaixo estão em `docs/capturas/`.

### Tema escuro

![Tema escuro](docs/capturas/index-tema-escuro.png)

### Filtro de pesquisa

![Filtro de pesquisa](docs/capturas/cardapio-filtro.png)

### Pedido com pagamento simulado

![Pedido com pagamento simulado](docs/capturas/pedido-pagamento.png)

### Validação do formulário

![Validação do formulário](docs/capturas/contato-validacao.png)

### Versão mobile

![Cardápio no celular](docs/capturas/mobile-cardapio.png)

---

## 📚 Nível do projeto

**Nível:** Iniciante

```text
HTML
 ↓
CSS
 ↓
JavaScript
```

---

## 👨‍💻 Projeto

**🍕 QueroPizza — Site de Pizzaria**

Projeto desenvolvido para fins de estudo e prática de desenvolvimento web.
