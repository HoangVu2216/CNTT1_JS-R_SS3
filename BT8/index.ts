function toNumber(value: number | string): number | null {
    if (typeof value === "number") {
        return value;
    }
    const num = Number(value);
    return isNaN(num) ? null : num;
}

function cong(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Không hợp lệ";
    }
    return numA + numB;
}

function tru(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Không hợp lệ";
    }
    return numA - numB;
}

function nhan(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Không hợp lệ";
    }
    return numA * numB;
}

function chia(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Không hợp lệ";
    }
    if (numB === 0) {
        return "Không thể chia cho 0";
    }
    return numA / numB;
}

// Test thử
console.log(cong(5, "10"));     // 15
console.log(tru("20", "5"));    // 15
console.log(nhan("3", 4));      // 12
console.log(chia("100", "0"));  // Không thể chia cho 0
console.log(cong("abc", 5));    // Không hợp lệ
