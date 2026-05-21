const devices = ['macbook-15', 'iphone-x']
import { apiHelper } from '../../utils/apiHelper'
import { dataFactory } from '../../utils/dataFactory'

devices.forEach((device) => {
 describe(`UI - Products - ${device}`, () => {
   beforeEach(() => {
    cy.viewport(device)
    const newUser = dataFactory.createUser()  
    apiHelper.createUser(newUser)
    cy.loginUI(newUser.email, newUser.password, {expectedStatus: 200})
   })

   it('should search and display products correctly', () => {
     cy.searchProduct()
   })
 })
})