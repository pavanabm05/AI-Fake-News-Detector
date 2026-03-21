// LOGIN
function login() {
  let user = document.getElementById("username").value;

  if (user.trim() === "") {
    alert("Enter username");
    return;
  }

  document.getElementById("loginPage").style.display = "none";
  document.getElementById("dashboard").classList.remove("hidden");

  document.getElementById("userDisplay").innerText = user;
}

// NAVIGATION
function openAnalyzer() {
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("analyzer").classList.remove("hidden");
}

function showDashboard() {
  document.getElementById("analyzer").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}

// EXAMPLE
function fillExample(text) {
  document.getElementById("news").value = text;
}

// 🎤 VOICE INPUT
function startVoice() {
  let recognition = new (
    window.SpeechRecognition || window.webkitSpeechRecognition
  )();
  recognition.lang = "en-US";

  recognition.onresult = function (event) {
    document.getElementById("news").value = event.results[0][0].transcript;
  };

  recognition.start();
}

// 🚀 DETECT (FULL OUTPUT)
async function detect() {
  let text = document.getElementById("news").value;

  if (text.trim() === "") {
    alert("Enter news!");
    return;
  }

  document.getElementById("result").innerHTML = "🤖 AI is analyzing...";

  try {
    let response = await fetch("http://127.0.0.1:5000/detect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text }),
    });

    let data = await response.json();

    let color = data.result.includes("Fake") ? "red" : "green";

    let output = `
            <h3 style="color:${color};">${data.result}</h3>

            <p><b>Confidence:</b> ${data.confidence}%</p>

            <div style="background:#333;height:10px;border-radius:5px;">
                <div style="width:${data.confidence}%;background:${color};height:10px;border-radius:5px;"></div>
            </div>

            <p><b>Category:</b> ${data.category}</p>

            <b>Reasons:</b>
            <ul>
                ${data.reasons.map((r) => `<li>${r}</li>`).join("")}
            </ul>

            <p style="color:orange;">
            ⚠ This system analyzes patterns, not real-world facts
            </p>
        `;

    document.getElementById("result").innerHTML = output;
  } catch (error) {
    document.getElementById("result").innerHTML =
      "❌ Error: Make sure backend is running";
  }
}
