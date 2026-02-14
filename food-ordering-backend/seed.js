import mongoose from 'mongoose';
import dotenv from 'dotenv';
import MenuItem from './models/MenuItem.js';
import Admin from './models/Admin.js';

dotenv.config();

const menuItems = [
  {
    name: 'Pizza Margherita',
    description: 'Classic Italian pizza with fresh mozzarella, San Marzano tomatoes, and fragrant basil leaves on a crispy thin crust.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
    category: 'Main Course',
    rating: 4.8,
  },
  {
    name: 'Pasta Alfredo',
    description: 'Silky fettuccine tossed in a luscious cream sauce with aged Parmesan and a hint of nutmeg.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600',
    category: 'Main Course',
    rating: 4.6,
  },
  {
    name: 'Classic Coke',
    description: 'Ice-cold Coca-Cola served in a frosted glass — the perfect refreshment.',
    price: 99,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600',
    category: 'Beverages',
    rating: 4.3,
  },
  {
    name: 'Garlic Bread',
    description: 'Crispy baguette slices brushed with herb-infused garlic butter, baked to golden perfection.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=600',
    category: 'Starters',
    rating: 4.5,
  },
  {
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese cubes grilled in a tandoor with bell peppers, onions, and aromatic spices.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600',
    category: 'Starters',
    rating: 4.7,
  },
  {
    name: 'Chocolate Brownie',
    description: 'Dense dark chocolate brownie loaded with walnuts, served warm with a scoop of vanilla ice cream.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600',
    category: 'Desserts',
    rating: 4.9,
  },
  {
    name: 'Butter Chicken',
    description: 'Succulent tandoori chicken pieces simmered in a rich, velvety tomato-butter gravy with aromatic spices.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600',
    category: 'Main Course',
    rating: 4.8,
  },
  {
    name: 'Virgin Mojito',
    description: 'Refreshing blend of fresh mint, lime juice, soda, and a touch of sweetness — pure bliss in a glass.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600',
    category: 'Beverages',
    rating: 4.4,
  },
  {
    name: 'Tandoori Wings',
    description: 'Spicy whole chicken wings marinated overnight in yogurt and tandoori masala, charred to perfection.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600',
    category: 'Starters',
    rating: 4.6,
  },
  {
    name: 'Tiramisu',
    description: 'Layers of espresso-soaked ladyfingers and mascarpone cream, dusted with premium cocoa powder.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600',
    category: 'Desserts',
    rating: 4.8,
  },
  {
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils in a creamy tomato gravy, finished with butter and cream. A classic comfort dish.',
    price: 449,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600',
    category: 'Main Course',
    rating: 4.7,
  },
  {
    name: 'Mango Lassi',
    description: 'Sweet and creamy mango yogurt drink blended to smooth perfection — a refreshing companion.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1553530666-9a6dd43ecf0f?w=600',
    category: 'Beverages',
    rating: 4.5,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await MenuItem.deleteMany({});
    console.log('🗑️  Cleared existing menu items');

    const created = await MenuItem.insertMany(menuItems);
    console.log(`✅ Seeded ${created.length} menu items`);

    // Seed default admin account
    await Admin.deleteMany({});
    console.log('🗑️  Cleared existing admins');

    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@royalbites.com',
      password: 'admin123',
    });
    console.log(`✅ Default admin created — username: admin, password: admin123`);

    await mongoose.connection.close();
    console.log('📦 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedDB();
