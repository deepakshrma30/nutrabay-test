export interface CartSliceType {
  product: ProductType[];
  totalItems: number;
  totalPrice: number;
}

export interface ProductType {
  id: number;
  name: string;
  price: number;
  itemQuantity?: number;
}
