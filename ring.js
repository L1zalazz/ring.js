//ცვლადები
const userName = "Liza";
const birthYear = 2003;
let isActive = true;
let rankTitle = "შეგირდი";
let completedQuests = 1;

const currentYear= 2026;
const age= currentYear - birthYear;

//ცვლადების ტიპები typeofით
console.log(typeof userName);
console.log(typeof birthYear);
console.log(typeof isActive);
console.log(typeof rankTitle);
console.log(typeof completedQuests);

// აღწერა template literal-ით
console.log(`სახელი : ${userName} `);
console.log(`დაბადების წელი : ${birthYear}`);
console.log(`ასაკი : ${age}`);
console.log(`აქტიური სტატუსი : ${isActive}`);
console.log(`რანგი : ${rankTitle}`);
console.log(`დასრულებული ქვესტების რაოდენობა : ${completedQuests}`);

// განახლებული რანგი და ქვესტების რაოდენობა
rankTitle = "მოსწავლე";
completedQuests = 2;

console.log(`სახელი : ${userName} `);
console.log(`დაბადების წელი : ${birthYear}`);
console.log(`ასაკი : ${age}`);
console.log(`აქტიური სტატუსი : ${isActive}`);
console.log(`რანგი : ${rankTitle}`);
console.log(`დასრულებული ქვესტების რაოდენობა : ${completedQuests}`);
