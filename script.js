const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
// Load previous chat
if (localStorage.getItem("chat")) {
    chatBox.innerHTML = localStorage.getItem("chat");
} else {
    chatBox.innerHTML = `
    <div class="ai-message">
        👋 Hello! I am <b>ENEMUO AI</b>.<br><br>
        I'm your intelligent AI assistant, created by <b>Emmanuel Enemuo</b>.

        <br><br>

        Ask me anything to get started! 😊
    </div>
    `;

    localStorage.setItem("chat", chatBox.innerHTML);
}
function getTime() {
    const now = new Date();

    return now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function getAIResponse(message) {
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "👋 Hello Founder-E! Nice to see you.";
    }

    if (message.includes("how are you")) {
        return "😊 I am doing great! Thank you for asking.";
    }

    if (message.includes("who are you")) {
        return "🤖 I am ENEMUO AI, created by Emmanuel Enemuo.";
    }

    if (message.includes("your name")) {
        return "🤖 My name is ENEMUO AI.";
    }

    if (message.includes("thank")) {
        return "😊 You're welcome!";
    }
else 
    return "🤔 Sorry, I don't know the answer yet. Emmanuel will teach me soon!";
}

sendBtn.onclick = async function () {

    const message = userInput.value;

    if (message === "") return;
chatBox.innerHTML += `
<div class="user-message">
    ${message}
    <br>
    <small>${getTime()}</small>
</div>
`;
  
  localStorage.setItem("chat", chatBox.innerHTML);
    chatBox.innerHTML += `
<div class="ai-message" id="typing">
🤖 ENEMUO AI
<div class="typing-dots">
    <span></span>
    <span></span>
    <span></span>
</div>
</div>
`;

    let reply = "⚠️ Sorry, I couldn't get a response.";

try {
    const response = await fetch("https://yellow-wave-bbf0.enemuoemmanuel98.workers.dev/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const data = await response.json();

    reply = data.reply;
    

} catch (error) {
    reply = "❌ Error connecting to ENEMUO AI.";
}

  document.getElementById("typing")?.remove();
  
    chatBox.innerHTML += `
        <div class="ai-message">
            ${reply}
            <br>
<small>${getTime()}</small>
</div>
    `;

  localStorage.setItem("chat", chatBox.innerHTML);
    userInput.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
};
userInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        sendBtn.click();
    }
});
clearBtn.onclick = function () {

    let answer = confirm("Are you sure you want to clear the chat?");

    if (answer) {
        chatBox.innerHTML = "";
        localStorage.removeItem("chat");
    }

};