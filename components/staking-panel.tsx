"use client"
// Staking panel stub
// UI for confidence staking on submission
import React, { useState } from "react";

export default function StakingPanel() {
  const [stake, setStake] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleStake = () => {
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col items-start gap-3 p-2">
      <label className="font-semibold">Stake Confidence (APT):</label>
      <input
        type="number"
        min={0}
        value={stake}
        onChange={e => setStake(Number(e.target.value))}
        className="border rounded px-2 py-1 w-32"
        placeholder="Amount"
        disabled={submitted}
      />
      <button
        onClick={handleStake}
        disabled={stake <= 0 || submitted}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded disabled:opacity-50"
      >
        {submitted ? "Staked!" : "Stake"}
      </button>
      {submitted && <div className="text-green-600 font-medium mt-2">You have staked {stake} APT!</div>}
    </div>
  );
}

