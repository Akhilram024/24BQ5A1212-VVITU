const { Log } = require("./logger");

const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1
};
function getTop10(notifications = []) {

    if (!Array.isArray(notifications)) return [];

    Log("backend", "info", "service", "Sorting notifications");

    const sorted = notifications.sort((a, b) => {

        const pA = priorityMap[a.Type] || 0;
        const pB = priorityMap[b.Type] || 0;

        if (pB !== pA) return pB - pA;

        return new Date(b.Timestamp) - new Date(a.Timestamp);
    });
    const top10 = sorted.slice(0, 10);
    Log("backend", "info", "service", "Top 10 computed");
    return top10;
}

module.exports = getTop10;