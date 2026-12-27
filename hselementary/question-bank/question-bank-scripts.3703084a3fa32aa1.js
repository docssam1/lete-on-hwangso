
try {
// 2026-11-29: 5-2 실력 교재 유형 목록(자동 생성: build-data.py). 문제 원문은 넣지 않는다.
// copyOfTypeId가 있는 유형은 같은 문항(또는 같은 구조)의 심화 유형 생성기를 그대로 쓴다. 없으면 실력 생성기를 만들 때까지 검수 대기로 잠근다.
(function (root) {
  "use strict";
  root.HSE_SILRYEOK_DATA = (root.HSE_SILRYEOK_DATA || []).concat([{
 "schemaVersion": 1,
 "semesterId": "5-2",
 "book": "silryeok",
 "source": "황소수학 초등 실력 5-2(학생 손글씨 판으로 확인)",
 "units": [
  {
   "id": "5-2s-u1",
   "number": 1,
   "name": "수의 범위와 어림하기",
   "subunits": [
    {
     "id": "5-2s-u1-s1",
     "number": 1,
     "name": "수의 범위",
     "types": [
      {
       "id": "5-2s-u1-t1",
       "number": 1,
       "label": "수의 범위를 말과 수직선으로 나타내기",
       "sourceItemId": "5-2s-u1-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 3,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-2-u1-e1-exploration",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t2",
       "number": 2,
       "label": "범위에 속하는 자연수의 개수",
       "sourceItemId": "5-2s-u1-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 3,
       "sourcePrintedPage": 4,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t3",
       "number": 3,
       "label": "자연수의 개수로 범위의 시작 수 최댓값",
       "sourceItemId": "5-2s-u1-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 3,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-2-u1-e1-example-1-1",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t4",
       "number": 4,
       "label": "두 조건을 모두 만족하는 사람 수의 범위",
       "sourceItemId": "5-2s-u1-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 3,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-2-u1-e1-example-1-3",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t5",
       "number": 5,
       "label": "필요한 의자 수로 학생 수의 범위",
       "sourceItemId": "5-2s-u1-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 3,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-2-u1-e1-example-1-2",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t6",
       "number": 6,
       "label": "겹치는 두 범위의 합집합·공통 부분·합의 범위",
       "sourceItemId": "5-2s-u1-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-2-u1-e1-mission-1",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t7",
       "number": 7,
       "label": "식을 만족하는 □의 범위",
       "sourceItemId": "5-2s-u1-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 5,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t8",
       "number": 8,
       "label": "변의 길이 범위로 둘레의 범위 구하기",
       "sourceItemId": "5-2s-u1-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 5,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t9",
       "number": 9,
       "label": "두 범위의 자연수 개수로 순서쌍 세기",
       "sourceItemId": "5-2s-u1-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-2-u1-e1-mission-3",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t10",
       "number": 10,
       "label": "두 조건을 모두 만족하는 학생 수의 범위",
       "sourceItemId": "5-2s-u1-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-2-u1-e1-example-1-3",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u1-t11",
       "number": 11,
       "label": "필요한 버스 수로 회원 수의 범위",
       "sourceItemId": "5-2s-u1-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-2-u1-e1-mission-5",
       "copyRelation": "same-structure"
      }
     ]
    },
    {
     "id": "5-2s-u1-s2",
     "number": 2,
     "name": "어림하기",
     "types": [
      {
       "id": "5-2s-u1-t12",
       "number": 12,
       "label": "올림·버림·반올림하여 나타내기",
       "sourceItemId": "5-2s-u1-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-2-u1-e2-exploration",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t13",
       "number": 13,
       "label": "올림과 반올림의 결과가 같은 수 찾기",
       "sourceItemId": "5-2s-u1-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-2-u1-e2-example-2-1",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t14",
       "number": 14,
       "label": "각각 어림한 합과 실제 합의 어림값 비교",
       "sourceItemId": "5-2s-u1-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-2-u1-e2-example-2-2",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t15",
       "number": 15,
       "label": "두 자리 어림 조건을 모두 만족하는 수",
       "sourceItemId": "5-2s-u1-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-2-u1-e2-example-2-3",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t16",
       "number": 16,
       "label": "수 카드로 만든 수 중 반올림 결과가 같은 수의 개수",
       "sourceItemId": "5-2s-u1-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 6,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t17",
       "number": 17,
       "label": "주어진 자리까지 어림하여 표 완성하기",
       "sourceItemId": "5-2s-u1-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 7,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t18",
       "number": 18,
       "label": "반올림과 올림 결과가 같은 달 찾기",
       "sourceItemId": "5-2s-u1-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 7,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t19",
       "number": 19,
       "label": "반올림 결과가 50000인 다섯 자리 수의 개수",
       "sourceItemId": "5-2s-u1-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 7,
       "copyOfTypeId": "5-2-u1-practice-27-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t20",
       "number": 20,
       "label": "버림과 반올림 결과가 같은 빈칸 숫자",
       "sourceItemId": "5-2s-u1-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 7,
       "copyOfTypeId": "5-2-u1-e2-mission-4",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t21",
       "number": 21,
       "label": "올림과 버림 결과가 같은 수의 개수",
       "sourceItemId": "5-2s-u1-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 7,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t22",
       "number": 22,
       "label": "올림과 반올림 결과가 다른 수의 개수",
       "sourceItemId": "5-2s-u1-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 7,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u1-s3",
     "number": 3,
     "name": "어림하기의 활용",
     "types": [
      {
       "id": "5-2s-u1-t23",
       "number": 23,
       "label": "어림이 쓰이는 실생활 상황 말하기",
       "sourceItemId": "5-2s-u1-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-2-u1-e3-exploration-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t24",
       "number": 24,
       "label": "어림 결과를 만드는 방법 모두 찾기",
       "sourceItemId": "5-2s-u1-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-2-u1-e3-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t25",
       "number": 25,
       "label": "모르는 학생 수의 최댓값으로 필요한 상자 금액",
       "sourceItemId": "5-2s-u1-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 8,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t26",
       "number": 26,
       "label": "사과를 상자와 묶음으로 판 금액",
       "sourceItemId": "5-2s-u1-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-2-u1-e3-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t27",
       "number": 27,
       "label": "서로 다른 포장 단위의 구매 비용 비교",
       "sourceItemId": "5-2s-u1-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-2-u1-practice-36-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u1-t28",
       "number": 28,
       "label": "종류별로 나누어 꽂는 책장 칸 수",
       "sourceItemId": "5-2s-u1-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 9,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t29",
       "number": 29,
       "label": "ㄱ자 도형의 둘레를 자연수 cm로 어림",
       "sourceItemId": "5-2s-u1-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 9,
       "copyOfTypeId": "5-2-u1-e3-mission-2-perimeter-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t30",
       "number": 30,
       "label": "창고에 넣는 정육면체 상자 수",
       "sourceItemId": "5-2s-u1-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 9,
       "copyOfTypeId": "5-2-u1-e3-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t31",
       "number": 31,
       "label": "리본을 단위로 사는 금액",
       "sourceItemId": "5-2s-u1-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 9,
       "copyOfTypeId": "5-2-u1-e3-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t32",
       "number": 32,
       "label": "두 단계 묶음으로 팔 수 있는 최대 개수",
       "sourceItemId": "5-2s-u1-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 9,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t33",
       "number": 33,
       "label": "완성된 감귤 상자의 판매액",
       "sourceItemId": "5-2s-u1-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 9,
       "copyOfTypeId": "5-2-u1-e3-mission-6-citrus-sales-original",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-2s-u1-s4",
     "number": 4,
     "name": "어림한 수의 범위",
     "types": [
      {
       "id": "5-2s-u1-t34",
       "number": 34,
       "label": "올림·버림·반올림의 공통 범위",
       "sourceItemId": "5-2s-u1-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 10,
       "copyOfTypeId": "5-2-u1-e4-exploration-rounded-range-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t35",
       "number": 35,
       "label": "어림한 수의 범위를 수직선에 나타내기",
       "sourceItemId": "5-2s-u1-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 10,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t36",
       "number": 36,
       "label": "여러 어림 조건을 만족하는 가장 작은 자연수",
       "sourceItemId": "5-2s-u1-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 10,
       "copyOfTypeId": "5-2-u1-e4-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t37",
       "number": 37,
       "label": "두 몫을 어림한 결과로 자연수의 범위",
       "sourceItemId": "5-2s-u1-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 10,
       "copyOfTypeId": "5-2-u1-e4-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t38",
       "number": 38,
       "label": "꺾은선그래프에서 두 공장 생산량 차의 범위",
       "sourceItemId": "5-2s-u1-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 10,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t39",
       "number": 39,
       "label": "반올림과 올림의 공통 자연수 개수",
       "sourceItemId": "5-2s-u1-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 11,
       "copyOfTypeId": "5-2-u1-e4-mission-1-rounded-count-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t40",
       "number": 40,
       "label": "반올림과 버림 조건의 자연수 개수",
       "sourceItemId": "5-2s-u1-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 11,
       "copyOfTypeId": "5-2-u1-e4-mission-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t41",
       "number": 41,
       "label": "올림한 학생 수로 남은 공책 범위",
       "sourceItemId": "5-2s-u1-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 11,
       "copyOfTypeId": "5-2-u1-e4-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t42",
       "number": 42,
       "label": "버림한 합으로 남은 하루 쪽수의 범위",
       "sourceItemId": "5-2s-u1-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 11,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u1-t43",
       "number": 43,
       "label": "나눈 몫의 어림 조건을 만족하는 자연수의 합",
       "sourceItemId": "5-2s-u1-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 11,
       "copyOfTypeId": "5-2-u1-e4-mission-5-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u1-t44",
       "number": 44,
       "label": "반올림한 두 인구로 실제 차의 최소·최대",
       "sourceItemId": "5-2s-u1-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 11,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    }
   ]
  },
  {
   "id": "5-2s-u2",
   "number": 2,
   "name": "분수의 곱셈",
   "subunits": [
    {
     "id": "5-2s-u2-s1",
     "number": 1,
     "name": "분수와 자연수의 곱셈",
     "types": [
      {
       "id": "5-2s-u2-t1",
       "number": 1,
       "label": "반복 덧셈과 분수만큼의 관계, 분수 조건으로 두 수의 합",
       "sourceItemId": "5-2s-u2-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 12,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-2-u2-e1-exploration-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t2",
       "number": 2,
       "label": "두 집단의 분수만큼 더하기",
       "sourceItemId": "5-2s-u2-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 12,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-2-u2-e1-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t3",
       "number": 3,
       "label": "같은 방향 두 자동차 사이의 거리",
       "sourceItemId": "5-2s-u2-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 12,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-2-u2-e1-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t4",
       "number": 4,
       "label": "빠른 시계와 느린 시계의 시각 차",
       "sourceItemId": "5-2s-u2-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 12,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-2-u2-e1-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t5",
       "number": 5,
       "label": "두 진분수에 곱해 자연수가 되는 수",
       "sourceItemId": "5-2s-u2-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 12,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-2-u2-e1-mission-5-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t6",
       "number": 6,
       "label": "분수와 자연수의 곱 계산",
       "sourceItemId": "5-2s-u2-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 13,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-2-u2-e1-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t7",
       "number": 7,
       "label": "놀이 기구를 타지 않은 여학생 수",
       "sourceItemId": "5-2s-u2-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 13,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-2-u2-e1-mission-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t8",
       "number": 8,
       "label": "늦게 가는 시계가 가리키는 시각",
       "sourceItemId": "5-2s-u2-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 13,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-2-u2-e1-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t9",
       "number": 9,
       "label": "같은 곱을 이루는 세 수의 크기 순서",
       "sourceItemId": "5-2s-u2-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 13,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-2-u2-e1-mission-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t10",
       "number": 10,
       "label": "마주 보고 달려 만난 두 자동차의 처음 거리",
       "sourceItemId": "5-2s-u2-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 13,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-2-u2-practice-42-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u2-t11",
       "number": 11,
       "label": "진분수에 곱해 두 자리 자연수가 되는 분모",
       "sourceItemId": "5-2s-u2-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 13,
       "sourcePrintedPage": 15,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u2-s2",
     "number": 2,
     "name": "분수끼리의 곱셈",
     "types": [
      {
       "id": "5-2s-u2-t12",
       "number": 12,
       "label": "물통의 분수만큼 물의 양, 분수 곱의 합",
       "sourceItemId": "5-2s-u2-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-2-u2-e2-exploration-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t13",
       "number": 13,
       "label": "연속된 분수의 곱과 약분",
       "sourceItemId": "5-2s-u2-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-2-u2-e2-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t14",
       "number": 14,
       "label": "전체에 대한 부분의 부분 분수",
       "sourceItemId": "5-2s-u2-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 16,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u2-t15",
       "number": 15,
       "label": "넓이 비로 나눈 직사각형의 한 부분",
       "sourceItemId": "5-2s-u2-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-2-u2-e2-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t16",
       "number": 16,
       "label": "두 번째로 튀어 오를 때까지 공의 이동 거리",
       "sourceItemId": "5-2s-u2-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-2-u2-e2-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t17",
       "number": 17,
       "label": "분수 곱셈 다섯 식 계산",
       "sourceItemId": "5-2s-u2-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 17,
       "copyOfTypeId": "5-2-u2-e2-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t18",
       "number": 18,
       "label": "가로와 세로의 분수 관계로 넓이 구하기",
       "sourceItemId": "5-2s-u2-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 17,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u2-t19",
       "number": 19,
       "label": "규칙적인 차의 연속 곱",
       "sourceItemId": "5-2s-u2-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 17,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u2-t20",
       "number": 20,
       "label": "겹쳐 놓은 두 정사각형의 넓이",
       "sourceItemId": "5-2s-u2-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 17,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u2-t21",
       "number": 21,
       "label": "세 번째로 튀어 오를 때까지 공의 이동 거리",
       "sourceItemId": "5-2s-u2-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 17,
       "copyOfTypeId": "5-2-u2-e2-mission-5-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t22",
       "number": 22,
       "label": "부분의 분수로 나머지 부분 구하기",
       "sourceItemId": "5-2s-u2-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 17,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u2-s3",
     "number": 3,
     "name": "식을 세워 풀기",
     "types": [
      {
       "id": "5-2s-u2-t23",
       "number": 23,
       "label": "두 막대의 젖은 비율로 깊이 구하기",
       "sourceItemId": "5-2s-u2-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-2-u2-e3-exploration-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t24",
       "number": 24,
       "label": "튀어 오른 높이로 처음 높이 구하기",
       "sourceItemId": "5-2s-u2-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-2-u2-e3-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t25",
       "number": 25,
       "label": "부분 인원으로 전교생 구하기",
       "sourceItemId": "5-2s-u2-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-2-u2-practice-53-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u2-t26",
       "number": 26,
       "label": "남은 부분의 분수로 전체 넓이 구하기",
       "sourceItemId": "5-2s-u2-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-2-u2-e3-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t27",
       "number": 27,
       "label": "같은 분수값과 합으로 두 금액 구하기",
       "sourceItemId": "5-2s-u2-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-2-u2-e3-example-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t28",
       "number": 28,
       "label": "둘레와 가로세로 관계로 넓이 구하기",
       "sourceItemId": "5-2s-u2-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-2-u2-e3-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t29",
       "number": 29,
       "label": "남은 양으로 처음 양 구해 부분 구하기",
       "sourceItemId": "5-2s-u2-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 19,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u2-t30",
       "number": 30,
       "label": "남은 수량으로 처음 종류 구하기",
       "sourceItemId": "5-2s-u2-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-2-u2-e3-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t31",
       "number": 31,
       "label": "연필과 볼펜의 가격 관계",
       "sourceItemId": "5-2s-u2-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-2-u2-e3-mission-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t32",
       "number": 32,
       "label": "전체의 분수와 추가 수량으로 한 사람의 수 구하기",
       "sourceItemId": "5-2s-u2-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-2-u2-e3-mission-5-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u2-t33",
       "number": 33,
       "label": "이어진 선분의 길이 비로 전체 거리 구하기",
       "sourceItemId": "5-2s-u2-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-2-u2-practice-59-original",
       "copyRelation": "same"
      }
     ]
    }
   ]
  },
  {
   "id": "5-2s-u3",
   "number": 3,
   "name": "합동과 대칭",
   "subunits": [
    {
     "id": "5-2s-u3-s1",
     "number": 1,
     "name": "조건에 맞는 삼각형 그리기",
     "types": [
      {
       "id": "5-2s-u3-t1",
       "number": 1,
       "label": "삼각형이 하나로 정해지는 조건",
       "sourceItemId": "5-2s-u3-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-2-u3-e1-exploration-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t2",
       "number": 2,
       "label": "합동인 삼각형 작도",
       "sourceItemId": "5-2s-u3-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-2-u3-e1-example-1-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t3",
       "number": 3,
       "label": "합동인 사각형 작도",
       "sourceItemId": "5-2s-u3-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-2-u3-e1-example-2-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t4",
       "number": 4,
       "label": "삼각형 합동에 더 필요한 조건",
       "sourceItemId": "5-2s-u3-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-2-u3-e1-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t5",
       "number": 5,
       "label": "사각형 합동에 더 필요한 조건",
       "sourceItemId": "5-2s-u3-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-2-u3-e1-example-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t6",
       "number": 6,
       "label": "삼각형 작도 순서",
       "sourceItemId": "5-2s-u3-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 25,
       "copyOfTypeId": "5-2-u3-e1-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t7",
       "number": 7,
       "label": "합동인 삼각형 작도",
       "sourceItemId": "5-2s-u3-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 25,
       "copyOfTypeId": "5-2-u3-e1-mission-2-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t8",
       "number": 8,
       "label": "조건으로 삼각형 작도",
       "sourceItemId": "5-2s-u3-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 25,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t9",
       "number": 9,
       "label": "합동인 삼각형을 그릴 수 없는 조건",
       "sourceItemId": "5-2s-u3-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 25,
       "copyOfTypeId": "5-2-u3-e2-mission-1-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t10",
       "number": 10,
       "label": "삼각형 합동에 더 필요한 조건",
       "sourceItemId": "5-2s-u3-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 25,
       "copyOfTypeId": "5-2-u3-e1-mission-5-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t11",
       "number": 11,
       "label": "합동인 사각형 작도",
       "sourceItemId": "5-2s-u3-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 25,
       "copyOfTypeId": "5-2-u3-e1-mission-3-original",
       "copyRelation": "same-structure"
      }
     ]
    },
    {
     "id": "5-2s-u3-s2",
     "number": 2,
     "name": "삼각형의 성립 조건과 합동 조건",
     "types": [
      {
       "id": "5-2s-u3-t12",
       "number": 12,
       "label": "세 변 고르기와 평행사변형 대각선 합동",
       "sourceItemId": "5-2s-u3-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 26,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t13",
       "number": 13,
       "label": "나머지 변이 될 수 있는 자연수 개수",
       "sourceItemId": "5-2s-u3-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 26,
       "copyOfTypeId": "5-2-u3-e2-mission-4-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t14",
       "number": 14,
       "label": "양 끝각 골라 삼각형 세기",
       "sourceItemId": "5-2s-u3-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 26,
       "copyOfTypeId": "5-2-u3-e2-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t15",
       "number": 15,
       "label": "정오각형 대각선 그림의 합동 쌍",
       "sourceItemId": "5-2s-u3-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 26,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t16",
       "number": 16,
       "label": "반드시 합동인 경우 판단",
       "sourceItemId": "5-2s-u3-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 26,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t17",
       "number": 17,
       "label": "나머지 한 변 고르기",
       "sourceItemId": "5-2s-u3-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-2-u3-e2-mission-2-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t18",
       "number": 18,
       "label": "양 끝각 골라 삼각형 세기",
       "sourceItemId": "5-2s-u3-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-2-u3-e2-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t19",
       "number": 19,
       "label": "끼인각이 될 수 있는 자연수 개수",
       "sourceItemId": "5-2s-u3-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 27,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t20",
       "number": 20,
       "label": "세 정사각형 그림의 합동 삼각형",
       "sourceItemId": "5-2s-u3-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 27,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t21",
       "number": 21,
       "label": "등분한 이등변삼각형의 합동 쌍",
       "sourceItemId": "5-2s-u3-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-2-u3-e2-mission-6-scope",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t22",
       "number": 22,
       "label": "두 정삼각형 그림의 합동 도형",
       "sourceItemId": "5-2s-u3-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-2-u3-e2-example-3-original",
       "copyRelation": "same-structure"
      }
     ]
    },
    {
     "id": "5-2s-u3-s3",
     "number": 3,
     "name": "합동의 활용 ①",
     "types": [
      {
       "id": "5-2s-u3-t23",
       "number": 23,
       "label": "중심에 꼭짓점을 둔 겹친 정사각형 넓이",
       "sourceItemId": "5-2s-u3-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 28,
       "copyOfTypeId": "5-2-u3-e3-example-1-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t24",
       "number": 24,
       "label": "접은 정사각형의 각",
       "sourceItemId": "5-2s-u3-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 28,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t25",
       "number": 25,
       "label": "합동인 이등변삼각형이 겹친 그림의 각",
       "sourceItemId": "5-2s-u3-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 28,
       "copyOfTypeId": "5-2-u3-e3-exploration-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t26",
       "number": 26,
       "label": "회전한 직각삼각형의 색칠한 넓이",
       "sourceItemId": "5-2s-u3-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 28,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t27",
       "number": 27,
       "label": "합동 삼각형으로 정삼각형 둘레",
       "sourceItemId": "5-2s-u3-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 28,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t28",
       "number": 28,
       "label": "중심에 꼭짓점을 둔 겹친 정사각형 넓이",
       "sourceItemId": "5-2s-u3-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-2-u3-e3-mission-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t29",
       "number": 29,
       "label": "직사각형을 두 번 접은 각",
       "sourceItemId": "5-2s-u3-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-2-u3-e3-example-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t30",
       "number": 30,
       "label": "회전한 정삼각형이 만드는 각",
       "sourceItemId": "5-2s-u3-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 29,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t31",
       "number": 31,
       "label": "합동인 이등변삼각형이 겹친 그림의 각",
       "sourceItemId": "5-2s-u3-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 29,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t32",
       "number": 32,
       "label": "정사각형을 대각선 위로 접은 각",
       "sourceItemId": "5-2s-u3-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 29,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t33",
       "number": 33,
       "label": "정삼각형에서 두 선이 만나는 각",
       "sourceItemId": "5-2s-u3-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-2-u3-e3-mission-6-original",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-2s-u3-s4",
     "number": 4,
     "name": "합동의 활용 ②",
     "types": [
      {
       "id": "5-2s-u3-t34",
       "number": 34,
       "label": "정사각형 속 45° 각",
       "sourceItemId": "5-2s-u3-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 30,
       "copyOfTypeId": "5-2-u3-e4-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t35",
       "number": 35,
       "label": "이등변삼각형 속 합동과 각",
       "sourceItemId": "5-2s-u3-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 30,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t36",
       "number": 36,
       "label": "사다리꼴 대각선 교점까지 길이",
       "sourceItemId": "5-2s-u3-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 30,
       "copyOfTypeId": "5-2-u3-practice-56-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t37",
       "number": 37,
       "label": "사다리꼴 중점과 선분의 길이",
       "sourceItemId": "5-2s-u3-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 30,
       "copyOfTypeId": "5-2-u3-e4-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t38",
       "number": 38,
       "label": "두 정삼각형의 합동으로 길이",
       "sourceItemId": "5-2s-u3-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 30,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t39",
       "number": 39,
       "label": "겹친 정사각형 속 삼각형 넓이",
       "sourceItemId": "5-2s-u3-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 31,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t40",
       "number": 40,
       "label": "합동인 직각이등변삼각형 겹침 길이",
       "sourceItemId": "5-2s-u3-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 31,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t41",
       "number": 41,
       "label": "합동 사다리꼴로 만든 정삼각형",
       "sourceItemId": "5-2s-u3-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 31,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t42",
       "number": 42,
       "label": "합동 이등변삼각형을 이어 붙인 각",
       "sourceItemId": "5-2s-u3-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 31,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t43",
       "number": 43,
       "label": "두 정삼각형의 합동과 각",
       "sourceItemId": "5-2s-u3-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 31,
       "copyOfTypeId": "5-2-u3-practice-50-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t44",
       "number": 44,
       "label": "합동 직사각형 겹침의 색칠한 넓이",
       "sourceItemId": "5-2s-u3-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 31,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u3-s5",
     "number": 5,
     "name": "선대칭도형",
     "types": [
      {
       "id": "5-2s-u3-t45",
       "number": 45,
       "label": "숫자의 선대칭 규칙 그림",
       "sourceItemId": "5-2s-u3-e5-exploration",
       "sourceItemLabel": "개념탐구 5 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 32,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t46",
       "number": 46,
       "label": "선대칭도형 완성(꼭짓점 수 조건)",
       "sourceItemId": "5-2s-u3-e5-example-5-1",
       "sourceItemLabel": "예제 5-1",
       "sourceSection": "example",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 32,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t47",
       "number": 47,
       "label": "기울어진 대칭축에 대한 선대칭 그리기",
       "sourceItemId": "5-2s-u3-e5-example-5-2",
       "sourceItemLabel": "예제 5-2",
       "sourceSection": "example",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 32,
       "copyOfTypeId": "5-2-u3-e5-example-1-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t48",
       "number": 48,
       "label": "두 대각선 대칭 색칠 후 빈칸 세기",
       "sourceItemId": "5-2s-u3-e5-example-5-3",
       "sourceItemLabel": "예제 5-3",
       "sourceSection": "example",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 32,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t49",
       "number": 49,
       "label": "두 원의 대칭축 작도",
       "sourceItemId": "5-2s-u3-e5-example-5-4",
       "sourceItemLabel": "예제 5-4",
       "sourceSection": "example",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 32,
       "copyOfTypeId": "5-2-u3-e5-example-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t50",
       "number": 50,
       "label": "점 하나 더해 선대칭도형 만들기",
       "sourceItemId": "5-2s-u3-e5-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 30,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t51",
       "number": 51,
       "label": "연속 선대칭 이동 후 방향",
       "sourceItemId": "5-2s-u3-e5-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 30,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t52",
       "number": 52,
       "label": "대각선 축 선대칭도형 완성",
       "sourceItemId": "5-2s-u3-e5-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 30,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t53",
       "number": 53,
       "label": "선분을 더해 선대칭도형 만들기",
       "sourceItemId": "5-2s-u3-e5-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 30,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t54",
       "number": 54,
       "label": "기울어진 대칭축에 대한 선대칭 그리기",
       "sourceItemId": "5-2s-u3-e5-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 30,
       "sourcePrintedPage": 33,
       "copyOfTypeId": "5-2-u3-e5-example-1-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t55",
       "number": 55,
       "label": "정육각형 조각의 선대칭 위치",
       "sourceItemId": "5-2s-u3-e5-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 30,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u3-s6",
     "number": 6,
     "name": "선대칭의 활용",
     "types": [
      {
       "id": "5-2s-u3-t56",
       "number": 56,
       "label": "접어 구멍 낸 종이 펼치기",
       "sourceItemId": "5-2s-u3-e6-exploration",
       "sourceItemLabel": "개념탐구 6 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 31,
       "sourcePrintedPage": 34,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t57",
       "number": 57,
       "label": "대칭 도형과 겹치지 않는 넓이",
       "sourceItemId": "5-2s-u3-e6-example-6-1",
       "sourceItemLabel": "예제 6-1",
       "sourceSection": "example",
       "sourcePdfPage": 31,
       "sourcePrintedPage": 34,
       "copyOfTypeId": "5-2-u3-e5-mission-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t58",
       "number": 58,
       "label": "선대칭이 되는 두 자리 수",
       "sourceItemId": "5-2s-u3-e6-example-6-2",
       "sourceItemLabel": "예제 6-2",
       "sourceSection": "example",
       "sourcePdfPage": 31,
       "sourcePrintedPage": 34,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t59",
       "number": 59,
       "label": "접어 자른 종이의 남은 넓이",
       "sourceItemId": "5-2s-u3-e6-example-6-3",
       "sourceItemLabel": "예제 6-3",
       "sourceSection": "example",
       "sourcePdfPage": 31,
       "sourcePrintedPage": 34,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t60",
       "number": 60,
       "label": "두 거울 사이 반사 횟수",
       "sourceItemId": "5-2s-u3-e6-example-6-4",
       "sourceItemLabel": "예제 6-4",
       "sourceSection": "example",
       "sourcePdfPage": 31,
       "sourcePrintedPage": 34,
       "copyOfTypeId": "5-2-u3-e6-example-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t61",
       "number": 61,
       "label": "선대칭 도형과 겹친 넓이",
       "sourceItemId": "5-2s-u3-e6-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t62",
       "number": 62,
       "label": "접으며 펀치한 구멍 수",
       "sourceItemId": "5-2s-u3-e6-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t63",
       "number": 63,
       "label": "접은 도화지에서 자른 부분의 넓이",
       "sourceItemId": "5-2s-u3-e6-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 35,
       "copyOfTypeId": "5-2-u3-e6-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t64",
       "number": 64,
       "label": "두 번 선대칭 이동한 각",
       "sourceItemId": "5-2s-u3-e6-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t65",
       "number": 65,
       "label": "선대칭 숫자로 조건에 맞는 수",
       "sourceItemId": "5-2s-u3-e6-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t66",
       "number": 66,
       "label": "두 벽 사이 공의 처음 각",
       "sourceItemId": "5-2s-u3-e6-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 35,
       "copyOfTypeId": "5-2-u3-e6-mission-3-original",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-2s-u3-s7",
     "number": 7,
     "name": "점대칭도형",
     "types": [
      {
       "id": "5-2s-u3-t67",
       "number": 67,
       "label": "넓이가 정해진 점대칭도형 완성",
       "sourceItemId": "5-2s-u3-e7-exploration",
       "sourceItemLabel": "개념탐구 7 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 36,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t68",
       "number": 68,
       "label": "점대칭도형의 대칭의 중심 찾기",
       "sourceItemId": "5-2s-u3-e7-example-7-1",
       "sourceItemLabel": "예제 7-1",
       "sourceSection": "example",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 36,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t69",
       "number": 69,
       "label": "두 중심으로 차례로 점대칭 이동",
       "sourceItemId": "5-2s-u3-e7-example-7-2",
       "sourceItemLabel": "예제 7-2",
       "sourceSection": "example",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 36,
       "copyOfTypeId": "5-2-u3-e7-example-7-1-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t70",
       "number": 70,
       "label": "점대칭인 여섯 정사각형 도형",
       "sourceItemId": "5-2s-u3-e7-example-7-3",
       "sourceItemLabel": "예제 7-3",
       "sourceSection": "example",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 36,
       "copyOfTypeId": "5-2-u3-e7-exploration-7-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t71",
       "number": 71,
       "label": "180° 돌려도 같은 글자",
       "sourceItemId": "5-2s-u3-e7-example-7-4",
       "sourceItemLabel": "예제 7-4",
       "sourceSection": "example",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 36,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t72",
       "number": 72,
       "label": "정해진 넓이의 점대칭도형 그리기",
       "sourceItemId": "5-2s-u3-e7-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 37,
       "copyOfTypeId": "5-2-u3-e7-mission-4",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t73",
       "number": 73,
       "label": "점대칭 위치의 중심 찾기",
       "sourceItemId": "5-2s-u3-e7-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t74",
       "number": 74,
       "label": "점대칭 위치의 도형 그리기",
       "sourceItemId": "5-2s-u3-e7-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t75",
       "number": 75,
       "label": "점대칭도형 완성",
       "sourceItemId": "5-2s-u3-e7-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t76",
       "number": 76,
       "label": "정삼각형 하나 옮겨 점대칭 만들기",
       "sourceItemId": "5-2s-u3-e7-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t77",
       "number": 77,
       "label": "180° 돌린 수의 덧셈",
       "sourceItemId": "5-2s-u3-e7-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 37,
       "copyOfTypeId": "5-2-u3-e7-mission-1-original",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-2s-u3-s8",
     "number": 8,
     "name": "점대칭의 활용",
     "types": [
      {
       "id": "5-2s-u3-t78",
       "number": 78,
       "label": "넓이를 이등분하는 직선",
       "sourceItemId": "5-2s-u3-e8-exploration",
       "sourceItemLabel": "개념탐구 8 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 38,
       "copyOfTypeId": "5-2-u3-e8-exploration-8-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t79",
       "number": 79,
       "label": "원 안 두 영역의 넓이 차",
       "sourceItemId": "5-2s-u3-e8-example-8-1",
       "sourceItemLabel": "예제 8-1",
       "sourceSection": "example",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 38,
       "copyOfTypeId": "5-2-u3-e8-example-8-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t80",
       "number": 80,
       "label": "점대칭으로 만드는 네 자리 수",
       "sourceItemId": "5-2s-u3-e8-example-8-2",
       "sourceItemLabel": "예제 8-2",
       "sourceSection": "example",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 38,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t81",
       "number": 81,
       "label": "점대칭 평행사변형의 겹친 둘레",
       "sourceItemId": "5-2s-u3-e8-example-8-3",
       "sourceItemLabel": "예제 8-3",
       "sourceSection": "example",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 38,
       "copyOfTypeId": "5-2-u3-e7-example-7-4-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u3-t82",
       "number": 82,
       "label": "점판을 합동인 두 조각으로 자르기",
       "sourceItemId": "5-2s-u3-e8-example-8-4",
       "sourceItemLabel": "예제 8-4",
       "sourceSection": "example",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 38,
       "copyOfTypeId": "5-2-u3-e8-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t83",
       "number": 83,
       "label": "점대칭 사다리꼴 겹친 넓이로 길이 구하기",
       "sourceItemId": "5-2s-u3-e8-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t84",
       "number": 84,
       "label": "합동인 세 조각으로 나누기",
       "sourceItemId": "5-2s-u3-e8-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t85",
       "number": 85,
       "label": "180° 돌려도 같은 세 자리 수",
       "sourceItemId": "5-2s-u3-e8-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u3-t86",
       "number": 86,
       "label": "넓이를 이등분하는 직선",
       "sourceItemId": "5-2s-u3-e8-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 39,
       "copyOfTypeId": "5-2-u3-e8-mission-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t87",
       "number": 87,
       "label": "회전하는 삼각형이 점대칭 위치에 오는 시간",
       "sourceItemId": "5-2s-u3-e8-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 39,
       "copyOfTypeId": "5-2-u3-t8",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u3-t88",
       "number": 88,
       "label": "번갈아 점대칭으로 찍은 점의 거리",
       "sourceItemId": "5-2s-u3-e8-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    }
   ]
  },
  {
   "id": "5-2s-u4",
   "number": 4,
   "name": "소수의 곱셈",
   "subunits": [
    {
     "id": "5-2s-u4-s1",
     "number": 1,
     "name": "소수와 자연수의 곱셈",
     "types": [
      {
       "id": "5-2s-u4-t1",
       "number": 1,
       "label": "같은 소수를 여러 번 더하기",
       "sourceItemId": "5-2s-u4-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 42,
       "copyOfTypeId": "5-2-u4-e1-exploration-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t2",
       "number": 2,
       "label": "공통인 수로 묶어 계산하기",
       "sourceItemId": "5-2s-u4-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 42,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u4-t3",
       "number": 3,
       "label": "곱이 1이 되는 수끼리 묶기",
       "sourceItemId": "5-2s-u4-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 42,
       "copyOfTypeId": "5-2-u4-e1-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t4",
       "number": 4,
       "label": "소수점을 빠뜨린 곱에서 자연수 찾기",
       "sourceItemId": "5-2s-u4-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 42,
       "copyOfTypeId": "5-2-u4-e1-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t5",
       "number": 5,
       "label": "버림·반올림 조건으로 소수 찾기",
       "sourceItemId": "5-2s-u4-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 42,
       "copyOfTypeId": "5-2-u4-e1-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t6",
       "number": 6,
       "label": "소수와 자연수의 곱셈 계산",
       "sourceItemId": "5-2s-u4-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 43,
       "copyOfTypeId": "5-2-u4-e1-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t7",
       "number": 7,
       "label": "소수로 나타낸 날을 시·분·초로 바꾸기",
       "sourceItemId": "5-2s-u4-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 43,
       "copyOfTypeId": "5-2-u4-e1-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t8",
       "number": 8,
       "label": "상자를 묶은 끈의 길이",
       "sourceItemId": "5-2s-u4-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 43,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u4-t9",
       "number": 9,
       "label": "일정하게 커지는 소수 수열",
       "sourceItemId": "5-2s-u4-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 43,
       "copyOfTypeId": "5-2-u4-e1-mission-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t10",
       "number": 10,
       "label": "반올림한 몫으로 자연수 찾기",
       "sourceItemId": "5-2s-u4-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 43,
       "copyOfTypeId": "5-2-u4-e1-mission-6-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t11",
       "number": 11,
       "label": "마름모의 넓이로 대각선 구하기",
       "sourceItemId": "5-2s-u4-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 43,
       "copyOfTypeId": "5-2-u4-practice-11-original",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-2s-u4-s2",
     "number": 2,
     "name": "소수와 소수의 곱셈",
     "types": [
      {
       "id": "5-2s-u4-t12",
       "number": 12,
       "label": "새는 물통에 두 수도꼭지로 물 받기",
       "sourceItemId": "5-2s-u4-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 40,
       "sourcePrintedPage": 44,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u4-t13",
       "number": 13,
       "label": "기준 곱으로 소수 곱셈식 완성",
       "sourceItemId": "5-2s-u4-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 40,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-2-u4-e2-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t14",
       "number": 14,
       "label": "반올림한 몫으로 수의 범위 구하기",
       "sourceItemId": "5-2s-u4-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 40,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-2-u4-e2-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t15",
       "number": 15,
       "label": "소수 곱의 소수 자릿수",
       "sourceItemId": "5-2s-u4-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 40,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-2-u4-e2-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t16",
       "number": 16,
       "label": "늘어난 넓이로 정사각형 변 구하기",
       "sourceItemId": "5-2s-u4-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 40,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-2-u4-e2-example-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t17",
       "number": 17,
       "label": "소수 혼합 계산",
       "sourceItemId": "5-2s-u4-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 41,
       "sourcePrintedPage": 45,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u4-t18",
       "number": 18,
       "label": "두 곱 사이의 조건 맞는 소수 개수",
       "sourceItemId": "5-2s-u4-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 41,
       "sourcePrintedPage": 45,
       "copyOfTypeId": "5-2-u4-e2-mission-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t19",
       "number": 19,
       "label": "대각선으로 같은 넓이의 직사각형 찾기",
       "sourceItemId": "5-2s-u4-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 41,
       "sourcePrintedPage": 45,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u4-t20",
       "number": 20,
       "label": "잘못 나눈 계산 바르게 고치기",
       "sourceItemId": "5-2s-u4-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 41,
       "sourcePrintedPage": 45,
       "copyOfTypeId": "5-2-u4-e2-mission-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u4-t21",
       "number": 21,
       "label": "들어오고 나가는 물의 양",
       "sourceItemId": "5-2s-u4-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 41,
       "sourcePrintedPage": 45,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u4-t22",
       "number": 22,
       "label": "변을 늘이고 줄인 넓이 비교",
       "sourceItemId": "5-2s-u4-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 41,
       "sourcePrintedPage": 45,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    }
   ]
  },
  {
   "id": "5-2s-u5",
   "number": 5,
   "name": "직육면체",
   "subunits": [
    {
     "id": "5-2s-u5-s1",
     "number": 1,
     "name": "직육면체의 성질",
     "types": [
      {
       "id": "5-2s-u5-t1",
       "number": 1,
       "label": "직육면체의 면·모서리·꼭짓점",
       "sourceItemId": "5-2s-u5-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-2-u5-e1-exploration",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t2",
       "number": 2,
       "label": "격자 직육면체에서 크고 작은 직육면체 세기",
       "sourceItemId": "5-2s-u5-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 48,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t3",
       "number": 3,
       "label": "잘라 낸 직육면체들의 모서리 합",
       "sourceItemId": "5-2s-u5-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-2-u5-e1-mission-6",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t4",
       "number": 4,
       "label": "위·옆 모양으로 모서리 합 구하기",
       "sourceItemId": "5-2s-u5-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-2-u5-e1-example-2",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t5",
       "number": 5,
       "label": "세 방향으로 두른 테이프 길이",
       "sourceItemId": "5-2s-u5-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-2-u5-practice-10-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u5-t6",
       "number": 6,
       "label": "격자 직육면체에서 크고 작은 직육면체 세기",
       "sourceItemId": "5-2s-u5-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 49,
       "copyOfTypeId": "5-2-u5-practice-5-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u5-t7",
       "number": 7,
       "label": "위·앞 모양으로 겨냥도 그리기",
       "sourceItemId": "5-2s-u5-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t8",
       "number": 8,
       "label": "세 면 모양으로 모서리 합 구하기",
       "sourceItemId": "5-2s-u5-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t9",
       "number": 9,
       "label": "겨냥도의 보이는 모서리·꼭짓점 수",
       "sourceItemId": "5-2s-u5-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t10",
       "number": 10,
       "label": "쌓은 블록 한 개의 모서리 합",
       "sourceItemId": "5-2s-u5-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t11",
       "number": 11,
       "label": "십자로 묶은 끈 길이",
       "sourceItemId": "5-2s-u5-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u5-s2",
     "number": 2,
     "name": "직육면체의 전개도",
     "types": [
      {
       "id": "5-2s-u5-t12",
       "number": 12,
       "label": "정육면체 전개도의 종류와 둘레",
       "sourceItemId": "5-2s-u5-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 50,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t13",
       "number": 13,
       "label": "전개도에서 평행한 면 찾기",
       "sourceItemId": "5-2s-u5-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 50,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t14",
       "number": 14,
       "label": "정사각형 종이로 만든 직육면체 모서리",
       "sourceItemId": "5-2s-u5-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 50,
       "copyOfTypeId": "5-2-u5-e2-example-2-2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u5-t15",
       "number": 15,
       "label": "전개도에서 만나는 점 찾기",
       "sourceItemId": "5-2s-u5-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 50,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t16",
       "number": 16,
       "label": "전개도를 그릴 가장 작은 도화지 둘레",
       "sourceItemId": "5-2s-u5-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 50,
       "copyOfTypeId": "5-2-u5-e2-exploration-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t17",
       "number": 17,
       "label": "종이에 그린 전개도로 모서리 합 구하기",
       "sourceItemId": "5-2s-u5-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 51,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t18",
       "number": 18,
       "label": "전개도의 사각형 둘레",
       "sourceItemId": "5-2s-u5-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 51,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t19",
       "number": 19,
       "label": "잘라 낸 종이로 만든 직육면체 모서리",
       "sourceItemId": "5-2s-u5-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 51,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t20",
       "number": 20,
       "label": "전개도의 길이로 면 둘레 구하기",
       "sourceItemId": "5-2s-u5-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 51,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t21",
       "number": 21,
       "label": "전개도를 그릴 가장 작은 도화지 둘레",
       "sourceItemId": "5-2s-u5-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 51,
       "copyOfTypeId": "5-2-u5-e2-exploration-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u5-t22",
       "number": 22,
       "label": "전개도에서 맞닿는 점 찾기",
       "sourceItemId": "5-2s-u5-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 51,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u5-s3",
     "number": 3,
     "name": "직육면체의 전개도와 겨냥도",
     "types": [
      {
       "id": "5-2s-u5-t23",
       "number": 23,
       "label": "겨냥도와 전개도의 꼭짓점 대응",
       "sourceItemId": "5-2s-u5-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 52,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t24",
       "number": 24,
       "label": "정육면체의 선을 전개도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 52,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t25",
       "number": 25,
       "label": "전개도의 선을 겨냥도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 52,
       "copyOfTypeId": "5-2-u5-e3-mission-4",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t26",
       "number": 26,
       "label": "기울인 물 모양 색칠을 전개도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 52,
       "copyOfTypeId": "5-2-u5-e3-mission-2",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t27",
       "number": 27,
       "label": "직육면체의 선을 전개도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t28",
       "number": 28,
       "label": "겨냥도와 전개도의 꼭짓점·선 대응",
       "sourceItemId": "5-2s-u5-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t29",
       "number": 29,
       "label": "정육면체의 선을 두 전개도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t30",
       "number": 30,
       "label": "전개도의 선을 겨냥도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t31",
       "number": 31,
       "label": "직육면체의 선을 전개도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t32",
       "number": 32,
       "label": "직육면체의 선을 전개도에 옮기기",
       "sourceItemId": "5-2s-u5-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u5-s4",
     "number": 4,
     "name": "주사위에 관한 문제",
     "types": [
      {
       "id": "5-2s-u5-t33",
       "number": 33,
       "label": "맞닿은 면의 합이 일정한 주사위 줄",
       "sourceItemId": "5-2s-u5-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-2-u5-practice-50-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t34",
       "number": 34,
       "label": "세 방향 모습으로 마주 보는 면 찾기",
       "sourceItemId": "5-2s-u5-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-2-u5-practice-55-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t35",
       "number": 35,
       "label": "붙인 주사위 겉면 눈의 합 최대·최소",
       "sourceItemId": "5-2s-u5-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-2-u5-e4-example-4-4",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t36",
       "number": 36,
       "label": "굴린 주사위의 바닥 눈의 합",
       "sourceItemId": "5-2s-u5-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-2-u5-practice-64-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t37",
       "number": 37,
       "label": "맞닿은 면의 합이 일정한 정육면체 줄",
       "sourceItemId": "5-2s-u5-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 50,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-2-u5-practice-49-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t38",
       "number": 38,
       "label": "세 방향 그림으로 마주 보는 글자 찾기",
       "sourceItemId": "5-2s-u5-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 50,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-2-u5-e4-mission-2",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u5-t39",
       "number": 39,
       "label": "굴린 주사위의 바닥 눈의 합",
       "sourceItemId": "5-2s-u5-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 50,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-2-u5-practice-64-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u5-t40",
       "number": 40,
       "label": "붙인 주사위 8개의 바깥 눈의 합",
       "sourceItemId": "5-2s-u5-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 50,
       "sourcePrintedPage": 55,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t41",
       "number": 41,
       "label": "보이는 윗면 눈의 합 최대·최소",
       "sourceItemId": "5-2s-u5-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 50,
       "sourcePrintedPage": 55,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u5-t42",
       "number": 42,
       "label": "붙인 주사위 겉면 눈의 합 최대·최소",
       "sourceItemId": "5-2s-u5-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 50,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-2-u5-e4-mission-6",
       "copyRelation": "same-structure"
      }
     ]
    }
   ]
  },
  {
   "id": "5-2s-u6",
   "number": 6,
   "name": "평균과 가능성",
   "subunits": [
    {
     "id": "5-2s-u6-s1",
     "number": 1,
     "name": "평균 구하기",
     "types": [
      {
       "id": "5-2s-u6-t1",
       "number": 1,
       "label": "꺾은선그래프에서 빠진 값 구해 완성하기",
       "sourceItemId": "5-2s-u6-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 58,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t2",
       "number": 2,
       "label": "표의 자료로 평균 구하기",
       "sourceItemId": "5-2s-u6-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 58,
       "copyOfTypeId": "5-2-u6-e1-exploration-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t3",
       "number": 3,
       "label": "막대그래프와 분수 조건으로 하루 평균",
       "sourceItemId": "5-2s-u6-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 58,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t4",
       "number": 4,
       "label": "잘못 적힌 점수 정정 전후 평균으로 인원 구하기",
       "sourceItemId": "5-2s-u6-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 58,
       "copyOfTypeId": "5-2-u6-practice-25-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t5",
       "number": 5,
       "label": "겹치는 두 모임의 평균으로 전체 평균",
       "sourceItemId": "5-2s-u6-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 58,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t6",
       "number": 6,
       "label": "찢어진 성적표의 두 점수",
       "sourceItemId": "5-2s-u6-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-2-u6-e1-mission-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t7",
       "number": 7,
       "label": "평균 기호 식에서 빈칸 구하기",
       "sourceItemId": "5-2s-u6-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-2-u6-e1-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t8",
       "number": 8,
       "label": "두 반의 평균으로 빠진 회차 점수의 차",
       "sourceItemId": "5-2s-u6-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 59,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t9",
       "number": 9,
       "label": "시간당 평균 생산량과 한 달 판매액",
       "sourceItemId": "5-2s-u6-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-2-u6-practice-18-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t10",
       "number": 10,
       "label": "각 수가 커진 뒤의 평균",
       "sourceItemId": "5-2s-u6-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-2-u6-e1-mission-5-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t11",
       "number": 11,
       "label": "겹치는 두 세 수의 평균으로 가운데 수",
       "sourceItemId": "5-2s-u6-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-2-u6-practice-2-original",
       "copyRelation": "same-structure"
      }
     ]
    },
    {
     "id": "5-2s-u6-s2",
     "number": 2,
     "name": "평균의 활용",
     "types": [
      {
       "id": "5-2s-u6-t12",
       "number": 12,
       "label": "합격·불합격 두 집단의 평균",
       "sourceItemId": "5-2s-u6-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 60,
       "copyOfTypeId": "5-2-u6-e2-example-3-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t13",
       "number": 13,
       "label": "한 사람의 시간당 작업 넓이",
       "sourceItemId": "5-2s-u6-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 60,
       "copyOfTypeId": "5-2-u6-e2-example-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t14",
       "number": 14,
       "label": "사람 수에 따른 일하는 날수",
       "sourceItemId": "5-2s-u6-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 60,
       "copyOfTypeId": "5-2-u6-e2-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t15",
       "number": 15,
       "label": "덤과 할인의 개당 평균 가격 비교",
       "sourceItemId": "5-2s-u6-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 60,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t16",
       "number": 16,
       "label": "득점별 인원과 문제별 정답 인원",
       "sourceItemId": "5-2s-u6-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 60,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t17",
       "number": 17,
       "label": "두 집단의 평균으로 인원 비 구하기",
       "sourceItemId": "5-2s-u6-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 61,
       "copyOfTypeId": "5-2-u6-practice-19-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t18",
       "number": 18,
       "label": "넓이당 수확량의 가중평균",
       "sourceItemId": "5-2s-u6-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 61,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t19",
       "number": 19,
       "label": "점수별 인원과 문항별 맞힌 인원",
       "sourceItemId": "5-2s-u6-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 61,
       "copyOfTypeId": "5-2-u6-practice-20-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t20",
       "number": 20,
       "label": "구간별 빠르기와 평균 빠르기",
       "sourceItemId": "5-2s-u6-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 61,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t21",
       "number": 21,
       "label": "덤과 할인의 개당 평균 가격 비교",
       "sourceItemId": "5-2s-u6-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 61,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t22",
       "number": 22,
       "label": "합격·불합격 평균과 최저 합격 점수",
       "sourceItemId": "5-2s-u6-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 61,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u6-s3",
     "number": 3,
     "name": "사건의 가짓수",
     "types": [
      {
       "id": "5-2s-u6-t23",
       "number": 23,
       "label": "직육면체 모서리를 따라 가는 길의 수",
       "sourceItemId": "5-2s-u6-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 62,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t24",
       "number": 24,
       "label": "경유점을 지나는 격자 최단 경로",
       "sourceItemId": "5-2s-u6-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 62,
       "copyOfTypeId": "5-2-u6-e3-example-2-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t25",
       "number": 25,
       "label": "두 사람이 이웃하는 줄 세우기",
       "sourceItemId": "5-2s-u6-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 62,
       "copyOfTypeId": "5-2-u6-practice-40-original",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-2s-u6-t26",
       "number": 26,
       "label": "모든 팀이 한 번씩 경기하는 횟수",
       "sourceItemId": "5-2s-u6-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 62,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t27",
       "number": 27,
       "label": "동전과 주사위를 함께 던지는 경우의 수",
       "sourceItemId": "5-2s-u6-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 62,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t28",
       "number": 28,
       "label": "원 위의 점으로 선분과 삼각형 만들기",
       "sourceItemId": "5-2s-u6-e3-example-3-5",
       "sourceItemLabel": "예제 3-5",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 62,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t29",
       "number": 29,
       "label": "두 사람이 이웃하지 않는 줄 세우기",
       "sourceItemId": "5-2s-u6-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t30",
       "number": 30,
       "label": "직육면체 모서리를 따라 가는 길의 수",
       "sourceItemId": "5-2s-u6-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t31",
       "number": 31,
       "label": "여러 갈래 길의 수",
       "sourceItemId": "5-2s-u6-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t32",
       "number": 32,
       "label": "악수 횟수로 사람 수 구하기",
       "sourceItemId": "5-2s-u6-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t33",
       "number": 33,
       "label": "자리 수의 합이 정해진 세 자리 수의 개수",
       "sourceItemId": "5-2s-u6-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t34",
       "number": 34,
       "label": "한 직선 위 점을 뺀 삼각형 개수",
       "sourceItemId": "5-2s-u6-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-2s-u6-s4",
     "number": 4,
     "name": "사건이 일어날 가능성",
     "types": [
      {
       "id": "5-2s-u6-t35",
       "number": 35,
       "label": "두 주머니에서 서로 다른 색 뽑기",
       "sourceItemId": "5-2s-u6-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 64,
       "copyOfTypeId": "5-2-u6-e4-example-4-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t36",
       "number": 36,
       "label": "동전이 모두 같은 면일 가능성",
       "sourceItemId": "5-2s-u6-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 64,
       "copyOfTypeId": "5-2-u6-e4-mission-1-original",
       "copyRelation": "same"
      },
      {
       "id": "5-2s-u6-t37",
       "number": 37,
       "label": "카드로 만든 두 자리 수가 기준보다 클 가능성",
       "sourceItemId": "5-2s-u6-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 64,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t38",
       "number": 38,
       "label": "특정 사람이 정해진 자리에 설 가능성",
       "sourceItemId": "5-2s-u6-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 64,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t39",
       "number": 39,
       "label": "두 사람이 모두 실패할 가능성",
       "sourceItemId": "5-2s-u6-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 64,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t40",
       "number": 40,
       "label": "당첨될 가능성",
       "sourceItemId": "5-2s-u6-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t41",
       "number": 41,
       "label": "윷 네 개 중 세 개가 평평한 면일 가능성",
       "sourceItemId": "5-2s-u6-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t42",
       "number": 42,
       "label": "주사위 놀이에서 이길 가능성",
       "sourceItemId": "5-2s-u6-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t43",
       "number": 43,
       "label": "두 사람이 모두 나와 만날 가능성",
       "sourceItemId": "5-2s-u6-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t44",
       "number": 44,
       "label": "앞 사람이 꺼낸 뒤 남은 것에서 뽑을 가능성",
       "sourceItemId": "5-2s-u6-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-2s-u6-t45",
       "number": 45,
       "label": "두 사건의 가능성의 곱",
       "sourceItemId": "5-2s-u6-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    }
   ]
  }
 ]
}]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-29: 6-1 실력 교재 검증 3문항(묶음 u13a). 키는 실력 원문 id(6-1s-…). pool[0]은 원문(황소수학 초등 실력 6-1), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// u13a(1단원 분수의 나눗셈, 3단원 소수의 나눗셈 앞부분) 21항목. 답은 scratchpad poolwork-u13a/verify.py로 완전 탐색·직접 계산해 대조했다.
(function (root) {
  "use strict";
  const POOLS = {
 "6-1s-u1-e1-example-1-1": {
  "key": "silryeok61U1E1Example11",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>29 ÷ 6</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span> ÷ 6</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 8분의 5\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span></span> ÷ 9</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 5분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> × 3 ÷ 21</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> ÷ 4 × 18</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 15분의 8\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span></span> ÷ 28 × 25</li></ol>",
    "answer": "(1) 4 5/6 / (2) 4/27 / (3) 7/24 / (4) 4/5 / (5) 2 / (6) 4 1/21",
    "solution": "<ol><li>(분수) ÷ (자연수)는 (분수) × <span class=\"math-fraction\" role=\"img\" aria-label=\"자연수분의 1\"><span>1</span><span>(자연수)</span></span>로 바꾸어 계산하고, 대분수는 가분수로 고쳐 계산합니다.</li><li>(1) 29 ÷ 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 29\"><span>29</span><span>6</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 6분의 5\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span></li><li>(2) <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span> ÷ 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"54분의 8\"><span>8</span><span>54</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 4\"><span>4</span><span>27</span></span></li><li>(3) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 8분의 5\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span></span> ÷ 9 = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 21\"><span>21</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 1\"><span>1</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 21\"><span>21</span><span>72</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 7\"><span>7</span><span>24</span></span></li><li>(4) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 5분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> × 3 ÷ 21 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 28\"><span>28</span><span>5</span></span> × 3 × <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 1\"><span>1</span><span>21</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></li><li>(5) <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> ÷ 4 × 18 = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> × 18 = 2</li><li>(6) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 15분의 8\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span></span> ÷ 28 × 25 = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 68\"><span>68</span><span>15</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 1\"><span>1</span><span>28</span></span> × 25 = <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 85\"><span>85</span><span>21</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 21분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 1\"><span>1</span><span>21</span></span></span></li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>31 ÷ 7</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 10\"><span>10</span><span>11</span></span> ÷ 4</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> ÷ 10</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 7분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span> × 5 ÷ 15</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span> ÷ 3 × 14</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 14분의 9\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 9\"><span>9</span><span>14</span></span></span> ÷ 17 × 21</li></ol>",
    "answer": "(1) 4 3/7 / (2) 5/22 / (3) 3/8 / (4) 1 3/7 / (5) 4 / (6) 4 1/2",
    "solution": "<ol><li>(분수) ÷ (자연수)는 (분수) × <span class=\"math-fraction\" role=\"img\" aria-label=\"자연수분의 1\"><span>1</span><span>(자연수)</span></span>로 바꾸어 계산하고, 대분수는 가분수로 고쳐 계산합니다.</li><li>(1) 31 ÷ 7 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 31\"><span>31</span><span>7</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 7분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span></li><li>(2) <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 10\"><span>10</span><span>11</span></span> ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 10\"><span>10</span><span>11</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"44분의 10\"><span>10</span><span>44</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 5\"><span>5</span><span>22</span></span></li><li>(3) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> ÷ 10 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 15\"><span>15</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 15\"><span>15</span><span>40</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></li><li>(4) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 7분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span> × 5 ÷ 15 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 30\"><span>30</span><span>7</span></span> × 5 × <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 10\"><span>10</span><span>7</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 7분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span></li><li>(5) <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span> ÷ 3 × 14 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × 14 = 4</li><li>(6) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 14분의 9\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 9\"><span>9</span><span>14</span></span></span> ÷ 17 × 21 = <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 51\"><span>51</span><span>14</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 1\"><span>1</span><span>17</span></span> × 21 = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 9\"><span>9</span><span>2</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span></li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>38 ÷ 9</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span> ÷ 6</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 6분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span></span> ÷ 15</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> × 4 ÷ 16</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span> ÷ 6 × 9</li><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 12분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span> ÷ 26 × 16</li></ol>",
    "answer": "(1) 4 2/9 / (2) 3/20 / (3) 5/18 / (4) 1 2/3 / (5) 4/5 / (6) 3 1/3",
    "solution": "<ol><li>(분수) ÷ (자연수)는 (분수) × <span class=\"math-fraction\" role=\"img\" aria-label=\"자연수분의 1\"><span>1</span><span>(자연수)</span></span>로 바꾸어 계산하고, 대분수는 가분수로 고쳐 계산합니다.</li><li>(1) 38 ÷ 9 = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 38\"><span>38</span><span>9</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 9분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span></li><li>(2) <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span> ÷ 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 9\"><span>9</span><span>60</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 3\"><span>3</span><span>20</span></span></li><li>(3) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 6분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span></span> ÷ 15 = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 25\"><span>25</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"90분의 25\"><span>25</span><span>90</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 5\"><span>5</span><span>18</span></span></li><li>(4) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> × 4 ÷ 16 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 20\"><span>20</span><span>3</span></span> × 4 × <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 1\"><span>1</span><span>16</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 3분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span></li><li>(5) <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span> ÷ 6 × 9 = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> × 9 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></li><li>(6) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 12분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span> ÷ 26 × 16 = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 65\"><span>65</span><span>12</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"26분의 1\"><span>1</span><span>26</span></span> × 16 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 3분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span></li></ol>"
   }
  ]
 },
 "6-1s-u1-e1-example-1-4": {
  "key": "silryeok61U1E1Example14",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 일을 은희와 미진이가 함께 하면 6일 만에 전체 일의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>을 끝낼 수 있다. 이 일을 은희 혼자서 하면 36일이 걸린다고 할 때, 미진이가 혼자서 이 일을 끝내려면 며칠이 걸리겠나요?</p>",
    "answer": "72일",
    "solution": "<ol><li>전체 일의 양을 1이라 하면 두 사람이 함께 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> ÷ 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>입니다.</li><li>은희가 혼자서 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 1\"><span>1</span><span>36</span></span>입니다.</li><li>미진이가 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 1\"><span>1</span><span>36</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 3\"><span>3</span><span>72</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 2\"><span>2</span><span>72</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 1\"><span>1</span><span>72</span></span>입니다.</li><li>따라서 미진이가 혼자서 이 일을 끝내려면 72일이 걸립니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 일을 서아와 지민이가 함께 하면 4일 만에 전체 일의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>을 끝낼 수 있다. 이 일을 서아 혼자서 하면 30일이 걸린다고 할 때, 지민이가 혼자서 이 일을 끝내려면 며칠이 걸리겠나요?</p>",
    "answer": "60일",
    "solution": "<ol><li>전체 일의 양을 1이라 하면 두 사람이 함께 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>입니다.</li><li>서아가 혼자서 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"30분의 1\"><span>1</span><span>30</span></span>입니다.</li><li>지민이가 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"30분의 1\"><span>1</span><span>30</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 3\"><span>3</span><span>60</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 2\"><span>2</span><span>60</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 1\"><span>1</span><span>60</span></span>입니다.</li><li>따라서 지민이가 혼자서 이 일을 끝내려면 60일이 걸립니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 일을 다은과 수빈이가 함께 하면 5일 만에 전체 일의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>을 끝낼 수 있다. 이 일을 다은 혼자서 하면 24일이 걸린다고 할 때, 수빈이가 혼자서 이 일을 끝내려면 며칠이 걸리겠나요?</p>",
    "answer": "40일",
    "solution": "<ol><li>전체 일의 양을 1이라 하면 두 사람이 함께 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> ÷ 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span>입니다.</li><li>다은이가 혼자서 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>입니다.</li><li>수빈이가 하루에 하는 일의 양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 1\"><span>1</span><span>15</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"120분의 8\"><span>8</span><span>120</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"120분의 5\"><span>5</span><span>120</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"120분의 3\"><span>3</span><span>120</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 1\"><span>1</span><span>40</span></span>입니다.</li><li>따라서 수빈이가 혼자서 이 일을 끝내려면 40일이 걸립니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e1-mission-1": {
  "key": "silryeok61U1E1Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>빨간색 페인트 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 15분의 8\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span></span>L와 흰색 페인트 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>L를 섞어서 분홍색 페인트를 만들었다. 만든 분홍색 페인트를 통 8개에 똑같이 나누어 담는다면 한 통에 몇 L씩 담게 되나요?</p>",
    "answer": "13/15L",
    "solution": "<ol><li>만든 분홍색 페인트의 양은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 15분의 8\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 15분의 8\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 8\"><span>8</span><span>15</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 15분의 6\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 6\"><span>6</span><span>15</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 15분의 14\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 14\"><span>14</span><span>15</span></span></span> (L)입니다.</li><li>통 8개에 똑같이 나누어 담으면 한 통에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 15분의 14\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 14\"><span>14</span><span>15</span></span></span> ÷ 8 = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 104\"><span>104</span><span>15</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"120분의 104\"><span>104</span><span>120</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 13\"><span>13</span><span>15</span></span> (L)씩 담게 됩니다.</li></ol>"
   },
   {
    "prompt": "<p>파란색 페인트 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 12분의 5\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span>L와 흰색 페인트 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 3분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>L를 섞어서 하늘색 페인트를 만들었다. 만든 하늘색 페인트를 통 6개에 똑같이 나누어 담는다면 한 통에 몇 L씩 담게 되나요?</p>",
    "answer": "1 1/8L",
    "solution": "<ol><li>만든 하늘색 페인트의 양은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 12분의 5\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 3분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 12분의 5\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 12분의 4\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 4\"><span>4</span><span>12</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 12분의 9\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 9\"><span>9</span><span>12</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 3\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> (L)입니다.</li><li>통 6개에 똑같이 나누어 담으면 한 통에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 3\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> ÷ 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 27\"><span>27</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 27\"><span>27</span><span>24</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span></span> (L)씩 담게 됩니다.</li></ol>"
   },
   {
    "prompt": "<p>빨간색 페인트 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 10분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span>L와 노란색 페인트 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>L를 섞어서 주황색 페인트를 만들었다. 만든 주황색 페인트를 통 5개에 똑같이 나누어 담는다면 한 통에 몇 L씩 담게 되나요?</p>",
    "answer": "1 1/10L",
    "solution": "<ol><li>만든 주황색 페인트의 양은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 10분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 10분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 10분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 4\"><span>4</span><span>10</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 10분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 5\"><span>5</span><span>10</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 2분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (L)입니다.</li><li>통 5개에 똑같이 나누어 담으면 한 통에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 2분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> ÷ 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 11\"><span>11</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 11\"><span>11</span><span>10</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 10분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span></span> (L)씩 담게 됩니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e1-mission-2": {
  "key": "silryeok61U1E1Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림은 직사각형 ㄱㄴㄷㄹ을 똑같은 정사각형으로 나눈 것이다. 삼각형 ㄱㄴㅁ의 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 3분의 1\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>cm²일 때 작은 정사각형 한 개의 둘레는 몇 cm인가요?</p><svg viewBox=\"0 0 176 120\" style=\"width:220px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형으로 나눈 직사각형과 삼각형\"><polygon points=\"26,18 26,98 146,58\" style=\"fill:#cfcfcf;stroke:none\"/><line x1=\"66\" y1=\"18\" x2=\"66\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"106\" y1=\"18\" x2=\"106\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"26\" y1=\"58\" x2=\"146\" y2=\"58\" style=\"stroke:#222;stroke-width:1.3px\"/><rect x=\"26\" y=\"18\" width=\"120\" height=\"80\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polyline points=\"146,58 26,18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polyline points=\"146,58 26,98\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"20\" y=\"20\" text-anchor=\"end\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄱ</text><text x=\"20\" y=\"110\" text-anchor=\"end\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄴ</text><text x=\"152\" y=\"110\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄷ</text><text x=\"152\" y=\"20\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄹ</text><text x=\"152\" y=\"63\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㅁ</text></svg>",
    "answer": "6 2/3cm",
    "solution": "<ol><li>직사각형 ㄱㄴㄷㄹ은 작은 정사각형이 가로로 3개, 세로로 2개 놓여 있습니다.</li><li>삼각형 ㄱㄴㅁ에서 밑변 ㄱㄴ은 작은 정사각형의 한 변 2개, 높이는 작은 정사각형의 한 변 3개의 길이이므로, 넓이는 작은 정사각형 2 × 3 ÷ 2 = 3(개)의 넓이와 같습니다.</li><li>작은 정사각형 한 개의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 3분의 1\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> ÷ 3 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 25\"><span>25</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 25\"><span>25</span><span>9</span></span> (cm²)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 25\"><span>25</span><span>9</span></span>이므로 작은 정사각형의 한 변은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span>cm입니다.</li><li>따라서 작은 정사각형 한 개의 둘레는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 20\"><span>20</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림은 직사각형 ㄱㄴㄷㄹ을 똑같은 정사각형으로 나눈 것이다. 삼각형 ㄱㄴㅁ의 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"21과 9분의 7\"><span>21</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span>cm²일 때 작은 정사각형 한 개의 둘레는 몇 cm인가요?</p><svg viewBox=\"0 0 216 120\" style=\"width:270px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형으로 나눈 직사각형과 삼각형\"><polygon points=\"26,18 26,98 186,58\" style=\"fill:#cfcfcf;stroke:none\"/><line x1=\"66\" y1=\"18\" x2=\"66\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"106\" y1=\"18\" x2=\"106\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"146\" y1=\"18\" x2=\"146\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"26\" y1=\"58\" x2=\"186\" y2=\"58\" style=\"stroke:#222;stroke-width:1.3px\"/><rect x=\"26\" y=\"18\" width=\"160\" height=\"80\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polyline points=\"186,58 26,18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polyline points=\"186,58 26,98\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"20\" y=\"20\" text-anchor=\"end\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄱ</text><text x=\"20\" y=\"110\" text-anchor=\"end\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄴ</text><text x=\"192\" y=\"110\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄷ</text><text x=\"192\" y=\"20\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄹ</text><text x=\"192\" y=\"63\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㅁ</text></svg>",
    "answer": "9 1/3cm",
    "solution": "<ol><li>직사각형 ㄱㄴㄷㄹ은 작은 정사각형이 가로로 4개, 세로로 2개 놓여 있습니다.</li><li>삼각형 ㄱㄴㅁ에서 밑변 ㄱㄴ은 작은 정사각형의 한 변 2개, 높이는 작은 정사각형의 한 변 4개의 길이이므로, 넓이는 작은 정사각형 2 × 4 ÷ 2 = 4(개)의 넓이와 같습니다.</li><li>작은 정사각형 한 개의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"21과 9분의 7\"><span>21</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span> ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 196\"><span>196</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 49\"><span>49</span><span>9</span></span> (cm²)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 49\"><span>49</span><span>9</span></span>이므로 작은 정사각형의 한 변은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span>cm입니다.</li><li>따라서 작은 정사각형 한 개의 둘레는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 28\"><span>28</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 3분의 1\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림은 직사각형 ㄱㄴㄷㄹ을 똑같은 정사각형으로 나눈 것이다. 삼각형 ㄱㄴㅁ의 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 5분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>cm²일 때 작은 정사각형 한 개의 둘레는 몇 cm인가요?</p><svg viewBox=\"0 0 256 120\" style=\"width:320px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형으로 나눈 직사각형과 삼각형\"><polygon points=\"26,18 26,98 226,58\" style=\"fill:#cfcfcf;stroke:none\"/><line x1=\"66\" y1=\"18\" x2=\"66\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"106\" y1=\"18\" x2=\"106\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"146\" y1=\"18\" x2=\"146\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"186\" y1=\"18\" x2=\"186\" y2=\"98\" style=\"stroke:#222;stroke-width:1.3px\"/><line x1=\"26\" y1=\"58\" x2=\"226\" y2=\"58\" style=\"stroke:#222;stroke-width:1.3px\"/><rect x=\"26\" y=\"18\" width=\"200\" height=\"80\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polyline points=\"226,58 26,18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polyline points=\"226,58 26,98\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"20\" y=\"20\" text-anchor=\"end\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄱ</text><text x=\"20\" y=\"110\" text-anchor=\"end\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄴ</text><text x=\"232\" y=\"110\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄷ</text><text x=\"232\" y=\"20\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㄹ</text><text x=\"232\" y=\"63\" style=\"font-family:inherit;font-size:14px;fill:#222\">ㅁ</text></svg>",
    "answer": "4 4/5cm",
    "solution": "<ol><li>직사각형 ㄱㄴㄷㄹ은 작은 정사각형이 가로로 5개, 세로로 2개 놓여 있습니다.</li><li>삼각형 ㄱㄴㅁ에서 밑변 ㄱㄴ은 작은 정사각형의 한 변 2개, 높이는 작은 정사각형의 한 변 5개의 길이이므로, 넓이는 작은 정사각형 2 × 5 ÷ 2 = 5(개)의 넓이와 같습니다.</li><li>작은 정사각형 한 개의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 5분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> ÷ 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 36\"><span>36</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 36\"><span>36</span><span>25</span></span> (cm²)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 36\"><span>36</span><span>25</span></span>이므로 작은 정사각형의 한 변은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span>cm입니다.</li><li>따라서 작은 정사각형 한 개의 둘레는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 24\"><span>24</span><span>5</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 4\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span> (cm)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e1-mission-6": {
  "key": "silryeok61U1E1Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 3분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>L들이 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>만큼 들어있는 음료수를 3명이 똑같이 나누어 마셨더니 남은 음료수는 처음 들어있던 음료수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>만큼 남았다. 한 사람이 마신 음료수는 몇 L인가요?</p>",
    "answer": "25/36L",
    "solution": "<ol><li>처음 들어있던 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 3분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (L)입니다.</li><li>남은 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> (L)입니다.</li><li>3명이 마신 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 12분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span></span> (L)입니다.</li><li>한 사람이 마신 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 12분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span></span> ÷ 3 = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 25\"><span>25</span><span>12</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 25\"><span>25</span><span>36</span></span> (L)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>L들이 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>만큼 들어있는 음료수를 4명이 똑같이 나누어 마셨더니 남은 음료수는 처음 들어있던 음료수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>만큼 남았다. 한 사람이 마신 음료수는 몇 L인가요?</p>",
    "answer": "3/10L",
    "solution": "<ol><li>처음 들어있던 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (L)입니다.</li><li>남은 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> (L)입니다.</li><li>4명이 마신 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> (L)입니다.</li><li>한 사람이 마신 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> (L)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>L들이 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>만큼 들어있는 음료수를 5명이 똑같이 나누어 마셨더니 남은 음료수는 처음 들어있던 음료수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>만큼 남았다. 한 사람이 마신 음료수는 몇 L인가요?</p>",
    "answer": "9/16L",
    "solution": "<ol><li>처음 들어있던 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 9\"><span>9</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> (L)입니다.</li><li>남은 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 15\"><span>15</span><span>16</span></span> (L)입니다.</li><li>5명이 마신 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 15\"><span>15</span><span>16</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 16분의 13\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 13\"><span>13</span><span>16</span></span></span> (L)입니다.</li><li>한 사람이 마신 음료수는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 16분의 13\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 13\"><span>13</span><span>16</span></span></span> ÷ 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 45\"><span>45</span><span>16</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 9\"><span>9</span><span>16</span></span> (L)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e2-example-2-2": {
  "key": "silryeok61U1E2Example22",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림과 같이 정사각형 모양의 나무판을 모양과 크기가 같은 3개의 직사각형으로 잘랐다. 자른 직사각형 모양의 나무판 한 개의 둘레의 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 3분의 2\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>m일 때, 처음 정사각형 모양 나무판의 한 변의 길이를 구하세요.</p><svg viewBox=\"0 0 140 140\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 똑같은 직사각형 3개로 자른 그림\"><rect x=\"10\" y=\"10\" width=\"120\" height=\"120\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1.6px\"/><line x1=\"50.0\" y1=\"10\" x2=\"50.0\" y2=\"130\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"90.0\" y1=\"10\" x2=\"90.0\" y2=\"130\" style=\"stroke:#222;stroke-width:1.6px\"/></svg>",
    "answer": "5 1/8m",
    "solution": "<ol><li>자른 직사각형의 긴 변은 정사각형의 한 변과 같고, 짧은 변은 정사각형의 한 변을 3등분한 것이므로 긴 변은 짧은 변의 3배입니다.</li><li>직사각형 한 개의 둘레는 (긴 변 + 짧은 변) × 2 = (짧은 변 × 3 + 짧은 변) × 2 = 짧은 변 × 8입니다.</li><li>짧은 변은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 3분의 2\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> ÷ 8 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 41\"><span>41</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 41\"><span>41</span><span>24</span></span> (m)입니다.</li><li>처음 정사각형의 한 변은 짧은 변의 3배이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 41\"><span>41</span><span>24</span></span> × 3 = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 41\"><span>41</span><span>8</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span></span> (m)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 정사각형 모양의 나무판을 모양과 크기가 같은 4개의 직사각형으로 잘랐다. 자른 직사각형 모양의 나무판 한 개의 둘레의 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"16과 4분의 1\"><span>16</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>m일 때, 처음 정사각형 모양 나무판의 한 변의 길이를 구하세요.</p><svg viewBox=\"0 0 140 140\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 똑같은 직사각형 4개로 자른 그림\"><rect x=\"10\" y=\"10\" width=\"120\" height=\"120\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1.6px\"/><line x1=\"40.0\" y1=\"10\" x2=\"40.0\" y2=\"130\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"70.0\" y1=\"10\" x2=\"70.0\" y2=\"130\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"100.0\" y1=\"10\" x2=\"100.0\" y2=\"130\" style=\"stroke:#222;stroke-width:1.6px\"/></svg>",
    "answer": "6 1/2m",
    "solution": "<ol><li>자른 직사각형의 긴 변은 정사각형의 한 변과 같고, 짧은 변은 정사각형의 한 변을 4등분한 것이므로 긴 변은 짧은 변의 4배입니다.</li><li>직사각형 한 개의 둘레는 (긴 변 + 짧은 변) × 2 = (짧은 변 × 4 + 짧은 변) × 2 = 짧은 변 × 10입니다.</li><li>짧은 변은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"16과 4분의 1\"><span>16</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> ÷ 10 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 65\"><span>65</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 13\"><span>13</span><span>8</span></span> (m)입니다.</li><li>처음 정사각형의 한 변은 짧은 변의 4배이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 13\"><span>13</span><span>8</span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 13\"><span>13</span><span>2</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 2분의 1\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (m)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 정사각형 모양의 나무판을 모양과 크기가 같은 3개의 직사각형으로 잘랐다. 자른 직사각형 모양의 나무판 한 개의 둘레의 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"11과 3분의 1\"><span>11</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>m일 때, 처음 정사각형 모양 나무판의 한 변의 길이를 구하세요.</p><svg viewBox=\"0 0 140 140\" style=\"width:150px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 똑같은 직사각형 3개로 자른 그림\"><rect x=\"10\" y=\"10\" width=\"120\" height=\"120\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1.6px\"/><line x1=\"50.0\" y1=\"10\" x2=\"50.0\" y2=\"130\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"90.0\" y1=\"10\" x2=\"90.0\" y2=\"130\" style=\"stroke:#222;stroke-width:1.6px\"/></svg>",
    "answer": "4 1/4m",
    "solution": "<ol><li>자른 직사각형의 긴 변은 정사각형의 한 변과 같고, 짧은 변은 정사각형의 한 변을 3등분한 것이므로 긴 변은 짧은 변의 3배입니다.</li><li>직사각형 한 개의 둘레는 (긴 변 + 짧은 변) × 2 = (짧은 변 × 3 + 짧은 변) × 2 = 짧은 변 × 8입니다.</li><li>짧은 변은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"11과 3분의 1\"><span>11</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> ÷ 8 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 34\"><span>34</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 17\"><span>17</span><span>12</span></span> (m)입니다.</li><li>처음 정사각형의 한 변은 짧은 변의 3배이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 17\"><span>17</span><span>12</span></span> × 3 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 17\"><span>17</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 4분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> (m)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e2-example-2-3": {
  "key": "silryeok61U1E2Example23",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>cm씩 자라는 식물이 있다. 어느 날 이 식물의 키를 잰 후 정확히 15일 후에 다시 재어 보니 처음 잰 키의 15배였다. 처음 키를 쟀을 때의 식물의 키는 몇 cm였겠나요?</p>",
    "answer": "27/56cm",
    "solution": "<ol><li>15일 동안 자란 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span> × 15 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 27\"><span>27</span><span>4</span></span> (cm)입니다.</li><li>15일 후의 키는 (처음 키) + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 27\"><span>27</span><span>4</span></span>이고, 이것이 처음 키의 15배이므로 처음 키의 14배가 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 27\"><span>27</span><span>4</span></span>cm입니다.</li><li>처음 키는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 27\"><span>27</span><span>4</span></span> ÷ 14 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 27\"><span>27</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 1\"><span>1</span><span>14</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 27\"><span>27</span><span>56</span></span> (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 7\"><span>7</span><span>15</span></span>cm씩 자라는 식물이 있다. 어느 날 이 식물의 키를 잰 후 정확히 12일 후에 다시 재어 보니 처음 잰 키의 9배였다. 처음 키를 쟀을 때의 식물의 키는 몇 cm였겠나요?</p>",
    "answer": "7/10cm",
    "solution": "<ol><li>12일 동안 자란 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 7\"><span>7</span><span>15</span></span> × 12 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 28\"><span>28</span><span>5</span></span> (cm)입니다.</li><li>12일 후의 키는 (처음 키) + <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 28\"><span>28</span><span>5</span></span>이고, 이것이 처음 키의 9배이므로 처음 키의 8배가 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 28\"><span>28</span><span>5</span></span>cm입니다.</li><li>처음 키는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 28\"><span>28</span><span>5</span></span> ÷ 8 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 28\"><span>28</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 5\"><span>5</span><span>16</span></span>cm씩 자라는 식물이 있다. 어느 날 이 식물의 키를 잰 후 정확히 18일 후에 다시 재어 보니 처음 잰 키의 13배였다. 처음 키를 쟀을 때의 식물의 키는 몇 cm였겠나요?</p>",
    "answer": "15/32cm",
    "solution": "<ol><li>18일 동안 자란 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 5\"><span>5</span><span>16</span></span> × 18 = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 45\"><span>45</span><span>8</span></span> (cm)입니다.</li><li>18일 후의 키는 (처음 키) + <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 45\"><span>45</span><span>8</span></span>이고, 이것이 처음 키의 13배이므로 처음 키의 12배가 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 45\"><span>45</span><span>8</span></span>cm입니다.</li><li>처음 키는 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 45\"><span>45</span><span>8</span></span> ÷ 12 = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 45\"><span>45</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 15\"><span>15</span><span>32</span></span> (cm)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e2-example-2-4": {
  "key": "silryeok61U1E2Example24",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아이언맨이 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 5분의 2\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>km의 속도를 내는 수트를 입고 날아가고 있었다. 이 속도로 38분이면 도착할 수 있는 거리였는데 도중에 수트의 엔진 중 하나가 고장 나서 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>km의 속도로 날아갔더니 50분 만에 도착했다고 한다. 수트의 엔진이 고장 난 것은 출발한 지 몇 분 몇 초 후인가요?</p>",
    "answer": "20분 24초 후",
    "solution": "<ol><li>도착할 곳까지의 거리는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 5분의 2\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> × 38 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"281과 5분의 1\"><span>281</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> (km)입니다.</li><li>만약 50분 동안 모두 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>km씩 날았다면 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> × 50 = 220 (km)를 갔을 것입니다.</li><li>실제 거리와의 차는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"281과 5분의 1\"><span>281</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> − 220 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"61과 5분의 1\"><span>61</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> (km)이고, 고장 나기 전에는 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 5분의 2\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = 3 (km)씩 더 갔습니다.</li><li>고장 나기 전에 날아간 시간은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"61과 5분의 1\"><span>61</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> ÷ 3 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"20과 5분의 2\"><span>20</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> (분)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>분은 60 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = 24(초)이므로 엔진이 고장 난 것은 출발한 지 20분 24초 후입니다.</li></ol>"
   },
   {
    "prompt": "<p>아이언맨이 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 3\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>km의 속도를 내는 수트를 입고 날아가고 있었다. 이 속도로 40분이면 도착할 수 있는 거리였는데 도중에 수트의 엔진 중 하나가 고장 나서 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>km의 속도로 날아갔더니 54분 만에 도착했다고 한다. 수트의 엔진이 고장 난 것은 출발한 지 몇 분 몇 초 후인가요?</p>",
    "answer": "22분 30초 후",
    "solution": "<ol><li>도착할 곳까지의 거리는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 3\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> × 40 = 270 (km)입니다.</li><li>만약 54분 동안 모두 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>km씩 날았다면 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> × 54 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"202와 2분의 1\"><span>202</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (km)를 갔을 것입니다.</li><li>실제 거리와의 차는 270 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"202와 2분의 1\"><span>202</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"67과 2분의 1\"><span>67</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (km)이고, 고장 나기 전에는 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 3\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> = 3 (km)씩 더 갔습니다.</li><li>고장 나기 전에 날아간 시간은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"67과 2분의 1\"><span>67</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> ÷ 3 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 2분의 1\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (분)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>분은 60 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 30(초)이므로 엔진이 고장 난 것은 출발한 지 22분 30초 후입니다.</li></ol>"
   },
   {
    "prompt": "<p>아이언맨이 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 4분의 1\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>km의 속도를 내는 수트를 입고 날아가고 있었다. 이 속도로 30분이면 도착할 수 있는 거리였는데 도중에 수트의 엔진 중 하나가 고장 나서 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 4분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>km의 속도로 날아갔더니 36분 만에 도착했다고 한다. 수트의 엔진이 고장 난 것은 출발한 지 몇 분 몇 초 후인가요?</p>",
    "answer": "8분 15초 후",
    "solution": "<ol><li>도착할 곳까지의 거리는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 4분의 1\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> × 30 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"277과 2분의 1\"><span>277</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (km)입니다.</li><li>만약 36분 동안 모두 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 4분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>km씩 날았다면 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 4분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> × 36 = 261 (km)를 갔을 것입니다.</li><li>실제 거리와의 차는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"277과 2분의 1\"><span>277</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> − 261 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"16과 2분의 1\"><span>16</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (km)이고, 고장 나기 전에는 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9와 4분의 1\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 4분의 1\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> = 2 (km)씩 더 갔습니다.</li><li>고장 나기 전에 날아간 시간은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"16과 2분의 1\"><span>16</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 4분의 1\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> (분)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>분은 60 × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = 15(초)이므로 엔진이 고장 난 것은 출발한 지 8분 15초 후입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e2-mission-1": {
  "key": "silryeok61U1E2Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 직사각형에서 가로는 세로보다 3cm 더 짧다고 한다. 이 직사각형의 둘레가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"18과 7분의 4\"><span>18</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span>cm일 때, 넓이는 몇 cm²인가요?</p>",
    "answer": "19 15/49cm²",
    "solution": "<ol><li>(가로) + (세로) = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"18과 7분의 4\"><span>18</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 130\"><span>130</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 65\"><span>65</span><span>7</span></span> (cm)입니다.</li><li>세로가 가로보다 3cm 더 길므로 세로는 (<span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 65\"><span>65</span><span>7</span></span> + 3) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 86\"><span>86</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 43\"><span>43</span><span>7</span></span> (cm)입니다.</li><li>가로는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 43\"><span>43</span><span>7</span></span> − 3 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 22\"><span>22</span><span>7</span></span> (cm)입니다.</li><li>넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 43\"><span>43</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 22\"><span>22</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 946\"><span>946</span><span>49</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"19와 49분의 15\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 15\"><span>15</span><span>49</span></span></span> (cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 직사각형에서 가로는 세로보다 2cm 더 짧다고 한다. 이 직사각형의 둘레가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"14와 5분의 2\"><span>14</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>cm일 때, 넓이는 몇 cm²인가요?</p>",
    "answer": "11 24/25cm²",
    "solution": "<ol><li>(가로) + (세로) = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"14와 5분의 2\"><span>14</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 72\"><span>72</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 36\"><span>36</span><span>5</span></span> (cm)입니다.</li><li>세로가 가로보다 2cm 더 길므로 세로는 (<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 36\"><span>36</span><span>5</span></span> + 2) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 46\"><span>46</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 23\"><span>23</span><span>5</span></span> (cm)입니다.</li><li>가로는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 23\"><span>23</span><span>5</span></span> − 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 13\"><span>13</span><span>5</span></span> (cm)입니다.</li><li>넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 23\"><span>23</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 13\"><span>13</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 299\"><span>299</span><span>25</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"11과 25분의 24\"><span>11</span><span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 24\"><span>24</span><span>25</span></span></span> (cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 직사각형에서 가로는 세로보다 4cm 더 짧다고 한다. 이 직사각형의 둘레가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"20과 3분의 2\"><span>20</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>cm일 때, 넓이는 몇 cm²인가요?</p>",
    "answer": "22 25/36cm²",
    "solution": "<ol><li>(가로) + (세로) = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"20과 3분의 2\"><span>20</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 62\"><span>62</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 31\"><span>31</span><span>3</span></span> (cm)입니다.</li><li>세로가 가로보다 4cm 더 길므로 세로는 (<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 31\"><span>31</span><span>3</span></span> + 4) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 43\"><span>43</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 43\"><span>43</span><span>6</span></span> (cm)입니다.</li><li>가로는 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 43\"><span>43</span><span>6</span></span> − 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 19\"><span>19</span><span>6</span></span> (cm)입니다.</li><li>넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 43\"><span>43</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 19\"><span>19</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 817\"><span>817</span><span>36</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 36분의 25\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 25\"><span>25</span><span>36</span></span></span> (cm²)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e2-mission-2": {
  "key": "silryeok61U1E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>cm인 파란색 색 테이프 5장과 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>cm인 노란색 색 테이프 6장을 똑같은 길이만큼 겹치도록 이어 붙였더니 전체 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"40과 2분의 1\"><span>40</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>cm가 되었다. 겹친 길이는 몇 cm씩인가요?</p>",
    "answer": "47/80cm",
    "solution": "<ol><li>색 테이프는 모두 5 + 6 = 11(장)이므로 겹친 곳은 11 − 1 = 10(군데)입니다.</li><li>색 테이프 길이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span> × 5 + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> × 6 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"26과 8분의 7\"><span>26</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"19와 2분의 1\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"46과 8분의 3\"><span>46</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span> (cm)입니다.</li><li>겹친 길이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"46과 8분의 3\"><span>46</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"40과 2분의 1\"><span>40</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 7\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> (cm)입니다.</li><li>한 군데 겹친 길이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 8분의 7\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> ÷ 10 = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 47\"><span>47</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 47\"><span>47</span><span>80</span></span> (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 6분의 5\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>cm인 빨간색 색 테이프 4장과 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>cm인 초록색 색 테이프 5장을 똑같은 길이만큼 겹치도록 이어 붙였더니 전체 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"29와 2분의 1\"><span>29</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>cm가 되었다. 겹친 길이는 몇 cm씩인가요?</p>",
    "answer": "19/48cm",
    "solution": "<ol><li>색 테이프는 모두 4 + 5 = 9(장)이므로 겹친 곳은 9 − 1 = 8(군데)입니다.</li><li>색 테이프 길이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 6분의 5\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span> × 4 + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> × 5 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"19와 3분의 1\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 3분의 1\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"32와 3분의 2\"><span>32</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> (cm)입니다.</li><li>겹친 길이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"32와 3분의 2\"><span>32</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"29와 2분의 1\"><span>29</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 6분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span></span> (cm)입니다.</li><li>한 군데 겹친 길이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 6분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span></span> ÷ 8 = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 19\"><span>19</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"48분의 19\"><span>19</span><span>48</span></span> (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 1\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>cm인 파란색 색 테이프 3장과 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>cm인 노란색 색 테이프 4장을 똑같은 길이만큼 겹치도록 이어 붙였더니 전체 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"33과 2분의 1\"><span>33</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>cm가 되었다. 겹친 길이는 몇 cm씩인가요?</p>",
    "answer": "19/40cm",
    "solution": "<ol><li>색 테이프는 모두 3 + 4 = 7(장)이므로 겹친 곳은 7 − 1 = 6(군데)입니다.</li><li>색 테이프 길이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 1\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> × 3 + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> × 4 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"18과 4분의 3\"><span>18</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"17과 5분의 3\"><span>17</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"36과 20분의 7\"><span>36</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 7\"><span>7</span><span>20</span></span></span> (cm)입니다.</li><li>겹친 길이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"36과 20분의 7\"><span>36</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 7\"><span>7</span><span>20</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"33과 2분의 1\"><span>33</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 20분의 17\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 17\"><span>17</span><span>20</span></span></span> (cm)입니다.</li><li>한 군데 겹친 길이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 20분의 17\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 17\"><span>17</span><span>20</span></span></span> ÷ 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 57\"><span>57</span><span>20</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 19\"><span>19</span><span>40</span></span> (cm)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e2-mission-5": {
  "key": "silryeok61U1E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림과 같이 크기가 같은 정사각형 2개를 겹쳐 놓았다. 도형 전체의 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"115와 5분의 1\"><span>115</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>cm²이고 정사각형 한 개의 넓이는 겹쳐진 부분의 5배이다. 정사각형의 한 변의 길이를 구하세요.</p><svg viewBox=\"0 0 219 225\" style=\"width:190px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 2개를 겹쳐 놓은 그림\"><defs><clipPath id=\"u13aov0\"><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\"/></clipPath></defs><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" style=\"fill:#8c8c8c;stroke:none\"/><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" clip-path=\"url(#u13aov0)\" style=\"fill:#4a4a4a;stroke:none\"/><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "8cm",
    "solution": "<ol><li>겹쳐진 부분의 넓이를 1이라 하면 정사각형 한 개의 넓이는 5입니다.</li><li>도형 전체의 넓이는 정사각형 2개의 넓이에서 겹쳐진 부분을 한 번 뺀 것이므로 5 + 5 − 1 = 9입니다.</li><li>겹쳐진 부분의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"115와 5분의 1\"><span>115</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> ÷ 9 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 576\"><span>576</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 1\"><span>1</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 64\"><span>64</span><span>5</span></span> (cm²)입니다.</li><li>정사각형 한 개의 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 64\"><span>64</span><span>5</span></span> × 5 = 64 (cm²)입니다.</li><li>8 × 8 = 64이므로 정사각형의 한 변의 길이는 8cm입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 크기가 같은 정사각형 2개를 겹쳐 놓았다. 도형 전체의 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"141과 4분의 3\"><span>141</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>cm²이고 정사각형 한 개의 넓이는 겹쳐진 부분의 4배이다. 정사각형의 한 변의 길이를 구하세요.</p><svg viewBox=\"0 0 219 225\" style=\"width:190px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 2개를 겹쳐 놓은 그림\"><defs><clipPath id=\"u13aov1\"><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\"/></clipPath></defs><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" style=\"fill:#8c8c8c;stroke:none\"/><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" clip-path=\"url(#u13aov1)\" style=\"fill:#4a4a4a;stroke:none\"/><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "9cm",
    "solution": "<ol><li>겹쳐진 부분의 넓이를 1이라 하면 정사각형 한 개의 넓이는 4입니다.</li><li>도형 전체의 넓이는 정사각형 2개의 넓이에서 겹쳐진 부분을 한 번 뺀 것이므로 4 + 4 − 1 = 7입니다.</li><li>겹쳐진 부분의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"141과 4분의 3\"><span>141</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> ÷ 7 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 567\"><span>567</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 81\"><span>81</span><span>4</span></span> (cm²)입니다.</li><li>정사각형 한 개의 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 81\"><span>81</span><span>4</span></span> × 4 = 81 (cm²)입니다.</li><li>9 × 9 = 81이므로 정사각형의 한 변의 길이는 9cm입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 크기가 같은 정사각형 2개를 겹쳐 놓았다. 도형 전체의 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"45와 6분의 5\"><span>45</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>cm²이고 정사각형 한 개의 넓이는 겹쳐진 부분의 6배이다. 정사각형의 한 변의 길이를 구하세요.</p><svg viewBox=\"0 0 219 225\" style=\"width:190px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 2개를 겹쳐 놓은 그림\"><defs><clipPath id=\"u13aov2\"><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\"/></clipPath></defs><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" style=\"fill:#8c8c8c;stroke:none\"/><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" clip-path=\"url(#u13aov2)\" style=\"fill:#4a4a4a;stroke:none\"/><rect x=\"95.0\" y=\"102.5\" width=\"103.8\" height=\"108.8\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><polygon points=\"75.0,21.9 163.8,76.2 109.4,168.8 21.9,112.5\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "5cm",
    "solution": "<ol><li>겹쳐진 부분의 넓이를 1이라 하면 정사각형 한 개의 넓이는 6입니다.</li><li>도형 전체의 넓이는 정사각형 2개의 넓이에서 겹쳐진 부분을 한 번 뺀 것이므로 6 + 6 − 1 = 11입니다.</li><li>겹쳐진 부분의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"45와 6분의 5\"><span>45</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span> ÷ 11 = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 275\"><span>275</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 1\"><span>1</span><span>11</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 25\"><span>25</span><span>6</span></span> (cm²)입니다.</li><li>정사각형 한 개의 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 25\"><span>25</span><span>6</span></span> × 6 = 25 (cm²)입니다.</li><li>5 × 5 = 25이므로 정사각형의 한 변의 길이는 5cm입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u1-e2-mission-6": {
  "key": "silryeok61U1E2Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>물이 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>L씩 나오는 ㉮ 수도와 1분에 3L씩 나오는 ㉯ 수도를 동시에 틀면 물을 가득 채우는 데 27분이 걸리는 빈 물탱크가 있다. 이 물탱크에 두 수도를 모두 틀어 물을 채우다가 중간에 ㉯ 수도가 고장 나서 ㉮ 수도로만 물을 채웠더니 물을 가득 채우는 데 38분이 걸렸다. ㉯ 수도는 튼 지 몇 분 몇 초 만에 고장 난 것인가요?</p>",
    "answer": "18분 45초",
    "solution": "<ol><li>두 수도에서 1분 동안 나오는 물은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> + 3 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 4분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> (L)이므로 물탱크의 들이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 4분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> × 27 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"141과 4분의 3\"><span>141</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> (L)입니다.</li><li>㉮ 수도는 38분 동안 계속 물을 채웠으므로 ㉮ 수도로 채운 물은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> × 38 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"85와 2분의 1\"><span>85</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (L)입니다.</li><li>㉯ 수도로 채운 물은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"141과 4분의 3\"><span>141</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"85와 2분의 1\"><span>85</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"56과 4분의 1\"><span>56</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> (L)입니다.</li><li>㉯ 수도가 물을 채운 시간은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"56과 4분의 1\"><span>56</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> ÷ 3 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"18과 4분의 3\"><span>18</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> (분)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>분은 60 × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = 45(초)이므로 ㉯ 수도는 튼 지 18분 45초 만에 고장 났습니다.</li></ol>"
   },
   {
    "prompt": "<p>물이 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>L씩 나오는 ㉮ 수도와 1분에 2L씩 나오는 ㉯ 수도를 동시에 틀면 물을 가득 채우는 데 24분이 걸리는 빈 물탱크가 있다. 이 물탱크에 두 수도를 모두 틀어 물을 채우다가 중간에 ㉯ 수도가 고장 나서 ㉮ 수도로만 물을 채웠더니 물을 가득 채우는 데 37분이 걸렸다. ㉯ 수도는 튼 지 몇 분 몇 초 만에 고장 난 것인가요?</p>",
    "answer": "14분 15초",
    "solution": "<ol><li>두 수도에서 1분 동안 나오는 물은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> + 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 2분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (L)이므로 물탱크의 들이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 2분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> × 24 = 84 (L)입니다.</li><li>㉮ 수도는 37분 동안 계속 물을 채웠으므로 ㉮ 수도로 채운 물은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> × 37 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"55와 2분의 1\"><span>55</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (L)입니다.</li><li>㉯ 수도로 채운 물은 84 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"55와 2분의 1\"><span>55</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"28과 2분의 1\"><span>28</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (L)입니다.</li><li>㉯ 수도가 물을 채운 시간은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"28과 2분의 1\"><span>28</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"14와 4분의 1\"><span>14</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> (분)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>분은 60 × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = 15(초)이므로 ㉯ 수도는 튼 지 14분 15초 만에 고장 났습니다.</li></ol>"
   },
   {
    "prompt": "<p>물이 1분에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>L씩 나오는 ㉮ 수도와 1분에 4L씩 나오는 ㉯ 수도를 동시에 틀면 물을 가득 채우는 데 32분이 걸리는 빈 물탱크가 있다. 이 물탱크에 두 수도를 모두 틀어 물을 채우다가 중간에 ㉯ 수도가 고장 나서 ㉮ 수도로만 물을 채웠더니 물을 가득 채우는 데 56분이 걸렸다. ㉯ 수도는 튼 지 몇 분 몇 초 만에 고장 난 것인가요?</p>",
    "answer": "21분 30초",
    "solution": "<ol><li>두 수도에서 1분 동안 나오는 물은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> + 4 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 4분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> (L)이므로 물탱크의 들이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 4분의 3\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> × 32 = 184 (L)입니다.</li><li>㉮ 수도는 56분 동안 계속 물을 채웠으므로 ㉮ 수도로 채운 물은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> × 56 = 98 (L)입니다.</li><li>㉯ 수도로 채운 물은 184 − 98 = 86 (L)입니다.</li><li>㉯ 수도가 물을 채운 시간은 86 ÷ 4 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"21과 2분의 1\"><span>21</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> (분)입니다.</li><li><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>분은 60 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 30(초)이므로 ㉯ 수도는 튼 지 21분 30초 만에 고장 났습니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e1-example-1-1": {
  "key": "silryeok61U3E1Example11",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>□ 안에 들어갈 수 있는 소수 한 자리 수는 모두 몇 개인지 구하세요.</p><div class=\"equation\">36.96 ÷ 7 &lt; □ &lt; 89.96 ÷ 13</div>",
    "answer": "16개",
    "solution": "<ol><li>36.96 ÷ 7 = 5.28, 89.96 ÷ 13 = 6.92이므로 5.28 &lt; □ &lt; 6.92입니다.</li><li>이 범위에 있는 소수 한 자리 수는 5.3, 5.4, …, 5.9의 7개와 6.1, 6.2, …, 6.9의 9개입니다.</li><li>6.0은 자연수 6과 같으므로 소수 한 자리 수로 세지 않습니다.</li><li>따라서 모두 16개입니다.</li></ol>"
   },
   {
    "prompt": "<p>□ 안에 들어갈 수 있는 소수 한 자리 수는 모두 몇 개인지 구하세요.</p><div class=\"equation\">29.12 ÷ 8 &lt; □ &lt; 54.36 ÷ 12</div>",
    "answer": "8개",
    "solution": "<ol><li>29.12 ÷ 8 = 3.64, 54.36 ÷ 12 = 4.53이므로 3.64 &lt; □ &lt; 4.53입니다.</li><li>이 범위에 있는 소수 한 자리 수는 3.7, 3.8, 3.9의 3개와 4.1, 4.2, …, 4.5의 5개입니다.</li><li>4.0은 자연수 4와 같으므로 소수 한 자리 수로 세지 않습니다.</li><li>따라서 모두 8개입니다.</li></ol>"
   },
   {
    "prompt": "<p>□ 안에 들어갈 수 있는 소수 한 자리 수는 모두 몇 개인지 구하세요.</p><div class=\"equation\">46.62 ÷ 9 &lt; □ &lt; 101.85 ÷ 15</div>",
    "answer": "15개",
    "solution": "<ol><li>46.62 ÷ 9 = 5.18, 101.85 ÷ 15 = 6.79이므로 5.18 &lt; □ &lt; 6.79입니다.</li><li>이 범위에 있는 소수 한 자리 수는 5.2, 5.3, …, 5.9의 8개와 6.1, 6.2, …, 6.7의 7개입니다.</li><li>6.0은 자연수 6과 같으므로 소수 한 자리 수로 세지 않습니다.</li><li>따라서 모두 15개입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e1-example-1-3": {
  "key": "silryeok61U3E1Example13",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>소수 3.08을 자연수 ㉠으로 나눈 몫이 소수 두 자리 수가 되는 자연수 ㉠은 모두 몇 개인가요? (단, ㉠은 3보다 큰 자연수이다.)</p>",
    "answer": "10개",
    "solution": "<ol><li>3.08 ÷ ㉠의 몫이 소수 두 자리 수이면, 몫에 100을 곱한 308 ÷ ㉠은 나누어떨어지는 자연수가 됩니다. 따라서 ㉠은 308의 약수여야 합니다.</li><li>308은 5의 배수가 아니므로 308 ÷ ㉠의 일의 자리 숫자는 0이 아니고, ㉠이 308의 약수이면 몫은 꼭 소수 두 자리 수가 됩니다.</li><li>308의 약수는 1, 2, 4, 7, 11, 14, 22, 28, 44, 77, 154, 308입니다.</li><li>이 중 3보다 큰 수는 4, 7, 11, 14, 22, 28, 44, 77, 154, 308이므로 모두 10개입니다.</li></ol>"
   },
   {
    "prompt": "<p>소수 5.46을 자연수 ㉠으로 나눈 몫이 소수 두 자리 수가 되는 자연수 ㉠은 모두 몇 개인가요? (단, ㉠은 5보다 큰 자연수이다.)</p>",
    "answer": "13개",
    "solution": "<ol><li>5.46 ÷ ㉠의 몫이 소수 두 자리 수이면, 몫에 100을 곱한 546 ÷ ㉠은 나누어떨어지는 자연수가 됩니다. 따라서 ㉠은 546의 약수여야 합니다.</li><li>546은 5의 배수가 아니므로 546 ÷ ㉠의 일의 자리 숫자는 0이 아니고, ㉠이 546의 약수이면 몫은 꼭 소수 두 자리 수가 됩니다.</li><li>546의 약수는 1, 2, 3, 6, 7, 13, 14, 21, 26, 39, 42, 78, 91, 182, 273, 546입니다.</li><li>이 중 5보다 큰 수는 6, 7, 13, 14, 21, 26, 39, 42, 78, 91, 182, 273, 546이므로 모두 13개입니다.</li></ol>"
   },
   {
    "prompt": "<p>소수 4.62를 자연수 ㉠으로 나눈 몫이 소수 두 자리 수가 되는 자연수 ㉠은 모두 몇 개인가요? (단, ㉠은 2보다 큰 자연수이다.)</p>",
    "answer": "14개",
    "solution": "<ol><li>4.62 ÷ ㉠의 몫이 소수 두 자리 수이면, 몫에 100을 곱한 462 ÷ ㉠은 나누어떨어지는 자연수가 됩니다. 따라서 ㉠은 462의 약수여야 합니다.</li><li>462는 5의 배수가 아니므로 462 ÷ ㉠의 일의 자리 숫자는 0이 아니고, ㉠이 462의 약수이면 몫은 꼭 소수 두 자리 수가 됩니다.</li><li>462의 약수는 1, 2, 3, 6, 7, 11, 14, 21, 22, 33, 42, 66, 77, 154, 231, 462입니다.</li><li>이 중 2보다 큰 수는 3, 6, 7, 11, 14, 21, 22, 33, 42, 66, 77, 154, 231, 462이므로 모두 14개입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e1-mission-1": {
  "key": "silryeok61U3E1Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 각 계산식의 몫이 작은 것부터 차례로 기호를 쓰세요.</p><div class=\"equation\">㉠ 65.4 ÷ 12　　㉡ 57.87 ÷ 9<br>㉢ 43.26 ÷ 14　　㉣ 15.75 ÷ 5</div>",
    "answer": "㉢, ㉣, ㉠, ㉡",
    "solution": "<ol><li>㉠ 65.4 ÷ 12 = 5.45</li><li>㉡ 57.87 ÷ 9 = 6.43</li><li>㉢ 43.26 ÷ 14 = 3.09</li><li>㉣ 15.75 ÷ 5 = 3.15</li><li>몫이 작은 것부터 차례로 쓰면 3.09 &lt; 3.15 &lt; 5.45 &lt; 6.43이므로 ㉢, ㉣, ㉠, ㉡입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 각 계산식의 몫이 작은 것부터 차례로 기호를 쓰세요.</p><div class=\"equation\">㉠ 50.4 ÷ 16　　㉡ 38.43 ÷ 7<br>㉢ 41.6 ÷ 13　　㉣ 92.88 ÷ 18</div>",
    "answer": "㉠, ㉢, ㉣, ㉡",
    "solution": "<ol><li>㉠ 50.4 ÷ 16 = 3.15</li><li>㉡ 38.43 ÷ 7 = 5.49</li><li>㉢ 41.6 ÷ 13 = 3.2</li><li>㉣ 92.88 ÷ 18 = 5.16</li><li>몫이 작은 것부터 차례로 쓰면 3.15 &lt; 3.2 &lt; 5.16 &lt; 5.49이므로 ㉠, ㉢, ㉣, ㉡입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 각 계산식의 몫이 작은 것부터 차례로 기호를 쓰세요.</p><div class=\"equation\">㉠ 29.34 ÷ 6　　㉡ 70.2 ÷ 15<br>㉢ 33.88 ÷ 7　　㉣ 103.5 ÷ 23</div>",
    "answer": "㉣, ㉡, ㉢, ㉠",
    "solution": "<ol><li>㉠ 29.34 ÷ 6 = 4.89</li><li>㉡ 70.2 ÷ 15 = 4.68</li><li>㉢ 33.88 ÷ 7 = 4.84</li><li>㉣ 103.5 ÷ 23 = 4.5</li><li>몫이 작은 것부터 차례로 쓰면 4.5 &lt; 4.68 &lt; 4.84 &lt; 4.89이므로 ㉣, ㉡, ㉢, ㉠입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e1-mission-2": {
  "key": "silryeok61U3E1Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>밑변의 길이가 18cm인 삼각형의 넓이가 52.2cm²일 때, 높이는 몇 cm인가요?</p>",
    "answer": "5.8cm",
    "solution": "<ol><li>(삼각형의 넓이) = (밑변) × (높이) ÷ 2이므로 (높이) = (넓이) × 2 ÷ (밑변)입니다.</li><li>높이는 52.2 × 2 ÷ 18 = 104.4 ÷ 18 = 5.8 (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>밑변의 길이가 16cm인 삼각형의 넓이가 61.6cm²일 때, 높이는 몇 cm인가요?</p>",
    "answer": "7.7cm",
    "solution": "<ol><li>(삼각형의 넓이) = (밑변) × (높이) ÷ 2이므로 (높이) = (넓이) × 2 ÷ (밑변)입니다.</li><li>높이는 61.6 × 2 ÷ 16 = 123.2 ÷ 16 = 7.7 (cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>밑변의 길이가 24cm인 삼각형의 넓이가 56.4cm²일 때, 높이는 몇 cm인가요?</p>",
    "answer": "4.7cm",
    "solution": "<ol><li>(삼각형의 넓이) = (밑변) × (높이) ÷ 2이므로 (높이) = (넓이) × 2 ÷ (밑변)입니다.</li><li>높이는 56.4 × 2 ÷ 24 = 112.8 ÷ 24 = 4.7 (cm)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e1-mission-3": {
  "key": "silryeok61U3E1Mission3",
  "resultContract": "multi-part",
  "answerVisualRequired": true,
  "pool": [
   {
    "prompt": "<p>□ 안에 알맞은 수를 써넣으세요.</p><svg viewBox=\"0 0 185 300\" style=\"width:175px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"소수의 나눗셈 세로셈 빈칸\"><text x=\"96\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"113\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"145\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"30\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><path d=\"M44 47 Q52 62 44 77\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"44\" y1=\"47\" x2=\"172\" y2=\"47\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"70\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"85\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"113\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"145\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"59\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"85\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"52\" y1=\"114\" x2=\"172\" y2=\"114\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"96\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"119\" y=\"121\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"173\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><line x1=\"52\" y1=\"186\" x2=\"172\" y2=\"186\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"145\" y=\"193\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"119\" y=\"225\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><line x1=\"52\" y1=\"258\" x2=\"172\" y2=\"258\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"156\" y=\"285\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text></svg>",
    "answer": "29.04 ÷ 4 = 7.26 (빈칸: 몫 7.26, 나누어지는 수 29.04, 28, 10, 24, 24)",
    "solution": "<ol><li>4 × 7 = 28이므로 첫째 줄의 □□는 28입니다.</li><li>2□ − 28 = 1이므로 2□는 29입니다. 나누어지는 수의 일의 자리 숫자는 9입니다.</li><li>4 × (몫의 소수 첫째 자리 숫자) = 8이므로 몫의 소수 첫째 자리 숫자는 2입니다. 1□ − 8 = 2이므로 1□는 10이고, 나누어지는 수의 소수 첫째 자리 숫자는 0입니다.</li><li>4 × (몫의 소수 둘째 자리 숫자)가 □4이면서 2□와 같아야 하므로 4 × 6 = 24입니다. 몫의 소수 둘째 자리 숫자는 6, 나누어지는 수의 소수 둘째 자리 숫자는 4입니다.</li><li>따라서 나눗셈은 29.04 ÷ 4 = 7.26입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 185 300\" style=\"width:175px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"소수의 나눗셈 세로셈 빈칸 정답\"><text x=\"96\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"113\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><rect x=\"145\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">6</text><text x=\"30\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><path d=\"M44 47 Q52 62 44 77\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"44\" y1=\"47\" x2=\"172\" y2=\"47\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"70\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"85\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">9</text><text x=\"113\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">0</text><rect x=\"145\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"59\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"70\" y=\"101\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><rect x=\"85\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96\" y=\"101\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><line x1=\"52\" y1=\"114\" x2=\"172\" y2=\"114\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"96\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"119\" y=\"121\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">0</text><text x=\"130\" y=\"173\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><line x1=\"52\" y1=\"186\" x2=\"172\" y2=\"186\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"145\" y=\"193\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"119\" y=\"225\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><text x=\"156\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><line x1=\"52\" y1=\"258\" x2=\"172\" y2=\"258\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"156\" y=\"285\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text></svg>"
   },
   {
    "prompt": "<p>□ 안에 알맞은 수를 써넣으세요.</p><svg viewBox=\"0 0 185 300\" style=\"width:175px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"소수의 나눗셈 세로셈 빈칸\"><text x=\"96\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"113\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"145\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"30\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><path d=\"M44 47 Q52 62 44 77\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"44\" y1=\"47\" x2=\"172\" y2=\"47\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"70\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"85\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"113\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"145\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"59\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"85\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"52\" y1=\"114\" x2=\"172\" y2=\"114\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"96\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"119\" y=\"121\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"173\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">9</text><line x1=\"52\" y1=\"186\" x2=\"172\" y2=\"186\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"145\" y=\"193\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"119\" y=\"225\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><line x1=\"52\" y1=\"258\" x2=\"172\" y2=\"258\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"156\" y=\"285\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text></svg>",
    "answer": "22.17 ÷ 3 = 7.39 (빈칸: 몫 7.39, 나누어지는 수 22.17, 21, 11, 27, 27)",
    "solution": "<ol><li>3 × 7 = 21이므로 첫째 줄의 □□는 21입니다.</li><li>2□ − 21 = 1이므로 2□는 22입니다. 나누어지는 수의 일의 자리 숫자는 2입니다.</li><li>3 × (몫의 소수 첫째 자리 숫자) = 9이므로 몫의 소수 첫째 자리 숫자는 3입니다. 1□ − 9 = 2이므로 1□는 11이고, 나누어지는 수의 소수 첫째 자리 숫자는 1입니다.</li><li>3 × (몫의 소수 둘째 자리 숫자)가 □7이면서 2□와 같아야 하므로 3 × 9 = 27입니다. 몫의 소수 둘째 자리 숫자는 9, 나누어지는 수의 소수 둘째 자리 숫자는 7입니다.</li><li>따라서 나눗셈은 22.17 ÷ 3 = 7.39입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 185 300\" style=\"width:175px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"소수의 나눗셈 세로셈 빈칸 정답\"><text x=\"96\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><text x=\"113\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">3</text><rect x=\"145\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">9</text><text x=\"30\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">3</text><path d=\"M44 47 Q52 62 44 77\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"44\" y1=\"47\" x2=\"172\" y2=\"47\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"70\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"85\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><text x=\"113\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><rect x=\"145\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">7</text><rect x=\"59\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"70\" y=\"101\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><rect x=\"85\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96\" y=\"101\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><line x1=\"52\" y1=\"114\" x2=\"172\" y2=\"114\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"96\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"119\" y=\"121\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><text x=\"130\" y=\"173\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">9</text><line x1=\"52\" y1=\"186\" x2=\"172\" y2=\"186\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">2</text><rect x=\"145\" y=\"193\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">7</text><rect x=\"119\" y=\"225\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">2</text><text x=\"156\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">7</text><line x1=\"52\" y1=\"258\" x2=\"172\" y2=\"258\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"156\" y=\"285\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text></svg>"
   },
   {
    "prompt": "<p>□ 안에 알맞은 수를 써넣으세요.</p><svg viewBox=\"0 0 185 300\" style=\"width:175px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"소수의 나눗셈 세로셈 빈칸\"><text x=\"96\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><text x=\"113\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"145\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"30\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><path d=\"M44 47 Q52 62 44 77\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"44\" y1=\"47\" x2=\"172\" y2=\"47\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"70\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><rect x=\"85\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"113\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"145\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"59\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"85\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><line x1=\"52\" y1=\"114\" x2=\"172\" y2=\"114\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"96\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"119\" y=\"121\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"173\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><line x1=\"52\" y1=\"186\" x2=\"172\" y2=\"186\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><rect x=\"145\" y=\"193\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><rect x=\"119\" y=\"225\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><line x1=\"52\" y1=\"258\" x2=\"172\" y2=\"258\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"156\" y=\"285\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text></svg>",
    "answer": "49.14 ÷ 6 = 8.19 (빈칸: 몫 8.19, 나누어지는 수 49.14, 48, 11, 54, 54)",
    "solution": "<ol><li>6 × 8 = 48이므로 첫째 줄의 □□는 48입니다.</li><li>4□ − 48 = 1이므로 4□는 49입니다. 나누어지는 수의 일의 자리 숫자는 9입니다.</li><li>6 × (몫의 소수 첫째 자리 숫자) = 6이므로 몫의 소수 첫째 자리 숫자는 1입니다. 1□ − 6 = 5이므로 1□는 11이고, 나누어지는 수의 소수 첫째 자리 숫자는 1입니다.</li><li>6 × (몫의 소수 둘째 자리 숫자)가 □4이면서 5□와 같아야 하므로 6 × 9 = 54입니다. 몫의 소수 둘째 자리 숫자는 9, 나누어지는 수의 소수 둘째 자리 숫자는 4입니다.</li><li>따라서 나눗셈은 49.14 ÷ 6 = 8.19입니다.</li></ol>",
    "answerVisual": "<svg viewBox=\"0 0 185 300\" style=\"width:175px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"소수의 나눗셈 세로셈 빈칸 정답\"><text x=\"96\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">8</text><text x=\"113\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><rect x=\"145\" y=\"17\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"37\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">9</text><text x=\"30\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><path d=\"M44 47 Q52 62 44 77\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/><line x1=\"44\" y1=\"47\" x2=\"172\" y2=\"47\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"70\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><rect x=\"85\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">9</text><text x=\"113\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">.</text><rect x=\"119\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><rect x=\"145\" y=\"49\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"69\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"59\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"70\" y=\"101\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"85\" y=\"81\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"96\" y=\"101\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">8</text><line x1=\"52\" y1=\"114\" x2=\"172\" y2=\"114\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"96\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">1</text><rect x=\"119\" y=\"121\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"141\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">1</text><text x=\"130\" y=\"173\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">6</text><line x1=\"52\" y1=\"186\" x2=\"172\" y2=\"186\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"130\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">5</text><rect x=\"145\" y=\"193\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"156\" y=\"213\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">4</text><rect x=\"119\" y=\"225\" width=\"22\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/><text x=\"130\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#c62828;font-weight:700\">5</text><text x=\"156\" y=\"245\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">4</text><line x1=\"52\" y1=\"258\" x2=\"172\" y2=\"258\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"156\" y=\"285\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:20px;fill:#222\">0</text></svg>"
   }
  ]
 },
 "6-1s-u3-e1-mission-4": {
  "key": "silryeok61U3E1Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>수 카드 <span class=\"number-card\">2</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">8</span> 중 4장을 한 번씩만 사용하여 나눗셈 식 □□.□ ÷ □를 만들 때 몫이 가장 큰 경우와 몫이 가장 작은 경우의 몫의 차를 구하세요.</p>",
    "answer": "40.7375",
    "solution": "<ol><li>몫이 가장 크려면 나누는 수를 가장 작은 2로 하고, 나누어지는 수를 남은 카드로 가장 크게 만들어야 하므로 87.6 ÷ 2 = 43.8입니다.</li><li>몫이 가장 작으려면 나누는 수를 가장 큰 8으로 하고, 나누어지는 수를 남은 카드로 가장 작게 만들어야 하므로 24.5 ÷ 8 = 3.0625입니다.</li><li>두 몫의 차는 43.8 − 3.0625 = 40.7375입니다.</li></ol>"
   },
   {
    "prompt": "<p>수 카드 <span class=\"number-card\">2</span>, <span class=\"number-card\">3</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">8</span> 중 4장을 한 번씩만 사용하여 나눗셈 식 □□.□ ÷ □를 만들 때 몫이 가장 큰 경우와 몫이 가장 작은 경우의 몫의 차를 구하세요.</p>",
    "answer": "40.875",
    "solution": "<ol><li>몫이 가장 크려면 나누는 수를 가장 작은 2로 하고, 나누어지는 수를 남은 카드로 가장 크게 만들어야 하므로 87.6 ÷ 2 = 43.8입니다.</li><li>몫이 가장 작으려면 나누는 수를 가장 큰 8으로 하고, 나누어지는 수를 남은 카드로 가장 작게 만들어야 하므로 23.4 ÷ 8 = 2.925입니다.</li><li>두 몫의 차는 43.8 − 2.925 = 40.875입니다.</li></ol>"
   },
   {
    "prompt": "<p>수 카드 <span class=\"number-card\">3</span>, <span class=\"number-card\">4</span>, <span class=\"number-card\">5</span>, <span class=\"number-card\">6</span>, <span class=\"number-card\">7</span>, <span class=\"number-card\">8</span> 중 4장을 한 번씩만 사용하여 나눗셈 식 □□.□ ÷ □를 만들 때 몫이 가장 큰 경우와 몫이 가장 작은 경우의 몫의 차를 구하세요.</p>",
    "answer": "24.8875",
    "solution": "<ol><li>몫이 가장 크려면 나누는 수를 가장 작은 3으로 하고, 나누어지는 수를 남은 카드로 가장 크게 만들어야 하므로 87.6 ÷ 3 = 29.2입니다.</li><li>몫이 가장 작으려면 나누는 수를 가장 큰 8으로 하고, 나누어지는 수를 남은 카드로 가장 작게 만들어야 하므로 34.5 ÷ 8 = 4.3125입니다.</li><li>두 몫의 차는 29.2 − 4.3125 = 24.8875입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e1-mission-5": {
  "key": "silryeok61U3E1Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 나눗셈 식에서 ㉠, ㉡, ㉢은 0이 아닌 서로 다른 숫자이다. 이때, 세 자리 수 ㉠㉡㉢은 얼마인가요?</p><div class=\"equation\">㉠.2 ÷ ㉡ = ㉢.2</div>",
    "answer": "761",
    "solution": "<ol><li>㉠.2 ÷ ㉡ = ㉢.2이므로 ㉡ × ㉢.2 = ㉠.2입니다.</li><li>㉡ × ㉢.2의 소수 첫째 자리 숫자가 2가 되려면 ㉡ × 2의 일의 자리 숫자가 2여야 하므로 ㉡은 1 또는 6입니다.</li><li>㉡ = 1이면 ㉠ = ㉢이 되어 서로 다른 숫자라는 조건에 맞지 않습니다.</li><li>㉡ = 6이면 6 × ㉢.2 = 6 × ㉢ + 1.2이므로 ㉠ = 6 × ㉢ + 1입니다. ㉠은 한 자리 숫자이므로 ㉢ = 1, ㉠ = 7입니다.</li><li>확인하면 7.2 ÷ 6 = 1.2이므로 세 자리 수 ㉠㉡㉢은 761입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 나눗셈 식에서 ㉠, ㉡, ㉢은 0이 아닌 서로 다른 숫자이다. 이때, 세 자리 수 ㉠㉡㉢은 얼마인가요?</p><div class=\"equation\">㉠.4 ÷ ㉡ = ㉢.4</div>",
    "answer": "861",
    "solution": "<ol><li>㉠.4 ÷ ㉡ = ㉢.4이므로 ㉡ × ㉢.4 = ㉠.4입니다.</li><li>㉡ × ㉢.4의 소수 첫째 자리 숫자가 4가 되려면 ㉡ × 4의 일의 자리 숫자가 4여야 하므로 ㉡은 1 또는 6입니다.</li><li>㉡ = 1이면 ㉠ = ㉢이 되어 서로 다른 숫자라는 조건에 맞지 않습니다.</li><li>㉡ = 6이면 6 × ㉢.4 = 6 × ㉢ + 2.4이므로 ㉠ = 6 × ㉢ + 2입니다. ㉠은 한 자리 숫자이므로 ㉢ = 1, ㉠ = 8입니다.</li><li>확인하면 8.4 ÷ 6 = 1.4이므로 세 자리 수 ㉠㉡㉢은 861입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 나눗셈 식에서 ㉠, ㉡, ㉢은 0이 아닌 서로 다른 숫자이다. 이때, 세 자리 수 ㉠㉡㉢은 얼마인가요?</p><div class=\"equation\">㉠.2 ÷ ㉡ = ㉢.8</div>",
    "answer": "741",
    "solution": "<ol><li>㉠.2 ÷ ㉡ = ㉢.8이므로 ㉡ × ㉢.8 = ㉠.2입니다.</li><li>㉡ × ㉢.8의 소수 첫째 자리 숫자가 2가 되려면 ㉡ × 8의 일의 자리 숫자가 2여야 하므로 ㉡은 4 또는 9입니다.</li><li>㉡ = 9이면 9 × ㉢.8 = 9 × ㉢ + 7.2이므로 ㉠ = 9 × ㉢ + 7이 되어 ㉢이 1이어도 16이 되므로 한 자리 숫자가 될 수 없습니다.</li><li>㉡ = 4이면 4 × ㉢.8 = 4 × ㉢ + 3.2이므로 ㉠ = 4 × ㉢ + 3입니다. ㉠은 한 자리 숫자이고 ㉢은 0이 아니므로 ㉢ = 1, ㉠ = 7입니다.</li><li>확인하면 7.2 ÷ 4 = 1.8이므로 세 자리 수 ㉠㉡㉢은 741입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e1-mission-6": {
  "key": "silryeok61U3E1Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>그림과 같이 가로가 43.04m인 직사각형 모양의 방에 가로가 0.85m인 책상 20개를 놓으려고 한다. 방의 끝과 책상 사이의 간격과 책상과 책상 사이의 간격은 모두 같도록 놓으려면 책상과 책상 사이의 간격을 몇 m로 해야 하나요?</p><svg viewBox=\"0 0 330 92\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 방에 같은 간격으로 놓인 책상\"><rect x=\"15\" y=\"8\" width=\"300\" height=\"46\" style=\"fill:#f1f1f1;stroke:#222;stroke-width:1.4px\"/><rect x=\"33\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"66\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"99\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"217\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"250\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"283\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><text x=\"165\" y=\"35\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">……</text><line x1=\"15\" y1=\"58\" x2=\"15\" y2=\"80\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"315\" y1=\"58\" x2=\"315\" y2=\"80\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"15\" y1=\"72\" x2=\"128\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"202\" y1=\"72\" x2=\"315\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><path d=\"M15 72 L23 68.5 L23 75.5 Z\" style=\"fill:#222\"/><path d=\"M315 72 L307 68.5 L307 75.5 Z\" style=\"fill:#222\"/><text x=\"165\" y=\"77\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">43.04m</text></svg>",
    "answer": "1.24m",
    "solution": "<ol><li>책상 20개를 한 줄로 놓으면 간격은 책상 사이 19군데와 양쪽 끝 2군데를 합하여 21군데입니다.</li><li>책상 20개의 가로의 합은 0.85 × 20 = 17 (m)입니다.</li><li>간격의 합은 43.04 − 17 = 26.04 (m)입니다.</li><li>따라서 간격 한 군데는 26.04 ÷ 21 = 1.24 (m)로 해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>그림과 같이 가로가 29.36m인 직사각형 모양의 방에 가로가 0.72m인 책상 15개를 놓으려고 한다. 방의 끝과 책상 사이의 간격과 책상과 책상 사이의 간격은 모두 같도록 놓으려면 책상과 책상 사이의 간격을 몇 m로 해야 하나요?</p><svg viewBox=\"0 0 330 92\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 방에 같은 간격으로 놓인 책상\"><rect x=\"15\" y=\"8\" width=\"300\" height=\"46\" style=\"fill:#f1f1f1;stroke:#222;stroke-width:1.4px\"/><rect x=\"33\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"66\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"99\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"217\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"250\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"283\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><text x=\"165\" y=\"35\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">……</text><line x1=\"15\" y1=\"58\" x2=\"15\" y2=\"80\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"315\" y1=\"58\" x2=\"315\" y2=\"80\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"15\" y1=\"72\" x2=\"128\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"202\" y1=\"72\" x2=\"315\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><path d=\"M15 72 L23 68.5 L23 75.5 Z\" style=\"fill:#222\"/><path d=\"M315 72 L307 68.5 L307 75.5 Z\" style=\"fill:#222\"/><text x=\"165\" y=\"77\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">29.36m</text></svg>",
    "answer": "1.16m",
    "solution": "<ol><li>책상 15개를 한 줄로 놓으면 간격은 책상 사이 14군데와 양쪽 끝 2군데를 합하여 16군데입니다.</li><li>책상 15개의 가로의 합은 0.72 × 15 = 10.8 (m)입니다.</li><li>간격의 합은 29.36 − 10.8 = 18.56 (m)입니다.</li><li>따라서 간격 한 군데는 18.56 ÷ 16 = 1.16 (m)로 해야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>그림과 같이 가로가 30.25m인 직사각형 모양의 방에 가로가 0.95m인 책상 12개를 놓으려고 한다. 방의 끝과 책상 사이의 간격과 책상과 책상 사이의 간격은 모두 같도록 놓으려면 책상과 책상 사이의 간격을 몇 m로 해야 하나요?</p><svg viewBox=\"0 0 330 92\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 방에 같은 간격으로 놓인 책상\"><rect x=\"15\" y=\"8\" width=\"300\" height=\"46\" style=\"fill:#f1f1f1;stroke:#222;stroke-width:1.4px\"/><rect x=\"33\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"66\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"99\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"217\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"250\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><rect x=\"283\" y=\"18\" width=\"14\" height=\"26\" style=\"fill:#222;stroke:none\"/><text x=\"165\" y=\"35\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">……</text><line x1=\"15\" y1=\"58\" x2=\"15\" y2=\"80\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"315\" y1=\"58\" x2=\"315\" y2=\"80\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"15\" y1=\"72\" x2=\"128\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"202\" y1=\"72\" x2=\"315\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><path d=\"M15 72 L23 68.5 L23 75.5 Z\" style=\"fill:#222\"/><path d=\"M315 72 L307 68.5 L307 75.5 Z\" style=\"fill:#222\"/><text x=\"165\" y=\"77\" text-anchor=\"middle\" style=\"font-family:inherit;font-size:14px;fill:#222\">30.25m</text></svg>",
    "answer": "1.45m",
    "solution": "<ol><li>책상 12개를 한 줄로 놓으면 간격은 책상 사이 11군데와 양쪽 끝 2군데를 합하여 13군데입니다.</li><li>책상 12개의 가로의 합은 0.95 × 12 = 11.4 (m)입니다.</li><li>간격의 합은 30.25 − 11.4 = 18.85 (m)입니다.</li><li>따라서 간격 한 군데는 18.85 ÷ 13 = 1.45 (m)로 해야 합니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-example-2-1": {
  "key": "silryeok61U3E2Example21",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>일정한 빠르기로 올라가는 엘리베이터로 1층부터 6층까지 멈추지 않고 올라가는데 25.8초가 걸렸다. 이 엘리베이터로 1층부터 8층까지 멈추지 않고 올라가는 데는 몇 초가 걸리겠나요?</p>",
    "answer": "36.12초",
    "solution": "<ol><li>1층부터 6층까지는 6 − 1 = 5(개) 층을 올라가므로 한 층을 올라가는 데 25.8 ÷ 5 = 5.16(초)가 걸립니다.</li><li>1층부터 8층까지는 8 − 1 = 7(개) 층을 올라가므로 5.16 × 7 = 36.12(초)가 걸립니다.</li></ol>"
   },
   {
    "prompt": "<p>일정한 빠르기로 올라가는 엘리베이터로 1층부터 5층까지 멈추지 않고 올라가는데 18.4초가 걸렸다. 이 엘리베이터로 1층부터 10층까지 멈추지 않고 올라가는 데는 몇 초가 걸리겠나요?</p>",
    "answer": "41.4초",
    "solution": "<ol><li>1층부터 5층까지는 5 − 1 = 4(개) 층을 올라가므로 한 층을 올라가는 데 18.4 ÷ 4 = 4.6(초)가 걸립니다.</li><li>1층부터 10층까지는 10 − 1 = 9(개) 층을 올라가므로 4.6 × 9 = 41.4(초)가 걸립니다.</li></ol>"
   },
   {
    "prompt": "<p>일정한 빠르기로 올라가는 엘리베이터로 1층부터 7층까지 멈추지 않고 올라가는데 27.9초가 걸렸다. 이 엘리베이터로 1층부터 11층까지 멈추지 않고 올라가는 데는 몇 초가 걸리겠나요?</p>",
    "answer": "46.5초",
    "solution": "<ol><li>1층부터 7층까지는 7 − 1 = 6(개) 층을 올라가므로 한 층을 올라가는 데 27.9 ÷ 6 = 4.65(초)가 걸립니다.</li><li>1층부터 11층까지는 11 − 1 = 10(개) 층을 올라가므로 4.65 × 10 = 46.5(초)가 걸립니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-29: 6-1 실력 교재 검증 3문항(묶음 u13b). 키는 실력 원문 id(6-1s-…). pool[0]은 원문(황소수학 초등 실력 6-1), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// 그림은 인라인 SVG. 생성·검산: scratchpad poolwork-u13b/build.py, verify.py.
(function (root) {
  "use strict";
  const POOLS = {
 "6-1s-u3-e2-example-2-4": {
  "key": "silryeok61U3E2Example24",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>그림과 같이 점 ㅇ이 점 ㄱ을 출발하여 직사각형의 둘레를 따라 화살표 방향으로 1분에 15cm씩 움직입니다. 사다리꼴 ㄱㄴㅇㄹ의 넓이가 처음으로 직사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되는 때는 점 ㅇ이 점 ㄱ을 출발한 지 몇 분 몇 초일 때인가요?</p><svg viewBox=\"0.0 0.0 340.0 157.0\" style=\"width:100%;max-width:390px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ, 가로 217.8cm, 세로 105.6cm, 변 ㄱㄴ 위의 점 ㅇ과 점 ㄹ을 이은 선분\"><rect x=\"40\" y=\"18\" width=\"220\" height=\"107\" style=\"fill:#cfcfcf;stroke:#222;stroke-width:1.5px\"/><line x1=\"40\" y1=\"84.3\" x2=\"260\" y2=\"18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"40\" cy=\"84.3\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"31\" y1=\"21\" x2=\"31\" y2=\"70.3\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><polygon points=\"31.0,75.3 28.3,69.3 33.7,69.3\" style=\"fill:#222\"/><text x=\"30.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"30.0\" y=\"133.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"268.0\" y=\"133.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"268.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"20.0\" y=\"84.3\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㅇ</text><path d=\"M40 128 Q150.0 151 260 128\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"150.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">217.8cm</text><path d=\"M263 18 Q286 71.5 263 125\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"278.0\" y=\"71.5\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">105.6cm</text></svg>",
    "answer": "14분 18초",
    "solution": "<ol><li>점 ㅇ이 변 ㄱㄴ 위에 있을 때는 사다리꼴이 생기지 않습니다. 점 ㅇ이 변 ㄴㄷ 위에 있을 때 사다리꼴 ㄱㄴㅇㄹ이 생기고, 점 ㅇ이 점 ㄷ 쪽으로 갈수록 넓이가 커지므로 이때 처음으로 조건을 만족합니다.</li><li>직사각형의 넓이는 217.8×105.6=22999.68(cm²)이고, 그 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 17249.76cm²입니다.</li><li>사다리꼴 ㄱㄴㅇㄹ의 넓이는 (217.8+선분 ㄴㅇ)×105.6÷2이므로 217.8+선분 ㄴㅇ=17249.76×2÷105.6=326.7, 선분 ㄴㅇ=108.9cm입니다.</li><li>점 ㅇ이 움직인 거리는 105.6+108.9=214.5(cm)이므로 걸린 시간은 214.5÷15=14.3(분)입니다.</li><li>14.3분은 14분 18초이므로 답은 14분 18초입니다.</li></ol>"
   },
   {
    "prompt": "<p>그림과 같이 점 ㅇ이 점 ㄱ을 출발하여 직사각형의 둘레를 따라 화살표 방향으로 1분에 12cm씩 움직입니다. 사다리꼴 ㄱㄴㅇㄹ의 넓이가 처음으로 직사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>이 되는 때는 점 ㅇ이 점 ㄱ을 출발한 지 몇 분 몇 초일 때인가요?</p><svg viewBox=\"0.0 0.0 326.0 158.0\" style=\"width:100%;max-width:374px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ, 가로 183.6cm, 세로 96.6cm, 변 ㄱㄴ 위의 점 ㅇ과 점 ㄹ을 이은 선분\"><rect x=\"40\" y=\"18\" width=\"206\" height=\"108\" style=\"fill:#cfcfcf;stroke:#222;stroke-width:1.5px\"/><line x1=\"40\" y1=\"85.0\" x2=\"246\" y2=\"18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"40\" cy=\"85.0\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"31\" y1=\"21\" x2=\"31\" y2=\"71.0\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><polygon points=\"31.0,76.0 28.3,70.0 33.7,70.0\" style=\"fill:#222\"/><text x=\"30.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"30.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"254.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"254.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"20.0\" y=\"85.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㅇ</text><path d=\"M40 129 Q143.0 152 246 129\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"143.0\" y=\"141.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">183.6cm</text><path d=\"M249 18 Q272 72.0 249 126\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"264.0\" y=\"72.0\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">96.6cm</text></svg>",
    "answer": "15분 42초",
    "solution": "<ol><li>점 ㅇ이 변 ㄱㄴ 위에 있을 때는 사다리꼴이 생기지 않습니다. 점 ㅇ이 변 ㄴㄷ 위에 있을 때 사다리꼴 ㄱㄴㅇㄹ이 생기고, 점 ㅇ이 점 ㄷ 쪽으로 갈수록 넓이가 커지므로 이때 처음으로 조건을 만족합니다.</li><li>직사각형의 넓이는 183.6×96.6=17735.76(cm²)이고, 그 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 13301.82cm²입니다.</li><li>사다리꼴 ㄱㄴㅇㄹ의 넓이는 (183.6+선분 ㄴㅇ)×96.6÷2이므로 183.6+선분 ㄴㅇ=13301.82×2÷96.6=275.4, 선분 ㄴㅇ=91.8cm입니다.</li><li>점 ㅇ이 움직인 거리는 96.6+91.8=188.4(cm)이므로 걸린 시간은 188.4÷12=15.7(분)입니다.</li><li>15.7분은 15분 42초이므로 답은 15분 42초입니다.</li></ol>"
   },
   {
    "prompt": "<p>그림과 같이 점 ㅇ이 점 ㄱ을 출발하여 직사각형의 둘레를 따라 화살표 방향으로 1분에 14cm씩 움직입니다. 사다리꼴 ㄱㄴㅇㄹ의 넓이가 처음으로 직사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>이 되는 때는 점 ㅇ이 점 ㄱ을 출발한 지 몇 분 몇 초일 때인가요?</p><svg viewBox=\"0.0 0.0 342.0 158.0\" style=\"width:100%;max-width:393px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ, 가로 230.4cm, 세로 112.5cm, 변 ㄱㄴ 위의 점 ㅇ과 점 ㄹ을 이은 선분\"><rect x=\"40\" y=\"18\" width=\"222\" height=\"108\" style=\"fill:#cfcfcf;stroke:#222;stroke-width:1.5px\"/><line x1=\"40\" y1=\"85.0\" x2=\"262\" y2=\"18\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><circle cx=\"40\" cy=\"85.0\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"31\" y1=\"21\" x2=\"31\" y2=\"71.0\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><polygon points=\"31.0,76.0 28.3,70.0 33.7,70.0\" style=\"fill:#222\"/><text x=\"30.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄱ</text><text x=\"30.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄴ</text><text x=\"270.0\" y=\"134.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄷ</text><text x=\"270.0\" y=\"10.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㄹ</text><text x=\"20.0\" y=\"85.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">ㅇ</text><path d=\"M40 129 Q151.0 152 262 129\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"151.0\" y=\"141.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">230.4cm</text><path d=\"M265 18 Q288 72.0 265 126\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><text x=\"280.0\" y=\"72.0\" text-anchor=\"start\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222;paint-order:stroke;stroke:#fff;stroke-width:5px\">112.5cm</text></svg>",
    "answer": "12분 9초",
    "solution": "<ol><li>점 ㅇ이 변 ㄱㄴ 위에 있을 때는 사다리꼴이 생기지 않습니다. 점 ㅇ이 변 ㄴㄷ 위에 있을 때 사다리꼴 ㄱㄴㅇㄹ이 생기고, 점 ㅇ이 점 ㄷ 쪽으로 갈수록 넓이가 커지므로 이때 처음으로 조건을 만족합니다.</li><li>직사각형의 넓이는 230.4×112.5=25920(cm²)이고, 그 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>은 16200cm²입니다.</li><li>사다리꼴 ㄱㄴㅇㄹ의 넓이는 (230.4+선분 ㄴㅇ)×112.5÷2이므로 230.4+선분 ㄴㅇ=16200×2÷112.5=288, 선분 ㄴㅇ=57.6cm입니다.</li><li>점 ㅇ이 움직인 거리는 112.5+57.6=170.1(cm)이므로 걸린 시간은 170.1÷14=12.15(분)입니다.</li><li>12.15분은 12분 9초이므로 답은 12분 9초입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-1": {
  "key": "silryeok61U3E2Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>들이가 1.7532L인 병에 가득 채워진 포도 주스를 들이가 150mL인 작은 병에 옮겨 담으려면 작은 병은 적어도 몇 개가 필요한가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>1.7532L=1753.2mL입니다.</li><li>1753.2÷150=11.688이므로 작은 병 11개에 가득 담고도 포도 주스가 남습니다.</li><li>남은 포도 주스도 담아야 하므로 작은 병은 적어도 12개가 필요합니다.</li></ol>"
   },
   {
    "prompt": "<p>들이가 2.4135L인 병에 가득 채워진 사과 주스를 들이가 180mL인 작은 병에 옮겨 담으려면 작은 병은 적어도 몇 개가 필요한가요?</p>",
    "answer": "14개",
    "solution": "<ol><li>2.4135L=2413.5mL입니다.</li><li>2413.5÷180=13.40833333333333333333333333이므로 작은 병 13개에 가득 담고도 사과 주스가 남습니다.</li><li>남은 사과 주스도 담아야 하므로 작은 병은 적어도 14개가 필요합니다.</li></ol>"
   },
   {
    "prompt": "<p>들이가 1.3896L인 병에 가득 채워진 우유를 들이가 125mL인 작은 병에 옮겨 담으려면 작은 병은 적어도 몇 개가 필요한가요?</p>",
    "answer": "12개",
    "solution": "<ol><li>1.3896L=1389.6mL입니다.</li><li>1389.6÷125=11.1168이므로 작은 병 11개에 가득 담고도 우유가 남습니다.</li><li>남은 우유도 담아야 하므로 작은 병은 적어도 12개가 필요합니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-2": {
  "key": "silryeok61U3E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 도형은 크기가 같은 정사각형 8개를 겹쳐 놓은 것입니다. 도형의 둘레가 141.6cm일 때, 도형의 넓이는 몇 cm²인가요? (단, 정사각형 2개가 겹쳐진 부분의 넓이는 모두 같습니다.)</p><svg viewBox=\"0.0 0.0 216.0 148.0\" style=\"width:100%;max-width:230px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 8개를 비스듬히 겹쳐 놓은 도형, 그중 2개는 점선\"><polygon points=\"40.0,40.0 74.0,74.0 108.0,40.0 74.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"108.0,40.0 142.0,74.0 176.0,40.0 142.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"6.0,74.0 40.0,108.0 74.0,74.0 40.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"142.0,74.0 176.0,108.0 210.0,74.0 176.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"74.0,74.0 108.0,108.0 142.0,74.0 108.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><line x1=\"40.0\" y1=\"74.0\" x2=\"48.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"82.5\" x2=\"57.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"91.0\" x2=\"65.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"65.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"65.5\" x2=\"91.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"57.0\" x2=\"82.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"82.5\" y1=\"48.5\" x2=\"74.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"40.0\" x2=\"65.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"65.5\" y1=\"48.5\" x2=\"57.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"57.0\" x2=\"48.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"65.5\" x2=\"40.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"150.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"150.5\" y1=\"99.5\" x2=\"159.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"159.0\" y1=\"91.0\" x2=\"167.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"82.5\" x2=\"176.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"176.0\" y1=\"74.0\" x2=\"167.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"65.5\" x2=\"159.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"159.0\" y1=\"57.0\" x2=\"150.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"150.5\" y1=\"48.5\" x2=\"142.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"142.0\" y1=\"40.0\" x2=\"133.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"133.5\" y1=\"48.5\" x2=\"125.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"57.0\" x2=\"116.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"65.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"116.5\" x2=\"91.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"125.0\" x2=\"99.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"99.5\" y1=\"133.5\" x2=\"108.0\" y2=\"142.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"108.0\" y1=\"142.0\" x2=\"116.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"116.5\" y1=\"133.5\" x2=\"125.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"125.0\" x2=\"133.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"116.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/></svg>",
    "answer": "870.25cm²",
    "solution": "<ol><li>정사각형 2개가 겹쳐진 부분은 한 변이 정사각형 한 변의 절반인 작은 정사각형입니다. 따라서 정사각형 1개는 이 작은 정사각형 4개로 나눌 수 있습니다.</li><li>도형 전체를 작은 정사각형으로 나누어 세면 작은 정사각형 25개로 이루어져 있고, 도형의 둘레는 작은 정사각형의 변 24개의 길이와 같습니다.</li><li>작은 정사각형의 한 변은 141.6÷24=5.9(cm)입니다.</li><li>도형의 넓이는 5.9×5.9×25=870.25(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 도형은 크기가 같은 정사각형 8개를 겹쳐 놓은 것입니다. 도형의 둘레가 103.2cm일 때, 도형의 넓이는 몇 cm²인가요? (단, 정사각형 2개가 겹쳐진 부분의 넓이는 모두 같습니다.)</p><svg viewBox=\"0.0 0.0 216.0 148.0\" style=\"width:100%;max-width:230px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 8개를 비스듬히 겹쳐 놓은 도형, 그중 2개는 점선\"><polygon points=\"40.0,40.0 74.0,74.0 108.0,40.0 74.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"108.0,40.0 142.0,74.0 176.0,40.0 142.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"6.0,74.0 40.0,108.0 74.0,74.0 40.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"142.0,74.0 176.0,108.0 210.0,74.0 176.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"74.0,74.0 108.0,108.0 142.0,74.0 108.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><line x1=\"40.0\" y1=\"74.0\" x2=\"48.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"82.5\" x2=\"57.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"91.0\" x2=\"65.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"65.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"65.5\" x2=\"91.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"57.0\" x2=\"82.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"82.5\" y1=\"48.5\" x2=\"74.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"40.0\" x2=\"65.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"65.5\" y1=\"48.5\" x2=\"57.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"57.0\" x2=\"48.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"65.5\" x2=\"40.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"150.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"150.5\" y1=\"99.5\" x2=\"159.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"159.0\" y1=\"91.0\" x2=\"167.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"82.5\" x2=\"176.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"176.0\" y1=\"74.0\" x2=\"167.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"65.5\" x2=\"159.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"159.0\" y1=\"57.0\" x2=\"150.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"150.5\" y1=\"48.5\" x2=\"142.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"142.0\" y1=\"40.0\" x2=\"133.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"133.5\" y1=\"48.5\" x2=\"125.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"57.0\" x2=\"116.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"65.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"116.5\" x2=\"91.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"125.0\" x2=\"99.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"99.5\" y1=\"133.5\" x2=\"108.0\" y2=\"142.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"108.0\" y1=\"142.0\" x2=\"116.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"116.5\" y1=\"133.5\" x2=\"125.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"125.0\" x2=\"133.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"116.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/></svg>",
    "answer": "462.25cm²",
    "solution": "<ol><li>정사각형 2개가 겹쳐진 부분은 한 변이 정사각형 한 변의 절반인 작은 정사각형입니다. 따라서 정사각형 1개는 이 작은 정사각형 4개로 나눌 수 있습니다.</li><li>도형 전체를 작은 정사각형으로 나누어 세면 작은 정사각형 25개로 이루어져 있고, 도형의 둘레는 작은 정사각형의 변 24개의 길이와 같습니다.</li><li>작은 정사각형의 한 변은 103.2÷24=4.3(cm)입니다.</li><li>도형의 넓이는 4.3×4.3×25=462.25(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 도형은 크기가 같은 정사각형 8개를 겹쳐 놓은 것입니다. 도형의 둘레가 153.6cm일 때, 도형의 넓이는 몇 cm²인가요? (단, 정사각형 2개가 겹쳐진 부분의 넓이는 모두 같습니다.)</p><svg viewBox=\"0.0 0.0 216.0 148.0\" style=\"width:100%;max-width:230px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"크기가 같은 정사각형 8개를 비스듬히 겹쳐 놓은 도형, 그중 2개는 점선\"><polygon points=\"40.0,40.0 74.0,74.0 108.0,40.0 74.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"108.0,40.0 142.0,74.0 176.0,40.0 142.0,6.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"6.0,74.0 40.0,108.0 74.0,74.0 40.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"142.0,74.0 176.0,108.0 210.0,74.0 176.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><polygon points=\"74.0,74.0 108.0,108.0 142.0,74.0 108.0,40.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linejoin:miter\"/><line x1=\"40.0\" y1=\"74.0\" x2=\"48.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"82.5\" x2=\"57.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"91.0\" x2=\"65.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"65.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"65.5\" x2=\"91.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"57.0\" x2=\"82.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"82.5\" y1=\"48.5\" x2=\"74.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"40.0\" x2=\"65.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"65.5\" y1=\"48.5\" x2=\"57.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"57.0\" y1=\"57.0\" x2=\"48.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"48.5\" y1=\"65.5\" x2=\"40.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"150.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"150.5\" y1=\"99.5\" x2=\"159.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"159.0\" y1=\"91.0\" x2=\"167.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"82.5\" x2=\"176.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"176.0\" y1=\"74.0\" x2=\"167.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"167.5\" y1=\"65.5\" x2=\"159.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"159.0\" y1=\"57.0\" x2=\"150.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"150.5\" y1=\"48.5\" x2=\"142.0\" y2=\"40.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"142.0\" y1=\"40.0\" x2=\"133.5\" y2=\"48.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"133.5\" y1=\"48.5\" x2=\"125.0\" y2=\"57.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"125.0\" y1=\"57.0\" x2=\"116.5\" y2=\"65.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"65.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"74.0\" y1=\"108.0\" x2=\"82.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"116.5\" x2=\"91.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"91.0\" y1=\"125.0\" x2=\"99.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"99.5\" y1=\"133.5\" x2=\"108.0\" y2=\"142.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"108.0\" y1=\"142.0\" x2=\"116.5\" y2=\"133.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"116.5\" y1=\"133.5\" x2=\"125.0\" y2=\"125.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"125.0\" x2=\"133.5\" y2=\"116.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"116.5\" x2=\"142.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"142.0\" y1=\"108.0\" x2=\"133.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"133.5\" y1=\"99.5\" x2=\"125.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"125.0\" y1=\"91.0\" x2=\"116.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"116.5\" y1=\"82.5\" x2=\"108.0\" y2=\"74.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"108.0\" y1=\"74.0\" x2=\"99.5\" y2=\"82.5\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"99.5\" y1=\"82.5\" x2=\"91.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2\"/><line x1=\"91.0\" y1=\"91.0\" x2=\"82.5\" y2=\"99.5\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/><line x1=\"82.5\" y1=\"99.5\" x2=\"74.0\" y2=\"108.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:square\"/></svg>",
    "answer": "1024cm²",
    "solution": "<ol><li>정사각형 2개가 겹쳐진 부분은 한 변이 정사각형 한 변의 절반인 작은 정사각형입니다. 따라서 정사각형 1개는 이 작은 정사각형 4개로 나눌 수 있습니다.</li><li>도형 전체를 작은 정사각형으로 나누어 세면 작은 정사각형 25개로 이루어져 있고, 도형의 둘레는 작은 정사각형의 변 24개의 길이와 같습니다.</li><li>작은 정사각형의 한 변은 153.6÷24=6.4(cm)입니다.</li><li>도형의 넓이는 6.4×6.4×25=1024(cm²)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-4": {
  "key": "silryeok61U3E2Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>휘발유 4L로 88km를 달릴 수 있는 자동차가 있습니다. 휘발유 1L의 값이 1600원일 때 이 자동차로 331.1km를 달리는 데 필요한 휘발유의 값은 얼마인지 구하세요.</p>",
    "answer": "24080원",
    "solution": "<ol><li>휘발유 1L로 88÷4=22(km)를 달릴 수 있습니다.</li><li>331.1km를 달리는 데 필요한 휘발유는 331.1÷22=15.05(L)입니다.</li><li>휘발유의 값은 15.05×1600=24080(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>휘발유 3L로 54km를 달릴 수 있는 자동차가 있습니다. 휘발유 1L의 값이 1800원일 때 이 자동차로 311.4km를 달리는 데 필요한 휘발유의 값은 얼마인지 구하세요.</p>",
    "answer": "31140원",
    "solution": "<ol><li>휘발유 1L로 54÷3=18(km)를 달릴 수 있습니다.</li><li>311.4km를 달리는 데 필요한 휘발유는 311.4÷18=17.3(L)입니다.</li><li>휘발유의 값은 17.3×1800=31140(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>휘발유 6L로 93km를 달릴 수 있는 자동차가 있습니다. 휘발유 1L의 값이 1700원일 때 이 자동차로 395.25km를 달리는 데 필요한 휘발유의 값은 얼마인지 구하세요.</p>",
    "answer": "43350원",
    "solution": "<ol><li>휘발유 1L로 93÷6=15.5(km)를 달릴 수 있습니다.</li><li>395.25km를 달리는 데 필요한 휘발유는 395.25÷15.5=25.5(L)입니다.</li><li>휘발유의 값은 25.5×1700=43350(원)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e2-mission-5": {
  "key": "silryeok61U3E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 소수 두 자리 수를 7로 나눈 몫을 반올림하여 소수 둘째 자리까지 나타내었더니 0.73이 되었습니다. 어떤 소수 두 자리 수 중에서 가장 작은 수와 가장 큰 수의 차이를 구하세요.</p>",
    "answer": "0.06",
    "solution": "<ol><li>반올림하여 소수 둘째 자리까지 나타낸 몫이 0.73이므로 몫은 0.725 이상 0.735 미만입니다.</li><li>어떤 수는 0.725×7=5.075 이상 0.735×7=5.145 미만입니다.</li><li>이 범위의 소수 두 자리 수 중 가장 작은 수는 5.08, 가장 큰 수는 5.14입니다.</li><li>차이는 5.14-5.08=0.06입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 소수 두 자리 수를 9로 나눈 몫을 반올림하여 소수 둘째 자리까지 나타내었더니 0.57이 되었습니다. 어떤 소수 두 자리 수 중에서 가장 작은 수와 가장 큰 수의 차이를 구하세요.</p>",
    "answer": "0.08",
    "solution": "<ol><li>반올림하여 소수 둘째 자리까지 나타낸 몫이 0.57이므로 몫은 0.565 이상 0.575 미만입니다.</li><li>어떤 수는 0.565×9=5.085 이상 0.575×9=5.175 미만입니다.</li><li>이 범위의 소수 두 자리 수 중 가장 작은 수는 5.09, 가장 큰 수는 5.17입니다.</li><li>차이는 5.17-5.09=0.08입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 소수 두 자리 수를 8로 나눈 몫을 반올림하여 소수 둘째 자리까지 나타내었더니 0.46이 되었습니다. 어떤 소수 두 자리 수 중에서 가장 작은 수와 가장 큰 수의 차이를 구하세요.</p>",
    "answer": "0.07",
    "solution": "<ol><li>반올림하여 소수 둘째 자리까지 나타낸 몫이 0.46이므로 몫은 0.455 이상 0.465 미만입니다.</li><li>어떤 수는 0.455×8=3.64 이상 0.465×8=3.72 미만입니다.</li><li>이 범위의 소수 두 자리 수 중 가장 작은 수는 3.64, 가장 큰 수는 3.71입니다.</li><li>차이는 3.71-3.64=0.07입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-example-3-2": {
  "key": "silryeok61U3E3Example32",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 자연수를 9로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 5가 되었습니다. 또, 7로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 6이 되었습니다. 이 조건을 만족하는 자연수는 모두 몇 개인가요?</p>",
    "answer": "5개",
    "solution": "<ol><li>9로 나눈 몫이 반올림하여 5가 되려면 몫은 4.5 이상 5.5 미만이므로 어떤 수는 40.5 이상 49.5 미만입니다.</li><li>7로 나눈 몫이 반올림하여 6이 되려면 몫은 5.5 이상 6.5 미만이므로 어떤 수는 38.5 이상 45.5 미만입니다.</li><li>두 범위에 모두 들어가는 자연수는 41부터 45까지이므로 모두 5개입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 8로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 6이 되었습니다. 또, 6로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 8이 되었습니다. 이 조건을 만족하는 자연수는 모두 몇 개인가요?</p>",
    "answer": "6개",
    "solution": "<ol><li>8로 나눈 몫이 반올림하여 6이 되려면 몫은 5.5 이상 6.5 미만이므로 어떤 수는 44 이상 52 미만입니다.</li><li>6로 나눈 몫이 반올림하여 8이 되려면 몫은 7.5 이상 8.5 미만이므로 어떤 수는 45 이상 51 미만입니다.</li><li>두 범위에 모두 들어가는 자연수는 45부터 50까지이므로 모두 6개입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 7로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 9가 되었습니다. 또, 9로 나누어 그 몫을 반올림하여 일의 자리까지 나타내었더니 7이 되었습니다. 이 조건을 만족하는 자연수는 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li>7로 나눈 몫이 반올림하여 9가 되려면 몫은 8.5 이상 9.5 미만이므로 어떤 수는 59.5 이상 66.5 미만입니다.</li><li>9로 나눈 몫이 반올림하여 7이 되려면 몫은 6.5 이상 7.5 미만이므로 어떤 수는 58.5 이상 67.5 미만입니다.</li><li>두 범위에 모두 들어가는 자연수는 60부터 66까지이므로 모두 7개입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-5": {
  "key": "silryeok61U3E3Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 자연수를 9로 나눈 몫을 반올림하여 일의 자리까지 나타내면 15가 되고 7로 나눈 몫을 반올림하여 일의 자리까지 나타내면 19가 됩니다. 이와 같은 자연수들을 모두 더한 값을 구하세요.</p>",
    "answer": "801",
    "solution": "<ol><li>9로 나눈 몫이 반올림하여 15가 되려면 몫은 14.5 이상 15.5 미만이므로 어떤 수는 130.5 이상 139.5 미만입니다.</li><li>7로 나눈 몫이 반올림하여 19가 되려면 몫은 18.5 이상 19.5 미만이므로 어떤 수는 129.5 이상 136.5 미만입니다.</li><li>조건을 만족하는 자연수는 131부터 136까지이므로 모두 더하면 131+132+133+134+135+136=801입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 8로 나눈 몫을 반올림하여 일의 자리까지 나타내면 12가 되고 6로 나눈 몫을 반올림하여 일의 자리까지 나타내면 16이 됩니다. 이와 같은 자연수들을 모두 더한 값을 구하세요.</p>",
    "answer": "573",
    "solution": "<ol><li>8로 나눈 몫이 반올림하여 12가 되려면 몫은 11.5 이상 12.5 미만이므로 어떤 수는 92 이상 100 미만입니다.</li><li>6로 나눈 몫이 반올림하여 16이 되려면 몫은 15.5 이상 16.5 미만이므로 어떤 수는 93 이상 99 미만입니다.</li><li>조건을 만족하는 자연수는 93부터 98까지이므로 모두 더하면 93+94+95+96+97+98=573입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 자연수를 7로 나눈 몫을 반올림하여 일의 자리까지 나타내면 13이 되고 5로 나눈 몫을 반올림하여 일의 자리까지 나타내면 18이 됩니다. 이와 같은 자연수들을 모두 더한 값을 구하세요.</p>",
    "answer": "450",
    "solution": "<ol><li>7로 나눈 몫이 반올림하여 13이 되려면 몫은 12.5 이상 13.5 미만이므로 어떤 수는 87.5 이상 94.5 미만입니다.</li><li>5로 나눈 몫이 반올림하여 18이 되려면 몫은 17.5 이상 18.5 미만이므로 어떤 수는 87.5 이상 92.5 미만입니다.</li><li>조건을 만족하는 자연수는 88부터 92까지이므로 모두 더하면 88+89+90+91+92=450입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-example-3-3": {
  "key": "silryeok61U3E3Example33",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>윤건이는 어떤 자연수를 7로 나눈 몫을 버림하여 소수 둘째 자리까지 나타내는 문제를 풀었는데 소수 둘째 자리의 숫자를 잘못 구하여 답이 13.51로 나왔습니다. 윤건이가 푼 문제의 바른 답은 무엇이었을까요?</p>",
    "answer": "13.57",
    "solution": "<ol><li>소수 둘째 자리의 숫자만 잘못 구했으므로 몫은 13.5 이상 13.6 미만입니다.</li><li>어떤 자연수는 13.5×7=94.5 이상 13.6×7=95.2 미만이므로 95입니다.</li><li>95÷7=13.5714…이므로 버림하여 소수 둘째 자리까지 나타내면 13.57입니다.</li></ol>"
   },
   {
    "prompt": "<p>지민이는 어떤 자연수를 9로 나눈 몫을 버림하여 소수 둘째 자리까지 나타내는 문제를 풀었는데 소수 둘째 자리의 숫자를 잘못 구하여 답이 24.36으로 나왔습니다. 지민이가 푼 문제의 바른 답은 무엇이었을까요?</p>",
    "answer": "24.33",
    "solution": "<ol><li>소수 둘째 자리의 숫자만 잘못 구했으므로 몫은 24.3 이상 24.4 미만입니다.</li><li>어떤 자연수는 24.3×9=218.7 이상 24.4×9=219.6 미만이므로 219입니다.</li><li>219÷9=24.3333…이므로 버림하여 소수 둘째 자리까지 나타내면 24.33입니다.</li></ol>"
   },
   {
    "prompt": "<p>서준이는 어떤 자연수를 8로 나눈 몫을 버림하여 소수 둘째 자리까지 나타내는 문제를 풀었는데 소수 둘째 자리의 숫자를 잘못 구하여 답이 17.28로 나왔습니다. 서준이가 푼 문제의 바른 답은 무엇이었을까요?</p>",
    "answer": "17.25",
    "solution": "<ol><li>소수 둘째 자리의 숫자만 잘못 구했으므로 몫은 17.2 이상 17.3 미만입니다.</li><li>어떤 자연수는 17.2×8=137.6 이상 17.3×8=138.4 미만이므로 138입니다.</li><li>138÷8=17.25…이므로 버림하여 소수 둘째 자리까지 나타내면 17.25입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-example-3-4": {
  "key": "silryeok61U3E3Example34",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>분자와 분모의 합이 49인 기약분수 중에서 소수로 나타내었을 때 소수 한 자리 수가 되는 분수를 구하여 소수로 나타내세요.</p>",
    "answer": "47/2=23.5, 44/5=8.8, 39/10=3.9",
    "solution": "<ol><li>기약분수를 소수로 나타내었을 때 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 분모가 10의 약수 중 1이 아닌 2, 5, 10이어야 합니다.</li><li>분모가 2, 5, 10일 때 분자는 각각 47, 44, 39이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 47\"><span>47</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 44\"><span>44</span><span>5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 39\"><span>39</span><span>10</span></span>은 모두 기약분수입니다.</li><li>소수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 47\"><span>47</span><span>2</span></span>=23.5, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 44\"><span>44</span><span>5</span></span>=8.8, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 39\"><span>39</span><span>10</span></span>=3.9입니다.</li></ol>"
   },
   {
    "prompt": "<p>분자와 분모의 합이 37인 기약분수 중에서 소수로 나타내었을 때 소수 한 자리 수가 되는 분수를 구하여 소수로 나타내세요.</p>",
    "answer": "35/2=17.5, 32/5=6.4, 27/10=2.7",
    "solution": "<ol><li>기약분수를 소수로 나타내었을 때 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 분모가 10의 약수 중 1이 아닌 2, 5, 10이어야 합니다.</li><li>분모가 2, 5, 10일 때 분자는 각각 35, 32, 27이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 35\"><span>35</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 32\"><span>32</span><span>5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 27\"><span>27</span><span>10</span></span>은 모두 기약분수입니다.</li><li>소수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 35\"><span>35</span><span>2</span></span>=17.5, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 32\"><span>32</span><span>5</span></span>=6.4, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 27\"><span>27</span><span>10</span></span>=2.7입니다.</li></ol>"
   },
   {
    "prompt": "<p>분자와 분모의 합이 51인 기약분수 중에서 소수로 나타내었을 때 소수 한 자리 수가 되는 분수를 구하여 소수로 나타내세요.</p>",
    "answer": "49/2=24.5, 46/5=9.2, 41/10=4.1",
    "solution": "<ol><li>기약분수를 소수로 나타내었을 때 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 분모가 10의 약수 중 1이 아닌 2, 5, 10이어야 합니다.</li><li>분모가 2, 5, 10일 때 분자는 각각 49, 46, 41이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 49\"><span>49</span><span>2</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 46\"><span>46</span><span>5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 41\"><span>41</span><span>10</span></span>은 모두 기약분수입니다.</li><li>소수로 나타내면 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 49\"><span>49</span><span>2</span></span>=24.5, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 46\"><span>46</span><span>5</span></span>=9.2, <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 41\"><span>41</span><span>10</span></span>=4.1입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-1": {
  "key": "silryeok61U3E3Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "answerAssumption": "3.20처럼 소수 둘째 자리 숫자가 0인 수는 소수 한 자리 수(3.2)로 보아 소수 두 자리 수로 세지 않는다.",
  "pool": [
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 2\"><span>2</span><span>13</span></span></span>와 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 5\"><span>5</span><span>13</span></span></span> 사이에 있는 소수 두 자리 수는 모두 몇 개인가요?</p>",
    "answer": "21개",
    "solution": "<ol><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 2\"><span>2</span><span>13</span></span></span>=3.1538…, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 13분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"13분의 5\"><span>5</span><span>13</span></span></span>=3.3846…입니다.</li><li>두 수 사이에 있는 수 중 소수 둘째 자리까지 나타낸 수는 3.16부터 3.38까지 23개입니다.</li><li>이 중 3.20, 3.30은 소수 한 자리 수 3.2, 3.3과 같으므로 소수 두 자리 수가 아닙니다.</li><li>따라서 소수 두 자리 수는 23-2=21(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span></span>과 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 6\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span></span> 사이에 있는 소수 두 자리 수는 모두 몇 개인가요?</p>",
    "answer": "24개",
    "solution": "<ol><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span></span>=4.2727…, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 11분의 6\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span></span>=4.5454…입니다.</li><li>두 수 사이에 있는 수 중 소수 둘째 자리까지 나타낸 수는 4.28부터 4.54까지 27개입니다.</li><li>이 중 4.30, 4.40, 4.50은 소수 한 자리 수 4.3, 4.4, 4.5와 같으므로 소수 두 자리 수가 아닙니다.</li><li>따라서 소수 두 자리 수는 27-3=24(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span>과 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span> 사이에 있는 소수 두 자리 수는 모두 몇 개인가요?</p>",
    "answer": "25개",
    "solution": "<ol><li><span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span>=2.1428…, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span>=2.4285…입니다.</li><li>두 수 사이에 있는 수 중 소수 둘째 자리까지 나타낸 수는 2.15부터 2.42까지 28개입니다.</li><li>이 중 2.20, 2.30, 2.40은 소수 한 자리 수 2.2, 2.3, 2.4와 같으므로 소수 두 자리 수가 아닙니다.</li><li>따라서 소수 두 자리 수는 28-3=25(개)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-2": {
  "key": "silryeok61U3E3Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래의 두 조건을 만족하는 자연수 ㉠, ㉡에 대하여 ㉠÷㉡의 몫을 반올림하여 소수 둘째 자리까지 구할 때, 가장 큰 값과 가장 작은 값의 차를 구하세요.</p><div class=\"equation\">86 &lt; ㉠ &lt; 94</div><div class=\"equation\">19 &lt; ㉡ &lt; 26</div>",
    "answer": "1.17",
    "solution": "<ol><li>㉠은 87부터 93까지, ㉡은 20부터 25까지의 자연수입니다.</li><li>몫이 가장 크려면 ㉠은 가장 크고 ㉡은 가장 작아야 하므로 93÷20=4.65…, 반올림하면 4.65입니다.</li><li>몫이 가장 작으려면 ㉠은 가장 작고 ㉡은 가장 커야 하므로 87÷25=3.48…, 반올림하면 3.48입니다.</li><li>차는 4.65-3.48=1.17입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 두 조건을 만족하는 자연수 ㉠, ㉡에 대하여 ㉠÷㉡의 몫을 반올림하여 소수 둘째 자리까지 구할 때, 가장 큰 값과 가장 작은 값의 차를 구하세요.</p><div class=\"equation\">72 &lt; ㉠ &lt; 80</div><div class=\"equation\">14 &lt; ㉡ &lt; 19</div>",
    "answer": "1.21",
    "solution": "<ol><li>㉠은 73부터 79까지, ㉡은 15부터 18까지의 자연수입니다.</li><li>몫이 가장 크려면 ㉠은 가장 크고 ㉡은 가장 작아야 하므로 79÷15=5.2666…, 반올림하면 5.27입니다.</li><li>몫이 가장 작으려면 ㉠은 가장 작고 ㉡은 가장 커야 하므로 73÷18=4.0555…, 반올림하면 4.06입니다.</li><li>차는 5.27-4.06=1.21입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래의 두 조건을 만족하는 자연수 ㉠, ㉡에 대하여 ㉠÷㉡의 몫을 반올림하여 소수 둘째 자리까지 구할 때, 가장 큰 값과 가장 작은 값의 차를 구하세요.</p><div class=\"equation\">105 &lt; ㉠ &lt; 113</div><div class=\"equation\">23 &lt; ㉡ &lt; 29</div>",
    "answer": "0.88",
    "solution": "<ol><li>㉠은 106부터 112까지, ㉡은 24부터 28까지의 자연수입니다.</li><li>몫이 가장 크려면 ㉠은 가장 크고 ㉡은 가장 작아야 하므로 112÷24=4.6666…, 반올림하면 4.67입니다.</li><li>몫이 가장 작으려면 ㉠은 가장 작고 ㉡은 가장 커야 하므로 106÷28=3.7857…, 반올림하면 3.79입니다.</li><li>차는 4.67-3.79=0.88입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e3-mission-6": {
  "key": "silryeok61U3E3Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>한 자리 자연수끼리 나눌 때, 몫이 소수 두 자리 수인 나눗셈 식은 모두 몇 개인가요?</p>",
    "answer": "7개",
    "solution": "<ol><li>몫이 소수 두 자리 수가 되려면 분모를 100으로 고칠 수 있어야 하므로 나누는 수는 4 또는 8이어야 합니다(2, 5로 나누면 몫은 소수 한 자리 수 이하입니다).</li><li>나누는 수가 4일 때: 1÷4=0.25, 3÷4=0.75, 5÷4=1.25, 7÷4=1.75, 9÷4=2.25</li><li>나누는 수가 8일 때: 2÷8=0.25, 6÷8=0.75</li><li>따라서 모두 7개입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 자리 자연수끼리 나눌 때, 몫이 소수 세 자리 수인 나눗셈 식은 모두 몇 개인가요?</p>",
    "answer": "5개",
    "solution": "<ol><li>몫이 소수 세 자리 수가 되려면 분모를 1000으로 고칠 수 있어야 하는데, 한 자리 수 중 소수 세 자리 수가 나오는 나누는 수는 8뿐입니다.</li><li>나누는 수가 8일 때: 1÷8=0.125, 3÷8=0.375, 5÷8=0.625, 7÷8=0.875, 9÷8=1.125</li><li>따라서 모두 5개입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 자리 자연수끼리 나눌 때, 몫이 소수 한 자리 수인 나눗셈 식은 모두 몇 개인가요?</p>",
    "answer": "18개",
    "solution": "<ol><li>몫이 소수 한 자리 수가 되려면 분모를 10으로 고칠 수 있어야 하므로 나누는 수를 2, 4, 5, 6, 8 중에서 살펴봅니다(1, 3, 7, 9로 나누면 자연수가 되거나 나누어떨어지지 않습니다).</li><li>나누는 수가 2일 때: 1÷2=0.5, 3÷2=1.5, 5÷2=2.5, 7÷2=3.5, 9÷2=4.5</li><li>나누는 수가 4일 때: 2÷4=0.5, 6÷4=1.5</li><li>나누는 수가 5일 때: 1÷5=0.2, 2÷5=0.4, 3÷5=0.6, 4÷5=0.8, 6÷5=1.2, 7÷5=1.4, 8÷5=1.6, 9÷5=1.8</li><li>나누는 수가 6일 때: 3÷6=0.5, 9÷6=1.5</li><li>나누는 수가 8일 때: 4÷8=0.5</li><li>따라서 모두 18개입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-exploration": {
  "key": "silryeok61U3E4Exploration",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>예훈이네 세 식구의 몸무게의 합은 160.8kg입니다. 아버지의 몸무게가 예훈이의 몸무게보다 36.1kg 더 무겁고, 아버지와 예훈이의 몸무게의 합은 어머니의 몸무게의 3배보다 51.6kg 가볍습니다. 예훈이의 몸무게는 몇 kg인가요?</p>",
    "answer": "35.8kg",
    "solution": "<ol><li>어머니의 몸무게를 □kg이라 하면 아버지와 예훈이의 몸무게의 합은 (160.8-□)kg이고, 이것이 □×3-51.6와 같습니다.</li><li>160.8-□=□×3-51.6에서 □×4=160.8+51.6=212.4, □=53.1입니다.</li><li>아버지와 예훈이의 몸무게의 합은 160.8-53.1=107.7(kg)입니다.</li><li>예훈이의 몸무게는 (107.7-36.1)÷2=35.8(kg)입니다.</li></ol>"
   },
   {
    "prompt": "<p>지우네 세 식구의 몸무게의 합은 158.9kg입니다. 아버지의 몸무게가 지우의 몸무게보다 39.4kg 더 무겁고, 아버지와 지우의 몸무게의 합은 어머니의 몸무게의 3배보다 47.9kg 가볍습니다. 지우의 몸무게는 몇 kg인가요?</p>",
    "answer": "33.9kg",
    "solution": "<ol><li>어머니의 몸무게를 □kg이라 하면 아버지와 지우의 몸무게의 합은 (158.9-□)kg이고, 이것이 □×3-47.9와 같습니다.</li><li>158.9-□=□×3-47.9에서 □×4=158.9+47.9=206.8, □=51.7입니다.</li><li>아버지와 지우의 몸무게의 합은 158.9-51.7=107.2(kg)입니다.</li><li>지우의 몸무게는 (107.2-39.4)÷2=33.9(kg)입니다.</li></ol>"
   },
   {
    "prompt": "<p>서윤이네 세 식구의 몸무게의 합은 141.4kg입니다. 아버지의 몸무게가 서윤이의 몸무게보다 35.8kg 더 무겁고, 아버지와 서윤이의 몸무게의 합은 어머니의 몸무게의 4배보다 71.6kg 가볍습니다. 서윤이의 몸무게는 몇 kg인가요?</p>",
    "answer": "31.5kg",
    "solution": "<ol><li>어머니의 몸무게를 □kg이라 하면 아버지와 서윤이의 몸무게의 합은 (141.4-□)kg이고, 이것이 □×4-71.6와 같습니다.</li><li>141.4-□=□×4-71.6에서 □×5=141.4+71.6=213, □=42.6입니다.</li><li>아버지와 서윤이의 몸무게의 합은 141.4-42.6=98.8(kg)입니다.</li><li>서윤이의 몸무게는 (98.8-35.8)÷2=31.5(kg)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-example-4-2": {
  "key": "silryeok61U3E4Example42",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>운동장에 가로가 16.5m이고, 세로가 12m인 직사각형을 그렸습니다. 세로를 4m 줄여서 그리면, 가로를 몇 m 늘여서 그려야 처음에 그린 직사각형의 넓이와 같아지나요?</p>",
    "answer": "8.25m",
    "solution": "<ol><li>처음 직사각형의 넓이는 16.5×12=198(m²)입니다.</li><li>세로를 4m 줄이면 세로는 8m이므로 넓이가 같으려면 가로는 198÷8=24.75(m)여야 합니다.</li><li>가로를 24.75-16.5=8.25(m) 늘여서 그려야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>운동장에 가로가 13.5m이고, 세로가 15m인 직사각형을 그렸습니다. 세로를 5m 줄여서 그리면, 가로를 몇 m 늘여서 그려야 처음에 그린 직사각형의 넓이와 같아지나요?</p>",
    "answer": "6.75m",
    "solution": "<ol><li>처음 직사각형의 넓이는 13.5×15=202.5(m²)입니다.</li><li>세로를 5m 줄이면 세로는 10m이므로 넓이가 같으려면 가로는 202.5÷10=20.25(m)여야 합니다.</li><li>가로를 20.25-13.5=6.75(m) 늘여서 그려야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>운동장에 가로가 18.6m이고, 세로가 10m인 직사각형을 그렸습니다. 세로를 2m 줄여서 그리면, 가로를 몇 m 늘여서 그려야 처음에 그린 직사각형의 넓이와 같아지나요?</p>",
    "answer": "4.65m",
    "solution": "<ol><li>처음 직사각형의 넓이는 18.6×10=186(m²)입니다.</li><li>세로를 2m 줄이면 세로는 8m이므로 넓이가 같으려면 가로는 186÷8=23.25(m)여야 합니다.</li><li>가로를 23.25-18.6=4.65(m) 늘여서 그려야 합니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-example-4-3": {
  "key": "silryeok61U3E4Example43",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가와 나를 각각 구하세요.</p><div class=\"equation\">가+나=51.3</div><div class=\"equation\">가÷나=8</div>",
    "answer": "가=45.6, 나=5.7",
    "solution": "<ol><li>가÷나=8이므로 가=나×8입니다.</li><li>가+나=나×8+나=나×9=51.3이므로 나=51.3÷9=5.7입니다.</li><li>가=5.7×8=45.6입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가와 나를 각각 구하세요.</p><div class=\"equation\">가+나=62.4</div><div class=\"equation\">가÷나=7</div>",
    "answer": "가=54.6, 나=7.8",
    "solution": "<ol><li>가÷나=7이므로 가=나×7입니다.</li><li>가+나=나×7+나=나×8=62.4이므로 나=62.4÷8=7.8입니다.</li><li>가=7.8×7=54.6입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가와 나를 각각 구하세요.</p><div class=\"equation\">가+나=38.5</div><div class=\"equation\">가÷나=6</div>",
    "answer": "가=33, 나=5.5",
    "solution": "<ol><li>가÷나=6이므로 가=나×6입니다.</li><li>가+나=나×6+나=나×7=38.5이므로 나=38.5÷7=5.5입니다.</li><li>가=5.5×6=33입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-example-4-4": {
  "key": "silryeok61U3E4Example44",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>두 요트 기쁨호와 축복호는 각각 가, 나 항구에서 서로 마주 보고 동시에 출발하였습니다. 기쁨호는 가 항구에서 출발하여 11시간이 걸려 나 항구에 도착하고, 축복호는 나 항구에서 출발하여 14시간이 걸려 가 항구에 도착했습니다. 두 항구 사이의 거리가 308km일 때, 두 요트가 중간에 만난 곳은 나 항구로부터 몇 km 떨어진 곳인가요?</p>",
    "answer": "135.52km",
    "solution": "<ol><li>기쁨호는 한 시간에 308÷11=28(km), 축복호는 한 시간에 308÷14=22(km)를 갑니다.</li><li>두 요트는 한 시간에 28+22=50(km)씩 가까워지므로 308÷50=6.16(시간) 후에 만납니다.</li><li>만난 곳은 축복호가 6.16시간 동안 간 곳이므로 나 항구로부터 22×6.16=135.52(km) 떨어진 곳입니다.</li></ol>"
   },
   {
    "prompt": "<p>두 요트 희망호와 사랑호는 각각 가, 나 항구에서 서로 마주 보고 동시에 출발하였습니다. 희망호는 가 항구에서 출발하여 7시간이 걸려 나 항구에 도착하고, 사랑호는 나 항구에서 출발하여 13시간이 걸려 가 항구에 도착했습니다. 두 항구 사이의 거리가 273km일 때, 두 요트가 중간에 만난 곳은 나 항구로부터 몇 km 떨어진 곳인가요?</p>",
    "answer": "95.55km",
    "solution": "<ol><li>희망호는 한 시간에 273÷7=39(km), 사랑호는 한 시간에 273÷13=21(km)를 갑니다.</li><li>두 요트는 한 시간에 39+21=60(km)씩 가까워지므로 273÷60=4.55(시간) 후에 만납니다.</li><li>만난 곳은 사랑호가 4.55시간 동안 간 곳이므로 나 항구로부터 21×4.55=95.55(km) 떨어진 곳입니다.</li></ol>"
   },
   {
    "prompt": "<p>두 요트 바다호와 하늘호는 각각 가, 나 항구에서 서로 마주 보고 동시에 출발하였습니다. 바다호는 가 항구에서 출발하여 9시간이 걸려 나 항구에 도착하고, 하늘호는 나 항구에서 출발하여 16시간이 걸려 가 항구에 도착했습니다. 두 항구 사이의 거리가 288km일 때, 두 요트가 중간에 만난 곳은 나 항구로부터 몇 km 떨어진 곳인가요?</p>",
    "answer": "103.68km",
    "solution": "<ol><li>바다호는 한 시간에 288÷9=32(km), 하늘호는 한 시간에 288÷16=18(km)를 갑니다.</li><li>두 요트는 한 시간에 32+18=50(km)씩 가까워지므로 288÷50=5.76(시간) 후에 만납니다.</li><li>만난 곳은 하늘호가 5.76시간 동안 간 곳이므로 나 항구로부터 18×5.76=103.68(km) 떨어진 곳입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-1": {
  "key": "silryeok61U3E4Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림은 정사각형을 합동인 8개의 작은 직사각형으로 나눈 것입니다. 직사각형 한 개의 둘레의 길이가 13.5cm라면, 처음 정사각형의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0.0 0.0 128.0 128.0\" style=\"width:100%;max-width:140px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 세로로 2칸, 가로로 4줄 나눈 합동인 작은 직사각형 8개\"><rect x=\"4\" y=\"4\" width=\"120\" height=\"120\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"64.0\" y1=\"4\" x2=\"64.0\" y2=\"124\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"34.0\" x2=\"124\" y2=\"34.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"64.0\" x2=\"124\" y2=\"64.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"94.0\" x2=\"124\" y2=\"94.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "81cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면 작은 직사각형의 가로는 □÷2, 세로는 □÷4입니다.</li><li>작은 직사각형의 둘레는 (□÷2+□÷4)×2=□×1.5이므로 □×1.5=13.5, □=9입니다.</li><li>처음 정사각형의 넓이는 9×9=81(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림은 정사각형을 합동인 8개의 작은 직사각형으로 나눈 것입니다. 직사각형 한 개의 둘레의 길이가 16.5cm라면, 처음 정사각형의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0.0 0.0 128.0 128.0\" style=\"width:100%;max-width:140px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 세로로 2칸, 가로로 4줄 나눈 합동인 작은 직사각형 8개\"><rect x=\"4\" y=\"4\" width=\"120\" height=\"120\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"64.0\" y1=\"4\" x2=\"64.0\" y2=\"124\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"34.0\" x2=\"124\" y2=\"34.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"64.0\" x2=\"124\" y2=\"64.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"94.0\" x2=\"124\" y2=\"94.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "121cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면 작은 직사각형의 가로는 □÷2, 세로는 □÷4입니다.</li><li>작은 직사각형의 둘레는 (□÷2+□÷4)×2=□×1.5이므로 □×1.5=16.5, □=11입니다.</li><li>처음 정사각형의 넓이는 11×11=121(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림은 정사각형을 합동인 8개의 작은 직사각형으로 나눈 것입니다. 직사각형 한 개의 둘레의 길이가 10.2cm라면, 처음 정사각형의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0.0 0.0 128.0 128.0\" style=\"width:100%;max-width:140px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형을 세로로 2칸, 가로로 4줄 나눈 합동인 작은 직사각형 8개\"><rect x=\"4\" y=\"4\" width=\"120\" height=\"120\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"64.0\" y1=\"4\" x2=\"64.0\" y2=\"124\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"34.0\" x2=\"124\" y2=\"34.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"64.0\" x2=\"124\" y2=\"64.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><line x1=\"4\" y1=\"94.0\" x2=\"124\" y2=\"94.0\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/></svg>",
    "answer": "46.24cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면 작은 직사각형의 가로는 □÷2, 세로는 □÷4입니다.</li><li>작은 직사각형의 둘레는 (□÷2+□÷4)×2=□×1.5이므로 □×1.5=10.2, □=6.8입니다.</li><li>처음 정사각형의 넓이는 6.8×6.8=46.24(cm²)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-2": {
  "key": "silryeok61U3E4Mission2",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가, 나의 차가 108.8일 때 두 수 가, 나를 각각 구하세요.</p><div class=\"equation\">가÷2.5=나×3.6</div>",
    "answer": "가=122.4, 나=13.6",
    "solution": "<ol><li>가÷2.5=나×3.6이므로 가=나×3.6×2.5=나×9입니다.</li><li>가가 나보다 크므로 가-나=나×9-나=나×8=108.8, 나=108.8÷8=13.6입니다.</li><li>가=13.6×9=122.4입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가, 나의 차가 74.5일 때 두 수 가, 나를 각각 구하세요.</p><div class=\"equation\">가÷2.4=나×2.5</div>",
    "answer": "가=89.4, 나=14.9",
    "solution": "<ol><li>가÷2.4=나×2.5이므로 가=나×2.5×2.4=나×6입니다.</li><li>가가 나보다 크므로 가-나=나×6-나=나×5=74.5, 나=74.5÷5=14.9입니다.</li><li>가=14.9×6=89.4입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 조건을 만족하는 두 수 가, 나의 차가 80.6일 때 두 수 가, 나를 각각 구하세요.</p><div class=\"equation\">가÷1.6=나×4.5</div>",
    "answer": "가=93.6, 나=13",
    "solution": "<ol><li>가÷1.6=나×4.5이므로 가=나×4.5×1.6=나×7.2입니다.</li><li>가가 나보다 크므로 가-나=나×7.2-나=나×6.2=80.6, 나=80.6÷6.2=13입니다.</li><li>가=13×7.2=93.6입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-3": {
  "key": "silryeok61U3E4Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림과 같은 직사각형 모양의 밭이 있습니다. 이 밭의 가로의 길이는 세로의 길이의 3배이고 밭의 둘레에 그림과 같이 폭이 3m인 길을 만들었더니 길의 넓이가 650.4m²가 되었습니다. 이 밭의 세로의 길이는 몇 m인지 구하세요.</p><svg viewBox=\"0.0 0.0 246.0 98.0\" style=\"width:100%;max-width:270px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 모양의 밭과 그 둘레의 폭 3m인 길\"><rect x=\"46\" y=\"6\" width=\"194\" height=\"86\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><rect x=\"62\" y=\"22\" width=\"162\" height=\"54\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"143.0\" y=\"49.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">밭</text><line x1=\"143.0\" y1=\"7.0\" x2=\"143.0\" y2=\"21.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"143.0,21.0 141.0,16.5 145.0,16.5\" style=\"fill:#222\"/><polygon points=\"143.0,7.0 145.0,11.5 141.0,11.5\" style=\"fill:#222\"/><line x1=\"143.0\" y1=\"77.0\" x2=\"143.0\" y2=\"91.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"143.0,91.0 141.0,86.5 145.0,86.5\" style=\"fill:#222\"/><polygon points=\"143.0,77.0 145.0,81.5 141.0,81.5\" style=\"fill:#222\"/><line x1=\"225.0\" y1=\"49.0\" x2=\"239.0\" y2=\"49.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"239.0,49.0 234.5,51.0 234.5,47.0\" style=\"fill:#222\"/><polygon points=\"225.0,49.0 229.5,47.0 229.5,51.0\" style=\"fill:#222\"/><line x1=\"47.0\" y1=\"32.0\" x2=\"61.0\" y2=\"32.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"61.0,32.0 56.5,34.0 56.5,30.0\" style=\"fill:#222\"/><polygon points=\"47.0,32.0 51.5,30.0 51.5,34.0\" style=\"fill:#222\"/><line x1=\"40\" y1=\"12\" x2=\"54.0\" y2=\"31\" style=\"fill:none;stroke:#222;stroke-width:0.8px\"/><text x=\"38.0\" y=\"10.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3m</text></svg>",
    "answer": "25.6m",
    "solution": "<ol><li>밭의 세로를 □m라 하면 가로는 □×3m이고, 길을 포함한 큰 직사각형의 가로는 (□×3+6)m, 세로는 (□+6)m입니다.</li><li>길의 넓이는 큰 직사각형의 넓이에서 밭의 넓이를 뺀 것이므로 (□×3+6)×(□+6)-□×3×□=□×18+□×6+36=□×24+36입니다.</li><li>□×24+36=650.4에서 □×24=614.4, □=25.6입니다.</li><li>따라서 밭의 세로의 길이는 25.6m입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같은 직사각형 모양의 밭이 있습니다. 이 밭의 가로의 길이는 세로의 길이의 2배이고 밭의 둘레에 그림과 같이 폭이 2m인 길을 만들었더니 길의 넓이가 240.4m²가 되었습니다. 이 밭의 세로의 길이는 몇 m인지 구하세요.</p><svg viewBox=\"0.0 0.0 216.0 110.0\" style=\"width:100%;max-width:237px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 모양의 밭과 그 둘레의 폭 2m인 길\"><rect x=\"46\" y=\"6\" width=\"164\" height=\"98\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><rect x=\"62\" y=\"22\" width=\"132\" height=\"66\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"128.0\" y=\"55.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">밭</text><line x1=\"128.0\" y1=\"7.0\" x2=\"128.0\" y2=\"21.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"128.0,21.0 126.0,16.5 130.0,16.5\" style=\"fill:#222\"/><polygon points=\"128.0,7.0 130.0,11.5 126.0,11.5\" style=\"fill:#222\"/><line x1=\"128.0\" y1=\"89.0\" x2=\"128.0\" y2=\"103.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"128.0,103.0 126.0,98.5 130.0,98.5\" style=\"fill:#222\"/><polygon points=\"128.0,89.0 130.0,93.5 126.0,93.5\" style=\"fill:#222\"/><line x1=\"195.0\" y1=\"55.0\" x2=\"209.0\" y2=\"55.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"209.0,55.0 204.5,57.0 204.5,53.0\" style=\"fill:#222\"/><polygon points=\"195.0,55.0 199.5,53.0 199.5,57.0\" style=\"fill:#222\"/><line x1=\"47.0\" y1=\"32.0\" x2=\"61.0\" y2=\"32.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"61.0,32.0 56.5,34.0 56.5,30.0\" style=\"fill:#222\"/><polygon points=\"47.0,32.0 51.5,30.0 51.5,34.0\" style=\"fill:#222\"/><line x1=\"40\" y1=\"12\" x2=\"54.0\" y2=\"31\" style=\"fill:none;stroke:#222;stroke-width:0.8px\"/><text x=\"38.0\" y=\"10.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2m</text></svg>",
    "answer": "18.7m",
    "solution": "<ol><li>밭의 세로를 □m라 하면 가로는 □×2m이고, 길을 포함한 큰 직사각형의 가로는 (□×2+4)m, 세로는 (□+4)m입니다.</li><li>길의 넓이는 큰 직사각형의 넓이에서 밭의 넓이를 뺀 것이므로 (□×2+4)×(□+4)-□×2×□=□×8+□×4+16=□×12+16입니다.</li><li>□×12+16=240.4에서 □×12=224.4, □=18.7입니다.</li><li>따라서 밭의 세로의 길이는 18.7m입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같은 직사각형 모양의 밭이 있습니다. 이 밭의 가로의 길이는 세로의 길이의 4배이고 밭의 둘레에 그림과 같이 폭이 4m인 길을 만들었더니 길의 넓이가 688m²가 되었습니다. 이 밭의 세로의 길이는 몇 m인지 구하세요.</p><svg viewBox=\"0.0 0.0 260.0 88.0\" style=\"width:100%;max-width:286px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"직사각형 모양의 밭과 그 둘레의 폭 4m인 길\"><rect x=\"46\" y=\"6\" width=\"208\" height=\"76\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><rect x=\"62\" y=\"22\" width=\"176\" height=\"44\" style=\"fill:none;stroke:#222;stroke-width:1.5px\"/><text x=\"150.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">밭</text><line x1=\"150.0\" y1=\"7.0\" x2=\"150.0\" y2=\"21.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"150.0,21.0 148.0,16.5 152.0,16.5\" style=\"fill:#222\"/><polygon points=\"150.0,7.0 152.0,11.5 148.0,11.5\" style=\"fill:#222\"/><line x1=\"150.0\" y1=\"67.0\" x2=\"150.0\" y2=\"81.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"150.0,81.0 148.0,76.5 152.0,76.5\" style=\"fill:#222\"/><polygon points=\"150.0,67.0 152.0,71.5 148.0,71.5\" style=\"fill:#222\"/><line x1=\"239.0\" y1=\"44.0\" x2=\"253.0\" y2=\"44.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"253.0,44.0 248.5,46.0 248.5,42.0\" style=\"fill:#222\"/><polygon points=\"239.0,44.0 243.5,42.0 243.5,46.0\" style=\"fill:#222\"/><line x1=\"47.0\" y1=\"32.0\" x2=\"61.0\" y2=\"32.0\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polygon points=\"61.0,32.0 56.5,34.0 56.5,30.0\" style=\"fill:#222\"/><polygon points=\"47.0,32.0 51.5,30.0 51.5,34.0\" style=\"fill:#222\"/><line x1=\"40\" y1=\"12\" x2=\"54.0\" y2=\"31\" style=\"fill:none;stroke:#222;stroke-width:0.8px\"/><text x=\"38.0\" y=\"10.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">4m</text></svg>",
    "answer": "15.6m",
    "solution": "<ol><li>밭의 세로를 □m라 하면 가로는 □×4m이고, 길을 포함한 큰 직사각형의 가로는 (□×4+8)m, 세로는 (□+8)m입니다.</li><li>길의 넓이는 큰 직사각형의 넓이에서 밭의 넓이를 뺀 것이므로 (□×4+8)×(□+8)-□×4×□=□×32+□×8+64=□×40+64입니다.</li><li>□×40+64=688에서 □×40=624, □=15.6입니다.</li><li>따라서 밭의 세로의 길이는 15.6m입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-5": {
  "key": "silryeok61U3E4Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>일직선 위에 다섯 개의 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ이 순서대로 있습니다. 선분 ㄱㄷ의 길이는 74.4cm, 선분 ㄴㄹ의 길이는 85.1cm, 선분 ㄱㅁ의 길이는 170.6cm이고, 선분 ㄹㅁ의 길이는 선분 ㄱㄴ의 길이보다 21.1cm가 더 깁니다. 이때 선분 ㄷㄹ의 길이는 몇 cm인지 구하세요.</p>",
    "answer": "42.9cm",
    "solution": "<ol><li>선분 ㄱㅁ=선분 ㄱㄴ+선분 ㄴㄹ+선분 ㄹㅁ이고, 선분 ㄹㅁ=선분 ㄱㄴ+21.1이므로 선분 ㄱㄴ×2+21.1+85.1=170.6입니다.</li><li>선분 ㄱㄴ×2=170.6-85.1-21.1=64.4이므로 선분 ㄱㄴ=32.2cm입니다.</li><li>선분 ㄴㄷ=선분 ㄱㄷ-선분 ㄱㄴ=74.4-32.2=42.2(cm)입니다.</li><li>선분 ㄷㄹ=선분 ㄴㄹ-선분 ㄴㄷ=85.1-42.2=42.9(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>일직선 위에 다섯 개의 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ이 순서대로 있습니다. 선분 ㄱㄷ의 길이는 62.1cm, 선분 ㄴㄹ의 길이는 85.2cm, 선분 ㄱㅁ의 길이는 153.6cm이고, 선분 ㄹㅁ의 길이는 선분 ㄱㄴ의 길이보다 17.6cm가 더 깁니다. 이때 선분 ㄷㄹ의 길이는 몇 cm인지 구하세요.</p>",
    "answer": "48.5cm",
    "solution": "<ol><li>선분 ㄱㅁ=선분 ㄱㄴ+선분 ㄴㄹ+선분 ㄹㅁ이고, 선분 ㄹㅁ=선분 ㄱㄴ+17.6이므로 선분 ㄱㄴ×2+17.6+85.2=153.6입니다.</li><li>선분 ㄱㄴ×2=153.6-85.2-17.6=50.8이므로 선분 ㄱㄴ=25.4cm입니다.</li><li>선분 ㄴㄷ=선분 ㄱㄷ-선분 ㄱㄴ=62.1-25.4=36.7(cm)입니다.</li><li>선분 ㄷㄹ=선분 ㄴㄹ-선분 ㄴㄷ=85.2-36.7=48.5(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>일직선 위에 다섯 개의 점 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ이 순서대로 있습니다. 선분 ㄱㄷ의 길이는 61.4cm, 선분 ㄴㄹ의 길이는 67.2cm, 선분 ㄱㅁ의 길이는 144.9cm이고, 선분 ㄹㅁ의 길이는 선분 ㄱㄴ의 길이보다 14.5cm가 더 깁니다. 이때 선분 ㄷㄹ의 길이는 몇 cm인지 구하세요.</p>",
    "answer": "37.4cm",
    "solution": "<ol><li>선분 ㄱㅁ=선분 ㄱㄴ+선분 ㄴㄹ+선분 ㄹㅁ이고, 선분 ㄹㅁ=선분 ㄱㄴ+14.5이므로 선분 ㄱㄴ×2+14.5+67.2=144.9입니다.</li><li>선분 ㄱㄴ×2=144.9-67.2-14.5=63.2이므로 선분 ㄱㄴ=31.6cm입니다.</li><li>선분 ㄴㄷ=선분 ㄱㄷ-선분 ㄱㄴ=61.4-31.6=29.8(cm)입니다.</li><li>선분 ㄷㄹ=선분 ㄴㄹ-선분 ㄴㄷ=67.2-29.8=37.4(cm)입니다.</li></ol>"
   }
  ]
 },
 "6-1s-u3-e4-mission-6": {
  "key": "silryeok61U3E4Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>14분 동안 25.76km를 가는 ㉮ 자동차가 출발한 지 5분 후에 ㉯ 자동차가 같은 지점에서 출발하여 ㉮ 자동차를 따라갑니다. ㉯ 자동차가 20분 후에 ㉮ 자동차를 따라잡았다면, ㉯ 자동차가 1분 동안 가는 거리는 얼마인가요?</p>",
    "answer": "2.3km",
    "solution": "<ol><li>㉮ 자동차는 1분 동안 25.76÷14=1.84(km)를 갑니다.</li><li>㉯ 자동차가 따라잡을 때까지 ㉮ 자동차는 5+20=25(분) 동안 1.84×25=46(km)를 갔습니다.</li><li>㉯ 자동차는 20분 동안 46km를 갔으므로 1분 동안 46÷20=2.3(km)를 갑니다.</li></ol>"
   },
   {
    "prompt": "<p>9분 동안 12.96km를 가는 ㉮ 자동차가 출발한 지 6분 후에 ㉯ 자동차가 같은 지점에서 출발하여 ㉮ 자동차를 따라갑니다. ㉯ 자동차가 18분 후에 ㉮ 자동차를 따라잡았다면, ㉯ 자동차가 1분 동안 가는 거리는 얼마인가요?</p>",
    "answer": "1.92km",
    "solution": "<ol><li>㉮ 자동차는 1분 동안 12.96÷9=1.44(km)를 갑니다.</li><li>㉯ 자동차가 따라잡을 때까지 ㉮ 자동차는 6+18=24(분) 동안 1.44×24=34.56(km)를 갔습니다.</li><li>㉯ 자동차는 18분 동안 34.56km를 갔으므로 1분 동안 34.56÷18=1.92(km)를 갑니다.</li></ol>"
   },
   {
    "prompt": "<p>11분 동안 18.15km를 가는 ㉮ 자동차가 출발한 지 3분 후에 ㉯ 자동차가 같은 지점에서 출발하여 ㉮ 자동차를 따라갑니다. ㉯ 자동차가 15분 후에 ㉮ 자동차를 따라잡았다면, ㉯ 자동차가 1분 동안 가는 거리는 얼마인가요?</p>",
    "answer": "1.98km",
    "solution": "<ol><li>㉮ 자동차는 1분 동안 18.15÷11=1.65(km)를 갑니다.</li><li>㉯ 자동차가 따라잡을 때까지 ㉮ 자동차는 3+15=18(분) 동안 1.65×18=29.7(km)를 갔습니다.</li><li>㉯ 자동차는 15분 동안 29.7km를 갔으므로 1분 동안 29.7÷15=1.98(km)를 갑니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
