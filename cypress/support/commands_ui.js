import { selectors } from './selectors'

Cypress.Commands.add('loginUI', (email, password, { expectedStatus = 200 } = {})  => {

  cy.intercept('POST', '**/login').as('loginRequest')

  cy.visit('/login')

  cy.get(selectors.login.emailInput)
    .should('be.visible')
    .clear()
    .type(email)

  cy.get(selectors.login.passwordInput)
    .should('be.visible')
    .clear()
    .type(password)

  cy.get(selectors.login.submitButton)
    .should('not.be.disabled')
    .click()
  
    return cy.wait('@loginRequest').then(({ response }) => {      
      expect(response).to.exist
      expect(response.statusCode).to.eq(expectedStatus)
  })
})

Cypress.Commands.add('searchProduct', () => {
  cy.intercept('GET', '**/produtos*').as('getProducts')

  cy.get(selectors.home.searchInput)
    .should('be.visible')
    .type('Logitech')
  
  cy.wait('@getProducts')
    .its('response.statusCode')
    .should('eq', 200)

  cy.get(selectors.home.searchButton)
    .should('be.visible')
    .click() 

cy.get(selectors.product.productCard)
  .should('have.length.greaterThan', 0)

cy.contains('Logitech').should('be.visible')
})

