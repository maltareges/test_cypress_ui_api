import { apiHelper } from '../../utils/apiHelper'
import { dataFactory } from '../../utils/dataFactory'

describe('Users API', () => {
  it('should create a new user successfully', () => {
    const user = dataFactory.createUser()

    apiHelper.createUser(user)
      .then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property(
          'message',
          'Cadastro realizado com sucesso'
        )
        expect(response.body).to.have.property('_id')
        expect(response.body._id).to.not.be.empty
      })
  })
})