export const selectors = {
    login: {
      emailInput: '[data-testid="email"]',
      passwordInput: '[data-testid="senha"]',
      submitButton: '[data-testid="entrar"]'
    },
  
    home: {
      searchInput: '[data-testid="pesquisar"]',
      logoutButton: '[data-testid="logout"]',
      searchButton: '[data-testid="botaoPesquisar"]'
    },
  
    product: {
      productCard: '.card',
      addToListButton: '[data-testid="adicionarNaLista"]',
      addToCartButton: '[data-testid="adicionar carrinho"]',
      detailButton: 'button'
    },
  
    cart: {
      cartTable: '.table',
      totalPrice: '.col-sm-12'
    }
  }