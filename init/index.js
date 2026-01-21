const mongoose = require('mongoose');
const initdata = require('./data.js');
const Listing = require('../models/listing');   

main().then(() => 
    console.log("MongoDB connection successful") 
)
.catch(err => 
    console.log(err)
);   

async function main() {
  
    await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');
    console.log("Connected to MongoDB");
   
}

const insertData = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("Data inserted");
}   

insertData();

