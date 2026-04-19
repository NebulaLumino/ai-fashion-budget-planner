"use client";
import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface FormData { [key: string]: string; }

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const appTitle = "AI Fashion Budget Planner";
  const accent = "from-cyan-500 via-blue-400 to-indigo-400";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const filled = `Create a fashion budget plan. Monthly budget: {monthly_budget}, Priorities: {priorities}, Existing: {existing}, Goals: {goals}. Provide: allocation breakdown by category, best stores per price tier, sale timing guide, investment pieces worth the cost, and fast fashion alternatives.`.replace(/\{\{(monthly_budget|priorities|existing|goals)\}\}/g, (_, k) => form[k] || "");
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: filled, ...form })
      });
      const data = await res.json();
      setResult(data.result || "No result generated.");
    } catch { setResult("Error generating result."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className={`text-center mb-10 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
          <h1 className="text-4xl font-bold mb-2">{appTitle}</h1>
          <p className="text-gray-400">AI-powered fashion assistant</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div key="monthly_budget">
            <label className="block text-sm font-medium text-gray-300 mb-1">Monthly Budget</label>
            <input type="text" value={form["monthly_budget"] || ""} onChange={e => setForm({...form, "monthly_budget": e.target.value})}
              placeholder="e.g. $300" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="priorities">
            <label className="block text-sm font-medium text-gray-300 mb-1">Priorities</label>
            <input type="text" value={form["priorities"] || ""} onChange={e => setForm({...form, "priorities": e.target.value})}
              placeholder="e.g. work wardrobe, workout clothes, denim" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="existing">
            <label className="block text-sm font-medium text-gray-300 mb-1">Existing Wardrobe</label>
            <input type="text" value={form["existing"] || ""} onChange={e => setForm({...form, "existing": e.target.value})}
              placeholder="e.g. have basics, need statement pieces" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="goals">
            <label className="block text-sm font-medium text-gray-300 mb-1">Goals</label>
            <input type="text" value={form["goals"] || ""} onChange={e => setForm({...form, "goals": e.target.value})}
              placeholder="e.g. build capsule, upgrade quality" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <button type="submit" disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${accent} text-white hover:opacity-90 disabled:opacity-50 transition`}>
            {loading ? <><Loader2 className="animate-spin w-5 h-5"/>Generating...</> : <><Sparkles className="w-5 h-5"/>Generate</>}
          </button>
        </form>
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-pink-400">Result</h3>
            <div className="prose prose-invert prose-pink max-w-none whitespace-pre-wrap text-gray-300">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
