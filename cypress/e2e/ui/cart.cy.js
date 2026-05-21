import { selectors } from '../../support/selectors'

describe('UI - Cart', () => {
  beforeEach(() => {
    cy.fixture('user').then((user) => {
      cy.loginUI(user.email, user.password)
    })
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