// 1️⃣ Student object
let student = {
  id: 101,
  name: "Meera",
  marks: { math: 85, english: 90, science: 88 },
};

// 2️⃣ Destructure marks
const { math, english } = student.marks;
console.log(`Math: ${math}, English: ${english}`);

// 3️⃣ Add new subject using spread
student = { ...student, marks: { ...student.marks, computer: 92 } };

// 4️⃣ Rest parameter function
function calculateAverage(...marks) {
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  return (total / marks.length).toFixed(2);
}

const avg = calculateAverage(...Object.values(student.marks));

// 5️⃣ Template Literal Report Card
console.log(`
📘 Student Report Card
---------------------------
Name: ${student.name}
Math: ${student.marks.math}
English: ${student.marks.english}
Science: ${student.marks.science}
Computer: ${student.marks.computer}
Average: ${avg}
`);

// 6️⃣ Optional Chaining
console.log(student.marks?.history || "History marks not available");
