import { faker } from '@faker-js/faker'

export const dataFactory = {
  createUser() {
    return {
      nome: faker.person.fullName(),
      email: faker.internet.email(),
      password: 'teste123',
      administrador: 'false'
    }
  },

  createInvalidLogin() {
    return {
      email: faker.internet.email(),
      password: 'wrong-password'
    }
  }
}