import { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [requests, setRequests] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  // ➕ Add Food Item
  const addItem = () => {
    if (!name || !quantity) return;

    const newItem = {
      id: Date.now(),
      name,
      totalQuantity: Number(quantity),
      availableQuantity: Number(quantity),
      owner: "Alex",
      status: "available",
    };

    setItems([...items, newItem]);
    setName("");
    setQuantity("");
  };

  // 🙋 Request Portion
  const requestPortion = (itemId, qty) => {
    if (!qty) return;

    const newRequest = {
      id: Date.now(),
      itemId,
      user: "Jordan",
      quantity: Number(qty),
      status: "pending",
      createdAt: Date.now(),
      expiryTime: Date.now() + 1000 * 60 * 60, // 1 hour expiry
    };

    setRequests([...requests, newRequest]);
  };

  // ✅ Approve Request (Scenario 1 handled here)
  const approveRequest = (reqId) => {
    const req = requests.find((r) => r.id === reqId);
    const item = items.find((i) => i.id === req.itemId);

    if (!req || !item) return;

    if (req.quantity <= item.availableQuantity) {
      const updatedItems = items.map((i) =>
        i.id === item.id
          ? {
              ...i,
              availableQuantity: i.availableQuantity - req.quantity,
            }
          : i
      );

      const updatedRequests = requests.map((r) =>
        r.id === reqId ? { ...r, status: "approved" } : r
      );

      setItems(updatedItems);
      setRequests(updatedRequests);
    } else {
      // Reject if not enough left
      const updatedRequests = requests.map((r) =>
        r.id === reqId ? { ...r, status: "rejected" } : r
      );
      setRequests(updatedRequests);
    }
  };

  // ❌ Reject Request
  const rejectRequest = (reqId) => {
    const updatedRequests = requests.map((r) =>
      r.id === reqId ? { ...r, status: "rejected" } : r
    );
    setRequests(updatedRequests);
  };

  // 🧟 Scenario 2 — Expire old requests
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();

      const updatedRequests = requests.map((req) => {
        if (req.status === "pending" && now > req.expiryTime) {
          return { ...req, status: "expired" };
        }
        return req;
      });

      setRequests(updatedRequests);
    }, 5000); // check every 5 sec

    return () => clearInterval(interval);
  }, [requests]);

  // 👻 Scenario 4 — Mark item missing
  const markMissing = (itemId) => {
    const updatedItems = items.map((item) =>
      item.id === itemId
        ? { ...item, status: "missing", availableQuantity: 0 }
        : item
    );

    // cancel related requests
    const updatedRequests = requests.map((req) =>
      req.itemId === itemId ? { ...req, status: "rejected" } : req
    );

    setItems(updatedItems);
    setRequests(updatedRequests);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🍕 FridgePolice</h1>

      {/* ➕ Add Item */}
      <h3>Add Food</h3>
      <input
        placeholder="Food name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button onClick={addItem}>Add</button>

      <hr />

      {/* 📦 Items */}
      <h3>Food Items</h3>
      {items.map((item) => (
        <div
          key={item.id}
          style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
        >
          <h4>
            {item.name} (ID: {item.id})
          </h4>
          <p>Available: {item.availableQuantity}</p>
          <p>Status: {item.status}</p>

          {/* Request */}
          <input
            placeholder="Request qty"
            onBlur={(e) => requestPortion(item.id, e.target.value)}
          />

          <button onClick={() => markMissing(item.id)}>
            Mark Missing
          </button>
        </div>
      ))}

      <hr />

      {/* 📜 Requests */}
      <h3>Requests</h3>
      {requests.map((req) => (
        <div
          key={req.id}
          style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
        >
          <p>
            {req.user} requested {req.quantity}
          </p>
          <p>Status: {req.status}</p>

          {req.status === "pending" && (
            <>
              <button onClick={() => approveRequest(req.id)}>
                Approve
              </button>
              <button onClick={() => rejectRequest(req.id)}>
                Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;