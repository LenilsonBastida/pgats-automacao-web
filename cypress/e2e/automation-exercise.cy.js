/// <reference types="cypress" />

describe('Automation Exercise', () => {
    
    beforeEach(() => {
        cy.visit('https://www.automationexercise.com/')
        cy.get('a[href="/login"]').click()
    })

    it('Register User', () => {
        const timestamp = new Date().getTime()
        
        cy.get('[data-qa=signup-name]').type('QA Tester')
        cy.get('[data-qa=signup-email]').type(`test${timestamp}@test.com`)

        cy.contains('button', 'Signup').click()

        cy.get('#id_gender1').check()
        cy.get('[data-qa=password]').type('123456', { log: false} )
        cy.get('select[data-qa=days]').select('7')
        cy.get('select[data-qa=months]').select('August')
        cy.get('select[data-qa=years]').select('1991')
        cy.get('[type=checkbox]#newsletter').check()
        cy.get('[type=checkbox]#optin').check()
        cy.get('input[data-qa="first_name"]').type('Jascript')
        cy.get('input[data-qa="last_name"]').type('Narciso')
        cy.get('input[data-qa=company]').type('CIA Brazil')
        cy.get('input[data-qa=address]').type('Street  Brazil, n 2005')
        cy.get('select[data-qa=country]').select('New Zealand')
        cy.get('input[data-qa=state]').type('New')
        cy.get('input[data-qa=city]').type('Zealand')
        cy.get('input[data-qa=zipcode]').type('4582692')
        cy.get('input[data-qa="mobile_number"]').type('111 222 333')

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
        const timestamp = new Date().getTime()
        
        cy.get('[data-qa=signup-name]').type('QA Tester')
        cy.get('[data-qa=signup-email]').type(`test${timestamp}@test.com`)

        cy.contains('button', 'Signup').click()

        cy.get('#id_gender1').check()
        cy.get('[data-qa=password]').type('123456', { log: false} )
        cy.get('select[data-qa=days]').select('7')
        cy.get('select[data-qa=months]').select('August')
        cy.get('select[data-qa=years]').select('1991')
        cy.get('[type=checkbox]#newsletter').check()
        cy.get('[type=checkbox]#optin').check()
        cy.get('input[data-qa="first_name"]').type('Jascript')
        cy.get('input[data-qa="last_name"]').type('Narciso')
        cy.get('input[data-qa=company]').type('CIA Brazil')
        cy.get('input[data-qa=address]').type('Street  Brazil, n 2005')
        cy.get('select[data-qa=country]').select('New Zealand')
        cy.get('input[data-qa=state]').type('New')
        cy.get('input[data-qa=city]').type('Zealand')
        cy.get('input[data-qa=zipcode]').type('4582692')
        cy.get('input[data-qa="mobile_number"]').type('111 222 333')

        cy.get('button[data-qa="create-account"]').click()
        cy.get('[data-qa="continue-button"]').click()
        cy.get('a[href="/logout"]').should('be.visible').click()

        cy.get('[data-qa=signup-name]').type('QA Tester')
        cy.get('[data-qa=signup-email]').type(`test${timestamp}@test.com`)

        cy.contains('button', 'Signup').click()

        cy.get('.signup-form > form > p').should('contain', 'Email Address already exist!')
    })
})
