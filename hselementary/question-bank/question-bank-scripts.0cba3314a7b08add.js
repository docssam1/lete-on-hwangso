
try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 2. 미확정 항목은 답을 공개하지 않고 잠근다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH26 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 문장·수·단위·그림·응답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 선 표시가 지문 및 비례식 일부 기호·수를 가려 원문 전사와 응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형과 독립 계산을 재대조했으나 책의 필기 비율이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 두 영역의 원문 그림·응답 형식을 확정하지 못했습니다. 그림 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 여러 비례식의 인쇄 기호와 수를 가려 정확한 원문 전사와 응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책의 필기 최종 응답을 판독할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산을 재대조했으나 책의 필기 답이 일치하지 않아 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책의 필기 최종 답을 확정할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 빈칸의 최종 응답을 확정할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: null, reason: "확인 필요: 필기와 교차된 지문의 참가 문장 끝부분을 정확히 판독하지 못해 원문 문장 전사를 보류합니다. 원문 등록·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-mission-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산을 완료했으나 책의 필기 답이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "date-time", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문 수치와 독립 계산·필기 답은 대조했으나 인쇄된 직육면체의 치수 표식·점선과 필기 표시를 분리하지 못해 원문 그림을 확정하지 못했습니다. 그림 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 일부 분수·기호와 조건 수를 덮어 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 분수·기호·변수 표기를 가려 인쇄 조건을 정확히 전사할 수 없습니다. 원문 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 세 물병의 수치·비율 표기를 덮어 그림·조건·응답 형식을 정확히 확정하지 못했습니다. 원문 등록 보류·출제 잠금. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 비율을 독립 계산했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 연비 조건을 독립 계산했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 도형·비율과 독립 계산은 대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 2 재검수에서도 확인 필요로 잠금을 유지했습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 247,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 203,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 201,
    fixedOriginalVerifiedItems: 153,
    verifiedCopiedItems: 1,
    lockedItems: 780,
    handwrittenAnswerMismatches: 25,
    handwrittenAnswerUnclear: 64
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-example-3", "6-2s-u4-e3-example-4",
      "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-2", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-4", "6-2s-u4-e3-mission-5", "6-2s-u4-e3-mission-6",
      "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-2", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`26차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 6
      || items.filter(item => item.sourceReadable === false).length !== 9
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("26차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 26차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`26차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 3. 미확정 항목은 답을 공개하지 않고 잠근다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH27 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 문장·수·단위·그림·응답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 선 표시가 지문 및 비례식 일부 기호·수를 가려 정확한 원문 전사와 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형을 재대조하고 독립 계산했으나 책의 필기 비율이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 원문 도식과 응답 형식을 확정하지 못했습니다. 그림 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 여러 비례식의 인쇄 기호와 수를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책의 필기 최종 응답을 판독할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산을 재대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 최종 답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 빈칸의 최종 응답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 교차된 지문의 참가 문장 끝부분을 정확히 판독하지 못해 원문 문장 전사를 보류합니다. 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·수·단위와 독립 계산을 대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문 수치와 독립 계산·필기 답은 대조했으나 인쇄 직육면체의 치수 표식·점선과 필기를 분리하지 못해 원문 그림 전사를 보류합니다. 그림 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 일부 분수·기호와 조건 수를 덮어 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 분수·기호·변수 표기를 가려 인쇄 조건을 정확히 전사할 수 없습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 세 물병의 수치·비율 표기를 덮어 그림·조건·응답 형식을 정확히 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 비율과 독립 계산을 재대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 연비 조건을 독립 계산했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 도형·비율과 독립 계산은 대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e4-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e4-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e4-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e5-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-pair", reason: "확인 필요: 두 소문항의 독립 계산은 했으나 필기된 첫 응답이 계산과 일치하지 않아 잠금을 유지했습니다. 원문 고정 등록. 공식 출판사 답안지는 미확인." },
    { sourceItemId: "6-2s-u4-e5-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 253,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 209,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 207,
    fixedOriginalVerifiedItems: 158,
    verifiedCopiedItems: 1,
    lockedItems: 775,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 64
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
      "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4",
      "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2", "6-2s-u4-e4-mission-3", "6-2s-u4-e4-mission-4", "6-2s-u4-e4-mission-5", "6-2s-u4-e4-mission-6",
      "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-1"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`27차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 5
      || items.filter(item => item.sourceReadable === false).length !== 9
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("27차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 27차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`27차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 4. 필기와 겹친 도식은 전사를 보류하고 답은 공개하지 않는다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH28 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 문장·수·단위·비율·응답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 선 표시가 지문 및 비례식 일부 기호·수를 가려 정확한 원문 전사와 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형을 재대조하고 독립 계산했으나 책의 필기 비율이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 원문 도식과 응답 형식을 확정하지 못했습니다. 그림 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 여러 비례식의 인쇄 기호와 수를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책의 필기 최종 응답을 판독할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산을 재대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 최종 답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 빈칸의 최종 응답을 확정할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 교차된 지문의 참가 문장 끝부분을 정확히 판독하지 못해 원문 문장 전사를 보류합니다. 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·수·단위와 독립 계산을 대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문 수치와 독립 계산·필기 답은 대조했으나 인쇄 직육면체의 치수 표식·점선과 필기를 분리하지 못해 원문 그림 전사를 보류합니다. 그림 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 일부 분수·기호와 조건 수를 덮어 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 분수·기호·변수 표기를 가려 인쇄 조건을 정확히 전사할 수 없습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 세 물병의 수치·비율 표기를 덮어 그림·조건·응답 형식을 정확히 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 비율과 독립 계산을 재대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 연비 조건을 독립 계산했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 도형·비율과 독립 계산은 대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e5-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-pair", reason: "확인 필요: 두 소문항의 독립 계산은 했으나 첫 문항의 필기 답이 일치하지 않아 잠금을 유지했습니다. 원문 고정 등록. 이번 재검수에서도 확인 필요로 잠금을 유지했습니다. 공개 메모에는 답 값을 기록하지 않았습니다." },
    { sourceItemId: "6-2s-u4-e5-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기와 인쇄 도식이 겹쳐 선분의 점 표식과 순서를 확정하지 못했습니다. 원문 그림 등록과 답 대조를 보류하고 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e5-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e5-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기가 인쇄 도형의 분할선과 꼭짓점 표식을 덮어 원문 그림 및 조건을 확정하지 못했습니다. 그림 전사와 답 대조를 보류하고 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e5-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문과 독립 계산·필기 답은 대조했으나 도형의 인쇄 표식과 필기 표시를 분리하지 못해 원문 그림 등록을 보류하고 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e5-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문을 고정 등록하고 독립 계산했으나 책의 필기 답이 일치하지 않아 잠금을 유지했습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 258,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 213,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 209,
    fixedOriginalVerifiedItems: 159,
    verifiedCopiedItems: 1,
    lockedItems: 774,
    handwrittenAnswerMismatches: 27,
    handwrittenAnswerUnclear: 66
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
      "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
      "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-3", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`28차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 1
      || items.filter(item => item.sourceReadable === false).length !== 12
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("28차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 28차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`28차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 5. 잠금 상위 25개를 재대조하고 일치한 원문만 활성화한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH29 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 문장·수·단위·비율·음영 삼각형 도식을 대조하고 넓이 비례를 독립 계산해 필기 답과 일치하여 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const hold = " 2026-12-13 묶음 5 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 선 표시가 지문 및 비례식 일부 기호·수를 가려 정확한 원문 전사와 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형을 재대조하고 독립 계산했으나 책의 필기 비율이 일치하지 않습니다. 원문 고정은 유지하고 잠급니다." + hold },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 원문 도식과 응답 형식을 확정하지 못했습니다. 그림 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 여러 비례식의 인쇄 기호와 수를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책의 필기 최종 응답을 판독할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산을 재대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 유지하고 잠급니다." + hold },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 최종 답을 확인할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 빈칸의 최종 응답을 확정할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 교차된 지문의 참가 문장 끝부분을 정확히 판독하지 못해 원문 문장 전사를 보류합니다. 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e3-mission-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·수·단위와 독립 계산을 대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 유지하고 잠급니다." + hold },
    { sourceItemId: "6-2s-u4-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문 수치와 독립 계산·필기 답은 대조했으나 인쇄 직육면체의 치수 표식·점선과 필기를 분리하지 못해 원문 그림 전사를 보류합니다. 그림 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 일부 분수·기호와 조건 수를 덮어 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 분수·기호·변수 표기를 가려 인쇄 조건을 정확히 전사할 수 없습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 세 물병의 수치·비율 표기를 덮어 그림·조건·응답 형식을 정확히 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 비율과 독립 계산을 재대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 유지하고 잠급니다." + hold },
    { sourceItemId: "6-2s-u4-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 연비 조건을 독립 계산했으나 책의 필기 결과가 일치하지 않아 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e4-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 도형·비율과 독립 계산은 대조했으나 책의 필기 결과가 일치하지 않아 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e5-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-pair", reason: "확인 필요: 두 소문항의 독립 계산은 했으나 첫 문항의 필기 답이 일치하지 않아 원문 고정만 유지하고 잠급니다. 공개 메모에 답 값은 기록하지 않습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기와 인쇄 도식이 겹쳐 선분의 점 표식과 순서를 확정하지 못했습니다. 원문 그림 등록과 답 대조를 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기가 인쇄 도형의 분할선과 꼭짓점 표식을 덮어 원문 그림 및 조건을 확정하지 못했습니다. 그림 전사와 답 대조를 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문과 독립 계산·필기 답은 대조했으나 도형의 인쇄 표식과 필기 표시를 분리하지 못해 원문 그림 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문을 고정 등록하고 독립 계산했으나 책의 필기 답이 일치하지 않아 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e5-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 259,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 214,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 210,
    fixedOriginalVerifiedItems: 160,
    verifiedCopiedItems: 1,
    lockedItems: 773,
    handwrittenAnswerMismatches: 27,
    handwrittenAnswerUnclear: 66
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
      "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
      "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-3"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`29차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 1
      || items.filter(item => item.sourceReadable === false).length !== 12
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("29차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 29차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`29차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 6. 잠금 상위 25개를 재대조하고 일치한 원문만 활성화한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH30 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 PDF의 지문·수·단위·답 형식을 다시 대조하고, 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const hold = " 2026-12-13 묶음 6 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 선 표시가 지문 및 비례식 일부 기호·수를 가려 정확한 원문 전사와 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형을 재대조하고 독립 계산했으나 책의 필기 비율이 일치하지 않습니다. 원문 고정은 유지하고 잠급니다." + hold },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 원문 도식과 응답 형식을 확정하지 못했습니다. 그림 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 여러 비례식의 인쇄 기호와 수를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책의 필기 최종 응답을 판독할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 최종 답을 확인할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 빈칸의 최종 응답을 확정할 수 없어 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 교차된 지문의 참가 문장 끝부분을 정확히 판독하지 못해 원문 문장 전사를 보류합니다. 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e3-mission-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·수·단위와 독립 계산을 대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 유지하고 잠급니다." + hold },
    { sourceItemId: "6-2s-u4-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문 수치와 독립 계산·필기 답은 대조했으나 인쇄 직육면체의 치수 표식·점선과 필기를 분리하지 못해 원문 그림 전사를 보류합니다. 그림 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 일부 분수·기호와 조건 수를 덮어 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-example-1", candidateTypeId: null, verified: false, independent: false, handwriting: "unclear", sourceReadable: false, contract: null, reason: "확인 필요: 필기가 비례식의 분수·기호·변수 표기를 가려 인쇄 조건을 정확히 전사할 수 없습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 세 물병의 수치·비율 표기를 덮어 그림·조건·응답 형식을 정확히 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e4-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 비율과 독립 계산을 재대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 유지하고 잠급니다." + hold },
    { sourceItemId: "6-2s-u4-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 연비 조건을 독립 계산했으나 책의 필기 결과가 일치하지 않아 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e4-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 도형·비율과 독립 계산은 대조했으나 책의 필기 결과가 일치하지 않아 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e5-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-pair", reason: "확인 필요: 두 소문항의 독립 계산은 했으나 첫 문항의 필기 답이 일치하지 않아 원문 고정만 유지하고 잠급니다. 공개 메모에 답 값은 기록하지 않습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기와 인쇄 도식이 겹쳐 선분의 점 표식과 순서를 확정하지 못했습니다. 원문 그림 등록과 답 대조를 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기가 인쇄 도형의 분할선과 꼭짓점 표식을 덮어 원문 그림 및 조건을 확정하지 못했습니다. 그림 전사와 답 대조를 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문과 독립 계산·필기 답은 대조했으나 도형의 인쇄 표식과 필기 표시를 분리하지 못해 원문 그림 등록을 보류하고 잠금을 유지했습니다." + hold },
    { sourceItemId: "6-2s-u4-e5-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문을 고정 등록하고 독립 계산했으나 책의 필기 답이 일치하지 않아 잠금을 유지합니다." + hold },
    { sourceItemId: "6-2s-u4-e5-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 직육면체의 비율 중 인쇄 숫자를 가려 정확한 원문 조건을 확정하지 못했습니다. 원문 등록·독립 계산·답 대조를 보류하고 잠금을 유지합니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 260,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 214,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 210,
    fixedOriginalVerifiedItems: 161,
    verifiedCopiedItems: 1,
    lockedItems: 772,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 67
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
      "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
      "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-4"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`30차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 1
      || items.filter(item => item.sourceReadable === false).length !== 13
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("30차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 30차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`30차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 7. 남은 잠금 24개를 재대조하고 다음 원문을 확인한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH31 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const holdSuffix = " 2026-12-13 묶음 7 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const expectedPriorIds = [
    "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
    "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1",
    "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
    "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
    "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-4"
  ];
  const previousUnresolved = (root.HSE_SILRYEOK_BATCH30?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const items = [
    ...previousUnresolved,
    {
      sourceItemId: "6-2s-u4-e5-mission-5",
      candidateTypeId: null,
      sourceReadable: true,
      verified: true,
      independent: true,
      handwriting: "match",
      contract: "single-value",
      reason: releasedReason
    }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 261,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 215,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 211,
    fixedOriginalVerifiedItems: 162,
    verifiedCopiedItems: 1,
    lockedItems: 771,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 67
  };

  function apply() {
    const expectedIds = [...expectedPriorIds, "6-2s-u4-e5-mission-5"];
    if (previousUnresolved.length !== 24 || previousUnresolved.some((item, index) => item.sourceItemId !== expectedPriorIds[index])) {
      throw new Error("31차 검수 묶음의 이전 미해결 항목 순서가 coverage와 다릅니다.");
    }
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`31차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 1
      || items.filter(item => item.sourceReadable === false).length !== 13
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("31차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }

    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 31차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`31차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 8. 남은 잠금 상위 25개를 재대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH32 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const holdSuffix = " 2026-12-13 묶음 8 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const expectedPriorIds = [
    "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
    "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1",
    "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
    "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
    "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-4"
  ];
  const previousUnresolved = (root.HSE_SILRYEOK_BATCH31?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const items = [
    ...previousUnresolved,
    {
      sourceItemId: "6-2s-u4-e5-mission-6",
      candidateTypeId: null,
      sourceReadable: false,
      verified: false,
      independent: false,
      handwriting: "unclear",
      contract: null,
      reason: "확인 필요: PDF 47쪽 Mission 6의 비례 수치와 도형 점·선 표시가 필기와 겹쳐 원문 조건 및 그림을 확정하지 못했습니다. 고해상도 원본 재렌더에서도 분리되지 않아 원문 등록과 독립 계산·필기 답 대조를 보류하고 출제 잠금을 유지합니다." + holdSuffix
    }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 262,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 215,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 211,
    fixedOriginalVerifiedItems: 162,
    verifiedCopiedItems: 1,
    lockedItems: 771,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 68
  };

  function apply() {
    const expectedIds = [...expectedPriorIds, "6-2s-u4-e5-mission-6"];
    if (previousUnresolved.length !== 24 || previousUnresolved.some((item, index) => item.sourceItemId !== expectedPriorIds[index])) {
      throw new Error("32차 검수 묶음의 이전 미해결 항목 순서가 coverage와 다릅니다.");
    }
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`32차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.some(item => item.verified) || items.filter(item => item.sourceReadable === false).length !== 14
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("32차 검수는 잠금 유지·원문 판독·copy 후보 상태를 확인해야 합니다.");
    }

    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 32차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`32차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 9. 고해상도 원본과 구조 비교를 재검수한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH33 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const holdSuffix = " 2026-12-13 묶음 9 고해상도 원본·구조 비교 재검수에서도 확인 필요가 해소되지 않아 잠금을 유지했습니다.";
  const expectedIds = [
    "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
    "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1",
    "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
    "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
    "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-4", "6-2s-u4-e5-mission-6"
  ];
  const priorItems = root.HSE_SILRYEOK_BATCH32?.items || [];
  const items = priorItems.map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const integrityPatch = root.HSE_SILRYEOK_BATCH32?.integrityPatch;

  function apply() {
    if (!integrityPatch || items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.some(item => item.verified || item.candidateTypeId !== null)
      || items.filter(item => item.sourceReadable === false).length !== 14) {
      throw new Error("33차 고해상도 재검수의 coverage 순서·잠금·원문 판독 상태가 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 33차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`33차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 5단원 원문 검수 묶음 1. coverage 상위 잠금 25개를 대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH34 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const activeReason = "원문 PDF의 문장·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u5-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "explanation", reason: "확인 필요: 개념 설명형 문항의 책 필기 응답을 원문 그림과 분리해 확정하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 바퀴와 벨트 문항의 필기 최종 응답이 수정 흔적과 겹쳐 독립 계산과 책의 답 일치 여부를 확정하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 선이 인쇄된 원호와 경계를 가려 도형 구조·응답 형식을 원문 그대로 분리하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e1-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 두 끈 배치의 필기 계산과 최종 비교 응답을 분리해 독립 계산과 대조하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 연못 둘레 문항의 상자 속 답에 수정 흔적이 겹쳐 최종 필기 값을 확정하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형 둘레의 원호 연결과 색칠 경계가 필기와 겹쳐 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 원을 자른 부채꼴의 인쇄 분할 수와 필기 표시가 겹쳐 그림 구조와 빈칸 응답을 원문 그대로 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 육각형 도식의 꼭짓점 표식과 필기 선이 겹쳐 원문 점 이름·영역 조건을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 인쇄된 분수 조건과 원호 일부가 필기와 겹쳐 정확한 전사·도형 구조를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 정사각형과 원 9개의 인쇄 배치는 대조했으나 책의 최종 필기 답을 확인하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e2-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 과녁 그림의 동심원 경계와 점수 표식 일부가 필기와 겹쳐 정확한 그림·조건 전사를 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 색칠 도형의 인쇄 길이·각도와 필기 선이 중첩되어 원문 구조를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 세 원·중심 삼각형의 인쇄 음영 경계가 필기와 겹쳐 원문 그림과 답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 두 색칠 도형의 인쇄 수치와 음영 표식이 필기에 가려 원문 그림·조건을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 큰 원의 반원 지름과 색칠 경계가 필기와 겹쳐 정확한 원문 도식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 287,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 229,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 226,
    fixedOriginalVerifiedItems: 172,
    verifiedCopiedItems: 1,
    lockedItems: 761,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 83
  };

  function apply() {
    const expectedIds = [
      "6-2s-u5-e1-exploration", "6-2s-u5-e1-example-1", "6-2s-u5-e1-example-2", "6-2s-u5-e1-example-3", "6-2s-u5-e1-example-4",
      "6-2s-u5-e1-mission-1", "6-2s-u5-e1-mission-2", "6-2s-u5-e1-mission-3", "6-2s-u5-e1-mission-4", "6-2s-u5-e1-mission-5", "6-2s-u5-e1-mission-6",
      "6-2s-u5-e2-exploration", "6-2s-u5-e2-example-1", "6-2s-u5-e2-example-2", "6-2s-u5-e2-example-3", "6-2s-u5-e2-example-4",
      "6-2s-u5-e2-mission-1", "6-2s-u5-e2-mission-2", "6-2s-u5-e2-mission-3", "6-2s-u5-e2-mission-4", "6-2s-u5-e2-mission-5", "6-2s-u5-e2-mission-6",
      "6-2s-u5-e3-exploration", "6-2s-u5-e3-example-1", "6-2s-u5-e3-example-2"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.filter(item => item.verified).length !== 10
      || items.filter(item => item.sourceReadable === false).length !== 10
      || items.filter(item => item.independent).length !== 14
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("34차 검수 묶음의 순서·판독·활성화·copy 후보 상태가 coverage와 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 34차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`34차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 5단원 원문 검수 묶음 2. coverage 상위 잠금 25개를 재대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH35 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u5-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "explanation", reason: "확인 필요: 설명형 필기 응답을 인쇄 도식과 분리해 원문 의미·답 형식 및 답 대조를 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 바퀴·벨트 조건으로 독립 계산했으나 책의 최종 답에 수정 흔적이 겹쳐 일치 여부를 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 선이 인쇄 원호와 경계를 가려 그림 구조·조건·응답 형식을 원문 그대로 분리하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 두 끈 배치의 독립 계산은 했으나 필기 계산과 최종 비교 응답이 겹쳐 답 대조를 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 연못 둘레 문항의 독립 계산은 했으나 답칸의 수정 흔적 때문에 책의 최종 답을 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형 둘레의 원호 연결과 색칠 경계가 필기와 겹쳐 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 부채꼴 분할 수와 필기 표시가 겹쳐 그림 구조와 빈칸 응답을 원문 그대로 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 육각형 도식의 꼭짓점 표식·점 이름과 필기 선이 겹쳐 원문 영역 조건을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 인쇄된 분수 조건과 원호 일부가 필기와 겹쳐 정확한 전사와 도형 구조를 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 정사각형과 원 배열은 대조하고 독립 계산했으나 책의 최종 필기 답을 판독하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 과녁의 동심원 경계와 점수 표식이 필기와 겹쳐 그림·조건을 원문 그대로 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 색칠 도형 조건 일부가 필기에 가려 정확한 원문 문장을 확정하지 못했습니다. 도식과 계산만으로 문장을 보완하지 않고 원문 등록·출제를 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 세 원과 중심 삼각형의 인쇄 음영 경계·연결선이 필기와 겹쳐 원문 도식과 답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 두 색칠 도형의 인쇄 수치와 음영 경계가 필기에 가려 원문 그림·조건을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 큰 원의 반원 지름과 색칠 경계가 필기와 겹쳐 원문 도식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 트랙의 문장·치수·그림을 고정 등록했습니다. 독립 계산 결과와 책의 필기 답이 일치하지 않아 출제 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 두 원의 교차 음영 경계와 필기 표시가 겹쳐 원의 배치·점선·색칠 영역을 원문 그대로 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 등분점·점 이름·색칠 경계 위에 필기가 겹쳐 인쇄 도형과 답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: null, reason: "확인 필요: 도형 구조·독립 계산·필기 답은 대조했으나 지문의 사분원 조건 일부가 필기에 가려 정확한 원문 문장을 전사하지 못했습니다. 추정 문장을 등록하지 않고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 원의 등분 표시·점 이름과 필기 음영이 겹쳐 색칠 영역 및 답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형과 원호의 접점·음영 경계 및 치수 표식이 필기와 겹쳐 원문 도식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 동심원 도식의 필기 답 수정 흔적으로 최종 응답을 확정하지 못했고 원문 배치도 완전히 분리되지 않습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 원 9개의 접촉 배치와 중심 색칠 경계가 필기와 겹쳐 원문 도형 및 응답을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형·반원·원호·점선과 음영 경계에 필기가 겹쳐 원문 도식을 완전히 분리하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 회전 중심 점 이름과 사다리꼴의 색칠 경계·표시 일부가 필기와 겹쳐 정확한 원문 도형 및 응답을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 297,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 231,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 227,
    fixedOriginalVerifiedItems: 172,
    verifiedCopiedItems: 1,
    lockedItems: 761,
    handwrittenAnswerMismatches: 27,
    handwrittenAnswerUnclear: 91
  };

  function apply() {
    const previousHolds = root.HSE_SILRYEOK_BATCH34?.items.filter(item => !item.verified).map(item => item.sourceItemId) || [];
    const addedIds = [
      "6-2s-u5-e3-example-3", "6-2s-u5-e3-example-4", "6-2s-u5-e3-mission-1", "6-2s-u5-e3-mission-2",
      "6-2s-u5-e3-mission-3", "6-2s-u5-e3-mission-4", "6-2s-u5-e3-mission-5", "6-2s-u5-e3-mission-6",
      "6-2s-u5-e4-exploration", "6-2s-u5-e4-example-1"
    ];
    if (items.length !== 25 || items.slice(0, 15).some((item, index) => item.sourceItemId !== previousHolds[index])
      || items.slice(15).some((item, index) => item.sourceItemId !== addedIds[index])
      || items.filter(item => item.verified).length !== 0
      || items.filter(item => item.sourceReadable === false).length !== 19
      || items.filter(item => item.independent).length !== 6
      || items.filter(item => item.handwriting === "mismatch").length !== 1
      || items.some(item => item.candidateTypeId !== null || !item.reason.includes("확인 필요"))) {
      throw new Error("35차 검수 묶음의 순서·판독·잠금·copy 후보 상태가 coverage와 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 35차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`35차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 5단원 원문 검수 묶음 3. 상위 미확정 25개를 다시 대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH36 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH35;
  if (!previous) throw new Error("6-2 실력 원문 36차 검수 전에 35차 검수를 불러와야 합니다.");
  const holdSuffix = " 2026-12-13 묶음 3 재검수에서도 확인 필요가 해소되지 않아 잠금을 유지했습니다.";
  const items = previous.items.map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const integrityPatch = previous.integrityPatch;

  function apply() {
    if (items.length !== 25
      || items.some((item, index) => item.sourceItemId !== previous.items[index].sourceItemId)
      || items.filter(item => item.verified).length !== 0
      || items.filter(item => item.sourceReadable === false).length !== 19
      || items.filter(item => item.independent).length !== 6
      || items.filter(item => item.handwriting === "mismatch").length !== 1
      || items.some(item => item.candidateTypeId !== null || !item.reason.includes("확인 필요"))) {
      throw new Error("36차 재검수의 순서·판독·답 대조·잠금 상태가 coverage와 다릅니다.");
    }

    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 36차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.sourceVerified || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`36차 재검수에서 잠금이 풀렸거나 copy 후보가 남아 있습니다: ${review.sourceItemId}`);
      }
      type.reviewReason = review.reason;
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 1 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH37 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 지문·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u6-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥 표면의 실 감김 경로와 8cm 표식이 필기와 겹쳐 그림 구조·치수 해석 및 독립 계산을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 여섯 원기둥의 맞닿은 배치와 포장 범위를 원문 그림에 맞춰 독립 계산하고 필기 답과 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e1-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고깔모자 전개도의 색칠 경계와 도형 치수가 필기와 겹쳐 원문 그림 및 넓이 계산을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e2-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔이 점 O를 중심으로 회전하는 조건과 모선 길이의 관계를 원문에 따라 독립적으로 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 책에 확인 가능한 필기 답이 없어 최단 곡선의 독립 풀이와 대조를 완료하지 못했습니다. 원문 그림은 등록하고 출제 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔의 절단선·점 표식과 여러 필기 답이 겹쳐 원문 도형 및 응답을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e2-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전축·평면도형과 필기 표시가 겹쳐 원문 단면 그림과 응답을 정확히 분리하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 회전축 주위 도형과 출력 형식이 겹쳐 요구된 입체도형 표현을 원문대로 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체의 정확한 옆면 연결과 치수 표식이 필기와 겹쳐 최소 생성 도형 및 넓이를 독립적으로 확정하지 못했습니다. 원문 등록 보류·출제 잠금." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 322,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 247,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 246,
    fixedOriginalVerifiedItems: 188,
    verifiedCopiedItems: 1,
    lockedItems: 745,
    handwrittenAnswerMismatches: 27,
    handwrittenAnswerUnclear: 100
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 37차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    const expectedIds = [
      "6-2s-u6-e1-exploration", "6-2s-u6-e1-example-1", "6-2s-u6-e1-example-2", "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4",
      "6-2s-u6-e1-mission-1", "6-2s-u6-e1-mission-2", "6-2s-u6-e1-mission-3", "6-2s-u6-e1-mission-4", "6-2s-u6-e1-mission-5", "6-2s-u6-e1-mission-6",
      "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-1", "6-2s-u6-e2-example-2", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4",
      "6-2s-u6-e2-mission-1", "6-2s-u6-e2-mission-2", "6-2s-u6-e2-mission-3", "6-2s-u6-e2-mission-4", "6-2s-u6-e2-mission-5", "6-2s-u6-e2-mission-6",
      "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.filter(item => item.verified).length !== 16
      || items.filter(item => item.sourceReadable === false).length !== 6
      || items.filter(item => item.independent).length !== 16
      || items.filter(item => item.handwriting === "mismatch").length !== 0
      || items.some(item => item.candidateTypeId !== null || (!item.verified && !item.reason.includes("확인 필요")))) {
      throw new Error("37차 검수 묶음의 coverage 순서·판독·답 대조·잠금 상태가 다릅니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`37차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 2 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH38 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 지문·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.";
  const unreadableReason = "확인 필요: 필기와 인쇄 조건·그림이 겹쳐 정확한 원문 전사 및 답 대조를 완료하지 못했습니다. 원문 등록을 보류하고 잠금을 유지합니다.";
  const items = [
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 독립 계산과 책의 필기 답이 일치하지 않습니다. 원문 그림은 고정 등록했지만 정답 확인 전까지 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 그림은 등록했으나 회전 조건을 독립적으로 확정하고 책의 필기와 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 원문 그림은 등록했으나 학생의 최종 그림 응답을 확인할 수 없어 독립 대조를 마치지 못했습니다. 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e4-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥을 반으로 자른 도식의 윗면 절단선과 치수 표시가 필기와 겹쳐 구조를 원문대로 확정하지 못했습니다. 그림 등록과 출제를 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 338,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 249,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 247,
    fixedOriginalVerifiedItems: 189,
    verifiedCopiedItems: 1,
    lockedItems: 744,
    handwrittenAnswerMismatches: 28,
    handwrittenAnswerUnclear: 114
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 38차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    const expectedIds = [
      "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4", "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4", "6-2s-u6-e2-mission-4",
      "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2", "6-2s-u6-e3-example-3", "6-2s-u6-e3-example-4",
      "6-2s-u6-e3-mission-1", "6-2s-u6-e3-mission-2", "6-2s-u6-e3-mission-3", "6-2s-u6-e3-mission-4", "6-2s-u6-e3-mission-5", "6-2s-u6-e3-mission-6",
      "6-2s-u6-e4-exploration", "6-2s-u6-e4-example-1", "6-2s-u6-e4-example-2", "6-2s-u6-e4-example-3", "6-2s-u6-e4-example-4",
      "6-2s-u6-e4-mission-1", "6-2s-u6-e4-mission-2", "6-2s-u6-e4-mission-3"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.filter(item => item.verified).length !== 1
      || items.filter(item => item.sourceReadable === false).length !== 21
      || items.filter(item => item.independent).length !== 2
      || items.filter(item => item.handwriting === "mismatch").length !== 1
      || items.some(item => item.candidateTypeId !== null || (!item.verified && !item.reason.includes("확인 필요")))) {
      throw new Error("38차 검수 묶음의 coverage 순서·판독·답 대조·잠금 상태가 다릅니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`38차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 3 (현재 coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH39 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const unreadableReason = "확인 필요: 고해상도 원본의 필기 중첩 또는 그림 구조를 인쇄 내용과 분리해 확정하지 못해 원문 등록·독립 답 대조를 보류하고 잠금을 유지합니다.";
  const items = [
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥 표면의 실 경로와 밑면 치수 기준을 그림에서 확정하지 못해 원문 그림 등록과 독립 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·여섯 원기둥의 맞닿은 배열·포장 범위를 대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고깔모자 전개도의 색칠 경계와 도형 치수를 필기와 분리해 확정하지 못해 원문 등록과 넓이 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 그림·회전 조건을 대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 원문 원뿔·전개도는 고정 등록했으나 필기 표시와 인쇄된 최단 경로를 분리해 책의 그림 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔 절단선·점 표식과 필기 표시가 겹쳐 원문 도식 및 응답을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 인쇄된 회전 전 도형과 회전 후 그림·필기 응답을 분리하지 못해 원문 그림 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대의 반지름·높이 표식과 절단면의 인쇄 경계를 필기와 분리하지 못해 독립 계산과 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 회전 전 도형·회전축을 그린 필기 응답이 인쇄 그림과 겹쳐 답을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e3-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 인쇄된 지름 조건을 독립 계산한 결과와 책의 필기 답이 일치하지 않아 원문 고정 등록 후 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥과 원뿔의 인쇄 단면 음영·축 기준을 필기와 구분해 원문 도식을 정확히 등록하지 못해 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 전개도의 두 부채꼴 연결·각도 표식과 손글씨가 겹쳐 원문 구조 및 최종 답을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e4-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대 전개도의 안쪽·바깥쪽 원호와 밑면 원의 연결 구조를 정확히 분리하지 못해 원문 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 속이 빈 회전체의 회전축·치수·절단 경계를 원문 그림대로 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e4-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 인쇄 치수는 읽히지만 네 모서리 절단의 3D 경계를 원본 투영과 같은 구조로 재현하지 못해 근사 그림 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 반으로 자른 원기둥의 절단면·치수 표식에 필기가 겹쳐 원문 도식과 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체의 회전축·절단면 치수와 필기 흔적을 분리해 원문 답 형식을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e4-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 직사각형의 회전축·치수 표식과 필기 응답이 겹쳐 원문 구조 및 겉넓이 차를 확정하지 못했습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 339,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 251,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 248,
    fixedOriginalVerifiedItems: 189,
    verifiedCopiedItems: 1,
    lockedItems: 744,
    handwrittenAnswerMismatches: 30,
    handwrittenAnswerUnclear: 112
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 39차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    const expectedIds = [
      "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4", "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4", "6-2s-u6-e2-mission-4",
      "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2", "6-2s-u6-e3-example-3", "6-2s-u6-e3-example-4",
      "6-2s-u6-e3-mission-1", "6-2s-u6-e3-mission-2", "6-2s-u6-e3-mission-3", "6-2s-u6-e3-mission-4", "6-2s-u6-e3-mission-5", "6-2s-u6-e3-mission-6",
      "6-2s-u6-e4-exploration", "6-2s-u6-e4-example-1", "6-2s-u6-e4-example-2", "6-2s-u6-e4-example-3", "6-2s-u6-e4-example-4",
      "6-2s-u6-e4-mission-2", "6-2s-u6-e4-mission-3", "6-2s-u6-e4-mission-4"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.filter(item => item.verified).length !== 0
      || items.filter(item => item.sourceReadable === false).length !== 21
      || items.filter(item => item.independent).length !== 3
      || items.filter(item => item.handwriting === "mismatch").length !== 3
      || items.some(item => item.candidateTypeId !== null || !item.reason.includes("확인 필요"))) {
      throw new Error("39차 검수 묶음의 현재 coverage 잠금 순서·판독·답 대조·잠금 상태가 다릅니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`39차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = false;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 4 (고해상도 재렌더 후 잠금 상위 25개 재대조).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH40 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥 표면의 실 경로·끝점·치수 기준이 필기와 겹쳐 원문 그림과 길이 해석을 확정하지 못해 등록·독립 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·여섯 원기둥의 맞닿은 배열·포장 경계를 재대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고깔모자 전개도의 색칠 경계와 치수 표식이 필기와 겹쳐 원문 도식과 넓이 답 대조를 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 그림·회전 조건을 재대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 원뿔·옆면 전개도 원문은 등록되어 있으나 필기 중첩으로 시작점·최단 경로와 책의 그림 답을 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔 절단선·점 표식·치수에 여러 필기가 겹쳐 인쇄 도식과 응답 형식을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고해상도 원본에서도 회전축·단면 치수와 필기 중첩을 분리하지 못해 원문 등록·독립 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 인쇄 회전 전 도형·회전축과 필기 응답이 겹쳐 원문 그림과 요구 응답 형식을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체 축 단면·치수 표식이 필기와 겹쳐 정확한 원문 도형과 독립 계산을 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대 반지름·높이 표식과 절단면 인쇄 경계가 필기와 겹쳐 독립 계산·답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 두 회전체의 축 단면 치수와 필기 응답 표시가 겹쳐 원문 구조와 답 형식을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 회전 전 평면도형·회전축 위에 필기 그림이 겹쳐 원문 그림과 최소 도형 응답을 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 인쇄된 지름 조건과 원문 문장을 재대조하고 독립 계산했으나 책의 필기 답이 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥·원뿔의 인쇄 단면 음영과 축 기준이 필기와 겹쳐 원문 그림·응답을 정확히 등록하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체 절단 도형·치수와 수정 필기가 겹쳐 원문 구조와 최종 계산을 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 회전체의 회전축·단면 치수와 필기 중첩으로 최소 도형 넓이 및 책의 답을 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전축에 수직인 단면의 크기 표식과 필기가 겹쳐 원문 구조·응답을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 잘라낸 원기둥의 절단면·각도·높이 표식이 필기와 겹쳐 겉넓이 계산에 필요한 원문 구조를 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 전개도의 두 부채꼴 연결·각도 표식이 필기와 겹쳐 원문 구조 및 답을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대 전개도의 안쪽·바깥쪽 원호와 밑면 연결이 필기와 겹쳐 원문 도식 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 속이 빈 회전체의 회전축·치수·절단 경계가 필기와 겹쳐 원문 구조 및 겉넓이를 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e4-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 인쇄 치수는 읽히지만 네 모서리 절단의 3D 경계를 원본 투영과 같은 구조로 재현할 수 없어 근사 그림 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 반으로 자른 원기둥의 절단면·치수 표식에 필기가 겹쳐 원문 도식과 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체의 회전축·절단면 치수와 필기 흔적을 분리해 원문 답 형식을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e4-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 직사각형의 회전축·치수 표식과 필기 응답이 겹쳐 원문 구조 및 겉넓이 차를 확정하지 못했습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 339,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 251,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 248,
    fixedOriginalVerifiedItems: 189,
    verifiedCopiedItems: 1,
    lockedItems: 744,
    handwrittenAnswerMismatches: 30,
    handwrittenAnswerUnclear: 112
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    const previous = root.HSE_SILRYEOK_BATCH39?.items || [];
    if (!semester) throw new Error("6-2 실력 40차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 25 || previous.length !== 25
      || items.some((item, index) => item.sourceItemId !== previous[index]?.sourceItemId)
      || items.some(item => item.verified || item.candidateTypeId !== null || !item.reason.includes("확인 필요"))
      || items.filter(item => item.sourceReadable === false).length !== 21
      || items.filter(item => item.independent).length !== 3
      || items.filter(item => item.handwriting === "mismatch").length !== 3) {
      throw new Error("40차 검수 묶음은 현재 coverage 잠금 순서 상위 25개를 모두 잠근 채 재대조해야 합니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`40차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = false;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-30: 심화 4-1 6단원 개념탐구 3 원문 검증 3문항. 키는 심화 원문 id(4-1-u6-e3-…). pool[0]은 심화 책 원문, pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, label, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-u6-simhwa.js가 심화 유형에 끼운다.
// 예제 3-4(4-1-u6-e3-example-3-4)는 현재 생성기(8열 배열표의 3×3칸 합)가 심화 원문과 같은 구조라 넣지 않음(keep).
// scratchpad work-e3/build.py로 만들고 verify.py로 답을 독립 계산(완전 탐색)했다.
// 2026-11-30: Mission 3 배열표는 원본(67쪽)처럼 1~3행 전체, 4행 앞 세 수, 줄임표, 마지막 완성 행의 끝 네 수만 보인다(답·풀이 그대로).
(function (root) {
  "use strict";
  const POOLS = {
 "4-1-u6-e3-exploration": {
  "key": "simhwa41U6E3Exploration",
  "label": "일정하게 커지는 수를 처음부터 몇 번째 수까지 더하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 규칙적으로 나열한 자연수가 있습니다. 처음 수부터 32번째 수까지의 합을 구하세요.</p><p style=\"text-align:center\">8, 15, 22, 29, …</p>",
    "answer": "3728",
    "solution": "<ol><li>수는 8부터 7씩 커집니다.</li><li>32번째 수는 8+7×31=225입니다.</li><li>처음 수와 32번째 수, 둘째 수와 31번째 수, …를 짝지으면 한 쌍의 합은 8+225=233로 같고, 이런 쌍이 32÷2=16쌍입니다.</li><li>합은 233×16=3728입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 규칙적으로 나열한 자연수가 있습니다. 처음 수부터 28번째 수까지의 합을 구하세요.</p><p style=\"text-align:center\">5, 11, 17, 23, …</p>",
    "answer": "2408",
    "solution": "<ol><li>수는 5부터 6씩 커집니다.</li><li>28번째 수는 5+6×27=167입니다.</li><li>처음 수와 28번째 수, 둘째 수와 27번째 수, …를 짝지으면 한 쌍의 합은 5+167=172로 같고, 이런 쌍이 28÷2=14쌍입니다.</li><li>합은 172×14=2408입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 규칙적으로 나열한 자연수가 있습니다. 처음 수부터 40번째 수까지의 합을 구하세요.</p><p style=\"text-align:center\">9, 13, 17, 21, …</p>",
    "answer": "3480",
    "solution": "<ol><li>수는 9부터 4씩 커집니다.</li><li>40번째 수는 9+4×39=165입니다.</li><li>처음 수와 40번째 수, 둘째 수와 39번째 수, …를 짝지으면 한 쌍의 합은 9+165=174로 같고, 이런 쌍이 40÷2=20쌍입니다.</li><li>합은 174×20=3480입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-example-3-1": {
  "key": "simhwa41U6E3Example31",
  "label": "1부터 연속한 홀수의 합에서 가장 큰 홀수 찾기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있습니다. 이들의 합이 529일 때 가장 큰 홀수는 무엇인가요?</p>",
    "answer": "45",
    "solution": "<ol><li>1=1×1, 1+3=4=2×2, 1+3+5=9=3×3, 1+3+5+7=16=4×4이므로 1부터 연속한 홀수 □개의 합은 □×□입니다.</li><li>529=23×23이므로 홀수 23개를 더한 것입니다.</li><li>23번째 홀수는 2×23−1=45입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있습니다. 이들의 합이 441일 때 가장 큰 홀수는 무엇인가요?</p>",
    "answer": "41",
    "solution": "<ol><li>1=1×1, 1+3=4=2×2, 1+3+5=9=3×3, 1+3+5+7=16=4×4이므로 1부터 연속한 홀수 □개의 합은 □×□입니다.</li><li>441=21×21이므로 홀수 21개를 더한 것입니다.</li><li>21번째 홀수는 2×21−1=41입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있습니다. 이들의 합이 676일 때 가장 큰 홀수는 무엇인가요?</p>",
    "answer": "51",
    "solution": "<ol><li>1=1×1, 1+3=4=2×2, 1+3+5=9=3×3, 1+3+5+7=16=4×4이므로 1부터 연속한 홀수 □개의 합은 □×□입니다.</li><li>676=26×26이므로 홀수 26개를 더한 것입니다.</li><li>26번째 홀수는 2×26−1=51입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-example-3-2": {
  "key": "simhwa41U6E3Example32",
  "label": "차가 홀수씩 커지는 수에서 몇 번째 수와 순서 찾기",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>일정한 규칙에 따라 다음과 같이 수를 나열하고 있습니다.</p><p style=\"text-align:center\">3, 6, 11, 18, 27, 38, …</p><ol class=\"source-subquestions\"><li>100번째 수는 무엇인가요?</li><li>486은 몇 번째 수인가요?</li></ol>",
    "answer": "(1) 10002 / (2) 22번째",
    "solution": "<ol><li>이웃한 두 수의 차가 3, 5, 7, 9, 11, …로 홀수가 차례로 커집니다.</li><li>그래서 □번째 수는 2에 1부터 연속한 홀수 □개의 합(□×□)을 더한 수, 곧 □×□+2입니다. (1×1+2=3, 2×2+2=6, 3×3+2=11)</li><li>(1) 100번째 수는 100×100+2=10002입니다.</li><li>(2) 486−2=484=22×22이므로 486은 22번째 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>일정한 규칙에 따라 다음과 같이 수를 나열하고 있습니다.</p><p style=\"text-align:center\">6, 9, 14, 21, 30, 41, …</p><ol class=\"source-subquestions\"><li>100번째 수는 무엇인가요?</li><li>581은 몇 번째 수인가요?</li></ol>",
    "answer": "(1) 10005 / (2) 24번째",
    "solution": "<ol><li>이웃한 두 수의 차가 3, 5, 7, 9, 11, …로 홀수가 차례로 커집니다.</li><li>그래서 □번째 수는 5에 1부터 연속한 홀수 □개의 합(□×□)을 더한 수, 곧 □×□+5입니다. (1×1+5=6, 2×2+5=9, 3×3+5=14)</li><li>(1) 100번째 수는 100×100+5=10005입니다.</li><li>(2) 581−5=576=24×24이므로 581은 24번째 수입니다.</li></ol>"
   },
   {
    "prompt": "<p>일정한 규칙에 따라 다음과 같이 수를 나열하고 있습니다.</p><p style=\"text-align:center\">2, 5, 10, 17, 26, 37, …</p><ol class=\"source-subquestions\"><li>50번째 수는 무엇인가요?</li><li>785는 몇 번째 수인가요?</li></ol>",
    "answer": "(1) 2501 / (2) 28번째",
    "solution": "<ol><li>이웃한 두 수의 차가 3, 5, 7, 9, 11, …로 홀수가 차례로 커집니다.</li><li>그래서 □번째 수는 1에 1부터 연속한 홀수 □개의 합(□×□)을 더한 수, 곧 □×□+1입니다. (1×1+1=2, 2×2+1=5, 3×3+1=10)</li><li>(1) 50번째 수는 50×50+1=2501입니다.</li><li>(2) 785−1=784=28×28이므로 785는 28번째 수입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-example-3-3": {
  "key": "simhwa41U6E3Example33",
  "label": "2개 이상의 연속한 자연수의 합으로 나타내는 방법 수",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>56을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "1가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 56이 되는지 확인하면 다음 경우만 됩니다.</li><li>5+6+…+11=56 (7개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 1가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>45를 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "5가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 45가 되는지 확인하면 다음 경우만 됩니다.</li><li>22+23=45 (2개)입니다.</li><li>14+15+16=45 (3개)입니다.</li><li>7+8+9+10+11=45 (5개)입니다.</li><li>5+6+…+10=45 (6개)입니다.</li><li>1+2+…+9=45 (9개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 5가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>60을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "3가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 60이 되는지 확인하면 다음 경우만 됩니다.</li><li>19+20+21=60 (3개)입니다.</li><li>10+11+12+13+14=60 (5개)입니다.</li><li>4+5+…+11=60 (8개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 3가지입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-2": {
  "key": "simhwa41U6E3Mission2",
  "label": "2개 이상의 연속한 자연수의 합으로 나타내는 방법 수",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>108을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "3가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 108이 되는지 확인하면 다음 경우만 됩니다.</li><li>35+36+37=108 (3개)입니다.</li><li>10+11+…+17=108 (8개)입니다.</li><li>8+9+…+16=108 (9개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 3가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>90을 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "5가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 90이 되는지 확인하면 다음 경우만 됩니다.</li><li>29+30+31=90 (3개)입니다.</li><li>21+22+23+24=90 (4개)입니다.</li><li>16+17+18+19+20=90 (5개)입니다.</li><li>6+7+…+14=90 (9개)입니다.</li><li>2+3+…+13=90 (12개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 5가지입니다.</li></ol>"
   },
   {
    "prompt": "<p>72를 2개 이상의 연속한 자연수의 합으로 나타내는 방법은 모두 몇 가지인가요?</p>",
    "answer": "2가지",
    "solution": "<ol><li>연속한 자연수의 개수가 홀수이면 합은 (가운데 수)×(개수), 짝수이면 (가운데 두 수의 합)×(개수÷2)입니다.</li><li>개수를 2개, 3개, 4개, …로 늘려 가며 72가 되는지 확인하면 다음 경우만 됩니다.</li><li>23+24+25=72 (3개)입니다.</li><li>4+5+…+12=72 (9개)입니다.</li><li>다른 개수로는 첫 수가 자연수가 되지 않으므로 나타내는 방법은 모두 2가지입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-1": {
  "key": "simhwa41U6E3Mission1",
  "label": "일정하게 커지는 수를 처음부터 끝까지 모두 더하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음과 같이 23부터 153까지 규칙적으로 나열한 수들이 있습니다. 이 수들을 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">23, 28, 33, …, 153</p>",
    "answer": "2376",
    "solution": "<ol><li>수는 23부터 5씩 커지므로 수의 개수는 (153−23)÷5+1=27개입니다.</li><li>처음 수와 마지막 수, 둘째 수와 끝에서 둘째 수, …를 짝지으면 한 쌍의 합은 23+153=176로 모두 같습니다.</li><li>합은 176×27÷2=2376입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 17부터 155까지 규칙적으로 나열한 수들이 있습니다. 이 수들을 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">17, 23, 29, …, 155</p>",
    "answer": "2064",
    "solution": "<ol><li>수는 17부터 6씩 커지므로 수의 개수는 (155−17)÷6+1=24개입니다.</li><li>처음 수와 마지막 수, 둘째 수와 끝에서 둘째 수, …를 짝지으면 한 쌍의 합은 17+155=172로 모두 같습니다.</li><li>합은 172×24÷2=2064입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음과 같이 14부터 142까지 규칙적으로 나열한 수들이 있습니다. 이 수들을 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">14, 18, 22, …, 142</p>",
    "answer": "2574",
    "solution": "<ol><li>수는 14부터 4씩 커지므로 수의 개수는 (142−14)÷4+1=33개입니다.</li><li>처음 수와 마지막 수, 둘째 수와 끝에서 둘째 수, …를 짝지으면 한 쌍의 합은 14+142=156로 모두 같습니다.</li><li>합은 156×33÷2=2574입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-3": {
  "key": "simhwa41U6E3Mission3",
  "label": "수 배열표의 직사각형 묶음 합으로 가장 큰 수 찾기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어 있는 6개의 수를 더하면 그 합은 81입니다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어 있는 6개의 수를 더했을 때 그 합이 429이라면 6개의 수 중에서 가장 큰 수는 무엇인가요?</p><svg viewBox=\"0 0 296 160\" style=\"width:100%;max-width:316px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1부터 100까지 자연수를 한 줄에 7개씩 배열한 표와 가로 3칸, 세로 2칸 직사각형 묶음\"><rect x=\"1\" y=\"1\" width=\"294\" height=\"158\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">1</text><text x=\"68.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">2</text><text x=\"108.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">3</text><text x=\"148.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">4</text><text x=\"188.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">5</text><text x=\"228.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">6</text><text x=\"268.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">7</text><text x=\"28.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">8</text><text x=\"68.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">9</text><text x=\"108.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">10</text><text x=\"148.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">11</text><text x=\"188.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">12</text><text x=\"228.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">13</text><text x=\"268.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">14</text><text x=\"28.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">15</text><text x=\"68.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">16</text><text x=\"108.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">17</text><text x=\"148.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">18</text><text x=\"188.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">19</text><text x=\"228.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20</text><text x=\"268.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">21</text><text x=\"28.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22</text><text x=\"68.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">23</text><text x=\"108.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">24</text><text x=\"148.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"68.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"148.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95</text><text x=\"188.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">96</text><text x=\"228.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">97</text><text x=\"268.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">98</text><rect x=\"51\" y=\"33\" width=\"114\" height=\"46\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/></svg>",
    "answer": "76",
    "solution": "<ol><li>한 줄에 7개씩 있으므로 바로 아래 수는 7만큼 큽니다. 직사각형 안의 가장 작은 수를 □라 하면 6개의 수는 □, □+1, □+2, □+7, □+8, □+9입니다.</li><li>6개의 수의 합은 □×6+27입니다. (그림: 9×6+27=81)</li><li>□×6+27=429에서 □×6=402, □=67입니다.</li><li>6개의 수는 67, 68, 69, 74, 75, 76이므로 가장 큰 수는 76입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어 있는 6개의 수를 더하면 그 합은 57입니다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어 있는 6개의 수를 더했을 때 그 합이 501이라면 6개의 수 중에서 가장 큰 수는 무엇인가요?</p><svg viewBox=\"0 0 296 160\" style=\"width:100%;max-width:316px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1부터 100까지 자연수를 한 줄에 7개씩 배열한 표와 가로 2칸, 세로 3칸 직사각형 묶음\"><rect x=\"1\" y=\"1\" width=\"294\" height=\"158\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">1</text><text x=\"68.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">2</text><text x=\"108.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">3</text><text x=\"148.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">4</text><text x=\"188.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">5</text><text x=\"228.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">6</text><text x=\"268.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">7</text><text x=\"28.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">8</text><text x=\"68.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">9</text><text x=\"108.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">10</text><text x=\"148.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">11</text><text x=\"188.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">12</text><text x=\"228.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">13</text><text x=\"268.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">14</text><text x=\"28.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">15</text><text x=\"68.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">16</text><text x=\"108.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">17</text><text x=\"148.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">18</text><text x=\"188.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">19</text><text x=\"228.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20</text><text x=\"268.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">21</text><text x=\"28.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22</text><text x=\"68.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">23</text><text x=\"108.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">24</text><text x=\"148.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"68.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"148.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95</text><text x=\"188.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">96</text><text x=\"228.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">97</text><text x=\"268.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">98</text><rect x=\"51\" y=\"9\" width=\"74\" height=\"70\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/></svg>",
    "answer": "91",
    "solution": "<ol><li>한 줄에 7개씩 있으므로 바로 아래 수는 7만큼 큽니다. 직사각형 안의 가장 작은 수를 □라 하면 6개의 수는 □, □+1, □+7, □+8, □+14, □+15입니다.</li><li>6개의 수의 합은 □×6+45입니다. (그림: 2×6+45=57)</li><li>□×6+45=501에서 □×6=456, □=76입니다.</li><li>6개의 수는 76, 77, 83, 84, 90, 91이므로 가장 큰 수는 91입니다.</li></ol>"
   },
   {
    "prompt": "<p>1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어 있는 6개의 수를 더하면 그 합은 90입니다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어 있는 6개의 수를 더했을 때 그 합이 498이라면 6개의 수 중에서 가장 큰 수는 무엇인가요?</p><svg viewBox=\"0 0 336 160\" style=\"width:100%;max-width:356px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"1부터 100까지 자연수를 한 줄에 8개씩 배열한 표와 가로 3칸, 세로 2칸 직사각형 묶음\"><rect x=\"1\" y=\"1\" width=\"334\" height=\"158\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">1</text><text x=\"68.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">2</text><text x=\"108.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">3</text><text x=\"148.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">4</text><text x=\"188.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">5</text><text x=\"228.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">6</text><text x=\"268.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">7</text><text x=\"308.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">8</text><text x=\"28.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">9</text><text x=\"68.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">10</text><text x=\"108.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">11</text><text x=\"148.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">12</text><text x=\"188.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">13</text><text x=\"228.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">14</text><text x=\"268.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">15</text><text x=\"308.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">16</text><text x=\"28.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">17</text><text x=\"68.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">18</text><text x=\"108.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">19</text><text x=\"148.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">20</text><text x=\"188.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">21</text><text x=\"228.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">22</text><text x=\"268.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">23</text><text x=\"308.0\" y=\"68.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">24</text><text x=\"28.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">25</text><text x=\"68.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">26</text><text x=\"108.0\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">27</text><text x=\"148.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"68.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">⋯</text><text x=\"188.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">93</text><text x=\"228.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">94</text><text x=\"268.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">95</text><text x=\"308.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px;font-family:inherit;fill:#222\">96</text><rect x=\"51\" y=\"33\" width=\"114\" height=\"46\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/></svg>",
    "answer": "88",
    "solution": "<ol><li>한 줄에 8개씩 있으므로 바로 아래 수는 8만큼 큽니다. 직사각형 안의 가장 작은 수를 □라 하면 6개의 수는 □, □+1, □+2, □+8, □+9, □+10입니다.</li><li>6개의 수의 합은 □×6+30입니다. (그림: 10×6+30=90)</li><li>□×6+30=498에서 □×6=468, □=78입니다.</li><li>6개의 수는 78, 79, 80, 86, 87, 88이므로 가장 큰 수는 88입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-4": {
  "key": "simhwa41U6E3Mission4",
  "label": "며칠 동안의 날짜 합으로 몇 주 후의 날짜 구하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>달력에서 어떤 주의 화요일부터 토요일까지 5일 동안의 날짜의 합이 45이었습니다. 이 주의 월요일부터 3주 후의 날짜는 며칠인가요?</p>",
    "answer": "27일",
    "solution": "<ol><li>화요일의 날짜를 □라 하면 5일 동안의 날짜는 □, □+1, …, □+4이고 합은 □×5+10입니다.</li><li>□×5=45−10=35이므로 □=7입니다. (7+8+9+10+11=45)</li><li>이 주의 월요일은 6일입니다.</li><li>3주 후는 21일 뒤이므로 6+21=27(일)입니다.</li></ol>"
   },
   {
    "prompt": "<p>달력에서 어떤 주의 목요일부터 토요일까지 3일 동안의 날짜의 합이 36이었습니다. 이 주의 월요일부터 2주 후의 날짜는 며칠인가요?</p>",
    "answer": "22일",
    "solution": "<ol><li>목요일의 날짜를 □라 하면 3일 동안의 날짜는 □, □+1, …, □+2이고 합은 □×3+3입니다.</li><li>□×3=36−3=33이므로 □=11입니다. (11+12+13=36)</li><li>이 주의 월요일은 8일입니다.</li><li>2주 후는 14일 뒤이므로 8+14=22(일)입니다.</li></ol>"
   },
   {
    "prompt": "<p>달력에서 어떤 주의 월요일부터 목요일까지 4일 동안의 날짜의 합이 34이었습니다. 이 주의 금요일부터 2주 후의 날짜는 며칠인가요?</p>",
    "answer": "25일",
    "solution": "<ol><li>월요일의 날짜를 □라 하면 4일 동안의 날짜는 □, □+1, …, □+3이고 합은 □×4+6입니다.</li><li>□×4=34−6=28이므로 □=7입니다. (7+8+9+10=34)</li><li>이 주의 금요일은 11일입니다.</li><li>2주 후는 14일 뒤이므로 11+14=25(일)입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-5": {
  "key": "simhwa41U6E3Mission5",
  "label": "묶어 나열한 수에서 몇 번째 묶음의 합 구하기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>홀수를 다음과 같이 묶어 나열하였습니다. 10번째 묶음 속에 들어 있는 수를 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">(1), (3, 5), (7, 9, 11), (13, 15, 17, 19), …</p>",
    "answer": "1000",
    "solution": "<ol><li>□번째 묶음에는 수가 □개 들어 있으므로 9번째 묶음까지 수는 1+2+…+9=45개입니다.</li><li>10번째 묶음은 46번째 홀수인 91부터 10개, 곧 91, 93, …, 109입니다.</li><li>처음 수와 마지막 수를 짝지으면 91+109=200이므로 합은 200×10÷2=1000입니다.</li></ol>"
   },
   {
    "prompt": "<p>홀수를 다음과 같이 묶어 나열하였습니다. 8번째 묶음 속에 들어 있는 수를 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">(1), (3, 5), (7, 9, 11), (13, 15, 17, 19), …</p>",
    "answer": "512",
    "solution": "<ol><li>□번째 묶음에는 수가 □개 들어 있으므로 7번째 묶음까지 수는 1+2+…+7=28개입니다.</li><li>8번째 묶음은 29번째 홀수인 57부터 8개, 곧 57, 59, …, 71입니다.</li><li>처음 수와 마지막 수를 짝지으면 57+71=128이므로 합은 128×8÷2=512입니다.</li></ol>"
   },
   {
    "prompt": "<p>짝수를 다음과 같이 묶어 나열하였습니다. 9번째 묶음 속에 들어 있는 수를 모두 더하면 그 합은 얼마인가요?</p><p style=\"text-align:center\">(2), (4, 6), (8, 10, 12), (14, 16, 18, 20), …</p>",
    "answer": "738",
    "solution": "<ol><li>□번째 묶음에는 수가 □개 들어 있으므로 8번째 묶음까지 수는 1+2+…+8=36개입니다.</li><li>9번째 묶음은 37번째 짝수인 74부터 9개, 곧 74, 76, …, 90입니다.</li><li>처음 수와 마지막 수를 짝지으면 74+90=164이므로 합은 164×9÷2=738입니다.</li></ol>"
   }
  ]
 },
 "4-1-u6-e3-mission-6": {
  "key": "simhwa41U6E3Mission6",
  "label": "이웃한 세 수의 합이 같은 십자 칸에서 수 찾기",
  "resultContract": "single-value",
  "answerVisualRequired": false,
  "pool": [
   {
    "prompt": "<p>다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 칸마다 모두 숫자가 하나씩 들어 있습니다. 가로줄에서 서로 이웃한 어느 세 수의 합도 20이고, 세로줄에서 서로 이웃한 어느 세 수의 합도 21입니다. 이때 색칠된 칸에 들어갈 수를 구하세요.</p><svg viewBox=\"0 0 324 324\" style=\"width:100%;max-width:364px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"가로 12칸과 세로 12칸이 한 칸에서 겹친 십자 모양, 색칠된 칸 하나\"><rect x=\"6\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"19.0\" y=\"201.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">5</text><rect x=\"32\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"58\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"110\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"136\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"162\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"188\" y=\"188\" width=\"26\" height=\"26\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"240\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"266\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"292\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"6\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">3</text><rect x=\"214\" y=\"32\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"58\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"84\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"136\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"162\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"214\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"240\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"266\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"292\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"305.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">8</text></svg>",
    "answer": "5",
    "solution": "<ol><li>이웃한 세 칸의 합이 늘 같으므로 ㉮+㉯+㉰=㉯+㉰+㉱에서 ㉮=㉱입니다. 곧 세 칸마다 같은 수가 되풀이됩니다.</li><li>세로줄(위에서부터): 1번째 칸 3, 12번째 칸 8이므로 세 수가 3, 10, 8의 순서로 되풀이됩니다. 겹치는 칸은 세로줄의 8번째 칸이므로 10입니다.</li><li>가로줄(왼쪽부터): 1번째 칸 5이고 겹치는 칸(가로줄의 9번째 칸)이 10이므로, 세 수가 5, 5, 10의 순서로 되풀이됩니다.</li><li>색칠된 칸은 가로줄의 8번째 칸이므로 5입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 칸마다 모두 숫자가 하나씩 들어 있습니다. 가로줄에서 서로 이웃한 어느 세 수의 합도 18이고, 세로줄에서 서로 이웃한 어느 세 수의 합도 17입니다. 이때 색칠된 칸에 들어갈 수를 구하세요.</p><svg viewBox=\"0 0 324 324\" style=\"width:100%;max-width:364px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"가로 12칸과 세로 12칸이 한 칸에서 겹친 십자 모양, 색칠된 칸 하나\"><rect x=\"6\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"19.0\" y=\"201.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">4</text><rect x=\"32\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"58\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"110\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"136\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"162\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"188\" y=\"188\" width=\"26\" height=\"26\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"240\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"266\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"292\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"6\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">2</text><rect x=\"214\" y=\"32\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"58\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"84\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"136\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"162\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"214\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"240\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"266\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"292\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"227.0\" y=\"305.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">9</text></svg>",
    "answer": "8",
    "solution": "<ol><li>이웃한 세 칸의 합이 늘 같으므로 ㉮+㉯+㉰=㉯+㉰+㉱에서 ㉮=㉱입니다. 곧 세 칸마다 같은 수가 되풀이됩니다.</li><li>세로줄(위에서부터): 1번째 칸 2, 12번째 칸 9이므로 세 수가 2, 6, 9의 순서로 되풀이됩니다. 겹치는 칸은 세로줄의 8번째 칸이므로 6입니다.</li><li>가로줄(왼쪽부터): 1번째 칸 4이고 겹치는 칸(가로줄의 9번째 칸)이 6이므로, 세 수가 4, 8, 6의 순서로 되풀이됩니다.</li><li>색칠된 칸은 가로줄의 8번째 칸이므로 8입니다.</li></ol>"
   },
   {
    "prompt": "<p>다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 칸마다 모두 숫자가 하나씩 들어 있습니다. 가로줄에서 서로 이웃한 어느 세 수의 합도 22이고, 세로줄에서 서로 이웃한 어느 세 수의 합도 19입니다. 이때 색칠된 칸에 들어갈 수를 구하세요.</p><svg viewBox=\"0 0 324 324\" style=\"width:100%;max-width:364px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"가로 12칸과 세로 12칸이 한 칸에서 겹친 십자 모양, 색칠된 칸 하나\"><rect x=\"6\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"32\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"58\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"110\" y=\"110\" width=\"26\" height=\"26\" fill=\"#c8c8c8\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"136\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"162\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"188\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"214\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"240\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"266\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"292\" y=\"110\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"305.0\" y=\"123.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">7</text><rect x=\"84\" y=\"6\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"97.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">4</text><rect x=\"84\" y=\"32\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"58\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"84\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"136\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"162\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"188\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"214\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"240\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"266\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><rect x=\"84\" y=\"292\" width=\"26\" height=\"26\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"97.0\" y=\"305.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:15px;font-family:inherit;fill:#222;font-weight:700\">6</text></svg>",
    "answer": "6",
    "solution": "<ol><li>이웃한 세 칸의 합이 늘 같으므로 ㉮+㉯+㉰=㉯+㉰+㉱에서 ㉮=㉱입니다. 곧 세 칸마다 같은 수가 되풀이됩니다.</li><li>세로줄(위에서부터): 1번째 칸 4, 12번째 칸 6이므로 세 수가 4, 9, 6의 순서로 되풀이됩니다. 겹치는 칸은 세로줄의 5번째 칸이므로 9입니다.</li><li>가로줄(왼쪽부터): 12번째 칸 7이고 겹치는 칸(가로줄의 4번째 칸)이 9이므로, 세 수가 9, 6, 7의 순서로 되풀이됩니다.</li><li>색칠된 칸은 가로줄의 5번째 칸이므로 6입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SIMHWA41_U6_POOLS = Object.assign(root.HSE_SIMHWA41_U6_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-30: 심화 4-1 6단원 개념탐구 5 원문 검증 3문항. 키는 심화 원문 id(4-1-u6-e5-…). pool[0]은 심화 책 원문, pool[1]·[2]는 같은 구조·다른 수.
// 형식: { key, label, resultContract, answerVisualRequired, pool: [{ prompt, answer, solution, answerVisual? } ×3] } — source-4-1-u6-simhwa.js가 심화 유형에 끼운다.
// 답 검증: 완전 탐색·직접 계산(작업 기록 work-e5/verify.py). 그림은 build.py로 만든 인라인 SVG.
// 2026-11-30: 성냥개비 상자 그림(개념탐구 5 본문·Mission 3)은 원본처럼 면을 비우고 뒤쪽 모서리까지 모두 그린 뼈대로 그린다(성냥개비를 세는 문제).
(function (root) {
  "use strict";
  const POOLS = {
  "4-1-u6-e5-exploration": {
 "key": "simhwa41U6E5Exploration",
 "label": "계단 모양으로 놓은 성냥개비 상자의 성냥개비 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음과 같이 성냥개비로 상자 모양을 만들었습니다. 8열까지 만들려면 필요한 성냥개비는 모두 몇 개인지 구하세요.</p><svg viewBox=\"10 0 490 440\" role=\"img\" aria-label=\"교재 그림: 성냥개비로 만든 상자 모양이 1열, 2열, 3열로 계단처럼 늘어나는 그림\" style=\"width:300px;max-width:100%;height:auto;display:block;margin:6px auto\"><line x1=\"30\" y1=\"106\" x2=\"117\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"151\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"117\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"204\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"151\" y1=\"176\" x2=\"238\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"238\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"204\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"238\" y2=\"92\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"291\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"325\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"291\" y1=\"106\" x2=\"325\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"291\" y1=\"106\" x2=\"291\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"325\" y1=\"176\" x2=\"325\" y2=\"92\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"272\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"272\" y1=\"246\" x2=\"359\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"325\" y1=\"176\" x2=\"359\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"359\" y1=\"246\" x2=\"359\" y2=\"162\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"359\" y1=\"246\" x2=\"393\" y2=\"316\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"30\" y1=\"22\" x2=\"117\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"176\" x2=\"151\" y2=\"176\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"92\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"106\" x2=\"64\" y2=\"176\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"22\" x2=\"64\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"117\" y1=\"22\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"106\" x2=\"30\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"176\" x2=\"64\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"176\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"117\" y1=\"22\" x2=\"204\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"92\" x2=\"238\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"204\" y1=\"22\" x2=\"238\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"204\" y1=\"22\" x2=\"291\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"238\" y1=\"92\" x2=\"325\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"291\" y1=\"22\" x2=\"325\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"246\" x2=\"272\" y2=\"246\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"162\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"176\" x2=\"185\" y2=\"246\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"92\" x2=\"185\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"238\" y1=\"92\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"246\" x2=\"185\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"246\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"162\" x2=\"359\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"325\" y1=\"92\" x2=\"359\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"316\" x2=\"393\" y2=\"316\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"232\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"246\" x2=\"306\" y2=\"316\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"162\" x2=\"306\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"359\" y1=\"162\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"316\" x2=\"306\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"393\" y1=\"316\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"107\" y1=\"186\" x2=\"88\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"88\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">1열</text><line x1=\"228\" y1=\"256\" x2=\"218\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"218\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">2열</text><line x1=\"349\" y1=\"326\" x2=\"358\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"358\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">3열</text><text x=\"470\" y=\"175\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">…</text></svg>",
   "answer": "229개",
   "solution": "<ol><li>1열, 2열, 3열, …에는 상자가 1개, 2개, 3개, … 놓이므로 8열에는 상자가 8개 놓입니다. 성냥개비를 가로, 세로, 높이 방향으로 나누어 셉니다.</li><li>윗면에서 가로 방향 성냥개비는 2+3+4+…+9=44(개), 세로 방향 성냥개비는 1+2+3+…+8+8=44(개)입니다.</li><li>아랫면도 윗면과 같으므로 가로, 세로 방향 성냥개비는 (44+44)×2=176(개)입니다.</li><li>높이 방향 성냥개비는 윗면의 꼭짓점마다 1개씩이므로 2+3+4+…+9+9=53(개)입니다.</li><li>필요한 성냥개비는 모두 176+53=229(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음과 같이 성냥개비로 상자 모양을 만들었습니다. 6열까지 만들려면 필요한 성냥개비는 모두 몇 개인지 구하세요.</p><svg viewBox=\"10 0 490 440\" role=\"img\" aria-label=\"교재 그림: 성냥개비로 만든 상자 모양이 1열, 2열, 3열로 계단처럼 늘어나는 그림\" style=\"width:300px;max-width:100%;height:auto;display:block;margin:6px auto\"><line x1=\"30\" y1=\"106\" x2=\"117\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"151\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"117\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"204\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"151\" y1=\"176\" x2=\"238\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"238\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"204\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"238\" y2=\"92\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"291\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"325\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"291\" y1=\"106\" x2=\"325\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"291\" y1=\"106\" x2=\"291\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"325\" y1=\"176\" x2=\"325\" y2=\"92\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"272\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"272\" y1=\"246\" x2=\"359\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"325\" y1=\"176\" x2=\"359\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"359\" y1=\"246\" x2=\"359\" y2=\"162\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"359\" y1=\"246\" x2=\"393\" y2=\"316\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"30\" y1=\"22\" x2=\"117\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"176\" x2=\"151\" y2=\"176\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"92\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"106\" x2=\"64\" y2=\"176\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"22\" x2=\"64\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"117\" y1=\"22\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"106\" x2=\"30\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"176\" x2=\"64\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"176\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"117\" y1=\"22\" x2=\"204\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"92\" x2=\"238\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"204\" y1=\"22\" x2=\"238\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"204\" y1=\"22\" x2=\"291\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"238\" y1=\"92\" x2=\"325\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"291\" y1=\"22\" x2=\"325\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"246\" x2=\"272\" y2=\"246\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"162\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"176\" x2=\"185\" y2=\"246\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"92\" x2=\"185\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"238\" y1=\"92\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"246\" x2=\"185\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"246\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"162\" x2=\"359\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"325\" y1=\"92\" x2=\"359\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"316\" x2=\"393\" y2=\"316\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"232\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"246\" x2=\"306\" y2=\"316\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"162\" x2=\"306\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"359\" y1=\"162\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"316\" x2=\"306\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"393\" y1=\"316\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"107\" y1=\"186\" x2=\"88\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"88\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">1열</text><line x1=\"228\" y1=\"256\" x2=\"218\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"218\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">2열</text><line x1=\"349\" y1=\"326\" x2=\"358\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"358\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">3열</text><text x=\"470\" y=\"175\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">…</text></svg>",
   "answer": "142개",
   "solution": "<ol><li>1열, 2열, 3열, …에는 상자가 1개, 2개, 3개, … 놓이므로 6열에는 상자가 6개 놓입니다. 성냥개비를 가로, 세로, 높이 방향으로 나누어 셉니다.</li><li>윗면에서 가로 방향 성냥개비는 2+3+4+…+7=27(개), 세로 방향 성냥개비는 1+2+3+…+6+6=27(개)입니다.</li><li>아랫면도 윗면과 같으므로 가로, 세로 방향 성냥개비는 (27+27)×2=108(개)입니다.</li><li>높이 방향 성냥개비는 윗면의 꼭짓점마다 1개씩이므로 2+3+4+…+7+7=34(개)입니다.</li><li>필요한 성냥개비는 모두 108+34=142(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음과 같이 성냥개비로 상자 모양을 만들었습니다. 9열까지 만들려면 필요한 성냥개비는 모두 몇 개인지 구하세요.</p><svg viewBox=\"10 0 490 440\" role=\"img\" aria-label=\"교재 그림: 성냥개비로 만든 상자 모양이 1열, 2열, 3열로 계단처럼 늘어나는 그림\" style=\"width:300px;max-width:100%;height:auto;display:block;margin:6px auto\"><line x1=\"30\" y1=\"106\" x2=\"117\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"151\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"117\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"117\" y1=\"106\" x2=\"204\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"151\" y1=\"176\" x2=\"238\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"238\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"204\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"238\" y2=\"92\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"204\" y1=\"106\" x2=\"291\" y2=\"106\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"325\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"291\" y1=\"106\" x2=\"325\" y2=\"176\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"291\" y1=\"106\" x2=\"291\" y2=\"22\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"325\" y1=\"176\" x2=\"325\" y2=\"92\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"238\" y1=\"176\" x2=\"272\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"272\" y1=\"246\" x2=\"359\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"325\" y1=\"176\" x2=\"359\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"359\" y1=\"246\" x2=\"359\" y2=\"162\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"359\" y1=\"246\" x2=\"393\" y2=\"316\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"30\" y1=\"22\" x2=\"117\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"176\" x2=\"151\" y2=\"176\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"92\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"106\" x2=\"64\" y2=\"176\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"22\" x2=\"64\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"117\" y1=\"22\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"30\" y1=\"106\" x2=\"30\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"64\" y1=\"176\" x2=\"64\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"176\" x2=\"151\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"117\" y1=\"22\" x2=\"204\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"92\" x2=\"238\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"204\" y1=\"22\" x2=\"238\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"204\" y1=\"22\" x2=\"291\" y2=\"22\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"238\" y1=\"92\" x2=\"325\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"291\" y1=\"22\" x2=\"325\" y2=\"92\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"246\" x2=\"272\" y2=\"246\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"162\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"176\" x2=\"185\" y2=\"246\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"151\" y1=\"92\" x2=\"185\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"238\" y1=\"92\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"185\" y1=\"246\" x2=\"185\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"246\" x2=\"272\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"162\" x2=\"359\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"325\" y1=\"92\" x2=\"359\" y2=\"162\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"316\" x2=\"393\" y2=\"316\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"232\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"246\" x2=\"306\" y2=\"316\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"272\" y1=\"162\" x2=\"306\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"359\" y1=\"162\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"306\" y1=\"316\" x2=\"306\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"393\" y1=\"316\" x2=\"393\" y2=\"232\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"107\" y1=\"186\" x2=\"88\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"88\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">1열</text><line x1=\"228\" y1=\"256\" x2=\"218\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"218\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">2열</text><line x1=\"349\" y1=\"326\" x2=\"358\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.2\"></line><text x=\"358\" y=\"423\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">3열</text><text x=\"470\" y=\"175\" font-size=\"30\" text-anchor=\"middle\" fill=\"#222\">…</text></svg>",
   "answer": "280개",
   "solution": "<ol><li>1열, 2열, 3열, …에는 상자가 1개, 2개, 3개, … 놓이므로 9열에는 상자가 9개 놓입니다. 성냥개비를 가로, 세로, 높이 방향으로 나누어 셉니다.</li><li>윗면에서 가로 방향 성냥개비는 2+3+4+…+10=54(개), 세로 방향 성냥개비는 1+2+3+…+9+9=54(개)입니다.</li><li>아랫면도 윗면과 같으므로 가로, 세로 방향 성냥개비는 (54+54)×2=216(개)입니다.</li><li>높이 방향 성냥개비는 윗면의 꼭짓점마다 1개씩이므로 2+3+4+…+10+10=64(개)입니다.</li><li>필요한 성냥개비는 모두 216+64=280(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-example-5-1": {
 "key": "simhwa41U6E5Example51",
 "label": "정사각형을 하나씩 더 그릴 때 정사각형의 한 변의 길이",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>정사각형 하나를 그린 뒤, 다음과 같이 정사각형을 계속 하나씩 더 그립니다. 처음 그리는 정사각형의 한 변의 길이가 1 cm라면, 10번째 그리는 정사각형의 한 변의 길이는 몇 cm인지 구하세요.</p><svg viewBox=\"0 0 328 72\" style=\"width:360px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"정사각형을 하나씩 더 그려 나가는 모양 첫 번째부터 다섯 번째까지\"><polygon points=\"6,8 18,8 18,20 6,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"24,13.5 31,13.5 31,10 37,16 31,22 31,18.5 24,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"43,8 55,8 55,20 43,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"43,20 55,20 55,32 43,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"61,13.5 68,13.5 68,10 74,16 68,22 68,18.5 61,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"80,8 92,8 92,20 80,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"80,20 92,20 92,32 80,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"92,8 116,8 116,32 92,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"122,13.5 129,13.5 129,10 135,16 129,22 129,18.5 122,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"141,8 153,8 153,20 141,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"141,20 153,20 153,32 141,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"153,8 177,8 177,32 153,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"141,32 177,32 177,68 141,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"183,13.5 190,13.5 190,10 196,16 190,22 190,18.5 183,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"202,8 214,8 214,20 202,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"202,20 214,20 214,32 202,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"214,8 238,8 238,32 214,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"202,32 238,32 238,68 202,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"238,8 298,8 298,68 238,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><circle cx=\"308\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"315\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"322\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "55 cm",
   "solution": "<ol><li>새로 그리는 정사각형의 한 변의 길이는 바로 앞의 두 정사각형의 한 변의 길이의 합과 같습니다.</li><li>정사각형의 한 변의 길이를 차례로 쓰면 1, 1, 2, 3, 5, 8, 13, 21, 34, 55(cm)입니다.</li><li>10번째 그리는 정사각형의 한 변의 길이는 55 cm입니다.</li></ol>"
  },
  {
   "prompt": "<p>정사각형 하나를 그린 뒤, 다음과 같이 정사각형을 계속 하나씩 더 그립니다. 처음 그리는 정사각형의 한 변의 길이가 2 cm라면, 9번째 그리는 정사각형의 한 변의 길이는 몇 cm인지 구하세요.</p><svg viewBox=\"0 0 328 72\" style=\"width:360px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"정사각형을 하나씩 더 그려 나가는 모양 첫 번째부터 다섯 번째까지\"><polygon points=\"6,8 18,8 18,20 6,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"24,13.5 31,13.5 31,10 37,16 31,22 31,18.5 24,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"43,8 55,8 55,20 43,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"43,20 55,20 55,32 43,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"61,13.5 68,13.5 68,10 74,16 68,22 68,18.5 61,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"80,8 92,8 92,20 80,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"80,20 92,20 92,32 80,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"92,8 116,8 116,32 92,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"122,13.5 129,13.5 129,10 135,16 129,22 129,18.5 122,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"141,8 153,8 153,20 141,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"141,20 153,20 153,32 141,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"153,8 177,8 177,32 153,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"141,32 177,32 177,68 141,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"183,13.5 190,13.5 190,10 196,16 190,22 190,18.5 183,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"202,8 214,8 214,20 202,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"202,20 214,20 214,32 202,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"214,8 238,8 238,32 214,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"202,32 238,32 238,68 202,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"238,8 298,8 298,68 238,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><circle cx=\"308\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"315\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"322\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "68 cm",
   "solution": "<ol><li>새로 그리는 정사각형의 한 변의 길이는 바로 앞의 두 정사각형의 한 변의 길이의 합과 같습니다.</li><li>정사각형의 한 변의 길이를 차례로 쓰면 2, 2, 4, 6, 10, 16, 26, 42, 68(cm)입니다.</li><li>9번째 그리는 정사각형의 한 변의 길이는 68 cm입니다.</li></ol>"
  },
  {
   "prompt": "<p>정사각형 하나를 그린 뒤, 다음과 같이 정사각형을 계속 하나씩 더 그립니다. 처음 그리는 정사각형의 한 변의 길이가 1 cm라면, 12번째 그리는 정사각형의 한 변의 길이는 몇 cm인지 구하세요.</p><svg viewBox=\"0 0 328 72\" style=\"width:360px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"정사각형을 하나씩 더 그려 나가는 모양 첫 번째부터 다섯 번째까지\"><polygon points=\"6,8 18,8 18,20 6,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"24,13.5 31,13.5 31,10 37,16 31,22 31,18.5 24,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"43,8 55,8 55,20 43,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"43,20 55,20 55,32 43,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"61,13.5 68,13.5 68,10 74,16 68,22 68,18.5 61,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"80,8 92,8 92,20 80,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"80,20 92,20 92,32 80,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"92,8 116,8 116,32 92,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"122,13.5 129,13.5 129,10 135,16 129,22 129,18.5 122,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"141,8 153,8 153,20 141,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"141,20 153,20 153,32 141,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"153,8 177,8 177,32 153,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"141,32 177,32 177,68 141,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"183,13.5 190,13.5 190,10 196,16 190,22 190,18.5 183,18.5\" style=\"fill:#555;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"202,8 214,8 214,20 202,20\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"202,20 214,20 214,32 202,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"214,8 238,8 238,32 214,32\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"202,32 238,32 238,68 202,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><polygon points=\"238,8 298,8 298,68 238,68\" style=\"fill:none;stroke:#222;stroke-width:1.2px;stroke-linejoin:round\"/><circle cx=\"308\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"315\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"322\" cy=\"66\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "144 cm",
   "solution": "<ol><li>새로 그리는 정사각형의 한 변의 길이는 바로 앞의 두 정사각형의 한 변의 길이의 합과 같습니다.</li><li>정사각형의 한 변의 길이를 차례로 쓰면 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144(cm)입니다.</li><li>12번째 그리는 정사각형의 한 변의 길이는 144 cm입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-example-5-2": {
 "key": "simhwa41U6E5Example52",
 "label": "오각형 모양으로 놓은 바둑돌 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림과 같이 바둑돌을 오각형 모양이 되도록 놓았습니다. 7번째 모양에서 사용된 바둑돌의 개수를 구하세요.</p><svg viewBox=\"0 0 249.8 112.5\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"바둑돌을 오각형 모양으로 놓은 첫 번째부터 세 번째까지\"><line x1=\"8\" y1=\"77\" x2=\"10.8\" y2=\"61.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"10.8\" y1=\"61.2\" x2=\"26.6\" y2=\"59\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"26.6\" y1=\"59\" x2=\"33.6\" y2=\"73.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"33.6\" y1=\"73.4\" x2=\"22.1\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"22.1\" y1=\"84.5\" x2=\"8\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"8\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"10.8\" cy=\"61.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"26.6\" cy=\"59\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"33.6\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"22.1\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"20.8\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫 번째</text><line x1=\"59.6\" y1=\"69.5\" x2=\"62.4\" y2=\"53.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"62.4\" y1=\"53.7\" x2=\"78.3\" y2=\"51.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"78.3\" y1=\"51.5\" x2=\"85.3\" y2=\"65.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"85.3\" y1=\"65.9\" x2=\"73.8\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"73.8\" y1=\"77\" x2=\"59.6\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"59.6\" y1=\"69.5\" x2=\"65.2\" y2=\"37.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"65.2\" y1=\"37.9\" x2=\"96.9\" y2=\"33.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.9\" y1=\"33.5\" x2=\"110.9\" y2=\"62.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"110.9\" y1=\"62.3\" x2=\"87.9\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"87.9\" y1=\"84.5\" x2=\"59.6\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"59.6\" cy=\"69.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"62.4\" cy=\"53.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"78.3\" cy=\"51.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"85.3\" cy=\"65.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"73.8\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"65.2\" cy=\"37.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"81\" cy=\"35.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.9\" cy=\"33.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"103.9\" cy=\"47.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"110.9\" cy=\"62.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"99.4\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"87.9\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"85.3\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">두 번째</text><line x1=\"136.9\" y1=\"62\" x2=\"139.7\" y2=\"46.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"139.7\" y1=\"46.2\" x2=\"155.5\" y2=\"44\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.5\" y1=\"44\" x2=\"162.5\" y2=\"58.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"162.5\" y1=\"58.3\" x2=\"151\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"151\" y1=\"69.5\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"136.9\" y1=\"62\" x2=\"142.5\" y2=\"30.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"142.5\" y1=\"30.4\" x2=\"174.2\" y2=\"26\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"174.2\" y1=\"26\" x2=\"188.2\" y2=\"54.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"188.2\" y1=\"54.7\" x2=\"165.2\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"165.2\" y1=\"77\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"136.9\" y1=\"62\" x2=\"145.2\" y2=\"14.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"145.2\" y1=\"14.7\" x2=\"192.8\" y2=\"8\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"192.8\" y1=\"8\" x2=\"213.8\" y2=\"51.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"213.8\" y1=\"51.1\" x2=\"179.3\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"179.3\" y1=\"84.5\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"136.9\" cy=\"62\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"139.7\" cy=\"46.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"155.5\" cy=\"44\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"162.5\" cy=\"58.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"151\" cy=\"69.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"142.5\" cy=\"30.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"158.3\" cy=\"28.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"174.2\" cy=\"26\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"181.2\" cy=\"40.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"188.2\" cy=\"54.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"176.7\" cy=\"65.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"165.2\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"145.2\" cy=\"14.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"161.1\" cy=\"12.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"176.9\" cy=\"10.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"192.8\" cy=\"8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.8\" cy=\"22.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"206.8\" cy=\"36.8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.8\" cy=\"51.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"202.3\" cy=\"62.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"190.8\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"179.3\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"175.4\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">세 번째</text><circle cx=\"226.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"233.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"240.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "92개",
   "solution": "<ol><li>첫 번째는 5개, 두 번째는 5+7=12(개), 세 번째는 12+10=22(개)입니다.</li><li>다음 모양은 앞의 모양에 바깥쪽 세 변을 새로 놓은 것이므로, 늘어나는 바둑돌은 7개, 10개, 13개, …로 3개씩 많아집니다.</li><li>7번째 모양의 바둑돌은 5+7+10+13+16+19+22=92(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 바둑돌을 오각형 모양이 되도록 놓았습니다. 6번째 모양에서 사용된 바둑돌의 개수를 구하세요.</p><svg viewBox=\"0 0 249.8 112.5\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"바둑돌을 오각형 모양으로 놓은 첫 번째부터 세 번째까지\"><line x1=\"8\" y1=\"77\" x2=\"10.8\" y2=\"61.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"10.8\" y1=\"61.2\" x2=\"26.6\" y2=\"59\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"26.6\" y1=\"59\" x2=\"33.6\" y2=\"73.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"33.6\" y1=\"73.4\" x2=\"22.1\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"22.1\" y1=\"84.5\" x2=\"8\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"8\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"10.8\" cy=\"61.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"26.6\" cy=\"59\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"33.6\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"22.1\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"20.8\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫 번째</text><line x1=\"59.6\" y1=\"69.5\" x2=\"62.4\" y2=\"53.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"62.4\" y1=\"53.7\" x2=\"78.3\" y2=\"51.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"78.3\" y1=\"51.5\" x2=\"85.3\" y2=\"65.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"85.3\" y1=\"65.9\" x2=\"73.8\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"73.8\" y1=\"77\" x2=\"59.6\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"59.6\" y1=\"69.5\" x2=\"65.2\" y2=\"37.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"65.2\" y1=\"37.9\" x2=\"96.9\" y2=\"33.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.9\" y1=\"33.5\" x2=\"110.9\" y2=\"62.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"110.9\" y1=\"62.3\" x2=\"87.9\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"87.9\" y1=\"84.5\" x2=\"59.6\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"59.6\" cy=\"69.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"62.4\" cy=\"53.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"78.3\" cy=\"51.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"85.3\" cy=\"65.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"73.8\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"65.2\" cy=\"37.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"81\" cy=\"35.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.9\" cy=\"33.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"103.9\" cy=\"47.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"110.9\" cy=\"62.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"99.4\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"87.9\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"85.3\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">두 번째</text><line x1=\"136.9\" y1=\"62\" x2=\"139.7\" y2=\"46.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"139.7\" y1=\"46.2\" x2=\"155.5\" y2=\"44\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.5\" y1=\"44\" x2=\"162.5\" y2=\"58.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"162.5\" y1=\"58.3\" x2=\"151\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"151\" y1=\"69.5\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"136.9\" y1=\"62\" x2=\"142.5\" y2=\"30.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"142.5\" y1=\"30.4\" x2=\"174.2\" y2=\"26\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"174.2\" y1=\"26\" x2=\"188.2\" y2=\"54.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"188.2\" y1=\"54.7\" x2=\"165.2\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"165.2\" y1=\"77\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"136.9\" y1=\"62\" x2=\"145.2\" y2=\"14.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"145.2\" y1=\"14.7\" x2=\"192.8\" y2=\"8\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"192.8\" y1=\"8\" x2=\"213.8\" y2=\"51.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"213.8\" y1=\"51.1\" x2=\"179.3\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"179.3\" y1=\"84.5\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"136.9\" cy=\"62\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"139.7\" cy=\"46.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"155.5\" cy=\"44\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"162.5\" cy=\"58.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"151\" cy=\"69.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"142.5\" cy=\"30.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"158.3\" cy=\"28.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"174.2\" cy=\"26\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"181.2\" cy=\"40.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"188.2\" cy=\"54.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"176.7\" cy=\"65.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"165.2\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"145.2\" cy=\"14.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"161.1\" cy=\"12.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"176.9\" cy=\"10.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"192.8\" cy=\"8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.8\" cy=\"22.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"206.8\" cy=\"36.8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.8\" cy=\"51.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"202.3\" cy=\"62.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"190.8\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"179.3\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"175.4\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">세 번째</text><circle cx=\"226.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"233.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"240.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "70개",
   "solution": "<ol><li>첫 번째는 5개, 두 번째는 5+7=12(개), 세 번째는 12+10=22(개)입니다.</li><li>다음 모양은 앞의 모양에 바깥쪽 세 변을 새로 놓은 것이므로, 늘어나는 바둑돌은 7개, 10개, 13개, …로 3개씩 많아집니다.</li><li>6번째 모양의 바둑돌은 5+7+10+13+16+19=70(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 바둑돌을 오각형 모양이 되도록 놓았습니다. 9번째 모양에서 사용된 바둑돌의 개수를 구하세요.</p><svg viewBox=\"0 0 249.8 112.5\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"바둑돌을 오각형 모양으로 놓은 첫 번째부터 세 번째까지\"><line x1=\"8\" y1=\"77\" x2=\"10.8\" y2=\"61.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"10.8\" y1=\"61.2\" x2=\"26.6\" y2=\"59\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"26.6\" y1=\"59\" x2=\"33.6\" y2=\"73.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"33.6\" y1=\"73.4\" x2=\"22.1\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"22.1\" y1=\"84.5\" x2=\"8\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"8\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"10.8\" cy=\"61.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"26.6\" cy=\"59\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"33.6\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"22.1\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"20.8\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫 번째</text><line x1=\"59.6\" y1=\"69.5\" x2=\"62.4\" y2=\"53.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"62.4\" y1=\"53.7\" x2=\"78.3\" y2=\"51.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"78.3\" y1=\"51.5\" x2=\"85.3\" y2=\"65.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"85.3\" y1=\"65.9\" x2=\"73.8\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"73.8\" y1=\"77\" x2=\"59.6\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"59.6\" y1=\"69.5\" x2=\"65.2\" y2=\"37.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"65.2\" y1=\"37.9\" x2=\"96.9\" y2=\"33.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.9\" y1=\"33.5\" x2=\"110.9\" y2=\"62.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"110.9\" y1=\"62.3\" x2=\"87.9\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"87.9\" y1=\"84.5\" x2=\"59.6\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"59.6\" cy=\"69.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"62.4\" cy=\"53.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"78.3\" cy=\"51.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"85.3\" cy=\"65.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"73.8\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"65.2\" cy=\"37.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"81\" cy=\"35.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.9\" cy=\"33.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"103.9\" cy=\"47.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"110.9\" cy=\"62.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"99.4\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"87.9\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"85.3\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">두 번째</text><line x1=\"136.9\" y1=\"62\" x2=\"139.7\" y2=\"46.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"139.7\" y1=\"46.2\" x2=\"155.5\" y2=\"44\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.5\" y1=\"44\" x2=\"162.5\" y2=\"58.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"162.5\" y1=\"58.3\" x2=\"151\" y2=\"69.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"151\" y1=\"69.5\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"136.9\" y1=\"62\" x2=\"142.5\" y2=\"30.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"142.5\" y1=\"30.4\" x2=\"174.2\" y2=\"26\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"174.2\" y1=\"26\" x2=\"188.2\" y2=\"54.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"188.2\" y1=\"54.7\" x2=\"165.2\" y2=\"77\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"165.2\" y1=\"77\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"136.9\" y1=\"62\" x2=\"145.2\" y2=\"14.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"145.2\" y1=\"14.7\" x2=\"192.8\" y2=\"8\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"192.8\" y1=\"8\" x2=\"213.8\" y2=\"51.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"213.8\" y1=\"51.1\" x2=\"179.3\" y2=\"84.5\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"179.3\" y1=\"84.5\" x2=\"136.9\" y2=\"62\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"136.9\" cy=\"62\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"139.7\" cy=\"46.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"155.5\" cy=\"44\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"162.5\" cy=\"58.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"151\" cy=\"69.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"142.5\" cy=\"30.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"158.3\" cy=\"28.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"174.2\" cy=\"26\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"181.2\" cy=\"40.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"188.2\" cy=\"54.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"176.7\" cy=\"65.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"165.2\" cy=\"77\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"145.2\" cy=\"14.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"161.1\" cy=\"12.5\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"176.9\" cy=\"10.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"192.8\" cy=\"8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.8\" cy=\"22.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"206.8\" cy=\"36.8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.8\" cy=\"51.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"202.3\" cy=\"62.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"190.8\" cy=\"73.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"179.3\" cy=\"84.5\" r=\"2.8\" style=\"fill:#333\"/><text x=\"175.4\" y=\"100.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">세 번째</text><circle cx=\"226.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"233.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"240.8\" cy=\"46.2\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "145개",
   "solution": "<ol><li>첫 번째는 5개, 두 번째는 5+7=12(개), 세 번째는 12+10=22(개)입니다.</li><li>다음 모양은 앞의 모양에 바깥쪽 세 변을 새로 놓은 것이므로, 늘어나는 바둑돌은 7개, 10개, 13개, …로 3개씩 많아집니다.</li><li>9번째 모양의 바둑돌은 5+7+10+13+16+19+22+25+28=145(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-example-5-3": {
 "key": "simhwa41U6E5Example53",
 "label": "육각형 모양으로 늘어놓은 바둑돌 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림과 같은 규칙으로 바둑돌을 늘어놓을 때, 6번째에는 바둑돌을 몇 개 놓아야 하는지 구하세요.</p><svg viewBox=\"0 0 294 109.1\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"바둑돌을 육각형 모양으로 늘어놓은 첫째부터 넷째까지\"><circle cx=\"14\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><text x=\"14\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><circle cx=\"52\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"64\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"46\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"70\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"52\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"64\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><text x=\"58\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><circle cx=\"114\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"108\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"120\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"132\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"144\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"102\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"114\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"150\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"108\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"120\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"132\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"144\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"114\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><text x=\"126\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><circle cx=\"200\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"188\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"248\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"182\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"254\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"188\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"248\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><text x=\"218\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">넷째</text><circle cx=\"274\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"281\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"288\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "91개",
   "solution": "<ol><li>첫째는 1개, 둘째는 1+6=7(개), 셋째는 7+12=19(개), 넷째는 19+18=37(개)입니다.</li><li>바깥쪽에 한 겹씩 둘러 놓을 때마다 늘어나는 바둑돌은 6개, 12개, 18개, …로 6개씩 많아집니다.</li><li>6번째에는 1+6+12+18+24+30=91(개)를 놓아야 합니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같은 규칙으로 바둑돌을 늘어놓을 때, 8번째에는 바둑돌을 몇 개 놓아야 하는지 구하세요.</p><svg viewBox=\"0 0 294 109.1\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"바둑돌을 육각형 모양으로 늘어놓은 첫째부터 넷째까지\"><circle cx=\"14\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><text x=\"14\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><circle cx=\"52\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"64\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"46\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"70\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"52\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"64\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><text x=\"58\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><circle cx=\"114\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"108\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"120\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"132\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"144\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"102\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"114\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"150\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"108\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"120\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"132\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"144\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"114\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><text x=\"126\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><circle cx=\"200\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"188\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"248\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"182\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"254\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"188\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"248\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><text x=\"218\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">넷째</text><circle cx=\"274\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"281\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"288\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "169개",
   "solution": "<ol><li>첫째는 1개, 둘째는 1+6=7(개), 셋째는 7+12=19(개), 넷째는 19+18=37(개)입니다.</li><li>바깥쪽에 한 겹씩 둘러 놓을 때마다 늘어나는 바둑돌은 6개, 12개, 18개, …로 6개씩 많아집니다.</li><li>8번째에는 1+6+12+18+24+30+36+42=169(개)를 놓아야 합니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같은 규칙으로 바둑돌을 늘어놓을 때, 10번째에는 바둑돌을 몇 개 놓아야 하는지 구하세요.</p><svg viewBox=\"0 0 294 109.1\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"바둑돌을 육각형 모양으로 늘어놓은 첫째부터 넷째까지\"><circle cx=\"14\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><text x=\"14\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><circle cx=\"52\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"64\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"46\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"70\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"52\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"64\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><text x=\"58\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><circle cx=\"114\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"108\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"120\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"132\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"144\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"102\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"114\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"150\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"108\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"120\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"132\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"144\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"114\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"126\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"138\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><text x=\"126\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><circle cx=\"200\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"13.2\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"23.7\" r=\"5\" style=\"fill:#333\"/><circle cx=\"188\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"248\" cy=\"34.1\" r=\"5\" style=\"fill:#333\"/><circle cx=\"182\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"254\" cy=\"44.5\" r=\"5\" style=\"fill:#333\"/><circle cx=\"188\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"248\" cy=\"55\" r=\"5\" style=\"fill:#333\"/><circle cx=\"194\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"206\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"218\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"230\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"242\" cy=\"65.4\" r=\"5\" style=\"fill:#333\"/><circle cx=\"200\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"212\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"224\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><circle cx=\"236\" cy=\"75.9\" r=\"5\" style=\"fill:#333\"/><text x=\"218\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">넷째</text><circle cx=\"274\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"281\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"288\" cy=\"44.5\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "271개",
   "solution": "<ol><li>첫째는 1개, 둘째는 1+6=7(개), 셋째는 7+12=19(개), 넷째는 19+18=37(개)입니다.</li><li>바깥쪽에 한 겹씩 둘러 놓을 때마다 늘어나는 바둑돌은 6개, 12개, 18개, …로 6개씩 많아집니다.</li><li>10번째에는 1+6+12+18+24+30+36+42+48+54=271(개)를 놓아야 합니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-example-5-4": {
 "key": "simhwa41U6E5Example54",
 "label": "테두리를 번갈아 붙인 검은색·흰색 타일 수",
 "resultContract": "multi-part",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림과 같이 검은색 타일과 흰색 타일을 일정한 규칙에 따라 붙여 놓았습니다. 16번째에 놓이는 모양에서 검은색 타일과 흰색 타일은 각각 몇 개인지 구하세요.</p><svg viewBox=\"0 0 260 94\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"검은색 타일과 흰색 타일을 규칙에 따라 붙여 놓은 첫째부터 넷째까지\"><polygon points=\"8,30.5 15.5,30.5 15.5,38 8,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"15.5,30.5 23,30.5 23,38 15.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"8,38 15.5,38 15.5,45.5 8,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"15.5,38 23,38 23,45.5 15.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"15.5\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><polygon points=\"45,23 52.5,23 52.5,30.5 45,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,23 60,23 60,30.5 52.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,23 67.5,23 67.5,30.5 60,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,23 75,23 75,30.5 67.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,30.5 52.5,30.5 52.5,38 45,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,30.5 60,30.5 60,38 52.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,30.5 67.5,30.5 67.5,38 60,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,30.5 75,30.5 75,38 67.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,38 52.5,38 52.5,45.5 45,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,38 60,38 60,45.5 52.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,38 67.5,38 67.5,45.5 60,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,38 75,38 75,45.5 67.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,45.5 52.5,45.5 52.5,53 45,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,45.5 60,45.5 60,53 52.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,45.5 67.5,45.5 67.5,53 60,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,45.5 75,45.5 75,53 67.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"60\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><polygon points=\"97,15.5 104.5,15.5 104.5,23 97,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,15.5 112,15.5 112,23 104.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,15.5 119.5,15.5 119.5,23 112,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,15.5 127,15.5 127,23 119.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,15.5 134.5,15.5 134.5,23 127,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,15.5 142,15.5 142,23 134.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,23 104.5,23 104.5,30.5 97,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,23 112,23 112,30.5 104.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,23 119.5,23 119.5,30.5 112,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,23 127,23 127,30.5 119.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,23 134.5,23 134.5,30.5 127,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,23 142,23 142,30.5 134.5,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,30.5 104.5,30.5 104.5,38 97,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,30.5 112,30.5 112,38 104.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,30.5 119.5,30.5 119.5,38 112,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,30.5 127,30.5 127,38 119.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,30.5 134.5,30.5 134.5,38 127,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,30.5 142,30.5 142,38 134.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,38 104.5,38 104.5,45.5 97,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,38 112,38 112,45.5 104.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,38 119.5,38 119.5,45.5 112,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,38 127,38 127,45.5 119.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,38 134.5,38 134.5,45.5 127,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,38 142,38 142,45.5 134.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,45.5 104.5,45.5 104.5,53 97,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,45.5 112,45.5 112,53 104.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,45.5 119.5,45.5 119.5,53 112,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,45.5 127,45.5 127,53 119.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,45.5 134.5,45.5 134.5,53 127,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,45.5 142,45.5 142,53 134.5,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,53 104.5,53 104.5,60.5 97,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,53 112,53 112,60.5 104.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,53 119.5,53 119.5,60.5 112,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,53 127,53 127,60.5 119.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,53 134.5,53 134.5,60.5 127,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,53 142,53 142,60.5 134.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"119.5\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><polygon points=\"164,8 171.5,8 171.5,15.5 164,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,8 179,8 179,15.5 171.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,8 186.5,8 186.5,15.5 179,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,8 194,8 194,15.5 186.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,8 201.5,8 201.5,15.5 194,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,8 209,8 209,15.5 201.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,8 216.5,8 216.5,15.5 209,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,8 224,8 224,15.5 216.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,15.5 171.5,15.5 171.5,23 164,23\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,15.5 179,15.5 179,23 171.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,15.5 186.5,15.5 186.5,23 179,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,15.5 194,15.5 194,23 186.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,15.5 201.5,15.5 201.5,23 194,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,15.5 209,15.5 209,23 201.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,15.5 216.5,15.5 216.5,23 209,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,15.5 224,15.5 224,23 216.5,23\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,23 171.5,23 171.5,30.5 164,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,23 179,23 179,30.5 171.5,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,23 186.5,23 186.5,30.5 179,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,23 194,23 194,30.5 186.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,23 201.5,23 201.5,30.5 194,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,23 209,23 209,30.5 201.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,23 216.5,23 216.5,30.5 209,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,23 224,23 224,30.5 216.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,30.5 171.5,30.5 171.5,38 164,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,30.5 179,30.5 179,38 171.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,30.5 186.5,30.5 186.5,38 179,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,30.5 194,30.5 194,38 186.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,30.5 201.5,30.5 201.5,38 194,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,30.5 209,30.5 209,38 201.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,30.5 216.5,30.5 216.5,38 209,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,30.5 224,30.5 224,38 216.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,38 171.5,38 171.5,45.5 164,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,38 179,38 179,45.5 171.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,38 186.5,38 186.5,45.5 179,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,38 194,38 194,45.5 186.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,38 201.5,38 201.5,45.5 194,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,38 209,38 209,45.5 201.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,38 216.5,38 216.5,45.5 209,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,38 224,38 224,45.5 216.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,45.5 171.5,45.5 171.5,53 164,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,45.5 179,45.5 179,53 171.5,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,45.5 186.5,45.5 186.5,53 179,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,45.5 194,45.5 194,53 186.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,45.5 201.5,45.5 201.5,53 194,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,45.5 209,45.5 209,53 201.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,45.5 216.5,45.5 216.5,53 209,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,45.5 224,45.5 224,53 216.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,53 171.5,53 171.5,60.5 164,60.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,53 179,53 179,60.5 171.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,53 186.5,53 186.5,60.5 179,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,53 194,53 194,60.5 186.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,53 201.5,53 201.5,60.5 194,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,53 209,53 209,60.5 201.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,53 216.5,53 216.5,60.5 209,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,53 224,53 224,60.5 216.5,60.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,60.5 171.5,60.5 171.5,68 164,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,60.5 179,60.5 179,68 171.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,60.5 186.5,60.5 186.5,68 179,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,60.5 194,60.5 194,68 186.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,60.5 201.5,60.5 201.5,68 194,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,60.5 209,60.5 209,68 201.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,60.5 216.5,60.5 216.5,68 209,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,60.5 224,60.5 224,68 216.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"194\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">넷째</text><circle cx=\"240\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"247\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"254\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "검은색 타일 480개 / 흰색 타일 544개",
   "solution": "<ol><li>□번째 모양은 한 변에 타일이 (□×2)개인 정사각형 모양이고, 가운데 4개부터 바깥쪽으로 한 겹씩 검은색, 흰색이 번갈아 둘러싸고 있습니다.</li><li>가운데부터 한 겹에 놓이는 타일은 4개, 12개, 20개, 28개, …로 8개씩 많아지고, 홀수 번째 겹이 검은색, 짝수 번째 겹이 흰색입니다.</li><li>16번째 모양은 한 변에 타일이 32개이므로 타일은 모두 32×32=1024(개)이고, 겹은 16개입니다.</li><li>검은색 타일은 4+20+36+52+68+84+100+116=480(개)입니다.</li><li>흰색 타일은 1024-480=544(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 검은색 타일과 흰색 타일을 일정한 규칙에 따라 붙여 놓았습니다. 12번째에 놓이는 모양에서 검은색 타일과 흰색 타일은 각각 몇 개인지 구하세요.</p><svg viewBox=\"0 0 260 94\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"검은색 타일과 흰색 타일을 규칙에 따라 붙여 놓은 첫째부터 넷째까지\"><polygon points=\"8,30.5 15.5,30.5 15.5,38 8,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"15.5,30.5 23,30.5 23,38 15.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"8,38 15.5,38 15.5,45.5 8,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"15.5,38 23,38 23,45.5 15.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"15.5\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><polygon points=\"45,23 52.5,23 52.5,30.5 45,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,23 60,23 60,30.5 52.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,23 67.5,23 67.5,30.5 60,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,23 75,23 75,30.5 67.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,30.5 52.5,30.5 52.5,38 45,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,30.5 60,30.5 60,38 52.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,30.5 67.5,30.5 67.5,38 60,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,30.5 75,30.5 75,38 67.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,38 52.5,38 52.5,45.5 45,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,38 60,38 60,45.5 52.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,38 67.5,38 67.5,45.5 60,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,38 75,38 75,45.5 67.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,45.5 52.5,45.5 52.5,53 45,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,45.5 60,45.5 60,53 52.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,45.5 67.5,45.5 67.5,53 60,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,45.5 75,45.5 75,53 67.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"60\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><polygon points=\"97,15.5 104.5,15.5 104.5,23 97,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,15.5 112,15.5 112,23 104.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,15.5 119.5,15.5 119.5,23 112,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,15.5 127,15.5 127,23 119.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,15.5 134.5,15.5 134.5,23 127,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,15.5 142,15.5 142,23 134.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,23 104.5,23 104.5,30.5 97,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,23 112,23 112,30.5 104.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,23 119.5,23 119.5,30.5 112,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,23 127,23 127,30.5 119.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,23 134.5,23 134.5,30.5 127,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,23 142,23 142,30.5 134.5,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,30.5 104.5,30.5 104.5,38 97,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,30.5 112,30.5 112,38 104.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,30.5 119.5,30.5 119.5,38 112,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,30.5 127,30.5 127,38 119.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,30.5 134.5,30.5 134.5,38 127,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,30.5 142,30.5 142,38 134.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,38 104.5,38 104.5,45.5 97,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,38 112,38 112,45.5 104.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,38 119.5,38 119.5,45.5 112,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,38 127,38 127,45.5 119.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,38 134.5,38 134.5,45.5 127,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,38 142,38 142,45.5 134.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,45.5 104.5,45.5 104.5,53 97,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,45.5 112,45.5 112,53 104.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,45.5 119.5,45.5 119.5,53 112,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,45.5 127,45.5 127,53 119.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,45.5 134.5,45.5 134.5,53 127,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,45.5 142,45.5 142,53 134.5,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,53 104.5,53 104.5,60.5 97,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,53 112,53 112,60.5 104.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,53 119.5,53 119.5,60.5 112,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,53 127,53 127,60.5 119.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,53 134.5,53 134.5,60.5 127,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,53 142,53 142,60.5 134.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"119.5\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><polygon points=\"164,8 171.5,8 171.5,15.5 164,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,8 179,8 179,15.5 171.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,8 186.5,8 186.5,15.5 179,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,8 194,8 194,15.5 186.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,8 201.5,8 201.5,15.5 194,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,8 209,8 209,15.5 201.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,8 216.5,8 216.5,15.5 209,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,8 224,8 224,15.5 216.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,15.5 171.5,15.5 171.5,23 164,23\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,15.5 179,15.5 179,23 171.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,15.5 186.5,15.5 186.5,23 179,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,15.5 194,15.5 194,23 186.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,15.5 201.5,15.5 201.5,23 194,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,15.5 209,15.5 209,23 201.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,15.5 216.5,15.5 216.5,23 209,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,15.5 224,15.5 224,23 216.5,23\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,23 171.5,23 171.5,30.5 164,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,23 179,23 179,30.5 171.5,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,23 186.5,23 186.5,30.5 179,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,23 194,23 194,30.5 186.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,23 201.5,23 201.5,30.5 194,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,23 209,23 209,30.5 201.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,23 216.5,23 216.5,30.5 209,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,23 224,23 224,30.5 216.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,30.5 171.5,30.5 171.5,38 164,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,30.5 179,30.5 179,38 171.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,30.5 186.5,30.5 186.5,38 179,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,30.5 194,30.5 194,38 186.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,30.5 201.5,30.5 201.5,38 194,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,30.5 209,30.5 209,38 201.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,30.5 216.5,30.5 216.5,38 209,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,30.5 224,30.5 224,38 216.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,38 171.5,38 171.5,45.5 164,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,38 179,38 179,45.5 171.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,38 186.5,38 186.5,45.5 179,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,38 194,38 194,45.5 186.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,38 201.5,38 201.5,45.5 194,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,38 209,38 209,45.5 201.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,38 216.5,38 216.5,45.5 209,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,38 224,38 224,45.5 216.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,45.5 171.5,45.5 171.5,53 164,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,45.5 179,45.5 179,53 171.5,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,45.5 186.5,45.5 186.5,53 179,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,45.5 194,45.5 194,53 186.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,45.5 201.5,45.5 201.5,53 194,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,45.5 209,45.5 209,53 201.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,45.5 216.5,45.5 216.5,53 209,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,45.5 224,45.5 224,53 216.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,53 171.5,53 171.5,60.5 164,60.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,53 179,53 179,60.5 171.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,53 186.5,53 186.5,60.5 179,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,53 194,53 194,60.5 186.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,53 201.5,53 201.5,60.5 194,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,53 209,53 209,60.5 201.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,53 216.5,53 216.5,60.5 209,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,53 224,53 224,60.5 216.5,60.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,60.5 171.5,60.5 171.5,68 164,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,60.5 179,60.5 179,68 171.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,60.5 186.5,60.5 186.5,68 179,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,60.5 194,60.5 194,68 186.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,60.5 201.5,60.5 201.5,68 194,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,60.5 209,60.5 209,68 201.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,60.5 216.5,60.5 216.5,68 209,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,60.5 224,60.5 224,68 216.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"194\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">넷째</text><circle cx=\"240\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"247\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"254\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "검은색 타일 264개 / 흰색 타일 312개",
   "solution": "<ol><li>□번째 모양은 한 변에 타일이 (□×2)개인 정사각형 모양이고, 가운데 4개부터 바깥쪽으로 한 겹씩 검은색, 흰색이 번갈아 둘러싸고 있습니다.</li><li>가운데부터 한 겹에 놓이는 타일은 4개, 12개, 20개, 28개, …로 8개씩 많아지고, 홀수 번째 겹이 검은색, 짝수 번째 겹이 흰색입니다.</li><li>12번째 모양은 한 변에 타일이 24개이므로 타일은 모두 24×24=576(개)이고, 겹은 12개입니다.</li><li>검은색 타일은 4+20+36+52+68+84=264(개)입니다.</li><li>흰색 타일은 576-264=312(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 검은색 타일과 흰색 타일을 일정한 규칙에 따라 붙여 놓았습니다. 15번째에 놓이는 모양에서 검은색 타일과 흰색 타일은 각각 몇 개인지 구하세요.</p><svg viewBox=\"0 0 260 94\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"검은색 타일과 흰색 타일을 규칙에 따라 붙여 놓은 첫째부터 넷째까지\"><polygon points=\"8,30.5 15.5,30.5 15.5,38 8,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"15.5,30.5 23,30.5 23,38 15.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"8,38 15.5,38 15.5,45.5 8,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"15.5,38 23,38 23,45.5 15.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"15.5\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><polygon points=\"45,23 52.5,23 52.5,30.5 45,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,23 60,23 60,30.5 52.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,23 67.5,23 67.5,30.5 60,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,23 75,23 75,30.5 67.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,30.5 52.5,30.5 52.5,38 45,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,30.5 60,30.5 60,38 52.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,30.5 67.5,30.5 67.5,38 60,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,30.5 75,30.5 75,38 67.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,38 52.5,38 52.5,45.5 45,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,38 60,38 60,45.5 52.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,38 67.5,38 67.5,45.5 60,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,38 75,38 75,45.5 67.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"45,45.5 52.5,45.5 52.5,53 45,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"52.5,45.5 60,45.5 60,53 52.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"60,45.5 67.5,45.5 67.5,53 60,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"67.5,45.5 75,45.5 75,53 67.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"60\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><polygon points=\"97,15.5 104.5,15.5 104.5,23 97,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,15.5 112,15.5 112,23 104.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,15.5 119.5,15.5 119.5,23 112,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,15.5 127,15.5 127,23 119.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,15.5 134.5,15.5 134.5,23 127,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,15.5 142,15.5 142,23 134.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,23 104.5,23 104.5,30.5 97,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,23 112,23 112,30.5 104.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,23 119.5,23 119.5,30.5 112,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,23 127,23 127,30.5 119.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,23 134.5,23 134.5,30.5 127,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,23 142,23 142,30.5 134.5,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,30.5 104.5,30.5 104.5,38 97,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,30.5 112,30.5 112,38 104.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,30.5 119.5,30.5 119.5,38 112,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,30.5 127,30.5 127,38 119.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,30.5 134.5,30.5 134.5,38 127,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,30.5 142,30.5 142,38 134.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,38 104.5,38 104.5,45.5 97,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,38 112,38 112,45.5 104.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,38 119.5,38 119.5,45.5 112,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,38 127,38 127,45.5 119.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,38 134.5,38 134.5,45.5 127,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,38 142,38 142,45.5 134.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,45.5 104.5,45.5 104.5,53 97,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,45.5 112,45.5 112,53 104.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,45.5 119.5,45.5 119.5,53 112,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,45.5 127,45.5 127,53 119.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,45.5 134.5,45.5 134.5,53 127,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,45.5 142,45.5 142,53 134.5,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"97,53 104.5,53 104.5,60.5 97,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"104.5,53 112,53 112,60.5 104.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"112,53 119.5,53 119.5,60.5 112,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"119.5,53 127,53 127,60.5 119.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"127,53 134.5,53 134.5,60.5 127,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"134.5,53 142,53 142,60.5 134.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"119.5\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><polygon points=\"164,8 171.5,8 171.5,15.5 164,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,8 179,8 179,15.5 171.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,8 186.5,8 186.5,15.5 179,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,8 194,8 194,15.5 186.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,8 201.5,8 201.5,15.5 194,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,8 209,8 209,15.5 201.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,8 216.5,8 216.5,15.5 209,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,8 224,8 224,15.5 216.5,15.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,15.5 171.5,15.5 171.5,23 164,23\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,15.5 179,15.5 179,23 171.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,15.5 186.5,15.5 186.5,23 179,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,15.5 194,15.5 194,23 186.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,15.5 201.5,15.5 201.5,23 194,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,15.5 209,15.5 209,23 201.5,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,15.5 216.5,15.5 216.5,23 209,23\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,15.5 224,15.5 224,23 216.5,23\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,23 171.5,23 171.5,30.5 164,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,23 179,23 179,30.5 171.5,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,23 186.5,23 186.5,30.5 179,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,23 194,23 194,30.5 186.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,23 201.5,23 201.5,30.5 194,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,23 209,23 209,30.5 201.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,23 216.5,23 216.5,30.5 209,30.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,23 224,23 224,30.5 216.5,30.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,30.5 171.5,30.5 171.5,38 164,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,30.5 179,30.5 179,38 171.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,30.5 186.5,30.5 186.5,38 179,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,30.5 194,30.5 194,38 186.5,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,30.5 201.5,30.5 201.5,38 194,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,30.5 209,30.5 209,38 201.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,30.5 216.5,30.5 216.5,38 209,38\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,30.5 224,30.5 224,38 216.5,38\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,38 171.5,38 171.5,45.5 164,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,38 179,38 179,45.5 171.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,38 186.5,38 186.5,45.5 179,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,38 194,38 194,45.5 186.5,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,38 201.5,38 201.5,45.5 194,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,38 209,38 209,45.5 201.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,38 216.5,38 216.5,45.5 209,45.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,38 224,38 224,45.5 216.5,45.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,45.5 171.5,45.5 171.5,53 164,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,45.5 179,45.5 179,53 171.5,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,45.5 186.5,45.5 186.5,53 179,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,45.5 194,45.5 194,53 186.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,45.5 201.5,45.5 201.5,53 194,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,45.5 209,45.5 209,53 201.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,45.5 216.5,45.5 216.5,53 209,53\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,45.5 224,45.5 224,53 216.5,53\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,53 171.5,53 171.5,60.5 164,60.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,53 179,53 179,60.5 171.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,53 186.5,53 186.5,60.5 179,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,53 194,53 194,60.5 186.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,53 201.5,53 201.5,60.5 194,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,53 209,53 209,60.5 201.5,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,53 216.5,53 216.5,60.5 209,60.5\" style=\"fill:#666;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,53 224,53 224,60.5 216.5,60.5\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"164,60.5 171.5,60.5 171.5,68 164,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"171.5,60.5 179,60.5 179,68 171.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"179,60.5 186.5,60.5 186.5,68 179,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"186.5,60.5 194,60.5 194,68 186.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"194,60.5 201.5,60.5 201.5,68 194,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"201.5,60.5 209,60.5 209,68 201.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"209,60.5 216.5,60.5 216.5,68 209,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><polygon points=\"216.5,60.5 224,60.5 224,68 216.5,68\" style=\"fill:#fff;stroke:#222;stroke-width:0.6px;stroke-linejoin:round\"/><text x=\"194\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">넷째</text><circle cx=\"240\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"247\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"254\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "검은색 타일 480개 / 흰색 타일 420개",
   "solution": "<ol><li>□번째 모양은 한 변에 타일이 (□×2)개인 정사각형 모양이고, 가운데 4개부터 바깥쪽으로 한 겹씩 검은색, 흰색이 번갈아 둘러싸고 있습니다.</li><li>가운데부터 한 겹에 놓이는 타일은 4개, 12개, 20개, 28개, …로 8개씩 많아지고, 홀수 번째 겹이 검은색, 짝수 번째 겹이 흰색입니다.</li><li>15번째 모양은 한 변에 타일이 30개이므로 타일은 모두 30×30=900(개)이고, 겹은 15개입니다.</li><li>검은색 타일은 4+20+36+52+68+84+100+116=480(개)입니다.</li><li>흰색 타일은 900-480=420(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-mission-1": {
 "key": "simhwa41U6E5Mission1",
 "label": "점을 오각형 모양으로 늘어놓은 점의 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림은 점을 오각형 모양으로 늘어놓은 것입니다. 10단계에서 늘어놓은 점의 개수는 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 282.7 119.1\" style=\"width:340px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"점을 오각형 모양으로 늘어놓은 1단계부터 3단계까지\"><line x1=\"8\" y1=\"74\" x2=\"22.6\" y2=\"63.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"22.6\" y1=\"63.4\" x2=\"37.1\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"37.1\" y1=\"74\" x2=\"31.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"31.6\" y1=\"91.1\" x2=\"13.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"13.6\" y1=\"91.1\" x2=\"8\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"8\" y1=\"74\" x2=\"37.1\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"8\" y1=\"74\" x2=\"31.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"8\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"22.6\" cy=\"63.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"37.1\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"31.6\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"13.6\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"22.6\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">1단계</text><line x1=\"67.1\" y1=\"56.9\" x2=\"81.7\" y2=\"46.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"81.7\" y1=\"46.3\" x2=\"96.2\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.2\" y1=\"56.9\" x2=\"90.7\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90.7\" y1=\"74\" x2=\"72.7\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"72.7\" y1=\"74\" x2=\"67.1\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"96.2\" y2=\"35.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.2\" y1=\"35.7\" x2=\"125.4\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"125.4\" y1=\"56.9\" x2=\"114.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"114.2\" y1=\"91.1\" x2=\"78.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"78.2\" y1=\"91.1\" x2=\"67.1\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"125.4\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"114.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"67.1\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"81.7\" cy=\"46.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"90.7\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"72.7\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"35.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"110.8\" cy=\"46.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"125.4\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"119.8\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"114.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"78.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"96.2\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2단계</text><line x1=\"155.4\" y1=\"39.7\" x2=\"169.9\" y2=\"29.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"169.9\" y1=\"29.2\" x2=\"184.5\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"184.5\" y1=\"39.7\" x2=\"178.9\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"178.9\" y1=\"56.9\" x2=\"160.9\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"160.9\" y1=\"56.9\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"184.5\" y2=\"18.6\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"184.5\" y1=\"18.6\" x2=\"213.6\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"213.6\" y1=\"39.7\" x2=\"202.5\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"202.5\" y1=\"74\" x2=\"166.5\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"166.5\" y1=\"74\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"199.1\" y2=\"8\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"199.1\" y1=\"8\" x2=\"242.7\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"242.7\" y1=\"39.7\" x2=\"226.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"226.1\" y1=\"91.1\" x2=\"172.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"172.1\" y1=\"91.1\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"242.7\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"226.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"155.4\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"169.9\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"178.9\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"160.9\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"18.6\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.1\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.6\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"208.1\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"202.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"166.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.1\" cy=\"8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.6\" cy=\"18.6\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"228.2\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"242.7\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"237.2\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"231.6\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"226.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"208.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"190.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"172.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"199.1\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3단계</text><circle cx=\"257.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"264.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"271.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "176개",
   "solution": "<ol><li>1단계는 5개, 2단계는 5+7=12(개), 3단계는 12+10=22(개)입니다.</li><li>다음 단계는 앞 단계의 오각형 바깥쪽 세 변에 점을 새로 늘어놓은 것이므로, 늘어나는 점은 7개, 10개, 13개, …로 3개씩 많아집니다.</li><li>10단계에서 늘어놓은 점은 5+7+10+13+16+19+22+25+28+31=176(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림은 점을 오각형 모양으로 늘어놓은 것입니다. 8단계에서 늘어놓은 점의 개수는 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 282.7 119.1\" style=\"width:340px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"점을 오각형 모양으로 늘어놓은 1단계부터 3단계까지\"><line x1=\"8\" y1=\"74\" x2=\"22.6\" y2=\"63.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"22.6\" y1=\"63.4\" x2=\"37.1\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"37.1\" y1=\"74\" x2=\"31.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"31.6\" y1=\"91.1\" x2=\"13.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"13.6\" y1=\"91.1\" x2=\"8\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"8\" y1=\"74\" x2=\"37.1\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"8\" y1=\"74\" x2=\"31.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"8\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"22.6\" cy=\"63.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"37.1\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"31.6\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"13.6\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"22.6\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">1단계</text><line x1=\"67.1\" y1=\"56.9\" x2=\"81.7\" y2=\"46.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"81.7\" y1=\"46.3\" x2=\"96.2\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.2\" y1=\"56.9\" x2=\"90.7\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90.7\" y1=\"74\" x2=\"72.7\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"72.7\" y1=\"74\" x2=\"67.1\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"96.2\" y2=\"35.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.2\" y1=\"35.7\" x2=\"125.4\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"125.4\" y1=\"56.9\" x2=\"114.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"114.2\" y1=\"91.1\" x2=\"78.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"78.2\" y1=\"91.1\" x2=\"67.1\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"125.4\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"114.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"67.1\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"81.7\" cy=\"46.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"90.7\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"72.7\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"35.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"110.8\" cy=\"46.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"125.4\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"119.8\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"114.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"78.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"96.2\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2단계</text><line x1=\"155.4\" y1=\"39.7\" x2=\"169.9\" y2=\"29.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"169.9\" y1=\"29.2\" x2=\"184.5\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"184.5\" y1=\"39.7\" x2=\"178.9\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"178.9\" y1=\"56.9\" x2=\"160.9\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"160.9\" y1=\"56.9\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"184.5\" y2=\"18.6\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"184.5\" y1=\"18.6\" x2=\"213.6\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"213.6\" y1=\"39.7\" x2=\"202.5\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"202.5\" y1=\"74\" x2=\"166.5\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"166.5\" y1=\"74\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"199.1\" y2=\"8\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"199.1\" y1=\"8\" x2=\"242.7\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"242.7\" y1=\"39.7\" x2=\"226.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"226.1\" y1=\"91.1\" x2=\"172.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"172.1\" y1=\"91.1\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"242.7\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"226.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"155.4\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"169.9\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"178.9\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"160.9\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"18.6\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.1\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.6\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"208.1\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"202.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"166.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.1\" cy=\"8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.6\" cy=\"18.6\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"228.2\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"242.7\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"237.2\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"231.6\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"226.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"208.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"190.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"172.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"199.1\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3단계</text><circle cx=\"257.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"264.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"271.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "117개",
   "solution": "<ol><li>1단계는 5개, 2단계는 5+7=12(개), 3단계는 12+10=22(개)입니다.</li><li>다음 단계는 앞 단계의 오각형 바깥쪽 세 변에 점을 새로 늘어놓은 것이므로, 늘어나는 점은 7개, 10개, 13개, …로 3개씩 많아집니다.</li><li>8단계에서 늘어놓은 점은 5+7+10+13+16+19+22+25=117(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림은 점을 오각형 모양으로 늘어놓은 것입니다. 12단계에서 늘어놓은 점의 개수는 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 282.7 119.1\" style=\"width:340px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"점을 오각형 모양으로 늘어놓은 1단계부터 3단계까지\"><line x1=\"8\" y1=\"74\" x2=\"22.6\" y2=\"63.4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"22.6\" y1=\"63.4\" x2=\"37.1\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"37.1\" y1=\"74\" x2=\"31.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"31.6\" y1=\"91.1\" x2=\"13.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"13.6\" y1=\"91.1\" x2=\"8\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"8\" y1=\"74\" x2=\"37.1\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"8\" y1=\"74\" x2=\"31.6\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"8\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"22.6\" cy=\"63.4\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"37.1\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"31.6\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"13.6\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"22.6\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">1단계</text><line x1=\"67.1\" y1=\"56.9\" x2=\"81.7\" y2=\"46.3\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"81.7\" y1=\"46.3\" x2=\"96.2\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.2\" y1=\"56.9\" x2=\"90.7\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90.7\" y1=\"74\" x2=\"72.7\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"72.7\" y1=\"74\" x2=\"67.1\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"96.2\" y2=\"35.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"96.2\" y1=\"35.7\" x2=\"125.4\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"125.4\" y1=\"56.9\" x2=\"114.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"114.2\" y1=\"91.1\" x2=\"78.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"78.2\" y1=\"91.1\" x2=\"67.1\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"125.4\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"67.1\" y1=\"56.9\" x2=\"114.2\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"67.1\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"81.7\" cy=\"46.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"90.7\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"72.7\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"35.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"110.8\" cy=\"46.3\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"125.4\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"119.8\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"114.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"96.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"78.2\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"96.2\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2단계</text><line x1=\"155.4\" y1=\"39.7\" x2=\"169.9\" y2=\"29.2\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"169.9\" y1=\"29.2\" x2=\"184.5\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"184.5\" y1=\"39.7\" x2=\"178.9\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"178.9\" y1=\"56.9\" x2=\"160.9\" y2=\"56.9\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"160.9\" y1=\"56.9\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"184.5\" y2=\"18.6\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"184.5\" y1=\"18.6\" x2=\"213.6\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"213.6\" y1=\"39.7\" x2=\"202.5\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"202.5\" y1=\"74\" x2=\"166.5\" y2=\"74\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"166.5\" y1=\"74\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"199.1\" y2=\"8\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"199.1\" y1=\"8\" x2=\"242.7\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"242.7\" y1=\"39.7\" x2=\"226.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"226.1\" y1=\"91.1\" x2=\"172.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"172.1\" y1=\"91.1\" x2=\"155.4\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"242.7\" y2=\"39.7\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"155.4\" y1=\"39.7\" x2=\"226.1\" y2=\"91.1\" style=\"stroke:#222;stroke-width:1.1px\"/><circle cx=\"155.4\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"169.9\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"178.9\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"160.9\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"18.6\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.1\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.6\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"208.1\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"202.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"184.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"166.5\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"199.1\" cy=\"8\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"213.6\" cy=\"18.6\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"228.2\" cy=\"29.2\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"242.7\" cy=\"39.7\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"237.2\" cy=\"56.9\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"231.6\" cy=\"74\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"226.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"208.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"190.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><circle cx=\"172.1\" cy=\"91.1\" r=\"2.8\" style=\"fill:#333\"/><text x=\"199.1\" y=\"107.1\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3단계</text><circle cx=\"257.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"264.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"271.7\" cy=\"49.5\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "247개",
   "solution": "<ol><li>1단계는 5개, 2단계는 5+7=12(개), 3단계는 12+10=22(개)입니다.</li><li>다음 단계는 앞 단계의 오각형 바깥쪽 세 변에 점을 새로 늘어놓은 것이므로, 늘어나는 점은 7개, 10개, 13개, …로 3개씩 많아집니다.</li><li>12단계에서 늘어놓은 점은 5+7+10+13+16+19+22+25+28+31+34+37=247(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-mission-2": {
 "key": "simhwa41U6E5Mission2",
 "label": "계단 모양으로 나열한 바둑돌 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>그림과 같이 일정한 규칙으로 바둑돌을 10번째까지 나열합니다. 10번째에 사용한 바둑돌은 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 290 105\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"흰 바둑돌과 검은 바둑돌을 규칙에 따라 나열한 1번째부터 4번째까지\"><circle cx=\"10\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"25\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"10\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"25\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><text x=\"17.5\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">1번째</text><circle cx=\"54\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"69\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"84\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"54\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"69\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"84\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"54\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"69\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><text x=\"69\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2번째</text><circle cx=\"113\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"128\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"143\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"158\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"113\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"128\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"143\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"158\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"113\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"128\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"143\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"113\" cy=\"30.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"128\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><text x=\"135.5\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3번째</text><circle cx=\"187\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"217\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"232\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"247\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"202\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"217\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"232\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"247\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"217\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"232\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"187\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"202\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"217\" cy=\"30.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"15.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"15.5\" r=\"6\" style=\"fill:#333\"/><text x=\"217\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">4번째</text><circle cx=\"272\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"279\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"286\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "76개",
   "solution": "<ol><li>□번째에는 위에서부터 2개, 3개, …, (□+1)개씩 줄을 놓고, 맨 아래에 (□+1)개를 한 줄 더 놓습니다.</li><li>10번째에는 위에서부터 2+3+4+…+11=65(개)를 놓고, 맨 아래에 11개를 더 놓습니다.</li><li>10번째에 사용한 바둑돌은 모두 65+11=76(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>그림과 같이 일정한 규칙으로 바둑돌을 9번째까지 나열합니다. 9번째에 사용한 바둑돌은 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 290 105\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"흰 바둑돌과 검은 바둑돌을 규칙에 따라 나열한 1번째부터 4번째까지\"><circle cx=\"10\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"25\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"10\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"25\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><text x=\"17.5\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">1번째</text><circle cx=\"54\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"69\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"84\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"54\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"69\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"84\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"54\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"69\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><text x=\"69\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2번째</text><circle cx=\"113\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"128\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"143\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"158\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"113\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"128\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"143\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"158\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"113\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"128\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"143\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"113\" cy=\"30.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"128\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><text x=\"135.5\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3번째</text><circle cx=\"187\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"217\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"232\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"247\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"202\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"217\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"232\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"247\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"217\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"232\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"187\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"202\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"217\" cy=\"30.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"15.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"15.5\" r=\"6\" style=\"fill:#333\"/><text x=\"217\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">4번째</text><circle cx=\"272\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"279\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"286\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "64개",
   "solution": "<ol><li>□번째에는 위에서부터 2개, 3개, …, (□+1)개씩 줄을 놓고, 맨 아래에 (□+1)개를 한 줄 더 놓습니다.</li><li>9번째에는 위에서부터 2+3+4+…+10=54(개)를 놓고, 맨 아래에 10개를 더 놓습니다.</li><li>9번째에 사용한 바둑돌은 모두 54+10=64(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>그림과 같이 일정한 규칙으로 바둑돌을 12번째까지 나열합니다. 12번째에 사용한 바둑돌은 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 290 105\" style=\"width:330px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"흰 바둑돌과 검은 바둑돌을 규칙에 따라 나열한 1번째부터 4번째까지\"><circle cx=\"10\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"25\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"10\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"25\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><text x=\"17.5\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">1번째</text><circle cx=\"54\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"69\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"84\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"54\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"69\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"84\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"54\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"69\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><text x=\"69\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">2번째</text><circle cx=\"113\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"128\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"143\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"158\" cy=\"75.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"113\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"128\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"143\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"158\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"113\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"128\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"143\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"113\" cy=\"30.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"128\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><text x=\"135.5\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">3번째</text><circle cx=\"187\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"217\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"232\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"247\" cy=\"75.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"202\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"217\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"232\" cy=\"60.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"247\" cy=\"60.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"217\" cy=\"45.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"232\" cy=\"45.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"187\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"202\" cy=\"30.5\" r=\"6\" style=\"fill:#333\"/><circle cx=\"217\" cy=\"30.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"187\" cy=\"15.5\" r=\"6\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"202\" cy=\"15.5\" r=\"6\" style=\"fill:#333\"/><text x=\"217\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">4번째</text><circle cx=\"272\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"279\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"286\" cy=\"38\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "103개",
   "solution": "<ol><li>□번째에는 위에서부터 2개, 3개, …, (□+1)개씩 줄을 놓고, 맨 아래에 (□+1)개를 한 줄 더 놓습니다.</li><li>12번째에는 위에서부터 2+3+4+…+13=90(개)를 놓고, 맨 아래에 13개를 더 놓습니다.</li><li>12번째에 사용한 바둑돌은 모두 90+13=103(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-mission-3": {
 "key": "simhwa41U6E5Mission3",
 "label": "층층이 쌓은 성냥개비 상자의 성냥개비 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림과 같이 성냥개비로 상자 모양을 만들 때, 10층까지 만들려면 필요한 성냥개비는 모두 몇 개인지 구하세요.</p><svg viewBox=\"25 0 390 560\" role=\"img\" aria-label=\"교재 그림: 성냥개비 상자가 아래 3개, 가운데 2개, 위 1개로 쌓인 계단 모양과 아래쪽 줄임표\" style=\"width:190px;max-width:100%;height:auto;display:block;margin:6px auto\"><line x1=\"130\" y1=\"382\" x2=\"220\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"45\" y1=\"420\" x2=\"130\" y2=\"382\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"382\" x2=\"130\" y2=\"284\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"305\" y2=\"347\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"305\" y2=\"249\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"382\" x2=\"215\" y2=\"344\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"284\" x2=\"215\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"215\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"215\" y2=\"148\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"306\" x2=\"390\" y2=\"309\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"208\" x2=\"390\" y2=\"211\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"300\" y2=\"306\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"300\" y2=\"208\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"306\" x2=\"300\" y2=\"208\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"110\" x2=\"390\" y2=\"113\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"148\" x2=\"300\" y2=\"110\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"208\" x2=\"300\" y2=\"110\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"110\" x2=\"300\" y2=\"12\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"45\" y1=\"420\" x2=\"135\" y2=\"423\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"322\" x2=\"135\" y2=\"325\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"284\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"322\" x2=\"130\" y2=\"284\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"423\" x2=\"220\" y2=\"385\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"325\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"420\" x2=\"45\" y2=\"322\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"423\" x2=\"135\" y2=\"325\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"385\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"385\" x2=\"305\" y2=\"347\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"287\" x2=\"305\" y2=\"249\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"347\" x2=\"305\" y2=\"249\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"186\" x2=\"220\" y2=\"189\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"148\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"186\" x2=\"215\" y2=\"148\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"189\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"284\" x2=\"130\" y2=\"186\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"287\" x2=\"220\" y2=\"189\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"249\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"347\" x2=\"390\" y2=\"309\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"249\" x2=\"390\" y2=\"211\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"309\" x2=\"390\" y2=\"211\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"151\" x2=\"390\" y2=\"113\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"211\" x2=\"390\" y2=\"113\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"50\" x2=\"305\" y2=\"53\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"300\" y1=\"12\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"50\" x2=\"300\" y2=\"12\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"53\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"148\" x2=\"215\" y2=\"50\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"151\" x2=\"305\" y2=\"53\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"113\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><circle cx=\"265\" cy=\"455\" r=\"6\" fill=\"#444\"></circle><circle cx=\"265\" cy=\"497\" r=\"6\" fill=\"#444\"></circle><circle cx=\"265\" cy=\"539\" r=\"6\" fill=\"#444\"></circle></svg>",
   "answer": "336개",
   "solution": "<ol><li>위에서부터 1층, 2층, 3층, …에는 상자가 1개, 2개, 3개, … 놓이므로 10층에는 상자가 10개 놓입니다.</li><li>옆에서 본 계단 모양에서 앞뒤 방향 성냥개비는 1+2+3+…+10+10=65(개), 위아래 방향 성냥개비도 65개입니다.</li><li>이런 옆면이 왼쪽과 오른쪽에 2개 있으므로 (65+65)×2=260(개)입니다.</li><li>두 옆면을 잇는 성냥개비는 옆면의 꼭짓점마다 1개씩이므로 2+3+4+…+11+11=76(개)입니다.</li><li>필요한 성냥개비는 모두 260+76=336(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 성냥개비로 상자 모양을 만들 때, 7층까지 만들려면 필요한 성냥개비는 모두 몇 개인지 구하세요.</p><svg viewBox=\"25 0 390 560\" role=\"img\" aria-label=\"교재 그림: 성냥개비 상자가 아래 3개, 가운데 2개, 위 1개로 쌓인 계단 모양과 아래쪽 줄임표\" style=\"width:190px;max-width:100%;height:auto;display:block;margin:6px auto\"><line x1=\"130\" y1=\"382\" x2=\"220\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"45\" y1=\"420\" x2=\"130\" y2=\"382\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"382\" x2=\"130\" y2=\"284\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"305\" y2=\"347\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"305\" y2=\"249\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"382\" x2=\"215\" y2=\"344\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"284\" x2=\"215\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"215\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"215\" y2=\"148\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"306\" x2=\"390\" y2=\"309\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"208\" x2=\"390\" y2=\"211\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"300\" y2=\"306\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"300\" y2=\"208\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"306\" x2=\"300\" y2=\"208\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"110\" x2=\"390\" y2=\"113\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"148\" x2=\"300\" y2=\"110\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"208\" x2=\"300\" y2=\"110\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"110\" x2=\"300\" y2=\"12\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"45\" y1=\"420\" x2=\"135\" y2=\"423\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"322\" x2=\"135\" y2=\"325\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"284\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"322\" x2=\"130\" y2=\"284\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"423\" x2=\"220\" y2=\"385\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"325\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"420\" x2=\"45\" y2=\"322\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"423\" x2=\"135\" y2=\"325\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"385\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"385\" x2=\"305\" y2=\"347\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"287\" x2=\"305\" y2=\"249\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"347\" x2=\"305\" y2=\"249\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"186\" x2=\"220\" y2=\"189\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"148\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"186\" x2=\"215\" y2=\"148\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"189\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"284\" x2=\"130\" y2=\"186\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"287\" x2=\"220\" y2=\"189\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"249\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"347\" x2=\"390\" y2=\"309\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"249\" x2=\"390\" y2=\"211\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"309\" x2=\"390\" y2=\"211\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"151\" x2=\"390\" y2=\"113\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"211\" x2=\"390\" y2=\"113\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"50\" x2=\"305\" y2=\"53\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"300\" y1=\"12\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"50\" x2=\"300\" y2=\"12\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"53\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"148\" x2=\"215\" y2=\"50\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"151\" x2=\"305\" y2=\"53\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"113\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><circle cx=\"265\" cy=\"455\" r=\"6\" fill=\"#444\"></circle><circle cx=\"265\" cy=\"497\" r=\"6\" fill=\"#444\"></circle><circle cx=\"265\" cy=\"539\" r=\"6\" fill=\"#444\"></circle></svg>",
   "answer": "183개",
   "solution": "<ol><li>위에서부터 1층, 2층, 3층, …에는 상자가 1개, 2개, 3개, … 놓이므로 7층에는 상자가 7개 놓입니다.</li><li>옆에서 본 계단 모양에서 앞뒤 방향 성냥개비는 1+2+3+…+7+7=35(개), 위아래 방향 성냥개비도 35개입니다.</li><li>이런 옆면이 왼쪽과 오른쪽에 2개 있으므로 (35+35)×2=140(개)입니다.</li><li>두 옆면을 잇는 성냥개비는 옆면의 꼭짓점마다 1개씩이므로 2+3+4+…+8+8=43(개)입니다.</li><li>필요한 성냥개비는 모두 140+43=183(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림과 같이 성냥개비로 상자 모양을 만들 때, 12층까지 만들려면 필요한 성냥개비는 모두 몇 개인지 구하세요.</p><svg viewBox=\"25 0 390 560\" role=\"img\" aria-label=\"교재 그림: 성냥개비 상자가 아래 3개, 가운데 2개, 위 1개로 쌓인 계단 모양과 아래쪽 줄임표\" style=\"width:190px;max-width:100%;height:auto;display:block;margin:6px auto\"><line x1=\"130\" y1=\"382\" x2=\"220\" y2=\"385\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"45\" y1=\"420\" x2=\"130\" y2=\"382\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"382\" x2=\"130\" y2=\"284\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"305\" y2=\"347\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"305\" y2=\"249\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"382\" x2=\"215\" y2=\"344\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"130\" y1=\"284\" x2=\"215\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"215\" y2=\"246\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"215\" y2=\"148\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"306\" x2=\"390\" y2=\"309\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"208\" x2=\"390\" y2=\"211\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"344\" x2=\"300\" y2=\"306\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"246\" x2=\"300\" y2=\"208\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"306\" x2=\"300\" y2=\"208\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"110\" x2=\"390\" y2=\"113\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"215\" y1=\"148\" x2=\"300\" y2=\"110\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"208\" x2=\"300\" y2=\"110\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"300\" y1=\"110\" x2=\"300\" y2=\"12\" stroke=\"#555\" stroke-width=\"1.7\" stroke-dasharray=\"7 5\"></line><line x1=\"45\" y1=\"420\" x2=\"135\" y2=\"423\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"322\" x2=\"135\" y2=\"325\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"284\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"322\" x2=\"130\" y2=\"284\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"423\" x2=\"220\" y2=\"385\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"325\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"45\" y1=\"420\" x2=\"45\" y2=\"322\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"135\" y1=\"423\" x2=\"135\" y2=\"325\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"385\" x2=\"220\" y2=\"287\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"385\" x2=\"305\" y2=\"347\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"287\" x2=\"305\" y2=\"249\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"347\" x2=\"305\" y2=\"249\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"186\" x2=\"220\" y2=\"189\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"148\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"186\" x2=\"215\" y2=\"148\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"189\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"130\" y1=\"284\" x2=\"130\" y2=\"186\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"220\" y1=\"287\" x2=\"220\" y2=\"189\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"249\" x2=\"305\" y2=\"151\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"347\" x2=\"390\" y2=\"309\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"249\" x2=\"390\" y2=\"211\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"309\" x2=\"390\" y2=\"211\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"151\" x2=\"390\" y2=\"113\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"211\" x2=\"390\" y2=\"113\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"50\" x2=\"305\" y2=\"53\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"300\" y1=\"12\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"50\" x2=\"300\" y2=\"12\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"53\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"215\" y1=\"148\" x2=\"215\" y2=\"50\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"305\" y1=\"151\" x2=\"305\" y2=\"53\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><line x1=\"390\" y1=\"113\" x2=\"390\" y2=\"15\" stroke=\"#222\" stroke-width=\"2.4\" stroke-linecap=\"round\"></line><circle cx=\"265\" cy=\"455\" r=\"6\" fill=\"#444\"></circle><circle cx=\"265\" cy=\"497\" r=\"6\" fill=\"#444\"></circle><circle cx=\"265\" cy=\"539\" r=\"6\" fill=\"#444\"></circle></svg>",
   "answer": "463개",
   "solution": "<ol><li>위에서부터 1층, 2층, 3층, …에는 상자가 1개, 2개, 3개, … 놓이므로 12층에는 상자가 12개 놓입니다.</li><li>옆에서 본 계단 모양에서 앞뒤 방향 성냥개비는 1+2+3+…+12+12=90(개), 위아래 방향 성냥개비도 90개입니다.</li><li>이런 옆면이 왼쪽과 오른쪽에 2개 있으므로 (90+90)×2=360(개)입니다.</li><li>두 옆면을 잇는 성냥개비는 옆면의 꼭짓점마다 1개씩이므로 2+3+4+…+13+13=103(개)입니다.</li><li>필요한 성냥개비는 모두 360+103=463(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-mission-4": {
 "key": "simhwa41U6E5Mission4",
 "label": "삼각형 모양으로 이어 만든 성냥개비 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>다음 그림에서처럼 일정한 규칙에 따라 성냥개비로 모양을 만들었습니다. 첫 번째는 성냥개비 2개로, 두 번째는 성냥개비 7개로, 세 번째는 성냥개비 15개로, … 이렇게 하면 20번째 모양은 몇 개의 성냥개비로 만들어지는지 구하세요.</p><svg viewBox=\"0 0 228 83.5\" style=\"width:260px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"성냥개비로 만든 첫 번째부터 세 번째 모양\"><line x1=\"21.9\" y1=\"54.9\" x2=\"11.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"24.1\" y1=\"54.9\" x2=\"34.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"86.9\" y1=\"32.4\" x2=\"76.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"89.1\" y1=\"32.4\" x2=\"99.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"73.9\" y1=\"54.9\" x2=\"63.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"76.1\" y1=\"54.9\" x2=\"86.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"99.9\" y1=\"54.9\" x2=\"89.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"102.1\" y1=\"54.9\" x2=\"112.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"77.2\" y1=\"53\" x2=\"98.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"177.9\" y1=\"9.9\" x2=\"167.1\" y2=\"28.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"180.1\" y1=\"9.9\" x2=\"190.9\" y2=\"28.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"164.9\" y1=\"32.4\" x2=\"154.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"167.1\" y1=\"32.4\" x2=\"177.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"190.9\" y1=\"32.4\" x2=\"180.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"193.1\" y1=\"32.4\" x2=\"203.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"151.9\" y1=\"54.9\" x2=\"141.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"154.1\" y1=\"54.9\" x2=\"164.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"177.9\" y1=\"54.9\" x2=\"167.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"180.1\" y1=\"54.9\" x2=\"190.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"203.9\" y1=\"54.9\" x2=\"193.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"206.1\" y1=\"54.9\" x2=\"216.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"168.2\" y1=\"30.5\" x2=\"189.8\" y2=\"30.5\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"155.2\" y1=\"53\" x2=\"176.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"181.2\" y1=\"53\" x2=\"202.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/></svg>",
   "answer": "610개",
   "solution": "<ol><li>성냥개비는 2개, 7개, 15개, …로 5개, 8개, …씩 늘어나며, 늘어나는 수가 3개씩 많아집니다.</li><li>□번째 모양에서 새로 늘어나는 성냥개비는 (□×3-1)개이므로 20번째에는 20×3-1=59(개)가 늘어납니다.</li><li>20번째 모양의 성냥개비는 2+5+8+…+59=(2+59)×20÷2=610(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림에서처럼 일정한 규칙에 따라 성냥개비로 모양을 만들었습니다. 첫 번째는 성냥개비 2개로, 두 번째는 성냥개비 7개로, 세 번째는 성냥개비 15개로, … 이렇게 하면 15번째 모양은 몇 개의 성냥개비로 만들어지는지 구하세요.</p><svg viewBox=\"0 0 228 83.5\" style=\"width:260px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"성냥개비로 만든 첫 번째부터 세 번째 모양\"><line x1=\"21.9\" y1=\"54.9\" x2=\"11.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"24.1\" y1=\"54.9\" x2=\"34.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"86.9\" y1=\"32.4\" x2=\"76.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"89.1\" y1=\"32.4\" x2=\"99.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"73.9\" y1=\"54.9\" x2=\"63.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"76.1\" y1=\"54.9\" x2=\"86.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"99.9\" y1=\"54.9\" x2=\"89.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"102.1\" y1=\"54.9\" x2=\"112.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"77.2\" y1=\"53\" x2=\"98.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"177.9\" y1=\"9.9\" x2=\"167.1\" y2=\"28.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"180.1\" y1=\"9.9\" x2=\"190.9\" y2=\"28.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"164.9\" y1=\"32.4\" x2=\"154.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"167.1\" y1=\"32.4\" x2=\"177.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"190.9\" y1=\"32.4\" x2=\"180.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"193.1\" y1=\"32.4\" x2=\"203.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"151.9\" y1=\"54.9\" x2=\"141.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"154.1\" y1=\"54.9\" x2=\"164.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"177.9\" y1=\"54.9\" x2=\"167.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"180.1\" y1=\"54.9\" x2=\"190.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"203.9\" y1=\"54.9\" x2=\"193.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"206.1\" y1=\"54.9\" x2=\"216.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"168.2\" y1=\"30.5\" x2=\"189.8\" y2=\"30.5\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"155.2\" y1=\"53\" x2=\"176.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"181.2\" y1=\"53\" x2=\"202.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/></svg>",
   "answer": "345개",
   "solution": "<ol><li>성냥개비는 2개, 7개, 15개, …로 5개, 8개, …씩 늘어나며, 늘어나는 수가 3개씩 많아집니다.</li><li>□번째 모양에서 새로 늘어나는 성냥개비는 (□×3-1)개이므로 15번째에는 15×3-1=44(개)가 늘어납니다.</li><li>15번째 모양의 성냥개비는 2+5+8+…+44=(2+44)×15÷2=345(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>다음 그림에서처럼 일정한 규칙에 따라 성냥개비로 모양을 만들었습니다. 첫 번째는 성냥개비 2개로, 두 번째는 성냥개비 7개로, 세 번째는 성냥개비 15개로, … 이렇게 하면 25번째 모양은 몇 개의 성냥개비로 만들어지는지 구하세요.</p><svg viewBox=\"0 0 228 83.5\" style=\"width:260px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"성냥개비로 만든 첫 번째부터 세 번째 모양\"><line x1=\"21.9\" y1=\"54.9\" x2=\"11.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"24.1\" y1=\"54.9\" x2=\"34.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"86.9\" y1=\"32.4\" x2=\"76.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"89.1\" y1=\"32.4\" x2=\"99.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"73.9\" y1=\"54.9\" x2=\"63.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"76.1\" y1=\"54.9\" x2=\"86.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"99.9\" y1=\"54.9\" x2=\"89.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"102.1\" y1=\"54.9\" x2=\"112.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"77.2\" y1=\"53\" x2=\"98.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"177.9\" y1=\"9.9\" x2=\"167.1\" y2=\"28.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"180.1\" y1=\"9.9\" x2=\"190.9\" y2=\"28.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"164.9\" y1=\"32.4\" x2=\"154.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"167.1\" y1=\"32.4\" x2=\"177.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"190.9\" y1=\"32.4\" x2=\"180.1\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"193.1\" y1=\"32.4\" x2=\"203.9\" y2=\"51.1\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"151.9\" y1=\"54.9\" x2=\"141.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"154.1\" y1=\"54.9\" x2=\"164.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"177.9\" y1=\"54.9\" x2=\"167.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"180.1\" y1=\"54.9\" x2=\"190.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"203.9\" y1=\"54.9\" x2=\"193.1\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"206.1\" y1=\"54.9\" x2=\"216.9\" y2=\"73.6\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"168.2\" y1=\"30.5\" x2=\"189.8\" y2=\"30.5\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"155.2\" y1=\"53\" x2=\"176.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/><line x1=\"181.2\" y1=\"53\" x2=\"202.8\" y2=\"53\" style=\"stroke:#222;stroke-width:3.2px;stroke-linecap:round\"/></svg>",
   "answer": "950개",
   "solution": "<ol><li>성냥개비는 2개, 7개, 15개, …로 5개, 8개, …씩 늘어나며, 늘어나는 수가 3개씩 많아집니다.</li><li>□번째 모양에서 새로 늘어나는 성냥개비는 (□×3-1)개이므로 25번째에는 25×3-1=74(개)가 늘어납니다.</li><li>25번째 모양의 성냥개비는 2+5+8+…+74=(2+74)×25÷2=950(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-mission-5": {
 "key": "simhwa41U6E5Mission5",
 "label": "한 겹씩 번갈아 놓은 바둑돌 중 검은 바둑돌 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>흰 바둑돌과 검은 바둑돌이 다음과 같이 규칙적으로 놓여 있습니다. 이런 규칙으로 놓인 바둑돌이 모두 121개일 때, 검은 바둑돌은 몇 개인지 구하세요.</p><svg viewBox=\"0 0 140 136\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"흰 바둑돌과 검은 바둑돌을 규칙적으로 놓은 모양\"><circle cx=\"14\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"14\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"14\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"36\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"36\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"36\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"58\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"36\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"80\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"80\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"102\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"118\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"132\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"116\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"123\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"130\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "66개",
   "solution": "<ol><li>왼쪽 위의 검은 바둑돌 1개부터 오른쪽과 아래쪽으로 한 겹씩 둘러싸며 검은 바둑돌과 흰 바둑돌이 번갈아 놓입니다.</li><li>한 겹에 놓이는 바둑돌은 1개, 3개, 5개, 7개, …이고, 홀수 번째 겹이 검은 바둑돌입니다.</li><li>121=11×11이므로 바둑돌은 11겹 놓여 있습니다.</li><li>검은 바둑돌은 1+5+9+13+17+21=66(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>흰 바둑돌과 검은 바둑돌이 다음과 같이 규칙적으로 놓여 있습니다. 이런 규칙으로 놓인 바둑돌이 모두 81개일 때, 검은 바둑돌은 몇 개인지 구하세요.</p><svg viewBox=\"0 0 140 136\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"흰 바둑돌과 검은 바둑돌을 규칙적으로 놓은 모양\"><circle cx=\"14\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"14\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"14\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"36\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"36\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"36\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"58\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"36\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"80\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"80\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"102\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"118\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"132\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"116\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"123\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"130\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "45개",
   "solution": "<ol><li>왼쪽 위의 검은 바둑돌 1개부터 오른쪽과 아래쪽으로 한 겹씩 둘러싸며 검은 바둑돌과 흰 바둑돌이 번갈아 놓입니다.</li><li>한 겹에 놓이는 바둑돌은 1개, 3개, 5개, 7개, …이고, 홀수 번째 겹이 검은 바둑돌입니다.</li><li>81=9×9이므로 바둑돌은 9겹 놓여 있습니다.</li><li>검은 바둑돌은 1+5+9+13+17=45(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>흰 바둑돌과 검은 바둑돌이 다음과 같이 규칙적으로 놓여 있습니다. 이런 규칙으로 놓인 바둑돌이 모두 169개일 때, 검은 바둑돌은 몇 개인지 구하세요.</p><svg viewBox=\"0 0 140 136\" style=\"width:170px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"흰 바둑돌과 검은 바둑돌을 규칙적으로 놓은 모양\"><circle cx=\"14\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"14\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"14\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"14\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"36\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"36\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"36\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"36\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"58\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"58\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"36\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"58\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"80\" cy=\"80\" r=\"7\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px\"/><circle cx=\"102\" cy=\"80\" r=\"7\" style=\"fill:#333\"/><circle cx=\"14\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"36\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"58\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"80\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"102\" cy=\"102\" r=\"7\" style=\"fill:#333\"/><circle cx=\"118\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"125\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"132\" cy=\"58\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"116\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"123\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"58\" cy=\"130\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "91개",
   "solution": "<ol><li>왼쪽 위의 검은 바둑돌 1개부터 오른쪽과 아래쪽으로 한 겹씩 둘러싸며 검은 바둑돌과 흰 바둑돌이 번갈아 놓입니다.</li><li>한 겹에 놓이는 바둑돌은 1개, 3개, 5개, 7개, …이고, 홀수 번째 겹이 검은 바둑돌입니다.</li><li>169=13×13이므로 바둑돌은 13겹 놓여 있습니다.</li><li>검은 바둑돌은 1+5+9+13+17+21+25=91(개)입니다.</li></ol>"
  }
 ]
},
  "4-1-u6-e5-mission-6": {
 "key": "simhwa41U6E5Mission6",
 "label": "정육각형을 한 겹씩 둘러 만든 모양의 정육각형 수",
 "resultContract": "single-value",
 "answerVisualRequired": false,
 "pool": [
  {
   "prompt": "<p>성냥개비로 다음과 같은 모양을 규칙적으로 만들 때, 7번째 모양에 들어 있는 정육각형은 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 276 107.9\" style=\"width:340px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"정육각형을 규칙적으로 이어 만든 첫째부터 셋째 모양\"><polygon points=\"26,47 21.5,54.8 12.5,54.8 8,47 12.5,39.2 21.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"17\" y=\"68.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><polygon points=\"36,44 44,44 44,40 51,47 44,54 44,50 36,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"81,39.2 76.5,47 67.5,47 63,39.2 67.5,31.4 76.5,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"81,54.8 76.5,62.6 67.5,62.6 63,54.8 67.5,47 76.5,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,31.4 90,39.2 81,39.2 76.5,31.4 81,23.6 90,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,47 90,54.8 81,54.8 76.5,47 81,39.2 90,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,62.6 90,70.4 81,70.4 76.5,62.6 81,54.8 90,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"108,39.2 103.5,47 94.5,47 90,39.2 94.5,31.4 103.5,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"108,54.8 103.5,62.6 94.5,62.6 90,54.8 94.5,47 103.5,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"85.5\" y=\"84.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><polygon points=\"118,44 126,44 126,40 133,47 126,54 126,50 118,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,31.4 158.5,39.2 149.5,39.2 145,31.4 149.5,23.6 158.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,47 158.5,54.8 149.5,54.8 145,47 149.5,39.2 158.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,62.6 158.5,70.4 149.5,70.4 145,62.6 149.5,54.8 158.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,23.6 172,31.4 163,31.4 158.5,23.6 163,15.8 172,15.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,39.2 172,47 163,47 158.5,39.2 163,31.4 172,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,54.8 172,62.6 163,62.6 158.5,54.8 163,47 172,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,70.4 172,78.1 163,78.1 158.5,70.4 163,62.6 172,62.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,15.8 185.5,23.6 176.5,23.6 172,15.8 176.5,8 185.5,8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,31.4 185.5,39.2 176.5,39.2 172,31.4 176.5,23.6 185.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,47 185.5,54.8 176.5,54.8 172,47 176.5,39.2 185.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,62.6 185.5,70.4 176.5,70.4 172,62.6 176.5,54.8 185.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,78.1 185.5,85.9 176.5,85.9 172,78.1 176.5,70.4 185.5,70.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,23.6 199,31.4 190,31.4 185.5,23.6 190,15.8 199,15.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,39.2 199,47 190,47 185.5,39.2 190,31.4 199,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,54.8 199,62.6 190,62.6 185.5,54.8 190,47 199,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,70.4 199,78.1 190,78.1 185.5,70.4 190,62.6 199,62.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,31.4 212.5,39.2 203.5,39.2 199,31.4 203.5,23.6 212.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,47 212.5,54.8 203.5,54.8 199,47 203.5,39.2 212.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,62.6 212.5,70.4 203.5,70.4 199,62.6 203.5,54.8 212.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"181\" y=\"99.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><polygon points=\"227,44 235,44 235,40 242,47 235,54 235,50 227,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><circle cx=\"254\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"261\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"268\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "127개",
   "solution": "<ol><li>첫째는 1개, 둘째는 1+6=7(개), 셋째는 7+12=19(개)입니다.</li><li>바깥쪽에 한 겹씩 둘러 붙일 때마다 늘어나는 정육각형은 6개, 12개, 18개, …로 6개씩 많아집니다.</li><li>7번째 모양의 정육각형은 1+6+12+18+24+30+36=127(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>성냥개비로 다음과 같은 모양을 규칙적으로 만들 때, 5번째 모양에 들어 있는 정육각형은 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 276 107.9\" style=\"width:340px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"정육각형을 규칙적으로 이어 만든 첫째부터 셋째 모양\"><polygon points=\"26,47 21.5,54.8 12.5,54.8 8,47 12.5,39.2 21.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"17\" y=\"68.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><polygon points=\"36,44 44,44 44,40 51,47 44,54 44,50 36,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"81,39.2 76.5,47 67.5,47 63,39.2 67.5,31.4 76.5,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"81,54.8 76.5,62.6 67.5,62.6 63,54.8 67.5,47 76.5,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,31.4 90,39.2 81,39.2 76.5,31.4 81,23.6 90,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,47 90,54.8 81,54.8 76.5,47 81,39.2 90,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,62.6 90,70.4 81,70.4 76.5,62.6 81,54.8 90,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"108,39.2 103.5,47 94.5,47 90,39.2 94.5,31.4 103.5,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"108,54.8 103.5,62.6 94.5,62.6 90,54.8 94.5,47 103.5,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"85.5\" y=\"84.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><polygon points=\"118,44 126,44 126,40 133,47 126,54 126,50 118,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,31.4 158.5,39.2 149.5,39.2 145,31.4 149.5,23.6 158.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,47 158.5,54.8 149.5,54.8 145,47 149.5,39.2 158.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,62.6 158.5,70.4 149.5,70.4 145,62.6 149.5,54.8 158.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,23.6 172,31.4 163,31.4 158.5,23.6 163,15.8 172,15.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,39.2 172,47 163,47 158.5,39.2 163,31.4 172,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,54.8 172,62.6 163,62.6 158.5,54.8 163,47 172,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,70.4 172,78.1 163,78.1 158.5,70.4 163,62.6 172,62.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,15.8 185.5,23.6 176.5,23.6 172,15.8 176.5,8 185.5,8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,31.4 185.5,39.2 176.5,39.2 172,31.4 176.5,23.6 185.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,47 185.5,54.8 176.5,54.8 172,47 176.5,39.2 185.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,62.6 185.5,70.4 176.5,70.4 172,62.6 176.5,54.8 185.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,78.1 185.5,85.9 176.5,85.9 172,78.1 176.5,70.4 185.5,70.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,23.6 199,31.4 190,31.4 185.5,23.6 190,15.8 199,15.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,39.2 199,47 190,47 185.5,39.2 190,31.4 199,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,54.8 199,62.6 190,62.6 185.5,54.8 190,47 199,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,70.4 199,78.1 190,78.1 185.5,70.4 190,62.6 199,62.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,31.4 212.5,39.2 203.5,39.2 199,31.4 203.5,23.6 212.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,47 212.5,54.8 203.5,54.8 199,47 203.5,39.2 212.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,62.6 212.5,70.4 203.5,70.4 199,62.6 203.5,54.8 212.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"181\" y=\"99.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><polygon points=\"227,44 235,44 235,40 242,47 235,54 235,50 227,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><circle cx=\"254\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"261\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"268\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "61개",
   "solution": "<ol><li>첫째는 1개, 둘째는 1+6=7(개), 셋째는 7+12=19(개)입니다.</li><li>바깥쪽에 한 겹씩 둘러 붙일 때마다 늘어나는 정육각형은 6개, 12개, 18개, …로 6개씩 많아집니다.</li><li>5번째 모양의 정육각형은 1+6+12+18+24=61(개)입니다.</li></ol>"
  },
  {
   "prompt": "<p>성냥개비로 다음과 같은 모양을 규칙적으로 만들 때, 9번째 모양에 들어 있는 정육각형은 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 276 107.9\" style=\"width:340px;max-width:100%;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"정육각형을 규칙적으로 이어 만든 첫째부터 셋째 모양\"><polygon points=\"26,47 21.5,54.8 12.5,54.8 8,47 12.5,39.2 21.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"17\" y=\"68.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">첫째</text><polygon points=\"36,44 44,44 44,40 51,47 44,54 44,50 36,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"81,39.2 76.5,47 67.5,47 63,39.2 67.5,31.4 76.5,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"81,54.8 76.5,62.6 67.5,62.6 63,54.8 67.5,47 76.5,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,31.4 90,39.2 81,39.2 76.5,31.4 81,23.6 90,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,47 90,54.8 81,54.8 76.5,47 81,39.2 90,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"94.5,62.6 90,70.4 81,70.4 76.5,62.6 81,54.8 90,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"108,39.2 103.5,47 94.5,47 90,39.2 94.5,31.4 103.5,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"108,54.8 103.5,62.6 94.5,62.6 90,54.8 94.5,47 103.5,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"85.5\" y=\"84.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">둘째</text><polygon points=\"118,44 126,44 126,40 133,47 126,54 126,50 118,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,31.4 158.5,39.2 149.5,39.2 145,31.4 149.5,23.6 158.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,47 158.5,54.8 149.5,54.8 145,47 149.5,39.2 158.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"163,62.6 158.5,70.4 149.5,70.4 145,62.6 149.5,54.8 158.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,23.6 172,31.4 163,31.4 158.5,23.6 163,15.8 172,15.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,39.2 172,47 163,47 158.5,39.2 163,31.4 172,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,54.8 172,62.6 163,62.6 158.5,54.8 163,47 172,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"176.5,70.4 172,78.1 163,78.1 158.5,70.4 163,62.6 172,62.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,15.8 185.5,23.6 176.5,23.6 172,15.8 176.5,8 185.5,8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,31.4 185.5,39.2 176.5,39.2 172,31.4 176.5,23.6 185.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,47 185.5,54.8 176.5,54.8 172,47 176.5,39.2 185.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,62.6 185.5,70.4 176.5,70.4 172,62.6 176.5,54.8 185.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"190,78.1 185.5,85.9 176.5,85.9 172,78.1 176.5,70.4 185.5,70.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,23.6 199,31.4 190,31.4 185.5,23.6 190,15.8 199,15.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,39.2 199,47 190,47 185.5,39.2 190,31.4 199,31.4\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,54.8 199,62.6 190,62.6 185.5,54.8 190,47 199,47\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"203.5,70.4 199,78.1 190,78.1 185.5,70.4 190,62.6 199,62.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,31.4 212.5,39.2 203.5,39.2 199,31.4 203.5,23.6 212.5,23.6\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,47 212.5,54.8 203.5,54.8 199,47 203.5,39.2 212.5,39.2\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><polygon points=\"217,62.6 212.5,70.4 203.5,70.4 199,62.6 203.5,54.8 212.5,54.8\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><text x=\"181\" y=\"99.9\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:13px;font-family:inherit;fill:#222\">셋째</text><polygon points=\"227,44 235,44 235,40 242,47 235,54 235,50 227,50\" style=\"fill:#fff;stroke:#222;stroke-width:1.1px;stroke-linejoin:round\"/><circle cx=\"254\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"261\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/><circle cx=\"268\" cy=\"47\" r=\"1.6\" style=\"fill:#222\"/></svg>",
   "answer": "217개",
   "solution": "<ol><li>첫째는 1개, 둘째는 1+6=7(개), 셋째는 7+12=19(개)입니다.</li><li>바깥쪽에 한 겹씩 둘러 붙일 때마다 늘어나는 정육각형은 6개, 12개, 18개, …로 6개씩 많아집니다.</li><li>9번째 모양의 정육각형은 1+6+12+18+24+30+36+42+48=217(개)입니다.</li></ol>"
  }
 ]
},
};
  root.HSE_SIMHWA41_U6_POOLS = Object.assign(root.HSE_SIMHWA41_U6_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-30: 심화 4-1 6단원 개념탐구 3·5를 심화 책 원문으로 바로잡는다.
// - 배경: 4-1-u6-t3~t3-11·t5~t5-11(22유형)의 생성기는 대부분 실력 책(인쇄 66·67·70·71쪽) 문항으로 만들어져 있었다(2026-11-29 확인).
//   실력 교재(source-4-1-silryeok.js)는 이 유형들을 "silryeok-origin"으로 복사해 그대로 쓴다.
// - 이 파일: 심화 책 원문과 다른 유형만, 심화 원문 검증 3문항(source-4-1-u6-simhwa-pool-e3·e5.js → HSE_SIMHWA41_U6_POOLS[심화 원문 id])으로 바꾼다.
//   심화 단원의 유형 객체를 새 객체로 갈아 끼우고(이름·생성 방식만 바뀜), 실력 복사가 잡고 있는 옛 객체는 건드리지 않는다.
//   그래서 실력 교재는 옛 생성기를, 심화 교재는 심화 원문 3문항을 낸다.
// - source-4-1-silryeok.js 바로 뒤, number-josa.js·app.js 앞에 실어야 한다.
(function (root) {
  "use strict";
  const TARGET = /^4-1-u6-t[35](-\d+)?$/;

  function install(target) {
    const curriculum = target && target.HSE_CURRICULUM, generators = target && target.HSE_GENERATORS, silryeok = target && target.HSE_SILRYEOK_41;
    const pools = (target && target.HSE_SIMHWA41_U6_POOLS) || {};
    if (!curriculum || !generators || !silryeok) return false;
    if (generators.__simhwa41U6Installed) return true;
    const semester = curriculum.semesters.find(item => item.id === "4-1");
    const unit = semester && semester.units.find(item => item.id === "4-1-u6");
    if (!unit) return false;
    const replaced = new Map(), originals = {};
    for (const subunit of unit.subunits || []) {
      subunit.types = (subunit.types || []).map(type => {
        if (!TARGET.test(type.id)) return type;
        const item = silryeok.poolFor(pools, type.sourceItemId);
        if (!item) return type;
        const next = Object.assign({}, type, {
          label: item.label || type.label, name: item.label || type.name,
          generator: item.key, generationMode: "fixed-verified-pool", verifiedVariantCount: 3,
          answerVisualRequired: Boolean(item.answerVisualRequired), simhwa41U6PoolKey: item.key,
          sourceBookCorrection: "2026-11-30 심화 4-1 원문으로 교체(이전 생성기는 실력 교재가 씀)"
        });
        replaced.set(next.id, item);
        originals[type.id] = type;
        return next;
      });
    }
    const previousKey = generators.generatorKey.bind(generators), previousGenerate = generators.generate.bind(generators);
    const poolOf = type => type && typeof type === "object" && type.book !== "silryeok" && type.simhwa41U6PoolKey ? replaced.get(type.id) : null;
    generators.generatorKey = typeOrName => {
      const item = poolOf(typeOrName);
      return item ? item.key : previousKey(typeOrName);
    };
    generators.generate = (type, ...rest) => {
      const item = poolOf(type);
      if (!item) return previousGenerate(type, ...rest);
      const variant = rest[3];
      return silryeok.buildFromPool(type, item, variant === undefined ? 0 : variant);
    };
    Object.defineProperty(generators, "__simhwa41U6Installed", { value: true });
    root.HSE_SIMHWA41_U6_REPLACED = [...replaced.keys()];
    // 옛(실력 원문) 유형 객체 — 실력 교재와 옛 생성기 감사가 쓴다.
    root.HSE_SIMHWA41_U6_ORIGINALS = Object.freeze(originals);
    return true;
  }

  install(root);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-08: 4-1 심화 「교재 문제」를 교재 원문 그대로 보여 준다(어드바이저).
// 단원별 파일이 HSE_SIMHWA41_ORIGINALS[유형 id] = { prompt, answer, solution, answerVisual?, similar? } 를 채운다.
// 문제은행의 난이도 생성(generate)과 유사문제 생성은 바꾸지 않는다. 항목이 없는 유형은 전처럼 생성기를 쓴다.
(function (root) {
  "use strict";
  root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  const generators = root.HSE_GENERATORS;
  if (!generators || generators.__simhwa41Originals) return;
  const previousOriginal = generators.textbookOriginal, previousSimilars = generators.textbookSimilars;
  const complete = item => item && item.prompt && item.answer !== undefined && item.answer !== "" && item.solution;
  const find = type => {
    if (!type || type.book === "silryeok" || type.book === "ilpum" || !/^4-1-u\d-t\d/.test(type.id || "")) return null;
    const item = root.HSE_SIMHWA41_ORIGINALS[type.id];
    return complete(item) ? item : null;
  };
  const wrap = (id, index, body) => `<div class="source6-original" data-source-item-id="${id}" data-pool-index="${index}">${body}</div>`;
  const question = (type, entry, index) => {
    const id = type.sourceItemId || type.id;
    return {
      prompt: wrap(id, index, entry.prompt), answer: entry.answer, solution: wrap(id, index, entry.solution),
      ...(entry.answerVisual ? { answerVisual: entry.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: "single-value", sourceItemId: id, typeId: type.id,
      sourceStructurePreserved: true, publisherAnswerVerified: false, officialAnswerVerified: false
    };
  };
  generators.textbookOriginal = type => {
    const item = find(type);
    if (!item) return previousOriginal ? previousOriginal(type) : null;
    return { ...question(type, item, 0), generator: "textbookOriginal", generationMode: "textbook-original", verifiedPoolIndex: 0, sourceExact: true };
  };
  generators.textbookSimilars = type => {
    const item = find(type);
    if (!item) return previousSimilars ? previousSimilars(type) : [];
    return (item.similar || []).filter(complete).map((entry, i) => ({ ...question(type, entry, i + 1), generator: "textbookSimilar", generationMode: "textbook-similar", practiceIndex: i, sourceExact: false }));
  };
  Object.defineProperty(generators, "__simhwa41Originals", { value: true });
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 1단원 첫 배치(인쇄 4~5쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const frac = (a, b) => `<span class="math-fraction" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
  const n = value => Math.round(value * 100) / 100;
  const svg = (width, height, body, label, extra = "") => `<svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:${width}px;height:auto;display:block;margin:4px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;
  const txt = (x, y, value, size = 14, anchor = "start", weight = "normal", extra = "") => `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222;font-weight:${weight}"${extra}>${value}</text>`;
  const rect = (x, y, width, height, style, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(width)}" height="${n(height)}" style="${style}"${extra}/>`;
  const line = (x1, y1, x2, y2, width = 1, color = "#222") => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" style="stroke:${color};stroke-width:${width}px"/>`;
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const sharedItem = sourceId => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) throw new Error(`심화 1단원 공통 원문을 찾지 못했습니다: ${sourceId}`);
    return item;
  };
  const copyShared = (suffix, sourceId, promptTransform) => {
    const item = sharedItem(sourceId);
    const prompt = promptTransform ? promptTransform(item.prompt) : item.prompt;
    if (!prompt) throw new Error(`심화 원문 변환에 실패했습니다: ${sourceId}`);
    put(suffix, {
      prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };

  // 개념탐구 1: 교재의 네 물음과 19자리 수 그대로. 열린 답은 예시 답으로 안내한다.
  put("t1", {
    prompt: `<div style="border:1px solid #555;padding:8px 10px;max-width:780px;margin:4px auto"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777;padding-bottom:5px;margin-bottom:7px"><b>개념탐구 1</b><b>큰 수 알아보기</b></div>${[
      P("(1) 천이 10개인 수를 용, 용이 10개인 수를 석, 석이 10개인 수를 장, 장이 10개인 수를 헌이라고 한다면 32765894는 어떻게 읽어야 하겠는가?"),
      P("(2) 위와 같이 수를 읽는 방법의 장단점을 이야기해 보자."),
      P("(3) 큰 수 1234567890123456789를 어떻게 읽는지 알아보자. 또, 영어로는 어떻게 읽는지도 알아보고 우리말과 비교하여 보자."),
      P("(4) 내가 알고 있는 큰 수를 이야기해 보자.")
    ].join("")}</div>`,
    answer: "(1) 삼헌 이장 칠석 육용 오천팔백구십사 (2) 예) 자리마다 이름이 있어 자릿값을 살피기 쉽지만, 수가 커질수록 새 단위를 외워야 합니다. (3) 우리말: 백이십삼경 사천오백육십칠조 팔천구백일억 이천삼백사십오만 육천칠백팔십구 / 영어: one quintillion, two hundred thirty-four quadrillion, five hundred sixty-seven trillion, eight hundred ninety billion, one hundred twenty-three million, four hundred fifty-six thousand, seven hundred eighty-nine (4) 자유롭게 답합니다.",
    solution: steps(
      "(1) 천 10개는 용, 용 10개는 석, 석 10개는 장, 장 10개는 헌입니다. 32765894는 헌 3개, 장 2개, 석 7개, 용 6개, 천 5개와 894이므로 삼헌 이장 칠석 육용 오천팔백구십사입니다.",
      "(2) 예) 장점은 자리마다 이름이 있어 자릿값을 살피기 쉽다는 점이고, 단점은 수가 커질 때마다 새 단위를 외워야 한다는 점입니다.",
      "(3) 우리말은 네 자리씩 끊으면 123경 4567조 8901억 2345만 6789입니다. 영어는 세 자리씩 끊으면 1 quintillion, 234 quadrillion, 567 trillion, 890 billion, 123 million, 456 thousand, 789입니다. 우리말은 네 자리씩, 영어는 세 자리씩 묶습니다.",
      "(4) 알고 있는 큰 수를 자유롭게 이야기합니다."
    )
  });

  // 예제 1-1: 실력 교재에 같은 원문이 있어 지문·답·풀이를 그대로 쓴다.
  copyShared("t1-2", "4-1s-u1-e1-example-1-1");

  // 예제 1-2: 100배 한 수와 1/100배 한 수에서 숫자의 자릿값을 비교한다.
  put("t1-3", {
    prompt: `<p style="word-break:keep-all">6823970600을 100배 한 수에서 숫자 8이 나타내는 값은 3439706000의 ${frac(1, 100)}배 한 수에서 숫자 4가 나타내는 값의 몇 배인가?</p>`,
    answer: "20000배",
    solution: steps(
      "6823970600을 100배 하면 682397060000입니다. 이 수에서 8은 10,000,000,000의 자리이므로 80,000,000,000(800억)을 나타냅니다.",
      "3439706000을 1/100배 하면 34397060입니다. 이 수에서 4는 1,000,000의 자리이므로 4,000,000(400만)을 나타냅니다.",
      "80,000,000,000 ÷ 4,000,000 = 20000이므로 20000배입니다."
    )
  });

  // 예제 1-3: 실력 원문과 같은 분해표. 빈칸만 SVG로 바꾸어 판서가 그 칸 위에 쓴다.
  copyShared("t1-4", "4-1s-u1-e1-example-1-4", prompt => {
    const blank = /<span role="img" aria-label="빈칸" style="display:inline-block;width:3\.6em;height:1\.15em;border:1px solid #222;vertical-align:middle;margin:0 2px"><\/span>/;
    const target = `<svg viewBox="0 0 72 23" style="display:inline-block;width:3.6em;height:1.15em;vertical-align:middle;margin:0 2px" role="img" aria-label="빈칸" data-u1-blank=""><rect x="0.5" y="0.5" width="71" height="22" style="fill:#fff;stroke:#222;stroke-width:1px"/></svg>`;
    if (!blank.test(prompt)) throw new Error("예제 1-3의 원문 빈칸을 찾지 못했습니다.");
    return prompt.replace(blank, target);
  });

  // 예제 1-4: 보기는 인쇄 글자 크기를 유지하고, 판서 층은 같은 칸 위에 얹는다.
  const sortBox = `<div data-u1-sort7="" style="position:relative;display:grid;grid-template-columns:1fr 1fr;gap:0 12px;box-sizing:border-box;max-width:760px;margin:10px auto 0;padding:8px 18px 3px;border:1px solid #333;border-radius:8px;line-height:1.55;font-size:15px;word-break:keep-all"><div class="u1-sort-option" data-u1-opt="1" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉠ 천칠십만 팔천구백사십육</div><div class="u1-sort-option" data-u1-opt="2" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉡ 63987003</div><div class="u1-sort-option" data-u1-opt="3" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉢ 270823을 100배 한 수</div><div class="u1-sort-option" data-u1-opt="4" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉣ 100만이 36개, 10만이 256개, 1000이 8963개인 수</div><svg viewBox="0 0 760 160" preserveAspectRatio="none" data-u1-layout="digit-order" data-board-target="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none"></svg></div>`;
  put("t1-5", {
    prompt: P("다음 각 수들 중 숫자 7이 나타내는 값이 큰 수부터 차례로 기호를 써라.") + sortBox,
    answer: "㉣, ㉢, ㉠, ㉡",
    solution: steps(
      "㉠ 10708946에서 7은 100000의 자리이므로 700000입니다.",
      "㉡ 63987003에서 7은 1000의 자리이므로 7000입니다.",
      "㉢ 270823을 100배 한 수는 27082300이고, 7은 1000000의 자리이므로 7000000입니다.",
      "㉣ 100만이 36개, 10만이 256개, 1000이 8963개인 수는 70563000이고, 7은 10000000의 자리이므로 70000000입니다.",
      "큰 값부터 놓으면 70000000 > 7000000 > 700000 > 7000이므로 ㉣, ㉢, ㉠, ㉡입니다."
    )
  });

  // Mission 1: 네 단위 묶음의 개수를 각각 구한다.
  const coefficientRows = [
    txt(12, 16, "819304641030627 =", 17, "start"),
    txt(195, 16, "㉠", 18, "middle", "normal", ' data-u1-slot="㉠"'),
    txt(220, 16, "× 1000000000000", 17, "start"),
    txt(172, 39, "+", 17, "start"),
    txt(195, 39, "㉡", 18, "middle", "normal", ' data-u1-slot="㉡"'),
    txt(220, 39, "× 100000000", 17, "start"),
    txt(172, 62, "+", 17, "start"),
    txt(195, 62, "㉢", 18, "middle", "normal", ' data-u1-slot="㉢"'),
    txt(220, 62, "× 10000", 17, "start"),
    txt(172, 85, "+", 17, "start"),
    txt(195, 85, "㉣", 18, "middle", "normal", ' data-u1-slot="㉣"')
  ].join("");
  put("t1-6", {
    prompt: P("다음 수를 [예제 1-1]의 (1)과 같은 방법으로 읽고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 구하여라.") + svg(400, 103, coefficientRows, "네 단위 묶음으로 나누어 읽는 식", ' data-u1-layout="coefficients" data-u1-number="819304641030627"'),
    answer: "㉠ 819, ㉡ 3046, ㉢ 4103, ㉣ 627",
    solution: steps(
      "오른쪽부터 네 자리씩 끊으면 819 | 3046 | 4103 | 0627입니다.",
      "각 묶음은 차례로 조, 억, 만, 일의 자리입니다.",
      "따라서 ㉠은 819, ㉡은 3046, ㉢은 4103, ㉣은 627입니다."
    )
  });

  // Mission 2: 십조·백억 자리의 숫자를 더한다. 답안 스캔의 인쇄 답과 달라 직접 계산했다.
  put("t1-7", {
    prompt: P("10억이 457, 100만이 7803, 1000이 9472인 수를 1000배 했을 때, 10조자리 수와 100억자리 수의 합을 구하여라."),
    answer: "7",
    solution: steps(
      "처음 수는 457×1000000000 + 7803×1000000 + 9472×1000 = 464812472000입니다.",
      "1000배 한 수는 464812472000000입니다.",
      "이 수의 10조자리 숫자는 6, 100억자리 숫자는 1입니다.",
      "6 + 1 = 7입니다."
    )
  });

  // Mission 3: ㉠은 둘째 자리의 9, ㉡은 열째 자리의 3이다.
  const markedNumber = "8952053713062007";
  const digitNodes = [...markedNumber].map((digit, index) => txt(22 + index * 20, 22, digit, 23, "middle", "normal", ` data-u1-digit-index="${index + 1}"`)).join("");
  const marker = (label, index) => {
    const x = 22 + (index - 1) * 20;
    return `<g data-u1-mark="${label}" data-u1-index="${index}" data-u1-x="${n(x)}">${line(x - 7, 35, x + 7, 35, 1.6, "#222")}${txt(x, 56, label, 19, "middle")}</g>`;
  };
  put("t1-8", {
    prompt: P("다음 수에서 ㉠이 나타내는 값은 ㉡이 나타내는 값의 몇 배인가?") + svg(350, 110, digitNodes + marker("㉠", 2) + marker("㉡", 10), "밑줄 친 두 자리값이 있는 수", ' data-u1-layout="marked-number" data-u1-number="8952053713062007"'),
    answer: "300000000배",
    solution: steps(
      "㉠ 아래의 9는 백조 자리이므로 900000000000000(900조)을 나타냅니다.",
      "㉡ 아래의 3은 백만 자리이므로 3000000(300만)을 나타냅니다.",
      "900000000000000 ÷ 3000000 = 300000000이므로 300000000배입니다."
    )
  });

  // Mission 4: 자리의 숫자끼리 더한다.
  put("t1-9", {
    prompt: `<p style="word-break:keep-all">다음 수의 100배 한 수에서 십조의 자리 수와 ${frac(1, 1000)}배 한 수에서의 천만의 자리 수의 합을 구하여라.</p><div style="margin:8px auto 0;text-align:center">97085536060000</div>`,
    answer: "8",
    solution: steps(
      "97085536060000을 100배 하면 9708553606000000입니다. 십조의 자리 숫자는 0입니다.",
      "97085536060000을 1/1000배 하면 97085536060입니다. 천만의 자리 숫자는 8입니다.",
      "0 + 8 = 8입니다."
    )
  });

  // Mission 5: 네 수의 숫자 9를 센다. 실력 원문과 계산 구조는 같고, 보기 기호는 심화 교재대로 쓴다.
  put("t1-10", {
    prompt: P("다음 4개의 수를 모두 쓰려면 9는 몇 번 써야 하는가?") + `<div style="margin:6px 0 0;padding-left:1.5em;line-height:1.8"><div>㉠ 1만보다 1작은 수</div><div>㉡ 10만보다 11 작은 수</div><div>㉢ 100만보다 111 작은 수</div><div>㉣ 1000만보다 1111 작은 수</div></div>`,
    answer: "16번",
    solution: steps(
      "㉠ 10000 - 1 = 9999이므로 9는 4번 나옵니다.",
      "㉡ 100000 - 11 = 99989이므로 9는 4번 나옵니다.",
      "㉢ 1000000 - 111 = 999889이므로 9는 4번 나옵니다.",
      "㉣ 10000000 - 1111 = 9998889이므로 9는 4번 나옵니다.",
      "4 + 4 + 4 + 4 = 16(번)입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 1단원 두 번째 배치(인쇄 5~7쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
// 긴 수와 숨긴 자리 수는 300dpi 원본 스캔에서 한 자리씩 확인했다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const copyShared = (suffix, sourceId) => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) {
      throw new Error(`실력 교재의 공통 원문을 찾지 못했습니다: ${sourceId}`);
    }
    put(suffix, {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };

  // 인쇄 5쪽 Mission 6: 빛이 1000초 동안 간 거리를 cm로 바꾸어 자리값을 비교한다.
  put("t1-11", {
    prompt: P("빛은 1초에 약 299790000m를 간다. 빛이 1000초 동안 간 거리를 cm단위로 나타내었을 때 조의 자리 수와 십억의 자리 수의 차를 구하여라."),
    answer: "8조 9910억",
    solution: steps(
      "299790000m를 1000초 동안 가므로 299790000000m입니다.",
      "1m는 100cm이므로 299790000000m = 29979000000000cm입니다.",
      "29979000000000에서 조의 자리 수는 9이므로 9조이고, 십억의 자리 수는 9이므로 90억입니다.",
      "9조 - 90억 = 8조 9910억입니다."
    )
  });

  // 인쇄 6쪽 개념탐구 2: 세 숨긴 숫자의 조합 수를 센다.
  const hiddenBox = '<span role="img" aria-label="가려진 숫자" style="display:inline-block;width:.78em;height:.86em;background:#444;vertical-align:-.08em;margin:0 .025em"></span>';
  const hiddenPattern = pattern => pattern.split("■").join(hiddenBox);
  const compareItems = [
    ["㉠", "79■46■2006■"],
    ["㉡", "798■53■0■■"],
    ["㉢", "7■010■■0000"],
    ["㉣", "7901■993■■4"]
  ];
  const compareList = `<div style="display:flex;flex-wrap:wrap;gap:4px 18px;max-width:760px;margin:8px auto 0;line-height:1.8;font-variant-numeric:tabular-nums">${compareItems.map(([label, pattern]) => `<div style="flex:1 1 300px;min-width:0;white-space:nowrap">${label} ${hiddenPattern(pattern)}</div>`).join("")}</div>`;
  put("t2", {
    prompt: `<div style="border:1px solid #555;padding:8px 10px;max-width:780px;margin:4px auto"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777;padding-bottom:5px;margin-bottom:7px"><b>개념탐구 2</b><b>큰 수의 크기 비교</b></div>${P("다음 □ 안에 들어갈 수 있는 숫자는 모두 몇 쌍인가?")}<div style="margin:8px auto 0;text-align:center;line-height:1.8">8572847065 &lt; 85□2□4□061</div></div>`,
    answer: "212쌍",
    solution: steps(
      "왼쪽 수와 오른쪽 수는 모두 10자리이고, 앞의 85는 같습니다. 첫째 □를 a, 둘째를 b, 셋째를 c라고 놓습니다.",
      "a가 8 또는 9이면 첫째 □에서 오른쪽 수가 더 커집니다. b와 c는 각각 0부터 9까지 모두 가능하므로 2 × 10 × 10 = 200(쌍)입니다.",
      "a가 7이면 b가 9일 때 c는 0부터 9까지 가능하여 10쌍입니다. b가 8이면 c가 8 또는 9일 때만 오른쪽 수가 더 커져 2쌍입니다.",
      "따라서 200 + 10 + 2 = 212(쌍)입니다."
    )
  });

  // 예제 2-1은 실력 1단원 원문과 같은 문제라 답·풀이·표시 형식을 그대로 가져온다.
  copyShared("t2-2", "4-1s-u1-e2-example-2-1");

  // 예제 2-2: 교재의 (ㄱ)~(ㄹ) 표기를 보존한다.
  put("t2-3", {
    prompt: P("다음에 해당하는 수들을 큰 수부터 차례로 기호를 나열하여라.") +
      `<div style="margin:6px 0 0;padding-left:1.5em;line-height:1.8;word-break:keep-all"><div>(ㄱ) 백이십오억 삼천십만 구천팔백오십</div><div>(ㄴ) 124000을 10000배 한 수</div><div>(ㄷ) 127□□325670</div><div>(ㄹ) 1000000000 + 35000000 + 920000 + 5000</div></div>`,
    answer: "(ㄷ), (ㄱ), (ㄴ), (ㄹ)",
    solution: steps(
      "(ㄱ)은 12530109850으로 11자리입니다. (ㄷ)도 11자리이고 127억대로, 125억대인 (ㄱ)보다 큽니다.",
      "(ㄴ)은 124000 × 10000 = 1240000000으로 10자리입니다.",
      "(ㄹ)은 1000000000 + 35000000 + 920000 + 5000 = 1035925000으로 10자리입니다.",
      "10자리 수끼리는 1240000000 > 1035925000이므로 큰 수부터 (ㄷ), (ㄱ), (ㄴ), (ㄹ)입니다."
    )
  });

  // 예제 2-3: 만의 자리와 천의 자리를 고정한 7자리 수의 개수.
  put("t2-4", {
    prompt: P("1932000보다 크고 2000000보다 작은 자연수 중에서 만의 자리 수가 7이고 천의 자리 수가 5인 7자리 수는 모두 몇 개인가?"),
    answer: "1000개",
    solution: steps(
      "조건에 맞는 수는 1975000부터 1975999까지입니다.",
      "일의 자리부터 백의 자리까지 세 자리에 0부터 9까지 숫자를 각각 넣을 수 있습니다.",
      "10 × 10 × 10 = 1000(개)입니다."
    )
  });

  // 예제 2-4는 실력 교재의 같은 원문을 그대로 가져온다.
  copyShared("t2-5", "4-1s-u1-e2-example-2-4");

  // 인쇄 7쪽 Mission 1: 부등식을 만족하는 모든 숫자를 쓴다.
  put("t2-6", {
    prompt: P("0부터 9까지 숫자 중에서 □ 안에 들어갈 수 있는 수를 모두 써라.") +
      `<div style="margin:8px auto 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">739165840 &gt; 73916□910</div>`,
    answer: "0, 1, 2, 3, 4",
    solution: steps(
      "두 수의 앞 다섯 자리는 73916으로 같습니다.",
      "여섯째 자리에서 □에 0, 1, 2, 3, 4를 넣으면 왼쪽 수가 큽니다.",
      "□가 5이면 뒤의 840이 910보다 작고, 6 이상이면 여섯째 자리에서 오른쪽 수가 커집니다.",
      "따라서 들어갈 수 있는 수는 0, 1, 2, 3, 4입니다."
    )
  });

  // Mission 2는 네 개의 가려진 수를 원문 기호 ㉠~㉣로 비교한다.
  put("t2-7", {
    prompt: P("다음 보기의 큰 수들에서 어떤 숫자들은 ■로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 써라.") + compareList,
    answer: "㉡, ㉢, ㉣, ㉠",
    solution: steps(
      "㉡은 10자리 수이고, 나머지 세 수는 11자리 수이므로 ㉡이 가장 작습니다.",
      "㉢은 가장 크게 잡아도 79010990000이고, ㉣은 가장 작게 잡아도 79010993004이므로 ㉢ < ㉣입니다.",
      "㉠은 가장 작게 잡아도 79046020060이고, ㉣은 가장 크게 잡아도 79019993994이므로 ㉣ < ㉠입니다.",
      "작은 수부터 ㉡, ㉢, ㉣, ㉠입니다."
    )
  });

  // Mission 3은 실력 교재의 같은 원문을 그대로 가져온다.
  copyShared("t2-8", "4-1s-u1-e2-mission-2");

  // Mission 4: 두 빈칸의 가능한 숫자 조합 수.
  put("t2-9", {
    prompt: P("□와 ○ 안에 알맞게 숫자를 써넣는 방법은 모두 몇 가지인가?") +
      `<div style="margin:8px auto 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">788425463 &gt; 78□619325 &gt; 786518454 &gt; 786518○52</div>`,
    answer: "10가지",
    solution: steps(
      "78□619325가 786518454보다 크려면 □는 6 또는 7입니다.",
      "786518○52가 786518454보다 작으려면 ○는 0, 1, 2, 3, 4입니다.",
      "□와 ○는 각각 2가지, 5가지이므로 2 × 5 = 10(가지)입니다."
    )
  });

  // Mission 5는 실력 교재의 같은 원문을 그대로 가져온다.
  copyShared("t2-10", "4-1s-u1-e2-mission-4");

  // Mission 6은 실력 교재의 같은 원문 표·답·풀이를 그대로 가져온다.
  copyShared("t2-11", "4-1s-u1-e2-mission-6");

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 1단원 세 번째 배치(인쇄 8~9쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
// 300dpi 원본에서 수직선 눈금과 숫자 자릿수를 확인했다. 실력과 같은 4문항은 원문 그림·답·풀이를 그대로 가져온다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const n = value => Math.round(value * 10) / 10;
  const svg = (width, height, body, label, extra = "") => `<svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:${width}px;height:auto;display:block;margin:4px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const copyShared = (suffix, sourceId) => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) {
      throw new Error(`실력 교재의 공통 원문을 찾지 못했습니다: ${sourceId}`);
    }
    put(suffix, {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };

  // 개념탐구 3: 300dpi 원문에서 네 항의 차가 모두 14062임을 확인했다.
  put("t3", {
    prompt: P("다음과 같이 뛰어 세기를 하였을 때 1000번째에 오는 수를 구하여라.") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">27539, 41601, 55663, 69725, ...</div>`,
    answer: "14075477",
    solution: steps(
      "41601 - 27539 = 14062이므로 14062씩 뛰어 센 것입니다.",
      "1000번째 수는 첫째 수에서 999번 뛰어 센 수입니다.",
      "14062 × 999 = 14047938입니다.",
      "27539 + 14047938 = 14075477이므로 1000번째 수는 14075477입니다."
    )
  });

  // 예제 3-1: 실력 교재와 같은 원문이므로 지문·답·풀이를 그대로 가져온다.
  copyShared("t3-2", "4-1s-u1-e3-example-3-1");

  // 예제 3-2: 수직선·눈금·기호·답·풀이를 실력 원문과 같게 둔다.
  copyShared("t3-3", "4-1s-u1-e3-example-3-2");

  // 예제 3-3: 상자에 적힌 수를 300dpi 원문과 한 자리씩 대조했다.
  const sequenceBox = (x, value) =>
    `<rect x="${n(x)}" y="8" width="142" height="34" rx="5" style="fill:#fff;stroke:#666;stroke-width:1px"/>` +
    `<text x="${n(x + 71)}" y="25" text-anchor="middle" dominant-baseline="central" style="font-size:14px;font-family:inherit;fill:#222">${value}</text>`;
  const sequenceArrow = x =>
    `<path d="M${n(x)} 25 H${n(x + 20)}" style="fill:none;stroke:#333;stroke-width:3.2px;stroke-linecap:butt"/>`;
  const sequenceValues = ["10조 2400억", "10조 1200억", "10조", "9조 8800억", "9조 7600억"];
  const sequenceFigure = sequenceValues.map((value, index) =>
    `${sequenceBox(4 + index * 166, value).replace("<rect ", `<rect data-u1c-seq-box="${index}" `)}` +
    (index < sequenceValues.length - 1 ? sequenceArrow(148 + index * 166) : "")
  ).join("");
  put("t3-4", {
    prompt: P("어떤 수에서 아래의 뛰어 세기와 같은 방법으로 4번 뛰어 세어야 하는데 잘못하여 1조 3000억씩 작게 4번 뛰어 세었더니 6조 100억이 되었다. 바르게 뛰어 센 수는 얼마인가?") +
      svg(840, 50, sequenceFigure, "1200억씩 작아지는 수의 순서", ' data-u1c-sequence="example-3-3" data-board-target=""'),
    answer: "10조 7300억",
    solution: steps(
      "아래의 수는 10조 2400억, 10조 1200억, 10조, 9조 8800억, 9조 7600억으로 한 번에 1200억씩 작아집니다.",
      "잘못 센 마지막 수에서 처음 수로 돌아가요: 6조 100억 + 1조 3000억 × 4 = 11조 2100억입니다.",
      "처음 수에서 1200억씩 4번 작아져요: 11조 2100억 - 1200억 × 4 = 10조 7300억입니다."
    )
  });

  // 예제 3-4: 1~8을 한 번씩 쓴 가장 큰 수는 87654321이다.
  put("t3-5", {
    prompt: P("1부터 8까지 숫자를 한 번씩 모두 사용하여 가장 큰 8자리 자연수를 만들어 12만씩 커지게 몇 번 뛰어 세었더니 1억보다 큰 수가 되었다. 적어도 몇 번 뛰어 세어야 하는가?"),
    answer: "103번",
    solution: steps(
      "1부터 8까지 한 번씩 써서 만든 가장 큰 8자리 수는 87654321입니다.",
      "1억보다 커지려면 100000000 - 87654321 = 12345679보다 크게 더해야 합니다.",
      "12만씩 102번 더하면 99894321로 1억보다 작고, 103번 더하면 100014321로 1억보다 큽니다.",
      "따라서 적어도 103번 뛰어 세어야 합니다."
    )
  });

  // Mission 1: 수직선·눈금·기호·답·풀이를 실력 원문과 같게 둔다.
  copyShared("t3-6", "4-1s-u1-e3-mission-1");

  // Mission 2: 실력 교재의 같은 원문에서 그대로 가져온다.
  copyShared("t3-7", "4-1s-u1-e3-mission-4");

  // Mission 3: 잘못 크게 뛴 수에서 처음 수를 되짚고, 올바른 간격으로 다시 센다.
  put("t3-8", {
    prompt: P("어떤 수에서 130만씩 큰 수로 3번 뛰어 세어야 하는데 잘못하여 1300만씩 큰 수로 3번 뛰어 세었더니 4억 8950만이 되었다. 바르게 뛰어 셀 수는 얼마인가?"),
    answer: "4억 5440만",
    solution: steps(
      "잘못 센 마지막 수에서 처음 수를 구해요: 4억 8950만 - 1300만 × 3 = 4억 5050만입니다.",
      "처음 수에서 130만씩 3번 뛰어 세어요: 4억 5050만 + 130만 × 3 = 4억 5440만입니다."
    )
  });

  // Mission 4: 7조의 앞뒤에 놓이는 수를 비교한다.
  put("t3-9", {
    prompt: P("6조 8000억에서 300억씩 뛰어 셀 때 7조에 가장 가까운 수를 구하여라."),
    answer: "7조 100억",
    solution: steps(
      "6조 8000억에서 300억씩 6번 뛰면 6조 9800억입니다. 7조와의 차는 200억입니다.",
      "7번 뛰면 7조 100억입니다. 7조와의 차는 100억입니다.",
      "100억이 200억보다 작으므로 7조에 가장 가까운 수는 7조 100억입니다."
    )
  });

  // Mission 5: 두 끝 수 사이의 항만 세고 양 끝은 세지 않는다.
  put("t3-10", {
    prompt: P("다음과 같이 뛰어 세기를 할 때, 4072733과 4579733 사이에 들어갈 수는 모두 몇 개인가?") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">4072733, 4079233, 4085733, ...</div>`,
    answer: "77개",
    solution: steps(
      "4079233 - 4072733 = 6500이므로 6500씩 뛰어 센 것입니다.",
      "4579733 - 4072733 = 507000이고, 507000 ÷ 6500 = 78이므로 두 끝 수 사이에는 78칸의 간격이 있습니다.",
      "양 끝 수는 세지 않으므로 사이에 들어가는 수는 78 - 1 = 77(개)입니다."
    )
  });

  // Mission 6: 네 항의 차가 모두 123505인 등차 규칙을 확인했다.
  put("t3-11", {
    prompt: P("다음과 같은 규칙으로 뛰어 세기를 하였을 때 2000번째에 오는 수를 구하여라.") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">542750, 666255, 789760, 913265, ...</div>`,
    answer: "247429245",
    solution: steps(
      "666255 - 542750 = 123505이므로 123505씩 뛰어 센 것입니다.",
      "2000번째 수는 첫째 수에서 1999번 뛰어 센 수입니다.",
      "542750 + 123505 × 1999 = 247429245입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 1단원 네 번째 배치(인쇄 10~11쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
// PDF 인쇄 10~11쪽을 300dpi로 대조했다. 큰 수는 원문에서 자릿수를 세고 독립 계산으로 검산했다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const copyShared = (suffix, sourceId) => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) {
      throw new Error(`실력 교재의 공통 원문을 찾지 못했습니다: ${sourceId}`);
    }
    put(suffix, {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };

  // 개념탐구 4: 1000억 원은 1000원 지폐 1억 장(9자리), 1000장씩 10만 묶음이다.
  put("t4", {
    prompt: `<div style="border:1px solid #555;padding:8px 10px;max-width:780px;margin:4px auto"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777;padding-bottom:5px;margin-bottom:7px"><b>개념탐구 4</b><b>큰 수의 활용</b></div>${P("1000원 짜리 지폐 1000장의 두께는 11cm이다. 1000원 짜리 지폐만으로 1000억 원을 쌓는다면 두께는 몇 km가 되겠는가?")}</div>`,
    answer: "11km",
    solution: steps(
      "1000억 원을 1000원짜리 지폐로 바꾸면 100000000장입니다.",
      "1000장씩 묶으면 100000000 ÷ 1000 = 100000(묶음)입니다.",
      "100000묶음의 두께는 100000 × 11cm = 1100000cm입니다.",
      "1100000cm = 11000m = 11km이므로 두께는 11km입니다."
    )
  });

  // 예제 4-1: 지문·답·풀이가 실력 원문과 같아 그대로 가져온다.
  copyShared("t4-2", "4-1s-u1-e4-example-4-1");

  // 예제 4-2: 100~999에서 180개, 1000~9999에서 2700개, 10000에서 4개.
  put("t4-3", {
    prompt: P("100부터 10000까지 자연수를 모두 쓰려면 숫자 0는 몇 번 써야 하는가?"),
    answer: "2884번",
    solution: steps(
      "100부터 999까지는 십의 자리와 일의 자리에서 0이 각각 90번씩 나와 모두 180번입니다.",
      "1000부터 9999까지는 뒤의 세 자리에서 0이 각각 900번씩 나와 모두 2700번입니다.",
      "10000에는 0이 4개 있습니다.",
      "180 + 2700 + 4 = 2884이므로 0은 2884번 쓰입니다."
    )
  });

  // 예제 4-3: 357자리를 자릿수별로 나누어 끝에 놓이는 자연수를 구한다.
  put("t4-4", {
    prompt: P("다음은 1부터 자연수를 차례로 계속하여 붙여 써서 357자리 수를 만든 것이다. 이때, 마지막 세 자리 수 □□□는 얼마인가?") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">12345678910111213 ... □□□</div>`,
    answer: "155",
    solution: steps(
      "1부터 9까지는 9자리이고, 10부터 99까지는 180자리이므로 99까지 모두 189자리입니다.",
      "357 − 189 = 168이므로 100부터는 세 자리 수를 168자리만큼 씁니다.",
      "168 ÷ 3 = 56이므로 100부터 56개를 씁니다.",
      "100은 첫째 수이므로 56번째 수는 100 + 55 = 155입니다. 따라서 마지막 세 자리 수는 155입니다."
    )
  });

  // 예제 4-4: 표·가림 모양·답·풀이가 실력 원문과 같다.
  copyShared("t4-5", "4-1s-u1-e4-example-4-4");

  // Mission 1: 365792040000m는 12자리, 365794040km는 9자리임을 원문 확대면에서 확인했다.
  put("t4-6", {
    prompt: P("어느 리본 공장에서 어제까지 만든 리본의 길이는 365792040000m이다. 오늘 한 시간을 더 만들었더니 리본의 길이가 365794040km가 되었다. 앞으로 5시간을 더 만든다면 리본의 길이는 몇 km가 되겠는가?"),
    answer: "365804040km",
    solution: steps(
      "365792040000m = 365792040km입니다.",
      "한 시간 동안 늘어난 길이는 365794040 − 365792040 = 2000km입니다.",
      "앞으로 5시간 동안 늘어나는 길이는 2000 × 5 = 10000km입니다.",
      "365794040 + 10000 = 365804040이므로 리본의 길이는 365804040km입니다."
    )
  });

  // Mission 2: 1~95를 직접 세어 숫자 1은 20번, 9는 15번 나타남을 확인했다.
  put("t4-7", {
    prompt: P("다음은 1에서 95까지 수를 차례로 늘어놓은 것이다. 숫자 1은 숫자 9보다 몇 번 더 사용되었는가?") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">123456789101112 ... 9495</div>`,
    answer: "5번",
    solution: steps(
      "1부터 95까지 쓴 수에서 숫자 1은 모두 20번, 숫자 9는 모두 15번 나옵니다.",
      "20 − 15 = 5이므로 숫자 1은 숫자 9보다 5번 더 사용되었습니다."
    )
  });

  // Mission 3: 지문·답·풀이가 실력 원문과 같아 그대로 가져온다.
  copyShared("t4-8", "4-1s-u1-e4-mission-3");

  // Mission 4: 실력 원문의 같은 동전 쌓기 문제를 그대로 가져온다.
  copyShared("t4-9", "4-1s-u1-e4-exploration");

  // Mission 5: 지문·답·풀이가 실력 원문과 같아 그대로 가져온다.
  copyShared("t4-10", "4-1s-u1-e4-mission-2");

  // Mission 6: 여섯 금액 합은 22999000원. 큰 단위부터 바꾸는 최소 장수는 50장.
  const cashItems = [
    "오만 원짜리 69장", "만 원짜리 529장",
    "오천 원짜리 380장", "천 원짜리 6473장",
    "오백 원짜리 800개", "백 원짜리 54860개"
  ];
  const cashTable = `<div data-u1d-mission6-list="" style="border:1px solid #555;padding:7px 10px;max-width:760px;margin:8px auto 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 18px;line-height:1.65">${cashItems.map(item => `<div style="min-width:0;word-break:keep-all"><span aria-hidden="true" style="display:inline-block;width:.55em;height:.55em;background:#222;margin:0 .45em .05em 0"></span>${item}</div>`).join("")}</div>`;
  put("t4-11", {
    prompt: P("H마트의 하루 매출이 다음과 같았다. 이 돈을 모두 100만 원짜리 수표와 5만 원, 만 원, 오천 원, 천 원짜리 지폐로 바꾸려고 한다. 수표와 지폐의 개수를 가능한 적게 하려고 할 때, 수표와 지폐는 모두 몇 장이 되겠는가?") + cashTable,
    answer: "50장",
    solution: steps(
      "표의 여섯 금액을 더하면 22999000원입니다.",
      "100만 원짜리 수표 22장은 22000000원이고 999000원이 남습니다.",
      "남은 돈은 5만 원짜리 19장, 만 원짜리 4장, 오천 원짜리 1장, 천 원짜리 4장으로 바꿉니다.",
      "22 + 19 + 4 + 1 + 4 = 50이므로 모두 50장입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 1단원 다섯 번째 배치(인쇄 12~13쪽): 교재 원문·답을 고정한다.
// 같은 원문은 실력 교재의 지문·답·풀이를 그대로 가져온다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const copyShared = (suffix, sourceId) => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) {
      throw new Error(`실력 교재의 공통 원문을 찾지 못했습니다: ${sourceId}`);
    }
    put(suffix, {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };
  const conditionBox = lines =>
    `<div style="max-width:620px;margin:8px auto 0;padding:6px 12px;border:1px solid #555;line-height:1.65">${lines.map(line => `<div>${line}</div>`).join("")}</div>`;
  const squareList = lines =>
    `<div style="max-width:620px;margin:8px auto 0;padding:6px 12px;border:1px solid #555;line-height:1.65">${lines.map(line => `<div style="display:flex;align-items:flex-start;gap:7px"><span aria-hidden="true" style="display:inline-block;flex:none;width:7px;height:7px;margin-top:.62em;background:#222"></span><span>${line}</span></div>`).join("")}</div>`;
  const svg = (width, height, body, label, extra = "") =>
    `<svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:${width}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;

  // 개념탐구 5: 원문 머리와 지문을 유지한다. 동일 문항의 실력 원문 풀이를 가져온다.
  const exploration = shared["4-1s-u1-e5-exploration"];
  if (!exploration || !exploration.prompt || exploration.answer === undefined || !exploration.solution) {
    throw new Error("실력 교재의 개념탐구 5 원문을 찾지 못했습니다.");
  }
  put("t5", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 5</b><b style="padding:4px 7px">조건에 맞는 수 찾기</b></div><div style="padding:8px 10px">${exploration.prompt.replace(/^<p[^>]*>|<\/p>$/g, "")}</div></div>`,
    answer: exploration.answer,
    solution: exploration.solution,
    ...(exploration.answerVisual ? { answerVisual: exploration.answerVisual } : {})
  });

  // 예제 5-1: 실력 교재와 같은 경계 수·자리 조건·답·풀이를 그대로 가져온다.
  copyShared("t5-2", "4-1s-u1-e5-example-5-3");

  // 예제 5-2: 실력 교재와 같은 자리 바꾸기 문항·답·풀이를 그대로 가져온다.
  copyShared("t5-3", "4-1s-u1-e5-example-5-4");

  // 예제 5-3: 실력 교재와 같은 조건 수 세기 문항·답·풀이를 그대로 가져온다.
  copyShared("t5-4", "4-1s-u1-e5-example-5-2");

  // 예제 5-4: 여섯 자리 수의 반복 기호와 조건 상자를 원문 모양대로 둔다.
  put("t5-5", {
    prompt: P("다음을 만족하는 여섯 자리 수 ㉠㉠㉡㉢㉠㉣을 모두 구할 때, 가능한 세 자리 수 ㉠㉢㉣을 모두 구하여라.") +
      conditionBox([
        "(1) 숫자 0은 없고 같은 기호는 같은 수이다.",
        "(2) 각 자리 수의 합은 15이다.",
        "(3) ㉡은 ㉢에 2를 더한 수와 같다.",
        "(4) ㉣이 가장 큰 수이다."
      ]),
    answer: "126, 215",
    solution: steps(
      "㉠을 a, ㉡을 b, ㉢을 c, ㉣을 d라 하면 세 번 나오는 ㉠까지 포함한 자리 수의 합은 3a + b + c + d = 15입니다.",
      "㉡은 ㉢보다 2 크므로 b = c + 2입니다. ㉣은 가장 큰 숫자입니다.",
      "㉠=1, ㉡=4, ㉢=2, ㉣=6이면 여섯 자리 수는 142616이고 구하는 세 자리 수는 126입니다.",
      "㉠=2, ㉡=3, ㉢=1, ㉣=5이면 여섯 자리 수는 231522이고 구하는 세 자리 수는 215입니다.",
      "따라서 가능한 세 자리 수는 126, 215입니다."
    )
  });

  // Mission 1: 두 기호의 자릿값 비와 전체 자리 수의 합으로 숫자를 구한다.
  put("t5-6", {
    prompt: P("다음은 9자리의 수 80㉠324㉡70에 대한 설명이다. ㉠, ㉡에 알맞은 수를 각각 구하여라.") +
      conditionBox([
        "(1) ㉠이 나타내는 값은 ㉡이 나타내는 값의 10000배이다.",
        "(2) 각 자리 수의 합은 30이다."
      ]),
    answer: "㉠=3, ㉡=3",
    solution: steps(
      "㉠은 백만의 자리, ㉡은 백의 자리 숫자입니다.",
      "㉠이 나타내는 값은 ㉡이 나타내는 값의 10000배이므로 두 숫자는 같습니다.",
      "나머지 자리 숫자의 합은 8 + 0 + 3 + 2 + 4 + 7 + 0 = 24입니다.",
      "두 숫자를 x라 하면 24 + 2x = 30이므로 x = 3입니다. 따라서 ㉠=3, ㉡=3입니다."
    )
  });

  // Mission 2: 원문의 빈 네모를 SVG로 보존한다. 거꾸로 쓴 수와의 합에서 자리 수 합을 비교한다.
  const mission2Number = svg(370, 54,
    `<text x="104" y="40" text-anchor="middle" dominant-baseline="central" style="font-size:32px;font-family:inherit;fill:#222">84</text>` +
    `<rect x="145" y="7" width="32" height="40" style="fill:#fff;stroke:#222;stroke-width:1.2px" data-u1e-slot="blank"/>` +
    `<text x="222" y="40" text-anchor="middle" dominant-baseline="central" style="font-size:32px;font-family:inherit;fill:#222">37516</text>`,
    "여덟 자리 수 84 빈칸 37516",
    ' data-u1e-mission2-number="84□37516"');
  put("t5-7", {
    prompt: P("다음 여덟 자리의 수와 이 수를 거꾸로 써서 만든 수를 더한 값의 각 자리 수의 합을 구하려고 한다. □가 어떤 숫자일 때 이 합이 가장 커지겠는가?") + mission2Number,
    answer: "3",
    solution: steps(
      "84□37516을 거꾸로 쓰면 61573□48입니다.",
      "□에 0부터 9까지 넣었을 때 두 수의 합에서 각 자리 수의 합은 차례로 32, 34, 36, 38, 31, 24, 26, 28, 30, 32입니다.",
      "가장 큰 합은 □=3일 때 38입니다.",
      "84□37516 + 61573□48 = 84337516 + 61573348 = 145910864이고, 1+4+5+9+1+0+8+6+4=38입니다."
    )
  });

  // Mission 3: 실력 교재와 같은 10자리 회문 조건 문항·답·풀이를 그대로 가져온다.
  copyShared("t5-8", "4-1s-u1-e5-mission-5");

  // Mission 4: 10자리 수의 자리 조건을 원문 순서와 네모 상자로 유지한다.
  put("t5-9", {
    prompt: P("다음 조건을 만족하는 수 중에서 가장 작은 수를 구하여라.") +
      conditionBox([
        "㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.",
        "㉡ 천만의 자리 수는 4, 만의 자리 수는 7이다.",
        "㉢ 천의 자리 수와 십의 자리 수의 합은 9이다.",
        "㉣ 억의 자리 수는 백의 자리 수의 4배이다."
      ]),
    answer: "1840573269",
    solution: steps(
      "서로 다른 10개의 숫자를 쓰므로 0부터 9까지를 한 번씩 씁니다.",
      "억의 자리와 백의 자리 숫자의 관계 및 천만의 자리 4를 함께 보면 억의 자리는 8, 백의 자리는 2입니다.",
      "십억의 자리에는 0을 쓸 수 없으므로 가장 작은 숫자 1을 둡니다. 만의 자리는 7, 천만의 자리는 4입니다.",
      "남은 숫자를 가장 작은 수가 되도록 앞자리부터 놓되, 천의 자리와 십의 자리의 합이 9가 되게 하면 천은 3, 십은 6, 일은 9입니다.",
      "따라서 가장 작은 수는 1840573269입니다."
    )
  });

  // Mission 5: 원문의 합은 ㉡+㉣+㉥이며, 서로 다른 여섯 숫자 중 최댓값을 구한다.
  put("t5-10", {
    prompt: P("여섯 자리 자연수 ㉠㉡㉢㉣㉤㉥은 각 자리 수가 모두 다르고 ㉡+㉣+㉥=22이다. 이러한 여섯 자리 수 중 가장 큰 수를 구하여라."),
    answer: "895746",
    solution: steps(
      "㉠을 9로 하면 ㉡, ㉣, ㉥은 서로 다른 숫자 중 가장 크게 골라도 8+7+6=21이어서 22가 될 수 없습니다.",
      "따라서 ㉠은 가장 크게 8로 둡니다. ㉡은 9로 둘 수 있고, ㉣+㉥=13이 됩니다.",
      "㉣과 ㉥은 서로 달라야 하므로 가장 큰 ㉣은 7, ㉥은 6입니다.",
      "남은 가장 큰 숫자를 ㉢, ㉤에 차례로 놓으면 5, 4입니다.",
      "따라서 가장 큰 수는 895746입니다."
    )
  });

  // Mission 6: 15자리 수의 원문 조건과 검산한 여섯 번째 수를 바탕으로 최댓값을 구한다.
  put("t5-11", {
    prompt: P("다음 조건을 모두 만족하는 15자리 자연수 중에서 가장 큰 수를 구하여라.") +
      squareList([
        "십억의 자리 수는 십만의 자리 수의 2배이다.",
        "54조 306억 384만에서 40억 8000만씩 커지도록 6번 뛰어 센 수와 백억의 자리, 천만의 자리, 만의 자리 수가 같다.",
        "1이 4개 있다."
      ]),
    answer: "999958989441111",
    solution: steps(
      "54조 306억 384만은 54030603840000이고, 40억 8000만씩 6번 뛰어 센 수는 54055083840000입니다.",
      "그 수의 백억, 천만, 만의 자리 숫자는 각각 5, 8, 4입니다.",
      "가장 큰 수를 만들려면 십만의 자리 숫자를 4로 두고, 십억의 자리 숫자는 그 2배인 8로 둡니다.",
      "나머지 앞자리에는 가능한 한 9를 놓고, 1 네 개는 가장 오른쪽 네 자리에 놓습니다.",
      "따라서 가장 큰 15자리 자연수는 999958989441111입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 4-1 심화 1단원 여섯 번째 배치(인쇄 14~15쪽): 교재 원문·답을 고정한다.
// 실력 교재와 같은 문항은 같은 원문 그림·답·풀이를 가져오고, 심화 교재와 문구가 다르면 심화 지문을 보존한다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const copyShared = (suffix, sourceId, promptText) => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) {
      throw new Error(`실력 교재의 공통 원문을 찾지 못했습니다: ${sourceId}`);
    }
    const prompt = promptText === undefined
      ? item.prompt
      : item.prompt.replace(/(<p[^>]*>)[\s\S]*?(<\/p>)/, (match, open, close) => `${open}${promptText}${close}`);
    put(suffix, {
      prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };
  const cardRow = (values, set, label, blankIndex = -1) => {
    const cardW = 32, cardH = 38, gap = 5, pad = 5;
    const width = pad * 2 + values.length * cardW + (values.length - 1) * gap;
    const cards = values.map((value, index) => {
      const x = pad + index * (cardW + gap), y = 3;
      const slot = index === blankIndex ? ' data-u1f-slot="blank"' : '';
      const valueAttr = value ? ` data-u1f-card-value="${value}"` : '';
      return `<g data-u1f-card-index="${index}"${valueAttr}${slot}><rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" style="fill:#fff;stroke:#222;stroke-width:1.1px"/>${value ? `<text x="${x + cardW / 2}" y="${y + cardH / 2}" text-anchor="middle" dominant-baseline="central" style="font-size:24px;font-family:inherit;fill:#222">${value}</text>` : ''}</g>`;
    }).join("");
    const alt = values.map((value, index) => index === blankIndex ? "빈 카드" : value).join(", ");
    return `<svg viewBox="0 0 ${width} 44" style="width:100%;max-width:${Math.min(width, 520)}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}: ${alt}" data-u1f-card-row="${set}">${cards}</svg>`;
  };

  // 개념탐구 6: 서로 다른 네 카드의 숫자를 각각 두 번씩 사용한다.
  put("t6", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 6</b><b style="padding:4px 7px">수 카드로 수 만들기</b></div><div style="padding:8px 10px">서로 다른 4장의 수 카드${cardRow(["4", "8", "?", "1"], "concept6", "네 수 카드")}을 두 번씩 사용하여 8자리 자연수를 만들려고 한다. 만들 수 있는 수 중 두 번째로 큰 수와 가장 작은 수의 차가 77217453일 때, ?에 알맞은 수를 구하여라.</div></div>`,
    answer: "6",
    solution: steps(
      "수 카드의 숫자를 각각 두 번씩 쓰면 8자리 수가 됩니다.",
      "?에 6을 넣으면 가장 큰 수는 88664411, 두 번째로 큰 수는 88664141입니다.",
      "가장 작은 수는 11446688입니다.",
      "88664141 − 11446688 = 77217453이므로 ?에 알맞은 수는 6입니다."
    )
  });

  // 예제 6-1: 0~9를 한 번씩 써서 50억에서 두 번째로 가까운 수를 찾는다.
  put("t6-2", {
    prompt: P("수 카드") + cardRow(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "example61", "0부터 9까지 수 카드") + P("를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 50억에 두 번째로 가까운 수를 구하여라."),
    answer: "4987653210",
    solution: steps(
      "50억보다 큰 수 중 가장 가까운 수는 5012346789입니다. 차는 12346789입니다.",
      "50억보다 작은 수 중 가장 가까운 수는 4987653210입니다. 차는 12346790입니다.",
      "다음으로 가까운 큰 수는 5012346798이고 차는 12346798입니다.",
      "따라서 두 번째로 가까운 수는 4987653210입니다."
    )
  });

  // 예제 6-2: 찢긴 조각 그림·답·풀이는 실력 원문을 쓰되 지문은 심화 교재 글자를 따른다.
  copyShared("t6-3", "4-1s-u1-e6-exploration", "어떤 큰 수가 쓰여 있는 종이가 다음과 같이 찢겨 있다. 이 찢긴 조각들을 이용하여 만들 수 있는 9자리 자연수 중에서 세 번째로 큰 수는 무엇인가?");

  // 예제 6-3: 일곱 카드의 모든 순열에서 셋째 큰 수와 셋째 작은 수를 비교한다.
  put("t6-4", {
    prompt: P("다음 수 카드를 한 번씩 사용하여 일곱 자리 자연수를 만들 때 만들 수 있는 세 번째로 큰 수와 세 번째로 작은 수의 차는 얼마인가?") +
      cardRow(["3", "8", "6", "0", "2", "5", "9"], "example63", "예제 6-3 수 카드"),
    answer: "7829361",
    solution: steps(
      "큰 수부터 세 개는 9865320, 9865302, 9865230입니다.",
      "따라서 세 번째로 큰 수는 9865230입니다.",
      "작은 수부터 세 개는 2035689, 2035698, 2035869입니다. 첫 자리에 0은 올 수 없습니다.",
      "따라서 세 번째로 작은 수는 2035869입니다.",
      "9865230 − 2035869 = 7829361입니다."
    )
  });

  // 예제 6-4: 180° 회전 뒤 90000을 만드는 수를 찾아 원래 수에 더한다.
  put("t6-5", {
    prompt: P("다음 수 카드 중 5장을 골라 이어 붙여 두 번째로 작은 다섯 자리 자연수를 만들었다. 이 수에 어떤 수를 더해야 할 것을 잘못하여 만든 다섯 자리 수를 시계 반대 방향으로 180°만큼 돌려서 생긴 수에 어떤 수를 더했더니 90000이 되었다. 바르게 계산한 값을 구하여라.") +
      cardRow(["1", "9", "5", "0", "8", "2", "6"], "example64", "예제 6-4 수 카드"),
    answer: "15057",
    solution: steps(
      "카드 5장을 골라 만들 수 있는 가장 작은 수는 10256이고, 두 번째로 작은 수는 10258입니다.",
      "10258을 시계 반대 방향으로 180° 돌려 만든 수는 85201입니다.",
      "85201에 더해 90000이 되는 수는 90000 − 85201 = 4799입니다.",
      "바르게 계산하면 10258 + 4799 = 15057입니다."
    )
  });

  // Mission 1: 9876534102보다 큰 열 자리 수의 개수를 센다.
  put("t6-6", {
    prompt: P("수 카드") + cardRow(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "mission1", "0부터 9까지 수 카드") + P("를 모두 한 번씩 사용하여 만들 수 있는 10자리 자연수들 중에서 9876534102보다 큰 수는 모두 몇 개인가?"),
    answer: "27개",
    solution: steps(
      "98765까지 같게 놓고 여섯째 자리에서 4를 놓으면 987654로 시작합니다. 뒤의 네 숫자는 0, 1, 2, 3을 배열하므로 4! = 24개입니다.",
      "987653까지 같게 놓으면 남은 숫자는 0, 1, 2, 4이고 기준의 뒷부분은 4102입니다.",
      "남은 네 숫자의 배열 중 4102보다 큰 것은 4120, 4201, 4210의 3개입니다.",
      "24 + 3 = 27이므로 모두 27개입니다."
    )
  });

  // Mission 2: 심화 교재는 ‘숫자’ 대신 ‘수’를 쓴다. 답·풀이는 같은 실력 원문에서 가져온다.
  copyShared("t6-7", "4-1s-u1-e6-example-6-2", "0부터 5까지 수를 각각 두 번까지 사용하여 만들 수 있는 10자리 자연수 중에서 세 번째로 큰 수와 세 번째로 작은 수의 차를 구하여라.");

  // Mission 3: 실력 교재와 같은 카드·자리 조건·답·풀이를 그대로 가져온다.
  copyShared("t6-8", "4-1s-u1-e6-mission-4");

  // Mission 4: 빈 카드 숫자를 포함한 가장 큰 수와 가장 작은 수의 합을 맞춘다.
  put("t6-9", {
    prompt: P("다음과 같은 0이 아닌 서로 다른 숫자가 쓰여 있는 5장의 수 카드를 모두 한 번씩 사용하여 만들 수 있는 가장 큰 다섯 자리 자연수와 가장 작은 다섯 자리 자연수의 합은 111110이다. 숫자가 쓰여 있지 않은 카드의 수를 구하여라.") +
      cardRow(["4", "8", "5", "", "6"], "mission4", "Mission 4 수 카드", 3),
    answer: "2",
    solution: steps(
      "숫자가 쓰이지 않은 카드를 2로 두면 카드의 숫자는 2, 4, 5, 6, 8입니다.",
      "가장 큰 수는 86542이고 가장 작은 수는 24568입니다.",
      "86542 + 24568 = 111110입니다.",
      "가능한 빈 카드 숫자를 1, 2, 3, 7, 9로 각각 확인하면 이 합이 되는 숫자는 2뿐입니다."
    )
  });

  // Mission 5: ㉠과 나머지 다섯 숫자를 한 번씩 쓴 수의 최댓값·최솟값을 비교한다.
  put("t6-10", {
    prompt: P("서로 다른 숫자가 적힌 6장의 수 카드가 있다. 이 수 카드를 한 번씩만 사용하여 만들 수 있는 6자리 자연수 중에서 가장 큰 수와 가장 작은 수의 합이 95만보다 크고 100만보다 작았다. ㉠에 알맞은 숫자를 모두 구하여라.") +
      cardRow(["㉠", "7", "0", "5", "4", "2"], "mission5", "Mission 5 수 카드"),
    answer: "3, 6",
    solution: steps(
      "㉠은 0, 2, 4, 5, 7과 다른 숫자입니다.",
      "㉠=3이면 가장 작은 수는 203457, 가장 큰 수는 754320이고 합은 957777입니다.",
      "㉠=6이면 가장 작은 수는 204567, 가장 큰 수는 765420이고 합은 969987입니다.",
      "다른 가능한 숫자는 합이 950000보다 작거나 1000000보다 크므로 ㉠은 3 또는 6입니다."
    )
  });

  // Mission 6: 실력 교재와 같은 원문·답·풀이를 그대로 가져온다.
  copyShared("t6-11", "4-1s-u1-e6-mission-6");

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
