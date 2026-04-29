// Problem 1: Sum of distinct elements

function sumDistinct(A, B) {
    let sum = 0;

    // Check elements in A
    for (let i = 0; i < A.length; i++) {
        let found = false;
        for (let j = 0; j < B.length; j++) {
            if (A[i] === B[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += A[i];
        }
    }

    // Check elements in B
    for (let j = 0; j < B.length; j++) {
        let found = false;
        for (let i = 0; i < A.length; i++) {
            if (B[j] === A[i]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += B[j];
        }
    }

    return sum;
}

// Test
let A = [3, 1, 7, 9];
let B = [2, 4, 1, 9, 3];

console.log("Sum of distinct elements:", sumDistinct(A, B));


// Problem 2: Dot product

function dotProduct(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}

// Orthogonal check
function checkOrthogonal(v1, v2) {
    let result = dotProduct(v1, v2);

    if (result === 0) {
        console.log("Orthogonal");
    } else {
        console.log("Not Orthogonal");
    }
}

// Test
let v1 = [1, 2, 3];
let v2 = [-2, 1, 0];

checkOrthogonal(v1, v2);// Problem 1: Sum of distinct elements

function sumDistinct(A, B) {
    let sum = 0;

    // Check elements in A
    for (let i = 0; i < A.length; i++) {
        let found = false;
        for (let j = 0; j < B.length; j++) {
            if (A[i] === B[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += A[i];
        }
    }

    // Check elements in B
    for (let j = 0; j < B.length; j++) {
        let found = false;
        for (let i = 0; i < A.length; i++) {
            if (B[j] === A[i]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += B[j];
        }
    }

    return sum;
}

// Test
let A = [3, 1, 7, 9];
let B = [2, 4, 1, 9, 3];

console.log("Sum of distinct elements:", sumDistinct(A, B));


// Problem 2: Dot product

function dotProduct(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}

// Orthogonal check
function checkOrthogonal(v1, v2) {
    let result = dotProduct(v1, v2);

    if (result === 0) {
        console.log("Orthogonal");
    } else {
        console.log("Not Orthogonal");
    }
}

// Test
let v1 = [1, 2, 3];
let v2 = [-2, 1, 0];

checkOrthogonal(v1, v2);