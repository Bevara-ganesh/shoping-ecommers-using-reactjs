


import React, { useContext } from 'react';
import './cartitem.css';
import { ShopContext } from '../../context/shopcontext';
import remove_icon from '../Assets/cart_cross_icon.png';

const Cartitem = () => {
    const {
        gettotalcartamount,
        all_product,
        cartitems,
        addtocart,
        removefromcart,
        deletefromcart,
    } = useContext(ShopContext);

return (
<div className='cartitems'>
<div className="cartitems-format-main">
<p>Products</p>
<p>Title</p>
<p>Price</p>
<p>Quantity</p>
<p>Total</p>
<p>Delete</p>
</div>
<hr />

{all_product.map((e) => {
if (cartitems[e.id] > 0) {
return (
    <div key={e.id}>
        <div className="cartitems-format cartitems-format-main">
            <img src={e.image} alt="" className="carticon-product-icon" />
            <p>{e.name}</p>
            <p>${e.new_price}</p>

            <div className="quantity-controls">
                <button onClick={() => removefromcart(e.id)}>-</button>
                <span className='cartitems-quantity'>{cartitems[e.id]}</span>
                <button onClick={() => addtocart(e.id)}>+</button>
            </div>

            <p>${e.new_price * cartitems[e.id]}</p>
            <img
                className='cartitems-remove-icon'
                src={remove_icon}
                onClick={() => deletefromcart(e.id)}
                alt=""
            />
        </div>
        <hr />
    </div>
);
}
return null;
})}

<div className='cartitems-down'>
<div className="cartitems-total">
<h1>Cart Total</h1>
<div>
    <div className='cartitem-total-item'>
        <p>Subtotal</p>
        <p>${gettotalcartamount()}</p>
    </div>
    <hr />
    <div className="cartitems-total-item">
        <p>Shipping Fee</p>
        <p>Free</p>
    </div>
    <hr />
    <div className="cartitems-total-item">
        <h3>Total</h3>
        <h3>${gettotalcartamount()}</h3>
    </div>
</div>
<button>PROCEED TO CHECKOUT</button>
</div>

<div className="cartitems-promocode">
<p>If you have a promo code, enter it here</p>
<div className="cartitems-promobox">
    <input type="text" placeholder='Promo code' />
    <button>Submit</button>
</div>
</div>
</div>
</div>
);
};

export default Cartitem;
