export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageId: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  imageId: string;
};

export type CartItem = {
  id: string;
  quantity: number;
};

export type Address = {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
};

export type Order = {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  shippingAddress: Address;
};
