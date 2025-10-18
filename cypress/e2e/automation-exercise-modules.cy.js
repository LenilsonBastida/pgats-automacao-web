/// <reference types="cypress" />

import { faker } from '@faker-js/faker'

import { navegarParaLogin } from '../modules/menu'
import { prencherFormularioCadastro, prencherFormularioCadastroCompleto } from '../modules/cadastro'
import { preencherDadosLoginValido, preencherDadosLoginIninvalido } from '../modules/login'

describe('Automation Exercise', () => {
    
  beforeEach(() => {
    cy.visit('https://www.automationexercise.com/')
    navegarParaLogin()
  })

  it('Register User', () => {
    prencherFormularioCadastro()
    prencherFormularioCadastroCompleto()

    cy.url().should('includes', 'account_created')
    cy.contains('b', 'Account Created!')
    cy.get('h2[data-qa="account-created"]').should('have.text', 'Account Created!')
    cy.get('[data-qa="account-created"]').should('be.visible', 'Account Created!')
  })

  it('Login User with correct email and password', () => {     
    preencherDadosLoginValido()

    cy.get('i.fa-user').parent().should('contain', 'QA Tester')
    cy.get('a[href="/logout"]').should('be.visible')
  })

  it('Login User with incorrect email and password', () => {        
    preencherDadosLoginIninvalido()

    cy.get('.login-form > form > p').should('contain', 'Your email or password is incorrect!')
  })

  it('Logout User', () => {        
    preencherDadosLoginValido()

    cy.get('a[href="/logout"]').should('be.visible').click()
    cy.url().should('contain', 'login')
    cy.get('a[href="/logout"]').should('not.exist')
  })

  it('Register User with existing email', () => {
    const email = faker.internet.email()

    cy.get('[data-qa=signup-name]').type('Celso Russo')
    cy.get('[data-qa=signup-email]').type(`pgats${email}com.br`)
    cy.contains('button', 'Signup').click()

    prencherFormularioCadastroCompleto()

    cy.get('[data-qa="continue-button"]').click()
    cy.get('a[href="/logout"]').should('be.visible').click()

    cy.get('[data-qa=signup-name]').type('Celso Russo')
    cy.get('[data-qa=signup-email]').type(`pgats${email}com.br`)
    cy.contains('button', 'Signup').click()

    cy.contains('button', 'Signup').click()
    cy.get('.signup-form > form > p').should('contain', 'Email Address already exist!')
  })
})
