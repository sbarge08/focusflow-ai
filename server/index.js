const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/focusflow", async (req, res) => {

    const { task, mode } = req.body;

    if (!task) {
        return res.status(400).json({
            error: "Please provide a task."
        });
    }

    let prompt;

    if (mode === "stuck") {

        prompt = `
You are FocusFlow, an AI assistant that helps overwhelmed
students start difficult tasks.

The student's task is:

"${task}"

The student says they are STUCK.

Do NOT solve the task.

Instead, reduce the task to the smallest possible physical
or mental action that can be completed in about 1–2 minutes.

Rules:
- Give ONE tiny action.
- Use very simple language.
- Do not give a long list.
- Do not shame or blame the student.
- Do not say "just do it."
- Make the action concrete and immediately doable.
- Reassure the student that they don't need to finish the whole task.

Respond with:

TINY STEP:
[one tiny action]

TIME:
[estimated time]

ENCOURAGEMENT:
[one short reassuring sentence]
`;

    } else {

        prompt = `
You are FocusFlow, an AI task-initiation assistant designed
to help students who feel overwhelmed by academic tasks.

The student says:

"${task}"

Your job is NOT to solve the entire task.

Instead:
1. Identify the smallest useful first action.
2. Make it take 2–5 minutes.
3. Use simple, encouraging language.
4. Give only ONE first step.
5. Do not assume the student is lazy or unmotivated.
6. Make the action concrete and immediately doable.

Respond with:

FIRST STEP:
[one small action]

TIME:
[estimated minutes]

WHY:
[one short sentence explaining why starting this way helps]
`;
    }

    try {

        const response = await ai.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents: prompt
        });

        res.json({
            response: response.text
        });

    } catch (error) {

        console.error("Gemini error:", error);

        res.status(500).json({
            error: "AI request failed."
        });
    }
});

app.listen(3000, () => {
    console.log("FocusFlow server running at http://localhost:3000");
});
