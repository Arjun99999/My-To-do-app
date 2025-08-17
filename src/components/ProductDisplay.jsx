import React from 'react'

export default function ProductDisplay({productData}) {
  return (
    <>
      {productData.map(product => (
        <div  key={product.id}>
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
        </div>
      ))}
    </>
  )
}