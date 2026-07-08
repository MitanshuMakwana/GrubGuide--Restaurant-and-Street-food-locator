const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const path = require('path');
require('dotenv').config();
const multer = require('multer');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');

const router = express.Router();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve uploaded images
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
        






// Session Middleware
app.use(session({
    secret: 'your-secret-key', // Change this to a secure secret key
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set secure: true if using HTTPS
}));

// MongoDB Connection
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/restro';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB connected successfully'))
    .catch(err => {
        console.error('❌ MongoDB connection error:', err);
        process.exit(1);
    });


// 🟢 User Schema
const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minlength: 8, maxlength: 8 },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// 🟢 Authentication Middleware
function isAuthenticated(req, res, next) {
    if (req.session.user) {
        next(); // User is logged in, proceed
    } else {
        res.redirect('/login.html'); // Redirect to login page if not authenticated
    }
}

// 🟢 Check Username Uniqueness Route
app.get('/api/check-username', async (req, res) => {
    const { username } = req.query;
    try {
        const existingUser = await User.findOne({ username });
        res.json({ exists: !!existingUser });
    } catch (error) {
        console.error('❌ Error checking username:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// 🟢 Registration Route
app.post('/api/register', async (req, res) => {
    try {
        const { firstName, lastName, email, phone, username, password } = req.body;

        if (!firstName || !lastName || !email || !phone || !username || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ error: 'Password must be exactly 8 characters long and contain at least one letter, one number, and one special character (!@#$%^&*)' });
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail) return res.status(400).json({ error: 'Email already registered' });

        const existingUsername = await User.findOne({ username });
        if (existingUsername) return res.status(400).json({ error: 'Username already taken' });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ firstName, lastName, email, phone, username, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: '✅ Registration successful' });

    } catch (error) {
        console.error('❌ Registration error:', error);
        res.status(500).json({ error: 'Server error during registration' });
    }
});

// 🟢 Login Route
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Incorrect password' });
        }

        req.session.user = { username: user.username, email: user.email };
        res.status(200).json({ message: '✅ Login successful', user: req.session.user });

    } catch (error) {
        console.error('❌ Login error:', error);
        res.status(500).json({ error: 'Server error during login' });
    }
});

// 🟢 Logout Route
app.get('/api/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.redirect('/login.html');
    });
});

// 🟢 Check Authentication Status
app.get('/api/check-auth', (req, res) => {
    if (req.session.user) {
        res.json({ authenticated: true, user: req.session.user });
    } else {
        res.json({ authenticated: false });
    }
});

// 🟢 Restaurant shorting based on the location
app.get('/api/restaurants', (req, res) => {
    const { category, area } = req.query;

    if (!category || !area) {
        return res.status(400).json({ error: "Category and Area are required" });
    }

    // Mock database of restaurants categorized by type and area
    const allRestaurants = {
        Italian: {
            "Sindhu Bhawan": ["Pizza Express", "Little Italy", "La Pinoz"],
            "Navrangpura": ["Pasta Street", "Olive Garden"],
            "Satellite": ["Domino's", "Pizza Hut"],
            "SG Highway": ["Amore Italiano"],
        },
        Chinese: {
            "Sindhu Bhawan": ["Chow Mein Hub", "China Town"],
            "Navrangpura": ["Wok This Way", "Dragon House"],
            "Satellite": ["Yo China", "Mainland China"],
        }
    };

    // Fetch restaurants for the selected category
    const categoryRestaurants = allRestaurants[category] || {};

    // Prioritize restaurants from the selected area
    let sortedRestaurants = [];

    if (categoryRestaurants[area]) {
        sortedRestaurants = [...categoryRestaurants[area]]; // Add selected area's restaurants first
    }

    // Add remaining restaurants (from other areas)
    for (const location in categoryRestaurants) {
        if (location !== area) {
            sortedRestaurants.push(...categoryRestaurants[location]);
        }
    }

    if (sortedRestaurants.length === 0) {
        return res.json({ restaurants: [] });
    }

    return res.json({ restaurants: sortedRestaurants });
});

// 🟢 Redirect to Login if Not Authenticated
app.get('/', (req, res) => {
    if (req.session.user) {
        res.redirect('/index.html');
    } else {
        res.redirect('/login.html');
    }
});

// 🟢 Protect Home Page & Other Pages
app.get('/index.html', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 🟢 Table Booking Schema
const bookingSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    date: { type: String, required: true }, // Format: YYYY-MM-DD
    time: { type: String, required: true }, // Format: HH:MM
    guests: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);

// 🟢 Table Booking Route (POST)
app.post('/api/book-table', async (req, res) => {
    try {
        const { name, email, phone, date, time, guests } = req.body;

        if (!name || !email || !phone || !date || !time || !guests) {
            return res.status(400).json({ error: "All fields are required" });
        }

        if (!/^\d{10}$/.test(phone)) {
            return res.status(400).json({ error: "Invalid phone number. Must be 10 digits." });
        }

        let today = new Date().toISOString().split("T")[0];
        if (date < today) {
            return res.status(400).json({ error: "Please select a future date." });
        }

        const newBooking = new Booking({ name, email, phone, date, time, guests });
        await newBooking.save();

        res.status(201).json({ message: "✅ Table booked successfully!", booking: newBooking });
    } catch (error) {
        console.error("❌ Table Booking Error:", error);
        res.status(500).json({ error: "Server error during table booking" });
    }
});

// 🟢 Fetch All Table Bookings (GET)
app.get('/api/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        console.error("❌ Fetching Bookings Error:", error);
        res.status(500).json({ error: "Server error while fetching bookings" });
    }
});

// 🟢 Serve Frontend (table-booking.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'table-booking.html'));
});

// 🟢 Restaurant Rating Schema
const ratingSchema = new mongoose.Schema({
    restaurantName: { type: String, required: true, unique: true },
    ratings: [Number],
    comments: [String],
});

const Rating = mongoose.model("Rating", ratingSchema);

// 🟢 API: Submit a Rating
app.post("/api/submit-rating", async (req, res) => {
    try {
        const { restaurantName, rating, comment } = req.body;

        if (!restaurantName || !rating) {
            return res.status(400).json({ error: "Restaurant name and rating are required." });
        }

        let restaurantRating = await Rating.findOne({ restaurantName });

        if (!restaurantRating) {
            restaurantRating = new Rating({ restaurantName, ratings: [], comments: [] });
        }

        restaurantRating.ratings.push(parseFloat(rating));

        if (comment) {
            restaurantRating.comments.push(comment);
        }

        await restaurantRating.save();

        // ✅ Calculate updated average rating
        const avgRating = (
            restaurantRating.ratings.reduce((sum, r) => sum + r, 0) / restaurantRating.ratings.length
        ).toFixed(1);

        res.json({ message: "✅ Rating submitted successfully!", avgRating });
    } catch (error) {
        console.error("❌ Error submitting rating:", error);
        res.status(500).json({ error: "Internal Server Error", details: error.message });
    }
});

// 🟢 API: Get Overall Rating for a Restaurant
app.get("/api/get-rating/:restaurantName", async (req, res) => {
    try {
        const { restaurantName } = req.params;
        const restaurantRating = await Rating.findOne({ restaurantName });

        if (!restaurantRating || restaurantRating.ratings.length === 0) {
            return res.json({ avgRating: "No ratings yet" });
        }

        const avgRating = (
            restaurantRating.ratings.reduce((sum, r) => sum + r, 0) / restaurantRating.ratings.length
        ).toFixed(1);

        res.json({ avgRating });
    } catch (error) {
        console.error("❌ Error fetching rating:", error);
        res.status(500).json({ error: "Internal Server Error", details: error.message });
    }
});


// Routes
const restaurantRoutes = require('./routes/restaurantRoutes');
app.use('/api', restaurantRoutes);



const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/uploads/"); // Store images in public/uploads/
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

app.post("/api/register-restaurant", upload.single("image"), async (req, res) => {
    try {
        console.log("✅ Received request to register restaurant.");
        console.log("📦 Request Body:", req.body);
        console.log("📂 Uploaded File:", req.file);

        const { name, type, cuisine, city, area, location, contact, timing } = req.body;
        
        if (!name || !type || !cuisine || !city || !area || !location || !contact || !timing || !req.file) {
            console.log("❌ Missing required fields!");
            return res.status(400).json({ success: false, message: "All fields are required!" });
        }

        console.log("✅ All fields received correctly.");

        const imagePath = `/uploads/${req.file.filename}`;
        console.log("📸 Image Path:", imagePath);

        const newRestaurant = new Restaurant({
            name, type, cuisine, city, area, location, contact, timing, image: imagePath
        });

        await newRestaurant.save();
        console.log("✅ Restaurant successfully saved in MongoDB!");

        res.json({ success: true, message: "Restaurant registered successfully!" });

    } catch (error) {
        console.error("❌ Error in API:", error);
        res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
    }
});



// Serve contact page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// POST route to send email
app.post('/send-mail', (req, res) => {
    const { name, email, message, to } = req.body;

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'yourEmail@gmail.com',
            pass: 'yourAppPassword', // Use App Password, not normal password
        },
    });

    const mailOptions = {
        from: email,
        to: to,
        subject: `Message from ${name}`,
        text: message,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error(error);
            res.status(500).send('Failed to send email.');
        } else {
            console.log('Email sent: ' + info.response);
            // res.send('Email sent successfully!');

             // Redirect to the homepage (index.html) after the email is sent successfully
            res.redirect('/'); // Redirect to the contact page after sending email
        }
    });
});



// 🟢 Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
