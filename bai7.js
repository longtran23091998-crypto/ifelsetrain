function solveQuadraticEquation(a, b, c) {
    if (a === 0) {
        // Quay về phương trình bậc 1
        if (b === 0) return c === 0 ? "Vô số nghiệm" : "Vô nghiệm";
        return "Có 1 nghiệm x = " + (-c / b);
    }

    let delta = b * b - 4 * a * c;

    if (delta < 0) {
        return "Phương trình vô nghiệm";
    } else if (delta === 0) {
        let x = -b / (2 * a);
        return "Phương trình có nghiệm kép x = " + x;
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        return `Phương trình có 2 nghiệm phân biệt: x1 = ${x1}, x2 = ${x2}`;
    }
}

// Chạy thử:
console.log(solveQuadraticEquation(1, -3, 2)); // x^2 - 3x + 2 = 0 -> x1 = 2, x2 = 1