let a = 1;
let b = 1;
let sum = 0; // Biến lưu tổng

for (let i = 1; i <= 20; i++) {
    sum += a; // Cộng dồn số hiện tại vào tổng
    
    let temp = a + b;
    a = b;
    b = temp;
}

document.write("Tổng của 20 số Fibonacci đầu tiên là: " + sum);