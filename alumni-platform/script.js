// Signup
function signupUser() {
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;
  let role = document.getElementById("signupRole").value;
  if (!name || !email || !password || !role) { alert("Fill all fields"); return; }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({ name, email, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful!");
  window.location.href = "index.html";
}

// Login
function loginUser() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email && u.password === password);
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
  } else alert("Invalid credentials!");
}

// Logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// Dashboard Loader
document.addEventListener("DOMContentLoaded", function() {
  if (window.location.pathname.includes("dashboard.html")) {
    let user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) { window.location.href = "index.html"; return; }

    let title = document.getElementById("dashboardTitle");
    let content = document.getElementById("dashboardContent");
    let chartSection = document.getElementById("chartSection");

    title.innerText = `Welcome, ${user.name} (${user.role})`;

    if (user.role === "student") {
      content.innerHTML = `
        <div class="card"><h3>📑 Profile</h3><p>Student Info & Resume</p></div>
        <div class="card"><h3>🤝 Mentorship</h3><p>Connect with alumni</p></div>
        <div class="card"><h3>💼 Jobs</h3><p>Browse alumni jobs</p></div>
        <div class="card"><h3>📅 Events</h3><p>Register for upcoming events</p></div>
      `;
    } else if (user.role === "alumni") {
      content.innerHTML = `
        <div class="card"><h3>📝 Update Profile</h3></div>
        <div class="card"><h3>🌐 Networking Hub</h3></div>
        <div class="card"><h3>💼 Post Job</h3></div>
        <div class="card"><h3>🎁 Contribute</h3></div>
      `;
    } else if (user.role === "faculty") {
      content.innerHTML = `
        <div class="card"><h3>📂 Alumni Database</h3></div>
        <div class="card"><h3>📅 Manage Events</h3></div>
        <div class="card"><h3>📊 Reports</h3></div>
      `;
    } else if (user.role === "management") {
      content.innerHTML = `
        <div class="card"><h3>📊 Analytics</h3></div>
        <div class="card"><h3>💰 Donations</h3></div>
        <div class="card"><h3>🏆 Accreditation Reports</h3></div>
        <div class="card"><h3>🌍 Alumni Map</h3></div>
      `;
      chartSection.style.display = "block";
      new Chart(document.getElementById("engagementChart"), {
        type: "bar",
        data: {
          labels: ["Active Alumni", "Mentorships", "Jobs", "Donations"],
          datasets: [{
            data: [120, 80, 45, 65],
            backgroundColor: ["#004080","#0066cc","#ffcc00","#33cc33"]
          }]
        },
        options: { plugins: { legend: { display: false } } }
      });
    }
  }
});
