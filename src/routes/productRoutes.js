


const express = require('express');

const router = express.Router();

const { 
         sendProducts,sendProductById,createProduct,
            deleteProduct,updateProduct,addToCart
        
      }   = require('../controller/productController');
// const { useDebugValue } = require('react');






router.get('/', sendProducts); 
router.get('/:id',sendProductById);
router.post('/', createProduct);
router.post('/cart', addToCart);
router.delete('/:id', deleteProduct); 
router.patch('/:id',updateProduct)




module.exports = router;
