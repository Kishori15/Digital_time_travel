import React, { useState } from "react";
import axios from "axios";

export default function YearDataFetcher() {
  const [year, setYear] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (!year) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`http://localhost:5000/api/year/${year}`);
      setData(res.data);
    } catch (err) {
      setError("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Digital Time Travel</h1>
<div>
  hashcode
</div>
      {/* Input + Button */}
      <div className="flex space-x-2">
        <input
          type="number"
          placeholder="Enter a year (e.g. 2023)"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={fetchData}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Loading..." : "Fetch"}
        </button>
      </div>

      {/* Error */}
      {error && <p className="text-red-500">{error}</p>}

      {/* Data Display */}
      {data && (
        <div className="space-y-6">
          {/* Wiki */}
          <div className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold mb-2">About {data.year}</h2>
            <p>{data.wiki}</p>
          </div>

          {/* Media */}
          <div className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold mb-2">Media</h2>
            <ul className="list-disc pl-6">
              {data.media?.map((item, idx) => (
                <li key={idx}>{item.title}</li>
              ))}
            </ul>
          </div>

          {/* Music */}
          <div className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold mb-2">Music</h2>
            {data.music?.map((album, idx) => (
              <div key={idx} className="border-b py-2">
                <p>
                  <span className="font-semibold">{album.title}</span> (
                  {album["first-release-date"]})
                </p>
                <p>
                  Artist:{" "}
                  {album["artist-credit"]?.[0]?.artist?.name || "Unknown"}
                </p>
                <p>Tags: {album.tags?.map((t) => t.name).join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
