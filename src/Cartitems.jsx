import React, { useState } from 'react'
import axios from 'axios';

function Cartitems() {

    const [cartProducts,setcartProducts]=useState([]);

    function handleBtnClick(){
        axios.get("http://localhost:8000/cart-items",).then((cartItems)=>{
            console.log(cartItems.data);
            setcartProducts(cartItems.data)
        }).catch((exe)=>{
            console.log(exe);
        })
    }

    return (
        <div>
            Your cart Items will be shown here...!!!
            <button onClick={handleBtnClick}>Load cart items</button>

            <div className="cartWrapper">
                {
                   cartProducts.map((cartItem,index)=>{
                    return <div className="cartItems" key={index}>
                        <p>Name:{cartItem.title}</p>
                        <img src={cartItem.image} alt="cart-Item" width={200} height={200} />
                        <p>Price:{cartItem.price}</p>
                        <p>Category:{cartItem.category}</p>
                        <button onClick={async()=>{
                            axios.delete("http://localhost:8000/delete-cartItem",{params:{title:cartItem.title}})
                            .then((res)=>{
                                alert(res.data);
                                setcartProducts(
                                    cartProducts.filter(
                                        (item)=>item.title !==cartItem.title
                                    )
                                 );
                            }).catch((exe)=>{
                                console.log(exe);
                                
                            })
                        }}>Delete Item</button>
                    </div>
                   })
                }
            </div>


        </div>
    )
}

export default Cartitems
