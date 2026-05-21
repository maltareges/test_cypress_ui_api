import { selectors } from '../../support/selectors'
const devices = ['macbook-15', 'iphone-x']
import { apiHelper } from '../../utils/apiHelper'
import { dataFactory } from '../../utils/dataFactory'

devices.forEach((device) => {
 describe(`UI - Cart - ${device}`, () => {
   beforeEach(() => {
    cy.viewport(device)
    const newUser = dataFactory.createUser()  
    apiHelper.createUser(newUser)
    cy.loginUI(newUser.email, newUser.password, {expectedStatus: 200})
    cy.searchProduct()
   })

   it('should add product to cart successfully', () => {
     cy.get(selectors.product.addToListButton)
       .first()
       .click()

     cy.url().should('include', '/minhaListaDeProdutos')  
    
     cy.get(selectors.product.addToCartButton)
       .first()
       .click()

     cy.url().should('include', '/carrinho')
   })
 })
})