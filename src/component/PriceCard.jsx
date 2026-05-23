import React from 'react'

const PriceCard = ({name, price, image, content}) => {
  return (
    <div className="main">

       <div className='pricecard'>
       
        <img src={image} alt="images" />
        <h2>{name}</h2>
        <p>{content}</p>
         <h3>${price}</h3>
        <button>Buy Now</button>
      </div>
    
    </div>
   
  )
}

export default PriceCard
