import { apiHelper } from '../../utils/apiHelper'

describe('Products API', () => {
  it('should return products list with valid schema', () => {
    apiHelper.getProducts()
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('quantidade')
        expect(response.body).to.have.property('produtos')

        expect(response.body.produtos)
          .to.be.an('array')
          .and.not.be.empty

        response.body.produtos.forEach((product) => {
          expect(product).to.have.property('nome')
          expect(product).to.have.property('preco')
          expect(product).to.have.property('quantidade')
          expect(product).to.have.property('_id')

          expect(product.nome).to.be.a('string')
          expect(product.preco).to.be.a('number')
          expect(product.quantidade).to.be.a('number')
          expect(product._id).to.be.a('string')
        })
      })
  })
})