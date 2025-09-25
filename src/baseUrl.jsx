export const baseUrl = import.meta.env.VITE_BASE_URL;

// Example fetch
fetch(baseUrl)
  .then(res => res.json())
  .then(data => console.log(data));
