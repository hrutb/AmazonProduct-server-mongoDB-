const mongoose = require('mongoose'); 


 const productSchema= new mongoose.Schema({
                 
             product_name:{ 
                  required:true,
                  trim:true,
                  type:String,
                  minlength:[5,'Product category must be of at least 4 character'],
                  maxlength:[40,'Product category must be of at most 20 character']  
                },
                
            discounted_price:{ 
                required:true,
                trim:true,
                type:Number,
             },
            
             
            category:{ 
                     type:String,
                     required:true,
                     trim:true,
                     minlength:[5,'Product category must be of at least 4 character'],
                     maxlength:[40,'Product category must be of at most 20 character']
                },

            image:{ 
                     type:Array,
                     required:true,
                     trim:true,
                  },
               description:{ 
                    type:String , 
                    required:true ,
                    trim:true 
               }  ,
               retail_price:{ 
                  type:Number ,
                  required:true

               } ,
               overall_rating:{ 
                   type:Number | String,
                   required:true, 

               } ,
               is_FK_Advantage_product:{ 
                   type:Boolean
               },
               product_rating:{ 
                   type:String
               },
                brand:{ 
                   type:String ,
                   maxlength:[2,"Minimum  2 characters required"]                 
               } ,
               product_specifications:[ 
                   { 
                      key:String,
                      value:String
                   }
               ]
               },


                  { 
                    timestamps:true
                 }) 

 module.exports =mongoose.model('Products', productSchema);






//  {
//   _id: ObjectId('6b13bc58890d733257f10578'),
//   uniq_id: 'c2d766ca982eca8304150849735ffef9',
//   crawl_timestamp: '2016-03-25 22:59:23 +0000',
//   product_url: 'http://www.flipkart.com/alisha-solid-women-s-cycling-shorts/p/itmeh2ffvzetthbb?pid=SRTEH2FF9KEDEFGF',
//   product_name: 'Alisha Solid Women\'s Cycling Shorts',
//   product_category_tree: [
//     'Clothing >> Women\'s Clothing >> Lingerie, Sleep & Swimwear >> Shorts >> Alisha Shorts >> Alisha Solid Women\'s Cycling Shorts'
//   ],
//   pid: 'SRTEH2FF9KEDEFGF',
//   retail_price: NumberInt('999'),
//   discounted_price: NumberInt('379'),
//   image: [
//     'http://img5a.flixcart.com/image/short/u/4/a/altht-3p-21-alisha-38-original-imaeh2d5vm5zbtgg.jpeg',
//     'http://img5a.flixcart.com/image/short/p/j/z/altght4p-26-alisha-38-original-imaeh2d5kbufss6n.jpeg',
//     'http://img5a.flixcart.com/image/short/p/j/z/altght4p-26-alisha-38-original-imaeh2d5npdybzyt.jpeg',
//     'http://img5a.flixcart.com/image/short/z/j/7/altght-7-alisha-38-original-imaeh2d5jsz2ghd6.jpeg'
//   ],
//   is_FK_Advantage_product: false,
//   description: 'Key Features of Alisha Solid Women\'s Cycling Shorts Cotton Lycra Navy, Red, Navy,Specifications of Alisha Solid Women\'s Cycling Shorts Shorts Details Number of Contents in Sales Package Pack of 3 Fabric Cotton Lycra Type Cycling Shorts General Details Pattern Solid Ideal For Women\'s Fabric Care Gentle Machine Wash in Lukewarm Water, Do Not Bleach Additional Details Style Code ALTHT_3P_21 In the Box 3 shorts',
//   product_rating: 'No rating available',
//   overall_rating: 'No rating available',
//   brand: 'Alisha',
//   product_specifications: '{"product_specification"=>[{"key"=>"Number of Contents in Sales Package", "value"=>"Pack of 3"}, {"key"=>"Fabric", "value"=>"Cotton Lycra"}, {"key"=>"Type", "value"=>"Cycling Shorts"}, {"key"=>"Pattern", "value"=>"Solid"}, {"key"=>"Ideal For", "value"=>"Women\'s"}, {"value"=>"Gentle Machine Wash in Lukewarm Water, Do Not Bleach"}, {"key"=>"Style Code", "value"=>"ALTHT_3P_21"}, {"value"=>"3 shorts"}]}'
// }