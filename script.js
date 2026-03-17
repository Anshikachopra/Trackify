// INTRO REMOVE
setTimeout(() => {
  document.getElementById("intro").style.display = "none";
}, 2500);

/* PAGE SWITCH */
function showPage(page) {
  document.getElementById("jobsPage").classList.add("hidden");
  document.getElementById("resumePage").classList.add("hidden");

  if (page === "jobs") {
    document.getElementById("jobsPage").classList.remove("hidden");
  } else {
    document.getElementById("resumePage").classList.remove("hidden");
  }
}

/* STORAGE */
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
let resumes = JSON.parse(localStorage.getItem("resumes")) || [];

/* MODAL */
let editIndex = null;

function openModal() {
  document.getElementById("modal").classList.remove("hidden");
}
function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

/* SAVE JOB */
function saveJob() {
  let company = document.getElementById("company").value;
  let role = document.getElementById("role").value;
  let status = document.getElementById("status").value;
  let date = document.getElementById("date").value;
  let link = document.getElementById("link").value;

  if (!company || !role) {
    alert("Fill required fields");
    return;
  }

  let job = { company, role, status, date, link };

  if (editIndex !== null) {
    // UPDATE EXISTING
    jobs[editIndex] = job;
    editIndex = null;
  } else {
    // NEW ENTRY
    jobs.push(job);
  }

  localStorage.setItem("jobs", JSON.stringify(jobs));

  displayJobs();
  closeModal();

  // clear inputs
  document.getElementById("company").value = "";
  document.getElementById("role").value = "";
  document.getElementById("date").value = "";
  document.getElementById("link").value = "";
}

/* DISPLAY JOBS */
function displayJobs() {
  let jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  jobs.forEach((job, index) => {

    let div = document.createElement("div");
    div.className = "card";

    let statusClass = job.status.toLowerCase();

    div.innerHTML = `
      <h3>${job.company}</h3>
      <p>${job.role}</p>
      <p class="status ${statusClass}">${job.status}</p>
      <p>${job.date}</p>
      <a href="${job.link}" target="_blank">Access Link</a>
      <button class="edit-btn">✏️</button>
    `;

    let editBtn = div.querySelector(".edit-btn");

    if (editBtn) {
      editBtn.onclick = () => openOptions(index);
    }

    jobList.appendChild(div);
  });
}

let selectedIndex = null;

function openOptions(index) {
  selectedIndex = index;
  document.getElementById("optionPopup").classList.remove("hidden");
}

function handleDelete() {
  jobs.splice(selectedIndex, 1);
  localStorage.setItem("jobs", JSON.stringify(jobs));

  closeOptions();
  displayJobs();
}

function handleEdit() {
  let job = jobs[selectedIndex];

  document.getElementById("company").value = job.company;
  document.getElementById("role").value = job.role;
  document.getElementById("status").value = job.status;
  document.getElementById("date").value = job.date;
  document.getElementById("link").value = job.link;

  editIndex = selectedIndex;

  closeOptions();
  openModal();
}

function closeOptions() {
  document.getElementById("optionPopup").classList.add("hidden");
}
function searchJobs() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let company = card.querySelector("h3").innerText.toLowerCase();

    if (company.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
/* EDIT / DELETE */
function editJob(index) {
  let action = prompt("Type edit or delete");

  if (action === "delete") {
    jobs.splice(index, 1);
  } else if (action === "edit") {
    jobs[index].company = prompt("Company", jobs[index].company);
    jobs[index].role = prompt("Role", jobs[index].role);
    jobs[index].status = prompt("Status", jobs[index].status);
  }

  localStorage.setItem("jobs", JSON.stringify(jobs));
  displayJobs();
}

/* RESUME */
function addResume() {
  let title = prompt("Resume Name");
  let desc = prompt("Description");

  let file = prompt("Paste resume link (Drive link)");

  resumes.push({ title, desc, file });
  localStorage.setItem("resumes", JSON.stringify(resumes));

  displayResumes();
}

function displayResumes() {
  let list = document.getElementById("resumeList");
  list.innerHTML = "";

  resumes.forEach((r, i) => {
    list.innerHTML += `
      <div class="card">
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
        <a href="${r.file}" target="_blank">Open</a>
        <button onclick="deleteResume(${i})">Delete</button>
      </div>
    `;
  });
}

function deleteResume(i) {
  resumes.splice(i, 1);
  localStorage.setItem("resumes", JSON.stringify(resumes));
  displayResumes();
}

function showOptions(index) {
  let choice = prompt("Type 'edit' or 'delete'");

  if (choice === "delete") {
    jobs.splice(index, 1);
    localStorage.setItem("jobs", JSON.stringify(jobs));
    displayJobs();
  } 
  else if (choice === "edit") {
    openEditModal(index);
  }
}
/* LOAD */
window.onload = function () {
  displayJobs();
  displayResumes();
};