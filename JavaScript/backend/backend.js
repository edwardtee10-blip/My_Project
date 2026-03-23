// Variables (const)
const express = require('express');
const cors = require('cors'); 
const { MongoClient } = require("mongodb");
const bcrypt = require('bcrypt');
const app = express();
const port = 3000;

require('dotenv').config();

app.use(cors());
app.use(express.json());

app.post('/login', async(req, res) => {
    console.log(req.body); 
    const hashedPassword = await bcrypt.hash(req.body.password, 12);

    await run(hashedPassword, req.body.userName, res);
    res.send('Received!');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

const uri = process.env.MONGODB_URI; 
const client = new MongoClient(uri);

async function run(password, username, res) {
    try {
        await client.connect();

        const DB = client.db('Client_Password_DB');
        const users = DB.collection('User_Password_Data');

        const newUser = {
            password: password,
            Username: username
        };

        try {
            const result = users.insertOne(newUser);
            res.status(201).send('Succesfully store data!')
        } catch (error) {
            console.error("Failed to save user:", error);
            res.status(500).send("Database error occurred.");
        }

    } catch (err) {
        console.error("Database error:", err);
    } finally {

    }
}

const data = new Promise((resolve, reject) => {

});