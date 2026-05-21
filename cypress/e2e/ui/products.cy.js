import { selectors } from '../../support/selectors'

describe('UI - Products', () => {
  beforeEach(() => {
    cy.fixture('user').then((user) => {
      cy.loginUI(user.email, user.password)
    })
  })

  it('should search and display products correctly', () => {
    cy.searchProduct()
  })
  
})