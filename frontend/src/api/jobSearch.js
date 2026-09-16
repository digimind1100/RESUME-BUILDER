import { apiUrl } from "./apiBase";

const pendingSearches = new Map();

// StrictMode and concurrent consumers share one request; completed searches
// are released so an explicit retry always reaches the backend.
export function fetchJobSearch(params) {
  const url = apiUrl(`jobs/search?${params.toString()}`);
  if (!pendingSearches.has(url)) {
    const request = fetch(url)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Job search failed.");
        }
        return data;
      })
      .finally(() => pendingSearches.delete(url));
    pendingSearches.set(url, request);
  }
  return pendingSearches.get(url);
}
