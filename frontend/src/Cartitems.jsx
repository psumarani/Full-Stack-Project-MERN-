import React, { useState, useEffect } from 'react';
import api from './api';

function Cartitems() {
  const [cartProducts, setcartProducts] = useState([]);

  function handleBtnClick() {
    api
      .get('/cart-items')
      .then((res) => {
        // backend returns { success: true, data: items }
        const items = res.data && res.data.data ? res.data.data : [];
        console.log(items);
        setcartProducts(items);
      })
      .catch((exe) => {
        console.log(exe);
      });
  }

  useEffect(() => {
    // load on mount
    handleBtnClick();
  }, []);

  return (
    <div>
      Your cart Items will be shown here...!!!
      <button onClick={handleBtnClick}>Load cart items</button>
      <div className="cartWrapper">
        {cartProducts.map((cartItem, index) => {
          return (
            <div className="cartItems" key={index}>
              <p>Name:{cartItem.title}</p>
              <img src={cartItem.image} alt="cart-Item" width={200} height={200} />
              <p>Price:{cartItem.price}</p>
              <p>Category:{cartItem.category}</p>
              <button
                onClick={async () => {
                  try {
                    const res = await api.delete('/delete-cartItem', {
                      params: { title: cartItem.title },
                    });
                    alert(res.data && res.data.message ? res.data.message : 'Deleted');
                    setcartProducts((prev) => prev.filter((item) => item.title !== cartItem.title));
                  } catch (ex) {
                    console.log(ex);
                  }
                }}
              >
                Delete Item
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Cartitems;
