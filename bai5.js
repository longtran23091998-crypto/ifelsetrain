function rightTriangleArea(a, b) {
    if (a <= 0 || b <= 0) return "Các cạnh phải lớn hơn 0";
    return 0.5 * a * b;
}

// Chạy thử:
console.log("Diện tích tam giác vuông cạnh 3, 4 là: " + rightTriangleArea(3, 4)); // Kết quả: 6