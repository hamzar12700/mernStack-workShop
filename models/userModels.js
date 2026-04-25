import mongoose from "mongoose";

let userSchema = mongoose.Schema({
    title: {
        type: String,
        require : true,
    },
    price: {
        type: Number,
         require : true,
    },
    description: {
        type: String,
         require : true,
    },
    category: {
        require : true,
        type: String,
        enum: ['dinner', 'lunch', 'breakfast']
    },
    url: {
        type: String,
        required : true
    }
})

let foodItem = mongoose.model('foodItems', userSchema);
export default foodItem