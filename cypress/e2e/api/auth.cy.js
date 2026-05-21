import { apiHelper } from '../../utils/apiHelper'
import { dataFactory } from '../../utils/dataFactory'

describe('Auth API', () => {
  it('should login and return authorization token', () => {
    const user = dataFactory.createUser()

    apiHelper.createUser(user)

    apiHelper.login(user.email, user.password)
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('authorization')
        expect(response.body.authorization).to.not.be.empty
        expect(response.body.authorization).to.be.a('string')
      })
  })
})

