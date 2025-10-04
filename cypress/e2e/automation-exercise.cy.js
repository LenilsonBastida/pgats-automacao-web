/// <reference types="cypress" />

import { faker } from '@faker-js/faker';

const email = faker.internet.email()
const firstName = faker.person.firstName()
const lastName = faker.person.lastName()
const company = faker.company.name()
const address = faker.location.streetAddress()
const state = faker.location.state()
const city = faker.location.city()
const zipcode = faker.location.zipCode()
const mobile = faker.phone.number('#########')

describe('Automation Exercise', () => {
    
  beforeEach(() => {
    cy.visit('https://www.automationexercise.com/')
    cy.get('a[href="/login"]').click()
  })

  it('Register User', () => {
    cy.get('[data-qa=signup-name]').type(`${firstName} ${lastName}`)
    cy.get('[data-qa=signup-email]').type(`pgatslen${email}`)

    cy.contains('button', 'Signup').click()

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

    cy.url().should('includes', 'account_created')
    cy.contains('b', 'Account Created!')
    cy.get('h2[data-qa="account-created"]').should('have.text', 'Account Created!')
    cy.get('[data-qa="account-created"]').should('be.visible', 'Account Created!')
  })

  it('Login User with correct email and password', () => {     
    cy.get('[data-qa=login-email]').type('test1759530373621@test.com')
    cy.get('[data-qa=login-password]').type('123456')

    cy.contains('button', 'Login').click()

    cy.get('i.fa-user').parent().should('contain', 'QA Tester')
    cy.get('a[href="/logout"]').should('be.visible')
  })

  it('Login User with incorrect email and password', () => {        
    cy.get('[data-qa=login-email]').type('test1759530373621@test.com')
    cy.get('[data-qa=login-password]').type('654321')
    cy.contains('button', 'Login').click()

    cy.get('.login-form > form > p').should('contain', 'Your email or password is incorrect!')
  })

  it('Logout User', () => {        
    cy.get('[data-qa=login-email]').type('test1759530373621@test.com')
    cy.get('[data-qa=login-password]').type('123456')
    cy.contains('button', 'Login').click()

    cy.get('a[href="/logout"]').should('be.visible').click()

    cy.url().should('contain', 'login')
    cy.get('a[href="/logout"]').should('not.exist')
  })

  it('Register User with existing email', () => {

    cy.get('[data-qa=signup-name]').type(`${firstName} ${lastName}`)
    cy.get('[data-qa=signup-email]').type(`pgats2len${email}`)

    cy.contains('button', 'Signup').click()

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
    cy.get('[data-qa="continue-button"]').click()
    cy.get('a[href="/logout"]').should('be.visible').click()

    cy.get('[data-qa=signup-name]').type(`${firstName} ${lastName}`)
    cy.get('[data-qa=signup-email]').type(`pgats2len${email}`)

    cy.contains('button', 'Signup').click()

    cy.get('.signup-form > form > p').should('contain', 'Email Address already exist!')
  })
})
