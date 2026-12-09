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

const subjects = [
  { code: "24SCS11", name: "Mathematics for Computational Thinking", faculty: "Prof. Asha K" },
  { code: "24SCS12", name: "Advanced Algorithms", faculty: "Prof. Sukrutha A K" },
  { code: "24SCS13", name: "Concurrent Programming", faculty: "Prof. Anu Mohan" },
  { code: "24SCS14", name: "UX/UI Design Principles", faculty: "Prof. Anusha R" },
  { code: "24SCS15", name: "Research Methodology and IPR", faculty: "Prof. Amrutha B" },
  { code: "24SCL16", name: "Advanced Algorithms Lab", faculty: "Prof. Sukrutha A K" },
  { code: "24SCL17", name: "UX/UI Design Principles Lab", faculty: "Prof. Anusha R" }
];

const resourceDates = [
  "Mon, 30 Nov 2026 · 9:15 AM",
  "Mon, 30 Nov 2026 · 10:40 AM",
  "Mon, 30 Nov 2026 · 1:20 PM"
];

const resources = subjects.flatMap((subject, index) => {
  const isLab = subject.code.startsWith("24SCL");
  const assignmentModes = [
    ["pdf", "ppt"],
    ["pdf"],
    ["image", "link"],
    ["link"],
    ["pdf", "link"],
    ["pdf", "ppt"],
    ["image"]
  ][index];

  return [
    {
      id: `${subject.code}-question-bank`,
      subjectCode: subject.code,
      subjectName: subject.name,
      title: isLab ? "Lab viva question bank" : "Unit I & II question bank",
      text: isLab ? "Practice questions and viva prompts for the completed lab experiments." : "Faculty-curated practice questions for the first two course modules.",
      type: "Question bank",
      uploadedBy: subject.faculty,
      uploadedAt: resourceDates[0],
      formats: ["PDF"]
    },
    {
      id: `${subject.code}-notes`,
      subjectCode: subject.code,
      subjectName: subject.name,
      title: isLab ? "Experiment notes and code reference" : "Module-wise lecture notes",
      text: isLab ? "Experiment briefs, implementation notes, and lab reference material." : "Lecture notes and key concepts for the current semester.",
      type: "Notes",
      uploadedBy: subject.faculty,
      uploadedAt: resourceDates[1],
      formats: ["PDF", "PPT"]
    },
    {
      id: `${subject.code}-assignment`,
      subjectCode: subject.code,
      subjectName: subject.name,
      title: isLab ? "Lab assignment 01" : "Assignment 01",
      text: `Complete the ${subject.name} assignment and submit it in one of the formats selected by your faculty.`,
      type: "Assignment",
      uploadedBy: subject.faculty,
      uploadedAt: resourceDates[2],
      formats: assignmentModes.map(mode => mode.toUpperCase()),
      allowedModes: assignmentModes,
      dueAt: "Fri, 11 Dec 2026 · 11:59 PM"
    }
  ];
});

let selectedResourceCourse = "All";
let selectedResourceType = "All";
const submittedAssignments = new Set();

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

const placementJobs = [
  {
    id: "infosys-software-engineer",
    company: "Infosys",
    title: "Graduate Software Engineer",
    location: "Bengaluru · Hybrid",
    package: "6.5 LPA",
    employment: "Full-time",
    deadline: "15 Dec 2026",
    eligibility: ["B.E. in CSE, ISE, or IT", "Minimum 7.5 CGPA", "No active backlogs"],
    skills: ["Java", "Data structures", "Problem solving"],
    features: ["Structured graduate training", "Health insurance", "Learning allowance"]
  },
  {
    id: "tcs-data-analyst",
    company: "Tata Consultancy Services",
    title: "Associate Data Analyst",
    location: "Bengaluru · On-site",
    package: "5.2 LPA",
    employment: "Full-time",
    deadline: "20 Dec 2026",
    eligibility: ["B.E. in CSE, ISE, or AI & DS", "Minimum 7.0 CGPA", "No active backlogs"],
    skills: ["SQL", "Python basics", "Analytical thinking"],
    features: ["Mentorship program", "Certification support", "Flexible benefits"]
  },
  {
    id: "designco-ux-intern",
    company: "DesignCo",
    title: "UI/UX Design Intern",
    location: "Bengaluru · Hybrid",
    package: "₹25,000 / month",
    employment: "6-month internship",
    deadline: "22 Dec 2026",
    eligibility: ["B.E. in any branch", "Minimum 6.5 CGPA", "Portfolio required"],
    skills: ["Figma", "Interaction design", "Prototyping"],
    features: ["Live product projects", "Portfolio review", "Pre-placement offer opportunity"]
  }
];

const appliedPlacements = readStoredSet("campusconnect.appliedPlacements");

const pageNames = {
  dashboard: "Overview",
  announcements: "Announcements",
  events: "Events",
  timetable: "Timetable",
  "lost-found": "Lost & found",
  resources: "Resources",
  clubs: "Clubs & societies",
  placements: "Placements",
  profile: "Profile",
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

const defaultProfile = {
  name: "Jeslin",
  usn: "",
  fatherName: "",
  motherName: "",
  phone: "",
  address: "",
  bloodGroup: "",
  physics: "",
  chemistry: "",
  mathematics: ""
};

function getProfile() {
  try {
    return { ...defaultProfile, ...JSON.parse(localStorage.getItem("campusconnect.profile") || "{}") };
  } catch {
    return { ...defaultProfile };
  }
}

function getResumeMetadata() {
  try {
    return JSON.parse(localStorage.getItem("campusconnect.resume") || "null");
  } catch {
    return null;
  }
}

function openResumeDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("CampusConnectResume", 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains("files")) database.createObjectStore("files");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveResumeFile(file) {
  const database = await openResumeDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("files", "readwrite");
    transaction.objectStore("files").put(file, "resume");
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
  });
}

async function getResumeFile() {
  const database = await openResumeDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("files", "readonly");
    const request = transaction.objectStore("files").get("resume");
    request.onsuccess = () => {
      database.close();
      resolve(request.result || null);
    };
    request.onerror = () => {
      database.close();
      reject(request.error);
    };
  });
}

async function deleteResumeFile() {
  const database = await openResumeDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("files", "readwrite");
    transaction.objectStore("files").delete("resume");
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
  });
}

function profilePage() {
  const profile = getProfile();
  const resume = getResumeMetadata();
  const field = (label, name, type = "text", placeholder = "") =>
    `<label class="profile-field"><span>${label}</span><input type="${type}" name="${name}" value="${escapeHtml(profile[name] || "")}" placeholder="${placeholder}" /></label>`;
  const resumeSize = resume ? `${Math.max(1, Math.round(resume.size / 1024))} KB` : "";

  return `<div class="section-heading profile-heading"><div><div class="eyebrow">STUDENT INFORMATION</div><h1>Your profile</h1><p>Manage your personal and academic details.</p></div></div>
    <form class="profile-layout" id="profile-form">
      <aside class="profile-summary panel">
        <div class="profile-avatar">J</div>
        <h2>${escapeHtml(profile.name || "Jeslin")}</h2>
        <p>${escapeHtml(profile.usn || "USN not added")}</p>
        <span class="profile-course">Computer Science · Year 2</span>
      </aside>
      <div class="profile-details">
        <section class="panel profile-panel">
          <div class="panel-heading"><div><h3>Personal information</h3><p>Your basic student details</p></div></div>
          <div class="profile-fields">
            ${field("Full name", "name", "text", "Enter your name")}
            ${field("USN", "usn", "text", "Enter your USN")}
            ${field("Father's name", "fatherName", "text", "Enter father's name")}
            ${field("Mother's name", "motherName", "text", "Enter mother's name")}
            ${field("Phone number", "phone", "tel", "Enter phone number")}
            ${field("Blood group", "bloodGroup", "text", "For example: B+")}
          </div>
          <label class="profile-field profile-address"><span>Address</span><textarea name="address" rows="3" placeholder="Enter your address">${escapeHtml(profile.address || "")}</textarea></label>
        </section>
        <section class="panel profile-panel">
          <div class="panel-heading"><div><h3>12th grade marks</h3><p>Enter your P, C and M scores</p></div></div>
          <div class="profile-fields marks-fields">
            ${field("Physics (P)", "physics", "number", "0")}
            ${field("Chemistry (C)", "chemistry", "number", "0")}
            ${field("Mathematics (M)", "mathematics", "number", "0")}
          </div>
        </section>
        <section class="panel profile-panel resume-panel">
          <div class="panel-heading"><div><h3>Resume</h3><p>Upload a PDF or Word document</p></div></div>
          <label class="resume-upload" for="resume-file">
            <input id="resume-file" name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
            <span class="resume-upload-icon">⇧</span>
            <span><strong>Choose resume</strong><small>PDF, DOC or DOCX · Maximum 5 MB</small></span>
          </label>
          <div class="resume-current" id="resume-current">
            ${resume ? `<span class="resume-document-icon">▤</span><span class="resume-document-info"><strong>${escapeHtml(resume.name)}</strong><small>${escapeHtml(resumeSize)} · Uploaded ${escapeHtml(resume.updatedAt)}</small></span><button class="resume-action" type="button" data-action="download-resume">Download</button><button class="resume-remove" type="button" data-action="remove-resume" aria-label="Remove resume">×</button>` : `<p class="resume-empty">No resume uploaded yet.</p>`}
          </div>
        </section>
        <div class="profile-actions"><button class="action-button" type="reset">Cancel</button><button class="primary-profile-save" type="submit">Save profile</button></div>
      </div>
    </form>`;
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
  const todaySchedule = scheduleByDay.Monday;
  return `<div class="welcome-row"><div><div class="eyebrow">YOUR CAMPUS AT A GLANCE</div><h1>${greeting}, Jeslin <span>✦</span></h1><p>Here’s what’s happening around your campus today.</p></div><div class="date-pill"><span>▦</span>${date}</div></div>
    <section class="hero"><div class="hero-copy"><span class="hero-kicker">Your campus, in sync</span><h2>Make this semester count.</h2><p>Discover what’s happening, find your people, and stay in the loop.</p><button class="primary-light" data-page="events">Explore campus events <span>→</span></button></div><div class="hero-art" aria-hidden="true"><span class="art-spark">✦</span><div class="art-card back"><span class="sun">✦</span><small>YOUR CAMPUS</small></div><div class="art-card front"><span class="sun">✳</span><small>FIND YOUR NEXT</small></div></div></section>
    <section class="campus-brief"><div class="brief-icon">✦</div><div class="brief-copy"><div class="brief-title">Your campus, in sync <span class="beta-tag">TODAY</span></div><p>${announcements.length} fresh updates, ${events.length} upcoming events, and everything you need for a great day — all in one place.</p><div class="brief-pills"><span>✓ &nbsp; All caught up</span><span>◷ &nbsp; ${todaySchedule.length} classes today</span></div></div><button class="brief-link" data-page="announcements">Explore updates <span>→</span></button></section>
    <section class="metrics-grid" aria-label="Campus overview">
      <article class="metric-card"><span class="metric-icon metric-purple">▤</span><span class="metric-label">Campus updates</span><strong>${announcements.length}</strong><small>Notices to explore</small></article>
      <article class="metric-card"><span class="metric-icon metric-orange">▦</span><span class="metric-label">Upcoming events</span><strong>${events.length}</strong><small>Find your next thing</small></article>
      <article class="metric-card"><span class="metric-icon metric-green">◷</span><span class="metric-label">Classes today</span><strong>${todaySchedule.length}</strong><small>Next class at ${todaySchedule.length ? todaySchedule[0].time : "—"}</small></article>
      <article class="metric-card"><span class="metric-icon metric-blue">♧</span><span class="metric-label">Student clubs</span><strong>${clubs.length}</strong><small>Find your community</small></article>
    </section>
    <div class="dashboard-grid"><div class="left-stack"><section class="panel"><div class="panel-heading"><div><h3>Latest announcements</h3><p>Important updates from around campus</p></div><button class="text-link" data-page="announcements">View all →</button></div><div class="notice-list">${announcements.slice(0,3).map(announcementMarkup).join("")}</div></section>
      <section class="panel"><div class="panel-heading"><div><h3>Coming up on campus</h3><p>Save a spot at something you’ll love</p></div><button class="text-link" data-page="events">All events →</button></div>${events.slice(0,3).map(item => eventMarkup(item, false)).join("")}</section></div>
      <div class="right-stack">      <section class="panel"><div class="panel-heading"><div><h3>Your day</h3><p>${today.toLocaleDateString("en-US", { weekday: "long" })} · ${todaySchedule.length} classes</p></div><button class="text-link" data-page="timetable">Full week →</button></div><div class="schedule-list">${todaySchedule.map(item => `<div class="schedule-item"><time class="schedule-time">${item.time}</time><span class="schedule-color ${item.tone}"></span><div class="schedule-info"><strong>${item.title}</strong><small>${item.room}</small></div></div>`).join("")}</div></section>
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

function resourceCardMarkup(resource) {
  const isAssignment = resource.type === "Assignment";
  const submitted = submittedAssignments.has(resource.id);
  const formats = resource.formats.map(format => `<span class="resource-format">${format}</span>`).join("");
  const action = isAssignment
    ? `<button class="action-button" data-action="submit-assignment" data-resource-id="${resource.id}" ${submitted ? "disabled" : ""}>${submitted ? "Submitted ✓" : "Submit assignment"}</button>`
    : `<button class="action-button" data-action="open-resource" data-resource-id="${resource.id}">View resource</button>`;

  return `<article class="resource-card">
    <div class="resource-card-top"><span class="resource-type resource-type-${resource.type.toLowerCase().replace(" ", "-")}">${resource.type}</span><span class="resource-course-code">${resource.subjectCode}</span></div>
    <h2>${resource.title}</h2>
    <p class="resource-card-subject">${resource.subjectName}</p>
    <p class="resource-card-description">${resource.text}</p>
    <div class="resource-formats"><span>${isAssignment ? "Accepted submission" : "Available format"}</span>${formats}</div>
    ${isAssignment ? `<p class="resource-due-date">Due ${resource.dueAt}</p>` : ""}
    <div class="resource-card-footer">
      <div class="resource-uploader"><strong>${isAssignment ? "Assigned by" : "Uploaded by"} ${resource.uploadedBy}</strong><time>${resource.uploadedAt}</time></div>
      ${action}
    </div>
  </article>`;
}

function resourcePage() {
  const visibleResources = resources.filter(resource =>
    (selectedResourceCourse === "All" || resource.subjectCode === selectedResourceCourse) &&
    (selectedResourceType === "All" || resource.type === selectedResourceType)
  );
  const subjectsOptions = subjects.map(subject =>
    `<option value="${subject.code}" ${selectedResourceCourse === subject.code ? "selected" : ""}>${subject.code} · ${subject.name}</option>`
  ).join("");
  const resourceTypes = ["All", "Question bank", "Notes", "Assignment"];
  const typeButtons = resourceTypes.map(type =>
    `<button class="resource-type-filter ${selectedResourceType === type ? "selected" : ""}" type="button" data-resource-type="${type}" aria-pressed="${selectedResourceType === type}">${type}</button>`
  ).join("");
  const cards = visibleResources.map(resourceCardMarkup).join("");

  return `<div class="section-heading resource-heading"><div><div class="eyebrow">SUBJECT MATERIALS</div><h1>Resources</h1><p>Find question banks, class notes, and assignments for your subjects.</p></div><span class="resource-total">${resources.length} resources</span></div>
    <section class="resource-controls" aria-label="Filter subject resources">
      <label class="resource-subject-select" for="resource-subject"><span>Subject</span><select id="resource-subject"><option value="All" ${selectedResourceCourse === "All" ? "selected" : ""}>All subjects</option>${subjectsOptions}</select></label>
      <div class="resource-type-filters" role="group" aria-label="Resource type">${typeButtons}</div>
    </section>
    <div class="resource-results-heading"><strong>${visibleResources.length} ${visibleResources.length === 1 ? "resource" : "resources"}</strong><span>${selectedResourceCourse === "All" ? "Across all subjects" : subjects.find(subject => subject.code === selectedResourceCourse).name}</span></div>
    <div class="resource-grid">${cards || `<div class="empty-state full-width"><strong>No resources in this category yet</strong>Choose another resource type or subject.</div>`}</div>
    <p class="resource-demo-note">Demo interface: resource files and assignment submissions are not sent to a server.</p>`;
}

function updateAssignmentSubmissionField(form, mode) {
  const field = form.querySelector("#assignment-submission-field");
  if (mode === "link") {
    field.innerHTML = `<label for="assignment-link">Submission link</label><input id="assignment-link" name="submissionLink" type="url" placeholder="https://..." required />`;
    return;
  }

  const acceptByMode = {
    pdf: ".pdf,application/pdf",
    ppt: ".ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation",
    image: ".png,.jpg,.jpeg,image/png,image/jpeg"
  };
  const formats = {
    pdf: "PDF",
    ppt: "PPT or PPTX",
    image: "PNG or JPEG image"
  };
  field.innerHTML = `<label for="assignment-file">Upload ${formats[mode]}</label><input id="assignment-file" name="submissionFile" type="file" accept="${acceptByMode[mode]}" required /><small>Accepted: ${formats[mode]}</small>`;
}

function openAssignmentSubmission(resource) {
  lastFocusedElement = document.activeElement;
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  const modeOptions = resource.allowedModes.map(mode =>
    `<option value="${mode}">${mode === "pdf" ? "PDF" : mode === "ppt" ? "PPT / PPTX" : mode === "image" ? "PNG / JPEG image" : "Link"}</option>`
  ).join("");
  backdrop.innerHTML = `<section class="modal assignment-modal" role="dialog" aria-modal="true" aria-labelledby="assignment-modal-title">
    <button class="modal-close" type="button" aria-label="Close dialog">×</button>
    <div class="eyebrow">${resource.subjectCode} · ${resource.subjectName}</div>
    <h2 id="assignment-modal-title">${resource.title}</h2>
    <p class="assignment-modal-deadline">Due ${resource.dueAt}</p>
    <form id="assignment-submit-form" data-resource-id="${resource.id}">
      <label for="assignment-mode">Submission format</label>
      <select id="assignment-mode" name="submissionMode">${modeOptions}</select>
      <div id="assignment-submission-field"></div>
      <button class="action-button assignment-submit-button" type="submit">Submit assignment</button>
    </form>
  </section>`;
  document.body.appendChild(backdrop);
  const close = () => {
    backdrop.remove();
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  };
  backdrop.querySelector(".modal-close").addEventListener("click", close);
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) close();
  });
  const form = backdrop.querySelector("#assignment-submit-form");
  updateAssignmentSubmissionField(form, resource.allowedModes[0]);
  form.addEventListener("change", event => {
    if (event.target.name === "submissionMode") {
      updateAssignmentSubmissionField(form, event.target.value);
    }
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const mode = form.elements.submissionMode.value;
    if (mode !== "link") {
      const file = form.elements.submissionFile.files[0];
      const extension = file.name.split(".").pop().toLowerCase();
      const allowedExtensions = {
        pdf: ["pdf"],
        ppt: ["ppt", "pptx"],
        image: ["png", "jpg", "jpeg"]
      };
      if (!allowedExtensions[mode].includes(extension)) {
        form.elements.submissionFile.setCustomValidity("Choose a file matching the selected submission format.");
        form.elements.submissionFile.reportValidity();
        form.elements.submissionFile.setCustomValidity("");
        return;
      }
    }

    submittedAssignments.add(resource.id);
    close();
    renderResourcePage();
    showToast("Assignment submission recorded in this demo.");
  });
  backdrop.querySelector(".modal-close").focus();
}

function renderResourcePage() {
  document.getElementById("content").innerHTML = resourcePage();
}

function searchMarkup(query) {
  const escapedQuery = escapeHtml(query);
  const searchableItems = [
    ...announcements.map(item => ({ title: item.title, text: item.text, type: item.tag, kind: "Announcement" })),
    ...events.map(item => ({ title: item.title, text: item.detail, type: item.category, kind: "Event" })),
    ...resources.map(item => ({ title: item.title, text: `${item.subjectCode} ${item.subjectName} ${item.text} ${item.uploadedBy}`, type: item.type, kind: "Resource" })),
    ...lostItems.map(item => ({ title: item.title, text: item.text, type: item.type, kind: "Lost & found" })),
    ...clubs.map(item => ({ title: item.title, text: item.text, type: item.type, kind: "Club" })),
    ...placementJobs.map(item => ({ title: `${item.company} ${item.title}`, text: `${item.location} ${item.eligibility.join(" ")} ${item.skills.join(" ")}`, type: "Placement", kind: "Placement" }))
  ];
  const matches = searchableItems.filter(item => `${item.title} ${item.text} ${item.type}`.toLowerCase().includes(query));
  const cards = matches.map(item => `<article class="listing-card searchable"><span class="tag">${item.kind}</span><h3 style="margin-top:10px">${item.title}</h3><p>${item.text}</p><div class="listing-meta"><span>${item.type}</span></div></article>`).join("");
  return `<div class="section-heading"><div><div class="eyebrow">CAMPUS CONNECT</div><h1>Search</h1><p>${matches.length} result${matches.length === 1 ? "" : "s"} for “${escapedQuery}”</p></div></div><div class="listing-grid">${cards || `<div class="empty-state full-width"><strong>No matches found</strong>Try another campus search.</div>`}</div>`;
}

function timetableMarkup(dayName) {
  const items = scheduleByDay[dayName] || scheduleByDay.Monday;
  return items.map(item => `<div class="schedule-item"><time class="schedule-time">${item.time}</time><span class="schedule-color ${item.tone === "purple" ? "" : item.tone}" ${item.tone === "purple" ? 'style="background:#c295db"' : ""}></span><div class="schedule-info"><strong>${item.title}</strong><small>${item.room}</small></div></div>`).join("");
}

function placementCardMarkup(job) {
  const applied = appliedPlacements.has(job.id);
  return `<article class="placement-card">
    <div class="placement-card-heading"><div><span class="placement-company">${job.company}</span><h2>${job.title}</h2></div><span class="placement-employment">${job.employment}</span></div>
    <div class="placement-summary"><span>⌖ ${job.location}</span><strong>${job.package}</strong></div>
    <div class="placement-section"><h3>Eligibility criteria</h3><ul>${job.eligibility.map(item => `<li>${item}</li>`).join("")}</ul></div>
    <div class="placement-section"><h3>Skills to highlight</h3><div class="placement-tags">${job.skills.map(skill => `<span>${skill}</span>`).join("")}</div></div>
    <div class="placement-section"><h3>Role features</h3><div class="placement-features">${job.features.map(feature => `<span>✓ ${feature}</span>`).join("")}</div></div>
    <div class="placement-card-footer"><span class="placement-deadline">Apply by ${job.deadline}</span><button class="action-button placement-apply-button ${applied ? "applied" : ""}" type="button" data-action="apply-placement" data-job-id="${job.id}" ${applied ? "disabled" : ""}>${applied ? "Successfully applied ✓" : "Apply now"}</button></div>
  </article>`;
}

function placementsPage() {
  const appliedCount = placementJobs.filter(job => appliedPlacements.has(job.id)).length;
  return `<div class="section-heading placement-page-heading"><div><div class="eyebrow">CAREER OPPORTUNITIES</div><h1>Placements</h1><p>Explore current openings, review eligibility, and apply for roles that fit your goals.</p></div><span class="placement-open-count">${placementJobs.length - appliedCount} open roles</span></div>
    <section class="placement-banner"><div class="placement-banner-icon">✧</div><div><strong>Your next opportunity starts here</strong><p>Check each role's criteria and application deadline before applying. Your applications are saved in this browser.</p></div><span class="placement-applied-count">${appliedCount} applied</span></section>
    <div class="placement-grid">${placementJobs.map(placementCardMarkup).join("")}</div>
    <p class="placement-demo-note">Demo listings for the student portal. Applications are not sent to employers.</p>`;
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
  if (activePage === "resources") {
    selectedResourceCourse = "All";
    selectedResourceType = "All";
    content.innerHTML = resourcePage();
  }
  if (activePage === "lost-found") content.innerHTML = listingPage("Lost & found", "Lost something or found an item? Help it find its way home.", lostItems, ["All", "Lost", "Found"], "lost");
  if (activePage === "clubs") content.innerHTML = listingPage("Clubs & societies", "Find your people. Explore the groups that make Northfield yours.", clubs, ["All", "Arts", "Community", "Technology", "Design"], "club");
  if (activePage === "placements") content.innerHTML = placementsPage();
  if (activePage === "profile") content.innerHTML = profilePage();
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
  const resourceTypeButton = event.target.closest("[data-resource-type]");
  if (resourceTypeButton) {
    selectedResourceType = resourceTypeButton.dataset.resourceType;
    return renderResourcePage();
  }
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
    if (action.dataset.action === "download-resume") {
      getResumeFile()
        .then(file => {
          if (!file) return showToast("Resume file is no longer available.");
          const url = URL.createObjectURL(file);
          const link = document.createElement("a");
          link.href = url;
          link.download = getResumeMetadata()?.name || "resume";
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        })
        .catch(() => showToast("The resume could not be downloaded."));
      return;
    }
    if (action.dataset.action === "remove-resume") {
      deleteResumeFile()
        .then(() => {
          localStorage.removeItem("campusconnect.resume");
          renderPage("profile", false);
          showToast("Resume removed.");
        })
        .catch(() => showToast("The resume could not be removed."));
      return;
    }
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
    if (action.dataset.action === "open-resource") {
      const resource = resources.find(item => item.id === action.dataset.resourceId);
      if (!resource) return;
      return showModal(resource.title, `${resource.subjectCode} · ${resource.subjectName}. Uploaded by ${resource.uploadedBy} on ${resource.uploadedAt}. This is a front-end preview; the actual file is not connected.`, "Close preview");
    }
    if (action.dataset.action === "submit-assignment") {
      const resource = resources.find(item => item.id === action.dataset.resourceId);
      if (resource) return openAssignmentSubmission(resource);
    }
    if (action.dataset.action === "apply-placement") {
      const job = placementJobs.find(item => item.id === action.dataset.jobId);
      if (!job || appliedPlacements.has(job.id)) return;
      appliedPlacements.add(job.id);
      writeStoredSet("campusconnect.appliedPlacements", appliedPlacements);
      action.textContent = "Successfully applied ✓";
      action.classList.add("applied");
      action.disabled = true;
      const appliedCount = placementJobs.filter(item => appliedPlacements.has(item.id)).length;
      document.querySelector(".placement-applied-count").textContent = `${appliedCount} applied`;
      document.querySelector(".placement-open-count").textContent = `${placementJobs.length - appliedCount} open roles`;
      return showToast(`Successfully applied for ${job.title}.`);
    }
    if (action.dataset.action === "resource") return showModal(title, "This resource is available to Northfield students. Sign in with your campus account to access the full document.", "Continue to resource");
    if (action.dataset.action === "contact") return showModal(title, "Contact the Student Union front desk to arrange a pickup or share more details about this item.", "Got it");
    if (action.dataset.action === "report") return showModal("Report a lost or found item", "Visit the Student Union front desk to submit a report. Include when and where you lost or found the item so we can help reunite it with its owner.", "Got it");
  }
});

document.addEventListener("change", event => {
  if (event.target.id === "resource-subject") {
    selectedResourceCourse = event.target.value;
    renderResourcePage();
  }
  if (event.target.id === "resume-file") {
    const file = event.target.files?.[0];
    if (!file) return;
    const allowedExtensions = /\.(pdf|doc|docx)$/i;
    if (!allowedExtensions.test(file.name)) {
      showToast("Please upload a PDF, DOC or DOCX file.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("Resume must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }
    saveResumeFile(file)
      .then(() => {
        localStorage.setItem("campusconnect.resume", JSON.stringify({
          name: file.name,
          type: file.type,
          size: file.size,
          updatedAt: new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })
        }));
        renderPage("profile", false);
        showToast("Resume uploaded successfully.");
      })
      .catch(error => {
        console.error("Resume could not be saved.", error);
        showToast("Resume could not be uploaded.");
      });
  }
});

const searchBox = document.querySelector(".search-box");
const globalSearch = document.getElementById("global-search");

function setSearchExpanded(expanded) {
  searchBox.classList.toggle("expanded", expanded);
  if (!expanded) globalSearch.blur();
}

globalSearch.addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  if (query) {
    renderPage("search", false);
    if (window.location.hash !== "#search") history.replaceState(null, "", "#search");
  } else if (activePage === "search") {
    renderPage("dashboard", false);
    if (window.location.hash !== "#dashboard") history.replaceState(null, "", "#dashboard");
  }
  if (!event.target.value.trim() && window.matchMedia("(max-width: 760px)").matches) {
    setSearchExpanded(false);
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

searchBox.addEventListener("click", () => {
  if (window.matchMedia("(max-width: 760px)").matches) {
    setSearchExpanded(true);
    globalSearch.focus();
  }
});

document.addEventListener("click", event => {
  if (searchBox.classList.contains("expanded") && !searchBox.contains(event.target)) {
    setSearchExpanded(false);
  }
});

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    setSearchExpanded(true);
    globalSearch.focus();
  }
  if (event.key === "Escape") {
    setMobileMenu(false);
    setSearchExpanded(false);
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
const passwordToggle = document.getElementById("password-toggle");
const loginError = document.getElementById("login-error");

passwordToggle.addEventListener("click", () => {
  const isVisible = loginPassword.type === "text";
  loginPassword.type = isVisible ? "password" : "text";
  passwordToggle.setAttribute("aria-label", `${isVisible ? "Show" : "Hide"} password`);
  passwordToggle.setAttribute("aria-pressed", String(!isVisible));
});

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
  showToast("Logged in successfully.");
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
    renderPage("profile");
  } else {
    showToast("Account settings are coming soon.");
  }
});

document.addEventListener("submit", event => {
  if (event.target.id !== "profile-form") return;
  event.preventDefault();
  const formData = new FormData(event.target);
  const profile = Object.fromEntries(formData.entries());
  try {
    localStorage.setItem("campusconnect.profile", JSON.stringify(profile));
  } catch {
    showToast("Profile could not be saved in this browser.");
    return;
  }
  showToast("Profile saved successfully.");
  renderPage("profile", false);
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
