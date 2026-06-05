# Stage 1 - Notification System Design

## Problem Statement
Build a priority inbox that shows top 10 notifications based on type and recency.

---

## Priority Rules

- Placement → Highest priority (3)
- Result → Medium priority (2)
- Event → Lowest priority (1)

---

## Sorting Logic

Notifications are sorted by:

1. Type priority (descending)
2. Timestamp (newest first)

---

## Algorithm

1. Fetch notifications from API
2. Assign priority weight
3. Sort list
4. Pick top 10

---

## Optimization (Real-world approach)

For continuous incoming notifications:
- Use Min Heap of size 10
- Maintain only top 10 items
- Insert new items dynamically

---

## Logging Middleware

All operations use external logging API:
- auth logs
- API fetch logs
- processing logs
- final output logs

No console logging used in production logic.

---

## Complexity

- Sorting: O(n log n)
- Heap optimization: O(n log 10)