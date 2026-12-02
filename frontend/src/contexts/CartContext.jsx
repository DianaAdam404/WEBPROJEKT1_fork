import { createContext, useContext, useState } from 'react'

//1. Context létrehozása (createContext)
const CartContext = createContext(null)

// 2. Adat biztosítása (Provider)
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
// pl. Termék struktúra: item = { id: 1, name: 'Termék neve', price: 1000, image: 'termek.jpg' }
  const addToCart = (item) => {
    setCartItems((prevItems) => [...prevItems, item])
  }

  const removeFromCart = (item) => {
    setCartItems((prevItems) => prevItems.filter((i) => i !== item))
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  )
}
// 3. Adat kiolvasása (useContext)
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}