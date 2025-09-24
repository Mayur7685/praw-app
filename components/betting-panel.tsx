"use client"
// Betting panel stub
// UI for prediction betting
import React, { useState } from "react";

export default function BettingPanel() {
  const [bet, setBet] = useState(0);
  const [betType, setBetType] = useState<'score' | 'rank'>('score');
  const [scoreRange, setScoreRange] = useState('above80');
  const [rankRange, setRankRange] = useState('top10');
  const [submitted, setSubmitted] = useState(false);

  // Example odds logic
  const scoreOdds: Record<string, number> = {
    above80: 2.0,
    above90: 3.0,
    above95: 5.0,
  };
  const rankOdds: Record<string, number> = {
    top10: 2.0,
    top3: 4.0,
    top1: 10.0,
  };
  const payout = betType === 'score'
    ? bet * (scoreOdds[scoreRange] || 1)
    : bet * (rankOdds[rankRange] || 1);

  const handleBet = () => {
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col items-start gap-3 p-2">
      <label className="font-semibold">Prediction Bet (APT):</label>
      <input
        type="number"
        min={0}
        value={bet}
        onChange={e => setBet(Number(e.target.value))}
        className="border rounded px-2 py-1 w-32"
        placeholder="Amount"
        disabled={submitted}
      />
      <label className="font-semibold">Bet Type:</label>
      <select
        value={betType}
        onChange={e => setBetType(e.target.value as 'score' | 'rank')}
        className="border rounded px-2 py-1 w-32"
        disabled={submitted}
      >
        <option value="score">AI Score</option>
        <option value="rank">Rank</option>
      </select>
      {betType === 'score' && (
        <>
          <label className="font-semibold">Score Range:</label>
          <select
            value={scoreRange}
            onChange={e => setScoreRange(e.target.value)}
            className="border rounded px-2 py-1 w-32"
            disabled={submitted}
          >
            <option value="above80">Above 80% (2x)</option>
            <option value="above90">Above 90% (3x)</option>
            <option value="above95">Above 95% (5x)</option>
          </select>
        </>
      )}
      {betType === 'rank' && (
        <>
          <label className="font-semibold">Rank Range:</label>
          <select
            value={rankRange}
            onChange={e => setRankRange(e.target.value)}
            className="border rounded px-2 py-1 w-32"
            disabled={submitted}
          >
            <option value="top10">Top 10 (2x)</option>
            <option value="top3">Top 3 (4x)</option>
            <option value="top1">Top 1 (10x)</option>
          </select>
        </>
      )}
      <div className="text-sm text-gray-600">Potential payout: <span className="font-bold">{payout} APT</span></div>
      <button
        onClick={handleBet}
        disabled={bet <= 0 || submitted}
        className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-1 rounded disabled:opacity-50"
      >
        {submitted ? "Bet Placed!" : "Place Bet"}
      </button>
      {submitted && (
        <div className="text-green-600 font-medium mt-2">
          You have placed a bet of {bet} APT on {betType === 'score'
            ? `AI Score ${scoreRange === 'above80' ? '> 80%' : scoreRange === 'above90' ? '> 90%' : '> 95%'}`
            : `Rank ${rankRange === 'top10' ? 'Top 10' : rankRange === 'top3' ? 'Top 3' : 'Top 1'}`
          }.<br />Potential payout: {payout} APT
        </div>
      )}
    </div>
  );
}


