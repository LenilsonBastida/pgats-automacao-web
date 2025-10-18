function preencherDadosLoginValido() {
  cy.get('[data-qa=login-email]').type('test1759530373621@test.com')
  cy.get('[data-qa=login-password]').type('123456')
  cy.contains('button', 'Login').click()
}

function preencherDadosLoginIninvalido() {
  cy.get('[data-qa=login-email]').type('test1759530373621@test.com')
  cy.get('[data-qa=login-password]').type('654321')
  cy.contains('button', 'Login').click()
}

export { preencherDadosLoginValido, preencherDadosLoginIninvalido }