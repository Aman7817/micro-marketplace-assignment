const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Product = require('./src/models/Product');
const Favorite = require('./src/models/Favorite');

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/micromarketplace';

// Sample product data
const sampleProducts = [
  {
    title: 'iPhone 14 Pro - Excellent Condition',
    description: 'Selling my iPhone 14 Pro in excellent condition. 256GB storage, deep purple color. Battery health at 95%. Comes with original box, charger, and a protective case. No scratches or dents. Warranty valid until December 2025.',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800&auto=format&fit=crop',
    category: 'electronics',
    condition: 'like-new'
  },
  {
    title: 'MacBook Air M2 - Space Gray',
    description: 'MacBook Air with M2 chip, 8GB RAM, 512GB SSD. Purchased 6 months ago, barely used. Perfect for students and professionals. Includes original charger and box.',
    price: 1099.00,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop',
    category: 'electronics',
    condition: 'like-new'
  },
  // {
  //   title: 'Vintage Leather Jacket - Size M',
  //   description: 'Authentic vintage leather jacket from the 90s. Genuine cowhide leather, beautiful patina. Size Medium. Some minor wear adds character. Perfect for collectors or fashion enthusiasts.',
  //   price: 245.00,
  //   image: 'https://images.unsplash.com/photo-1551028919-ac76c9028d1b?w=800&auto=format&fit=crop',
  //   category: 'clothing',
  //   condition: 'good'
  // },
  {
    title: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling headphones. Used for 3 months, in perfect condition. Comes with carrying case, cables, and original packaging. Best headphones for travel and work.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&auto=format&fit=crop',
    category: 'electronics',
    condition: 'like-new'
  },
  {
    title: 'Nike Air Jordan 1 Retro High',
    description: 'Air Jordan 1 Retro High OG "Chicago" - Size 10.5. Deadstock, never worn. Original box included. Authentic guaranteed. Great addition to any sneaker collection.',
    price: 450.00,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop',
    category: 'clothing',
    condition: 'new'
  },
  {
    title: 'Modern Coffee Table - Solid Oak',
    description: 'Beautiful solid oak coffee table with minimalist design. Dimensions: 47" x 24" x 16". Purchased from West Elm 1 year ago. Minor scratches on surface. Pickup only.',
    price: 320.00,
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&auto=format&fit=crop',
    category: 'home',
    condition: 'good'
  },
  {
    title: 'Yamaha Digital Piano P-125',
    description: 'Yamaha P-125 digital piano with 88 weighted keys. Includes stand, bench, and sustain pedal. Excellent for beginners and intermediate players. Like new condition.',
    price: 550.00,
    image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=800&auto=format&fit=crop',
    category: 'electronics',
    condition: 'like-new'
  },
  {
    title: 'Trek Mountain Bike - 2023 Model',
    description: 'Trek Marlin 7 mountain bike, size Medium. Hydraulic disc brakes, 1x10 drivetrain. Ridden less than 100 miles. Recently serviced. Perfect for trails and commuting.',
    price: 675.00,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&auto=format&fit=crop',
    category: 'sports',
    condition: 'like-new'
  },
  {
    title: 'Collection of Classic Novels (20 books)',
    description: 'Beautiful collection of classic literature including works by Dickens, Austen, Hemingway, and more. Hardcover editions with dust jackets. Great condition. Perfect for book lovers.',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&auto=format&fit=crop',
    category: 'books',
    condition: 'good'
  },
  {
    title: 'Canon EOS R6 Mirrorless Camera',
    description: 'Professional mirrorless camera body only. 20MP full-frame sensor, 4K video. Shutter count under 5000. Includes 2 batteries, charger, and camera strap. Excellent condition.',
    price: 1899.00,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop',
    category: 'electronics',
    condition: 'like-new'
  }
];

// Test users
const testUsers = [
  {
    name: 'John Demo',
    email: 'john@demo.com',
    password: 'password123',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=200&auto=format&fit=crop'
  },
  {
    name: 'Sarah Test',
    email: 'sarah@demo.com',
    password: 'password123',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop'
  }
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Favorite.deleteMany({});
    console.log('Existing data cleared');

    // Create test users
    console.log('Creating test users...');
    const createdUsers = [];
    for (const userData of testUsers) {
      const user = await User.create(userData);
      createdUsers.push(user);
      console.log(`Created user: ${user.email}`);
    }

    // Create products
    console.log('Creating products...');
    const createdProducts = [];
    for (let i = 0; i < sampleProducts.length; i++) {
      const productData = {
        ...sampleProducts[i],
        seller: createdUsers[i % createdUsers.length]._id
      };
      const product = await Product.create(productData);
      createdProducts.push(product);
      console.log(`Created product: ${product.title}`);
    }

    // Create some favorites for demo user (john@demo.com)
    console.log('Creating favorites...');
    const demoUser = createdUsers[0];
    const favoritesToCreate = [createdProducts[1], createdProducts[3], createdProducts[5]];
    
    for (const product of favoritesToCreate) {
      await Favorite.create({
        user: demoUser._id,
        product: product._id
      });
      console.log(`Added favorite: ${product.title}`);
    }

    console.log('\n========================================');
    console.log('Database seeded successfully!');
    console.log('========================================');
    console.log('\nTest Credentials:');
    console.log('-----------------');
    console.log('User 1:');
    console.log('  Email: john@demo.com');
    console.log('  Password: password123');
    console.log('\nUser 2:');
    console.log('  Email: sarah@demo.com');
    console.log('  Password: password123');
    console.log('\nCreated:');
    console.log(`  - ${createdUsers.length} users`);
    console.log(`  - ${createdProducts.length} products`);
    console.log(`  - ${favoritesToCreate.length} favorites`);
    console.log('========================================\n');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run seed function
seedDatabase();



