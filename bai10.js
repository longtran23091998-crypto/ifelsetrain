function calculateElectricityBill(kwh) {
    if (kwh < 0) return "Số điện không hợp lệ";
    
    let totalMoney = 0;

    if (kwh <= 50) {
        totalMoney = kwh * 1800;
    } else if (kwh <= 100) {
        // 50 số đầu giá bậc 1 + số còn lại giá bậc 2
        totalMoney = (50 * 1800) + ((kwh - 50) * 2000);
    } else {
        // 50 số đầu bậc 1 + 50 số tiếp theo bậc 2 + phần còn lại giá bậc 3
        totalMoney = (50 * 1800) + (50 * 2000) + ((kwh - 100) * 2500);
    }

    return totalMoney;
}

// Chạy thử:
console.log("Tiền điện cho 120 kWh: " + calculateElectricityBill(120) + " đ"); 
// Tính toán: (50*1800) + (50*2000) + (20*2500) = 90k + 100k + 50k = 240k