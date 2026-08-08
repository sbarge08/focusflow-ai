const taskInput = document.getElementById("task");

async function breakDownTask() {

    const task = taskInput.value.trim();
    const result = document.getElementById("result");

    if (!task) {

        result.innerHTML = `
            <div class="thinking">
                Tell me what you're trying to accomplish first.
            </div>
        `;

        return;
    }

    result.innerHTML = `
        <div class="thinking">
            <span class="thinking-dot"></span>
            FocusFlow is finding your smallest first step...
        </div>
    `;

    try {

        const response = await fetch(
            "http://localhost:3000/api/focusflow",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    task: task
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed.");
        }

        result.innerHTML = `
            <h2 class="result-title">
                Your first step
            </h2>

            <div class="ai-response">
                ${formatResponse(data.response)}
            </div>

            <button class="secondary" onclick="stuck()">
                I'm stuck
            </button>

            <button class="secondary" onclick="showFeedback()">
                I completed it ✓
            </button>
        `;

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <h2 class="result-title">
                Something went wrong
            </h2>

            <p>
                Make sure the FocusFlow server is running.
            </p>
        `;
    }
}


async function stuck() {

    const task = taskInput.value.trim();
    const result = document.getElementById("result");

    result.innerHTML = `
        <div class="thinking">
            <span class="thinking-dot"></span>
            Let's make the step smaller...
        </div>
    `;

    try {

        const response = await fetch(
            "http://localhost:3000/api/focusflow",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    task: task,
                    mode: "stuck"
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed.");
        }

        result.innerHTML = `
            <h2 class="result-title">
                Let's make it smaller.
            </h2>

            <div class="ai-response">
                ${formatResponse(data.response)}
            </div>

            <button class="primary" onclick="startFocusTimer()">
                Start a 5-minute focus sprint
            </button>
        `;

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <h2 class="result-title">
                Something went wrong
            </h2>

            <p>
                ${error.message}
            </p>
        `;
    }
}


function showFeedback() {

    const result = document.getElementById("result");

    result.innerHTML += `
        <hr>

        <h3>How did that step feel?</h3>

        <button class="secondary" onclick="feedback('easy')">
            Easy
        </button>

        <button class="secondary" onclick="feedback('okay')">
            Okay
        </button>

        <button class="secondary" onclick="feedback('hard')">
            Hard to start
        </button>
    `;
}


function feedback(level) {

    const result = document.getElementById("result");

    if (level === "easy") {

        result.innerHTML = `
            <h2 class="result-title">
                Nice work. 🎉
            </h2>

            <p>
                You're ready for the next small step.
            </p>

            <button class="primary" onclick="nextStep()">
                Give me the next step →
            </button>
        `;

    } else if (level === "okay") {

        result.innerHTML = `
            <h2 class="result-title">
                Good progress.
            </h2>

            <p>
                Let's keep the next step small.
            </p>

            <button class="primary" onclick="nextStep()">
                Give me the next step →
            </button>
        `;

    } else {

        result.innerHTML = `
            <h2 class="result-title">
                That's okay.
            </h2>

            <p>
                We can reduce the difficulty again.
            </p>

            <button class="primary" onclick="makeEvenSmaller()">
                Make it even smaller
            </button>
        `;
    }
}


function nextStep() {

    const result = document.getElementById("result");

    result.innerHTML = `
        <h2 class="result-title">
            Next small step
        </h2>

        <div class="ai-response">
            Spend five minutes working on just one example.
            <br><br>
            <strong>You don't need to finish it.</strong>
        </div>

        <button class="primary" onclick="startFocusTimer()">
            Start a 5-minute focus sprint
        </button>
    `;
}


function makeEvenSmaller() {

    const result = document.getElementById("result");

    result.innerHTML = `
        <h2 class="result-title">
            Let's make it tiny.
        </h2>

        <div class="ai-response">
            Forget the whole assignment for a moment.
            <br><br>
            Just open the material and look at the first question.
            <br><br>
            <strong>That's your only job right now.</strong>
        </div>

        <button class="primary" onclick="startFocusTimer()">
            Start a 5-minute focus sprint
        </button>
    `;
}


let timeLeft = 300;
let timerInterval;

function startFocusTimer() {

    const result = document.getElementById("result");

    clearInterval(timerInterval);

    timeLeft = 300;

    result.innerHTML = `
        <h2 class="result-title">
            Focus sprint
        </h2>

        <div id="timer" class="timer">
            05:00
        </div>

        <p style="text-align:center;color:#667085;">
            You only need to focus on the step above.
        </p>
    `;

    timerInterval = setInterval(function() {

        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        const timer = document.getElementById("timer");

        if (!timer) {
            clearInterval(timerInterval);
            return;
        }

        timer.innerText =
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            timer.innerText =
                "Focus sprint complete! 🎉";
        }

    }, 1000);
}


function formatResponse(text) {

    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\n/g, "<br>");
}