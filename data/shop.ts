export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  isNew?: boolean;
}

export interface Shop {
  name: string;
  profileImage: string;
  location: string;
  phone: string;
  whatsapp: string;
  isOpen: boolean;
}

export const shopData: Shop = {
  name: "Fashion World Savar",
  profileImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop",
  location: "Savar, Dhaka",
  phone: "+8801234567890",
  whatsapp: "+8801234567890",
  isOpen: true,
};

export const products: Product[] = [
  {
    id: "1",
    name: "Classic White Shirt",
    price: 1250,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop",
    isNew: true,
  },
  {
    id: "2",
    name: "Blue Denim Jeans",
    price: 2890,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
    isNew: true,
  },
  {
    id: "3",
    name: "Black Leather Jacket",
    price: 5490,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    isNew: true,
  },
  {
    id: "4",
    name: "Casual Summer Dress",
    price: 1890,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
    isNew: false,
  },
  {
    id: "5",
    name: "Sneakers Collection",
    price: 3490,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    isNew: false,
  },
  {
    id: "6",
    name: "Vintage Sunglasses",
    price: 890,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop",
    isNew: false,
  },
  {
    id: "7",
    name: "Designer Handbag",
    price: 4290,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop",
    isNew: true,
  },
  {
    id: "8",
    name: "Wool Winter Scarf",
    price: 750,
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&h=400&fit=crop",
    isNew: false,
  },
];
