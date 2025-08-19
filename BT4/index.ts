// Khai báo biến
let strNum: string = "2";  // biến kiểu string
let num: number = 2;       // biến kiểu number

// So sánh bằng ==
console.log(strNum == num);  // true

// So sánh bằng ===
console.log(strNum === num); // false

/*
Giải thích:
- Với == (so sánh lỏng): JavaScript/TypeScript sẽ tự động chuyển đổi kiểu dữ liệu
  trước khi so sánh. "2" (string) được ép thành số 2, nên 2 == 2 => true.

- Với === (so sánh chặt): Không chỉ so sánh giá trị, mà còn so sánh cả kiểu dữ liệu.
  "2" là string và 2 là number => khác kiểu => false.
*/
