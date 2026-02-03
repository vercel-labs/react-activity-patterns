export type Product = {
  id: number
  name: string
  category: string
  price: number
  stock: number
}

export type Review = {
  id: number
  author: string
  rating: number
  text: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 149,
    stock: 23,
  },
  { id: 2, name: 'Running Shoes', category: 'Sports', price: 89, stock: 45 },
  { id: 3, name: 'Coffee Maker', category: 'Home', price: 79, stock: 12 },
  { id: 4, name: 'Backpack', category: 'Accessories', price: 59, stock: 67 },
  { id: 5, name: 'Smart Watch', category: 'Electronics', price: 299, stock: 8 },
  { id: 6, name: 'Yoga Mat', category: 'Sports', price: 35, stock: 89 },
  { id: 7, name: 'Desk Lamp', category: 'Home', price: 45, stock: 34 },
  { id: 8, name: 'Sunglasses', category: 'Accessories', price: 129, stock: 56 },
  {
    id: 9,
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 69,
    stock: 41,
  },
  { id: 10, name: 'Water Bottle', category: 'Sports', price: 25, stock: 120 },
  { id: 11, name: 'Air Purifier', category: 'Home', price: 199, stock: 15 },
  { id: 12, name: 'Wallet', category: 'Accessories', price: 49, stock: 78 },
]

const reviews: Review[] = [
  {
    id: 1,
    author: 'Alex M.',
    rating: 5,
    text: 'Excellent product! Exceeded my expectations.',
  },
  {
    id: 2,
    author: 'Sarah K.',
    rating: 4,
    text: 'Great quality, fast shipping.',
  },
  {
    id: 3,
    author: 'Mike R.',
    rating: 5,
    text: "Best purchase I've made this year.",
  },
]

export async function getProducts(): Promise<Product[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  return products
}

export async function getReviews(): Promise<Review[]> {
  // Simulate longer network delay for reviews
  await new Promise((resolve) => setTimeout(resolve, 3000))
  return reviews
}
