const express = require('express');
const multer = require('multer');
const path = require('path');
const Restaurant = require('../models/Restaurant');

const router = express.Router();

// Set up Multer for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Save images in 'uploads' folder
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // Unique file name
    }
});

const upload = multer({ storage: storage });

// 📌 Register Restaurant Route
router.post('/register-restaurant', upload.single('image'), async (req, res) => {
    try {
        const { name, type, cuisine, city, area, location, contact, timing } = req.body;
        const imagePath = req.file ? `/uploads/${req.file.filename}` : '';

        const newRestaurant = new Restaurant({
            name,
            type,
            cuisine,
            city,
            area,
            location,
            contact,
            timing,
            image: imagePath
        });

        await newRestaurant.save();
        res.json({ success: true, message: "Restaurant registered successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
