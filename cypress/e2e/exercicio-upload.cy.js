import dataContactUs from '../fixtures/contactUs.json'

describe('Interação com upload de arquivos', () => {
    
    it('Upload de arquivo', () => {
        cy.visit('https://www.automationexercise.com/')
        
        cy.get('a[href="/contact_us"]').click()
        cy.get('[data-qa="name"]').type(dataContactUs.name)
        cy.get('[data-qa="email"]').type(dataContactUs.email)
        cy.get('[data-qa="subject"]').type(dataContactUs.subject)
        cy.get('[data-qa="message"]').type(dataContactUs.message)

        cy.fixture('imagem-hands-on.jpg').as('imagem')
        cy.get('input[type=file]').selectFile('@imagem')
        
        cy.get('[data-qa="submit-button"]').click()

        cy.get('.status').should('have.text', 'Success! Your details have been submitted successfully.')
        cy.get('#form-section > .btn').should('be.visible')
    })
})