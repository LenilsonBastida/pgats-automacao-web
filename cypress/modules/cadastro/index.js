import { faker } from "@faker-js/faker"

const company = faker.company.name()
const address = faker.location.streetAddress()
const state = faker.location.state()
const city = faker.location.city()
const zipcode = faker.location.zipCode()
const mobile = faker.phone.number('#########')
const email = faker.internet.email()
const firstName = faker.person.firstName()
const lastName = faker.person.lastName()

function prencherFormularioCadastro() {
  cy.get('[data-qa=signup-name]').type(`${firstName} ${lastName}`)
  cy.get('[data-qa=signup-email]').type(`pgatslen${email}`)
  cy.contains('button', 'Signup').click()
}

function prencherFormularioCadastroCompleto() {
  cy.get('#id_gender1').check()
  cy.get('[data-qa=password]').type('123456', { log: false} )
  cy.get('select[data-qa=days]').select('7')
  cy.get('select[data-qa=months]').select('August')
  cy.get('select[data-qa=years]').select('1991')
  cy.get('[type=checkbox]#newsletter').check()
  cy.get('[type=checkbox]#optin').check()
  cy.get('input[data-qa="first_name"]').type(firstName)
  cy.get('input[data-qa="last_name"]').type(lastName)
  cy.get('input[data-qa=company]').type(company)
  cy.get('input[data-qa=address]').type(address)
  cy.get('select[data-qa=country]').select('New Zealand')
  cy.get('input[data-qa=state]').type(state)
  cy.get('input[data-qa=city]').type(city)
  cy.get('input[data-qa=zipcode]').type(zipcode)
  cy.get('input[data-qa="mobile_number"]').type(mobile)
  cy.get('button[data-qa="create-account"]').click()
}

export { prencherFormularioCadastro, prencherFormularioCadastroCompleto }