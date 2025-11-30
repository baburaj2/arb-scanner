console.log("Frontend running...");

// Example API call
fetch("/api/status")
  .then(res => res.json())
  .then(data => console.log(data));
