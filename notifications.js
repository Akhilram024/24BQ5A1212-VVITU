const { Log } = require("./logger");

async function fetchNotifications(token) {
    await Log("backend", "info", "api", "Fetching notifications");
    const res = await fetch(
        "http://4.224.186.213/evaluation-service/notifications",
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    const data = await res.json();
    console.log("NOTIFICATION RESPONSE:", data); 
    return data.notifications || [];
}

module.exports = fetchNotifications;