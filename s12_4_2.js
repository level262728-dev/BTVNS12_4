let temp = Number(prompt("Nhập nhiệt độ hiện tại:"));

while (temp > 100 || temp < 20) {
    if (temp > 100) {
        alert("Nhiệt độ quá cao! Vui lòng giảm nhiệt độ.");
    } else if (temp < 20) {
        alert("Nhiệt độ quá thấp! Vui lòng tăng nhiệt độ.");
    }
    
    // Yêu cầu người dùng nhập lại nhiệt độ mới
    temp = Number(prompt("Nhập lại nhiệt độ hiện tại:"));
}

alert("Nhiệt độ hiện tại đã ở mức bình thường.");