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

const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
];

function calcFee(age, day, isMember, hasCoupon) {
  let fee = 0;
  ageNum = Number(age);
  if (ageNum <= 19) {
    fee = 40000;
  } else if (ageNum <= 64) {
    fee = 60000;
  } else {
    fee = 30000;
  }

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
  return fee;
}

console.log("=== 수강생별 월 수강료 ===");

let membersum = 0;
let memberCount = 0;
for (let i = 0; i < 4; i++) {
  let name = members[i][0];
  let age = members[i][1];
  let day = members[i][2];
  let isMember = members[i][3];
  let hasCoupon = members[i][4];
  let memberFee = calcFee(age, day, isMember, hasCoupon);

  membersum += memberFee;

  memberCount += 1;

  console.log(`${name}: ${memberFee}원`);
}
console.log(
  `수강생 ${memberCount}명 · 합계 ${membersum}원 · 평균 ${Math.round(membersum / memberCount)}원`,
);
