// Khai báo chuỗi đầu vào
let input: string = "hello world";

// Dùng Set để lọc ký tự trùng
let result: string = "";
let seen: Set<string> = new Set();

for (let char of input) {
    if (!seen.has(char)) {
        result += char;  // thêm vào kết quả nếu chưa xuất hiện
        seen.add(char);  // đánh dấu đã thấy ký tự
    }
}

console.log("Chuỗi gốc:", input);
console.log("Chuỗi sau khi lọc:", result);
