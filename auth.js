const { Log, setToken } = require("./logger");
async function getToken() {
    const payload = {
        email: "your_email",
        name: "your_name",
        rollNo: "your_roll",
        accessCode: "QQdEYy",
        clientID: "YOUR_CLIENT_ID",
        clientSecret: "YOUR_CLIENT_SECRET"
    };
    const res = await fetch("http://4.224.186.213/evaluation-service/auth", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });
    const data = await res.json();
    console.log("AUTH RESPONSE:", data);
    if (!data || !data.access_token) {
        throw new Error("Authentication failed. Check credentials.");
    }
    setToken(data.access_token);
    await Log("backend", "info", "auth", "Token generated");
    return data.access_token;
}

module.exports = getToken;