"use client";

import { createContext, useEffect, useState, ReactNode, Dispatch, SetStateAction } from "react";
import getloggedusercart from "@/CartActions/getUserCart.action";

// 1️⃣ النوع اللي هيتحط في الـ context
interface CartContextType {
  numbercartitem: number;
  setnumbercartitem: Dispatch<SetStateAction<number>>;
}

// 2️⃣ إنشاء الـ context بنوعه
export const cartcontext = createContext<CartContextType | undefined>(undefined);

// 3️⃣ Props للـ Provider
interface CartContextProviderProps {
  children: ReactNode;
}

// 4️⃣ الـ Provider
export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numbercartitem, setnumbercartitem] = useState<number>(0);

  async function getUserCart() {
    try {
      let res = await getloggedusercart();
      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        setnumbercartitem(sum);
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <cartcontext.Provider value={{ numbercartitem, setnumbercartitem }}>
      {children}
    </cartcontext.Provider>
  );
}