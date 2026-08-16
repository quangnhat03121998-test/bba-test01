// khai báo biến playerName Mario
let playerName = "Mario";

// khai báo biến currentLives 
let currentLives = 3;

// các hằng số lưu coins theo level
const level1 = 25;
const level2 = 30;
const level3 = 45;

// Tính tổng coin và giá trị trung bình

const sumCoin = level1 + level2 + level3;

const avgCoin = sumCoin/3; 

console.log(`Số coin dư là ${sumCoin % 3}`);
