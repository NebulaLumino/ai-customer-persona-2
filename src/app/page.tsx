"use client";

import { useState } from "react";

export default function CustomerPersonaPage() {
  const [form, setForm] = useState({
    segmentName: "",
    characteristics: "",
    purchasePatterns: "",
    objectionsRaised: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.segmentName || !form.characteristics) {
      setError("Please fill in segment name and characteristics.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-400 to-pink-500 bg-clip-text text-transparent mb-2">
            Customer Persona Generator
          </h1>
          <p className="text-gray-400">Generate detailed buyer personas from customer data and characteristics</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Segment Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Customer Segment Name *</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500"
                placeholder="e.g., The Time-Strapped Executive"
                value={form.segmentName}
                onChange={(e) => setForm({ ...form, segmentName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Common Characteristics *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500 resize-none"
                rows={4}
                placeholder="e.g., C-level or VP at 100-500 person companies, age 38-52, predominantly male, works 50+ hours/week, travels monthly..."
                value={form.characteristics}
                onChange={(e) => setForm({ ...form, characteristics: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Purchase Patterns</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500 resize-none"
                rows={2}
                placeholder="e.g., Prefers annual contracts, quick decision makers, relies on peer recommendations..."
                value={form.purchasePatterns}
                onChange={(e) => setForm({ ...form, purchasePatterns: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Objections Commonly Raised</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fuchsia-500 resize-none"
                rows={2}
                placeholder="e.g., Too expensive, implementation too complex, need to get board approval..."
                value={form.objectionsRaised}
                onChange={(e) => setForm({ ...form, objectionsRaised: e.target.value })}
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Persona"}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Persona</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated persona will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
