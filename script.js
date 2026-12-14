// ===== DATA (edit these to change what the site shows) =====
const courses = [
  { name: "Programming", progress: 70, icon: "code" },
  { name: "Database Systems", progress: 50, icon: "database" },
  { name: "Calculus", progress: 30, icon: "sigma" },
  { name: "Linear Algebra", progress: 10, icon: "layout-grid" },
];

const assignments = [
  { title: "Calculus Assignment 1", course: "Calculus", due: "2026-12-10", status: "pending", icon: "file-minus" },
  { title: "Programming Project", course: "Programming", due: "2026-12-13", status: "submitted", icon: "code" },
  { title: "Database Quiz", course: "Database Systems", due: "2026-12-30", status: "completed", icon: "database" },
];

// Dashboard "Upcoming Tasks" (kept exactly as in the Figma design)
const upcomingTasks = [
  { title: "Programming Assignment", due: "December 2" },
  { title: "Linear Algebra Quiz", due: "December 14" },
  { title: "Database Assignment", due: "December 12" },
  { title: "Calculus Quiz", due: "December 18" },
];

const schedule = [
  { time: "09:00 AM", subject: "Data Structure" },
  { time: "11:00 AM", subject: "Database System" },
];

const activity = [
  { title: "Assignment Submitted", detail: "Programming Assignment · Today." },
  { title: "Quiz Completed", detail: "Programming Quiz · Today." },
  { title: "Course Enrolled", detail: "Database System · Yesterday." },
];

const statusInfo = {
  pending: { label: "Pending", icon: "clock" },
  submitted: { label: "Submitted", icon: "circle-check" },
  completed: { label: "Completed", icon: "circle-check" },
};

// ===== HELPERS =====
function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function loadSettings() {
  const saved = localStorage.getItem("studyspace-settings");
  const defaults = { emailNotifications: true, assignmentReminders: true };
  return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
}

function saveSettings(settings) {
  localStorage.setItem("studyspace-settings", JSON.stringify(settings));
}

// ===== THEME (runs on every page) =====
function applyTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem("studyspace-theme", theme);
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.theme === theme);
  });
}

// ===== SIDEBAR: highlight the current page =====
function setActiveLink() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".sidebar nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === page);
  });
}

// ===== PAGE: COURSES =====
function renderCourses() {
  const container = document.getElementById("courses-list");
  if (!container) return;

  container.innerHTML = courses
    .map(
      (c) => `
      <div class="course-card">
        <div class="icon-box"><i data-lucide="${c.icon}"></i></div>
        <div class="course-info">
          <h3>${c.name}</h3>
          <div class="progress-row">
            <span>${c.progress}%</span>
            <div class="progress-bar"><div class="progress-fill" style="width:${c.progress}%"></div></div>
          </div>
        </div>
      </div>`
    )
    .join("");
}

// ===== PAGE: ASSIGNMENTS =====
function renderAssignments() {
  const container = document.getElementById("assignments-list");
  if (!container) return;

  container.innerHTML = assignments
    .map((a) => {
      const s = statusInfo[a.status];
      return `
      <div class="assignment-card">
        <div class="icon-box"><i data-lucide="${a.icon}"></i></div>
        <div class="assignment-info">
          <h3>${a.title}</h3>
          <p>${a.course}</p>
        </div>
        <div class="assignment-meta">
          <span class="due"><i data-lucide="calendar"></i> ${formatDate(a.due)}</span>
          <span class="badge ${a.status}"><i data-lucide="${s.icon}"></i> ${s.label}</span>
        </div>
      </div>`;
    })
    .join("");
}

// ===== PAGE: DASHBOARD =====
function renderDashboard() {
  const scheduleList = document.getElementById("schedule");
  if (!scheduleList) return;

  scheduleList.innerHTML = schedule
    .map((s) => `<li><span class="time">${s.time}</span> — ${s.subject}</li>`)
    .join("");

  document.getElementById("upcoming").innerHTML = upcomingTasks
    .map((t) => `<li><strong>${t.title}</strong><br><small>Due: ${t.due}</small></li>`)
    .join("");

  // Completed tasks = assignments that are submitted or completed
  const doneCount = assignments.filter(
    (a) => a.status === "completed" || a.status === "submitted"
  ).length;

  document.getElementById("stat-courses").textContent = pad(courses.length);
  document.getElementById("stat-assignments").textContent = pad(assignments.length);
  document.getElementById("stat-completed").textContent = pad(doneCount);

  document.getElementById("activity").innerHTML = activity
    .map((a) => `<li><strong>${a.title}</strong><br><small>${a.detail}</small></li>`)
    .join("");
}

// ===== PAGE: SETTINGS =====
function setupSettings() {
  const emailNotif = document.getElementById("email-notif");
  if (!emailNotif) return;

  const reminders = document.getElementById("reminders");
  const settings = loadSettings();

  emailNotif.checked = settings.emailNotifications;
  reminders.checked = settings.assignmentReminders;

  function update() {
    settings.emailNotifications = emailNotif.checked;
    settings.assignmentReminders = reminders.checked;
    saveSettings(settings);
  }

  emailNotif.addEventListener("change", update);
  reminders.addEventListener("change", update);

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
  });
}

// ===== START =====
applyTheme(localStorage.getItem("studyspace-theme") || "light");
setActiveLink();
renderCourses();
renderAssignments();
renderDashboard();
setupSettings();
lucide.createIcons(); // must run last, after the cards are created

// PROFILE PICTURE

const editPhoto = document.getElementById("edit-photo");
const photoInput = document.getElementById("photo-input");
const profileImage = document.getElementById("profile-image");
const defaultAvatar = document.getElementById("default-avatar");

// Load saved picture
const savedPhoto = localStorage.getItem("studyspace-photo");

if (savedPhoto) {
    profileImage.src = savedPhoto;
    profileImage.style.display = "block";
    defaultAvatar.style.display = "none";
}

// Open file selection
if (editPhoto) {
    editPhoto.addEventListener("click", function() {
        photoInput.click();
    });
}

// Display selected picture
if (photoInput) {
    photoInput.addEventListener("change", function() {
        const file = photoInput.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onload = function(event) {
                profileImage.src = event.target.result;
                profileImage.style.display = "block";
                defaultAvatar.style.display = "none";

                localStorage.setItem("studyspace-photo", event.target.result);
            };

            reader.readAsDataURL(file);
        }
    });
}