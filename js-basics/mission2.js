console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

function getBaseFee(age) {
  const ageNum = Number(age);
  if (isNaN(ageNum)) {
    return null;
  }
  if (ageNum <= 19) {
    return 40000;
  } else if (ageNum <= 64) {
    return 60000;
  } else {
    return 30000;
  }
}

const getWeekendFee = function (day) {
  let fee = 0;
  switch (day) {
    case "토":
    case "일":
      fee = 5000;
      break;
  }
  return fee;
};

const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (isMember) {
    fee = Math.round(fee * 0.9);
    if (hasCoupon) {
      fee -= 5000;
    }
  }
  return fee;
};

function calcFee(ageText, day, isMember, hasCoupon) {
  let fee = getBaseFee(ageText);
  if (fee === null) {
    return null;
  }
  fee += getWeekendFee(day);
  let feeDiscount = applyDiscount(fee, isMember, hasCoupon);
  return feeDiscount;
}

let feeSuyoung = calcFee("17", "토", true, true);
let feeKant = calcFee("30", "화", true);
let feeWuju = calcFee("abc", "월", false, false);
console.log(`이수영: ${feeSuyoung}원`);
console.log(`김칸트: ${feeKant}원`);
console.log(`정우주: ${feeWuju ?? "나이를 확인해 주세요"}`);

const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  {
    name: "김칸트",
    ageText: "30",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

members.push({
  name: "정우주",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});

members.unshift({
  name: "한바다",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

console.log("=== 수강생 명단 ===");
console.log(
  `수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);
const fees = [];
let feeSum = 0;
for (const member of members) {
  const fee = calcFee(
    member.ageText,
    member.day,
    member.isMember,
    member.hasCoupon,
  );
  if (fee === null) {
    console.log(`${member.name}: 나이를 확인해 주세요`);
    continue;
  }
  console.log(`${member.name}: ${fee}원`);
  fees.push(fee);
  feeSum += fee;
}

console.log(
  `계산 완료 ${fees.length}명 · 합계 ${feeSum.toLocaleString("ko-KR")}원 · 평균 ${Math.round(feeSum / fees.length).toLocaleString("ko-KR")}원`,
);
