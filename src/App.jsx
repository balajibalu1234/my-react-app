
import React, { useState } from "react";

const planPrices = {
  Basic: "₹199/month",
  Standard: "₹499/month",
  Premium: "₹799/month"
};

const planOrder = ["Basic", "Standard", "Premium"];

function App() {
  const [plan, setPlan] = useState("Basic");
  const [status, setStatus] = useState("Active");

  const upgradePlan = () => {
    const nextIndex = planOrder.indexOf(plan) + 1;
    if (nextIndex < planOrder.length) {
      setPlan(planOrder[nextIndex]);
    }
  };

  const pauseSubscription = () => {
    setStatus("Paused");
  };

  const resumeSubscription = () => {
    setStatus("Active");
  };

  return (
    <div
      style={{
        padding: "24px",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#141414",
        color: "#f5f5f1"
      }}
    >
      <div
        style={{
          maxWidth: 520,
          margin: "0 auto",
          background: "#222",
          borderRadius: 16,
          padding: 24,
          boxShadow: "0 16px 40px rgba(0,0,0,0.35)"
        }}
      >
        <h1 style={{ marginBottom: 16 }}>Netflix Subscription</h1>

        <div style={{ marginBottom: 20 }}>
          <p style={{ margin: 0 }}>
            <strong>Plan:</strong> {plan}
          </p>
          <p style={{ margin: "8px 0 0" }}>
            <strong>Price:</strong> {planPrices[plan]}
          </p>
          <p style={{ margin: "8px 0 0" }}>
            <strong>Status:</strong> {status}
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
          <button
            onClick={upgradePlan}
            disabled={plan === "Premium"}
            style={{
              padding: "10px 16px",
              borderRadius: 8,
              border: "none",
              cursor: plan === "Premium" ? "not-allowed" : "pointer",
              background: plan === "Premium" ? "#555" : "#e50914",
              color: "#fff"
            }}
          >
            Upgrade Plan
          </button>

          <button
            onClick={pauseSubscription}
            disabled={status === "Paused"}
            style={{
              padding: "10px 16px",
              borderRadius: 8,
              border: "none",
              cursor: status === "Paused" ? "not-allowed" : "pointer",
              background: status === "Paused" ? "#555" : "#444",
              color: "#fff"
            }}
          >
            Pause Subscription
          </button>

          <button
            onClick={resumeSubscription}
            disabled={status === "Active"}
            style={{
              padding: "10px 16px",
              borderRadius: 8,
              border: "none",
              cursor: status === "Active" ? "not-allowed" : "pointer",
              background: status === "Active" ? "#555" : "#00a8ff",
              color: "#fff"
            }}
          >
            Resume Subscription
          </button>
        </div>

        <div style={{ padding: 18, borderRadius: 12, background: "#111", lineHeight: 1.6 }}>
          {status === "Paused" ? (
            <p style={{ margin: 0 }}>❌ Subscription Paused</p>
          ) : (
            <p style={{ margin: 0 }}>✅ Enjoy your shows!</p>
          )}

          {plan === "Premium" && (
            <p style={{ margin: "10px 0 0" }}>⭐ Ultra HD Enabled</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;