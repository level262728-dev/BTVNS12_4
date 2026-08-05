let a = 1;
let b = 1;

while (true) {
    if (a % 5 === 0) {
        document.write("Số đầu tiên trong dãy Fibonacci chia hết cho 5 là: " + a);
        break; 
    }
    
    let temp = a + b;
    a = b;
    b = temp;
}