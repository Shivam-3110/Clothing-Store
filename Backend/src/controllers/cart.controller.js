import cartModel from "../models/cart.model";

export async function addToCart(req, res) {
    try{
           const { productId, quantity, size } = req.body;
           const product = await cartModel.findById(productId);
           if (!product) {
               return res.status(404).json({ message: "Product not found" });
           }
           const selectedSize = product.sizes.find(s => s.size === size);
           if (!selectedSize) {
               return res.status(400).json({ message: "Invalid size" });
           }
           if (selectedSize.stock < quantity) {
               return res.status(400).json({ message: "Insufficient stock" });
           }
           let cart = await cartModel.findOne({ user: req.userId });
           if (!cart) {
               cart = new cartModel.create({ user: req.userId });
           }
           const productInCart = cart.products.find((p => p.product.toString() === productId) && (p.size === size))
          if(productInCart){
             
            if((productInCart.quantity + quantity) > selectedSize.stock){
                return res.status(400).json({ message: "Insufficient stock" });
            }
          await cartModel.updateOne(
            {
                user:req.user.userId,
                "products.product": productId,
                "products.size": size
            },
            {
                $inc: { "products.$.quantity": quantity }
            }
          )
             return res.status(200).json({
                message:"Product added to cart"
             })
          }

    }catch(err){
        console.error(err)
        res.status(500).json({
            message:"Internal server error"
        })
    }
}

export async function getCart(req, res) {
    try {
        const cart = await cartModel.findOne({ user: req.userId }).populate("products.product");
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }
        res.status(200).json(cart);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
}