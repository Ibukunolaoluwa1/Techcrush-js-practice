// The grade function must firstly be defined
function gradeScore(score) {
    if (score >= 70 && score <= 100) {
        return "A";
    } else if (score >= 60) {
        return "B";
    } else if (score >= 50) {
        return "C";
    }else if (score >= 40) {
        return "D";
    } else {
        return "F"
    }
}

// summarizing function

function summarizeStudent(students) {
    //map() loops through each student and returns a new array
    return students.map(student => {
        // Get grade using previously defined function
        const grade = gradeScore(student.score);
        return `${student.name} scored ${student.score} ----> Grade ${grade}`;
    });
}

//Example to test
const students = [
    { name: "Amara", score: 88},
    { name: "John", score: 62},
    {name: "Tolu", score: 45}
];

console.log(summarizeStudent(students));