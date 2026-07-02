function calculateCompoundInterest(principal, months, monthlyRatePercent) {
    let rate = monthlyRatePercent / 100; // Đổi từ % sang số thập phân (ví dụ 1% -> 0.01)
    let totalAmount = principal;

    // Vòng lặp chạy qua từng tháng
    for (let i = 1; i <= months; i++) {
        let interestOfThisMonth = totalAmount * rate; // Tính lãi của tháng này dựa trên số dư hiện tại
        totalAmount += interestOfThisMonth;           // Cộng dồn lãi vào tiền gốc cho tháng sau
    }

    let totalInterest = totalAmount - principal; // Tiền lãi thuần túy
    return {
        finalAmount: totalAmount.toFixed(0),
        interestEarned: totalInterest.toFixed(0)
    };
}

// Chạy thử: Gửi 100 triệu, trong 6 tháng, lãi 1% mỗi tháng
let result = calculateCompoundInterest(100000000, 6, 1);
console.log(`Tổng tiền nhận được: ${result.finalAmount} đ (Trong đó tiền lãi là: ${result.interestEarned} đ)`);