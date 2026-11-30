const announcements = [
  { title: "Registration for Spring semester is now open", text: "Choose your modules before Friday, 28 February. Check your degree requirements before submitting.", time: "2 hours ago", tag: "ACADEMICS", urgent: true, icon: "↗" },
  { title: "Library hours extended during exam season", text: "The main library will remain open until midnight from Monday through the end of exams.", time: "Yesterday", tag: "CAMPUS LIFE", icon: "▤", tone: "orange" },
  { title: "Campus shuttle route update", text: "The evening shuttle now stops at the West Residence every 20 minutes after 6 pm.", time: "Mon, 17 Feb", tag: "TRANSPORT", icon: "↗", tone: "green" },
  { title: "Applications open: Student research grants", text: "Undergraduate students can apply for up to $1,500 in project funding this term.", time: "Mon, 17 Feb", tag: "OPPORTUNITY", icon: "✦" }
];

const events = [
  { offset: 1, title: "Design & Innovation Fair", detail: "Student Union · 11:00 AM", category: "Campus" },
  { offset: 3, title: "Intro to Data Science Workshop", detail: "Tech Lab 204 · 2:30 PM", category: "Workshop" },
  { offset: 5, title: "Open Mic: Voices of Northfield", detail: "The Green Room · 6:00 PM", category: "Arts" },
  { offset: 8, title: "Inter-college Basketball Finals", detail: "Northfield Arena · 4:00 PM", category: "Sports" },
  { offset: 11, title: "Career Paths in Product Design", detail: "Innovation Hall · 1:00 PM", category: "Workshop" }
].map(event => {
  const date = new Date();
  date.setDate(date.getDate() + event.offset);
  return {
    ...event,
    day: date.toLocaleDateString("en-US", { day: "2-digit" }),
    month: date.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    dateLabel: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  };
});

const schedule = [
  { time: "09:00", title: "Human Computer Interaction", room: "Tech Building · Room 204", tone: "" },
  { time: "11:00", title: "Database Systems", room: "West Hall · Room 118", tone: "mint" },
  { time: "14:00", title: "Software Engineering", room: "Tech Building · Room 310", tone: "gold" }
];

const scheduleByDay = {
  Monday: [
    { time: "09:00", title: "Human Computer Interaction", room: "Tech Building · Room 204", tone: "" },
    { time: "11:00", title: "Database Systems", room: "West Hall · Room 118", tone: "mint" },
    { time: "14:00", title: "Software Engineering", room: "Tech Building · Room 310", tone: "gold" }
  ],
  Tuesday: [
    { time: "10:00", title: "Web Technologies", room: "Innovation Hall · Room 102", tone: "" },
    { time: "13:00", title: "Database Systems Lab", room: "Tech Building · Lab 6", tone: "mint" }
  ],
  Wednesday: [
    { time: "09:00", title: "Software Engineering", room: "Tech Building · Room 310", tone: "gold" },
    { time: "12:00", title: "Human Computer Interaction Lab", room: "Tech Building · Lab 3", tone: "" },
    { time: "15:00", title: "Design Society Meetup", room: "Student Union · Studio 2", tone: "purple" }
  ],
  Thursday: [
    { time: "11:00", title: "Algorithms and Data Structures", room: "West Hall · Room 118", tone: "mint" },
    { time: "14:00", title: "Professional Skills", room: "Business School · Room 205", tone: "gold" }
  ],
  Friday: [
    { time: "09:00", title: "Database Systems", room: "West Hall · Room 118", tone: "mint" },
    { time: "11:30", title: "Software Project Seminar", room: "Innovation Hall · Room 201", tone: "" }
  ]
};

const resources = [
  { title: "Computer Science — Year 2 Notes", text: "Lecture notes, revision guides and practice papers shared by your classmates.", type: "Study notes", author: "Maya Chen" },
  { title: "Academic Writing Toolkit", text: "A quick guide to citations, structuring essays and finding credible sources.", type: "Guide", author: "Learning Centre" },
  { title: "Student Software Collection", text: "Access free licenses for development, design and productivity tools.", type: "Useful links", author: "IT Services" },
  { title: "Exam Revision: Data Structures", text: "A curated collection of flashcards and worked examples for your next exam.", type: "Study notes", author: "Leo Park" }
];

const lostItems = [
  { title: "Blue water bottle", text: "Found outside the North Library entrance on Tuesday afternoon.", type: "Found · Accessories", author: "Posted 2 hours ago" },
  { title: "Wireless earbuds case", text: "Lost near the student cafeteria. White case with a small green sticker.", type: "Lost · Electronics", author: "Posted yesterday" },
  { title: "Set of keys with red tag", text: "Handed in at the Student Union front desk. Claim with a description.", type: "Found · Other", author: "Posted yesterday" },
  { title: "Grey knit scarf", text: "Left in West Hall lecture room 118 after the 11am class.", type: "Lost · Clothing", author: "Posted Monday" }
];

const clubs = [
  { title: "Northfield Design Society", text: "For curious minds who love design, creative collaboration, and making things that matter.", type: "Design · 128 members", icon: "✳", tone: "" },
  { title: "Campus Film Collective", text: "Weekly screenings, filmmaking workshops and a place to share your love of cinema.", type: "Arts · 86 members", icon: "▶", tone: "pink" },
  { title: "Green Campus Initiative", text: "Small steps, real impact. Join students making our campus greener and more sustainable.", type: "Community · 214 members", icon: "♧", tone: "green" },
  { title: "Code & Coffee", text: "Build side projects, learn from one another and meet your next hackathon teammates.", type: "Technology · 173 members", icon: "</>", tone: "orange" }
];

const pageNames = {
  dashboard: "Overview",
  announcements: "Announcements",
  events: "Events",
  timetable: "Timetable",
  "lost-found": "Lost & found",
  resources: "Resources",
  clubs: "Clubs & societies",
  search: "Search"
};
let activePage = "dashboard";
let activeFilter = "All";
let toastTimer;
let lastFocusedElement = null;

function readStoredSet(key) {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set();
  }
}

function writeStoredSet(key, values) {
  try {
    localStorage.setItem(key, JSON.stringify([...values]));
  } catch {
    // The app remains usable when browser storage is unavailable.
  }
}

const joinedClubs = readStoredSet("campusconnect.joinedClubs");
const joinedEvents = readStoredSet("campusconnect.joinedEvents");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function announcementMarkup(item) {
  return `<article class="notice searchable"><div class="notice-mark ${item.tone || ""}">${item.icon}</div><div class="notice-body"><div class="notice-title"><strong>${item.title}</strong><time>${item.time}</time></div><p>${item.text}</p><span class="tag ${item.urgent ? "urgent" : ""}">${item.tag}</span></div></article>`;
}

function eventMarkup(item, showAction) {
  return `<article class="event-card searchable"><div class="event-date"><b>${item.day}</b><small>${item.month}</small></div><div class="event-details"><strong>${item.title}</strong><small>${item.detail}</small></div>${showAction ? `<button class="action-button" data-action="event" data-title="${item.title}">Join</button>` : `<span class="event-arrow">→</span>`}</article>`;
}

function dashboard() {
  const today = new Date();
  const date = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const greeting = today.getHours() < 12 ? "Good morning" : today.getHours() < 18 ? "Good afternoon" : "Good evening";
  return `<div class="welcome-row"><div><div class="eyebrow">YOUR CAMPUS AT A GLANCE</div><h1>${greeting}, Jeslin <span>✦</span></h1><p>Here’s what’s happening around your campus today.</p></div><div class="date-pill"><span>▦</span>${date}</div></div>
    <section class="hero"><div class="hero-copy"><span class="hero-kicker">Your campus, in sync</span><h2>Make this semester count.</h2><p>Discover what’s happening, find your people, and stay in the loop.</p><button class="primary-light" data-page="events">Explore campus events <span>→</span></button></div><div class="hero-art" aria-hidden="true"><span class="art-spark">✦</span><div class="art-card back"><span class="sun">✦</span><small>YOUR CAMPUS</small></div><div class="art-card front"><span class="sun">✳</span><small>FIND YOUR NEXT</small></div></div></section>
    <section class="campus-brief"><div class="brief-icon">✦</div><div class="brief-copy"><div class="brief-title">Your campus, in sync <span class="beta-tag">TODAY</span></div><p>${announcements.length} fresh updates, ${events.length} upcoming events, and everything you need for a great day — all in one place.</p><div class="brief-pills"><span>✓ &nbsp; All caught up</span><span>◷ &nbsp; ${schedule.length} classes today</span></div></div><button class="brief-link" data-page="announcements">Explore updates <span>→</span></button></section>
    <section class="metrics-grid" aria-label="Campus overview">
      <article class="metric-card"><span class="metric-icon metric-purple">▤</span><span class="metric-label">Campus updates</span><strong>${announcements.length}</strong><small>Notices to explore</small></article>
      <article class="metric-card"><span class="metric-icon metric-orange">▦</span><span class="metric-label">Upcoming events</span><strong>${events.length}</strong><small>Find your next thing</small></article>
      <article class="metric-card"><span class="metric-icon metric-green">◷</span><span class="metric-label">Classes today</span><strong>${schedule.length}</strong><small>Next class at ${schedule[0].time}</small></article>
      <article class="metric-card"><span class="metric-icon metric-blue">♧</span><span class="metric-label">Student clubs</span><strong>${clubs.length}</strong><small>Find your community</small></article>
    </section>
    <div class="dashboard-grid"><div class="left-stack"><section class="panel"><div class="panel-heading"><div><h3>Latest announcements</h3><p>Important updates from around campus</p></div><button class="text-link" data-page="announcements">View all →</button></div><div class="notice-list">${announcements.slice(0,3).map(announcementMarkup).join("")}</div></section>
      <section class="panel"><div class="panel-heading"><div><h3>Coming up on campus</h3><p>Save a spot at something you’ll love</p></div><button class="text-link" data-page="events">All events →</button></div>${events.slice(0,3).map(item => eventMarkup(item, false)).join("")}</section></div>
      <div class="right-stack">      <section class="panel"><div class="panel-heading"><div><h3>Your day</h3><p>${today.toLocaleDateString("en-US", { weekday: "long" })} · 3 classes</p></div><button class="text-link" data-page="timetable">Full week →</button></div><div class="schedule-list">${schedule.map(item => `<div class="schedule-item"><time class="schedule-time">${item.time}</time><span class="schedule-color ${item.tone}"></span><div class="schedule-info"><strong>${item.title}</strong><small>${item.room}</small></div></div>`).join("")}</div></section>
      <section class="panel"><div class="panel-heading"><div><h3>Quick links</h3><p>Your everyday essentials</p></div></div><div class="quick-links"><button class="filter-button" data-page="resources">▣ &nbsp; Course resources</button> <button class="filter-button" data-page="lost-found">⌕ &nbsp; Lost &amp; found</button> <button class="filter-button" data-page="clubs">♧ &nbsp; Find a club</button></div></section></div></div>`;
}

function listingPage(title, subtitle, items, filters, kind) {
  const headingAction = kind === "lost" ? `<button class="action-button" data-action="report">＋ Report an item</button>` : "";
  const cards = items.map(item => {
    if (kind === "club") {
      const joined = joinedClubs.has(item.title);
      return `<article class="listing-card searchable"><div class="club-icon ${item.tone}">${item.icon}</div><h3>${item.title}</h3><p>${item.text}</p><div class="listing-meta"><span>${item.type}</span><button class="action-button" data-action="join" data-title="${item.title}" ${joined ? "disabled" : ""}>${joined ? "Joined ✓" : "Join club"}</button></div></article>`;
    }
    if (kind === "event") {
      const joined = joinedEvents.has(item.title);
      return `<article class="listing-card searchable"><div class="event-listing-head"><div class="event-date"><b>${item.day}</b><small>${item.month}</small></div><span class="tag">${item.type}</span></div><h3>${item.title}</h3><p>${item.text}</p><div class="listing-meta"><span>${item.dateLabel} · ${item.author}</span><button class="action-button" data-action="event" data-title="${item.title}" ${joined ? "disabled" : ""}>${joined ? "Added ✓" : "Join event"}</button></div></article>`;
    }
    const categoryTag = item.tag ? `<span class="tag ${item.urgent ? "urgent" : ""}">${item.tag}</span>` : "";
    const listingDetail = item.tag ? item.author || item.time : `${item.type} · ${item.author}`;
    return `<article class="listing-card searchable"><h3>${item.title}</h3><p>${item.text}</p>${categoryTag}<div class="listing-meta"><span>${listingDetail}</span><button class="action-button" data-action="${kind === "resource" ? "resource" : "contact"}" data-title="${item.title}">${kind === "resource" ? "Open resource" : "View details"}</button></div></article>`;
  }).join("");
  return `<div class="section-heading"><div><div class="eyebrow">CAMPUS CONNECT</div><h1>${title}</h1><p>${subtitle}</p></div>${headingAction}</div>${filters ? `<div class="filter-row">${filters.map((filter, index) => `<button class="filter-button ${index === 0 ? "selected" : ""}" data-filter="${filter}">${filter}</button>`).join("")}</div>` : ""}<div class="listing-grid">${cards}</div>`;
}

function searchMarkup(query) {
  const escapedQuery = escapeHtml(query);
  const searchableItems = [
    ...announcements.map(item => ({ title: item.title, text: item.text, type: item.tag, kind: "Announcement" })),
    ...events.map(item => ({ title: item.title, text: item.detail, type: item.category, kind: "Event" })),
    ...resources.map(item => ({ title: item.title, text: item.text, type: item.type, kind: "Resource" })),
    ...lostItems.map(item => ({ title: item.title, text: item.text, type: item.type, kind: "Lost & found" })),
    ...clubs.map(item => ({ title: item.title, text: item.text, type: item.type, kind: "Club" }))
  ];
  const matches = searchableItems.filter(item => `${item.title} ${item.text} ${item.type}`.toLowerCase().includes(query));
  const cards = matches.map(item => `<article class="listing-card searchable"><span class="tag">${item.kind}</span><h3 style="margin-top:10px">${item.title}</h3><p>${item.text}</p><div class="listing-meta"><span>${item.type}</span></div></article>`).join("");
  return `<div class="section-heading"><div><div class="eyebrow">CAMPUS CONNECT</div><h1>Search</h1><p>${matches.length} result${matches.length === 1 ? "" : "s"} for “${escapedQuery}”</p></div></div><div class="listing-grid">${cards || `<div class="empty-state full-width"><strong>No matches found</strong>Try another campus search.</div>`}</div>`;
}

function timetableMarkup(dayName) {
  const items = scheduleByDay[dayName] || scheduleByDay.Monday;
  return items.map(item => `<div class="schedule-item"><time class="schedule-time">${item.time}</time><span class="schedule-color ${item.tone === "purple" ? "" : item.tone}" ${item.tone === "purple" ? 'style="background:#c295db"' : ""}></span><div class="schedule-info"><strong>${item.title}</strong><small>${item.room}</small></div></div>`).join("");
}

function renderPage(page, updateHistory = true) {
  activePage = pageNames[page] ? page : "dashboard";
  activeFilter = "All";
  document.getElementById("crumb-current").textContent = pageNames[activePage];
  document.querySelectorAll(".nav-item").forEach(button => {
    const selected = button.dataset.page === activePage;
    button.classList.toggle("active", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const content = document.getElementById("content");
  if (updateHistory && window.location.hash !== `#${activePage}`) {
    window.location.hash = activePage;
  }
  if (activePage === "dashboard") content.innerHTML = dashboard();
  if (activePage === "search") content.innerHTML = searchMarkup(document.getElementById("global-search").value.trim().toLowerCase());
  if (activePage === "announcements") content.innerHTML = listingPage("Announcements", "The latest news, notices and updates from across Northfield.", announcements, ["All", "Academics", "Campus life", "Opportunities"], "notice");
  if (activePage === "events") content.innerHTML = listingPage("Events", "Find your next thing. There’s always something happening here.", events.map(event => ({ ...event, text: event.detail, type: event.category, author: "Northfield Events" })), ["All", "Campus", "Workshop", "Arts", "Sports"], "event");
  if (activePage === "resources") content.innerHTML = listingPage("Student resources", "Notes, guides and useful links shared by your campus community.", resources, ["All", "Study notes", "Guide", "Useful links"], "resource");
  if (activePage === "lost-found") content.innerHTML = listingPage("Lost & found", "Lost something or found an item? Help it find its way home.", lostItems, ["All", "Lost", "Found"], "lost");
  if (activePage === "clubs") content.innerHTML = listingPage("Clubs & societies", "Find your people. Explore the groups that make Northfield yours.", clubs, ["All", "Arts", "Community", "Technology", "Design"], "club");
  if (activePage === "timetable") {
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    const selectedDay = today.getDay() === 0 || today.getDay() === 6 ? 0 : today.getDay() - 1;
    const weekDays = Array.from({ length: 5 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return {
        label: `${date.toLocaleDateString("en-US", { weekday: "long" })} · ${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`,
        heading: date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
      };
    });
    content.innerHTML = `<div class="section-heading"><div><div class="eyebrow">SPRING SEMESTER · WEEK 4</div><h1>Your timetable</h1><p>Your classes and campus schedule at a glance.</p></div><button class="action-button" data-toast="Your timetable is up to date.">↻ &nbsp; Sync schedule</button></div><div class="filter-row">${weekDays.map((day, index) => `<button class="filter-button ${index === selectedDay ? "selected" : ""}" data-day="${day.label}">${day.label}</button>`).join("")}</div><div class="panel"><div class="panel-heading"><div><h3 id="timetable-day">${weekDays[selectedDay].heading}</h3><p id="timetable-count">${scheduleByDay[weekDays[selectedDay].label.split(" · ")[0]].length} classes</p></div></div><div class="schedule-list" id="timetable-list">${timetableMarkup(weekDays[selectedDay].label.split(" · ")[0])}</div></div>`;
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function showModal(title, message, actionLabel, onConfirm) {
  lastFocusedElement = document.activeElement;
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" aria-label="Close dialog">×</button><h2 id="modal-title">${title}</h2><p>${message}</p><button class="action-button modal-confirm">${actionLabel}</button></div>`;
  document.body.appendChild(backdrop);
  const close = () => {
    backdrop.remove();
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  };
  backdrop.dataset.modal = "true";
  backdrop.querySelector(".modal-close").addEventListener("click", close);
  backdrop.addEventListener("click", event => { if (event.target === backdrop) close(); });
  backdrop.querySelector(".modal-confirm").addEventListener("click", () => {
    close();
    if (onConfirm) onConfirm();
    else showToast("Done — you’re all set!");
  });
  backdrop.querySelector(".modal-close").focus();
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    renderPage(pageButton.dataset.page);
    if (typeof setMobileMenu === "function") setMobileMenu(false);
    return;
  }
  const toastButton = event.target.closest("[data-toast]");
  if (toastButton) return showToast(toastButton.dataset.toast);
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    activeFilter = filterButton.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(button => button.classList.toggle("selected", button === filterButton));
    const filterKey = activeFilter.toLowerCase();
    document.querySelectorAll(".searchable").forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = activeFilter === "All" || text.includes(filterKey) || (filterKey === "opportunities" && text.includes("opportunity"));
      card.hidden = !match;
    });
    return;
  }
  const dayButton = event.target.closest("[data-day]");
  if (dayButton) {
    document.querySelectorAll("[data-day]").forEach(button => button.classList.toggle("selected", button === dayButton));
    const [dayName, dateLabel] = dayButton.dataset.day.split(" · ");
    document.getElementById("timetable-day").textContent = dayButton.dataset.day.replace(" · ", ", ");
    document.getElementById("timetable-list").innerHTML = timetableMarkup(dayName);
    document.getElementById("timetable-count").textContent = `${scheduleByDay[dayName].length} classes`;
    return showToast("Showing your schedule for " + dayButton.dataset.day.split(" · ")[0] + ".");
  }
  const action = event.target.closest("[data-action]");
  if (action) {
    const title = action.dataset.title || "your item";
    if (action.dataset.action === "event") {
      if (joinedEvents.has(title)) return;
      return showModal(`Join ${title}?`, "Add this event to your campus plans. You can always change your mind later.", "Add to my events", () => {
        joinedEvents.add(title);
        writeStoredSet("campusconnect.joinedEvents", joinedEvents);
        action.textContent = "Added ✓";
        action.disabled = true;
        showToast(`You’re attending ${title}.`);
      });
    }
    if (action.dataset.action === "join") {
      if (joinedClubs.has(title)) return;
      joinedClubs.add(title);
      writeStoredSet("campusconnect.joinedClubs", joinedClubs);
      action.textContent = "Joined ✓";
      action.disabled = true;
      return showToast(`You’re now a member of ${title}.`);
    }
    if (action.dataset.action === "resource") return showModal(title, "This resource is available to Northfield students. Sign in with your campus account to access the full document.", "Continue to resource");
    if (action.dataset.action === "contact") return showModal(title, "Contact the Student Union front desk to arrange a pickup or share more details about this item.", "Got it");
    if (action.dataset.action === "report") return showModal("Report a lost or found item", "Visit the Student Union front desk to submit a report. Include when and where you lost or found the item so we can help reunite it with its owner.", "Got it");
  }
});

document.getElementById("global-search").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  if (query) {
    renderPage("search", false);
    if (window.location.hash !== "#search") history.replaceState(null, "", "#search");
  } else if (activePage === "search") {
    renderPage("dashboard", false);
    if (window.location.hash !== "#dashboard") history.replaceState(null, "", "#dashboard");
  }
});

const mobileMenu = document.getElementById("mobile-menu");
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");

function setMobileMenu(open) {
  sidebar.classList.toggle("open", open);
  sidebarBackdrop.classList.toggle("show", open);
  mobileMenu.setAttribute("aria-expanded", String(open));
  mobileMenu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

mobileMenu.addEventListener("click", () => setMobileMenu(!sidebar.classList.contains("open")));
sidebarBackdrop.addEventListener("click", () => setMobileMenu(false));

document.querySelector(".search-box").addEventListener("click", () => {
  if (window.matchMedia("(max-width: 760px)").matches) {
    document.querySelector(".search-box").classList.add("expanded");
    document.getElementById("global-search").focus();
  }
});

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector(".search-box").classList.add("expanded");
    document.getElementById("global-search").focus();
  }
  if (event.key === "Escape") {
    setMobileMenu(false);
    document.querySelector(".search-box").classList.remove("expanded");
    if (typeof campusSwitcher !== "undefined") {
      setDropdownOpen(campusSwitcher, campusOptions, false);
      setDropdownOpen(profileTrigger, profileOptions, false);
    }
    const modal = document.querySelector(".modal-backdrop");
    if (modal) modal.querySelector(".modal-close").click();
  }
});

window.addEventListener("hashchange", () => {
  const page = window.location.hash.slice(1) || "dashboard";
  renderPage(page, false);
});

const loginPage = document.getElementById("login-page");
const appShell = document.getElementById("app-shell");
const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const loginError = document.getElementById("login-error");

function showCampusPortal() {
  loginPage.classList.add("hidden");
  appShell.hidden = false;
  document.getElementById("global-search").focus();
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  loginEmail.classList.remove("invalid");
  loginPassword.classList.remove("invalid");

  const validEmail = loginEmail.value.trim() === "abcnhce@gmail.com";
  const validPassword = loginPassword.value === "abcnhce123";

  if (!validEmail || !validPassword) {
    loginError.textContent = "The email or password is incorrect.";
    if (!validEmail) loginEmail.classList.add("invalid");
    if (!validPassword) loginPassword.classList.add("invalid");
    (!validEmail ? loginEmail : loginPassword).focus();
    return;
  }

  loginError.textContent = "";
  showCampusPortal();
});

const installAppButton = document.getElementById("install-app");
const installHelp = document.getElementById("install-help");
let deferredInstallPrompt = null;

if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true) {
  installAppButton.hidden = true;
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

installAppButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    installHelp.textContent = "On iPhone or iPad, open this page in Safari, tap Share, then choose Add to Home Screen. On Android, open the browser menu and choose Install app or Add to Home screen.";
    installHelp.hidden = false;
    return;
  }

  try {
    await deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice.outcome === "accepted") {
      installHelp.textContent = "CampusConnect is being installed.";
      installHelp.hidden = false;
    }
  } catch (error) {
    console.error("CampusConnect installation could not be started.", error);
    installHelp.textContent = "Installation could not be started. Use your browser menu to install this app.";
    installHelp.hidden = false;
  }
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installAppButton.hidden = true;
  installHelp.textContent = "CampusConnect is installed and ready to open from your home screen.";
  installHelp.hidden = false;
});

const campusSwitcher = document.getElementById("campus-switcher");
const campusOptions = document.getElementById("campus-options");
const profileTrigger = document.getElementById("profile-trigger");
const profileOptions = document.getElementById("profile-options");

function setDropdownOpen(button, menu, open) {
  menu.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}

campusSwitcher.addEventListener("click", event => {
  event.stopPropagation();
  const open = campusOptions.hidden;
  setDropdownOpen(profileTrigger, profileOptions, false);
  setDropdownOpen(campusSwitcher, campusOptions, open);
});

profileTrigger.addEventListener("click", event => {
  event.stopPropagation();
  const open = profileOptions.hidden;
  setDropdownOpen(campusSwitcher, campusOptions, false);
  setDropdownOpen(profileTrigger, profileOptions, open);
});

campusOptions.addEventListener("click", event => {
  const option = event.target.closest("[data-campus]");
  if (!option) return;
  setDropdownOpen(campusSwitcher, campusOptions, false);
  showToast(`${option.dataset.campus} is selected.`);
});

profileOptions.addEventListener("click", event => {
  const action = event.target.closest("[data-profile-action]");
  if (!action) return;
  setDropdownOpen(profileTrigger, profileOptions, false);

  if (action.dataset.profileAction === "signout") {
    appShell.hidden = true;
    loginPage.classList.remove("hidden");
    loginEmail.value = "";
    loginPassword.value = "";
    loginError.textContent = "";
    loginEmail.focus();
  } else if (action.dataset.profileAction === "profile") {
    showToast("Profile settings are coming soon.");
  } else {
    showToast("Account settings are coming soon.");
  }
});

document.addEventListener("click", () => {
  setDropdownOpen(campusSwitcher, campusOptions, false);
  setDropdownOpen(profileTrigger, profileOptions, false);
});

document.getElementById("announcement-count").textContent = String(announcements.length);
let initialPage = window.location.hash.slice(1) || "dashboard";
if (initialPage === "search" && !document.getElementById("global-search").value.trim()) {
  initialPage = "dashboard";
  window.history.replaceState(null, "", "#dashboard");
}
renderPage(pageNames[initialPage] ? initialPage : "dashboard", false);
