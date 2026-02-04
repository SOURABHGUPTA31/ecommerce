import { createContext,useState,useEffect } from "react";

const CartContext=createContext();

function CartProvider({children}){

   const [cartItems,setCartItems]= useState(() => {const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart): []
   });

   useEffect(() => { localStorage.setItem("cartItems",
    JSON.stringify(cartItems))
   }, [cartItems]);

   function addToCart(item){
     const existingItem = cartItems.find(
        cartItem => cartItem.id === item.id
     ); 

     if (existingItem) {
      return;
     } 
     else{
          setCartItems([...cartItems,{...item,quantity: 1}]);
     }

   }

   function increaseQuantity(id){
    const updatedItems = cartItems.map(cartItem => cartItem.id === id ? {...cartItem,quantity:cartItem.quantity + 1} : cartItem
    );
    setCartItems(updatedItems);
   }

   function decreaseQuantity(id){
    const updatedItems = cartItems.map(cartItem => cartItem.id === id ? {...cartItem,quantity: cartItem.quantity - 1} : cartItem
    )
    .filter(cartItem => cartItem.quantity > 0);
    setCartItems(updatedItems);
   }

    function removeFromCart(id){
        const updatedItems = cartItems.filter(item => item.id !== id)
        setCartItems(updatedItems);
    }

    function clearCart(){
        setCartItems([ ]);
    }
    
    return (
        <CartContext.Provider 
            value={{
                cartItems,
                cartCount: cartItems.length,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export {CartContext,CartProvider}