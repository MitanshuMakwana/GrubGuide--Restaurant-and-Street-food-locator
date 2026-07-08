const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, enum: ["Restaurant", "Street Food"] }, // Ensure correct type
    cuisine: { type: String, required: true, trim: true },
    city: { type: String, required: true, enum: ["Ahmedabad", "Gandhinagar"] }, // Only valid cities
    area: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    contact: { 
        type: String, 
        required: true, 
        validate: {
            validator: function(v) {
                return /^\d{10}$/.test(v); // Ensures only 10-digit numbers
            },
            message: props => `${props.value} is not a valid phone number!`
        }
    },
    timing: { type: String, required: true }, // Could be improved to store array of timings
    images: [{ type: String, required: true }], // Allow multiple images
}, { timestamps: true }); // Adds createdAt and updatedAt fields

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
module.exports = Restaurant;
