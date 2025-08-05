// This is option 1 when you want to test array of objects is empty.
// If it empty when you (add new students) it'll automatically (dynamic) add new student from 1.
// Note: If you want to do this when you don't want static data in html.
// And want when add new student it'll start student from 1.
// If you want to test it please, comment js code from line 7-10 before.
// And in html code (file) you comment line 71-97 for test.
// When test please open comment in html code line 67-70.

/* const students = []; // JS will only push new students you add */

// This is option 2 when you want to test array of objects is have static data.
// If it has 2 static datas.
// When you (add new students) it'll automatically (dynamic) add new student cotinue to 3.
// Note: If you want to do this when you want 2 static datas in html.
// If you want to test it you can because I chose it too (don't do anything else), It work.
const students = [
  { name: "Piseth Mao", grade: "B" },
  { name: "Chanchhay Srey", grade: "A" },
];
/** @type {HTMLInputElement} */
// I do this because I want line 36 It suggest value to use.
const nameInput = document.getElementById("student-name");
/** @type {HTMLInputElement} */
// It the same too because I want line 37 It suggest value to use.
const gradeInput = document.getElementById("student-grade");
const addButton = document.querySelector("button.bg-blue-600");
const studentListSection = document.getElementById("student-list");
const totalSpan = document.querySelector("footer span");
/** @type {HTMLInputElement} */
const filterInput = document.querySelector(
  "input[placeholder='Filter by Grade']"
);
const filterButton = document.querySelector("button.bg-purple-600");
const resetButton = document.querySelector("button.bg-gray-300");
function createStudentCard(index, name, grade) {
  const card = document.createElement("div");
  card.className =
    "student-card relative bg-white rounded-xl p-5 shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group";
  const colorBar = document.createElement("div");
  colorBar.className =
    "absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-sky-400 to-blue-600 rounded-l-full";
  const title = document.createElement("h3");
  title.className =
    "font-semibold text-lg group-hover:text-blue-600 transition duration-300";
  title.textContent = `${index}. ${name}`;
  const gradeInfo = document.createElement("p");
  gradeInfo.className = "text-gray-600";
  gradeInfo.innerHTML = `Grade: <span class="font-semibold text-blue-600 group-hover:text-purple-600 transition">${grade}</span>`;
  card.appendChild(colorBar);
  card.appendChild(title);
  card.appendChild(gradeInfo);
  return card;
}
function updateTotalStudentCount() {
  const total = document.querySelectorAll("#student-list .student-card").length;
  totalSpan.textContent = total;
}
/** @param {{ name: string, grade: string }[]} list */
function renderStudentList(list) {
  studentListSection.innerHTML = "";
  list.forEach((s, i) => {
    const card = createStudentCard(i + 1, s.name, s.grade);
    studentListSection.appendChild(card);
  });
  updateTotalStudentCount();
}

/* 
This is option 1 when you want to test it with section in html code from line 73-99.
Note: If you want to test it you can because I chose it too (don't do anything else), It work.
I want to use it because js code function so simple, readable, and easy matainant.
But, html code is long and but easy to use!
*/
function addStudent() {
  const name = nameInput.value.trim();
  const grade = gradeInput.value.trim().toUpperCase();
  if (name === "" || grade === "") {
    alert("Please enter both name and grade.");
    return;
  }
  students.push({ name, grade });
  // Replace These

  /* const index = studentListSection.children.length + 1;
  const card = createStudentCard(index, name, grade);
  studentListSection.appendChild(card);
  updateTotalStudentCount(); */

  // With This
  renderStudentList(students);
  nameInput.value = "";
  gradeInput.value = "";
}
addButton.addEventListener("click", addStudent);
filterButton.addEventListener("click", () => {
  const grade = filterInput.value.trim().toUpperCase();
  if (!grade) {
    alert("Please enter a grade to filter.");
    return;
  }
  const filtered = students.filter((s) => s.grade.toUpperCase() === grade);
  renderStudentList(filtered);
});
resetButton.addEventListener("click", () => {
  filterInput.value = "";
  renderStudentList(students);
});
/* 
This is option 2 when you want to test it with template in html code.
If you want to test it please, comment js code from line 51-66 before.
And in html code (file) you comment line 73-99 for test.
When test please open comment in html code line 68-71.
I don't want to use it because js code function so complex don't readable hard matainant not ease to look.
But, html code a little and easy to use!
*/

// function addStudent(name, grade) {
//   /** @type {HTMLTemplateElement} */
//   const template = document.getElementById("student-template");
//   /** @type {HTMLElement} */
//   const cardTemplate = template.content.querySelector("div");
//   /** @type {HTMLElement} */
//   const newCard = cardTemplate.cloneNode(true);
//   newCard.classList.remove("hidden");
//   const index = studentListSection.children.length + 1;
//   newCard.querySelector(".student-name").textContent = `${index}. ${name}`;
//   newCard.querySelector(".student-grade").textContent = grade;
//   studentListSection.appendChild(newCard);
//   totalSpan.textContent = index;
// }
// addButton.addEventListener("click", () => {
//   const name = nameInput.value.trim();
//   const grade = gradeInput.value.trim().toUpperCase();
//   if (!name || !grade) {
//     alert("Please enter both name and grade.");
//     return;
//   }
//   addStudent(name, grade);
//   nameInput.value = "";
//   gradeInput.value = "";
// });
// students.forEach((s) => addStudent(s.name, s.grade));

updateTotalStudentCount();
