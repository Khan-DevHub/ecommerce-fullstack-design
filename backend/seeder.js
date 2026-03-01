const mongoose = require('mongoose');
const dotenv = require('dotenv');
// Using the name 'Product' here must match what you use below
const Product = require('./models/Product'); 

dotenv.config();

// Connect to MongoDB (Important: Check your .env has MONGO_URI)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected for seeding..."))
  .catch(err => console.log("Connection error:", err));

const sampleProducts = [
    { 
        name: 'Classic Sneakers', 
        price: 85.00, 
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 
        description: 'Comfortable daily wear sneakers with a sleek finish.', 
        category: 'Shoes', 
        stock: 10 
    },
    { 
        name: 'Leather Watch', 
        price: 120.00, 
        image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500', 
        description: 'Elegant timepiece featuring a genuine leather strap.', 
        category: 'Accessories', 
        stock: 5 
    },
    { 
        name: 'Cotton Hoodie', 
        price: 45.00, 
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', 
        description: 'Warm and cozy hoodie made from 100% organic cotton.', 
        category: 'Apparel', 
        stock: 20 
    }
];
const importData = async () => {
    try {
        // This is where it was crashing:
        await Product.deleteMany(); 
        await Product.insertMany(sampleProducts);
        
        console.log(' Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error with data import:', error);
        process.exit(1);
    }
};

importData();