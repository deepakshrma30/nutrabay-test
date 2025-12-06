import { useDispatch } from "react-redux";
import type { ProductType } from "../types/types";

type props = {
  id: number;
  name: string;
  price: number;
  onAddToCart: () => void;
};

const Card = ({ id, name, price, onAddToCart }: props) => {
  const dispatch = useDispatch();

  return (
    <div className="w-[240px] border border-default rounded-md shadow-md p-6">
      {/* // Product Name  */}
      <div className="flex items-start justify-start flex-col">
        <h3>{name}</h3>
        <p>{price}</p>
      </div>
      {/* // Add to Cart Button  */}
      <button
        type="button"
        onClick={onAddToCart}
        className="text-black bg-blue-500 rounded-md cursor-pointer box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Card;
