let count = 0; // Đếm số lượng số chia hết cho 7 đã tìm thấy
let sum = 0;   // Biến lưu tổng
let N = 0;     // Số tự nhiên bắt đầu kiểm tra

while (count < 30) {
    if (N % 7 === 0) {
        sum += N;  // Cộng số này vào tổng
        count++;   // Đã tìm thấy 1 số, tăng biến đếm
    }
    N++; // Kiểm tra số tiếp theo
}

document.write("Tổng của 30 số tự nhiên đầu tiên chia hết cho 7 là: " + sum);