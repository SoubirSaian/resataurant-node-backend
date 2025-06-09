import mongoose from "mongoose";


const categorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true,'Category title is required']
    },
    imgUrl: {
        type: String,
        default: 'img url'
    }
},{timestamps: true});

const categoryModel = mongoose.models.Category || mongoose.model("Category",categorySchema);

export default categoryModel;