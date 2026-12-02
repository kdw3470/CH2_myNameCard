const name = "이수영";
let ageText = "17";
let course = "수영기초";
let day = "토";
let isMember = true;
let hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

let age = Number(ageText);
console.log(typeof ageText);
console.log(typeof age);

let fee = 0;
let ageSet = "";

if (age <= 19) {
  fee = 40000;
  ageSet = "청소년";
} else if (age <= 64) {
  fee = 60000;
  ageSet = "성인";
} else {
  fee = 30000;
  ageSet = "경로";
}

console.log(`구분: ${ageSet} / 기본 요금: ${fee}원`);

let feeHoliday = 0;
let classDay = "평일반";
switch (day) {
  case "토":
  case "일":
    feeHoliday = 5000;
    classDay = "주말반";
    break;
}

fee += feeHoliday;

if (isMember) {
  fee = Math.round(fee * 0.9);
}

if (isMember && hasCoupon) {
  fee -= 5000;
}

let isMemberText = "";
if (isMember) {
  isMemberText = "회원";
} else {
  isMemberText = "비회원";
}

console.log(`${course} ${classDay} · ${isMemberText} -> 월 수강료 ${fee}원`);

let total = 0;
for (let month = 0; month < 6; month++) {
  total += fee;
  console.log(`${month + 1}개월: ${total}원`);
}

let totalCal = 0;
let countCal = 0;
let calculateNum = 300000;
while (totalCal < calculateNum) {
  countCal += 1;
  totalCal += fee;
}
console.log(
  `${countCal}개월째에 누적 ${totalCal}원으로 ${calculateNum / 10000}만원 이상이 됩니다.`,
);
