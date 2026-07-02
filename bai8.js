function isValidAge(age) {
    if (Number.isInteger(age) && age > 0 && age < 120) {
        return true; // Hợp lệ
    }
    return false; // Không hợp lệ
}

// Chạy thử:
console.log(isValidAge(25));   // true
console.log(isValidAge(150));  // false (quá già)
console.log(isValidAge(20.5)); // false (không phải số nguyên)