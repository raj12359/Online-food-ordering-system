import React, {useContext } from 'react'
import './Food_item.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/Storecontext';

const Food_item = ({id,name,price,description,image}) => {

  const{cartItems, setCartItems, addToCart, removeFromCart} = useContext(StoreContext);

  return (
    <div className='fooditem'>
      <div className="fooditem-img-container">
        <img className='food-item-img' src={image}/>
        {
          !cartItems[id] ? <img className='add' onClick={()=> addToCart(id)} src={assets.add_icon_white}/> : 
          <div className="foodItem-counter">
            <img onClick={()=> removeFromCart(id)} src={assets.remove_icon_red}/>
            <p>{cartItems[id]}</p>
            <img onClick={()=> addToCart(id)} src={assets.add_icon_green}/>
          </div>
        }
      </div>
      <div className="fooditem-info">
        <div className="fooditem-rating">
          <p>{name}</p>
          <img src={assets.rating_starts}/>
        </div>
        <p className="fooditem-descri">{description}</p>
        <p className="fooditem-price">${price}</p>
      </div>
    </div>
  )
}

export default Food_item


