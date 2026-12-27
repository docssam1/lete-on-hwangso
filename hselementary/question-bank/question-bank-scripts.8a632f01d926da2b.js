
try {
// 2026-11-29: 5-1 실력 교재 유형 목록(자동 생성: build-data.py). 문제 원문은 넣지 않는다.
// copyOfTypeId가 있는 유형은 같은 문항(또는 같은 구조)의 심화 유형 생성기를 그대로 쓴다. 없으면 실력 생성기를 만들 때까지 검수 대기로 잠근다.
(function (root) {
  "use strict";
  root.HSE_SILRYEOK_DATA = (root.HSE_SILRYEOK_DATA || []).concat([{
 "schemaVersion": 1,
 "semesterId": "5-1",
 "book": "silryeok",
 "source": "생각하는 황소 실력 5-1",
 "units": [
  {
   "id": "5-1s-u1",
   "number": 1,
   "name": "자연수의 혼합 계산",
   "subunits": [
    {
     "id": "5-1s-u1-s1",
     "number": 1,
     "name": "혼합 계산의 순서",
     "types": [
      {
       "id": "5-1s-u1-t1",
       "number": 1,
       "label": "혼합 계산의 순서와 하나의 식으로 나타내기",
       "sourceItemId": "5-1s-u1-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-1-u1-t1",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t2",
       "number": 2,
       "label": "혼합 계산 결과 비교하여 순서 정하기",
       "sourceItemId": "5-1s-u1-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-1-u1-t1-2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t3",
       "number": 3,
       "label": "혼합 계산식의 빈칸 구하기",
       "sourceItemId": "5-1s-u1-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-1-u1-t1-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t4",
       "number": 4,
       "label": "약속된 기호로 혼합 계산하기",
       "sourceItemId": "5-1s-u1-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-1-u1-t1-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t5",
       "number": 5,
       "label": "계산 순서로 하나의 식 만들기",
       "sourceItemId": "5-1s-u1-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 4,
       "sourcePrintedPage": 4,
       "copyOfTypeId": "5-1-u1-t1-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t6",
       "number": 6,
       "label": "괄호가 여러 개 있는 혼합 계산",
       "sourceItemId": "5-1s-u1-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-1-u1-t1-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t7",
       "number": 7,
       "label": "혼합 계산식의 빈칸 구하기",
       "sourceItemId": "5-1s-u1-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-1-u1-t1-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t8",
       "number": 8,
       "label": "부등식을 만족하는 가장 작은 자연수",
       "sourceItemId": "5-1s-u1-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 5,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t9",
       "number": 9,
       "label": "조건식으로 세 수의 크기 비교",
       "sourceItemId": "5-1s-u1-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 5,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t10",
       "number": 10,
       "label": "두 가지 계산 약속을 차례로 적용",
       "sourceItemId": "5-1s-u1-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-1-u1-t1-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t11",
       "number": 11,
       "label": "여러 식을 하나의 식으로 나타내기",
       "sourceItemId": "5-1s-u1-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 5,
       "sourcePrintedPage": 5,
       "copyOfTypeId": "5-1-u1-t1-10",
       "copyRelation": "same-structure"
      }
     ]
    },
    {
     "id": "5-1s-u1-s2",
     "number": 2,
     "name": "하나의 식으로 나타내기",
     "types": [
      {
       "id": "5-1s-u1-t12",
       "number": 12,
       "label": "같은 물건을 더 넣은 두 무게로 빈 상자 무게",
       "sourceItemId": "5-1s-u1-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-1-u1-t2-9",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t13",
       "number": 13,
       "label": "나누어 주고 남은 수 하나의 식",
       "sourceItemId": "5-1s-u1-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-1-u1-t2-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t14",
       "number": 14,
       "label": "겹쳐 이은 색 테이프 둘레",
       "sourceItemId": "5-1s-u1-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-1-u1-t2-11",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t15",
       "number": 15,
       "label": "두 공장의 단위 생산량 비교",
       "sourceItemId": "5-1s-u1-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-1-u1-t2-4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t16",
       "number": 16,
       "label": "둘 다 좋아하지 않는 학생 수",
       "sourceItemId": "5-1s-u1-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 6,
       "sourcePrintedPage": 6,
       "copyOfTypeId": "5-1-u1-t2-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t17",
       "number": 17,
       "label": "남은 두 물건 수의 배수 관계",
       "sourceItemId": "5-1s-u1-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 7,
       "copyOfTypeId": "5-1-u1-t2-7",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t18",
       "number": 18,
       "label": "정원과 이용 시간으로 이용료",
       "sourceItemId": "5-1s-u1-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 7,
       "copyOfTypeId": "5-1-u1-t2-10",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t19",
       "number": 19,
       "label": "쓰고 남은 돈으로 처음 돈 구하기",
       "sourceItemId": "5-1s-u1-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 7,
       "copyOfTypeId": "5-1-u1-t2-8",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t20",
       "number": 20,
       "label": "나누어 주고 남은 사탕 값",
       "sourceItemId": "5-1s-u1-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 7,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t21",
       "number": 21,
       "label": "묶음 단가로 부족한 금액",
       "sourceItemId": "5-1s-u1-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 7,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t22",
       "number": 22,
       "label": "물건을 뺀 두 무게로 빈 바구니 무게",
       "sourceItemId": "5-1s-u1-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 7,
       "sourcePrintedPage": 7,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u1-s3",
     "number": 3,
     "name": "식을 세워 풀기",
     "types": [
      {
       "id": "5-1s-u1-t23",
       "number": 23,
       "label": "세 사람의 용돈 관계",
       "sourceItemId": "5-1s-u1-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-1-u1-t3-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t24",
       "number": 24,
       "label": "두 수의 차와 나눗셈 조건으로 합",
       "sourceItemId": "5-1s-u1-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-1-u1-t3-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t25",
       "number": 25,
       "label": "모자라고 남는 조건으로 가진 돈",
       "sourceItemId": "5-1s-u1-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 8,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t26",
       "number": 26,
       "label": "늦게 출발해 따라잡는 시간",
       "sourceItemId": "5-1s-u1-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-1-u1-t3-4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t27",
       "number": 27,
       "label": "세 물건 가격 관계로 한 물건 가격",
       "sourceItemId": "5-1s-u1-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 8,
       "sourcePrintedPage": 8,
       "copyOfTypeId": "5-1-u1-t3",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u1-t28",
       "number": 28,
       "label": "말로 된 혼합 계산에서 어떤 수",
       "sourceItemId": "5-1s-u1-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 9,
       "copyOfTypeId": "5-1-u1-t3-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t29",
       "number": 29,
       "label": "모자라고 남는 나눗셈으로 사람 수",
       "sourceItemId": "5-1s-u1-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 9,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t30",
       "number": 30,
       "label": "순이익으로 한 개 판매 가격",
       "sourceItemId": "5-1s-u1-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 9,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t31",
       "number": 31,
       "label": "나이 관계로 올해 나이",
       "sourceItemId": "5-1s-u1-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 9,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t32",
       "number": 32,
       "label": "정사각형을 나눈 직사각형 둘레로 한 변",
       "sourceItemId": "5-1s-u1-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 9,
       "copyOfTypeId": "5-1-u1-t3-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t33",
       "number": 33,
       "label": "전체 학생 수와 성별 관계",
       "sourceItemId": "5-1s-u1-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 9,
       "sourcePrintedPage": 9,
       "copyOfTypeId": "5-1-u1-t3-8",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u1-s4",
     "number": 4,
     "name": "혼합 계산식 만들기",
     "types": [
      {
       "id": "5-1s-u1-t34",
       "number": 34,
       "label": "4를 네 번 써서 수 만들기·기호 넣기",
       "sourceItemId": "5-1s-u1-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 10,
       "copyOfTypeId": "5-1-u1-t4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t35",
       "number": 35,
       "label": "괄호를 넣어 등식 만들기",
       "sourceItemId": "5-1s-u1-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 10,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t36",
       "number": 36,
       "label": "×, ÷ 기호와 괄호 넣기",
       "sourceItemId": "5-1s-u1-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 10,
       "copyOfTypeId": "5-1-u1-t4-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t37",
       "number": 37,
       "label": "수 카드로 혼합 계산식 완성",
       "sourceItemId": "5-1s-u1-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 10,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t38",
       "number": 38,
       "label": "수 카드로 만든 식의 최대·최소 차",
       "sourceItemId": "5-1s-u1-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 10,
       "sourcePrintedPage": 10,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t39",
       "number": 39,
       "label": "괄호를 넣어 등식 만들기",
       "sourceItemId": "5-1s-u1-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 11,
       "sourcePrintedPage": 11,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t40",
       "number": 40,
       "label": "수 카드로 만든 식의 최대·최소",
       "sourceItemId": "5-1s-u1-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 11,
       "sourcePrintedPage": 11,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t41",
       "number": 41,
       "label": "괄호로 계산 결과 가장 크게",
       "sourceItemId": "5-1s-u1-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 11,
       "sourcePrintedPage": 11,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t42",
       "number": 42,
       "label": "네 기호를 한 번씩 넣어 등식",
       "sourceItemId": "5-1s-u1-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 11,
       "sourcePrintedPage": 11,
       "copyOfTypeId": "5-1-u1-t4-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u1-t43",
       "number": 43,
       "label": "수 카드로 혼합 계산식 완성",
       "sourceItemId": "5-1s-u1-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 11,
       "sourcePrintedPage": 11,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u1-t44",
       "number": 44,
       "label": "같은 수와 네 기호·괄호로 등식",
       "sourceItemId": "5-1s-u1-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 11,
       "sourcePrintedPage": 11,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    }
   ]
  },
  {
   "id": "5-1s-u2",
   "number": 2,
   "name": "약수와 배수",
   "subunits": [
    {
     "id": "5-1s-u2-s1",
     "number": 1,
     "name": "약수와 배수",
     "types": [
      {
       "id": "5-1s-u2-t1",
       "number": 1,
       "label": "약수의 곱·배수가 되는 두 자리 수",
       "sourceItemId": "5-1s-u2-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-1-u2-t1",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t2",
       "number": 2,
       "label": "가장 큰 세 자리 약수",
       "sourceItemId": "5-1s-u2-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-1-u2-t1-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t3",
       "number": 3,
       "label": "나머지가 주어진 나눗셈의 나누는 수 개수",
       "sourceItemId": "5-1s-u2-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-1-u2-t1-5",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t4",
       "number": 4,
       "label": "기준값에 가장 가까운 배수",
       "sourceItemId": "5-1s-u2-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-1-u2-t1-8",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t5",
       "number": 5,
       "label": "곱셈식의 빈칸 숫자",
       "sourceItemId": "5-1s-u2-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 14,
       "sourcePrintedPage": 14,
       "copyOfTypeId": "5-1-u2-t1-11",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t6",
       "number": 6,
       "label": "한 자리 약수 모두 찾기",
       "sourceItemId": "5-1s-u2-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-1-u2-t1-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t7",
       "number": 7,
       "label": "약수의 개수가 홀수인 수(제곱수)",
       "sourceItemId": "5-1s-u2-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 15,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t8",
       "number": 8,
       "label": "네 자리 수 중 배수 개수",
       "sourceItemId": "5-1s-u2-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-1-u2-t1-2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t9",
       "number": 9,
       "label": "범위 안 배수의 합",
       "sourceItemId": "5-1s-u2-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 15,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t10",
       "number": 10,
       "label": "나누어떨어지지 않는 수의 개수 차",
       "sourceItemId": "5-1s-u2-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-1-u2-t1-12",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t11",
       "number": 11,
       "label": "나머지가 주어진 나눗셈의 나누는 수 모두",
       "sourceItemId": "5-1s-u2-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 15,
       "sourcePrintedPage": 15,
       "copyOfTypeId": "5-1-u2-t1-10",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u2-s2",
     "number": 2,
     "name": "공약수와 최대공약수",
     "types": [
      {
       "id": "5-1s-u2-t12",
       "number": 12,
       "label": "두 수의 공약수 모두",
       "sourceItemId": "5-1s-u2-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-1-u2-t2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t13",
       "number": 13,
       "label": "최대공약수로 공약수 모두",
       "sourceItemId": "5-1s-u2-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-1-u2-t2-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t14",
       "number": 14,
       "label": "서로소인 수 세기",
       "sourceItemId": "5-1s-u2-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-1-u2-t2-10",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t15",
       "number": 15,
       "label": "최대공약수가 정해진 가장 큰 세 자리 수",
       "sourceItemId": "5-1s-u2-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 16,
       "copyOfTypeId": "5-1-u2-t2-11",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t16",
       "number": 16,
       "label": "나머지 조건의 나누는 수 모두",
       "sourceItemId": "5-1s-u2-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 16,
       "sourcePrintedPage": 16,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t17",
       "number": 17,
       "label": "두 수의 공약수 개수",
       "sourceItemId": "5-1s-u2-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 17,
       "copyOfTypeId": "5-1-u2-t2-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t18",
       "number": 18,
       "label": "서로소인 수 세기",
       "sourceItemId": "5-1s-u2-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 17,
       "copyOfTypeId": "5-1-u2-t2-10",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t19",
       "number": 19,
       "label": "최대공약수 조건의 네 번째로 작은 세 자리 수",
       "sourceItemId": "5-1s-u2-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 17,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t20",
       "number": 20,
       "label": "공약수 중 제곱수",
       "sourceItemId": "5-1s-u2-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 17,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t21",
       "number": 21,
       "label": "모자라고 남는 나눗셈의 나누는 수",
       "sourceItemId": "5-1s-u2-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 17,
       "copyOfTypeId": "5-1-u2-t2-13",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t22",
       "number": 22,
       "label": "합과 최대공약수로 순서쌍 세기",
       "sourceItemId": "5-1s-u2-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 17,
       "sourcePrintedPage": 17,
       "copyOfTypeId": "5-1-u2-t2-12",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u2-s3",
     "number": 3,
     "name": "공배수와 최소공배수",
     "types": [
      {
       "id": "5-1s-u2-t23",
       "number": 23,
       "label": "공배수 중 기준값에 가까운 수·같은 나머지",
       "sourceItemId": "5-1s-u2-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 18,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-1-u2-t3",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t24",
       "number": 24,
       "label": "세 자리 공배수 개수",
       "sourceItemId": "5-1s-u2-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 18,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-1-u2-t3-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t25",
       "number": 25,
       "label": "두 최대공약수 조건으로 수 찾기",
       "sourceItemId": "5-1s-u2-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 18,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-1-u2-t3-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t26",
       "number": 26,
       "label": "배수이지만 배수가 아닌 수 세기",
       "sourceItemId": "5-1s-u2-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 18,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-1-u2-t3-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t27",
       "number": 27,
       "label": "연속한 세 수의 합이 배수가 되는 묶음 세기",
       "sourceItemId": "5-1s-u2-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 18,
       "sourcePrintedPage": 18,
       "copyOfTypeId": "5-1-u2-t3-6",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t28",
       "number": 28,
       "label": "최소공배수를 작은 순서로",
       "sourceItemId": "5-1s-u2-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 19,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-1-u2-t3-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t29",
       "number": 29,
       "label": "세 자리 공배수의 합",
       "sourceItemId": "5-1s-u2-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 19,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-1-u2-t3-8",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t30",
       "number": 30,
       "label": "배수이지만 배수가 아닌 수 세기",
       "sourceItemId": "5-1s-u2-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 19,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-1-u2-t3-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t31",
       "number": 31,
       "label": "조건이 있는 공배수 중 기준값에 가까운 수",
       "sourceItemId": "5-1s-u2-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 19,
       "sourcePrintedPage": 19,
       "copyOfTypeId": "5-1-u2-t3-10",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t32",
       "number": 32,
       "label": "같은 나머지의 가장 큰 네 자리 수",
       "sourceItemId": "5-1s-u2-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 19,
       "sourcePrintedPage": 19,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t33",
       "number": 33,
       "label": "연속한 다섯 수의 합이 배수가 되는 묶음 세기",
       "sourceItemId": "5-1s-u2-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 19,
       "sourcePrintedPage": 19,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u2-s4",
     "number": 4,
     "name": "배수 판정법",
     "types": [
      {
       "id": "5-1s-u2-t34",
       "number": 34,
       "label": "금액의 빈칸 숫자(36의 배수)",
       "sourceItemId": "5-1s-u2-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 20,
       "sourcePrintedPage": 20,
       "copyOfTypeId": "5-1-u2-t4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t35",
       "number": 35,
       "label": "끝 세 자리로 8로 나눈 나머지",
       "sourceItemId": "5-1s-u2-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 20,
       "sourcePrintedPage": 20,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t36",
       "number": 36,
       "label": "큰 합을 9로 나눈 나머지",
       "sourceItemId": "5-1s-u2-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 20,
       "sourcePrintedPage": 20,
       "copyOfTypeId": "5-1-u2-t4-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t37",
       "number": 37,
       "label": "두 숫자로 만든 가장 작은 75의 배수",
       "sourceItemId": "5-1s-u2-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 20,
       "sourcePrintedPage": 20,
       "copyOfTypeId": "5-1-u2-t4-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t38",
       "number": 38,
       "label": "수 카드로 만든 12의 배수 모두",
       "sourceItemId": "5-1s-u2-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 20,
       "sourcePrintedPage": 20,
       "copyOfTypeId": "5-1-u2-t4-4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t39",
       "number": 39,
       "label": "목록에서 36의 배수 찾기",
       "sourceItemId": "5-1s-u2-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 21,
       "copyOfTypeId": "5-1-u2-t4-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t40",
       "number": 40,
       "label": "빈칸 비밀번호 45의 배수",
       "sourceItemId": "5-1s-u2-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 21,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t41",
       "number": 41,
       "label": "9의 배수가 되는 빈칸 경우의 수",
       "sourceItemId": "5-1s-u2-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 21,
       "copyOfTypeId": "5-1-u2-t4-8",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t42",
       "number": 42,
       "label": "빈칸 수 중 가장 작은 12의 배수",
       "sourceItemId": "5-1s-u2-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 21,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t43",
       "number": 43,
       "label": "두 숫자로 만든 3의 배수 순서",
       "sourceItemId": "5-1s-u2-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 21,
       "copyOfTypeId": "5-1-u2-t4-10",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t44",
       "number": 44,
       "label": "수 카드로 만든 3 또는 4의 배수 세기",
       "sourceItemId": "5-1s-u2-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 21,
       "sourcePrintedPage": 21,
       "copyOfTypeId": "5-1-u2-t4-7",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u2-s5",
     "number": 5,
     "name": "세 수의 최대공약수와 최소공배수",
     "types": [
      {
       "id": "5-1s-u2-t45",
       "number": 45,
       "label": "세 수의 최대공약수와 최소공배수",
       "sourceItemId": "5-1s-u2-e5-exploration",
       "sourceItemLabel": "개념탐구 5 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 22,
       "copyOfTypeId": "5-1-u2-t5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t46",
       "number": 46,
       "label": "세 수의 최대공약수와 최소공배수",
       "sourceItemId": "5-1s-u2-e5-example-5-1",
       "sourceItemLabel": "예제 5-1",
       "sourceSection": "example",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 22,
       "copyOfTypeId": "5-1-u2-t5-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t47",
       "number": 47,
       "label": "같은 수를 곱한 세 수의 최소공배수",
       "sourceItemId": "5-1s-u2-e5-example-5-2",
       "sourceItemLabel": "예제 5-2",
       "sourceSection": "example",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 22,
       "copyOfTypeId": "5-1-u2-t5-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t48",
       "number": 48,
       "label": "나머지가 같은 나누는 수 모두",
       "sourceItemId": "5-1s-u2-e5-example-5-3",
       "sourceItemLabel": "예제 5-3",
       "sourceSection": "example",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 22,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t49",
       "number": 49,
       "label": "여러 수의 공배수가 되는 빈칸",
       "sourceItemId": "5-1s-u2-e5-example-5-4",
       "sourceItemLabel": "예제 5-4",
       "sourceSection": "example",
       "sourcePdfPage": 22,
       "sourcePrintedPage": 22,
       "copyOfTypeId": "5-1-u2-t5-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t50",
       "number": 50,
       "label": "세 수의 최대공약수와 최소공배수",
       "sourceItemId": "5-1s-u2-e5-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 23,
       "copyOfTypeId": "5-1-u2-t5-8",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t51",
       "number": 51,
       "label": "같은 나머지의 기준값에 가장 가까운 수",
       "sourceItemId": "5-1s-u2-e5-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 23,
       "copyOfTypeId": "5-1-u2-t5-10",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t52",
       "number": 52,
       "label": "몫과 최소공배수 조건으로 세 수",
       "sourceItemId": "5-1s-u2-e5-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 23,
       "copyOfTypeId": "5-1-u2-t5-14",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t53",
       "number": 53,
       "label": "두 수로 나눈 나머지가 같은 범위 안의 수",
       "sourceItemId": "5-1s-u2-e5-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 23,
       "copyOfTypeId": "5-1-u2-t5-12",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t54",
       "number": 54,
       "label": "나머지 조건의 두 수와 최소공배수",
       "sourceItemId": "5-1s-u2-e5-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 23,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t55",
       "number": 55,
       "label": "여러 수로 나누어떨어지는 수의 빈칸",
       "sourceItemId": "5-1s-u2-e5-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 23,
       "sourcePrintedPage": 23,
       "copyOfTypeId": "5-1-u2-t5-13",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u2-s6",
     "number": 6,
     "name": "공배수의 활용",
     "types": [
      {
       "id": "5-1s-u2-t56",
       "number": 56,
       "label": "주기가 다른 전구가 함께 꺼지는 횟수",
       "sourceItemId": "5-1s-u2-e6-exploration",
       "sourceItemLabel": "개념탐구 6 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-1-u2-t6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t57",
       "number": 57,
       "label": "두 기차가 다시 함께 출발하는 시각",
       "sourceItemId": "5-1s-u2-e6-example-6-1",
       "sourceItemLabel": "예제 6-1",
       "sourceSection": "example",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-1-u2-t6-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t58",
       "number": 58,
       "label": "부족한 수가 같은 가장 작은 수",
       "sourceItemId": "5-1s-u2-e6-example-6-2",
       "sourceItemLabel": "예제 6-2",
       "sourceSection": "example",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-1-u2-t6-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t59",
       "number": 59,
       "label": "톱니바퀴가 다시 만나는 회전 수",
       "sourceItemId": "5-1s-u2-e6-example-6-3",
       "sourceItemLabel": "예제 6-3",
       "sourceSection": "example",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 24,
       "copyOfTypeId": "5-1-u2-t6-5",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t60",
       "number": 60,
       "label": "분수 조건과 최소공배수로 인구",
       "sourceItemId": "5-1s-u2-e6-example-6-4",
       "sourceItemLabel": "예제 6-4",
       "sourceSection": "example",
       "sourcePdfPage": 24,
       "sourcePrintedPage": 24,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t61",
       "number": 61,
       "label": "남고 모자라는 조건의 가장 작은 수",
       "sourceItemId": "5-1s-u2-e6-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 25,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t62",
       "number": 62,
       "label": "겹치는 곳을 뺀 가로등 수",
       "sourceItemId": "5-1s-u2-e6-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 25,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t63",
       "number": 63,
       "label": "톱니바퀴 회전 수로 움직인 거리",
       "sourceItemId": "5-1s-u2-e6-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 25,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t64",
       "number": 64,
       "label": "주기와 요일이 겹치는 날짜",
       "sourceItemId": "5-1s-u2-e6-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 25,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t65",
       "number": 65,
       "label": "공배수와 나머지 조건의 인원",
       "sourceItemId": "5-1s-u2-e6-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 25,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t66",
       "number": 66,
       "label": "세 기차가 함께 출발하는 횟수",
       "sourceItemId": "5-1s-u2-e6-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 25,
       "sourcePrintedPage": 25,
       "copyOfTypeId": "5-1-u2-t6-11",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u2-s7",
     "number": 7,
     "name": "공약수의 활용",
     "types": [
      {
       "id": "5-1s-u2-t67",
       "number": 67,
       "label": "부족하거나 남는 물건을 나눌 학생 수",
       "sourceItemId": "5-1s-u2-e7-exploration",
       "sourceItemLabel": "개념탐구 7 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 26,
       "copyOfTypeId": "5-1-u2-t7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t68",
       "number": 68,
       "label": "남는 개수로 나누어 줄 학생 수",
       "sourceItemId": "5-1s-u2-e7-example-7-1",
       "sourceItemLabel": "예제 7-1",
       "sourceSection": "example",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 26,
       "copyOfTypeId": "5-1-u2-t7-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t69",
       "number": 69,
       "label": "삼각형 둘레에 가장 넓은 간격으로 심기",
       "sourceItemId": "5-1s-u2-e7-example-7-2",
       "sourceItemLabel": "예제 7-2",
       "sourceSection": "example",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 26,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t70",
       "number": 70,
       "label": "가장 많은 묶음과 한 묶음 가격",
       "sourceItemId": "5-1s-u2-e7-example-7-3",
       "sourceItemLabel": "예제 7-3",
       "sourceSection": "example",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 26,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t71",
       "number": 71,
       "label": "ㄱ자 도형을 채우는 가장 큰 정사각형",
       "sourceItemId": "5-1s-u2-e7-example-7-4",
       "sourceItemLabel": "예제 7-4",
       "sourceSection": "example",
       "sourcePdfPage": 26,
       "sourcePrintedPage": 26,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t72",
       "number": 72,
       "label": "직선 도로의 최소 표지판 수",
       "sourceItemId": "5-1s-u2-e7-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-1-u2-t7-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t73",
       "number": 73,
       "label": "남는 수로 나누어 준 사람 수",
       "sourceItemId": "5-1s-u2-e7-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 27,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t74",
       "number": 74,
       "label": "직사각형 둘레의 최소 가로등 수",
       "sourceItemId": "5-1s-u2-e7-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-1-u2-t7-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t75",
       "number": 75,
       "label": "모자라고 남는 조건의 한 사람 몫",
       "sourceItemId": "5-1s-u2-e7-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 27,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t76",
       "number": 76,
       "label": "두 번째로 큰 정사각형 조각 수",
       "sourceItemId": "5-1s-u2-e7-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-1-u2-t7-10",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t77",
       "number": 77,
       "label": "가장 많은 세트와 한 세트 가격",
       "sourceItemId": "5-1s-u2-e7-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 27,
       "sourcePrintedPage": 27,
       "copyOfTypeId": "5-1-u2-t7-11",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u2-s8",
     "number": 8,
     "name": "최대공약수와 최소공배수의 관계",
     "types": [
      {
       "id": "5-1s-u2-t78",
       "number": 78,
       "label": "최대공약수×최소공배수=두 수의 곱",
       "sourceItemId": "5-1s-u2-e8-exploration",
       "sourceItemLabel": "개념탐구 8 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 28,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t79",
       "number": 79,
       "label": "한 수와 최대공약수·최소공배수로 다른 수",
       "sourceItemId": "5-1s-u2-e8-example-8-1",
       "sourceItemLabel": "예제 8-1",
       "sourceSection": "example",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 28,
       "copyOfTypeId": "5-1-u2-t8-6",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t80",
       "number": 80,
       "label": "최대공약수·최소공배수로 가능한 합 모두",
       "sourceItemId": "5-1s-u2-e8-example-8-2",
       "sourceItemLabel": "예제 8-2",
       "sourceSection": "example",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 28,
       "copyOfTypeId": "5-1-u2-t8-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t81",
       "number": 81,
       "label": "곱과 최대공약수로 차가 가장 작은 두 수",
       "sourceItemId": "5-1s-u2-e8-example-8-3",
       "sourceItemLabel": "예제 8-3",
       "sourceSection": "example",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 28,
       "copyOfTypeId": "5-1-u2-t8",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u2-t82",
       "number": 82,
       "label": "최대공약수·최소공배수와 곱으로 세 수",
       "sourceItemId": "5-1s-u2-e8-example-8-4",
       "sourceItemLabel": "예제 8-4",
       "sourceSection": "example",
       "sourcePdfPage": 28,
       "sourcePrintedPage": 28,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t83",
       "number": 83,
       "label": "곱과 최대공약수로 최소공배수",
       "sourceItemId": "5-1s-u2-e8-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 29,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u2-t84",
       "number": 84,
       "label": "한 수와 최대공약수·최소공배수로 다른 수",
       "sourceItemId": "5-1s-u2-e8-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-1-u2-t8-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t85",
       "number": 85,
       "label": "최대공약수·최소공배수로 가능한 합 모두",
       "sourceItemId": "5-1s-u2-e8-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-1-u2-t8-8",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t86",
       "number": 86,
       "label": "최대공약수·최소공배수·차로 두 수",
       "sourceItemId": "5-1s-u2-e8-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-1-u2-t8-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t87",
       "number": 87,
       "label": "최대공약수·최소공배수로 다른 변",
       "sourceItemId": "5-1s-u2-e8-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-1-u2-t8-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u2-t88",
       "number": 88,
       "label": "곱과 최대공약수·최소공배수로 세 수의 합",
       "sourceItemId": "5-1s-u2-e8-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 29,
       "sourcePrintedPage": 29,
       "copyOfTypeId": "5-1-u2-t8-11",
       "copyRelation": "same-structure"
      }
     ]
    }
   ]
  },
  {
   "id": "5-1s-u3",
   "number": 3,
   "name": "규칙과 대응",
   "subunits": [
    {
     "id": "5-1s-u3-s1",
     "number": 1,
     "name": "대응의 규칙",
     "types": [
      {
       "id": "5-1s-u3-t1",
       "number": 1,
       "label": "모스부호로 날짜 읽기",
       "sourceItemId": "5-1s-u3-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 32,
       "copyOfTypeId": "5-1-u3-t1-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u3-t2",
       "number": 2,
       "label": "상자 규칙으로 바뀐 수 찾기",
       "sourceItemId": "5-1s-u3-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 32,
       "copyOfTypeId": "5-1-u3-t1-2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t3",
       "number": 3,
       "label": "말한 수에 따라 답하는 수의 규칙",
       "sourceItemId": "5-1s-u3-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 32,
       "copyOfTypeId": "5-1-u3-t1-3",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t4",
       "number": 4,
       "label": "짝지은 수의 규칙",
       "sourceItemId": "5-1s-u3-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 32,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t5",
       "number": 5,
       "label": "자음·모음 암호 풀기",
       "sourceItemId": "5-1s-u3-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 32,
       "sourcePrintedPage": 32,
       "copyOfTypeId": "5-1-u3-t1-10",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t6",
       "number": 6,
       "label": "두 자리 수 숫자 차 규칙",
       "sourceItemId": "5-1s-u3-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t7",
       "number": 7,
       "label": "규칙 상자를 여러 번 거꾸로 따라가기",
       "sourceItemId": "5-1s-u3-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 33,
       "copyOfTypeId": "5-1-u3-t1-9",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t8",
       "number": 8,
       "label": "좌표표 알파벳 암호",
       "sourceItemId": "5-1s-u3-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t9",
       "number": 9,
       "label": "짝지은 수의 규칙",
       "sourceItemId": "5-1s-u3-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t10",
       "number": 10,
       "label": "말한 수에 따라 답하는 수의 규칙",
       "sourceItemId": "5-1s-u3-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 33,
       "copyOfTypeId": "5-1-u3-t1-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u3-t11",
       "number": 11,
       "label": "자음·모음 암호 만들기",
       "sourceItemId": "5-1s-u3-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 33,
       "sourcePrintedPage": 33,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u3-s2",
     "number": 2,
     "name": "대응표와 대응 관계",
     "types": [
      {
       "id": "5-1s-u3-t12",
       "number": 12,
       "label": "세 양의 대응표에서 두 양의 관계식",
       "sourceItemId": "5-1s-u3-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 34,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t13",
       "number": 13,
       "label": "대응표 관계식과 큰 값",
       "sourceItemId": "5-1s-u3-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 34,
       "copyOfTypeId": "5-1-u3-t2-2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t14",
       "number": 14,
       "label": "계차가 늘어나는 대응표 관계식",
       "sourceItemId": "5-1s-u3-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 34,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t15",
       "number": 15,
       "label": "식을 보고 대응표 완성",
       "sourceItemId": "5-1s-u3-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 34,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t16",
       "number": 16,
       "label": "판매 수와 이익의 관계식",
       "sourceItemId": "5-1s-u3-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 34,
       "sourcePrintedPage": 34,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t17",
       "number": 17,
       "label": "세 기호 대응표에서 두 기호의 관계",
       "sourceItemId": "5-1s-u3-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t18",
       "number": 18,
       "label": "세 줄 대응표에서 두 값의 합",
       "sourceItemId": "5-1s-u3-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 35,
       "copyOfTypeId": "5-1-u3-t2-7",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t19",
       "number": 19,
       "label": "대응 관계 설명 고르기",
       "sourceItemId": "5-1s-u3-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t20",
       "number": 20,
       "label": "세 기호 대응표에서 두 기호의 관계",
       "sourceItemId": "5-1s-u3-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t21",
       "number": 21,
       "label": "대응표 완성과 관계식",
       "sourceItemId": "5-1s-u3-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 35,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t22",
       "number": 22,
       "label": "날짜와 줄넘기 횟수 관계식",
       "sourceItemId": "5-1s-u3-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 35,
       "sourcePrintedPage": 35,
       "copyOfTypeId": "5-1-u3-t2-9",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u3-s3",
     "number": 3,
     "name": "규칙과 대응의 활용 ①",
     "types": [
      {
       "id": "5-1s-u3-t23",
       "number": 23,
       "label": "두 수직선 연결 규칙(삼각수+1)",
       "sourceItemId": "5-1s-u3-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 36,
       "copyOfTypeId": "5-1-u3-t2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t24",
       "number": 24,
       "label": "5배씩 늘어나는 도형 개수",
       "sourceItemId": "5-1s-u3-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 36,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t25",
       "number": 25,
       "label": "쌓기나무 층수와 개수(제곱수)",
       "sourceItemId": "5-1s-u3-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 36,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t26",
       "number": 26,
       "label": "바둑돌 배열에서 흰·검 돌 수의 차",
       "sourceItemId": "5-1s-u3-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 36,
       "copyOfTypeId": "5-1-u3-t3-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u3-t27",
       "number": 27,
       "label": "직선 수와 만나는 점의 최대 개수",
       "sourceItemId": "5-1s-u3-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 36,
       "sourcePrintedPage": 36,
       "copyOfTypeId": "5-1-u3-t3-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u3-t28",
       "number": 28,
       "label": "닫힌 철사 자른 횟수와 시간",
       "sourceItemId": "5-1s-u3-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 37,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t29",
       "number": 29,
       "label": "성냥개비 배열 순서와 가장 작은 정삼각형 수",
       "sourceItemId": "5-1s-u3-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 37,
       "sourcePrintedPage": 37,
       "copyOfTypeId": "5-1-u3-t3-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u3-t30",
       "number": 30,
       "label": "배열 순서와 육각형 조각 수",
       "sourceItemId": "5-1s-u3-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 37,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t31",
       "number": 31,
       "label": "정사각형 바둑돌 배열",
       "sourceItemId": "5-1s-u3-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 37,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t32",
       "number": 32,
       "label": "단계별 바둑돌 수",
       "sourceItemId": "5-1s-u3-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 37,
       "sourcePrintedPage": 37,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t33",
       "number": 33,
       "label": "지그재그 도형의 크고 작은 삼각형 수",
       "sourceItemId": "5-1s-u3-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 37,
       "sourcePrintedPage": 37,
       "copyOfTypeId": "5-1-u3-t3-9",
       "copyRelation": "same-structure"
      }
     ]
    },
    {
     "id": "5-1s-u3-s4",
     "number": 4,
     "name": "규칙과 대응의 활용 ②",
     "types": [
      {
       "id": "5-1s-u3-t34",
       "number": 34,
       "label": "시차로 다른 도시 날짜·시각",
       "sourceItemId": "5-1s-u3-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 38,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t35",
       "number": 35,
       "label": "나이 차 관계로 나이 구하기",
       "sourceItemId": "5-1s-u3-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 38,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t36",
       "number": 36,
       "label": "두 사람 나이 관계로 현재 나이",
       "sourceItemId": "5-1s-u3-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 38,
       "copyOfTypeId": "5-1-u3-t4-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u3-t37",
       "number": 37,
       "label": "원형 호수 나무 간격으로 둘레",
       "sourceItemId": "5-1s-u3-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 38,
       "copyOfTypeId": "5-1-u3-t4-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u3-t38",
       "number": 38,
       "label": "세 도시 시차와 동전 쌓기 시간",
       "sourceItemId": "5-1s-u3-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 38,
       "sourcePrintedPage": 38,
       "copyOfTypeId": "5-1-u3-t4-10",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u3-t39",
       "number": 39,
       "label": "공연 시간표로 끝나는 시각",
       "sourceItemId": "5-1s-u3-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t40",
       "number": 40,
       "label": "원 위 마주 보는 번호",
       "sourceItemId": "5-1s-u3-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t41",
       "number": 41,
       "label": "시차로 통화 끝난 시각",
       "sourceItemId": "5-1s-u3-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t42",
       "number": 42,
       "label": "따라잡는 시간",
       "sourceItemId": "5-1s-u3-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t43",
       "number": 43,
       "label": "설명 횟수와 끝나는 시각",
       "sourceItemId": "5-1s-u3-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u3-t44",
       "number": 44,
       "label": "물 채우는 시간(올림)",
       "sourceItemId": "5-1s-u3-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 39,
       "sourcePrintedPage": 39,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    }
   ]
  },
  {
   "id": "5-1s-u4",
   "number": 4,
   "name": "약분과 통분",
   "subunits": [
    {
     "id": "5-1s-u4-s1",
     "number": 1,
     "name": "크기가 같은 분수",
     "types": [
      {
       "id": "5-1s-u4-t1",
       "number": 1,
       "label": "두 분수식에서 기호가 나타내는 분수",
       "sourceItemId": "5-1s-u4-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 42,
       "sourcePrintedPage": 42,
       "copyOfTypeId": "5-1-u4-t1-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t2",
       "number": 2,
       "label": "분모에 더한 만큼 분자에 더할 수",
       "sourceItemId": "5-1s-u4-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 42,
       "sourcePrintedPage": 42,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t3",
       "number": 3,
       "label": "분자와 분모에 같은 수를 더해 목표 분수 만들기",
       "sourceItemId": "5-1s-u4-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 42,
       "sourcePrintedPage": 42,
       "copyOfTypeId": "5-1-u4-t1-6",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t4",
       "number": 4,
       "label": "분모에서 빼고 분자에 더해 같은 분수",
       "sourceItemId": "5-1s-u4-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 42,
       "sourcePrintedPage": 42,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t5",
       "number": 5,
       "label": "분수 수열에서 같은 크기 분수의 자리",
       "sourceItemId": "5-1s-u4-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 42,
       "sourcePrintedPage": 42,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t6",
       "number": 6,
       "label": "크기가 같은 분수 중 분모·분자 차 조건",
       "sourceItemId": "5-1s-u4-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 43,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t7",
       "number": 7,
       "label": "분모·분자가 세 자리 수인 같은 분수 세기",
       "sourceItemId": "5-1s-u4-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 43,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t8",
       "number": 8,
       "label": "분모·분자 합 범위로 같은 분수 세기",
       "sourceItemId": "5-1s-u4-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 43,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t9",
       "number": 9,
       "label": "분모에서 뺀 수 구하기",
       "sourceItemId": "5-1s-u4-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 43,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t10",
       "number": 10,
       "label": "분모를 더하고 뺀 조건으로 처음 분수",
       "sourceItemId": "5-1s-u4-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 43,
       "copyOfTypeId": "5-1-u4-t1-4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t11",
       "number": 11,
       "label": "분자와 분모가 함께 바뀌는 수열에서 자리 찾기",
       "sourceItemId": "5-1s-u4-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 43,
       "sourcePrintedPage": 43,
       "copyOfTypeId": "5-1-u4-t1-10",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u4-s2",
     "number": 2,
     "name": "약분과 기약분수",
     "types": [
      {
       "id": "5-1s-u4-t12",
       "number": 12,
       "label": "약분할 수 있는 수의 개수와 기약분수 만드는 수",
       "sourceItemId": "5-1s-u4-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-1-u4-t2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t13",
       "number": 13,
       "label": "약분한 분자가 1이 되는 분자 세기",
       "sourceItemId": "5-1s-u4-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-1-u4-t2-2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t14",
       "number": 14,
       "label": "최소공배수와 기약분수로 처음 분수",
       "sourceItemId": "5-1s-u4-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 44,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t15",
       "number": 15,
       "label": "분모가 정해진 진분수 중 약분되는 분수 세기",
       "sourceItemId": "5-1s-u4-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-1-u4-t2-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t16",
       "number": 16,
       "label": "기약분수 분모 조건으로 분자 세기",
       "sourceItemId": "5-1s-u4-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 44,
       "sourcePrintedPage": 44,
       "copyOfTypeId": "5-1-u4-t2-10",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t17",
       "number": 17,
       "label": "크기가 같은 분수 중 분모가 세 자리 수인 것 세기",
       "sourceItemId": "5-1s-u4-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 45,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t18",
       "number": 18,
       "label": "합과 약분 뒤 조건으로 처음 분수",
       "sourceItemId": "5-1s-u4-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 45,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t19",
       "number": 19,
       "label": "최대공약수·최소공배수로 차가 가장 작은 분수",
       "sourceItemId": "5-1s-u4-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 45,
       "copyOfTypeId": "5-1-u4-t2-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t20",
       "number": 20,
       "label": "분모에 같은 수를 곱해 분자를 1로 만들기",
       "sourceItemId": "5-1s-u4-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 45,
       "copyOfTypeId": "5-1-u4-t2-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t21",
       "number": 21,
       "label": "분모가 정해진 분수 중 기약분수 세기",
       "sourceItemId": "5-1s-u4-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 45,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t22",
       "number": 22,
       "label": "규칙적인 기약분수 수열에서 자리 찾기",
       "sourceItemId": "5-1s-u4-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 45,
       "sourcePrintedPage": 45,
       "copyOfTypeId": "5-1-u4-t2-4",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u4-s3",
     "number": 3,
     "name": "통분과 분수의 크기 비교",
     "types": [
      {
       "id": "5-1s-u4-t23",
       "number": 23,
       "label": "두 분수 사이 등분과 세 분수 크기 비교",
       "sourceItemId": "5-1s-u4-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 46,
       "copyOfTypeId": "5-1-u4-t3-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t24",
       "number": 24,
       "label": "분자 차가 가장 작은 공통분모",
       "sourceItemId": "5-1s-u4-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 46,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t25",
       "number": 25,
       "label": "두 분수 사이 분수 개수로 분모 찾기",
       "sourceItemId": "5-1s-u4-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 46,
       "copyOfTypeId": "5-1-u4-t3-9",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t26",
       "number": 26,
       "label": "3에 가까운 순서로 가분수 놓기",
       "sourceItemId": "5-1s-u4-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 46,
       "copyOfTypeId": "5-1-u4-t3-8",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t27",
       "number": 27,
       "label": "두 분수 분자에 곱해 같게 만들기",
       "sourceItemId": "5-1s-u4-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 46,
       "sourcePrintedPage": 46,
       "copyOfTypeId": "5-1-u4-t3-4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t28",
       "number": 28,
       "label": "통분한 분모·분자 합차로 기약분수 찾기",
       "sourceItemId": "5-1s-u4-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 47,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t29",
       "number": 29,
       "label": "두 분수 사이를 등분하는 분수",
       "sourceItemId": "5-1s-u4-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 47,
       "copyOfTypeId": "5-1-u4-t3-2",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t30",
       "number": 30,
       "label": "세 분수를 큰 수부터 놓기",
       "sourceItemId": "5-1s-u4-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 47,
       "copyOfTypeId": "5-1-u4-t3-6",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t31",
       "number": 31,
       "label": "1에 가까운 분수 크기 비교",
       "sourceItemId": "5-1s-u4-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 47,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t32",
       "number": 32,
       "label": "통분하기 전 세 분수의 분모 합",
       "sourceItemId": "5-1s-u4-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 47,
       "copyOfTypeId": "5-1-u4-t3-7",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t33",
       "number": 33,
       "label": "분자가 정해진 두 분수 사이 분수 개수",
       "sourceItemId": "5-1s-u4-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 47,
       "sourcePrintedPage": 47,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u4-s4",
     "number": 4,
     "name": "조건에 맞는 분수 찾기",
     "types": [
      {
       "id": "5-1s-u4-t34",
       "number": 34,
       "label": "두 분수 사이에서 분자가 정해진 분수 모두 찾기",
       "sourceItemId": "5-1s-u4-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-1-u4-t4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t35",
       "number": 35,
       "label": "두 분수 사이에서 짝수 분모인 기약분수 찾기",
       "sourceItemId": "5-1s-u4-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-1-u4-t4-2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t36",
       "number": 36,
       "label": "분수 순서로 빈 분모 찾기",
       "sourceItemId": "5-1s-u4-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-1-u4-t4-8",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t37",
       "number": 37,
       "label": "두 분수 사이 분자가 정해진 기약분수 세기",
       "sourceItemId": "5-1s-u4-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 48,
       "copyOfTypeId": "5-1-u4-t4-3",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u4-t38",
       "number": 38,
       "label": "조건에 맞는 진분수 찾기",
       "sourceItemId": "5-1s-u4-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 48,
       "sourcePrintedPage": 48,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t39",
       "number": 39,
       "label": "부등식의 빈 분모 수의 합",
       "sourceItemId": "5-1s-u4-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 49,
       "copyOfTypeId": "5-1-u4-t4-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t40",
       "number": 40,
       "label": "두 분수 사이에서 분모가 정해진 분수 세기",
       "sourceItemId": "5-1s-u4-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 49,
       "copyOfTypeId": "5-1-u4-t4-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u4-t41",
       "number": 41,
       "label": "두 분수 사이 분자가 정해진 분수 세기",
       "sourceItemId": "5-1s-u4-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t42",
       "number": 42,
       "label": "두 분수 사이 분모가 정해진 기약분수 세기",
       "sourceItemId": "5-1s-u4-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t43",
       "number": 43,
       "label": "대분수 범위의 분모가 정해진 분수 세기",
       "sourceItemId": "5-1s-u4-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u4-t44",
       "number": 44,
       "label": "조건에 맞는 진분수 찾기",
       "sourceItemId": "5-1s-u4-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 49,
       "sourcePrintedPage": 49,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    }
   ]
  },
  {
   "id": "5-1s-u5",
   "number": 5,
   "name": "분수의 덧셈과 뺄셈",
   "subunits": [
    {
     "id": "5-1s-u5-s1",
     "number": 1,
     "name": "분수의 덧셈",
     "types": [
      {
       "id": "5-1s-u5-t1",
       "number": 1,
       "label": "분모가 다른 분수의 덧셈",
       "sourceItemId": "5-1s-u5-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 52,
       "copyOfTypeId": "5-1-u5-t1",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t2",
       "number": 2,
       "label": "여러 분수의 덧셈",
       "sourceItemId": "5-1s-u5-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 52,
       "copyOfTypeId": "5-1-u5-t1-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t3",
       "number": 3,
       "label": "수 카드로 만든 두 대분수의 합 최대",
       "sourceItemId": "5-1s-u5-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 52,
       "copyOfTypeId": "5-1-u5-t1-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t4",
       "number": 4,
       "label": "일의 양(세 사람)",
       "sourceItemId": "5-1s-u5-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 52,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t5",
       "number": 5,
       "label": "분모별 진분수 묶음의 합",
       "sourceItemId": "5-1s-u5-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 52,
       "sourcePrintedPage": 52,
       "copyOfTypeId": "5-1-u5-t1-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t6",
       "number": 6,
       "label": "분모가 다른 분수의 덧셈",
       "sourceItemId": "5-1s-u5-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 53,
       "copyOfTypeId": "5-1-u5-t1-9",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t7",
       "number": 7,
       "label": "두 분수 사이 등분점의 합",
       "sourceItemId": "5-1s-u5-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 53,
       "copyOfTypeId": "5-1-u5-t1-12",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t8",
       "number": 8,
       "label": "분수 시간 더하기(시각)",
       "sourceItemId": "5-1s-u5-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t9",
       "number": 9,
       "label": "자르는 시간과 쉬는 시간",
       "sourceItemId": "5-1s-u5-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t10",
       "number": 10,
       "label": "합이 자연수가 되는 기약분수",
       "sourceItemId": "5-1s-u5-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 53,
       "copyOfTypeId": "5-1-u5-t1-15",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t11",
       "number": 11,
       "label": "일의 양 비교",
       "sourceItemId": "5-1s-u5-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 53,
       "sourcePrintedPage": 53,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u5-s2",
     "number": 2,
     "name": "분수의 뺄셈",
     "types": [
      {
       "id": "5-1s-u5-t12",
       "number": 12,
       "label": "분모가 다른 분수의 뺄셈",
       "sourceItemId": "5-1s-u5-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-1-u5-t2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t13",
       "number": 13,
       "label": "골라서 더하고 빼기 최대",
       "sourceItemId": "5-1s-u5-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-1-u5-t2-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t14",
       "number": 14,
       "label": "같은 차로 늘어나는 대분수",
       "sourceItemId": "5-1s-u5-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-1-u5-t2-6",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t15",
       "number": 15,
       "label": "둘 다 좋아하지 않는 비율",
       "sourceItemId": "5-1s-u5-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 54,
       "copyOfTypeId": "5-1-u5-t2-7",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t16",
       "number": 16,
       "label": "두 수도꼭지와 배수구",
       "sourceItemId": "5-1s-u5-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 54,
       "sourcePrintedPage": 54,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t17",
       "number": 17,
       "label": "분수의 덧셈과 뺄셈 혼합",
       "sourceItemId": "5-1s-u5-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-1-u5-t2-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t18",
       "number": 18,
       "label": "가장 큰 수와 가장 작은 수의 차",
       "sourceItemId": "5-1s-u5-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-1-u5-t2-13",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t19",
       "number": 19,
       "label": "물의 일부를 쓰고 빈 통 무게",
       "sourceItemId": "5-1s-u5-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-1-u5-t2-14",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t20",
       "number": 20,
       "label": "□가 있는 분수 계산식",
       "sourceItemId": "5-1s-u5-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-1-u5-t2-15",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t21",
       "number": 21,
       "label": "거꾸로 몸무게 구하기",
       "sourceItemId": "5-1s-u5-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 55,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t22",
       "number": 22,
       "label": "수 카드로 만든 두 대분수의 차 최대",
       "sourceItemId": "5-1s-u5-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 55,
       "sourcePrintedPage": 55,
       "copyOfTypeId": "5-1-u5-t2-17",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u5-s3",
     "number": 3,
     "name": "식을 세워 풀기",
     "types": [
      {
       "id": "5-1s-u5-t23",
       "number": 23,
       "label": "정육면체 꼭짓점 분수 합",
       "sourceItemId": "5-1s-u5-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 56,
       "copyOfTypeId": "5-1-u5-t3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t24",
       "number": 24,
       "label": "차와 합으로 세 수 구하기",
       "sourceItemId": "5-1s-u5-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 56,
       "copyOfTypeId": "5-1-u5-t3-3",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t25",
       "number": 25,
       "label": "사용한 양과 남은 양의 차",
       "sourceItemId": "5-1s-u5-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 56,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t26",
       "number": 26,
       "label": "팔고 남은 양으로 전체 구하기",
       "sourceItemId": "5-1s-u5-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 56,
       "copyOfTypeId": "5-1-u5-t3-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t27",
       "number": 27,
       "label": "분수보다 몇 개 많은 두 종류",
       "sourceItemId": "5-1s-u5-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 56,
       "sourcePrintedPage": 56,
       "copyOfTypeId": "5-1-u5-t3-8",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t28",
       "number": 28,
       "label": "공통 □가 있는 분수 합",
       "sourceItemId": "5-1s-u5-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 57,
       "copyOfTypeId": "5-1-u5-t3-7",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t29",
       "number": 29,
       "label": "옮겨 담아 같아지는 물의 양",
       "sourceItemId": "5-1s-u5-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 57,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t30",
       "number": 30,
       "label": "분수와 양을 함께 쓰고 남은 양",
       "sourceItemId": "5-1s-u5-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 57,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t31",
       "number": 31,
       "label": "나누어 가진 구슬의 처음 개수",
       "sourceItemId": "5-1s-u5-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 57,
       "copyOfTypeId": "5-1-u5-t3-6",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t32",
       "number": 32,
       "label": "팔고 남은 양으로 전체 구하기",
       "sourceItemId": "5-1s-u5-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 57,
       "copyOfTypeId": "5-1-u5-t3-4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t33",
       "number": 33,
       "label": "둘 다 좋아하지 않는 학생 수로 전체",
       "sourceItemId": "5-1s-u5-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 57,
       "sourcePrintedPage": 57,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u5-s4",
     "number": 4,
     "name": "단위 분수와 부분 분수",
     "types": [
      {
       "id": "5-1s-u5-t34",
       "number": 34,
       "label": "단위분수 분해와 부분분수 합",
       "sourceItemId": "5-1s-u5-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 58,
       "copyOfTypeId": "5-1-u5-t4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t35",
       "number": 35,
       "label": "세 단위분수의 합",
       "sourceItemId": "5-1s-u5-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 58,
       "copyOfTypeId": "5-1-u5-t4-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t36",
       "number": 36,
       "label": "빈 분모 두 개 찾기",
       "sourceItemId": "5-1s-u5-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 58,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t37",
       "number": 37,
       "label": "두 단위분수의 합으로 나타내기",
       "sourceItemId": "5-1s-u5-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 58,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t38",
       "number": 38,
       "label": "부분분수로 합 구하기",
       "sourceItemId": "5-1s-u5-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 58,
       "sourcePrintedPage": 58,
       "copyOfTypeId": "5-1-u5-t4-5",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t39",
       "number": 39,
       "label": "합이 주어진 단위분수 세 개",
       "sourceItemId": "5-1s-u5-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 59,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t40",
       "number": 40,
       "label": "두 단위분수의 차",
       "sourceItemId": "5-1s-u5-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-1-u5-t4-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t41",
       "number": 41,
       "label": "세 단위분수의 합",
       "sourceItemId": "5-1s-u5-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-1-u5-t4-11",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u5-t42",
       "number": 42,
       "label": "부분분수 합을 차로 나타내기",
       "sourceItemId": "5-1s-u5-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-1-u5-t4-7",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u5-t43",
       "number": 43,
       "label": "1+단위분수 꼴의 합",
       "sourceItemId": "5-1s-u5-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 59,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u5-t44",
       "number": 44,
       "label": "부분분수로 합 구하기",
       "sourceItemId": "5-1s-u5-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 59,
       "sourcePrintedPage": 59,
       "copyOfTypeId": "5-1-u5-t4-5",
       "copyRelation": "same-structure"
      }
     ]
    }
   ]
  },
  {
   "id": "5-1s-u6",
   "number": 6,
   "name": "다각형의 둘레와 넓이",
   "subunits": [
    {
     "id": "5-1s-u6-s1",
     "number": 1,
     "name": "다각형의 둘레",
     "types": [
      {
       "id": "5-1s-u6-t1",
       "number": 1,
       "label": "정사각형을 잘라 낸 도형의 둘레",
       "sourceItemId": "5-1s-u6-e1-exploration",
       "sourceItemLabel": "개념탐구 1 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 62,
       "sourcePrintedPage": 62,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t2",
       "number": 2,
       "label": "직각으로 잘라 낸 도형의 둘레",
       "sourceItemId": "5-1s-u6-e1-example-1-1",
       "sourceItemLabel": "예제 1-1",
       "sourceSection": "example",
       "sourcePdfPage": 62,
       "sourcePrintedPage": 62,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t3",
       "number": 3,
       "label": "겹친 종이 두 곳의 둘레 합",
       "sourceItemId": "5-1s-u6-e1-example-1-2",
       "sourceItemLabel": "예제 1-2",
       "sourceSection": "example",
       "sourcePdfPage": 62,
       "sourcePrintedPage": 62,
       "copyOfTypeId": "5-1-u6-t1-3",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t4",
       "number": 4,
       "label": "이어 붙인 정사각형 둘레의 최대·최소",
       "sourceItemId": "5-1s-u6-e1-example-1-3",
       "sourceItemLabel": "예제 1-3",
       "sourceSection": "example",
       "sourcePdfPage": 62,
       "sourcePrintedPage": 62,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t5",
       "number": 5,
       "label": "잘라 만든 직사각형 둘레의 합",
       "sourceItemId": "5-1s-u6-e1-example-1-4",
       "sourceItemLabel": "예제 1-4",
       "sourceSection": "example",
       "sourcePdfPage": 62,
       "sourcePrintedPage": 62,
       "copyOfTypeId": "5-1-u6-t1-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t6",
       "number": 6,
       "label": "꺾인 도형의 둘레로 변 길이 구하기",
       "sourceItemId": "5-1s-u6-e1-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 63,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t7",
       "number": 7,
       "label": "잘라 만든 직사각형 둘레의 합",
       "sourceItemId": "5-1s-u6-e1-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 63,
       "sourcePrintedPage": 63,
       "copyOfTypeId": "5-1-u6-t1-4",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u6-t8",
       "number": 8,
       "label": "벽돌처럼 쌓은 정사각형의 둘레",
       "sourceItemId": "5-1s-u6-e1-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 63,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t9",
       "number": 9,
       "label": "정사각형 배치 속 직사각형의 둘레",
       "sourceItemId": "5-1s-u6-e1-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 63,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t10",
       "number": 10,
       "label": "붙인 정사각형 도형의 둘레",
       "sourceItemId": "5-1s-u6-e1-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 63,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t11",
       "number": 11,
       "label": "이어 붙인 정오각형의 둘레",
       "sourceItemId": "5-1s-u6-e1-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 63,
       "sourcePrintedPage": 63,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u6-s2",
     "number": 2,
     "name": "직사각형과 직각삼각형의 넓이",
     "types": [
      {
       "id": "5-1s-u6-t12",
       "number": 12,
       "label": "점판에 넓이가 정해진 정사각형 그리기",
       "sourceItemId": "5-1s-u6-e2-exploration",
       "sourceItemLabel": "개념탐구 2 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 64,
       "sourcePrintedPage": 64,
       "copyOfTypeId": "5-1-u6-t2",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t13",
       "number": 13,
       "label": "크기별 정사각형으로 된 직사각형",
       "sourceItemId": "5-1s-u6-e2-example-2-1",
       "sourceItemLabel": "예제 2-1",
       "sourceSection": "example",
       "sourcePdfPage": 64,
       "sourcePrintedPage": 64,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t14",
       "number": 14,
       "label": "점판 위 사각형 넓이",
       "sourceItemId": "5-1s-u6-e2-example-2-2",
       "sourceItemLabel": "예제 2-2",
       "sourceSection": "example",
       "sourcePdfPage": 64,
       "sourcePrintedPage": 64,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t15",
       "number": 15,
       "label": "넓이가 같도록 나눈 길이",
       "sourceItemId": "5-1s-u6-e2-example-2-3",
       "sourceItemLabel": "예제 2-3",
       "sourceSection": "example",
       "sourcePdfPage": 64,
       "sourcePrintedPage": 64,
       "copyOfTypeId": "5-1-u6-t2-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t16",
       "number": 16,
       "label": "겹쳐 이은 색종이 넓이",
       "sourceItemId": "5-1s-u6-e2-example-2-4",
       "sourceItemLabel": "예제 2-4",
       "sourceSection": "example",
       "sourcePdfPage": 64,
       "sourcePrintedPage": 64,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t17",
       "number": 17,
       "label": "둘레와 넓이로 직사각형 그리기",
       "sourceItemId": "5-1s-u6-e2-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 65,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t18",
       "number": 18,
       "label": "모눈 위 다각형 넓이",
       "sourceItemId": "5-1s-u6-e2-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 65,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t19",
       "number": 19,
       "label": "가운데점을 이어 만든 정사각형",
       "sourceItemId": "5-1s-u6-e2-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 65,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t20",
       "number": 20,
       "label": "넓이가 같은 두 도형으로 길이 찾기",
       "sourceItemId": "5-1s-u6-e2-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 65,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t21",
       "number": 21,
       "label": "넓이가 같은 직사각형으로 빈칸 구하기",
       "sourceItemId": "5-1s-u6-e2-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 65,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t22",
       "number": 22,
       "label": "직사각형 종이로 작은 직사각형 최대한 자르기",
       "sourceItemId": "5-1s-u6-e2-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 65,
       "sourcePrintedPage": 65,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u6-s3",
     "number": 3,
     "name": "평행사변형과 삼각형의 넓이",
     "types": [
      {
       "id": "5-1s-u6-t23",
       "number": 23,
       "label": "삼각형·평행사변형에서 일부를 뺀 넓이",
       "sourceItemId": "5-1s-u6-e3-exploration",
       "sourceItemLabel": "개념탐구 3 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 66,
       "sourcePrintedPage": 66,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t24",
       "number": 24,
       "label": "겹친 평행사변형과 직사각형에서 선분 길이",
       "sourceItemId": "5-1s-u6-e3-example-3-1",
       "sourceItemLabel": "예제 3-1",
       "sourceSection": "example",
       "sourcePdfPage": 66,
       "sourcePrintedPage": 66,
       "copyOfTypeId": "5-1-u6-t3-11",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t25",
       "number": 25,
       "label": "높이가 같은 삼각형들의 넓이 합",
       "sourceItemId": "5-1s-u6-e3-example-3-2",
       "sourceItemLabel": "예제 3-2",
       "sourceSection": "example",
       "sourcePdfPage": 66,
       "sourcePrintedPage": 66,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t26",
       "number": 26,
       "label": "직각이등변삼각형에서 작은 삼각형 빼기",
       "sourceItemId": "5-1s-u6-e3-example-3-3",
       "sourceItemLabel": "예제 3-3",
       "sourceSection": "example",
       "sourcePdfPage": 66,
       "sourcePrintedPage": 66,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t27",
       "number": 27,
       "label": "길을 낸 평행사변형의 남은 넓이",
       "sourceItemId": "5-1s-u6-e3-example-3-4",
       "sourceItemLabel": "예제 3-4",
       "sourceSection": "example",
       "sourcePdfPage": 66,
       "sourcePrintedPage": 66,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t28",
       "number": 28,
       "label": "평행사변형 안 삼각형으로 전체 넓이",
       "sourceItemId": "5-1s-u6-e3-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 67,
       "sourcePrintedPage": 67,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t29",
       "number": 29,
       "label": "길을 낸 평행사변형의 남은 넓이",
       "sourceItemId": "5-1s-u6-e3-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 67,
       "sourcePrintedPage": 67,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t30",
       "number": 30,
       "label": "평행사변형 안 삼각형으로 사다리꼴 넓이",
       "sourceItemId": "5-1s-u6-e3-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 67,
       "sourcePrintedPage": 67,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t31",
       "number": 31,
       "label": "두 높이로 평행사변형의 높이 구하기",
       "sourceItemId": "5-1s-u6-e3-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 67,
       "sourcePrintedPage": 67,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t32",
       "number": 32,
       "label": "두 높이로 변을 찾아 둘레 완성",
       "sourceItemId": "5-1s-u6-e3-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 67,
       "sourcePrintedPage": 67,
       "copyOfTypeId": "5-1-u6-t3-14",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t33",
       "number": 33,
       "label": "합동인 삼각형이 겹친 색칠 넓이",
       "sourceItemId": "5-1s-u6-e3-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 67,
       "sourcePrintedPage": 67,
       "copyOfTypeId": "5-1-u6-t3-9",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u6-s4",
     "number": 4,
     "name": "사다리꼴과 마름모의 넓이",
     "types": [
      {
       "id": "5-1s-u6-t34",
       "number": 34,
       "label": "사다리꼴과 마름모의 넓이",
       "sourceItemId": "5-1s-u6-e4-exploration",
       "sourceItemLabel": "개념탐구 4 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 68,
       "sourcePrintedPage": 68,
       "copyOfTypeId": "5-1-u6-t4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t35",
       "number": 35,
       "label": "넓이 비로 사다리꼴 속 길이 찾기",
       "sourceItemId": "5-1s-u6-e4-example-4-1",
       "sourceItemLabel": "예제 4-1",
       "sourceSection": "example",
       "sourcePdfPage": 68,
       "sourcePrintedPage": 68,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t36",
       "number": 36,
       "label": "오목한 도형을 사다리꼴 두 개로 나누기",
       "sourceItemId": "5-1s-u6-e4-example-4-2",
       "sourceItemLabel": "예제 4-2",
       "sourceSection": "example",
       "sourcePdfPage": 68,
       "sourcePrintedPage": 68,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t37",
       "number": 37,
       "label": "마름모에서 안쪽 사각형 빼기",
       "sourceItemId": "5-1s-u6-e4-example-4-3",
       "sourceItemLabel": "예제 4-3",
       "sourceSection": "example",
       "sourcePdfPage": 68,
       "sourcePrintedPage": 68,
       "copyOfTypeId": "5-1-u6-t4-4",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t38",
       "number": 38,
       "label": "같은 폭의 띠가 겹친 마름모 넓이",
       "sourceItemId": "5-1s-u6-e4-example-4-4",
       "sourceItemLabel": "예제 4-4",
       "sourceSection": "example",
       "sourcePdfPage": 68,
       "sourcePrintedPage": 68,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t39",
       "number": 39,
       "label": "평행선으로 사다리꼴 넓이 이등분",
       "sourceItemId": "5-1s-u6-e4-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 69,
       "sourcePrintedPage": 69,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t40",
       "number": 40,
       "label": "직각삼각형으로 사다리꼴 높이 찾기",
       "sourceItemId": "5-1s-u6-e4-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 69,
       "sourcePrintedPage": 69,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t41",
       "number": 41,
       "label": "접은 사다리꼴의 넓이",
       "sourceItemId": "5-1s-u6-e4-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 69,
       "sourcePrintedPage": 69,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t42",
       "number": 42,
       "label": "겹친 넓이 비로 마름모 넓이",
       "sourceItemId": "5-1s-u6-e4-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 69,
       "sourcePrintedPage": 69,
       "copyOfTypeId": "5-1-u6-t4-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t43",
       "number": 43,
       "label": "큰 마름모에서 작은 마름모 빼기",
       "sourceItemId": "5-1s-u6-e4-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 69,
       "sourcePrintedPage": 69,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t44",
       "number": 44,
       "label": "정사각형 대각선 위 점으로 색칠 넓이",
       "sourceItemId": "5-1s-u6-e4-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 69,
       "sourcePrintedPage": 69,
       "copyOfTypeId": "5-1-u6-t4-11",
       "copyRelation": "same"
      }
     ]
    },
    {
     "id": "5-1s-u6-s5",
     "number": 5,
     "name": "복잡한 도형의 넓이 ①",
     "types": [
      {
       "id": "5-1s-u6-t45",
       "number": 45,
       "label": "모눈 위 다각형의 넓이",
       "sourceItemId": "5-1s-u6-e5-exploration",
       "sourceItemLabel": "개념탐구 5 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 70,
       "sourcePrintedPage": 70,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t46",
       "number": 46,
       "label": "수선을 이용해 사각형 넓이 나누기",
       "sourceItemId": "5-1s-u6-e5-example-5-1",
       "sourceItemLabel": "예제 5-1",
       "sourceSection": "example",
       "sourcePdfPage": 70,
       "sourcePrintedPage": 70,
       "copyOfTypeId": "5-1-u6-t3-12",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t47",
       "number": 47,
       "label": "붙인 정사각형에서 대각선 위쪽 넓이",
       "sourceItemId": "5-1s-u6-e5-example-5-2",
       "sourceItemLabel": "예제 5-2",
       "sourceSection": "example",
       "sourcePdfPage": 70,
       "sourcePrintedPage": 70,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t48",
       "number": 48,
       "label": "붙인 정사각형 안 두 선 사이 넓이",
       "sourceItemId": "5-1s-u6-e5-example-5-3",
       "sourceItemLabel": "예제 5-3",
       "sourceSection": "example",
       "sourcePdfPage": 70,
       "sourcePrintedPage": 70,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t49",
       "number": 49,
       "label": "사다리꼴에서 삼각형을 뺀 밭 넓이",
       "sourceItemId": "5-1s-u6-e5-example-5-4",
       "sourceItemLabel": "예제 5-4",
       "sourceSection": "example",
       "sourcePdfPage": 70,
       "sourcePrintedPage": 70,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t50",
       "number": 50,
       "label": "모눈 도형에서 구멍 빼기",
       "sourceItemId": "5-1s-u6-e5-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 71,
       "sourcePrintedPage": 71,
       "copyOfTypeId": "5-1-u6-t5-6",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t51",
       "number": 51,
       "label": "수선을 이용해 사각형 넓이 나누기",
       "sourceItemId": "5-1s-u6-e5-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 71,
       "sourcePrintedPage": 71,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t52",
       "number": 52,
       "label": "삼각형 넓이로 길이를 찾아 사다리꼴 넓이",
       "sourceItemId": "5-1s-u6-e5-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 71,
       "sourcePrintedPage": 71,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t53",
       "number": 53,
       "label": "붙인 정사각형 속 삼각형 넓이",
       "sourceItemId": "5-1s-u6-e5-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 71,
       "sourcePrintedPage": 71,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t54",
       "number": 54,
       "label": "직사각형 안 두 선 사이 사다리꼴",
       "sourceItemId": "5-1s-u6-e5-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 71,
       "sourcePrintedPage": 71,
       "copyOfTypeId": "5-1-u6-t5-11",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t55",
       "number": 55,
       "label": "계단 직사각형 위 삼각형 넓이",
       "sourceItemId": "5-1s-u6-e5-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 71,
       "sourcePrintedPage": 71,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u6-s6",
     "number": 6,
     "name": "복잡한 도형의 넓이 ②",
     "types": [
      {
       "id": "5-1s-u6-t56",
       "number": 56,
       "label": "움직이는 직사각형과 사다리꼴의 겹친 넓이",
       "sourceItemId": "5-1s-u6-e6-exploration",
       "sourceItemLabel": "개념탐구 6 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 72,
       "sourcePrintedPage": 72,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t57",
       "number": 57,
       "label": "길을 잘라 낸 종이의 남은 넓이",
       "sourceItemId": "5-1s-u6-e6-example-6-1",
       "sourceItemLabel": "예제 6-1",
       "sourceSection": "example",
       "sourcePdfPage": 72,
       "sourcePrintedPage": 72,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t58",
       "number": 58,
       "label": "X자 띠의 넓이",
       "sourceItemId": "5-1s-u6-e6-example-6-2",
       "sourceItemLabel": "예제 6-2",
       "sourceSection": "example",
       "sourcePdfPage": 72,
       "sourcePrintedPage": 72,
       "copyOfTypeId": "5-1-u6-t6-9",
       "copyRelation": "same"
      },
      {
       "id": "5-1s-u6-t59",
       "number": 59,
       "label": "겹친 직사각형과 정사각형",
       "sourceItemId": "5-1s-u6-e6-example-6-3",
       "sourceItemLabel": "예제 6-3",
       "sourceSection": "example",
       "sourcePdfPage": 72,
       "sourcePrintedPage": 72,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t60",
       "number": 60,
       "label": "길의 넓이로 가로를 찾아 남은 넓이",
       "sourceItemId": "5-1s-u6-e6-example-6-4",
       "sourceItemLabel": "예제 6-4",
       "sourceSection": "example",
       "sourcePdfPage": 72,
       "sourcePrintedPage": 72,
       "copyOfTypeId": "5-1-u6-t6-7",
       "copyRelation": "same-structure"
      },
      {
       "id": "5-1s-u6-t61",
       "number": 61,
       "label": "길을 잘라 낸 종이의 남은 넓이",
       "sourceItemId": "5-1s-u6-e6-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 73,
       "sourcePrintedPage": 73,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t62",
       "number": 62,
       "label": "겹친 두 정사각형",
       "sourceItemId": "5-1s-u6-e6-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 73,
       "sourcePrintedPage": 73,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t63",
       "number": 63,
       "label": "마주 움직이는 삼각형의 겹친 넓이",
       "sourceItemId": "5-1s-u6-e6-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 73,
       "sourcePrintedPage": 73,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t64",
       "number": 64,
       "label": "테트로미노로 덮기",
       "sourceItemId": "5-1s-u6-e6-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 73,
       "sourcePrintedPage": 73,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t65",
       "number": 65,
       "label": "정사각형에서 홈을 뺀 넓이",
       "sourceItemId": "5-1s-u6-e6-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 73,
       "sourcePrintedPage": 73,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t66",
       "number": 66,
       "label": "길의 넓이로 세로를 찾아 남은 넓이",
       "sourceItemId": "5-1s-u6-e6-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 73,
       "sourcePrintedPage": 73,
       "copyOfTypeId": "5-1-u6-t6-7",
       "copyRelation": "same-structure"
      }
     ]
    },
    {
     "id": "5-1s-u6-s7",
     "number": 7,
     "name": "다각형의 둘레와 넓이",
     "types": [
      {
       "id": "5-1s-u6-t67",
       "number": 67,
       "label": "바람개비 배치 직사각형으로 정사각형 넓이",
       "sourceItemId": "5-1s-u6-e7-exploration",
       "sourceItemLabel": "개념탐구 7 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 74,
       "sourcePrintedPage": 74,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t68",
       "number": 68,
       "label": "둘레가 같은 두 도형의 넓이 차",
       "sourceItemId": "5-1s-u6-e7-example-7-1",
       "sourceItemLabel": "예제 7-1",
       "sourceSection": "example",
       "sourcePdfPage": 74,
       "sourcePrintedPage": 74,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t69",
       "number": 69,
       "label": "넓이를 유지하며 경계를 곧게",
       "sourceItemId": "5-1s-u6-e7-example-7-2",
       "sourceItemLabel": "예제 7-2",
       "sourceSection": "example",
       "sourcePdfPage": 74,
       "sourcePrintedPage": 74,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t70",
       "number": 70,
       "label": "색칠한 정사각형의 둘레로 도화지 넓이",
       "sourceItemId": "5-1s-u6-e7-example-7-3",
       "sourceItemLabel": "예제 7-3",
       "sourceSection": "example",
       "sourcePdfPage": 74,
       "sourcePrintedPage": 74,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t71",
       "number": 71,
       "label": "같은 직사각형으로 나눈 정사각형",
       "sourceItemId": "5-1s-u6-e7-example-7-4",
       "sourceItemLabel": "예제 7-4",
       "sourceSection": "example",
       "sourcePdfPage": 74,
       "sourcePrintedPage": 74,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t72",
       "number": 72,
       "label": "같은 직사각형으로 나눈 정사각형",
       "sourceItemId": "5-1s-u6-e7-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 75,
       "sourcePrintedPage": 75,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t73",
       "number": 73,
       "label": "늘어난 넓이로 정사각형 한 변 구하기",
       "sourceItemId": "5-1s-u6-e7-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 75,
       "sourcePrintedPage": 75,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t74",
       "number": 74,
       "label": "붙인 도형의 넓이로 둘레 구하기",
       "sourceItemId": "5-1s-u6-e7-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 75,
       "sourcePrintedPage": 75,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t75",
       "number": 75,
       "label": "대각선 위의 점으로 나눈 직사각형",
       "sourceItemId": "5-1s-u6-e7-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 75,
       "sourcePrintedPage": 75,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t76",
       "number": 76,
       "label": "붙인 정사각형 도형의 둘레로 넓이",
       "sourceItemId": "5-1s-u6-e7-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 75,
       "sourcePrintedPage": 75,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t77",
       "number": 77,
       "label": "정사각형으로 나눈 직사각형 넓이",
       "sourceItemId": "5-1s-u6-e7-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 75,
       "sourcePrintedPage": 75,
       "copyOfTypeId": null,
       "copyRelation": null
      }
     ]
    },
    {
     "id": "5-1s-u6-s8",
     "number": 8,
     "name": "높이가 같은 삼각형의 성질",
     "types": [
      {
       "id": "5-1s-u6-t78",
       "number": 78,
       "label": "높이가 같은 삼각형의 넓이 비",
       "sourceItemId": "5-1s-u6-e8-exploration",
       "sourceItemLabel": "개념탐구 8 본문",
       "sourceSection": "exploration",
       "sourcePdfPage": 76,
       "sourcePrintedPage": 76,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t79",
       "number": 79,
       "label": "높이가 같은 삼각형의 넓이 비",
       "sourceItemId": "5-1s-u6-e8-example-8-1",
       "sourceItemLabel": "예제 8-1",
       "sourceSection": "example",
       "sourcePdfPage": 76,
       "sourcePrintedPage": 76,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t80",
       "number": 80,
       "label": "넓이 비로 사다리꼴 윗변 찾기",
       "sourceItemId": "5-1s-u6-e8-example-8-2",
       "sourceItemLabel": "예제 8-2",
       "sourceSection": "example",
       "sourcePdfPage": 76,
       "sourcePrintedPage": 76,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t81",
       "number": 81,
       "label": "변을 등분한 점으로 만든 삼각형",
       "sourceItemId": "5-1s-u6-e8-example-8-3",
       "sourceItemLabel": "예제 8-3",
       "sourceSection": "example",
       "sourcePdfPage": 76,
       "sourcePrintedPage": 76,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t82",
       "number": 82,
       "label": "평행사변형 대각선 위 점으로 넓이 비",
       "sourceItemId": "5-1s-u6-e8-example-8-4",
       "sourceItemLabel": "예제 8-4",
       "sourceSection": "example",
       "sourcePdfPage": 76,
       "sourcePrintedPage": 76,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t83",
       "number": 83,
       "label": "높이가 같은 삼각형의 넓이 비",
       "sourceItemId": "5-1s-u6-e8-mission-1",
       "sourceItemLabel": "Mission 1",
       "sourceSection": "mission",
       "sourcePdfPage": 77,
       "sourcePrintedPage": 77,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t84",
       "number": 84,
       "label": "높이가 같은 삼각형 넓이 차로 높이 구하기",
       "sourceItemId": "5-1s-u6-e8-mission-2",
       "sourceItemLabel": "Mission 2",
       "sourceSection": "mission",
       "sourcePdfPage": 77,
       "sourcePrintedPage": 77,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t85",
       "number": 85,
       "label": "직사각형 안 사각형 넓이",
       "sourceItemId": "5-1s-u6-e8-mission-3",
       "sourceItemLabel": "Mission 3",
       "sourceSection": "mission",
       "sourcePdfPage": 77,
       "sourcePrintedPage": 77,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t86",
       "number": 86,
       "label": "넓이가 같은 삼각형 세기",
       "sourceItemId": "5-1s-u6-e8-mission-4",
       "sourceItemLabel": "Mission 4",
       "sourceSection": "mission",
       "sourcePdfPage": 77,
       "sourcePrintedPage": 77,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t87",
       "number": 87,
       "label": "변의 비로 삼각형 넓이 구하기",
       "sourceItemId": "5-1s-u6-e8-mission-5",
       "sourceItemLabel": "Mission 5",
       "sourceSection": "mission",
       "sourcePdfPage": 77,
       "sourcePrintedPage": 77,
       "copyOfTypeId": null,
       "copyRelation": null
      },
      {
       "id": "5-1s-u6-t88",
       "number": 88,
       "label": "선분으로 사다리꼴 넓이 이등분",
       "sourceItemId": "5-1s-u6-e8-mission-6",
       "sourceItemLabel": "Mission 6",
       "sourceSection": "mission",
       "sourcePdfPage": 77,
       "sourcePrintedPage": 77,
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
// 2026-11-29: 5-2 실력 교재 검증 3문항(묶음 u1). 키는 실력 원문 id(5-2s-…). pool[0]은 원문(황소수학 초등 실력 5-2), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// u1(수의 범위와 어림하기) 15항목. 답은 scratchpad poolwork-u1/verify.py로 완전 탐색·직접 계산해 대조했다.
(function (root) {
  "use strict";
  const POOLS = {
 "5-2s-u1-e1-example-1-1": {
  "key": "silryeok52U1E1Example11",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 수의 범위에 속하는 자연수의 개수를 구하세요.</p><ol class=\"source-subquestions\"><li>13 이상 25 이하</li><li>8 이상 24 미만</li><li>29 초과 40 이하</li><li>17 초과 32 미만</li></ol>",
    "answer": "(1) 13개 / (2) 16개 / (3) 11개 / (4) 14개",
    "solution": "<ol><li>이상과 이하는 경계의 수를 포함하고, 초과와 미만은 경계의 수를 포함하지 않습니다.</li><li>(1) 13 이상 25 이하인 자연수는 13부터 25까지이므로 25 − 13 + 1 = 13(개)입니다.</li><li>(2) 8 이상 24 미만인 자연수는 8부터 23까지이므로 23 − 8 + 1 = 16(개)입니다.</li><li>(3) 29 초과 40 이하인 자연수는 30부터 40까지이므로 40 − 30 + 1 = 11(개)입니다.</li><li>(4) 17 초과 32 미만인 자연수는 18부터 31까지이므로 31 − 18 + 1 = 14(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 수의 범위에 속하는 자연수의 개수를 구하세요.</p><ol class=\"source-subquestions\"><li>21 이상 34 이하</li><li>12 이상 30 미만</li><li>35 초과 47 이하</li><li>26 초과 43 미만</li></ol>",
    "answer": "(1) 14개 / (2) 18개 / (3) 12개 / (4) 16개",
    "solution": "<ol><li>이상과 이하는 경계의 수를 포함하고, 초과와 미만은 경계의 수를 포함하지 않습니다.</li><li>(1) 21 이상 34 이하인 자연수는 21부터 34까지이므로 34 − 21 + 1 = 14(개)입니다.</li><li>(2) 12 이상 30 미만인 자연수는 12부터 29까지이므로 29 − 12 + 1 = 18(개)입니다.</li><li>(3) 35 초과 47 이하인 자연수는 36부터 47까지이므로 47 − 36 + 1 = 12(개)입니다.</li><li>(4) 26 초과 43 미만인 자연수는 27부터 42까지이므로 42 − 27 + 1 = 16(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 수의 범위에 속하는 자연수의 개수를 구하세요.</p><ol class=\"source-subquestions\"><li>47 이상 62 이하</li><li>15 이상 34 미만</li><li>52 초과 60 이하</li><li>39 초과 51 미만</li></ol>",
    "answer": "(1) 16개 / (2) 19개 / (3) 8개 / (4) 11개",
    "solution": "<ol><li>이상과 이하는 경계의 수를 포함하고, 초과와 미만은 경계의 수를 포함하지 않습니다.</li><li>(1) 47 이상 62 이하인 자연수는 47부터 62까지이므로 62 − 47 + 1 = 16(개)입니다.</li><li>(2) 15 이상 34 미만인 자연수는 15부터 33까지이므로 33 − 15 + 1 = 19(개)입니다.</li><li>(3) 52 초과 60 이하인 자연수는 53부터 60까지이므로 60 − 53 + 1 = 8(개)입니다.</li><li>(4) 39 초과 51 미만인 자연수는 40부터 50까지이므로 50 − 40 + 1 = 11(개)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e1-mission-2": {
  "key": "silryeok52U1E1Mission2",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 식의 □ 안에 들어갈 수의 범위를 이상, 이하, 초과, 미만을 사용하여 나타내세요.</p><ol class=\"source-subquestions\"><li>□ − 26 &gt; 14</li><li>0 &lt; 25 − □ &lt; 9</li><li>9 &lt; □ − 5 &lt; 13</li></ol>",
    "answer": "(1) 40 초과 / (2) 16 초과 25 미만 / (3) 14 초과 18 미만",
    "solution": "<ol><li>(1) □ − 26의 값이 14보다 커야 하므로 □는 14 + 26 = 40보다 커야 합니다. 따라서 □는 40 초과입니다.</li><li>(2) 25 − □ &gt; 0이므로 □는 25보다 작아야 하고, 25 − □ &lt; 9이므로 □는 25 − 9 = 16보다 커야 합니다. 따라서 □는 16 초과 25 미만입니다.</li><li>(3) □ − 5의 값이 9보다 크고 13보다 작아야 하므로 □는 9 + 5 = 14보다 크고 13 + 5 = 18보다 작아야 합니다. 따라서 □는 14 초과 18 미만입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 식의 □ 안에 들어갈 수의 범위를 이상, 이하, 초과, 미만을 사용하여 나타내세요.</p><ol class=\"source-subquestions\"><li>□ − 18 &gt; 23</li><li>0 &lt; 31 − □ &lt; 12</li><li>7 &lt; □ − 4 &lt; 15</li></ol>",
    "answer": "(1) 41 초과 / (2) 19 초과 31 미만 / (3) 11 초과 19 미만",
    "solution": "<ol><li>(1) □ − 18의 값이 23보다 커야 하므로 □는 23 + 18 = 41보다 커야 합니다. 따라서 □는 41 초과입니다.</li><li>(2) 31 − □ &gt; 0이므로 □는 31보다 작아야 하고, 31 − □ &lt; 12이므로 □는 31 − 12 = 19보다 커야 합니다. 따라서 □는 19 초과 31 미만입니다.</li><li>(3) □ − 4의 값이 7보다 크고 15보다 작아야 하므로 □는 7 + 4 = 11보다 크고 15 + 4 = 19보다 작아야 합니다. 따라서 □는 11 초과 19 미만입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 식의 □ 안에 들어갈 수의 범위를 이상, 이하, 초과, 미만을 사용하여 나타내세요.</p><ol class=\"source-subquestions\"><li>□ − 35 &gt; 19</li><li>0 &lt; 40 − □ &lt; 16</li><li>12 &lt; □ − 8 &lt; 20</li></ol>",
    "answer": "(1) 54 초과 / (2) 24 초과 40 미만 / (3) 20 초과 28 미만",
    "solution": "<ol><li>(1) □ − 35의 값이 19보다 커야 하므로 □는 19 + 35 = 54보다 커야 합니다. 따라서 □는 54 초과입니다.</li><li>(2) 40 − □ &gt; 0이므로 □는 40보다 작아야 하고, 40 − □ &lt; 16이므로 □는 40 − 16 = 24보다 커야 합니다. 따라서 □는 24 초과 40 미만입니다.</li><li>(3) □ − 8의 값이 12보다 크고 20보다 작아야 하므로 □는 12 + 8 = 20보다 크고 20 + 8 = 28보다 작아야 합니다. 따라서 □는 20 초과 28 미만입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e1-mission-3": {
  "key": "silryeok52U1E1Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>한 변의 길이가 12cm 초과 17cm 미만인 정사각형이 있습니다. 이 정사각형의 둘레의 길이의 범위를 초과와 미만으로 나타내세요.</p>",
    "answer": "48cm 초과 68cm 미만",
    "solution": "<ol><li>정사각형의 둘레는 (한 변의 길이) × 4입니다.</li><li>한 변의 길이가 12cm보다 길므로 둘레는 12 × 4 = 48(cm)보다 깁니다.</li><li>한 변의 길이가 17cm보다 짧으므로 둘레는 17 × 4 = 68(cm)보다 짧습니다.</li><li>따라서 둘레의 길이의 범위는 48cm 초과 68cm 미만입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 변의 길이가 9cm 초과 15cm 미만인 정사각형이 있습니다. 이 정사각형의 둘레의 길이의 범위를 초과와 미만으로 나타내세요.</p>",
    "answer": "36cm 초과 60cm 미만",
    "solution": "<ol><li>정사각형의 둘레는 (한 변의 길이) × 4입니다.</li><li>한 변의 길이가 9cm보다 길므로 둘레는 9 × 4 = 36(cm)보다 깁니다.</li><li>한 변의 길이가 15cm보다 짧으므로 둘레는 15 × 4 = 60(cm)보다 짧습니다.</li><li>따라서 둘레의 길이의 범위는 36cm 초과 60cm 미만입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 변의 길이가 14cm 초과 21cm 미만인 정사각형이 있습니다. 이 정사각형의 둘레의 길이의 범위를 초과와 미만으로 나타내세요.</p>",
    "answer": "56cm 초과 84cm 미만",
    "solution": "<ol><li>정사각형의 둘레는 (한 변의 길이) × 4입니다.</li><li>한 변의 길이가 14cm보다 길므로 둘레는 14 × 4 = 56(cm)보다 깁니다.</li><li>한 변의 길이가 21cm보다 짧으므로 둘레는 21 × 4 = 84(cm)보다 짧습니다.</li><li>따라서 둘레의 길이의 범위는 56cm 초과 84cm 미만입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e2-example-2-4": {
  "key": "silryeok52U1E2Example24",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>수 카드 5장을 사용하여 다섯 자리 수를 만들려고 합니다. 만들 수 있는 수 중에서 반올림하여 천의 자리까지 나타내면 27000이 되는 수는 모두 몇 개인지 구해 보세요.</p><div class=\"number-cards\"><span class=\"number-card\">0</span><span class=\"number-card\">2</span><span class=\"number-card\">3</span><span class=\"number-card\">6</span><span class=\"number-card\">7</span></div>",
    "answer": "6개",
    "solution": "<ol><li>반올림하여 천의 자리까지 나타내면 27000이 되는 수는 26500 이상 27500 미만인 수입니다.</li><li>수 카드로 만들 수 있는 수 중에서 26□□□ 꼴이면서 백의 자리 숫자가 5 이상인 수는 26703, 26730으로 2개입니다.</li><li>27□□□ 꼴이면서 백의 자리 숫자가 5 미만인 수는 27036, 27063, 27306, 27360으로 4개입니다.</li><li>따라서 모두 6개입니다.</li></ol>"
   },
   {
    "prompt": "<p>수 카드 5장을 사용하여 다섯 자리 수를 만들려고 합니다. 만들 수 있는 수 중에서 반올림하여 천의 자리까지 나타내면 51000이 되는 수는 모두 몇 개인지 구해 보세요.</p><div class=\"number-cards\"><span class=\"number-card\">0</span><span class=\"number-card\">1</span><span class=\"number-card\">4</span><span class=\"number-card\">5</span><span class=\"number-card\">8</span></div>",
    "answer": "6개",
    "solution": "<ol><li>반올림하여 천의 자리까지 나타내면 51000이 되는 수는 50500 이상 51500 미만인 수입니다.</li><li>수 카드로 만들 수 있는 수 중에서 50□□□ 꼴이면서 백의 자리 숫자가 5 이상인 수는 50814, 50841으로 2개입니다.</li><li>51□□□ 꼴이면서 백의 자리 숫자가 5 미만인 수는 51048, 51084, 51408, 51480으로 4개입니다.</li><li>따라서 모두 6개입니다.</li></ol>"
   },
   {
    "prompt": "<p>수 카드 5장을 사용하여 다섯 자리 수를 만들려고 합니다. 만들 수 있는 수 중에서 반올림하여 천의 자리까지 나타내면 35000이 되는 수는 모두 몇 개인지 구해 보세요.</p><div class=\"number-cards\"><span class=\"number-card\">0</span><span class=\"number-card\">3</span><span class=\"number-card\">4</span><span class=\"number-card\">5</span><span class=\"number-card\">8</span></div>",
    "answer": "8개",
    "solution": "<ol><li>반올림하여 천의 자리까지 나타내면 35000이 되는 수는 34500 이상 35500 미만인 수입니다.</li><li>수 카드로 만들 수 있는 수 중에서 34□□□ 꼴이면서 백의 자리 숫자가 5 이상인 수는 34508, 34580, 34805, 34850으로 4개입니다.</li><li>35□□□ 꼴이면서 백의 자리 숫자가 5 미만인 수는 35048, 35084, 35408, 35480으로 4개입니다.</li><li>따라서 모두 8개입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e2-mission-1": {
  "key": "silryeok52U1E2Mission1",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음의 수를 어림하여 주어진 자리까지 나타내세요.</p><table class=\"problem-table\"><thead><tr><th>주어진 수</th><th style=\"white-space:nowrap\">47001</th><th style=\"white-space:nowrap\">50309</th><th style=\"white-space:nowrap\">98000</th></tr></thead><tbody><tr><th>버림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>버림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>버림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "버림 만: 40000, 50000, 90000 / 반올림 만: 50000, 50000, 100000 / 올림 만: 50000, 60000, 100000 / 버림 천: 47000, 50000, 98000 / 반올림 천: 47000, 50000, 98000 / 올림 천: 48000, 51000, 98000 / 버림 백: 47000, 50300, 98000 / 반올림 백: 47000, 50300, 98000 / 올림 백: 47100, 50400, 98000",
    "solution": "<ol><li>버림은 구하려는 자리 아래 수를 모두 0으로 나타내고, 올림은 구하려는 자리 아래 수가 0이 아니면 구하려는 자리 숫자를 1 크게 하고 아래 수를 0으로 나타냅니다.</li><li>반올림은 구하려는 자리 바로 아래 자리 숫자가 0, 1, 2, 3, 4이면 버리고, 5, 6, 7, 8, 9이면 올립니다.</li><li>47001: 버림(만) 40000, 반올림(만) 50000, 올림(만) 50000, 버림(천) 47000, 반올림(천) 47000, 올림(천) 48000, 버림(백) 47000, 반올림(백) 47000, 올림(백) 47100입니다.</li><li>50309: 버림(만) 50000, 반올림(만) 50000, 올림(만) 60000, 버림(천) 50000, 반올림(천) 50000, 올림(천) 51000, 버림(백) 50300, 반올림(백) 50300, 올림(백) 50400입니다.</li><li>98000: 버림(만) 90000, 반올림(만) 100000, 올림(만) 100000, 버림(천) 98000, 반올림(천) 98000, 올림(천) 98000, 버림(백) 98000, 반올림(백) 98000, 올림(백) 98000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 수를 어림하여 주어진 자리까지 나타내세요.</p><table class=\"problem-table\"><thead><tr><th>주어진 수</th><th style=\"white-space:nowrap\">63040</th><th style=\"white-space:nowrap\">81709</th><th style=\"white-space:nowrap\">39000</th></tr></thead><tbody><tr><th>버림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>버림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>버림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "버림 만: 60000, 80000, 30000 / 반올림 만: 60000, 80000, 40000 / 올림 만: 70000, 90000, 40000 / 버림 천: 63000, 81000, 39000 / 반올림 천: 63000, 82000, 39000 / 올림 천: 64000, 82000, 39000 / 버림 백: 63000, 81700, 39000 / 반올림 백: 63000, 81700, 39000 / 올림 백: 63100, 81800, 39000",
    "solution": "<ol><li>버림은 구하려는 자리 아래 수를 모두 0으로 나타내고, 올림은 구하려는 자리 아래 수가 0이 아니면 구하려는 자리 숫자를 1 크게 하고 아래 수를 0으로 나타냅니다.</li><li>반올림은 구하려는 자리 바로 아래 자리 숫자가 0, 1, 2, 3, 4이면 버리고, 5, 6, 7, 8, 9이면 올립니다.</li><li>63040: 버림(만) 60000, 반올림(만) 60000, 올림(만) 70000, 버림(천) 63000, 반올림(천) 63000, 올림(천) 64000, 버림(백) 63000, 반올림(백) 63000, 올림(백) 63100입니다.</li><li>81709: 버림(만) 80000, 반올림(만) 80000, 올림(만) 90000, 버림(천) 81000, 반올림(천) 82000, 올림(천) 82000, 버림(백) 81700, 반올림(백) 81700, 올림(백) 81800입니다.</li><li>39000: 버림(만) 30000, 반올림(만) 40000, 올림(만) 40000, 버림(천) 39000, 반올림(천) 39000, 올림(천) 39000, 버림(백) 39000, 반올림(백) 39000, 올림(백) 39000입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음의 수를 어림하여 주어진 자리까지 나타내세요.</p><table class=\"problem-table\"><thead><tr><th>주어진 수</th><th style=\"white-space:nowrap\">24005</th><th style=\"white-space:nowrap\">70860</th><th style=\"white-space:nowrap\">69000</th></tr></thead><tbody><tr><th>버림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 만의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>버림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 천의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>버림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>반올림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr><tr><th>올림하여 백의 자리까지 나타내기</th><td></td><td></td><td></td></tr></tbody></table>",
    "answer": "버림 만: 20000, 70000, 60000 / 반올림 만: 20000, 70000, 70000 / 올림 만: 30000, 80000, 70000 / 버림 천: 24000, 70000, 69000 / 반올림 천: 24000, 71000, 69000 / 올림 천: 25000, 71000, 69000 / 버림 백: 24000, 70800, 69000 / 반올림 백: 24000, 70900, 69000 / 올림 백: 24100, 70900, 69000",
    "solution": "<ol><li>버림은 구하려는 자리 아래 수를 모두 0으로 나타내고, 올림은 구하려는 자리 아래 수가 0이 아니면 구하려는 자리 숫자를 1 크게 하고 아래 수를 0으로 나타냅니다.</li><li>반올림은 구하려는 자리 바로 아래 자리 숫자가 0, 1, 2, 3, 4이면 버리고, 5, 6, 7, 8, 9이면 올립니다.</li><li>24005: 버림(만) 20000, 반올림(만) 20000, 올림(만) 30000, 버림(천) 24000, 반올림(천) 24000, 올림(천) 25000, 버림(백) 24000, 반올림(백) 24000, 올림(백) 24100입니다.</li><li>70860: 버림(만) 70000, 반올림(만) 70000, 올림(만) 80000, 버림(천) 70000, 반올림(천) 71000, 올림(천) 71000, 버림(백) 70800, 반올림(백) 70900, 올림(백) 70900입니다.</li><li>69000: 버림(만) 60000, 반올림(만) 70000, 올림(만) 70000, 버림(천) 69000, 반올림(천) 69000, 올림(천) 69000, 버림(백) 69000, 반올림(백) 69000, 올림(백) 69000입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e2-mission-2": {
  "key": "silryeok52U1E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음은 어느 영화의 월별 관객 수를 나타낸 것입니다. 반올림하여 천의 자리까지 나타낸 관객 수와 올림하여 천의 자리까지 나타낸 관객 수가 같은 달은 몇 월인지 모두 쓰세요.</p><table class=\"problem-table\"><thead><tr><th style=\"padding:6px 4px;white-space:nowrap\">월</th><th style=\"padding:6px 4px;white-space:nowrap\">6</th><th style=\"padding:6px 4px;white-space:nowrap\">7</th><th style=\"padding:6px 4px;white-space:nowrap\">8</th><th style=\"padding:6px 4px;white-space:nowrap\">9</th><th style=\"padding:6px 4px;white-space:nowrap\">10</th></tr></thead><tbody><tr><th style=\"padding:6px 4px;white-space:nowrap\">관객수(명)</th><td style=\"padding:6px 4px;white-space:nowrap\">13498</td><td style=\"padding:6px 4px;white-space:nowrap\">23001</td><td style=\"padding:6px 4px;white-space:nowrap\">34980</td><td style=\"padding:6px 4px;white-space:nowrap\">22552</td><td style=\"padding:6px 4px;white-space:nowrap\">10023</td></tr></tbody></table>",
    "answer": "8월, 9월",
    "solution": "<ol><li>각 달의 관객 수를 반올림, 올림하여 천의 자리까지 나타냅니다.</li><li>6월: 반올림 13000, 올림 14000 → 다릅니다.</li><li>7월: 반올림 23000, 올림 24000 → 다릅니다.</li><li>8월: 반올림 35000, 올림 35000 → 같습니다.</li><li>9월: 반올림 23000, 올림 23000 → 같습니다.</li><li>10월: 반올림 10000, 올림 11000 → 다릅니다.</li><li>따라서 두 수가 같은 달은 8월, 9월입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 어느 영화의 월별 관객 수를 나타낸 것입니다. 반올림하여 천의 자리까지 나타낸 관객 수와 올림하여 천의 자리까지 나타낸 관객 수가 같은 달은 몇 월인지 모두 쓰세요.</p><table class=\"problem-table\"><thead><tr><th style=\"padding:6px 4px;white-space:nowrap\">월</th><th style=\"padding:6px 4px;white-space:nowrap\">6</th><th style=\"padding:6px 4px;white-space:nowrap\">7</th><th style=\"padding:6px 4px;white-space:nowrap\">8</th><th style=\"padding:6px 4px;white-space:nowrap\">9</th><th style=\"padding:6px 4px;white-space:nowrap\">10</th></tr></thead><tbody><tr><th style=\"padding:6px 4px;white-space:nowrap\">관객수(명)</th><td style=\"padding:6px 4px;white-space:nowrap\">21307</td><td style=\"padding:6px 4px;white-space:nowrap\">15620</td><td style=\"padding:6px 4px;white-space:nowrap\">32094</td><td style=\"padding:6px 4px;white-space:nowrap\">28750</td><td style=\"padding:6px 4px;white-space:nowrap\">19001</td></tr></tbody></table>",
    "answer": "7월, 9월",
    "solution": "<ol><li>각 달의 관객 수를 반올림, 올림하여 천의 자리까지 나타냅니다.</li><li>6월: 반올림 21000, 올림 22000 → 다릅니다.</li><li>7월: 반올림 16000, 올림 16000 → 같습니다.</li><li>8월: 반올림 32000, 올림 33000 → 다릅니다.</li><li>9월: 반올림 29000, 올림 29000 → 같습니다.</li><li>10월: 반올림 19000, 올림 20000 → 다릅니다.</li><li>따라서 두 수가 같은 달은 7월, 9월입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 어느 영화의 월별 관객 수를 나타낸 것입니다. 반올림하여 천의 자리까지 나타낸 관객 수와 올림하여 천의 자리까지 나타낸 관객 수가 같은 달은 몇 월인지 모두 쓰세요.</p><table class=\"problem-table\"><thead><tr><th style=\"padding:6px 4px;white-space:nowrap\">월</th><th style=\"padding:6px 4px;white-space:nowrap\">6</th><th style=\"padding:6px 4px;white-space:nowrap\">7</th><th style=\"padding:6px 4px;white-space:nowrap\">8</th><th style=\"padding:6px 4px;white-space:nowrap\">9</th><th style=\"padding:6px 4px;white-space:nowrap\">10</th></tr></thead><tbody><tr><th style=\"padding:6px 4px;white-space:nowrap\">관객수(명)</th><td style=\"padding:6px 4px;white-space:nowrap\">42805</td><td style=\"padding:6px 4px;white-space:nowrap\">37199</td><td style=\"padding:6px 4px;white-space:nowrap\">26530</td><td style=\"padding:6px 4px;white-space:nowrap\">51002</td><td style=\"padding:6px 4px;white-space:nowrap\">33900</td></tr></tbody></table>",
    "answer": "6월, 8월, 10월",
    "solution": "<ol><li>각 달의 관객 수를 반올림, 올림하여 천의 자리까지 나타냅니다.</li><li>6월: 반올림 43000, 올림 43000 → 같습니다.</li><li>7월: 반올림 37000, 올림 38000 → 다릅니다.</li><li>8월: 반올림 27000, 올림 27000 → 같습니다.</li><li>9월: 반올림 51000, 올림 52000 → 다릅니다.</li><li>10월: 반올림 34000, 올림 34000 → 같습니다.</li><li>따라서 두 수가 같은 달은 6월, 8월, 10월입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e2-mission-5": {
  "key": "silryeok52U1E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>2000과 3000 사이의 자연수 중에서 올림하여 백의 자리까지 나타낸 수와 버림하여 백의 자리까지 나타낸 수가 같은 수는 모두 몇 개인가요?</p>",
    "answer": "9개",
    "solution": "<ol><li>올림과 버림의 결과가 같으려면 백의 자리 아래 숫자가 모두 0이어야 합니다.</li><li>2000과 3000 사이의 자연수 중 100의 배수는 2100, 2200, …, 2900입니다.</li><li>따라서 모두 9개입니다.</li></ol>"
   },
   {
    "prompt": "<p>4000과 5000 사이의 자연수 중에서 올림하여 십의 자리까지 나타낸 수와 버림하여 십의 자리까지 나타낸 수가 같은 수는 모두 몇 개인가요?</p>",
    "answer": "99개",
    "solution": "<ol><li>올림과 버림의 결과가 같으려면 십의 자리 아래 숫자가 모두 0이어야 합니다.</li><li>4000과 5000 사이의 자연수 중 10의 배수는 4010, 4020, …, 4990입니다.</li><li>따라서 모두 99개입니다.</li></ol>"
   },
   {
    "prompt": "<p>2000과 5000 사이의 자연수 중에서 올림하여 백의 자리까지 나타낸 수와 버림하여 백의 자리까지 나타낸 수가 같은 수는 모두 몇 개인가요?</p>",
    "answer": "29개",
    "solution": "<ol><li>올림과 버림의 결과가 같으려면 백의 자리 아래 숫자가 모두 0이어야 합니다.</li><li>2000과 5000 사이의 자연수 중 100의 배수는 2100, 2200, …, 4900입니다.</li><li>따라서 모두 29개입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e2-mission-6": {
  "key": "silryeok52U1E2Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>300부터 400까지의 자연수 중에 다음 조건을 만족하는 자연수는 몇 개인가요?</p><div class=\"equation\">올림하여 백의 자리까지 나타낸 수와 반올림하여 백의 자리까지 나타낸 수는 다르다.</div>",
    "answer": "49개",
    "solution": "<ol><li>백의 자리 아래 수가 0이면 올림과 반올림의 결과가 모두 그 수 자신이므로 같습니다.</li><li>백의 자리 아래 수가 50 이상이면 올림과 반올림 모두 올라가므로 같습니다.</li><li>백의 자리 아래 수가 1부터 49까지이면 올림은 올라가고 반올림은 버려지므로 다릅니다.</li><li>300부터 400까지 이런 수는 301부터 349까지이므로 모두 49개입니다.</li></ol>"
   },
   {
    "prompt": "<p>5000부터 6000까지의 자연수 중에 다음 조건을 만족하는 자연수는 몇 개인가요?</p><div class=\"equation\">올림하여 천의 자리까지 나타낸 수와 반올림하여 천의 자리까지 나타낸 수는 다르다.</div>",
    "answer": "499개",
    "solution": "<ol><li>천의 자리 아래 수가 0이면 올림과 반올림의 결과가 모두 그 수 자신이므로 같습니다.</li><li>천의 자리 아래 수가 500 이상이면 올림과 반올림 모두 올라가므로 같습니다.</li><li>천의 자리 아래 수가 1부터 499까지이면 올림은 올라가고 반올림은 버려지므로 다릅니다.</li><li>5000부터 6000까지 이런 수는 5001부터 5499까지이므로 모두 499개입니다.</li></ol>"
   },
   {
    "prompt": "<p>120부터 180까지의 자연수 중에 다음 조건을 만족하는 자연수는 몇 개인가요?</p><div class=\"equation\">올림하여 십의 자리까지 나타낸 수와 반올림하여 십의 자리까지 나타낸 수는 다르다.</div>",
    "answer": "24개",
    "solution": "<ol><li>십의 자리 아래 수가 0이면 올림과 반올림의 결과가 모두 그 수 자신이므로 같습니다.</li><li>십의 자리 아래 수가 5 이상이면 올림과 반올림 모두 올라가므로 같습니다.</li><li>십의 자리 아래 수가 1부터 4까지이면 올림은 올라가고 반올림은 버려지므로 다릅니다.</li><li>120부터 180까지 이런 수는 121부터 124까지, 131부터 134까지, …, 171부터 174까지 6묶음이고 한 묶음에 4개씩이므로 모두 6 × 4 = 24(개)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e3-example-3-2": {
  "key": "silryeok52U1E3Example32",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어느 학원 선생님이 초콜릿을 사서 시험 보러 온 학생들에게 하나씩 나누어 주려고 마트에 갔는데 초콜릿은 한 상자에 6000원이고 낱개로는 팔지 않는다고 합니다. 더구나 시험 보는 학생 수가 백 육십 몇 명이었다는 것까지만 기억나고 정확한 학생 수는 기억나지 않았습니다. 초콜릿 한 상자에 15개씩 들어 있다면 적어도 얼마치를 사 와야 부족하지 않을까요?</p>",
    "answer": "72000원",
    "solution": "<ol><li>학생 수는 160명부터 169명까지 중 하나이므로 가장 많을 때인 169명에게 나누어 줄 수 있어야 부족하지 않습니다.</li><li>169 ÷ 15 = 11 … 4이므로 11상자로는 4개가 모자랍니다. 따라서 적어도 12상자를 사야 합니다.</li><li>필요한 금액은 12 × 6000 = 72000(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 학원 선생님이 초콜릿을 사서 시험 보러 온 학생들에게 하나씩 나누어 주려고 마트에 갔는데 초콜릿은 한 상자에 4500원이고 낱개로는 팔지 않는다고 합니다. 더구나 시험 보는 학생 수가 이백 사십 몇 명이었다는 것까지만 기억나고 정확한 학생 수는 기억나지 않았습니다. 초콜릿 한 상자에 12개씩 들어 있다면 적어도 얼마치를 사 와야 부족하지 않을까요?</p>",
    "answer": "94500원",
    "solution": "<ol><li>학생 수는 240명부터 249명까지 중 하나이므로 가장 많을 때인 249명에게 나누어 줄 수 있어야 부족하지 않습니다.</li><li>249 ÷ 12 = 20 … 9이므로 20상자로는 9개가 모자랍니다. 따라서 적어도 21상자를 사야 합니다.</li><li>필요한 금액은 21 × 4500 = 94500(원)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어느 학원 선생님이 초콜릿을 사서 시험 보러 온 학생들에게 하나씩 나누어 주려고 마트에 갔는데 초콜릿은 한 상자에 8000원이고 낱개로는 팔지 않는다고 합니다. 더구나 시험 보는 학생 수가 백 구십 몇 명이었다는 것까지만 기억나고 정확한 학생 수는 기억나지 않았습니다. 초콜릿 한 상자에 18개씩 들어 있다면 적어도 얼마치를 사 와야 부족하지 않을까요?</p>",
    "answer": "96000원",
    "solution": "<ol><li>학생 수는 190명부터 199명까지 중 하나이므로 가장 많을 때인 199명에게 나누어 줄 수 있어야 부족하지 않습니다.</li><li>199 ÷ 18 = 11 … 1이므로 11상자로는 1개가 모자랍니다. 따라서 적어도 12상자를 사야 합니다.</li><li>필요한 금액은 12 × 8000 = 96000(원)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e3-mission-1": {
  "key": "silryeok52U1E3Mission1",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>형규는 동화책을 436권, 과학책은 동화책의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>만큼, 위인전은 동화책의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>만큼 가지고 있습니다. 이 책들을 책장에 종류별로 한 칸에 50권씩 나누어 꽂으려고 할 때, 책장에는 적어도 몇 칸이 있어야 할까요?</p>",
    "answer": "17칸",
    "solution": "<ol><li>과학책은 436 ÷ 4 = 109(권), 위인전은 436 ÷ 2 = 218(권)입니다.</li><li>종류별로 나누어 꽂으므로 종류마다 남는 책도 한 칸이 더 필요합니다(올림).</li><li>동화책: 436 ÷ 50 = 8 … 36 → 9칸, 과학책: 109 ÷ 50 = 2 … 9 → 3칸, 위인전: 218 ÷ 50 = 4 … 18 → 5칸입니다.</li><li>따라서 적어도 9 + 3 + 5 = 17(칸)이 있어야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>형규는 동화책을 512권, 과학책은 동화책의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>만큼, 위인전은 동화책의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>만큼 가지고 있습니다. 이 책들을 책장에 종류별로 한 칸에 40권씩 나누어 꽂으려고 할 때, 책장에는 적어도 몇 칸이 있어야 할까요?</p>",
    "answer": "24칸",
    "solution": "<ol><li>과학책은 512 ÷ 4 = 128(권), 위인전은 512 ÷ 2 = 256(권)입니다.</li><li>종류별로 나누어 꽂으므로 종류마다 남는 책도 한 칸이 더 필요합니다(올림).</li><li>동화책: 512 ÷ 40 = 12 … 32 → 13칸, 과학책: 128 ÷ 40 = 3 … 8 → 4칸, 위인전: 256 ÷ 40 = 6 … 16 → 7칸입니다.</li><li>따라서 적어도 13 + 4 + 7 = 24(칸)이 있어야 합니다.</li></ol>"
   },
   {
    "prompt": "<p>형규는 동화책을 380권, 과학책은 동화책의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>만큼, 위인전은 동화책의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>만큼 가지고 있습니다. 이 책들을 책장에 종류별로 한 칸에 30권씩 나누어 꽂으려고 할 때, 책장에는 적어도 몇 칸이 있어야 할까요?</p>",
    "answer": "20칸",
    "solution": "<ol><li>과학책은 380 ÷ 5 = 76(권), 위인전은 380 ÷ 4 = 95(권)입니다.</li><li>종류별로 나누어 꽂으므로 종류마다 남는 책도 한 칸이 더 필요합니다(올림).</li><li>동화책: 380 ÷ 30 = 12 … 20 → 13칸, 과학책: 76 ÷ 30 = 2 … 16 → 3칸, 위인전: 95 ÷ 30 = 3 … 5 → 4칸입니다.</li><li>따라서 적어도 13 + 3 + 4 = 20(칸)이 있어야 합니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e3-mission-5": {
  "key": "silryeok52U1E3Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>사탕을 한 통에 32개씩 담아서 포장한 다음 한 상자에 40통씩 넣어 상자 단위로 팔려고 합니다. 사탕이 31295개 있다면 팔 수 있는 사탕은 최대 몇 개인지 구하세요.</p>",
    "answer": "30720개",
    "solution": "<ol><li>한 상자에 들어가는 사탕은 32 × 40 = 1280(개)입니다.</li><li>31295 ÷ 1280 = 24 … 575이므로 24상자까지 팔 수 있고, 남는 575개는 한 상자가 되지 않아 팔 수 없습니다(버림).</li><li>따라서 팔 수 있는 사탕은 최대 24 × 1280 = 30720(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>사탕을 한 통에 24개씩 담아서 포장한 다음 한 상자에 25통씩 넣어 상자 단위로 팔려고 합니다. 사탕이 18350개 있다면 팔 수 있는 사탕은 최대 몇 개인지 구하세요.</p>",
    "answer": "18000개",
    "solution": "<ol><li>한 상자에 들어가는 사탕은 24 × 25 = 600(개)입니다.</li><li>18350 ÷ 600 = 30 … 350이므로 30상자까지 팔 수 있고, 남는 350개는 한 상자가 되지 않아 팔 수 없습니다(버림).</li><li>따라서 팔 수 있는 사탕은 최대 30 × 600 = 18000(개)입니다.</li></ol>"
   },
   {
    "prompt": "<p>사탕을 한 통에 36개씩 담아서 포장한 다음 한 상자에 15통씩 넣어 상자 단위로 팔려고 합니다. 사탕이 23870개 있다면 팔 수 있는 사탕은 최대 몇 개인지 구하세요.</p>",
    "answer": "23760개",
    "solution": "<ol><li>한 상자에 들어가는 사탕은 36 × 15 = 540(개)입니다.</li><li>23870 ÷ 540 = 44 … 110이므로 44상자까지 팔 수 있고, 남는 110개는 한 상자가 되지 않아 팔 수 없습니다(버림).</li><li>따라서 팔 수 있는 사탕은 최대 44 × 540 = 23760(개)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e4-example-4-1": {
  "key": "silryeok52U1E4Example41",
  "resultContract": "multi-part",
  "answerVisualRequired": true,
  "pool": [
   {
    "prompt": "<p>다음 수의 범위를 수직선에 나타내세요.</p><ol class=\"source-subquestions\"><li>올림하여 십의 자리까지 나타낸 수가 3000이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"2985부터 3005까지 1씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2985</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"15\" x2=\"110.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"110.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2990</text><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2995</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"15\" x2=\"230.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"230.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">3000</text><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">3005</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li><li>버림하여 백의 자리까지 나타낸 수가 800이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"700부터 900까지 10씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">700</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">800</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">900</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li><li>반올림하여 십의 자리까지 나타낸 수가 70이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"60부터 80까지 1씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">60</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">70</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">80</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li></ol>",
    "answer": "(1) 2990 초과 3000 이하 / (2) 800 이상 900 미만 / (3) 65 이상 75 미만 (답 그림)",
    "solution": "<ol><li>(1) 올림하여 십의 자리까지 나타내면 3000이 되는 수는 2990보다 크고 3000보다 작거나 같은 수이므로 2990 초과 3000 이하입니다. 2990에는 빈 점(○), 3000에는 채운 점(●)을 찍고 두 점 사이를 선으로 잇습니다.</li><li>(2) 버림하여 백의 자리까지 나타내면 800이 되는 수는 800부터 900보다 작은 수까지이므로 800 이상 900 미만입니다. 800에는 채운 점, 900에는 빈 점을 찍고 잇습니다.</li><li>(3) 반올림하여 십의 자리까지 나타내면 70이 되는 수는 65부터 75보다 작은 수까지이므로 65 이상 75 미만입니다. 65에는 채운 점, 75에는 빈 점을 찍고 잇습니다.</li></ol>",
    "answerVisual": "<div><p style=\"margin:4px 0 0;font-weight:800\">(1) 2990 초과 3000 이하</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(1) 2990 초과 3000 이하를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2985</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"15\" x2=\"110.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"110.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2990</text><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2995</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"15\" x2=\"230.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"230.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">3000</text><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">3005</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"22\" x2=\"230.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"110.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"230.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/></g></svg><p style=\"margin:4px 0 0;font-weight:800\">(2) 800 이상 900 미만</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(2) 800 이상 900 미만를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">700</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">800</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">900</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"22\" x2=\"290.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"170.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"290.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/></g></svg><p style=\"margin:4px 0 0;font-weight:800\">(3) 65 이상 75 미만</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(3) 65 이상 75 미만를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">60</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">70</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">80</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"22\" x2=\"230.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"110.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"230.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/></g></svg></div>"
   },
   {
    "prompt": "<p>다음 수의 범위를 수직선에 나타내세요.</p><ol class=\"source-subquestions\"><li>올림하여 십의 자리까지 나타낸 수가 5000이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"4985부터 5005까지 1씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">4985</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"15\" x2=\"110.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"110.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">4990</text><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">4995</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"15\" x2=\"230.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"230.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">5000</text><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">5005</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li><li>버림하여 백의 자리까지 나타낸 수가 600이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"500부터 700까지 10씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">500</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">600</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">700</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li><li>반올림하여 십의 자리까지 나타낸 수가 40이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"30부터 50까지 1씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">30</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">40</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">50</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li></ol>",
    "answer": "(1) 4990 초과 5000 이하 / (2) 600 이상 700 미만 / (3) 35 이상 45 미만 (답 그림)",
    "solution": "<ol><li>(1) 올림하여 십의 자리까지 나타내면 5000이 되는 수는 4990보다 크고 5000보다 작거나 같은 수이므로 4990 초과 5000 이하입니다. 4990에는 빈 점(○), 5000에는 채운 점(●)을 찍고 두 점 사이를 선으로 잇습니다.</li><li>(2) 버림하여 백의 자리까지 나타내면 600이 되는 수는 600부터 700보다 작은 수까지이므로 600 이상 700 미만입니다. 600에는 채운 점, 700에는 빈 점을 찍고 잇습니다.</li><li>(3) 반올림하여 십의 자리까지 나타내면 40이 되는 수는 35부터 45보다 작은 수까지이므로 35 이상 45 미만입니다. 35에는 채운 점, 45에는 빈 점을 찍고 잇습니다.</li></ol>",
    "answerVisual": "<div><p style=\"margin:4px 0 0;font-weight:800\">(1) 4990 초과 5000 이하</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(1) 4990 초과 5000 이하를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">4985</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"15\" x2=\"110.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"110.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">4990</text><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">4995</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"15\" x2=\"230.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"230.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">5000</text><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">5005</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"22\" x2=\"230.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"110.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"230.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/></g></svg><p style=\"margin:4px 0 0;font-weight:800\">(2) 600 이상 700 미만</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(2) 600 이상 700 미만를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">500</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">600</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">700</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"22\" x2=\"290.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"170.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"290.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/></g></svg><p style=\"margin:4px 0 0;font-weight:800\">(3) 35 이상 45 미만</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(3) 35 이상 45 미만를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">30</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">40</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">50</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"22\" x2=\"230.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"110.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"230.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/></g></svg></div>"
   },
   {
    "prompt": "<p>다음 수의 범위를 수직선에 나타내세요.</p><ol class=\"source-subquestions\"><li>올림하여 십의 자리까지 나타낸 수가 2000이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"1985부터 2005까지 1씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">1985</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"15\" x2=\"110.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"110.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">1990</text><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">1995</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"15\" x2=\"230.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"230.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2000</text><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2005</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li><li>버림하여 백의 자리까지 나타낸 수가 300이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"200부터 400까지 10씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">200</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">300</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">400</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li><li>반올림하여 십의 자리까지 나타낸 수가 90이 되는 수<svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"80부터 100까지 1씩 눈금이 있는 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">80</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">90</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">100</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/></g></svg></li></ol>",
    "answer": "(1) 1990 초과 2000 이하 / (2) 300 이상 400 미만 / (3) 85 이상 95 미만 (답 그림)",
    "solution": "<ol><li>(1) 올림하여 십의 자리까지 나타내면 2000이 되는 수는 1990보다 크고 2000보다 작거나 같은 수이므로 1990 초과 2000 이하입니다. 1990에는 빈 점(○), 2000에는 채운 점(●)을 찍고 두 점 사이를 선으로 잇습니다.</li><li>(2) 버림하여 백의 자리까지 나타내면 300이 되는 수는 300부터 400보다 작은 수까지이므로 300 이상 400 미만입니다. 300에는 채운 점, 400에는 빈 점을 찍고 잇습니다.</li><li>(3) 반올림하여 십의 자리까지 나타내면 90이 되는 수는 85부터 95보다 작은 수까지이므로 85 이상 95 미만입니다. 85에는 채운 점, 95에는 빈 점을 찍고 잇습니다.</li></ol>",
    "answerVisual": "<div><p style=\"margin:4px 0 0;font-weight:800\">(1) 1990 초과 2000 이하</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(1) 1990 초과 2000 이하를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">1985</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"15\" x2=\"110.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"110.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">1990</text><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">1995</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"15\" x2=\"230.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"230.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2000</text><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">2005</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"22\" x2=\"230.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"110.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"230.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/></g></svg><p style=\"margin:4px 0 0;font-weight:800\">(2) 300 이상 400 미만</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(2) 300 이상 400 미만를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">200</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">300</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">400</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"22\" x2=\"290.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"170.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"290.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/></g></svg><p style=\"margin:4px 0 0;font-weight:800\">(3) 85 이상 95 미만</p><svg viewBox=\"0 0 340 46\" style=\"width:100%;max-width:380px;height:auto;display:block;margin:4px auto 10px\" role=\"img\" aria-label=\"(3) 85 이상 95 미만를 나타낸 수직선\"><g style=\"font-family:inherit;fill:#222\"><line x1=\"8\" y1=\"22\" x2=\"332\" y2=\"22\" style=\"stroke:#222;stroke-width:1.3px\"/><path d=\"M8 22l8 -4v8z M332 22l-8 -4v8z\" style=\"fill:#222\"/><line x1=\"26.0\" y1=\"17.5\" x2=\"26.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"38.0\" y1=\"17.5\" x2=\"38.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"50.0\" y1=\"15\" x2=\"50.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"50.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">80</text><line x1=\"62.0\" y1=\"17.5\" x2=\"62.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"74.0\" y1=\"17.5\" x2=\"74.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"86.0\" y1=\"17.5\" x2=\"86.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"98.0\" y1=\"17.5\" x2=\"98.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"17.5\" x2=\"110.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"122.0\" y1=\"17.5\" x2=\"122.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"134.0\" y1=\"17.5\" x2=\"134.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"146.0\" y1=\"17.5\" x2=\"146.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"158.0\" y1=\"17.5\" x2=\"158.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"170.0\" y1=\"15\" x2=\"170.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"170.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">90</text><line x1=\"182.0\" y1=\"17.5\" x2=\"182.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"194.0\" y1=\"17.5\" x2=\"194.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"206.0\" y1=\"17.5\" x2=\"206.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"218.0\" y1=\"17.5\" x2=\"218.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"230.0\" y1=\"17.5\" x2=\"230.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"242.0\" y1=\"17.5\" x2=\"242.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"254.0\" y1=\"17.5\" x2=\"254.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"266.0\" y1=\"17.5\" x2=\"266.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"278.0\" y1=\"17.5\" x2=\"278.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"290.0\" y1=\"15\" x2=\"290.0\" y2=\"29\" style=\"stroke:#222;stroke-width:1.3px\"/><text x=\"290.0\" y=\"41\" text-anchor=\"middle\" style=\"font-size:12px;font-weight:700\">100</text><line x1=\"302.0\" y1=\"17.5\" x2=\"302.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"314.0\" y1=\"17.5\" x2=\"314.0\" y2=\"26.5\" style=\"stroke:#222;stroke-width:1px\"/><line x1=\"110.0\" y1=\"22\" x2=\"230.0\" y2=\"22\" style=\"stroke:#c2410c;stroke-width:4px\"/><circle cx=\"110.0\" cy=\"22\" r=\"5\" style=\"fill:#c2410c;stroke:#c2410c;stroke-width:2px\"/><circle cx=\"230.0\" cy=\"22\" r=\"5\" style=\"fill:#fff;stroke:#c2410c;stroke-width:2px\"/></g></svg></div>"
   }
  ]
 },
 "5-2s-u1-e4-example-4-4": {
  "key": "silryeok52U1E4Example44",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음은 두 공장의 월별 가방 생산량을 조사하여 반올림하여 백의 자리까지 나타낸 꺾은선그래프입니다. 가방 생산량의 차가 가장 클 때, 실제 생산량의 차는 ㉠개 초과, ㉡개 미만일 때 ㉠과 ㉡을 구하세요.</p><svg viewBox=\"0 0 320 265\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"가방 생산량 꺾은선그래프, 세로 눈금 한 칸 200개: 1월 (가) 5800개 (나) 6800개; 2월 (가) 6600개 (나) 6400개; 3월 (가) 6400개 (나) 5800개; 4월 (가) 7000개 (나) 6400개; 5월 (가) 7600개 (나) 5600개\"><g style=\"font-family:inherit;fill:#222\"><text x=\"182\" y=\"14\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:800\">가방 생산량</text><rect x=\"64\" y=\"28\" width=\"236\" height=\"195\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"64\" y1=\"199.0\" x2=\"300\" y2=\"199.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"188.0\" x2=\"300\" y2=\"188.0\" style=\"stroke:#555;stroke-width:0.9px\"/><text x=\"60\" y=\"192.0\" text-anchor=\"end\" style=\"font-size:11px\">5000</text><line x1=\"64\" y1=\"177.0\" x2=\"300\" y2=\"177.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"166.0\" x2=\"300\" y2=\"166.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"155.0\" x2=\"300\" y2=\"155.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"144.0\" x2=\"300\" y2=\"144.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"133.0\" x2=\"300\" y2=\"133.0\" style=\"stroke:#555;stroke-width:0.9px\"/><text x=\"60\" y=\"137.0\" text-anchor=\"end\" style=\"font-size:11px\">6000</text><line x1=\"64\" y1=\"122.0\" x2=\"300\" y2=\"122.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"111.0\" x2=\"300\" y2=\"111.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"100.0\" x2=\"300\" y2=\"100.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"89.0\" x2=\"300\" y2=\"89.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"78.0\" x2=\"300\" y2=\"78.0\" style=\"stroke:#555;stroke-width:0.9px\"/><text x=\"60\" y=\"82.0\" text-anchor=\"end\" style=\"font-size:11px\">7000</text><line x1=\"64\" y1=\"67.0\" x2=\"300\" y2=\"67.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"56.0\" x2=\"300\" y2=\"56.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"45.0\" x2=\"300\" y2=\"45.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"34.0\" x2=\"300\" y2=\"34.0\" style=\"stroke:#555;stroke-width:0.6px\"/><path d=\"M64 211 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" style=\"fill:none;stroke:#fff;stroke-width:8px\"/><path d=\"M64 211 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" transform=\"translate(0,-3)\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M64 211 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" transform=\"translate(0,3)\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"60\" y=\"227\" text-anchor=\"end\" style=\"font-size:11px\">0</text><text x=\"60\" y=\"24\" text-anchor=\"end\" style=\"font-size:10px\">(개)</text><line x1=\"98\" y1=\"28\" x2=\"98\" y2=\"223\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"98\" y=\"239\" text-anchor=\"middle\" style=\"font-size:11px\">1</text><line x1=\"138\" y1=\"28\" x2=\"138\" y2=\"223\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"138\" y=\"239\" text-anchor=\"middle\" style=\"font-size:11px\">2</text><line x1=\"178\" y1=\"28\" x2=\"178\" y2=\"223\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"178\" y=\"239\" text-anchor=\"middle\" style=\"font-size:11px\">3</text><line x1=\"218\" y1=\"28\" x2=\"218\" y2=\"223\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"218\" y=\"239\" text-anchor=\"middle\" style=\"font-size:11px\">4</text><line x1=\"258\" y1=\"28\" x2=\"258\" y2=\"223\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"258\" y=\"239\" text-anchor=\"middle\" style=\"font-size:11px\">5</text><text x=\"300\" y=\"239\" text-anchor=\"end\" style=\"font-size:10px\">(월)</text><polyline points=\"98,144.0 138,100.0 178,111.0 218,78.0 258,45.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;\"/><circle cx=\"98\" cy=\"144.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"138\" cy=\"100.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"178\" cy=\"111.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"218\" cy=\"78.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"258\" cy=\"45.0\" r=\"2.6\" style=\"fill:#222\"/><polyline points=\"98,89.0 138,111.0 178,144.0 218,111.0 258,155.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-dasharray:5 3;\"/><circle cx=\"98\" cy=\"89.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"138\" cy=\"111.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"178\" cy=\"144.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"218\" cy=\"111.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"258\" cy=\"155.0\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"96\" y1=\"253\" x2=\"124\" y2=\"253\" style=\"stroke:#222;stroke-width:1.6px\"/><text x=\"128\" y=\"257\" style=\"font-size:11px\">(가) 공장</text><line x1=\"196\" y1=\"253\" x2=\"224\" y2=\"253\" style=\"stroke:#222;stroke-width:1.6px;stroke-dasharray:5 3\"/><text x=\"228\" y=\"257\" style=\"font-size:11px\">(나) 공장</text></g></svg>",
    "answer": "㉠ 1900, ㉡ 2100",
    "solution": "<ol><li>세로 눈금 한 칸은 200개입니다. 월별 생산량의 차를 구하면 1월 1000개, 2월 200개, 3월 600개, 4월 600개, 5월 2000개이므로 차가 가장 큰 때는 5월입니다.</li><li>5월에 (가) 공장은 7600개, (나) 공장은 5600개입니다. 반올림하여 7600이 되는 실제 생산량은 7550개부터 7649개까지, 5600이 되는 실제 생산량은 5550개부터 5649개까지입니다.</li><li>실제 차가 가장 작을 때는 7550 − 5649 = 1901(개), 가장 클 때는 7649 − 5550 = 2099(개)입니다.</li><li>따라서 실제 생산량의 차는 1900개 초과 2100개 미만이므로 ㉠은 1900, ㉡은 2100입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 두 공장의 월별 가방 생산량을 조사하여 반올림하여 백의 자리까지 나타낸 꺾은선그래프입니다. 가방 생산량의 차가 가장 클 때, 실제 생산량의 차는 ㉠개 초과, ㉡개 미만일 때 ㉠과 ㉡을 구하세요.</p><svg viewBox=\"0 0 320 210\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"가방 생산량 꺾은선그래프, 세로 눈금 한 칸 200개: 1월 (가) 4200개 (나) 5200개; 2월 (가) 4800개 (나) 4600개; 3월 (가) 5400개 (나) 4400개; 4월 (가) 5000개 (나) 3800개; 5월 (가) 4600개 (나) 4400개\"><g style=\"font-family:inherit;fill:#222\"><text x=\"182\" y=\"14\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:800\">가방 생산량</text><rect x=\"64\" y=\"28\" width=\"236\" height=\"140\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"64\" y1=\"144.0\" x2=\"300\" y2=\"144.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"133.0\" x2=\"300\" y2=\"133.0\" style=\"stroke:#555;stroke-width:0.9px\"/><text x=\"60\" y=\"137.0\" text-anchor=\"end\" style=\"font-size:11px\">4000</text><line x1=\"64\" y1=\"122.0\" x2=\"300\" y2=\"122.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"111.0\" x2=\"300\" y2=\"111.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"100.0\" x2=\"300\" y2=\"100.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"89.0\" x2=\"300\" y2=\"89.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"78.0\" x2=\"300\" y2=\"78.0\" style=\"stroke:#555;stroke-width:0.9px\"/><text x=\"60\" y=\"82.0\" text-anchor=\"end\" style=\"font-size:11px\">5000</text><line x1=\"64\" y1=\"67.0\" x2=\"300\" y2=\"67.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"56.0\" x2=\"300\" y2=\"56.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"45.0\" x2=\"300\" y2=\"45.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"34.0\" x2=\"300\" y2=\"34.0\" style=\"stroke:#555;stroke-width:0.6px\"/><path d=\"M64 156 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" style=\"fill:none;stroke:#fff;stroke-width:8px\"/><path d=\"M64 156 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" transform=\"translate(0,-3)\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M64 156 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" transform=\"translate(0,3)\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"60\" y=\"172\" text-anchor=\"end\" style=\"font-size:11px\">0</text><text x=\"60\" y=\"24\" text-anchor=\"end\" style=\"font-size:10px\">(개)</text><line x1=\"98\" y1=\"28\" x2=\"98\" y2=\"168\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"98\" y=\"184\" text-anchor=\"middle\" style=\"font-size:11px\">1</text><line x1=\"138\" y1=\"28\" x2=\"138\" y2=\"168\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"138\" y=\"184\" text-anchor=\"middle\" style=\"font-size:11px\">2</text><line x1=\"178\" y1=\"28\" x2=\"178\" y2=\"168\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"178\" y=\"184\" text-anchor=\"middle\" style=\"font-size:11px\">3</text><line x1=\"218\" y1=\"28\" x2=\"218\" y2=\"168\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"218\" y=\"184\" text-anchor=\"middle\" style=\"font-size:11px\">4</text><line x1=\"258\" y1=\"28\" x2=\"258\" y2=\"168\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"258\" y=\"184\" text-anchor=\"middle\" style=\"font-size:11px\">5</text><text x=\"300\" y=\"184\" text-anchor=\"end\" style=\"font-size:10px\">(월)</text><polyline points=\"98,122.0 138,89.0 178,56.0 218,78.0 258,100.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;\"/><circle cx=\"98\" cy=\"122.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"138\" cy=\"89.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"178\" cy=\"56.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"218\" cy=\"78.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"258\" cy=\"100.0\" r=\"2.6\" style=\"fill:#222\"/><polyline points=\"98,67.0 138,100.0 178,111.0 218,144.0 258,111.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-dasharray:5 3;\"/><circle cx=\"98\" cy=\"67.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"138\" cy=\"100.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"178\" cy=\"111.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"218\" cy=\"144.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"258\" cy=\"111.0\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"96\" y1=\"198\" x2=\"124\" y2=\"198\" style=\"stroke:#222;stroke-width:1.6px\"/><text x=\"128\" y=\"202\" style=\"font-size:11px\">(가) 공장</text><line x1=\"196\" y1=\"198\" x2=\"224\" y2=\"198\" style=\"stroke:#222;stroke-width:1.6px;stroke-dasharray:5 3\"/><text x=\"228\" y=\"202\" style=\"font-size:11px\">(나) 공장</text></g></svg>",
    "answer": "㉠ 1100, ㉡ 1300",
    "solution": "<ol><li>세로 눈금 한 칸은 200개입니다. 월별 생산량의 차를 구하면 1월 1000개, 2월 200개, 3월 1000개, 4월 1200개, 5월 200개이므로 차가 가장 큰 때는 4월입니다.</li><li>4월에 (가) 공장은 5000개, (나) 공장은 3800개입니다. 반올림하여 5000이 되는 실제 생산량은 4950개부터 5049개까지, 3800이 되는 실제 생산량은 3750개부터 3849개까지입니다.</li><li>실제 차가 가장 작을 때는 4950 − 3849 = 1101(개), 가장 클 때는 5049 − 3750 = 1299(개)입니다.</li><li>따라서 실제 생산량의 차는 1100개 초과 1300개 미만이므로 ㉠은 1100, ㉡은 1300입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 두 공장의 월별 가방 생산량을 조사하여 반올림하여 백의 자리까지 나타낸 꺾은선그래프입니다. 가방 생산량의 차가 가장 클 때, 실제 생산량의 차는 ㉠개 초과, ㉡개 미만일 때 ㉠과 ㉡을 구하세요.</p><svg viewBox=\"0 0 320 199\" style=\"width:100%;max-width:340px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"가방 생산량 꺾은선그래프, 세로 눈금 한 칸 200개: 1월 (가) 8400개 (나) 9000개; 2월 (가) 8000개 (나) 9400개; 3월 (가) 8800개 (나) 8200개; 4월 (가) 9200개 (나) 8000개; 5월 (가) 8600개 (나) 8800개\"><g style=\"font-family:inherit;fill:#222\"><text x=\"182\" y=\"14\" text-anchor=\"middle\" style=\"font-size:13px;font-weight:800\">가방 생산량</text><rect x=\"64\" y=\"28\" width=\"236\" height=\"129\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><line x1=\"64\" y1=\"133.0\" x2=\"300\" y2=\"133.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"122.0\" x2=\"300\" y2=\"122.0\" style=\"stroke:#555;stroke-width:0.9px\"/><text x=\"60\" y=\"126.0\" text-anchor=\"end\" style=\"font-size:11px\">8000</text><line x1=\"64\" y1=\"111.0\" x2=\"300\" y2=\"111.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"100.0\" x2=\"300\" y2=\"100.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"89.0\" x2=\"300\" y2=\"89.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"78.0\" x2=\"300\" y2=\"78.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"67.0\" x2=\"300\" y2=\"67.0\" style=\"stroke:#555;stroke-width:0.9px\"/><text x=\"60\" y=\"71.0\" text-anchor=\"end\" style=\"font-size:11px\">9000</text><line x1=\"64\" y1=\"56.0\" x2=\"300\" y2=\"56.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"45.0\" x2=\"300\" y2=\"45.0\" style=\"stroke:#555;stroke-width:0.6px\"/><line x1=\"64\" y1=\"34.0\" x2=\"300\" y2=\"34.0\" style=\"stroke:#555;stroke-width:0.6px\"/><path d=\"M64 145 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" style=\"fill:none;stroke:#fff;stroke-width:8px\"/><path d=\"M64 145 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" transform=\"translate(0,-3)\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M64 145 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0 q19.67 -5 39.33 0 q19.67 5 39.33 0\" transform=\"translate(0,3)\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"60\" y=\"161\" text-anchor=\"end\" style=\"font-size:11px\">0</text><text x=\"60\" y=\"24\" text-anchor=\"end\" style=\"font-size:10px\">(개)</text><line x1=\"98\" y1=\"28\" x2=\"98\" y2=\"157\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"98\" y=\"173\" text-anchor=\"middle\" style=\"font-size:11px\">1</text><line x1=\"138\" y1=\"28\" x2=\"138\" y2=\"157\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"138\" y=\"173\" text-anchor=\"middle\" style=\"font-size:11px\">2</text><line x1=\"178\" y1=\"28\" x2=\"178\" y2=\"157\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"178\" y=\"173\" text-anchor=\"middle\" style=\"font-size:11px\">3</text><line x1=\"218\" y1=\"28\" x2=\"218\" y2=\"157\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"218\" y=\"173\" text-anchor=\"middle\" style=\"font-size:11px\">4</text><line x1=\"258\" y1=\"28\" x2=\"258\" y2=\"157\" style=\"stroke:#222;stroke-width:0.8px\"/><text x=\"258\" y=\"173\" text-anchor=\"middle\" style=\"font-size:11px\">5</text><text x=\"300\" y=\"173\" text-anchor=\"end\" style=\"font-size:10px\">(월)</text><polyline points=\"98,100.0 138,122.0 178,78.0 218,56.0 258,89.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;\"/><circle cx=\"98\" cy=\"100.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"138\" cy=\"122.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"178\" cy=\"78.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"218\" cy=\"56.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"258\" cy=\"89.0\" r=\"2.6\" style=\"fill:#222\"/><polyline points=\"98,67.0 138,45.0 178,111.0 218,122.0 258,78.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-dasharray:5 3;\"/><circle cx=\"98\" cy=\"67.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"138\" cy=\"45.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"178\" cy=\"111.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"218\" cy=\"122.0\" r=\"2.6\" style=\"fill:#222\"/><circle cx=\"258\" cy=\"78.0\" r=\"2.6\" style=\"fill:#222\"/><line x1=\"96\" y1=\"187\" x2=\"124\" y2=\"187\" style=\"stroke:#222;stroke-width:1.6px\"/><text x=\"128\" y=\"191\" style=\"font-size:11px\">(가) 공장</text><line x1=\"196\" y1=\"187\" x2=\"224\" y2=\"187\" style=\"stroke:#222;stroke-width:1.6px;stroke-dasharray:5 3\"/><text x=\"228\" y=\"191\" style=\"font-size:11px\">(나) 공장</text></g></svg>",
    "answer": "㉠ 1300, ㉡ 1500",
    "solution": "<ol><li>세로 눈금 한 칸은 200개입니다. 월별 생산량의 차를 구하면 1월 600개, 2월 1400개, 3월 600개, 4월 1200개, 5월 200개이므로 차가 가장 큰 때는 2월입니다.</li><li>2월에 (나) 공장은 9400개, (가) 공장은 8000개입니다. 반올림하여 9400이 되는 실제 생산량은 9350개부터 9449개까지, 8000이 되는 실제 생산량은 7950개부터 8049개까지입니다.</li><li>실제 차가 가장 작을 때는 9350 − 8049 = 1301(개), 가장 클 때는 9449 − 7950 = 1499(개)입니다.</li><li>따라서 실제 생산량의 차는 1300개 초과 1500개 미만이므로 ㉠은 1300, ㉡은 1500입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e4-mission-4": {
  "key": "silryeok52U1E4Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>하엘이가 월요일부터 토요일까지 6일 동안 읽은 책의 쪽수의 합을 버림하여 십의 자리까지 나타내면 320쪽입니다. 월요일부터 금요일까지는 하루에 53쪽씩 읽었을 때, 토요일에 읽은 쪽수의 범위를 이상과 미만을 사용하여 나타내어 보세요.</p>",
    "answer": "55쪽 이상 65쪽 미만",
    "solution": "<ol><li>버림하여 십의 자리까지 나타내면 320이 되는 수는 320 이상 330 미만이므로 6일 동안 읽은 쪽수의 합은 320쪽 이상 330쪽 미만입니다.</li><li>월요일부터 금요일까지 읽은 쪽수는 53 × 5 = 265(쪽)입니다.</li><li>토요일에 읽은 쪽수는 320 − 265 = 55(쪽) 이상, 330 − 265 = 65(쪽) 미만입니다.</li></ol>"
   },
   {
    "prompt": "<p>하엘이가 월요일부터 토요일까지 6일 동안 읽은 책의 쪽수의 합을 버림하여 십의 자리까지 나타내면 280쪽입니다. 월요일부터 금요일까지는 하루에 47쪽씩 읽었을 때, 토요일에 읽은 쪽수의 범위를 이상과 미만을 사용하여 나타내어 보세요.</p>",
    "answer": "45쪽 이상 55쪽 미만",
    "solution": "<ol><li>버림하여 십의 자리까지 나타내면 280이 되는 수는 280 이상 290 미만이므로 6일 동안 읽은 쪽수의 합은 280쪽 이상 290쪽 미만입니다.</li><li>월요일부터 금요일까지 읽은 쪽수는 47 × 5 = 235(쪽)입니다.</li><li>토요일에 읽은 쪽수는 280 − 235 = 45(쪽) 이상, 290 − 235 = 55(쪽) 미만입니다.</li></ol>"
   },
   {
    "prompt": "<p>하엘이가 월요일부터 토요일까지 6일 동안 읽은 책의 쪽수의 합을 버림하여 십의 자리까지 나타내면 450쪽입니다. 월요일부터 금요일까지는 하루에 78쪽씩 읽었을 때, 토요일에 읽은 쪽수의 범위를 이상과 미만을 사용하여 나타내어 보세요.</p>",
    "answer": "60쪽 이상 70쪽 미만",
    "solution": "<ol><li>버림하여 십의 자리까지 나타내면 450이 되는 수는 450 이상 460 미만이므로 6일 동안 읽은 쪽수의 합은 450쪽 이상 460쪽 미만입니다.</li><li>월요일부터 금요일까지 읽은 쪽수는 78 × 5 = 390(쪽)입니다.</li><li>토요일에 읽은 쪽수는 450 − 390 = 60(쪽) 이상, 460 − 390 = 70(쪽) 미만입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u1-e4-mission-6": {
  "key": "silryeok52U1E4Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>㉮도시의 인구를 반올림하여 만의 자리까지 나타내면 18만 명이고, ㉯도시의 인구를 반올림하여 만의 자리까지 나타내면 12만 명입니다. 두 도시의 실제 인구 차이는 최소 몇 명이고, 최대 몇 명이 될까요?</p>",
    "answer": "최소 50001명, 최대 69999명",
    "solution": "<ol><li>반올림하여 만의 자리까지 나타내면 18만이 되는 ㉮도시의 인구는 175000명부터 184999명까지입니다.</li><li>반올림하여 만의 자리까지 나타내면 12만이 되는 ㉯도시의 인구는 115000명부터 124999명까지입니다.</li><li>차이가 가장 작을 때는 175000 − 124999 = 50001(명)입니다.</li><li>차이가 가장 클 때는 184999 − 115000 = 69999(명)입니다.</li></ol>"
   },
   {
    "prompt": "<p>㉮도시의 인구를 반올림하여 만의 자리까지 나타내면 25만 명이고, ㉯도시의 인구를 반올림하여 만의 자리까지 나타내면 17만 명입니다. 두 도시의 실제 인구 차이는 최소 몇 명이고, 최대 몇 명이 될까요?</p>",
    "answer": "최소 70001명, 최대 89999명",
    "solution": "<ol><li>반올림하여 만의 자리까지 나타내면 25만이 되는 ㉮도시의 인구는 245000명부터 254999명까지입니다.</li><li>반올림하여 만의 자리까지 나타내면 17만이 되는 ㉯도시의 인구는 165000명부터 174999명까지입니다.</li><li>차이가 가장 작을 때는 245000 − 174999 = 70001(명)입니다.</li><li>차이가 가장 클 때는 254999 − 165000 = 89999(명)입니다.</li></ol>"
   },
   {
    "prompt": "<p>㉮도시의 인구를 반올림하여 만의 자리까지 나타내면 31만 명이고, ㉯도시의 인구를 반올림하여 만의 자리까지 나타내면 26만 명입니다. 두 도시의 실제 인구 차이는 최소 몇 명이고, 최대 몇 명이 될까요?</p>",
    "answer": "최소 40001명, 최대 59999명",
    "solution": "<ol><li>반올림하여 만의 자리까지 나타내면 31만이 되는 ㉮도시의 인구는 305000명부터 314999명까지입니다.</li><li>반올림하여 만의 자리까지 나타내면 26만이 되는 ㉯도시의 인구는 255000명부터 264999명까지입니다.</li><li>차이가 가장 작을 때는 305000 − 264999 = 40001(명)입니다.</li><li>차이가 가장 클 때는 314999 − 255000 = 59999(명)입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-29: 5-2 실력 교재 검증 3문항(묶음 u24: 2단원 분수의 곱셈 + 4단원 소수의 곱셈). 키는 실력 원문 id(5-2s-…). pool[0]은 원문(황소수학 초등 실력 5-2), pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-silryeok.js가 고정 3문항으로 낸다.
// 생성: scratchpad poolwork-u24/build.py(그림은 수치로 계산해 그린 SVG), 답 검증: verify.py(분수·소수 직접 계산).
(function (root) {
  "use strict";
  const POOLS = {
 "5-2s-u2-e1-mission-6": {
  "key": "silryeok52U2E1Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 5\"><span>5</span><span>㉠</span></span>에 231을 곱하였더니 두 자리 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.</p>",
    "answer": "15, 21, 33, 35, 55, 77, 105",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 5\"><span>5</span><span>㉠</span></span> × 231 = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 1155\"><span>1155</span><span>㉠</span></span>이므로 1155÷㉠이 두 자리 자연수가 되어야 합니다.</li><li>1155 = 3×5×7×11이므로 1155의 약수는 1, 3, 5, 7, 11, 15, 21, 33, 35, 55, 77, 105, 165, 231, 385, 1155입니다.</li><li>1155÷㉠이 10 이상 99 이하가 되는 약수를 고르고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 5\"><span>5</span><span>㉠</span></span>가 진분수이므로 ㉠은 5보다 커야 합니다.</li><li>1155÷15 = 77, 1155÷21 = 55, 1155÷33 = 35, 1155÷35 = 33, 1155÷55 = 21, 1155÷77 = 15, 1155÷105 = 11이므로 ㉠에 알맞은 자연수는 15, 21, 33, 35, 55, 77, 105입니다.</li></ol>"
   },
   {
    "prompt": "<p>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 3\"><span>3</span><span>㉠</span></span>에 175를 곱하였더니 두 자리 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.</p>",
    "answer": "7, 15, 21, 25, 35",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 3\"><span>3</span><span>㉠</span></span> × 175 = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 525\"><span>525</span><span>㉠</span></span>이므로 525÷㉠이 두 자리 자연수가 되어야 합니다.</li><li>525 = 3×5×5×7이므로 525의 약수는 1, 3, 5, 7, 15, 21, 25, 35, 75, 105, 175, 525입니다.</li><li>525÷㉠이 10 이상 99 이하가 되는 약수를 고르고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 3\"><span>3</span><span>㉠</span></span>가 진분수이므로 ㉠은 3보다 커야 합니다.</li><li>525÷7 = 75, 525÷15 = 35, 525÷21 = 25, 525÷25 = 21, 525÷35 = 15이므로 ㉠에 알맞은 자연수는 7, 15, 21, 25, 35입니다.</li></ol>"
   },
   {
    "prompt": "<p>진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span>에 187을 곱하였더니 두 자리 자연수가 되었습니다. ㉠에 알맞은 자연수를 모두 구하세요.</p>",
    "answer": "11, 17, 22, 34, 44, 68",
    "solution": "<ol><li><span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span> × 187 = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 748\"><span>748</span><span>㉠</span></span>이므로 748÷㉠이 두 자리 자연수가 되어야 합니다.</li><li>748 = 2×2×11×17이므로 748의 약수는 1, 2, 4, 11, 17, 22, 34, 44, 68, 187, 374, 748입니다.</li><li>748÷㉠이 10 이상 99 이하가 되는 약수를 고르고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span>가 진분수이므로 ㉠은 4보다 커야 합니다.</li><li>748÷11 = 68, 748÷17 = 44, 748÷22 = 34, 748÷34 = 22, 748÷44 = 17, 748÷68 = 11이므로 ㉠에 알맞은 자연수는 11, 17, 22, 34, 44, 68입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-example-2-2": {
  "key": "silryeok52U2E2Example22",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>태임이네 학교 전체 학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>가 여학생입니다. 남학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>는 안경을 썼고, 그중 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>는 초등학교에 입학한 후부터 안경을 썼다고 합니다. 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 몇 분의 몇인지 구하세요.</p>",
    "answer": "5/36",
    "solution": "<ol><li>남학생은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>입니다.</li><li>안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>입니다.</li><li>그중 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 5\"><span>5</span><span>36</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>서윤이네 학교 전체 학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>이 여학생입니다. 남학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>은 안경을 썼고, 그중 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>는 초등학교에 입학한 후부터 안경을 썼다고 합니다. 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 몇 분의 몇인지 구하세요.</p>",
    "answer": "1/7",
    "solution": "<ol><li>남학생은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>입니다.</li><li>안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 3\"><span>3</span><span>14</span></span>입니다.</li><li>그중 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 3\"><span>3</span><span>14</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>민재네 학교 전체 학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 5\"><span>5</span><span>11</span></span>가 여학생입니다. 남학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 안경을 썼고, 그중 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>는 초등학교에 입학한 후부터 안경을 썼다고 합니다. 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 몇 분의 몇인지 구하세요.</p>",
    "answer": "2/11",
    "solution": "<ol><li>남학생은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 5\"><span>5</span><span>11</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span>입니다.</li><li>안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 9\"><span>9</span><span>22</span></span>입니다.</li><li>그중 초등학교에 입학한 후부터 안경을 쓴 남학생은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 9\"><span>9</span><span>22</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 2\"><span>2</span><span>11</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-2": {
  "key": "silryeok52U2E2Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>태극기의 세로는 가로의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다. 태극기의 가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> m일 때 태극기의 넓이는 몇 m²인지 구하세요.</p>",
    "answer": "4 20/49 m²",
    "solution": "<ol><li>세로는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 7분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span> (m)입니다.</li><li>넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 7분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 12\"><span>12</span><span>7</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4와 49분의 20\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 20\"><span>20</span><span>49</span></span></span> (m²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>태극기의 세로는 가로의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다. 태극기의 가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> m일 때 태극기의 넓이는 몇 m²인지 구하세요.</p>",
    "answer": "8 16/25 m²",
    "solution": "<ol><li>세로는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> (m)입니다.</li><li>넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 25분의 16\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 16\"><span>16</span><span>25</span></span></span> (m²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>태극기의 세로는 가로의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>입니다. 태극기의 가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> m일 때 태극기의 넓이는 몇 m²인지 구하세요.</p>",
    "answer": "2 11/32 m²",
    "solution": "<ol><li>세로는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 15\"><span>15</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> (m)입니다.</li><li>넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 15\"><span>15</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2와 32분의 11\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 11\"><span>11</span><span>32</span></span></span> (m²)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-3": {
  "key": "silryeok52U2E2Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 계산하세요.</p><p>(1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 3\"><span>3</span><span>6</span></span>) × … × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 3\"><span>3</span><span>49</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 3\"><span>3</span><span>50</span></span>)</p>",
    "answer": "1/19600",
    "solution": "<ol><li>괄호 안을 각각 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 3\"><span>3</span><span>6</span></span> × … × <span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 46\"><span>46</span><span>49</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"50분의 47\"><span>47</span><span>50</span></span>입니다.</li><li>분자는 1부터 47까지, 분모는 4부터 50까지 1씩 커지므로 분자와 분모에 함께 있는 4부터 47까지의 수가 모두 약분됩니다.</li><li>남는 것은 분자의 1×2×3과 분모의 48×49×50이므로 계산 결과는 <span class=\"math-fraction\" role=\"img\" aria-label=\"117600분의 6\"><span>6</span><span>117600</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"19600분의 1\"><span>1</span><span>19600</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><p>(1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 2\"><span>2</span><span>4</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>) × … × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"39분의 2\"><span>2</span><span>39</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 2\"><span>2</span><span>40</span></span>)</p>",
    "answer": "1/780",
    "solution": "<ol><li>괄호 안을 각각 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 2\"><span>2</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> × … × <span class=\"math-fraction\" role=\"img\" aria-label=\"39분의 37\"><span>37</span><span>39</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 38\"><span>38</span><span>40</span></span>입니다.</li><li>분자는 1부터 38까지, 분모는 3부터 40까지 1씩 커지므로 분자와 분모에 함께 있는 3부터 38까지의 수가 모두 약분됩니다.</li><li>남는 것은 분자의 1×2와 분모의 39×40이므로 계산 결과는 <span class=\"math-fraction\" role=\"img\" aria-label=\"1560분의 2\"><span>2</span><span>1560</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"780분의 1\"><span>1</span><span>780</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><p>(1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 4\"><span>4</span><span>6</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>) × … × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 4\"><span>4</span><span>23</span></span>) × (1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 4\"><span>4</span><span>24</span></span>)</p>",
    "answer": "1/10626",
    "solution": "<ol><li>괄호 안을 각각 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 2\"><span>2</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> × … × <span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 19\"><span>19</span><span>23</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 20\"><span>20</span><span>24</span></span>입니다.</li><li>분자는 1부터 20까지, 분모는 5부터 24까지 1씩 커지므로 분자와 분모에 함께 있는 5부터 20까지의 수가 모두 약분됩니다.</li><li>남는 것은 분자의 1×2×3×4와 분모의 21×22×23×24이므로 계산 결과는 <span class=\"math-fraction\" role=\"img\" aria-label=\"255024분의 24\"><span>24</span><span>255024</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10626분의 1\"><span>1</span><span>10626</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-4": {
  "key": "silryeok52U2E2Mission4",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음은 대각선이 각각 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 7분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span> cm인 정사각형을 겹쳐 놓은 것입니다. 전체 도형의 넓이를 구하세요.</p><svg viewBox=\"0 0 265 190\" style=\"width:100%;max-width:265px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"대각선을 가로와 세로로 놓은 크기가 같은 두 정사각형이 한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 오도록 겹쳐 있는 그림\"><g fill=\"none\" stroke=\"#222\" stroke-linejoin=\"round\"><polygon points=\"20,95 95,20 170,95 95,170\" stroke-width=\"1.6\"/><polygon points=\"95,95 170,20 245,95 170,170\" stroke-width=\"1.6\"/><g stroke-width=\"1.1\" stroke-dasharray=\"2.5 2.5\"><line x1=\"20\" y1=\"95\" x2=\"95\" y2=\"95\"/><line x1=\"95\" y1=\"20\" x2=\"95\" y2=\"170\"/><line x1=\"170\" y1=\"95\" x2=\"245\" y2=\"95\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"170\"/></g><line x1=\"95\" y1=\"95\" x2=\"170\" y2=\"95\" stroke-width=\"1.6\"/></g></svg>",
    "answer": "23 1/7 cm²",
    "solution": "<ol><li>정사각형 한 개의 넓이는 (대각선) × (대각선) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 36\"><span>36</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 36\"><span>36</span><span>7</span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 49분의 11\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 11\"><span>11</span><span>49</span></span></span> (cm²)입니다.</li><li>한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 있으므로, 겹친 부분은 대각선의 길이가 정사각형 대각선의 절반인 정사각형입니다. 따라서 겹친 부분의 넓이는 한 정사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>인 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 49분의 11\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 11\"><span>11</span><span>49</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 49분의 15\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 15\"><span>15</span><span>49</span></span></span> (cm²)입니다.</li><li>전체 도형의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 49분의 11\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 11\"><span>11</span><span>49</span></span></span> × 2 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 49분의 15\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 15\"><span>15</span><span>49</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"23과 7분의 1\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span> (cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 대각선이 각각 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 7분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span> cm인 정사각형을 겹쳐 놓은 것입니다. 전체 도형의 넓이를 구하세요.</p><svg viewBox=\"0 0 265 190\" style=\"width:100%;max-width:265px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"대각선을 가로와 세로로 놓은 크기가 같은 두 정사각형이 한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 오도록 겹쳐 있는 그림\"><g fill=\"none\" stroke=\"#222\" stroke-linejoin=\"round\"><polygon points=\"20,95 95,20 170,95 95,170\" stroke-width=\"1.6\"/><polygon points=\"95,95 170,20 245,95 170,170\" stroke-width=\"1.6\"/><g stroke-width=\"1.1\" stroke-dasharray=\"2.5 2.5\"><line x1=\"20\" y1=\"95\" x2=\"95\" y2=\"95\"/><line x1=\"95\" y1=\"20\" x2=\"95\" y2=\"170\"/><line x1=\"170\" y1=\"95\" x2=\"245\" y2=\"95\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"170\"/></g><line x1=\"95\" y1=\"95\" x2=\"170\" y2=\"95\" stroke-width=\"1.6\"/></g></svg>",
    "answer": "10 2/7 cm²",
    "solution": "<ol><li>정사각형 한 개의 넓이는 (대각선) × (대각선) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 49분의 43\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 43\"><span>43</span><span>49</span></span></span> (cm²)입니다.</li><li>한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 있으므로, 겹친 부분은 대각선의 길이가 정사각형 대각선의 절반인 정사각형입니다. 따라서 겹친 부분의 넓이는 한 정사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>인 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 49분의 43\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 43\"><span>43</span><span>49</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 49분의 23\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 23\"><span>23</span><span>49</span></span></span> (cm²)입니다.</li><li>전체 도형의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 49분의 43\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 43\"><span>43</span><span>49</span></span></span> × 2 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 49분의 23\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 23\"><span>23</span><span>49</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"10과 7분의 2\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span> (cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음은 대각선이 각각 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 3분의 2\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> cm인 정사각형을 겹쳐 놓은 것입니다. 전체 도형의 넓이를 구하세요.</p><svg viewBox=\"0 0 265 190\" style=\"width:100%;max-width:265px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"대각선을 가로와 세로로 놓은 크기가 같은 두 정사각형이 한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 오도록 겹쳐 있는 그림\"><g fill=\"none\" stroke=\"#222\" stroke-linejoin=\"round\"><polygon points=\"20,95 95,20 170,95 95,170\" stroke-width=\"1.6\"/><polygon points=\"95,95 170,20 245,95 170,170\" stroke-width=\"1.6\"/><g stroke-width=\"1.1\" stroke-dasharray=\"2.5 2.5\"><line x1=\"20\" y1=\"95\" x2=\"95\" y2=\"95\"/><line x1=\"95\" y1=\"20\" x2=\"95\" y2=\"170\"/><line x1=\"170\" y1=\"95\" x2=\"245\" y2=\"95\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"170\"/></g><line x1=\"95\" y1=\"95\" x2=\"170\" y2=\"95\" stroke-width=\"1.6\"/></g></svg>",
    "answer": "38 8/9 cm²",
    "solution": "<ol><li>정사각형 한 개의 넓이는 (대각선) × (대각선) ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 20\"><span>20</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 20\"><span>20</span><span>3</span></span> ÷ 2 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 9분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span> (cm²)입니다.</li><li>한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점에 있으므로, 겹친 부분은 대각선의 길이가 정사각형 대각선의 절반인 정사각형입니다. 따라서 겹친 부분의 넓이는 한 정사각형 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>인 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 9분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 9분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span> (cm²)입니다.</li><li>전체 도형의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22와 9분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span> × 2 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5와 9분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"38과 9분의 8\"><span>38</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span></span> (cm²)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e2-mission-6": {
  "key": "silryeok52U2E2Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>지구 전체 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>은 바다이고, 바다의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>는 남반구에 있습니다. 북반구의 육지 넓이는 지구 전체 넓이의 몇 분의 몇인가요? (지구를 반으로 나누었을 때 북쪽을 북반구, 남쪽을 남반구라 합니다.)</p>",
    "answer": "1/5",
    "solution": "<ol><li>남반구에 있는 바다는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>입니다.</li><li>북반구에 있는 바다는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>입니다.</li><li>북반구는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이므로 북반구의 육지 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 공원 전체 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>는 잔디밭이고, 잔디밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>은 동쪽에 있습니다. 서쪽의 잔디밭이 아닌 부분의 넓이는 공원 전체 넓이의 몇 분의 몇인가요? (공원을 반으로 나누었을 때 동쪽 절반을 동쪽, 서쪽 절반을 서쪽이라 합니다.)</p>",
    "answer": "1/4",
    "solution": "<ol><li>동쪽에 있는 잔디밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>입니다.</li><li>서쪽에 있는 잔디밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li><li>서쪽은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이므로 서쪽의 잔디밭이 아닌 부분의 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 농장 전체 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>은 밭이고, 밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>는 북쪽에 있습니다. 남쪽의 밭이 아닌 부분의 넓이는 농장 전체 넓이의 몇 분의 몇인가요? (농장을 반으로 나누었을 때 북쪽 절반을 북쪽, 남쪽 절반을 남쪽이라 합니다.)</p>",
    "answer": "1/12",
    "solution": "<ol><li>북쪽에 있는 밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li><li>남쪽에 있는 밭은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>입니다.</li><li>남쪽은 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이므로 남쪽의 밭이 아닌 부분의 넓이는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span>입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u2-e3-mission-2": {
  "key": "silryeok52U2E3Mission2",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>하엘이는 음료수 한 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>만큼을 마셨고, 다엘이는 하엘이가 먹고 난 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>만큼을 먹었습니다. 다엘이가 마시고 남은 음료수의 양이 120mL일 때 하엘이가 마신 음료수의 양은 몇 mL였는지 구하세요.</p>",
    "answer": "150mL",
    "solution": "<ol><li>하엘이가 마시고 남은 양은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>입니다.</li><li>다엘이가 마시고 남은 양은 그 나머지의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>이므로 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li><li>전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이 120mL이므로 음료수 한 병은 120 × 3 = 360(mL)입니다.</li><li>하엘이가 마신 양은 360 × <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = 150(mL)입니다.</li></ol>"
   },
   {
    "prompt": "<p>서준이는 음료수 한 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>만큼을 마셨고, 민준이는 서준이가 마시고 난 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span>만큼을 마셨습니다. 민준이가 마시고 남은 음료수의 양이 180mL일 때 서준이가 마신 음료수의 양은 몇 mL였는지 구하세요.</p>",
    "answer": "120mL",
    "solution": "<ol><li>서준이가 마시고 남은 양은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span>입니다.</li><li>민준이가 마시고 남은 양은 그 나머지의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>이므로 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</li><li>전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>이 180mL이므로 음료수 한 병은 180 × 3 = 540(mL)입니다.</li><li>서준이가 마신 양은 540 × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> = 120(mL)입니다.</li></ol>"
   },
   {
    "prompt": "<p>지안이는 음료수 한 병의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>만큼을 마셨고, 다인이는 지안이가 마시고 난 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 5\"><span>5</span><span>14</span></span>만큼을 마셨습니다. 다인이가 마시고 남은 음료수의 양이 270mL일 때 지안이가 마신 음료수의 양은 몇 mL였는지 구하세요.</p>",
    "answer": "180mL",
    "solution": "<ol><li>지안이가 마시고 남은 양은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>입니다.</li><li>다인이가 마시고 남은 양은 그 나머지의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 5\"><span>5</span><span>14</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 9\"><span>9</span><span>14</span></span>이므로 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 9\"><span>9</span><span>14</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>입니다.</li><li>전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>이 270mL이므로 음료수 한 병은 270 ÷ 9 × 20 = 600(mL)입니다.</li><li>지안이가 마신 양은 600 × <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = 180(mL)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e1-example-1-1": {
  "key": "silryeok52U4E1Example11",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>7 × 0.25 − 3 × 0.25 + 0.75 × 4</li><li>37.5 × 2 × 3.65 + 12.5 × 2 × 3.65</li><li>0.54 × 19 − 0.72 × 9 + 0.18 × 39 − 0.36 × 29</li></ol>",
    "answer": "(1) 4 / (2) 365 / (3) 0.36",
    "solution": "<ol><li>(1) 0.75 × 4 = 0.25 × 3 × 4 = 0.25 × 12이므로 (7 − 3 + 12) × 0.25 = 16 × 0.25 = 4입니다.</li><li>(2) 2 × 3.65가 공통이므로 (37.5 + 12.5) × 2 × 3.65 = 50 × 2 × 3.65 = 365입니다.</li><li>(3) 모두 0.18을 써서 나타내면 0.54 × 19 = 0.18 × 57, 0.72 × 9 = 0.18 × 36, 0.18 × 39 = 0.18 × 39, 0.36 × 29 = 0.18 × 58이므로 0.18 × (57 − 36 + 39 − 58) = 0.18 × 2 = 0.36입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>9 × 0.35 − 4 × 0.35 + 1.05 × 5</li><li>26.5 × 4 × 1.25 + 13.5 × 4 × 1.25</li><li>0.42 × 17 − 0.56 × 8 + 0.14 × 35 − 0.28 × 22</li></ol>",
    "answer": "(1) 7 / (2) 200 / (3) 1.4",
    "solution": "<ol><li>(1) 1.05 × 5 = 0.35 × 3 × 5 = 0.35 × 15이므로 (9 − 4 + 15) × 0.35 = 20 × 0.35 = 7입니다.</li><li>(2) 4 × 1.25가 공통이므로 (26.5 + 13.5) × 4 × 1.25 = 40 × 4 × 1.25 = 200입니다.</li><li>(3) 모두 0.14를 써서 나타내면 0.42 × 17 = 0.14 × 51, 0.56 × 8 = 0.14 × 32, 0.14 × 35 = 0.14 × 35, 0.28 × 22 = 0.14 × 44이므로 0.14 × (51 − 32 + 35 − 44) = 0.14 × 10 = 1.4입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>8 × 0.15 − 2 × 0.15 + 0.45 × 6</li><li>62.5 × 3 × 2.4 + 37.5 × 3 × 2.4</li><li>0.48 × 21 − 0.64 × 11 + 0.16 × 45 − 0.32 × 30</li></ol>",
    "answer": "(1) 3.6 / (2) 720 / (3) 0.64",
    "solution": "<ol><li>(1) 0.45 × 6 = 0.15 × 3 × 6 = 0.15 × 18이므로 (8 − 2 + 18) × 0.15 = 24 × 0.15 = 3.6입니다.</li><li>(2) 3 × 2.4가 공통이므로 (62.5 + 37.5) × 3 × 2.4 = 100 × 3 × 2.4 = 720입니다.</li><li>(3) 모두 0.16을 써서 나타내면 0.48 × 21 = 0.16 × 63, 0.64 × 11 = 0.16 × 44, 0.16 × 45 = 0.16 × 45, 0.32 × 30 = 0.16 × 60이므로 0.16 × (63 − 44 + 45 − 60) = 0.16 × 4 = 0.64입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e1-mission-3": {
  "key": "silryeok52U4E1Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>한 모서리가 3.65cm인 정육면체 모양의 상자를 그림과 같이 끈으로 묶었습니다. 매듭에 사용된 끈의 길이가 8.8cm일 때, 사용된 끈의 길이는 몇 cm인가요?</p><svg viewBox=\"0 0 250 160\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 모서리가 3.65 cm인 정육면체 상자를 윗면에서 십자 모양이 되도록 끈으로 두 방향으로 한 바퀴씩 감아 묶고 윗면 가운데에 매듭을 지은 그림\"><g stroke=\"#222\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><polygon points=\"40,60 130,60 130,150 40,150\" fill=\"#e6e6e6\"/><polygon points=\"40,60 75,30 165,30 130,60\" fill=\"#f4f4f4\"/><polygon points=\"130,60 165,30 165,120 130,150\" fill=\"#c8c8c8\"/></g><g fill=\"#555\" stroke=\"none\"><polygon points=\"81.5,60 88.5,60 88.5,150 81.5,150\"/><polygon points=\"81.5,60 88.5,60 123.5,30 116.5,30\"/><polygon points=\"55.75,48 145.75,48 149.25,42 59.25,42\"/><polygon points=\"145.75,48 149.25,42 149.25,132 145.75,138\"/></g><g stroke=\"#333\" stroke-width=\"2\" fill=\"#777\"><ellipse cx=\"91\" cy=\"37\" rx=\"10\" ry=\"6\"/><ellipse cx=\"114\" cy=\"37\" rx=\"10\" ry=\"6\"/><circle cx=\"102.5\" cy=\"45\" r=\"5\"/></g><path d=\"M171,31 Q180,75 171,119\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"181\" y=\"80\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">3.65 cm</text></svg>",
    "answer": "38cm",
    "solution": "<ol><li>끈은 윗면에서 십자 모양으로 만나도록 두 방향으로 상자를 한 바퀴씩 감았습니다. 한 바퀴는 상자의 모서리 4개의 길이와 같습니다.</li><li>두 바퀴에 사용된 끈은 모서리 8개의 길이이므로 3.65 × 8 = 29.2(cm)입니다.</li><li>매듭에 사용된 끈을 더하면 29.2 + 8.8 = 38(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 모서리가 4.25cm인 정육면체 모양의 상자를 그림과 같이 끈으로 묶었습니다. 매듭에 사용된 끈의 길이가 9.6cm일 때, 사용된 끈의 길이는 몇 cm인가요?</p><svg viewBox=\"0 0 250 160\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 모서리가 4.25 cm인 정육면체 상자를 윗면에서 십자 모양이 되도록 끈으로 두 방향으로 한 바퀴씩 감아 묶고 윗면 가운데에 매듭을 지은 그림\"><g stroke=\"#222\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><polygon points=\"40,60 130,60 130,150 40,150\" fill=\"#e6e6e6\"/><polygon points=\"40,60 75,30 165,30 130,60\" fill=\"#f4f4f4\"/><polygon points=\"130,60 165,30 165,120 130,150\" fill=\"#c8c8c8\"/></g><g fill=\"#555\" stroke=\"none\"><polygon points=\"81.5,60 88.5,60 88.5,150 81.5,150\"/><polygon points=\"81.5,60 88.5,60 123.5,30 116.5,30\"/><polygon points=\"55.75,48 145.75,48 149.25,42 59.25,42\"/><polygon points=\"145.75,48 149.25,42 149.25,132 145.75,138\"/></g><g stroke=\"#333\" stroke-width=\"2\" fill=\"#777\"><ellipse cx=\"91\" cy=\"37\" rx=\"10\" ry=\"6\"/><ellipse cx=\"114\" cy=\"37\" rx=\"10\" ry=\"6\"/><circle cx=\"102.5\" cy=\"45\" r=\"5\"/></g><path d=\"M171,31 Q180,75 171,119\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"181\" y=\"80\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">4.25 cm</text></svg>",
    "answer": "43.6cm",
    "solution": "<ol><li>끈은 윗면에서 십자 모양으로 만나도록 두 방향으로 상자를 한 바퀴씩 감았습니다. 한 바퀴는 상자의 모서리 4개의 길이와 같습니다.</li><li>두 바퀴에 사용된 끈은 모서리 8개의 길이이므로 4.25 × 8 = 34(cm)입니다.</li><li>매듭에 사용된 끈을 더하면 34 + 9.6 = 43.6(cm)입니다.</li></ol>"
   },
   {
    "prompt": "<p>한 모서리가 2.85cm인 정육면체 모양의 상자를 그림과 같이 끈으로 묶었습니다. 매듭에 사용된 끈의 길이가 7.5cm일 때, 사용된 끈의 길이는 몇 cm인가요?</p><svg viewBox=\"0 0 250 160\" style=\"width:100%;max-width:250px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"한 모서리가 2.85 cm인 정육면체 상자를 윗면에서 십자 모양이 되도록 끈으로 두 방향으로 한 바퀴씩 감아 묶고 윗면 가운데에 매듭을 지은 그림\"><g stroke=\"#222\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><polygon points=\"40,60 130,60 130,150 40,150\" fill=\"#e6e6e6\"/><polygon points=\"40,60 75,30 165,30 130,60\" fill=\"#f4f4f4\"/><polygon points=\"130,60 165,30 165,120 130,150\" fill=\"#c8c8c8\"/></g><g fill=\"#555\" stroke=\"none\"><polygon points=\"81.5,60 88.5,60 88.5,150 81.5,150\"/><polygon points=\"81.5,60 88.5,60 123.5,30 116.5,30\"/><polygon points=\"55.75,48 145.75,48 149.25,42 59.25,42\"/><polygon points=\"145.75,48 149.25,42 149.25,132 145.75,138\"/></g><g stroke=\"#333\" stroke-width=\"2\" fill=\"#777\"><ellipse cx=\"91\" cy=\"37\" rx=\"10\" ry=\"6\"/><ellipse cx=\"114\" cy=\"37\" rx=\"10\" ry=\"6\"/><circle cx=\"102.5\" cy=\"45\" r=\"5\"/></g><path d=\"M171,31 Q180,75 171,119\" fill=\"none\" stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"181\" y=\"80\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">2.85 cm</text></svg>",
    "answer": "30.3cm",
    "solution": "<ol><li>끈은 윗면에서 십자 모양으로 만나도록 두 방향으로 상자를 한 바퀴씩 감았습니다. 한 바퀴는 상자의 모서리 4개의 길이와 같습니다.</li><li>두 바퀴에 사용된 끈은 모서리 8개의 길이이므로 2.85 × 8 = 22.8(cm)입니다.</li><li>매듭에 사용된 끈을 더하면 22.8 + 7.5 = 30.3(cm)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-exploration": {
  "key": "silryeok52U4E2Exploration",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>1분에 3.5L의 물이 나오는 ㉮ 수도꼭지와 10분에 46.5L의 물이 나오는 ㉯ 수도꼭지가 있습니다. 구멍이 뚫려 15초에 0.6L씩 새는 비어 있는 물통에 15분 12초 동안 두 수도꼭지를 모두 틀어서 물을 받으면, 물통에는 물이 몇 L 남나요?</p>",
    "answer": "87.4L",
    "solution": "<ol><li>㉯ 수도꼭지에서는 1분에 46.5 ÷ 10 = 4.65(L)의 물이 나옵니다.</li><li>1분은 15초의 4배이므로 1분에 0.6 × 4 = 2.4(L)씩 샙니다.</li><li>따라서 1분에 물통에 남는 물은 3.5 + 4.65 − 2.4 = 5.75(L)입니다.</li><li>15분 12초 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"15와 60분의 12\"><span>15</span><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 12\"><span>12</span><span>60</span></span></span>분 = 15.2분이므로 남는 물은 5.75 × 15.2 = 87.4(L)입니다.</li></ol>"
   },
   {
    "prompt": "<p>1분에 2.8L의 물이 나오는 ㉮ 수도꼭지와 10분에 35.5L의 물이 나오는 ㉯ 수도꼭지가 있습니다. 구멍이 뚫려 20초에 0.5L씩 새는 비어 있는 물통에 12분 24초 동안 두 수도꼭지를 모두 틀어서 물을 받으면, 물통에는 물이 몇 L 남나요?</p>",
    "answer": "60.14L",
    "solution": "<ol><li>㉯ 수도꼭지에서는 1분에 35.5 ÷ 10 = 3.55(L)의 물이 나옵니다.</li><li>1분은 20초의 3배이므로 1분에 0.5 × 3 = 1.5(L)씩 샙니다.</li><li>따라서 1분에 물통에 남는 물은 2.8 + 3.55 − 1.5 = 4.85(L)입니다.</li><li>12분 24초 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"12와 60분의 24\"><span>12</span><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 24\"><span>24</span><span>60</span></span></span>분 = 12.4분이므로 남는 물은 4.85 × 12.4 = 60.14(L)입니다.</li></ol>"
   },
   {
    "prompt": "<p>1분에 4.2L의 물이 나오는 ㉮ 수도꼭지와 10분에 28.5L의 물이 나오는 ㉯ 수도꼭지가 있습니다. 구멍이 뚫려 12초에 0.3L씩 새는 비어 있는 물통에 10분 18초 동안 두 수도꼭지를 모두 틀어서 물을 받으면, 물통에는 물이 몇 L 남나요?</p>",
    "answer": "57.165L",
    "solution": "<ol><li>㉯ 수도꼭지에서는 1분에 28.5 ÷ 10 = 2.85(L)의 물이 나옵니다.</li><li>1분은 12초의 5배이므로 1분에 0.3 × 5 = 1.5(L)씩 샙니다.</li><li>따라서 1분에 물통에 남는 물은 4.2 + 2.85 − 1.5 = 5.55(L)입니다.</li><li>10분 18초 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"10과 60분의 18\"><span>10</span><span class=\"math-fraction\" role=\"img\" aria-label=\"60분의 18\"><span>18</span><span>60</span></span></span>분 = 10.3분이므로 남는 물은 5.55 × 10.3 = 57.165(L)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-1": {
  "key": "silryeok52U4E2Mission1",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>6.8 × 1.5 × 3.2</li><li>4 × 0.82 × 1.25</li><li>2.38 × 3.14 − 1.28 × 3.14</li><li>(45 − 28) × 9.5 + 2.1 × 9.5</li><li>(3.78 × 6.1 − 3.78 × 3.7) × 0.3</li><li>2.8 × 1.9 + 1.7 × 3.8 − 5.7 × 1.4</li></ol>",
    "answer": "(1) 32.64 / (2) 4.1 / (3) 3.454 / (4) 181.45 / (5) 2.7216 / (6) 3.8",
    "solution": "<ol><li>(1) 6.8 × 1.5 = 10.2이고, 10.2 × 3.2 = 32.64입니다.</li><li>(2) 곱하는 순서를 바꾸어 4 × 1.25 = 5를 먼저 계산하면 5 × 0.82 = 4.1입니다.</li><li>(3) 3.14가 공통이므로 (2.38 − 1.28) × 3.14 = 1.1 × 3.14 = 3.454입니다.</li><li>(4) 9.5가 공통이므로 (45 − 28 + 2.1) × 9.5 = 19.1 × 9.5 = 181.45입니다.</li><li>(5) 3.78이 공통이므로 3.78 × (6.1 − 3.7) × 0.3 = 3.78 × 2.4 × 0.3 = 2.7216입니다.</li><li>(6) 3.8 = 1.9 × 2, 5.7 = 1.9 × 3이므로 1.7 × 3.8 = 3.4 × 1.9, 5.7 × 1.4 = 4.2 × 1.9입니다. 따라서 (2.8 + 3.4 − 4.2) × 1.9 = 2 × 1.9 = 3.8입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>4.6 × 2.5 × 1.8</li><li>8 × 0.37 × 1.25</li><li>4.57 × 2.6 − 2.37 × 2.6</li><li>(52 − 37) × 6.5 + 3.4 × 6.5</li><li>(2.46 × 7.3 − 2.46 × 4.8) × 0.4</li><li>3.6 × 2.3 + 1.5 × 4.6 − 6.9 × 1.2</li></ol>",
    "answer": "(1) 20.7 / (2) 3.7 / (3) 5.72 / (4) 119.6 / (5) 2.46 / (6) 6.9",
    "solution": "<ol><li>(1) 4.6 × 2.5 = 11.5이고, 11.5 × 1.8 = 20.7입니다.</li><li>(2) 곱하는 순서를 바꾸어 8 × 1.25 = 10을 먼저 계산하면 10 × 0.37 = 3.7입니다.</li><li>(3) 2.6이 공통이므로 (4.57 − 2.37) × 2.6 = 2.2 × 2.6 = 5.72입니다.</li><li>(4) 6.5가 공통이므로 (52 − 37 + 3.4) × 6.5 = 18.4 × 6.5 = 119.6입니다.</li><li>(5) 2.46이 공통이므로 2.46 × (7.3 − 4.8) × 0.4 = 2.46 × 2.5 × 0.4 = 2.46입니다.</li><li>(6) 4.6 = 2.3 × 2, 6.9 = 2.3 × 3이므로 1.5 × 4.6 = 3 × 2.3, 6.9 × 1.2 = 3.6 × 2.3입니다. 따라서 (3.6 + 3 − 3.6) × 2.3 = 3 × 2.3 = 6.9입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음을 계산하세요.</p><ol class=\"source-subquestions\"><li>5.4 × 1.5 × 2.6</li><li>4 × 0.96 × 2.5</li><li>3.86 × 1.75 − 1.46 × 1.75</li><li>(63 − 49) × 4.5 + 1.8 × 4.5</li><li>(1.85 × 8.2 − 1.85 × 5.6) × 0.5</li><li>4.2 × 1.7 + 2.5 × 3.4 − 5.1 × 2.6</li></ol>",
    "answer": "(1) 21.06 / (2) 9.6 / (3) 4.2 / (4) 71.1 / (5) 2.405 / (6) 2.38",
    "solution": "<ol><li>(1) 5.4 × 1.5 = 8.1이고, 8.1 × 2.6 = 21.06입니다.</li><li>(2) 곱하는 순서를 바꾸어 4 × 2.5 = 10을 먼저 계산하면 10 × 0.96 = 9.6입니다.</li><li>(3) 1.75가 공통이므로 (3.86 − 1.46) × 1.75 = 2.4 × 1.75 = 4.2입니다.</li><li>(4) 4.5가 공통이므로 (63 − 49 + 1.8) × 4.5 = 15.8 × 4.5 = 71.1입니다.</li><li>(5) 1.85가 공통이므로 1.85 × (8.2 − 5.6) × 0.5 = 1.85 × 2.6 × 0.5 = 2.405입니다.</li><li>(6) 3.4 = 1.7 × 2, 5.1 = 1.7 × 3이므로 2.5 × 3.4 = 5 × 1.7, 5.1 × 2.6 = 7.8 × 1.7입니다. 따라서 (4.2 + 5 − 7.8) × 1.7 = 1.4 × 1.7 = 2.38입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-3": {
  "key": "silryeok52U4E2Mission3",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>아래 직사각형에서 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0 0 331 268\" style=\"width:100%;max-width:331px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 대각선 ㄱㄷ, 대각선 위의 한 점을 지나는 가로선과 세로선. 윗변은 ㄱ에서 세로선까지 6.28 cm, 세로선에서 ㄹ까지 15.8 cm, 오른쪽 변은 가로선에서 ㄷ까지 17.45 cm. 오른쪽 위 작은 직사각형이 색칠되어 있음\"><rect x=\"121.5\" y=\"40\" width=\"129.6\" height=\"56.9\" fill=\"#bdbdbd\"/><g stroke=\"#222\" fill=\"none\"><rect x=\"70\" y=\"40\" width=\"181.1\" height=\"200.0\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"40\" x2=\"251.1\" y2=\"240.0\" stroke-width=\"1.3\"/><line x1=\"121.5\" y1=\"40\" x2=\"121.5\" y2=\"240.0\" stroke-width=\"1.1\"/><line x1=\"70\" y1=\"96.9\" x2=\"251.1\" y2=\"96.9\" stroke-width=\"1.1\"/></g><g stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"><path d=\"M70,36 Q95.75,26 121.5,36\"/><path d=\"M121.5,36 Q186.3,26 251.1,36\"/><path d=\"M255.1,96.9 Q265.1,168.45 255.1,240.0\"/></g><text x=\"95.75\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">6.28 cm</text><text x=\"186.3\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">15.8 cm</text><text x=\"269.1\" y=\"173.45\" font-size=\"13\" fill=\"#222\" text-anchor=\"start\" style=\"font-family:inherit\">17.45 cm</text><text x=\"60\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄱ</text><text x=\"60\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄴ</text><text x=\"261.1\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄷ</text><text x=\"261.1\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄹ</text></svg>",
    "answer": "109.586cm²",
    "solution": "<ol><li>대각선 ㄱㄷ은 직사각형을 넓이가 같은 두 삼각형으로 나눕니다. 대각선 위의 한 점을 지나는 가로선과 세로선이 만든 작은 직사각형 중 대각선이 지나는 두 직사각형도 각각 대각선에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</li><li>큰 삼각형에서 대각선이 지나는 두 직사각형의 반쪽씩을 빼면, 대각선 위쪽에 남는 색칠한 직사각형(오른쪽 위)과 대각선 아래쪽에 남는 왼쪽 아래 직사각형의 넓이가 같습니다.</li><li>왼쪽 아래 직사각형은 가로가 6.28cm, 세로가 17.45cm이므로 색칠한 부분의 넓이는 6.28 × 17.45 = 109.586(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래 직사각형에서 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0 0 324 268\" style=\"width:100%;max-width:324px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 대각선 ㄱㄷ, 대각선 위의 한 점을 지나는 가로선과 세로선. 윗변은 ㄱ에서 세로선까지 5.36 cm, 세로선에서 ㄹ까지 12.4 cm, 오른쪽 변은 가로선에서 ㄷ까지 14.25 cm. 오른쪽 위 작은 직사각형이 색칠되어 있음\"><rect x=\"122.5\" y=\"40\" width=\"121.5\" height=\"60.4\" fill=\"#bdbdbd\"/><g stroke=\"#222\" fill=\"none\"><rect x=\"70\" y=\"40\" width=\"174.0\" height=\"200.0\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"40\" x2=\"244.0\" y2=\"240.0\" stroke-width=\"1.3\"/><line x1=\"122.5\" y1=\"40\" x2=\"122.5\" y2=\"240.0\" stroke-width=\"1.1\"/><line x1=\"70\" y1=\"100.4\" x2=\"244.0\" y2=\"100.4\" stroke-width=\"1.1\"/></g><g stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"><path d=\"M70,36 Q96.25,26 122.5,36\"/><path d=\"M122.5,36 Q183.25,26 244.0,36\"/><path d=\"M248.0,100.4 Q258.0,170.2 248.0,240.0\"/></g><text x=\"96.25\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">5.36 cm</text><text x=\"183.25\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">12.4 cm</text><text x=\"262.0\" y=\"175.2\" font-size=\"13\" fill=\"#222\" text-anchor=\"start\" style=\"font-family:inherit\">14.25 cm</text><text x=\"60\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄱ</text><text x=\"60\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄴ</text><text x=\"254.0\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄷ</text><text x=\"254.0\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄹ</text></svg>",
    "answer": "76.38cm²",
    "solution": "<ol><li>대각선 ㄱㄷ은 직사각형을 넓이가 같은 두 삼각형으로 나눕니다. 대각선 위의 한 점을 지나는 가로선과 세로선이 만든 작은 직사각형 중 대각선이 지나는 두 직사각형도 각각 대각선에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</li><li>큰 삼각형에서 대각선이 지나는 두 직사각형의 반쪽씩을 빼면, 대각선 위쪽에 남는 색칠한 직사각형(오른쪽 위)과 대각선 아래쪽에 남는 왼쪽 아래 직사각형의 넓이가 같습니다.</li><li>왼쪽 아래 직사각형은 가로가 5.36cm, 세로가 14.25cm이므로 색칠한 부분의 넓이는 5.36 × 14.25 = 76.38(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>아래 직사각형에서 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg viewBox=\"0 0 315 268\" style=\"width:100%;max-width:315px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 대각선 ㄱㄷ, 대각선 위의 한 점을 지나는 가로선과 세로선. 윗변은 ㄱ에서 세로선까지 4.85 cm, 세로선에서 ㄹ까지 11.2 cm, 오른쪽 변은 가로선에서 ㄷ까지 13.6 cm. 오른쪽 위 작은 직사각형이 색칠되어 있음\"><rect x=\"119.8\" y=\"40\" width=\"114.9\" height=\"60.4\" fill=\"#bdbdbd\"/><g stroke=\"#222\" fill=\"none\"><rect x=\"70\" y=\"40\" width=\"164.7\" height=\"200.0\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"40\" x2=\"234.7\" y2=\"240.0\" stroke-width=\"1.3\"/><line x1=\"119.8\" y1=\"40\" x2=\"119.8\" y2=\"240.0\" stroke-width=\"1.1\"/><line x1=\"70\" y1=\"100.4\" x2=\"234.7\" y2=\"100.4\" stroke-width=\"1.1\"/></g><g stroke=\"#55524d\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"><path d=\"M70,36 Q94.9,26 119.8,36\"/><path d=\"M119.8,36 Q177.25,26 234.7,36\"/><path d=\"M238.7,100.4 Q248.7,170.2 238.7,240.0\"/></g><text x=\"94.9\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">4.85 cm</text><text x=\"177.25\" y=\"24\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">11.2 cm</text><text x=\"252.7\" y=\"175.2\" font-size=\"13\" fill=\"#222\" text-anchor=\"start\" style=\"font-family:inherit\">13.6 cm</text><text x=\"60\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄱ</text><text x=\"60\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄴ</text><text x=\"244.7\" y=\"254.0\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄷ</text><text x=\"244.7\" y=\"44\" font-size=\"13\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\">ㄹ</text></svg>",
    "answer": "65.96cm²",
    "solution": "<ol><li>대각선 ㄱㄷ은 직사각형을 넓이가 같은 두 삼각형으로 나눕니다. 대각선 위의 한 점을 지나는 가로선과 세로선이 만든 작은 직사각형 중 대각선이 지나는 두 직사각형도 각각 대각선에 의해 넓이가 같은 두 삼각형으로 나뉩니다.</li><li>큰 삼각형에서 대각선이 지나는 두 직사각형의 반쪽씩을 빼면, 대각선 위쪽에 남는 색칠한 직사각형(오른쪽 위)과 대각선 아래쪽에 남는 왼쪽 아래 직사각형의 넓이가 같습니다.</li><li>왼쪽 아래 직사각형은 가로가 4.85cm, 세로가 13.6cm이므로 색칠한 부분의 넓이는 4.85 × 13.6 = 65.96(cm²)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-5": {
  "key": "silryeok52U4E2Mission5",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<div style=\"display:flex;gap:10px;align-items:flex-start\"><p style=\"flex:1;margin:0\">오른쪽 그림과 같은 물탱크에 물이 50L 들어 있습니다. ㉮ 수도에서는 1분에 22.4L의 물이 나오고 ㉯ 수도로는 1분에 11.8L의 물이 빠져나갑니다. ㉮ 수도와 ㉯ 수도를 동시에 틀었다가 1분 12초 후에 ㉮ 수도를 먼저 잠그고 다시 30초 후에 ㉯ 수도를 잠갔다면 물탱크에 들어 있는 물은 몇 L가 되나요?</p><svg viewBox=\"0 0 150 175\" style=\"width:120px;max-width:40%;height:auto;flex:none\" role=\"img\" aria-label=\"위쪽에 ㉮ 수도, 아래쪽 옆면에 ㉯ 수도가 달린 원통 모양 물탱크에 물이 일부 들어 있는 그림\"><path d=\"M25,98 L25,150 A45,9 0 0 0 115,150 L115,98 A45,9 0 0 1 25,98 Z\" fill=\"#9a9a9a\"/><ellipse cx=\"70\" cy=\"98\" rx=\"45\" ry=\"9\" fill=\"#b8b8b8\" stroke=\"#222\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"><ellipse cx=\"70\" cy=\"45\" rx=\"45\" ry=\"9\"/><path d=\"M25,45 L25,150 A45,9 0 0 0 115,150 L115,45\"/></g><g fill=\"#ddd\" stroke=\"#222\" stroke-width=\"1.3\"><rect x=\"20\" y=\"14\" width=\"34\" height=\"8\"/><rect x=\"46\" y=\"22\" width=\"8\" height=\"10\"/><rect x=\"30\" y=\"8\" width=\"6\" height=\"6\"/><rect x=\"115\" y=\"138\" width=\"18\" height=\"8\"/><rect x=\"127\" y=\"146\" width=\"7\" height=\"10\"/><rect x=\"121\" y=\"132\" width=\"5\" height=\"6\"/></g><g font-size=\"16\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\"><text x=\"11\" y=\"22\">㉮</text><text x=\"139\" y=\"128\">㉯</text></g></svg></div>",
    "answer": "56.82L",
    "solution": "<ol><li>두 수도를 함께 틀면 1분에 22.4 − 11.8 = 10.6(L)씩 물이 늘어납니다.</li><li>1분 12초 = 1.2분이므로 그동안 늘어난 물은 10.6 × 1.2 = 12.72(L)입니다.</li><li>30초 = 0.5분 동안 ㉯ 수도로 빠져나간 물은 11.8 × 0.5 = 5.9(L)입니다.</li><li>따라서 물탱크의 물은 50 + 12.72 − 5.9 = 56.82(L)입니다.</li></ol>"
   },
   {
    "prompt": "<div style=\"display:flex;gap:10px;align-items:flex-start\"><p style=\"flex:1;margin:0\">오른쪽 그림과 같은 물탱크에 물이 40L 들어 있습니다. ㉮ 수도에서는 1분에 18.6L의 물이 나오고 ㉯ 수도로는 1분에 9.5L의 물이 빠져나갑니다. ㉮ 수도와 ㉯ 수도를 동시에 틀었다가 1분 24초 후에 ㉮ 수도를 먼저 잠그고 다시 36초 후에 ㉯ 수도를 잠갔다면 물탱크에 들어 있는 물은 몇 L가 되나요?</p><svg viewBox=\"0 0 150 175\" style=\"width:120px;max-width:40%;height:auto;flex:none\" role=\"img\" aria-label=\"위쪽에 ㉮ 수도, 아래쪽 옆면에 ㉯ 수도가 달린 원통 모양 물탱크에 물이 일부 들어 있는 그림\"><path d=\"M25,98 L25,150 A45,9 0 0 0 115,150 L115,98 A45,9 0 0 1 25,98 Z\" fill=\"#9a9a9a\"/><ellipse cx=\"70\" cy=\"98\" rx=\"45\" ry=\"9\" fill=\"#b8b8b8\" stroke=\"#222\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"><ellipse cx=\"70\" cy=\"45\" rx=\"45\" ry=\"9\"/><path d=\"M25,45 L25,150 A45,9 0 0 0 115,150 L115,45\"/></g><g fill=\"#ddd\" stroke=\"#222\" stroke-width=\"1.3\"><rect x=\"20\" y=\"14\" width=\"34\" height=\"8\"/><rect x=\"46\" y=\"22\" width=\"8\" height=\"10\"/><rect x=\"30\" y=\"8\" width=\"6\" height=\"6\"/><rect x=\"115\" y=\"138\" width=\"18\" height=\"8\"/><rect x=\"127\" y=\"146\" width=\"7\" height=\"10\"/><rect x=\"121\" y=\"132\" width=\"5\" height=\"6\"/></g><g font-size=\"16\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\"><text x=\"11\" y=\"22\">㉮</text><text x=\"139\" y=\"128\">㉯</text></g></svg></div>",
    "answer": "47.04L",
    "solution": "<ol><li>두 수도를 함께 틀면 1분에 18.6 − 9.5 = 9.1(L)씩 물이 늘어납니다.</li><li>1분 24초 = 1.4분이므로 그동안 늘어난 물은 9.1 × 1.4 = 12.74(L)입니다.</li><li>36초 = 0.6분 동안 ㉯ 수도로 빠져나간 물은 9.5 × 0.6 = 5.7(L)입니다.</li><li>따라서 물탱크의 물은 40 + 12.74 − 5.7 = 47.04(L)입니다.</li></ol>"
   },
   {
    "prompt": "<div style=\"display:flex;gap:10px;align-items:flex-start\"><p style=\"flex:1;margin:0\">오른쪽 그림과 같은 물탱크에 물이 65L 들어 있습니다. ㉮ 수도에서는 1분에 25.5L의 물이 나오고 ㉯ 수도로는 1분에 14.2L의 물이 빠져나갑니다. ㉮ 수도와 ㉯ 수도를 동시에 틀었다가 2분 6초 후에 ㉮ 수도를 먼저 잠그고 다시 48초 후에 ㉯ 수도를 잠갔다면 물탱크에 들어 있는 물은 몇 L가 되나요?</p><svg viewBox=\"0 0 150 175\" style=\"width:120px;max-width:40%;height:auto;flex:none\" role=\"img\" aria-label=\"위쪽에 ㉮ 수도, 아래쪽 옆면에 ㉯ 수도가 달린 원통 모양 물탱크에 물이 일부 들어 있는 그림\"><path d=\"M25,98 L25,150 A45,9 0 0 0 115,150 L115,98 A45,9 0 0 1 25,98 Z\" fill=\"#9a9a9a\"/><ellipse cx=\"70\" cy=\"98\" rx=\"45\" ry=\"9\" fill=\"#b8b8b8\" stroke=\"#222\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"><ellipse cx=\"70\" cy=\"45\" rx=\"45\" ry=\"9\"/><path d=\"M25,45 L25,150 A45,9 0 0 0 115,150 L115,45\"/></g><g fill=\"#ddd\" stroke=\"#222\" stroke-width=\"1.3\"><rect x=\"20\" y=\"14\" width=\"34\" height=\"8\"/><rect x=\"46\" y=\"22\" width=\"8\" height=\"10\"/><rect x=\"30\" y=\"8\" width=\"6\" height=\"6\"/><rect x=\"115\" y=\"138\" width=\"18\" height=\"8\"/><rect x=\"127\" y=\"146\" width=\"7\" height=\"10\"/><rect x=\"121\" y=\"132\" width=\"5\" height=\"6\"/></g><g font-size=\"16\" fill=\"#222\" text-anchor=\"middle\" style=\"font-family:inherit\"><text x=\"11\" y=\"22\">㉮</text><text x=\"139\" y=\"128\">㉯</text></g></svg></div>",
    "answer": "77.37L",
    "solution": "<ol><li>두 수도를 함께 틀면 1분에 25.5 − 14.2 = 11.3(L)씩 물이 늘어납니다.</li><li>2분 6초 = 2.1분이므로 그동안 늘어난 물은 11.3 × 2.1 = 23.73(L)입니다.</li><li>48초 = 0.8분 동안 ㉯ 수도로 빠져나간 물은 14.2 × 0.8 = 11.36(L)입니다.</li><li>따라서 물탱크의 물은 65 + 23.73 − 11.36 = 77.37(L)입니다.</li></ol>"
   }
  ]
 },
 "5-2s-u4-e2-mission-6": {
  "key": "silryeok52U4E2Mission6",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>어떤 정사각형의 가로를 1.6cm 늘이고 세로를 1.6cm 줄여서 직사각형을 만들었더니 직사각형의 넓이가 처음 정사각형의 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 24\"><span>24</span><span>25</span></span>가 되었습니다. 처음 정사각형의 넓이를 구하세요.</p>",
    "answer": "64cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면, 세로를 1.6cm 줄이면 넓이가 1.6 × □만큼 줄고, 가로를 1.6cm 늘이면 (□ − 1.6) × 1.6만큼 늘어납니다.</li><li>줄어든 넓이에서 늘어난 넓이를 빼면 1.6 × □ − (□ − 1.6) × 1.6 = 1.6 × 1.6 = 2.56(cm²)이므로, 직사각형은 처음 정사각형보다 넓이가 2.56cm² 작습니다.</li><li>이 2.56cm²가 처음 넓이의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 24\"><span>24</span><span>25</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 1\"><span>1</span><span>25</span></span>이므로 처음 정사각형의 넓이는 2.56 × 25 = 64(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 정사각형의 가로를 1.5cm 늘이고 세로를 1.5cm 줄여서 직사각형을 만들었더니 직사각형의 넓이가 처음 정사각형의 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 15\"><span>15</span><span>16</span></span>가 되었습니다. 처음 정사각형의 넓이를 구하세요.</p>",
    "answer": "36cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면, 세로를 1.5cm 줄이면 넓이가 1.5 × □만큼 줄고, 가로를 1.5cm 늘이면 (□ − 1.5) × 1.5만큼 늘어납니다.</li><li>줄어든 넓이에서 늘어난 넓이를 빼면 1.5 × □ − (□ − 1.5) × 1.5 = 1.5 × 1.5 = 2.25(cm²)이므로, 직사각형은 처음 정사각형보다 넓이가 2.25cm² 작습니다.</li><li>이 2.25cm²가 처음 넓이의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 15\"><span>15</span><span>16</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 1\"><span>1</span><span>16</span></span>이므로 처음 정사각형의 넓이는 2.25 × 16 = 36(cm²)입니다.</li></ol>"
   },
   {
    "prompt": "<p>어떤 정사각형의 가로를 1.2cm 늘이고 세로를 1.2cm 줄여서 직사각형을 만들었더니 직사각형의 넓이가 처음 정사각형의 넓이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>이 되었습니다. 처음 정사각형의 넓이를 구하세요.</p>",
    "answer": "12.96cm²",
    "solution": "<ol><li>처음 정사각형의 한 변을 □cm라 하면, 세로를 1.2cm 줄이면 넓이가 1.2 × □만큼 줄고, 가로를 1.2cm 늘이면 (□ − 1.2) × 1.2만큼 늘어납니다.</li><li>줄어든 넓이에서 늘어난 넓이를 빼면 1.2 × □ − (□ − 1.2) × 1.2 = 1.2 × 1.2 = 1.44(cm²)이므로, 직사각형은 처음 정사각형보다 넓이가 1.44cm² 작습니다.</li><li>이 1.44cm²가 처음 넓이의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 1\"><span>1</span><span>9</span></span>이므로 처음 정사각형의 넓이는 1.44 × 9 = 12.96(cm²)입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
