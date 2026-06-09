import React from 'react'
import Subcompo from './Subcompo.jsx';
import axios from "axios";
import { useState } from 'react';

function Service() {

    const [productList,setProductList]=useState([]);

    function sum(){
        alert("sum");
    }
    function getproducts()
    {
        axios.get("http://localhost:8000/getAllProducts").then((apiResponse)=>{
            console.log(apiResponse.data);

            setProductList(apiResponse.data);

        }).catch((error)=>{
            console.log(error);
        });
    }
    return (
        <div>
            <h2> Heyy !!! its Service...</h2>
            <ol>
                <li>LLM based Models</li>
                <li>WEB DEVELOPMENT</li>
                <li>CYBER SECURITY</li>
                <Subcompo CallFunSum={sum}></Subcompo>
            </ol>
                <button onClick={getproducts}>Get Products</button>

                {
                    productList.map((ele)=>{

                        return <div>
                            <p>Title : {ele.title}</p>
                            <p>Category : {ele.category}</p>
                            <div>Description : {ele.description}</div>
                            <img src={ele.image} alt="ele.title" width={200} height={200} />
                            <p>Price :{ele.price}</p>
                            <b>Ratings :{ele.rating.rate}</b>
                            <p>Reviews :{ele.rating.count}</p>
                            <button onClick={async ()=>{
                                axios.post("http://localhost:8000/addToCart",ele)
                                .then((res)=>{
                                    console.log(res);
                                    alert(res.data);
                                }).catch((err)=>{console.log(err)});
                            }}>Add to Cart</button>
                            </div>

                    })
                }
        </div>
    )
}

export default Service