import { selectors } from '../../support/selectors'

describe('UI - Login', () => {
  beforeEach(() => {
    cy.fixture('user').as('user')
  })

  it('login successfully with valid credentials', function () {
    cy.loginUI(this.user.email, this.user.password)

    cy.url().should('include', '/home')
    cy.get(selectors.home.logoutButton)
      .should('be.visible')
      .and('contain', 'Logout')
  })

  it(' login with invalid credentials', function () {
    cy.loginUI(this.user.invalid_email, this.user.invalid_password, { expectedStatus: 401 })

    cy.contains('Email e/ou senha inválidos')
  })
})