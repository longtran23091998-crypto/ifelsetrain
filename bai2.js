function metersToFeet(meters) {
    let feet = meters * 3.2808;
    return feet;
}

// Chạy thử:
console.log("5m bằng " + metersToFeet(5).toFixed(2) + " feet"); // toFixed(2) để làm tròn 2 chữ số thập phân