# 🚀 Automação de Testes Web com Cypress

## 📝 Sobre o Projeto

Este repositório faz parte dos estudos da disciplina de Automação de Testes na Camada de Interface (Web) da Pós-Graduação em Automação de Testes de Software (PGATS).

Este projeto utiliza Cypress e Javascript para automação de testes end-to-end na aplicação [Automation Exercise](https://www.automationexercise.com/).

## 🧪 Testes Implementados

### 👤 Cadastro de Usuário (Register User)

O teste realiza o cadastro de um novo usuário na plataforma, preenchendo todos os campos obrigatórios e opcionais do formulário. 

### 🔑 Login com usuário válido (Login User with correct email and password)
Realiza login com e-mail e senha corretos, validando o acesso do usuário.

### 🚫 Login com usuário inválido (Login User with incorrect email and password)
Tenta login com senha incorreta, validando a mensagem de erro.

### 🚪 Logout do usuário (Logout User)
Realiza login e, em seguida, faz logout, validando o redirecionamento e ausência do botão de logout.

### 📧 Cadastro com e-mail já existente (Register User with existing email)
Tenta cadastrar um usuário com e-mail já cadastrado, validando a mensagem de erro.

---

#### Exemplo de código de teste sem refatoração e com comentários (Cadastro de Usuário):

```javascript
/// <reference types="cypress" />

describe('Automation Exercise', () => {
	it('Register User', () => {
		// Arrange: Preparação dos dados e navegação inicial
		const timestamp = new Date().getTime()
		cy.visit('https://www.automationexercise.com/')

		// Acessa a página de login/cadastro
		cy.get('a[href="/login"]').click()

		// Preenche nome e e-mail para cadastro
		cy.get('[data-qa=signup-name]').type('QA Tester')
		cy.get('[data-qa=signup-email]').type(`lenilson${timestamp}@test.com`)

		// Clica no botão Signup
		cy.contains('button', 'Signup').click()

		// Seleciona gênero
		cy.get('#id_gender1').check()

		// Preenche senha
		cy.get('[data-qa=password]').type('123456', { log: false} )

		// Preenche data de nascimento
		cy.get('select[data-qa=days]').select('7')
		cy.get('select[data-qa=months]').select('August')
		cy.get('select[data-qa=years]').select('1991')

		// Seleciona opções de newsletter e ofertas
		cy.get('[type=checkbox]#newsletter').check()
		cy.get('[type=checkbox]#optin').check()

		// Preenche dados pessoais e endereço
		cy.get('input[data-qa="first_name"]').type('Jascript')
		cy.get('input[data-qa="last_name"]').type('Narciso')
		cy.get('input[data-qa=company]').type('CIA Brazil')
		cy.get('input[data-qa=address]').type('Street  Brazil, n 2005')
		cy.get('select[data-qa=country]').select('New Zealand')
		cy.get('input[data-qa=state]').type('New')
		cy.get('input[data-qa=city]').type('Zealand')
		cy.get('input[data-qa=zipcode]').type('4582692')
		cy.get('input[data-qa="mobile_number"]').type('111 222 333')

		// Act: Realiza o cadastro
		cy.get('button[data-qa="create-account"]').click()

		// Assert: Validações após cadastro 
        // (dois asserts - uma validamos a rota, outra relacionada a página)
		cy.url().should('includes', 'account_created')
		cy.contains('b', 'Account Created!')
		cy.get('h2[data-qa="account-created"]').should('have.text', 'Account Created!')
		cy.get('[data-qa="account-created"]').should('be.visible', 'Account Created!')
	});
});
```
---

## ⏳ Esperas Explícitas, Implícitas e Automáticas

Ferramentas de automação web, como Cypress e Playwright, utilizam diferentes tipos de espera para garantir que os elementos estejam prontos para interação:

### 🕒 Espera Implícita

É o tempo máximo que a ferramenta aguarda enquanto executa um comando, configurado globalmente. No Cypress, pode ser ajustado assim:

```javascript
Cypress.config('defaultCommandTimeout', 2000) // Espera implícita de 2 segundos
```

### 🎯 Espera Explícita

É uma condição específica que deve ser atendida antes de prosseguir, como aguardar que um elemento esteja visível:

```javascript
cy.wait('#some-element').should('be.visible') // Espera explícita
```

### 🤖 Espera Automática

Ferramentas modernas como Cypress e Playwright possuem também um mecanismo chamado Espera Automática, que executa algumas verificações de forma automática a cada comando, como visibilidade e estabilidade.

## 📸 Screenshots

Na conclusão de cada ciclo de teste, os resultados do teste devem ser analisados. Durante a análise, um dos artefatos mais importantes são os screenshots (capturas de tela).

As situações mais comuns do uso são:

### 🕵️‍♂️ Durante o teste

**Cypress**
```javascript
cy.screenshot
```

**Playwright**
```javascript
page.screenshot
```
### ❌ Quando há falha

`Cypress screenshotOnRunFailure`

### 🔄 A cada comando

`CodeceptJS stepByStepReport`

## 🧑‍💻 Execução de Testes Headless

O modo headless é, basicamente, executar o navegador sem nenhuma interface visível. No passado, usar o modo *headless* exigia alguns cuidados, dada a sua diferença em relação ao modo "headed" (com interface visível).

Por exemplo, o antigo modo headless que o Google lançou em 2017 para o Chrome 59 era uma [implementação de navegador alternativa e separada](https://www.chromium.org/developers/how-tos/run-chromium-without-ui/) do Chrome.

A atualização de 2023 para o navegador headless do Google Chrome mesclou os caminhos de código dos dois modos, onde a única diferença é que no modo headless, o Chrome cria, mas não exibe nenhuma janela do navegador.

### 📊 Diferença entre Headful e Headless

| Modo        | Interface | Caminho de código |
|-------------|-----------|-------------------|
| Headful     | Visível   | Exclusivo         |
| Headless    | Oculta    | Exclusivo         |
| Headful/less| Visível/Oculta | Compartilhado (2023+) |

Essa mudança torna os testes mais confiáveis e próximos do comportamento real do usuário, facilitando a automação em pipelines CI/CD.

## 🐞 Debugging e Análise de Falhas

Durante a automação de testes web, é fundamental analisar falhas e entender o que ocorreu. As principais ferramentas e recursos são:

- **Logs**
	- Logs no teste (`cy.log`, comandos)
	- Logs no terminal (andamento do teste)
	- Logs no navegador (`console.log`)
- **Screenshots e Vídeos**
	- `cy.screenshot`
	- Configuração de vídeo
	- Screenshots automáticos em caso de falha
- **StackTrace**
	- Caminho do erro detalhado para análise

Esses recursos facilitam o diagnóstico e a correção de problemas nos testes automatizados.

## ⚠️ Principais motivos de falhas

Durante a automação de testes web, alguns erros são recorrentes e merecem atenção especial:

- **Element Not Found** / Elemento Não Encontrado
- **Assertion Error** / Erro de Asserção
- **Command Timeout** / Comando atingiu o Tempo Limite
- **Cannot Read Property of Undefined** / Não é possível ler a propriedade de algo indefinido
- **cy.visit failed** / Falha no comando de acesso à aplicação

> Extra: [Selenium - Understanding Common Errors](https://www.selenium.dev/documentation/webdriver/troubleshooting/errors/)


## 🧩 Análise de Falhas — exercicios-falhas.cy.js

O arquivo `cypress/e2e/exercicios-falhas.cy.js` foi adicionado para estudo e análise de falhas comuns em automação de testes. Abaixo, cada teste apresenta o erro, motivo, impacto e sugestão/correção:

### 1. Cadastrar uma nova transação de entrada - falha 1
**Erro:** `cy.contains("Salvar").contains().get().click()`

**Motivo:** Uso incorreto de encadeamento de comandos Cypress (`contains().contains().get()`).

**Impacto:** O comando não encontra o botão corretamente, impedindo o clique e o cadastro.

**Correção:** Usar apenas `cy.contains("Salvar").click()`.

### 2. Cadastrar uma nova transação de entrada - falha 2
**Erro:** Uso de `sendKeys` ao invés de `type` e botão `Add` ao invés de `Salvar`.

**Motivo:** Métodos `sendKeys` não existem no Cypress, e o texto do botão está incorreto.

**Impacto:** Os campos não são preenchidos e o botão não é encontrado, falhando o teste.

**Correção:** Trocar `sendKeys` por `type` e garantir que o botão seja `Salvar`.

### 3. Cadastrar uma nova transação de entrada - falha 3
**Erros:**
 - Ausência do comando `cy.visit` para acessar a aplicação antes de interagir com a página.
 - Data no formato `02/01/2023` (dd/mm/yyyy), quando o campo espera `yyyy-mm-dd`.
 - A asserção final (`cy.get("tbody tr").should("have.length", 1)`) está comentada, não validando o resultado.

**Motivos:**
 - Sem o `cy.visit`, os comandos seguintes não encontram os elementos.
 - O formato de data incorreto impede o preenchimento correto.
 - Sem a asserção, não há validação do sucesso do cadastro.

**Impacto:**
 - O teste falha por não encontrar elementos ou não valida o resultado esperado.

**Correções:**
 - Adicionar `cy.visit("https://devfinance-agilizei.netlify.app")` no início do teste.
 - Usar `2023-02-01` como valor da data.
 - Descomentar e ajustar a asserção para garantir que a transação foi cadastrada.

### 4. Cadastrar uma nova transação de entrada - falha 4
**Erro:** Ordem dos comandos: preenche campos antes de abrir o modal.

**Motivo:** Os campos só existem após clicar em "Nova Transação".

**Impacto:** Cypress não encontra os campos, falhando o teste.

**Correção:** Clicar em "Nova Transação" antes de preencher os campos.

### 5. Cadastrar uma nova transação de entrada - falha 5
**Erro:** Usa `cy.contains("Nueva Transación")` (em espanhol) e espera `.alert` não existir.

**Motivo:** O texto correto é em português, e a verificação de alerta pode não ser adequada.

**Impacto:** O botão não é encontrado, e o teste não valida corretamente o fluxo.

**Correção:** Usar o texto correto do botão e validar corretamente a ausência de alertas.

**Extra:** Mesmo que o testes esteja passando, a asserção `cy.get(".alert").should("not.exist")`  esta errada, pois a validação procura por `.alert` que não existe neste contexto

### 6. Cadastrar uma nova transação de entrada - falha 6
**Erros:**
- Ausência do comando `cy.visit` para acessar a aplicação antes de interagir com a página.
- O teste está marcado com `.skip`, portanto não é executado durante a suíte de testes.
- A asserção espera que a tabela tenha 100 linhas após o cadastro, o que não condiz com o comportamento esperado da aplicação.

**Motivos:**
- Sem o `cy.visit`, os comandos seguintes não encontram os elementos.
- O uso de `.skip` é comum durante o desenvolvimento para ignorar testes temporariamente, mas pode ser esquecido e impedir a execução do teste.
- A expectativa de 100 linhas é propositalmente incorreta para simular uma falha e analisar o comportamento dos relatórios.

**Impacto:**
- Se o `.skip` não for removido, o teste será ignorado e possíveis problemas passarão despercebidos, especialmente em pipelines de CI/CD.
- Caso o teste seja executado, ele sempre irá falhar devido à asserção incorreta, servindo como exemplo para análise de falhas e debugging.

**Correções:**
- Adicionar `cy.visit("https://devfinance-agilizei.netlify.app")` no início do teste.
- Remover o `.skip` para garantir que o teste seja executado normalmente.
- Ajustar a asserção para verificar o número correto de linhas na tabela (por exemplo, `should("have.length", 1)`).

> O arquivo `cypress/e2e/exercicios-falhas-corrigidos.cy.js` foi adicionado ao projeto contendo todas as correções necessárias para os testes.

## 📂 Sobre o uso de cy.fixture e arquivos de apoio

O Cypress oferece o comando `cy.fixture` para carregar dados e arquivos auxiliares nos testes. Porém, é importante considerar o contexto de uso:

### Dados de teste: prefira importar arquivos `.json`
- Importar diretamente arquivos `.json` nos testes (usando `import` ou `require`) torna o código mais independente do Cypress.
- Isso facilita a manutenção e a portabilidade dos testes para outros frameworks, já que `cy.fixture` é exclusivo do Cypress.
- Ao importar, os dados ficam disponíveis de forma síncrona, sem depender de promessas (promises) ou encadeamento de comandos.

**Exemplo:**
```javascript
import dados from '../fixtures/example.json';
// uso direto: cy.get('input[name="username"]').type(dados.username)
```

### Quando usar cy.fixture?
- O uso de `cy.fixture` é indicado para carregar arquivos binários, como imagens, áudios, PDFs, etc., especialmente em cenários de upload.
- Nesses casos, o comando facilita a manipulação do conteúdo do arquivo no formato necessário (ex: base64).

**Exemplo:**
```javascript
cy.fixture('imagem-exemplo.png').as('imagem')

// Upload arquivo imagem
cy.get('input[type="file"]').selectFile('@imagem')
```

> Resumindo: para dados estruturados, prefira importar o `.json`. Use `cy.fixture` para arquivos binários ou quando realmente precisar de integração com comandos do Cypress.

## 📤 Exercício: Upload de Arquivo

O arquivo `cypress/e2e/exercicio-upload.cy.js` foi incluído para demonstrar a automação do upload de arquivos em formulários web utilizando Cypress.

### O que o teste faz?

- Acessa a página de contato do site Automation Exercise.
- Preenche os campos obrigatórios do formulário.
- Realiza o upload de uma imagem utilizando o comando `cy.fixture` e `selectFile`.
- Envia o formulário e valida a mensagem de sucesso.

**Trecho do teste:**

```javascript
cy.fixture('imagem-hands-on.jpg').as('imagem')
cy.get(':nth-child(6) > .form-control').selectFile('@imagem')
```

Esse exemplo mostra como utilizar arquivos de fixture para simular uploads reais, tornando os testes mais completos e próximos do uso do usuário final.

## 🧑‍💻 Uso de Faker para Dados Dinâmicos

O arquivo `cypress/e2e/automation-exercise.cy.js` foi atualizado para utilizar a biblioteca [faker](https://fakerjs.dev/) na geração de dados dinâmicos e realistas durante a execução dos testes.

### Vantagens do uso do faker:

- Gera nomes, e-mails, endereços, empresas, cidades, estados, CEPs e telefones aleatórios a cada execução.
- Evita conflitos de dados já existentes na aplicação, tornando os testes mais confiáveis.
- Simula melhor o comportamento real de usuários, aumentando a robustez dos cenários.

**Exemplo de uso no teste:**

```javascript
import { faker } from '@faker-js/faker';

const email = faker.internet.email();
const firstName = faker.person.firstName();
const lastName = faker.person.lastName();
// ... demais dados

cy.get('[data-qa=signup-name]').type(`${firstName} ${lastName}`)
cy.get('[data-qa=signup-email]').type(email)
```

Com isso, os testes de cadastro e validação de e-mail existente se tornam mais dinâmicos e menos suscetíveis a falhas por dados duplicados.