import React, { createContext, useEffect, useState } from 'react';
import { getUserCart } from '../api/_actions/getCartData';

export const cartContext = createContext<any>({
  cartData: null,
  setCartData: () => { },
  cartId: null,
  setCartId: () => { },
  numOfCartItems: 0,
  setNumOfCartItems: () => { },
  getData: async () => { }
});

export default function CartContextProvider({ children }: { children: React.ReactNode }) {
  const [cartData, setCartData] = useState<any>(null);
  const [cartId, setCartId] = useState<string | null>(null);
  const [numOfCartItems, setNumOfCartItems] = useState<number>(0);

  async function getData() {
    try {
      const userDataCart = await getUserCart();
      console.log("userDataCart", userDataCart);
      if (userDataCart) {
        setCartData(userDataCart.data || { products: [] });
        setCartId(userDataCart.cartId || null);
        setNumOfCartItems(userDataCart.numOfCartItems || 0);
      }
    } catch (error) {
      console.error("Failed to fetch cart data:", error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <cartContext.Provider value={{
      cartData, setCartData,
      cartId, setCartId,
      numOfCartItems, setNumOfCartItems,
      getData
    }}>
      {children}
    </cartContext.Provider>
  );
}