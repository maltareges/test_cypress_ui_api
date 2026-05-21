import './commands_ui'
import './commands_api'

Cypress.on('uncaught:exception', () => {
    return false
})