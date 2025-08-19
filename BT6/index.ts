// Khai báo biến
let num1: number = 20;
let num2: number = 5;
let num3: number; // sẽ dùng để lưu kết quả phép tính
let num4: string = "10";
let num5: boolean = true;

// Cộng
num3 = num1 + num2;
console.log("Cộng:", num1, "+", num2, "=", num3);

// Trừ
num3 = num1 - num2;
console.log("Trừ:", num1, "-", num2, "=", num3);

// Nhân
num3 = num1 * num2;
console.log("Nhân:", num1, "*", num2, "=", num3);

// Chia
num3 = num1 / num2;
console.log("Chia:", num1, "/", num2, "=", num3);

// Thử cộng string và boolean
let result = num4 + num5;
console.log("Kết quả num4 + num5 =", result);
