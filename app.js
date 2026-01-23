let url = "https://nbwqtuymbktwrhmopjti.supabase.co/rest/v1/codex-leads";
let apikey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5id3F0dXltYmt0d3JobW9wanRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MTA3MDcsImV4cCI6MjA4MDM4NjcwN30.V6AO7DgIWRYIn8sHdWDjGVLQ0PSHAsl_6vyGKk0z2Qs";

async function addlanguages() {
  const response = await fetch(url, {
    method: "GET", //reading-method
    headers: {
      "Content-Type": "application/json",
      "apikey": apikey,
    },
  });

  const data = await response.json();

  let languageData = document.getElementById("languageData");

   data.innerHTML = "";

  data.forEach((item) => {
    languageData.innerHTML += `
                                
                                <td><img src="${item.img}" alt="${item.name}"></td>
                            `;
  });
}
