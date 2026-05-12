// config/seed.js - Insert sample data if collections are empty
const Restaurant = require('../models/Restaurant');
const Food       = require('../models/Food');

const restaurants = [
  {
    name: 'Spice Garden',
    cuisine: 'Indian',
    rating: 4.5,
    deliveryTime: '25-35 min',
    minOrder: 150,
    deliveryFee: 30,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    address: '12 MG Road, Bangalore',
    tags: ['Trending', 'Pure Veg'],
  },
  {
    name: 'Dragon Palace',
    cuisine: 'Chinese',
    rating: 4.3,
    deliveryTime: '30-40 min',
    minOrder: 200,
    deliveryFee: 40,
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400',
    address: '45 Koramangala, Bangalore',
    tags: ['Best Seller'],
  },
  {
    name: 'Burger Barn',
    cuisine: 'American',
    rating: 4.1,
    deliveryTime: '20-30 min',
    minOrder: 100,
    deliveryFee: 25,
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400',
    address: '8 Indiranagar, Bangalore',
    tags: ['Fast Food', 'Trending'],
  },
  {
    name: 'Pizza Hub',
    cuisine: 'Italian',
    rating: 4.4,
    deliveryTime: '35-45 min',
    minOrder: 250,
    deliveryFee: 50,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400',
    address: '22 HSR Layout, Bangalore',
    tags: ['Best Seller'],
  },
  {
    name: 'Sushi Samurai',
    cuisine: 'Japanese',
    rating: 4.6,
    deliveryTime: '40-50 min',
    minOrder: 300,
    deliveryFee: 60,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400',
    address: '5 Whitefield, Bangalore',
    tags: ['Premium'],
  },
  {
    name: 'Taco Fiesta',
    cuisine: 'Mexican',
    rating: 4.2,
    deliveryTime: '25-35 min',
    minOrder: 180,
    deliveryFee: 35,
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400',
    address: '30 Jayanagar, Bangalore',
    tags: ['New'],
  },
];

// Foods keyed by restaurant index
const foodsByRestaurant = [
  // Spice Garden (index 0) - Indian
  [
    { name: 'Paneer Butter Masala', description: 'Creamy tomato-based paneer curry', price: 220, category: 'Main Course', isVeg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400' },
    { name: 'Dal Makhani', description: 'Slow-cooked black lentils in rich gravy', price: 180, category: 'Main Course', isVeg: true, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
    { name: 'Chicken Tikka Masala', description: 'Tender chicken in spiced masala sauce', price: 280, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400' },
    { name: 'Garlic Naan', description: 'Soft bread topped with garlic and butter', price: 60,  category: 'Breads',      isVeg: true,  image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { name: 'Mango Lassi', description: 'Chilled yogurt drink with mango', price: 80,  category: 'Beverages',   isVeg: true,  image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400' },
  ],
  // Dragon Palace (index 1) - Chinese
  [
    { name: 'Kung Pao Chicken', description: 'Spicy stir-fried chicken with peanuts', price: 320, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400' },
    { name: 'Veg Fried Rice', description: 'Wok-tossed rice with fresh vegetables', price: 200, category: 'Main Course', isVeg: true,  image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
    { name: 'Dim Sum Basket', description: 'Steamed dumplings with soy dipping sauce', price: 250, category: 'Starter',    isVeg: false, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400' },
    { name: 'Spring Rolls', description: 'Crispy rolls stuffed with veggies', price: 150, category: 'Starter',    isVeg: true,  image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
  ],
  // Burger Barn (index 2) - American
  [
    { name: 'Classic Smash Burger', description: 'Juicy beef patty with cheddar & pickles', price: 299, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
    { name: 'Crispy Chicken Burger', description: 'Fried chicken fillet with coleslaw', price: 269, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400' },
    { name: 'Veggie Burger', description: 'Black bean patty with avocado sauce', price: 229, category: 'Main Course', isVeg: true,  image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400' },
    { name: 'Loaded Fries', description: 'Crispy fries with cheese sauce & jalapeños', price: 149, category: 'Sides',       isVeg: true,  image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },
    { name: 'Chocolate Milkshake', description: 'Thick shake with whipped cream', price: 169, category: 'Beverages',   isVeg: true,  image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' },
  ],
  // Pizza Hub (index 3) - Italian
  [
    { name: 'Margherita Pizza', description: 'Classic tomato, mozzarella & basil', price: 349, category: 'Main Course', isVeg: true,  image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400' },
    { name: 'BBQ Chicken Pizza', description: 'Smoky BBQ sauce with grilled chicken', price: 449, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
    { name: 'Pasta Arrabbiata', description: 'Penne in spicy tomato sauce', price: 299, category: 'Main Course', isVeg: true,  image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400' },
    { name: 'Tiramisu', description: 'Classic Italian coffee dessert', price: 199, category: 'Dessert',     isVeg: true,  image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
  ],
  // Sushi Samurai (index 4) - Japanese
  [
    { name: 'Salmon Nigiri (6pc)', description: 'Fresh salmon over seasoned rice', price: 480, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400' },
    { name: 'California Roll (8pc)', description: 'Crab, avocado & cucumber maki', price: 420, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400' },
    { name: 'Veg Tempura', description: 'Light battered seasonal vegetables', price: 320, category: 'Starter',    isVeg: true,  image: 'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400' },
    { name: 'Miso Soup', description: 'Traditional Japanese soup with tofu', price: 150, category: 'Starter',    isVeg: true,  image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400' },
  ],
  // Taco Fiesta (index 5) - Mexican
  [
    { name: 'Street Tacos (3pc)', description: 'Corn tortillas with beef & salsa', price: 280, category: 'Main Course', isVeg: false, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400' },
    { name: 'Veg Burrito', description: 'Loaded with beans, rice & guacamole', price: 260, category: 'Main Course', isVeg: true,  image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400' },
    { name: 'Nachos Grande', description: 'Tortilla chips with queso & pico', price: 220, category: 'Starter',    isVeg: true,  image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400' },
    { name: 'Churros', description: 'Fried dough sticks with chocolate dip', price: 160, category: 'Dessert',     isVeg: true,  image: 'https://images.unsplash.com/photo-1624374766248-8de52f574b09?w=400' },
  ],
];

module.exports = async function seed() {
  const count = await Restaurant.countDocuments();
  if (count > 0) {
    console.log('ℹ️  Database already seeded, skipping...');
    return;
  }

  console.log('🌱 Seeding sample data...');
  for (let i = 0; i < restaurants.length; i++) {
    const restaurant = await Restaurant.create(restaurants[i]);
    const foods = foodsByRestaurant[i].map((f) => ({ ...f, restaurant: restaurant._id }));
    await Food.insertMany(foods);
  }
  console.log(`✅ Seeded ${restaurants.length} restaurants with food items`);
};
