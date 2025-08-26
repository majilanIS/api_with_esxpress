import express from 'express';
import cors from 'cors'
import User from './models/Users.js'; 
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import conncetDB from './config/mongoDB.js';
import authMiddleware from './middleware/authMiddleware.js';

const port = 2025;
const app = express();
app.use(cors());

// Middleware to parse JSON
app.use(express.json());

//mongoDB 
conncetDB
   
// add data
// const users = []

//register the user
app.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
        res.send('Missing details!')
    }
    // check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    const savedUser = await user.save();
    res.status(201).json(savedUser);

  }catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//login after the registeration
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
        res.send('Missing details!')
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user)
         return res.status(404).json({ message: "User not found" });

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid credentials" });

    // Create token
    const token = jwt.sign({ id: user._id, email: user.email }, "SECRET_KEY", { expiresIn: "1h" });

    res.json({ message: "Login successful", token });
  } catch (err) {
     res.status(500).json({ message: err.message });
  }
});

//to the main target
app.get('/dashboard', authMiddleware, (req, res) => {
  try {
      res.json({ message: "Welcome to your profile", user: req.user });
  } catch (error) {
      res.json({ message:  error.message })
  }
});

app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
