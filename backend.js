const express = require('express');
const cors = require('cors'); 
const { MongoClient } = require("mongodb");
const app = express();
const port = 3000;
require('dotenv').config();

app.use(cors());
app.use(express.json());

app.post('/login', (req, res) => {
    console.log(req.body); 
    console.log('hello world');
    res.send('Received!');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

const uri = process.env.MONGO_URI; 

const client = new MongoClient(uri);