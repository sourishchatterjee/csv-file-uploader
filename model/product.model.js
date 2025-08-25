const mongoose= require("mongoose");

const productSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    title:{
        type:String,
        required:true,
        trim:true,
    },
    categoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"category",
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    

}, {
    timestamps:true,
    versionKey:false,
});


module.exports= mongoose.model("product", productSchema);