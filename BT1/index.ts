// Khai báo biến
let username = "Hoang";  // kiểu string
let age = 20;            // kiểu number
let job = "Sinh viên";   // kiểu string

// Hàm nhận vào 3 tham số
function showInfo(name, age, job) {
    console.log("Tên: " + name);
    console.log("Tuổi: " + age);
    console.log("Nghề nghiệp: " + job);
}

// Gọi hàm với 3 biến đã tạo
showInfo(username, age, job);
