let accessToken = "";
function setToken(token) {
    accessToken = token;
}
async function Log(stack, level, pkg, message) {
    try {
        await fetch("http://4.224.186.213/evaluation-service/logs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${accessToken}`
            },
            body: JSON.stringify({
                stack,
                level,
                package: pkg,
                message
            })
        });
    } catch (e) {}
}
module.exports = { Log, setToken };