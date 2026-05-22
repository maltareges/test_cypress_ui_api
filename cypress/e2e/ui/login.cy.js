import { apiHelper } from '../../utils/apiHelper'
import { dataFactory } from '../../utils/dataFactory'
import credentials from '../../fixtures/credentials.json'
import { selectors } from '../../support/selectors'

const devices = ['macbook-15', 'iphone-x']

devices.forEach((device) => {
 describe(`UI - Login - ${device}`, () => {
   beforeEach(() => {
     cy.viewport(device)
   })

   it('login successfully with valid credentials', () => {
    const newUser = dataFactory.createUser()
  
    apiHelper.createUser(newUser)
  
    cy.loginUI(newUser.email, newUser.password, { expectedStatus: 200 })

    if(device === "iphone-x"){
      cy.get(selectors.home.logoutButton)
        .should('not.be.visible')
    }else {
      cy.get(selectors.home.logoutButton)
      .should('be.visible')

    cy.url().should('include', '/home')
    }    
   })

   it('login with invalid credentials', function () {
     cy.loginUI(credentials.invalid_email, credentials.invalid_password, { expectedStatus: 401 })

     cy.contains('Email e/ou senha inválidos')
   })
 })
})