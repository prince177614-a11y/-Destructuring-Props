import React from 'react'
import PriceCard from './component/PriceCard'

const App = () => {

  const product =[{
    name : "Camera",
    price : 500,
    content : "A camera is a device that captures light and processes it into an image.",
    image : "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }, {
    name : "Phones",
    price : 600,
    content : "Mobile phone are useful to access information at any time.",
    image : "https://images.unsplash.com/photo-1687168582375-097293b91c04?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }, {
    name : "Ear Buds",
    price : 200,
    content : "EarBuds rest just outside the ear canal and sit on the outer ear.",
    image : "https://images.unsplash.com/photo-1667178173387-7e0cb51c0b4f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }, {
    name : "Laptop",
    price : 900,
    content : "A laptop is a portable computer that can be easily carried around. ",
    image : "https://images.unsplash.com/photo-1663354027456-ce6a7e07d212?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }]


  return (
    <div className='main'>
      {
        product.map((item) => {
          return(
            <PriceCard name={item.name} price={item.price} image={item.image} content={item.content}/>
            
          )
        })
      }
    </div>
  )
}

export default App
