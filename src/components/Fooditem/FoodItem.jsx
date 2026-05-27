import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/frontend_assets/assets'
import { StoreContext } from '../Context/StoreContext'
import { MdAddCircle, MdRemoveCircle } from 'react-icons/md'
import { AiFillStar } from 'react-icons/ai'

const FoodItem = ({id,name,price,description,image}) => {
    const { cardItems, addToCart, removeFromCart } = useContext(StoreContext)
  return (
    <div className='food-item'>
        <div className="food-item-image-container">
            <img className='food-item-image' src={image} alt="" />
            {
                !cardItems[id]
                ? <MdAddCircle className='add' onClick={() => addToCart(id)} size={40} />
                : <div className='food-item-counter'>
                    <MdRemoveCircle onClick={() => removeFromCart(id)} size={28} />
                    <p>{cardItems[id]}</p>
                    <MdAddCircle onClick={() => addToCart(id)} size={28} />
                </div>
                
            }
        </div>
        <div className="food-item-info">
            <div className="food-item-name-rating">
                <p>{name}</p>
                <AiFillStar className='rating-star' />
            </div>
            <p className="food-item-desc">
                {description}
            </p>
            <p className="food-item-price">
               ${price}
            </p>
        </div>
      
    </div>
  )
}

export default FoodItem
