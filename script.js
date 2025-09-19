const API_URL = "https://moodie-backend.onrender.com/api/entries";

// Handle mood selection
document.querySelectorAll(".mood-buttons button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("mood").value = btn.dataset.mood;
    btn.style.background = "#ffb6d9"; // highlight
  });
});

// Handle form submit
document.getElementById("moodForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const mood = document.getElementById("mood").value;
  const note = document.getElementById("note").value;

  if (!mood) {
    alert("Please select a mood 😊");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mood, note })
  });

  document.getElementById("note").value = "";
  loadEntries();
});

// Load entries
async function loadEntries() {
  const res = await fetch(API_URL);
  const entries = await res.json();

  document.getElementById("entries").innerHTML = entries.map(e => `
    <li><b>${e.mood}</b> - ${e.note} 
    <br><small>${new Date(e.date).toLocaleString()}</small></li>
  `).join("");
}

loadEntries();
