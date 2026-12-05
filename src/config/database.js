const mongoose = require('mongoose')

const connectDB = async ()=>{ 
    
        try{ 
             await mongoose.connect('mongodb+srv://hrutwikbaraskar_db_user:yflMHBIMl9Dj4R74@cluster0.zor0khv.mongodb.net/');
             console.log('MongoDB Connected');
        
        }catch(err){
             console.log(err.message);
        }

        
} 




module.exports = connectDB ; 























