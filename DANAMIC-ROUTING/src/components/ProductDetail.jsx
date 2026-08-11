import React from 'react'
import { useParams } from 'react-router-dom'
import products from '../data/data';

const ProductDetail = () => {
    const { id }= useParams();
    const product=products.find((item)=> (item.id)===Number(id))

    if(!product) {
        return (
            <h2>Product Not found</h2>
        )
    }
  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <h3>{product.price}</h3>
    </div>
  )
}

export default ProductDetail
