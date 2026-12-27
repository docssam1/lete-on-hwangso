
try {
// 2026-11-30: 실력 교재 검수 대기 유형 중 원문이 판독되지 않는 항목을 읽을 수 있는 조건으로 다시 만든 3문항(묶음 b).
// 형식은 실력 3문항과 같고, 항목에 sourceReconstructed: true와 sourceReconstructionNote(무엇을 어떻게 재구성했는지)를 둔다 — 세 문항 모두 원문 그대로가 아니다(sourceExact false).
// 그림은 scratchpad reconwork-b/build.py가 만든 인라인 SVG, 답은 reconwork-b/verify.py로 독립 계산.
(function (root) {
  "use strict";
  const POOLS = {
 "4-1s-u6-e2-example-2-2": {
  "key": "silryeokRecon41sU6E2Example22",
  "resultContract": "multi-part",
  "answerVisualRequired": false,
  "sourceReconstructed": true,
  "sourceReconstructionNote": "원본 스캔에서 ㉠, ㉡이 놓인 칸이 얼룩에 가려 보이지 않았습니다. 남은 수와 규칙(아래로 10000씩, 오른쪽으로 999씩 커짐)은 원문 그대로 두고, ㉠을 얼룩에 가려진 3행 2열, ㉡을 6행 4열에 놓아 재구성했습니다.",
  "pool": [
   {
    "prompt": "<p>수 배열표가 찢어지고 얼룩이 묻어서 일부만 남았습니다. 규칙을 찾아 ㉠, ㉡에 알맞은 수를 각각 구하세요.</p><svg viewBox=\"0 0 334 202\" style=\"width:100%;max-width:334px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"찢어지고 얼룩이 묻은 7행 5열 수 배열표. 남은 수: 1행 1열 44999, 1행 2열 45998, 1행 3열 46997, 1행 4열 47996, 4행 3열 76997, 5행 1열 84999, 5행 3열 86997, 5행 5열 88995, 6행 1열 94999, 6행 3열 96997, 6행 5열 98995, 7행 1열 104999, 7행 3열 106997, 7행 4열 107996. ㉠, ㉡은 얼룩 사이의 두 칸\"><g style=\"font-family:inherit;fill:#222\"><polygon points=\"12,6.2 17.2,5.5 22.3,7.7 27.5,5.1 32.7,7.2 37.8,6.4 43,5.1 48.2,7 53.3,5 58.5,6.7 63.7,5.1 68.8,5.2 74,6.7 79.2,8.4 84.3,5.3 89.5,5.8 94.7,7.6 99.8,9 105,7.3 110.2,6.5 115.3,9.1 120.5,5 125.7,8.6 130.8,6.1 136,5.4 141.2,5.3 146.3,6.2 151.5,8.4 156.7,5.6 161.8,7.4 167,7.6 172.2,6.4 177.3,7.2 182.5,5.1 187.7,5.1 192.8,5.7 198,7.8 203.2,6.7 208.3,6.2 213.5,7.4 218.7,6.8 223.8,6.1 229,8.3 234.2,7.9 239.3,5.9 244.5,7.3 249.7,7.1 254.8,8.7 260,8 265.2,6.1 270.3,9.1 275.5,5.3 280.7,6.6 285.8,8.1 291,5.5 296.2,7 301.3,5 306.5,7.7 311.7,8.2 316.8,7.3 322,8.7 325.2,10 326.9,16.1 326.4,22.1 326.4,28.2 325.8,34.3 327.5,40.3 328,46.4 325.9,52.5 326.7,58.5 324.1,64.6 326.9,70.7 326.6,76.7 328.2,82.8 327.4,88.9 325.1,94.9 325.5,101 326.7,107.1 323.9,113.1 325.8,119.2 324.5,125.3 324.3,131.3 324.1,137.4 327.2,143.5 324.4,149.5 324.9,155.6 325.5,161.7 327.6,167.7 324.2,173.8 325.8,179.9 326.2,185.9 327.7,192 322,196.4 316.8,196.6 311.7,194 306.5,194.6 301.3,194.4 296.2,196.7 291,197 285.8,193.5 280.7,193.6 275.5,193.8 270.3,193.8 265.2,194.9 260,195.4 254.8,194 249.7,192.8 244.5,194.6 239.3,194.4 234.2,195.3 229,197 223.8,195.8 218.7,195.1 213.5,195.5 208.3,195.8 203.2,193 198,196.8 192.8,196.2 187.7,196.6 182.5,196.3 177.3,194.5 172.2,194.6 167,193.3 161.8,195.6 156.7,193.1 151.5,193.1 146.3,193.7 141.2,193.5 136,194.3 130.8,193 125.7,192.8 120.5,193.5 115.3,193.2 110.2,194.4 105,192.9 99.8,196.6 94.7,195.5 89.5,193.5 84.3,193.9 79.2,194.3 74,194.4 68.8,193.3 63.7,196.5 58.5,197.2 53.3,194.9 48.2,194.9 43,193.2 37.8,193.2 32.7,194.3 27.5,194 22.3,196.4 17.2,193.5 12,192.9 10,192 8.1,185.9 6.4,179.9 8.2,173.8 5.9,167.7 8.1,161.7 10.1,155.6 9.6,149.5 8.9,143.5 6.9,137.4 7.4,131.3 6.5,125.3 9.2,119.2 8.1,113.1 9.2,107.1 7.3,101 6.8,94.9 9.4,88.9 10.1,82.8 9.6,76.7 9.3,70.7 9.4,64.6 9.1,58.5 6.8,52.5 8.1,46.4 7.4,40.3 5.9,34.3 5.9,28.2 7,22.1 6.9,16.1 8.8,10\" style=\"fill:#fff;stroke:#555;stroke-width:1.0px;stroke-linejoin:round\"/><line x1=\"12\" y1=\"10\" x2=\"322\" y2=\"10\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"36\" x2=\"322\" y2=\"36\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"62\" x2=\"322\" y2=\"62\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"88\" x2=\"322\" y2=\"88\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"114\" x2=\"322\" y2=\"114\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"140\" x2=\"322\" y2=\"140\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"166\" x2=\"322\" y2=\"166\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"192\" x2=\"322\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"136\" y1=\"10\" x2=\"136\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"198\" y1=\"10\" x2=\"198\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"260\" y1=\"10\" x2=\"260\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"322\" y1=\"10\" x2=\"322\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><rect x=\"256\" y=\"6\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"132\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"132\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"110\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"110\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"136\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"162\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"162\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"75\" y=\"63\" width=\"60\" height=\"24\" style=\"fill:#fff;stroke:#222;stroke-width:0.9px\"/><text x=\"105\" y=\"75\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">㉠</text><rect x=\"199\" y=\"141\" width=\"60\" height=\"24\" style=\"fill:#fff;stroke:#222;stroke-width:0.9px\"/><text x=\"229\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">㉡</text><text x=\"229\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">107996</text><text x=\"105\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">45998</text><text x=\"43\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">104999</text><text x=\"291\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">88995</text><text x=\"291\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">98995</text><text x=\"167\" y=\"101\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">76997</text><text x=\"43\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">94999</text><text x=\"43\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">44999</text><text x=\"43\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">84999</text><text x=\"229\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">47996</text><text x=\"167\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">106997</text><text x=\"167\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">86997</text><text x=\"167\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">96997</text><text x=\"167\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">46997</text></g></svg>",
    "answer": "㉠ 65998, ㉡ 97996",
    "solution": "<ol><li>1행의 44999, 45998, 46997, 47996에서 오른쪽으로 한 칸 갈 때마다 999씩 커집니다.</li><li>1열의 84999, 94999, 104999에서 아래로 한 칸 갈 때마다 10000씩 커집니다. 3열의 76997, 86997, 96997도 같습니다.</li><li>㉠은 3행 2열이므로 44999에서 아래로 2칸, 오른쪽으로 1칸 간 수입니다. 44999+10000×2+999×1=65998입니다.</li><li>㉡은 6행 4열이므로 44999+10000×5+999×3=97996입니다.</li></ol>"
   },
   {
    "prompt": "<p>수 배열표가 찢어지고 얼룩이 묻어서 일부만 남았습니다. 규칙을 찾아 ㉠, ㉡에 알맞은 수를 각각 구하세요.</p><svg viewBox=\"0 0 334 202\" style=\"width:100%;max-width:334px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"찢어지고 얼룩이 묻은 7행 5열 수 배열표. 남은 수: 1행 1열 12004, 1행 2열 13005, 1행 3열 14006, 1행 4열 15007, 4행 3열 74006, 5행 1열 92004, 5행 3열 94006, 5행 5열 96008, 6행 1열 112004, 6행 3열 114006, 6행 5열 116008, 7행 1열 132004, 7행 3열 134006, 7행 4열 135007. ㉠, ㉡은 얼룩 사이의 두 칸\"><g style=\"font-family:inherit;fill:#222\"><polygon points=\"12,6.2 17.2,5.5 22.3,7.7 27.5,5.1 32.7,7.2 37.8,6.4 43,5.1 48.2,7 53.3,5 58.5,6.7 63.7,5.1 68.8,5.2 74,6.7 79.2,8.4 84.3,5.3 89.5,5.8 94.7,7.6 99.8,9 105,7.3 110.2,6.5 115.3,9.1 120.5,5 125.7,8.6 130.8,6.1 136,5.4 141.2,5.3 146.3,6.2 151.5,8.4 156.7,5.6 161.8,7.4 167,7.6 172.2,6.4 177.3,7.2 182.5,5.1 187.7,5.1 192.8,5.7 198,7.8 203.2,6.7 208.3,6.2 213.5,7.4 218.7,6.8 223.8,6.1 229,8.3 234.2,7.9 239.3,5.9 244.5,7.3 249.7,7.1 254.8,8.7 260,8 265.2,6.1 270.3,9.1 275.5,5.3 280.7,6.6 285.8,8.1 291,5.5 296.2,7 301.3,5 306.5,7.7 311.7,8.2 316.8,7.3 322,8.7 325.2,10 326.9,16.1 326.4,22.1 326.4,28.2 325.8,34.3 327.5,40.3 328,46.4 325.9,52.5 326.7,58.5 324.1,64.6 326.9,70.7 326.6,76.7 328.2,82.8 327.4,88.9 325.1,94.9 325.5,101 326.7,107.1 323.9,113.1 325.8,119.2 324.5,125.3 324.3,131.3 324.1,137.4 327.2,143.5 324.4,149.5 324.9,155.6 325.5,161.7 327.6,167.7 324.2,173.8 325.8,179.9 326.2,185.9 327.7,192 322,196.4 316.8,196.6 311.7,194 306.5,194.6 301.3,194.4 296.2,196.7 291,197 285.8,193.5 280.7,193.6 275.5,193.8 270.3,193.8 265.2,194.9 260,195.4 254.8,194 249.7,192.8 244.5,194.6 239.3,194.4 234.2,195.3 229,197 223.8,195.8 218.7,195.1 213.5,195.5 208.3,195.8 203.2,193 198,196.8 192.8,196.2 187.7,196.6 182.5,196.3 177.3,194.5 172.2,194.6 167,193.3 161.8,195.6 156.7,193.1 151.5,193.1 146.3,193.7 141.2,193.5 136,194.3 130.8,193 125.7,192.8 120.5,193.5 115.3,193.2 110.2,194.4 105,192.9 99.8,196.6 94.7,195.5 89.5,193.5 84.3,193.9 79.2,194.3 74,194.4 68.8,193.3 63.7,196.5 58.5,197.2 53.3,194.9 48.2,194.9 43,193.2 37.8,193.2 32.7,194.3 27.5,194 22.3,196.4 17.2,193.5 12,192.9 10,192 8.1,185.9 6.4,179.9 8.2,173.8 5.9,167.7 8.1,161.7 10.1,155.6 9.6,149.5 8.9,143.5 6.9,137.4 7.4,131.3 6.5,125.3 9.2,119.2 8.1,113.1 9.2,107.1 7.3,101 6.8,94.9 9.4,88.9 10.1,82.8 9.6,76.7 9.3,70.7 9.4,64.6 9.1,58.5 6.8,52.5 8.1,46.4 7.4,40.3 5.9,34.3 5.9,28.2 7,22.1 6.9,16.1 8.8,10\" style=\"fill:#fff;stroke:#555;stroke-width:1.0px;stroke-linejoin:round\"/><line x1=\"12\" y1=\"10\" x2=\"322\" y2=\"10\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"36\" x2=\"322\" y2=\"36\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"62\" x2=\"322\" y2=\"62\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"88\" x2=\"322\" y2=\"88\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"114\" x2=\"322\" y2=\"114\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"140\" x2=\"322\" y2=\"140\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"166\" x2=\"322\" y2=\"166\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"192\" x2=\"322\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"136\" y1=\"10\" x2=\"136\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"198\" y1=\"10\" x2=\"198\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"260\" y1=\"10\" x2=\"260\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"322\" y1=\"10\" x2=\"322\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><rect x=\"256\" y=\"6\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"132\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"132\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"110\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"110\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"136\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"136\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"162\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"261\" y=\"37\" width=\"60\" height=\"24\" style=\"fill:#fff;stroke:#222;stroke-width:0.9px\"/><text x=\"291\" y=\"49\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">㉠</text><rect x=\"75\" y=\"167\" width=\"60\" height=\"24\" style=\"fill:#fff;stroke:#222;stroke-width:0.9px\"/><text x=\"105\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">㉡</text><text x=\"229\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">135007</text><text x=\"105\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">13005</text><text x=\"43\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">132004</text><text x=\"291\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">96008</text><text x=\"291\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">116008</text><text x=\"167\" y=\"101\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">74006</text><text x=\"43\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">112004</text><text x=\"43\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">12004</text><text x=\"43\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">92004</text><text x=\"229\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">15007</text><text x=\"167\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">134006</text><text x=\"167\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">94006</text><text x=\"167\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">114006</text><text x=\"167\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">14006</text></g></svg>",
    "answer": "㉠ 36008, ㉡ 133005",
    "solution": "<ol><li>1행의 12004, 13005, 14006, 15007에서 오른쪽으로 한 칸 갈 때마다 1001씩 커집니다.</li><li>1열의 92004, 112004, 132004에서 아래로 한 칸 갈 때마다 20000씩 커집니다. 3열의 74006, 94006, 114006도 같습니다.</li><li>㉠은 2행 5열이므로 12004에서 아래로 1칸, 오른쪽으로 4칸 간 수입니다. 12004+20000×1+1001×4=36008입니다.</li><li>㉡은 7행 2열이므로 12004+20000×6+1001×1=133005입니다.</li></ol>"
   },
   {
    "prompt": "<p>수 배열표가 찢어지고 얼룩이 묻어서 일부만 남았습니다. 규칙을 찾아 ㉠, ㉡에 알맞은 수를 각각 구하세요.</p><svg viewBox=\"0 0 334 202\" style=\"width:100%;max-width:334px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"찢어지고 얼룩이 묻은 7행 5열 수 배열표. 남은 수: 1행 1열 50990, 1행 2열 52000, 1행 3열 53010, 1행 4열 54020, 4행 3열 83010, 5행 1열 90990, 5행 3열 93010, 5행 5열 95030, 6행 1열 100990, 6행 3열 103010, 6행 5열 105030, 7행 1열 110990, 7행 3열 113010, 7행 4열 114020. ㉠, ㉡은 얼룩 사이의 두 칸\"><g style=\"font-family:inherit;fill:#222\"><polygon points=\"12,6.2 17.2,5.5 22.3,7.7 27.5,5.1 32.7,7.2 37.8,6.4 43,5.1 48.2,7 53.3,5 58.5,6.7 63.7,5.1 68.8,5.2 74,6.7 79.2,8.4 84.3,5.3 89.5,5.8 94.7,7.6 99.8,9 105,7.3 110.2,6.5 115.3,9.1 120.5,5 125.7,8.6 130.8,6.1 136,5.4 141.2,5.3 146.3,6.2 151.5,8.4 156.7,5.6 161.8,7.4 167,7.6 172.2,6.4 177.3,7.2 182.5,5.1 187.7,5.1 192.8,5.7 198,7.8 203.2,6.7 208.3,6.2 213.5,7.4 218.7,6.8 223.8,6.1 229,8.3 234.2,7.9 239.3,5.9 244.5,7.3 249.7,7.1 254.8,8.7 260,8 265.2,6.1 270.3,9.1 275.5,5.3 280.7,6.6 285.8,8.1 291,5.5 296.2,7 301.3,5 306.5,7.7 311.7,8.2 316.8,7.3 322,8.7 325.2,10 326.9,16.1 326.4,22.1 326.4,28.2 325.8,34.3 327.5,40.3 328,46.4 325.9,52.5 326.7,58.5 324.1,64.6 326.9,70.7 326.6,76.7 328.2,82.8 327.4,88.9 325.1,94.9 325.5,101 326.7,107.1 323.9,113.1 325.8,119.2 324.5,125.3 324.3,131.3 324.1,137.4 327.2,143.5 324.4,149.5 324.9,155.6 325.5,161.7 327.6,167.7 324.2,173.8 325.8,179.9 326.2,185.9 327.7,192 322,196.4 316.8,196.6 311.7,194 306.5,194.6 301.3,194.4 296.2,196.7 291,197 285.8,193.5 280.7,193.6 275.5,193.8 270.3,193.8 265.2,194.9 260,195.4 254.8,194 249.7,192.8 244.5,194.6 239.3,194.4 234.2,195.3 229,197 223.8,195.8 218.7,195.1 213.5,195.5 208.3,195.8 203.2,193 198,196.8 192.8,196.2 187.7,196.6 182.5,196.3 177.3,194.5 172.2,194.6 167,193.3 161.8,195.6 156.7,193.1 151.5,193.1 146.3,193.7 141.2,193.5 136,194.3 130.8,193 125.7,192.8 120.5,193.5 115.3,193.2 110.2,194.4 105,192.9 99.8,196.6 94.7,195.5 89.5,193.5 84.3,193.9 79.2,194.3 74,194.4 68.8,193.3 63.7,196.5 58.5,197.2 53.3,194.9 48.2,194.9 43,193.2 37.8,193.2 32.7,194.3 27.5,194 22.3,196.4 17.2,193.5 12,192.9 10,192 8.1,185.9 6.4,179.9 8.2,173.8 5.9,167.7 8.1,161.7 10.1,155.6 9.6,149.5 8.9,143.5 6.9,137.4 7.4,131.3 6.5,125.3 9.2,119.2 8.1,113.1 9.2,107.1 7.3,101 6.8,94.9 9.4,88.9 10.1,82.8 9.6,76.7 9.3,70.7 9.4,64.6 9.1,58.5 6.8,52.5 8.1,46.4 7.4,40.3 5.9,34.3 5.9,28.2 7,22.1 6.9,16.1 8.8,10\" style=\"fill:#fff;stroke:#555;stroke-width:1.0px;stroke-linejoin:round\"/><line x1=\"12\" y1=\"10\" x2=\"322\" y2=\"10\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"36\" x2=\"322\" y2=\"36\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"62\" x2=\"322\" y2=\"62\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"88\" x2=\"322\" y2=\"88\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"114\" x2=\"322\" y2=\"114\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"140\" x2=\"322\" y2=\"140\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"166\" x2=\"322\" y2=\"166\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"192\" x2=\"322\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"12\" y1=\"10\" x2=\"12\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"136\" y1=\"10\" x2=\"136\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"198\" y1=\"10\" x2=\"198\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"260\" y1=\"10\" x2=\"260\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><line x1=\"322\" y1=\"10\" x2=\"322\" y2=\"192\" style=\"stroke:#222;stroke-width:0.9px;stroke-linecap:round\"/><rect x=\"256\" y=\"6\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"132\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"32\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"132\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"58\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"8\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"84\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"110\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"110\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"194\" y=\"136\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"70\" y=\"162\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"256\" y=\"162\" width=\"70\" height=\"34\" rx=\"11\" style=\"fill:#8f8f8f;stroke:none\"/><rect x=\"199\" y=\"63\" width=\"60\" height=\"24\" style=\"fill:#fff;stroke:#222;stroke-width:0.9px\"/><text x=\"229\" y=\"75\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">㉠</text><rect x=\"75\" y=\"141\" width=\"60\" height=\"24\" style=\"fill:#fff;stroke:#222;stroke-width:0.9px\"/><text x=\"105\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:14px\">㉡</text><text x=\"229\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">114020</text><text x=\"105\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">52000</text><text x=\"43\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">110990</text><text x=\"291\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">95030</text><text x=\"291\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">105030</text><text x=\"167\" y=\"101\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">83010</text><text x=\"43\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">100990</text><text x=\"43\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">50990</text><text x=\"43\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">90990</text><text x=\"229\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">54020</text><text x=\"167\" y=\"179\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">113010</text><text x=\"167\" y=\"127\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">93010</text><text x=\"167\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">103010</text><text x=\"167\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:12px\">53010</text></g></svg>",
    "answer": "㉠ 74020, ㉡ 102000",
    "solution": "<ol><li>1행의 50990, 52000, 53010, 54020에서 오른쪽으로 한 칸 갈 때마다 1010씩 커집니다.</li><li>1열의 90990, 100990, 110990에서 아래로 한 칸 갈 때마다 10000씩 커집니다. 3열의 83010, 93010, 103010도 같습니다.</li><li>㉠은 3행 4열이므로 50990에서 아래로 2칸, 오른쪽으로 3칸 간 수입니다. 50990+10000×2+1010×3=74020입니다.</li><li>㉡은 6행 2열이므로 50990+10000×5+1010×1=102000입니다.</li></ol>"
   }
  ]
 }
};
  root.HSE_SILRYEOK_POOLS = Object.assign(root.HSE_SILRYEOK_POOLS || {}, POOLS);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-11-29: 4-1 실력 교재 유형을 교육과정에 붙이고, 심화와 같은 문항은 심화 생성기를 그대로 쓴다.
// - 데이터: source-4-1-silryeok-data.js(HSE_SILRYEOK_41_DATA). 4-1 학기에 book: "silryeok" 단원 6개를 더한다.
// - copyOfTypeId가 있는 유형: 같은 원문(same)·같은 구조(same-structure)의 심화 유형, 또는 6단원 개념탐구 3·5처럼
//   현행 '심화' 유형이 실제로 실력 책 문항으로 만들어진 경우(silryeok-origin). generatorKey·generate를 그 심화 유형으로 넘긴다.
// - copyOfTypeId가 없는 유형: 실력 전용 검증 3문항(source-4-1-silryeok-pool-u*.js → HSE_SILRYEOK_41_POOLS[원문 id])이 있으면
//   고정 3문항(fixed-verified-pool)으로 내고, 없으면 만들 때까지 검수 대기로 잠근다(출제되지 않음).
// - 모든 생성기 플러그인과 공개 등록 뒤, number-josa.js·app.js 앞에 실어야 한다(복사할 심화 유형의 최종 상태를 본다).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_41 = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const LOCK_REASON = "원문 문제·그림·정답의 대조와 생성기 검증을 마치기 전에는 출제하지 않습니다.";

  function findType(curriculum, id) {
    for (const semester of curriculum.semesters) for (const unit of semester.units) for (const subunit of unit.subunits || []) for (const type of subunit.types || []) if (type.id === id) return type;
    return null;
  }

  const wrap = (id, index, body) => `<div class="source6-original" data-source-item-id="${id}" data-pool-index="${index}">${body}</div>`;
  function poolFor(pools, sourceItemId) {
    const item = pools && pools[sourceItemId];
    return item && Array.isArray(item.pool) && item.pool.length === 3 && item.pool.every(p => p && p.prompt && p.answer !== undefined && p.answer !== "" && p.solution) ? item : null;
  }
  function buildFromPool(type, item, variant) {
    const index = (((variant | 0) % item.pool.length) + item.pool.length) % item.pool.length, entry = item.pool[index], sid = type.sourceItemId;
    return {
      prompt: wrap(sid, index, entry.prompt), answer: entry.answer, solution: wrap(sid, index, entry.solution),
      ...(entry.answerVisual ? { answerVisual: entry.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: item.resultContract || "single-value", sourceItemId: sid, typeId: type.id, generator: item.key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: index, variant: index, verifiedVariantCount: item.pool.length, verifiedVariantTarget: 3,
      sourceStructurePreserved: true, sourceExact: index === 0 && !item.sourceReconstructed, publisherAnswerVerified: false, officialAnswerVerified: false,
      // 2026-11-30: 원문이 판독되지 않아 읽을 수 있는 조건으로 다시 만든 항목(sourceReconstructed)은 세 문항 모두 원문 그대로가 아니다.
      ...(item.sourceReconstructed ? { sourceReconstructed: true, sourceReconstructionNote: item.sourceReconstructionNote || "" } : {}),
      answerVisualRequired: Boolean(item.answerVisualRequired), ...(item.answerAssumption ? { answerAssumption: item.answerAssumption } : {})
    };
  }

  function buildUnits(data, curriculum, pools) {
    return data.units.map(unit => ({
      id: unit.id, number: unit.number, name: unit.name, book: "silryeok",
      subunits: unit.subunits.map(subunit => ({
        id: subunit.id, number: subunit.number, name: subunit.name,
        types: subunit.types.map(item => {
          const original = item.copyOfTypeId ? findType(curriculum, item.copyOfTypeId) : null;
          const copyEvidenceReady = data.semesterId !== "6-2" || !item.copyOfTypeId || item.copyVerified === true;
          const usable = Boolean(original) && !original.reviewLocked && copyEvidenceReady;
          const pool = usable ? null : poolFor(pools, item.sourceItemId);
          if (pool) return {
            id: item.id, number: item.number, typeNumber: item.number, name: item.label, label: item.label,
            book: "silryeok", sourceTier: "silryeok", difficultyBand: 0, sourceVerified: true,
            sourceItemId: item.sourceItemId, sourceItemLabel: item.sourceItemLabel, sourceSection: item.sourceSection,
            sourcePdfPage: item.sourcePdfPage, sourcePrintedPage: item.sourcePrintedPage,
            copyOfTypeId: null, copyRelation: null, silryeokPoolKey: pool.key,
            reviewLocked: false, reviewReason: "", generationMode: "fixed-verified-pool", verifiedVariantCount: 3, verifiedVariantTarget: 3,
            answerVisualRequired: Boolean(pool.answerVisualRequired), answerVisualStatus: pool.answerVisualRequired ? "verified" : "", status: ""
          };
          if (item.fixedOriginalVerified === true) return {
            id: item.id, number: item.number, typeNumber: item.number, name: item.label, label: item.label,
            book: "silryeok", sourceTier: "silryeok", difficultyBand: 0, sourceVerified: true,
            sourceItemId: item.sourceItemId, sourceItemLabel: item.sourceItemLabel, sourceSection: item.sourceSection,
            sourcePdfPage: item.sourcePdfPage, sourcePrintedPage: item.sourcePrintedPage,
            copyOfTypeId: null, copyRelation: null, copyCandidateTypeId: item.copyCandidateTypeId || null,
            candidateMatchesSource: false, fixedOriginalRegistered: true, fixedOriginalOnly: true,
            reviewLocked: false, reviewReason: "", generationMode: "fixed-textbook-original", verifiedVariantCount: 1,
            answerVisualRequired: false, answerVisualStatus: "", status: ""
          };
          return {
            id: item.id, number: item.number, typeNumber: item.number, name: item.label, label: item.label,
            book: "silryeok", sourceTier: "silryeok", difficultyBand: 0,
            // 실력 원문은 목록 단계에서 답지·직접 풀이로 확인했고, 복사한 심화 유형도 원문 확인을 거친 공개 유형이다.
            sourceVerified: usable && original.sourceVerified === true,
            sourceItemId: item.sourceItemId, sourceItemLabel: item.sourceItemLabel, sourceSection: item.sourceSection,
            sourcePdfPage: item.sourcePdfPage, sourcePrintedPage: item.sourcePrintedPage,
            copyOfTypeId: usable ? original.id : null, copyRelation: usable ? item.copyRelation : null,
            copyCandidateTypeId: item.copyCandidateTypeId || null, candidateMatchesSource: item.candidateMatchesSource,
            fixedOriginalRegistered: Boolean(item.fixedOriginalRegistered), fixedOriginalOnly: false,
            reviewLocked: !usable, reviewReason: usable ? "" : item.reviewReason || LOCK_REASON,
            generationMode: usable ? original.generationMode || "" : "review-locked",
            verifiedVariantCount: usable ? original.verifiedVariantCount || 0 : 0,
            answerVisualRequired: usable ? Boolean(original.answerVisualRequired) : false,
            answerVisualStatus: usable ? original.answerVisualStatus || "" : "locked",
            status: ""
          };
        })
      }))
    }));
  }

  function install(target) {
    // 2026-11-29: 학기마다 데이터가 하나씩(4-1: HSE_SILRYEOK_41_DATA, 그 밖: HSE_SILRYEOK_DATA 배열). 3문항은 원문 id로 한곳에 모은다.
    const curriculum = target && target.HSE_CURRICULUM, generators = target && target.HSE_GENERATORS;
    const datasets = [target && target.HSE_SILRYEOK_41_DATA, ...((target && target.HSE_SILRYEOK_DATA) || [])].filter(Boolean);
    if (!curriculum || !generators || !datasets.length) return false;
    if (generators.__silryeok41Installed) return true;
    const pools = Object.assign({}, target.HSE_SILRYEOK_41_POOLS || {}, target.HSE_SILRYEOK_POOLS || {});
    const units = [];
    for (const data of datasets) {
      const semester = curriculum.semesters.find(item => item.id === data.semesterId);
      if (!semester) continue;
      const built = buildUnits(data, curriculum, pools);
      semester.units.push(...built);
      units.push(...built);
    }
    const copies = new Map(), pooled = new Map();
    for (const unit of units) for (const subunit of unit.subunits) for (const type of subunit.types) {
      if (type.copyOfTypeId) copies.set(type.id, findType(curriculum, type.copyOfTypeId));
      else if (type.silryeokPoolKey) pooled.set(type.id, pools[type.sourceItemId]);
    }
    const original = type => type && copies.get(type.id);
    const previousKey = generators.generatorKey.bind(generators), previousGenerate = generators.generate.bind(generators);
    generators.generatorKey = typeOrName => {
      if (typeOrName && typeof typeOrName === "object" && typeOrName.book === "silryeok") {
        if (typeOrName.fixedOriginalOnly) return "fixed-textbook-original";
        if (pooled.has(typeOrName.id)) return pooled.get(typeOrName.id).key;
        const source = original(typeOrName);
        return source ? previousKey(source) : "";
      }
      return previousKey(typeOrName);
    };
    generators.generate = (type, ...rest) => {
      if (type && typeof type === "object" && type.book === "silryeok") {
        if (type.fixedOriginalOnly) return null;
        if (pooled.has(type.id)) { const variant = rest[3]; return buildFromPool(type, pooled.get(type.id), variant === undefined ? 0 : variant); }
        const source = original(type);
        return source && !source.reviewLocked ? previousGenerate(source, ...rest) : null;
      }
      return previousGenerate(type, ...rest);
    };
    // 2026-12-07: 심화 생성기를 빌려 쓰는 실력 유형은 기본값이 교재와 다른 수·문제다. 교재 원문(HSE_TEXTBOOK_ORIGINALS)이
    // 있으면 「교재 문제」 자리에서 그것을 쓴다. 난이도·유사문제 생성(generate)은 바꾸지 않는다.
    generators.textbookOriginal = type => {
      if (!type || type.book !== "silryeok" || (!type.copyOfTypeId && !type.fixedOriginalRegistered && !type.fixedOriginalOnly)) return null;
      const item = (target.HSE_TEXTBOOK_ORIGINALS || {})[type.sourceItemId], sid = type.sourceItemId;
      if (!item || !item.prompt || item.answer === undefined || item.answer === "" || !item.solution) return null;
      return {
        prompt: wrap(sid, 0, item.prompt), answer: item.answer, solution: wrap(sid, 0, item.solution),
        ...(item.answerVisual ? { answerVisual: item.answerVisual, answerKeyVisual: true } : {}),
        automaticGrading: false, resultContract: item.resultContract || "single-value", sourceItemId: sid, typeId: type.id, generator: "textbookOriginal",
        generationMode: "textbook-original", verifiedPoolIndex: 0, sourceStructurePreserved: item.sourceStructurePreserved === true, sourceExact: item.sourceExact === true,
        publisherAnswerVerified: item.publisherAnswerVerified === true, officialAnswerVerified: item.officialAnswerVerified === true
      };
    };
    // 교재 원문과 같은 구조로 만들어 둔 유사문제(원문 항목의 similar). 빌려 온 생성기의 유사문제가 원문과 다른 종류이거나
    // 원문과 수가 같은 유형에만 넣는다. 있으면 어드바이저의 「유사문제」가 생성기 대신 이것을 쓴다.
    generators.textbookSimilars = type => {
      if (!generators.textbookOriginal(type)) return [];
      const sid = type.sourceItemId, list = (target.HSE_TEXTBOOK_ORIGINALS || {})[sid].similar || [];
      return list.filter(entry => entry && entry.prompt && entry.answer !== undefined && entry.answer !== "" && entry.solution).map((entry, i) => ({
        prompt: wrap(sid, i + 1, entry.prompt), answer: entry.answer, solution: wrap(sid, i + 1, entry.solution),
        ...(entry.answerVisual ? { answerVisual: entry.answerVisual, answerKeyVisual: true } : {}),
        automaticGrading: false, resultContract: "single-value", sourceItemId: sid, typeId: type.id, generator: "textbookSimilar",
        generationMode: "textbook-similar", practiceIndex: i, sourceStructurePreserved: true, sourceExact: false,
        publisherAnswerVerified: false, officialAnswerVerified: false
      }));
    };
    Object.defineProperty(generators, "__silryeok41Installed", { value: true });
    return true;
  }

  const api = Object.freeze({ install, buildUnits, buildFromPool, poolFor });
  api.install(root);
  return api;
});

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 확인학습 원문 색인. 문제·답 텍스트와 그림은 저장하지 않는다.
(function (root) {
  "use strict";
  const data = {
  "reviewReason": "확인학습 원문 문항·그림을 직접 대조하고 정답을 독립 계산하며 관련 본문 유형과의 연결을 확인하기 전에는 생성하지 않습니다.",
  "units": [
    {
      "unit": 1,
      "questionNumber": 1,
      "id": "6-2s-u1-practice-1-original",
      "sourceItemId": "6-2s-u1-practice-1-original",
      "sourceItemLabel": "확인학습 1번",
      "sourcePdfPage": 73,
      "sourcePrintedPage": 80
    },
    {
      "unit": 1,
      "questionNumber": 2,
      "id": "6-2s-u1-practice-2-original",
      "sourceItemId": "6-2s-u1-practice-2-original",
      "sourceItemLabel": "확인학습 2번",
      "sourcePdfPage": 73,
      "sourcePrintedPage": 80
    },
    {
      "unit": 1,
      "questionNumber": 3,
      "id": "6-2s-u1-practice-3-original",
      "sourceItemId": "6-2s-u1-practice-3-original",
      "sourceItemLabel": "확인학습 3번",
      "sourcePdfPage": 73,
      "sourcePrintedPage": 80
    },
    {
      "unit": 1,
      "questionNumber": 4,
      "id": "6-2s-u1-practice-4-original",
      "sourceItemId": "6-2s-u1-practice-4-original",
      "sourceItemLabel": "확인학습 4번",
      "sourcePdfPage": 73,
      "sourcePrintedPage": 80
    },
    {
      "unit": 1,
      "questionNumber": 5,
      "id": "6-2s-u1-practice-5-original",
      "sourceItemId": "6-2s-u1-practice-5-original",
      "sourceItemLabel": "확인학습 5번",
      "sourcePdfPage": 73,
      "sourcePrintedPage": 80
    },
    {
      "unit": 1,
      "questionNumber": 6,
      "id": "6-2s-u1-practice-6-original",
      "sourceItemId": "6-2s-u1-practice-6-original",
      "sourceItemLabel": "확인학습 6번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 7,
      "id": "6-2s-u1-practice-7-original",
      "sourceItemId": "6-2s-u1-practice-7-original",
      "sourceItemLabel": "확인학습 7번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 8,
      "id": "6-2s-u1-practice-8-original",
      "sourceItemId": "6-2s-u1-practice-8-original",
      "sourceItemLabel": "확인학습 8번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 9,
      "id": "6-2s-u1-practice-9-original",
      "sourceItemId": "6-2s-u1-practice-9-original",
      "sourceItemLabel": "확인학습 9번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 10,
      "id": "6-2s-u1-practice-10-original",
      "sourceItemId": "6-2s-u1-practice-10-original",
      "sourceItemLabel": "확인학습 10번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 11,
      "id": "6-2s-u1-practice-11-original",
      "sourceItemId": "6-2s-u1-practice-11-original",
      "sourceItemLabel": "확인학습 11번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 12,
      "id": "6-2s-u1-practice-12-original",
      "sourceItemId": "6-2s-u1-practice-12-original",
      "sourceItemLabel": "확인학습 12번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 13,
      "id": "6-2s-u1-practice-13-original",
      "sourceItemId": "6-2s-u1-practice-13-original",
      "sourceItemLabel": "확인학습 13번",
      "sourcePdfPage": 74,
      "sourcePrintedPage": 81
    },
    {
      "unit": 1,
      "questionNumber": 14,
      "id": "6-2s-u1-practice-14-original",
      "sourceItemId": "6-2s-u1-practice-14-original",
      "sourceItemLabel": "확인학습 14번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 15,
      "id": "6-2s-u1-practice-15-original",
      "sourceItemId": "6-2s-u1-practice-15-original",
      "sourceItemLabel": "확인학습 15번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 16,
      "id": "6-2s-u1-practice-16-original",
      "sourceItemId": "6-2s-u1-practice-16-original",
      "sourceItemLabel": "확인학습 16번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 17,
      "id": "6-2s-u1-practice-17-original",
      "sourceItemId": "6-2s-u1-practice-17-original",
      "sourceItemLabel": "확인학습 17번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 18,
      "id": "6-2s-u1-practice-18-original",
      "sourceItemId": "6-2s-u1-practice-18-original",
      "sourceItemLabel": "확인학습 18번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 19,
      "id": "6-2s-u1-practice-19-original",
      "sourceItemId": "6-2s-u1-practice-19-original",
      "sourceItemLabel": "확인학습 19번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 20,
      "id": "6-2s-u1-practice-20-original",
      "sourceItemId": "6-2s-u1-practice-20-original",
      "sourceItemLabel": "확인학습 20번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 21,
      "id": "6-2s-u1-practice-21-original",
      "sourceItemId": "6-2s-u1-practice-21-original",
      "sourceItemLabel": "확인학습 21번",
      "sourcePdfPage": 75,
      "sourcePrintedPage": 82
    },
    {
      "unit": 1,
      "questionNumber": 22,
      "id": "6-2s-u1-practice-22-original",
      "sourceItemId": "6-2s-u1-practice-22-original",
      "sourceItemLabel": "확인학습 22번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 23,
      "id": "6-2s-u1-practice-23-original",
      "sourceItemId": "6-2s-u1-practice-23-original",
      "sourceItemLabel": "확인학습 23번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 24,
      "id": "6-2s-u1-practice-24-original",
      "sourceItemId": "6-2s-u1-practice-24-original",
      "sourceItemLabel": "확인학습 24번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 25,
      "id": "6-2s-u1-practice-25-original",
      "sourceItemId": "6-2s-u1-practice-25-original",
      "sourceItemLabel": "확인학습 25번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 26,
      "id": "6-2s-u1-practice-26-original",
      "sourceItemId": "6-2s-u1-practice-26-original",
      "sourceItemLabel": "확인학습 26번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 27,
      "id": "6-2s-u1-practice-27-original",
      "sourceItemId": "6-2s-u1-practice-27-original",
      "sourceItemLabel": "확인학습 27번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 28,
      "id": "6-2s-u1-practice-28-original",
      "sourceItemId": "6-2s-u1-practice-28-original",
      "sourceItemLabel": "확인학습 28번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 29,
      "id": "6-2s-u1-practice-29-original",
      "sourceItemId": "6-2s-u1-practice-29-original",
      "sourceItemLabel": "확인학습 29번",
      "sourcePdfPage": 76,
      "sourcePrintedPage": 83
    },
    {
      "unit": 1,
      "questionNumber": 30,
      "id": "6-2s-u1-practice-30-original",
      "sourceItemId": "6-2s-u1-practice-30-original",
      "sourceItemLabel": "확인학습 30번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 31,
      "id": "6-2s-u1-practice-31-original",
      "sourceItemId": "6-2s-u1-practice-31-original",
      "sourceItemLabel": "확인학습 31번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 32,
      "id": "6-2s-u1-practice-32-original",
      "sourceItemId": "6-2s-u1-practice-32-original",
      "sourceItemLabel": "확인학습 32번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 33,
      "id": "6-2s-u1-practice-33-original",
      "sourceItemId": "6-2s-u1-practice-33-original",
      "sourceItemLabel": "확인학습 33번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 34,
      "id": "6-2s-u1-practice-34-original",
      "sourceItemId": "6-2s-u1-practice-34-original",
      "sourceItemLabel": "확인학습 34번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 35,
      "id": "6-2s-u1-practice-35-original",
      "sourceItemId": "6-2s-u1-practice-35-original",
      "sourceItemLabel": "확인학습 35번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 36,
      "id": "6-2s-u1-practice-36-original",
      "sourceItemId": "6-2s-u1-practice-36-original",
      "sourceItemLabel": "확인학습 36번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 37,
      "id": "6-2s-u1-practice-37-original",
      "sourceItemId": "6-2s-u1-practice-37-original",
      "sourceItemLabel": "확인학습 37번",
      "sourcePdfPage": 77,
      "sourcePrintedPage": 84
    },
    {
      "unit": 1,
      "questionNumber": 38,
      "id": "6-2s-u1-practice-38-original",
      "sourceItemId": "6-2s-u1-practice-38-original",
      "sourceItemLabel": "확인학습 38번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 39,
      "id": "6-2s-u1-practice-39-original",
      "sourceItemId": "6-2s-u1-practice-39-original",
      "sourceItemLabel": "확인학습 39번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 40,
      "id": "6-2s-u1-practice-40-original",
      "sourceItemId": "6-2s-u1-practice-40-original",
      "sourceItemLabel": "확인학습 40번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 41,
      "id": "6-2s-u1-practice-41-original",
      "sourceItemId": "6-2s-u1-practice-41-original",
      "sourceItemLabel": "확인학습 41번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 42,
      "id": "6-2s-u1-practice-42-original",
      "sourceItemId": "6-2s-u1-practice-42-original",
      "sourceItemLabel": "확인학습 42번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 43,
      "id": "6-2s-u1-practice-43-original",
      "sourceItemId": "6-2s-u1-practice-43-original",
      "sourceItemLabel": "확인학습 43번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 44,
      "id": "6-2s-u1-practice-44-original",
      "sourceItemId": "6-2s-u1-practice-44-original",
      "sourceItemLabel": "확인학습 44번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 45,
      "id": "6-2s-u1-practice-45-original",
      "sourceItemId": "6-2s-u1-practice-45-original",
      "sourceItemLabel": "확인학습 45번",
      "sourcePdfPage": 78,
      "sourcePrintedPage": 85
    },
    {
      "unit": 1,
      "questionNumber": 46,
      "id": "6-2s-u1-practice-46-original",
      "sourceItemId": "6-2s-u1-practice-46-original",
      "sourceItemLabel": "확인학습 46번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 47,
      "id": "6-2s-u1-practice-47-original",
      "sourceItemId": "6-2s-u1-practice-47-original",
      "sourceItemLabel": "확인학습 47번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 48,
      "id": "6-2s-u1-practice-48-original",
      "sourceItemId": "6-2s-u1-practice-48-original",
      "sourceItemLabel": "확인학습 48번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 49,
      "id": "6-2s-u1-practice-49-original",
      "sourceItemId": "6-2s-u1-practice-49-original",
      "sourceItemLabel": "확인학습 49번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 50,
      "id": "6-2s-u1-practice-50-original",
      "sourceItemId": "6-2s-u1-practice-50-original",
      "sourceItemLabel": "확인학습 50번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 51,
      "id": "6-2s-u1-practice-51-original",
      "sourceItemId": "6-2s-u1-practice-51-original",
      "sourceItemLabel": "확인학습 51번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 52,
      "id": "6-2s-u1-practice-52-original",
      "sourceItemId": "6-2s-u1-practice-52-original",
      "sourceItemLabel": "확인학습 52번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 53,
      "id": "6-2s-u1-practice-53-original",
      "sourceItemId": "6-2s-u1-practice-53-original",
      "sourceItemLabel": "확인학습 53번",
      "sourcePdfPage": 79,
      "sourcePrintedPage": 86
    },
    {
      "unit": 1,
      "questionNumber": 54,
      "id": "6-2s-u1-practice-54-original",
      "sourceItemId": "6-2s-u1-practice-54-original",
      "sourceItemLabel": "확인학습 54번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 55,
      "id": "6-2s-u1-practice-55-original",
      "sourceItemId": "6-2s-u1-practice-55-original",
      "sourceItemLabel": "확인학습 55번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 56,
      "id": "6-2s-u1-practice-56-original",
      "sourceItemId": "6-2s-u1-practice-56-original",
      "sourceItemLabel": "확인학습 56번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 57,
      "id": "6-2s-u1-practice-57-original",
      "sourceItemId": "6-2s-u1-practice-57-original",
      "sourceItemLabel": "확인학습 57번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 58,
      "id": "6-2s-u1-practice-58-original",
      "sourceItemId": "6-2s-u1-practice-58-original",
      "sourceItemLabel": "확인학습 58번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 59,
      "id": "6-2s-u1-practice-59-original",
      "sourceItemId": "6-2s-u1-practice-59-original",
      "sourceItemLabel": "확인학습 59번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 60,
      "id": "6-2s-u1-practice-60-original",
      "sourceItemId": "6-2s-u1-practice-60-original",
      "sourceItemLabel": "확인학습 60번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 61,
      "id": "6-2s-u1-practice-61-original",
      "sourceItemId": "6-2s-u1-practice-61-original",
      "sourceItemLabel": "확인학습 61번",
      "sourcePdfPage": 80,
      "sourcePrintedPage": 87
    },
    {
      "unit": 1,
      "questionNumber": 62,
      "id": "6-2s-u1-practice-62-original",
      "sourceItemId": "6-2s-u1-practice-62-original",
      "sourceItemLabel": "확인학습 62번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 63,
      "id": "6-2s-u1-practice-63-original",
      "sourceItemId": "6-2s-u1-practice-63-original",
      "sourceItemLabel": "확인학습 63번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 64,
      "id": "6-2s-u1-practice-64-original",
      "sourceItemId": "6-2s-u1-practice-64-original",
      "sourceItemLabel": "확인학습 64번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 65,
      "id": "6-2s-u1-practice-65-original",
      "sourceItemId": "6-2s-u1-practice-65-original",
      "sourceItemLabel": "확인학습 65번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 66,
      "id": "6-2s-u1-practice-66-original",
      "sourceItemId": "6-2s-u1-practice-66-original",
      "sourceItemLabel": "확인학습 66번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 67,
      "id": "6-2s-u1-practice-67-original",
      "sourceItemId": "6-2s-u1-practice-67-original",
      "sourceItemLabel": "확인학습 67번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 68,
      "id": "6-2s-u1-practice-68-original",
      "sourceItemId": "6-2s-u1-practice-68-original",
      "sourceItemLabel": "확인학습 68번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 69,
      "id": "6-2s-u1-practice-69-original",
      "sourceItemId": "6-2s-u1-practice-69-original",
      "sourceItemLabel": "확인학습 69번",
      "sourcePdfPage": 81,
      "sourcePrintedPage": 88
    },
    {
      "unit": 1,
      "questionNumber": 70,
      "id": "6-2s-u1-practice-70-original",
      "sourceItemId": "6-2s-u1-practice-70-original",
      "sourceItemLabel": "확인학습 70번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 71,
      "id": "6-2s-u1-practice-71-original",
      "sourceItemId": "6-2s-u1-practice-71-original",
      "sourceItemLabel": "확인학습 71번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 72,
      "id": "6-2s-u1-practice-72-original",
      "sourceItemId": "6-2s-u1-practice-72-original",
      "sourceItemLabel": "확인학습 72번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 73,
      "id": "6-2s-u1-practice-73-original",
      "sourceItemId": "6-2s-u1-practice-73-original",
      "sourceItemLabel": "확인학습 73번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 74,
      "id": "6-2s-u1-practice-74-original",
      "sourceItemId": "6-2s-u1-practice-74-original",
      "sourceItemLabel": "확인학습 74번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 75,
      "id": "6-2s-u1-practice-75-original",
      "sourceItemId": "6-2s-u1-practice-75-original",
      "sourceItemLabel": "확인학습 75번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 76,
      "id": "6-2s-u1-practice-76-original",
      "sourceItemId": "6-2s-u1-practice-76-original",
      "sourceItemLabel": "확인학습 76번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 77,
      "id": "6-2s-u1-practice-77-original",
      "sourceItemId": "6-2s-u1-practice-77-original",
      "sourceItemLabel": "확인학습 77번",
      "sourcePdfPage": 82,
      "sourcePrintedPage": 89
    },
    {
      "unit": 1,
      "questionNumber": 78,
      "id": "6-2s-u1-practice-78-original",
      "sourceItemId": "6-2s-u1-practice-78-original",
      "sourceItemLabel": "확인학습 78번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 79,
      "id": "6-2s-u1-practice-79-original",
      "sourceItemId": "6-2s-u1-practice-79-original",
      "sourceItemLabel": "확인학습 79번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 80,
      "id": "6-2s-u1-practice-80-original",
      "sourceItemId": "6-2s-u1-practice-80-original",
      "sourceItemLabel": "확인학습 80번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 81,
      "id": "6-2s-u1-practice-81-original",
      "sourceItemId": "6-2s-u1-practice-81-original",
      "sourceItemLabel": "확인학습 81번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 82,
      "id": "6-2s-u1-practice-82-original",
      "sourceItemId": "6-2s-u1-practice-82-original",
      "sourceItemLabel": "확인학습 82번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 83,
      "id": "6-2s-u1-practice-83-original",
      "sourceItemId": "6-2s-u1-practice-83-original",
      "sourceItemLabel": "확인학습 83번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 84,
      "id": "6-2s-u1-practice-84-original",
      "sourceItemId": "6-2s-u1-practice-84-original",
      "sourceItemLabel": "확인학습 84번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 85,
      "id": "6-2s-u1-practice-85-original",
      "sourceItemId": "6-2s-u1-practice-85-original",
      "sourceItemLabel": "확인학습 85번",
      "sourcePdfPage": 83,
      "sourcePrintedPage": 90
    },
    {
      "unit": 1,
      "questionNumber": 86,
      "id": "6-2s-u1-practice-86-original",
      "sourceItemId": "6-2s-u1-practice-86-original",
      "sourceItemLabel": "확인학습 86번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 87,
      "id": "6-2s-u1-practice-87-original",
      "sourceItemId": "6-2s-u1-practice-87-original",
      "sourceItemLabel": "확인학습 87번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 88,
      "id": "6-2s-u1-practice-88-original",
      "sourceItemId": "6-2s-u1-practice-88-original",
      "sourceItemLabel": "확인학습 88번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 89,
      "id": "6-2s-u1-practice-89-original",
      "sourceItemId": "6-2s-u1-practice-89-original",
      "sourceItemLabel": "확인학습 89번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 90,
      "id": "6-2s-u1-practice-90-original",
      "sourceItemId": "6-2s-u1-practice-90-original",
      "sourceItemLabel": "확인학습 90번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 91,
      "id": "6-2s-u1-practice-91-original",
      "sourceItemId": "6-2s-u1-practice-91-original",
      "sourceItemLabel": "확인학습 91번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 92,
      "id": "6-2s-u1-practice-92-original",
      "sourceItemId": "6-2s-u1-practice-92-original",
      "sourceItemLabel": "확인학습 92번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 93,
      "id": "6-2s-u1-practice-93-original",
      "sourceItemId": "6-2s-u1-practice-93-original",
      "sourceItemLabel": "확인학습 93번",
      "sourcePdfPage": 84,
      "sourcePrintedPage": 91
    },
    {
      "unit": 1,
      "questionNumber": 94,
      "id": "6-2s-u1-practice-94-original",
      "sourceItemId": "6-2s-u1-practice-94-original",
      "sourceItemLabel": "확인학습 94번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 95,
      "id": "6-2s-u1-practice-95-original",
      "sourceItemId": "6-2s-u1-practice-95-original",
      "sourceItemLabel": "확인학습 95번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 96,
      "id": "6-2s-u1-practice-96-original",
      "sourceItemId": "6-2s-u1-practice-96-original",
      "sourceItemLabel": "확인학습 96번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 97,
      "id": "6-2s-u1-practice-97-original",
      "sourceItemId": "6-2s-u1-practice-97-original",
      "sourceItemLabel": "확인학습 97번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 98,
      "id": "6-2s-u1-practice-98-original",
      "sourceItemId": "6-2s-u1-practice-98-original",
      "sourceItemLabel": "확인학습 98번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 99,
      "id": "6-2s-u1-practice-99-original",
      "sourceItemId": "6-2s-u1-practice-99-original",
      "sourceItemLabel": "확인학습 99번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 100,
      "id": "6-2s-u1-practice-100-original",
      "sourceItemId": "6-2s-u1-practice-100-original",
      "sourceItemLabel": "확인학습 100번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 101,
      "id": "6-2s-u1-practice-101-original",
      "sourceItemId": "6-2s-u1-practice-101-original",
      "sourceItemLabel": "확인학습 101번",
      "sourcePdfPage": 85,
      "sourcePrintedPage": 92
    },
    {
      "unit": 1,
      "questionNumber": 102,
      "id": "6-2s-u1-practice-102-original",
      "sourceItemId": "6-2s-u1-practice-102-original",
      "sourceItemLabel": "확인학습 102번",
      "sourcePdfPage": 86,
      "sourcePrintedPage": 93
    },
    {
      "unit": 1,
      "questionNumber": 103,
      "id": "6-2s-u1-practice-103-original",
      "sourceItemId": "6-2s-u1-practice-103-original",
      "sourceItemLabel": "확인학습 103번",
      "sourcePdfPage": 86,
      "sourcePrintedPage": 93
    },
    {
      "unit": 1,
      "questionNumber": 104,
      "id": "6-2s-u1-practice-104-original",
      "sourceItemId": "6-2s-u1-practice-104-original",
      "sourceItemLabel": "확인학습 104번",
      "sourcePdfPage": 86,
      "sourcePrintedPage": 93
    },
    {
      "unit": 1,
      "questionNumber": 105,
      "id": "6-2s-u1-practice-105-original",
      "sourceItemId": "6-2s-u1-practice-105-original",
      "sourceItemLabel": "확인학습 105번",
      "sourcePdfPage": 86,
      "sourcePrintedPage": 93
    },
    {
      "unit": 1,
      "questionNumber": 106,
      "id": "6-2s-u1-practice-106-original",
      "sourceItemId": "6-2s-u1-practice-106-original",
      "sourceItemLabel": "확인학습 106번",
      "sourcePdfPage": 86,
      "sourcePrintedPage": 93
    },
    {
      "unit": 2,
      "questionNumber": 1,
      "id": "6-2s-u2-practice-1-original",
      "sourceItemId": "6-2s-u2-practice-1-original",
      "sourceItemLabel": "확인학습 1번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 2,
      "id": "6-2s-u2-practice-2-original",
      "sourceItemId": "6-2s-u2-practice-2-original",
      "sourceItemLabel": "확인학습 2번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 3,
      "id": "6-2s-u2-practice-3-original",
      "sourceItemId": "6-2s-u2-practice-3-original",
      "sourceItemLabel": "확인학습 3번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 4,
      "id": "6-2s-u2-practice-4-original",
      "sourceItemId": "6-2s-u2-practice-4-original",
      "sourceItemLabel": "확인학습 4번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 5,
      "id": "6-2s-u2-practice-5-original",
      "sourceItemId": "6-2s-u2-practice-5-original",
      "sourceItemLabel": "확인학습 5번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 6,
      "id": "6-2s-u2-practice-6-original",
      "sourceItemId": "6-2s-u2-practice-6-original",
      "sourceItemLabel": "확인학습 6번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 7,
      "id": "6-2s-u2-practice-7-original",
      "sourceItemId": "6-2s-u2-practice-7-original",
      "sourceItemLabel": "확인학습 7번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 8,
      "id": "6-2s-u2-practice-8-original",
      "sourceItemId": "6-2s-u2-practice-8-original",
      "sourceItemLabel": "확인학습 8번",
      "sourcePdfPage": 87,
      "sourcePrintedPage": 94
    },
    {
      "unit": 2,
      "questionNumber": 9,
      "id": "6-2s-u2-practice-9-original",
      "sourceItemId": "6-2s-u2-practice-9-original",
      "sourceItemLabel": "확인학습 9번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 10,
      "id": "6-2s-u2-practice-10-original",
      "sourceItemId": "6-2s-u2-practice-10-original",
      "sourceItemLabel": "확인학습 10번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 11,
      "id": "6-2s-u2-practice-11-original",
      "sourceItemId": "6-2s-u2-practice-11-original",
      "sourceItemLabel": "확인학습 11번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 12,
      "id": "6-2s-u2-practice-12-original",
      "sourceItemId": "6-2s-u2-practice-12-original",
      "sourceItemLabel": "확인학습 12번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 13,
      "id": "6-2s-u2-practice-13-original",
      "sourceItemId": "6-2s-u2-practice-13-original",
      "sourceItemLabel": "확인학습 13번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 14,
      "id": "6-2s-u2-practice-14-original",
      "sourceItemId": "6-2s-u2-practice-14-original",
      "sourceItemLabel": "확인학습 14번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 15,
      "id": "6-2s-u2-practice-15-original",
      "sourceItemId": "6-2s-u2-practice-15-original",
      "sourceItemLabel": "확인학습 15번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 16,
      "id": "6-2s-u2-practice-16-original",
      "sourceItemId": "6-2s-u2-practice-16-original",
      "sourceItemLabel": "확인학습 16번",
      "sourcePdfPage": 88,
      "sourcePrintedPage": 95
    },
    {
      "unit": 2,
      "questionNumber": 17,
      "id": "6-2s-u2-practice-17-original",
      "sourceItemId": "6-2s-u2-practice-17-original",
      "sourceItemLabel": "확인학습 17번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 18,
      "id": "6-2s-u2-practice-18-original",
      "sourceItemId": "6-2s-u2-practice-18-original",
      "sourceItemLabel": "확인학습 18번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 19,
      "id": "6-2s-u2-practice-19-original",
      "sourceItemId": "6-2s-u2-practice-19-original",
      "sourceItemLabel": "확인학습 19번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 20,
      "id": "6-2s-u2-practice-20-original",
      "sourceItemId": "6-2s-u2-practice-20-original",
      "sourceItemLabel": "확인학습 20번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 21,
      "id": "6-2s-u2-practice-21-original",
      "sourceItemId": "6-2s-u2-practice-21-original",
      "sourceItemLabel": "확인학습 21번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 22,
      "id": "6-2s-u2-practice-22-original",
      "sourceItemId": "6-2s-u2-practice-22-original",
      "sourceItemLabel": "확인학습 22번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 23,
      "id": "6-2s-u2-practice-23-original",
      "sourceItemId": "6-2s-u2-practice-23-original",
      "sourceItemLabel": "확인학습 23번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 24,
      "id": "6-2s-u2-practice-24-original",
      "sourceItemId": "6-2s-u2-practice-24-original",
      "sourceItemLabel": "확인학습 24번",
      "sourcePdfPage": 89,
      "sourcePrintedPage": 96
    },
    {
      "unit": 2,
      "questionNumber": 25,
      "id": "6-2s-u2-practice-25-original",
      "sourceItemId": "6-2s-u2-practice-25-original",
      "sourceItemLabel": "확인학습 25번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 26,
      "id": "6-2s-u2-practice-26-original",
      "sourceItemId": "6-2s-u2-practice-26-original",
      "sourceItemLabel": "확인학습 26번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 27,
      "id": "6-2s-u2-practice-27-original",
      "sourceItemId": "6-2s-u2-practice-27-original",
      "sourceItemLabel": "확인학습 27번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 28,
      "id": "6-2s-u2-practice-28-original",
      "sourceItemId": "6-2s-u2-practice-28-original",
      "sourceItemLabel": "확인학습 28번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 29,
      "id": "6-2s-u2-practice-29-original",
      "sourceItemId": "6-2s-u2-practice-29-original",
      "sourceItemLabel": "확인학습 29번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 30,
      "id": "6-2s-u2-practice-30-original",
      "sourceItemId": "6-2s-u2-practice-30-original",
      "sourceItemLabel": "확인학습 30번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 31,
      "id": "6-2s-u2-practice-31-original",
      "sourceItemId": "6-2s-u2-practice-31-original",
      "sourceItemLabel": "확인학습 31번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 32,
      "id": "6-2s-u2-practice-32-original",
      "sourceItemId": "6-2s-u2-practice-32-original",
      "sourceItemLabel": "확인학습 32번",
      "sourcePdfPage": 90,
      "sourcePrintedPage": 97
    },
    {
      "unit": 2,
      "questionNumber": 33,
      "id": "6-2s-u2-practice-33-original",
      "sourceItemId": "6-2s-u2-practice-33-original",
      "sourceItemLabel": "확인학습 33번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 34,
      "id": "6-2s-u2-practice-34-original",
      "sourceItemId": "6-2s-u2-practice-34-original",
      "sourceItemLabel": "확인학습 34번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 35,
      "id": "6-2s-u2-practice-35-original",
      "sourceItemId": "6-2s-u2-practice-35-original",
      "sourceItemLabel": "확인학습 35번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 36,
      "id": "6-2s-u2-practice-36-original",
      "sourceItemId": "6-2s-u2-practice-36-original",
      "sourceItemLabel": "확인학습 36번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 37,
      "id": "6-2s-u2-practice-37-original",
      "sourceItemId": "6-2s-u2-practice-37-original",
      "sourceItemLabel": "확인학습 37번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 38,
      "id": "6-2s-u2-practice-38-original",
      "sourceItemId": "6-2s-u2-practice-38-original",
      "sourceItemLabel": "확인학습 38번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 39,
      "id": "6-2s-u2-practice-39-original",
      "sourceItemId": "6-2s-u2-practice-39-original",
      "sourceItemLabel": "확인학습 39번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 40,
      "id": "6-2s-u2-practice-40-original",
      "sourceItemId": "6-2s-u2-practice-40-original",
      "sourceItemLabel": "확인학습 40번",
      "sourcePdfPage": 91,
      "sourcePrintedPage": 98
    },
    {
      "unit": 2,
      "questionNumber": 41,
      "id": "6-2s-u2-practice-41-original",
      "sourceItemId": "6-2s-u2-practice-41-original",
      "sourceItemLabel": "확인학습 41번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 42,
      "id": "6-2s-u2-practice-42-original",
      "sourceItemId": "6-2s-u2-practice-42-original",
      "sourceItemLabel": "확인학습 42번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 43,
      "id": "6-2s-u2-practice-43-original",
      "sourceItemId": "6-2s-u2-practice-43-original",
      "sourceItemLabel": "확인학습 43번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 44,
      "id": "6-2s-u2-practice-44-original",
      "sourceItemId": "6-2s-u2-practice-44-original",
      "sourceItemLabel": "확인학습 44번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 45,
      "id": "6-2s-u2-practice-45-original",
      "sourceItemId": "6-2s-u2-practice-45-original",
      "sourceItemLabel": "확인학습 45번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 46,
      "id": "6-2s-u2-practice-46-original",
      "sourceItemId": "6-2s-u2-practice-46-original",
      "sourceItemLabel": "확인학습 46번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 47,
      "id": "6-2s-u2-practice-47-original",
      "sourceItemId": "6-2s-u2-practice-47-original",
      "sourceItemLabel": "확인학습 47번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 48,
      "id": "6-2s-u2-practice-48-original",
      "sourceItemId": "6-2s-u2-practice-48-original",
      "sourceItemLabel": "확인학습 48번",
      "sourcePdfPage": 92,
      "sourcePrintedPage": 99
    },
    {
      "unit": 2,
      "questionNumber": 49,
      "id": "6-2s-u2-practice-49-original",
      "sourceItemId": "6-2s-u2-practice-49-original",
      "sourceItemLabel": "확인학습 49번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 50,
      "id": "6-2s-u2-practice-50-original",
      "sourceItemId": "6-2s-u2-practice-50-original",
      "sourceItemLabel": "확인학습 50번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 51,
      "id": "6-2s-u2-practice-51-original",
      "sourceItemId": "6-2s-u2-practice-51-original",
      "sourceItemLabel": "확인학습 51번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 52,
      "id": "6-2s-u2-practice-52-original",
      "sourceItemId": "6-2s-u2-practice-52-original",
      "sourceItemLabel": "확인학습 52번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 53,
      "id": "6-2s-u2-practice-53-original",
      "sourceItemId": "6-2s-u2-practice-53-original",
      "sourceItemLabel": "확인학습 53번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 54,
      "id": "6-2s-u2-practice-54-original",
      "sourceItemId": "6-2s-u2-practice-54-original",
      "sourceItemLabel": "확인학습 54번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 55,
      "id": "6-2s-u2-practice-55-original",
      "sourceItemId": "6-2s-u2-practice-55-original",
      "sourceItemLabel": "확인학습 55번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 56,
      "id": "6-2s-u2-practice-56-original",
      "sourceItemId": "6-2s-u2-practice-56-original",
      "sourceItemLabel": "확인학습 56번",
      "sourcePdfPage": 93,
      "sourcePrintedPage": 100
    },
    {
      "unit": 2,
      "questionNumber": 57,
      "id": "6-2s-u2-practice-57-original",
      "sourceItemId": "6-2s-u2-practice-57-original",
      "sourceItemLabel": "확인학습 57번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 58,
      "id": "6-2s-u2-practice-58-original",
      "sourceItemId": "6-2s-u2-practice-58-original",
      "sourceItemLabel": "확인학습 58번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 59,
      "id": "6-2s-u2-practice-59-original",
      "sourceItemId": "6-2s-u2-practice-59-original",
      "sourceItemLabel": "확인학습 59번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 60,
      "id": "6-2s-u2-practice-60-original",
      "sourceItemId": "6-2s-u2-practice-60-original",
      "sourceItemLabel": "확인학습 60번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 61,
      "id": "6-2s-u2-practice-61-original",
      "sourceItemId": "6-2s-u2-practice-61-original",
      "sourceItemLabel": "확인학습 61번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 62,
      "id": "6-2s-u2-practice-62-original",
      "sourceItemId": "6-2s-u2-practice-62-original",
      "sourceItemLabel": "확인학습 62번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 63,
      "id": "6-2s-u2-practice-63-original",
      "sourceItemId": "6-2s-u2-practice-63-original",
      "sourceItemLabel": "확인학습 63번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 64,
      "id": "6-2s-u2-practice-64-original",
      "sourceItemId": "6-2s-u2-practice-64-original",
      "sourceItemLabel": "확인학습 64번",
      "sourcePdfPage": 94,
      "sourcePrintedPage": 101
    },
    {
      "unit": 2,
      "questionNumber": 65,
      "id": "6-2s-u2-practice-65-original",
      "sourceItemId": "6-2s-u2-practice-65-original",
      "sourceItemLabel": "확인학습 65번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 66,
      "id": "6-2s-u2-practice-66-original",
      "sourceItemId": "6-2s-u2-practice-66-original",
      "sourceItemLabel": "확인학습 66번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 67,
      "id": "6-2s-u2-practice-67-original",
      "sourceItemId": "6-2s-u2-practice-67-original",
      "sourceItemLabel": "확인학습 67번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 68,
      "id": "6-2s-u2-practice-68-original",
      "sourceItemId": "6-2s-u2-practice-68-original",
      "sourceItemLabel": "확인학습 68번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 69,
      "id": "6-2s-u2-practice-69-original",
      "sourceItemId": "6-2s-u2-practice-69-original",
      "sourceItemLabel": "확인학습 69번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 70,
      "id": "6-2s-u2-practice-70-original",
      "sourceItemId": "6-2s-u2-practice-70-original",
      "sourceItemLabel": "확인학습 70번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 71,
      "id": "6-2s-u2-practice-71-original",
      "sourceItemId": "6-2s-u2-practice-71-original",
      "sourceItemLabel": "확인학습 71번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 72,
      "id": "6-2s-u2-practice-72-original",
      "sourceItemId": "6-2s-u2-practice-72-original",
      "sourceItemLabel": "확인학습 72번",
      "sourcePdfPage": 95,
      "sourcePrintedPage": 102
    },
    {
      "unit": 2,
      "questionNumber": 73,
      "id": "6-2s-u2-practice-73-original",
      "sourceItemId": "6-2s-u2-practice-73-original",
      "sourceItemLabel": "확인학습 73번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 74,
      "id": "6-2s-u2-practice-74-original",
      "sourceItemId": "6-2s-u2-practice-74-original",
      "sourceItemLabel": "확인학습 74번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 75,
      "id": "6-2s-u2-practice-75-original",
      "sourceItemId": "6-2s-u2-practice-75-original",
      "sourceItemLabel": "확인학습 75번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 76,
      "id": "6-2s-u2-practice-76-original",
      "sourceItemId": "6-2s-u2-practice-76-original",
      "sourceItemLabel": "확인학습 76번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 77,
      "id": "6-2s-u2-practice-77-original",
      "sourceItemId": "6-2s-u2-practice-77-original",
      "sourceItemLabel": "확인학습 77번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 78,
      "id": "6-2s-u2-practice-78-original",
      "sourceItemId": "6-2s-u2-practice-78-original",
      "sourceItemLabel": "확인학습 78번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 79,
      "id": "6-2s-u2-practice-79-original",
      "sourceItemId": "6-2s-u2-practice-79-original",
      "sourceItemLabel": "확인학습 79번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 80,
      "id": "6-2s-u2-practice-80-original",
      "sourceItemId": "6-2s-u2-practice-80-original",
      "sourceItemLabel": "확인학습 80번",
      "sourcePdfPage": 96,
      "sourcePrintedPage": 103
    },
    {
      "unit": 2,
      "questionNumber": 81,
      "id": "6-2s-u2-practice-81-original",
      "sourceItemId": "6-2s-u2-practice-81-original",
      "sourceItemLabel": "확인학습 81번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 82,
      "id": "6-2s-u2-practice-82-original",
      "sourceItemId": "6-2s-u2-practice-82-original",
      "sourceItemLabel": "확인학습 82번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 83,
      "id": "6-2s-u2-practice-83-original",
      "sourceItemId": "6-2s-u2-practice-83-original",
      "sourceItemLabel": "확인학습 83번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 84,
      "id": "6-2s-u2-practice-84-original",
      "sourceItemId": "6-2s-u2-practice-84-original",
      "sourceItemLabel": "확인학습 84번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 85,
      "id": "6-2s-u2-practice-85-original",
      "sourceItemId": "6-2s-u2-practice-85-original",
      "sourceItemLabel": "확인학습 85번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 86,
      "id": "6-2s-u2-practice-86-original",
      "sourceItemId": "6-2s-u2-practice-86-original",
      "sourceItemLabel": "확인학습 86번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 87,
      "id": "6-2s-u2-practice-87-original",
      "sourceItemId": "6-2s-u2-practice-87-original",
      "sourceItemLabel": "확인학습 87번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 88,
      "id": "6-2s-u2-practice-88-original",
      "sourceItemId": "6-2s-u2-practice-88-original",
      "sourceItemLabel": "확인학습 88번",
      "sourcePdfPage": 97,
      "sourcePrintedPage": 104
    },
    {
      "unit": 2,
      "questionNumber": 89,
      "id": "6-2s-u2-practice-89-original",
      "sourceItemId": "6-2s-u2-practice-89-original",
      "sourceItemLabel": "확인학습 89번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 90,
      "id": "6-2s-u2-practice-90-original",
      "sourceItemId": "6-2s-u2-practice-90-original",
      "sourceItemLabel": "확인학습 90번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 91,
      "id": "6-2s-u2-practice-91-original",
      "sourceItemId": "6-2s-u2-practice-91-original",
      "sourceItemLabel": "확인학습 91번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 92,
      "id": "6-2s-u2-practice-92-original",
      "sourceItemId": "6-2s-u2-practice-92-original",
      "sourceItemLabel": "확인학습 92번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 93,
      "id": "6-2s-u2-practice-93-original",
      "sourceItemId": "6-2s-u2-practice-93-original",
      "sourceItemLabel": "확인학습 93번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 94,
      "id": "6-2s-u2-practice-94-original",
      "sourceItemId": "6-2s-u2-practice-94-original",
      "sourceItemLabel": "확인학습 94번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 95,
      "id": "6-2s-u2-practice-95-original",
      "sourceItemId": "6-2s-u2-practice-95-original",
      "sourceItemLabel": "확인학습 95번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 96,
      "id": "6-2s-u2-practice-96-original",
      "sourceItemId": "6-2s-u2-practice-96-original",
      "sourceItemLabel": "확인학습 96번",
      "sourcePdfPage": 98,
      "sourcePrintedPage": 105
    },
    {
      "unit": 2,
      "questionNumber": 97,
      "id": "6-2s-u2-practice-97-original",
      "sourceItemId": "6-2s-u2-practice-97-original",
      "sourceItemLabel": "확인학습 97번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 98,
      "id": "6-2s-u2-practice-98-original",
      "sourceItemId": "6-2s-u2-practice-98-original",
      "sourceItemLabel": "확인학습 98번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 99,
      "id": "6-2s-u2-practice-99-original",
      "sourceItemId": "6-2s-u2-practice-99-original",
      "sourceItemLabel": "확인학습 99번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 100,
      "id": "6-2s-u2-practice-100-original",
      "sourceItemId": "6-2s-u2-practice-100-original",
      "sourceItemLabel": "확인학습 100번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 101,
      "id": "6-2s-u2-practice-101-original",
      "sourceItemId": "6-2s-u2-practice-101-original",
      "sourceItemLabel": "확인학습 101번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 102,
      "id": "6-2s-u2-practice-102-original",
      "sourceItemId": "6-2s-u2-practice-102-original",
      "sourceItemLabel": "확인학습 102번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 103,
      "id": "6-2s-u2-practice-103-original",
      "sourceItemId": "6-2s-u2-practice-103-original",
      "sourceItemLabel": "확인학습 103번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 104,
      "id": "6-2s-u2-practice-104-original",
      "sourceItemId": "6-2s-u2-practice-104-original",
      "sourceItemLabel": "확인학습 104번",
      "sourcePdfPage": 99,
      "sourcePrintedPage": 106
    },
    {
      "unit": 2,
      "questionNumber": 105,
      "id": "6-2s-u2-practice-105-original",
      "sourceItemId": "6-2s-u2-practice-105-original",
      "sourceItemLabel": "확인학습 105번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 106,
      "id": "6-2s-u2-practice-106-original",
      "sourceItemId": "6-2s-u2-practice-106-original",
      "sourceItemLabel": "확인학습 106번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 107,
      "id": "6-2s-u2-practice-107-original",
      "sourceItemId": "6-2s-u2-practice-107-original",
      "sourceItemLabel": "확인학습 107번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 108,
      "id": "6-2s-u2-practice-108-original",
      "sourceItemId": "6-2s-u2-practice-108-original",
      "sourceItemLabel": "확인학습 108번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 109,
      "id": "6-2s-u2-practice-109-original",
      "sourceItemId": "6-2s-u2-practice-109-original",
      "sourceItemLabel": "확인학습 109번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 110,
      "id": "6-2s-u2-practice-110-original",
      "sourceItemId": "6-2s-u2-practice-110-original",
      "sourceItemLabel": "확인학습 110번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 111,
      "id": "6-2s-u2-practice-111-original",
      "sourceItemId": "6-2s-u2-practice-111-original",
      "sourceItemLabel": "확인학습 111번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 112,
      "id": "6-2s-u2-practice-112-original",
      "sourceItemId": "6-2s-u2-practice-112-original",
      "sourceItemLabel": "확인학습 112번",
      "sourcePdfPage": 100,
      "sourcePrintedPage": 107
    },
    {
      "unit": 2,
      "questionNumber": 113,
      "id": "6-2s-u2-practice-113-original",
      "sourceItemId": "6-2s-u2-practice-113-original",
      "sourceItemLabel": "확인학습 113번",
      "sourcePdfPage": 101,
      "sourcePrintedPage": 108
    },
    {
      "unit": 2,
      "questionNumber": 114,
      "id": "6-2s-u2-practice-114-original",
      "sourceItemId": "6-2s-u2-practice-114-original",
      "sourceItemLabel": "확인학습 114번",
      "sourcePdfPage": 101,
      "sourcePrintedPage": 108
    },
    {
      "unit": 2,
      "questionNumber": 115,
      "id": "6-2s-u2-practice-115-original",
      "sourceItemId": "6-2s-u2-practice-115-original",
      "sourceItemLabel": "확인학습 115번",
      "sourcePdfPage": 101,
      "sourcePrintedPage": 108
    },
    {
      "unit": 2,
      "questionNumber": 116,
      "id": "6-2s-u2-practice-116-original",
      "sourceItemId": "6-2s-u2-practice-116-original",
      "sourceItemLabel": "확인학습 116번",
      "sourcePdfPage": 101,
      "sourcePrintedPage": 108
    },
    {
      "unit": 2,
      "questionNumber": 117,
      "id": "6-2s-u2-practice-117-original",
      "sourceItemId": "6-2s-u2-practice-117-original",
      "sourceItemLabel": "확인학습 117번",
      "sourcePdfPage": 101,
      "sourcePrintedPage": 108
    },
    {
      "unit": 2,
      "questionNumber": 118,
      "id": "6-2s-u2-practice-118-original",
      "sourceItemId": "6-2s-u2-practice-118-original",
      "sourceItemLabel": "확인학습 118번",
      "sourcePdfPage": 101,
      "sourcePrintedPage": 108
    },
    {
      "unit": 2,
      "questionNumber": 119,
      "id": "6-2s-u2-practice-119-original",
      "sourceItemId": "6-2s-u2-practice-119-original",
      "sourceItemLabel": "확인학습 119번",
      "sourcePdfPage": 101,
      "sourcePrintedPage": 108
    },
    {
      "unit": 3,
      "questionNumber": 1,
      "id": "6-2s-u3-practice-1-original",
      "sourceItemId": "6-2s-u3-practice-1-original",
      "sourceItemLabel": "확인학습 1번",
      "sourcePdfPage": 102,
      "sourcePrintedPage": 109
    },
    {
      "unit": 3,
      "questionNumber": 2,
      "id": "6-2s-u3-practice-2-original",
      "sourceItemId": "6-2s-u3-practice-2-original",
      "sourceItemLabel": "확인학습 2번",
      "sourcePdfPage": 102,
      "sourcePrintedPage": 109
    },
    {
      "unit": 3,
      "questionNumber": 3,
      "id": "6-2s-u3-practice-3-original",
      "sourceItemId": "6-2s-u3-practice-3-original",
      "sourceItemLabel": "확인학습 3번",
      "sourcePdfPage": 102,
      "sourcePrintedPage": 109
    },
    {
      "unit": 3,
      "questionNumber": 4,
      "id": "6-2s-u3-practice-4-original",
      "sourceItemId": "6-2s-u3-practice-4-original",
      "sourceItemLabel": "확인학습 4번",
      "sourcePdfPage": 102,
      "sourcePrintedPage": 109
    },
    {
      "unit": 3,
      "questionNumber": 5,
      "id": "6-2s-u3-practice-5-original",
      "sourceItemId": "6-2s-u3-practice-5-original",
      "sourceItemLabel": "확인학습 5번",
      "sourcePdfPage": 102,
      "sourcePrintedPage": 109
    },
    {
      "unit": 3,
      "questionNumber": 6,
      "id": "6-2s-u3-practice-6-original",
      "sourceItemId": "6-2s-u3-practice-6-original",
      "sourceItemLabel": "확인학습 6번",
      "sourcePdfPage": 102,
      "sourcePrintedPage": 109
    },
    {
      "unit": 3,
      "questionNumber": 7,
      "id": "6-2s-u3-practice-7-original",
      "sourceItemId": "6-2s-u3-practice-7-original",
      "sourceItemLabel": "확인학습 7번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 8,
      "id": "6-2s-u3-practice-8-original",
      "sourceItemId": "6-2s-u3-practice-8-original",
      "sourceItemLabel": "확인학습 8번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 9,
      "id": "6-2s-u3-practice-9-original",
      "sourceItemId": "6-2s-u3-practice-9-original",
      "sourceItemLabel": "확인학습 9번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 10,
      "id": "6-2s-u3-practice-10-original",
      "sourceItemId": "6-2s-u3-practice-10-original",
      "sourceItemLabel": "확인학습 10번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 11,
      "id": "6-2s-u3-practice-11-original",
      "sourceItemId": "6-2s-u3-practice-11-original",
      "sourceItemLabel": "확인학습 11번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 12,
      "id": "6-2s-u3-practice-12-original",
      "sourceItemId": "6-2s-u3-practice-12-original",
      "sourceItemLabel": "확인학습 12번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 13,
      "id": "6-2s-u3-practice-13-original",
      "sourceItemId": "6-2s-u3-practice-13-original",
      "sourceItemLabel": "확인학습 13번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 14,
      "id": "6-2s-u3-practice-14-original",
      "sourceItemId": "6-2s-u3-practice-14-original",
      "sourceItemLabel": "확인학습 14번",
      "sourcePdfPage": 103,
      "sourcePrintedPage": 110
    },
    {
      "unit": 3,
      "questionNumber": 15,
      "id": "6-2s-u3-practice-15-original",
      "sourceItemId": "6-2s-u3-practice-15-original",
      "sourceItemLabel": "확인학습 15번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 16,
      "id": "6-2s-u3-practice-16-original",
      "sourceItemId": "6-2s-u3-practice-16-original",
      "sourceItemLabel": "확인학습 16번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 17,
      "id": "6-2s-u3-practice-17-original",
      "sourceItemId": "6-2s-u3-practice-17-original",
      "sourceItemLabel": "확인학습 17번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 18,
      "id": "6-2s-u3-practice-18-original",
      "sourceItemId": "6-2s-u3-practice-18-original",
      "sourceItemLabel": "확인학습 18번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 19,
      "id": "6-2s-u3-practice-19-original",
      "sourceItemId": "6-2s-u3-practice-19-original",
      "sourceItemLabel": "확인학습 19번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 20,
      "id": "6-2s-u3-practice-20-original",
      "sourceItemId": "6-2s-u3-practice-20-original",
      "sourceItemLabel": "확인학습 20번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 21,
      "id": "6-2s-u3-practice-21-original",
      "sourceItemId": "6-2s-u3-practice-21-original",
      "sourceItemLabel": "확인학습 21번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 22,
      "id": "6-2s-u3-practice-22-original",
      "sourceItemId": "6-2s-u3-practice-22-original",
      "sourceItemLabel": "확인학습 22번",
      "sourcePdfPage": 104,
      "sourcePrintedPage": 111
    },
    {
      "unit": 3,
      "questionNumber": 23,
      "id": "6-2s-u3-practice-23-original",
      "sourceItemId": "6-2s-u3-practice-23-original",
      "sourceItemLabel": "확인학습 23번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 24,
      "id": "6-2s-u3-practice-24-original",
      "sourceItemId": "6-2s-u3-practice-24-original",
      "sourceItemLabel": "확인학습 24번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 25,
      "id": "6-2s-u3-practice-25-original",
      "sourceItemId": "6-2s-u3-practice-25-original",
      "sourceItemLabel": "확인학습 25번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 26,
      "id": "6-2s-u3-practice-26-original",
      "sourceItemId": "6-2s-u3-practice-26-original",
      "sourceItemLabel": "확인학습 26번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 27,
      "id": "6-2s-u3-practice-27-original",
      "sourceItemId": "6-2s-u3-practice-27-original",
      "sourceItemLabel": "확인학습 27번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 28,
      "id": "6-2s-u3-practice-28-original",
      "sourceItemId": "6-2s-u3-practice-28-original",
      "sourceItemLabel": "확인학습 28번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 29,
      "id": "6-2s-u3-practice-29-original",
      "sourceItemId": "6-2s-u3-practice-29-original",
      "sourceItemLabel": "확인학습 29번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 30,
      "id": "6-2s-u3-practice-30-original",
      "sourceItemId": "6-2s-u3-practice-30-original",
      "sourceItemLabel": "확인학습 30번",
      "sourcePdfPage": 105,
      "sourcePrintedPage": 112
    },
    {
      "unit": 3,
      "questionNumber": 31,
      "id": "6-2s-u3-practice-31-original",
      "sourceItemId": "6-2s-u3-practice-31-original",
      "sourceItemLabel": "확인학습 31번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 32,
      "id": "6-2s-u3-practice-32-original",
      "sourceItemId": "6-2s-u3-practice-32-original",
      "sourceItemLabel": "확인학습 32번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 33,
      "id": "6-2s-u3-practice-33-original",
      "sourceItemId": "6-2s-u3-practice-33-original",
      "sourceItemLabel": "확인학습 33번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 34,
      "id": "6-2s-u3-practice-34-original",
      "sourceItemId": "6-2s-u3-practice-34-original",
      "sourceItemLabel": "확인학습 34번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 35,
      "id": "6-2s-u3-practice-35-original",
      "sourceItemId": "6-2s-u3-practice-35-original",
      "sourceItemLabel": "확인학습 35번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 36,
      "id": "6-2s-u3-practice-36-original",
      "sourceItemId": "6-2s-u3-practice-36-original",
      "sourceItemLabel": "확인학습 36번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 37,
      "id": "6-2s-u3-practice-37-original",
      "sourceItemId": "6-2s-u3-practice-37-original",
      "sourceItemLabel": "확인학습 37번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 38,
      "id": "6-2s-u3-practice-38-original",
      "sourceItemId": "6-2s-u3-practice-38-original",
      "sourceItemLabel": "확인학습 38번",
      "sourcePdfPage": 106,
      "sourcePrintedPage": 113
    },
    {
      "unit": 3,
      "questionNumber": 39,
      "id": "6-2s-u3-practice-39-original",
      "sourceItemId": "6-2s-u3-practice-39-original",
      "sourceItemLabel": "확인학습 39번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 40,
      "id": "6-2s-u3-practice-40-original",
      "sourceItemId": "6-2s-u3-practice-40-original",
      "sourceItemLabel": "확인학습 40번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 41,
      "id": "6-2s-u3-practice-41-original",
      "sourceItemId": "6-2s-u3-practice-41-original",
      "sourceItemLabel": "확인학습 41번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 42,
      "id": "6-2s-u3-practice-42-original",
      "sourceItemId": "6-2s-u3-practice-42-original",
      "sourceItemLabel": "확인학습 42번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 43,
      "id": "6-2s-u3-practice-43-original",
      "sourceItemId": "6-2s-u3-practice-43-original",
      "sourceItemLabel": "확인학습 43번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 44,
      "id": "6-2s-u3-practice-44-original",
      "sourceItemId": "6-2s-u3-practice-44-original",
      "sourceItemLabel": "확인학습 44번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 45,
      "id": "6-2s-u3-practice-45-original",
      "sourceItemId": "6-2s-u3-practice-45-original",
      "sourceItemLabel": "확인학습 45번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 46,
      "id": "6-2s-u3-practice-46-original",
      "sourceItemId": "6-2s-u3-practice-46-original",
      "sourceItemLabel": "확인학습 46번",
      "sourcePdfPage": 107,
      "sourcePrintedPage": 114
    },
    {
      "unit": 3,
      "questionNumber": 47,
      "id": "6-2s-u3-practice-47-original",
      "sourceItemId": "6-2s-u3-practice-47-original",
      "sourceItemLabel": "확인학습 47번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 48,
      "id": "6-2s-u3-practice-48-original",
      "sourceItemId": "6-2s-u3-practice-48-original",
      "sourceItemLabel": "확인학습 48번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 49,
      "id": "6-2s-u3-practice-49-original",
      "sourceItemId": "6-2s-u3-practice-49-original",
      "sourceItemLabel": "확인학습 49번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 50,
      "id": "6-2s-u3-practice-50-original",
      "sourceItemId": "6-2s-u3-practice-50-original",
      "sourceItemLabel": "확인학습 50번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 51,
      "id": "6-2s-u3-practice-51-original",
      "sourceItemId": "6-2s-u3-practice-51-original",
      "sourceItemLabel": "확인학습 51번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 52,
      "id": "6-2s-u3-practice-52-original",
      "sourceItemId": "6-2s-u3-practice-52-original",
      "sourceItemLabel": "확인학습 52번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 53,
      "id": "6-2s-u3-practice-53-original",
      "sourceItemId": "6-2s-u3-practice-53-original",
      "sourceItemLabel": "확인학습 53번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 54,
      "id": "6-2s-u3-practice-54-original",
      "sourceItemId": "6-2s-u3-practice-54-original",
      "sourceItemLabel": "확인학습 54번",
      "sourcePdfPage": 108,
      "sourcePrintedPage": 115
    },
    {
      "unit": 3,
      "questionNumber": 55,
      "id": "6-2s-u3-practice-55-original",
      "sourceItemId": "6-2s-u3-practice-55-original",
      "sourceItemLabel": "확인학습 55번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 56,
      "id": "6-2s-u3-practice-56-original",
      "sourceItemId": "6-2s-u3-practice-56-original",
      "sourceItemLabel": "확인학습 56번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 57,
      "id": "6-2s-u3-practice-57-original",
      "sourceItemId": "6-2s-u3-practice-57-original",
      "sourceItemLabel": "확인학습 57번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 58,
      "id": "6-2s-u3-practice-58-original",
      "sourceItemId": "6-2s-u3-practice-58-original",
      "sourceItemLabel": "확인학습 58번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 59,
      "id": "6-2s-u3-practice-59-original",
      "sourceItemId": "6-2s-u3-practice-59-original",
      "sourceItemLabel": "확인학습 59번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 60,
      "id": "6-2s-u3-practice-60-original",
      "sourceItemId": "6-2s-u3-practice-60-original",
      "sourceItemLabel": "확인학습 60번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 61,
      "id": "6-2s-u3-practice-61-original",
      "sourceItemId": "6-2s-u3-practice-61-original",
      "sourceItemLabel": "확인학습 61번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 62,
      "id": "6-2s-u3-practice-62-original",
      "sourceItemId": "6-2s-u3-practice-62-original",
      "sourceItemLabel": "확인학습 62번",
      "sourcePdfPage": 109,
      "sourcePrintedPage": 116
    },
    {
      "unit": 3,
      "questionNumber": 63,
      "id": "6-2s-u3-practice-63-original",
      "sourceItemId": "6-2s-u3-practice-63-original",
      "sourceItemLabel": "확인학습 63번",
      "sourcePdfPage": 110,
      "sourcePrintedPage": 117
    },
    {
      "unit": 3,
      "questionNumber": 64,
      "id": "6-2s-u3-practice-64-original",
      "sourceItemId": "6-2s-u3-practice-64-original",
      "sourceItemLabel": "확인학습 64번",
      "sourcePdfPage": 110,
      "sourcePrintedPage": 117
    },
    {
      "unit": 3,
      "questionNumber": 65,
      "id": "6-2s-u3-practice-65-original",
      "sourceItemId": "6-2s-u3-practice-65-original",
      "sourceItemLabel": "확인학습 65번",
      "sourcePdfPage": 110,
      "sourcePrintedPage": 117
    },
    {
      "unit": 3,
      "questionNumber": 66,
      "id": "6-2s-u3-practice-66-original",
      "sourceItemId": "6-2s-u3-practice-66-original",
      "sourceItemLabel": "확인학습 66번",
      "sourcePdfPage": 110,
      "sourcePrintedPage": 117
    },
    {
      "unit": 3,
      "questionNumber": 67,
      "id": "6-2s-u3-practice-67-original",
      "sourceItemId": "6-2s-u3-practice-67-original",
      "sourceItemLabel": "확인학습 67번",
      "sourcePdfPage": 110,
      "sourcePrintedPage": 117
    },
    {
      "unit": 3,
      "questionNumber": 68,
      "id": "6-2s-u3-practice-68-original",
      "sourceItemId": "6-2s-u3-practice-68-original",
      "sourceItemLabel": "확인학습 68번",
      "sourcePdfPage": 110,
      "sourcePrintedPage": 117
    },
    {
      "unit": 4,
      "questionNumber": 1,
      "id": "6-2s-u4-practice-1-original",
      "sourceItemId": "6-2s-u4-practice-1-original",
      "sourceItemLabel": "확인학습 1번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 2,
      "id": "6-2s-u4-practice-2-original",
      "sourceItemId": "6-2s-u4-practice-2-original",
      "sourceItemLabel": "확인학습 2번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 3,
      "id": "6-2s-u4-practice-3-original",
      "sourceItemId": "6-2s-u4-practice-3-original",
      "sourceItemLabel": "확인학습 3번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 4,
      "id": "6-2s-u4-practice-4-original",
      "sourceItemId": "6-2s-u4-practice-4-original",
      "sourceItemLabel": "확인학습 4번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 5,
      "id": "6-2s-u4-practice-5-original",
      "sourceItemId": "6-2s-u4-practice-5-original",
      "sourceItemLabel": "확인학습 5번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 6,
      "id": "6-2s-u4-practice-6-original",
      "sourceItemId": "6-2s-u4-practice-6-original",
      "sourceItemLabel": "확인학습 6번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 7,
      "id": "6-2s-u4-practice-7-original",
      "sourceItemId": "6-2s-u4-practice-7-original",
      "sourceItemLabel": "확인학습 7번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 8,
      "id": "6-2s-u4-practice-8-original",
      "sourceItemId": "6-2s-u4-practice-8-original",
      "sourceItemLabel": "확인학습 8번",
      "sourcePdfPage": 111,
      "sourcePrintedPage": 118
    },
    {
      "unit": 4,
      "questionNumber": 9,
      "id": "6-2s-u4-practice-9-original",
      "sourceItemId": "6-2s-u4-practice-9-original",
      "sourceItemLabel": "확인학습 9번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 10,
      "id": "6-2s-u4-practice-10-original",
      "sourceItemId": "6-2s-u4-practice-10-original",
      "sourceItemLabel": "확인학습 10번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 11,
      "id": "6-2s-u4-practice-11-original",
      "sourceItemId": "6-2s-u4-practice-11-original",
      "sourceItemLabel": "확인학습 11번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 12,
      "id": "6-2s-u4-practice-12-original",
      "sourceItemId": "6-2s-u4-practice-12-original",
      "sourceItemLabel": "확인학습 12번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 13,
      "id": "6-2s-u4-practice-13-original",
      "sourceItemId": "6-2s-u4-practice-13-original",
      "sourceItemLabel": "확인학습 13번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 14,
      "id": "6-2s-u4-practice-14-original",
      "sourceItemId": "6-2s-u4-practice-14-original",
      "sourceItemLabel": "확인학습 14번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 15,
      "id": "6-2s-u4-practice-15-original",
      "sourceItemId": "6-2s-u4-practice-15-original",
      "sourceItemLabel": "확인학습 15번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 16,
      "id": "6-2s-u4-practice-16-original",
      "sourceItemId": "6-2s-u4-practice-16-original",
      "sourceItemLabel": "확인학습 16번",
      "sourcePdfPage": 112,
      "sourcePrintedPage": 119
    },
    {
      "unit": 4,
      "questionNumber": 17,
      "id": "6-2s-u4-practice-17-original",
      "sourceItemId": "6-2s-u4-practice-17-original",
      "sourceItemLabel": "확인학습 17번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 18,
      "id": "6-2s-u4-practice-18-original",
      "sourceItemId": "6-2s-u4-practice-18-original",
      "sourceItemLabel": "확인학습 18번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 19,
      "id": "6-2s-u4-practice-19-original",
      "sourceItemId": "6-2s-u4-practice-19-original",
      "sourceItemLabel": "확인학습 19번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 20,
      "id": "6-2s-u4-practice-20-original",
      "sourceItemId": "6-2s-u4-practice-20-original",
      "sourceItemLabel": "확인학습 20번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 21,
      "id": "6-2s-u4-practice-21-original",
      "sourceItemId": "6-2s-u4-practice-21-original",
      "sourceItemLabel": "확인학습 21번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 22,
      "id": "6-2s-u4-practice-22-original",
      "sourceItemId": "6-2s-u4-practice-22-original",
      "sourceItemLabel": "확인학습 22번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 23,
      "id": "6-2s-u4-practice-23-original",
      "sourceItemId": "6-2s-u4-practice-23-original",
      "sourceItemLabel": "확인학습 23번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 24,
      "id": "6-2s-u4-practice-24-original",
      "sourceItemId": "6-2s-u4-practice-24-original",
      "sourceItemLabel": "확인학습 24번",
      "sourcePdfPage": 113,
      "sourcePrintedPage": 120
    },
    {
      "unit": 4,
      "questionNumber": 25,
      "id": "6-2s-u4-practice-25-original",
      "sourceItemId": "6-2s-u4-practice-25-original",
      "sourceItemLabel": "확인학습 25번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 26,
      "id": "6-2s-u4-practice-26-original",
      "sourceItemId": "6-2s-u4-practice-26-original",
      "sourceItemLabel": "확인학습 26번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 27,
      "id": "6-2s-u4-practice-27-original",
      "sourceItemId": "6-2s-u4-practice-27-original",
      "sourceItemLabel": "확인학습 27번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 28,
      "id": "6-2s-u4-practice-28-original",
      "sourceItemId": "6-2s-u4-practice-28-original",
      "sourceItemLabel": "확인학습 28번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 29,
      "id": "6-2s-u4-practice-29-original",
      "sourceItemId": "6-2s-u4-practice-29-original",
      "sourceItemLabel": "확인학습 29번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 30,
      "id": "6-2s-u4-practice-30-original",
      "sourceItemId": "6-2s-u4-practice-30-original",
      "sourceItemLabel": "확인학습 30번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 31,
      "id": "6-2s-u4-practice-31-original",
      "sourceItemId": "6-2s-u4-practice-31-original",
      "sourceItemLabel": "확인학습 31번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 32,
      "id": "6-2s-u4-practice-32-original",
      "sourceItemId": "6-2s-u4-practice-32-original",
      "sourceItemLabel": "확인학습 32번",
      "sourcePdfPage": 114,
      "sourcePrintedPage": 121
    },
    {
      "unit": 4,
      "questionNumber": 33,
      "id": "6-2s-u4-practice-33-original",
      "sourceItemId": "6-2s-u4-practice-33-original",
      "sourceItemLabel": "확인학습 33번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 34,
      "id": "6-2s-u4-practice-34-original",
      "sourceItemId": "6-2s-u4-practice-34-original",
      "sourceItemLabel": "확인학습 34번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 35,
      "id": "6-2s-u4-practice-35-original",
      "sourceItemId": "6-2s-u4-practice-35-original",
      "sourceItemLabel": "확인학습 35번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 36,
      "id": "6-2s-u4-practice-36-original",
      "sourceItemId": "6-2s-u4-practice-36-original",
      "sourceItemLabel": "확인학습 36번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 37,
      "id": "6-2s-u4-practice-37-original",
      "sourceItemId": "6-2s-u4-practice-37-original",
      "sourceItemLabel": "확인학습 37번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 38,
      "id": "6-2s-u4-practice-38-original",
      "sourceItemId": "6-2s-u4-practice-38-original",
      "sourceItemLabel": "확인학습 38번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 39,
      "id": "6-2s-u4-practice-39-original",
      "sourceItemId": "6-2s-u4-practice-39-original",
      "sourceItemLabel": "확인학습 39번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 40,
      "id": "6-2s-u4-practice-40-original",
      "sourceItemId": "6-2s-u4-practice-40-original",
      "sourceItemLabel": "확인학습 40번",
      "sourcePdfPage": 115,
      "sourcePrintedPage": 122
    },
    {
      "unit": 4,
      "questionNumber": 41,
      "id": "6-2s-u4-practice-41-original",
      "sourceItemId": "6-2s-u4-practice-41-original",
      "sourceItemLabel": "확인학습 41번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 42,
      "id": "6-2s-u4-practice-42-original",
      "sourceItemId": "6-2s-u4-practice-42-original",
      "sourceItemLabel": "확인학습 42번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 43,
      "id": "6-2s-u4-practice-43-original",
      "sourceItemId": "6-2s-u4-practice-43-original",
      "sourceItemLabel": "확인학습 43번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 44,
      "id": "6-2s-u4-practice-44-original",
      "sourceItemId": "6-2s-u4-practice-44-original",
      "sourceItemLabel": "확인학습 44번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 45,
      "id": "6-2s-u4-practice-45-original",
      "sourceItemId": "6-2s-u4-practice-45-original",
      "sourceItemLabel": "확인학습 45번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 46,
      "id": "6-2s-u4-practice-46-original",
      "sourceItemId": "6-2s-u4-practice-46-original",
      "sourceItemLabel": "확인학습 46번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 47,
      "id": "6-2s-u4-practice-47-original",
      "sourceItemId": "6-2s-u4-practice-47-original",
      "sourceItemLabel": "확인학습 47번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 48,
      "id": "6-2s-u4-practice-48-original",
      "sourceItemId": "6-2s-u4-practice-48-original",
      "sourceItemLabel": "확인학습 48번",
      "sourcePdfPage": 116,
      "sourcePrintedPage": 123
    },
    {
      "unit": 4,
      "questionNumber": 49,
      "id": "6-2s-u4-practice-49-original",
      "sourceItemId": "6-2s-u4-practice-49-original",
      "sourceItemLabel": "확인학습 49번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 50,
      "id": "6-2s-u4-practice-50-original",
      "sourceItemId": "6-2s-u4-practice-50-original",
      "sourceItemLabel": "확인학습 50번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 51,
      "id": "6-2s-u4-practice-51-original",
      "sourceItemId": "6-2s-u4-practice-51-original",
      "sourceItemLabel": "확인학습 51번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 52,
      "id": "6-2s-u4-practice-52-original",
      "sourceItemId": "6-2s-u4-practice-52-original",
      "sourceItemLabel": "확인학습 52번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 53,
      "id": "6-2s-u4-practice-53-original",
      "sourceItemId": "6-2s-u4-practice-53-original",
      "sourceItemLabel": "확인학습 53번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 54,
      "id": "6-2s-u4-practice-54-original",
      "sourceItemId": "6-2s-u4-practice-54-original",
      "sourceItemLabel": "확인학습 54번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 55,
      "id": "6-2s-u4-practice-55-original",
      "sourceItemId": "6-2s-u4-practice-55-original",
      "sourceItemLabel": "확인학습 55번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 56,
      "id": "6-2s-u4-practice-56-original",
      "sourceItemId": "6-2s-u4-practice-56-original",
      "sourceItemLabel": "확인학습 56번",
      "sourcePdfPage": 117,
      "sourcePrintedPage": 124
    },
    {
      "unit": 4,
      "questionNumber": 57,
      "id": "6-2s-u4-practice-57-original",
      "sourceItemId": "6-2s-u4-practice-57-original",
      "sourceItemLabel": "확인학습 57번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 58,
      "id": "6-2s-u4-practice-58-original",
      "sourceItemId": "6-2s-u4-practice-58-original",
      "sourceItemLabel": "확인학습 58번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 59,
      "id": "6-2s-u4-practice-59-original",
      "sourceItemId": "6-2s-u4-practice-59-original",
      "sourceItemLabel": "확인학습 59번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 60,
      "id": "6-2s-u4-practice-60-original",
      "sourceItemId": "6-2s-u4-practice-60-original",
      "sourceItemLabel": "확인학습 60번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 61,
      "id": "6-2s-u4-practice-61-original",
      "sourceItemId": "6-2s-u4-practice-61-original",
      "sourceItemLabel": "확인학습 61번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 62,
      "id": "6-2s-u4-practice-62-original",
      "sourceItemId": "6-2s-u4-practice-62-original",
      "sourceItemLabel": "확인학습 62번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 63,
      "id": "6-2s-u4-practice-63-original",
      "sourceItemId": "6-2s-u4-practice-63-original",
      "sourceItemLabel": "확인학습 63번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 64,
      "id": "6-2s-u4-practice-64-original",
      "sourceItemId": "6-2s-u4-practice-64-original",
      "sourceItemLabel": "확인학습 64번",
      "sourcePdfPage": 118,
      "sourcePrintedPage": 125
    },
    {
      "unit": 4,
      "questionNumber": 65,
      "id": "6-2s-u4-practice-65-original",
      "sourceItemId": "6-2s-u4-practice-65-original",
      "sourceItemLabel": "확인학습 65번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 66,
      "id": "6-2s-u4-practice-66-original",
      "sourceItemId": "6-2s-u4-practice-66-original",
      "sourceItemLabel": "확인학습 66번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 67,
      "id": "6-2s-u4-practice-67-original",
      "sourceItemId": "6-2s-u4-practice-67-original",
      "sourceItemLabel": "확인학습 67번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 68,
      "id": "6-2s-u4-practice-68-original",
      "sourceItemId": "6-2s-u4-practice-68-original",
      "sourceItemLabel": "확인학습 68번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 69,
      "id": "6-2s-u4-practice-69-original",
      "sourceItemId": "6-2s-u4-practice-69-original",
      "sourceItemLabel": "확인학습 69번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 70,
      "id": "6-2s-u4-practice-70-original",
      "sourceItemId": "6-2s-u4-practice-70-original",
      "sourceItemLabel": "확인학습 70번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 71,
      "id": "6-2s-u4-practice-71-original",
      "sourceItemId": "6-2s-u4-practice-71-original",
      "sourceItemLabel": "확인학습 71번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 72,
      "id": "6-2s-u4-practice-72-original",
      "sourceItemId": "6-2s-u4-practice-72-original",
      "sourceItemLabel": "확인학습 72번",
      "sourcePdfPage": 119,
      "sourcePrintedPage": 126
    },
    {
      "unit": 4,
      "questionNumber": 73,
      "id": "6-2s-u4-practice-73-original",
      "sourceItemId": "6-2s-u4-practice-73-original",
      "sourceItemLabel": "확인학습 73번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 74,
      "id": "6-2s-u4-practice-74-original",
      "sourceItemId": "6-2s-u4-practice-74-original",
      "sourceItemLabel": "확인학습 74번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 75,
      "id": "6-2s-u4-practice-75-original",
      "sourceItemId": "6-2s-u4-practice-75-original",
      "sourceItemLabel": "확인학습 75번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 76,
      "id": "6-2s-u4-practice-76-original",
      "sourceItemId": "6-2s-u4-practice-76-original",
      "sourceItemLabel": "확인학습 76번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 77,
      "id": "6-2s-u4-practice-77-original",
      "sourceItemId": "6-2s-u4-practice-77-original",
      "sourceItemLabel": "확인학습 77번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 78,
      "id": "6-2s-u4-practice-78-original",
      "sourceItemId": "6-2s-u4-practice-78-original",
      "sourceItemLabel": "확인학습 78번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 79,
      "id": "6-2s-u4-practice-79-original",
      "sourceItemId": "6-2s-u4-practice-79-original",
      "sourceItemLabel": "확인학습 79번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 80,
      "id": "6-2s-u4-practice-80-original",
      "sourceItemId": "6-2s-u4-practice-80-original",
      "sourceItemLabel": "확인학습 80번",
      "sourcePdfPage": 120,
      "sourcePrintedPage": 127
    },
    {
      "unit": 4,
      "questionNumber": 81,
      "id": "6-2s-u4-practice-81-original",
      "sourceItemId": "6-2s-u4-practice-81-original",
      "sourceItemLabel": "확인학습 81번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 82,
      "id": "6-2s-u4-practice-82-original",
      "sourceItemId": "6-2s-u4-practice-82-original",
      "sourceItemLabel": "확인학습 82번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 83,
      "id": "6-2s-u4-practice-83-original",
      "sourceItemId": "6-2s-u4-practice-83-original",
      "sourceItemLabel": "확인학습 83번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 84,
      "id": "6-2s-u4-practice-84-original",
      "sourceItemId": "6-2s-u4-practice-84-original",
      "sourceItemLabel": "확인학습 84번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 85,
      "id": "6-2s-u4-practice-85-original",
      "sourceItemId": "6-2s-u4-practice-85-original",
      "sourceItemLabel": "확인학습 85번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 86,
      "id": "6-2s-u4-practice-86-original",
      "sourceItemId": "6-2s-u4-practice-86-original",
      "sourceItemLabel": "확인학습 86번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 87,
      "id": "6-2s-u4-practice-87-original",
      "sourceItemId": "6-2s-u4-practice-87-original",
      "sourceItemLabel": "확인학습 87번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 88,
      "id": "6-2s-u4-practice-88-original",
      "sourceItemId": "6-2s-u4-practice-88-original",
      "sourceItemLabel": "확인학습 88번",
      "sourcePdfPage": 121,
      "sourcePrintedPage": 128
    },
    {
      "unit": 4,
      "questionNumber": 89,
      "id": "6-2s-u4-practice-89-original",
      "sourceItemId": "6-2s-u4-practice-89-original",
      "sourceItemLabel": "확인학습 89번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 90,
      "id": "6-2s-u4-practice-90-original",
      "sourceItemId": "6-2s-u4-practice-90-original",
      "sourceItemLabel": "확인학습 90번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 91,
      "id": "6-2s-u4-practice-91-original",
      "sourceItemId": "6-2s-u4-practice-91-original",
      "sourceItemLabel": "확인학습 91번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 92,
      "id": "6-2s-u4-practice-92-original",
      "sourceItemId": "6-2s-u4-practice-92-original",
      "sourceItemLabel": "확인학습 92번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 93,
      "id": "6-2s-u4-practice-93-original",
      "sourceItemId": "6-2s-u4-practice-93-original",
      "sourceItemLabel": "확인학습 93번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 94,
      "id": "6-2s-u4-practice-94-original",
      "sourceItemId": "6-2s-u4-practice-94-original",
      "sourceItemLabel": "확인학습 94번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 95,
      "id": "6-2s-u4-practice-95-original",
      "sourceItemId": "6-2s-u4-practice-95-original",
      "sourceItemLabel": "확인학습 95번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 96,
      "id": "6-2s-u4-practice-96-original",
      "sourceItemId": "6-2s-u4-practice-96-original",
      "sourceItemLabel": "확인학습 96번",
      "sourcePdfPage": 122,
      "sourcePrintedPage": 129
    },
    {
      "unit": 4,
      "questionNumber": 97,
      "id": "6-2s-u4-practice-97-original",
      "sourceItemId": "6-2s-u4-practice-97-original",
      "sourceItemLabel": "확인학습 97번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 98,
      "id": "6-2s-u4-practice-98-original",
      "sourceItemId": "6-2s-u4-practice-98-original",
      "sourceItemLabel": "확인학습 98번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 99,
      "id": "6-2s-u4-practice-99-original",
      "sourceItemId": "6-2s-u4-practice-99-original",
      "sourceItemLabel": "확인학습 99번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 100,
      "id": "6-2s-u4-practice-100-original",
      "sourceItemId": "6-2s-u4-practice-100-original",
      "sourceItemLabel": "확인학습 100번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 101,
      "id": "6-2s-u4-practice-101-original",
      "sourceItemId": "6-2s-u4-practice-101-original",
      "sourceItemLabel": "확인학습 101번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 102,
      "id": "6-2s-u4-practice-102-original",
      "sourceItemId": "6-2s-u4-practice-102-original",
      "sourceItemLabel": "확인학습 102번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 103,
      "id": "6-2s-u4-practice-103-original",
      "sourceItemId": "6-2s-u4-practice-103-original",
      "sourceItemLabel": "확인학습 103번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 104,
      "id": "6-2s-u4-practice-104-original",
      "sourceItemId": "6-2s-u4-practice-104-original",
      "sourceItemLabel": "확인학습 104번",
      "sourcePdfPage": 123,
      "sourcePrintedPage": 130
    },
    {
      "unit": 4,
      "questionNumber": 105,
      "id": "6-2s-u4-practice-105-original",
      "sourceItemId": "6-2s-u4-practice-105-original",
      "sourceItemLabel": "확인학습 105번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 106,
      "id": "6-2s-u4-practice-106-original",
      "sourceItemId": "6-2s-u4-practice-106-original",
      "sourceItemLabel": "확인학습 106번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 107,
      "id": "6-2s-u4-practice-107-original",
      "sourceItemId": "6-2s-u4-practice-107-original",
      "sourceItemLabel": "확인학습 107번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 108,
      "id": "6-2s-u4-practice-108-original",
      "sourceItemId": "6-2s-u4-practice-108-original",
      "sourceItemLabel": "확인학습 108번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 109,
      "id": "6-2s-u4-practice-109-original",
      "sourceItemId": "6-2s-u4-practice-109-original",
      "sourceItemLabel": "확인학습 109번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 110,
      "id": "6-2s-u4-practice-110-original",
      "sourceItemId": "6-2s-u4-practice-110-original",
      "sourceItemLabel": "확인학습 110번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 111,
      "id": "6-2s-u4-practice-111-original",
      "sourceItemId": "6-2s-u4-practice-111-original",
      "sourceItemLabel": "확인학습 111번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 112,
      "id": "6-2s-u4-practice-112-original",
      "sourceItemId": "6-2s-u4-practice-112-original",
      "sourceItemLabel": "확인학습 112번",
      "sourcePdfPage": 124,
      "sourcePrintedPage": 131
    },
    {
      "unit": 4,
      "questionNumber": 113,
      "id": "6-2s-u4-practice-113-original",
      "sourceItemId": "6-2s-u4-practice-113-original",
      "sourceItemLabel": "확인학습 113번",
      "sourcePdfPage": 125,
      "sourcePrintedPage": 132
    },
    {
      "unit": 4,
      "questionNumber": 114,
      "id": "6-2s-u4-practice-114-original",
      "sourceItemId": "6-2s-u4-practice-114-original",
      "sourceItemLabel": "확인학습 114번",
      "sourcePdfPage": 125,
      "sourcePrintedPage": 132
    },
    {
      "unit": 4,
      "questionNumber": 115,
      "id": "6-2s-u4-practice-115-original",
      "sourceItemId": "6-2s-u4-practice-115-original",
      "sourceItemLabel": "확인학습 115번",
      "sourcePdfPage": 125,
      "sourcePrintedPage": 132
    },
    {
      "unit": 4,
      "questionNumber": 116,
      "id": "6-2s-u4-practice-116-original",
      "sourceItemId": "6-2s-u4-practice-116-original",
      "sourceItemLabel": "확인학습 116번",
      "sourcePdfPage": 125,
      "sourcePrintedPage": 132
    },
    {
      "unit": 4,
      "questionNumber": 117,
      "id": "6-2s-u4-practice-117-original",
      "sourceItemId": "6-2s-u4-practice-117-original",
      "sourceItemLabel": "확인학습 117번",
      "sourcePdfPage": 125,
      "sourcePrintedPage": 132
    },
    {
      "unit": 4,
      "questionNumber": 118,
      "id": "6-2s-u4-practice-118-original",
      "sourceItemId": "6-2s-u4-practice-118-original",
      "sourceItemLabel": "확인학습 118번",
      "sourcePdfPage": 125,
      "sourcePrintedPage": 132
    },
    {
      "unit": 5,
      "questionNumber": 1,
      "id": "6-2s-u5-practice-1-original",
      "sourceItemId": "6-2s-u5-practice-1-original",
      "sourceItemLabel": "확인학습 1번",
      "sourcePdfPage": 126,
      "sourcePrintedPage": 133
    },
    {
      "unit": 5,
      "questionNumber": 2,
      "id": "6-2s-u5-practice-2-original",
      "sourceItemId": "6-2s-u5-practice-2-original",
      "sourceItemLabel": "확인학습 2번",
      "sourcePdfPage": 126,
      "sourcePrintedPage": 133
    },
    {
      "unit": 5,
      "questionNumber": 3,
      "id": "6-2s-u5-practice-3-original",
      "sourceItemId": "6-2s-u5-practice-3-original",
      "sourceItemLabel": "확인학습 3번",
      "sourcePdfPage": 126,
      "sourcePrintedPage": 133
    },
    {
      "unit": 5,
      "questionNumber": 4,
      "id": "6-2s-u5-practice-4-original",
      "sourceItemId": "6-2s-u5-practice-4-original",
      "sourceItemLabel": "확인학습 4번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 5,
      "id": "6-2s-u5-practice-5-original",
      "sourceItemId": "6-2s-u5-practice-5-original",
      "sourceItemLabel": "확인학습 5번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 6,
      "id": "6-2s-u5-practice-6-original",
      "sourceItemId": "6-2s-u5-practice-6-original",
      "sourceItemLabel": "확인학습 6번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 7,
      "id": "6-2s-u5-practice-7-original",
      "sourceItemId": "6-2s-u5-practice-7-original",
      "sourceItemLabel": "확인학습 7번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 8,
      "id": "6-2s-u5-practice-8-original",
      "sourceItemId": "6-2s-u5-practice-8-original",
      "sourceItemLabel": "확인학습 8번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 9,
      "id": "6-2s-u5-practice-9-original",
      "sourceItemId": "6-2s-u5-practice-9-original",
      "sourceItemLabel": "확인학습 9번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 10,
      "id": "6-2s-u5-practice-10-original",
      "sourceItemId": "6-2s-u5-practice-10-original",
      "sourceItemLabel": "확인학습 10번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 11,
      "id": "6-2s-u5-practice-11-original",
      "sourceItemId": "6-2s-u5-practice-11-original",
      "sourceItemLabel": "확인학습 11번",
      "sourcePdfPage": 127,
      "sourcePrintedPage": 134
    },
    {
      "unit": 5,
      "questionNumber": 12,
      "id": "6-2s-u5-practice-12-original",
      "sourceItemId": "6-2s-u5-practice-12-original",
      "sourceItemLabel": "확인학습 12번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 13,
      "id": "6-2s-u5-practice-13-original",
      "sourceItemId": "6-2s-u5-practice-13-original",
      "sourceItemLabel": "확인학습 13번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 14,
      "id": "6-2s-u5-practice-14-original",
      "sourceItemId": "6-2s-u5-practice-14-original",
      "sourceItemLabel": "확인학습 14번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 15,
      "id": "6-2s-u5-practice-15-original",
      "sourceItemId": "6-2s-u5-practice-15-original",
      "sourceItemLabel": "확인학습 15번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 16,
      "id": "6-2s-u5-practice-16-original",
      "sourceItemId": "6-2s-u5-practice-16-original",
      "sourceItemLabel": "확인학습 16번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 17,
      "id": "6-2s-u5-practice-17-original",
      "sourceItemId": "6-2s-u5-practice-17-original",
      "sourceItemLabel": "확인학습 17번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 18,
      "id": "6-2s-u5-practice-18-original",
      "sourceItemId": "6-2s-u5-practice-18-original",
      "sourceItemLabel": "확인학습 18번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 19,
      "id": "6-2s-u5-practice-19-original",
      "sourceItemId": "6-2s-u5-practice-19-original",
      "sourceItemLabel": "확인학습 19번",
      "sourcePdfPage": 128,
      "sourcePrintedPage": 135
    },
    {
      "unit": 5,
      "questionNumber": 20,
      "id": "6-2s-u5-practice-20-original",
      "sourceItemId": "6-2s-u5-practice-20-original",
      "sourceItemLabel": "확인학습 20번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 21,
      "id": "6-2s-u5-practice-21-original",
      "sourceItemId": "6-2s-u5-practice-21-original",
      "sourceItemLabel": "확인학습 21번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 22,
      "id": "6-2s-u5-practice-22-original",
      "sourceItemId": "6-2s-u5-practice-22-original",
      "sourceItemLabel": "확인학습 22번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 23,
      "id": "6-2s-u5-practice-23-original",
      "sourceItemId": "6-2s-u5-practice-23-original",
      "sourceItemLabel": "확인학습 23번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 24,
      "id": "6-2s-u5-practice-24-original",
      "sourceItemId": "6-2s-u5-practice-24-original",
      "sourceItemLabel": "확인학습 24번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 25,
      "id": "6-2s-u5-practice-25-original",
      "sourceItemId": "6-2s-u5-practice-25-original",
      "sourceItemLabel": "확인학습 25번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 26,
      "id": "6-2s-u5-practice-26-original",
      "sourceItemId": "6-2s-u5-practice-26-original",
      "sourceItemLabel": "확인학습 26번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 27,
      "id": "6-2s-u5-practice-27-original",
      "sourceItemId": "6-2s-u5-practice-27-original",
      "sourceItemLabel": "확인학습 27번",
      "sourcePdfPage": 129,
      "sourcePrintedPage": 136
    },
    {
      "unit": 5,
      "questionNumber": 28,
      "id": "6-2s-u5-practice-28-original",
      "sourceItemId": "6-2s-u5-practice-28-original",
      "sourceItemLabel": "확인학습 28번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 29,
      "id": "6-2s-u5-practice-29-original",
      "sourceItemId": "6-2s-u5-practice-29-original",
      "sourceItemLabel": "확인학습 29번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 30,
      "id": "6-2s-u5-practice-30-original",
      "sourceItemId": "6-2s-u5-practice-30-original",
      "sourceItemLabel": "확인학습 30번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 31,
      "id": "6-2s-u5-practice-31-original",
      "sourceItemId": "6-2s-u5-practice-31-original",
      "sourceItemLabel": "확인학습 31번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 32,
      "id": "6-2s-u5-practice-32-original",
      "sourceItemId": "6-2s-u5-practice-32-original",
      "sourceItemLabel": "확인학습 32번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 33,
      "id": "6-2s-u5-practice-33-original",
      "sourceItemId": "6-2s-u5-practice-33-original",
      "sourceItemLabel": "확인학습 33번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 34,
      "id": "6-2s-u5-practice-34-original",
      "sourceItemId": "6-2s-u5-practice-34-original",
      "sourceItemLabel": "확인학습 34번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 35,
      "id": "6-2s-u5-practice-35-original",
      "sourceItemId": "6-2s-u5-practice-35-original",
      "sourceItemLabel": "확인학습 35번",
      "sourcePdfPage": 130,
      "sourcePrintedPage": 137
    },
    {
      "unit": 5,
      "questionNumber": 36,
      "id": "6-2s-u5-practice-36-original",
      "sourceItemId": "6-2s-u5-practice-36-original",
      "sourceItemLabel": "확인학습 36번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 37,
      "id": "6-2s-u5-practice-37-original",
      "sourceItemId": "6-2s-u5-practice-37-original",
      "sourceItemLabel": "확인학습 37번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 38,
      "id": "6-2s-u5-practice-38-original",
      "sourceItemId": "6-2s-u5-practice-38-original",
      "sourceItemLabel": "확인학습 38번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 39,
      "id": "6-2s-u5-practice-39-original",
      "sourceItemId": "6-2s-u5-practice-39-original",
      "sourceItemLabel": "확인학습 39번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 40,
      "id": "6-2s-u5-practice-40-original",
      "sourceItemId": "6-2s-u5-practice-40-original",
      "sourceItemLabel": "확인학습 40번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 41,
      "id": "6-2s-u5-practice-41-original",
      "sourceItemId": "6-2s-u5-practice-41-original",
      "sourceItemLabel": "확인학습 41번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 42,
      "id": "6-2s-u5-practice-42-original",
      "sourceItemId": "6-2s-u5-practice-42-original",
      "sourceItemLabel": "확인학습 42번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 43,
      "id": "6-2s-u5-practice-43-original",
      "sourceItemId": "6-2s-u5-practice-43-original",
      "sourceItemLabel": "확인학습 43번",
      "sourcePdfPage": 131,
      "sourcePrintedPage": 138
    },
    {
      "unit": 5,
      "questionNumber": 44,
      "id": "6-2s-u5-practice-44-original",
      "sourceItemId": "6-2s-u5-practice-44-original",
      "sourceItemLabel": "확인학습 44번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 45,
      "id": "6-2s-u5-practice-45-original",
      "sourceItemId": "6-2s-u5-practice-45-original",
      "sourceItemLabel": "확인학습 45번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 46,
      "id": "6-2s-u5-practice-46-original",
      "sourceItemId": "6-2s-u5-practice-46-original",
      "sourceItemLabel": "확인학습 46번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 47,
      "id": "6-2s-u5-practice-47-original",
      "sourceItemId": "6-2s-u5-practice-47-original",
      "sourceItemLabel": "확인학습 47번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 48,
      "id": "6-2s-u5-practice-48-original",
      "sourceItemId": "6-2s-u5-practice-48-original",
      "sourceItemLabel": "확인학습 48번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 49,
      "id": "6-2s-u5-practice-49-original",
      "sourceItemId": "6-2s-u5-practice-49-original",
      "sourceItemLabel": "확인학습 49번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 50,
      "id": "6-2s-u5-practice-50-original",
      "sourceItemId": "6-2s-u5-practice-50-original",
      "sourceItemLabel": "확인학습 50번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 51,
      "id": "6-2s-u5-practice-51-original",
      "sourceItemId": "6-2s-u5-practice-51-original",
      "sourceItemLabel": "확인학습 51번",
      "sourcePdfPage": 132,
      "sourcePrintedPage": 139
    },
    {
      "unit": 5,
      "questionNumber": 52,
      "id": "6-2s-u5-practice-52-original",
      "sourceItemId": "6-2s-u5-practice-52-original",
      "sourceItemLabel": "확인학습 52번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 53,
      "id": "6-2s-u5-practice-53-original",
      "sourceItemId": "6-2s-u5-practice-53-original",
      "sourceItemLabel": "확인학습 53번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 54,
      "id": "6-2s-u5-practice-54-original",
      "sourceItemId": "6-2s-u5-practice-54-original",
      "sourceItemLabel": "확인학습 54번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 55,
      "id": "6-2s-u5-practice-55-original",
      "sourceItemId": "6-2s-u5-practice-55-original",
      "sourceItemLabel": "확인학습 55번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 56,
      "id": "6-2s-u5-practice-56-original",
      "sourceItemId": "6-2s-u5-practice-56-original",
      "sourceItemLabel": "확인학습 56번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 57,
      "id": "6-2s-u5-practice-57-original",
      "sourceItemId": "6-2s-u5-practice-57-original",
      "sourceItemLabel": "확인학습 57번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 58,
      "id": "6-2s-u5-practice-58-original",
      "sourceItemId": "6-2s-u5-practice-58-original",
      "sourceItemLabel": "확인학습 58번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 59,
      "id": "6-2s-u5-practice-59-original",
      "sourceItemId": "6-2s-u5-practice-59-original",
      "sourceItemLabel": "확인학습 59번",
      "sourcePdfPage": 133,
      "sourcePrintedPage": 140
    },
    {
      "unit": 5,
      "questionNumber": 60,
      "id": "6-2s-u5-practice-60-original",
      "sourceItemId": "6-2s-u5-practice-60-original",
      "sourceItemLabel": "확인학습 60번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 61,
      "id": "6-2s-u5-practice-61-original",
      "sourceItemId": "6-2s-u5-practice-61-original",
      "sourceItemLabel": "확인학습 61번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 62,
      "id": "6-2s-u5-practice-62-original",
      "sourceItemId": "6-2s-u5-practice-62-original",
      "sourceItemLabel": "확인학습 62번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 63,
      "id": "6-2s-u5-practice-63-original",
      "sourceItemId": "6-2s-u5-practice-63-original",
      "sourceItemLabel": "확인학습 63번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 64,
      "id": "6-2s-u5-practice-64-original",
      "sourceItemId": "6-2s-u5-practice-64-original",
      "sourceItemLabel": "확인학습 64번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 65,
      "id": "6-2s-u5-practice-65-original",
      "sourceItemId": "6-2s-u5-practice-65-original",
      "sourceItemLabel": "확인학습 65번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 66,
      "id": "6-2s-u5-practice-66-original",
      "sourceItemId": "6-2s-u5-practice-66-original",
      "sourceItemLabel": "확인학습 66번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 67,
      "id": "6-2s-u5-practice-67-original",
      "sourceItemId": "6-2s-u5-practice-67-original",
      "sourceItemLabel": "확인학습 67번",
      "sourcePdfPage": 134,
      "sourcePrintedPage": 141
    },
    {
      "unit": 5,
      "questionNumber": 68,
      "id": "6-2s-u5-practice-68-original",
      "sourceItemId": "6-2s-u5-practice-68-original",
      "sourceItemLabel": "확인학습 68번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 69,
      "id": "6-2s-u5-practice-69-original",
      "sourceItemId": "6-2s-u5-practice-69-original",
      "sourceItemLabel": "확인학습 69번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 70,
      "id": "6-2s-u5-practice-70-original",
      "sourceItemId": "6-2s-u5-practice-70-original",
      "sourceItemLabel": "확인학습 70번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 71,
      "id": "6-2s-u5-practice-71-original",
      "sourceItemId": "6-2s-u5-practice-71-original",
      "sourceItemLabel": "확인학습 71번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 72,
      "id": "6-2s-u5-practice-72-original",
      "sourceItemId": "6-2s-u5-practice-72-original",
      "sourceItemLabel": "확인학습 72번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 73,
      "id": "6-2s-u5-practice-73-original",
      "sourceItemId": "6-2s-u5-practice-73-original",
      "sourceItemLabel": "확인학습 73번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 74,
      "id": "6-2s-u5-practice-74-original",
      "sourceItemId": "6-2s-u5-practice-74-original",
      "sourceItemLabel": "확인학습 74번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 75,
      "id": "6-2s-u5-practice-75-original",
      "sourceItemId": "6-2s-u5-practice-75-original",
      "sourceItemLabel": "확인학습 75번",
      "sourcePdfPage": 135,
      "sourcePrintedPage": 142
    },
    {
      "unit": 5,
      "questionNumber": 76,
      "id": "6-2s-u5-practice-76-original",
      "sourceItemId": "6-2s-u5-practice-76-original",
      "sourceItemLabel": "확인학습 76번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 77,
      "id": "6-2s-u5-practice-77-original",
      "sourceItemId": "6-2s-u5-practice-77-original",
      "sourceItemLabel": "확인학습 77번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 78,
      "id": "6-2s-u5-practice-78-original",
      "sourceItemId": "6-2s-u5-practice-78-original",
      "sourceItemLabel": "확인학습 78번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 79,
      "id": "6-2s-u5-practice-79-original",
      "sourceItemId": "6-2s-u5-practice-79-original",
      "sourceItemLabel": "확인학습 79번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 80,
      "id": "6-2s-u5-practice-80-original",
      "sourceItemId": "6-2s-u5-practice-80-original",
      "sourceItemLabel": "확인학습 80번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 81,
      "id": "6-2s-u5-practice-81-original",
      "sourceItemId": "6-2s-u5-practice-81-original",
      "sourceItemLabel": "확인학습 81번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 82,
      "id": "6-2s-u5-practice-82-original",
      "sourceItemId": "6-2s-u5-practice-82-original",
      "sourceItemLabel": "확인학습 82번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 83,
      "id": "6-2s-u5-practice-83-original",
      "sourceItemId": "6-2s-u5-practice-83-original",
      "sourceItemLabel": "확인학습 83번",
      "sourcePdfPage": 136,
      "sourcePrintedPage": 143
    },
    {
      "unit": 5,
      "questionNumber": 84,
      "id": "6-2s-u5-practice-84-original",
      "sourceItemId": "6-2s-u5-practice-84-original",
      "sourceItemLabel": "확인학습 84번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 85,
      "id": "6-2s-u5-practice-85-original",
      "sourceItemId": "6-2s-u5-practice-85-original",
      "sourceItemLabel": "확인학습 85번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 86,
      "id": "6-2s-u5-practice-86-original",
      "sourceItemId": "6-2s-u5-practice-86-original",
      "sourceItemLabel": "확인학습 86번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 87,
      "id": "6-2s-u5-practice-87-original",
      "sourceItemId": "6-2s-u5-practice-87-original",
      "sourceItemLabel": "확인학습 87번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 88,
      "id": "6-2s-u5-practice-88-original",
      "sourceItemId": "6-2s-u5-practice-88-original",
      "sourceItemLabel": "확인학습 88번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 89,
      "id": "6-2s-u5-practice-89-original",
      "sourceItemId": "6-2s-u5-practice-89-original",
      "sourceItemLabel": "확인학습 89번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 90,
      "id": "6-2s-u5-practice-90-original",
      "sourceItemId": "6-2s-u5-practice-90-original",
      "sourceItemLabel": "확인학습 90번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 91,
      "id": "6-2s-u5-practice-91-original",
      "sourceItemId": "6-2s-u5-practice-91-original",
      "sourceItemLabel": "확인학습 91번",
      "sourcePdfPage": 137,
      "sourcePrintedPage": 144
    },
    {
      "unit": 5,
      "questionNumber": 92,
      "id": "6-2s-u5-practice-92-original",
      "sourceItemId": "6-2s-u5-practice-92-original",
      "sourceItemLabel": "확인학습 92번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 5,
      "questionNumber": 93,
      "id": "6-2s-u5-practice-93-original",
      "sourceItemId": "6-2s-u5-practice-93-original",
      "sourceItemLabel": "확인학습 93번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 5,
      "questionNumber": 94,
      "id": "6-2s-u5-practice-94-original",
      "sourceItemId": "6-2s-u5-practice-94-original",
      "sourceItemLabel": "확인학습 94번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 5,
      "questionNumber": 95,
      "id": "6-2s-u5-practice-95-original",
      "sourceItemId": "6-2s-u5-practice-95-original",
      "sourceItemLabel": "확인학습 95번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 5,
      "questionNumber": 96,
      "id": "6-2s-u5-practice-96-original",
      "sourceItemId": "6-2s-u5-practice-96-original",
      "sourceItemLabel": "확인학습 96번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 5,
      "questionNumber": 97,
      "id": "6-2s-u5-practice-97-original",
      "sourceItemId": "6-2s-u5-practice-97-original",
      "sourceItemLabel": "확인학습 97번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 5,
      "questionNumber": 98,
      "id": "6-2s-u5-practice-98-original",
      "sourceItemId": "6-2s-u5-practice-98-original",
      "sourceItemLabel": "확인학습 98번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 5,
      "questionNumber": 99,
      "id": "6-2s-u5-practice-99-original",
      "sourceItemId": "6-2s-u5-practice-99-original",
      "sourceItemLabel": "확인학습 99번",
      "sourcePdfPage": 138,
      "sourcePrintedPage": 145
    },
    {
      "unit": 6,
      "questionNumber": 1,
      "id": "6-2s-u6-practice-1-original",
      "sourceItemId": "6-2s-u6-practice-1-original",
      "sourceItemLabel": "확인학습 1번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 2,
      "id": "6-2s-u6-practice-2-original",
      "sourceItemId": "6-2s-u6-practice-2-original",
      "sourceItemLabel": "확인학습 2번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 3,
      "id": "6-2s-u6-practice-3-original",
      "sourceItemId": "6-2s-u6-practice-3-original",
      "sourceItemLabel": "확인학습 3번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 4,
      "id": "6-2s-u6-practice-4-original",
      "sourceItemId": "6-2s-u6-practice-4-original",
      "sourceItemLabel": "확인학습 4번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 5,
      "id": "6-2s-u6-practice-5-original",
      "sourceItemId": "6-2s-u6-practice-5-original",
      "sourceItemLabel": "확인학습 5번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 6,
      "id": "6-2s-u6-practice-6-original",
      "sourceItemId": "6-2s-u6-practice-6-original",
      "sourceItemLabel": "확인학습 6번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 7,
      "id": "6-2s-u6-practice-7-original",
      "sourceItemId": "6-2s-u6-practice-7-original",
      "sourceItemLabel": "확인학습 7번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 8,
      "id": "6-2s-u6-practice-8-original",
      "sourceItemId": "6-2s-u6-practice-8-original",
      "sourceItemLabel": "확인학습 8번",
      "sourcePdfPage": 139,
      "sourcePrintedPage": 146
    },
    {
      "unit": 6,
      "questionNumber": 9,
      "id": "6-2s-u6-practice-9-original",
      "sourceItemId": "6-2s-u6-practice-9-original",
      "sourceItemLabel": "확인학습 9번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 10,
      "id": "6-2s-u6-practice-10-original",
      "sourceItemId": "6-2s-u6-practice-10-original",
      "sourceItemLabel": "확인학습 10번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 11,
      "id": "6-2s-u6-practice-11-original",
      "sourceItemId": "6-2s-u6-practice-11-original",
      "sourceItemLabel": "확인학습 11번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 12,
      "id": "6-2s-u6-practice-12-original",
      "sourceItemId": "6-2s-u6-practice-12-original",
      "sourceItemLabel": "확인학습 12번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 13,
      "id": "6-2s-u6-practice-13-original",
      "sourceItemId": "6-2s-u6-practice-13-original",
      "sourceItemLabel": "확인학습 13번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 14,
      "id": "6-2s-u6-practice-14-original",
      "sourceItemId": "6-2s-u6-practice-14-original",
      "sourceItemLabel": "확인학습 14번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 15,
      "id": "6-2s-u6-practice-15-original",
      "sourceItemId": "6-2s-u6-practice-15-original",
      "sourceItemLabel": "확인학습 15번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 16,
      "id": "6-2s-u6-practice-16-original",
      "sourceItemId": "6-2s-u6-practice-16-original",
      "sourceItemLabel": "확인학습 16번",
      "sourcePdfPage": 140,
      "sourcePrintedPage": 147
    },
    {
      "unit": 6,
      "questionNumber": 17,
      "id": "6-2s-u6-practice-17-original",
      "sourceItemId": "6-2s-u6-practice-17-original",
      "sourceItemLabel": "확인학습 17번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 18,
      "id": "6-2s-u6-practice-18-original",
      "sourceItemId": "6-2s-u6-practice-18-original",
      "sourceItemLabel": "확인학습 18번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 19,
      "id": "6-2s-u6-practice-19-original",
      "sourceItemId": "6-2s-u6-practice-19-original",
      "sourceItemLabel": "확인학습 19번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 20,
      "id": "6-2s-u6-practice-20-original",
      "sourceItemId": "6-2s-u6-practice-20-original",
      "sourceItemLabel": "확인학습 20번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 21,
      "id": "6-2s-u6-practice-21-original",
      "sourceItemId": "6-2s-u6-practice-21-original",
      "sourceItemLabel": "확인학습 21번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 22,
      "id": "6-2s-u6-practice-22-original",
      "sourceItemId": "6-2s-u6-practice-22-original",
      "sourceItemLabel": "확인학습 22번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 23,
      "id": "6-2s-u6-practice-23-original",
      "sourceItemId": "6-2s-u6-practice-23-original",
      "sourceItemLabel": "확인학습 23번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 24,
      "id": "6-2s-u6-practice-24-original",
      "sourceItemId": "6-2s-u6-practice-24-original",
      "sourceItemLabel": "확인학습 24번",
      "sourcePdfPage": 141,
      "sourcePrintedPage": 148
    },
    {
      "unit": 6,
      "questionNumber": 25,
      "id": "6-2s-u6-practice-25-original",
      "sourceItemId": "6-2s-u6-practice-25-original",
      "sourceItemLabel": "확인학습 25번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 26,
      "id": "6-2s-u6-practice-26-original",
      "sourceItemId": "6-2s-u6-practice-26-original",
      "sourceItemLabel": "확인학습 26번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 27,
      "id": "6-2s-u6-practice-27-original",
      "sourceItemId": "6-2s-u6-practice-27-original",
      "sourceItemLabel": "확인학습 27번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 28,
      "id": "6-2s-u6-practice-28-original",
      "sourceItemId": "6-2s-u6-practice-28-original",
      "sourceItemLabel": "확인학습 28번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 29,
      "id": "6-2s-u6-practice-29-original",
      "sourceItemId": "6-2s-u6-practice-29-original",
      "sourceItemLabel": "확인학습 29번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 30,
      "id": "6-2s-u6-practice-30-original",
      "sourceItemId": "6-2s-u6-practice-30-original",
      "sourceItemLabel": "확인학습 30번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 31,
      "id": "6-2s-u6-practice-31-original",
      "sourceItemId": "6-2s-u6-practice-31-original",
      "sourceItemLabel": "확인학습 31번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 32,
      "id": "6-2s-u6-practice-32-original",
      "sourceItemId": "6-2s-u6-practice-32-original",
      "sourceItemLabel": "확인학습 32번",
      "sourcePdfPage": 142,
      "sourcePrintedPage": 149
    },
    {
      "unit": 6,
      "questionNumber": 33,
      "id": "6-2s-u6-practice-33-original",
      "sourceItemId": "6-2s-u6-practice-33-original",
      "sourceItemLabel": "확인학습 33번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 34,
      "id": "6-2s-u6-practice-34-original",
      "sourceItemId": "6-2s-u6-practice-34-original",
      "sourceItemLabel": "확인학습 34번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 35,
      "id": "6-2s-u6-practice-35-original",
      "sourceItemId": "6-2s-u6-practice-35-original",
      "sourceItemLabel": "확인학습 35번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 36,
      "id": "6-2s-u6-practice-36-original",
      "sourceItemId": "6-2s-u6-practice-36-original",
      "sourceItemLabel": "확인학습 36번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 37,
      "id": "6-2s-u6-practice-37-original",
      "sourceItemId": "6-2s-u6-practice-37-original",
      "sourceItemLabel": "확인학습 37번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 38,
      "id": "6-2s-u6-practice-38-original",
      "sourceItemId": "6-2s-u6-practice-38-original",
      "sourceItemLabel": "확인학습 38번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 39,
      "id": "6-2s-u6-practice-39-original",
      "sourceItemId": "6-2s-u6-practice-39-original",
      "sourceItemLabel": "확인학습 39번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 40,
      "id": "6-2s-u6-practice-40-original",
      "sourceItemId": "6-2s-u6-practice-40-original",
      "sourceItemLabel": "확인학습 40번",
      "sourcePdfPage": 143,
      "sourcePrintedPage": 150
    },
    {
      "unit": 6,
      "questionNumber": 41,
      "id": "6-2s-u6-practice-41-original",
      "sourceItemId": "6-2s-u6-practice-41-original",
      "sourceItemLabel": "확인학습 41번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 42,
      "id": "6-2s-u6-practice-42-original",
      "sourceItemId": "6-2s-u6-practice-42-original",
      "sourceItemLabel": "확인학습 42번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 43,
      "id": "6-2s-u6-practice-43-original",
      "sourceItemId": "6-2s-u6-practice-43-original",
      "sourceItemLabel": "확인학습 43번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 44,
      "id": "6-2s-u6-practice-44-original",
      "sourceItemId": "6-2s-u6-practice-44-original",
      "sourceItemLabel": "확인학습 44번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 45,
      "id": "6-2s-u6-practice-45-original",
      "sourceItemId": "6-2s-u6-practice-45-original",
      "sourceItemLabel": "확인학습 45번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 46,
      "id": "6-2s-u6-practice-46-original",
      "sourceItemId": "6-2s-u6-practice-46-original",
      "sourceItemLabel": "확인학습 46번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 47,
      "id": "6-2s-u6-practice-47-original",
      "sourceItemId": "6-2s-u6-practice-47-original",
      "sourceItemLabel": "확인학습 47번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 48,
      "id": "6-2s-u6-practice-48-original",
      "sourceItemId": "6-2s-u6-practice-48-original",
      "sourceItemLabel": "확인학습 48번",
      "sourcePdfPage": 144,
      "sourcePrintedPage": 151
    },
    {
      "unit": 6,
      "questionNumber": 49,
      "id": "6-2s-u6-practice-49-original",
      "sourceItemId": "6-2s-u6-practice-49-original",
      "sourceItemLabel": "확인학습 49번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 50,
      "id": "6-2s-u6-practice-50-original",
      "sourceItemId": "6-2s-u6-practice-50-original",
      "sourceItemLabel": "확인학습 50번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 51,
      "id": "6-2s-u6-practice-51-original",
      "sourceItemId": "6-2s-u6-practice-51-original",
      "sourceItemLabel": "확인학습 51번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 52,
      "id": "6-2s-u6-practice-52-original",
      "sourceItemId": "6-2s-u6-practice-52-original",
      "sourceItemLabel": "확인학습 52번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 53,
      "id": "6-2s-u6-practice-53-original",
      "sourceItemId": "6-2s-u6-practice-53-original",
      "sourceItemLabel": "확인학습 53번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 54,
      "id": "6-2s-u6-practice-54-original",
      "sourceItemId": "6-2s-u6-practice-54-original",
      "sourceItemLabel": "확인학습 54번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 55,
      "id": "6-2s-u6-practice-55-original",
      "sourceItemId": "6-2s-u6-practice-55-original",
      "sourceItemLabel": "확인학습 55번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 56,
      "id": "6-2s-u6-practice-56-original",
      "sourceItemId": "6-2s-u6-practice-56-original",
      "sourceItemLabel": "확인학습 56번",
      "sourcePdfPage": 145,
      "sourcePrintedPage": 152
    },
    {
      "unit": 6,
      "questionNumber": 57,
      "id": "6-2s-u6-practice-57-original",
      "sourceItemId": "6-2s-u6-practice-57-original",
      "sourceItemLabel": "확인학습 57번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 58,
      "id": "6-2s-u6-practice-58-original",
      "sourceItemId": "6-2s-u6-practice-58-original",
      "sourceItemLabel": "확인학습 58번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 59,
      "id": "6-2s-u6-practice-59-original",
      "sourceItemId": "6-2s-u6-practice-59-original",
      "sourceItemLabel": "확인학습 59번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 60,
      "id": "6-2s-u6-practice-60-original",
      "sourceItemId": "6-2s-u6-practice-60-original",
      "sourceItemLabel": "확인학습 60번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 61,
      "id": "6-2s-u6-practice-61-original",
      "sourceItemId": "6-2s-u6-practice-61-original",
      "sourceItemLabel": "확인학습 61번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 62,
      "id": "6-2s-u6-practice-62-original",
      "sourceItemId": "6-2s-u6-practice-62-original",
      "sourceItemLabel": "확인학습 62번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 63,
      "id": "6-2s-u6-practice-63-original",
      "sourceItemId": "6-2s-u6-practice-63-original",
      "sourceItemLabel": "확인학습 63번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 64,
      "id": "6-2s-u6-practice-64-original",
      "sourceItemId": "6-2s-u6-practice-64-original",
      "sourceItemLabel": "확인학습 64번",
      "sourcePdfPage": 146,
      "sourcePrintedPage": 153
    },
    {
      "unit": 6,
      "questionNumber": 65,
      "id": "6-2s-u6-practice-65-original",
      "sourceItemId": "6-2s-u6-practice-65-original",
      "sourceItemLabel": "확인학습 65번",
      "sourcePdfPage": 147,
      "sourcePrintedPage": 154
    },
    {
      "unit": 6,
      "questionNumber": 66,
      "id": "6-2s-u6-practice-66-original",
      "sourceItemId": "6-2s-u6-practice-66-original",
      "sourceItemLabel": "확인학습 66번",
      "sourcePdfPage": 147,
      "sourcePrintedPage": 154
    },
    {
      "unit": 6,
      "questionNumber": 67,
      "id": "6-2s-u6-practice-67-original",
      "sourceItemId": "6-2s-u6-practice-67-original",
      "sourceItemLabel": "확인학습 67번",
      "sourcePdfPage": 147,
      "sourcePrintedPage": 154
    },
    {
      "unit": 6,
      "questionNumber": 68,
      "id": "6-2s-u6-practice-68-original",
      "sourceItemId": "6-2s-u6-practice-68-original",
      "sourceItemLabel": "확인학습 68번",
      "sourcePdfPage": 147,
      "sourcePrintedPage": 154
    },
    {
      "unit": 6,
      "questionNumber": 69,
      "id": "6-2s-u6-practice-69-original",
      "sourceItemId": "6-2s-u6-practice-69-original",
      "sourceItemLabel": "확인학습 69번",
      "sourcePdfPage": 147,
      "sourcePrintedPage": 154
    },
    {
      "unit": 6,
      "questionNumber": 70,
      "id": "6-2s-u6-practice-70-original",
      "sourceItemId": "6-2s-u6-practice-70-original",
      "sourceItemLabel": "확인학습 70번",
      "sourcePdfPage": 147,
      "sourcePrintedPage": 154
    },
    {
      "unit": 6,
      "questionNumber": 71,
      "id": "6-2s-u6-practice-71-original",
      "sourceItemId": "6-2s-u6-practice-71-original",
      "sourceItemLabel": "확인학습 71번",
      "sourcePdfPage": 147,
      "sourcePrintedPage": 154
    }
  ]
};
  const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
  if (!semester) return;
  for (let unitNo = 1; unitNo <= 6; unitNo++) {
    const unit = semester.units.find(item => item.book === "silryeok" && item.number === unitNo);
    if (!unit || unit.subunits.some(group => group.id === `${unit.id}-practice`)) continue;
    const types = data.units.filter(item => item.unit === unitNo).map(item => ({
      id: item.id, number: item.questionNumber, typeNumber: item.questionNumber,
      book: "silryeok", sourceTier: "silryeok", difficultyBand: 0,
      name: item.sourceItemLabel, label: item.sourceItemLabel,
      sourceItemId: item.sourceItemId, sourceItemLabel: item.sourceItemLabel, sourceSection: "practice",
      sourcePdfPage: item.sourcePdfPage, sourcePrintedPage: item.sourcePrintedPage,
      sourceVerified: false, publisherAnswerVerified: false, independentAnswerVerified: false,
      copyOfTypeId: null, copyRelation: null, reviewLocked: true, reviewReason: data.reviewReason,
      generationMode: "review-locked", verifiedVariantCount: 0, verifiedVariantTarget: 0,
      answerVisualRequired: false, answerVisualStatus: "locked"
    }));
    unit.subunits.push({ id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types });
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 4 (coverage 잠금 순서 앞 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH4 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e6-mission-2", candidateTypeId: "6-2-u1-e6-mission-2", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e6-mission-3", candidateTypeId: "6-2-u1-e6-mission-3", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e6-mission-4", candidateTypeId: "6-2-u1-e6-mission-4", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e6-mission-5", candidateTypeId: "6-2-u1-e6-mission-5", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e6-mission-6", candidateTypeId: "6-2-u1-e6-mission-6", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-1-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 여러 소문항의 책 필기 답 중 독립 계산과 일치하지 않는 항목이 있습니다." },
    { sourceItemId: "6-2s-u1-practice-2-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: "" },
    { sourceItemId: "6-2s-u1-practice-3-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: "" },
    { sourceItemId: "6-2s-u1-practice-4-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-5-original", candidateTypeId: null, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 수직선의 기호 위치를 확정할 수 없어 독립 계산과 필기 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-6-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-7-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-8-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-9-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-10-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-11-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-12-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-13-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "ordered-list", reason: "확인 필요: 책의 필기 기호 순서가 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-14-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-15-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-16-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-17-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-18-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-19-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-20-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 86,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 84,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 85,
    fixedOriginalVerifiedItems: 67,
    verifiedCopiedItems: 1,
    lockedItems: 866,
    handwrittenAnswerMismatches: 10,
    handwrittenAnswerUnclear: 8
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 4차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []).find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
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
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 5 (남은 잠금 순서 앞 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH5 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e1-exploration", candidateTypeId: "6-2-u1-e1-exploration", verified: false, independent: true, handwriting: "unclear", contract: "multi-part-open-response", reason: "확인 필요: 자유응답 소문항의 답 형식을 책 필기만으로 확정할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e1-example-2", candidateTypeId: "6-2-u1-e1-example-2", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e1-mission-5", candidateTypeId: "6-2-u1-e1-mission-5", verified: false, independent: false, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 인쇄 조건과 책의 필기 풀이가 서로 맞지 않습니다." },
    { sourceItemId: "6-2s-u1-e2-exploration", candidateTypeId: "6-2-u1-e2-exploration", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e2-example-2", candidateTypeId: "6-2-u1-e2-example-2", verified: false, independent: true, handwriting: "conflict", contract: "ordered-pair", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e2-example-4", candidateTypeId: "6-2-u1-e2-example-4", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e3-example-3", candidateTypeId: "6-2-u1-e3-example-3", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답과 풀이를 판독할 수 없어 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e5-example-4", candidateTypeId: "6-2-u1-e5-example-4", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-exploration", candidateTypeId: "6-2-u1-e6-exploration", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e6-example-2", candidateTypeId: "6-2-u1-e6-example-2", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e6-example-3", candidateTypeId: "6-2-u1-e6-example-3", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-example-4", candidateTypeId: "6-2-u1-e6-example-4", verified: false, independent: true, handwriting: "unclear", contract: "ordered-list", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-mission-4", candidateTypeId: "6-2-u1-e6-mission-4", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-1-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 여러 소문항의 책 필기 답 중 독립 계산과 일치하지 않는 항목이 있습니다." },
    { sourceItemId: "6-2s-u1-practice-5-original", candidateTypeId: null, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 수직선의 기호 위치를 확정할 수 없어 독립 계산과 필기 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-7-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-9-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-13-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "ordered-list", reason: "확인 필요: 책의 필기 기호 순서가 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-21-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-22-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-23-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-24-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-25-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-26-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-27-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 93,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 91,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 92,
    fixedOriginalVerifiedItems: 74,
    verifiedCopiedItems: 1,
    lockedItems: 859,
    handwrittenAnswerMismatches: 10,
    handwrittenAnswerUnclear: 8
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 5차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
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
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 6 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH6 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const priorLocked = (root.HSE_SILRYEOK_BATCH5?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item }));
  if (priorLocked.length !== 18) throw new Error("6-2 실력 6차 묶음의 앞선 확인 필요 항목 18개를 찾지 못했습니다.");

  const newItems = [
    { sourceItemId: "6-2s-u1-practice-28-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-29-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: ㉡ 수도의 채움 시간이 필기 표시와 겹쳐 판독되지 않아 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-30-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-31-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 필기 표시와 겹친 첫 계산식의 인쇄 분수 구조를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-32-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 인쇄식 일부를 판독할 수 없어 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-33-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-34-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 분모의 첫 수를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." }
  ];

  const items = [...priorLocked, ...newItems];
  const integrityPatch = {
    itemsDirectlyCompared: 100,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 94,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 95,
    fixedOriginalVerifiedItems: 75,
    verifiedCopiedItems: 1,
    lockedItems: 858,
    handwrittenAnswerMismatches: 11,
    handwrittenAnswerUnclear: 13
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 6차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 7 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH7 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const priorLocked = (root.HSE_SILRYEOK_BATCH6?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item }));
  if (priorLocked.length !== 24) throw new Error("6-2 실력 7차 묶음의 앞선 확인 필요 항목 24개를 찾지 못했습니다.");

  const newItems = [
    { sourceItemId: "6-2s-u1-practice-35-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" }
  ];

  const items = [...priorLocked, ...newItems];
  const integrityPatch = {
    itemsDirectlyCompared: 101,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 95,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 96,
    fixedOriginalVerifiedItems: 76,
    verifiedCopiedItems: 1,
    lockedItems: 857,
    handwrittenAnswerMismatches: 11,
    handwrittenAnswerUnclear: 13
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 7차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 8 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH8 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e1-exploration", candidateTypeId: "6-2-u1-e1-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "multi-part-open-response", reason: "확인 필요: 자유응답 소문항의 답 형식을 책 필기만으로 확정할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e1-example-2", candidateTypeId: "6-2-u1-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e1-mission-5", candidateTypeId: "6-2-u1-e1-mission-5", sourceReadable: true, verified: false, independent: false, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 인쇄 조건과 책의 필기 풀이가 서로 맞지 않아 답을 확정할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-exploration", candidateTypeId: "6-2-u1-e2-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 대조를 완료하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-example-2", candidateTypeId: "6-2-u1-e2-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "ordered-pair", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-example-4", candidateTypeId: "6-2-u1-e2-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e3-example-3", candidateTypeId: "6-2-u1-e3-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답과 풀이를 판독할 수 없어 대조를 완료하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e5-example-4", candidateTypeId: "6-2-u1-e5-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-exploration", candidateTypeId: "6-2-u1-e6-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-2", candidateTypeId: "6-2-u1-e6-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-3", candidateTypeId: "6-2-u1-e6-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-4", candidateTypeId: "6-2-u1-e6-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-list", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-mission-4", candidateTypeId: "6-2-u1-e6-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-practice-1-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 여러 소문항의 책 필기 답 중 독립 계산과 일치하지 않는 항목이 있습니다." },
    { sourceItemId: "6-2s-u1-practice-5-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 수직선의 기호 위치를 확정할 수 없어 독립 계산과 필기 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-7-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-9-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-13-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "ordered-list", reason: "확인 필요: 책의 필기 기호 순서가 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-29-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 인쇄 조건 일부가 필기 표시와 겹쳐 정확한 문항 전사와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-30-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-31-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 필기 표시와 겹친 첫 계산식의 인쇄 분수 구조를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-32-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 인쇄식 일부를 판독할 수 없어 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-33-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-34-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 분모의 첫 수를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-36-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 102,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 96,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 97,
    fixedOriginalVerifiedItems: 77,
    verifiedCopiedItems: 1,
    lockedItems: 856,
    handwrittenAnswerMismatches: 11,
    handwrittenAnswerUnclear: 13
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 8차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 9 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH9 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e1-exploration", candidateTypeId: "6-2-u1-e1-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "multi-part-open-response", reason: "확인 필요: 자유응답 소문항의 답 형식을 책 필기만으로 확정할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e1-example-2", candidateTypeId: "6-2-u1-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e1-mission-5", candidateTypeId: "6-2-u1-e1-mission-5", sourceReadable: true, verified: false, independent: false, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 인쇄 조건과 책의 필기 풀이가 서로 맞지 않아 답을 확정할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-exploration", candidateTypeId: "6-2-u1-e2-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 대조를 완료하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-example-2", candidateTypeId: "6-2-u1-e2-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "ordered-pair", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-example-4", candidateTypeId: "6-2-u1-e2-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e3-example-3", candidateTypeId: "6-2-u1-e3-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답과 풀이를 판독할 수 없어 대조를 완료하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e5-example-4", candidateTypeId: "6-2-u1-e5-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-exploration", candidateTypeId: "6-2-u1-e6-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-2", candidateTypeId: "6-2-u1-e6-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-3", candidateTypeId: "6-2-u1-e6-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-4", candidateTypeId: "6-2-u1-e6-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-list", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-mission-4", candidateTypeId: "6-2-u1-e6-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-practice-1-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 여러 소문항의 책 필기 답 중 독립 계산과 일치하지 않는 항목이 있습니다." },
    { sourceItemId: "6-2s-u1-practice-5-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 수직선의 기호 위치를 확정할 수 없어 독립 계산과 필기 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-7-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-9-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-13-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "ordered-list", reason: "확인 필요: 책의 필기 기호 순서가 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-29-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 인쇄 조건 일부가 필기 표시와 겹쳐 정확한 문항 전사와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-30-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-31-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 필기 표시와 겹친 첫 계산식의 인쇄 분수 구조를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-32-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 인쇄식 일부를 판독할 수 없어 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-33-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-34-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 분모의 첫 수를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-37-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 인쇄식 일부를 판독할 수 없어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 고정 등록·출제 보류." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 103,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 96,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 97,
    fixedOriginalVerifiedItems: 77,
    verifiedCopiedItems: 1,
    lockedItems: 856,
    handwrittenAnswerMismatches: 11,
    handwrittenAnswerUnclear: 14
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 9차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 10 (잠금 순서 상위 25개 재대조).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH10 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e1-exploration", candidateTypeId: "6-2-u1-e1-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "multi-part-open-response", reason: "확인 필요: 자유응답 소문항의 답 형식을 책 필기만으로 확정할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e1-example-2", candidateTypeId: "6-2-u1-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e1-mission-5", candidateTypeId: "6-2-u1-e1-mission-5", sourceReadable: true, verified: false, independent: false, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 인쇄 조건과 책의 필기 풀이가 서로 맞지 않아 답을 확정할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-exploration", candidateTypeId: "6-2-u1-e2-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 대조를 완료하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-example-2", candidateTypeId: "6-2-u1-e2-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "ordered-pair", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e2-example-4", candidateTypeId: "6-2-u1-e2-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e3-example-3", candidateTypeId: "6-2-u1-e3-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답과 풀이를 판독할 수 없어 대조를 완료하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e5-example-4", candidateTypeId: "6-2-u1-e5-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-exploration", candidateTypeId: "6-2-u1-e6-exploration", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-2", candidateTypeId: "6-2-u1-e6-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-3", candidateTypeId: "6-2-u1-e6-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-example-4", candidateTypeId: "6-2-u1-e6-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-list", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-e6-mission-4", candidateTypeId: "6-2-u1-e6-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u1-practice-1-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 여러 소문항의 책 필기 답 중 독립 계산과 일치하지 않는 항목이 있습니다." },
    { sourceItemId: "6-2s-u1-practice-5-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 수직선의 기호 위치를 확정할 수 없어 독립 계산과 필기 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-7-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-9-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-13-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "ordered-list", reason: "확인 필요: 책의 필기 기호 순서가 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-29-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 인쇄 조건 일부가 필기 표시와 겹쳐 정확한 문항 전사와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-30-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-31-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 필기 표시와 겹친 첫 계산식의 인쇄 분수 구조를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-32-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 인쇄식 일부를 판독할 수 없어 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-33-original", candidateTypeId: null, verified: false, sourceReadable: true, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-34-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 분모의 첫 수를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-37-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 인쇄식 일부를 판독할 수 없어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 고정 등록·출제 보류." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 103,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 96,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 97,
    fixedOriginalVerifiedItems: 77,
    verifiedCopiedItems: 1,
    lockedItems: 856,
    handwrittenAnswerMismatches: 11,
    handwrittenAnswerUnclear: 14
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 10차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 11 (잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH11 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 문장·수·단위·답 형식을 대조했고 독립 계산과 필기 답이 일치합니다. 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const verifiedCandidateMismatchReason = "원문 문장·수·단위·답 형식을 대조했고 독립 계산과 필기 답이 일치합니다. 심화 생성 후보가 원문과 달라 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e1-example-1", candidateTypeId: "6-2-u2-e1-example-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-choice", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-example-3", candidateTypeId: "6-2-u2-e1-example-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택을 확정할 수 없어 독립 계산과 책의 필기 답을 대조하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-2", candidateTypeId: "6-2-u2-e1-mission-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e2-exploration", candidateTypeId: "6-2-u2-e2-exploration", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-1", candidateTypeId: "6-2-u2-e2-example-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-2", candidateTypeId: "6-2-u2-e2-example-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-3", candidateTypeId: "6-2-u2-e2-example-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e2-mission-1", candidateTypeId: "6-2-u2-e2-mission-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-2", candidateTypeId: "6-2-u2-e2-mission-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-3", candidateTypeId: "6-2-u2-e2-mission-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-4", candidateTypeId: "6-2-u2-e2-mission-4", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-5", candidateTypeId: "6-2-u2-e2-mission-5", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답에 서로 다른 수정 흔적이 있어 최종 답을 판독할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e3-exploration-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e3-exploration-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e3-exploration-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 128,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 118,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 82,
    fixedOriginalItems: 119,
    fixedOriginalVerifiedItems: 94,
    verifiedCopiedItems: 1,
    lockedItems: 839,
    handwrittenAnswerMismatches: 14,
    handwrittenAnswerUnclear: 19
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 11차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 12 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH12 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택의 필기 흔적을 하나로 확정할 수 없어 책의 답과 대조하지 못했습니다. 원문 고정 지문을 재대조했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기에 서로 다른 수정 흔적이 남아 최종 답을 확정할 수 없습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 필기 답의 단위·표현이 인쇄된 요구 형식 및 독립 계산과 일치하지 않습니다. 원문 고정 지문은 등록했으며 출제 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 독립 계산은 완료했으나 책에서 최종 개수 답을 확인하지 못해 대조를 마치지 못했습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 규칙 정의와 계산식 일부를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e3-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e3-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e3-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e3-mission-5", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가능한 수의 개수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e3-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 상자 채우기 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e4-exploration-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-exploration-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 계산표 가운데 필기 답이 독립 계산한 나머지와 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e4-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가장 큰 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-e4-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 145,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 134,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 82,
    fixedOriginalItems: 135,
    fixedOriginalVerifiedItems: 102,
    verifiedCopiedItems: 1,
    lockedItems: 831,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 23
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 12차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 13 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH13 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const reconfirmed = " 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택의 필기 흔적을 하나로 확정할 수 없어 책의 답과 대조하지 못했습니다. 원문 고정 지문을 재대조했고 심화 생성 후보는 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기에 서로 다른 수정 흔적이 남아 최종 답을 확정할 수 없습니다. 원문 고정 지문을 재대조했고 심화 생성 후보도 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 필기 답의 단위·표현이 인쇄된 요구 형식과 독립 계산 결과에 맞지 않습니다. 원문 고정 지문을 등록하고 출제 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 독립 계산은 했으나 책에서 최종 답을 확인하지 못해 대조를 완료하지 못했습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 규칙 정의와 계산식 일부를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-5", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가능한 수의 개수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 상자 채우기 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 계산표 가운데 필기 답이 독립 계산한 나머지와 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가장 큰 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e4-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-exploration-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 153,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 142,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 82,
    fixedOriginalItems: 143,
    fixedOriginalVerifiedItems: 110,
    verifiedCopiedItems: 1,
    lockedItems: 823,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 23
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 13차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 14 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH14 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const reconfirmed = " 2026-12-13 묶음 4 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 등록과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택의 필기 흔적을 하나로 확정할 수 없어 책의 답과 대조하지 못했습니다. 원문 고정 등록과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 등록과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 등록과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기에 서로 다른 수정 흔적이 남아 최종 답을 확정할 수 없습니다. 원문 고정 등록과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 필기 답의 단위·표현이 인쇄된 요구 형식 및 독립 계산과 맞지 않습니다. 원문 고정 지문을 등록하고 출제 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 독립 계산은 완료했으나 책에서 최종 답을 확인하지 못해 대조를 마치지 못했습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 규칙 정의와 계산식 일부를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-5", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 개수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 상자 채우기 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 계산표 가운데 필기 답이 독립 계산한 나머지와 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가장 큰 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e5-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e5-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 161,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 150,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 82,
    fixedOriginalItems: 151,
    fixedOriginalVerifiedItems: 118,
    verifiedCopiedItems: 1,
    lockedItems: 815,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 23
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 14차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 15 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH15 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 심화 생성 후보는 원문과 달라 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const reconfirmed = " 2026-12-13 묶음 5 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택의 필기 흔적을 하나로 확정할 수 없어 책의 답과 대조하지 못했습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기에 서로 다른 수정 흔적이 남아 최종 답을 확정할 수 없습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 필기 답의 단위·표현이 인쇄된 요구 형식 및 독립 계산과 맞지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 독립 계산은 완료했으나 책에서 최종 답을 확인하지 못해 대조를 마치지 못했습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 규칙 정의와 계산식 일부를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-5", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가능한 수의 개수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 상자 채우기 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 계산표 가운데 필기 답이 독립 계산한 나머지와 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가장 큰 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e6-exploration-1", candidateTypeId: "6-2-u2-e6-exploration-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-example-1", candidateTypeId: "6-2-u2-e6-example-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-example-2", candidateTypeId: "6-2-u2-e6-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-example-3", candidateTypeId: "6-2-u2-e6-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-example-4", candidateTypeId: "6-2-u2-e6-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사·그림과 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-mission-1", candidateTypeId: "6-2-u2-e6-mission-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-mission-2", candidateTypeId: "6-2-u2-e6-mission-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-mission-3", candidateTypeId: "6-2-u2-e6-mission-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 169,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 158,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 159,
    fixedOriginalVerifiedItems: 122,
    verifiedCopiedItems: 1,
    lockedItems: 811,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 27
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 15차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 16 (잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH16 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const reconfirmed = " 2026-12-13 묶음 16 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택의 필기 흔적을 하나로 확정할 수 없어 책의 답과 대조하지 못했습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기에 서로 다른 수정 흔적이 남아 최종 답을 확정할 수 없습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 필기 답의 단위·표현이 인쇄된 요구 형식 및 독립 계산과 맞지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 독립 계산은 완료했으나 책에서 최종 답을 확인하지 못해 대조를 마치지 못했습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 규칙 정의와 계산식 일부를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-5", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가능한 수의 개수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 상자 채우기 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 계산표 가운데 필기 답이 독립 계산한 나머지와 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가장 큰 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e6-example-1", candidateTypeId: "6-2-u2-e6-example-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e6-example-2", candidateTypeId: "6-2-u2-e6-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e6-example-3", candidateTypeId: "6-2-u2-e6-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e6-example-4", candidateTypeId: "6-2-u2-e6-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사·그림과 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e6-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-practice-1-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 173,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 162,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 163,
    fixedOriginalVerifiedItems: 126,
    verifiedCopiedItems: 1,
    lockedItems: 807,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 27
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 16차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 17 (잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH17 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH16;
  if (!previous) throw new Error("6-2 실력 17차 검수는 16차 기록 뒤에 불러와야 합니다.");
  const recheckedIds = [
    "6-2s-u2-e1-example-2",
    "6-2s-u2-e1-example-4",
    "6-2s-u2-e1-mission-1",
    "6-2s-u2-e1-mission-3",
    "6-2s-u2-e1-mission-4",
    "6-2s-u2-e1-mission-5",
    "6-2s-u2-e1-mission-6",
    "6-2s-u2-e2-mission-6",
    "6-2s-u2-e3-example-1",
    "6-2s-u2-e3-example-2",
    "6-2s-u2-e3-example-3",
    "6-2s-u2-e3-example-4",
    "6-2s-u2-e3-mission-1",
    "6-2s-u2-e3-mission-5",
    "6-2s-u2-e3-mission-6",
    "6-2s-u2-e4-example-1",
    "6-2s-u2-e4-example-3",
    "6-2s-u2-e6-example-1",
    "6-2s-u2-e6-example-2",
    "6-2s-u2-e6-example-3",
    "6-2s-u2-e6-example-4"
  ];
  const reconfirmed = " 2026-12-13 묶음 17 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const priorItems = recheckedIds.map(sourceItemId => {
    const prior = previous.items.find(item => item.sourceItemId === sourceItemId);
    if (!prior || prior.verified) throw new Error(`17차 잠금 재검수 대상을 찾지 못했습니다: ${sourceItemId}`);
    return { ...prior, reason: prior.reason + reconfirmed };
  });
  const verifiedReason = "원문 PDF의 지문·수·연산 기호·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const practiceItems = [
    { sourceItemId: "6-2s-u2-practice-2-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-practice-3-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 원문 지문·네 식의 독립 계산은 완료했으나 필기 최종 기호 순서를 확정할 수 없어 원문 고정 지문만 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-practice-4-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-practice-5-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multiple-select", reason: verifiedReason }
  ];
  const items = [...priorItems, ...practiceItems];
  if (items.length !== 25) throw new Error(`17차 검수 묶음 항목 수 오류: ${items.length}`);

  const integrityPatch = {
    itemsDirectlyCompared: 177,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 166,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 167,
    fixedOriginalVerifiedItems: 129,
    verifiedCopiedItems: 1,
    lockedItems: 804,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 28
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 17차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 18 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH18 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH17;
  if (!previous) throw new Error("6-2 실력 18차 검수는 17차 기록 뒤에 불러와야 합니다.");
  const priorItems = previous.items
    .filter(item => !item.verified)
    .map(item => ({
      ...item,
      reason: `${item.reason} 2026-12-13 묶음 18 재검수에서도 확인 필요로 잠금을 유지했습니다.`
    }));
  if (priorItems.length !== 22) throw new Error(`18차 앞선 확인 필요 항목 수 오류: ${priorItems.length}`);

  const newItems = [
    {
      sourceItemId: "6-2s-u2-practice-6-original",
      candidateTypeId: null,
      sourceReadable: true,
      verified: true,
      independent: true,
      handwriting: "match",
      contract: "single-value",
      reason: "원문 PDF의 문장·수·세 나눗셈식·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인."
    },
    {
      sourceItemId: "6-2s-u2-practice-7-original",
      candidateTypeId: null,
      sourceReadable: false,
      verified: false,
      independent: false,
      handwriting: "unclear",
      contract: "single-value",
      reason: "확인 필요: 필기 표시가 첫 식의 인쇄 수 일부를 덮어 정확한 원문 수치를 확정할 수 없고 독립 계산·필기 답 대조를 완료하지 못했습니다. 원문 전사 보류·출제 잠금."
    },
    {
      sourceItemId: "6-2s-u2-practice-8-original",
      candidateTypeId: null,
      sourceReadable: false,
      verified: false,
      independent: true,
      handwriting: "match",
      contract: "single-value",
      reason: "확인 필요: 필기 표시가 문장 속 삼각형 밑변 수치 일부를 덮었고 그림 치수와 문장 수치의 일치 여부를 원문 그대로 확정하지 못해 잠금을 유지합니다."
    }
  ];

  const items = [...priorItems, ...newItems];
  if (items.length !== 25) throw new Error(`18차 검수 묶음 항목 수 오류: ${items.length}`);

  const integrityPatch = {
    itemsDirectlyCompared: 180,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 168,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 168,
    fixedOriginalVerifiedItems: 130,
    verifiedCopiedItems: 1,
    lockedItems: 803,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 29
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 18차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 19 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH19 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH18;
  if (!previous) throw new Error("6-2 실력 19차 검수는 18차 기록 뒤에 불러와야 합니다.");
  const priorItems = previous.items
    .filter(item => !item.verified)
    .map(item => ({
      ...item,
      reason: `${item.reason} 2026-12-13 묶음 19 재검수에서도 확인 필요로 잠금을 유지했습니다.`
    }));
  if (priorItems.length !== 24) throw new Error(`19차 앞선 확인 필요 항목 수 오류: ${priorItems.length}`);

  const newItems = [
    {
      sourceItemId: "6-2s-u2-practice-9-original",
      candidateTypeId: null,
      sourceReadable: false,
      verified: false,
      independent: false,
      handwriting: "unclear",
      contract: "single-value",
      reason: "확인 필요: 필기 표시가 첫 식의 인쇄 수치 일부를 가려 정확한 원문 수치를 확정할 수 없습니다. 원문 전사와 독립 계산·필기 답 대조를 완료하지 못해 잠금을 유지합니다."
    }
  ];
  const items = [...priorItems, ...newItems];
  if (items.length !== 25) throw new Error(`19차 검수 묶음 항목 수 오류: ${items.length}`);

  const integrityPatch = {
    itemsDirectlyCompared: 180,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 168,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 168,
    fixedOriginalVerifiedItems: 130,
    verifiedCopiedItems: 1,
    lockedItems: 803,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 29
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 19차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 20 (잠금 순서 상위 25개 재검수).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH20 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH19;
  if (!previous) throw new Error("6-2 실력 20차 검수는 19차 기록 뒤에 불러와야 합니다.");
  const expectedIds = [
    "6-2s-u2-e1-example-2",
    "6-2s-u2-e1-example-4",
    "6-2s-u2-e1-mission-1",
    "6-2s-u2-e1-mission-3",
    "6-2s-u2-e1-mission-4",
    "6-2s-u2-e1-mission-5",
    "6-2s-u2-e1-mission-6",
    "6-2s-u2-e2-mission-6",
    "6-2s-u2-e3-example-1",
    "6-2s-u2-e3-example-2",
    "6-2s-u2-e3-example-3",
    "6-2s-u2-e3-example-4",
    "6-2s-u2-e3-mission-1",
    "6-2s-u2-e3-mission-5",
    "6-2s-u2-e3-mission-6",
    "6-2s-u2-e4-example-1",
    "6-2s-u2-e4-example-3",
    "6-2s-u2-e6-example-1",
    "6-2s-u2-e6-example-2",
    "6-2s-u2-e6-example-3",
    "6-2s-u2-e6-example-4",
    "6-2s-u2-practice-3-original",
    "6-2s-u2-practice-7-original",
    "6-2s-u2-practice-8-original",
    "6-2s-u2-practice-9-original"
  ];
  const reconfirmed = " 2026-12-13 묶음 20 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const items = expectedIds.map((sourceItemId, index) => {
    const prior = previous.items[index];
    if (!prior || prior.sourceItemId !== sourceItemId || prior.verified) {
      throw new Error(`20차 잠금 재검수 순서 또는 확인 상태 오류: ${sourceItemId}`);
    }
    return { ...prior, reason: `${prior.reason}${reconfirmed}` };
  });
  if (previous.items.length !== 25 || items.length !== 25) {
    throw new Error(`20차 검수 묶음 항목 수 오류: ${items.length}`);
  }

  const integrityPatch = {
    itemsDirectlyCompared: 180,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 168,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 168,
    fixedOriginalVerifiedItems: 130,
    verifiedCopiedItems: 1,
    lockedItems: 803,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 29
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 20차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 1 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH21 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const held = "확인 필요: 답 기입 스캔의 필기와 입체 도식이 겹쳐 원문 그림의 배치·응답 형식을 정확히 재구성하고 독립 계산을 마치지 못했습니다. 원문 등록 보류·출제 잠금.";
  const items = [
    { sourceItemId: "6-2s-u3-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: held },
    { sourceItemId: "6-2s-u3-e1-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "grid-count-entry", reason: "확인 필요: 위에서 본 그림의 칸별 수와 필기 표시를 분리해 원문 입력 형식 및 독립 계산을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "side-view-drawing", reason: "확인 필요: 주어진 두 투영도와 겹친 필기에서 원문 조건과 옆면 응답을 정확히 분리하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 높이 수가 적힌 위쪽 도식과 필기 투영도가 겹쳐 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 제거 조건의 원문 그림과 필기 투영도를 분리해 정확한 도식을 재구성하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 입체의 칸별 쌓기 수와 필기 수를 독립적으로 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 입체 그림과 필기 투영도가 겹쳐 세 방향의 정확한 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 층별 그림과 필기 투영도의 경계가 불명확해 원문 도식 및 응답을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 수가 적힌 위쪽 도식 및 필기 음영이 겹쳐 원문 투영도를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "front-view-drawing", reason: "확인 필요: 주어진 위·옆 도식과 필기 음영이 겹쳐 앞에서 본 원문 응답을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 제거 가능한 자리 표시와 필기 표시가 겹쳐 선택 위치와 답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "finite-set", reason: "확인 필요: 뒤쪽에 가려진 쌓기나무의 범위와 필기한 수 목록을 독립적으로 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문 규칙 그림과 문항 형식을 확인하고 독립 계산 및 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인." },
    { sourceItemId: "6-2s-u3-e2-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 입체의 둘째 층 도식과 필기 계수를 분리해 독립 계산과 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 서로 다른 필기 답 표시가 남아 가능한 쌓기 방법 수를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 최대·최소 필기와 최종 차의 기록이 일치하는지 판독할 수 없어 대조를 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 세 방향의 보기 도식과 필기 답을 독립적으로 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 규칙 도형의 수와 필기 계산이 겹쳐 다음 도형의 필요 수를 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 층별 개수 도식과 필기 수가 겹쳐 두 입체의 해당 층 개수 차를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 제거 후 입체의 깊이와 남은 쌓기나무 배치를 원문 그림만으로 확정하지 못해 독립 계산을 보류했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 보이지 않는 뒤쪽의 배치와 필기 최대·최소 기록을 확정할 수 없어 계산을 보류했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 규칙 도형의 칸별 수와 필기 표시가 겹쳐 다음 도형의 총수를 독립 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "table", reason: "확인 필요: 색칠된 면 수별 표에 적힌 필기 수를 판독·독립 대조하지 못해 활성화할 수 없습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "table", reason: "확인 필요: 정육면체의 정확한 변 길이와 표에 겹친 필기 답을 확정하지 못해 독립 대조를 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 면 색칠 조건은 읽히지만 책의 최종 필기 답을 확인하지 못해 독립 계산과 대조할 수 없습니다. 원문 등록 보류·출제 잠금." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 205,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 169,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 169,
    fixedOriginalVerifiedItems: 131,
    verifiedCopiedItems: 1,
    lockedItems: 802,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 53
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 21차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25) {
      throw new Error(`21차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`21차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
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
// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 2 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH22 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH21;
  if (!previous) throw new Error("6-2 실력 22차 검수 전에 21차 결과를 불러와야 합니다.");
  const heldSuffix = " 이번 원문 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = previous.items.filter(review => !review.verified).map(review => ({
    ...review,
    reason: `${review.reason}${heldSuffix}`
  }));
  items.push({
    sourceItemId: "6-2s-u3-e3-example-3",
    candidateTypeId: null,
    sourceReadable: true,
    verified: true,
    independent: true,
    handwriting: "match",
    contract: "table",
    reason: "원문 지문·위에서 본 높이 도식·응답표 형식을 대조하고 각 쌓기나무의 노출 면 수를 독립 계산했습니다. 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."
  });

  const integrityPatch = {
    itemsDirectlyCompared: 206,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 170,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 170,
    fixedOriginalVerifiedItems: 132,
    verifiedCopiedItems: 1,
    lockedItems: 801,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 53
  };

  function apply() {
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25) {
      throw new Error(`22차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    if (items.slice(0, -1).some(item => item.sourceReadable !== false || item.verified)) {
      throw new Error("22차 재검수에서 이전에 판독 보류한 항목의 잠금 상태가 바뀌었습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 22차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`22차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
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
// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 3 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH23 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH22;
  if (!previous) throw new Error("6-2 실력 23차 검수 전에 22차 결과를 불러와야 합니다.");
  const heldSuffix = " 이번 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = previous.items.filter(review => !review.verified).map(review => ({
    ...review,
    reason: `${review.reason}${heldSuffix}`
  }));
  items.push({
    sourceItemId: "6-2s-u3-e3-mission-1",
    candidateTypeId: null,
    sourceReadable: false,
    verified: false,
    independent: false,
    handwriting: "unclear",
    contract: "table",
    reason: "확인 필요: 새 Mission의 위에서 본 쌓기나무 높이 도식에 필기 표시가 겹쳐 인쇄된 칸별 수와 면 수별 응답표를 확정하지 못했습니다. 독립 계산·답 대조를 완료할 수 없어 원문 등록을 보류하고 출제 잠금을 유지합니다. 이번 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다."
  });

  const integrityPatch = {
    itemsDirectlyCompared: 207,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 170,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 170,
    fixedOriginalVerifiedItems: 132,
    verifiedCopiedItems: 1,
    lockedItems: 801,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 53
  };

  function apply() {
    if (previous.items.filter(review => !review.verified).length !== 24
      || items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25) {
      throw new Error(`23차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    if (items.slice(0, -1).some(item => item.sourceReadable !== false || item.verified)) {
      throw new Error("23차 재검수에서 이전에 판독 보류한 항목의 잠금 상태가 바뀌었습니다.");
    }
    if (items.at(-1).sourceItemId !== "6-2s-u3-e3-mission-1" || items.at(-1).sourceReadable !== false) {
      throw new Error("23차 검수 묶음의 마지막 원문 위치 또는 판독 보류 상태가 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 23차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`23차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = false;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = false;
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
// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 4 (잠금 상위 25개 재검수).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH24 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH23;
  if (!previous) throw new Error("6-2 실력 24차 검수 전에 23차 결과를 불러와야 합니다.");
  const heldSuffix = " 2026-12-13 묶음 4 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = previous.items.map(review => ({
    ...review,
    reason: `${review.reason}${heldSuffix}`
  }));

  const integrityPatch = {
    itemsDirectlyCompared: 207,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 170,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 170,
    fixedOriginalVerifiedItems: 132,
    verifiedCopiedItems: 1,
    lockedItems: 801,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 53
  };

  function apply() {
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25) {
      throw new Error(`24차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    if (items.some(item => !item.sourceItemId.startsWith("6-2s-u3-")
      || item.sourceReadable !== false
      || item.verified
      || item.candidateTypeId !== null)) {
      throw new Error("24차 재검수 항목에서 Unit 3 범위·원문 판독 보류·copy 후보 없음 상태가 달라졌습니다.");
    }
    const previousIds = previous.items.map(item => item.sourceItemId);
    if (items.some((item, index) => item.sourceItemId !== previousIds[index])) {
      throw new Error("24차 재검수 항목의 coverage 순서가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 24차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`24차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = false;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = false;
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
// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 1. 미확정 항목은 답을 공개하지 않고 잠근다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH25 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const releasedReason = "원문 문장·수·단위·응답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 학생 필기와 선 표시가 지문 및 비례식의 일부 기호·수를 가려 정확한 전사와 응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형을 대조하고 독립 계산했으나 책의 필기 비율이 일치하지 않아 원문만 고정 등록하고 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 두 영역의 도식 및 응답을 정확히 분리하지 못했습니다. 원문 그림 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 비례식의 인쇄 기호와 수를 가려 여러 소문항의 원문을 정확히 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e2-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 최종 응답을 확정할 수 없어 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e2-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책의 필기 답과 일치하지 않아 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-exploration", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 필기 최종 답을 확인할 수 없어 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 빈칸의 최종 응답을 확인할 수 없어 잠금을 유지했습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 232,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 191,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 191,
    fixedOriginalVerifiedItems: 147,
    verifiedCopiedItems: 1,
    lockedItems: 786,
    handwrittenAnswerMismatches: 21,
    handwrittenAnswerUnclear: 61
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-1", "6-2s-u4-e1-example-2", "6-2s-u4-e1-example-3", "6-2s-u4-e1-example-4",
      "6-2s-u4-e1-mission-1", "6-2s-u4-e1-mission-2", "6-2s-u4-e1-mission-3", "6-2s-u4-e1-mission-4", "6-2s-u4-e1-mission-5", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-1", "6-2s-u4-e2-example-2", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4",
      "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-2", "6-2s-u4-e2-mission-3", "6-2s-u4-e2-mission-4", "6-2s-u4-e2-mission-5", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-exploration", "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`25차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 15
      || items.filter(item => item.sourceReadable === false).length !== 4
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("25차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 25차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`25차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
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
