const mongoose  = require('mongoose');
const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDb is Connected');
    }catch{
         console.log('Connection error',error);
         process.exit(1);
    }
}
module.exports= connectDB;