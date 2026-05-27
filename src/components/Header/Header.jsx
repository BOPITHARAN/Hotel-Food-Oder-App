import React, { useEffect, useState } from 'react'
import './Header.css'

const Header = () => {

  const foods = [
    {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      title: "Delicious Pizza"
    },
    {
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      title: "Juicy Burger"
    },
    {
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e",
      title: "Tasty Pasta"
    },
    {
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      title: "Healthy Salad"
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % foods.length)
    }, 3000)

    return () => clearInterval(slideInterval)
  }, [])

  return (
    <div
      className='header'
      style={{
        backgroundImage: `url(${foods[currentSlide].image})`
      }}
    >
      <div className="overlay">
        <div className="header-contents">
          <h2>{foods[currentSlide].title}</h2>

          <p>
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary expertise.
          </p>

          <button>View Menu</button>
        </div>
      </div>
    </div>
  )
}

export default Header