import React, { useContext } from 'react'
import { ShopContext } from '../context/shopcontext'
import { useParams } from 'react-router-dom'
import Breadcrum from '../components/Breadcrum/Breadcrum'
import Productdisplay from '../components/productdisplay/productdisplay'
import Descriptionbox from '../components/Descriptionbox/Descriptionbox'
import Relatedproduct from '../components/Relatedproducts/Relatedproduct'

const Product = () => {
  
    const { all_product }= useContext(ShopContext);
    const { productId } = useParams()
    const product = all_product.find((e)=> e.id === Number(productId))
  return (
    <div>
      {/* <Breadcrum product={all_product[4]} />
      <Productdisplay product={all_product[4]} /> */}
     <Breadcrum product={product} /> 
      <Productdisplay product={product} />
      <Descriptionbox />
      <Relatedproduct />
     </div>
  )
}

export default Product