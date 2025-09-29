const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;


async function run() {
    try {

        

    } catch (error) {
        console.error("connection error:", error);
    }
}

run().catch(console.dir);

// --- Basic route ---
app.get('/', (req, res) => {
    res.send("Server is Running...");
});

// --- Start server ---
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
