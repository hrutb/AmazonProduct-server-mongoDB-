



const Product = require('../model/productModel');

const Cart = require('../model/Cart');


async function sendProducts(req,res){ 

    try{ 
      // QueryParams
       const nameVal = req.query.name  || ""; 
       const categoryVal = req.query.category || '';        
       
       const search = req.query.search|| ""; 
      //  server side pagignation
        const page = parseInt(req.query.page)|| 1;
        const limit  =parseInt(req.query.limit)||25; 

        const skip = (page-1)* limit;

         let filter ={} 
          
         if(nameVal){ 
             filter.name ={$regex:nameVal, $options:'i'};
         } 
          
           if(categoryVal){ 
             filter.category ={$regex:categoryVal, $options:'i'};
                
           } 
           
           if(search){ 
                filter.$or =[ 
                    {name:{$regex:search, $options:'i'}} ,
                    {category:{$regex:search,$options:'i'}},
                    {price:!isNaN(search)? Number(search): -1 } 
                ]
           }
        
      let products  = await Product.find(filter).sort({createdAt:-1}).skip(skip).limit(limit);
         res.status(200).json({ 
                success:true,
                data:products,
                count:products.length   ,
                currentPage:page ,
                limit:limit              
          })
            


        }catch(err){
            res.status(500).json({ 
                success:false,
                message:err.message           
              })  
        }
} 

async function sendProductById(req,res){
        try{ 
            let product = await Product.findById(req.params.id);     
            if(!product){ 
                  return res.status(404).json({ 
                       success:false,
                       message:'product with this id is not found...!'
                  })
            }
            res.status(200).json({ 
                       success:true,
                       data:product
                  })
             
               

           }catch(err){ 
            res.status(500).json({ 
                     success:false,
                     message:err.message
                })
          
          }
}

async function createProduct(req,res){


   try{  

     const product = await Product.create(req.body);

     res.status(201).json({ 
               success:true,
               data:product
     })
     
   }catch(e){ 
            if(e.name==="ValidationError"){ 
                 res.status(400).json({ 
                      success:false,
                       message:'Validation failed',
                       error:Object.values(e.errors).map(err=>err.message) // this will give me the new array of different errors
                   })
            }    
            return res.status(500).json({
                success: false,
                message: e.message
            });
    }
} 


async function deleteProduct(req,res){ 
         try { 
          const deleteProduct = await Product.findByIdAndDelete(req.params.id); 
 
             if(!deleteProduct){ 
                   return res.status(404).json({ 
                          success:false,
                          message:"Product not found",
                  })
             }             
          return res.status(200).json({ 
               success:true,
               message:"deleted successfully",
               data: deleteProduct        
          })

        }catch(err){ 
         
            res.status(500).json({ 
                  success:false,
                  message:'Internal server Error'     
             })
        }
}


async function updateProduct(req,res){
           try{ 
             const updateProduct = await Product.findByIdAndUpdate(
                                  req.params.id,
                                  req.body,
                                  { 
                                    new:true, // return the  updateed document, not old one 
                                    runValidators:true // enforce schema validation on update

                                  }
                                ); 
                
               if(!updateProduct){ 
                   return res.status(404).json({ 
                        success:false,
                        mesasge:'Product not found'
                     })
                }                  
                   return res.status(200).json({ 
                        success:true,
                        message:'Product updated successfully',
                        data:updateProduct       
                   })  


           }catch(e){ 
               if(e.name==="ValidationError"){ 
                   res.status(404).json({ 
                        success:false,
                        message:"Validation Error",
                        error:Object.values(e.errors).map(err=>err.message)
                     })   
                }


              return res.status(500).json({ 
                  success:false,
                  message:'Internal server Error',
                  error: e.message
                })   
           }
}



async function addToCart(req, res) {

    try {

        const { userId, productId } = req.body;

        // Validate input
        if (!userId || !productId) {
            return res.status(400).json({
                success: false,
                message: "UserId and ProductId are required"
            });
        }

        // Check product exists
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Find user's cart
        let cart = await Cart.findOne({ userId });

        if (cart) {

            // Check product already exists in cart
            const existingProduct = cart.products.find(
                item => item.productId.toString() === productId
            );

            if (existingProduct) {

                // Increase quantity
                existingProduct.quantity += 1;

            } else {

                // Add new product
                cart.products.push({
                    productId,
                    quantity: 1
                });

            }

        } else {

            // Create new cart
            cart = new Cart({
                userId,
                products: [
                    {
                        productId,
                        quantity: 1
                    }
                ]
            });

        }

        await cart.save();

        res.status(200).json({
            success: true,
            message: "Product added to cart successfully",
            data: cart
        });

    } catch(error){

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}


module.exports = { 
         sendProducts,sendProductById,createProduct,
         deleteProduct,updateProduct,addToCart
        
        }
