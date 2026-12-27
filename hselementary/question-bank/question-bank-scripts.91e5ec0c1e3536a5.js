
try {
// 2026-12-14 (Sonnet): 6-2 실력 2단원 잠긴 확인학습 재검수(2차). 원본 필기와 독립 계산이 일치한 89문항을 연다. 나머지 잠긴 문항은 건드리지 않는다.
// 원문 파일(source-6-2-silryeok-originals-sonnet2-u2.js)을 먼저 싣고, 기존 review-batch·originals·review-sonnet 파일보다 뒤에 싣는다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U2 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const originals = root.HSE_SILRYEOK_SONNET2_U2_ORIGINALS;
  if (!originals) throw new Error("6-2 실력 Sonnet2 U2 원문 파일을 먼저 불러와야 합니다.");
  const releasedReason = "원문 PDF의 문장·수·단위·답 형식을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u2-practice-3-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-7-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-9-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-10-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-11-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-12-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-17-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-19-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-20-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-21-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-22-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-23-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-24-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-25-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-26-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-27-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-37-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-38-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-39-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-42-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-45-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-46-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-47-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-48-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-49-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-51-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-52-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-53-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-54-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-55-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-57-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-58-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-59-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-60-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-61-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-63-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-64-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-67-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-69-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-70-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-72-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-81-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-83-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-84-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-85-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-86-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-87-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-89-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-90-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-91-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-92-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-93-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-94-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-95-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-96-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-100-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-101-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-103-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-104-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-13-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-18-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소수점이 필기 동그라미에 가렸으나 나눗셈이 성립하는 읽기가 하나뿐이고 필기 상자 답과 같음." },
    { sourceItemId: "6-2s-u2-practice-50-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-65-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-68-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-73-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-74-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-75-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 수 카드 한 장이 가렸으나 필기 식에서 확정함. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-76-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-77-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-78-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-97-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-105-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-106-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-107-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-108-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-109-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-110-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 가려진 소수는 필기 식과 정수로 떨어지는 답으로 확정함." },
    { sourceItemId: "6-2s-u2-practice-111-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 필기 동그라미·밑줄에 가린 글자는 필기 계산줄과 상자 답이 같은 값에 닿아 확정함." },
    { sourceItemId: "6-2s-u2-practice-113-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 지문의 B 수도 물의 양(셋째 자리)이 동그라미에 가렸으나 필기 계산줄과 상자 답이 일치함." },
    { sourceItemId: "6-2s-u2-practice-114-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 단위 일부가 동그라미에 가렸으나 필기 계산줄과 상자 답이 일치함." },
    { sourceItemId: "6-2s-u2-practice-14-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함. 지문 속 나눗셈 모양은 인쇄가 필기에 가렸으나 경시 PDF의 같은 문제(수 카드·모양·묻는 것 모두 같음)로 확인함." },
    { sourceItemId: "6-2s-u2-practice-115-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 책에 필기 답이 둘(하나는 지워짐) 있으나 지우지 않은 쪽이 독립 계산과 같음." },
    { sourceItemId: "6-2s-u2-practice-116-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "date-time", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 계산이 나누어떨어지는 값이며 필기 시각과 같음." },
    { sourceItemId: "6-2s-u2-practice-118-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 첫 문장 앞부분이 동그라미에 일부 가렸으나 필기 계산줄과 상자 답이 같고 계산이 나누어떨어짐." },
    { sourceItemId: "6-2s-u2-practice-119-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 그림의 23cm·27cm를 이용한 확인: C의 깊이가 143+27=170cm로 막대 길이의 85%와 맞음. 그림은 원본과 나란히 대조함." },
    { sourceItemId: "6-2s-u2-practice-8-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 삼각형 밑변 수치는 그림의 인쇄 7.5cm와 필기 계산줄이 같고 나누어떨어짐." },
    { sourceItemId: "6-2s-u2-practice-40-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 문제의 시계 그림은 인쇄본이 아니라 필기로 그린 스케치라 지문만 등록함. 숫자 일부가 동그라미에 가렸으나 나누어떨어지는 값과 필기 상자 답이 같음." },
    { sourceItemId: "6-2s-u2-practice-62-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 창고 그림은 인쇄본이 아니라 필기 스케치라 지문만 등록함. 두께 글자 일부가 동그라미에 가렸으나 문맥으로 확정." },
    { sourceItemId: "6-2s-u2-practice-99-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 문제의 직사각형 스케치는 필기라 지문만 등록함." },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(3-3)와 경시판 같은 문제(3-3)의 필기 답과 독립 계산이 일치. 실력 지문의 「약」을 바로잡음." },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(3-4)와 경시판 같은 문제(3-4)의 필기 답과 독립 계산이 일치." },
    { sourceItemId: "6-2s-u2-e6-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(6-1)와 경시판 같은 문제(Mission 5)의 필기 답과 독립 계산이 일치. 실력 쪽 필기는 식 세우기 도중에 끝나 최종 답이 없음." },
    { sourceItemId: "6-2s-u2-e6-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(6-2)와 경시판 같은 문제(6-1)의 필기 답과 독립 계산이 일치." },
    { sourceItemId: "6-2s-u2-e6-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 심화판 같은 문제(6-3, 그림 포함)의 필기 답과 독립 계산이 일치. 실력 쪽은 필기 답 없음." },
    { sourceItemId: "6-2s-u2-practice-41-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 네 개의 답을 책의 상자 답으로 확인(지우지 않고 네모로 표시한 값)." },
    { sourceItemId: "6-2s-u2-practice-43-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 첫 번째 카드는 빗금에 가려 3으로 읽음(필기 계산줄 43.15=8.63÷0.2와 맞음). 전수 계산 확인." },
    { sourceItemId: "6-2s-u2-practice-56-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. ☆ 정의의 뺄셈 기호는 펜 선에 가렸으나 필기 계산(6☆2=3/4)로 확정." },
    { sourceItemId: "6-2s-u2-practice-66-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 세 개의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-71-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 두 값의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-79-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 지문 일부(「두 자리 수」)가 펜 선에 가렸으나 필기 식의 □.□□ 형태와 상자 답이 독립 계산과 일치. 필기 중간 줄(6.99)은 나머지 범위를 잘못 잡은 필기 실수로 보임." },
    { sourceItemId: "6-2s-u2-practice-80-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 인쇄 수(0.83, 0.835)는 동그라미에 가렸으나 필기 식에서 확인." },
    { sourceItemId: "6-2s-u2-practice-82-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 두 값의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-88-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 소문항 두 값의 답을 책의 상자 답으로 확인." },
    { sourceItemId: "6-2s-u2-practice-98-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 「25%」의 % 기호는 펜 선에 가렸으나 필기 식(25/100)으로 확정. 필기 상자 답과 독립 계산 일치." },
    { sourceItemId: "6-2s-u2-practice-102-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 책의 필기 상자 답은 독립 계산과 일치. 필기 계산줄은 중간 수(3600, 21510 등)가 틀린 필기 실수." },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "mismatch", contract: "single-value", reason: releasedReason + " 지문의 요구 단위(m)를 원본 확대로 다시 확인. 책의 필기 답은 km 단위로 쓰여 요구 단위와 맞지 않아, 필기의 단위 환산 누락으로 보고 독립 계산을 답으로 함. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "unclear", contract: "single-value", reason: releasedReason + " 책의 필기는 범위까지만 있고 최종 답이 없어 직접 풀었음: 범위 계산과 0부터 9까지 전부 대입하는 두 방법의 결과가 같음. 지문 속 식은 인쇄된 작은 글씨로 확인. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "mismatch", contract: "multi-part", reason: releasedReason + " 같은 문제가 심화판 4-1에 있고(지문 같음) 심화판 필기 셋 모두 독립 계산과 일치. 실력 필기의 셋째 줄은 몫을 소수 첫째 자리까지 구해 「자연수 부분까지」 조건과 달라 필기 실수로 판단." },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "mismatch", contract: "single-value", reason: releasedReason + " 지문(나누는 수·몫)을 원본 확대로 다시 확인. 책의 필기는 상자 답만 있고 계산줄이 없으며, 그 상자 값을 어떤 읽기로 바꿔도 조건에 맞지 않음(나머지가 나누는 수보다 커짐). 필기의 나머지 상한 실수로 보고 독립 계산을 답으로 함. 같은 문제는 심화판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-e6-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "unclear", contract: "single-value", reason: releasedReason + " 책의 필기는 식 세우기까지만 있고 최종 답이 없어 직접 풀었음: 식 풀이와 대입 확인(0.1cm 간격 전수 계산)의 결과가 같음. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-practice-29-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 그림은 원본과 나란히 대조(compare). 안쪽 직사각형 속 가는 선과 굵은 가위표는 필기로 보고 그리지 않음." },
    { sourceItemId: "6-2s-u2-practice-34-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 그림의 직사각형 위 3.2 표시와 곱셈 필기는 필기로 보고 그리지 않음." },
    { sourceItemId: "6-2s-u2-practice-35-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 그림 위 15.4cm 표시 옆의 필기 덧표시는 그리지 않음." },
    { sourceItemId: "6-2s-u2-practice-36-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 넓이 수 일부가 동그라미에 가렸으나 필기 계산줄과 정수 결과로 확정함." },
    { sourceItemId: "6-2s-u2-practice-117-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 경시판의 확인한 쪽에서 찾지 못해 실력 원본의 필기로만 확인. 그림은 원본과 나란히 대조(compare). 점 ㄷ의 글자는 그림에서 가려 문장의 선분 ㅁㄷ을 따라 큰 직사각형의 오른쪽 아래 꼭짓점에 붙임. 세 변 1.8·2.4·3으로 직각삼각형 관계도 확인." },
    { sourceItemId: "6-2s-u2-practice-44-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 사용자 원본 판독 확인: 수 카드와 식의 칸 형식을 사용자가 확정. 독립 계산(전수 대입·최대/최소 논리 두 방법)과 필기 계산줄이 일치." },
    { sourceItemId: "6-2s-u2-practice-112-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 사용자 원본 판독 확인: 가려진 비율을 사용자가 확정. 독립 계산(분수 방법·거꾸로 검산 두 방법)과 필기 답 상자가 일치." },
    { sourceItemId: "6-2s-u2-practice-28-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 사용자 원본 판독 확인: 대각선 표시의 읽기를 사용자가 확정. 그림은 원본과 나란히 대조(compare). 독립 계산과 필기 계산줄·답 상자가 일치." },
    { sourceItemId: "6-2s-u2-practice-30-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 사용자 원본 판독 확인: 점 ㄱ·ㄴ 위치와 길이 표시를 사용자가 확정. 그림은 원본과 나란히 대조(compare). 독립 계산과 필기 계산줄·답 상자가 일치." },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 사용자 원본 판독 확인: 각도와 답 상자를 사용자가 확정. 독립 계산(각 변화량 방법·전수 대입 두 방법)과 일치. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-practice-31-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 점 이름·꼭짓점 위치를 원본 확대(zoom 10)로 확정(ㄱ 왼쪽 위, ㄴ 왼쪽 아래, ㄷ 오른쪽 아래, ㄹ 오른쪽 위, 색칠 삼각형은 ㄱ·ㄹ과 아랫변 위의 점). 높이 표시 앞자리는 필기 동그라미에 일부 가려 필기 계산줄로 확정. 그림은 원본과 나란히 대조(compare). 독립 계산(사다리꼴 공식·넓이 비 두 방법)과 필기 상자가 일치. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-practice-32-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 점 이름과 두 삼각형 위치를 원본 확대로 확정. 그림은 원본과 나란히 대조(compare). 독립 계산(넓이에서 거꾸로·밑변 비 두 방법)과 필기 상자가 일치. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-practice-33-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 사용자 확인으로 그림 구조 확정(사다리꼴, 대각선 ㄴㄹ 위의 점 ㅁ, 선분 ㄱㄷ·ㅁㄷ·ㄱㅁ). 그림은 원본과 나란히 대조(compare). 독립 계산(넓이 빼기·좌표 대입 두 방법)과 필기 상자가 일치. 같은 문제는 심화판·경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-practice-15-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: releasedReason + " 칸 채우기 형식: 인쇄된 수와 빈칸 위치를 원본 확대로 구분해 등록했고, 독립 계산과 책의 필기가 일치함. 같은 문제는 경시판에서 찾지 못함." },
    { sourceItemId: "6-2s-u2-practice-16-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 사용자 원본 판독 확인: 필기에 가려진 나누는 수의 앞자리를 사용자가 확인. 인쇄된 수와 빈칸 위치를 구분해 등록했고, 독립 계산과 책의 필기가 일치함." },
  ];
  const integrityPatch = {};
  function apply() {
    if (items.length !== 125 || new Set(items.map(item => item.sourceItemId)).size !== 125) throw new Error("Sonnet2 U2 검수 묶음은 125개 문항이어야 합니다.");
    for (const item of items) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet2 U2 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet2 U2 잠금 상태 오류: ${review.sourceItemId}`);
      root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
        ...originals[review.sourceItemId], sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
      };
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.reviewReason = review.reason;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
    }
    return api;
  }
  const api = { items, originals, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 3단원 확인학습 2차 재검수(Sonnet). 실력 PDF 109·112쪽을 확대해 직접 읽은 문항만 원문 고정으로 등록한다.
// 심화·경시 답지의 같은 번호 문항은 지문·그림이 실력과 같을 때만 근거로 썼다(확인학습 8번만 같은 문제로 확인).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U3_ORIGINALS = api;
  api.register();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const INK = "#111";
  const text = (x, y, s, size = 15, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${INK}" font-family="inherit">${s}</text>`;
  const svg = (viewBox, label, body, max = 640, id = "") => `<svg viewBox="${viewBox}" role="img" aria-label="${label}"${id ? ` data-sil62u3b="${id}"` : ""} xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${max}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const P = body => `<p>${body}</p>`;
  const frontView = h => h[0].map((_, c) => Math.max(...h.map(row => row[c])));
  const sideView = h => h.map(row => Math.max(...row)).reverse();
  const total = h => h.flat().reduce((a, b) => a + b, 0);
  const bottomFills = (heights, rows) => heights.flatMap((h, c) => Array.from({ length: h }, (_, k) => [rows - 1 - k, c]));
  function grid(name, x, y, cols, rows, cell, fills = []) {
    let s = "";
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) s += `<rect data-g="${name}" data-r="${r}" data-c="${c}" x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="none"/>`;
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="#d9d9d9" stroke="${INK}" stroke-width="1.6"/>`; });
    for (let c = 1; c < cols; c += 1) s += `<path d="M${x + c * cell} ${y}V${y + rows * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    for (let r = 1; r < rows; r += 1) s += `<path d="M${x} ${y + r * cell}H${x + cols * cell}" stroke="#555" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
    fills.forEach(([r, c]) => { s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`; });
    return s + `<rect x="${x}" y="${y}" width="${cols * cell}" height="${rows * cell}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  }
  function topShape(name, x, y, cells, cell, fillColor = "#ececec") {
    return cells.map(([r, c, v]) => `<rect data-g="${name}" data-r="${r}" data-c="${c}"${v != null ? ` data-v="${v}"` : ""} x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="${fillColor}" stroke="${INK}" stroke-width="1.6"/>`
      + (v != null ? text(x + c * cell + cell / 2, y + r * cell + cell / 2 + 7, v, 20) : "")).join("");
  }
  const entries = {};
  const product = (values, count) => count === 0 ? [[]] : product(values, count - 1).flatMap(rest => values.map(v => [...rest, v]));

  // 확인학습 3번: 위에서 본 모양(수)에서 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[4, 3, 1], [3, 2, 0], [1, 0, 0]];
    const front = frontView(h), side = sideView(h);
    if (front.join() !== "4,3,1" || side.join() !== "1,3,4") throw new Error("확인학습 3번 계산 불일치");
    const cells = [[0, 0, 4], [0, 1, 3], [0, 2, 1], [1, 0, 3], [1, 1, 2], [2, 0, 1]];
    const body = answered => topShape("top", 30, 30, cells, 38)
      + `<path d="M178 49H152M159 43L152 49L159 55" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(196, 54, "옆", 15)
      + `<path d="M68 178V160M62 167L68 160L74 167" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(68, 198, "앞", 15)
      + grid("front", 260, 30, 4, 4, 30, answered ? bottomFills(front, 4) : []) + text(320, 175, "앞", 15)
      + grid("side", 440, 30, 4, 4, 30, answered ? bottomFills(side, 4) : []) + text(500, 175, "옆", 15);
    entries["6-2s-u3-practice-3-original"] = {
      prompt: P("다음 그림에서 □ 안의 수는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 그려 보아라.")
        + svg("0 0 640 215", "위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "p3"),
      answer: "앞에서 본 모양은 왼쪽부터 4칸·3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 1칸·3칸·4칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 215", "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 4개(4, 3, 1 중 큰 수), 3개(3, 2 중 큰 수), 1개이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄은 1개, 가운데 줄은 3개(3, 2 중 큰 수), 뒤쪽 줄은 4개(4, 3, 1 중 큰 수)이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 8번: 위·앞에서 본 모양과 쌓기나무 24개로 쌓은 모양의 옆에서 본 모양을 그린다.
  (function () {
    const topCells = [[0, 1], [1, 1], [2, 0], [2, 1], [2, 2], [3, 2], [3, 3], [3, 4], [4, 1], [4, 2]];
    const frontHeights = [4, 1, 4, 2, 2];
    const sides = new Set();
    for (const combo of product([1, 2, 3, 4], topCells.length)) {
      const h = Array.from({ length: 5 }, () => Array(5).fill(0));
      topCells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (total(h) === 24 && frontView(h).join() === frontHeights.join()) sides.add(sideView(h).join());
    }
    if (sides.size !== 1 || [...sides][0] !== "4,4,4,1,1") throw new Error("확인학습 8번 계산 불일치");
    const side = [4, 4, 4, 1, 1];
    const body = answered => topShape("top", 20, 20, topCells.map(([r, c]) => [r, c]), 30, "#d9d9d9") + text(95, 195, "위", 15)
      + grid("front", 220, 50, 5, 4, 30, bottomFills(frontHeights, 4)) + text(295, 195, "앞", 15)
      + grid("side", 420, 20, 5, 5, 30, answered ? bottomFills(side, 5) : []) + text(495, 195, "오른쪽 옆", 15);
    entries["6-2s-u3-practice-8-original"] = {
      prompt: P("위와 앞에서 본 모양이 각각 그림과 같이 되도록 쌓기나무를 쌓았다. 사용한 쌓기나무가 24개일 때, 쌓은 모양의 옆에서 본 모양을 그려 보시오.")
        + svg("0 0 640 210", "위에서 본 모양, 앞에서 본 모양과 옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "p8"),
      answer: "옆에서 본 모양은 왼쪽부터 4칸·4칸·4칸·1칸·1칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 210", "오른쪽 옆에서 본 모양", body(true), 640),
      solution: P("앞에서 본 높이가 1인 둘째 세로줄의 네 칸은 쌓기나무가 1개씩이다. 높이가 2인 넷째·다섯째 세로줄은 각각 한 칸이므로 2개씩이다.")
        + P("첫째 줄은 한 칸이라 4개이다. 남은 24−4−4−4 = 12개가 셋째 세로줄 세 칸에 있으므로 이 세 칸은 모두 4개이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 가로줄부터 가장 높은 수는 4, 4, 4, 1, 1이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 29번: 규칙에 따라 쌓은 모양을 위에서 본 모양의 수로 나타낸 것에서 12번째 쌓기나무의 수.
  (function () {
    const nth = n => [[n, n + 2, 0], [0, 2 * n, 3], [0, 1, 2]];
    const sums = [1, 2, 3, 4].map(n => total(nth(n)));
    if (sums.join() !== "12,16,20,24" || total(nth(12)) !== 56) throw new Error("확인학습 29번 계산 불일치");
    const figure = (name, x, n, label) => {
      const g = nth(n);
      const cells = g.flatMap((row, r) => row.map((v, c) => v ? [r, c, v] : null).filter(Boolean));
      return topShape(name, x, 20, cells, 32, "#fff") + text(x + 48, 140, label, 15);
    };
    const body = [["f1", 20, 1, "첫째"], ["f2", 180, 2, "둘째"], ["f3", 340, 3, "셋째"], ["f4", 500, 4, "넷째"]].map(a => figure(...a)).join("") + text(626, 80, "…", 20);
    entries["6-2s-u3-practice-29-original"] = {
      prompt: P("규칙에 따라 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 12번째에 올 모양의 쌓기나무는 몇 개인지 구해 보아라.")
        + svg("0 0 650 155", "위에서 본 모양에 수를 쓴 첫째부터 넷째 모양", body, 650, "p29"),
      answer: "56개",
      solution: P("각 모양의 쌓기나무 수를 더하면 첫째 12개, 둘째 16개, 셋째 20개, 넷째 24개로 4개씩 늘어난다.")
        + P("12번째는 첫째보다 11번 늘어나므로 12+4×11 = 56개이다."),
      contract: "single-value"
    };
  })();

  // ---- 확인학습 9~12번: 위에서 본 모양(수)을 보고 앞·옆에서 본 모양을 그린다 ----
  const dimsOf = cells => [Math.max(...cells.map(c => c[0])) + 1, Math.max(...cells.map(c => c[1])) + 1];
  const heightsOf = cells => { const [R, C] = dimsOf(cells); const h = Array.from({ length: R }, () => Array(C).fill(0)); cells.forEach(([r, c, v]) => { h[r][c] = v; }); return h; };
  function topDir(name, x, y, cells, cell) {
    const [R, C] = dimsOf(cells), ex = x + C * cell, ey = y + R * cell;
    return topShape(name, x, y, cells, cell)
      + `<path d="M${ex + 30} ${y + cell / 2}H${ex + 6}M${ex + 13} ${y + cell / 2 - 6}L${ex + 6} ${y + cell / 2}L${ex + 13} ${y + cell / 2 + 6}" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(ex + 46, y + cell / 2 + 5, "옆", 15)
      + `<path d="M${x + cell / 2} ${ey + 30}V${ey + 8}M${x + cell / 2 - 6} ${ey + 15}L${x + cell / 2} ${ey + 8}L${x + cell / 2 + 6} ${ey + 15}" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(x + cell / 2, ey + 48, "앞", 15);
  }
  // part: {label, cells:[r,c,v], views:["front"|"side"]}
  function viewsItem(id, no, intro, parts, viewBoxH, rowGap, gsize = 4) {
    const GC = gsize, GR = gsize, CELL = 28;
    const views = part => { const h = heightsOf(part.cells); return { front: frontView(h), side: sideView(h) }; };
    const body = answered => parts.map((part, i) => {
      const y0 = 8 + i * rowGap, v = views(part), name = k => `${k}${i + 1}`;
      let s = part.label ? text(14, y0 + 16, part.label, 15) : "";
      s += topDir(name("top"), 40, y0 + 24, part.cells, 34);
      part.views.forEach((k, j) => {
        const x = 250 + j * 190;
        s += grid(name(k), x, y0 + 14, GC, GR, CELL, answered ? bottomFills(v[k], GR) : []) + text(x + GC * CELL / 2, y0 + 14 + GR * CELL + 20, k === "front" ? "앞" : "오른쪽 옆", 15);
      });
      return s;
    }).join("");
    const kor = k => (k === "front" ? "앞에서 본 모양" : "옆에서 본 모양");
    const answer = parts.map(part => { const v = views(part); return part.views.map(k => `${part.label ? part.label + " " : ""}${kor(k)}은 왼쪽부터 ${v[k].join("칸·")}칸 높이`).join(", "); }).join(" / ") + " (정답 그림 참고)";
    const solution = parts.map(part => {
      const v = views(part), hasF = part.views.includes("front"), hasS = part.views.includes("side");
      return (hasF ? P(`${part.label ? part.label + " " : ""}앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${v.front.join("개, ")}개이다.`) : "")
        + (hasS ? P(`${part.label ? part.label + " " : ""}오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수는 ${v.side.join("개, ")}개이다.`) : "");
    }).join("");
    entries[`6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg(`0 0 640 ${viewBoxH}`, "위에서 본 모양과 그릴 빈 모눈", body(false), 640, id),
      answer,
      answerVisual: svg(`0 0 640 ${viewBoxH}`, "앞·옆에서 본 모양", body(true), 640),
      solution, contract: "multi-view-drawing"
    };
  }
  viewsItem("p9", 9, "□ 안의 숫자는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 각각 그려 보아라.", [
    { label: "(1)", cells: [[0, 0, 3], [0, 1, 2], [1, 0, 1], [1, 1, 4]], views: ["front", "side"] },
    { label: "(2)", cells: [[0, 0, 3], [1, 0, 1], [1, 1, 2], [2, 0, 2], [2, 1, 1]], views: ["front", "side"] }
  ], 340, 165);
  viewsItem("p10", 10, "왼쪽은 쌓기나무를 쌓은 후 위에서 본 그림이다. 완성된 모양의 앞에서 본 모양을 그려 보아라.", [
    { label: "", cells: [[0, 0, 2], [0, 1, 3], [0, 2, 1], [1, 1, 1], [1, 2, 2]], views: ["front"] }
  ], 190, 165, 5);
  viewsItem("p11", 11, "오른쪽 쌓기나무를 쌓은 후 위에서 본 그림을 보고 완성된 모양의 앞과 옆에서 본 모양을 각각 그려 보아라.", [
    { label: "", cells: [[0, 1, 1], [0, 2, 3], [1, 0, 2], [1, 1, 3], [1, 2, 1], [2, 2, 1]], views: ["front", "side"] }
  ], 190, 180);
  viewsItem("p12", 12, "왼쪽 쌓기나무를 쌓은 후 위에서 본 그림을 보고 완성된 모양의 옆에서 본 모양을 그려 보아라.", [
    { label: "(1)", cells: [[0, 0, 2], [0, 2, 1], [1, 0, 1], [1, 1, 2], [1, 2, 3]], views: ["side"] },
    { label: "(2)", cells: [[0, 0, 1], [0, 1, 3], [1, 1, 2], [1, 2, 1], [2, 2, 2]], views: ["side"] }
  ], 350, 170, 5);

  // ---- 확인학습 16번: 위·앞·옆에서 본 모양에서 쌓기나무를 가장 적게 쓸 때 위에서 본 모양의 수 ----
  (function () {
    const front = [3, 1, 2], side = [2, 3]; // side: 왼쪽이 앞쪽
    const topCells = [[0, 0], [1, 0], [1, 1], [1, 2]];
    // 칸마다 가능한 최댓값, 줄·세로줄 조건을 모두 채우는 최솟값 탐색
    let best = null;
    const rowsOf = r => topCells.filter(c => c[0] === r);
    for (const combo of product([1, 2, 3], topCells.length)) {
      const h = Array.from({ length: 2 }, () => Array(3).fill(0));
      topCells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      const sideNow = [Math.max(...h[1]), Math.max(...h[0])];
      if (frontView(h).join() === front.join() && sideNow.join() === side.join()) { const t = total(h); if (!best || t < best.t) best = { t, h, n: 1 }; else if (t === best.t) best.n += 1; }
    }
    if (!best || best.t !== 7 || best.n !== 1 || best.h[0][0] !== 3 || best.h[1].join() !== "1,1,2") throw new Error("확인학습 16번 계산 불일치");
    const body = answered => {
      let s = "";
      s += grid("front", 30, 30, 3, 3, 34, bottomFills(front, 3)) + text(81, 160, "앞", 15);
      s += grid("side", 230, 30, 3, 3, 34, bottomFills(side, 3)) + text(281, 160, "오른쪽 옆", 15);
      s += `<path d="M345 80H372M365 74L372 80L365 86" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
      s += topShape("top", 410, 40, topCells.map(([r, c]) => [r, c, answered ? best.h[r][c] : null]), 40, "#fff") + text(470, 40 - 8, "위", 15);
      s += `<path d="M430 168V146M424 153L430 146L436 153" stroke="${INK}" stroke-width="1.6" fill="none"/>` + text(430, 188, "앞", 15);
      return s;
    };
    entries["6-2s-u3-practice-16-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양을 위, 앞, 옆(오른쪽)에서 본 모양이다. 쌓기나무를 가장 적게 사용할 때, 위에서 본 모양의 각 칸에 쌓여 있는 쌓기나무의 개수를 써라.")
        + svg("0 0 640 200", "앞·옆에서 본 모양과 수를 써넣을 위에서 본 모양", body(false), 640, "p16"),
      answer: "위에서 본 모양의 뒤쪽 칸 3개, 앞쪽 줄은 왼쪽부터 1개, 1개, 2개 (정답 그림 참고)",
      answerVisual: svg("0 0 640 200", "쌓기나무 수를 쓴 위에서 본 모양", body(true), 640),
      solution: P("옆에서 보면 뒤쪽 줄은 3개, 앞쪽 줄은 2개가 보인다. 뒤쪽 줄은 한 칸뿐이므로 그 칸에 3개이다.")
        + P("앞에서 본 모양에서 가운데 세로줄은 1개, 오른쪽 세로줄은 2개이므로 앞쪽 줄의 가운데 칸은 1개, 오른쪽 칸은 2개이다. 왼쪽 세로줄의 3개는 뒤쪽 칸이 채우므로 앞쪽 줄의 왼쪽 칸은 가장 적게 1개를 쌓는다."),
      contract: "diagram"
    };
  })();

  // ---- 확인학습 20번: 위·앞·옆에서 본 모양과 똑같이 쌓는 데 필요한 쌓기나무 수 ----
  (function () {
    const topCells = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 1]];
    const front = [1, 3, 3], side = [1, 3, 2]; // 옆: 왼쪽이 앞쪽(아래 줄)
    const h = Array.from({ length: 3 }, () => Array(3).fill(0));
    topCells.forEach(([r, c]) => { h[r][c] = Math.min(front[c], [2, 3, 1][r]); });
    if (total(h) !== 10 || frontView(h).join() !== front.join() || sideView(h).join() !== side.join()) throw new Error("확인학습 20번 계산 불일치");
    const body = [["top", 30, topCells, "위"], ["front", 230, bottomCells3(front), "앞"], ["side", 430, bottomCells3(side), "오른쪽 옆"]]
      .map(([n, x, cells, lab]) => grid(n, x, 30, 3, 3, 50, cells) + text(x + 75, 205, lab, 15)).join("");
    entries["6-2s-u3-practice-20-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양을 위, 앞, 옆(오른쪽)에서 본 모양이다. 똑같은 모양으로 쌓는 데 필요한 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 640 220", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "p20"),
      answer: "10개",
      solution: P("앞에서 본 높이는 왼쪽부터 1, 3, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 1, 3, 2개이다.")
        + P("위에서 본 모양의 칸마다 쌓기나무 수를 정하면 뒤쪽 줄은 1, 2개, 가운데 줄은 3, 3개, 앞쪽 줄은 1개이다. 모두 1+2+3+3+1 = 10개이다."),
      contract: "single-value"
    };
    function bottomCells3(heights) { return bottomFills(heights, 3); }
  })();

  // ---- 확인학습 21번: 위·앞·옆에서 본 모양대로 쌓는 방법의 수 ----
  (function () {
    const topCells = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
    const front = [2, 1, 3], side = [2, 3, 2]; // 옆: 왼쪽이 앞쪽(아래 줄)
    let count = 0;
    for (const combo of product([1, 2, 3], 7)) {
      const h = Array.from({ length: 3 }, () => Array(3).fill(0));
      topCells.forEach(([r, c], i) => { h[r][c] = combo[i]; });
      if (frontView(h).join() === front.join() && sideView(h).join() === side.join()) count += 1;
    }
    if (count !== 6) throw new Error("확인학습 21번 계산 불일치");
    const body = grid("top", 30, 30, 3, 3, 40, topCells) + text(90, 190, "(위)", 15)
      + grid("front", 230, 30, 3, 3, 40, bottomFills(front, 3)) + text(290, 190, "(앞)", 15)
      + grid("side", 430, 30, 3, 3, 40, bottomFills(side, 3)) + text(490, 190, "(오른쪽 옆)", 15);
    entries["6-2s-u3-practice-21-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같이 되도록 쌓기나무를 쌓으려고 한다. 만들 수 있는 방법은 모두 몇 가지인가?")
        + svg("0 0 640 205", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "p21"),
      answer: "6가지",
      solution: P("앞에서 본 높이는 왼쪽부터 2, 1, 3개, 옆에서 본 높이는 앞쪽 줄부터 2, 3, 2개이다. 뒤쪽 한 칸은 2개, 가운데 세로줄의 두 칸은 1개씩, 가운데 줄 오른쪽 칸은 3개로 정해진다.")
        + P("앞쪽 줄의 왼쪽·오른쪽 칸은 1개 또는 2개인데 둘 다 1개이면 앞쪽 줄에서 2개가 보이지 않으므로 3가지이다. 가운데 줄의 왼쪽 칸은 1개 또는 2개로 2가지이다. 따라서 3×2 = 6가지이다."),
      contract: "single-value"
    };
  })();

  // ---- 확인학습 22번: 위에서 본 모양에서 2층과 3층의 쌓기나무 수의 차 ----
  (function () {
    const A = [[0, 0, 2], [0, 1, 3], [1, 1, 2], [1, 2, 4], [2, 0, 1], [2, 1, 4], [2, 2, 3], [2, 3, 2], [3, 2, 2], [3, 3, 1]];
    const Bc = [[0, 0, 4], [0, 1, 3], [0, 2, 2], [1, 2, 2], [1, 3, 1], [2, 2, 1], [3, 1, 3], [3, 2, 1], [3, 3, 3]];
    const second = A.filter(c => c[2] >= 2).length, third = Bc.filter(c => c[2] >= 3).length;
    if (second !== 8 || third !== 4) throw new Error("확인학습 22번 계산 불일치");
    const body = text(22, 22, "가", 17) + topShape("a", 40, 34, A, 44, "#fff") + text(358, 22, "나", 17) + topShape("b", 376, 34, Bc, 44, "#fff");
    entries["6-2s-u3-practice-22-original"] = {
      prompt: P("다음은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양이다. 각 칸의 숫자는 그 칸에 쌓은 쌓기나무의 개수일 때, 가의 2층, 나의 3층에 놓인 쌓기나무의 개수의 차는 몇 개인가?")
        + svg("0 0 640 230", "위에서 본 모양 가와 나", body, 640, "p22"),
      answer: "4개",
      solution: P("2층에 쌓기나무가 놓이려면 그 칸의 수가 2 이상이어야 한다. 가에서 2 이상인 칸은 8칸이므로 2층에는 8개가 있다.")
        + P("3층은 그 칸의 수가 3 이상이어야 한다. 나에서 3 이상인 칸은 4칸이므로 3층에는 4개가 있다. 차는 8−4 = 4개이다."),
      contract: "single-value"
    };
  })();

  // ---- 겉면을 칠한 정육면체·직육면체를 등분한 문항(확인학습 48·49·50번) ----
  // 등각 투영 격자 입체(가로 a, 세로 b, 높이 c칸). 앞·오른쪽·위 세 면에 격자를 그린다.
  function gridCube(a, b, c, size, ox, oy, tag) {
    const hh = Math.sqrt(3) * size / 2, d = size / 2, base = oy + b * d + c * size;
    const v = (x, y, z) => [ox + (x + y) * hh, base + (x - y) * d - z * size];
    const P3 = pts => pts.map(p => v(...p).map(n => n.toFixed(1)).join(",")).join(" ");
    const face = (pts, fill) => `<polygon points="${P3(pts)}" fill="${fill}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
    let s = face([[0, 0, 0], [a, 0, 0], [a, 0, c], [0, 0, c]], "#fff") + face([[a, 0, 0], [a, b, 0], [a, b, c], [a, 0, c]], "#ececec") + face([[0, 0, c], [a, 0, c], [a, b, c], [0, b, c]], "#fff");
    const line = (p, q) => `<path d="M${v(...p).map(n => n.toFixed(1)).join(" ")}L${v(...q).map(n => n.toFixed(1)).join(" ")}" stroke="${INK}" stroke-width="0.8" fill="none"/>`;
    for (let i = 1; i < a; i += 1) s += line([i, 0, 0], [i, 0, c]) + line([i, 0, c], [i, b, c]);
    for (let k = 1; k < c; k += 1) s += line([0, 0, k], [a, 0, k]) + line([a, 0, k], [a, b, k]);
    for (let j = 1; j < b; j += 1) s += line([a, j, 0], [a, j, c]) + line([0, j, c], [a, j, c]);
    return `<g data-gc="${tag}" data-a="${a}" data-b="${b}" data-c="${c}" data-size="${size}" data-ox="${ox}" data-base="${base.toFixed(2)}">${s}</g>`;
  }
  const paintCounts = (a, b, c) => {
    const inner = x => Math.max(0, x - 2);
    return {
      zero: inner(a) * inner(b) * inner(c),
      one: 2 * (inner(a) * inner(b) + inner(a) * inner(c) + inner(b) * inner(c)),
      two: 4 * (inner(a) + inner(b) + inner(c))
    };
  };
  (function () {
    const n = paintCounts(10, 10, 10);
    if (n.zero !== 512 || n.one !== 384 || n.zero + n.one !== 896) throw new Error("확인학습 48번 계산 불일치");
    entries["6-2s-u3-practice-48-original"] = {
      prompt: P("겉면이 모두 파란색으로 칠해진 정육면체를 다음 그림과 같이 가로, 세로, 높이를 모두 10등분 하여 작은 정육면체를 1000개 만들었다. 잘라져서 생긴 작은 정육면체 중에서 한 면만 파랗게 색칠된 것과 한 면도 색칠되지 않은 것을 합하면 모두 몇 개인가?")
        + svg("0 0 320 300", "가로, 세로, 높이를 모두 10등분 한 정육면체", gridCube(10, 10, 10, 15, 20, 4, "g48"), 320, "p48"),
      answer: "896개",
      solution: P("한 면만 색칠된 작은 정육면체는 한 면의 가장자리를 뺀 (10−2)×(10−2) = 64개씩 6개 면이므로 64×6 = 384개이다.")
        + P("한 면도 색칠되지 않은 작은 정육면체는 안쪽의 8×8×8 = 512개이다. 따라서 384+512 = 896개이다."),
      contract: "single-value"
    };
    const m = paintCounts(5, 5, 5);
    if (m.two !== 36) throw new Error("확인학습 49번 계산 불일치");
    entries["6-2s-u3-practice-49-original"] = {
      prompt: P("쌓기나무 125개로 한 면이 쌓기나무 25개인 정육면체를 완성하였다. 완성된 정육면체의 겉면에 파란색 물감을 모두 칠하였을 때 2개의 면에 색이 칠해진 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 260 190", "쌓기나무 125개로 만든 정육면체", gridCube(5, 5, 5, 20, 20, 6, "g49"), 260, "p49"),
      answer: "36개",
      solution: P("2개의 면에 색이 칠해진 쌓기나무는 모서리에 있는 쌓기나무 중 꼭짓점을 뺀 것이다. 한 모서리에 5−2 = 3개씩이고 모서리가 12개이므로 3×12 = 36개이다."),
      contract: "single-value"
    };
    const q = paintCounts(3, 4, 5);
    if (q.zero !== 6 || q.one !== 22) throw new Error("확인학습 50번 계산 불일치");
    entries["6-2s-u3-practice-50-original"] = {
      prompt: P("정육면체의 겉면에 페인트를 칠한 후 가로로 3등분, 세로로 4등분, 높이로 5등분 하였다. 이때, 생겨난 작은 직육면체들 중에서 어느 면에도 페인트가 칠해지지 않은 직육면체의 개수와 한 면에만 페인트가 칠해진 직육면체의 개수를 각각 구하여라.")
        + svg("0 0 300 230", "가로 3등분, 세로 4등분, 높이 5등분 한 입체", gridCube(3, 4, 5, 26, 20, 6, "g50"), 300, "p50"),
      answer: "안 칠해진 것 6개, 한 면만 칠해진 것 22개",
      solution: P("어느 면에도 칠해지지 않은 것은 안쪽의 (3−2)×(4−2)×(5−2) = 1×2×3 = 6개이다.")
        + P("한 면에만 칠해진 것은 각 면의 가장자리를 뺀 부분이다. 위·아래 면 (3−2)×(4−2)=2개씩 2면, 앞·뒤 면 (3−2)×(5−2)=3개씩 2면, 옆 두 면 (4−2)×(5−2)=6개씩 2면이므로 4+6+12 = 22개이다."),
      contract: "ordered-pair"
    };
  })();

  // ---- 확인학습 36·37번: 규칙에 따라 쌓은 모양을 위에서 본 그림(수)의 합 ----
  (function () {
    const fig36 = n => [[0, 1, 2 * n - 1], [0, 2, 1], [1, 0, 2 * n], [1, 1, 3], [1, 2, n], [1, 3, 4 * n]];
    const sums36 = [1, 2, 3, 4].map(n => fig36(n).reduce((a, c) => a + c[2], 0));
    if (sums36.join() !== "12,21,30,39") throw new Error("확인학습 36번 계산 불일치");
    const body36 = [1, 2, 3].map((n, i) => topShape(`f${n}`, 20 + i * 190, 30, fig36(n), 38, "#fff")).join("") + text(612, 95, "……", 22);
    entries["6-2s-u3-practice-36-original"] = {
      prompt: P("규칙에 따라 쌓기나무를 쌓은 후 위에서 본 그림 위에 □ 안에 있는 수만큼 쌓기나무를 쌓으려고 한다. 네 번째에 올 모양을 만들기 위해서는 쌓기나무가 몇 개 필요한가?")
        + svg("0 0 650 120", "위에서 본 그림 위에 쌓을 쌓기나무의 수를 쓴 첫째부터 셋째 모양", body36, 650, "p36"),
      answer: "39개",
      solution: P("첫째 모양은 1+1+2+3+1+4 = 12개, 둘째 모양은 3+1+4+3+2+8 = 21개, 셋째 모양은 5+1+6+3+3+12 = 30개로 9개씩 늘어난다.")
        + P("네 번째 모양은 셋째보다 9개 더 필요하므로 30+9 = 39개이다."),
      contract: "single-value"
    };
    const fig37 = n => [[0, 0, 3 * n], [0, 1, 3], [1, 0, n], [1, 1, 2 * n + 2]];
    const sums37 = [1, 2, 3, 4, 5].map(n => fig37(n).reduce((a, c) => a + c[2], 0));
    if (sums37.join() !== "11,17,23,29,35") throw new Error("확인학습 37번 계산 불일치");
    const body37 = [1, 2, 3, 4].map((n, i) => topShape(`f${n}`, 20 + i * 150, 20, fig37(n), 44, "#fff")).join("") + text(628, 70, "……", 22);
    entries["6-2s-u3-practice-37-original"] = {
      prompt: P("규칙에 따라 쌓기나무를 쌓은 후 위에서 본 그림 위에 □ 안에 있는 수만큼 쌓기나무를 쌓으려고 한다. 다섯 번째에 올 모양을 만들기 위해서는 쌓기나무가 몇 개 필요한가?")
        + svg("0 0 660 125", "위에서 본 그림 위에 쌓을 쌓기나무의 수를 쓴 첫째부터 넷째 모양", body37, 660, "p37"),
      answer: "35개",
      solution: P("첫째 모양은 3+3+1+4 = 11개, 둘째 모양은 6+3+2+6 = 17개, 셋째 모양은 9+3+3+8 = 23개, 넷째 모양은 12+3+4+10 = 29개로 6개씩 늘어난다."),
      contract: "single-value"
    };
    entries["6-2s-u3-practice-37-original"].solution += P("다섯 번째 모양은 넷째보다 6개 더 필요하므로 29+6 = 35개이다.");
  })();


  // ---- 등각(입체) 쌓기나무 그림이 있는 확인학습(2026-12-14 3차) ----
  // 등각 투영 쌓기나무. 높이 배열의 행은 뒤 → 앞, 열은 왼쪽 → 오른쪽. 앞은 왼쪽 아래, 옆(오른쪽)은 오른쪽 아래에서 본다.
  function isoStack(h, size, ox, oy, tag, dark) {
    const R = h.length, C = h[0].length, hh = Math.sqrt(3) * size / 2, d = size / 2, maxH = Math.max(...h.flat());
    const baseY = oy + R * d + maxH * size;
    const v = (x, y, z) => `${(ox + (x + y) * hh).toFixed(1)},${(baseY + (x - y) * d - z * size).toFixed(1)}`;
    const face = pts => pts.map(p => v(...p)).join(" ");
    const cubes = [];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let k = 0; k < h[r][c]; k += 1) cubes.push({ x: c, y: R - 1 - r, z: k });
    cubes.sort((a, b) => b.y - a.y || a.x - b.x || a.z - b.z);
    const body = cubes.map(({ x, y, z }) => { const dk = dark && dark.has(`${R - 1 - y},${x},${z}`); return `<g data-cube="true"${dk ? ' data-dark="1"' : ""} stroke="${INK}" stroke-width="1.1" stroke-linejoin="round">`
      + `<polygon points="${face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])}" fill="${dk ? "#6a6a6a" : "#fff"}"/>`
      + `<polygon points="${face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]])}" fill="${dk ? "#3a3a3a" : "#d4d4d4"}"/>`
      + `<polygon points="${face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])}" fill="${dk ? "#505050" : "#ececec"}"/></g>`; }).join("");
    return { svg: `<g data-iso="${tag}" data-rows="${R}" data-cols="${C}" data-size="${size}" data-ox="${ox}" data-base="${baseY.toFixed(2)}" data-cube-count="${cubes.length}">${body}</g>`, width: (R + C) * hh, height: R * d + C * d + maxH * size, count: cubes.length };
  }
  // 칠해진 면 수: 바닥에 닿는 면을 칠하면(bottom) 맨 아래 쌓기나무도 한 면이 더 칠해진다.
  function paintFaces(h, bottom) {
    const R = h.length, C = h[0].length, at = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? h[r][c] : 0);
    const faces = [], freq = [0, 0, 0, 0, 0, 0, 0];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 1; z <= h[r][c]; z += 1) {
      let n = z === h[r][c] ? 1 : 0;
      if (bottom && z === 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (at(r + dr, c + dc) < z) n += 1; });
      faces.push({ r, c, z, n }); freq[n] += 1;
    }
    return { faces, freq: freq.slice(0, 6) };
  }
  function faceTable(name, x, y, cw, rh, values) {
    let s = "";
    for (let i = 0; i < 6; i += 1) {
      s += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + `<rect data-g="${name}" data-c="${i}" x="${x + i * cw}" y="${y + rh}" width="${cw}" height="${rh}" fill="none" stroke="${INK}" stroke-width="1.6"/>`
        + text(x + i * cw + cw / 2, y + rh / 2 + 6, i, 18)
        + (values ? text(x + i * cw + cw / 2, y + rh * 1.5 + 6, values[i], 18) : "");
    }
    return s;
  }
  const arrowUp = (x, y, len = 22) => `<path d="M${x} ${y}V${y - len}M${x - 6} ${y - len + 7}L${x} ${y - len}L${x + 6} ${y - len + 7}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  const arrowDown = (x, y, len = 22) => `<path d="M${x} ${y}V${y + len}M${x - 6} ${y + len - 7}L${x} ${y + len}L${x + 6} ${y + len - 7}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  const arrowLeft = (x, y, len = 24) => `<path d="M${x} ${y}H${x - len}M${x - len + 7} ${y - 6}L${x - len} ${y}L${x - len + 7} ${y + 6}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  const cellsOf = h => h.flatMap((row, r) => row.map((v, c) => (v ? [r, c] : null)).filter(Boolean));

  // 위·앞·옆에서 본 모양을 모두 그리는 문항(쌓기나무 그림 + 빈 모눈 3개). 확인학습 1·5번.
  function stackViews(id, no, intro, h, opt) {
    const size = opt.size, iso = isoStack(h, size, 30, 40, id, opt.dark), n = opt.grid, cell = opt.cell, hv = opt.after || h;
    const top = cellsOf(hv).map(([r, c]) => [r + opt.topShift[0], c + opt.topShift[1]]);
    const front = frontView(hv), side = sideView(hv);
    if (iso.count !== opt.cubes || total(h) !== opt.cubes) throw new Error(`확인학습 ${no}번 쌓기나무 수 불일치`);
    const gx = [250, 250 + n * cell + 36, 250 + 2 * (n * cell + 36)];
    const body = answered => iso.svg
      + arrowDown(32, 18, 20) + text(32, 14, "위", 15)
      + text(24, 40 + iso.height - 4, "앞", 15) + text(30 + iso.width + 4, 40 + iso.height - 4, "옆", 15)
      + grid("top", gx[0], 24, n, n, cell, answered ? top : []) + text(gx[0] + n * cell / 2, 24 + n * cell + 22, "위", 15)
      + grid("front", gx[1], 24, n, n, cell, answered ? bottomFills(front, n) : []) + text(gx[1] + n * cell / 2, 24 + n * cell + 22, "앞", 15)
      + grid("side", gx[2], 24, n, n, cell, answered ? bottomFills(side, n) : []) + text(gx[2] + n * cell / 2, 24 + n * cell + 22, "옆", 15);
    const H = Math.max(40 + iso.height + 8, 24 + n * cell + 34);
    const vb = `0 0 ${gx[2] + n * cell + 20} ${Math.ceil(H)}`;
    entries[opt.key || `6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg(vb, "쌓기나무로 쌓은 모양과 위·앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 700, id),
      answer: opt.answer,
      answerVisual: svg(vb, "위, 앞, 옆에서 본 모양", body(true), 700),
      solution: opt.solution(front, side),
      contract: "multi-view-drawing"
    };
    return { iso, front, side };
  }
  (function () {
    const h = [[0, 0, 2], [3, 1, 2], [1, 0, 1]];
    stackViews("p1", 1, "왼쪽 그림은 쌓기나무 10개로 만든 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려 보아라.", h,
      { size: 26, grid: 4, cell: 28, cubes: 10, topShift: [1, 0],
        answer: "위에서 본 모양은 뒤쪽 줄 오른쪽 1칸, 가운데 줄 3칸, 앞쪽 줄 양 끝 2칸, 앞에서 본 모양은 왼쪽부터 3칸·1칸·2칸 높이, 옆에서 본 모양은 왼쪽부터 1칸·3칸·2칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("위에서 보면 쌓기나무가 놓인 6칸이 보인다. 뒤쪽 줄은 오른쪽 1칸, 가운데 줄은 3칸 모두, 앞쪽 줄은 양 끝 2칸이다.")
          + P(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${f.join("개, ")}개이다.`)
          + P(`오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 쌓기나무는 ${s.join("개, ")}개이다.`) });
  })();
  (function () {
    const h = [[1, 1, 0], [1, 3, 1], [1, 2, 0]];
    stackViews("p5", 5, "오른쪽 그림은 쌓기나무 10개를 쌓은 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려 보아라. (단, 바닥에 닿는 면의 개수는 7개다.)", h,
      { size: 26, grid: 5, cell: 24, cubes: 10, topShift: [1, 1],
        answer: "위에서 본 모양은 7칸, 앞에서 본 모양은 왼쪽부터 1칸·3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 2칸·3칸·1칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("바닥에 닿는 면이 7개이므로 쌓기나무가 놓인 자리는 7칸이고, 위에서 보면 7칸이 보인다.")
          + P(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${f.join("개, ")}개이다.`)
          + P(`오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 ${s.join("개, ")}개이다.`) });
  })();

  // 확인학습 15번: 쌓기나무로 쌓은 모양과 1층 모양을 보고 2층·3층 모양을 그린다.
  (function () {
    const h = [[3, 2, 1], [0, 1, 0]];
    const layer = k => cellsOf(h.map(row => row.map(v => (v >= k ? 1 : 0))));
    if (total(h) !== 7 || layer(1).length !== 4 || layer(2).length !== 2 || layer(3).length !== 1) throw new Error("확인학습 15번 계산 불일치");
    const iso = isoStack(h, 28, 30, 30, "iso15"), cell = 34, gx = [250, 380, 510], gy = 56;
    const body = answered => iso.svg + text(24, 30 + iso.height - 4, "앞", 15)
      + [["l1", "1층", layer(1)], ["l2", "2층", answered ? layer(2) : []], ["l3", "3층", answered ? layer(3) : []]].map(([name, lab, cells], i) =>
        text(gx[i] + 1.5 * cell, gy - 12, lab, 15) + grid(name, gx[i], gy, 3, 2, cell, cells) + arrowUp(gx[i] + 1.5 * cell, gy + 2 * cell + 34, 20) + text(gx[i] + 1.5 * cell, gy + 2 * cell + 52, "앞", 15)).join("");
    const vb = `0 0 640 ${Math.ceil(Math.max(30 + iso.height + 8, gy + 2 * cell + 62))}`;
    entries["6-2s-u3-practice-15-original"] = {
      prompt: P("다음 쌓기나무로 쌓은 모양과 1층 모양을 보고 2층과 3층 모양을 각각 그려라.")
        + svg(vb, "쌓기나무로 쌓은 모양, 1층 모양과 2층·3층 모양을 그릴 빈 모눈", body(false), 640, "p15"),
      answer: "2층은 뒤쪽 줄 왼쪽 2칸, 3층은 뒤쪽 줄 맨 왼쪽 1칸 (정답 그림 참고)",
      answerVisual: svg(vb, "2층과 3층 모양", body(true), 640),
      solution: P("1층 모양은 뒤쪽 줄에 3칸, 앞쪽 줄 가운데에 1칸이다. 뒤쪽 줄의 쌓기나무는 왼쪽부터 3개, 2개, 1개 쌓여 있다.")
        + P("2층에는 쌓기나무가 2개 이상 쌓인 칸, 곧 뒤쪽 줄 왼쪽 2칸이 있고, 3층에는 3개 쌓인 맨 왼쪽 1칸만 있다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 18번: 쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 앞·옆에서 본 모양을 그린다.
  (function () {
    const h = [[2, 1], [0, 1], [3, 1]];
    const front = frontView(h), side = sideView(h);
    if (total(h) !== 8 || front.join() !== "3,1" || side.join() !== "3,1,2") throw new Error("확인학습 18번 계산 불일치");
    const iso = isoStack(h, 28, 40, 40, "iso18");
    const topX = 250, topY = 46, tc = 24, fx = 380, sx = 500, gy = 44, gc = 30;
    const body = answered => iso.svg + arrowDown(34, 22, 18) + text(34, 16, "위", 15) + text(24, 40 + iso.height - 4, "앞", 15) + text(40 + iso.width + 8, 40 + iso.height - 4, "옆", 15)
      + topShape("top", topX, topY, cellsOf(h).map(([r, c]) => [r, c]), tc, "#d9d9d9") + text(topX + tc, topY - 12, "위", 15)
      + arrowUp(topX + tc, topY + 3 * tc + 36, 20) + text(topX + tc, topY + 3 * tc + 52, "앞", 15)
      + arrowLeft(topX + 2 * tc + 36, topY + 1.5 * tc, 20) + text(topX + 2 * tc + 48, topY + 1.5 * tc + 5, "옆", 15)
      + grid("front", fx, gy, 2, 3, gc, answered ? bottomFills(front, 3) : []) + text(fx + gc, gy + 3 * gc + 22, "앞", 15)
      + grid("side", sx, gy, 3, 3, gc, answered ? bottomFills(side, 3) : []) + text(sx + 1.5 * gc, gy + 3 * gc + 22, "옆", 15);
    const vb = `0 0 640 ${Math.ceil(Math.max(40 + iso.height + 8, topY + 3 * tc + 62))}`;
    entries["6-2s-u3-practice-18-original"] = {
      prompt: P("다음 쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 앞, 옆에서 본 모양을 각각 그려라.")
        + svg(vb, "쌓기나무로 쌓은 모양, 위에서 본 모양과 앞·옆에서 본 모양을 그릴 빈 모눈", body(false), 640, "p18"),
      answer: "앞에서 본 모양은 왼쪽부터 3칸·1칸 높이, 옆에서 본 모양은 왼쪽부터 3칸·1칸·2칸 높이 (정답 그림 참고)",
      answerVisual: svg(vb, "앞에서 본 모양과 옆에서 본 모양", body(true), 640),
      solution: P("위에서 본 모양의 칸마다 쌓기나무 수를 구하면 뒤쪽 줄은 2개, 1개, 가운데 줄은 오른쪽 1개, 앞쪽 줄은 3개, 1개이다.")
        + P(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보인다. 왼쪽 줄부터 ${front.join("개, ")}개이다.`)
        + P(`오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 ${side.join("개, ")}개이다.`),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 43·45번: 직육면체 모양으로 쌓은 쌓기나무에서 한 면·두 면이 색칠된 개수(바닥면 포함).
  const cuboidPaint = (a, b, c) => {
    const faces = [];
    for (let x = 0; x < a; x += 1) for (let y = 0; y < b; y += 1) for (let z = 0; z < c; z += 1) faces.push((x === 0) + (x === a - 1) + (y === 0) + (y === b - 1) + (z === 0) + (z === c - 1));
    return n => faces.filter(f => f === n).length;
  };
  (function () {
    const n = cuboidPaint(4, 2, 3);
    if (n(1) !== 4 || n(2) !== 12 || n(3) !== 8 || n(0) !== 0) throw new Error("확인학습 43번 계산 불일치");
    entries["6-2s-u3-practice-43-original"] = {
      prompt: P("다음 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 부분이 한 면과 두 면인 쌓기나무의 개수를 각각 구하여라.")
        + svg("0 0 260 190", "가로 4개, 세로 2개, 높이 3개로 쌓은 직육면체", gridCube(4, 2, 3, 24, 30, 6, "g43"), 260, "p43"),
      answer: "한 면 4개, 두 면 12개",
      solution: P("가로 4개, 세로 2개, 높이 3개이다. 한 면만 칠해진 것은 각 면의 가장자리를 뺀 안쪽 칸인데, 앞·뒤 면에서 (4−2)×(3−2) = 2개씩 모두 4개이고 나머지 면은 0개이다.")
        + P("두 면이 칠해진 것은 모서리에 있는 쌓기나무 중 꼭짓점을 뺀 것이다. 가로 모서리 4개에서 (4−2)×4 = 8개, 높이 모서리 4개에서 (3−2)×4 = 4개, 세로 모서리는 (2−2)×4 = 0개이므로 8+4 = 12개이다."),
      contract: "ordered-pair"
    };
    const m = cuboidPaint(5, 3, 3);
    if (m(1) !== 14 || m(2) !== 20 || m(3) !== 8) throw new Error("확인학습 45번 계산 불일치");
    entries["6-2s-u3-practice-45-original"] = {
      prompt: P("쌓기나무 45개로 다음과 같은 직육면체 모양을 만든 후, 바닥면을 포함한 모든 겉면에 색을 칠하였다. 한 면과 두 면이 색칠된 쌓기나무는 각각 몇 개인가?")
        + svg("0 0 300 200", "가로 5개, 세로 3개, 높이 3개로 쌓은 직육면체", gridCube(5, 3, 3, 22, 24, 6, "g45"), 300, "p45"),
      answer: "한 면 14개, 두 면 20개",
      solution: P("가로 5개, 세로 3개, 높이 3개이므로 5×3×3 = 45개이다. 한 면만 칠해진 것은 각 면의 가장자리를 뺀 안쪽 칸이다. 위·아래 면은 (5−2)×(3−2) = 3개씩, 앞·뒤 면은 (5−2)×(3−2) = 3개씩, 양옆 면은 (3−2)×(3−2) = 1개씩이므로 3×2+3×2+1×2 = 14개이다.")
        + P("두 면이 칠해진 것은 모서리에 있는 쌓기나무 중 꼭짓점을 뺀 것이다. 가로 모서리 4개에서 (5−2)×4 = 12개, 세로 모서리 4개에서 (3−2)×4 = 4개, 높이 모서리 4개에서 (3−2)×4 = 4개이므로 12+4+4 = 20개이다."),
      contract: "ordered-pair"
    };
  })();

  // 확인학습 46·47번: 쌓기나무 모양에서 색칠된 면의 수가 같은 쌓기나무의 개수 표(바닥면 포함).
  function paintTableItem(no, id, intro, h, size, ox, answerFreq, label, solution, key) {
    const { freq } = paintFaces(h, true), iso = isoStack(h, size, ox, 16, id);
    if (freq.join() !== answerFreq.join() || iso.count !== total(h)) throw new Error(`확인학습 ${no}번 계산 불일치`);
    const tx = 20 + iso.width + ox + 40, W = Math.max(640, tx + 6 * 52 + 12), ty = 40 + iso.height / 2 - 40;
    const body = answered => iso.svg + faceTable("table", tx, ty, 52, 38, answered ? freq : null);
    const vb = `0 0 ${W} ${Math.ceil(iso.height + 40)}`;
    entries[key || `6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg(vb, label, body(false), W, id),
      answer: freq.join(", "),
      answerVisual: svg(vb, "색칠된 면의 수별 쌓기나무 개수", body(true), W),
      solution: solution(freq),
      contract: "table"
    };
  }
  paintTableItem(46, "p46", "오른쪽 그림과 같이 13개의 쌓기나무를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.",
    [[4, 2], [3, 2], [0, 2]], 26, 20, [0, 0, 4, 5, 3, 1], "쌓기나무 13개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표",
    f => P("층별로 세면 1층 5개, 2층 5개, 3층 2개, 4층 1개로 모두 13개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다. 1층은 3, 3, 3, 2, 4면, 2층은 2, 2, 3, 2, 4면, 3층은 3, 4면, 4층은 5면이다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`));
  paintTableItem(47, "p47", "다음 그림과 같이 쌓기나무를 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.",
    [[1, 1, 1, 1, 1], [1, 2, 2, 2, 1], [1, 2, 3, 2, 1], [1, 2, 2, 2, 1], [1, 1, 1, 1, 1]], 20, 30, [1, 9, 4, 16, 4, 1], "5×5, 3×3, 1개 모양으로 쌓은 쌓기나무와 색칠된 면의 수별 개수를 쓰는 표",
    f => P("1층은 5×5 = 25개, 2층은 3×3 = 9개, 3층은 1개로 모두 35개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`));


  /* ===== 본책(개념탐구·예제) 2차 해제: 평면으로 자른 쌓기나무, 구멍 뚫기, 네 방향에서 본 모양 ===== */
  const cutCells = (dims, P3) => {
    const [a, b, c] = P3, sub = (u, v) => u.map((x, i) => x - v[i]);
    const u = sub(b, a), v = sub(c, a), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const f = p => n[0] * (p[0] - a[0]) + n[1] * (p[1] - a[1]) + n[2] * (p[2] - a[2]);
    const cells = [];
    for (let x = 0; x < dims[0]; x += 1) for (let y = 0; y < dims[1]; y += 1) for (let z = 0; z < dims[2]; z += 1) {
      let mn = Infinity, mx = -Infinity;
      for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) { const val = f([x + dx, y + dy, z + dz]); mn = Math.min(mn, val); mx = Math.max(mx, val); }
      if (mn < 0 && mx > 0) cells.push([x, y, z]);
    }
    return { cells, n, a };
  };
  // 비스듬히 본 직육면체(앞면 a×h, 윗면 a×b, 오른쪽 면 b×h). 점 (x,y,z): x 오른쪽, y 뒤쪽, z 위쪽.
  const oblique = (ox, oy, s, dx, dy) => (x, y, z) => [ox + s * x + dx * y, oy - s * z - dy * y];
  const poly = (pts, fill, extra = "") => `<polygon points="${pts.map(q => q.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="1.6"${extra}/>`;
  const seg = (p, q, dash = false, w = 2) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="${INK}" stroke-width="${w}"${dash ? ' stroke-dasharray="5 4"' : ""} fill="none"/>`;
  function obliqueBox(P3d, a, b, h, tag) {
    let s = poly([P3d(0, 0, h), P3d(a, 0, h), P3d(a, b, h), P3d(0, b, h)], "#fff") + poly([P3d(a, 0, 0), P3d(a, b, 0), P3d(a, b, h), P3d(a, 0, h)], "#e6e6e6") + poly([P3d(0, 0, 0), P3d(a, 0, 0), P3d(a, 0, h), P3d(0, 0, h)], "#fff");
    const thin = (p, q) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#555" stroke-width="1" fill="none"/>`;
    for (let i = 1; i < a; i += 1) s += thin(P3d(i, 0, 0), P3d(i, 0, h)) + thin(P3d(i, 0, h), P3d(i, b, h));
    for (let k = 1; k < h; k += 1) s += thin(P3d(0, 0, k), P3d(a, 0, k)) + thin(P3d(a, 0, k), P3d(a, b, k));
    for (let j = 1; j < b; j += 1) s += thin(P3d(0, j, h), P3d(a, j, h)) + thin(P3d(a, j, 0), P3d(a, j, h));
    return s;
  }
  const dot = (tag, p, label, lx, ly) => `<circle data-pt="${tag}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="${INK}"/>` + text(p[0] + lx, p[1] + ly, label, 16);
  const circled = n => "①②③④⑤⑥⑦⑧⑨"[n - 1];

  // 개념탐구 4: 쌓기나무 8개 정육면체를 삼각형 평면으로 자른 예와, 3×2×2 직육면체에서 A·B·C 를 지나는 평면.
  (function () {
    const small = cutCells([2, 2, 2], [[0, 0, 2], [2, 2, 2], [2, 0, 0]]), big = cutCells([3, 2, 2], [[0, 0, 2], [3, 2, 2], [3, 0, 0]]);
    const perLayer = (r, d) => Array.from({ length: d }, (_, k) => r.cells.filter(c => c[2] === k).length);
    if (small.cells.length !== 4 || perLayer(small, 2).join() !== "1,3" || big.cells.length !== 7 || perLayer(big, 2).join() !== "2,5") throw new Error("3단원 개념탐구 4 계산 불일치");
    // 작은 그림(예시)
    const ps = oblique(20, 130, 40, 20, 16);
    const exCube = obliqueBox(ps, 2, 2, 2, "ex") + seg(ps(0, 0, 2), ps(2, 2, 2), false, 2.4) + seg(ps(0, 0, 2), ps(2, 0, 0), false, 2.4) + seg(ps(2, 2, 2), ps(2, 0, 0), false, 2.4);
    // 층별 위에서 본 모양: 해당 층의 아래·위 경계에서 평면이 지나는 선을 그린다.
    const traceLines = (res, layer, ox, oy, cell, dimX, dimY) => {
      const { n, a } = res; let out = "";
      for (const z of [layer, layer + 1]) {
        const pts = [], kk = n[0] * (0 - a[0]) + n[2] * (z - a[2]);
        // n0*(x-a0)+n1*(y-a1)+n2*(z-a2)=0 → y = a1 - (n0*(x-a0)+n2*(z-a2))/n1
        const yAt = x => a[1] - (n[0] * (x - a[0]) + n[2] * (z - a[2])) / n[1];
        for (const x of [0, dimX]) { const y = yAt(x); if (y >= -1e-9 && y <= dimY + 1e-9) pts.push([x, y]); }
        for (const y of [0, dimY]) { const x = a[0] + (-n[1] * (y - a[1]) - n[2] * (z - a[2])) / n[0]; if (x >= -1e-9 && x <= dimX + 1e-9) pts.push([x, y]); }
        const uniq = pts.filter((q, i) => pts.findIndex(r => Math.abs(r[0] - q[0]) < 1e-6 && Math.abs(r[1] - q[1]) < 1e-6) === i);
        if (uniq.length >= 2) out += seg([ox + uniq[0][0] * cell, oy + (dimY - uniq[0][1]) * cell], [ox + uniq[1][0] * cell, oy + (dimY - uniq[1][1]) * cell], false, 1.8);
      }
      return out;
    };
    const layerPanel = (res, layer, ox, oy, mark) => {
      let g = "";
      for (let x = 0; x < 2; x += 1) for (let y = 0; y < 2; y += 1) g += `<rect x="${ox + x * 40}" y="${oy + (1 - y) * 40}" width="40" height="40" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`;
      g += traceLines(res, layer, ox, oy, 40, 2, 2);
      let k = mark;
      res.cells.filter(c => c[2] === layer).forEach(c => { g += text(ox + c[0] * 40 + 20, oy + (1 - c[1]) * 40 + 26, circled(k), 15); k += 1; });
      return g;
    };
    const pb = oblique(360, 200, 56, 28, 22);
    const bigBox = obliqueBox(pb, 3, 2, 2, "big") + seg(pb(0, 0, 2), pb(3, 2, 2), false, 2.4) + seg(pb(0, 0, 2), pb(3, 0, 0), false, 2.4) + seg(pb(3, 2, 2), pb(3, 0, 0), false, 2.4)
      + dot("A", pb(3, 2, 2), "A", 8, -6) + dot("B", pb(0, 0, 2), "B", -16, -2) + dot("C", pb(3, 0, 0), "C", 4, 20);
    const body = exCube
      + text(235, 30, "2층 단면 → 위에서 본 모습", 13) + layerPanel(small, 1, 195, 40, 1) + text(265, 158, "1층 단면 → 위에서 본 모습", 13) + layerPanel(small, 0, 225, 165, 4);
    entries["6-2s-u3-e4-exploration"] = {
      prompt: P("다음은 쌓기나무 8개로 만든 정육면체를 삼각형을 포함한 평면으로 자를 때, 잘린 쌓기나무의 개수를 나타낸 그림이다. 이와 같은 방법으로 오른쪽 그림에서 A, B, C 세 점을 통과하는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?")
        + svg("0 0 640 290", "쌓기나무 8개 정육면체를 삼각형 평면으로 자른 예와, 가로 3·세로 2·높이 2인 쌓기나무 직육면체의 세 점 A, B, C", `<g data-iso="e4x-ex">${body}</g><g data-iso="e4x-big">${bigBox}</g><g data-geo="360,200,56,28,22"></g>`, 640, "e4-exploration"),
      answer: "7개",
      solution: P("직육면체는 가로 3개, 세로 2개, 높이 2개이다. 점 B는 앞면 왼쪽 위, 점 C는 앞면 오른쪽 아래, 점 A는 뒤쪽 오른쪽 위 꼭짓점이다.")
        + P("2층에서 잘린 쌓기나무는 5개이고, 1층에서 잘린 쌓기나무는 2개이다. 따라서 잘린 쌓기나무는 모두 5+2 = 7개이다."),
      contract: "single-value"
    };
  })();

  // 예제 4-1: 4×4×4 정육면체를 가·나·다·라 를 지나는 평면으로 자른다.
  (function () {
    const r = cutCells([4, 4, 4], [[0, 1, 0], [4, 1, 0], [0, 4, 4]]);
    if (r.cells.length !== 24) throw new Error("3단원 예제 4-1 계산 불일치");
    const ox = 330, oy = 30, s = 34, I = (u, v, w) => [ox + s * (u - v), oy + (s / 2) * (u + v) + w * s * 1.25];
    let g = poly([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)], "#fff") + poly([I(0, 4, 0), I(4, 4, 0), I(4, 4, 4), I(0, 4, 4)], "#eee") + poly([I(4, 0, 0), I(4, 4, 0), I(4, 4, 4), I(4, 0, 4)], "#d8d8d8");
    const thin = (p, q) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#555" stroke-width="1" fill="none"/>`;
    for (let i = 1; i < 4; i += 1) g += thin(I(i, 0, 0), I(i, 4, 0)) + thin(I(0, i, 0), I(4, i, 0)) + thin(I(i, 4, 0), I(i, 4, 4)) + thin(I(0, 4, i), I(4, 4, i)) + thin(I(4, i, 0), I(4, i, 4)) + thin(I(4, 0, i), I(4, 4, i));
    g += seg(I(0, 1, 0), I(4, 1, 0), false, 2.4) + seg(I(0, 1, 0), I(0, 4, 4), true, 2.2) + seg(I(4, 1, 0), I(4, 4, 4), true, 2.2) + seg(I(0, 4, 4), I(4, 4, 4), true, 2.2)
      + dot("ga", I(0, 1, 0), "가", -22, -4) + dot("na", I(4, 1, 0), "나", 8, 6) + dot("da", I(0, 4, 4), "다", -26, 6) + dot("ra", I(4, 4, 4), "라", 4, 22) + `<g data-geo="330,30,34"></g>`;
    entries["6-2s-u3-e4-example-1"] = {
      prompt: P("오른쪽 그림과 같이 크기가 같은 정육면체 모양의 쌓기나무를 쌓아 입체도형을 만들었다. 작은 정육면체의 꼭짓점 가, 나, 다, 라 네 곳을 지나는 평면으로 잘랐을 때, 잘려진 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 640 372", "한 모서리에 쌓기나무 4개씩 쌓은 정육면체와 네 꼭짓점 가, 나, 다, 라", g, 640, "e4-example-1"),
      answer: "24개",
      solution: P("쌓기나무는 한 모서리에 4개씩 쌓았다. 가와 나는 윗면에서 같은 쪽 끝으로부터 한 칸 떨어진 변 위에 있고, 다와 라는 아랫면 모서리의 끝에 있다.")
        + P("자른 면은 왼쪽에서 오른쪽까지 모양이 같으므로 한 줄에서 잘린 쌓기나무를 센다. 한 줄에서 잘린 쌓기나무는 6개이고 줄이 4개이므로 6×4 = 24개이다."),
      contract: "single-value"
    };
  })();

  // 예제 4-3: 5×5×5 정육면체의 색칠한 부분을 반대편까지 모두 뺄 때 남는 쌓기나무.
  (function () {
    const front = [[1, 3], [2, 2], [3, 1]];            // [x, z]  (앞면 칸의 위치)
    const right = [[2, 3], [2, 2], [1, 1], [3, 1]];    // [y(앞→뒤), z]
    const top = [[2, 1], [1, 2], [2, 2], [3, 2]];      // [x, y(앞→뒤)]
    const rem = new Set();
    front.forEach(([x, z]) => { for (let y = 0; y < 5; y += 1) rem.add([x, y, z].join()); });
    right.forEach(([y, z]) => { for (let x = 0; x < 5; x += 1) rem.add([x, y, z].join()); });
    top.forEach(([x, y]) => { for (let z = 0; z < 5; z += 1) rem.add([x, y, z].join()); });
    if (rem.size !== 42 || 125 - rem.size !== 83) throw new Error("3단원 예제 4-3 계산 불일치");
    const s = 40, P3d = oblique(30, 250, s, 20, 16), dark = "#444";
    let g = "";
    const cellFace = (pts, fill, extra) => poly(pts, fill, extra);
    for (let x = 0; x < 5; x += 1) for (let y = 0; y < 5; y += 1) {
      const d = top.some(t => t[0] === x && t[1] === y);
      g += cellFace([P3d(x, y, 5), P3d(x + 1, y, 5), P3d(x + 1, y + 1, 5), P3d(x, y + 1, 5)], d ? dark : "#fff", d ? ` data-dark="top-${x}-${y}"` : "");
    }
    for (let y = 0; y < 5; y += 1) for (let z = 0; z < 5; z += 1) {
      const d = right.some(t => t[0] === y && t[1] === z);
      g += cellFace([P3d(5, y, z), P3d(5, y + 1, z), P3d(5, y + 1, z + 1), P3d(5, y, z + 1)], d ? dark : "#d8d8d8", d ? ` data-dark="right-${y}-${z}"` : "");
    }
    for (let x = 0; x < 5; x += 1) for (let z = 0; z < 5; z += 1) {
      const d = front.some(t => t[0] === x && t[1] === z);
      g += cellFace([P3d(x, 0, z), P3d(x + 1, 0, z), P3d(x + 1, 0, z + 1), P3d(x, 0, z + 1)], d ? dark : "#fff", d ? ` data-dark="front-${x}-${z}"` : "");
    }
    const centers = [...front.map(([x, z]) => ["front", x, z, P3d(x + .5, 0, z + .5)]), ...right.map(([y, z]) => ["right", y, z, P3d(5, y + .5, z + .5)]), ...top.map(([x, y]) => ["top", x, y, P3d(x + .5, y + .5, 5)])];
    g += centers.map(([f, a1, b1, q]) => `<circle data-ctr="${f}-${a1}-${b1}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1" fill="none"/>`).join("");
    g += `<g data-cubeinfo="5x5x5"></g>`;
    entries["6-2s-u3-e4-example-3"] = {
      prompt: P("오른쪽 그림과 같이 크기가 같은 정육면체 모양의 쌓기나무를 쌓아서 큰 정육면체를 만들었다. 색칠한 부분의 쌓기나무를 반대편 끝까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 420 300", "한 모서리에 쌓기나무 5개씩 쌓은 정육면체와 앞면·오른쪽 면·윗면의 색칠한 부분", g, 420, "e4-example-3"),
      answer: "83개",
      solution: P("쌓기나무는 한 모서리에 5개씩이므로 모두 5×5×5 = 125개이다.")
        + P("색칠한 부분을 반대편까지 뺀 쌓기나무는 아래층부터 4개, 15개, 9개, 10개, 4개로 모두 42개이다. 따라서 남아 있는 쌓기나무는 125−42 = 83개이다."),
      contract: "single-value"
    };
  })();

  // 개념탐구 1: 위에서 본 모양(수)에서 앞쪽·뒤쪽·왼쪽·오른쪽에서 본 모양을 그린다.
  (function () {
    const h = Array.from({ length: 6 }, () => Array(6).fill(0));
    [[1, 2, 1], [2, 1, 2], [2, 2, 3], [2, 3, 4], [2, 4, 1], [3, 0, 1], [3, 1, 1], [3, 2, 2], [3, 3, 2], [4, 3, 1]].forEach(([r, c, v]) => { h[r][c] = v; });
    const trim = a => { let i = 0, j = a.length; while (i < j && a[i] === 0) i += 1; while (j > i && a[j - 1] === 0) j -= 1; return a.slice(i, j); };
    const frontV = trim(frontView(h)), backV = [...frontV].reverse();
    const rightV = trim(sideView(h)), leftV = [...rightV].reverse();
    if (frontV.join() !== "1,2,3,4,1" || backV.join() !== "1,4,3,2,1" || leftV.join() !== "1,4,2,1" || rightV.join() !== "1,2,4,1") throw new Error("3단원 개념탐구 1 계산 불일치");
    const cells = [];
    h.forEach((row, r) => row.forEach((v, c) => { if (v) cells.push([r, c, v]); }));
    const fills = v => bottomFills(v, 5);
    const body = answered => topShape("top", 60, 40, cells, 28, "#d9d9d9") + text(144, 30, "뒤쪽", 14) + text(144, 232, "앞쪽", 14) + text(30, 132, "왼쪽", 13) + text(262, 132, "오른쪽", 13)
      + grid("view-front", 300, 30, 6, 5, 24, answered ? fills(frontV) : []) + text(372, 175, "앞쪽", 14)
      + grid("view-back", 480, 30, 6, 5, 24, answered ? fills(backV) : []) + text(552, 175, "뒤쪽", 14)
      + grid("view-left", 300, 205, 6, 5, 24, answered ? fills(leftV) : []) + text(372, 350, "왼쪽", 14)
      + grid("view-right", 480, 205, 6, 5, 24, answered ? fills(rightV) : []) + text(552, 350, "오른쪽", 14);
    entries["6-2s-u3-e1-exploration"] = {
      prompt: P("오른쪽 그림은 쌓기나무로 만든 입체도형을 위에서 본 모양을 그린 후, 그 위에 쌓은 쌓기나무의 개수를 적은 것이다. 이 입체도형을 각각 앞쪽, 뒤쪽, 왼쪽, 오른쪽에서 보았을 때의 모양을 그려라.")
        + svg("0 0 640 365", "위에서 본 모양과 앞쪽·뒤쪽·왼쪽·오른쪽에서 본 모양을 그릴 빈 모눈", body(false), 640, "e1-exploration"),
      answer: "앞쪽 1·2·3·4·1칸, 뒤쪽 1·4·3·2·1칸, 왼쪽 1·4·2·1칸, 오른쪽 1·2·4·1칸 높이",
      answerVisual: svg("0 0 640 365", "앞쪽·뒤쪽·왼쪽·오른쪽에서 본 모양", body(true), 640),
      solution: P("앞쪽에서는 세로줄마다 가장 높은 쌓기나무만 보이므로 왼쪽부터 1, 2, 3, 4, 1개이다. 뒤쪽에서 보면 좌우가 바뀌어 1, 4, 3, 2, 1개이다.")
        + P("오른쪽에서는 앞쪽 가로줄부터 가장 높은 수를 읽으면 1, 2, 4, 1개이고, 왼쪽에서는 뒤쪽 가로줄부터 읽어 1, 4, 2, 1개이다."),
      contract: "multi-view-drawing"
    };
  })();

  /* ===== 3차(2026-12-14, 새 판정 규칙): 위·앞에서 본 모양으로 옆 모양 그리기(확인학습 2·4, 예제 1-2), 앞 모양 경우의 수(6), 계단 모양 칠한 면(44) ===== */
  function sideDrawItem(no, id, intro, topCells, frontH, sideAns, label, solutionText) {
    const n = topCells.length ? 3 : 3;
    const body = answered => topShape("top", 30, 30, topCells, 38, "#fff") + text(87, 172, "(위)", 15)
      + topShape("front", 230, 30, frontH.flatMap((hh, c) => Array.from({ length: hh }, (_, k) => [2 - k, c])), 38, "#fff") + text(287, 172, "(앞)", 15)
      + grid("side", 430, 30, n, 3, 38, answered ? bottomFills(sideAns, 3) : []) + text(487, 172, "(오른쪽 옆)", 15);
    entries[`6-2s-u3-practice-${no}-original`] = {
      prompt: P(intro) + svg("0 0 640 190", label, body(false), 640, id),
      answer: `오른쪽 옆에서 본 모양은 왼쪽부터 ${sideAns.join("칸·")}칸 높이 (정답 그림 참고)`,
      answerVisual: svg("0 0 640 190", "오른쪽 옆에서 본 모양", body(true), 640),
      solution: solutionText,
      contract: "multi-view-drawing"
    };
  }
  (function () {
    // 2번
    const top2 = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 2]], h2 = [[0, 2, 1], [3, 2, 1], [0, 0, 1]];
    if (total(h2) !== 10 || frontView(h2).join() !== "3,2,1" || sideView(h2).join() !== "1,3,2") throw new Error("확인학습 2번 계산 불일치");
    sideDrawItem(2, "p2", "쌓기나무 10개로 만든 모양을 위와 앞에서 본 모양이다. 이 모양의 오른쪽 옆에서 본 모양을 그려 보아라.", top2, [3, 2, 1], [1, 3, 2],
      "위와 앞에서 본 모양과 오른쪽 옆에서 본 모양을 그릴 빈 모눈",
      P("앞에서 본 모양의 셋째 세로줄은 높이가 1이므로 그 줄의 세 칸에는 1개씩 3개이고, 첫째 세로줄은 한 칸이므로 3개이다. 남은 10−3−3 = 4개가 둘째 세로줄의 두 칸에 놓이는데 높이가 2이므로 2개씩이다.")
      + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수를 읽으면 1개, 3개, 2개이다."));
    // 4번
    const top4 = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 1]], h4 = [[3, 1, 0], [0, 1, 2], [0, 1, 0]];
    if (frontView(h4).join() !== "3,1,2" || sideView(h4).join() !== "1,2,3") throw new Error("확인학습 4번 계산 불일치");
    sideDrawItem(4, "p4", "아래 그림은 쌓기나무를 쌓아 놓고 위, 앞에서 본 모양을 그려 놓은 것이다. 이 입체도형을 오른쪽 옆에서 본 모양을 그려 보아라.", top4, [3, 1, 2], [1, 2, 3],
      "위와 앞에서 본 모양과 오른쪽 옆에서 본 모양을 그릴 빈 모눈",
      P("앞에서 본 모양의 높이가 왼쪽부터 3, 1, 2이므로 첫째 줄의 한 칸은 3개, 둘째 줄의 세 칸은 1개씩, 셋째 줄의 한 칸은 2개이다.")
      + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수를 읽으면 1개, 2개, 3개이다."));
    // 예제 1-2 (6-2s-u3-e1-example-2): 11개
    const h12 = [[0, 0, 0, 0], [0, 1, 3, 2], [0, 1, 3, 0], [0, 1, 0, 0]];
    if (total(h12) !== 11 || frontView(h12).join() !== "0,1,3,2" || sideView(h12).join() !== "1,3,3,0") throw new Error("3단원 예제 1-2 계산 불일치");
    const topC = cellsOf(h12), fillsOf = (hh, rows) => bottomFills(hh, rows);
    const body12 = answered => grid("top", 30, 30, 4, 4, 36, topC) + text(102, 192, "위", 15)
      + grid("front", 230, 30, 4, 4, 36, fillsOf([0, 1, 3, 2], 4)) + text(302, 192, "앞", 15)
      + grid("side", 430, 30, 4, 4, 36, answered ? fillsOf([1, 3, 3, 0], 4) : []) + text(502, 192, "옆(오른쪽)", 15);
    entries["6-2s-u3-e1-example-2"] = {
      prompt: P("오른쪽 그림은 쌓기나무 11개로 쌓은 모양을 위와 앞에서 본 모양이다. 이 모양을 오른쪽 옆에서 본 모양을 그려라.")
        + svg("0 0 640 210", "위와 앞에서 본 모양과 오른쪽 옆에서 본 모양을 그릴 빈 모눈", body12(false), 640, "e1-ex2"),
      answer: "오른쪽 옆에서 본 모양은 왼쪽부터 1칸·3칸·3칸·0칸 높이 (정답 그림 참고)",
      answerVisual: svg("0 0 640 210", "오른쪽 옆에서 본 모양", body12(true), 640),
      solution: P("앞에서 본 높이가 왼쪽부터 0, 1, 3, 2이다. 첫째 세로줄(위에서 본 모양의 세 칸)은 1개씩 3개, 셋째 세로줄은 한 칸이므로 2개이다. 남은 11−3−2 = 6개가 둘째 세로줄의 두 칸에 놓이는데 높이가 3이므로 3개씩이다.")
        + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가로줄마다 가장 높은 수를 읽으면 1개, 3개, 3개, 0개이므로 왼쪽 첫 칸 1층, 둘째·셋째 칸 3층이고 맨 오른쪽 칸은 비어 있다."),
      contract: "multi-view-drawing"
    };
  })();
  // 확인학습 6번: 앞에서 본 모양의 가짓수
  (function () {
    let count = 0;
    for (const a of [1, 2, 3]) for (const b of [1, 2, 3]) for (const c of [1, 2, 3]) if (Math.max(a, b, c) === 3) count += 1;
    if (count !== 19) throw new Error("확인학습 6번 계산 불일치");
    const body = topShape("top", 30, 60, [[0, 0], [0, 1], [0, 2]], 38, "#d9d9d9") + text(87, 130, "위", 16)
      + topShape("side", 230, 20, [[0, 0], [1, 0], [2, 0]], 38, "#d9d9d9") + text(249, 160, "옆", 16);
    entries["6-2s-u3-practice-6-original"] = {
      prompt: P("위에서 본 모양과 옆에서 본 모양이 다음과 같은 입체도형이 있다. 입체도형의 앞에서 본 모양이 될 수 있는 그림은 모두 몇 가지인가?")
        + svg("0 0 360 175", "가로 3칸 한 줄로 이루어진 위에서 본 모양과 세로 3칸으로 이루어진 옆에서 본 모양", body, 360, "p6"),
      answer: "19가지",
      solution: P("위에서 본 모양이 가로 한 줄 3칸이므로 앞에서 본 모양은 세로줄 3개이고, 옆에서 본 높이가 3칸이므로 줄마다 높이는 1, 2, 3 중 하나이며 가장 높은 줄은 3이다.")
        + P("줄마다 높이를 정하는 방법은 3×3×3 = 27가지이고, 이 중 높이 3인 줄이 하나도 없는 경우는 2×2×2 = 8가지이다. 따라서 27−8 = 19가지이다."),
      contract: "single-value"
    };
  })();
  // 확인학습 44번: 계단 모양에서 바닥 면을 뺀 겉면을 색칠할 때 세 면·두 면 색칠된 쌓기나무 수의 차
  (function () {
    const h = [[5, 4, 3, 2, 1]], { faces } = paintFaces(h, false);
    const f3 = faces.filter(x => x.n === 3).length, f2 = faces.filter(x => x.n === 2).length;
    // paintFaces 는 앞·뒤 면(행 방향 이웃 없음)을 이웃 높이 0 으로 보므로 두 면이 항상 더해진다.
    if (f3 !== 4 || f2 !== 6) throw new Error("확인학습 44번 계산 불일치");
    const iso = isoStack(h, 36, 20, 16, "p44");
    entries["6-2s-u3-practice-44-original"] = {
      prompt: P("오른쪽과 같은 모양의 바닥에 있는 면을 제외한 겉면에 색칠을 하였다. 세 면에 색이 칠해진 쌓기나무의 수와 두 면에 색이 칠해진 쌓기나무의 수의 차는 몇 개인가?(단, 바닥에 닿은 면의 개수는 5개다.)")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 30)}`, "쌓기나무를 높이 5, 4, 3, 2, 1로 한 줄 계단 모양으로 쌓은 모양", iso.svg, 360, "p44"),
      answer: "2개",
      solution: P("쌓기나무는 한 줄로 5, 4, 3, 2, 1개씩 쌓았고 바닥에 닿은 면은 칠하지 않는다. 앞·뒤 면은 모든 쌓기나무가 칠해진다.")
        + P("첫째 줄의 아래 4개는 왼쪽 옆면이 더해져 세 면이 칠해지므로 세 면이 칠해진 것은 4개이다. 둘째 줄의 아래 3개, 셋째 줄의 아래 2개, 넷째 줄의 아래 1개는 앞·뒤 면만 칠해지므로 두 면이 칠해진 것은 3+2+1 = 6개이다.")
        + P("두 면과 세 면이 칠해진 쌓기나무 수의 차는 6−4 = 2개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 40번: 12cm 정육면체를 2cm×3cm×4cm 직육면체로 자를 때 0면·1면 칠해진 개수의 차
  (function () {
    const a = 12 / 2, b = 12 / 3, c = 12 / 4;
    const zero = (a - 2) * (b - 2) * (c - 2), one = 2 * ((a - 2) * (b - 2) + (a - 2) * (c - 2) + (b - 2) * (c - 2));
    if (zero !== 8 || one !== 28) throw new Error("확인학습 40번 계산 불일치");
    entries["6-2s-u3-practice-40-original"] = {
      prompt: P("한 모서리가 12cm인 정육면체 모양의 나무의 겉면을 색칠한 후 각 모서리를 가로로 2cm, 세로로 3cm, 높이로 4cm씩 잘랐다. 만들어진 작은 직육면체에서 어느 면에도 색칠되지 않은 직육면체의 개수와 한 면에만 색칠되어 있는 직육면체의 개수의 차를 구하여라."),
      answer: "20개",
      solution: P("가로는 12÷2 = 6개, 세로는 12÷3 = 4개, 높이는 12÷4 = 3개로 잘리므로 작은 직육면체는 모두 6×4×3 = 72개이다.")
        + P("어느 면에도 색칠되지 않은 것은 겉에 닿지 않는 안쪽 부분으로 (6−2)×(4−2)×(3−2) = 8개이다.")
        + P("한 면에만 색칠된 것은 각 면의 가장자리를 뺀 안쪽 칸이다. 앞·뒤 면은 (6−2)×(3−2) = 4개씩, 위·아래 면은 (6−2)×(4−2) = 8개씩, 양옆 면은 (4−2)×(3−2) = 2개씩이므로 4×2+8×2+2×2 = 28개이다.")
        + P("두 개수의 차는 28−8 = 20개이다."),
      contract: "single-value"
    };
  })();


  /* ===== 2026-12-14 4차: 그림 다시 판독(규칙: 지문 조건 + 인쇄 그림으로 구조가 하나로 정해지는 문항) ===== */
  // 임의 좌표(소수 가능)의 쌓기나무 목록을 등각으로 그린다. 좌표: x 오른쪽 아래, y 뒤쪽(오른쪽 위), z 위. data-iso 는 isoStack 과 같은 규약.
  function isoFree(cubes, size, ox, oy, tag, R, C, maxH, board) {
    const hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + R * d + maxH * size;
    const v = (x, y, z) => `${(ox + (x + y) * hh).toFixed(1)},${(baseY + (x - y) * d - z * size).toFixed(1)}`;
    const face = pts => pts.map(p => v(...p)).join(" ");
    const sorted = cubes.slice().sort((a, b) => a.z - b.z || b.y - a.y || a.x - b.x);
    let body = board ? `<polygon points="${face(board)}" fill="#f4f4f4" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>` : "";
    body += sorted.map(({ x, y, z }) => `<g data-cube="true" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round">`
      + `<polygon points="${face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])}" fill="#fff"/>`
      + `<polygon points="${face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]])}" fill="#d4d4d4"/>`
      + `<polygon points="${face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])}" fill="#ececec"/></g>`).join("");
    return { svg: `<g data-iso="${tag}" data-rows="${R}" data-cols="${C}" data-size="${size}" data-ox="${ox}" data-base="${baseY.toFixed(2)}" data-cube-count="${cubes.length}">${body}</g>`, width: (R + C) * hh, height: R * d + C * d + maxH * size, count: cubes.length };
  }
  const stairH = n => Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => Math.max(0, n - r - c)));
  // 모서리를 위로 둔 계단(위층부터 1, 3, 6, 10, …개). 높이 N-(x+y). 책 그림은 위쪽 몇 층만 그린 것이다.
  const stairFaces = (n, bottom) => paintFaces(stairH(n), bottom);

  // 확인학습 53번: 가운데 맞춤 피라미드(1×1, 2×2, 3×3, …) 5층에서 한 면도 칠해지지 않은 쌓기나무
  (function () {
    const layers = k => Array.from({ length: k * k }, (_, i) => ({ x: (3 - k) / 2 + (i % k), y: (3 - k) / 2 + Math.floor(i / k), z: 3 - k }));
    const cubes = [1, 2, 3].flatMap(layers);
    const iso = isoFree(cubes, 40, 44, 24, "p53", 3, 3, 3, [[-0.55, -0.55, 0], [3.55, -0.55, 0], [3.55, 3.55, 0], [-0.55, 3.55, 0]]);
    let n0 = 0;
    for (let k = 1; k <= 5; k += 1) n0 += Math.max(0, k - 2) ** 2;
    if (n0 !== 14 || iso.count !== 14) throw new Error("확인학습 53번 계산 불일치");
    const vb = `0 0 ${Math.ceil(iso.width + 90)} ${Math.ceil(iso.height + 80)}`;
    entries["6-2s-u3-practice-53-original"] = {
      prompt: P("오른쪽 그림과 같은 방법으로 판 위에 정육면체 모양의 쌓기나무를 5층까지 쌓은 후 판에 닿는 부분을 제외한 모든 겉면에 파란색 페인트를 칠하였다. 한 면도 파란색 페인트가 칠해지지 않은 쌓기나무는 몇 개인가?")
        + svg(vb, "판 위에 쌓기나무를 위에서부터 1개, 2×2개, 3×3개로 가운데를 맞추어 쌓은 모양", iso.svg, 340, "p53"),
      answer: "14개",
      solution: P("위층부터 1×1, 2×2, 3×3, 4×4, 5×5개로 각 층은 아래층의 가운데에 놓인다.")
        + P("한 면도 칠해지지 않으려면 위·아래·옆이 모두 다른 쌓기나무나 판에 닿아 있어야 한다. 각 층의 가장자리 쌓기나무는 옆면이 드러나므로, 가장자리를 뺀 안쪽 쌓기나무만 해당한다.")
        + P("각 층의 안쪽은 1층(1×1)과 2층(2×2)은 0개, 3층 1×1 = 1개, 4층 2×2 = 4개, 5층 3×3 = 9개이다. 따라서 1+4+9 = 14개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 54번: 모서리를 위로 둔 계단 10층, 한 면 3mL, 바닥면 제외 → 0.825L
  (function () {
    const f10 = stairFaces(10, false), total10 = f10.faces.length, painted = f10.faces.reduce((a, b) => a + b.n, 0);
    if (total10 !== 220 || painted !== 275) throw new Error("확인학습 54번 계산 불일치");
    const h = stairH(4), iso = isoStack(h, 36, 24, 20, "p54");
    if (iso.count !== 20) throw new Error("확인학습 54번 그림 쌓기나무 수 불일치");
    entries["6-2s-u3-practice-54-original"] = {
      prompt: P("오른쪽 그림과 같은 방법으로 쌓기나무를 10층까지 쌓은 후 모든 겉면에 페인트를 칠하였다. 쌓기나무의 한 면을 칠하는데 3mL의 페인트가 사용된다면 페인트는 모두 몇 L 필요한가? (단, 바닥에 닿은 면은 칠하지 않는다.)")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 40)}`, "쌓기나무를 위에서부터 1개, 3개, 6개, 10개로 계단 모양으로 쌓은 그림", iso.svg, 320, "p54"),
      answer: "0.825L",
      solution: P("층마다 쌓기나무는 위에서부터 1, 3, 6, 10, …개이고, 위에서 내려다보면 계단의 칸이 10층까지 1+2+3+…+10 = 55칸이다.")
        + P("비스듬한 계단 겉면은 위·앞·옆에서 보이는 면이 각각 55개이고, 뒤쪽 세로 벽 두 개의 겉면이 각각 55개이다. 바닥에 닿는 면은 칠하지 않으므로 칠하는 면은 모두 55×5 = 275개이다.")
        + P("페인트는 275×3 = 825mL 필요하고, 825mL = 0.825L이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 41번: 56개(=1+3+6+10+15+21) 계단, 바닥면 포함 모든 겉면 → 3면 칠해진 쌓기나무
  (function () {
    const h = stairH(6), pf = paintFaces(h, true);
    if (pf.faces.length !== 56 || pf.freq[3] !== 7) throw new Error("확인학습 41번 계산 불일치");
    const iso = isoStack(h, 30, 24, 20, "p41");
    entries["6-2s-u3-practice-41-original"] = {
      prompt: P("오른쪽 그림과 같이 56개의 쌓기나무를 쌓고 모든 겉면에 페인트를 칠한 후 쌓기나무를 떼어 놓았을 때, 3개의 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가?")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 40)}`, "쌓기나무 56개를 위에서부터 1개, 3개, 6개, …로 6층 계단 모양으로 쌓은 그림", iso.svg, 340, "p41"),
      answer: "7개",
      solution: P("위층부터 1, 3, 6, 10, 15, 21개로 6층이면 모두 56개이다. 바닥면도 칠한다.")
        + P("비스듬한 계단 겉면의 쌓기나무는 위·앞·옆 세 면이 칠해지지만, 뒤쪽 벽에 닿은 것은 한 면이 더 칠해지고 바닥에 닿은 것도 한 면이 더 칠해진다. 뒤쪽 벽에도 바닥에도 닿지 않은 계단 겉면의 쌓기나무는 6개이다.")
        + P("맨 아래 뒤쪽 모서리의 쌓기나무는 바닥과 뒤쪽 벽 두 면으로 세 면이 칠해진다. 따라서 6+1 = 7개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 30번: 8층 계단에서 위·앞·옆 어느 방향에서도 보이지 않는 쌓기나무
  (function () {
    const n = 8, h = stairH(n), all = total(h);
    const visible = new Set();
    for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) for (let z = 0; z < h[r][c]; z += 1) {
      const dist = r + c + z; if (dist === n - 1) visible.add(`${r},${c},${z}`);
    }
    if (all !== 120 || visible.size !== 36 || all - visible.size !== 84) throw new Error("확인학습 30번 계산 불일치");
    const iso = isoStack(stairH(4), 30, 20, 20, "p30");
    const size = 30, d = size / 2, hh = Math.sqrt(3) * size / 2, baseY = 20 + 4 * d + 4 * size;
    const labels = [[8, 3, 0], [7, 2, 1], [6, 1, 2], [5, 0, 3]].map(([k, z, c]) => {
      // 그 층의 오른쪽 끝 쌓기나무(열 c, 맨 뒤 줄이 아닌 r=0 기준 열)의 오른쪽 면 가운데에서 선을 긋는다.
      const x = 20 + (c + 1 + 3.5) * hh, y = baseY + (c + 1 - 3.5) * d - (z + 0.5) * size;
      const x2 = 20 + 8 * hh + 22;
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}H${x2.toFixed(1)}" stroke="${INK}" stroke-width="1.2" fill="none"/>` + text(x2 + 22, y + 5, `${k}층`, 15);
    }).join("");
    const labW = Math.ceil(20 + 8 * hh + 22 + 50);
    entries["6-2s-u3-practice-30-original"] = {
      prompt: P("오른쪽 그림과 같은 규칙으로 쌓기나무를 8층까지 쌓았다. 위, 앞, 옆의 세 방향에서 보았을 때 어느 방향에서도 보이지 않는 쌓기나무는 모두 몇 개인지 구해 보아라.")
        + svg(`0 0 ${labW} ${Math.ceil(iso.height + 40)}`, "쌓기나무를 위에서부터 1개, 3개, 6개, 10개로 계단 모양으로 쌓은 그림(8층, 7층, 6층, 5층)", iso.svg + labels, 380, "p30"),
      answer: "84개",
      solution: P("층마다 쌓기나무는 위에서부터 1, 3, 6, 10, 15, 21, 28, 36개이므로 8층이면 모두 120개이다.")
        + P("위, 앞, 옆에서 보이는 쌓기나무는 비스듬한 계단 겉면에 있는 쌓기나무로, 세 방향에서 똑같이 1+2+3+…+8 = 36개이다.")
        + P("어느 방향에서도 보이지 않는 쌓기나무는 120−36 = 84개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 39번: 5×5×5 정육면체 겉면 칠 → 두 면이 칠해진 쌓기나무
  (function () {
    const pc = paintCounts(5, 5, 5);
    if (pc.two !== 36) throw new Error("확인학습 39번 계산 불일치");
    entries["6-2s-u3-practice-39-original"] = {
      prompt: P("오른쪽과 같은 정육면체 모양의 모든 겉면에 페인트를 칠한 후 쌓기나무를 떼어 놓았을 때, 2개의 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 260 210", "한 모서리에 쌓기나무 5개씩 쌓은 정육면체", gridCube(5, 5, 5, 20, 20, 6, "g39"), 260, "p39"),
      answer: "36개",
      solution: P("한 모서리에 쌓기나무가 5개씩이다. 두 면이 칠해진 쌓기나무는 모서리에서 양 끝의 꼭짓점 쌓기나무를 뺀 가운데 쌓기나무이다.")
        + P("한 모서리에 5−2 = 3개씩이고 정육면체의 모서리는 12개이므로 3×12 = 36개이다."),
      contract: "single-value"
    };
  })();

  /* ===== 6차(2026-12-15): 사용자가 원본을 직접 보고 정한 읽기·수치로 여는 확인학습 17문항 ===== */
  // 칸 격자(위·앞·옆에서 본 모양 공용). filled: [r, c, v?]. dash 이면 빈 칸을 점선으로 그린다.
  function cellGrid(name, x, y, cols, rows, cell, filled, opt = {}) {
    const fill = opt.fill || "#fff", key = new Set(filled.map(([r, c]) => `${r},${c}`)), map = new Map(filled.map(([r, c, v]) => [`${r},${c}`, v]));
    let s = "";
    for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
      const on = key.has(`${r},${c}`), v = map.get(`${r},${c}`);
      if (!on && !opt.dash) continue;
      s += `<rect data-g="${name}" data-r="${r}" data-c="${c}"${on ? ' data-f="1"' : ""}${v != null ? ` data-v="${v}"` : ""} x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="${on ? fill : "#fff"}" stroke="${on ? INK : "#777"}" stroke-width="${on ? 1.8 : 1}"${on ? "" : ' stroke-dasharray="3 3"'}/>`;
      if (on && v != null) s += text(x + c * cell + cell / 2, y + r * cell + cell / 2 + 7, v, Math.round(cell * 0.55));
    }
    return s;
  }
  const heightCells = (h, base = 0) => h.flatMap((row, r) => row.map((v, c) => (v > base ? [r, c, v] : null)).filter(Boolean));
  const ringed = (x, y, s, tag = "", r = 12, size = 14) => `<circle${tag ? ` data-lab="${tag}"` : ""} cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + text(x, y + 5, s, size);
  const roundBox = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  const grids3 = h => ({ front: frontView(h), side: sideView(h) });
  const heightsGrid = (cells, rows, cols, values) => { const h = Array.from({ length: rows }, () => Array(cols).fill(0)); cells.forEach(([r, c], i) => { h[r][c] = values[i]; }); return h; };
  // 위·앞·(오른쪽 옆)에서 본 모양에서 쌓기나무 개수의 가능한 값을 모두 구한다. 칸 값은 1..maxH.
  function viewSolutions(topCells, rows, cols, front, side, maxH) {
    const sols = [];
    for (const combo of product(Array.from({ length: maxH }, (_, i) => i + 1), topCells.length)) {
      const h = heightsGrid(topCells, rows, cols, combo);
      if (frontView(h).join() === front.join() && sideView(h).join() === side.join()) sols.push({ h, n: total(h) });
    }
    return sols;
  }
  // 등각 입체 아래에 놓는 바닥 격자. cells: [x, y](x 오른쪽 아래, y 뒤), drops: 점선을 내릴 꼭짓점 [a, b].
  function isoFloor(iso, size, gapZ, cells, drops, ox, baseY) {
    const hh = Math.sqrt(3) * size / 2, d = size / 2, v = (a, b, z = 0) => [ox + (a + b) * hh, baseY + (a - b) * d - z * size];
    const pts = ps => ps.map(p => v(p[0], p[1], -gapZ).map(n => n.toFixed(1)).join(",")).join(" ");
    let s = "";
    cells.forEach(([x, y]) => { s += `<polygon data-fl="1" points="${pts([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]])}" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`; });
    drops.forEach(([a, b]) => { const [x0, y0] = v(a, b, 0), [x1, y1] = v(a, b, -gapZ); s += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}V${y1.toFixed(1)}" stroke="${INK}" stroke-width="1.1" stroke-dasharray="2 4" fill="none"/>`; });
    return s;
  }

  // 확인학습 13번: 위에서 본 모양(칸 수는 학생 필기라 비움)과 앞·옆에서 본 모양이 되도록 쌓는 방법
  (function () {
    const topCells = [[0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], front = [2, 1, 3], side = [3, 2, 1];
    const sols = viewSolutions(topCells, 3, 3, front, side, 3);
    if (sols.length !== 2 || sols.some(s => s.h[0][1] !== 1 || s.h[1][0] !== 2 || s.h[2][2] !== 3 || s.h[1][1] !== 1)) throw new Error("확인학습 13번 계산 불일치");
    const c = 34, body = cellGrid("top", 30, 24, 3, 3, c, topCells.map(([r, k]) => [r, k]))
      + cellGrid("front", 190, 24, 3, 3, c, bottomFills(front, 3)) + cellGrid("side", 350, 24, 3, 3, c, bottomFills(side, 3))
      + text(81, 150, "&lt;위&gt;", 14) + text(241, 150, "&lt;앞&gt;", 14) + text(401, 150, "&lt;옆&gt;", 14);
    entries["6-2s-u3-practice-13-original"] = {
      prompt: P("쌓기나무를 쌓아 만든 입체도형을 위, 앞, 오른쪽 옆에서 본 모양이 다음 그림과 같다. 이와 같이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지가 있는가?")
        + svg("0 0 480 165", "위, 앞, 오른쪽 옆에서 본 모양", body, 480, "p13"),
      answer: "2가지",
      solution: P("앞에서 본 높이는 왼쪽부터 2, 1, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 3, 2, 1개이다.")
        + P("오른쪽 세로줄은 위에서 본 모양에서 한 칸뿐이므로 그 칸에 3개, 가운데 세로줄은 높이가 1개이므로 세 칸 모두 1개씩이다. 가운뎃줄의 높이가 2개이므로 그 줄의 왼쪽 칸이 2개이다.")
        + P("맨 앞줄 왼쪽 칸은 왼쪽 세로줄의 높이가 2개이므로 1개 또는 2개가 가능하다. 따라서 쌓는 방법은 2가지이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 17번: 위에서 본 모양(수)을 보고 앞과 옆에서 본 모양이 같은 것
  (function () {
    const shapes = [
      ["a", "㉮", [[0, 1, 3], [1, 0, 2], [1, 1, 3], [1, 2, 1], [2, 1, 2]]],
      ["b", "㉯", [[0, 0, 1], [1, 0, 2], [1, 1, 2], [1, 2, 1], [2, 0, 2]]],
      ["c", "㉰", [[0, 1, 1], [1, 0, 2], [1, 1, 2], [2, 0, 3], [2, 1, 3]]]
    ];
    const info = shapes.map(([k, lab, cells]) => { const h = heightsGrid(cells, 3, 3, cells.map(x => x[2])); return { k, lab, cells, ...grids3(h) }; });
    const same = info.filter(s => s.front.join() === s.side.join());
    if (same.length !== 1 || same[0].lab !== "㉯") throw new Error("확인학습 17번 계산 불일치");
    const cs = 34, X = [50, 255, 460], Y = 52;
    let body = "";
    shapes.forEach(([k, lab, cells], i) => {
      const x = X[i];
      body += ringed(x - 24, 30, lab, `p17-${k}`, 12, 15) + `<rect x="${x + 24}" y="14" width="60" height="28" fill="#d9d9d9" stroke="${INK}" stroke-width="1.5"/>` + text(x + 54, 34, "위", 16)
        + cellGrid(`t${k}`, x, Y + 8, 3, 3, cs, cells.map(([r, c, v]) => [r, c, v]), { fill: "#cfcfcf" })
        + `<path d="M${x + 3 * cs + 30} ${Y + 8 + 1.5 * cs}H${x + 3 * cs + 8}M${x + 3 * cs + 15} ${Y + 8 + 1.5 * cs - 5}L${x + 3 * cs + 8} ${Y + 8 + 1.5 * cs}L${x + 3 * cs + 15} ${Y + 8 + 1.5 * cs + 5}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + ringed(x + 3 * cs + 46, Y + 8 + 1.5 * cs, "옆", "", 13, 14)
        + `<path d="M${x + 1.5 * cs} ${Y + 8 + 3 * cs + 36}V${Y + 8 + 3 * cs + 8}M${x + 1.5 * cs - 5} ${Y + 8 + 3 * cs + 15}L${x + 1.5 * cs} ${Y + 8 + 3 * cs + 8}L${x + 1.5 * cs + 5} ${Y + 8 + 3 * cs + 15}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + ringed(x + 1.5 * cs, Y + 8 + 3 * cs + 50, "앞", "", 13, 14);
    });
    entries["6-2s-u3-practice-17-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 완성된 모양을 각각 앞과 옆에서 보았을 때 모양이 서로 같은 것의 기호를 써라.")
        + svg("0 0 640 292", "위에서 본 모양에 쌓기나무의 수를 쓴 세 가지 모양 ㉮, ㉯, ㉰", body, 640, "p17"),
      answer: "㉯",
      solution: P(`㉮는 앞에서 보면 왼쪽부터 ${info[0].front.join("개, ")}개이고 옆에서 보면 앞쪽 줄부터 ${info[0].side.join("개, ")}개로 서로 다르다.`)
        + P(`㉯는 앞에서 보면 왼쪽부터 ${info[1].front.join("개, ")}개이고 옆에서 보면 앞쪽 줄부터 ${info[1].side.join("개, ")}개로 서로 같다.`)
        + P(`㉰는 앞에서 보면 왼쪽부터 ${info[2].front.filter(Boolean).join("개, ")}개이고 옆에서 보면 앞쪽 줄부터 ${info[2].side.join("개, ")}개로 서로 다르다. 따라서 모양이 서로 같은 것은 ㉯이다.`),
      contract: "single-value"
    };
  })();

  // 확인학습 19번: 쌓기나무 60개로 같은 모양을 몇 개 만들 수 있는지
  (function () {
    const h = [[0, 3, 2], [2, 2, 1], [0, 2, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽. 위에서 본 마름모의 칸 (i, j) = h[j][i]
    const cells = []; h.forEach((row, r) => row.forEach((v, c) => { if (v) cells.push([c, r, v]); }));
    if (total(h) !== 12 || cells.length !== 6 || 60 / total(h) !== 5) throw new Error("확인학습 19번 계산 불일치");
    const iso = isoStack(h, 40, 24, 20, "p19"), q = 24, tx = 360, ty = 56;
    const P2 = (i, j) => [tx + (i - j) * q, ty + (i + j) * q];
    let dia = "";
    for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) {
      const on = h[j][i] > 0, pts = [P2(i, j), P2(i + 1, j), P2(i + 1, j + 1), P2(i, j + 1)].map(p => p.map(n => n.toFixed(1)).join(",")).join(" ");
      dia += `<polygon data-g="dia" data-i="${i}" data-j="${j}"${on ? ' data-f="1"' : ""} points="${pts}" fill="${on ? "#cfcfcf" : "#fff"}" stroke="${on ? INK : "#666"}" stroke-width="${on ? 1.8 : 1.2}"${on ? "" : ' stroke-dasharray="3 3"'} stroke-linejoin="round"/>`;
    }
    const body = iso.svg + roundBox(262, 16, 200, 250) + dia + text(362, 244, "위에서 본 모양", 17);
    entries["6-2s-u3-practice-19-original"] = {
      prompt: P("다음은 쌓기나무로 쌓은 모양과 위에서 본 모양이다. 쌓기나무 60개로 다음과 같은 모양을 모두 몇 개 만들 수 있는지 구해 보아라.")
        + svg(`0 0 480 ${Math.ceil(Math.max(iso.height + 40, 280))}`, "쌓기나무로 쌓은 모양과 위에서 본 모양", body, 480, "p19"),
      answer: "5개",
      solution: P("위에서 본 모양에서 쌓기나무가 놓인 칸은 6칸이다. 칸마다 쌓인 쌓기나무는 3개, 2개, 2개, 2개, 1개, 2개이다.")
        + P("한 모양을 만드는 데 쌓기나무가 3+2+2+2+1+2 = 12개 필요하다. 쌓기나무 60개로 만들 수 있는 모양은 60÷12 = 5개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 23번: 십자(+) 모양 계단, 어느 방향에서도 보이지 않는 쌓기나무
  (function () {
    const arms = k => 10 - k; // k층(아래부터 1)의 팔 길이 = 10-k
    const has = new Set(); for (let k = 1; k <= 10; k += 1) { const L = arms(k); for (let t = -L; t <= L; t += 1) { has.add(`${t},0,${k}`); has.add(`0,${t},${k}`); } }
    let hidden = 0; for (const key of has) { const [x, y, k] = key.split(",").map(Number); if ([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]].every(([a, b, c]) => has.has(`${x + a},${y + b},${k + c}`))) hidden += 1; }
    if (hidden !== 9) throw new Error("확인학습 23번 계산 불일치");
    if (has.size !== [1, 5, 9, 13, 17, 21, 25, 29, 33, 37].reduce((a, b) => a + b, 0)) throw new Error("확인학습 23번 개수 불일치");
    const cubes = []; for (let z = 0; z < 3; z += 1) { const L = 2 - z; for (let t = -L; t <= L; t += 1) { cubes.push({ x: 2 + t, y: 2, z }); if (t !== 0) cubes.push({ x: 2, y: 2 + t, z }); } }
    const size = 34, ox = 20, oy = 10, iso = isoFree(cubes, size, ox, oy, "p23", 5, 5, 3);
    const hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + 5 * d + 3 * size, V = (x, y, z) => [ox + (x + y) * hh, baseY + (x - y) * d - z * size];
    const x2 = ox + 9 * hh + 14;
    const labels = [[10, 2, 0], [9, 1, 1], [8, 0, 2]].map(([n, z, arm]) => { const [x, y] = V(3 + (2 - z), 2.5, z + 0.5); return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}H${x2.toFixed(1)}" stroke="${INK}" stroke-width="1.3" fill="none"/>` + `<text data-lay="${n}" x="${(x2 + 22).toFixed(1)}" y="${(y + 5).toFixed(1)}" font-size="17" text-anchor="middle" fill="${INK}" font-family="inherit">${n}층</text>`; }).join("");
    entries["6-2s-u3-practice-23-original"] = {
      prompt: P("다음과 같은 규칙으로 쌓기나무를 10층까지 쌓았다. 어느 방향에서도 보이지 않는 쌓기나무는 모두 몇 개인지 구하여라. (단, 바닥에 닿는 면은 보이지 않는 면이다.)")
        + svg(`0 0 ${Math.ceil(x2 + 130)} ${Math.ceil(iso.height + 30)}`, "쌓기나무를 십자(+) 모양으로 위층일수록 한 칸씩 줄여 쌓은 그림(10층, 9층, 8층)", iso.svg + labels, 520, "p23"),
      answer: "9개",
      solution: P("각 층은 가운데 쌓기나무 한 개에서 네 방향으로 팔이 뻗은 십자 모양이고, 한 층 올라갈 때마다 팔이 한 칸씩 짧아진다. 10층은 1개, 9층은 5개, 8층은 9개이다.")
        + P("팔에 있는 쌓기나무는 양옆이 비어 있어 옆에서 보이고, 맨 위층은 위에서 보인다. 가운데 줄의 쌓기나무는 사방이 팔로 둘러싸이고 위에도 쌓기나무가 있어 보이지 않는다.")
        + P("보이지 않는 쌓기나무는 1층부터 9층까지 가운데 쌓기나무 한 개씩이므로 모두 9개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 24번: 준서(위에서 본 모양)와 민아(층별 모양)의 2층 이상 쌓기나무
  (function () {
    const jun = [[0, 1, 2], [1, 0, 1], [1, 1, 2], [1, 2, 2], [2, 1, 2], [2, 2, 1]];
    const mina = [[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1]], [[0, 0], [0, 1]]];
    const junAbove = jun.reduce((a, c) => a + c[2], 0) - jun.length, minaAbove = mina[1].length + mina[2].length;
    if (junAbove !== 4 || minaAbove !== 7 || mina[0].length !== 6) throw new Error("확인학습 24번 계산 불일치");
    const cs = 30, y0 = 56;
    let body = roundBox(14, 14, 196, 214) + `<rect x="72" y="22" width="60" height="26" fill="#d9d9d9" stroke="${INK}" stroke-width="1.5"/>` + text(102, 42, "위", 16)
      + cellGrid("top", 32, y0 + 6, 3, 3, cs, jun.map(([r, c, v]) => [r, c, v]), { fill: "#cfcfcf" })
      + `<path d="M${32 + 3 * cs + 30} ${y0 + 6 + 1.5 * cs}H${32 + 3 * cs + 8}M${32 + 3 * cs + 15} ${y0 + 6 + 1.5 * cs - 5}L${32 + 3 * cs + 8} ${y0 + 6 + 1.5 * cs}L${32 + 3 * cs + 15} ${y0 + 6 + 1.5 * cs + 5}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + ringed(32 + 3 * cs + 46, y0 + 6 + 1.5 * cs, "옆", "", 13, 14)
      + `<path d="M${32 + 1.5 * cs} ${y0 + 6 + 3 * cs + 40}V${y0 + 6 + 3 * cs + 8}M${32 + 1.5 * cs - 5} ${y0 + 6 + 3 * cs + 15}L${32 + 1.5 * cs} ${y0 + 6 + 3 * cs + 8}L${32 + 1.5 * cs + 5} ${y0 + 6 + 3 * cs + 15}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + text(32 + 1.5 * cs, y0 + 6 + 3 * cs + 58, "앞", 15)
      + text(112, 252, "준서", 16) + roundBox(234, 14, 388, 214) + text(428, 252, "민아", 16);
    mina.forEach((cells, i) => {
      const x = 256 + i * 124;
      body += `<rect x="${x + 10}" y="22" width="56" height="24" fill="#d9d9d9" stroke="${INK}" stroke-width="1.4"/>` + text(x + 38, 40, `${i + 1}층`, 15)
        + cellGrid(`l${i + 1}`, x, y0 + 6, 3, 3, cs, cells.map(([r, c]) => [r, c]), { fill: "#cfcfcf", dash: true })
        + `<path d="M${x + 1.5 * cs} ${y0 + 6 + 3 * cs + 40}V${y0 + 6 + 3 * cs + 8}M${x + 1.5 * cs - 5} ${y0 + 6 + 3 * cs + 15}L${x + 1.5 * cs} ${y0 + 6 + 3 * cs + 8}L${x + 1.5 * cs + 5} ${y0 + 6 + 3 * cs + 15}" stroke="${INK}" stroke-width="1.5" fill="none"/>` + text(x + 1.5 * cs, y0 + 6 + 3 * cs + 58, "앞", 15);
    });
    entries["6-2s-u3-practice-24-original"] = {
      prompt: P("준서와 민아는 각각 쌓기나무로 모양을 만들었다. 준서는 쌓은 모양을 위에서 본 모양에 수를 썼고, 민아는 쌓은 모양을 층별로 나타내었다. 2층 이상에 쌓인 쌓기나무는 누가 몇 개 더 많은지 구해 보아라.")
        + svg("0 0 640 320", "준서가 위에서 본 모양에 수를 쓴 것과 민아가 층별로 나타낸 모양", body, 640, "p24"),
      answer: "민아가 3개 더 많다",
      solution: P("준서가 쌓은 쌓기나무는 모두 2+1+2+2+2+1 = 10개이고 1층에 놓인 쌓기나무는 놓인 칸 수인 6개이므로 2층 이상에는 10−6 = 4개가 있다.")
        + P("민아는 2층에 5개, 3층에 2개이므로 2층 이상에 5+2 = 7개가 있다.")
        + P("따라서 민아가 7−4 = 3개 더 많다."),
      contract: "single-value"
    };
  })();

  // 확인학습 25번: 위·앞·옆에서 본 모양에서 필요한 쌓기나무는 적어도 몇 개
  (function () {
    const topCells = [[0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], front = [4, 2, 3], side = [4, 3, 1];
    const sols = viewSolutions(topCells, 3, 3, front, side, 4);
    const best = Math.min(...sols.map(s => s.n));
    if (best !== 14) throw new Error("확인학습 25번 계산 불일치");
    const cs = 36, gy = 30, body = cellGrid("top", 40, gy + cs, 3, 3, cs, topCells, { fill: "#cfcfcf" }) + cellGrid("front", 210, gy, 3, 4, cs, bottomFills(front, 4), { fill: "#cfcfcf" }) + cellGrid("side", 380, gy, 3, 4, cs, bottomFills(side, 4), { fill: "#cfcfcf" })
      + text(94, gy + 4 * cs + 24, "위", 16) + text(264, gy + 4 * cs + 24, "앞", 16) + text(434, gy + 4 * cs + 24, "옆(오른쪽)", 16);
    entries["6-2s-u3-practice-25-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같이 되도록 쌓기나무를 쌓으려고 한다. 이와 같은 모양을 만들기 위해 쌓기나무는 적어도 몇 개 필요한가?")
        + svg("0 0 520 220", "위, 앞, 오른쪽 옆에서 본 모양", body, 520, "p25"),
      answer: "14개",
      solution: P("앞에서 본 높이는 왼쪽부터 4, 2, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 4, 3, 1개이다.")
        + P("맨 앞줄 오른쪽 칸은 3개, 맨 앞줄 왼쪽 칸은 4개(앞줄 높이 4개, 가운데 세로줄은 2개 이하)이다. 가운뎃줄 왼쪽 칸은 3개, 맨 뒷줄 칸은 1개이다.")
        + P("가운데 세로줄은 높이가 2개이므로 그 줄의 칸 둘 중 한 칸은 2개, 나머지는 적게 1개를 쌓는다. 적어도 4+3+3+1+(2+1) = 14개가 필요하다."),
      contract: "single-value"
    };
  })();

  // 확인학습 26번: 3×2×4 직육면체에서 빼낸 쌓기나무
  (function () {
    const h = [[4, 2, 3], [2, 1, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽
    if (3 * 2 * 4 !== 24 || total(h) !== 12) throw new Error("확인학습 26번 계산 불일치");
    const left = gridCube(3, 2, 4, 30, 20, 30, "g26"), size = 30, ox = 270, oy = 24, iso = isoStack(h, size, ox, oy, "p26");
    const hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + 2 * d + 4 * size;
    const floorBase = baseY, gap = 1.8;
    const floor = isoFloor(iso, size, gap, [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [2, 0], [2, 1], [3, 2]], ox, floorBase);
    const body = left + `<path d="M205 150H236M227 143L236 150L227 157" stroke="${INK}" stroke-width="2" fill="none"/>` + iso.svg + floor;
    entries["6-2s-u3-practice-26-original"] = {
      prompt: P("아래 왼쪽 그림과 같은 직육면체 모양에서 쌓기나무 몇 개를 빼내었더니 오른쪽과 같은 모양이 되었다. 빼낸 쌓기나무는 몇 개인가?")
        + svg(`0 0 ${Math.ceil(ox + 5 * hh + 24)} ${Math.ceil(floorBase + gap * size + 3 * d + 20)}`, "3×2×4 직육면체와 쌓기나무를 빼낸 오른쪽 모양", body, 560, "p26"),
      answer: "12개",
      solution: P("처음 직육면체는 가로 3개, 세로 2개, 높이 4개이므로 쌓기나무가 3×2×4 = 24개이다.")
        + P("남은 모양은 위에서 본 칸마다 4개, 2개, 3개, 2개, 1개이므로 4+2+3+2+1 = 12개이다.")
        + P("빼낸 쌓기나무는 24−12 = 12개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 27번: 위·앞·옆에서 본 모양(5×5 격자)과 똑같이 만드는 데 필요한 쌓기나무
  (function () {
    const topCells = [[1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [3, 0], [4, 0]], front = [2, 1, 1, 2, 0], side = [1, 2, 1, 2, 0];
    const sols = viewSolutions(topCells, 5, 5, front, side, 2);
    if (sols.length !== 1 || sols[0].n !== 9) throw new Error("확인학습 27번 계산 불일치");
    const cs = 32, gy = 40, body = cellGrid("top", 30, gy, 5, 5, cs, topCells, { fill: "#cfcfcf", dash: true }) + cellGrid("front", 250, gy, 5, 5, cs, bottomFills(front, 5), { fill: "#cfcfcf", dash: true }) + cellGrid("side", 450, gy, 5, 5, cs, bottomFills(side, 5), { fill: "#cfcfcf", dash: true })
      + ringed(110, 22, "위", "", 12, 14) + ringed(330, 22, "앞", "", 12, 14) + ringed(530, 22, "옆", "", 12, 14);
    entries["6-2s-u3-practice-27-original"] = {
      prompt: P("쌓기나무를 위, 앞, 오른쪽 옆에서 본 모양이다. 똑같은 모양을 만들기 위해 필요한 쌓기나무의 수를 구하여라.")
        + svg("0 0 640 252", "위, 앞, 오른쪽 옆에서 본 모양", body, 640, "p27"),
      answer: "9개",
      solution: P("앞에서 본 높이는 왼쪽부터 2, 1, 1, 2개이고, 옆에서 본 높이는 앞쪽 줄부터 1, 2, 1, 2개이다.")
        + P("위에서 본 모양의 줄마다 가장 높은 칸이 옆에서 본 높이가 되고 세로줄마다 가장 높은 칸이 앞에서 본 높이가 되도록 수를 정하면 앞쪽 줄부터 1 / 2 / 1, 1 / 1, 1, 2이다.")
        + P("모두 1+2+1+1+1+1+2 = 9개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 28번: 위·앞·옆에서 본 모양에서 가장 많을 때와 가장 적을 때
  (function () {
    const topCells = [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], front = [3, 2, 3], side = [3, 3, 3];
    const sols = viewSolutions(topCells, 3, 3, front, side, 3), mx = Math.max(...sols.map(s => s.n)), mn = Math.min(...sols.map(s => s.n));
    if (mx !== 21 || mn !== 15) throw new Error("확인학습 28번 계산 불일치");
    const cs = 38, gy = 30, body = cellGrid("top", 30, gy, 3, 3, cs, topCells, { fill: "#cfcfcf" }) + cellGrid("front", 220, gy, 3, 3, cs, bottomFills(front, 3), { fill: "#cfcfcf" }) + cellGrid("side", 410, gy, 3, 3, cs, bottomFills(side, 3), { fill: "#cfcfcf" })
      + text(87, gy + 3 * cs + 26, "위", 16) + text(277, gy + 3 * cs + 26, "앞", 16) + text(467, gy + 3 * cs + 26, "옆", 16);
    entries["6-2s-u3-practice-28-original"] = {
      prompt: P("쌓기나무를 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이 다음과 같을 때, 사용된 쌓기나무의 개수가 가장 많을 때와 가장 적을 때의 개수를 각각 구하여라.")
        + svg("0 0 560 200", "위, 앞, 오른쪽 옆에서 본 모양", body, 560, "p28"),
      answer: "가장 많을 때 21개, 가장 적을 때 15개",
      solution: P("앞에서 본 높이는 왼쪽부터 3, 2, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 3, 3, 3개이다.")
        + P("가장 많을 때는 칸마다 세로줄의 높이만큼 쌓는다. 왼쪽 세로줄 2칸에 3개씩, 가운데 세로줄 3칸에 2개씩, 오른쪽 세로줄 3칸에 3개씩이므로 6+6+9 = 21개이다.")
        + P("가장 적을 때는 각 줄의 가장 높은 칸이 3개가 되도록 3개인 칸을 3칸, 가운데 세로줄에 2개인 칸을 1칸 놓고 나머지 4칸은 1개씩 쌓는다. 9+2+4 = 15개이다."),
      contract: "ordered-pair"
    };
  })();

  // 확인학습 32번: 규칙에 따라 정육면체에서 모서리 쪽 계단 모양을 뺀 쌓기나무
  const craterH = n => Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => n - Math.min(c, r))); // r 0=뒤, c 0=왼쪽. 앞-오른쪽 모서리 쪽을 판다.
  (function () {
    if ([1, 2, 3, 4, 5].map(n => total(craterH(n))).join() !== "1,7,22,50,95") throw new Error("확인학습 32번 계산 불일치");
    const size = 26, parts = [1, 2, 3].map(n => craterH(n)), dims = parts.map((h, i) => ({ h, iso: isoStack(h, size, 0, 0, `p32-${i}`) }));
    const bottom = 30 + isoStack(craterH(4), size, 0, 0, "p32-t").height, xs = [20, 120, 260];
    const figs = dims.map((o, i) => { const iso = isoStack(o.h, size, xs[i], bottom - o.iso.height, `p32-${["a", "b", "c"][i]}`); return iso; });
    const names = ["첫째", "둘째", "셋째"], body = figs.map((f, i) => f.svg + text(xs[i] + dims[i].iso.width / 2, bottom + 26, names[i], 16)).join("") + text(400, bottom - 30, "……", 22);
    entries["6-2s-u3-practice-32-original"] = {
      prompt: P("다음과 같은 규칙으로 쌓기나무를 쌓으려고 한다. 규칙을 찾아보고 5번째 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인가?")
        + svg(`0 0 640 ${Math.ceil(bottom + 62)}`, "첫째 1개, 둘째, 셋째 모양으로 쌓기나무를 쌓은 규칙", body, 640, "p32"),
      answer: "95개",
      solution: P("첫째는 1개이다. 둘째는 한 모서리가 2개인 정육면체(2×2×2 = 8개)에서 모서리 쪽 1개를 뺀 모양이므로 8−1 = 7개이다.")
        + P("셋째는 한 모서리가 3개인 정육면체(27개)에서 모서리 쪽 계단 모양 1+4 = 5개를 뺀 모양이므로 27−5 = 22개이다. 넷째는 64−(1+4+9) = 50개이다.")
        + P("n번째 모양은 n×n×n 개에서 1, 1+4, 1+4+9, …처럼 제곱수를 차례로 더한 수를 뺀다. 5번째는 125−(1+4+9+16) = 125−30 = 95개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 33번: 위·앞·옆에서 본 모양(4×4)에서 사용된 쌓기나무 수
  (function () {
    const topCells = [[0, 2], [0, 3], [1, 2], [2, 0], [2, 1], [2, 2], [2, 3], [3, 1]], front = [1, 2, 4, 2], side = [1, 4, 3, 1];
    const sols = viewSolutions(topCells, 4, 4, front, side, 4);
    if (sols.length !== 1 || sols[0].n !== 15) throw new Error("확인학습 33번 계산 불일치");
    const cs = 30, gy = 30, X = [34, 214, 394], body = [roundBox(14, 12, 160, 172), roundBox(194, 12, 160, 172), roundBox(374, 12, 160, 172)].join("")
      + cellGrid("top", X[0] + 5, gy, 4, 4, cs, topCells) + cellGrid("front", X[1] + 5, gy, 4, 4, cs, bottomFills(front, 4)) + cellGrid("side", X[2] + 5, gy, 4, 4, cs, bottomFills(side, 4))
      + text(X[0] + 65, 170, "위", 15) + text(X[1] + 65, 170, "앞", 15) + text(X[2] + 65, 170, "옆", 15);
    entries["6-2s-u3-practice-33-original"] = {
      prompt: P("쌓기나무로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이다. 사용된 쌓기나무의 개수를 구하여라.")
        + svg("0 0 550 196", "위, 앞, 오른쪽 옆에서 본 모양", body, 550, "p33"),
      answer: "15개",
      solution: P("앞에서 본 높이는 왼쪽부터 1, 2, 4, 2개이고, 옆에서 본 높이는 앞쪽 줄부터 1, 4, 3, 1개이다.")
        + P("위에서 본 모양의 앞쪽 줄부터 세면 맨 앞줄은 1개, 둘째 줄은 1+2+4+2 = 9개, 셋째 줄은 3개, 맨 뒷줄은 1+1 = 2개이다.")
        + P("모두 1+9+3+2 = 15개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 34번: 보이는 모양을 보고 필요한 쌓기나무가 가장 적은 경우와 가장 많은 경우
  (function () {
    const h = [[0, 3, 1], [0, 2, 0], [1, 2, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽
    if (total(h) !== 9) throw new Error("확인학습 34번 계산 불일치");
    const iso = isoStack(h, 34, 20, 20, "p34");
    entries["6-2s-u3-practice-34-original"] = {
      prompt: P("다음 모양을 만들려고 한다. 필요한 쌓기나무가 가장 적은 경우와 가장 많은 경우의 쌓기나무의 수를 차례로 구하여라.")
        + svg(`0 0 ${Math.ceil(iso.width + 60)} ${Math.ceil(iso.height + 40)}`, "쌓기나무를 쌓은 모양", iso.svg, 360, "p34"),
      answer: "가장 적은 경우 9개, 가장 많은 경우 13개",
      solution: P("그림에서 보이는 쌓기나무를 줄마다 세면 1+2+2+3+1 = 9개이다. 가장 적은 경우는 보이는 쌓기나무만 쓰는 경우이므로 9개이다.")
        + P("가장 많은 경우는 앞쪽 쌓기나무에 가려 보이지 않는 곳에도 쌓기나무를 놓는 경우이다. 왼쪽 뒤쪽 줄에 1개, 1개, 2개를 더 놓을 수 있으므로 9+4 = 13개이다."),
      contract: "ordered-pair"
    };
  })();

  // 확인학습 35번: 위·앞·옆에서 본 모양에서 가장 많이 쓸 때와 가장 적게 쓸 때의 합
  (function () {
    const topCells = [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [2, 0]], front = [3, 2, 1], side = [2, 2, 3];
    const sols = viewSolutions(topCells, 3, 3, front, side, 3), mx = Math.max(...sols.map(s => s.n)), mn = Math.min(...sols.map(s => s.n));
    if (mx !== 12 || mn !== 10) throw new Error("확인학습 35번 계산 불일치");
    const cs = 38, gy = 30, body = cellGrid("top", 30, gy, 3, 3, cs, topCells, { fill: "#cfcfcf" }) + cellGrid("front", 210, gy, 3, 3, cs, bottomFills(front, 3), { fill: "#cfcfcf" }) + cellGrid("side", 390, gy, 3, 3, cs, bottomFills(side, 3), { fill: "#cfcfcf" })
      + text(87, gy + 3 * cs + 26, "위", 16) + text(267, gy + 3 * cs + 26, "앞", 16) + text(447, gy + 3 * cs + 26, "옆(오른쪽)", 16);
    entries["6-2s-u3-practice-35-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 개수의 합을 구하여라.")
        + svg("0 0 540 200", "위, 앞, 오른쪽 옆에서 본 모양", body, 540, "p35"),
      answer: "22개",
      solution: P("앞에서 본 높이는 왼쪽부터 3, 2, 1개이고, 옆에서 본 높이는 앞쪽 줄부터 2, 2, 3개이다.")
        + P("가장 많이 쓸 때는 칸마다 앞에서 본 높이와 옆에서 본 높이 중 작은 수만큼 쌓는다. 3+2+2+2+1+2 = 12개이다.")
        + P("가장 적게 쓸 때는 3개, 2개, 1개가 꼭 필요한 칸에 쌓고 나머지는 1개씩 쌓는다. 3+2+1+2+1+1 = 10개이다. 합은 12+10 = 22개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 38번: 쌓기나무를 모두 써서 만들 수 있는 가장 큰 정육면체와 남는 쌓기나무
  (function () {
    const h = [[0, 1, 1, 2], [1, 2, 2, 4], [1, 2, 3, 3], [2, 4, 5, 4]]; // 행: 뒤→앞(맨 아래 행이 왼쪽 앞줄), 열: 왼쪽→오른쪽
    if (total(h) !== 37) throw new Error("확인학습 38번 계산 불일치");
    const k = [1, 2, 3, 4, 5].filter(n => n ** 3 <= 37).pop();
    if (k !== 3 || 37 - 27 !== 10) throw new Error("확인학습 38번 정육면체 계산 불일치");
    const size = 24, ox = 30, oy = 20, iso = isoStack(h, size, ox, oy, "p38"), d = size / 2, baseY = oy + 4 * d + 5 * size;
    const floor = isoFloor(iso, size, 1.6, Array.from({ length: 16 }, (_, i) => [i % 4, Math.floor(i / 4)]), [[0, 0], [4, 0], [4, 4]], ox, baseY);
    entries["6-2s-u3-practice-38-original"] = {
      prompt: P("오른쪽과 같은 입체도형에 쌓여 있는 쌓기나무를 사용하여 정육면체 모양을 만들려고 한다. 가장 큰 정육면체를 만들면 몇 개의 쌓기나무가 남는가?")
        + svg(`0 0 ${Math.ceil(iso.width + 70)} ${Math.ceil(baseY + 1.6 * size + 4 * d + 14)}`, "바닥이 4×4 칸이고 칸마다 쌓기나무를 쌓은 입체도형", iso.svg + floor, 300, "p38"),
      answer: "10개",
      solution: P("칸마다 쌓인 쌓기나무를 줄마다 더하면 2+4+5+4 = 15개, 1+2+3+3 = 9개, 1+2+2+4 = 9개, 0+1+1+2 = 4개이므로 모두 15+9+9+4 = 37개이다.")
        + P("한 모서리가 3개인 정육면체는 3×3×3 = 27개, 한 모서리가 4개인 정육면체는 4×4×4 = 64개가 필요하다. 37개로 만들 수 있는 가장 큰 정육면체는 27개를 쓴다.")
        + P("남는 쌓기나무는 37−27 = 10개이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 42번: 위에서 본 모양(수)의 겉면(바닥면 포함)을 칠했을 때 색칠된 면의 수별 쌓기나무
  (function () {
    const h = [[4, 3, 1, 0], [3, 2, 2, 1], [0, 1, 2, 1], [0, 0, 0, 1]];
    const { freq } = paintFaces(h, true);
    if (freq.join() !== "0,2,7,4,6,2" || total(h) !== 21) throw new Error("확인학습 42번 계산 불일치");
    const cs = 38, body = text(96, 18, "위", 16) + cellGrid("top", 24, 28, 4, 4, cs, heightCells(h), { fill: "#cfcfcf", dash: true }) + faceTable("table", 232, 68, 52, 40, null);
    entries["6-2s-u3-practice-42-original"] = {
      prompt: P("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.")
        + svg("0 0 560 200", "위에서 본 모양에 쌓기나무의 수를 쓴 그림과 색칠된 면의 수별 개수를 쓰는 표", body, 560, "p42"),
      answer: freq.join(", "),
      answerVisual: svg("0 0 560 200", "색칠된 면의 수별 쌓기나무의 개수", body.replace(faceTable("table", 232, 68, 52, 40, null), faceTable("table", 232, 68, 52, 40, freq)), 560),
      solution: P("위에서 본 모양의 수는 그 칸에 쌓은 쌓기나무의 개수이므로 1층 11개, 2층 6개, 3층 3개, 4층 1개로 모두 21개이다. 바닥면도 칠한다.")
        + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세어 색칠된 면의 수를 구한다.")
        + P(`0면 ${freq[0]}개, 1면 ${freq[1]}개, 2면 ${freq[2]}개, 3면 ${freq[3]}개, 4면 ${freq[4]}개, 5면 ${freq[5]}개이다.`),
      contract: "table"
    };
  })();

  // 확인학습 51번: 1층과 나머지 층으로 나눌 때 페인트가 칠해져 있지 않은 면의 넓이
  (function () {
    const h = [[0, 0, 2], [1, 1, 2], [3, 2, 0], [3, 2, 0]]; // 행: 뒤→앞, 열: 왼쪽→오른쪽 (x 열, y 뒤쪽)
    const upper = h.flat().filter(v => v >= 2).length;
    if (upper !== 6 || total(h) !== 16 || h.flat().filter(Boolean).length !== 8) throw new Error("확인학습 51번 계산 불일치");
    const size = 30, ox = 24, oy = 14, iso = isoStack(h, size, ox, oy, "p51"), hh = Math.sqrt(3) * size / 2, d = size / 2, R = 4, baseY = oy + R * d + 3 * size;
    const V = (x, y, z) => [ox + (x + y) * hh, baseY + (x - y) * d - z * size];
    // 굵은 선: 1층과 나머지 층 사이의 보이는 옆면 경계(2층 이상 기둥의 아랫면 둘레 중 드러난 변)
    let thick = "";
    const at = (x, y) => { const r = R - 1 - y; return r >= 0 && r < R && x >= 0 && x < 3 ? h[r][x] : 0; };
    for (let y = 0; y < R; y += 1) for (let x = 0; x < 3; x += 1) if (at(x, y) >= 2) {
      if (at(x, y - 1) < 2) thick += `M${V(x, y, 1).map(n => n.toFixed(1)).join(" ")}L${V(x + 1, y, 1).map(n => n.toFixed(1)).join(" ")}`;
      if (at(x + 1, y) < 2) thick += `M${V(x + 1, y, 1).map(n => n.toFixed(1)).join(" ")}L${V(x + 1, y + 1, 1).map(n => n.toFixed(1)).join(" ")}`;
    }
    const gap = 1.7, floor = isoFloor(iso, size, gap, h.flatMap((row, r) => row.map((v, c) => (v ? [c, R - 1 - r] : null)).filter(Boolean)), [[0, 0], [2, 0], [2, 2], [3, 2], [3, 4]], ox, baseY);
    const body = iso.svg + `<path data-thick="1" d="${thick}" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>` + floor;
    entries["6-2s-u3-practice-51-original"] = {
      prompt: P("오른쪽은 한 모서리가 1cm인 정육면체 모양의 쌓기나무를 쌓아서 붙인 모양이다. 겉면에 모두 빨간색 페인트를 칠한 다음 굵은 선을 따라 1층과 나머지 층으로 나누었다. 이때 페인트가 칠해져 있지 않은 면의 넓이의 합은 몇 cm²인가?")
        + svg(`0 0 ${Math.ceil(ox + 7 * hh + 110)} ${Math.ceil(baseY + gap * size + 4 * d + 16)}`, "쌓기나무를 쌓아 붙인 모양과 굵은 선, 바닥 격자", body, 400, "p51"),
      answer: "12cm²",
      solution: P("굵은 선을 따라 나누면 1층의 윗면 중 2층 이상이 놓여 있던 부분과 나머지 층의 아랫면 중 1층 위에 붙어 있던 부분에는 페인트가 칠해져 있지 않다.")
        + P("2층 이상에 쌓기나무가 있는 칸은 6칸이므로 1층의 윗면은 6cm², 나머지 층의 아랫면도 6cm²이다.")
        + P("페인트가 칠해져 있지 않은 면의 넓이의 합은 6+6 = 12cm²이다."),
      contract: "single-value"
    };
  })();

  // 확인학습 52번: 쌓기나무 14개, 바닥면을 포함한 모든 면에 칠한 뒤 색칠된 면의 수별 개수
  paintTableItem(52, "p52", "다음 그림과 같이 쌓기나무 14개를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.",
    [[2, 4, 3], [1, 2, 1], [0, 1, 0]], 30, 24, [0, 2, 1, 4, 5, 2], "쌓기나무 14개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표",
    f => P("위에서 본 모양의 칸마다 쌓은 쌓기나무는 뒤쪽 줄이 2, 4, 3개, 가운뎃줄이 1, 2, 1개, 앞줄 가운데가 1개로 모두 14개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`));







// @@4CHA-BEGIN

  /* ================= 2026-12-15 4차: 사용자 결정 반영(본책 3단원) ================= */
  const isoDims = (h, size) => { const R = h.length, C = h[0].length, hh = Math.sqrt(3) * size / 2, d = size / 2, maxH = Math.max(...h.flat()); return { R, C, hh, d, maxH, w: (R + C) * hh, ht: R * d + C * d + maxH * size }; };
  const isoAt = (h, size, ox, bottom, tag, dark) => isoStack(h, size, ox, bottom - isoDims(h, size).ht, tag, dark);
  const planCells = (h, nums) => h.flatMap((row, r) => row.map((v, c) => (v ? [r, c, nums ? v : null] : null)).filter(Boolean));
  const topPlan = (name, x, y, h, cell, nums) => topShape(name, x, y, planCells(h, nums), cell)
    + arrowUp(x + h[0].length * cell / 2, y + h.length * cell + 34, 22) + text(x + h[0].length * cell / 2, y + h.length * cell + 50, "앞", 14);
  const sameJoin = (a, b) => a.join() === b.join();

  // 예제 1-1: 쌓기나무 그림을 보고 위에서 본 모양의 칸마다 쌓인 쌓기나무의 수를 쓴다.
  (function () {
    const h = [[0, 3, 2], [0, 1, 2], [3, 1, 0]], size = 34, iso = isoAt(h, size, 24, 236, "t2");
    if (iso.count !== 12 || total(h) !== 12) throw new Error("예제 1-1 계산 불일치");
    const body = nums => iso.svg + text(20, 250, "앞", 15) + topPlan("top", 330, 56, h, 42, nums) + text(393, 44, "위", 15);
    entries["6-2s-u3-e1-example-1"] = {
      prompt: P("오른쪽 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 각 칸에 쌓인 쌓기나무의 개수를 써라.")
        + svg("0 0 520 262", "쌓기나무로 쌓은 모양과 위에서 본 모양(수를 쓸 빈 칸)", body(false), 520, "t2"),
      answer: "뒷줄은 3개·2개, 가운뎃줄은 1개·2개, 앞줄은 3개·1개 (정답 그림 참고)",
      answerVisual: svg("0 0 520 262", "위에서 본 모양에 칸마다 쌓인 쌓기나무의 수", body(true), 520),
      solution: P("위에서 본 모양의 칸마다 그 자리에 쌓인 쌓기나무를 센다.")
        + P("뒷줄은 가운데 3개, 오른쪽 2개이고, 가운뎃줄은 가운데 1개, 오른쪽 2개이다. 앞줄은 왼쪽 3개, 가운데 1개이다."),
      contract: "diagram"
    };
  })();

  // 예제 1-4: 색칠한 쌓기나무 3개를 빼낸 뒤 위·앞·오른쪽 옆에서 본 모양
  (function () {
    const full = [[0, 0, 2], [2, 3, 2], [0, 0, 2]], dark = new Set(["1,1,2", "1,2,1", "2,2,1"]);
    const after = full.map((row, r) => row.map((v, c) => v - [...dark].filter(k => k.startsWith(`${r},${c},`)).length));
    if (total(full) !== 11 || total(after) !== 8 || !sameJoin(frontView(after), [2, 2, 2]) || !sameJoin(sideView(after), [1, 2, 2])) throw new Error("예제 1-4 계산 불일치");
    stackViews("t5", 0, "오른쪽은 쌓기나무 11개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려 보아라.", full,
      { key: "6-2s-u3-e1-example-4", dark, after, size: 30, grid: 3, cell: 30, cubes: 11, topShift: [0, 0],
        answer: "위: 오른쪽 세로줄 3칸과 가운뎃줄 왼쪽 2칸(모두 5칸), 앞: 왼쪽부터 2칸·2칸·2칸 높이, 오른쪽 옆: 왼쪽부터 1칸·2칸·2칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("색칠한 쌓기나무 3개를 빼내면 남은 쌓기나무는 11−3 = 8개이고, 칸마다 뒷줄 오른쪽 2개, 가운뎃줄 2개·2개·1개, 앞줄 오른쪽 1개이다.")
          + P("위에서 보면 쌓기나무가 놓인 5칸이 보인다. 앞에서 보면 세로줄마다 가장 높은 쌓기나무는 " + f.join("개, ") + "개이다.")
          + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 " + s.join("개, ") + "개이다.") });
  })();

  // Mission 1(개념탐구 1): 가와 나에 필요한 쌓기나무의 수의 차
  (function () {
    const ha = [[0, 3, 0], [2, 3, 3], [1, 2, 0]], hb = [[3, 2, 3], [2, 1, 1]];
    if (total(ha) !== 14 || total(hb) !== 12 || total(ha) - total(hb) !== 2) throw new Error("Mission 1-1 계산 불일치");
    const size = 24, a = isoAt(ha, size, 34, 196, "t6a"), b = isoAt(hb, size, 360, 196, "t6b"), cell = 30;
    const body = nums => text(14, 60, "가", 17) + a.svg + text(34, 214, "앞", 14) + topPlan("top-a", 200, 70, ha, cell, nums)
      + text(340, 60, "나", 17) + b.svg + text(360, 214, "앞", 14) + topPlan("top-b", 510, 70, hb, cell, nums);
    entries["6-2s-u3-e1-mission-1"] = {
      prompt: P("주어진 모양과 똑같이 쌓기나무를 쌓으려고 한다. 위에서 본 그림에 각 자리에 쌓인 쌓기나무의 개수를 세어 가에 필요한 쌓기나무의 개수는 나에 필요한 쌓기나무의 개수보다 몇 개 더 많은지 구하여라.")
        + svg("0 0 640 230", "가와 나 쌓기나무 모양과 위에서 본 모양", body(false), 640, "t6"),
      answer: "2개",
      solution: P("위에서 본 모양의 칸마다 쌓인 쌓기나무를 센다. 가는 3+2+3+3+1+2 = 14개이고, 나는 3+2+3+2+1+1 = 12개이다.")
        + P("가에 필요한 쌓기나무는 나보다 14−12 = 2개 더 많다."),
      contract: "single-value"
    };
  })();

  // Mission 2(개념탐구 1): 쌓기나무 15개로 쌓은 모양의 위·앞·옆에서 본 모양
  (function () {
    const h = [[3, 2, 2], [0, 2, 1], [2, 2, 1]];
    if (total(h) !== 15 || !sameJoin(frontView(h), [3, 2, 2]) || !sameJoin(sideView(h), [2, 2, 3])) throw new Error("Mission 1-2 계산 불일치");
    stackViews("t7", 0, "오른쪽 그림은 쌓기나무 15개로 쌓은 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려라.", h,
      { key: "6-2s-u3-e1-mission-2", size: 30, grid: 3, cell: 30, cubes: 15, topShift: [0, 0],
        answer: "위: 가운뎃줄 왼쪽만 비고 모두 8칸, 앞: 왼쪽부터 3칸·2칸·2칸 높이, 옆: 왼쪽부터 2칸·2칸·3칸 높이 (정답 그림 참고)",
        solution: (f, s) => P("위에서 보면 쌓기나무가 놓인 자리가 가운뎃줄 왼쪽만 빼고 8칸 보인다.")
          + P("앞에서 보면 세로줄마다 가장 높은 쌓기나무는 " + f.join("개, ") + "개이다.")
          + P("오른쪽 옆에서 보면 왼쪽이 앞쪽이다. 앞쪽 줄부터 가장 높은 쌓기나무는 " + s.join("개, ") + "개이다.") });
  })();

  // Mission 6(개념탐구 1): 쌓기나무 1개를 빼내도 앞과 옆에서 본 모양이 달라지지 않는 곳
  (function () {
    const h = [[3, 4, 1], [0, 2, 2], [0, 2, 1]], names = [["ㄴ", "ㄱ", "ㅂ"], [null, "ㄷ", "ㄹ"], [null, "ㅁ", "ㅅ"]];
    const f0 = frontView(h), s0 = sideView(h), keep = [];
    h.forEach((row, r) => row.forEach((v, c) => {
      if (!v) return;
      const g = h.map(x => x.slice()); g[r][c] -= 1;
      if (sameJoin(frontView(g), f0) && sameJoin(sideView(g), s0)) keep.push(names[r][c]);
    }));
    if (keep.join("") !== "ㅂㄷㅅ") throw new Error("Mission 1-6 계산 불일치");
    const size = 28, ox = 40, oy = 20, iso = isoStack(h, size, ox, oy, "t11"), m = isoDims(h, size), base = oy + m.R * m.d + m.maxH * size;
    const v = (x, y, z) => [ox + (x + y) * m.hh, base + (x - y) * m.d - z * size];
    const rings = h.map((row, r) => row.map((n, c) => { if (!n) return ""; const [px, py] = v(c + 0.5, m.R - 1 - r + 0.5, n); return ringed(px, py, names[r][c], "t11-" + names[r][c], 11, 13); }).join("")).join("");
    const gap = 1.8, floor = isoFloor(iso, size, gap, Array.from({ length: 9 }, (_, i) => [i % 3, Math.floor(i / 3)]), [[0, 0], [3, 0], [3, 3]], ox, base);
    const fy = base + gap * size;
    const body = iso.svg + rings + floor + text(ox - 8, fy + 14, "앞", 15) + text(ox + 6 * m.hh + 8, fy + 14, "옆", 15);
    entries["6-2s-u3-e1-mission-6"] = {
      prompt: P("쌓기나무로 만든 다음 모양에서 쌓기나무 1개를 빼내려고 한다. 쌓기나무를 빼내어도 앞과 옆에서 본 모양이 달라지지 않는 곳의 기호를 모두 써라.")
        + svg(`0 0 ${Math.ceil(ox + 7 * m.hh)} ${Math.ceil(fy + 3 * m.d + 26)}`, "기호가 쓰여 있는 쌓기나무 모양과 바닥 모눈", body, 330, "t11"),
      answer: "ㄷ, ㅂ, ㅅ",
      solution: P("칸마다 쌓인 쌓기나무는 뒷줄이 ㄴ 3개, ㄱ 4개, ㅂ 1개, 가운뎃줄이 ㄷ 2개, ㄹ 2개, 앞줄이 ㅁ 2개, ㅅ 1개이다.")
        + P("앞에서 본 높이는 3, 4, 2칸이고 오른쪽 옆에서 본 높이는 앞쪽부터 2, 2, 4칸이다.")
        + P("쌓기나무를 1개 빼도 보이는 높이가 변하지 않는 곳은 같은 높이의 칸이 앞·옆 두 줄에 함께 있는 곳이다. ㄷ, ㅂ, ㅅ이다."),
      contract: "ordered-pair"
    };
  })();

  // 예제 2-2: 가와 나의 2층에 쌓인 쌓기나무의 개수의 합
  (function () {
    const ha = [[2, 2, 2], [0, 2, 0], [2, 1, 1]], hb = [[0, 2, 2], [2, 2, 2], [1, 1, 0]];
    const l2 = h => h.flat().filter(v => v >= 2).length;
    if (planCells(ha).length !== 7 || planCells(hb).length !== 7 || l2(ha) !== 5 || l2(hb) !== 5) throw new Error("예제 2-2 계산 불일치");
    const size = 24, a = isoAt(ha, size, 20, 190, "t14a"), b = isoAt(hb, size, 330, 190, "t14b"), cell = 28;
    const body = text(14, 70, "가", 17) + a.svg + text(20, 208, "앞", 14) + topPlan("top-a", 180, 70, ha, cell, false)
      + text(318, 70, "나", 17) + b.svg + text(330, 208, "앞", 14) + topPlan("top-b", 490, 70, hb, cell, false);
    entries["6-2s-u3-e2-example-2"] = {
      prompt: P("가와 나의 2층에 쌓인 쌓기나무의 개수의 합을 구해 보아라.")
        + svg("0 0 640 232", "가와 나 쌓기나무 모양과 위에서 본 모양", body, 640, "t14"),
      answer: "10개",
      solution: P("2층에 쌓인 쌓기나무는 쌓기나무가 2개 이상 쌓인 자리마다 1개씩이다. 가는 2개 이상 쌓인 자리가 5곳, 나도 5곳이다.")
        + P("2층에 쌓인 쌓기나무의 합은 5+5 = 10개이다."),
      contract: "single-value"
    };
  })();

  // Mission 2(개념탐구 2): 규칙에 따라 쌓은 도형의 다섯 번째에 필요한 쌓기나무
  (function () {
    const blk = n => Array.from({ length: 2 * n }, (_, r) => Array.from({ length: 2 * n }, (_, c) => (r < n || c < n ? n : 0)));
    const size = 15, xs = [16, 112, 262], names = ["첫 번째", "두 번째", "세 번째"], bottom = 168;
    const figs = [1, 2, 3].map((n, i) => isoAt(blk(n), size, xs[i], bottom, "t18-" + n));
    if (figs.map(f => f.count).join() !== "3,24,81") throw new Error("Mission 2-2 계산 불일치");
    const body = figs.map((f, i) => f.svg + text(xs[i] + isoDims(blk(i + 1), size).w / 2, bottom + 20, names[i], 14)).join("");
    entries["6-2s-u3-e2-mission-2"] = {
      prompt: P("어떤 규칙에 따라 아래와 같이 쌓기나무로 도형을 만든다. 다섯 번째 도형을 만드는 데 필요한 쌓기나무는 모두 몇 개인가?")
        + svg("0 0 460 190", "ㄱ자로 놓은 3개의 정육면체 덩어리를 첫 번째, 두 번째, 세 번째로 쌓은 모양", body, 460, "t18"),
      answer: "375개",
      solution: P("첫 번째 모양은 한 모서리가 1개인 정육면체 3개, 두 번째 모양은 한 모서리가 2개인 정육면체 3개, 세 번째 모양은 한 모서리가 3개인 정육면체 3개를 ㄱ자로 붙인 것이다.")
        + P("쌓기나무는 첫 번째 3×1×1×1 = 3개, 두 번째 3×2×2×2 = 24개, 세 번째 3×3×3×3 = 81개이다. 다섯 번째 모양은 3×5×5×5 = 375개이다."),
      contract: "single-value"
    };
  })();

  // Mission 3(개념탐구 2): 가와 나에서 3층에 쌓인 쌓기나무의 개수의 차
  (function () {
    const ga = [[2, 4, 3, 2], [3, 3, 3, 2], [3, 0, 1, 0], [3, 0, 0, 0]], na = [[0, 3, 0, 0], [0, 3, 2, 0], [4, 2, 3, 1], [0, 2, 3, 0]];
    const l3 = h => h.flat().filter(v => v >= 3).length;
    if (planCells(ga).length !== 11 || planCells(na).length !== 9 || l3(ga) !== 7 || l3(na) !== 5) throw new Error("Mission 2-3 계산 불일치");
    const cell = 32, body = nums => text(20, 50, "가", 17) + topShape("top-a", 40, 70, planCells(ga, nums), cell) + arrowUp(40 + 2 * cell, 70 + 4 * cell + 36, 22) + text(40 + 2 * cell, 70 + 4 * cell + 52, "앞", 14) + arrowLeft(40 + 4 * cell + 44, 70 + 1.5 * cell, 24) + text(40 + 4 * cell + 56, 70 + 1.5 * cell + 5, "옆", 14, "start")
      + text(300, 50, "나", 17) + topShape("top-b", 320, 70, planCells(na, nums), cell) + arrowUp(320 + 2 * cell, 70 + 4 * cell + 36, 22) + text(320 + 2 * cell, 70 + 4 * cell + 52, "앞", 14) + arrowLeft(320 + 4 * cell + 44, 70 + 2.5 * cell, 24) + text(320 + 4 * cell + 56, 70 + 2.5 * cell + 5, "옆", 14, "start");
    entries["6-2s-u3-e2-mission-3"] = {
      prompt: P("쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 가와 나에서 3층에 쌓인 쌓기나무의 개수의 차를 구하여라.")
        + svg("0 0 560 290", "가와 나 쌓기나무를 위에서 본 모양과 칸마다 쌓인 쌓기나무의 수", body(true), 560, "t19"),
      answer: "2개",
      solution: P("3층에 쌓인 쌓기나무는 3개 이상 쌓인 자리마다 1개씩이다. 가는 3개 이상 쌓인 자리가 7곳이고, 나는 5곳이다.")
        + P("3층에 쌓인 쌓기나무의 개수의 차는 7−5 = 2개이다."),
      contract: "single-value"
    };
  })();

  // Mission 4(개념탐구 2): 정육면체에서 쌓기나무 몇 개를 빼낸 모양
  (function () {
    const h = [[0, 0, 0, 0], [0, 2, 4, 2], [2, 2, 2, 1], [1, 0, 0, 0]]; // 행: 뒤→앞
    if (total(h) !== 16 || 4 * 4 * 4 - total(h) !== 48) throw new Error("Mission 2-4 계산 불일치");
    const left = gridCube(4, 4, 4, 20, 16, 30, "g20"), size = 24, ox = 290, oy = 24, iso = isoStack(h, size, ox, oy, "t20"), m = isoDims(h, size);
    const baseY = oy + m.R * m.d + m.maxH * size, gap = 1.8;
    const cells = h.flatMap((row, r) => row.map((v, c) => (v ? [c, m.R - 1 - r] : null)).filter(Boolean));
    const floor = `<g data-fl-gap="${gap}">` + isoFloor(iso, size, gap, cells, [[0, 0], [1, 1], [2, 1], [3, 1], [4, 1], [4, 3]], ox, baseY) + "</g>";
    const body = left + `<path d="M222 150H254M246 143L254 150L246 157" stroke="${INK}" stroke-width="2" fill="none"/>` + iso.svg + floor;
    entries["6-2s-u3-e2-mission-4"] = {
      prompt: P("왼쪽 그림과 같은 정육면체 모양에서 쌓기나무 몇 개를 빼내었더니 오른쪽과 같은 모양이 되었다. 빼낸 쌓기나무는 몇 개인가?")
        + svg(`0 0 ${Math.ceil(ox + 8 * m.hh + 24)} ${Math.ceil(baseY + gap * size + 5 * m.d + 12)}`, "4×4×4 정육면체와 쌓기나무를 빼낸 오른쪽 모양", body, 600, "t20"),
      answer: "48개",
      solution: P("처음 정육면체는 한 모서리에 쌓기나무가 4개씩이므로 4×4×4 = 64개이다.")
        + P("남은 모양은 칸마다 1개, 2개, 2개, 2개, 2개, 1개, 2개, 4개이므로 1+2+2+2+2+1+2+4 = 16개이다.")
        + P("빼낸 쌓기나무는 64−16 = 48개이다."),
      contract: "single-value"
    };
  })();

  // Mission 5(개념탐구 2): 가려진 칸이 있을 때 가장 많이·가장 적게 쌓은 쌓기나무의 수의 차
  (function () {
    const h = [[0, 1, 2, 1], [1, 1, 2, 2], [2, 2, 2, 2], [1, 2, 2, 2]]; // 행: 뒤→앞. 가장 많이 쌓은 경우
    const R = h.length, C = h[0].length;
    // 보이지 않는 칸: 보는 방향(오른쪽·앞·위)에 2층이 있는 1층 칸
    const hidden = []; h.forEach((row, r) => row.forEach((v, c) => { if (v === 1 && r + 1 < R && c + 1 < C && h[r + 1][c + 1] === 2) hidden.push([r, c]); }));
    const second = h.flat().filter(v => v === 2).length;
    if (second !== 10 || hidden.join(";") !== "0,1;1,0;1,1" || total(h) !== 25 || total(h) - hidden.length !== 22) throw new Error("Mission 2-5 계산 불일치");
    const size = 32, iso = isoStack(h, size, 20, 20, "t21"), m = isoDims(h, size);
    entries["6-2s-u3-e2-mission-5"] = {
      prompt: P("다음 쌓기나무 모양에서 뒤쪽에 쌓은 쌓기나무는 보이지 않을 수 있다. 쌓기나무가 가장 많이 쌓여 있는 경우와 가장 적게 쌓여 있는 경우의 개수의 차를 구하여라.")
        + svg(`0 0 ${Math.ceil(m.w + 40) + 130} ${Math.ceil(m.ht + 40)}`, "1층 위에 2층을 쌓았고 맨 뒤 모서리가 파인 쌓기나무 모양", iso.svg
          // 판서에서 위에서 본 1층을 그릴 빈자리(보이지 않음)
          + h.flatMap((row, r) => row.map((_, c) => `<rect data-g="plan" data-r="${r}" data-c="${c}" x="${Math.ceil(m.w + 50) + c * 27}" y="${Math.round((m.ht + 40 - 108) / 2) + r * 27}" width="27" height="27" fill="none" stroke="none"/>`)).join(""), 520, "t21"),
      answer: "3개",
      solution: P("2층에 쌓은 쌓기나무는 10개이다. 1층에는 2층 아래에 10개, 왼쪽 끝과 오른쪽 끝에 1개씩 2개가 반드시 있어야 하므로 가장 적게 쌓은 경우는 10+12 = 22개이다.")
        + P("2층에 가려져 보이지 않는 1층 칸은 3개이다. 이 칸에 모두 쌓으면 가장 많이 쌓은 경우이므로 22+3 = 25개이다.")
        + P("가장 많을 때와 가장 적을 때의 차는 25−22 = 3개이다."),
      contract: "single-value"
    };
  })();

  // 개념탐구 3: 34개의 쌓기나무, 바닥면을 포함한 모든 겉면을 칠할 때 색칠된 면의 수별 개수
  paintTableItem(0, "t23", "34개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.",
    [[4, 4, 4, 4], [4, 3, 2, 2], [3, 2, 1, 1]], 26, 20, [1, 7, 11, 11, 4, 0], "쌓기나무 34개로 쌓은 모양과 색칠된 면의 수별 개수를 쓰는 표",
    f => P("위에서 본 칸마다 쌓은 쌓기나무는 뒷줄 4개씩 4칸, 가운뎃줄 4개, 3개, 2개, 2개, 앞줄 3개, 2개, 1개, 1개로 모두 34개이다.")
      + P("쌓기나무마다 바닥에 닿는 면 또는 맨 위의 면, 그리고 이웃한 쌓기나무에 가려지지 않은 옆면의 수를 세면 색칠된 면의 수가 나온다.")
      + P(`0면 ${f[0]}개, 1면 ${f[1]}개, 2면 ${f[2]}개, 3면 ${f[3]}개, 4면 ${f[4]}개, 5면 ${f[5]}개이다.`), "6-2s-u3-e3-exploration");

  // 예제 3-2: 1층 10개, 2층 5개, 3층 1개, 바닥을 칠하지 않을 때 10×㉮+㉯. 원본은 앞면이 정사각형인 빗각 그림이다.
  function obliqueStack(h, s, dx, dy, ox, oy, tag) {
    const R = h.length, C = h[0].length, maxH = Math.max(...h.flat()), base = oy + maxH * s + R * dy;
    const v = (x, y, z) => `${(ox + x * s + y * dx).toFixed(1)},${(base - z * s - y * dy).toFixed(1)}`;
    const face = pts => `<polygon points="${pts.map(p => v(...p)).join(" ")}" fill="#fff"/>`;
    const cubes = [];
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let k = 0; k < h[r][c]; k += 1) cubes.push({ x: c, y: R - 1 - r, z: k });
    cubes.sort((a, b) => b.y - a.y || a.x - b.x || a.z - b.z);
    const body = cubes.map(({ x, y, z }) => `<g data-cube="true" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round">`
      + face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])
      + face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])
      + face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]]) + "</g>").join("");
    return { svg: `<g data-oblq='${JSON.stringify({ tag, h, s, dx, dy, ox, base })}'>${body}</g>`, w: C * s + R * dx, ht: maxH * s + R * dy };
  }
  (function () {
    const h = [[0, 0, 1, 0, 0, 0], [2, 3, 2, 0, 0, 0], [2, 1, 1, 1, 1, 2]];
    const { freq } = paintFaces(h, false), floor = k => h.flat().filter(v => v >= k).length;
    if (floor(1) !== 10 || floor(2) !== 5 || floor(3) !== 1 || freq[4] !== 3 || freq[3] !== 4 || 10 * freq[4] + freq[3] !== 34) throw new Error(`예제 3-2 계산 불일치 ${freq}`);
    const fig = obliqueStack(h, 40, 32, 20, 20, 20, "t25");
    entries["6-2s-u3-e3-example-2"] = {
      prompt: P("오른쪽 그림은 쌓기나무를 1층에 10개, 2층에 5개, 3층에 1개를 쌓아 만든 입체도형이다. 이 도형의 겉면을 모두 색칠할 때, 면 4개가 색칠된 쌓기나무는 ㉮개, 면 3개가 색칠된 쌓기나무는 ㉯개이다. 이때, 10×㉮+㉯의 값을 구하여라. (단, 바닥 부분은 색칠하지 않는다.)")
        + svg(`0 0 ${Math.ceil(fig.w + 40)} ${Math.ceil(fig.ht + 40)}`, "1층 10개, 2층 5개, 3층 1개로 쌓은 입체도형", fig.svg, 400, "t25"),
      answer: "34",
      solution: P("바닥을 칠하지 않으므로 쌓기나무마다 맨 위의 면과 이웃한 쌓기나무에 가려지지 않은 옆면만 칠해진다.")
        + P("면 4개가 칠해진 쌓기나무는 3개, 면 3개가 칠해진 쌓기나무는 4개이므로 ㉮ = 3, ㉯ = 4이다.")
        + P("10×㉮+㉯ = 10×3+4 = 34이다."),
      contract: "single-value"
    };
  })();

  // Mission 6(개념탐구 3): 쌓기나무 47개를 접착제로 붙일 때 접착제를 바른 면의 수
  (function () {
    const h = [[4, 4, 4, 3], [4, 4, 3, 3], [4, 3, 3, 2], [2, 2, 2, 0]];
    let pairs = 0; h.forEach((row, r) => row.forEach((v, c) => { if (v) pairs += v - 1; for (let z = 1; z <= v; z += 1) { if (c + 1 < 4 && h[r][c + 1] >= z) pairs += 1; if (r + 1 < 4 && h[r + 1][c] >= z) pairs += 1; } }));
    if (total(h) !== 47 || pairs !== 97) throw new Error(`Mission 3-6 계산 불일치 ${pairs}`);
    const size = 30, iso = isoStack(h, size, 20, 16, "t32"), m = isoDims(h, size);
    entries["6-2s-u3-e3-mission-6"] = {
      prompt: P("정육면체 모양의 쌓기나무 47개를 다음과 같이 접착제로 붙여서 만들었다. 면끼리 맞닿은 두 면 중 한 면에만 접착제를 발랐다면 접착제를 바른 면은 모두 몇 개인가?")
        + svg(`0 0 ${Math.ceil(m.w + 40)} ${Math.ceil(m.ht + 32)}`, "쌓기나무 47개를 붙여서 만든 입체도형", iso.svg, 360, "t32"),
      answer: "97개",
      solution: P("위아래로 맞닿은 면은 쌓기나무가 놓인 15칸마다 (높이−1)개씩이므로 47−15 = 32개이다.")
        + P("좌우로 맞닿은 면은 층마다 세면 33개, 앞뒤로 맞닿은 면은 32개이다. 맞닿은 면의 수는 32+33+32 = 97개이다.")
        + P("맞닿은 두 면 중 한 면에만 접착제를 발랐으므로 접착제를 바른 면은 97개이다."),
      contract: "single-value"
    };
  })();

  /* ================= 4차 2회: 자른 쌓기나무·구멍 뚫기(층별 단면) ================= */
  const prFn = pr => pr[0] === "iso"
    ? ((size, ox, base) => { const hh = Math.sqrt(3) * size / 2, d = size / 2; return (x, y, z) => [ox + (x + y) * hh, base + (x - y) * d - z * size]; })(pr[1], pr[2], pr[3])
    : ((ox, oy, s, dx, dy) => (x, y, z) => [ox + s * x + dx * y, oy - s * z - dy * y])(pr[1], pr[2], pr[3], pr[4], pr[5]);
  const makePr = (cfg, [X, Y, Z], left, top) => {
    if (cfg.k === "iso") {
      const hh = Math.sqrt(3) * cfg.size / 2, d = cfg.size / 2;
      return { arr: ["iso", cfg.size, left, top + Y * d + Z * cfg.size], w: (X + Y) * hh, h: (X + Y) * d + Z * cfg.size };
    }
    return { arr: ["cab", left, top + Z * cfg.s + Y * cfg.dy, cfg.s, cfg.dx, cfg.dy], w: X * cfg.s + Y * cfg.dx, h: Z * cfg.s + Y * cfg.dy };
  };
  const inList = list => (a, b) => (list || []).some(t => t[0] === a && t[1] === b);
  const boxFig = (v, [X, Y, Z], o = {}) => {
    const cellPoly = (pts, fill) => `<polygon points="${pts.map(q => q.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="${fill}" stroke="#666" stroke-width="0.9" stroke-linejoin="round"/>`;
    const dT = o.dTop || (() => false), dR = o.dRight || (() => false), dF = o.dFront || (() => false), D = "#3a3a3a";
    let s = "";
    for (let x = 0; x < X; x += 1) for (let y = 0; y < Y; y += 1) s += cellPoly([v(x, y, Z), v(x + 1, y, Z), v(x + 1, y + 1, Z), v(x, y + 1, Z)], dT(x, y) ? D : "#fff");
    for (let y = 0; y < Y; y += 1) for (let z = 0; z < Z; z += 1) s += cellPoly([v(X, y, z), v(X, y + 1, z), v(X, y + 1, z + 1), v(X, y, z + 1)], dR(y, z) ? "#4a4a4a" : "#e6e6e6");
    for (let x = 0; x < X; x += 1) for (let z = 0; z < Z; z += 1) s += cellPoly([v(x, 0, z), v(x + 1, 0, z), v(x + 1, 0, z + 1), v(x, 0, z + 1)], dF(x, z) ? D : "#fff");
    return s + poly([v(0, 0, Z), v(X, 0, Z), v(X, Y, Z), v(0, Y, Z)], "none") + poly([v(X, 0, 0), v(X, Y, 0), v(X, Y, Z), v(X, 0, Z)], "none") + poly([v(0, 0, 0), v(X, 0, 0), v(X, 0, Z), v(0, 0, Z)], "none");
  };
  const ghostPanels = (n, x0, y0, X, Y, cell, perRow, gapx, visible) => {
    let s = "";
    for (let k = 0; k < n; k += 1) {
      const px = x0 + (k % perRow) * (X * cell + gapx), py = y0 + Math.floor(k / perRow) * (Y * cell + 34);
      for (let r = 0; r < Y; r += 1) for (let c = 0; c < X; c += 1) s += `<rect data-g="lay${k}" data-r="${r}" data-c="${c}" x="${px + c * cell}" y="${py + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${visible ? "#333" : "none"}" stroke-width="1.2"/>`;
      if (visible) s += text(px + X * cell / 2, py + Y * cell + 18, `${Z_LABEL(n, k)}층`, 14);
    }
    return s;
  };
  const Z_LABEL = (n, k) => n - k;
  function solidItem(cfg) {
    const { dims, key, id, intro, label, spec, panels, answer, solution } = cfg, [X, Y] = dims, left = cfg.left || 20, top = 24;
    const m = makePr(cfg.pr, dims, left, top), v = prFn(m.arr);
    const n = cfg.layers || dims[2], pw = X * panels.cell, perRow = Math.min(n, panels.perRow || n), rows = Math.ceil(n / perRow), colStep = pw + (panels.gapx || 14);
    const right = panels.side === "right";
    const x0 = right ? left + (cfg.figW || m.w) + 50 : 20, y0 = right ? 40 : top + m.h + 30;
    const W = Math.ceil(Math.max(left + (cfg.figW || m.w) + 24, x0 + perRow * colStep)), H = Math.ceil(Math.max(top + m.h + 20, y0 + rows * (Y * panels.cell + 34)));
    const body = cfg.figure(v, m, left)
      + ghostPanels(n, x0, y0, X, Y, panels.cell, perRow, panels.gapx || 14, !!panels.visible)
      + `<g data-spec='${JSON.stringify(Object.assign({ dims, proj: m.arr, n }, spec))}'></g>`;
    entries[key] = {
      prompt: P(intro) + svg(`0 0 ${W} ${H}`, label, body, Math.min(W, 640), id),
      answer, solution: solution.map(P).join(""), contract: cfg.contract || "single-value"
    };
  }
  const edgesFig = (v, edges) => edges.map(([p, q, dash]) => seg(v(...p), v(...q), !!dash, 2.6)).join("");
  const dotsFig = (v, dots) => dots.map(([tag, p, lab, lx, ly]) => dot(tag, v(...p), lab, lx, ly)).join("");

  // 개념탐구 4 Mission 1(t38): 3×4×2
  solidItem({
    key: "6-2s-u3-e4-mission-1", id: "t38", dims: [3, 4, 2], pr: { k: "iso", size: 34 }, layers: 2, panels: { cell: 22, side: "right", gapx: 26 },
    intro: "크기가 같은 정육면체 모양의 쌓기나무를 쌓아 직육면체 모양을 만들어 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘려진 쌓기나무는 모두 몇 개인가?",
    label: "가로 3개, 세로 4개, 높이 2개로 쌓은 직육면체와 세 점 A, B, C",
    figure: v => boxFig(v, [3, 4, 2]) + edgesFig(v, [[[0, 0, 2], [3, 4, 2]], [[0, 0, 2], [3, 0, 0]], [[3, 0, 0], [3, 4, 2]]]) + dotsFig(v, [["A", [0, 0, 2], "A", -16, -4], ["B", [3, 0, 0], "B", 2, 18], ["C", [3, 4, 2], "C", 6, -6]]),
    spec: { mode: "cut", P3: [[0, 0, 2], [3, 0, 0], [3, 4, 2]], plane: [[0, 0, 2], [3, 0, 0], [3, 4, 2]], label: "잘린 쌓기나무" },
    answer: "12개",
    solution: ["쌓기나무는 가로 3개, 세로 4개, 높이 2개이다. 층마다 위에서 본 모양에 평면이 지나가는 자리를 표시하고 센다.", "2층에서는 9개, 1층에서는 3개의 쌓기나무가 잘린다. 따라서 모두 9+3 = 12개이다."]
  });

  // Mission 2(t39): 4×5×4
  solidItem({
    key: "6-2s-u3-e4-mission-2", id: "t39", dims: [4, 5, 4], pr: { k: "iso", size: 26 }, panels: { cell: 16, perRow: 4, gapx: 18 },
    intro: "크기가 같은 정육면체 모양의 쌓기나무를 쌓아 직육면체 모양을 만들어 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘린 면이 있는 쌓기나무는 모두 몇 개인가?",
    label: "가로 4개, 세로 5개, 높이 4개로 쌓은 직육면체와 세 점 A, B, C",
    figure: v => boxFig(v, [4, 5, 4]) + edgesFig(v, [[[0, 0, 4], [4, 5, 4]], [[0, 0, 4], [4, 0, 0]], [[4, 0, 0], [4, 5, 4]]]) + dotsFig(v, [["B", [0, 0, 4], "B", -16, -4], ["A", [4, 5, 4], "A", 6, -6], ["C", [4, 0, 0], "C", 2, 18]]),
    spec: { mode: "cut", P3: [[0, 0, 4], [4, 0, 0], [4, 5, 4]], plane: [[0, 0, 4], [4, 0, 0], [4, 5, 4]], label: "잘린 쌓기나무" },
    answer: "26개",
    solution: ["쌓기나무는 가로 4개, 세로 5개, 높이 4개이다. 층마다 위에서 본 모양에 평면이 지나가는 자리를 표시하고 센다.", "위층부터 잘린 쌓기나무는 11개, 8개, 5개, 2개이므로 모두 11+8+5+2 = 26개이다."]
  });

  // Mission 3(t40): 4×6×4, 네 점
  solidItem({
    key: "6-2s-u3-e4-mission-3", id: "t40", left: 44, dims: [4, 6, 4], pr: { k: "iso", size: 24 }, panels: { cell: 16, perRow: 4, gapx: 18 },
    intro: "크기가 같은 정육면체 모양의 쌓기나무를 쌓아서 직육면체를 만들었다. 네 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 잘려지는 쌓기나무는 모두 몇 개인가?",
    label: "가로 4개, 세로 6개, 높이 4개로 쌓은 직육면체와 네 점 가, 나, 다, 라",
    figure: v => boxFig(v, [4, 6, 4]) + edgesFig(v, [[[4, 0, 0], [4, 6, 4]], [[0, 0, 0], [4, 0, 0]], [[0, 6, 4], [4, 6, 4]], [[0, 0, 0], [0, 6, 4], 1]])
      + dotsFig(v, [["ra", [4, 0, 0], "라", 4, 18], ["na", [4, 6, 4], "나", 6, -6], ["da", [0, 0, 0], "다", -22, 14], ["ga", [0, 6, 4], "가", -4, -8]]),
    spec: { mode: "cut", P3: [[0, 0, 0], [4, 0, 0], [4, 6, 4]], plane: [[0, 0, 0], [4, 0, 0], [4, 6, 4], [0, 6, 4]], label: "잘린 쌓기나무" },
    answer: "32개",
    solution: ["쌓기나무는 가로 4개, 세로 6개, 높이 4개이다. 자르는 면은 한 방향으로 모양이 같으므로, 층마다 위에서 본 모양에 평면이 지나가는 자리를 센다.", "한 층에서 잘린 쌓기나무는 8개이고 4층이므로 모두 8×4 = 32개이다."]
  });

  // Mission 4(t41): 오른쪽 면 6칸 × 왼쪽 면 5칸 × 4층, 색칠된 부분을 반대편까지 빼낸다.
  (function () {
    const holes = { front: [1, 2, 3].flatMap(x => [[x, 1], [x, 2]]), right: [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2]], top: [1, 2].flatMap(x => [1, 2, 3, 4].map(y => [x, y])) };
    solidItem({
      key: "6-2s-u3-e4-mission-4", id: "t41", dims: [5, 6, 4], pr: { k: "iso", size: 26 }, panels: { cell: 14, perRow: 4, gapx: 14 },
      intro: "쌓기나무를 여러 개 쌓아서 다음과 같이 직육면체 모양을 만들었다. 직육면체에서 색칠된 부분의 쌓기나무를 반대편까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가?",
      label: "왼쪽 면 5칸, 오른쪽 면 6칸, 4층으로 쌓은 직육면체와 색칠된 부분",
      figure: v => boxFig(v, [5, 6, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "빼낸 쌓기나무", after: { kind: "remain", total: 120 } },
      answer: "56개",
      solution: ["쌓기나무는 한 층에 5×6 = 30개씩 4층이므로 모두 120개이다.", "층마다 위에서 본 모양에서 색칠한 줄이 지나가는 자리를 표시하고 빼낸 쌓기나무를 센다. 위층부터 8개, 22개, 26개, 8개이므로 빼낸 쌓기나무는 모두 64개이다.", "남아 있는 쌓기나무는 120−64 = 56개이다."]
    });
  })();

  // Mission 6(t43): 4×4×4 구멍 뚫기
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { front: one([[1, 4], [3, 3], [2, 2], [3, 1], [4, 1]]), top: one([[2, 3], [3, 3], [2, 1]]), right: one([[1, 2], [3, 3], [4, 4], [2, 1]]) };
    solidItem({
      key: "6-2s-u3-e4-mission-6", id: "t43", dims: [4, 4, 4], pr: { k: "cab", s: 34, dx: 20, dy: 16 }, panels: { cell: 18, perRow: 4, gapx: 14 },
      intro: "다음 그림과 같이 64개의 작은 정육면체를 쌓았다. 색칠한 면을 송곳으로 반대편까지 수직으로 구멍을 뚫었을 때, 구멍이 뚫리는 작은 정육면체는 모두 몇 개인가?",
      label: "한 모서리에 4개씩 쌓은 정육면체와 앞면·윗면·오른쪽 면의 색칠한 칸",
      figure: v => boxFig(v, [4, 4, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "뚫리는 쌓기나무" },
      answer: "38개",
      solution: ["층마다 위에서 본 모양에서 구멍이 지나가는 자리를 표시하고 센다.", "위층부터 뚫리는 쌓기나무는 10개, 8개, 8개, 12개이므로 모두 10+8+8+12 = 38개이다."]
    });
  })();

  // p55: 8×8×8을 한 꼭짓점 둘레의 세 이웃 꼭짓점을 지나는 면으로 자른다.
  (function () {
    const size = 16, dims = [8, 8, 8], left2 = 20 + 8 * 2 * Math.sqrt(3) * size / 2 + 50;
    solidItem({
      key: "6-2s-u3-practice-55-original", id: "p55", dims, pr: { k: "iso", size }, left: left2, figW: 8 * 2 * Math.sqrt(3) * size / 2, layers: 8, panels: { cell: 10, perRow: 4, gapx: 14 },
      intro: "[그림 1]은 한 모서리의 길이가 1cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?",
      label: "[그림 1] 한 모서리 8개인 정육면체와 [그림 2] 한 꼭짓점 둘레를 자르는 면",
      figure: (v, m, left) => {
        const v0 = prFn(["iso", size, 20, m.arr[3]]);
        return boxFig(v0, dims) + text(20 + 8 * Math.sqrt(3) * size / 2, m.arr[3] + 8 * size / 2 + 22, "[그림 1]", 15)
          + boxFig(v, dims) + `<polygon points="${[v(0, 0, 8), v(8, 8, 8), v(8, 0, 0)].map(q => q.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="#8a8a8a" fill-opacity="0.55" stroke="${INK}" stroke-width="2.2"/>`
          + text(left + 8 * Math.sqrt(3) * size / 2, m.arr[3] + 8 * size / 2 + 22, "[그림 2]", 15);
      },
      spec: { mode: "cut", P3: [[0, 0, 8], [8, 8, 8], [8, 0, 0]], plane: [[0, 0, 8], [8, 8, 8], [8, 0, 0]], label: "잘린 정육면체" },
      answer: "64개",
      solution: ["자르는 면은 한 꼭짓점에 이웃한 세 꼭짓점을 지나는 면이다. 층마다 위에서 본 모양에서 이 면이 지나가는 자리를 표시하고 센다.", "위층부터 잘린 작은 정육면체는 15개, 13개, 11개, 9개, 7개, 5개, 3개, 1개이므로 모두 64개이다."]
    });
  })();

  // p56: 4×2×2
  solidItem({
    key: "6-2s-u3-practice-56-original", id: "p56", dims: [4, 2, 2], pr: { k: "iso", size: 34 }, layers: 2, panels: { cell: 22, side: "right", gapx: 26 },
    intro: "다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?",
    label: "앞면 4칸, 옆면 2칸, 2층으로 쌓은 직육면체와 세 점 가, 나, 다",
    figure: v => boxFig(v, [4, 2, 2]) + edgesFig(v, [[[0, 0, 2], [4, 2, 2]], [[0, 0, 2], [4, 0, 0]], [[4, 0, 0], [4, 2, 2]]]) + dotsFig(v, [["ga", [0, 0, 2], "가", -22, -4], ["da", [4, 0, 0], "다", 2, 18], ["na", [4, 2, 2], "나", 6, -6]]),
    spec: { mode: "cut", P3: [[0, 0, 2], [4, 0, 0], [4, 2, 2]], plane: [[0, 0, 2], [4, 0, 0], [4, 2, 2]], label: "잘린 쌓기나무" },
    answer: "8개",
    solution: ["쌓기나무는 앞면 4개, 옆면 2개, 높이 2개이다. 층마다 위에서 본 모양에 평면이 지나가는 자리를 표시하고 센다.", "윗층에서는 6개, 아랫층에서는 2개가 잘리므로 모두 6+2 = 8개이다."]
  });

  // p57: 4×4×4, 층별 단면 모눈(원본에 인쇄)
  solidItem({
    key: "6-2s-u3-practice-57-original", id: "p57", dims: [4, 4, 4], pr: { k: "iso", size: 26 }, panels: { cell: 22, perRow: 4, gapx: 18, visible: true }, contract: "table",
    intro: "쌓기나무 64개로 만든 정육면체를 꼭짓점 A, B, C를 통과하는 평면으로 잘랐다. 단면의 위에서 본 모양을 각 층별로 나타내고, 잘린 쌓기나무의 개수를 구하여라.",
    label: "한 모서리에 4개씩 쌓은 정육면체와 세 꼭짓점 A, B, C, 층별로 위에서 본 빈 모눈",
    figure: v => boxFig(v, [4, 4, 4]) + edgesFig(v, [[[0, 0, 4], [4, 4, 4]], [[0, 0, 4], [4, 0, 0]], [[4, 0, 0], [4, 4, 4]]]) + dotsFig(v, [["B", [0, 0, 4], "B", -16, -4], ["A", [4, 4, 4], "A", 6, -6], ["C", [4, 0, 0], "C", 2, 18]]),
    spec: { mode: "cut", P3: [[0, 0, 4], [4, 0, 0], [4, 4, 4]], plane: [[0, 0, 4], [4, 0, 0], [4, 4, 4]], label: "잘린 쌓기나무" },
    answer: "16개",
    solution: ["층마다 위에서 본 모양에 평면이 지나가는 자리를 칠한다.", "위층부터 잘린 쌓기나무는 7개, 5개, 3개, 1개이므로 모두 7+5+3+1 = 16개이다."]
  });

  // p61: 가로 5 × 뒤로 5줄 × 4층, 어두운 쌓기나무 중 잘린 것. 원본에는 자르는 선이 없다.
  (function () {
    const Lc = [[1, 2], [2, 2], [2, 3], [2, 4], [3, 4], [4, 1], [4, 2], [4, 3], [4, 4]], front = Lc.map(([c, r]) => [c - 1, 4 - r]);
    const dark = new Set(front.map(q => q.join())), cut = front.filter(([x, z]) => 4 * x + 5 * z < 20 && 4 * (x + 1) + 5 * (z + 1) > 20);
    if (cut.length !== 3 || cut.length * 5 !== 15) throw new Error("확인학습 61번 계산 불일치");
    solidItem({
      key: "6-2s-u3-practice-61-original", id: "p61", left: 44, dims: [5, 5, 4], pr: { k: "iso", size: 28 }, panels: { cell: 20, perRow: 4, gapx: 16 },
      intro: "크기가 같은 두 가지 색의 정육면체 모양의 쌓기나무가 있다. 다음과 같이 쌓아 놓고 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 어두운 색 쌓기나무 중에서 잘린 면이 있는 쌓기나무는 모두 몇 개인가? (단, 한 면에 있는 어두운 색 쌓기나무는 반대편 끝까지 모두 어두운 색이다.)",
      label: "왼쪽 면 5칸, 오른쪽 면 5칸, 4층으로 쌓은 직육면체와 어두운 색 쌓기나무, 네 점 가, 나, 다, 라",
      figure: v => {
        const L = (tag, p, lx, ly) => text(v(...p)[0] + lx, v(...p)[1] + ly, tag, 23);
        return boxFig(v, [5, 5, 4], { dFront: (x, z) => dark.has([x, z].join()), dTop: x => x === 3 })
          + L("가", [0, 5, 4], 0, -9) + L("나", [0, 0, 4], -17, 4) + L("다", [5, 0, 0], 0, 24) + L("라", [5, 5, 0], 18, 10);
      },
      spec: { mode: "cutdark", holes: { front }, P3: [[0, 5, 4], [0, 0, 4], [5, 0, 0]], plane: [[0, 5, 4], [0, 0, 4], [5, 0, 0], [5, 5, 0]], label: "어두운 것 중 잘린 쌓기나무" },
      answer: "15개",
      solution: ["어두운 색 쌓기나무는 왼쪽 면의 어두운 칸에서 반대편 끝까지 모두 어두운 색이다.", "자르는 면은 뒤로 놓인 5줄에서 모양이 모두 같다. 한 줄마다 잘린 어두운 색 쌓기나무는 3개이다.", "줄이 5개이므로 어두운 색 쌓기나무 중 잘린 것은 3×5 = 15개이다."]
    });
  })();

  // p62: 5×5×5, 한 칸 10cm, 구멍을 뚫고 남은 입체도형의 부피
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { front: one([[1, 4], [2, 4], [2, 3], [2, 2], [4, 4], [4, 3], [4, 2], [5, 3]]), top: one([[4, 4], [5, 4], [4, 3], [4, 2], [1, 4], [1, 3], [1, 2]]), right: one([[1, 5], [1, 4], [1, 3], [1, 2], [2, 2], [4, 5], [4, 4], [4, 3], [5, 4]]) };
    solidItem({
      key: "6-2s-u3-practice-62-original", id: "p62", dims: [5, 5, 5], pr: { k: "cab", s: 30, dx: 18, dy: 14 }, panels: { cell: 14, perRow: 5, gapx: 10 },
      intro: "다음 그림의 입체도형은 한 모서리의 길이가 50cm인 정육면체이고, 각각의 면에는 그림과 같이 각 모서리를 10cm마다 5등분하였다. 색칠한 부분을 화살표 방향으로 각각 반대측까지 구멍을 뚫어 놓았을 때, 남아 있는 입체도형의 부피는 몇 cm³인가?",
      label: "한 모서리 50cm 정육면체의 앞면·윗면·오른쪽 면에 색칠한 칸",
      figure: v => {
        const arrow = (p, q) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), hd = 7, l = [q[0] - hd * Math.cos(a - 0.45), q[1] - hd * Math.sin(a - 0.45)], r = [q[0] - hd * Math.cos(a + 0.45), q[1] - hd * Math.sin(a + 0.45)]; return `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}M${l[0].toFixed(1)} ${l[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}L${r[0].toFixed(1)} ${r[1].toFixed(1)}" stroke="${INK}" stroke-width="2" fill="none"/>`; };
        const t = v(2.5, 5, 5), r = v(5, 2.5, 2.5), f = v(2.5, 0, 0);
        return boxFig(v, [5, 5, 5], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }) + arrow([t[0], t[1] - 30], [t[0], t[1] - 6]) + arrow([r[0] + 44, r[1]], [r[0] + 14, r[1]]) + arrow([f[0], f[1] + 30], [f[0], f[1] + 8]);
      },
      spec: { mode: "hole", holes, label: "뚫린 정육면체", after: { kind: "volume", total: 125 } },
      answer: "43000cm³",
      solution: ["한 칸은 한 모서리가 10cm인 정육면체이므로 부피가 1000cm³이고, 모두 5×5×5 = 125칸이다.", "층마다 위에서 본 모양에서 구멍이 지나가는 자리를 표시하고 뚫린 칸을 센다. 뚫린 칸은 모두 82칸이다.", "남은 칸은 125−82 = 43칸이므로 남아 있는 입체도형의 부피는 43×1000 = 43000cm³이다."]
    });
  })();

  // p63: 5×5×5, 검은색 쌓기나무의 수
  (function () {
    const X5 = [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]];
    solidItem({
      key: "6-2s-u3-practice-63-original", id: "p63", dims: [5, 5, 5], pr: { k: "cab", s: 30, dx: 18, dy: 14 }, panels: { cell: 14, perRow: 5, gapx: 10 },
      intro: "다음 그림과 같이 쌓기나무 125개로 큰 정육면체를 만들었다. 겉면에 검은색 쌓기나무가 있는 줄의 쌓기나무는 반대편 끝까지 모두 검은색이다. 125개의 쌓기나무 중 검은색 쌓기나무는 모두 몇 개인가?",
      label: "한 모서리에 5개씩 쌓은 정육면체와 앞면·윗면·오른쪽 면의 검은색 쌓기나무",
      figure: v => boxFig(v, [5, 5, 5], { dFront: inList(X5), dRight: inList(X5), dTop: inList(X5) }),
      spec: { mode: "dark", holes: { front: X5, right: X5, top: X5 }, label: "검은 쌓기나무" },
      answer: "57개",
      solution: ["검은색 줄은 앞에서 뒤로, 위에서 아래로, 왼쪽에서 오른쪽으로 지나간다. 층마다 위에서 본 모양에서 검은색 쌓기나무의 자리를 표시하고 센다.", "위층부터 검은색 쌓기나무는 5개, 17개, 13개, 17개, 5개이므로 모두 57개이다."]
    });
  })();

  // p64: 5×3×4
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { front: one([[3, 3], [3, 2], [4, 2]]), top: one([[2, 2], [3, 2], [4, 2]]), right: one([[2, 3]]) };
    solidItem({
      key: "6-2s-u3-practice-64-original", id: "p64", dims: [5, 3, 4], pr: { k: "cab", s: 34, dx: 20, dy: 16 }, panels: { cell: 18, perRow: 4, gapx: 12 },
      intro: "쌓기나무로 만든 다음 직육면체에서 색칠된 쌓기나무를 반대쪽까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?",
      label: "가로 5개, 세로 3개, 높이 4개로 쌓은 직육면체와 색칠된 쌓기나무",
      figure: v => boxFig(v, [5, 3, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "덜어 낸 쌓기나무", after: { kind: "remain", total: 60 } },
      answer: "40개",
      solution: ["쌓기나무는 가로 5개, 세로 3개, 높이 4개이므로 모두 5×3×4 = 60개이다.", "층마다 위에서 본 모양에서 색칠한 줄이 지나가는 자리를 표시하고 덜어 낸 쌓기나무를 센다. 덜어 낸 쌓기나무는 모두 20개이다.", "남아 있는 쌓기나무는 60−20 = 40개이다."]
    });
  })();

  // p66: 4×4×4, 구멍이 뚫린 쌓기나무
  (function () {
    const one = l => l.map(([a, b]) => [a - 1, b - 1]);
    const holes = { top: one([[3, 4], [2, 3], [3, 2]]), front: one([[1, 3], [3, 2], [2, 1]]), right: one([[2, 4], [1, 3], [3, 2], [4, 1]]) };
    solidItem({
      key: "6-2s-u3-practice-66-original", id: "p66", dims: [4, 4, 4], pr: { k: "cab", s: 34, dx: 20, dy: 16 }, panels: { cell: 18, perRow: 4, gapx: 14 },
      intro: "쌓기나무 64개를 사용하여 다음과 같이 정육면체 모양을 만들었다. 색칠된 10개의 면에서 반대쪽 면 끝까지 구멍을 뚫는다면 구멍이 뚫린 쌓기나무는 모두 몇 개인지 구하여라.",
      label: "한 모서리에 4개씩 쌓은 정육면체와 색칠된 10개의 면",
      figure: v => boxFig(v, [4, 4, 4], { dFront: inList(holes.front), dRight: inList(holes.right), dTop: inList(holes.top) }),
      spec: { mode: "hole", holes, label: "구멍이 뚫린 쌓기나무" },
      answer: "31개",
      solution: ["층마다 위에서 본 모양에서 구멍이 지나가는 자리를 표시하고 센다.", "위층부터 구멍이 뚫린 쌓기나무는 6개, 10개, 7개, 8개이므로 모두 6+10+7+8 = 31개이다."]
    });
  })();

  // p67: 5×5×5 체스판 무늬
  solidItem({
    key: "6-2s-u3-practice-67-original", id: "p67", dims: [5, 5, 5], pr: { k: "iso", size: 26 }, panels: { cell: 14, perRow: 5, gapx: 10 },
    intro: "작은 정육면체 모양의 쌓기나무 125개를 쌓아서 큰 정육면체를 만들었다. 두 가지 색의 쌓기나무를 다음과 같이 번갈아 가며 쌓았을 때, 125개의 쌓기나무 중에서 어두운 색 쌓기나무가 아닌 것은 모두 몇 개인가?",
    label: "두 가지 색의 쌓기나무를 번갈아 쌓은 5×5×5 정육면체",
    figure: v => boxFig(v, [5, 5, 5], { dTop: (x, y) => (x + y + 4) % 2 === 1, dRight: (y, z) => (4 + y + z) % 2 === 1, dFront: (x, z) => (x + z) % 2 === 1 }),
    spec: { mode: "check", label: "밝은 색 쌓기나무" },
    answer: "63개",
    solution: ["모서리의 쌓기나무는 밝은 색이고, 밝은 색과 어두운 색이 번갈아 놓인다. 층마다 밝은 색 쌓기나무를 센다.", "아래층부터 13개, 12개, 13개, 12개, 13개이므로 어두운 색이 아닌 쌓기나무는 모두 13+12+13+12+13 = 63개이다."]
  });

  /* ================= 4차 3회: 쌓기나무 1개 더 쌓기, 유리 상자, 최소 개수, 맞닿은 쌓기나무 ================= */
  const rot90 = m => m[0].map((_, c) => m.map(r => r[c]).reverse());
  const trimM = m => {
    const rs = m.map((r, i) => (r.some(v => v) ? i : -1)).filter(i => i >= 0), cs = m[0].map((_, j) => (m.some(r => r[j]) ? j : -1)).filter(j => j >= 0);
    return rs.length ? m.slice(rs[0], rs[rs.length - 1] + 1).map(r => r.slice(cs[0], cs[cs.length - 1] + 1)) : [[0]];
  };
  const shapeKey = m => { let t = trimM(m), best = null; for (let i = 0; i < 4; i += 1) { const k = JSON.stringify(t); if (best === null || k < best) best = k; t = rot90(t); } return best; };
  const extClasses = h => {
    const R = h.length, C = h[0].length, g = Array.from({ length: R + 2 }, (_, r) => Array.from({ length: C + 2 }, (_, c) => (h[r - 1] && h[r - 1][c - 1]) || 0)), cl = {};
    for (let r = 0; r < R + 2; r += 1) for (let c = 0; c < C + 2; c += 1) {
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => (g[r + a] && g[r + a][c + b] || 0) >= 1);
      if (g[r][c] >= 1 || nb) { const m = g.map(x => x.slice()); m[r][c] += 1; const k = shapeKey(m); (cl[k] = cl[k] || []).push([r, c]); }
    }
    return cl;
  };
  function extItem(key, id, intro, label, h, size, want, answer, solution) {
    if (Object.keys(extClasses(h)).length !== want) throw new Error(`${id} 새 모양 수 불일치`);
    const R = h.length, C = h[0].length, d = isoDims(h, size), cell = 28, bottom = 24 + d.ht, iso = isoStack(h, size, 24, 24, id);
    const px = 24 + d.w + 60, py = 30, pr = R + 2, pc = C + 2;
    let ghost = "";
    for (let r = 0; r < pr; r += 1) for (let c = 0; c < pc; c += 1) ghost += `<rect data-g="plan" data-r="${r}" data-c="${c}" x="${px + c * cell}" y="${py + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="none"/>`;
    const W = Math.ceil(px + pc * cell + 20), H = Math.ceil(Math.max(d.ht + 48, py + pr * cell + 20));
    entries[key] = {
      prompt: P(intro) + svg(`0 0 ${W} ${H}`, label, iso.svg + ghost + `<g data-ext='${JSON.stringify({ h })}'></g>`, Math.min(W, 640), id),
      answer, solution: solution.map(P).join(""), contract: "single-value"
    };
  }
  extItem("6-2s-u3-e4-example-2", "t35", "오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 본다.)",
    "쌓기나무 3개를 한 줄로 붙여 쌓은 모양", [[1, 1, 1]], 34, 6, "6가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "한 줄의 끝에 이어 붙이면 1가지, 옆에 붙이면 ㄱ자 모양 2가지와 ㅗ자 모양 1가지, 위에 얹으면 끝에 얹는 것 1가지와 가운데에 얹는 것 1가지이다. 모두 6가지이다."]);
  extItem("6-2s-u3-e4-mission-5", "t42", "다음 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "쌓기나무 4개를 ㅗ자로 쌓은 모양", [[0, 1, 0], [1, 1, 1]], 34, 12, "12가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "바닥 옆에 붙이는 모양은 8가지, 쌓기나무 위에 얹는 모양은 4가지이므로 모두 12가지이다."]);
  extItem("6-2s-u3-practice-58-original", "p58", "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "쌓기나무 5개를 쌓아 만든 모양", [[2, 1], [1, 1]], 36, 11, "11가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "만들 수 있는 새로운 모양은 모두 11가지이다."]);
  extItem("6-2s-u3-practice-59-original", "p59", "오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "쌓기나무 4개를 ㄱ자로 쌓은 모양", [[1, 0, 0], [1, 1, 1]], 34, 13, "13가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "만들 수 있는 서로 다른 모양은 모두 13가지이다."]);
  extItem("6-2s-u3-practice-60-original", "p60", "쌓기나무 5개를 쌓아서 다음과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌려서 같은 모양은 한 가지로 센다.)",
    "바닥에 3개를 한 줄로 놓고 왼쪽 끝 앞에 1개, 가운데 위에 1개를 더 쌓은 쌓기나무 5개 모양", [[1, 2, 1], [1, 0, 0]], 34, 13, "13가지",
    ["쌓기나무 1개를 바닥 옆에 붙이거나 쌓기나무 위에 얹을 수 있다. 바닥에서 돌려서 같아지는 모양은 한 가지로 센다.", "바닥 옆에 붙이는 모양은 9가지, 쌓기나무 위에 얹는 모양은 4가지이므로 모두 9+4 = 13가지이다."]);

  // p31: 위·앞·옆에서 본 모양에서 필요한 쌓기나무의 최소 개수
  (function () {
    const topC = [[0, 2], [1, 2], [2, 0], [2, 1], [2, 2]], front = [2, 1, 3], side = [2, 3, 1]; // side: 앞쪽 줄부터
    let best = Infinity;
    const vals = topC.map(() => [1, 2, 3]), combos = vals.reduce((a, v) => a.flatMap(x => v.map(y => [...x, y])), [[]]);
    combos.forEach(cv => {
      const h = Array.from({ length: 3 }, () => [0, 0, 0]); topC.forEach(([r, c], i) => { h[r][c] = cv[i]; });
      if (frontView(h).join() === front.join() && sideView(h).join() === side.join()) best = Math.min(best, cv.reduce((a, b) => a + b, 0));
    });
    if (best !== 8) throw new Error("확인학습 31번 계산 불일치");
    const cell = 30, gx = [30, 190, 350], y0 = 30;
    const view = (name, x, fills) => roundBox(x - 14, y0 - 14, 3 * cell + 28, 3 * cell + 28) + grid(name, x, y0, 3, 3, cell, fills);
    const frontFills = front.flatMap((hgt, c) => Array.from({ length: hgt }, (_, k) => [2 - k, c])), sideFills = side.flatMap((hgt, c) => Array.from({ length: hgt }, (_, k) => [2 - k, c]));
    const body = view("top", gx[0], topC) + view("front", gx[1], frontFills) + view("side", gx[2], sideFills)
      + text(gx[0] + 45, y0 + 3 * cell + 40, "위", 15) + text(gx[1] + 45, y0 + 3 * cell + 40, "앞", 15) + text(gx[2] + 45, y0 + 3 * cell + 40, "옆", 15);
    entries["6-2s-u3-practice-31-original"] = {
      prompt: P("위, 앞, 오른쪽 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓기나무를 쌓으려고 한다. 필요한 쌓기나무는 최소한 몇 개인가?")
        + svg("0 0 480 190", "위, 앞, 오른쪽 옆에서 본 모양", body, 480, "p31"),
      answer: "8개",
      solution: P("위에서 본 모양은 5칸이므로 칸마다 쌓기나무가 적어도 1개씩 있다.")
        + P("앞에서 본 높이는 왼쪽부터 2칸, 1칸, 3칸이고 오른쪽 옆에서 본 높이는 앞쪽 줄부터 2칸, 3칸, 1칸이다.")
        + P("왼쪽 줄 앞칸에 2개, 오른쪽 줄의 가운데 칸에 3개를 쌓고 나머지 칸은 1개씩 쌓으면 모양이 모두 맞는다. 필요한 쌓기나무는 최소 2+1+1+3+1 = 8개이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 유리 상자: t37(3×3×4), p68(3×2×3). 두 방향에서 본 모양으로 어두운 상자를 정하고 다른 방향의 모양을 그린다.
  function glassItem(cfg) {
    const { key, id, intro, label, dims, size, boxes, answer, solution, letters, topLabel, frontLabel, ansLabel, grids } = cfg, [X, Y, Z] = dims;
    const m = makePr({ k: "iso", size }, dims, 30, 24), v = prFn(m.arr), cell = 24;
    const L = (tag, p, lx, ly) => text(v(...p)[0] + lx, v(...p)[1] + ly, tag, 15);
    const fig = boxFig(v, dims)
      + L("A", [0, Y, Z], -2, -8) + L("B", [0, 0, Z], -14, 0) + L("C", [X, 0, Z], 12, -6) + L("D", [X, Y, Z], 12, 2)
      + L("E", [0, 0, 0], -14, 14) + L("F", [X, 0, 0], 0, 20) + L("G", [X, Y, 0], 12, 14);
    const gx = Math.ceil(30 + m.w + 70), gy = 40, gap = 56;
    const tx = gx, fx = gx + X * cell + gap, ax = fx + X * cell + gap;
    const topDark = [...new Set(boxes.map(([x, d]) => `${Y - 1 - d},${x}`))].map(s => s.split(",").map(Number)); // 위에서 본 모양: 행 = 뒤→앞
    const frontDark = [...new Set(boxes.map(([x, , r]) => `${r},${x}`))].map(s => s.split(",").map(Number));
    const body = fig
      + grid("top", tx, gy, X, Y, cell, topDark) + text(tx + X * cell / 2, gy - 10, topLabel, 14) + text(tx - 10, gy + 14, "A", 13) + text(tx + X * cell + 10, gy + 14, "D", 13) + text(tx - 10, gy + Y * cell + 6, "B", 13) + text(tx + X * cell + 10, gy + Y * cell + 6, "C", 13)
      + grid("front", fx, gy, X, Z, cell, frontDark) + text(fx + X * cell / 2, gy - 10, frontLabel, 14) + text(fx - 10, gy + 14, "B", 13) + text(fx + X * cell + 10, gy + 14, "C", 13) + text(fx - 10, gy + Z * cell + 6, "E", 13) + text(fx + X * cell + 10, gy + Z * cell + 6, "F", 13)
      + roundBox(ax - 12, gy - 12, Y * cell + 24, Z * cell + 24) + grid("ans", ax, gy, Y, Z, cell, []) + text(ax + Y * cell / 2, gy + Z * cell + 28, ansLabel, 14);
    const H = Math.ceil(Math.max(m.h + 70, gy + Z * cell + 44)), W = Math.ceil(ax + Y * cell + 24);
    const ansBody = body + [...new Set(boxes.map(([x, d, r]) => `${r},${d}`))].map(s => { const [r, c] = s.split(",").map(Number); return `<rect x="${ax + c * cell}" y="${gy + r * cell}" width="${cell}" height="${cell}" fill="#bdbdbd" stroke="${INK}" stroke-width="1.6"/>`; }).join("");
    entries[key] = {
      prompt: P(intro) + svg(`0 0 ${W} ${H}`, label, body + `<g data-spec='${JSON.stringify({ mode: "glass", dims, boxes, top: "top", front: "front", ans: "ans", X, Y, Z })}'></g>`, Math.min(W, 640), id),
      answer, answerVisual: svg(`0 0 ${W} ${H}`, ansLabel, ansBody, Math.min(W, 640)), solution: solution.map(P).join(""), contract: "diagram"
    };
  }
  // boxes: [x(왼→오), 앞에서 몇 칸 뒤(0=앞), 위에서 몇째 층(0=맨 위)]
  glassItem({
    key: "6-2s-u3-e4-example-4", id: "t37", dims: [3, 3, 4], size: 26, topLabel: "위", frontLabel: "앞", ansLabel: "CFGD의 정면",
    boxes: [[0, 2, 1], [0, 2, 3], [1, 1, 0], [1, 1, 2], [2, 0, 0], [2, 0, 3]],
    intro: "정육면체 모양의 36개의 투명한 유리 상자로 오른쪽 그림과 같이 직육면체를 만들었다. 이 중에서 몇 개의 유리 상자를 빼내고 같은 크기의 어두운 색 상자로 바꾸어 넣었다. 직육면체를 두 방향에서 보았을 때의 모양이 다음과 같을 때, 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.",
    label: "36개의 투명한 유리 상자로 만든 직육면체, 위에서 본 모양, 앞에서 본 모양과 그릴 빈 모눈",
    answer: "어두운 칸 6개 (정답 그림 참고)",
    solution: ["위에서 본 모양은 어두운 상자가 대각선으로 3줄 있고, 앞에서 본 모양은 어두운 칸이 1층 가운데·오른쪽, 2층 왼쪽, 3층 가운데, 4층 양쪽 끝이다.", "왼쪽 줄에는 어두운 상자가 뒤쪽에, 가운데 줄에는 가운데에, 오른쪽 줄에는 앞쪽에 있으므로 어두운 상자의 위치가 하나로 정해진다.", "CFGD의 정면에서 보면 왼쪽이 앞쪽이다. 위에서부터 1층은 앞쪽·가운데, 2층은 뒤쪽, 3층은 가운데, 4층은 앞쪽·뒤쪽이 어둡다."]
  });
  glassItem({
    key: "6-2s-u3-practice-68-original", id: "p68", dims: [3, 2, 3], size: 30, topLabel: "(가)", frontLabel: "(나)", ansLabel: "CFGD의 정면",
    boxes: [[0, 0, 0], [1, 1, 1], [1, 1, 2], [2, 1, 1]],
    intro: "크기가 같은 정육면체 모양의 투명한 유리상자 18개로 오른쪽 그림과 같이 직육면체를 만들었다. 이 중에서 적당히 몇 개의 유리상자를 빼내고 같은 크기의 검은색 상자로 바꾸어 넣었다. 이 직육면체 위에서 직사각형 ABCD를 내려다 보았을 때의 모양을 (가), 이 직육면체를 정사각형 BEFC의 정면에서 보았을 때의 모양을 (나)라고 하면 (가)와 (나)는 아래와 같다. 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때의 모양을 그려라.",
    label: "18개의 투명한 유리상자로 만든 직육면체, (가), (나)와 그릴 빈 모눈",
    answer: "검은 칸 3개 (정답 그림 참고)",
    solution: ["(가)에서 검은색 상자는 앞줄 첫째 칸과 뒷줄 둘째·셋째 칸에 있고, (나)에서 검은색 칸은 1층 첫째, 2층 둘째·셋째, 3층 둘째이다.", "첫째 줄의 검은색 상자는 앞쪽 맨 위에, 둘째·셋째 줄의 검은색 상자는 뒤쪽에 있어 위치가 하나로 정해진다.", "CFGD의 정면에서 보면 왼쪽이 앞쪽이다. 위에서부터 1행은 왼쪽, 2행은 오른쪽, 3행은 오른쪽 칸이 검은색이다."]
  });

  // p65: 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무의 수
  (function () {
    const colored = [[2, 0, 3], [0, 0, 0], [2, 2, 1], [2, 3, 0], [1, 3, 3], [0, 1, 3], [1, 1, 3]], dims = [3, 4, 4], key = c => c.join();
    const cset = new Set(colored.map(key)), adj = new Set();
    colored.forEach(([x, y, z]) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([a, b, c]) => { const q = [x + a, y + b, z + c]; if (q[0] >= 0 && q[0] < 3 && q[1] >= 0 && q[1] < 4 && q[2] >= 0 && q[2] < 4 && !cset.has(key(q))) adj.add(key(q)); }));
    if (adj.size !== 20) throw new Error("확인학습 65번 계산 불일치");
    solidItem({
      key: "6-2s-u3-practice-65-original", id: "p65", dims, pr: { k: "iso", size: 30 }, panels: { cell: 22, perRow: 4, gapx: 16 },
      intro: "쌓기나무를 쌓아 직육면체 모양을 만들었다. 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무는 모두 몇 개인가? (단, 색칠된 쌓기나무는 제외하고, 한 개의 쌓기나무는 한 번만 센다.)",
      label: "가로 3개, 세로 4개, 높이 4개로 쌓은 직육면체와 색칠된 쌓기나무 7개",
      figure: v => boxFig(v, dims, { dTop: (x, y) => cset.has(key([x, y, 3])), dFront: (x, z) => cset.has(key([x, 0, z])), dRight: (y, z) => cset.has(key([2, y, z])) }),
      spec: { mode: "adj", colored, label: "맞닿은 쌓기나무" },
      answer: "20개",
      solution: ["쌓기나무는 가로 3개, 세로 4개, 높이 4개이다. 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무를 층마다 위에서 본 모양에 표시하고 센다.", "위층부터 맞닿은 쌓기나무는 7개, 5개, 4개, 4개이므로 모두 7+5+4+4 = 20개이다. 색칠된 쌓기나무는 세지 않고, 한 개는 한 번만 센다."]
    });
  })();
// @@4CHA-END

  // ---- 2026-12-16 5차: 개념탐구 2(쌓기나무의 개수), 확인학습 7·14번 ----
  // 개념탐구 2: 보이는 쌓기나무(그림)와 뒤쪽에 가려져 보이지 않을 수 있는 칸. 높이 배열의 행은 뒤 → 앞, 열은 왼쪽 → 오른쪽.
  // 코드로 전수 확인: 5×5 자리에서 같은 그림이 보이는 모든 쌓기 방법의 개수는 11~18개(가려진 칸은 뒤쪽 6칸, 최대 7개 추가).
  const T12_BASE = [[0, 0, 0, 0], [0, 0, 2, 2], [0, 2, 3, 0], [0, 2, 0, 0]];
  const T12_CAP = [[1, 1, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0]];
  (function () {
    const sum = a => a.flat().reduce((x, y) => x + y, 0);
    const max = T12_BASE.map((row, r) => row.map((v, c) => v + T12_CAP[r][c]));
    if (sum(T12_BASE) !== 11 || sum(T12_CAP) !== 7 || sum(max) !== 18) throw new Error("개념탐구 2 계산 불일치");
    const iso = isoStack(T12_BASE, 34, 30, 24, "t12");
    const w = 640, hgt = 168;  // 그림 위쪽의 빈 격자 부분은 잘라내고, 오른쪽 빈 곳은 판서 그림 자리
    entries["6-2s-u3-e2-exploration"] = {
      prompt: P("오른쪽 쌓기나무 모양에서 뒤쪽에 쌓은 쌓기나무는 보이지 않을 수 있다. 사용된 쌓기나무의 개수가 될 수 있는 자연수를 모두 구하여라.")
        + svg(`0 78 ${w} ${hgt}`, "세 개의 기둥(가운데가 가장 높음)과 그 뒤 낮은 두 칸이 보이는 쌓기나무 모양", iso.svg, w, "t12"),
      answer: "11, 12, 13, 14, 15, 16, 17, 18",
      solution: P("그림에서 보이는 쌓기나무는 2+2+3+2+2 = 11개이다. 뒤쪽의 앞 기둥에 가려져 보이지 않는 자리에는 가려지는 만큼 더 쌓을 수 있고, 가장 많이 쌓으면 모두 7개를 더 쌓는다. 따라서 가장 적을 때는 11개, 가장 많을 때는 11+7 = 18개이고, 가려진 자리에 1개씩 늘려 가며 쌓으면 그 사이의 개수도 모두 가능하다. 사용된 쌓기나무의 개수가 될 수 있는 수는 11, 12, 13, 14, 15, 16, 17, 18이다."),
      contract: "finite-set"
    };
  })();

  // 확인학습 7번: 쌓기나무 6개 + ①②③ 자리에 1·2·1개 더 쌓은 모양을 앞에서 본 모양
  (function () {
    const h = [[3, 0, 0], [1, 0, 0], [2, 0, 0]];       // 처음 쌓은 6개(뒤 → 앞)
    const after = [[3, 2, 0], [1, 1, 1], [2, 0, 0]];   // ① 1개, ② 2개, ③ 1개를 더 쌓은 뒤
    const front = frontView(after);
    if (total(h) !== 6 || total(after) !== 10 || front.join() !== "3,2,1") throw new Error("확인학습 7번 계산 불일치");
    const size = 34, ox = 26, oy = 40, n = 5, cell = 30, gx = 330, gy = 40;
    const iso = isoStack(h, size, ox, oy, "p7");
    const R = 3, hh = Math.sqrt(3) * size / 2, d = size / 2, baseY = oy + R * d + 3 * size;
    const v = (x, y) => [ox + (x + y) * hh, baseY + (x - y) * d];
    const tile = (x, y, no) => {
      const pts = [v(x, y), v(x + 1, y), v(x + 1, y + 1), v(x, y + 1)].map(p => p.map(q => q.toFixed(1)).join(",")).join(" ");
      const [cx, cy] = v(x + .5, y + .5);
      return `<polygon points="${pts}" fill="#fff" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>` + text(cx.toFixed(1), (cy + 5).toFixed(1), no, 15);
    };
    const body = answered => iso.svg + tile(1, 1, "①") + tile(1, 2, "②") + tile(2, 1, "③")
      + text(26, 40 + iso.height + 8, "앞", 15) + text(ox + iso.width + 14, 40 + iso.height + 8, "옆", 15)
      + grid("front", gx, gy, n, n, cell, answered ? bottomFills(front, n) : []) + text(gx + n * cell / 2, gy - 10, "앞", 15);
    const vb = `0 0 ${gx + n * cell + 30} ${Math.ceil(40 + iso.height + 24)}`;
    entries["6-2s-u3-practice-7-original"] = {
      prompt: P("다음 그림은 쌓기나무 6개를 쌓아 만든 모양이다. 쌓기나무를 ①번 자리에 1개, ②번 자리에 2개, ③번 자리에 1개를 더 쌓았다. 쌓은 모양을 앞에서 본 모양을 그려 보아라.")
        + svg(vb, "쌓기나무 6개로 만든 모양, 바닥의 ①②③ 자리, 앞에서 본 모양을 그릴 빈 모눈", body(false), 640, "p7"),
      answer: "앞에서 본 모양은 왼쪽부터 3층·2층·1층 (정답 그림 참고)",
      answerVisual: svg(vb, "앞에서 본 모양: 왼쪽부터 3층, 2층, 1층", body(true), 640),
      solution: P("처음 쌓은 6개에 ①번 자리 1개, ②번 자리 2개, ③번 자리 1개를 더 쌓으면 모두 10개이다. 앞에서 보면 세로줄마다 가장 높게 쌓인 쌓기나무만 보인다. 왼쪽 줄은 3층, 가운데 줄은 ②번 자리의 2층, 오른쪽 줄은 ③번 자리의 1층이므로 왼쪽부터 3층, 2층, 1층이다."),
      contract: "multi-view-drawing"
    };
  })();

  // 확인학습 14번: 위 2×2, 앞·옆이 모두 2칸×3층인 쌓기나무 모양이 몇 가지인가(돌려서 같은 것은 한 가지)
  (function () {
    const rot = m => [m[2], m[0], m[3], m[1]];
    const cfgs = [];
    for (const m of product([1, 2, 3], 4)) if (Math.max(m[0], m[1]) === 3 && Math.max(m[2], m[3]) === 3 && Math.max(m[0], m[2]) === 3 && Math.max(m[1], m[3]) === 3) cfgs.push(m);
    const canon = m => { const all = []; let x = m; for (let k = 0; k < 4; k += 1) { all.push(x.join("")); x = rot(x); } return all.sort()[0]; };
    const classes = new Set(cfgs.map(canon));
    if (cfgs.length !== 17 || classes.size !== 6) throw new Error("확인학습 14번 계산 불일치");
    const cell = 44, topX = 20, topY = 36, fx = 190, sx = 330;
    // 본 모양 그림: 칸 선이 모두 실선인 직사각형(2칸 × 층 수)
    const solid = (name, x, y, cols, rows) => {
      let q = "";
      for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) q += `<rect data-g="${name}" data-r="${r}" data-c="${c}" x="${x + c * cell}" y="${y + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
      return q;
    };
    const body = solid("top14", topX, topY, 2, 2) + text(topX + cell, topY + 3 * cell + 20, "위", 15)
      + solid("front14", fx, topY, 2, 3) + text(fx + cell, topY + 3 * cell + 20, "앞", 15)
      + arrowLeft(sx - 14, topY + 1.5 * cell, 26)
      + solid("side14", sx, topY, 2, 3) + text(sx + cell, topY + 3 * cell + 20, "옆", 15);
    entries["6-2s-u3-practice-14-original"] = {
      prompt: P("쌓기나무를 차곡차곡 쌓은 입체를 위, 앞, 오른쪽 옆에서 본 모양이 각각 다음과 같다. 쌓기나무를 쌓은 모양이 다른 것은 모두 몇 가지인가? (단, 돌려 놓아 같은 것은 한 가지로 본다.)")
        + svg(`0 0 ${sx + 2 * cell + 20} ${topY + 3 * cell + 150}`, "위에서 본 2×2칸 모양, 앞에서 본 2칸 3층 모양, 오른쪽 옆에서 본 2칸 3층 모양", body, 560, "p14"),
      answer: "6가지",
      solution: P("앞에서 본 모양과 옆에서 본 모양이 모두 2칸 3층이므로 위에서 본 2×2칸에 쌓은 수는 1, 2, 3 중 하나이고 앞쪽 줄·뒤쪽 줄·왼쪽 줄·오른쪽 줄마다 3이 적어도 하나 있어야 한다. 이런 쌓는 방법은 17가지이다. 돌려서 같은 것끼리 묶으면 3이 대각선 두 곳일 때 나머지 두 칸이 1·1, 2·2, 1·2인 3가지, 3이 세 곳일 때 나머지 한 칸이 1 또는 2인 2가지, 네 칸이 모두 3인 1가지로 모두 6가지이다."),
      contract: "single-value"
    };
  })();

  function register() {
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    return api;
  }
  const api = { entries, register };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 3단원 확인학습 2차 재검수(Sonnet). 원문 PDF를 확대해 읽고 쌓기나무 개수·보이는 모양은 코드로 독립 계산했다.
// 지문·그림이 실력과 완전히 같은 문항만 심화·경시 답지를 근거로 썼다(확인학습 8번). 나머지 확인학습은 이 파일에서 다루지 않고 잠금을 유지한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U3 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const originalsApi = root.HSE_SILRYEOK_SONNET2_U3_ORIGINALS || (typeof require === "function" ? require("./source-6-2-silryeok-originals-sonnet2-u3.js") : null);
  if (!originalsApi) throw new Error("3단원 확인학습 2차 원문 파일을 먼저 불러와야 합니다.");
  const entries = originalsApi.entries;
  const reasonSelf = "2026-12-14 실력 원본을 확대해 지문·도식을 다시 읽고 독립 계산해, 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonKey = "2026-12-14 실력 원본을 확대해 읽고 독립 계산했으며, 지문·그림이 완전히 같은 경시판 필기와 책의 필기 모양이 모두 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonIso = "2026-12-14 실력 원본의 입체 그림을 확대해 쌓기나무 위치·층수·보이는 면을 다시 읽고 코드로 전수 계산했으며, 책의 필기 답(필기 모눈·표·계산)과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonDeep = "2026-12-14 실력 원본을 확대해 지문·그림을 다시 읽고 코드로 독립 계산했으며, 지문·그림이 같은 심화 교재 같은 문제의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonDeepDraw = "2026-12-14 실력 원본을 확대해 지문·그림을 다시 읽고 코드로 독립 계산했으며, 지문·그림이 같은 심화 교재 같은 문제의 그림 필기와 실력의 그림 필기가 모두 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonFig = "2026-12-14 실력 원본의 그림을 대비를 높여 다시 확대해 읽고, 지문 조건(같은 규칙·층 수)과 그림으로 쌓기나무 구조가 하나로 정해짐을 확인한 뒤 독립 계산해, 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonUser = "2026-12-15 사용자가 실력 원본을 직접 보고 그림의 구조와 쌓기나무 수치를 읽어 결정했습니다(사용자 원본 판독 확인). 인쇄된 그림만 다시 그리고 학생이 덧쓴 필기·표시는 뺐으며, 판독이 어려운 칸은 사용자 지시 수치를 따랐습니다. 지문 조건과 그림으로 코드가 독립 계산해 일치함을 확인했습니다. 공식 출판사 답안지는 미확인."
  const reasonRedraw = "답 없는 같은 교재의 인쇄 그림과 대조해 그림을 바로잡음";
  const rows = [
    ["6-2s-u3-practice-3-original", reasonSelf],
    ["6-2s-u3-practice-8-original", reasonKey],
    ["6-2s-u3-practice-29-original", reasonSelf],
    ["6-2s-u3-practice-9-original", reasonSelf],
    ["6-2s-u3-practice-10-original", reasonSelf],
    ["6-2s-u3-practice-11-original", reasonSelf],
    ["6-2s-u3-practice-12-original", reasonSelf],
    ["6-2s-u3-practice-16-original", reasonSelf],
    ["6-2s-u3-practice-20-original", reasonSelf],
    ["6-2s-u3-practice-21-original", reasonSelf],
    ["6-2s-u3-practice-22-original", reasonSelf],
    ["6-2s-u3-practice-48-original", reasonSelf],
    ["6-2s-u3-practice-49-original", reasonSelf],
    ["6-2s-u3-practice-50-original", reasonSelf],
    ["6-2s-u3-practice-36-original", reasonSelf],
    ["6-2s-u3-practice-37-original", reasonSelf],
    ["6-2s-u3-practice-1-original", reasonIso],
    ["6-2s-u3-practice-5-original", reasonIso],
    ["6-2s-u3-practice-15-original", reasonIso],
    ["6-2s-u3-practice-18-original", reasonIso],
    ["6-2s-u3-practice-43-original", reasonIso],
    ["6-2s-u3-practice-45-original", reasonIso],
    ["6-2s-u3-practice-46-original", reasonIso],
    ["6-2s-u3-practice-47-original", reasonIso],
    ["6-2s-u3-e1-exploration", reasonDeepDraw],
    ["6-2s-u3-e4-exploration", reasonDeep],
    ["6-2s-u3-e4-example-1", reasonDeep],
    ["6-2s-u3-e4-example-3", reasonDeep],
    ["6-2s-u3-practice-2-original", reasonSelf],
    ["6-2s-u3-practice-4-original", reasonSelf],
    ["6-2s-u3-practice-6-original", reasonSelf],
    ["6-2s-u3-practice-40-original", reasonSelf],
    ["6-2s-u3-practice-44-original", "2026-12-14 실력 원본의 계단 그림을 확대해 칸 수를 읽고 코드로 독립 계산했으며, 책의 최종 상자 답과 일치해 원문 고정으로 활성화했습니다(필기 중간 줄은 번져 읽기 어려워 최종 상자 답 기준). 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-e1-example-2", "2026-12-14 실력 원본을 확대해 위·앞에서 본 모양의 칸 수를 읽고 독립 계산했으며, 책의 옆 모양 필기는 한 칸 밀려 그려진 것으로 확인되어 독립 계산을 따라 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-practice-53-original", reasonFig],
    ["6-2s-u3-practice-54-original", reasonFig],
    ["6-2s-u3-practice-41-original", reasonFig],
    ["6-2s-u3-practice-30-original", reasonFig],
    ["6-2s-u3-practice-39-original", reasonFig],
    ["6-2s-u3-practice-13-original", reasonUser],
    ["6-2s-u3-practice-17-original", reasonUser],
    ["6-2s-u3-practice-19-original", reasonUser],
    ["6-2s-u3-practice-23-original", reasonUser],
    ["6-2s-u3-practice-24-original", reasonUser],
    ["6-2s-u3-practice-25-original", reasonUser],
    ["6-2s-u3-practice-26-original", reasonUser],
    ["6-2s-u3-practice-27-original", reasonUser],
    ["6-2s-u3-practice-28-original", reasonUser],
    ["6-2s-u3-practice-32-original", reasonUser],
    ["6-2s-u3-practice-33-original", reasonUser],
    ["6-2s-u3-practice-34-original", reasonUser],
    ["6-2s-u3-practice-35-original", reasonUser],
    ["6-2s-u3-practice-38-original", reasonUser],
    ["6-2s-u3-practice-42-original", reasonUser],
    ["6-2s-u3-practice-51-original", reasonUser],
    ["6-2s-u3-practice-52-original", reasonUser],
    // @@4CHA-ROWS
    ["6-2s-u3-e1-example-1", reasonUser],
    ["6-2s-u3-e1-example-4", reasonUser],
    ["6-2s-u3-e1-mission-1", reasonUser],
    ["6-2s-u3-e1-mission-2", reasonUser],
    ["6-2s-u3-e1-mission-6", reasonUser],
    ["6-2s-u3-e2-example-2", reasonUser],
    ["6-2s-u3-e2-mission-2", reasonUser],
    ["6-2s-u3-e2-mission-3", reasonUser],
    ["6-2s-u3-e2-mission-4", reasonUser],
    ["6-2s-u3-e2-mission-5", reasonRedraw],
    ["6-2s-u3-e3-exploration", reasonUser],
    ["6-2s-u3-e3-example-2", reasonRedraw],
    ["6-2s-u3-e3-mission-6", reasonUser],
    ["6-2s-u3-e4-mission-1", reasonUser],
    ["6-2s-u3-e4-mission-2", reasonUser],
    ["6-2s-u3-e4-mission-3", reasonUser],
    ["6-2s-u3-e4-mission-4", reasonUser],
    ["6-2s-u3-e4-mission-6", reasonUser],
    ["6-2s-u3-practice-55-original", reasonUser],
    ["6-2s-u3-practice-56-original", reasonUser],
    ["6-2s-u3-practice-57-original", reasonUser],
    ["6-2s-u3-practice-61-original", reasonRedraw],
    ["6-2s-u3-practice-62-original", reasonUser],
    ["6-2s-u3-practice-63-original", reasonUser],
    ["6-2s-u3-practice-64-original", reasonUser],
    ["6-2s-u3-practice-66-original", reasonUser],
    ["6-2s-u3-practice-67-original", reasonUser],
    ["6-2s-u3-e4-example-2", reasonUser],
    ["6-2s-u3-e4-mission-5", reasonUser],
    ["6-2s-u3-practice-58-original", reasonUser],
    ["6-2s-u3-practice-59-original", reasonUser],
    ["6-2s-u3-practice-60-original", reasonRedraw],
    ["6-2s-u3-practice-31-original", reasonUser],
    ["6-2s-u3-e4-example-4", reasonUser],
    ["6-2s-u3-practice-68-original", reasonUser],
    ["6-2s-u3-practice-65-original", reasonUser],
    // 2026-12-16 5차
    ["6-2s-u3-e2-exploration", "사용자 원본 판독 확인: 점무늬에 눌린 뒤쪽 칸의 구조와 필기와 다른 답을 사용자가 확인했습니다. 인쇄된 그림만 다시 그렸고(학생 필기 제외), 같은 그림이 보이는 모든 쌓기 방법을 코드로 전수 계산해 확인했습니다. 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-practice-7-original", "실력 원본의 입체 그림을 확대해 쌓기나무와 ①②③ 자리를 다시 읽고 코드로 독립 계산해, 책의 필기 그림과 일치해 원문 고정으로 활성화했습니다(그림 답은 판서로 그림). 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-practice-14-original", "사용자 원본 판독 확인: 위·앞·옆 모양의 구조와 필기와 다른 답을 사용자가 확인했습니다. 가능한 쌓기 방법을 코드로 전수 계산하고 돌려서 같은 것끼리 묶어 독립 계산으로 확인했습니다. 공식 출판사 답안지는 미확인."],
    // @@4CHA-ROWS-END
  ];
  const items = rows.map(([sourceItemId, reason]) => ({
    typeId: sourceItemId, sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true,
    handwriting: "match", contract: entries[sourceItemId].contract, reason
  }));
  const integrityPatch = {};

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 3단원 확인학습 2차 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`3단원 확인학습 2차 검수 유형 없음: ${review.sourceItemId}`);
      if (!type.reviewLocked) throw new Error(`3단원 확인학습 2차 검수 잠금 상태 오류: ${review.sourceItemId}`);
      const entry = entries[review.sourceItemId];
      root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
        prompt: entry.prompt, answer: entry.answer, solution: entry.solution,
        ...(entry.answerVisual ? { answerVisual: entry.answerVisual } : {}),
        resultContract: review.contract, sourceItemId: review.sourceItemId,
        sourceStructurePreserved: true, sourceExact: true,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true,
        publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
      };
      Object.assign(type, {
        copyCandidateTypeId: null, copyOfTypeId: null, copyRelation: null, candidateMatchesSource: false,
        fixedOriginalRegistered: true, fixedOriginalVerified: true, fixedOriginalOnly: true, sourceVerified: true,
        reviewLocked: false, reviewReason: review.reason, generationMode: "fixed-textbook-original",
        verifiedVariantCount: 1, verifiedVariantTarget: 1, resultContract: review.contract,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true, answerVisualRequired: false, answerVisualStatus: ""
      });
    }
    return api;
  }
  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 6단원 잠긴 문항 2차 검수(Sonnet). 확인학습과 남은 본책의 원문·그림을 경시 답지 PDF와 실력 PDF로 대조해 등록한다.
(function (root) {
  "use strict";
  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 320) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const T = (x, y, s, size = 14, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="#222" stroke="none">${s}</text>`;
  const S = (d, w = 2, extra = "") => `<path d="${d}" fill="none" stroke="#222" stroke-width="${w}" ${extra}/>`;
  const D = (d, w = 1.5) => S(d, w, 'stroke-dasharray="4 4"');
  const cyl = (cx, ty, rx, ry, h, fill = "#f2f2f2") =>
    `<path d="M${cx - rx} ${ty}V${ty + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${ty + h}V${ty}Z" fill="${fill}" stroke="#222" stroke-width="2"/>` +
    D(`M${cx - rx} ${ty + h}A${rx} ${ry} 0 0 1 ${cx + rx} ${ty + h}`) +
    `<ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="#fafafa" stroke="#222" stroke-width="2"/>`;
  const circ = (cx, cy, r, fill = "none", w = 2) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#222" stroke-width="${w}"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#222" stroke="none"/>`;

  /* 7번: 밑면의 둘레 18.84cm, 높이 5cm 전개도 */
  const net7 = svg("0 0 330 230", "원기둥의 전개도, 직사각형의 세로 5cm", `
    ${circ(100, 36, 28, "#8e8e8e")}
    <rect x="30" y="72" width="220" height="76" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
    ${D("M250 72Q272 110 250 148")}${T(260, 114, "5cm", 14)}
    ${circ(200, 190, 28, "#8e8e8e")}`, 330);

  /* 8번, 56번: 원기둥 (밑면 반지름 5cm, 높이) */
  const cylR = (hLabel, h) => svg("0 0 240 220", `밑면의 반지름 5cm 높이 ${hLabel}인 원기둥`, `${cyl(80, 40, 58, 17, h, "#9a9a9a")}
    ${S("M80 40L138 40", 1.6)}${dot(80, 40)}${T(146, 34, "5cm", 14)}
    ${D(`M146 44Q172 ${40 + h / 2} 146 ${40 + h}`)}${T(158, 40 + h / 2 + 6, hLabel, 14)}`, 240);
  const cyl10 = cylR("10cm", 120), cyl12 = cylR("12cm", 140);

  /* 9번: 전개도 4개를 쌓는다 */
  const net9 = svg("0 0 300 230", "원기둥의 전개도, 직사각형의 가로 12.56cm 세로 4cm", `
    ${circ(235, 34, 28, "#8e8e8e")}
    <rect x="20" y="70" width="230" height="56" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
    <rect x="86" y="88" width="98" height="20" fill="#d8d8d8" stroke="none"/>${T(135, 103, "12.56cm", 13, "middle")}
    ${D("M250 70Q272 98 250 126")}${T(256, 104, "4cm", 14)}
    ${circ(70, 170, 28, "#8e8e8e")}`, 300);

  /* 10번: 앞에서 본 둘레와 위에서 본 둘레 */
  const net10b = svg("0 0 320 230", "원기둥의 전개도, 위의 원의 반지름 5cm, 직사각형의 가로 31.4cm 세로 14cm", `
    ${circ(110, 40, 24, "#e8e8e8")}${S("M110 40L134 40", 1.5)}${dot(110, 40)}${T(142, 34, "5cm", 14)}
    <rect x="30" y="76" width="220" height="66" fill="#e8e8e8" stroke="#222" stroke-width="2"/>${T(140, 114, "31.4cm", 14, "middle")}
    ${D("M250 76Q276 109 250 142")}${T(258, 114, "14cm", 14)}
    ${circ(200, 186, 24, "#e8e8e8")}`, 320);

  /* 11번: 롤러 */
  const roller = svg("0 0 280 230", "원기둥 모양의 롤러, 밑면의 반지름 5cm 길이 20cm", `
    ${cyl(110, 50, 24, 8, 120, "#9a9a9a")}
    ${S("M134 56H150V186H116", 1.8)}${S("M150 120H196", 3)}<ellipse cx="202" cy="120" rx="8" ry="6" fill="#555" stroke="#222"/>
    ${S("M110 50L134 50", 1.6)}${dot(110, 50)}${T(140, 38, "5cm", 14)}
    ${D("M80 52Q50 110 80 170")}${T(14, 116, "20cm", 14)}`, 280);

  /* 12번: 통조림 4개 */
  const cans4 = svg("0 0 260 256", "밑면의 반지름이 6cm 높이가 10cm인 통조림 네 개를 2개씩 두 줄로 붙여 놓은 모양", `
    <path d="M20 58V224Q20 246 44 246H216Q240 246 240 224V58Z" fill="#6a6a6a" stroke="#222" stroke-width="2.8"/>
    <g fill="#d2d2d2" stroke="#222" stroke-width="2.8"><ellipse cx="74" cy="58" rx="54" ry="26"/><ellipse cx="186" cy="58" rx="54" ry="26"/><ellipse cx="74" cy="102" rx="54" ry="26"/><ellipse cx="186" cy="102" rx="54" ry="26"/></g>
    <g fill="#b4b4b4" stroke="#222" stroke-width="2"><ellipse cx="74" cy="58" rx="42" ry="18"/><ellipse cx="186" cy="58" rx="42" ry="18"/><ellipse cx="74" cy="102" rx="42" ry="18"/><ellipse cx="186" cy="102" rx="42" ry="18"/></g>`, 260);

  /* 16번: 철사 뼈대 */
  const wire6 = svg("0 0 260 220", "철사로 만든 원기둥 모양, 위아래 두 원과 여섯 개의 세로 철사", `
    <ellipse cx="130" cy="50" rx="100" ry="30" fill="none" stroke="#222" stroke-width="2"/>
    ${D("M30 170A100 30 0 0 0 230 170", 1.4).replace("A100 30 0 0 0", "A100 30 0 0 1")}
    ${S("M30 170A100 30 0 0 0 230 170")}
    ${S("M30 50V170M230 50V170M70 78V199M96 80V196M162 80V196M184 77V198")}`, 260);

  /* 21번: 원뿔 삼각형 ㄱㄴㄷ */
  const cone21 = svg("0 0 250 220", "원뿔과 점 ㄱ, ㄴ, ㄷ, 밑면에 4cm 표시", `
    <path d="M110 22L40 160A70 18 0 0 0 180 160Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    ${T(104, 16, "ㄱ", 14)}${T(18, 166, "ㄴ", 14)}${T(186, 166, "ㄷ", 14)}
    ${S("M70 190L56 176", 1.4)}${T(20, 206, "4cm", 14)}`, 250);

  /* 25번: 원뿔의 전개도 */
  const net25 = svg("0 0 260 200", "원뿔의 전개도, 부채꼴과 원", `
    <path d="M130 40L57.2 92.9A90 90 0 0 0 202.8 92.9Z" fill="#333" stroke="#222" stroke-width="2"/>
    ${circ(130, 157, 27, "#333")}`, 260);

  /* 27번: 원뿔을 평면 위에서 굴린다 */
  const rollCone = svg("0 0 260 210", "원뿔을 평면 위에서 점 ㅇ을 중심으로 굴리는 그림, 점 ㅇ을 중심으로 한 큰 원", `
    <circle cx="150" cy="105" r="88" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4 4"/>
    <path d="M150 105L66 84M150 105L66 126" fill="none" stroke="#222" stroke-width="1.8"/>
    <ellipse cx="66" cy="105" rx="9" ry="21" fill="#777" stroke="#222" stroke-width="1.8"/>
    ${dot(150, 105)}${T(158, 124, "ㅇ", 14)}`, 260);

  /* 41번: 구와 지름 위의 반지름 11cm */
  const sphere11 = svg("0 0 270 220", "구, 중심에서 겉면까지 11cm", `
    ${circ(110, 110, 90, "#d4d4d4")}${D("M20 110A90 24 0 0 0 200 110", 1.4)}${S("M20 110A90 24 0 0 1 200 110", 1.4)}
    ${S("M110 110H200", 1.8)}${dot(110, 110)}${T(206, 114, "11cm", 14)}`, 270);

  /* 43번: 구 */
  const sphere43 = svg("0 0 220 220", "구", `${circ(110, 110, 90, "#8a8a8a")}${D("M20 110A90 24 0 0 0 200 110", 1.4)}${S("M20 110A90 24 0 0 1 200 110", 1.4)}`, 220);

  /* 57번: 전개도 */
  const net57 = svg("0 0 300 250", "원기둥의 전개도, 직사각형의 가로 25.12cm 세로 9cm", `
    ${circ(150, 34, 28, "#555")}
    <rect x="20" y="70" width="230" height="64" fill="#555" stroke="#222" stroke-width="2"/>
    <rect x="76" y="90" width="118" height="22" fill="#d8d8d8" stroke="none"/>${T(135, 106, "25.12cm", 13, "middle")}
    ${D("M250 70Q274 102 250 134")}${T(256, 108, "9cm", 14)}
    ${circ(150, 170, 28, "#555")}`, 300);


  /* 확인학습 6번: 원기둥의 전개도 고르기 (다섯 가지 전개도) */
  const ng = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#9a9a9a" stroke="#222" stroke-width="2"/>`;
  const nr = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#777" stroke="#222" stroke-width="2"/>`;
  const nets6 = svg("0 -10 420 420", "원기둥의 전개도가 맞는지 고르는 다섯 가지 그림", `
    ${T(4, 22, "①", 16)}${nr(34, 38, 150, 48)}${ng(166, 17, 21)}${ng(52, 106, 20)}
    ${T(214, 22, "②", 16)}${nr(244, 38, 150, 56)}${ng(270, 18, 20)}${ng(372, 18, 20)}
    ${T(4, 152, "③", 16)}${ng(62, 168, 20)}${nr(34, 188, 150, 56)}${ng(62, 264, 20)}
    ${T(214, 152, "④", 16)}${ng(260, 173, 15)}${nr(244, 188, 150, 56)}${ng(372, 270, 26)}
    ${T(4, 300, "⑤", 16)}${ng(80, 318, 18)}<path d="M40 336H150L172 372H20Z" fill="#777" stroke="#222" stroke-width="2"/>${ng(150, 392, 18)}`, 420);

  /* 확인학습 23번: 원뿔 세 개를 겹쳐 놓고 앞에서 본 모양 */
  const cones23 = svg("0 0 300 200", "크기가 같은 원뿔 가, 나, 다를 겹쳐 놓고 앞에서 본 모양, 전체 길이 ㉠", `
    <g fill="#9a9a9a" fill-opacity="0.55" stroke="#222" stroke-width="2"><path d="M40 150L150 150L95 22Z"/><path d="M95 150L205 150L150 22Z"/><path d="M150 150L260 150L205 22Z"/></g>
    ${S("M40 150H260", 2.4)}${T(95, 14, "가", 15, "middle")}${T(150, 14, "나", 15, "middle")}${T(205, 14, "다", 15, "middle")}
    ${S("M40 172H128M172 172H260", 1.6)}${S("M40 166V178M260 166V178", 1.6)}<circle cx="150" cy="172" r="9" fill="#fff" stroke="#222" stroke-width="1.6"/>${T(150, 177, "㉠", 12, "middle")}`, 300);

  /* 확인학습 24번: 철사 뼈대 원뿔 */
  const wire24 = svg("0 0 260 220", "철사로 만든 원뿔 모양, 꼭짓점 ㄱ에서 밑면의 다섯 점까지 모선", `
    <ellipse cx="130" cy="160" rx="80" ry="24" fill="none" stroke="#222" stroke-width="2"/>
    ${S("M130 22L50 160M130 22L100 138M130 22L130 184M130 22L160 138M130 22L210 160", 2)}
    ${T(130, 14, "ㄱ", 14, "middle")}${T(32, 166, "ㄴ", 14)}${T(216, 166, "ㄹ", 14)}${T(130, 206, "ㄷ", 14, "middle")}${T(90, 158, "ㅂ", 13)}${T(150, 158, "ㅁ", 13)}`, 260);

  /* 확인학습 34번: 돌리기 전의 평면도형과 만들어진 입체도형 */
  const rot34 = svg("0 0 430 260", "왼쪽은 직선을 축으로 도는 평면도형, 오른쪽은 반구가 올라간 원기둥 모양의 입체도형, 반지름 2cm 높이 3cm", `
    <path d="M100 225H30V120A70 70 0 0 1 100 50Z" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${S("M100 18V240", 2)}<ellipse cx="100" cy="14" rx="13" ry="5" fill="none" stroke="#222" stroke-width="1.6"/>${S("M110 17l5-4M110 17l5 5", 1.6)}
    <path d="M168 142h28M190 134l8 8-8 8" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M220 120A70 70 0 0 1 360 120V225A70 18 0 0 1 220 225Z" fill="#cfcfcf" stroke="#222" stroke-width="2"/>
    <path d="M290 50A70 70 0 0 1 360 120V225A70 18 0 0 1 290 243Z" fill="#6f6f6f" stroke="none"/>
    <path d="M220 120A70 70 0 0 1 360 120V225A70 18 0 0 1 220 225Z" fill="none" stroke="#222" stroke-width="2"/>
    <path d="M220 120A70 18 0 0 0 360 120" fill="none" stroke="#222" stroke-width="1.6"/>${D("M220 225A70 18 0 0 1 360 225", 1.4)}
    ${S("M290 40V243", 1.8)}${S("M338 62L352 56", 1.4)}${T(354, 58, "2cm", 14)}
    ${D("M366 122Q384 172 366 224", 1.4)}${T(388, 178, "3cm", 14)}`, 430);

  /* 확인학습 37번: 평면도형 ㉮, ㉯를 돌려 만든 입체도형 */
  const solids37 = svg("0 0 540 230", "평면도형 ㉮는 밑변 6cm 높이 6cm인 직각삼각형, ㉯는 축에서 2cm 떨어진 사다리꼴로 각각 직선을 축으로 돌려 만든 입체도형", `
    ${T(10, 26, "㉮", 16)}${T(270, 26, "㉯", 16)}
    <path d="M110 30L20 160A90 22 0 0 0 200 160Z" fill="#ececec" stroke="#222" stroke-width="2"/>${D("M20 160A90 22 0 0 1 200 160", 1.4)}
    <path d="M110 30L20 160H110Z" fill="#444" stroke="#222" stroke-width="2"/>
    ${S("M110 8V196", 1.8)}<ellipse cx="110" cy="6" rx="12" ry="4" fill="none" stroke="#222" stroke-width="1.5"/>
    ${T(116, 104, "6cm", 13)}${T(50, 204, "6cm", 13)}
    <path d="M315 95L270 170A120 26 0 0 0 510 170L465 95Z" fill="#ececec" stroke="#222" stroke-width="2"/>
    <ellipse cx="390" cy="95" rx="75" ry="16" fill="#e0e0e0" stroke="#222" stroke-width="1.6"/>${D("M270 170A120 26 0 0 1 510 170", 1.4)}
    <path d="M345 95H360V170H270Z" fill="#444" stroke="#222" stroke-width="2"/>
    ${S("M390 62V206", 1.8)}<ellipse cx="390" cy="60" rx="12" ry="4" fill="none" stroke="#222" stroke-width="1.5"/>
    ${T(322, 74, "3cm", 12)}${T(366, 136, "5cm", 13)}${T(292, 206, "6cm", 12)}${T(358, 206, "2cm", 12)}`, 540);

  /* 확인학습 38번: 회전체(밑면이 큰 원뿔대) */
  const frustum38 = svg("0 0 380 230", "원뿔대 모양의 회전체, 위의 지름 10cm 아래의 지름 24cm 높이 10cm", `
    <defs><pattern id="u6h38" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#222" stroke-width="1"/></pattern></defs>
    <path d="M128 60L40 175A150 28 0 0 0 340 175L252 60Z" fill="#6c6c6c" stroke="#222" stroke-width="2"/>
    <ellipse cx="190" cy="60" rx="62" ry="12" fill="#bdbdbd" stroke="#222" stroke-width="1.6"/>
    <path d="M128 60H190V175H40Z" fill="url(#u6h38)" stroke="#222" stroke-width="1.6"/>
    ${D("M190 60V175", 1.6)}${D("M40 175A150 28 0 0 1 340 175", 1.4)}
    ${S("M200 56Q230 34 262 38", 1.4)}${T(266, 42, "10cm", 14)}${T(198, 122, "10cm", 13)}${T(128, 196, "24cm", 14)}`, 380);

  /* 확인학습 45번: 원뿔의 단면 그리기 */
  const cone45 = svg("0 0 440 230", "아래가 뾰족한 원뿔, 위의 지름 10cm 모선 13cm 높이 12cm와 단면을 그릴 빈 상자", `
    <path d="M55 60L110 196L165 60Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    <ellipse cx="110" cy="60" rx="55" ry="14" fill="#c4c4c4" stroke="#222" stroke-width="2"/>
    ${S("M110 24V214", 1.8)}${S("M116 30L136 26", 1.4)}${T(138, 26, "10cm", 14)}${T(20, 140, "13cm", 14)}${T(134, 172, "12cm", 14)}
    <path d="M200 120h26M218 112l8 8-8 8" fill="none" stroke="#222" stroke-width="2"/>
    <rect x="250" y="30" width="170" height="170" rx="14" fill="none" stroke="#222" stroke-width="2"/>`, 440);

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;

  /* ---- 3차 작업자: 확인학습 48~64, 68, 70번 그림 ---- */
  const f48 = svg("0 0 260 220", "윗면의 반지름 3cm 아랫면의 반지름 5cm 높이 8cm인 원뿔대", `
    <path d="M70 40L44 170A66 17 0 0 0 176 170L150 40Z" fill="#cfcfcf" stroke="#222" stroke-width="2"/>
    ${D("M44 170A66 17 0 0 1 176 170")}
    <ellipse cx="110" cy="40" rx="40" ry="11" fill="#e6e6e6" stroke="#222" stroke-width="2"/>
    ${S("M110 40H150", 1.6)}${dot(110, 40)}${S("M152 34Q166 30 174 34", 1.4)}${T(178, 38, "3cm", 14)}
    ${D("M110 40V170")}${T(116, 112, "8cm", 14)}
    ${S("M170 180Q180 190 190 190", 1.4)}${T(194, 194, "5cm", 14)}`, 260);

  const f49 = svg("0 0 270 250", "밑면의 반지름 8cm 높이 9cm인 원기둥과 회전축 왼쪽의 직사각형", `
    <path d="M40 50V180A90 22 0 0 0 220 180V50Z" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${D("M40 180A90 22 0 0 1 220 180")}
    <ellipse cx="130" cy="50" rx="90" ry="22" fill="#fafafa" stroke="#222" stroke-width="2"/>
    <rect x="40" y="50" width="90" height="130" fill="#555" stroke="#222" stroke-width="1.8"/>
    ${S("M130 22V214", 1.8)}${T(2, 120, "9cm", 14)}${T(66, 236, "8cm", 14)}`, 270);

  const f51 = svg("0 0 240 240", "직각삼각형 ㄱㄴㄷ, 변 ㄱㄴ 13cm 변 ㄱㄷ 12cm 변 ㄴㄷ 5cm", `
    <path d="M150 24L90 200H150Z" fill="#bdbdbd" stroke="#222" stroke-width="2"/>
    ${S("M150 186H138V200", 1.4)}
    ${T(140, 16, "ㄱ", 14)}${T(66, 208, "ㄴ", 14)}${T(156, 214, "ㄷ", 14)}
    ${T(78, 100, "13cm", 14)}${T(158, 118, "12cm", 14)}${T(98, 224, "5cm", 14)}`, 240);

  const f55 = svg("0 0 260 230", "밑면의 반지름 6cm인 원뿔을 높이 5cm인 곳에서 밑면과 평행하게 자르는 그림", `
    <path d="M120 18L40 190A80 20 0 0 0 200 190Z" fill="#c4c4c4" stroke="#222" stroke-width="2"/>
    ${D("M40 190A80 20 0 0 1 200 190")}
    ${S("M20 104H220", 1.8)}${D("M120 18V190")}
    ${T(126, 64, "5cm", 14)}${T(126, 154, "5cm", 14)}
    ${S("M120 190H200", 1.6)}${dot(120, 190)}${T(152, 226, "6cm", 14)}`, 260);

  const cylG = (rLabel, hLabel, h, w = 240) => svg("0 0 240 220", `밑면의 반지름 ${rLabel} 높이 ${hLabel}인 원기둥`, `${cyl(80, 40, 58, 17, h, "#cfcfcf")}
    ${S("M80 40L138 40", 1.6)}${dot(80, 40)}${T(146, 34, rLabel, 14)}
    ${D(`M146 44Q172 ${40 + h / 2} 146 ${40 + h}`)}${T(158, 40 + h / 2 + 6, hLabel, 14)}`, w);
  const f58 = cylG("10cm", "20cm", 140);

  const f60 = svg("0 0 300 230", "원기둥을 반으로 잘라 만든 입체도형, 반원의 지름 30cm 길이 60cm", `
    <path d="M90 200L200 105A50 50 0 0 0 250 55L140 150A50 50 0 0 1 90 200Z" fill="#bdbdbd" stroke="#222" stroke-width="2"/>
    <path d="M40 150H140L250 55H150Z" fill="#ececec" stroke="#222" stroke-width="2"/>
    <path d="M40 150H140A50 50 0 0 1 40 150Z" fill="#d6d6d6" stroke="#222" stroke-width="2"/>
    ${T(64, 172, "30cm", 14)}${T(52, 96, "60cm", 14)}`, 300);

  const f61 = svg("0 0 280 230", "원기둥, 밑면의 지름 12cm, 높이를 나타내는 빈 칸 □", `
    ${cyl(100, 50, 60, 18, 130, "#cfcfcf")}
    ${S("M40 50H160", 1.4)}${dot(100, 50)}${S("M120 30Q138 18 154 22", 1.4)}${T(158, 26, "12cm", 14)}
    ${D("M166 56Q190 120 166 184")}<rect x="190" y="106" width="24" height="24" fill="#fff" stroke="#222" stroke-width="1.8"/>${T(220, 124, "cm", 14)}`, 280);

  const f63 = svg("0 0 260 240", "가운데에 구멍이 뚫린 원기둥, 구멍의 반지름 2cm 바깥 반지름 8cm 높이 12cm", `
    ${cyl(110, 40, 70, 20, 130, "#d0d0d0")}
    <ellipse cx="110" cy="40" rx="17.5" ry="5" fill="#777" stroke="#222" stroke-width="1.6"/>
    ${D("M92.5 40V170")}${D("M127.5 40V170")}${D("M92.5 170A17.5 5 0 0 0 127.5 170", 1.3)}
    ${S("M110 40H127.5", 1.6)}${dot(110, 40)}${S("M122 36Q130 22 140 20", 1.3)}${T(144, 22, "2cm", 14)}
    ${S("M110 170H180", 1.6)}${dot(110, 170)}${T(138, 200, "8cm", 14)}
    ${D("M186 46Q214 105 186 164")}${T(206, 110, "12cm", 14)}`, 260);

  const f64 = svg("0 0 220 230", "밑면의 반지름 3cm인 원기둥", `
    ${cyl(70, 40, 30, 9, 150, "#d4d4d4")}
    ${S("M70 40H100", 1.6)}${dot(70, 40)}${S("M102 36Q112 28 122 30", 1.3)}${T(126, 34, "3cm", 14)}`, 220);

  const f68 = svg("0 0 400 250", "원기둥 가는 반지름 10cm 높이 30cm, 원기둥 나는 반지름 20cm 높이 20cm", `
    ${cyl(70, 50, 30, 9, 90, "#cfcfcf")}${S("M70 50H100", 1.6)}${dot(70, 50)}${T(104, 46, "10cm", 13)}
    ${D("M104 56Q120 95 104 138")}${T(118, 100, "30cm", 13)}${T(60, 176, "(가)", 14)}
    ${cyl(270, 80, 60, 14, 60, "#cfcfcf")}${S("M270 80H330", 1.6)}${dot(270, 80)}${T(300, 58, "20cm", 13)}
    ${D("M332 86Q348 112 332 140")}${T(350, 118, "20cm", 13)}${T(262, 176, "(나)", 14)}`, 400);

  const f70 = svg("0 0 340 230", "원기둥 안에 구멍이 뚫린 모양, 구멍의 지름 2cm 바깥 지름 6cm 길이 7cm", `
    <path d="M100 50H230A20 50 0 0 1 230 150H100Z" fill="#cfcfcf" stroke="#222" stroke-width="2"/>
    ${D("M100 83H230")}${D("M100 117H230")}${D("M230 83A7 17 0 0 1 230 117", 1.3)}
    <ellipse cx="100" cy="100" rx="20" ry="50" fill="#e8e8e8" stroke="#222" stroke-width="2"/>
    <ellipse cx="100" cy="100" rx="7" ry="17" fill="#777" stroke="#222" stroke-width="1.6"/>
    ${S("M62 100H90M84 95L90 100L84 105", 1.6)}${T(24, 106, "2cm", 14)}
    ${S("M270 50V150M265 58L270 50L275 58M265 142L270 150L275 142", 1.4)}${T(280, 106, "6cm", 14)}
    ${D("M100 172Q165 196 230 172")}${T(150, 206, "7cm", 14)}`, 340);

  /* ---- 4차 작업자: 그리기 응답 확인학습(1,5,15,17,18,19,32,33,35) 그림. 원본 인쇄 그림만, 학생 필기 제외 ---- */
  const box = (x, y, w, h, fill = "#fff", sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#222" stroke-width="${sw}"/>`;
  const arrowR = (x, y) => `<path d="M${x} ${y}h26M${x + 18} ${y - 8}l8 8-8 8" fill="none" stroke="#222" stroke-width="2"/>`;

  const fig1 = svg("0 0 300 220", "원기둥과 세 개의 빈 상자, 각 부분의 이름을 쓰는 칸", `
    ${cyl(90, 50, 55, 16, 130, "#d4d4d4")}
    ${S("M143 52H190M145 116H190M145 182H190", 1.4)}
    ${box(190, 32, 70, 38)}${box(190, 98, 70, 38)}${box(190, 164, 70, 38)}`, 300);

  const fig5 = svg("0 0 460 220", "원기둥의 전개도와 겨냥도를 그릴 빈 상자", `
    <rect x="30" y="60" width="143" height="97" fill="#fff" stroke="#222" stroke-width="2"/>
    ${S("M30 60A27 27 0 0 1 84 60", 2)}${S("M30 157A27 27 0 0 0 84 157", 2)}
    ${S("M30 60H84M30 157H84", 2)}${dot(57, 60)}${dot(57, 157)}
    ${arrowR(206, 110)}
    ${box(262, 10, 180, 200)}`, 460);

  const fig15 = svg("0 0 460 190", "원기둥과 위에서 본 모양, 앞에서 본 모양의 도형 그림과 도형 이름을 채우는 표", `
    ${cyl(48, 72, 26, 9, 56, "#e6e6e6")}${arrowR(86, 100)}
    ${box(120, 20, 330, 150, "#fff", 2.4)}
    ${S("M120 52H450M120 132H450M192 20V170M321 20V170", 1.8)}
    ${T(156, 82, "도형 그림", 11, "middle")}${T(156, 156, "도형 이름", 11, "middle")}
    ${T(256, 41, "위에서 본 모양", 12, "middle")}${T(386, 41, "앞에서 본 모양", 12, "middle")}`, 460);

  const cone17 = svg("0 0 330 220", "원뿔의 꼭짓점 ㄱ, 밑면의 점 ㄴ, ㄷ, 면 가와 면 나", `
    <path d="M130 20L68 150A62 16 0 0 0 192 150Z" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    ${D("M68 150A62 16 0 0 1 192 150", 1.4)}${D("M130 20V150", 1.6)}${D("M68 150H192", 1.4)}
    ${T(126, 14, "ㄱ", 14)}${T(44, 164, "ㄴ", 14)}${T(124, 182, "ㄷ", 14)}
    ${T(48, 92, "가", 14)}${S("M66 88L92 88", 1.2)}
    ${T(222, 178, "나", 14)}${S("M218 172L176 158", 1.2)}`, 330);

  const q19 = svg("0 0 440 200", "원뿔의 길이를 재는 두 그림, (1) 삼각자 두 개와 자로 재는 그림, (2) 자로 재는 그림", `
    ${T(8, 30, "(1)", 14)}
    <path d="M140 30L96 132A44 12 0 0 0 184 132Z" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    ${D("M96 132A44 12 0 0 1 184 132", 1.3)}
    <path d="M96 56V144H50Z" fill="#8a8a8a" stroke="#222" stroke-width="1.8"/>
    <path d="M184 56V144H230Z" fill="#8a8a8a" stroke="#222" stroke-width="1.8"/>
    <rect x="50" y="144" width="180" height="14" fill="#555" stroke="#222" stroke-width="1.8"/>
    ${T(300, 30, "(2)", 14)}
    <path d="M360 40L330 142A34 10 0 0 0 398 142Z" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    ${D("M330 142A34 10 0 0 1 398 142", 1.3)}
    <path d="M352 20L380 24L406 140L392 144Z" fill="#6a6a6a" stroke="#222" stroke-width="1.8"/>`, 440);

  const fig32 = svg("0 0 480 200", "회전체 (1) 위가 좁고 아래가 넓은 원뿔대, (2) 왼쪽이 뾰족한 원뿔과 오른쪽 원기둥을 붙인 모양", `
    ${T(8, 22, "(1)", 14)}
    <path d="M48 44L22 150A78 18 0 0 0 178 150L152 44Z" fill="#d4d4d4" stroke="#222" stroke-width="2"/>
    ${D("M22 150A78 18 0 0 1 178 150", 1.4)}
    <ellipse cx="100" cy="44" rx="52" ry="12" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${T(262, 22, "(2)", 14)}
    <path d="M256 100L338 58V142Z" fill="#d4d4d4" stroke="#222" stroke-width="2"/>
    <path d="M338 58H430V142H338Z" fill="#e6e6e6" stroke="#222" stroke-width="2"/>
    <ellipse cx="338" cy="100" rx="14" ry="42" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    <path d="M430 58A14 42 0 0 1 430 142" fill="none" stroke="#222" stroke-width="2"/>${D("M430 58A14 42 0 0 0 430 142", 1.4)}`, 480);

  const fig33 = svg("0 0 440 230", "회전축 오른쪽 변을 따라 도는 평면도형, 윗부분이 삼각형이고 아랫부분이 직사각형인 오각형, 그리고 겨냥도를 그릴 빈 상자", `
    <path d="M120 40L48 106V200H120Z" fill="#666" stroke="#222" stroke-width="2"/>
    ${S("M120 14V218", 1.8)}<ellipse cx="120" cy="12" rx="12" ry="4" fill="none" stroke="#222" stroke-width="1.5"/>
    ${arrowR(160, 120)}
    <rect x="222" y="14" width="196" height="200" rx="16" fill="#fff" stroke="#222" stroke-width="2"/>`, 440);

  const fig35 = svg("0 0 440 230", "큰 원기둥 위에 작은 원기둥이 올라간 회전체와 평면도형을 그릴 빈 상자", `
    <path d="M30 118V184A70 16 0 0 0 170 184V118Z" fill="#d4d4d4" stroke="#222" stroke-width="2"/>
    ${D("M30 184A70 16 0 0 1 170 184", 1.4)}
    <ellipse cx="100" cy="118" rx="70" ry="16" fill="#eee" stroke="#222" stroke-width="2"/>
    <path d="M66 46V118A34 9 0 0 0 134 118V46Z" fill="#cfcfcf" stroke="#222" stroke-width="2"/>
    <ellipse cx="100" cy="46" rx="34" ry="9" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${arrowR(190, 118)}
    <rect x="248" y="14" width="176" height="200" rx="14" fill="#fff" stroke="#222" stroke-width="2" stroke-dasharray="4 4"/>`, 440);

  /* 본책 예제 2-4: 원뿔과 옆면의 전개도. 인쇄 그림만(학생이 그은 A-A 선분 제외) */
  const fig24 = svg("0 0 500 240", "왼쪽 원뿔과 오른쪽 옆면 전개도, 원뿔의 O, A, B 및 부채꼴 전개도의 O, A, A, B", `
    <path d="M102 34L48 166M102 34L156 166" fill="none" stroke="#222" stroke-width="2"/>
    ${D("M48 166A54 19 0 0 1 156 166", 1.6)}${S("M156 166A54 19 0 0 1 48 166", 2)}
    ${T(96, 26, "O", 15)}${T(32, 180, "A", 15)}${T(160, 180, "B", 15)}
    <path d="M335 28L201.3 96.1A150 150 0 0 0 468.7 96.1Z" fill="#fff" stroke="#222" stroke-width="2"/>
    ${S("M335 28V178", 1.4)}
    ${T(329, 20, "O", 15)}${T(184, 104, "A", 15)}${T(472, 104, "A", 15)}${T(329, 200, "B", 15)}`, 500);


  /* 2026-12-14 3차: 확인학습 14·20·50·53 그림 */
  const fig14 = svg("0 0 360 190", "눕혀 놓은 원기둥, 길이 38cm, 한 밑면의 둘레 31.4cm", `
    <path d="M60 30H280V110H60Z" fill="#c9c9c9" stroke="none"/>
    <path d="M60 30H280M60 110H280" stroke="#222" stroke-width="2" fill="none"/>
    <ellipse cx="60" cy="70" rx="16" ry="40" fill="#e6e6e6" stroke="#222" stroke-width="2"/>
    <path d="M280 30A16 40 0 0 1 280 110" fill="none" stroke="#222" stroke-width="2"/>
    ${D("M280 30A16 40 0 0 0 280 110")}
    ${D("M60 128H280", 1.5)}${T(170, 148, "38cm", 14, "middle")}
    ${S("M292 80Q304 112 288 150", 1.4)}${T(220, 172, "한 밑면의 둘레: 31.4cm", 14)}`, 360);
  const fig20 = svg("0 0 300 225", "원뿔, 점 ㄱ은 꼭짓점, ㄴ과 ㅁ은 밑면의 왼쪽 끝과 오른쪽 끝, ㄷ은 밑면 둘레의 앞쪽 점, ㄹ은 밑면의 중심(직각 표시)", `
    <path d="M150 28L45 168A105 29 0 0 0 255 168Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    ${D("M45 168A105 29 0 0 1 255 168")}${D("M45 168H255")}${D("M150 28V168")}
    ${S("M150 28L85 190.8", 1.8)}${S("M150 157H161V168", 1.3)}
    ${T(150, 20, "ㄱ", 15, "middle")}${T(30, 173, "ㄴ", 15, "middle")}${T(80, 210, "ㄷ", 15, "middle")}${T(150, 185, "ㄹ", 15, "middle")}${T(270, 173, "ㅁ", 15, "middle")}`, 300);
  const fig50 = svg("0 0 330 270", "밑면과 평행한 평면으로 자른 원뿔, 윗부분의 작은 원뿔의 모선 5cm 높이 4cm, 아랫부분의 모선 5cm 높이 4cm 밑면의 반지름 6cm", `
    <path d="M165 20L45 200A120 32 0 0 0 285 200Z" fill="#d6d6d6" stroke="#222" stroke-width="2"/>
    <path d="M45 200A120 32 0 0 1 285 200" fill="none" stroke="#222" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path d="M60 128L110 104H300L250 128Z" fill="none" stroke="#222" stroke-width="1.6"/>
    <path d="M105 110A60 16 0 0 0 225 110" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <path d="M165 20L105 110A60 16 0 0 0 225 110Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <ellipse cx="165" cy="110" rx="60" ry="16" fill="#b5b5b5" stroke="#222" stroke-width="1.6"/>
    ${D("M165 20V200")}${dot(165, 110)}${dot(165, 200)}
    ${S("M165 200H285", 1.6)}
    ${T(88, 66, "5cm", 14)}${T(170, 76, "4cm", 14)}${T(34, 168, "5cm", 14)}${T(170, 158, "4cm", 14)}${T(220, 226, "6cm", 14)}`, 330);
  const fig53 = svg("0 0 330 250", "가운데가 뚫린 원기둥 모양의 회전체, 구멍의 지름 10cm, 높이 22cm, 두께 4cm", `
    <path d="M30 50V196A90 26 0 0 0 210 196V50Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <ellipse cx="120" cy="50" rx="90" ry="26" fill="#d2d2d2" stroke="#222" stroke-width="2"/>
    <ellipse cx="120" cy="50" rx="50" ry="14" fill="#fafafa" stroke="#222" stroke-width="2"/>
    ${D("M120 50V222")}
    ${S("M170 50H240", 1.4)}${T(244, 54, "10cm", 14)}
    ${T(222, 130, "22cm", 14)}
    ${S("M196 214Q210 236 236 232", 1.4)}${T(240, 236, "4cm", 14)}`, 330);

  const entries = {
    "6-2s-u6-practice-14-original": {
      prompt: P("다음과 같은 원기둥 모양을 겹치지 않게 포장지로 포장하는데 1350.2cm²의 포장지를 사용했다. 한 밑면을 포장하는 데 사용한 포장지는 몇 cm²인지 구하여라. (원주율: 3.14)") + fig14,
      answer: "78.5cm²",
      solution: P("옆면을 포장한 넓이는 (밑면의 둘레)×(높이)=31.4×38=1193.2cm²이다. 두 밑면을 포장한 넓이는 1350.2−1193.2=157cm²이므로 한 밑면을 포장한 넓이는 157÷2=78.5cm²이다. 확인: 밑면의 반지름은 31.4÷3.14÷2=5cm이므로 3.14×5×5=78.5cm²이다.")
    },
    "6-2s-u6-practice-20-original": {
      prompt: P("원뿔의 높이는 16cm, 모선의 길이는 20cm, 밑면의 반지름은 12cm이다. 삼각형 ㄱㄴㄹ의 둘레는 몇 cm인가?") + fig20,
      answer: "48cm",
      solution: P("점 ㄹ은 밑면의 중심이다. 변 ㄱㄴ은 모선이므로 20cm, 변 ㄴㄹ은 밑면의 반지름이므로 12cm, 변 ㄱㄹ은 원뿔의 높이이므로 16cm이다. 삼각형 ㄱㄴㄹ의 둘레는 20+12+16=48cm이다.")
    },
    "6-2s-u6-practice-29-original": {
      prompt: P("다음을 만족하는 입체도형을 보기에서 모두 골라라.") +
        P("보기: ① 원기둥 ② 원뿔 ③ 구 ④ 직육면체 ⑤ 삼각뿔 ⑥ 사각뿔 ⑦ 오각기둥 ⑧ 육각기둥 ⑨ 평행사변형을 밑면으로 가지는 각기둥") +
        P("(1) 평면만으로 둘러싸여 있는 입체도형") + P("(2) 곡면과 평면으로 둘러싸여 있는 입체도형") + P("(3) 곡면만으로 둘러싸여 있는 입체도형") +
        P("(4) 평행한 면을 가지는 입체도형") + P("(5) 평면만으로 둘러싸여 있고, 어느 면에도 그것과 평행한 면이 반드시 있는 입체도형") + P("(6) 꼭짓점을 가지지 않는 입체도형"),
      answer: "(1) ④⑤⑥⑦⑧⑨ (2) ①② (3) ③ (4) ①④⑦⑧⑨ (5) ④⑨ (6) ①③",
      contract: "multi-part",
      solution: P("(1) 면이 모두 평평한 입체도형은 ④~⑨이다. (2) 원기둥과 원뿔은 곡면과 평면으로 둘러싸여 있다. (3) 구는 곡면만으로 둘러싸여 있다. (4) 평행한 면은 원기둥의 두 밑면, 직육면체, 각기둥(⑦, ⑧, ⑨)에 있다. (5) 직육면체와 평행사변형을 밑면으로 하는 각기둥은 모든 면에 평행한 면이 있지만, 육각기둥은 밑면이 어떤 육각형이냐에 따라 옆면에 평행한 면이 없을 수 있으므로 ④, ⑨이다. (6) 꼭짓점이 없는 입체도형은 원기둥과 구이다.")
    },
    "6-2s-u6-practice-50-original": {
      prompt: P("다음 그림과 같이 원뿔을 밑면과 평행하게 잘랐더니 윗부분에 작은 원뿔이 생겼다. 이 작은 원뿔의 밑면의 둘레를 구하여라. (단, 원주율은 3.14로 계산한다.)") + fig50,
      answer: "18.84cm",
      solution: P("처음 원뿔의 높이는 4+4=8cm, 모선의 길이는 5+5=10cm, 밑면의 반지름은 6cm이다. 높이가 절반인 곳에서 잘랐으므로 작은 원뿔의 밑면의 반지름은 6÷2=3cm이다(작은 원뿔의 모선 5cm, 높이 4cm와도 맞다). 작은 원뿔의 밑면의 둘레는 3×2×3.14=18.84cm이다.")
    },
    "6-2s-u6-practice-53-original": {
      prompt: P("오른쪽 회전체를 회전축을 품은 평면으로 잘랐을 때 생기는 단면의 넓이와 회전축에 수직인 평면으로 잘랐을 때 생기는 단면의 넓이의 차를 구하여라. (원주율: 3.14)") + fig53,
      answer: "0.16cm²",
      solution: P("구멍의 반지름은 10÷2=5cm, 바깥쪽 반지름은 5+4=9cm이다. 회전축에 수직인 평면으로 자른 단면은 바깥 원에서 구멍의 원을 뺀 모양이므로 넓이는 9×9×3.14−5×5×3.14=56×3.14=175.84cm²이다. 회전축을 품은 평면으로 자른 단면은 높이 22cm인 직사각형 두 개이므로 넓이는 (18−10)×22=176cm²이다. 두 넓이의 차는 176−175.84=0.16cm²이다.")
    },
    "6-2s-u6-practice-3-original": {
      prompt: P("원기둥과 각기둥에 대한 설명으로 옳지 않은 것은 어느 것인가?") +
        P("① 기둥 모양의 입체도형이다.") + P("② 밑면이 각각 2개이다.") + P("③ 두 밑면은 서로 평행하고 합동이다.") +
        P("④ 원기둥은 꼭짓점이 없고, 각기둥은 꼭짓점이 1개이다.") + P("⑤ 원기둥의 밑면의 모양은 원이고, 각기둥의 밑면의 모양은 다각형이다."),
      answer: "④",
      solution: P("각기둥은 꼭짓점이 여러 개이므로 ④는 옳지 않은 설명이다. 나머지 ①, ②, ③, ⑤는 원기둥과 각기둥에 대한 옳은 설명이다.")
    },
    "6-2s-u6-practice-7-original": {
      prompt: P("다음 원기둥의 전개도를 만든 원기둥의 밑면의 둘레가 18.84cm이다. 원기둥의 옆면의 넓이를 구하여라. (원주율: 3.14)") + net7,
      answer: "94.2cm²",
      solution: P("옆면은 가로가 밑면의 둘레 18.84cm, 세로가 5cm인 직사각형이다. 옆면의 넓이는 18.84×5=94.2cm²이다.")
    },
    "6-2s-u6-practice-8-original": {
      prompt: P("오른쪽 원기둥을 펼쳐 옆면이 직사각형인 전개도를 만들었을 때 옆면의 둘레는 몇 cm인가? (단, 원주율: 3.1)") + cyl10,
      answer: "82cm",
      solution: P("옆면의 가로는 밑면의 둘레이므로 5×2×3.1=31cm이고 세로는 높이 10cm이다. 옆면의 둘레는 (31+10)×2=82cm이다.")
    },
    "6-2s-u6-practice-9-original": {
      prompt: P("다음 그림과 같은 원기둥의 전개도를 4개 접어서 4층으로 쌓았다. 쌓은 높이는 몇 cm인가?") + net9,
      answer: "16cm",
      solution: P("전개도에서 직사각형의 세로가 원기둥의 높이이므로 높이는 4cm이다. 4층으로 쌓았으므로 쌓은 높이는 4×4=16cm이다.")
    },
    "6-2s-u6-practice-10-original": {
      prompt: P("다음 전개도로 만든 원기둥을 앞에서 본 모양의 둘레와 위에서 본 모양의 둘레의 차를 구하여라. (원주율: 3.14)") + net10b,
      answer: "16.6cm",
      solution: P("위에서 본 모양은 원이고 둘레는 밑면의 둘레 31.4cm이다. 앞에서 본 모양은 가로가 지름 10cm, 세로가 높이 14cm인 직사각형이므로 둘레는 (10+14)×2=48cm이다. 두 둘레의 차는 48−31.4=16.6cm이다.")
    },
    "6-2s-u6-practice-11-original": {
      prompt: P("다음 원기둥 모양의 롤러에 물감을 묻혀 바닥에 한 바퀴 굴렸을 때 물감이 묻은 바닥의 넓이는 몇 cm²인가? (단, 원주율: 3.1)") + roller,
      answer: "620cm²",
      solution: P("롤러를 한 바퀴 굴리면 가로가 밑면의 둘레 5×2×3.1=31cm, 세로가 롤러의 길이 20cm인 직사각형만큼 물감이 묻는다. 넓이는 31×20=620cm²이다.")
    },
    "6-2s-u6-practice-12-original": {
      prompt: P("다음 그림과 같이 밑면의 반지름이 6cm이고 높이가 10cm인 통조림 4개가 있다. 옆면을 포장지로 겹치지 않게 둘러싸려고 할 때 필요한 포장지의 넓이는 몇 cm²인가? (단, 원주율: 3.14)") + cans4,
      answer: "856.8cm²",
      solution: P("포장지의 가로 길이는 통조림을 둘러싼 길이이다. 곡선 부분을 모으면 밑면의 둘레 12×3.14=37.68cm이고, 곧은 부분은 지름 12cm가 4번이므로 48cm이다. 가로는 37.68+48=85.68cm이고 세로는 높이 10cm이므로 넓이는 85.68×10=856.8cm²이다.")
    },
    "6-2s-u6-practice-16-original": {
      prompt: P("길이가 1.4m인 철사를 모두 사용하여 다음과 같은 원기둥 모양을 만들었다. 한 밑면의 둘레가 46cm이면 높이는 몇 cm인가? (단, 철사를 이은 부분의 길이는 생각하지 않는다.)") + wire6,
      answer: "8cm",
      solution: P("철사 1.4m는 140cm이다. 두 밑면에 쓴 철사는 46×2=92cm이므로 높이를 나타내는 철사는 140−92=48cm이다. 높이를 나타내는 철사가 6개이므로 높이는 48÷6=8cm이다.")
    },
    "6-2s-u6-practice-21-original": {
      prompt: P("오른쪽 원뿔에서 삼각형 ㄱㄴㄷ의 둘레가 26cm일 때, 원뿔의 모선의 길이를 구하여라.") + cone21,
      answer: "9cm",
      solution: P("밑면의 반지름이 4cm이므로 선분 ㄴㄷ은 4×2=8cm이다. 삼각형의 둘레에서 ㄴㄷ를 빼면 모선 두 개의 합은 26−8=18cm이다. 모선의 길이는 18÷2=9cm이다.")
    },
    "6-2s-u6-practice-25-original": {
      prompt: P("다음은 원뿔의 전개도이다. 전개도 전체의 둘레는 86.52cm이고 밑면의 둘레는 28.26cm이다. 이 전개도로 만든 원뿔의 모선의 길이를 구하여라. (원주율: 3.14)") + net25,
      answer: "15cm",
      solution: P("전개도의 둘레는 원의 둘레, 부채꼴의 호, 모선 두 개를 더한 것이다. 원의 둘레와 부채꼴의 호는 모두 밑면의 둘레 28.26cm이므로 합이 56.52cm이다. 모선 두 개의 합은 86.52−56.52=30cm이므로 모선의 길이는 15cm이다.")
    },
    "6-2s-u6-practice-26-original": {
      prompt: P("원뿔에 대한 설명으로 옳은 것은 어느 것인가?") +
        P("① 원뿔의 높이는 잴 수 없다.") + P("② 원뿔의 꼭짓점은 1개이다.") + P("③ 모선은 2개이다.") + P("④ 밑면의 모양은 원이고 2개이다.") + P("⑤ 모선의 길이는 어느 곳을 재느냐에 따라 다르다."),
      answer: "②",
      solution: P("원뿔의 꼭짓점은 1개이므로 ②가 옳다. 높이는 잴 수 있고, 모선은 무수히 많으며, 밑면은 1개이고, 모선의 길이는 모두 같다.")
    },
    "6-2s-u6-practice-27-original": {
      prompt: P("오른쪽 그림은 밑면의 둘레의 길이가 94.2cm인 원뿔을 평면 위에서 굴려서 도형을 만들었다. 원뿔은 점 ㅇ을 중심으로 3회전하여 처음의 위치에 돌아왔고, 이 도형의 둘레의 길이는 원뿔의 모선의 길이의 6.28배라고 할 때, 모선의 길이는 몇 cm인가? (단, 원주율: 3.14)") + rollCone,
      answer: "45cm",
      solution: P("3회전하는 동안 굴러간 길이는 밑면의 둘레의 3배인 94.2×3=282.6cm이고, 이것이 도형의 둘레이다. 도형의 둘레가 모선의 길이의 6.28배이므로 모선의 길이는 282.6÷6.28=45cm이다.")
    },
    "6-2s-u6-practice-41-original": {
      prompt: P("다음 구를 평면으로 자르려고 한다. 평면으로 잘랐을 때 생기는 도형의 면의 넓이가 최대가 될 때, 면의 넓이는 몇 cm²인가? (단, 원주율: 3.1)") + sphere11,
      answer: "375.1cm²",
      solution: P("구를 중심을 지나는 평면으로 자르면 단면의 넓이가 가장 크고, 이때 단면은 반지름 11cm인 원이다. 넓이는 11×11×3.1=375.1cm²이다.")
    },
    "6-2s-u6-practice-43-original": {
      prompt: P("다음 구를 위에서 본 모양의 둘레는 30cm이다. 이 구를 위에서 보았을 때 보이는 모양의 넓이는 몇 cm²인가? (원주율: 3)") + sphere43,
      answer: "75cm²",
      solution: P("구를 위에서 보면 구의 반지름과 같은 반지름의 원이다. 원의 지름은 30÷3=10cm이므로 반지름은 5cm이고, 넓이는 5×5×3=75cm²이다.")
    },
    "6-2s-u6-practice-56-original": {
      prompt: P("다음 원기둥의 겉넓이를 구하여라. (원주율: 3.14)") + cyl12,
      answer: "533.8cm²",
      solution: P("밑면의 넓이는 5×5×3.14=78.5cm²이고 두 밑면의 넓이의 합은 157cm²이다. 옆면의 넓이는 5×2×3.14×12=376.8cm²이다. 겉넓이는 157+376.8=533.8cm²이다.")
    },
    "6-2s-u6-practice-57-original": {
      prompt: P("다음 원기둥의 전개도로 만들 수 있는 원기둥의 겉넓이를 구하여라. (원주율: 3.14)") + net57,
      answer: "326.56cm²",
      solution: P("직사각형의 가로 25.12cm는 밑면의 둘레이므로 반지름은 25.12÷3.14÷2=4cm이다. 두 밑면의 넓이의 합은 4×4×3.14×2=100.48cm²이고 옆면의 넓이는 25.12×9=226.08cm²이다. 겉넓이는 100.48+226.08=326.56cm²이다.")
    }
    ,"6-2s-u6-practice-6-original": {
      prompt: P("다음 중 원기둥의 전개도를 모두 골라라.") + nets6,
      answer: "①, ③",
      contract: "multiple-select",
      solution: P("원기둥의 전개도는 직사각형 모양의 옆면 위쪽과 아래쪽에 크기가 같은 원이 하나씩 붙은 모양이다. ①과 ③이 이 모양이다. ②는 두 원이 모두 위쪽에 있고, ④는 두 원의 크기가 다르며, ⑤는 옆면이 직사각형이 아니므로 원기둥의 전개도가 아니다.")
    },
    "6-2s-u6-practice-23-original": {
      prompt: P("모양과 크기가 같은 원뿔 가, 나, 다를 겹쳐 놓고 앞에서 본 모양이다. 원뿔의 밑면의 지름이 10cm일 때, ㉠의 길이는 몇 cm인가?") + cones23,
      answer: "20cm",
      solution: P("가의 밑면의 지름이 10cm이고, 나와 다는 앞의 원뿔보다 밑면의 지름의 반인 5cm씩 오른쪽으로 더 나가 있다. ㉠의 길이는 10+5+5=20cm이다.")
    },
    "6-2s-u6-practice-24-original": {
      prompt: P("길이가 387cm인 철사를 모두 사용하여 다음과 같은 원뿔 모양을 만들었다. 밑면의 둘레가 157cm일 때, 선분 ㄱㄷ의 길이는 몇 cm인가? (단, 철사를 이은 부분의 길이는 생각하지 않는다.)") + wire24,
      answer: "46cm",
      solution: P("밑면의 둘레에 쓴 철사가 157cm이므로 모선에 쓴 철사는 387−157=230cm이다. 모선은 5개이고 길이가 모두 같으므로 선분 ㄱㄷ의 길이는 230÷5=46cm이다.")
    },
    "6-2s-u6-practice-34-original": {
      prompt: P("왼쪽 평면도형을 한 변을 기준으로 한 바퀴 돌려 오른쪽과 같은 입체도형을 만들었다. 돌리기 전의 평면도형의 넓이를 구하여라. (원주율: 3)") + rot34,
      answer: "9cm²",
      solution: P("입체도형의 반지름이 2cm이고 원기둥 부분의 높이가 3cm이므로 돌리기 전의 평면도형은 가로 2cm, 세로 3cm인 직사각형과 반지름 2cm인 원의 4분의 1을 합친 도형이다. 직사각형의 넓이는 2×3=6cm²이고 원의 4분의 1의 넓이는 2×2×3÷4=3cm²이므로 넓이는 6+3=9cm²이다.")
    },
    "6-2s-u6-practice-37-original": {
      prompt: P("평면도형 ㉮, ㉯를 한 직선을 기준으로 돌려 만든 입체도형을 각각 앞에서 본 모양의 넓이의 차를 구하여라.") + solids37,
      answer: "29cm²",
      solution: P("㉮를 돌려 만든 입체도형을 앞에서 보면 밑변이 6×2=12cm, 높이가 6cm인 삼각형이므로 넓이는 12×6÷2=36cm²이다. ㉯를 돌려 만든 입체도형을 앞에서 보면 윗변이 (2+3)×2=10cm, 아랫변이 (2+6)×2=16cm, 높이가 5cm인 사다리꼴이므로 넓이는 (10+16)×5÷2=65cm²이다. 두 넓이의 차는 65−36=29cm²이다.")
    },
    "6-2s-u6-practice-38-original": {
      prompt: P("어떤 평면도형을 한 직선을 축으로 하여 한 번 돌려서 다음과 같은 회전체를 얻었다. 돌리기 전의 평면도형의 넓이가 가장 작을 때, 돌리기 전의 평면도형의 넓이는 몇 cm²인가?") + frustum38,
      answer: "85cm²",
      solution: P("넓이가 가장 작은 평면도형은 회전체를 회전축을 품은 평면으로 자른 단면의 절반이다. 윗변이 10÷2=5cm, 아랫변이 24÷2=12cm, 높이가 10cm인 사다리꼴이므로 넓이는 (5+12)×10÷2=85cm²이다.")
    },
    "6-2s-u6-practice-45-original": {
      prompt: P("회전체를 회전축을 품은 평면으로 자른 단면을 그리고, 그 단면의 둘레를 구하여라.") + cone45,
      answer: "36cm",
      contract: "diagram",
      solution: P("회전축을 품은 평면으로 자른 단면은 밑변이 10cm이고 나머지 두 변이 모선 13cm인 이등변삼각형이다. 단면의 둘레는 10+13+13=36cm이다.")
    }
    ,"6-2s-u6-practice-48-original": {
      prompt: P("다음 회전체를 회전축을 품은 평면으로 자른 단면의 넓이는 몇 cm²인지 구하여라.") + f48,
      answer: "64cm²",
      solution: P("회전축을 품은 평면으로 자른 단면은 윗변이 3×2=6cm, 아랫변이 5×2=10cm, 높이가 8cm인 사다리꼴이다. 넓이는 (6+10)×8÷2=64cm²이다.")
    },
    "6-2s-u6-practice-49-original": {
      prompt: P("다음 평면도형을 회전축을 중심으로 하여 한 번 돌려 회전체를 만들었다. 만든 회전체를 회전축을 품은 평면으로 자른 단면의 넓이와 회전축에 수직인 평면으로 자른 단면의 넓이의 차를 구하여라. (단, 원주율: 3.14)") + f49,
      answer: "56.96cm²",
      solution: P("만든 회전체는 밑면의 반지름이 8cm, 높이가 9cm인 원기둥이다. 회전축을 품은 평면으로 자른 단면은 가로 8×2=16cm, 세로 9cm인 직사각형이므로 넓이는 16×9=144cm²이다. 회전축에 수직인 평면으로 자른 단면은 반지름 8cm인 원이므로 넓이는 8×8×3.14=200.96cm²이다. 두 넓이의 차는 200.96−144=56.96cm²이다.")
    },
    "6-2s-u6-practice-51-original": {
      prompt: P("오른쪽 직각삼각형을 변 ㄱㄷ과 변 ㄴㄷ을 각각 회전축으로 하여 한 번 돌려서 회전체를 얻었다. 이 회전체를 회전축을 품은 평면으로 잘랐을 때 생기는 각각의 단면의 둘레의 차를 구하여라.") + f51,
      answer: "14cm",
      solution: P("변 ㄱㄷ을 축으로 돌리면 밑면의 반지름이 5cm, 모선이 13cm인 원뿔이 되고, 단면은 밑변이 5×2=10cm이고 나머지 두 변이 13cm인 삼각형이므로 둘레는 10+13+13=36cm이다. 변 ㄴㄷ을 축으로 돌리면 밑면의 반지름이 12cm, 모선이 13cm인 원뿔이 되고, 단면의 둘레는 12×2+13+13=50cm이다. 두 둘레의 차는 50−36=14cm이다.")
    },
    "6-2s-u6-practice-55-original": {
      prompt: P("오른쪽 그림과 같이 원뿔의 높이가 5cm가 되는 지점에서 밑면에 평행인 평면으로 자른 단면의 넓이를 구하여라. (원주율: 3.14)") + f55,
      answer: "28.26cm²",
      solution: P("원뿔의 높이는 5+5=10cm이고 밑면의 반지름은 6cm이다. 높이가 반인 곳에서 자르면 단면의 반지름도 반인 3cm이다. 단면의 넓이는 3×3×3.14=28.26cm²이다.")
    },
    "6-2s-u6-practice-58-original": {
      prompt: P("다음 원기둥의 겉면에 페인트를 칠하려고 한다. 페인트 한 통으로 188.4cm²의 넓이를 칠할 수 있다면 페인트는 몇 통이 필요한가? (원주율: 3.14)") + f58,
      answer: "10통",
      solution: P("밑면의 넓이는 10×10×3.14=314cm²이고 두 밑면의 넓이의 합은 628cm²이다. 옆면의 넓이는 10×2×3.14×20=1256cm²이다. 겉넓이는 628+1256=1884cm²이므로 페인트는 1884÷188.4=10통이 필요하다.")
    },
    "6-2s-u6-practice-59-original": {
      prompt: P("겉넓이가 785cm²이고, 밑면의 지름이 10cm인 원기둥의 높이는 몇 cm인가? (원주율: 3.14)"),
      answer: "20cm",
      solution: P("밑면의 반지름이 5cm이므로 두 밑면의 넓이의 합은 5×5×3.14×2=157cm²이다. 옆면의 넓이는 785−157=628cm²이고 밑면의 둘레는 10×3.14=31.4cm이므로 높이는 628÷31.4=20cm이다.")
    },
    "6-2s-u6-practice-60-original": {
      prompt: P("다음은 원기둥을 반으로 잘라서 만든 것이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3.14)") + f60,
      answer: "5332.5cm²",
      solution: P("밑면인 반원의 반지름은 30÷2=15cm이다. 두 반원의 넓이의 합은 15×15×3.14=706.5cm²이다. 둥근 옆면의 넓이는 15×2×3.14÷2×60=2826cm²이고, 자른 면은 가로 30cm 세로 60cm인 직사각형이므로 넓이는 30×60=1800cm²이다. 겉넓이는 706.5+2826+1800=5332.5cm²이다.")
    },
    "6-2s-u6-practice-61-original": {
      prompt: P("다음 원기둥의 겉넓이가 565.2cm²일 때, □ 안에 알맞은 수를 써 넣어라. (원주율: 3.14)") + f61,
      answer: "9",
      solution: P("밑면의 반지름은 12÷2=6cm이므로 두 밑면의 넓이의 합은 6×6×3.14×2=226.08cm²이다. 옆면의 넓이는 565.2−226.08=339.12cm²이고 밑면의 둘레는 12×3.14=37.68cm이므로 높이는 339.12÷37.68=9cm이다.")
    },
    "6-2s-u6-practice-62-original": {
      prompt: P("옆넓이가 452.16cm²이고 높이가 12cm인 원기둥의 밑면의 반지름을 구하여라. (원주율: 3.14)"),
      answer: "6cm",
      solution: P("밑면의 둘레는 452.16÷12=37.68cm이다. 밑면의 지름은 37.68÷3.14=12cm이므로 반지름은 12÷2=6cm이다.")
    },
    "6-2s-u6-practice-63-original": {
      prompt: P("다음 입체도형의 겉넓이는 몇 cm²인가? (단, 원주율: 3.1)") + f63,
      answer: "1116cm²",
      solution: P("바깥 원기둥의 밑면의 반지름은 8cm, 구멍의 반지름은 2cm이다. 위와 아래 면의 넓이의 합은 (8×8×3.1−2×2×3.1)×2=372cm²이다. 바깥 옆면의 넓이는 8×2×3.1×12=595.2cm²이고 구멍의 옆면의 넓이는 2×2×3.1×12=148.8cm²이다. 겉넓이는 372+595.2+148.8=1116cm²이다.")
    },
    "6-2s-u6-practice-64-original": {
      prompt: P("원기둥의 옆넓이가 282.6cm²일 때, 원기둥의 높이를 구하여라. (원주율: 3.14)") + f64,
      answer: "15cm",
      solution: P("밑면의 반지름이 3cm이므로 밑면의 둘레는 3×2×3.14=18.84cm이다. 높이는 282.6÷18.84=15cm이다.")
    },
    "6-2s-u6-practice-68-original": {
      prompt: P("원기둥 (가)와 (나)의 겉넓이의 비를 간단한 자연수의 비로 나타내어라. (단, 원주율: 3.1)") + f68,
      answer: "1:2",
      solution: P("(가)의 겉넓이는 10×10×3.1×2+10×2×3.1×30=620+1860=2480cm²이다. (나)의 겉넓이는 20×20×3.1×2+20×2×3.1×20=2480+2480=4960cm²이다. 2480:4960=1:2이다.")
    },
    "6-2s-u6-practice-70-original": {
      prompt: P("다음 그림은 원기둥 안에 구멍이 뚫린 모양이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3.1)") + f70,
      answer: "223.2cm²",
      solution: P("바깥 원기둥의 지름은 6cm, 구멍의 지름은 2cm, 길이는 7cm이다. 양쪽 끝면의 넓이의 합은 (3×3×3.1−1×1×3.1)×2=49.6cm²이다. 바깥 옆면의 넓이는 6×3.1×7=130.2cm²이고 구멍의 옆면의 넓이는 2×3.1×7=43.4cm²이다. 겉넓이는 49.6+130.2+43.4=223.2cm²이다.")
    }
    ,"6-2s-u6-practice-1-original": {
      prompt: P("다음 원기둥에 각 부분의 이름을 써 넣어라.") + fig1,
      answer: "위의 밑면, 옆면, 아래의 밑면",
      contract: "diagram",
      solution: P("원기둥의 위와 아래의 둥근 면은 밑면이고, 둘 사이의 굽은 면은 옆면이다. 위에서부터 밑면, 옆면, 밑면이다.")
    },
    "6-2s-u6-practice-5-original": {
      prompt: P("다음은 어느 입체도형의 전개도를 그린 것이다. 전개도로 만들 수 있는 입체도형의 겨냥도를 그려 보아라.") + fig5,
      answer: "원기둥의 겨냥도(위·아래 두 밑면은 원, 옆면은 직사각형이 말린 모양)",
      contract: "diagram",
      solution: P("전개도는 직사각형 한 개와 합동인 원 두 개로 이루어져 있으므로 원기둥의 전개도이다. 원 두 개는 위와 아래의 밑면이고 직사각형은 옆면이므로, 빈 상자에 원기둥의 겨냥도를 그린다.")
    },
    "6-2s-u6-practice-15-original": {
      prompt: P("빈 칸을 알맞게 채워라.") + fig15,
      answer: "위에서 본 모양: 원, 앞에서 본 모양: 직사각형",
      contract: "diagram",
      solution: P("원기둥을 위에서 보면 밑면과 같은 원이 보이고, 앞에서 보면 밑면의 지름이 가로이고 높이가 세로인 직사각형이 보인다. 도형 그림 칸에 원과 직사각형을 그리고 도형 이름 칸에 원, 직사각형을 쓴다.")
    },
    "6-2s-u6-practice-17-original": {
      prompt: P("원뿔을 보고, ( )안에 각 부분의 이름을 써 넣어라.") + cone17 +
        P("(1) 점 ㄱ : (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)<br>(2) 선분 ㄱㄷ : (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)<br>(3) 선분 ㄱㄴ : (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)<br>(4) 면 가 : (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)<br>(5) 면 나 : (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)"),
      answer: "(1) 원뿔의 꼭짓점 (2) 높이 (3) 모선 (4) 옆면 (5) 밑면",
      contract: "multi-part",
      solution: P("점 ㄱ은 원뿔의 뾰족한 끝이므로 꼭짓점이다. 선분 ㄱㄷ은 꼭짓점에서 밑면에 수직으로 내린 선분이므로 높이이다. 선분 ㄱㄴ은 꼭짓점과 밑면인 원의 둘레 위의 한 점을 이은 선분이므로 모선이다. 면 가는 굽은 면이므로 옆면이고, 면 나는 평평한 원이므로 밑면이다.")
    },
    "6-2s-u6-practice-18-original": {
      prompt: P("원뿔에서 모선은 ㉮와 ㉯를 이은 선분이다. 이때, ㉮와 ㉯에 들어갈 알맞은 말은 무엇인가?"),
      answer: "㉮ 원뿔의 꼭짓점, ㉯ 밑면인 원의 둘레 위의 한 점",
      contract: "multi-part",
      solution: P("원뿔의 모선은 원뿔의 꼭짓점과 밑면인 원의 둘레 위의 한 점을 이은 선분이다. 따라서 ㉮는 원뿔의 꼭짓점이고 ㉯는 밑면인 원의 둘레 위의 한 점이다.")
    },
    "6-2s-u6-practice-19-original": {
      prompt: P("원뿔의 무엇의 길이를 재는 그림인지 써 보아라.") + q19,
      answer: "(1) 밑면의 지름 (2) 모선",
      contract: "multi-part",
      solution: P("(1)은 삼각자 두 개를 밑면의 양쪽 끝에 대고 그 사이를 자로 재므로 밑면의 지름의 길이를 재는 그림이다. (2)는 자를 꼭짓점에서 밑면인 원의 둘레 위의 한 점까지 비스듬히 대고 재므로 모선의 길이를 재는 그림이다.")
    },
    "6-2s-u6-practice-32-original": {
      prompt: P("다음 회전체의 회전축을 그려 보아라.") + fig32,
      answer: "(1) 위와 아래 두 원의 중심을 지나는 직선, (2) 원뿔의 꼭짓점과 원기둥 밑면의 중심을 지나는 직선",
      contract: "diagram",
      solution: P("회전체의 회전축은 회전체를 만들 때 기준이 된 직선으로 회전체의 밑면(단면 원)의 중심을 지난다. (1)은 위의 원과 아래의 원의 중심을 곧게 잇는 직선이고, (2)는 원뿔의 꼭짓점에서 원기둥의 맞은편 밑면의 중심까지 곧게 이은 직선이다.")
    },
    "6-2s-u6-practice-33-original": {
      prompt: P("다음 평면도형을 회전축을 중심으로 하여 한 번 돌려 얻는 회전체의 겨냥도를 그려 보아라.") + fig33,
      answer: "원기둥 위에 같은 밑면의 원뿔을 올린 모양의 겨냥도",
      contract: "diagram",
      solution: P("평면도형의 아랫부분은 회전축에 붙은 직사각형이므로 돌리면 원기둥이 되고, 윗부분은 회전축에 붙은 직각삼각형이므로 돌리면 원뿔이 된다. 원뿔의 밑면과 원기둥의 윗면이 같은 원이므로 원기둥 위에 원뿔이 올려진 모양의 겨냥도를 그린다.")
    },
    "6-2s-u6-practice-35-original": {
      prompt: P("다음 회전체가 만들어지도록 회전시킨 평면도형 중에서 가장 넓이가 작은 경우 평면도형의 모양을 그려 보아라.") + fig35,
      answer: "회전축 한쪽에 붙은, 아래는 넓고 위는 좁은 두 직사각형을 이은 계단 모양",
      contract: "diagram",
      solution: P("회전체를 회전축을 품은 평면으로 자른 단면은 회전축을 가운데에 둔 좌우대칭 도형이다. 평면도형의 넓이가 가장 작으려면 단면의 반쪽만 회전축의 한쪽에 붙여 돌리면 된다. 아래 큰 원기둥에서는 반지름이 가로이고 높이가 세로인 직사각형, 위 작은 원기둥에서는 반지름이 가로이고 높이가 세로인 직사각형이 되므로 이 둘을 회전축에 붙여 위가 좁은 계단 모양으로 이어 그린다.")
    }
    ,"6-2s-u6-e2-example-4": {
      prompt: P("오른쪽 그림은 원뿔과 원뿔의 옆면의 전개도이다. 점 A에서 출발하여 옆면을 한 바퀴 돌아 다시 A에 돌아오는 곡선 중에서 가장 짧은 곡선을 전개도에 나타내어라.") + fig24,
      answer: "전개도에서 두 점 A를 곧게 이은 선분",
      contract: "diagram",
      solution: P("원뿔의 옆면을 펼친 부채꼴에서 점 A에서 출발해 옆면을 한 바퀴 돌아 다시 A로 돌아오는 길은 부채꼴의 양쪽 끝의 두 점 A를 잇는 길이다. 평면에서 두 점 사이의 가장 짧은 길은 곧은 선분이므로 두 점 A를 곧게 이은 선분이 가장 짧은 곡선이다.")
    }
  };

  /* 4차(2026-12-14): 확인학습 2·22·28·30·31·36 */
  const fig2 = svg("0 0 260 220", "밑면의 반지름 5cm인 원기둥, 높이를 나타내는 점선 12cm, 윗면의 중심에서 아랫면의 가장자리로 이은 점선 13cm", `${cyl(80, 40, 58, 17, 140, "#9a9a9a")}
    ${S("M80 40L138 40", 1.6)}${dot(80, 40)}${T(146, 34, "5cm", 14)}
    ${D("M80 40V180")}${D("M80 180H22")}${D("M80 40L22 180")}${T(26, 120, "13cm", 14)}
    ${D("M146 44Q172 110 146 180")}${T(160, 116, "12cm", 14)}`, 260);
  const fig22 = svg("0 0 300 200", "원뿔, 꼭짓점 ㄱ, 밑면의 양 끝 ㄴ과 ㄷ, 모선 10cm와 길이 8cm 표시", `
    <path d="M150 20L60 150A90 22 0 0 0 240 150Z" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
    ${D("M60 150A90 22 0 0 1 240 150")}
    ${T(146, 14, "ㄱ", 14)}${T(40, 158, "ㄴ", 14)}${T(246, 158, "ㄷ", 14)}
    ${D("M138 26Q82 70 54 146")}${T(24, 84, "10cm", 14)}${T(190, 48, "8cm", 14)}${S("M192 52Q184 56 176 62", 1.2)}`, 300);
  const thread28 = (() => {
    const cx = 150, ay = 12, by = 190, rx = 45, ry = 13, pts = [];
    for (let a = 0; a <= 90; a += 5) {
      const th = (180 - 4 * a) * Math.PI / 180, t = Math.cos(Math.PI / 4) / Math.cos((a - 45) * Math.PI / 180);
      pts.push([cx + t * rx * Math.cos(th), ay + t * (by - ay) + t * ry * Math.sin(th), a]);
    }
    const f = pts.filter(p => p[2] <= 45).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
    const b = pts.filter(p => p[2] >= 45).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
    return S(f, 2) + D(b);
  })();
  const fig28 = svg("0 0 300 230", "원뿔, 모선 12cm, 밑면의 반지름 3cm, 밑면의 한 점 ㄱ에서 옆면을 한 바퀴 감은 실", `
    <path d="M150 12L105 190A45 13 0 0 0 195 190Z" fill="#c9c9c9" stroke="#222" stroke-width="2"/>
    ${D("M105 190A45 13 0 0 1 195 190")}${thread28}
    ${S("M150 190L195 190", 1.6)}${dot(150, 190)}${T(160, 184, "3cm", 13)}
    ${T(86, 196, "ㄱ", 14)}${T(204, 196, "ㄴ", 14)}${D("M141 20Q96 90 102 184")}${T(52, 100, "12cm", 14)}`, 300);
  const fig30 = svg("0 0 420 230", "그림 1은 반지름 20cm인 부채꼴과 반지름 12cm인 부채꼴을 한 점에 붙여 그린 도형, 그림 2는 두 원뿔의 밑면을 붙인 입체도형", `
    ${S("M110 95L27 61M110 95L193 61", 2)}${S("M27 61A90 90 0 0 1 193 61", 2)}${S("M160 74.3A54 54 0 1 1 60 74.3", 2)}
    ${D("M110 95H164")}${S("M60 56L70 62M150 62L160 56", 1.4)}
    ${T(2, 96, "20cm", 13)}${T(124, 113, "12cm", 13)}${T(103, 78, "㉠", 14)}${S("M96 87A14 14 0 0 1 124 87", 1.4)}${T(70, 214, "&lt;그림 1&gt;", 14)}
    <path d="M320 15L270 138L320 200L370 138Z" fill="#e4e4e4" stroke="#222" stroke-width="2"/>
    <ellipse cx="320" cy="138" rx="50" ry="13" fill="none" stroke="#222" stroke-width="1.6"/>
    ${D("M322 15Q392 70 372 136")}${T(378, 76, "20cm", 13)}${D("M372 142Q366 180 322 199")}${T(364, 196, "12cm", 13)}${T(290, 222, "&lt;그림 2&gt;", 14)}`, 420);
  const fig31 = svg("0 0 300 230", "밑면의 반지름 3cm, 모선 10cm인 원뿔이 꼭짓점 ㄱ을 중심으로 바닥 위에서 굴러가는 그림", `
    <path d="M40 200L190 40L250 100Z" fill="#b8b8b8" stroke="#222" stroke-width="2"/>
    <ellipse cx="220" cy="70" rx="42" ry="24" transform="rotate(45 220 70)" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    ${S("M220 70L238 52", 1.6)}${T(236, 44, "3", 13)}${dot(40, 200)}${T(18, 218, "ㄱ", 14)}${T(98, 112, "10cm", 14)}
    ${S("M262 104Q282 140 266 168", 1.6)}${S("M266 168L270 158M266 168L258 164", 1.6)}`, 300);
  const fig36 = (() => {
    const gx = 44, gy = 30, c = 36, lines = [0, 1, 2, 3, 4].map(i => gx + 2 * c + i * 18);
    let g = "";
    for (let i = 0; i <= 7; i++) g += (i % 7 ? D : S)(`M${gx + i * c} ${gy}V${gy + 5 * c}`, 1);
    for (let j = 0; j <= 5; j++) g += (j % 5 ? D : S)(`M${gx} ${gy + j * c}H${gx + 7 * c}`, 1);
    const nums = ["①", "②", "③", "④", "⑤"];
    const L = lines.map((x, i) => S(`M${x} ${gy}V${gy + 5 * c}`, 2) + T(x, i % 2 ? gy - 18 : gy - 4, nums[i], 12, "middle")).join("");
    return svg("0 0 420 230", "모눈 위의 직각삼각형과 세로선 ①~⑤, 오른쪽은 윗면의 지름이 1cm인 위가 잘린 원뿔 모양의 회전체", `
      ${g}<path d="M${gx + 2 * c} ${gy + c}V${gy + 4.5 * c}H${gx + c}Z" fill="#8e8e8e" stroke="#222" stroke-width="1.6"/>${L}
      ${T(2, gy + 4, "1cm", 12)}${T(gx, gy - 8, "1cm", 12)}${T(300, 120, "→", 22)}
      <path d="M348 70L320 170A40 10 0 0 0 400 170L372 70Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
      <ellipse cx="360" cy="70" rx="12" ry="4.5" fill="#d8d8d8" stroke="#222" stroke-width="1.6"/>${T(376, 62, "1cm", 12)}`, 420);
  })();
  Object.assign(entries, {
    "6-2s-u6-practice-2-original": {
      prompt: P("다음 원기둥의 높이를 구하여라.") + fig2,
      answer: "12cm",
      solution: P("높이는 두 밑면 사이의 거리이다. 점선으로 표시된 12cm가 원기둥의 높이이다. 5cm는 밑면의 반지름이고, 13cm는 윗면의 중심에서 아랫면의 가장자리까지 비스듬히 이은 길이라 높이가 아니다.")
    },
    "6-2s-u6-practice-22-original": {
      prompt: P("다음 원뿔에서 삼각형 ㄱㄴㄷ의 둘레가 32cm일 때, 삼각형 ㄱㄴㄷ의 넓이를 구하여라.") + fig22,
      answer: "48cm²",
      solution: P("모선 ㄱㄴ과 ㄱㄷ은 길이가 같아 각각 10cm이다. 변 ㄴㄷ은 32−10−10=12cm이다. 삼각형 ㄱㄴㄷ의 밑변은 12cm, 높이는 8cm이므로 넓이는 12×8÷2=48cm²이다.")
    },
    "6-2s-u6-practice-28-original": {
      prompt: P("오른쪽 그림과 같은 원뿔의 밑면의 한 점 ㄱ에서부터 옆면을 지나 가장 짧은 거리로 실을 한 바퀴 감았을 때, 원뿔의 옆면 중 실의 아랫부분의 넓이를 구하여라. (단, 원주율: 3.1)") + fig28,
      answer: "39.6cm²",
      solution: P("옆면의 전개도는 반지름이 12cm인 부채꼴이고 중심각은 3÷12×360=90°이다. 가장 짧은 실은 부채꼴의 두 끝을 잇는 선분이다. 부채꼴의 넓이는 12×12×3.1÷4=111.6cm², 실의 윗부분인 직각이등변삼각형의 넓이는 12×12÷2=72cm²이다. 아랫부분의 넓이는 111.6−72=39.6cm²이다.")
    },
    "6-2s-u6-practice-30-original": {
      prompt: P("<그림 1>과 같이 그려서 오린 후 <그림 2>와 같이 입체도형을 만들었다. 각 ㉠의 크기를 구하여라. (단, 원주율: 3)") + fig30,
      answer: "135°",
      solution: P("<그림 1>에서 반지름이 20cm인 부채꼴의 중심각이 ㉠이고, 반지름이 12cm인 부채꼴의 중심각은 360°−㉠이다. 두 부채꼴의 호의 길이는 같아 20×㉠=12×(360°−㉠)이다. 32×㉠=4320°이므로 ㉠=135°이다.")
    },
    "6-2s-u6-practice-31-original": {
      prompt: P("오른쪽 그림은 밑면의 반지름이 3cm이고 모선의 길이가 10cm인 원뿔이다. 이 원뿔을 바닥에 놓고 점 ㄱ을 중심으로 3바퀴 굴렸을 때 옆면이 움직인 부분의 넓이를 구하여라. (단, 원주율: 3.14)") + fig31,
      answer: "282.6cm²",
      solution: P("3바퀴 굴리는 동안 밑면의 둘레가 지나간 길이는 3×2×3.14×3=56.52cm이다. 점 ㄱ을 중심으로 반지름 10cm인 원의 둘레는 10×2×3.14=62.8cm이므로 이 원의 56.52÷62.8=0.9만큼 움직인다. 넓이는 10×10×3.14×0.9=282.6cm²이다.")
    },
    "6-2s-u6-practice-36-original": {
      prompt: P("아래 오른쪽 회전체는 직각삼각형을 한 직선을 회전축으로 하여 한 번 돌려 얻은 것이다. 다음 중에 회전축을 찾아 써라.") + fig36,
      answer: "②",
      solution: P("회전체의 윗면의 지름이 1cm이므로 윗면의 반지름은 0.5cm이다. 직각삼각형의 세로 변에서 0.5cm 떨어진 오른쪽 선이 회전축이다. 선 ①, ②, ③, ④, ⑤는 0.5cm 간격이므로 ①에서 한 칸 떨어진 ②가 회전축이다.")
    }
  });


  /* 7차(2026-12-14, 3차 규칙): 확인학습 46·66·69, 본책 예제 1-4·2-3 */
  const fig46 = svg("0 0 340 200", "회전축 가로선 위쪽 1cm에 놓인 가로 5cm 세로 2cm의 직사각형", `
    <rect x="90" y="34" width="160" height="64" fill="#8e8e8e" stroke="#222" stroke-width="1.8"/>
    ${S("M40 130H310", 1.6)}
    ${T(160, 26, "5cm", 14, "middle")}${T(260, 70, "2cm", 14)}${T(260, 120, "1cm", 14)}`, 340);
  const pj = (u, v, h) => [50 + 12.5 * u + 7.5 * v, 215 - 12.5 * h - 5.6 * v];
  const fig66 = (() => {
    const pt = (u, v, h) => pj(u, v, h).map(n => n.toFixed(1)).join(" ");
    const arc = h => { let d = ""; for (let a = 0; a <= 90; a += 6) { const r = a * Math.PI / 180; d += `${a ? "L" : "M"}${pt(8 * Math.cos(r), 8 * Math.sin(r), h)}`; } return d; };
    const arcR = h => { let d = ""; for (let a = 90; a >= 0; a -= 6) { const r = a * Math.PI / 180; d += `L${pt(8 * Math.cos(r), 8 * Math.sin(r), h)}`; } return d; };
    return svg("0 0 300 250", "한 모서리 8cm인 정육면체에서 밑면이 반지름 8cm인 원의 4분의 1인 기둥 모양을 잘라낸 입체도형", `
      ${D(`M${pt(0, 0, 0)}L${pt(0, 0, 8)}M${pt(0, 8, 0)}L${pt(0, 8, 8)}M${pt(0, 0, 0)}L${pt(8, 0, 0)}M${pt(0, 0, 0)}L${pt(0, 8, 0)}M${pt(0, 0, 8)}L${pt(8, 0, 8)}M${pt(0, 0, 8)}L${pt(0, 8, 8)}`, 1.3)}
      <path d="${arc(0)}${arcR(8)}Z" fill="#c9c9c9" stroke="#222" stroke-width="2"/>
      <path d="${arc(8)}L${pt(0, 8, 8)}L${pt(8, 8, 8)}L${pt(8, 0, 8)}Z" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
      <path d="M${pt(8, 0, 0)}L${pt(8, 8, 0)}L${pt(8, 8, 8)}L${pt(8, 0, 8)}Z" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
      ${T(160, 238, "8cm", 14)}`, 300);
  })();
  const fig69 = svg("0 0 300 250", "원기둥 아래에 원뿔이 붙은 입체도형, 원기둥의 높이 7cm, 모선 10cm, 8cm, 6cm", `
    <path d="M70 50V120L150 180L230 120V50Z" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
    ${S("M70 120A80 24 0 0 0 230 120", 1.6)}${D("M70 120A80 24 0 0 1 230 120")}
    <ellipse cx="150" cy="50" rx="80" ry="24" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    ${D("M236 54Q254 86 236 118")}${T(246, 92, "7cm", 14)}
    ${D("M64 126Q92 168 140 182")}${T(14, 160, "10cm", 14)}
    ${T(236, 166, "8cm", 14)}${S("M236 162Q220 160 206 152", 1.2)}${T(160, 204, "6cm", 14)}`, 300);
  const figE14 = svg("0 0 360 150", "맞닿게 붙여 놓은 밑면의 반지름 3cm, 높이 8cm인 원기둥 6개", `
    <rect x="20" y="34" width="320" height="80" rx="12" fill="#8e8e8e" stroke="#222" stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${(46.7 + 53.3 * i).toFixed(1)}" cy="34" rx="26.7" ry="10" fill="#e8e8e8" stroke="#222" stroke-width="1.6"/>`).join("")}
    ${S("M206 34L232 34", 1.6)}${dot(206, 34)}${T(214, 14, "3cm", 14)}
    ${D("M346 36Q358 76 346 112")}${T(318, 134, "8cm", 14)}`, 360);
  const fig23 = svg("0 0 240 220", "점 ㅇ을 중심으로 굴러가는 원뿔, 점선으로 그린 큰 원", `
    <circle cx="120" cy="110" r="95" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M29 90L120 110L29 130Z" fill="#8e8e8e" stroke="#222" stroke-width="1.6"/>
    <ellipse cx="29" cy="110" rx="6" ry="20" fill="#bdbdbd" stroke="#222" stroke-width="1.6"/>
    <circle cx="120" cy="110" r="3" fill="#fff" stroke="#222" stroke-width="1.4"/>`, 240);
  Object.assign(entries, {
    "6-2s-u6-practice-46-original": {
      prompt: P("다음 평면도형을 회전축을 중심으로 한 번 돌려 회전체를 만들었다. 이 회전체를 회전축에 수직인 평면으로 자른 단면의 둘레는 몇 cm인지 구하여라. (단, 원주율: 3.14)") + fig46,
      answer: "25.12cm",
      solution: P("직사각형은 회전축에서 1cm 떨어져 있고 폭이 2cm이므로 회전체는 속이 빈 원기둥이다. 회전축에 수직으로 자른 단면은 안쪽 반지름 1cm, 바깥쪽 반지름 1+2=3cm인 고리 모양이다. 안쪽 원의 둘레는 1×2×3.14=6.28cm, 바깥쪽 원의 둘레는 3×2×3.14=18.84cm이므로 단면의 둘레는 18.84+6.28=25.12cm이다.")
    },
    "6-2s-u6-practice-66-original": {
      prompt: P("다음 입체도형은 한 모서리가 8cm인 정육면체에서 원기둥의 일부를 잘라낸 것이다. 이 입체도형의 겉넓이를 구하여라. (단, 원주율: 3.14)") + fig66,
      answer: "256cm²",
      solution: P("잘라낸 부분은 밑면이 반지름 8cm인 원의 4분의 1이고 높이가 8cm인 모양이다. 굽은 면의 넓이는 8×2×3.14÷4×8=100.48cm², 남은 두 옆면은 정사각형이므로 8×8×2=128cm², 위와 아래 면은 각각 8×8−8×8×3.14÷4=13.76cm²이므로 두 면은 27.52cm²이다. 겉넓이는 100.48+128+27.52=256cm²이다.")
    },
    "6-2s-u6-practice-69-original": {
      prompt: P("다음은 어떤 평면도형의 한 변을 기준으로 한 바퀴 돌려 얻은 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (단, 원주율: 3.14)") + fig69,
      answer: "803.84cm²",
      solution: P("입체도형은 밑면의 반지름이 8cm인 원기둥 아래에 모선 10cm인 원뿔이 붙은 모양이다. 겉넓이는 윗면의 원, 원기둥의 옆면, 원뿔의 옆면의 합이다. 윗면은 8×8×3.14=200.96cm², 원기둥의 옆면은 8×2×3.14×7=351.68cm², 원뿔의 옆면은 8×10×3.14=251.2cm²이다. 겉넓이는 200.96+351.68+251.2=803.84cm²이다.")
    },
    "6-2s-u6-e1-example-4": {
      prompt: P("밑면의 반지름이 3cm이고 높이가 8cm인 원기둥 6개가 있다. 이 원기둥 6개를 오른쪽 그림과 같이 맞닿게 붙여 옆면을 포장지로 감싸서 붙이려고 한다. 필요한 포장지의 넓이는 몇 cm²인가? (단, 겹쳐서 붙이는 부분은 생각하지 않으며 원주율은 3.14로 계산한다.)") + figE14,
      answer: "630.72cm²",
      solution: P("포장지가 감싸는 길이는 곧은 부분과 굽은 부분으로 나눈다. 곧은 부분은 앞뒤 두 줄이며 각각 원의 중심 사이 거리 3×2=6cm가 5개이므로 6×5=30cm씩 모두 60cm이다. 굽은 부분은 양 끝의 반원 2개를 합친 원 1개의 둘레로 3×2×3.14=18.84cm이다. 감싸는 길이는 60+18.84=78.84cm이고 높이가 8cm이므로 포장지의 넓이는 78.84×8=630.72cm²이다.")
    },
    "6-2s-u6-e2-example-3": {
      prompt: P("오른쪽 그림은 밑면의 둘레의 길이가 62.8cm인 원뿔을 평면 위에서 굴려서 도형을 만들었다. 원뿔은 점 ㅇ을 중심으로 3회전하여 처음의 위치에 돌아왔다면 모선의 길이는 몇 cm인가? (단, 원주율: 3.14)") + fig23,
      answer: "30cm",
      solution: P("원뿔이 3회전하는 동안 밑면의 둘레가 굴러간 길이는 62.8×3=188.4cm이다. 이 길이는 점 ㅇ을 중심으로 반지름이 모선인 큰 원의 둘레와 같다. 모선×2×3.14=188.4이므로 모선은 188.4÷3.14÷2=30cm이다.")
    }
  });

  /* 8차(2026-12-14, 사용자 원본 판독 결정): 확인학습 13·39·40·42·44·47·52·54·65·67·71, 본책 예제 1-3.
     그림은 인쇄된 것만 그린다(학생의 ×표·덧그림 제외). */
  const dblCone = (aria) => svg("0 0 300 250", aria, `
    <path d="M150 14L95 118L150 222L205 118Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    ${D("M95 118A55 15 0 0 1 205 118")}${S("M95 118A55 15 0 0 0 205 118")}
    ${S("M150 14V222", 1.4)}${S("M95 118H150", 1.6)}
    ${T(8, 34, "15cm", 15)}${S("M52 40Q110 50 148 66", 1.2)}
    ${D("M158 12Q214 40 212 112", 1.4)}${T(224, 62, "17cm", 15)}
    ${T(8, 132, "8cm", 15)}${S("M44 126L95 119", 1.2)}
    ${T(214, 196, "15cm", 15)}${S("M210 190Q176 184 152 170", 1.2)}`, 300);
  const fig13 = svg("0 0 280 240", "정육면체 모양의 물통에 꼭 맞는 원기둥이 들어 있는 그림, 6cm 표시", `
    <path d="M40 100H160V210H40Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <path d="M40 100L90 60H210L160 100Z" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    <path d="M160 100L210 60V170L160 210Z" fill="#6a6a6a" stroke="#222" stroke-width="2"/>
    ${D("M79 80V190M171 80V190")}${D("M79 190A46 14 0 0 0 171 190")}
    <ellipse cx="125" cy="80" rx="46" ry="14" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${T(216, 200, "6cm", 15)}`, 280);
  const fig40 = svg("0 0 240 240", "구와 지름 24cm, 중심을 지나지 않는 선 15cm, 18cm", `
    <circle cx="120" cy="120" r="90" fill="#c8c8c8" stroke="#222" stroke-width="2"/>
    ${D("M30 120A90 24 0 0 1 210 120")}${S("M30 120A90 24 0 0 0 210 120")}
    ${S("M30 120H210", 1.6)}${T(40, 138, "24cm", 14)}
    ${S("M62 158H178", 1.6)}${T(120, 150, "15cm", 13, "middle")}
    ${S("M85 190H155", 1.6)}${T(120, 206, "18cm", 13, "middle")}`, 240);
  const fig42 = svg("0 0 260 240", "구와 구 위의 점 ㄴ, ㄷ, 구의 중심 ㄱ, 18cm", `
    <circle cx="110" cy="120" r="90" fill="#777" stroke="#222" stroke-width="2"/>
    <path d="M110 120L162 46M110 120L162 194M162 46V194" fill="none" stroke="#fff" stroke-width="2"/>
    <circle cx="110" cy="120" r="3.2" fill="#fff" stroke="none"/>${dot(162, 46)}${dot(162, 194)}
    <text x="96" y="114" font-size="14" fill="#fff" stroke="none">ㄱ</text>
    ${T(170, 40, "ㄷ", 14)}${T(170, 212, "ㄴ", 14)}
    ${T(206, 130, "18cm", 14)}${S("M204 124Q184 124 166 120", 1.2)}`, 260);
  const fig47 = svg("0 0 520 230", "회전체 ㉮와 ㉯, ㉮는 두 원뿔을 꼭짓점끼리 붙인 모양 6cm 9cm, ㉯는 원기둥 아래 원뿔대 5cm 7cm 11cm 10cm", `
    ${T(24, 24, "㉮", 17)}
    <path d="M58 40L110 125L162 40Z" fill="#8a8a8a" stroke="none"/><path d="M58 210L110 125L162 210Z" fill="#8a8a8a" stroke="none"/>
    <path d="M58 40L110 125L162 40M58 210L110 125L162 210" fill="none" stroke="#222" stroke-width="2"/>
    <ellipse cx="110" cy="40" rx="52" ry="14" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    ${D("M58 210A52 14 0 0 1 162 210")}${S("M58 210A52 14 0 0 0 162 210")}
    ${S("M110 18V232", 1.5)}${S("M110 40H162", 1.6)}${T(168, 34, "6cm", 14)}
    ${T(118, 90, "9cm", 14)}${T(118, 176, "9cm", 14)}${S("M110 210H162", 1.6)}${T(168, 204, "6cm", 14)}
    ${T(270, 24, "㉯", 17)}
    <path d="M340 60V116L300 148A80 20 0 0 0 460 148L420 116V60Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    ${D("M300 148A80 20 0 0 1 460 148", 1.4)}${S("M340 116A40 12 0 0 0 420 116", 1.6)}
    <ellipse cx="380" cy="60" rx="40" ry="12" fill="#d8d8d8" stroke="#222" stroke-width="2"/>
    ${S("M340 60H380", 1.6)}${T(292, 46, "5cm", 14)}${S("M326 42L345 57", 1.2)}
    ${D("M336 64Q322 90 336 114")}${T(294, 95, "7cm", 14)}
    ${S("M380 60V148", 1.8)}${S("M375 68L380 60L385 68M375 140L380 148L385 140", 1.6)}${T(390, 104, "11cm", 14)}
    ${S("M380 148H460", 1.6)}${T(394, 190, "10cm", 14)}${S("M404 180L424 150", 1.2)}`, 520);
  const fig52 = svg("0 0 250 280", "선분 ㄷㄹ을 대칭축으로 하는 선대칭도형, 직선 ㄱㄴ을 회전축으로 함, 3cm, 8cm", `
    <path d="M60 40H99V66L190 144L99 222V248H60Z" fill="#555" stroke="#222" stroke-width="2"/>
    ${S("M60 20V268", 1.6)}
    ${T(48, 18, "ㄱ", 14, "end")}${T(48, 276, "ㄴ", 14, "end")}${T(104, 36, "3cm", 14)}
    ${T(54, 70, "ㅁ", 13, "end")}${T(54, 148, "ㄷ", 13, "end")}${T(54, 226, "ㅂ", 13, "end")}${T(196, 148, "ㄹ", 14)}
    ${D("M50 40Q8 92 50 144", 1.4)}${T(0, 100, "8cm", 14)}`, 250);
  const fig65 = svg("0 0 330 260", "밑면의 반지름이 14cm인 큰 원기둥 위에 밑면의 반지름이 7cm인 작은 원기둥을 올려놓은 입체도형, 높이 15cm, 15cm", `
    <path d="M20 120V200A90 26 0 0 0 200 200V120Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    <ellipse cx="110" cy="120" rx="90" ry="26" fill="#bdbdbd" stroke="#222" stroke-width="2"/>
    <path d="M65 40V120A45 13 0 0 0 155 120V40Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <ellipse cx="110" cy="40" rx="45" ry="13" fill="#d0d0d0" stroke="#222" stroke-width="2"/>
    ${D("M162 44Q180 80 162 118", 1.4)}${T(184, 86, "15cm", 15)}
    ${D("M206 124Q226 164 206 200", 1.4)}${T(224, 168, "15cm", 15)}`, 330);
  const fig71 = svg("0 0 330 290", "큰 원기둥 윗면에 반지름 2cm, 4cm인 원기둥 모양의 구멍이 있는 입체도형, 높이 25cm, 구멍 깊이 17cm, 아래 반지름 9cm", `
    <path d="M85 50V220A75 20 0 0 0 235 220V50Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    ${D("M85 220A75 20 0 0 1 235 220", 1.4)}
    <ellipse cx="160" cy="50" rx="75" ry="20" fill="#e0e0e0" stroke="#222" stroke-width="2"/>
    <ellipse cx="125" cy="52" rx="14" ry="5" fill="#555" stroke="#222" stroke-width="1.6"/>
    <ellipse cx="192" cy="54" rx="27" ry="8" fill="#555" stroke="#222" stroke-width="1.6"/>
    ${S("M125 52H139", 1.4)}${S("M192 54H219", 1.4)}
    ${T(30, 22, "2cm", 14)}${S("M62 24L120 46", 1.2)}${T(262, 24, "4cm", 14)}${S("M260 28L208 50", 1.2)}
    ${D("M80 54Q40 140 80 224")}${T(4, 142, "25cm", 14)}
    ${D("M236 54H300")}${D("M236 169H300")}${S("M270 54V169", 1.4)}${T(276, 118, "17cm", 14)}
    ${S("M160 220H235", 1.6)}${T(262, 244, "9cm", 14)}${S("M258 238L224 222", 1.2)}`, 330);
  const fig39 = svg("0 0 460 250", "두 회전체 가와 나, 가는 두 원뿔을 밑면끼리 붙인 모양으로 반지름 6cm와 위 원뿔의 높이 ㉠, 나는 반지름 6cm 높이 9cm인 원기둥", `
    ${T(34, 24, "가", 18)}
    <path d="M110 20L50 125L110 230L170 125Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    ${D("M50 125A60 16 0 0 1 170 125")}${S("M50 125A60 16 0 0 0 170 125")}
    ${S("M110 12V238", 1.5)}${S("M50 125H110", 1.6)}${T(8, 150, "6cm", 14)}${T(118, 76, "㉠", 15)}
    ${T(254, 24, "나", 18)}
    <path d="M280 70V160A60 17 0 0 0 400 160V70Z" fill="#d0d0d0" stroke="#222" stroke-width="2"/>
    ${D("M280 160A60 17 0 0 1 400 160", 1.4)}
    <ellipse cx="340" cy="70" rx="60" ry="17" fill="#eee" stroke="#222" stroke-width="2"/>
    ${S("M280 70H340", 1.6)}${T(292, 100, "6cm", 14)}
    ${D("M404 74Q424 115 404 158", 1.4)}${T(414, 122, "9cm", 14)}`, 460);
  const fig44 = svg("0 0 440 240", "가운데에 구멍이 뚫린 그릇 모양 회전체와 회전축, 단면을 그릴 빈 상자", `
    <path d="M25 60L58 175A42 12 0 0 0 142 175L175 60Z" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    <ellipse cx="100" cy="60" rx="75" ry="20" fill="#bdbdbd" stroke="#222" stroke-width="2"/>
    <ellipse cx="100" cy="60" rx="14" ry="5" fill="#fff" stroke="#222" stroke-width="1.6"/>
    ${S("M100 28V218", 1.5)}${arrowR(210, 120)}
    <rect x="250" y="14" width="176" height="210" rx="14" fill="#fff" stroke="#222" stroke-width="2"/>`, 440);
  const figE13 = svg("0 0 420 260", "원기둥의 점 ㄱ에서 점 ㄴ까지 팽팽하게 감은 실, 높이 30cm, 밑면의 반지름 8cm", `
    <path d="M50 50V210A60 18 0 0 0 170 210V50Z" fill="#bdbdbd" stroke="#222" stroke-width="2"/>
    ${D("M50 210A60 18 0 0 1 170 210", 1.4)}
    <ellipse cx="110" cy="50" rx="60" ry="18" fill="#e8e8e8" stroke="#222" stroke-width="2"/>
    ${S("M50 50C70 92 140 112 170 124", 2.4)}${D("M170 124C172 160 110 196 50 210", 2)}
    ${T(26, 46, "ㄱ", 14, "end")}${T(26, 216, "ㄴ", 14, "end")}${dot(50, 50)}${dot(50, 210)}
    ${D("M176 54Q196 130 176 208")}${T(200, 134, "30cm", 14)}
    ${S("M110 210H170", 1.6)}${dot(110, 210)}${T(150, 246, "8cm", 14)}${S("M146 238L140 214", 1.2)}`, 420);
  Object.assign(entries, {
    "6-2s-u6-practice-13-original": {
      prompt: P("오른쪽 그림과 같이 정육면체 모양의 물통에 꼭 맞는 원기둥이 있다. 이 원기둥의 높이를 구하여라. (단, 물통의 두께는 무시한다.)") + fig13,
      answer: "12cm",
      solution: P("원기둥이 정육면체 모양의 물통에 꼭 맞으므로 원기둥의 밑면의 지름과 높이는 모두 정육면체의 한 모서리와 같다. 그림의 6cm는 원기둥의 밑면의 반지름이므로 지름은 6×2=12cm이고, 따라서 원기둥의 높이는 12cm이다.")
    },
    "6-2s-u6-practice-40-original": {
      prompt: P("다음 구를 위에서 본 모양의 둘레는 몇 cm인가? (원주율: 3)") + fig40,
      answer: "72cm",
      solution: P("구를 위에서 본 모양은 원이고, 이 원의 지름은 구의 지름과 같다. 구의 중심을 지나는 24cm가 구의 지름이고 15cm, 18cm는 중심을 지나지 않는 선이므로 지름이 아니다. 따라서 위에서 본 모양의 둘레는 24×3=72cm이다.")
    },
    "6-2s-u6-practice-42-original": {
      prompt: P("다음 구에서 삼각형 ㄱㄴㄷ의 둘레는 40cm이다. 이 구를 위에서 본 모양의 넓이는 몇 cm²인지 구하여라. (원주율: 3.14)") + fig42,
      answer: "379.94cm²",
      solution: P("점 ㄱ은 구의 중심이고 점 ㄴ, ㄷ은 구 위의 점이므로 변 ㄱㄴ과 변 ㄱㄷ은 구의 반지름이고 변 ㄴㄷ은 18cm이다. 삼각형의 둘레가 40cm이므로 반지름 2개의 합은 40−18=22cm이고 반지름은 22÷2=11cm이다. 구를 위에서 본 모양은 반지름이 11cm인 원이므로 넓이는 11×11×3.14=379.94cm²이다.")
    },
    "6-2s-u6-practice-47-original": {
      prompt: P("두 회전체 ㉮와 ㉯를 각각 회전축을 품은 평면으로 잘랐을 때 생기는 두 단면의 넓이의 차는 몇 cm²인가?") + fig47,
      answer: "22cm²",
      solution: P("㉮의 단면은 밑변이 6×2=12cm, 높이가 9cm인 삼각형 2개이므로 넓이는 12×9÷2×2=108cm²이다. ㉯의 단면은 가로 5×2=10cm, 세로 7cm인 직사각형과 윗변 10cm, 아랫변 20cm, 높이 11−7=4cm인 사다리꼴로 이루어져 있다. 직사각형은 10×7=70cm², 사다리꼴은 (10+20)×4÷2=60cm²이므로 ㉯의 단면의 넓이는 70+60=130cm²이다. 두 단면의 넓이의 차는 130−108=22cm²이다.")
    },
    "6-2s-u6-practice-52-original": {
      prompt: P("오른쪽 도형은 선분 ㄷㄹ을 대칭축으로 하는 선대칭도형이다. 오른쪽 도형을 직선 ㄱㄴ을 축으로 하여 한 바퀴 돌려 만든 입체도형을 회전축에 수직인 평면으로 자를 때 생기는 가장 큰 단면의 지름이 20cm이다. 오른쪽 도형의 넓이가 90cm²일 때, 선분 ㅁㅂ의 길이를 구하여라.") + fig52,
      answer: "12cm",
      solution: P("가장 큰 단면의 지름이 20cm이므로 점 ㄹ은 회전축에서 20÷2=10cm 떨어져 있다. 맨 위에서 점 ㄷ까지가 8cm이고 도형이 선대칭이므로 전체 높이는 8×2=16cm이다. 회전축에 붙은 폭 3cm인 직사각형 부분의 넓이는 3×16=48cm²이므로 삼각형 ㅁㄹㅂ의 넓이는 90−48=42cm²이다. 이 삼각형의 높이는 10−3=7cm이므로 밑변 ㅁㅂ은 42×2÷7=12cm이다.")
    },
    "6-2s-u6-practice-54-original": {
      prompt: P("오른쪽 입체도형을 회전축을 품은 평면으로 자른 단면을 그리고, 단면의 넓이를 구하여라.") + dblCone("밑면이 같은 두 원뿔을 붙인 입체도형, 높이 15cm 두 개, 모선 17cm, 밑면의 반지름 8cm"),
      answer: "단면은 마름모, 넓이는 240cm²",
      contract: "multi-part",
      solution: P("회전축을 품은 평면으로 자른 단면은 두 원뿔의 단면인 이등변삼각형 두 개를 붙인 마름모 모양이다. 마름모의 한 대각선은 두 원뿔의 높이의 합 15+15=30cm이고, 다른 대각선은 밑면의 지름 8×2=16cm이다. 따라서 단면의 넓이는 30×16÷2=240cm²이다.")
    },
    "6-2s-u6-practice-65-original": {
      prompt: P("오른쪽 그림은 밑면의 반지름이 14cm인 큰 원기둥 위에 밑면의 반지름이 7cm인 작은 원기둥을 올려놓은 것이다. 이 입체도형의 겉넓이는 몇 cm²인가? (단, 원주율: 3)") + fig65,
      answer: "3066cm²",
      solution: P("큰 원기둥의 아랫면은 14×14×3=588cm²이다. 위에서 보면 큰 원 안에 작은 원이 들어 있으므로 위쪽의 면들을 합친 넓이도 큰 원과 같은 14×14×3=588cm²이다. 큰 원기둥의 옆면은 14×2×3×15=1260cm², 작은 원기둥의 옆면은 7×2×3×15=630cm²이다. 겉넓이는 588+588+1260+630=3066cm²이다.")
    },
    "6-2s-u6-practice-67-original": {
      prompt: P("오른쪽 입체도형은 밑면의 크기가 같은 두 원뿔을 붙여서 만든 것이다. 이 입체도형의 겉넓이를 구하여라. (단, 원주율: 3.1)") + dblCone("밑면의 크기가 같은 두 원뿔을 붙인 입체도형, 15cm 두 개, 모선 17cm, 밑면의 반지름 8cm"),
      answer: "843.2cm²",
      solution: P("붙인 밑면은 겉에 드러나지 않으므로 겉넓이는 두 원뿔의 옆면의 합이다. 원뿔의 밑면의 반지름이 8cm이고 모선이 17cm이므로 한 원뿔의 옆면은 8×17×3.1=421.6cm²이다. 두 원뿔의 크기가 같으므로 겉넓이는 421.6×2=843.2cm²이다.")
    },
    "6-2s-u6-practice-71-original": {
      prompt: P("오른쪽 입체도형은 큰 원기둥에서 작은 원기둥 2개를 뺀 것이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3)") + fig71,
      answer: "2520cm²",
      solution: P("큰 원기둥의 밑면의 반지름은 9cm, 높이는 25cm이다. 반지름 2cm인 구멍은 끝까지 뚫려 있어 위와 아래 면에서 2×2×3=12cm²씩 빠지고, 반지름 4cm인 구멍은 바닥이 생겨 넓이가 그대로이다. 그래서 위와 아래 면의 넓이는 (9×9×3−2×2×3)×2=462cm²이다. 바깥 옆면은 9×2×3×25=1350cm², 반지름 2cm인 구멍의 안쪽 옆면은 2×2×3×25=300cm², 반지름 4cm인 구멍의 안쪽 옆면은 깊이가 17cm이므로 4×2×3×17=408cm²이다. 겉넓이는 462+1350+300+408=2520cm²이다.")
    },
    "6-2s-u6-practice-39-original": {
      prompt: P("두 회전체 가, 나는 넓이가 같은 평면도형을 각각 한 변을 회전축으로 하여 한 번 돌려 얻은 것이다. ㉠의 길이는 몇 cm인가? (원주율: 3.14)") + fig39,
      answer: "9cm",
      solution: P("나는 가로 6cm, 세로 9cm인 직사각형을 한 변을 축으로 돌린 것이므로 평면도형의 넓이는 6×9=54cm²이다. 가는 두 원뿔의 높이가 같은 삼각형을 돌린 것이고, 삼각형의 밑변은 회전축 위의 ㉠+㉠, 높이는 6cm이다. 넓이가 같으므로 ㉠×2×6÷2=54이고 ㉠×6=54이므로 ㉠은 54÷6=9cm이다.")
    },
    "6-2s-u6-practice-44-original": {
      prompt: P("다음 회전체를 회전축을 품은 평면으로 자른 단면을 그려 보아라.") + fig44,
      answer: "회전축 양쪽에 떨어진 사다리꼴 두 개",
      contract: "diagram",
      solution: P("회전체는 가운데에 원기둥 모양의 구멍이 아래까지 뚫린 원뿔대이다. 회전축을 품은 평면으로 자르면 구멍이 있는 가운데는 비어 있고, 회전축의 양쪽에 위가 넓고 아래가 좁은 사다리꼴이 하나씩 생긴다. 두 사다리꼴은 회전축을 가운데에 두고 서로 대칭이다.")
    },
    "6-2s-u6-e1-example-3": {
      prompt: P("오른쪽과 같이 원기둥의 점 ㄱ에서 점 ㄴ까지 팽팽하게 실을 감았다. 옆면에서 실을 감은 아래쪽 부분의 넓이를 구하여라. (원주율: 3.1)") + figE13,
      answer: "744cm²",
      solution: P("그림의 8cm는 밑면의 반지름이므로 밑면의 둘레는 8×2×3.1=49.6cm이고 옆면의 넓이는 49.6×30=1488cm²이다. 실이 한 바퀴를 감으면 옆면을 펼쳤을 때 실은 직사각형의 대각선이 되고, 대각선은 직사각형의 넓이를 반으로 나눈다. 아래쪽 부분의 넓이는 옆면의 절반이므로 1488÷2=744cm²이다.")
    }
  });

  /* 9차(2026-12-15, 3차 규칙 넷째 몫): 본책 개념탐구 3·4, 예제 3-1·3-3·3-4·4-1~4-4, Mission 3.
     그림은 인쇄된 것만 그린다(학생의 필기·빗금·덧그림 제외). */
  const spin = (cx, cy) => `<path d="M${cx - 16} ${cy}A16 5 0 1 1 ${cx + 16} ${cy}" fill="none" stroke="#222" stroke-width="1.6"/><path d="M${cx + 10} ${cy - 5}l6 5-8 2" fill="none" stroke="#222" stroke-width="1.6"/>`;
  const rmark = (x, y, dx, dy) => `<path d="M${x + dx} ${y}V${y + dy}H${x}" fill="none" stroke="#222" stroke-width="1.3"/>`;
  const figX3 = svg("0 0 300 250", "회전축 가를 중심으로 돌린 회전체: 위와 아래의 반지름 9cm, 가운데 잘록한 곳 ㄱ, 위에서 ㄱ까지 4cm", `
    ${S("M150 30V244", 1.5)}${spin(150, 30)}${T(150, 16, "가", 15, "middle")}
    ${S("M50 66L116 128L50 190M250 66L184 128L250 190", 2)}
    ${S("M50 66H250", 1.8)}${S("M50 66A100 15 0 0 1 250 66", 1.8)}
    ${S("M116 128A34 9 0 0 0 184 128", 1.8)}${D("M116 128A34 9 0 0 1 184 128", 1.4)}
    ${S("M50 190A100 15 0 0 0 250 190", 1.8)}${D("M50 190A100 15 0 0 1 250 190", 1.4)}
    ${D("M52 60Q100 40 148 56", 1.5)}${T(76, 46, "9cm", 14)}
    ${rmark(150, 66, 10, 10)}${S("M116 128H150", 1.5)}${rmark(150, 128, 10, 10)}
    ${D("M164 68Q178 98 164 126", 1.5)}${T(172, 102, "4cm", 14)}
    ${T(108, 122, "ㄱ", 17, "end")}`, 300);
  const figE31 = svg("0 0 460 250", "축 위의 평행사변형(색칠한 평면도형)과 화살표, 겨냥도를 그릴 빈 상자", `
    <path d="M110 40H188L110 178H32Z" fill="#b8b8b8" stroke="#222" stroke-width="2"/>
    ${S("M110 20V238", 1.6)}${spin(110, 20)}
    ${arrowR(222, 112)}
    <rect x="290" y="26" width="150" height="196" rx="14" fill="#fff" stroke="#222" stroke-width="2"/>`, 460);
  const figE33 = svg("0 0 300 270", "선분 ㄱㄴ을 축으로 돌린 입체도형: 위쪽 반지름 3cm, 아래쪽 반지름 8cm, 위에서 4cm 아래에 꼭짓점이 있는 원뿔 모양 홈, 그 아래 6cm", `
    ${S("M150 22V258", 1.5)}${T(158, 22, "ㄱ", 14)}${T(158, 266, "ㄴ", 14)}
    <path d="M116 58L60 214A90 22 0 0 0 240 214L184 58Z" fill="#d9d9d9" stroke="#222" stroke-width="2"/>
    ${D("M60 214A90 22 0 0 1 240 214", 1.5)}
    <ellipse cx="150" cy="58" rx="34" ry="8" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${S("M116 58L150 118L184 58", 2.4)}
    ${S("M150 58H184", 1.5)}${rmark(150, 58, 10, 10)}${T(104, 38, "3cm", 14, "end")}${S("M106 42L128 54", 1.2)}
    ${D("M162 62Q176 90 162 114", 1.4)}${T(172, 92, "4cm", 14)}
    ${D("M162 124Q178 170 162 210", 1.4)}${T(172, 170, "6cm", 14)}
    ${D("M62 214H150", 1.5)}${rmark(150, 214, -10, -10)}${T(86, 252, "8cm", 14)}`, 300);
  const figE34 = svg("0 0 460 250", "회전체 ㉮: 밑면의 반지름 4cm 높이 7cm인 원기둥, 회전체 ㉯: 밑면의 지름 14cm인 원뿔", `
    ${T(18, 26, "㉮", 15)}${T(236, 26, "㉯", 15)}
    ${cyl(100, 52, 48, 14, 130, "#b0b0b0")}${S("M100 24V232", 1.4)}
    ${D("M152 54Q168 118 152 184", 1.5)}${T(170, 122, "7cm", 14)}
    ${S("M100 182H148", 1.6)}${dot(100, 182)}${S("M150 190L158 204", 1.2)}${T(150, 222, "4cm", 14)}
    <path d="M336 28L236 196A100 26 0 0 0 436 196Z" fill="#a8a8a8" stroke="#222" stroke-width="2"/>
    ${D("M236 196A100 26 0 0 1 436 196", 1.5)}
    ${S("M336 14V232", 1.4)}${S("M236 196H436", 1.6)}
    <rect x="306" y="178" width="60" height="18" fill="#fff"/>${T(336, 192, "14cm", 14, "middle")}`, 460);
  const figM3 = svg("0 0 420 230", "회전체 ㉮: 옆으로 누운 원기둥 길이 12cm, 회전체 ㉯: 원뿔, 8cm와 6cm 표시", `
    ${T(14, 30, "㉮", 15)}${T(236, 30, "㉯", 15)}
    <path d="M54 50H186A14 30 0 0 1 186 110H54A14 30 0 0 1 54 50Z" fill="#b0b0b0" stroke="#222" stroke-width="2"/>
    <ellipse cx="54" cy="80" rx="14" ry="30" fill="#e0e0e0" stroke="#222" stroke-width="2"/>
    ${D("M54 128Q120 140 186 128", 1.5)}${T(120, 152, "12cm", 14, "middle")}
    <path d="M330 22L260 130A70 18 0 0 0 400 130Z" fill="#a8a8a8" stroke="#222" stroke-width="2"/>
    ${D("M260 130A70 18 0 0 1 400 130", 1.5)}
    ${D("M330 22V130", 1.5)}${S("M260 130H400", 1.6)}${dot(330, 130)}
    ${T(296, 96, "8cm", 14)}${T(342, 170, "6cm", 14)}${S("M356 158L352 134", 1.2)}`, 420);
  /* 개념탐구 4: 원기둥(반지름 4cm, 높이 10cm)에서 중심각 120°, 깊이 6cm 조각을 위에서 떼어 낸 모양 */
  const notchCyl = (() => {
    const cx = 150, cy = 60, rx = 70, ry = 20, H = 140, d = 84;
    const p = t => [cx + rx * Math.cos(t * Math.PI / 180), cy + ry * Math.sin(t * Math.PI / 180)];
    const [bx, by] = p(120);
    return svg("0 0 300 260", "원기둥에서 중심각 120°인 조각을 위에서 6cm 깊이로 떼어 낸 입체도형, 반지름 4cm, 높이 10cm", `
      <path d="M80 ${cy}V${cy + H}A${rx} ${ry} 0 0 0 220 ${cy + H}V${cy}Z" fill="#a4a4a4" stroke="none"/>
      <path d="M220 ${cy}A${rx} ${ry} 0 0 1 ${bx} ${by}V${by + d}A${rx} ${ry} 0 0 0 220 ${cy + d}Z" fill="#fff" stroke="none"/>
      <path d="M${cx} ${cy}H220V${cy + d}H${cx}Z" fill="#f2f2f2" stroke="#222" stroke-width="2"/>
      <path d="M${cx} ${cy}L${bx} ${by}V${by + d}L${cx} ${cy + d}Z" fill="#dcdcdc" stroke="#222" stroke-width="2"/>
      <path d="M${cx} ${cy + d}H220A${rx} ${ry} 0 0 1 ${bx} ${by + d}Z" fill="#c8c8c8" stroke="#222" stroke-width="2"/>
      <path d="M${cx} ${cy}L${bx} ${by}A${rx} ${ry} 0 1 1 220 ${cy}Z" fill="#eaeaea" stroke="#222" stroke-width="2"/>
      <path d="M80 ${cy}V${cy + H}A${rx} ${ry} 0 0 0 220 ${cy + H}V${cy + d}" fill="none" stroke="#222" stroke-width="2"/>
      ${T(168, 54, "4cm", 14)}
      ${D("M72 66Q56 130 72 196", 1.5)}${T(14, 134, "10cm", 14)}
      ${D("M228 62Q244 100 230 140", 1.5)}${T(240, 108, "6cm", 14)}
      <path d="M${cx - 8} ${cy + d + 14}A12 5 0 0 0 ${cx + 12} ${cy + d + 8}" fill="none" stroke="#222" stroke-width="1.2"/>${T(150, cy + d + 38, "120°", 13)}`, 300);
  })();
  /* 예제 4-1: 부채꼴 기둥의 전개도 */
  const figE41 = svg("0 0 300 300", "입체도형의 전개도: 가운데 직사각형(왼쪽 10cm는 5cm씩 둘로 나뉨, 세로 8cm)과 위·아래의 중심각 150° 부채꼴, 반지름 5cm", `
    <path d="M109 70L109 116A46 46 0 0 0 132 30.2Z" fill="#f2f2f2" stroke="#222" stroke-width="2"/>
    <path d="M109 234L109 188A46 46 0 0 1 132 273.8Z" fill="#f2f2f2" stroke="#222" stroke-width="2"/>
    <rect x="20" y="116" width="194" height="72" fill="#fff" stroke="#222" stroke-width="2"/>
    ${S("M109 116V188", 2)}${D("M64.5 116V188", 1.5)}
    ${S("M40 192v6M44 192v6M85 192v6M89 192v6", 1.2)}
    <path d="M109 59A11 11 0 0 1 119 66" fill="none" stroke="#222" stroke-width="1.3"/>${S("M126 52L170 52", 1.2)}${T(172, 56, "150°", 14)}
    <path d="M109 245A11 11 0 0 0 119 238" fill="none" stroke="#222" stroke-width="1.3"/>${S("M126 252L170 252", 1.2)}${T(172, 256, "150°", 14)}
    ${D("M30 112Q70 96 108 110", 1.5)}${T(48, 98, "10cm", 14)}
    ${D("M114 120Q132 152 114 184", 1.5)}${T(130, 158, "8cm", 14)}
    ${T(88, 222, "5", 14)}`, 300);
  /* 예제 4-2: 원뿔대의 전개도 */
  const figE42 = svg("0 0 300 290", "원뿔대의 전개도: 반지름 15cm 중심각 120°인 부채꼴에서 작은 부채꼴을 뺀 옆면, 반지름 3cm인 작은 원, 큰 원", `
    <path d="M20.1 105L68.6 77A94 94 0 0 0 231.4 77L279.9 105A150 150 0 0 1 20.1 105Z" fill="#f2f2f2" stroke="#222" stroke-width="2"/>
    ${D("M68.6 77L150 30L231.4 77", 1.5)}
    <circle cx="150" cy="91" r="33" fill="#fff" stroke="#222" stroke-width="2"/>${S("M150 91H183", 1.5)}${dot(150, 91)}
    <circle cx="150" cy="223" r="43" fill="#fff" stroke="#222" stroke-width="2"/>${S("M150 223H193", 1.5)}${dot(150, 223)}
    ${D("M26 98Q60 30 138 24", 1.5)}${T(34, 40, "15cm", 14)}
    ${S("M166 56L214 40", 1.2)}${T(218, 44, "120°", 14)}
    ${S("M170 100Q176 118 156 130", 1.2)}${T(130, 146, "3cm", 14)}`, 300);
  /* 예제 4-3: 직사각형을 회전축으로 돌린 속이 빈 원기둥 */
  const figE43 = svg("-16 0 316 270", "직사각형(가로 7cm, 세로 15cm)과 회전축, 직사각형과 회전축 사이의 거리 1cm", `
    <path d="M30 56V210A96 14 0 0 0 222 210V56Z" fill="#fff" stroke="#222" stroke-width="1.6"/>
    ${D("M30 210A96 14 0 0 1 222 210", 1.3)}
    <ellipse cx="126" cy="56" rx="96" ry="14" fill="none" stroke="#222" stroke-width="1.6"/>
    <rect x="30" y="56" width="74" height="154" fill="#8f8f8f" stroke="#222" stroke-width="2"/>
    <ellipse cx="126" cy="56" rx="22" ry="6" fill="#fff" stroke="#222" stroke-width="1.6"/>
    ${D("M104 56V210M148 56V210", 1.3)}${D("M104 210A22 6 0 0 0 148 210", 1.2)}
    ${S("M126 24V246", 1.6)}${spin(126, 22)}
    ${T(40, 36, "7cm", 14)}${D("M26 60Q16 134 26 206", 1.5)}${T(-16, 142, "15cm", 14)}
    ${S("M150 222L176 244", 1.2)}${T(172, 258, "1cm", 14)}`, 300);
  /* 예제 4-4: 정사각형 밑면에서 반지름 5cm인 원의 1/4씩 네 모서리를 잘라낸 기둥 */
  const figE44 = (() => {
    const F0 = [60, 70], G0 = [180, 70], H0 = [230, 40], I0 = [110, 40], hgt = 100;
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
    const arcPts = (C, a, b, dy = 0, rev = false) => {
      const pts = [];
      for (let k = 0; k <= 12; k++) { const t = (k / 12) * Math.PI / 2; pts.push([C[0] + a[0] * Math.cos(t) + b[0] * Math.sin(t), C[1] + a[1] * Math.cos(t) + b[1] * Math.sin(t) + dy]); }
      return rev ? pts.reverse() : pts;
    };
    const M1 = mid(F0, G0), M2 = mid(G0, H0), M3 = mid(H0, I0), M4 = mid(I0, F0);
    const fArc = (dy, rev) => arcPts(F0, sub(M4, F0), sub(M1, F0), dy, rev);
    const gArc = (dy, rev) => arcPts(G0, sub(M1, G0), sub(M2, G0), dy, rev);
    const hArc = (dy, rev) => arcPts(H0, sub(M2, H0), sub(M3, H0), dy, rev);
    const iArc = (dy, rev) => arcPts(I0, sub(M3, I0), sub(M4, I0), dy, rev);
    const poly = pts => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
    const top = poly([...fArc(0), ...gArc(0), ...hArc(0), ...iArc(0)].slice()) + "Z";
    const front = poly([...fArc(0), ...gArc(0), ...gArc(hgt, true), ...fArc(hgt, true)]) + "Z";
    const box = `<path d="M${F0} L${G0} L${H0} L${I0} Z" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 4"/>` +
      `<path d="M${F0[0]} ${F0[1] + hgt}L${G0[0]} ${G0[1] + hgt}L${H0[0]} ${H0[1] + hgt}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 4"/>` +
      `<path d="M${F0}V${F0[1] + hgt}M${G0}V${G0[1] + hgt}M${H0}V${H0[1] + hgt}M${I0}V${I0[1] + hgt}M${I0[0]} ${I0[1] + hgt}L${F0[0]} ${F0[1] + hgt}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4 4"/>`;
    return svg("0 0 300 230", "정사각형 밑면(한 변 10cm)의 네 모서리를 반지름 5cm인 원의 4분의 1만큼씩 잘라낸 높이 15cm의 기둥", `
      ${box}
      <path d="${front}" fill="#8a8a8a" stroke="#222" stroke-width="1.8"/>
      <path d="${top}" fill="#ececec" stroke="#222" stroke-width="1.8"/>
      ${T(20, 56, "5cm", 14)}${S("M44 60L60 70", 1.2)}
      ${D("M240 44Q262 100 238 150", 1.5)}${T(250, 104, "15cm", 14)}
      ${S(`M${M1[0]} ${M1[1]}V${M1[1] + hgt}M${M4[0]} ${M4[1]}V${M4[1] + hgt}`, 1.6)}
      ${T(98, 196, "10cm", 14)}${T(206, 168, "10cm", 14)}`, 300);
  })();

  Object.assign(entries, {
    "6-2s-u6-e3-exploration": {
      prompt: P("오른쪽 평면도형은 선분 ㄱㄴ에 대하여 선대칭도형이다. 이 평면도형을 직선 가를 회전축으로 하여 한 번 돌려서 회전체를 얻었다. 이 회전체를 회전축에 수직인 평면으로 잘랐을 때 생기는 가장 작은 단면의 넓이는 28.26cm²이다. 이 회전체를 회전축을 품은 평면으로 잘랐을 때 생기는 단면의 넓이를 구하여라. (단, 원주율: 3.14)") + figX3,
      answer: "96cm²",
      solution: P("회전축에 수직인 가장 작은 단면은 가운데 잘록한 곳의 원이다. 이 원의 반지름을 □cm라 하면 □×□×3.14=28.26이므로 □×□=9, □=3cm이다. 회전축을 품은 평면으로 자른 단면은 위쪽과 아래쪽이 같은 사다리꼴 2개이다. 사다리꼴의 윗변은 9×2=18cm, 아랫변은 3×2=6cm, 높이는 4cm이므로 한 개의 넓이는 (18+6)×4÷2=48cm²이다. 따라서 단면의 넓이는 48×2=96cm²이다.")
    },
    "6-2s-u6-e3-example-1": {
      prompt: P("오른쪽 도형을 회전축을 중심으로 1회전 시켰을 때, 만들어지는 입체도형의 겨냥도를 그려 보아라.") + figE31,
      answer: "위와 아래의 원이 같고 가운데가 잘록한 모양(두 원뿔대를 맞붙인 모양)",
      contract: "diagram",
      solution: P("색칠한 평면도형은 평행사변형이다. 회전축의 오른쪽 삼각형을 돌리면 위쪽에 밑면이 있고 아래로 뾰족해지는 원뿔이, 왼쪽 삼각형을 돌리면 아래쪽에 밑면이 있고 위로 뾰족해지는 원뿔이 생기며 두 원뿔이 겹친다. 겹친 입체도형은 위와 아래의 원이 같고, 가운데 원은 위·아래 원의 반인 잘록한 모양이다.")
    },
    "6-2s-u6-e3-example-3": {
      prompt: P("오른쪽 평면도형을 선분 ㄱㄴ을 기준으로 한 바퀴 돌려 입체도형을 만들었다. 만든 입체도형을 선분 ㄱㄴ을 포함하는 평면으로 자른 면의 넓이는 몇 cm²인가?") + figE33,
      answer: "98cm²",
      solution: P("입체도형은 위쪽 반지름 3cm, 아래쪽 반지름 8cm, 높이 4+6=10cm인 원뿔대에서 위쪽 원을 밑면으로 하고 깊이가 4cm인 원뿔 모양을 파낸 것이다. 회전축을 품은 평면으로 자른 면은 윗변 3×2=6cm, 아랫변 8×2=16cm, 높이 10cm인 사다리꼴에서 밑변 6cm, 높이 4cm인 삼각형을 뺀 모양이다. 사다리꼴의 넓이는 (6+16)×10÷2=110cm², 삼각형의 넓이는 6×4÷2=12cm²이므로 자른 면의 넓이는 110−12=98cm²이다.")
    },
    "6-2s-u6-e3-example-4": {
      prompt: P("회전체 ㉮와 ㉯를 각각 회전축을 품은 평면으로 자른 단면의 넓이는 서로 같다. 회전체 ㉯의 높이는 몇 cm인가? 또, 회전체 ㉯를 높이의 중간 지점에서 회전축과 수직인 방향으로 잘랐을 때 생기는 단면의 넓이를 구하여라. (원주율: 3.14)") + figE34,
      answer: "8cm, 38.465cm²",
      contract: "multi-part",
      solution: P("㉮를 회전축을 품은 평면으로 자른 단면은 가로 4×2=8cm, 세로 7cm인 직사각형이므로 넓이는 8×7=56cm²이다. ㉯의 단면은 밑변 14cm인 삼각형이고 넓이가 56cm²이므로 14×(높이)÷2=56, 높이는 56×2÷14=8cm이다. ㉯를 높이의 중간 지점에서 수직으로 자르면 단면은 원이고, 그 반지름은 밑면의 반지름 14÷2=7cm의 반인 3.5cm이다. 따라서 단면의 넓이는 3.5×3.5×3.14=38.465cm²이다.")
    },
    "6-2s-u6-e3-mission-3": {
      prompt: P("회전체 ㉮와 ㉯를 각각 회전축을 품은 평면으로 자른 단면의 넓이는 서로 같다. 회전체 ㉮의 밑면의 지름을 구하여라.") + figM3,
      answer: "4cm",
      solution: P("㉯를 회전축을 품은 평면으로 자른 단면은 밑변 6×2=12cm, 높이 8cm인 이등변삼각형이므로 넓이는 12×8÷2=48cm²이다. ㉮의 단면은 가로 12cm, 세로가 밑면의 지름인 직사각형이므로 12×(지름)=48이고 지름은 48÷12=4cm이다.")
    },
    "6-2s-u6-e4-exploration": {
      prompt: P("오른쪽 그림은 원기둥의 일부를 떼어 낸 것이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3.14)") + notchCyl,
      answer: "349.44cm²",
      solution: P("원기둥의 밑면의 반지름은 4cm, 높이는 10cm이다. 떼어 낸 부분은 중심각이 120°이고 위에서 6cm 깊이인 부채꼴 기둥이다. 위쪽 면은 부채꼴 모양이 비지만 그 아래 바닥이 새로 생겨 위쪽 면들의 넓이의 합은 원 1개와 같다. 그래서 위와 아래 면의 넓이의 합은 4×4×3.14×2=100.48cm²이다. 옆면은 4×2×3.14×10=251.2cm²에서 떼어 낸 곡면 4×2×3.14×120/360×6=50.24cm²를 뺀 200.96cm²이다. 새로 생긴 직사각형 모양의 두 면은 4×6×2=48cm²이다. 겉넓이는 100.48+200.96+48=349.44cm²이다.")
    },
    "6-2s-u6-e4-example-1": {
      prompt: P("오른쪽 그림은 어느 입체도형의 전개도이다. 이 입체도형의 겉넓이를 구하여라. (원주율: 3.14)") + figE41,
      answer: "250 1/12cm²",
      solution: P("전개도의 가운데 직사각형 왼쪽 10cm는 5cm씩 두 면이고 세로는 8cm이므로 이 두 직사각형의 넓이는 5×8×2=80cm²이다. 위와 아래의 부채꼴은 반지름 5cm, 중심각 150°이므로 한 개의 넓이는 5×5×3.14×150/360=785/24cm²이고 두 개는 785/12cm²이다. 곡면의 가로는 부채꼴의 호의 길이 5×2×3.14×150/360=157/12cm이고 세로가 8cm이므로 넓이는 157/12×8=1256/12cm²이다. 겉넓이는 80+785/12+1256/12=80+2041/12=250 1/12cm²이다.")
    },
    "6-2s-u6-e4-example-2": {
      prompt: P("오른쪽 그림은 원뿔을 밑면과 평행한 평면으로 잘랐을 때 생기는 입체도형의 전개도를 나타낸 것이다. 이 입체도형의 겉넓이는 몇 cm²인가? (원주율: 3.1)") + figE42,
      answer: "254.2cm²",
      solution: P("전개도의 큰 부채꼴은 반지름 15cm, 중심각 120°이다. 작은 원의 둘레는 3×2×3.1=18.6cm이고 이것이 작은 부채꼴의 호의 길이이다. 작은 부채꼴의 반지름을 □cm라 하면 □×2×3.1×120/360=18.6이므로 □=9cm이다. 옆면은 큰 부채꼴에서 작은 부채꼴을 뺀 것이므로 15×15×3.1×120/360−9×9×3.1×120/360=232.5−83.7=148.8cm²이다. 큰 부채꼴의 호의 길이는 15×2×3.1×120/360=31cm이므로 아래 큰 원의 반지름은 31÷3.1÷2=5cm이고 넓이는 5×5×3.1=77.5cm²이다. 위의 작은 원의 넓이는 3×3×3.1=27.9cm²이다. 겉넓이는 148.8+27.9+77.5=254.2cm²이다.")
    },
    "6-2s-u6-e4-example-3": {
      prompt: P("오른쪽 그림과 같은 직사각형을 한 직선을 회전축으로 하여 한 번 돌려서 얻는 회전체의 겉넓이를 구하여라. (원주율: 3.14)") + figE43,
      answer: "1243.44cm²",
      solution: P("직사각형은 회전축에서 1cm 떨어져 있고 가로가 7cm, 세로가 15cm이므로 회전체는 바깥쪽 반지름 1+7=8cm, 안쪽 반지름 1cm, 높이 15cm인 속이 빈 원기둥이다. 바깥쪽 옆면은 8×2×3.14×15=753.6cm², 안쪽 옆면은 1×2×3.14×15=94.2cm²이다. 위와 아래의 면은 반지름 8cm인 원에서 반지름 1cm인 원을 뺀 모양이므로 (8×8×3.14−1×1×3.14)×2=395.64cm²이다. 겉넓이는 753.6+94.2+395.64=1243.44cm²이다.")
    },
    "6-2s-u6-e4-example-4": {
      prompt: P(`오른쪽 입체도형의 밑면은 정사각형에서 반지름이 5cm인 원의 ${F(1, 4)}만큼씩 겹치지 않게 4번 잘라낸 모양이다. 이 입체도형의 겉넓이는 몇 cm²인가? (원주율: 3.14)`) + figE44,
      answer: "514cm²",
      solution: P("밑면은 한 변이 10cm인 정사각형에서 반지름 5cm인 원의 1/4 네 개, 곧 원 1개를 뺀 모양이다. 밑면의 넓이는 10×10−5×5×3.14=21.5cm²이고 위와 아래 두 밑면의 넓이의 합은 43cm²이다. 옆면은 원의 1/4 모양의 호 네 개로 이어져 있고 곧은 부분은 없으므로 옆면의 가로는 반지름 5cm인 원의 둘레 5×2×3.14=31.4cm와 같다. 옆면의 넓이는 31.4×15=471cm²이다. 겉넓이는 43+471=514cm²이다.")
    }
  });

  /* 10차(2026-12-15, 4차: 사용자 하나씩 확인 결정): 예제 3-2, Mission 1·4·5, 4-6.
     가려지거나 판독 불가였던 부분은 사용자가 정한 구조대로 그린다. 그림은 인쇄된 것만 그린다(학생의 필기 제외). */
  /* 예제 3-2: 위·아래 반지름 3cm, 가운데(가장 넓은 곳) 반지름 5cm, 위·아래 절반의 높이 각각 4cm */
  const figE32 = svg("0 0 300 280", "회전체: 위쪽 밑면의 반지름 3cm, 가운데 가장 넓은 곳의 반지름 5cm, 아래쪽 밑면의 반지름 3cm, 위와 아래 절반의 높이 각각 4cm", `
    <path d="M96 70L60 142L96 214A54 13 0 0 0 204 214L240 142L204 70Z" fill="#b8b8b8" stroke="#222" stroke-width="2"/>
    ${D("M96 214A54 13 0 0 1 204 214", 1.4)}${D("M60 142A90 22 0 0 1 240 142", 1.4)}
    ${S("M60 142A90 22 0 0 0 240 142", 1.8)}
    <ellipse cx="150" cy="70" rx="54" ry="13" fill="#e8e8e8" stroke="#222" stroke-width="2"/>
    ${S("M150 34V254", 1.5)}${spin(150, 32)}
    ${S("M150 70H204", 1.5)}${dot(150, 70)}${S("M204 70L212 58", 1.2)}${T(214, 56, "3cm", 14)}
    ${S("M150 142H240", 1.5)}${dot(150, 142)}${T(246, 147, "5cm", 14)}
    ${S("M150 214H204", 1.5)}${dot(150, 214)}${S("M204 214L212 236", 1.2)}${T(212, 252, "3cm", 14)}
    ${D("M164 74Q174 108 164 138", 1.4)}${T(172, 112, "4cm", 14)}
    ${D("M164 146Q174 180 164 210", 1.4)}${T(172, 184, "4cm", 14)}`, 300);
  /* Mission 1: 원기둥에서 1/4을 잘라 낸 회전체와 돌리기 전 평면도형을 그릴 빈 상자 */
  const figM1 = svg("0 0 460 260", "회전체: 원기둥의 사분의 일을 잘라 낸 모양, 아래에서 파인 빈 공간이 보인다. 돌리기 전 평면도형과 회전축을 그릴 빈 상자", `
    <rect x="14" y="20" width="190" height="220" rx="14" fill="#fff" stroke="#222" stroke-width="2"/>
    ${arrowR(218, 130)}
    <path d="M280 56V222H350V242A70 20 0 0 0 420 222V56Z" fill="#9a9a9a" stroke="#222" stroke-width="2"/>
    <path d="M280 56A70 20 0 0 1 420 56A70 20 0 0 1 350 76V56Z" fill="#e6e6e6" stroke="#222" stroke-width="2"/>
    <path d="M280 56H350V92H302V222H280Z" fill="#fff" stroke="#222" stroke-width="2"/>
    <rect x="302" y="92" width="48" height="130" fill="#6c6c6c" stroke="#222" stroke-width="1.6" stroke-dasharray="4 4"/>
    ${S("M350 56V222", 1.6)}`, 460);
  /* Mission 4: 원뿔대 위에 원기둥이 이어진 회전체(윗면 지름 10cm, 밑면 지름 24cm, 원뿔대 높이 10cm, 원기둥 높이 10cm, 빗변 12cm) */
  const dm = d => S(d, 1.6, 'stroke-dasharray="3 3"');
  const figM4 = svg("0 0 420 300", "위와 아래에서 원뿔 모양으로 파인 회전체. 두 원뿔의 꼭짓점은 가운데에서 만남. 표시된 길이: 왼쪽 옆선 12cm와 10cm, 위쪽 높이 10cm, 아래 파인 원의 지름 10cm, 밑면의 지름 24cm", `
    <defs><linearGradient id="u6m4g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#777"/><stop offset=".45" stop-color="#d6d6d6"/><stop offset="1" stop-color="#6c6c6c"/></linearGradient></defs>
    <path d="M160 52L100 146V240A110 26 0 0 0 320 240V146L260 52Z" fill="url(#u6m4g)" stroke="#222" stroke-width="2"/>
    <ellipse cx="210" cy="52" rx="50" ry="13" fill="#f4f4f4" stroke="#222" stroke-width="2"/>
    ${S("M100 146A110 26 0 0 0 320 146", 1.7)}${dm("M100 146A110 26 0 0 1 320 146")}${dm("M100 240A110 26 0 0 1 320 240")}
    ${dm("M160 52H260")}${dm("M210 52V146")}${dm("M100 146H320")}${dm("M160 52L210 146L260 52")}${dm("M163 240L210 146L257 240")}
    <ellipse cx="210" cy="240" rx="47" ry="11" fill="none" stroke="#222" stroke-width="1.6" stroke-dasharray="3 3"/>
    ${dm("M100 240H320")}${dot(210, 52)}${dot(210, 146)}${dot(210, 240)}
    ${S("M199 52V62H210", 1.4)}${S("M199 146V135H210", 1.4)}
    ${dm("M158 52Q128 55 114 72")}${dm("M104 94Q100 118 100 144")}${T(128, 88, "12cm", 14, "end")}
    ${dm("M99 148Q87 160 84 176")}${dm("M84 199Q87 222 99 238")}${T(97, 192, "10cm", 14, "end")}
    ${dm("M210 52Q234 99 210 146")}${S("M222 99Q262 98 280 50", 1.2)}${T(266, 45, "10cm", 14)}
    ${dm("M163 240Q210 214 257 240")}${S("M232 229Q262 200 338 205", 1.2)}${T(342, 210, "10cm", 14)}
    ${dm("M100 240Q210 264 320 240")}${S("M210 252Q205 272 222 283", 1.2)}${T(226, 290, "24cm", 14)}`, 420);
  /* Mission 5: 가(원뿔대: 윗면 지름 4cm, 밑면 지름 6cm, 높이 4cm), 나(반지름 4cm인 반구) */
  const figM5 = svg("0 0 460 250", "가: 윗면의 지름 4cm, 밑면의 지름 6cm, 높이 4cm인 원뿔대. 나: 반지름 4cm인 반구. 각각 회전축이 그려져 있다", `
    ${T(10, 28, "가", 16)}${T(250, 28, "나", 16)}
    <path d="M90 70L70 150A60 14 0 0 0 190 150L170 70Z" fill="#a0a0a0" stroke="#222" stroke-width="2"/>
    ${D("M70 150A60 14 0 0 1 190 150", 1.4)}
    <ellipse cx="130" cy="70" rx="40" ry="10" fill="#e2e2e2" stroke="#222" stroke-width="2"/>
    ${S("M130 34V172", 1.5)}
    ${S("M90 70H170", 1.4)}${T(176, 62, "4cm", 14)}
    ${D("M58 72Q46 112 58 150", 1.5)}${T(10, 116, "4cm", 14)}
    ${D("M70 150H190", 1.3)}${T(130, 194, "6cm", 14, "middle")}
    <path d="M250 80A80 80 0 0 0 410 80Z" fill="#a0a0a0" stroke="#222" stroke-width="2"/>
    <ellipse cx="330" cy="80" rx="80" ry="18" fill="#e2e2e2" stroke="#222" stroke-width="2"/>
    ${S("M330 36V196", 1.5)}
    ${S("M330 80H410", 1.4)}${T(416, 85, "4cm", 14)}
    ${D("M318 84Q306 122 318 158", 1.5)}${T(276, 126, "4cm", 14)}`, 440);
  /* Mission 6 (4-6): 직사각형 두 개와 회전축 */
  const figM6 = svg("-20 0 460 250", "가: 가로 4cm, 세로 5cm인 직사각형과 세로 회전축, 직사각형에서 회전축까지 2cm. 나: 가로 4cm, 세로 5cm인 직사각형과 가로 회전축, 직사각형에서 회전축까지 2cm", `
    ${T(10, 28, "가", 16)}${T(240, 28, "나", 16)}
    <rect x="40" y="70" width="80" height="100" fill="#8f8f8f" stroke="#222" stroke-width="2"/>
    ${S("M160 36V212", 1.6)}${spin(160, 34)}
    ${T(80, 60, "4cm", 14, "middle")}${D("M30 72Q20 120 30 168", 1.5)}${T(-4, 124, "5cm", 14)}
    ${S("M120 184H160M126 179L120 184L126 189M154 179L160 184L154 189", 1.3)}${T(140, 204, "2cm", 14, "middle")}
    <rect x="300" y="100" width="80" height="100" fill="#8f8f8f" stroke="#222" stroke-width="2"/>
    ${S("M250 62H420", 1.6)}${S("M412 56L420 62L412 68", 1.4)}
    ${S("M280 66V96M275 72L280 66L285 72M275 90L280 96L285 90", 1.3)}${T(260, 86, "2cm", 14, "end")}
    ${D("M388 102Q400 150 388 198", 1.5)}${T(396, 156, "5cm", 14)}
    ${T(340, 222, "4cm", 14, "middle")}`, 440);

  Object.assign(entries, {
    "6-2s-u6-e3-example-2": {
      prompt: P("오른쪽 회전체는 어떤 평면도형을 직선을 축으로 하여 1회전 시켜서 얻은 것이다. 이 회전체가 만들어지도록 회전시킨 평면도형 중에서 넓이가 가장 작은 경우 그 넓이를 구하여라.") + figE32,
      answer: "32cm²",
      solution: P("회전체를 회전축을 품은 평면으로 자르면 회전축의 양쪽에 같은 도형이 나타난다. 돌린 평면도형의 넓이가 가장 작을 때는 회전축의 한쪽만 돌린 경우이다. 그 도형은 윗변 3cm, 아랫변 5cm, 높이 4cm인 사다리꼴과 윗변 5cm, 아랫변 3cm, 높이 4cm인 사다리꼴을 위아래로 붙인 모양이다. 사다리꼴 하나의 넓이는 (3+5)×4÷2=16cm²이므로 구하는 넓이는 16×2=32cm²이다.")
    },
    "6-2s-u6-e3-mission-1": {
      prompt: P("아래 오른쪽 회전체는 어떤 평면도형을 한 번 돌려서 만들었는지 돌리기 전의 넓이가 가장 작은 평면도형과 회전축을 그려 보아라.") + figM1,
      answer: "회전축의 한쪽에 있는 ㄱ자 모양(위쪽 가로 띠와 바깥쪽 세로 띠)과 회전축",
      contract: "diagram",
      solution: P("회전체는 원기둥 모양이고 안쪽에 아래에서 파인 빈 공간이 있어 뒤집어 놓은 컵 모양이다. 회전축을 품은 평면으로 자른 면을 보면 위쪽의 두꺼운 띠(바깥에서 회전축까지)와 바깥 벽을 따라 바닥까지 내려오는 띠가 이어진 모양이다. 돌린 평면도형의 넓이가 가장 작은 경우는 회전축의 한쪽만 돌린 경우이므로, 회전축을 한쪽 변으로 하여 위쪽 띠와 바깥쪽 띠가 이어진 ㄱ자 모양을 그리면 된다.")
    },
    "6-2s-u6-e3-mission-4": {
      prompt: P("다음 회전체는 평면도형을 한 직선을 축으로 하여 한 번 돌려 얻은 것이다. 돌린 평면도형의 넓이가 가장 작을 때, 돌린 평면도형의 넓이는 몇 cm²인가? (단, 원주율: 3)") + figM4,
      answer: "155cm²",
      solution: P("돌린 평면도형의 넓이가 가장 작을 때는 회전축의 한쪽만 돌린 경우이다. 밑면의 반지름은 24÷2=12cm, 아래 파인 원의 반지름은 10÷2=5cm이다. 위쪽 절반에서 원뿔 모양으로 파인 부분을 빼면 밑변이 12cm, 높이가 10cm인 삼각형이므로 12×10÷2=60cm²이다. 아래쪽 절반은 윗변 12cm, 아랫변 12−5=7cm, 높이 10cm인 사다리꼴이므로 (12+7)×10÷2=95cm²이다. 따라서 넓이는 60+95=155cm²이다.")
    },
    "6-2s-u6-e3-mission-5": {
      prompt: P("두 회전체 가와 나는 각각 어떤 평면도형을 회전축을 중심으로 하여 한 번 돌려 얻은 것이다. 돌리기 전 평면도형 중에서 넓이가 가장 작은 경우 두 평면도형의 넓이의 차를 구하여라. (원주율: 3.14)") + figM5,
      answer: "2.56cm²",
      solution: P("가는 윗면의 지름이 4cm, 밑면의 지름이 6cm, 높이가 4cm인 원뿔대이다. 넓이가 가장 작은 평면도형은 회전축의 한쪽만 돌린 경우이므로 윗변 4÷2=2cm, 아랫변 6÷2=3cm, 높이 4cm인 사다리꼴이고 넓이는 (2+3)×4÷2=10cm²이다. 나는 반지름이 4cm인 반구이므로 돌리기 전 평면도형은 반지름 4cm인 사분원이고 넓이는 4×4×3.14÷4=12.56cm²이다. 두 넓이의 차는 12.56−10=2.56cm²이다.")
    },
    "6-2s-u6-e4-mission-6": {
      prompt: P("다음 두 직사각형을 각각 회전축을 중심으로 하여 한 번 돌려 얻는 회전체의 겉넓이의 차를 구하여라. (원주율: 3.14)") + figM6,
      answer: "56.52cm²",
      solution: P("가를 돌리면 바깥쪽 반지름 2+4=6cm, 안쪽 반지름 2cm, 높이 5cm인 속이 빈 원기둥이 된다. 바깥쪽 옆면은 6×2×3.14×5=60×3.14, 안쪽 옆면은 2×2×3.14×5=20×3.14, 위와 아래의 고리 모양 면은 (6×6−2×2)×3.14×2=64×3.14이므로 겉넓이는 (60+20+64)×3.14=452.16cm²이다. 나를 돌리면 바깥쪽 반지름 2+5=7cm, 안쪽 반지름 2cm, 길이 4cm인 속이 빈 원기둥이 된다. 바깥쪽 옆면은 7×2×3.14×4=56×3.14, 안쪽 옆면은 2×2×3.14×4=16×3.14, 고리 모양 면은 (7×7−2×2)×3.14×2=90×3.14이므로 겉넓이는 (56+16+90)×3.14=508.68cm²이다. 두 겉넓이의 차는 508.68−452.16=56.52cm²이다.")
    }
  });

  /* 2026-12-16 5차: 확인학습 4번(서술형) — 위가 넓고 아래가 좁은 컵 모양(원뿔대). 사용자 결정으로 「예시 답」을 붙여 연다. */
  const cup4 = svg("0 0 260 230", "위쪽 밑면이 아래쪽 밑면보다 넓은 컵 모양의 입체도형(원뿔대)", `
    <path d="M70 44L100 196A30 8 0 0 0 160 196L190 44Z" fill="#7d7d7d" stroke="#222" stroke-width="2.4"/>
    <ellipse cx="130" cy="44" rx="60" ry="15" fill="#a6a6a6" stroke="#222" stroke-width="2.4"/>`, 260);
  Object.assign(entries, {
    "6-2s-u6-practice-4-original": {
      prompt: P("다음 입체도형이 원기둥이 아닌 이유를 써라.") + cup4,
      answer: "예시 답: 위와 아래의 두 밑면이 평행하지만 합동이 아니기 때문이다.",
      solution: P("예시 답: 원기둥은 위와 아래의 두 밑면이 서로 평행하고 합동인 원이며 옆면이 굽은 면이어야 한다. 이 입체도형은 위의 원이 아래의 원보다 커서 두 밑면이 합동이 아니므로 원기둥이 아니다. (이유를 쓰는 문제라 정해진 문장은 없고 위는 예시 답이다.)"),
      contract: "open-response"
    }
  });

  root.HSE_SILRYEOK_SONNET2_U6_ENTRIES = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(entries)) {
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.contract || "single-value",
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: true,
      handwrittenAnswerMatches: true,
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-14: 6-2 실력 6단원 확인학습·남은 본책 2차 재검수(Sonnet). 실력 원본의 지문·그림·필기 답을 다시 대조해 열 수 있는 문항만 연다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U6 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const openReason = "실력 원본 PDF를 크게 확대해 지문·수·단위·그림·답 형식을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 같은 번호의 경시 답지는 다른 문제라 근거로 쓰지 않았습니다. 공식 출판사 답안지는 미확인.";
  const entries = root.HSE_SILRYEOK_SONNET2_U6_ENTRIES;
  if (!entries) throw new Error("6단원 2차 검수 원문 등록 파일을 먼저 불러와야 합니다.");

  const userConfirmedIds = new Set(["6-2s-u6-practice-13-original", "6-2s-u6-practice-39-original", "6-2s-u6-practice-40-original", "6-2s-u6-practice-42-original", "6-2s-u6-practice-44-original", "6-2s-u6-practice-47-original", "6-2s-u6-practice-52-original", "6-2s-u6-practice-54-original", "6-2s-u6-practice-65-original", "6-2s-u6-practice-67-original", "6-2s-u6-practice-71-original", "6-2s-u6-e1-example-3"]);
  const userConfirmedReason = "사용자 원본 판독 확인: 사용자가 원본 그림과 지문을 직접 보고 읽기를 정했고, 그에 맞춰 원문·그림을 등록해 독립 계산으로 확인했습니다. 공식 출판사 답안지는 미확인.";
  const lockedReasons = {};
  const reasonById = {
    "6-2s-u6-practice-4-original": "서술형 문항이라 사용자가 모범 답으로 열기로 확인했습니다. 책의 필기와 같은 취지로 원기둥의 조건(두 밑면이 평행하고 합동)을 써서 「예시 답」으로 등록했고 자동 채점은 하지 않습니다. 그림은 원본과 나란히 대조했습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-exploration": "실력 원본의 인쇄 그림·지문을 다시 읽고, 같은 문제가 있는 심화 판의 필기 답, 독립 계산(두 가지 방법)이 모두 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-example-1": "그림 답(회전체의 겨냥도): 인쇄된 색칠 평면도형을 평행사변형으로 읽어 회전체의 모양을 정했고 책의 필기 그림과 일치해 그림 응답으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-example-3": "책의 필기 답이 독립 계산과 달라 원문에 맞는 다른 읽기가 있는지 확인했으나 없었고, 필기 줄의 계산 실수(홈을 빼지 않고 한쪽 면만 계산)를 짚었습니다. 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-example-4": "책의 필기 답 중 둘째 값이 독립 계산과 달라 원문에 맞는 다른 읽기가 있는지 확인했으나 없었고, 필기 마지막 줄의 계산 실수(반지름을 잘못 씀)를 짚었습니다. 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-mission-3": "그림 읽기를 다시 확인했습니다(6cm는 밑면의 반지름, 8cm는 원뿔의 높이: 그림의 가로세로 비율과도 맞음). 이 읽기로 독립 계산이 책의 필기 답과 일치해 원문·그림을 고쳐 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-exploration": "책의 필기가 도중에 끝나 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다(필기 첫 줄의 밑면 계산은 독립 계산과 일치). 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-1": "책의 필기 답이 독립 계산과 달라 원문에 맞는 다른 읽기가 있는지 확인했으나 없었고, 필기 첫 줄 부채꼴 넓이의 계산 실수를 짚었습니다. 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-2": "책에 필기 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-3": "책에 필기 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-4": "책에 필기 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-example-2": "사용자 원본 판독 확인: 점무늬에 가려 읽히지 않던 가운데 표시와 위쪽 절반의 높이를 사용자가 필기 풀이에 맞게 정했고, 그에 맞춰 원문·그림을 등록해 독립 계산이 책의 필기 답과 일치함을 확인했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-mission-1": "그림 답(돌리기 전 평면도형과 회전축): 사용자가 원본 그림을 직접 보고 안쪽 구조를 정했고, 그에 맞춰 원문·그림을 등록해 판서로 직접 그리는 그림 응답으로 활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-mission-4": "답 없는 같은 교재의 인쇄 그림과 대조해 그림을 바로잡음",
    "6-2s-u6-practice-20-original": "답 없는 같은 교재의 인쇄 그림과 대조해 그림을 바로잡음",
    "6-2s-u6-e3-mission-5": "사용자 원본 판독 확인: 가려진 표시(위쪽 길이가 지름임, 높이)를 사용자가 정했고, 그 읽기로 독립 계산이 책의 필기 답과 일치함을 확인해 원문·그림을 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-mission-6": "사용자 원본 판독 확인: 두 번째 직사각형의 회전축 위치와 길이 표시 대응을 사용자가 정했고, 그 읽기로 독립 계산이 책에 네모 친 필기 답 가운데 하나와 일치함을 확인해 원문·그림을 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인."
  };

  const items = [
    ...Object.keys(entries).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: entries[sourceItemId].contract || "single-value", reason: reasonById[sourceItemId] || (userConfirmedIds.has(sourceItemId) ? userConfirmedReason : openReason) })),
    ...Object.keys(lockedReasons).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: null, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: lockedReasons[sourceItemId] }))
  ];

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 6단원 2차 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`6단원 2차 검수 대상 상태 오류: ${review.sourceItemId}`);
      type.reviewReason = review.reason;
      if (!review.verified) continue;
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
    }
    return api;
  }

  const api = { items, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
