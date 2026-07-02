function isTriangle(a, b, c) {
    if (a > 0 && b > 0 && c > 0 && 
        (a + b > c) && 
        (b + c > a) && 
        (a + c > b)) {
        return "Đây là 3 cạnh của một tam giác";
    }
    return "Không phải là tam giác";
}

// Chạy thử:
console.log(isTriangle(3, 4, 5)); // "Đây là 3 cạnh của một tam giác"
console.log(isTriangle(1, 2, 5)); // "Không phải là tam giác" (vì 1+2 < 5)