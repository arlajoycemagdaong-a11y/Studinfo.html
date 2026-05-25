const bsitCount =document.getElementById("bsitCount");
const totalCourses =document.getElementById("totalCourses");
const attendanceRate =document.getElementById("attendanceRate");
const firstName = document.getElementById("firstName");
const middleName = document.getElementById("middleName");
const lastName = document.getElementById("lastName");

const studentID = document.getElementById("studentID");
const course = document.getElementById("course");
const year = document.getElementById("year");

const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");
const totalStudents = document.getElementById("totalStudents");

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = null;

fetch("students.xml")

.then(response => response.text())

.then(data => {

    const parser = new DOMParser();

    const xml = parser.parseFromString(
        data,
        "application/xml"
    );

    const xmlStudents =
    xml.querySelectorAll("student");

    xmlStudents.forEach(student => {

        students.push({

            firstName:
            student.querySelector("firstname").textContent,

            middleName:
            student.querySelector("middlename").textContent,

            lastName:
            student.querySelector("lastname").textContent,

            id:
            student.querySelector("id").textContent,

            course:
            student.querySelector("course").textContent,

            year:
            student.querySelector("year").textContent

        });

    });

    displayStudents();

});

displayStudents();

addBtn.addEventListener("click", () => {
    
    if(isNaN(studentID.value)){

    alert("Student ID must be numbers only!");

    return;
    }

    if(
        firstName.value === "" ||
        lastName.value === "" ||
        studentID.value === "" ||
        course.value === "" ||
        year.value === ""
    ){
        alert("Please fill all required fields!");
        return;
    }

    // REMOVE EXTRA SPACES + LOWERCASE
    const newStudent = {
        firstName: firstName.value.trim(),
        middleName: middleName.value.trim(),
        lastName: lastName.value.trim(),
        id: studentID.value.trim(),
        course: course.value.trim(),
        year: year.value.trim()
    };

    // CHECK DUPLICATES
    const duplicate = students.some((student, index) => {

        // IGNORE CURRENT EDITED STUDENT
        if(index === editIndex) return false;

        return (
    student.id === newStudent.id
        );
    });

    // IF DUPLICATE FOUND
    if(duplicate){
        alert("Student ID already exists!");
        return;
    }

    const fullName =
    `${newStudent.firstName} ${newStudent.middleName} ${newStudent.lastName}`;

    const studentData = {
        firstName: newStudent.firstName,
        middleName: newStudent.middleName,
        lastName: newStudent.lastName,
        fullName: fullName,
        id: newStudent.id,
        course: newStudent.course,
        year: newStudent.year
    };

    if(editIndex === null){

        students.push(studentData);

    }else{

        students[editIndex] = studentData;

        editIndex = null;

        addBtn.innerHTML =
        `<i class="fa-solid fa-plus"></i> Add Student`;
    }

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();

    clearFields();
});
function displayStudents(){

    studentList.innerHTML = "";

    students.forEach((student,index)=>{

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                ${student.firstName}
                ${student.middleName}
                ${student.lastName}
            </td>

            <td>${student.id}</td>

            <td>${student.course}</td>

            <td>${student.year}</td>

            <td>

                <button
                class="edit-btn"
                onclick="editStudent(${index})">

                <i class="fa-solid fa-pen"></i>

                </button>

                <button
                class="delete-btn"
                onclick="deleteStudent(${index})">

                <i class="fa-solid fa-trash"></i>

                </button>

            </td>
        `;

        studentList.appendChild(row);
    });


    totalStudents.textContent = students.length;

// COUNT UNIQUE COURSES
const uniqueCourses = [
    ...new Set(
        students.map(student =>
            student.course.toLowerCase()
        )
    )
];

totalCourses.textContent =
uniqueCourses.length;

// SAMPLE ATTENDANCE COMPUTATION
if(students.length > 0){

    let attendance =
    Math.floor(
        80 + Math.random() * 20
    );

    attendanceRate.textContent =
    attendance + "%";

}else{

    attendanceRate.textContent = "0%";
}
}

function clearFields(){

    firstName.value = "";
    middleName.value = "";
    lastName.value = "";

    studentID.value = "";
    course.value = "";
    year.value = "";
}

function editStudent(index){

    firstName.value = students[index].firstName;
    middleName.value = students[index].middleName;
    lastName.value = students[index].lastName;

    studentID.value = students[index].id;
    course.value = students[index].course;
    year.value = students[index].year;

    editIndex = index;

    addBtn.innerHTML =
    `<i class="fa-solid fa-rotate"></i> Update`;
}

function deleteStudent(index){

    students.splice(index,1);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}

searchInput.addEventListener("keyup",()=>{

    const value = searchInput.value.toLowerCase();

    const rows =
    document.querySelectorAll("#studentList tr");

    rows.forEach(row=>{

        const text =
        row.textContent.toLowerCase();

        row.style.display =
        text.includes(value)
        ? ""
        : "none";
    });
});

const bsitStudents =
students.filter(student =>
    student.course === "BSIT"
);

bsitCount.textContent =
bsitStudents.length;

