let a = 0;
let b = 1;

document.write("20 số Fibonacci đầu tiên là:<br>");

for (let i = 1; i <= 20; i++) {
    document.write(a + "<br>");
    
    let temp = a + b; // Tính số tiếp theo
    a = b;            // Chuyển b về a
    b = temp;         // Chuyển temp về b
}