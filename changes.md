# FridgePolice Prototype

## What the App Does

FridgePolice is a simple roommate food tracking app.
It allows users to:

* Add food items to a shared fridge
* Request portions of food
* Approve or reject requests
* Track available quantity of items
* Keep inventory accurate

---

## Scenario 1 — Concurrency Conflict

Problem: Two users request the same last portion.

Solution:

* Before approving a request, the app checks if enough quantity is available.
* If not enough quantity is left, the request is rejected.
* This prevents double allocation of the same food.

---

## Scenario 2 — Stale State (Spoilage)

Problem: Approved food is never consumed.

Solution:

* Each request has an expiry time.
* If not consumed within the time limit, it is marked as "expired".
* This prevents outdated approvals from affecting inventory.

---

## Scenario 3 — Identity Ambiguity

Problem: Identical items (like ketchup bottles) cause confusion.

Solution:

* Each item is assigned a unique ID.
* Even identical items are tracked separately.
* This ensures correct tracking and cost splitting.

---

## Scenario 4 — Reality Desync

Problem: Food is gone in real life but still exists in the app.

Solution:

* A "Mark Missing" option is provided.
* This sets quantity to zero and updates item status.
* All related requests are cancelled.
* This keeps system state aligned with reality.

---

## Engineering Decisions

* Used React with local state for simplicity
* No database used (in-memory state)
* Focused on correctness over UI design
* Implemented validation at approval stage to ensure consistency

---

## Conclusion

This prototype handles real-world edge cases like concurrency, stale data, identity issues, and real-world mismatch.
It ensures the system remains consistent even when users behave unpredictably.
Final submission for FridgePolice challenge