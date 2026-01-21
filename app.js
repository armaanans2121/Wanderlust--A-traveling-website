const express = require('express');
const app = express();
const port = 3000; 
const mongoose = require('mongoose'); 
const Listing = require('./models/listing');
const path = require('path');   
const methodOverride = require('method-override');

const ejsMate = require('ejs-mate');

app.engine('ejs', ejsMate);


app.use(methodOverride('_method')); 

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

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));  
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
    res.send("Home page requested");  
});

// All listings route
app.get("/listings", async (req, res) => {
    const allListing = await Listing.find({});
    res.render("listing/index.ejs", { allListing });
});

// New listing route
app.get("/listings/new", async (req, res) => {
    res.render("listing/new.ejs");
});

// show individual listing route    
app.get("/listings/:id", async (req, res) => {
    const { id} = req.params;
    const listing =  await Listing.findById(id);
    res.render("listing/show.ejs", { listing });
});
// add new data
app.post("/listings", async (req, res , next) => {
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});


// edit listing route
app.get("/listings/:id/edit", async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listing/edit.ejs", { listing });
});

// update listing route
app.put("/listings/:id", async (req, res) => {
    const { id } = req.params;
    const updatedListing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true });
    res.redirect("/listings");
});

// delete listing route
app.delete("/listings/:id", async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});

app.use((req, res) => {
  res.send("404");
});
 


app.use((err, req, res, next) => {
    const { statusCode = 500 } = err;
    if (!err.message) err.message = 'Oh No, Something Went Wrong!'
    res.status(statusCode).render('error', { err });
}); 

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});