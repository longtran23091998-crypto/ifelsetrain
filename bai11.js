function calculateIncomeTax(income) {
    if (income <= 0) return 0;
    
    let tax = 0;

    if (income <= 5000000) {
        tax = income * 0.05;
    } else if (income <= 10000000) {
        tax = (5000000 * 0.05) + ((income - 5000000) * 0.10);
    } else {
        tax = (5000000 * 0.05) + (5000000 * 0.10) + ((income - 10000000) * 0.15);
    }

    return tax;
}

// Chạy thử:
console.log("Thuế phải nộp cho thu nhập 12 triệu: " + calculateIncomeTax(12000000) + " đ");