const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
    console.error("❌ OPENAI_API_KEY is missing in .env");
    process.exit(1);
}

// --- Build the prompt ---
function buildPrompt(tasks) {
    return `You are a task prioritization expert.
Return ONLY valid JSON.
Format: [{"task":"...","priority":"High|Medium|Low","category":"Work|Home|Personal"}]
Prioritize based on urgency and importance.
Here are the tasks: ${tasks.join(", ")}
Make sure output is valid JSON.`;
}
async function run() {
    try {

        //  Prioritize API Endpoint
        app.post("/prioritize", async (req, res) => {
            console.log("➡️ /prioritize", req.body);
            try {
                const { tasks } = req.body;

                if (!Array.isArray(tasks) || tasks.length === 0) {
                    return res.status(400).json({ error: "tasks must be a non-empty array" });
                }

                const prompt = buildPrompt(tasks);

                const response = await fetch("https://api.openai.com/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${OPENAI_API_KEY}`,
                    },
                    body: JSON.stringify({
                        model: "gpt-4o-mini",
                        messages: [{ role: "user", content: prompt }],
                        temperature: 0.2,
                        max_tokens: 500,
                    }),
                });

                if (!response.ok) {
                    const text = await response.text();
                    console.error("❌ LLM error:", text);
                    return res.status(502).json({ error: "AI service error", details: text });
                }

                const data = await response.json();
                const assistant = data.choices?.[0]?.message?.content;

                if (!assistant) {
                    return res.status(500).json({ error: "No AI response received" });
                }

                let parsed;
                try {
                    parsed = JSON.parse(assistant);
                } catch (err) {
                    // Try to recover if AI added extra text
                    const jsonStart = assistant.indexOf("[");
                    const jsonEnd = assistant.lastIndexOf("]");
                    if (jsonStart !== -1 && jsonEnd !== -1) {
                        parsed = JSON.parse(assistant.slice(jsonStart, jsonEnd + 1));
                    } else {
                        throw new Error("Invalid JSON from AI");
                    }
                }
                console.log("✅ Prioritized tasks:", parsed);
                res.json({ prioritized: parsed });
            } catch (err) {
                console.error("❌ Server error:", err);
                res.status(500).json({ error: "Internal server error" });
            }
        });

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
