function rectangleArea(a, b) {
    if (a <= 0 || b <= 0) return "Các cạnh phải lớn hơn 0";
    return a * b;
}

// Chạy thử:
console.log("Diện tích HCN 4x5 là: " + rectangleArea(4, 5)); // Kết quả: 20