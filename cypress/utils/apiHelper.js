export const apiHelper = {
    createUser(user) {
      return cy.request({
        method: 'POST',
        url: `${Cypress.env('apiUrl')}/usuarios`,
        body: user,
        failOnStatusCode: false
      })
    },
  
    login(email, password) {
      return cy.request({
        method: 'POST',
        url: `${Cypress.env('apiUrl')}/login`,
        body: {
          email,
          password
        },
        failOnStatusCode: false
      })
    },
  
    getProducts() {
      return cy.request({
        method: 'GET',
        url: `${Cypress.env('apiUrl')}/produtos`,
        failOnStatusCode: false
      })
    }
  }
  