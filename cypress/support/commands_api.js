
Cypress.Commands.add('apiLogin', (email, password) => {
    return cy.request('POST', `${Cypress.env('apiUrl')}/login`, {
      email,
      password
    })
  })
  
  Cypress.Commands.add('createUser', (user) => {
    return cy.request('POST', `${Cypress.env('apiUrl')}/usuarios`, user)
  })