// backend/naivora.js
// Connects Calx to Naivora's YouTube Search Engine

const NAIVORA_BASE_URL = process.env.NAIVORA_URL || "http://localhost:3000";

async function searchVideosFromNaivora(query) {
  if (!query || !query.trim()) {
    throw new Error("Search query cannot be empty.");
  }

  const endpoint = `${NAIVORA_BASE_URL}/api/youtube/search?q=${encodeURIComponent(query.trim())}`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Naivora responded with status ${response.status}`);
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || "Naivora search failed.");
  }

  return data.videos || [];
}

module.exports = { searchVideosFromNaivora };
