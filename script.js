const taskInput = document.getElementById("task");
async function breakDownTask() {

    const task = taskInput.value.trim();
    const result = document.getElementById("result");

    if (!task) {
        result.innerHTML = `
            <p>Please tell me what you're trying to accomplish.</p>
        `;
        return;
    }

    result.innerHTML = `
        <h2>Thinking...</h2>
        <p>FocusFlow is finding your smallest first step.</p>
    `;

    try {

        const response = await fetch("http://localhost:3000/api/focusflow", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                task: task
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed.");
        }

        result.innerHTML = `
            <h2>Your first step</h2>

            <p>${data.response.replace(/\n/g, "<br>")}</p>

            <button onclick="stuck()">
                I'm stuck
            </button>

            <button onclick="showFeedback()">
                I'm done
            </button>
        `;

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <h2>Something went wrong</h2>

            <p>
                Make sure the FocusFlow server is running.
            </p>

            <p>
                Error: ${error.message}
            </p>
        `;
    }
}


async function stuck() {

    const task = taskInput.value.trim();
    const result = document.getElementById("result");

    result.innerHTML = `
        <h2>Let's make it smaller.</h2>
        <p>FocusFlow is finding an even smaller starting point...</p>
    `;

    try {

        const response = await fetch("http://localhost:3000/api/focusflow", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                task: task,
                mode: "stuck"
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed.");
        }

        result.innerHTML = `
            <h2>Let's make it smaller.</h2>

            <p>${data.response.replace(/\n/g, "<br>")}</p>

            <button onclick="startFocusTimer()">
                Start 5-minute focus sprint
            </button>
        `;

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <h2>Something went wrong</h2>
            <p>${error.message}</p>
        `;
    }
}
let timeLeft = 300;
let timerInterval;

function startFocusTimer() {

    const result = document.getElementById("result");

    result.innerHTML = `
        <h3 id="timer">
            05:00
        </h3>
    `;

    timerInterval = setInterval(function() {

        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        document.getElementById("timer").innerText =
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            document.getElementById("timer").innerText =
                "Focus sprint complete! 🎉";
        }

    }, 1000);
}
function showFeedback() {

    const result = document.getElementById("result");

    result.innerHTML += `
        <hr>

        <h3>How did that step feel?</h3>

        <button onclick="feedback('easy')">
            Easy
        </button>

        <button onclick="feedback('okay')">
            Okay
        </button>

        <button onclick="feedback('hard')">
            Hard to start
        </button>
    `;
}
function feedback(level) {

    const result = document.getElementById("result");

    if (level === "easy") {

        result.innerHTML = `
            <h2>Nice work.</h2>

            <p>
                Great! You're ready for the next small step.
            </p>

            <button onclick="nextStep()">
                Give me the next step
            </button>
        `;

    } else if (level === "okay") {

        result.innerHTML = `
            <h2>Good progress.</h2>

            <p>
                Let's keep the next step small.
            </p>

            <button onclick="nextStep()">
                Give me the next step
            </button>
        `;

    } else {

        result.innerHTML = `
            <h2>That's okay.</h2>

            <p>
                Let's reduce the difficulty.
            </p>

            <button onclick="makeEvenSmaller()">
                Make it even smaller
            </button>
        `;
    }
}
function nextStep() {

    const result = document.getElementById("result");

    result.innerHTML = `
        <h2>Next small step</h2>

        <p>
            Spend five minutes working on just one example.
        </p>

        <p>
            <strong>You don't need to finish it.</strong>
        </p>

        <button onclick="showFeedback()">
            I completed the step ✓
        </button>
    `;
}
function makeEvenSmaller() {

    const result = document.getElementById("result");

    result.innerHTML = `
        <h2>Let's make it tiny.</h2>

        <p>
            Forget the assignment for a moment.
        </p>

        <p>
            Just open the material and look at the first question.
        </p>

        <p>
            <strong>That's your only job right now.</strong>
        </p>

        <button onclick="startFocusTimer()">
            Start 5-minute focus sprint
        </button>
    `;
}