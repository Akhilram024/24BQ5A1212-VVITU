const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJha2hpbHJhbXlhZGF2KzEyMkBnbWFpbC5jb20iLCJleHAiOjE3ODA2NDE4MDYsImlhdCI6MTc4MDY0MDkwNiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjVjMjkzYTVhLWZhODAtNGRmNC04MDgwLTBiNGE1NjMyYmNkZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFraGlsIiwic3ViIjoiMDc5NzRjMzQtYmI3OS00YmY2LWIxMTgtNmIyOTEwYTc4ODZjIn0sImVtYWlsIjoiYWtoaWxyYW15YWRhdisxMjJAZ21haWwuY29tIiwibmFtZSI6ImFraGlsIiwicm9sbE5vIjoiMjRicTVhMTIxNCIsImFjY2Vzc0NvZGUiOiJRUWRFWXkiLCJjbGllbnRJRCI6IjA3OTc0YzM0LWJiNzktNGJmNi1iMTE4LTZiMjkxMGE3ODg2YyIsImNsaWVudFNlY3JldCI6ImV0ZkRmcHhwUFFWY1VtZXIifQ.lxUEaMN0eHt25YDeYJALBg9iXXHoql2ePpuC7mW4Rvs";

const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1
};

async function getTop10() {
    try {
        const res = await fetch(
            "http://4.224.186.213/evaluation-service/notifications",
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        const data = await res.json();
        let notifications = data.notifications || [];

        notifications.forEach(n => {
            n.priority = priorityMap[n.Type] || 0;
            n.time = new Date(n.Timestamp);
        });

        notifications.sort((a, b) => {
            if (b.priority !== a.priority) {
                return b.priority - a.priority;
            }
            return b.time - a.time;
        });

        console.log("\n TOP 10 NOTIFICATIONS:\n");
        console.log(notifications.slice(0, 10));

    } catch (err) {
        console.log("ERROR:", err.message);
    }
}

getTop10();