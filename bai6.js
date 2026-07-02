function solveLinearEquation(a, b) {
    if (a === 0) {
        if (b === 0) {
            return "Phương trình vô số nghiệm";
        } else {
            return "Phương trình vô nghiệm";
        }
    } else {
        let x = -b / a;
        return "Phương trình có nghiệm duy nhất x = " + x;
    }
}

// Chạy thử:
console.log(solveLinearEquation(2, -4)); // 2x - 4 = 0 -> x = 2