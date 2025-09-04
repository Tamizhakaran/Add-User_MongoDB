//people_server - server (index.js)
//steps we do
//1. Load the packages (mongoose, express, cors)
//2. create express app
//3.Connect to MongoDB - (mongoose.connect)
//4. Create models
//5. API Endpoints - /Routes
//6. start the server

//step 1: Load the packages 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//step 2: Create the express app
const app = express();
//Tell the app: "if any request has JSON data, please understand"
app.use(express.json());
//Tell the app: "Allow other URL's to interact and share"
app.use(cors());
//step 3: connect to MongoDB
mongoose.connect("mongodb://localhost:27017/testdb")
//if connection works
.then(() => console.log("MongoDB connected"))
//if connection fails
.catch(err => console.log ("MongoDB Error", err));

//step 4: Define Models 
const person = mongoose.model("person", new mongoose.Schema({name: String, age: Number},"people"));

//step 5: Define CRUD Routes GET/POST/PUT/DELETE

//READ - (GET request)
//when user goes to server URL with GET method -> Fetch all peaple from MongoDB, 
//Sort name and send back as JSON to browser
app.get("/", async (_req,res) => {
try{
    const people = await person.find().sort({name: 1});
    res.json(people);
} catch(e){
    res.status(500).json({error: e.message});
  }
});

app.post("/", async (req,res) => {
try{
    const people = await person.create(
      {
        name: req.body.name,
        age:Number(req.body.age)
      }
    );
    res.status(201).json(people);

} catch(e){
    res.status(400).json({error: e.message});
  }
});

//step 6: Start the Server
//Tell Express to start listening on port 4000
app.listen(4000, () => console.log("Express Server is running in 4000 port"))