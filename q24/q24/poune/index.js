const products = [
  {
    id: 1,
    name: "MacBook Air M3",
    category: "Electronics",
    price: 1200,
    stock: 8,
    rating: 4.8,
    reviews: 245,
    isAvailable: true,
    tags: ["Laptop", "Apple", "Computer"],
  },
  {
    id: 2,
    name: "iPhone 15",
    category: "Electronics",
    price: 900,
    stock: 15,
    rating: 4.6,
    reviews: 520,
    isAvailable: true,
    tags: ["Phone", "Apple", "Mobile"],
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    category: "Electronics",
    price: 850,
    stock: 0,
    rating: 4.7,
    reviews: 410,
    isAvailable: false,
    tags: ["Phone", "Samsung", "Mobile"],
  },
  {
    id: 4,
    name: "Nike Air Max",
    category: "Fashion",
    price: 150,
    stock: 25,
    rating: 4.5,
    reviews: 180,
    isAvailable: true,
    tags: ["Shoes", "Nike", "Sports"],
  },
  {
    id: 5,
    name: "Adidas Hoodie",
    category: "Fashion",
    price: 80,
    stock: 12,
    rating: 4.2,
    reviews: 95,
    isAvailable: true,
    tags: ["Clothing", "Adidas", "Sports"],
  },
  {
    id: 6,
    name: "Sony WH-1000XM5",
    category: "Electronics",
    price: 350,
    stock: 6,
    rating: 4.9,
    reviews: 680,
    isAvailable: true,
    tags: ["Headphones", "Sony", "Audio"],
  },
  {
    id: 7,
    name: "Coffee Maker",
    category: "Home",
    price: 120,
    stock: 0,
    rating: 4.1,
    reviews: 75,
    isAvailable: false,
    tags: ["Kitchen", "Coffee", "Appliance"],
  },
  {
    id: 8,
    name: "Gaming Mouse",
    category: "Electronics",
    price: 65,
    stock: 30,
    rating: 4.4,
    reviews: 320,
    isAvailable: true,
    tags: ["Gaming", "Computer", "Accessories"],
  },
  {
    id: 9,
    name: "Office Chair",
    category: "Home",
    price: 280,
    stock: 4,
    rating: 4.3,
    reviews: 110,
    isAvailable: true,
    tags: ["Furniture", "Office", "Chair"],
  },
  {
    id: 10,
    name: "Running Shoes",
    category: "Fashion",
    price: 110,
    stock: 18,
    rating: 4.6,
    reviews: 210,
    isAvailable: true,
    tags: ["Shoes", "Running", "Sports"],
  },
  {
    id: 11,
    name: "iPad Air",
    category: "Electronics",
    price: 700,
    stock: 9,
    rating: 4.7,
    reviews: 390,
    isAvailable: true,
    tags: ["Tablet", "Apple", "Computer"],
  },
  {
    id: 12,
    name: "Leather Backpack",
    category: "Fashion",
    price: 95,
    stock: 0,
    rating: 4.0,
    reviews: 65,
    isAvailable: false,
    tags: ["Bag", "Leather", "Accessories"],
  },
];

//part1

//1
const totalProducts = products.length;

console.log(totalProducts);

//2
const productNames = products.map((product) => product.name);

console.log(productNames);

//3
const cheapProducts = products.filter((product) => product.price < 200);

console.log(cheapProducts);

//4
const electronicsProducts = products.filter(
  (product) => product.category === "Electronics",
);

console.log(electronicsProducts);

//5
const productPrices = products.map((product) => ({
  name: product.name,
  price: product.price,
}));

console.log(productPrices);

//part2

//1
const highRatedProduct = products.find((product) => product.rating > 4.8);

console.log(highRatedProduct);

//2
const unavailableProduct = products.find(
  (product) => product.isAvailable === false,
);

console.log(unavailableProduct);

//3
const hasZeroStock = products.some((product) => product.stock === 0);

console.log(hasZeroStock);

//4
const allProductsAbove10 = products.every((product) => product.price > 10);

console.log(allProductsAbove10);

//part3

//1
const discountedProducts = products.map((product) => {
  return {
    name: product.name,
    price: product.price * 0.85,
  };
});

//2
const availableProducts = products
  .filter((product) => product.isAvailable === true)
  .map((product) => product.name);

console.log(availableProducts);

//3
const productReviews = products.map((product) => ({
  name: product.name,
  reviews: product.reviews,
}));

console.log(productReviews);

//part4

//1
const totalStockValue = products
  .filter((product) => product.isAvailable === true)
  .reduce((total, product) => {
    return total + product.price * product.stock;
  }, 0);

console.log(totalStockValue);

//2
const totalReviews = products.reduce((total, product) => {
  return total + product.reviews;
}, 0);

console.log(totalReviews);

//3
const totalRating = products.reduce((total, product) => {
  return total + product.rating;
}, 0);

const averageRating = totalRating / products.length;

console.log(averageRating);

//part5

//1
const availableCount = products.filter((product) => {
  return product.isAvailable === true;
}).length;

const unavailableCount = products.filter((product) => {
  return product.isAvailable === false;
}).length;

console.log(availableCount);
console.log(unavailableCount);

//2
const electronicsStock = products
  .filter((product) => {
    return product.category === "Electronics";
  })
  .reduce((total, product) => {
    return total + product.stock;
  }, 0);

console.log(electronicsStock);

//3
const fashionProducts = products.filter((product) => {
  return product.category === "Fashion";
});

const totalPrice = fashionProducts.reduce((total, product) => {
  return total + product.price;
}, 0);

const averagePrice = totalPrice / fashionProducts.length;

console.log(averagePrice);

//4

//5
const mostReviewed = products.reduce((max, product) => {
  if (product.reviews > max.reviews) {
    return product;
  }

  return max;
});

console.log(mostReviewed);
