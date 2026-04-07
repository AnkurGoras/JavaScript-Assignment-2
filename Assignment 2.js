// Q1. Find Grades
let M = 1;
let grade;
switch (true) {
    case (M <= 10):
        grade = "E";
        break;
    case (M <= 20):
        grade = "D";
        break;
    case (M <= 30):
        grade = "C";
        break;
    case (M <= 40):
        grade = "B";
        break;
    case (M <= 50):
        grade = "A";
        break;
}
console.log("Grade:", grade);


// Q2. Get Value
let C = 'e';
let value;
switch (C) {
    case 'P', 'p':
        value = "PrepBytes";
        break;

    case 'Z', 'z':
        value = "Zenith";
        break;

    case 'E', 'e':
        value = "Expert Coder";
        break;

    case 'D', 'd':
        value = "Data Structure";
        break;
}
console.log("Value:", value);


// Q3. Max out of three numbers
let A1 = 2, B1 = 5, C1 = 4;
let max;
if (A1 === B1 && B1 === C1) {
    max = -1;
}
else {
    max = Math.max(A1, B1, C1);
}
console.log("Max:", max);


// Q4. Second Smallest
let X = 2, Y = 9, Z = 23;
let arr = [X, Y, Z];
arr.sort((a, b) => a - b);
let secondSmallest = arr[1];
console.log("Second Smallest:", secondSmallest);


// Q5. Acute or Obtuse Triangle
let A2 = 60, B2 = 100, C2 = 20;
let triangleType;
if (A2 < 90 && B2 < 90 && C2 < 90) {
    triangleType = "acute";
}
else {
    triangleType = "obtuse";
}
console.log("Triangle Type:", triangleType);