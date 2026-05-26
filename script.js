const semesterSubjects = {

  1: [
    { name: "Foundation English", credits: 3, type: "LIT" },
    { name: "Matrices and Calculus", credits: 4, type: "Theory" },
    { name: "Engineering Physics", credits: 4, type: "LIT" },
    { name: "FEEE", credits: 3, type: "Theory" },
    { name: "Programming in C", credits: 4, type: "LIT" },
    { name: "Computational Thinking", credits: 2, type: "LIT" },
    { name: "Heritage of Tamils", credits: 1, type: "Theory" }
  ],

  2: [
    { name: "Professional Communication", credits: 3, type: "LIT" },
    { name: "Discrete Mathematics", credits: 4, type: "Theory" },
    { name: "Engineering Chemistry", credits: 4, type: "LIT" },
    { name: "Engineering Drawing", credits: 4, type: "LIT" },
    { name: "Makerspace", credits: 3, type: "LIT" },
    { name: "Tamils and Technology", credits: 1, type: "Theory" },
    { name: "OOP", credits: 3, type: "LIT" }
  ],

  3: [
    { name: "Probability and Statistics", credits: 4, type: "Theory" },
    { name: "Software Engineering", credits: 3, type: "Theory" },
    { name: "Data Structures", credits: 5, type: "LIT" },
    { name: "Digital System Design", credits: 5, type: "LIT" },
    { name: "Java Programming", credits: 5, type: "LIT" }
  ],

  4: [
    { name: "Linear Algebra", credits: 4, type: "Theory" },
    { name: "DBMS", credits: 5, type: "LIT" },
    { name: "Computer Architecture", credits: 4, type: "LIT" },
    { name: "Full Stack Technologies", credits: 4, type: "LIT" },
    { name: "DAA", credits: 3, type: "Theory" }
  ],

  5: [
    { name: "Operating Systems", credits: 5, type: "LIT" },
    { name: "Computer Networks", credits: 5, type: "LIT" },
    { name: "Theory of Computation", credits: 3, type: "Theory" },
    { name: "Professional Elective", credits: 3, type: "Theory" },
    { name: "Open Elective", credits: 3, type: "Theory" },
    { name: "Entrepreneurship Development", credits: 3, type: "LIT" }
  ],

  6: [
    { name: "Cryptography", credits: 4, type: "LIT" },
    { name: "Compiler Design", credits: 4, type: "LIT" },
    { name: "Machine Learning", credits: 5, type: "LIT" },
    { name: "Professional Elective II", credits: 3, type: "Theory" },
    { name: "Professional Elective III", credits: 3, type: "Theory" },
    { name: "Open Elective II", credits: 3, type: "Theory" }
  ],

  7: [
    { name: "Emerging Technology I", credits: 4, type: "LIT" },
    { name: "Emerging Technology II", credits: 3, type: "Theory" },
    { name: "Professional Elective IV", credits: 3, type: "Theory" },
    { name: "Professional Elective V", credits: 3, type: "Theory" },
    { name: "Professional Elective VI", credits: 3, type: "Theory" }
  ],

  8: [
    { name: "Project Work", credits: 8, type: "Project" }
  ]
};

const semesterSelect = document.getElementById("semesterSelect");
const subjectsContainer = document.getElementById("subjectsContainer");
const attendanceForm = document.getElementById("attendanceForm");
const subjectTitle = document.getElementById("subjectTitle");

const totalClasses = document.getElementById("totalClasses");
const absentClasses = document.getElementById("absentClasses");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const resultCard = document.getElementById("resultCard");

const attendancePercentage =
  document.getElementById("attendancePercentage");

const safeLeaves =
  document.getElementById("safeLeaves");

const statusText =
  document.getElementById("statusText");

const progressBar =
  document.getElementById("progressBar");

const themeToggle =
  document.getElementById("themeToggle");

let selectedSubject = null;

/* Semester Change */

semesterSelect.addEventListener("change", () => {

  const semester = semesterSelect.value;

  subjectsContainer.innerHTML = "";

  attendanceForm.classList.add("hidden");
  resultCard.classList.add("hidden");

  if (!semester) return;

  semesterSubjects[semester].forEach(subject => {

    const card = document.createElement("div");

    card.classList.add("subject-card");

    card.innerHTML = `
      <h3>📘</h3>
      <p>${subject.name}</p>
      <small>${subject.credits} Credits • ${subject.type}</small>
    `;

    card.addEventListener("click", () => {

      selectedSubject = subject;

      subjectTitle.innerHTML = `
        ${subject.name}
        <br>
        <small>
          ${subject.credits} Credits | ${subject.type}
        </small>
      `;

      attendanceForm.classList.remove("hidden");

      window.scrollTo({
        top: attendanceForm.offsetTop - 50,
        behavior: "smooth"
      });

    });

    subjectsContainer.appendChild(card);

  });

});

/* Calculate Attendance */

calculateBtn.addEventListener("click", () => {

  const total = parseInt(totalClasses.value);
  const absent = parseInt(absentClasses.value);

  if (!total || absent < 0 || absent > total) {
    alert("Please enter valid values");
    return;
  }

  const attended = total - absent;

  /* Attendance Percentage */

  const attendance =
    ((attended / total) * 100).toFixed(2);

  /* Safe Classes */

  const safeClasses =
    Math.floor(
      (attended - (0.75 * total)) / 0.75
    );

  /* Approx Leave Hours */

  let leaveHours = 0;

  if (selectedSubject.type === "Theory") {

    leaveHours = safeClasses * 1;

  } else if (selectedSubject.type === "LIT") {

    leaveHours = safeClasses * 2;

  } else {

    leaveHours = safeClasses * 4;
  }

  attendancePercentage.innerText =
    `${attendance}%`;

  safeLeaves.innerHTML =
    `
    ${safeClasses > 0 ? safeClasses : 0}
    <br>
    <small>
      Approx ${leaveHours > 0 ? leaveHours : 0}
      hours leave possible
    </small>
    `;

  progressBar.style.width =
    `${attendance}%`;

  /* Attendance Status */

  if (attendance >= 75) {

    statusText.innerHTML = "SAFE ✅";
    statusText.style.color = "#00e676";
    progressBar.style.background = "#00e676";

  }

  else if (attendance >= 65) {

    statusText.innerHTML = "WARNING ⚠️";
    statusText.style.color = "#ffd600";
    progressBar.style.background = "#ffd600";

  }

  else {

    statusText.innerHTML =
      "LOW ATTENDANCE ❌";

    statusText.style.color = "#ff5252";
    progressBar.style.background = "#ff5252";
  }

  /* Additional Message */

  const requiredAttendance =
    Math.ceil((0.75 * total) - attended);

  if (attendance < 75) {

    statusText.innerHTML += `
      <br>
      <small>
        Attend next ${Math.abs(requiredAttendance)}
        classes continuously
      </small>
    `;
  }

  resultCard.classList.remove("hidden");

});

/* Reset */

resetBtn.addEventListener("click", () => {

  totalClasses.value = "";
  absentClasses.value = "";

  resultCard.classList.add("hidden");

});
