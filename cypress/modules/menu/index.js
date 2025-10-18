function navegarParaLogin() {
  cy.get('a[href="/login"]').click()
}

export { navegarParaLogin }