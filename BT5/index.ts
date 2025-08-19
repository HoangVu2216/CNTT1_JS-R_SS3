// 1. Khai báo hai biến firstName và lastName
let firstName: string = "john";
let lastName: string = "doe";

// 2. Hàm viết hoa chữ cái đầu tiên
function capitalize(word: string): string {
    if (word.length === 0) return word; // Nếu chuỗi rỗng thì trả về chính nó
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// 3. Kiểm tra và viết hoa chữ cái đầu của firstName và lastName
firstName = capitalize(firstName);
lastName = capitalize(lastName);

// 4. Ghép hai chuỗi lại thành fullName
let fullName: string = firstName + " " + lastName;

// 5. In kết quả ra màn hình
console.log(fullName); // 👉 "John Doe"
