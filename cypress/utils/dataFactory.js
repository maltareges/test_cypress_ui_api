import { faker } from '@faker-js/faker'

export const dataFactory = {
  createUser() {
    return {
      nome: faker.person.fullName(),
      email: faker.internet.email(),
      password: '123456',
      administrador: 'true'
    }
  },

  createInvalidLogin() {
    return {
      email: faker.internet.email(),
      password: 'wrong-password'
    }
  }
}