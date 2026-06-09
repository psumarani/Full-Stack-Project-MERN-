import React from 'react'
import { useLocation } from 'react-router-dom'

function ProductDetails() {

    const details=useLocation();
    console.log("details ",details);

    return (
        <div>
            <h1>Product details</h1>
            <h3>Title : {details.state.name}</h3>
            <h3>Price : {details.state.price}</h3>
            <img src={details.state.img} alt={details.state.name} style={{ padding: '30px' }}/>
        </div>
    )
}

export default ProductDetails
