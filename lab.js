// Student object
let student = {
    name: "Gowtham",
    rollNo: 101,
    marks: [80, 75, 90, 85]
};

// Function to calculate average marks
function calculateAverage(marksArray) {
    let sum = 0;

    for (let i = 0; i < marksArray.length; i++) {
        sum = sum + marksArray[i];
    }

    return sum / marksArray.length;
}

// Function call
let average = calculateAverage(student.marks);