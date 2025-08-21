require('dotenv').config();
const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3001;


const uri = process.env.MONGO_URI;
if (!uri) {
  console.error("❌ Please add MONGO_URI to your .env file");
  process.exit(1);
}

const client = new MongoClient(uri);

async function main() {
  try {
  
    await client.connect();
    console.log("Connected to MongoDB Atlas");

   
    const db = client.db("social_media");

    app.get("/", (req, res) => {
      res.json({ message: "Successfully connected to the database!" });
    });

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  }
}

main();