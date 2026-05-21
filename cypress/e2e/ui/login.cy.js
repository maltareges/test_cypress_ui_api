const devices = ['macbook-15', 'iphone-x']
import { apiHelper } from '../../utils/apiHelper'
import { dataFactory } from '../../utils/dataFactory'
import credentials from '../../fixtures/credentials.json'

devices.forEach((device) => {
 describe(`UI - Login - ${device}`, () => {
   beforeEach(() => {
     cy.viewport(device)
   })

   it('login successfully with valid credentials', () => {
    const newUser = dataFactory.createUser()
  
    apiHelper.createUser(newUser)
  
    cy.loginUI(newUser.email, newUser.password, { expectedStatus: 200 })
  
    cy.url().should('include', '/home')
   })

   it('login with invalid credentials', function () {
     cy.loginUI(credentials.invalid_email, credentials.invalid_password, { expectedStatus: 401 })

     cy.contains('Email e/ou senha inválidos')
   })
 })
})