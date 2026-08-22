let count = 0;
for (let a = 1; a <= 100; a++) {
    for (let b = a; b <= 100; b++) {
        if ((a + b) % 17 === 0) {
            count = count + 1;
            console.log(`(${a},${b}) chia hết cho 17`);
        };
    };
};
console.log("");
console.log(`Tổng cặp số chia hết cho 17 là ${count} cặp`);