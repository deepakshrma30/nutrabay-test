import { useMemo, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Conatiner from "./components/conatiner";
import Product from "./constants/product.json";
import Card from "./components/card";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./app/store";
import type { ProductType } from "./types/types";
import {
  addProductInCart,
  decrementCount,
  incrementCount,
} from "./app/cartSlice";

function App() {
  const [count, setCount] = useState(0);

  const prodcuts = Product.products;

  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cartSlice.product);
  const totalPrice = useSelector(
    (state: RootState) => state.cartSlice.totalPrice
  );

  const handleAddtoCard = (item: ProductType) => {
    dispatch(addProductInCart(item));
  };

  // const totalPrice = useMemo(() => {
  //   return cartItems.reduce((acc, curr) => acc + curr.price, 0);
  // }, [cartItems]);
  // const totalPrice = cartItems.reduce((acc, curr) => acc + curr.price, 0);
  return (
    <>
      <Conatiner>
        <div>
          <h1 className="font-bold text-black text-5xl">Shopping Cart</h1>
        </div>

        {/* // products listing  */}

        <div>
          <div className="flex items-center justify-start mt-10">
            <h2 className="font-bold text-black text-2xl">Products</h2>
          </div>
          {/* Product Card  */}
          <div className="flex items-center justify-start gap-4 mt-8">
            {Product.products.map((item) => (
              <Card
                id={item.id}
                name={item.name}
                price={item.price}
                key={item.id}
                onAddToCart={() => handleAddtoCard(item)}
              />
            ))}
          </div>
        </div>

        {/* // cart Summary  */}
        <div className=" mt-10">
          <div className="flex items-center justify-between mt-10">
            <h2 className="font-bold text-black text-2xl">Subtotal</h2>
            <h2 className="font-bold text-black text-2xl">
              {totalPrice ?? "--"}
            </h2>
          </div>
          {totalPrice >= 1500 ? (
            <h2>Free gift unlocked</h2>
          ) : (
            <h2>Unlock Free gift at 1500 </h2>
          )}
          <div className="w-full h-[50px]"></div>
        </div>

        {/* // cart item  */}
        <div className=" mt-10">
          <div className="flex items-center justify-between mt-10">
            <h2 className="font-bold text-black text-2xl">Cart items</h2>
          </div>
          <div className="w-full">
            {cartItems?.map((item) => (
              <div className="flex items-center justify-between" key={item.id}>
                <div>
                  <h2>{item?.name}</h2>

                  <p>
                    {item?.price} x {item?.itemQuantity} ={" "}
                    {item?.price * (item?.itemQuantity || 0)}
                  </p>
                </div>
                <div>
                  <button
                    onClick={() => dispatch(incrementCount({ id: item.id }))}
                    className="w-[250px] text-2xl"
                  >
                    +
                  </button>
                  {item?.itemQuantity}
                  <button
                    onClick={() => dispatch(decrementCount({ id: item.id }))}
                    className="w-[250px] text-2xl"
                  >
                    -
                  </button>
                </div>
              </div>
            ))}
            {totalPrice >= 1500 ? (
              <div className="flex items-center justify-between mt-4 bg-blue-300 p-6">
                <h2>{"Free Mouse"}</h2>
                <div>
                  <p>Free Gift</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </Conatiner>
    </>
  );
}

export default App;
