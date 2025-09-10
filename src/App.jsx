import React from 'react'
import ProductWithMaxPrice from './components/ProductWithMaxPrice'

const App = () => {
  return (
    <>
      <h1>Product With Maximum Price</h1>
      <p>Welcome to the Product With Maximum Price application!</p>
      <p>This application helps you find the product with the highest price from a list of products.</p>
      <ProductWithMaxPrice />
    </>
  )
}

export default App