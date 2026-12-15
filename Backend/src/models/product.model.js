import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
   title: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100,
   },
   description: {
      type: String,
        required: true,
        minlength: 10,
        maxlength: 1000,
   },
   images:{
    type :[ {
    type: String
   } ] ,

   validate:{
      validator:images => images.length <=5,
      message: 'You can upload a maximum of 5 images'
   }
   } ,
   price:{
        amount: {
          type: Number,
          required: true,
          min: 0
        },
        currency: {
          type: String,
          required: true,
          enum: ['USD', 'EUR', 'INR'],
          default: 'INR' // Add more currencies as needed
        }
   },
   sizes:[
    { size: {
        type: String,
        enum: ['XS','S', 'M', 'L', 'XL', 'XXL'],
        required: true,
    } ,
    
      Stock : {
        type: Number,
        required: true,
        min: 0
    }
}
   ],
   seller:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    required: true
   },
   unlisted: {
    type: Boolean,
    default: false
  }

})

const ProductModel = mongoose.model('Products', productSchema);

export default ProductModel;