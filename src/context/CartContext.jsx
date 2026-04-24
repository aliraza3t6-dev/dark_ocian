import { createContext, useState, useEffect } from "react"

export const CartContext = createContext()

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState(() => {

    const savedCart = localStorage.getItem("cart")

    return savedCart ? JSON.parse(savedCart) : []

  })

  useEffect(() => {

    localStorage.setItem("cart", JSON.stringify(cart))

  }, [cart])

  const addToCart = (product) => {

    setCart(prev => [...prev, product])

  }

  const removeFromCart = (index) => {

    const newCart = cart.filter((item, i) => i !== index)

    setCart(newCart)

  }

  return (

    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>

      {children}

    </CartContext.Provider>

  )

}