
try {
// 5-1 넓이 쉬움·어려움 문항.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(pools, {
    "5-1-u6-t6": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"0\"><p>직사각형 모양의 종이에서 그림과 같이 폭이 모두 3 cm로 일정한 길 모양을 잘라 냈습니다. 잘라 낸 부분의 넓이가 120 cm²일 때, 잘라 내고 남은 종이의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 400 294\" role=\"img\" aria-label=\"폭이 3 cm인 길을 잘라 낸 직사각형 종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"54,34 126,34 126,82 54,82\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"162,34 330,34 330,154 210,154 210,82 162,82\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"54,118 174,118 174,190 258,190 258,274 54,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"294,190 330,190 330,274 294,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polyline points=\"119,82 119,75 126,75\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"169,82 169,75 162,75\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"217,154 217,147 210,147\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"167,118 167,125 174,125\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"251,190 251,197 258,197\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"301,190 301,197 294,197\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M126,34 Q144,22 162,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"144\" y=\"20.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M54,34 Q42,58 54,82\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"28.2\" y=\"62.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M330,34 Q354,154 330,274\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"365.6\" y=\"158.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">20 cm</text></svg></div>","answer":"340 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"0\"><ol><li>잘라 낸 부분을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다. 세로로 놓인 부분(위쪽 짧은 길, 가운데 세로 길, 아래쪽 짧은 길)을 위아래로 이으면 길이가 종이의 세로와 같은 20 cm, 폭이 3 cm인 띠가 되므로 넓이는 20×3 = 60 (cm²)입니다.</li><li>나머지 가로로 놓인 두 부분의 넓이는 120 − 60 = 60 (cm²)이고 폭이 3 cm이므로 길이의 합은 60÷3 = 20 (cm)입니다.</li><li>가로로 놓인 두 부분의 길이의 합은 종이의 가로에서 가운데 세로 길의 폭 3 cm를 뺀 것과 같으므로 종이의 가로는 20 + 3 = 23 (cm)입니다.</li><li>처음 종이의 넓이는 23×20 = 460 (cm²)이므로 남은 종이의 넓이는 460 − 120 = 340 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"1\"><p>직사각형 모양의 종이에서 그림과 같이 폭이 모두 3 cm로 일정한 길 모양을 잘라 냈습니다. 잘라 낸 부분의 넓이가 153 cm²일 때, 잘라 내고 남은 종이의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 402.4 294\" role=\"img\" aria-label=\"폭이 3 cm인 길을 잘라 낸 직사각형 종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"54,34 121.2,34 121.2,72.4 54,72.4\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"150,34 332.4,34 332.4,149.2 198,149.2 198,72.4 150,72.4\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"54,101.2 169.2,101.2 169.2,178 255.6,178 255.6,274 54,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"284.4,178 332.4,178 332.4,274 284.4,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polyline points=\"114.2,72.4 114.2,65.4 121.2,65.4\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"157,72.4 157,65.4 150,65.4\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"205,149.2 205,142.2 198,142.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"162.2,101.2 162.2,108.2 169.2,108.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"248.6,178 248.6,185 255.6,185\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"291.4,178 291.4,185 284.4,185\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M121.2,34 Q135.6,22 150,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"135.6\" y=\"20.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M54,34 Q42,53.2 54,72.4\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"28.2\" y=\"57.9\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M332.4,34 Q356.4,154 332.4,274\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"368\" y=\"158.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">25 cm</text></svg></div>","answer":"572 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"1\"><ol><li>잘라 낸 부분을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다. 세로로 놓인 부분(위쪽 짧은 길, 가운데 세로 길, 아래쪽 짧은 길)을 위아래로 이으면 길이가 종이의 세로와 같은 25 cm, 폭이 3 cm인 띠가 되므로 넓이는 25×3 = 75 (cm²)입니다.</li><li>나머지 가로로 놓인 두 부분의 넓이는 153 − 75 = 78 (cm²)이고 폭이 3 cm이므로 길이의 합은 78÷3 = 26 (cm)입니다.</li><li>가로로 놓인 두 부분의 길이의 합은 종이의 가로에서 가운데 세로 길의 폭 3 cm를 뺀 것과 같으므로 종이의 가로는 26 + 3 = 29 (cm)입니다.</li><li>처음 종이의 넓이는 29×25 = 725 (cm²)이므로 남은 종이의 넓이는 725 − 153 = 572 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"2\"><p>직사각형 모양의 종이에서 그림과 같이 폭이 모두 3 cm로 일정한 길 모양을 잘라 냈습니다. 잘라 낸 부분의 넓이가 87 cm²일 때, 잘라 내고 남은 종이의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 396 294\" role=\"img\" aria-label=\"폭이 3 cm인 길을 잘라 낸 직사각형 종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"54,34 118,34 118,98 54,98\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"166,34 326,34 326,162 214,162 214,98 166,98\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"54,146 166,146 166,210 246,210 246,274 54,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"294,210 326,210 326,274 294,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polyline points=\"111,98 111,91 118,91\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"173,98 173,91 166,91\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"221,162 221,155 214,155\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"159,146 159,153 166,153\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"239,210 239,217 246,217\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"301,210 301,217 294,217\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M118,34 Q142,22 166,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"142\" y=\"20.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M54,34 Q42,66 54,98\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"28.2\" y=\"70.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M326,34 Q350,154 326,274\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"361.6\" y=\"158.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 cm</text></svg></div>","answer":"168 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"2\"><ol><li>잘라 낸 부분을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다. 세로로 놓인 부분(위쪽 짧은 길, 가운데 세로 길, 아래쪽 짧은 길)을 위아래로 이으면 길이가 종이의 세로와 같은 15 cm, 폭이 3 cm인 띠가 되므로 넓이는 15×3 = 45 (cm²)입니다.</li><li>나머지 가로로 놓인 두 부분의 넓이는 87 − 45 = 42 (cm²)이고 폭이 3 cm이므로 길이의 합은 42÷3 = 14 (cm)입니다.</li><li>가로로 놓인 두 부분의 길이의 합은 종이의 가로에서 가운데 세로 길의 폭 3 cm를 뺀 것과 같으므로 종이의 가로는 14 + 3 = 17 (cm)입니다.</li><li>처음 종이의 넓이는 17×15 = 255 (cm²)이므로 남은 종이의 넓이는 255 − 87 = 168 (cm²)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"0\"><p>직사각형 모양의 종이에서 그림과 같이 폭이 모두 3 cm로 일정한 길 모양을 잘라 냈습니다. 잘라 낸 부분의 넓이가 312 cm²일 때, 잘라 내고 남은 종이의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 397.6 294\" role=\"img\" aria-label=\"폭이 3 cm인 길을 잘라 낸 직사각형 종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"54,34 121.2,34 121.2,53.2 54,53.2\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"135.6,34 327.6,34 327.6,149.2 183.6,149.2 183.6,53.2 135.6,53.2\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"54,67.6 169.2,67.6 169.2,163.6 250.8,163.6 250.8,274 54,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"265.2,163.6 327.6,163.6 327.6,274 265.2,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polyline points=\"114.2,53.2 114.2,46.2 121.2,46.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"142.6,53.2 142.6,46.2 135.6,46.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"190.6,149.2 190.6,142.2 183.6,142.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"162.2,67.6 162.2,74.6 169.2,74.6\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"243.8,163.6 243.8,170.6 250.8,170.6\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"272.2,163.6 272.2,170.6 265.2,170.6\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M121.2,34 Q128.4,22 135.6,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"128.4\" y=\"20.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M54,34 Q42,43.6 54,53.2\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"28.2\" y=\"48.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M327.6,34 Q351.6,154 327.6,274\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"363.2\" y=\"158.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">50 cm</text></svg></div>","answer":"2538 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"0\"><ol><li>잘라 낸 부분을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다. 세로로 놓인 부분(위쪽 짧은 길, 가운데 세로 길, 아래쪽 짧은 길)을 위아래로 이으면 길이가 종이의 세로와 같은 50 cm, 폭이 3 cm인 띠가 되므로 넓이는 50×3 = 150 (cm²)입니다.</li><li>나머지 가로로 놓인 두 부분의 넓이는 312 − 150 = 162 (cm²)이고 폭이 3 cm이므로 길이의 합은 162÷3 = 54 (cm)입니다.</li><li>가로로 놓인 두 부분의 길이의 합은 종이의 가로에서 가운데 세로 길의 폭 3 cm를 뺀 것과 같으므로 종이의 가로는 54 + 3 = 57 (cm)입니다.</li><li>처음 종이의 넓이는 57×50 = 2850 (cm²)이므로 남은 종이의 넓이는 2850 − 312 = 2538 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"1\"><p>직사각형 모양의 종이에서 그림과 같이 폭이 모두 3 cm로 일정한 길 모양을 잘라 냈습니다. 잘라 낸 부분의 넓이가 282 cm²일 때, 잘라 내고 남은 종이의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 401.3 294\" role=\"img\" aria-label=\"폭이 3 cm인 길을 잘라 낸 직사각형 종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"54,34 123.3,34 123.3,55.3 54,55.3\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"139.3,34 331.3,34 331.3,151.3 187.3,151.3 187.3,55.3 139.3,55.3\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"54,71.3 171.3,71.3 171.3,167.3 251.3,167.3 251.3,274 54,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"267.3,167.3 331.3,167.3 331.3,274 267.3,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polyline points=\"116.3,55.3 116.3,48.3 123.3,48.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"146.3,55.3 146.3,48.3 139.3,48.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"194.3,151.3 194.3,144.3 187.3,144.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"164.3,71.3 164.3,78.3 171.3,78.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"244.3,167.3 244.3,174.3 251.3,174.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"274.3,167.3 274.3,174.3 267.3,174.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M123.3,34 Q131.3,22 139.3,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"131.3\" y=\"20.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M54,34 Q42,44.7 54,55.3\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"28.2\" y=\"49.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M331.3,34 Q355.3,154 331.3,274\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"366.9\" y=\"158.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">45 cm</text></svg></div>","answer":"2058 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"1\"><ol><li>잘라 낸 부분을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다. 세로로 놓인 부분(위쪽 짧은 길, 가운데 세로 길, 아래쪽 짧은 길)을 위아래로 이으면 길이가 종이의 세로와 같은 45 cm, 폭이 3 cm인 띠가 되므로 넓이는 45×3 = 135 (cm²)입니다.</li><li>나머지 가로로 놓인 두 부분의 넓이는 282 − 135 = 147 (cm²)이고 폭이 3 cm이므로 길이의 합은 147÷3 = 49 (cm)입니다.</li><li>가로로 놓인 두 부분의 길이의 합은 종이의 가로에서 가운데 세로 길의 폭 3 cm를 뺀 것과 같으므로 종이의 가로는 49 + 3 = 52 (cm)입니다.</li><li>처음 종이의 넓이는 52×45 = 2340 (cm²)이므로 남은 종이의 넓이는 2340 − 282 = 2058 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"2\"><p>직사각형 모양의 종이에서 그림과 같이 폭이 모두 3 cm로 일정한 길 모양을 잘라 냈습니다. 잘라 낸 부분의 넓이가 375 cm²일 때, 잘라 내고 남은 종이의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 396 294\" role=\"img\" aria-label=\"폭이 3 cm인 길을 잘라 낸 직사각형 종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"54,34 122,34 122,50 54,50\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"134,34 326,34 326,150 182,150 182,50 134,50\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"54,62 170,62 170,162 250,162 250,274 54,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"262,162 326,162 326,274 262,274\" style=\"fill:#b5b5b5;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polyline points=\"115,50 115,43 122,43\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"141,50 141,43 134,43\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"189,150 189,143 182,143\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"163,62 163,69 170,69\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"243,162 243,169 250,169\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><polyline points=\"269,162 269,169 262,169\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><path d=\"M122,34 Q128,22 134,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"128\" y=\"20.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M54,34 Q42,42 54,50\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"28.2\" y=\"46.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M326,34 Q350,154 326,274\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"361.6\" y=\"158.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">60 cm</text></svg></div>","answer":"3705 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-exploration\" data-pool-index=\"2\"><ol><li>잘라 낸 부분을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다. 세로로 놓인 부분(위쪽 짧은 길, 가운데 세로 길, 아래쪽 짧은 길)을 위아래로 이으면 길이가 종이의 세로와 같은 60 cm, 폭이 3 cm인 띠가 되므로 넓이는 60×3 = 180 (cm²)입니다.</li><li>나머지 가로로 놓인 두 부분의 넓이는 375 − 180 = 195 (cm²)이고 폭이 3 cm이므로 길이의 합은 195÷3 = 65 (cm)입니다.</li><li>가로로 놓인 두 부분의 길이의 합은 종이의 가로에서 가운데 세로 길의 폭 3 cm를 뺀 것과 같으므로 종이의 가로는 65 + 3 = 68 (cm)입니다.</li><li>처음 종이의 넓이는 68×60 = 4080 (cm²)이므로 남은 종이의 넓이는 4080 − 375 = 3705 (cm²)입니다.</li></ol></div>"},      ],
    },
    "5-1-u6-t6-11": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"0\"><p>직사각형 ABCD 안에 그림과 같이 몇 개의 직선을 그었더니 넓이가 각각 4 cm², 8 cm², 11 cm²인 도형이 만들어졌습니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 402 202.5\" role=\"img\" aria-label=\"직사각형 ABCD 안의 직선과 색칠한 사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"148.2,93.5 224.3,76.6 362,174.5 132.4,116.3\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"92,46 92,174.5 362,174.5 362,46\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"92\" y1=\"174.5\" x2=\"181.2\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"181.2\" y1=\"46\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"106\" x2=\"362\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"106\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"124.3\" y=\"77.6\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">11 cm²</text><text x=\"301.8\" y=\"26.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm²</text><path d=\"M277.8,26 Q255.8,24 255.8,57.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"42\" y=\"157\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm²</text><path d=\"M68,148.3 L104.5,133.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"84\" y=\"42\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">A</text><text x=\"83\" y=\"190.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">B</text><text x=\"371\" y=\"189.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">C</text><text x=\"372\" y=\"43\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">D</text><text x=\"181.2\" y=\"40\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">E</text><text x=\"82\" y=\"108.1\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">F</text></svg></div>","answer":"23 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"0\"><ol><li>삼각형 EBC는 밑변이 BC이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>삼각형 FCD는 밑변이 CD이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 색칠한 사각형에서 겹치고, 넓이가 4 cm², 8 cm², 11 cm²인 세 도형은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분(색칠한 부분)의 넓이는 덮이지 않은 세 도형의 넓이의 합과 같아서 4 + 8 + 11 = 23 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"1\"><p>직사각형 ABCD 안에 그림과 같이 몇 개의 직선을 그었더니 넓이가 각각 5 cm², 10 cm², 15 cm²인 도형이 만들어졌습니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 402 202.5\" role=\"img\" aria-label=\"직사각형 ABCD 안의 직선과 색칠한 사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"150,94.8 227.9,76.9 362,174.5 133,118.2\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"92,46 92,174.5 362,174.5 362,46\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"92\" y1=\"174.5\" x2=\"185.5\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"185.5\" y1=\"46\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"108.1\" x2=\"362\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"108.1\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"125.9\" y=\"78.4\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 cm²</text><text x=\"304.5\" y=\"26.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">10 cm²</text><path d=\"M280.5,26 Q258.5,24 258.5,57.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"42\" y=\"158.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">5 cm²</text><path d=\"M68,149.6 L104.7,134.6\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"84\" y=\"42\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">A</text><text x=\"83\" y=\"190.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">B</text><text x=\"371\" y=\"189.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">C</text><text x=\"372\" y=\"43\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">D</text><text x=\"185.5\" y=\"40\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">E</text><text x=\"82\" y=\"110.2\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">F</text></svg></div>","answer":"30 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"1\"><ol><li>삼각형 EBC는 밑변이 BC이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>삼각형 FCD는 밑변이 CD이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 색칠한 사각형에서 겹치고, 넓이가 5 cm², 10 cm², 15 cm²인 세 도형은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분(색칠한 부분)의 넓이는 덮이지 않은 세 도형의 넓이의 합과 같아서 5 + 10 + 15 = 30 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"2\"><p>직사각형 ABCD 안에 그림과 같이 몇 개의 직선을 그었더니 넓이가 각각 5 cm², 12 cm², 16 cm²인 도형이 만들어졌습니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 402 202.5\" role=\"img\" aria-label=\"직사각형 ABCD 안의 직선과 색칠한 사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"144.6,97.4 225.4,78.3 362,174.5 129.9,118.9\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"92,46 92,174.5 362,174.5 362,46\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"92\" y1=\"174.5\" x2=\"179.6\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"179.6\" y1=\"46\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"109.8\" x2=\"362\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"109.8\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"123\" y=\"79.5\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">16 cm²</text><text x=\"301.6\" y=\"26.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">12 cm²</text><path d=\"M277.6,26 Q255.6,24 255.6,57.8\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"42\" y=\"159.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">5 cm²</text><path d=\"M68,150.4 L103.6,135.4\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"84\" y=\"42\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">A</text><text x=\"83\" y=\"190.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">B</text><text x=\"371\" y=\"189.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">C</text><text x=\"372\" y=\"43\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">D</text><text x=\"179.6\" y=\"40\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">E</text><text x=\"82\" y=\"111.8\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">F</text></svg></div>","answer":"33 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"2\"><ol><li>삼각형 EBC는 밑변이 BC이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>삼각형 FCD는 밑변이 CD이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 색칠한 사각형에서 겹치고, 넓이가 5 cm², 12 cm², 16 cm²인 세 도형은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분(색칠한 부분)의 넓이는 덮이지 않은 세 도형의 넓이의 합과 같아서 5 + 12 + 16 = 33 (cm²)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"0\"><p>직사각형 ABCD 안에 그림과 같이 몇 개의 직선을 그었더니 넓이가 각각 22 cm², 44 cm², 63 cm²인 도형이 만들어졌습니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 402 202.5\" role=\"img\" aria-label=\"직사각형 ABCD 안의 직선과 색칠한 사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"149.1,94.1 226,76.7 362,174.5 132.7,117.2\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"92,46 92,174.5 362,174.5 362,46\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"92\" y1=\"174.5\" x2=\"183.2\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"183.2\" y1=\"46\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"107\" x2=\"362\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"107\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"125.1\" y=\"78\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">63 cm²</text><text x=\"303.1\" y=\"26.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">44 cm²</text><path d=\"M279.1,26 Q257.1,24 257.1,57.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"42\" y=\"157.6\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">22 cm²</text><path d=\"M68,148.9 L104.6,133.9\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"84\" y=\"42\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">A</text><text x=\"83\" y=\"190.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">B</text><text x=\"371\" y=\"189.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">C</text><text x=\"372\" y=\"43\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">D</text><text x=\"183.2\" y=\"40\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">E</text><text x=\"82\" y=\"109\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">F</text></svg></div>","answer":"129 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"0\"><ol><li>삼각형 EBC는 밑변이 BC이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>삼각형 FCD는 밑변이 CD이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 색칠한 사각형에서 겹치고, 넓이가 22 cm², 44 cm², 63 cm²인 세 도형은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분(색칠한 부분)의 넓이는 덮이지 않은 세 도형의 넓이의 합과 같아서 22 + 44 + 63 = 129 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"1\"><p>직사각형 ABCD 안에 그림과 같이 몇 개의 직선을 그었더니 넓이가 각각 20 cm², 44 cm², 60 cm²인 도형이 만들어졌습니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 402 202.5\" role=\"img\" aria-label=\"직사각형 ABCD 안의 직선과 색칠한 사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"146.4,95.6 225.2,77.5 362,174.5 131.1,117.8\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"92,46 92,174.5 362,174.5 362,46\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"92\" y1=\"174.5\" x2=\"180.7\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"180.7\" y1=\"46\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"108.2\" x2=\"362\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"108.2\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"123.8\" y=\"78.6\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">60 cm²</text><text x=\"302\" y=\"26.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">44 cm²</text><path d=\"M278,26 Q256,24 256,57.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"42\" y=\"158.2\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">20 cm²</text><path d=\"M68,149.5 L104,134.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"84\" y=\"42\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">A</text><text x=\"83\" y=\"190.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">B</text><text x=\"371\" y=\"189.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">C</text><text x=\"372\" y=\"43\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">D</text><text x=\"180.7\" y=\"40\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">E</text><text x=\"82\" y=\"110.2\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">F</text></svg></div>","answer":"124 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"1\"><ol><li>삼각형 EBC는 밑변이 BC이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>삼각형 FCD는 밑변이 CD이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 색칠한 사각형에서 겹치고, 넓이가 20 cm², 44 cm², 60 cm²인 세 도형은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분(색칠한 부분)의 넓이는 덮이지 않은 세 도형의 넓이의 합과 같아서 20 + 44 + 60 = 124 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"2\"><p>직사각형 ABCD 안에 그림과 같이 몇 개의 직선을 그었더니 넓이가 각각 22 cm², 46 cm², 66 cm²인 도형이 만들어졌습니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 402 202.5\" role=\"img\" aria-label=\"직사각형 ABCD 안의 직선과 색칠한 사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"148.4,95.2 226.6,77.2 362,174.5 132.1,118\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"92,46 92,174.5 362,174.5 362,46\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"92\" y1=\"174.5\" x2=\"183.3\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"183.3\" y1=\"46\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"108.1\" x2=\"362\" y2=\"46\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"92\" y1=\"108.1\" x2=\"362\" y2=\"174.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"124.9\" y=\"78.5\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">66 cm²</text><text x=\"303.3\" y=\"26.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">46 cm²</text><path d=\"M279.3,26 Q257.3,24 257.3,57.4\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"42\" y=\"158.2\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">22 cm²</text><path d=\"M68,149.6 L104.4,134.6\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"84\" y=\"42\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">A</text><text x=\"83\" y=\"190.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">B</text><text x=\"371\" y=\"189.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">C</text><text x=\"372\" y=\"43\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">D</text><text x=\"183.3\" y=\"40\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">E</text><text x=\"82\" y=\"110.2\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">F</text></svg></div>","answer":"134 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-6\" data-pool-index=\"2\"><ol><li>삼각형 EBC는 밑변이 BC이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>삼각형 FCD는 밑변이 CD이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 색칠한 사각형에서 겹치고, 넓이가 22 cm², 46 cm², 66 cm²인 세 도형은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분(색칠한 부분)의 넓이는 덮이지 않은 세 도형의 넓이의 합과 같아서 22 + 46 + 66 = 134 (cm²)입니다.</li></ol></div>"},      ],
    },
    "5-1-u6-t6-2": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"0\"><p>직사각형 ㄱㄴㄷㄹ에서 색칠한 두 부분의 넓이가 같을 때, 변 ㄴㄷ의 길이는 몇 cm인가요?</p><svg data-r03-area viewBox=\"0 0 362 199\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 넓이가 같은 두 색칠 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"62,34 216.3,34 128.5,110.8 62,91.9\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,169 128.5,110.8 332,169\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,34 62,169 332,169 332,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"62\" y1=\"91.9\" x2=\"332\" y2=\"169\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"62\" y1=\"169\" x2=\"216.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M62,34 Q139.1,18 216.3,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"139.1\" y=\"18.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M62,34 Q46,62.9 62,91.9\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"34.2\" y=\"67.6\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M62,91.9 Q46,130.4 62,169\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"34.2\" y=\"135.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><text x=\"56\" y=\"27\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"56\" y=\"188\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"340\" y=\"186\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"342\" y=\"31\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text></svg></div>","answer":"14 cm","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"0\"><ol><li>넓이가 같은 두 색칠 부분에 왼쪽 변에 붙은 흰 삼각형을 각각 더해도 두 넓이는 같습니다.</li><li>위의 색칠 부분과 흰 삼각형을 합하면 꼭짓점 ㄱ, ㄴ과 위쪽 변 위의 점을 꼭짓점으로 하는 삼각형이 되고, 밑변 8 cm, 높이 3 + 4 = 7 (cm)이므로 넓이는 8×7÷2 = 28 (cm²)입니다.</li><li>아래의 색칠 부분과 흰 삼각형을 합하면 밑변이 ㄴㄷ, 높이가 4 cm인 삼각형이므로 넓이는 ㄴㄷ×4÷2입니다.</li><li>ㄴㄷ×4÷2 = 28이므로 ㄴㄷ = 28×2÷4 = 14 (cm)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"1\"><p>직사각형 ㄱㄴㄷㄹ에서 색칠한 두 부분의 넓이가 같을 때, 변 ㄴㄷ의 길이는 몇 cm인가요?</p><svg data-r03-area viewBox=\"0 0 362 154\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 넓이가 같은 두 색칠 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"62,34 216.3,34 128.5,85.2 62,72.6\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,124 128.5,85.2 332,124\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,34 62,124 332,124 332,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"62\" y1=\"72.6\" x2=\"332\" y2=\"124\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"62\" y1=\"124\" x2=\"216.3\" y2=\"34\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M62,34 Q139.1,18 216.3,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"139.1\" y=\"18.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">12 cm</text><path d=\"M62,34 Q46,53.3 62,72.6\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"34.2\" y=\"58\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm</text><path d=\"M62,72.6 Q46,98.3 62,124\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"34.2\" y=\"103\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><text x=\"56\" y=\"27\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"56\" y=\"143\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"340\" y=\"141\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"342\" y=\"31\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text></svg></div>","answer":"21 cm","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"1\"><ol><li>넓이가 같은 두 색칠 부분에 왼쪽 변에 붙은 흰 삼각형을 각각 더해도 두 넓이는 같습니다.</li><li>위의 색칠 부분과 흰 삼각형을 합하면 꼭짓점 ㄱ, ㄴ과 위쪽 변 위의 점을 꼭짓점으로 하는 삼각형이 되고, 밑변 12 cm, 높이 3 + 4 = 7 (cm)이므로 넓이는 12×7÷2 = 42 (cm²)입니다.</li><li>아래의 색칠 부분과 흰 삼각형을 합하면 밑변이 ㄴㄷ, 높이가 4 cm인 삼각형이므로 넓이는 ㄴㄷ×4÷2입니다.</li><li>ㄴㄷ×4÷2 = 42이므로 ㄴㄷ = 42×2÷4 = 21 (cm)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"2\"><p>직사각형 ㄱㄴㄷㄹ에서 색칠한 두 부분의 넓이가 같을 때, 변 ㄴㄷ의 길이는 몇 cm인가요?</p><svg data-r03-area viewBox=\"0 0 362 199\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 넓이가 같은 두 색칠 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"62,34 212,34 125.7,111.7 62,94\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,169 125.7,111.7 332,169\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,34 62,169 332,169 332,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"62\" y1=\"94\" x2=\"332\" y2=\"169\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"62\" y1=\"169\" x2=\"212\" y2=\"34\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M62,34 Q137,18 212,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"137\" y=\"18.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">10 cm</text><path d=\"M62,34 Q46,64 62,94\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"34.2\" y=\"68.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M62,94 Q46,131.5 62,169\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"34.2\" y=\"136.2\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">5 cm</text><text x=\"56\" y=\"27\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"56\" y=\"188\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"340\" y=\"186\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"342\" y=\"31\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text></svg></div>","answer":"18 cm","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"2\"><ol><li>넓이가 같은 두 색칠 부분에 왼쪽 변에 붙은 흰 삼각형을 각각 더해도 두 넓이는 같습니다.</li><li>위의 색칠 부분과 흰 삼각형을 합하면 꼭짓점 ㄱ, ㄴ과 위쪽 변 위의 점을 꼭짓점으로 하는 삼각형이 되고, 밑변 10 cm, 높이 4 + 5 = 9 (cm)이므로 넓이는 10×9÷2 = 45 (cm²)입니다.</li><li>아래의 색칠 부분과 흰 삼각형을 합하면 밑변이 ㄴㄷ, 높이가 5 cm인 삼각형이므로 넓이는 ㄴㄷ×5÷2입니다.</li><li>ㄴㄷ×5÷2 = 45이므로 ㄴㄷ = 45×2÷5 = 18 (cm)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"0\"><p>직사각형 ㄱㄴㄷㄹ에서 색칠한 두 부분의 넓이가 같을 때, 변 ㄴㄷ의 길이는 몇 cm인가요?</p><svg data-r03-area viewBox=\"0 0 362 218.3\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 넓이가 같은 두 색칠 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"62,34 212,34 125.7,122.8 62,102.6\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,188.3 125.7,122.8 332,188.3\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,34 62,188.3 332,188.3 332,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"62\" y1=\"102.6\" x2=\"332\" y2=\"188.3\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"62\" y1=\"188.3\" x2=\"212\" y2=\"34\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M62,34 Q137,18 212,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"137\" y=\"18.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">35 cm</text><path d=\"M62,34 Q46,68.3 62,102.6\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"30.5\" y=\"73\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">16 cm</text><path d=\"M62,102.6 Q46,145.4 62,188.3\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"30.5\" y=\"150.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">20 cm</text><text x=\"56\" y=\"27\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"56\" y=\"207.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"340\" y=\"205.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"342\" y=\"31\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text></svg></div>","answer":"63 cm","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"0\"><ol><li>넓이가 같은 두 색칠 부분에 왼쪽 변에 붙은 흰 삼각형을 각각 더해도 두 넓이는 같습니다.</li><li>위의 색칠 부분과 흰 삼각형을 합하면 꼭짓점 ㄱ, ㄴ과 위쪽 변 위의 점을 꼭짓점으로 하는 삼각형이 되고, 밑변 35 cm, 높이 16 + 20 = 36 (cm)이므로 넓이는 35×36÷2 = 630 (cm²)입니다.</li><li>아래의 색칠 부분과 흰 삼각형을 합하면 밑변이 ㄴㄷ, 높이가 20 cm인 삼각형이므로 넓이는 ㄴㄷ×20÷2입니다.</li><li>ㄴㄷ×20÷2 = 630이므로 ㄴㄷ = 630×2÷20 = 63 (cm)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"1\"><p>직사각형 ㄱㄴㄷㄹ에서 색칠한 두 부분의 넓이가 같을 때, 변 ㄴㄷ의 길이는 몇 cm인가요?</p><svg data-r03-area viewBox=\"0 0 358.7 264\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 넓이가 같은 두 색칠 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"62,34 205.6,34 121.9,150.5 62,126.3\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,234 121.9,150.5 328.7,234\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,34 62,234 328.7,234 328.7,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"62\" y1=\"126.3\" x2=\"328.7\" y2=\"234\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"62\" y1=\"234\" x2=\"205.6\" y2=\"34\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M62,34 Q133.8,18 205.6,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"133.8\" y=\"18.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">28 cm</text><path d=\"M62,34 Q46,80.2 62,126.3\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"30.5\" y=\"84.8\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">18 cm</text><path d=\"M62,126.3 Q46,180.2 62,234\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"30.5\" y=\"184.8\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">21 cm</text><text x=\"56\" y=\"27\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"56\" y=\"253\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"336.7\" y=\"251\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"338.7\" y=\"31\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text></svg></div>","answer":"52 cm","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"1\"><ol><li>넓이가 같은 두 색칠 부분에 왼쪽 변에 붙은 흰 삼각형을 각각 더해도 두 넓이는 같습니다.</li><li>위의 색칠 부분과 흰 삼각형을 합하면 꼭짓점 ㄱ, ㄴ과 위쪽 변 위의 점을 꼭짓점으로 하는 삼각형이 되고, 밑변 28 cm, 높이 18 + 21 = 39 (cm)이므로 넓이는 28×39÷2 = 546 (cm²)입니다.</li><li>아래의 색칠 부분과 흰 삼각형을 합하면 밑변이 ㄴㄷ, 높이가 21 cm인 삼각형이므로 넓이는 ㄴㄷ×21÷2입니다.</li><li>ㄴㄷ×21÷2 = 546이므로 ㄴㄷ = 546×2÷21 = 52 (cm)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"2\"><p>직사각형 ㄱㄴㄷㄹ에서 색칠한 두 부분의 넓이가 같을 때, 변 ㄴㄷ의 길이는 몇 cm인가요?</p><svg data-r03-area viewBox=\"0 0 362 199\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 넓이가 같은 두 색칠 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"62,34 206,34 121.8,112.9 62,97\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,169 121.8,112.9 332,169\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"62,34 62,169 332,169 332,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"62\" y1=\"97\" x2=\"332\" y2=\"169\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"62\" y1=\"169\" x2=\"206\" y2=\"34\" style=\"stroke:#222;stroke-width:1.4px\"/><path d=\"M62,34 Q134,18 206,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"134\" y=\"18.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">32 cm</text><path d=\"M62,34 Q46,65.5 62,97\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"30.5\" y=\"70.2\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">14 cm</text><path d=\"M62,97 Q46,133 62,169\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"30.5\" y=\"137.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">16 cm</text><text x=\"56\" y=\"27\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"56\" y=\"188\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"340\" y=\"186\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"342\" y=\"31\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text></svg></div>","answer":"60 cm","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-1\" data-pool-index=\"2\"><ol><li>넓이가 같은 두 색칠 부분에 왼쪽 변에 붙은 흰 삼각형을 각각 더해도 두 넓이는 같습니다.</li><li>위의 색칠 부분과 흰 삼각형을 합하면 꼭짓점 ㄱ, ㄴ과 위쪽 변 위의 점을 꼭짓점으로 하는 삼각형이 되고, 밑변 32 cm, 높이 14 + 16 = 30 (cm)이므로 넓이는 32×30÷2 = 480 (cm²)입니다.</li><li>아래의 색칠 부분과 흰 삼각형을 합하면 밑변이 ㄴㄷ, 높이가 16 cm인 삼각형이므로 넓이는 ㄴㄷ×16÷2입니다.</li><li>ㄴㄷ×16÷2 = 480이므로 ㄴㄷ = 480×2÷16 = 60 (cm)입니다.</li></ol></div>"},      ],
    },
    "5-1-u6-t6-3": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"0\"><p>정사각형 모양의 색종이를 그림과 같이 5조각으로 잘랐습니다. 이때 만들어진 가운데 작은 정사각형의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"45°로 잘라 5조각이 된 정사각형 색종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"58,264 288,264 288,34 58,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"211.3\" y1=\"34\" x2=\"96.3\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"58\" y1=\"110.7\" x2=\"173\" y2=\"225.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"134.7\" y1=\"264\" x2=\"249.7\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"288\" y1=\"187.3\" x2=\"173\" y2=\"72.3\" style=\"stroke:#222;stroke-width:1.4px\"/><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M195.3,34 A16 16 0 0 0 200,45.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"184.5\" y=\"49.4\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M58,126.7 A16 16 0 0 0 69.3,122\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"69.1\" y=\"141.8\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M150.7,264 A16 16 0 0 0 146,252.7\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"161.5\" y=\"257.2\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M288,171.3 A16 16 0 0 0 276.7,176\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"276.9\" y=\"164.9\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M211.3,34 Q249.7,20 288,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"249.7\" y=\"19.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M58,34 Q44,72.3 58,110.7\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"31.2\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M288,187.3 Q302,225.7 288,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"314.9\" y=\"230.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text><path d=\"M58,264 Q96.3,278 134.7,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"96.3\" y=\"287.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm</text></svg></div>","answer":"32 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"0\"><ol><li>자른 선은 모두 변과 45°를 이루므로, 선을 따라 가로로 간 길이와 세로로 간 길이가 같습니다. 그래서 가운데 정사각형의 변도 45°로 기울어져 있고, 두 대각선은 가로와 세로 방향입니다.</li><li>위쪽 변의 점에서 내려오는 선을 늘이면, 가로로 (한 변 − 4) cm를 가는 동안 같은 길이만큼 내려가므로 왼쪽 변에서 아래 꼭짓점으로부터 4 cm 높이를 지납니다. 아래쪽 변의 점에서 올라가는 선은 같은 4 cm 높이에서 왼쪽 변으로부터 4 + 4 = 8 (cm) 떨어진 곳을 지납니다.</li><li>이 두 선은 서로 평행하므로 어느 높이에서나 가로로 8 cm 떨어져 있습니다. 가운데 정사각형의 왼쪽 꼭짓점과 오른쪽 꼭짓점은 각각 이 두 선 위에 같은 높이로 있으므로 가로 대각선의 길이는 8 cm입니다. 같은 방법으로 세로 대각선도 8 cm입니다.</li><li>정사각형은 마름모이기도 하므로 넓이는 8×8÷2 = 32 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"1\"><p>정사각형 모양의 색종이를 그림과 같이 5조각으로 잘랐습니다. 이때 만들어진 가운데 작은 정사각형의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"45°로 잘라 5조각이 된 정사각형 색종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"58,264 288,264 288,34 58,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"211.3\" y1=\"34\" x2=\"96.3\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"58\" y1=\"110.7\" x2=\"173\" y2=\"225.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"134.7\" y1=\"264\" x2=\"249.7\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"288\" y1=\"187.3\" x2=\"173\" y2=\"72.3\" style=\"stroke:#222;stroke-width:1.4px\"/><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M195.3,34 A16 16 0 0 0 200,45.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"184.5\" y=\"49.4\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M58,126.7 A16 16 0 0 0 69.3,122\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"69.1\" y=\"141.8\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M150.7,264 A16 16 0 0 0 146,252.7\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"161.5\" y=\"257.2\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M288,171.3 A16 16 0 0 0 276.7,176\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"276.9\" y=\"164.9\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M211.3,34 Q249.7,20 288,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"249.7\" y=\"19.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M58,34 Q44,72.3 58,110.7\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"31.2\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M288,187.3 Q302,225.7 288,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"314.9\" y=\"230.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M58,264 Q96.3,278 134.7,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"96.3\" y=\"287.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text></svg></div>","answer":"72 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"1\"><ol><li>자른 선은 모두 변과 45°를 이루므로, 선을 따라 가로로 간 길이와 세로로 간 길이가 같습니다. 그래서 가운데 정사각형의 변도 45°로 기울어져 있고, 두 대각선은 가로와 세로 방향입니다.</li><li>위쪽 변의 점에서 내려오는 선을 늘이면, 가로로 (한 변 − 6) cm를 가는 동안 같은 길이만큼 내려가므로 왼쪽 변에서 아래 꼭짓점으로부터 6 cm 높이를 지납니다. 아래쪽 변의 점에서 올라가는 선은 같은 6 cm 높이에서 왼쪽 변으로부터 6 + 6 = 12 (cm) 떨어진 곳을 지납니다.</li><li>이 두 선은 서로 평행하므로 어느 높이에서나 가로로 12 cm 떨어져 있습니다. 가운데 정사각형의 왼쪽 꼭짓점과 오른쪽 꼭짓점은 각각 이 두 선 위에 같은 높이로 있으므로 가로 대각선의 길이는 12 cm입니다. 같은 방법으로 세로 대각선도 12 cm입니다.</li><li>정사각형은 마름모이기도 하므로 넓이는 12×12÷2 = 72 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"2\"><p>정사각형 모양의 색종이를 그림과 같이 5조각으로 잘랐습니다. 이때 만들어진 가운데 작은 정사각형의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"45°로 잘라 5조각이 된 정사각형 색종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"58,264 288,264 288,34 58,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"211.3\" y1=\"34\" x2=\"96.3\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"58\" y1=\"110.7\" x2=\"173\" y2=\"225.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"134.7\" y1=\"264\" x2=\"249.7\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"288\" y1=\"187.3\" x2=\"173\" y2=\"72.3\" style=\"stroke:#222;stroke-width:1.4px\"/><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M195.3,34 A16 16 0 0 0 200,45.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"184.5\" y=\"49.4\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M58,126.7 A16 16 0 0 0 69.3,122\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"69.1\" y=\"141.8\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M150.7,264 A16 16 0 0 0 146,252.7\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"161.5\" y=\"257.2\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M288,171.3 A16 16 0 0 0 276.7,176\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"276.9\" y=\"164.9\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M211.3,34 Q249.7,20 288,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"249.7\" y=\"19.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M58,34 Q44,72.3 58,110.7\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"31.2\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M288,187.3 Q302,225.7 288,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"314.9\" y=\"230.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M58,264 Q96.3,278 134.7,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"96.3\" y=\"287.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text></svg></div>","answer":"128 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"2\"><ol><li>자른 선은 모두 변과 45°를 이루므로, 선을 따라 가로로 간 길이와 세로로 간 길이가 같습니다. 그래서 가운데 정사각형의 변도 45°로 기울어져 있고, 두 대각선은 가로와 세로 방향입니다.</li><li>위쪽 변의 점에서 내려오는 선을 늘이면, 가로로 (한 변 − 8) cm를 가는 동안 같은 길이만큼 내려가므로 왼쪽 변에서 아래 꼭짓점으로부터 8 cm 높이를 지납니다. 아래쪽 변의 점에서 올라가는 선은 같은 8 cm 높이에서 왼쪽 변으로부터 8 + 8 = 16 (cm) 떨어진 곳을 지납니다.</li><li>이 두 선은 서로 평행하므로 어느 높이에서나 가로로 16 cm 떨어져 있습니다. 가운데 정사각형의 왼쪽 꼭짓점과 오른쪽 꼭짓점은 각각 이 두 선 위에 같은 높이로 있으므로 가로 대각선의 길이는 16 cm입니다. 같은 방법으로 세로 대각선도 16 cm입니다.</li><li>정사각형은 마름모이기도 하므로 넓이는 16×16÷2 = 128 (cm²)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"0\"><p>정사각형 모양의 색종이를 그림과 같이 5조각으로 잘랐습니다. 이때 만들어진 가운데 작은 정사각형의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"45°로 잘라 5조각이 된 정사각형 색종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"58,264 288,264 288,34 58,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"211.3\" y1=\"34\" x2=\"96.3\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"58\" y1=\"110.7\" x2=\"173\" y2=\"225.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"134.7\" y1=\"264\" x2=\"249.7\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"288\" y1=\"187.3\" x2=\"173\" y2=\"72.3\" style=\"stroke:#222;stroke-width:1.4px\"/><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M195.3,34 A16 16 0 0 0 200,45.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"184.5\" y=\"49.4\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M58,126.7 A16 16 0 0 0 69.3,122\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"69.1\" y=\"141.8\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M150.7,264 A16 16 0 0 0 146,252.7\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"161.5\" y=\"257.2\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M288,171.3 A16 16 0 0 0 276.7,176\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"276.9\" y=\"164.9\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M211.3,34 Q249.7,20 288,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"249.7\" y=\"19.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 cm</text><path d=\"M58,34 Q44,72.3 58,110.7\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"27.5\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 cm</text><path d=\"M288,187.3 Q302,225.7 288,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"318.6\" y=\"230.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 cm</text><path d=\"M58,264 Q96.3,278 134.7,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"96.3\" y=\"287.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 cm</text></svg></div>","answer":"450 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"0\"><ol><li>자른 선은 모두 변과 45°를 이루므로, 선을 따라 가로로 간 길이와 세로로 간 길이가 같습니다. 그래서 가운데 정사각형의 변도 45°로 기울어져 있고, 두 대각선은 가로와 세로 방향입니다.</li><li>위쪽 변의 점에서 내려오는 선을 늘이면, 가로로 (한 변 − 15) cm를 가는 동안 같은 길이만큼 내려가므로 왼쪽 변에서 아래 꼭짓점으로부터 15 cm 높이를 지납니다. 아래쪽 변의 점에서 올라가는 선은 같은 15 cm 높이에서 왼쪽 변으로부터 15 + 15 = 30 (cm) 떨어진 곳을 지납니다.</li><li>이 두 선은 서로 평행하므로 어느 높이에서나 가로로 30 cm 떨어져 있습니다. 가운데 정사각형의 왼쪽 꼭짓점과 오른쪽 꼭짓점은 각각 이 두 선 위에 같은 높이로 있으므로 가로 대각선의 길이는 30 cm입니다. 같은 방법으로 세로 대각선도 30 cm입니다.</li><li>정사각형은 마름모이기도 하므로 넓이는 30×30÷2 = 450 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"1\"><p>정사각형 모양의 색종이를 그림과 같이 5조각으로 잘랐습니다. 이때 만들어진 가운데 작은 정사각형의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"45°로 잘라 5조각이 된 정사각형 색종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"58,264 288,264 288,34 58,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"211.3\" y1=\"34\" x2=\"96.3\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"58\" y1=\"110.7\" x2=\"173\" y2=\"225.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"134.7\" y1=\"264\" x2=\"249.7\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"288\" y1=\"187.3\" x2=\"173\" y2=\"72.3\" style=\"stroke:#222;stroke-width:1.4px\"/><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M195.3,34 A16 16 0 0 0 200,45.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"184.5\" y=\"49.4\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M58,126.7 A16 16 0 0 0 69.3,122\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"69.1\" y=\"141.8\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M150.7,264 A16 16 0 0 0 146,252.7\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"161.5\" y=\"257.2\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M288,171.3 A16 16 0 0 0 276.7,176\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"276.9\" y=\"164.9\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M211.3,34 Q249.7,20 288,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"249.7\" y=\"19.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">18 cm</text><path d=\"M58,34 Q44,72.3 58,110.7\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"27.5\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">18 cm</text><path d=\"M288,187.3 Q302,225.7 288,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"318.6\" y=\"230.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">18 cm</text><path d=\"M58,264 Q96.3,278 134.7,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"96.3\" y=\"287.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">18 cm</text></svg></div>","answer":"648 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"1\"><ol><li>자른 선은 모두 변과 45°를 이루므로, 선을 따라 가로로 간 길이와 세로로 간 길이가 같습니다. 그래서 가운데 정사각형의 변도 45°로 기울어져 있고, 두 대각선은 가로와 세로 방향입니다.</li><li>위쪽 변의 점에서 내려오는 선을 늘이면, 가로로 (한 변 − 18) cm를 가는 동안 같은 길이만큼 내려가므로 왼쪽 변에서 아래 꼭짓점으로부터 18 cm 높이를 지납니다. 아래쪽 변의 점에서 올라가는 선은 같은 18 cm 높이에서 왼쪽 변으로부터 18 + 18 = 36 (cm) 떨어진 곳을 지납니다.</li><li>이 두 선은 서로 평행하므로 어느 높이에서나 가로로 36 cm 떨어져 있습니다. 가운데 정사각형의 왼쪽 꼭짓점과 오른쪽 꼭짓점은 각각 이 두 선 위에 같은 높이로 있으므로 가로 대각선의 길이는 36 cm입니다. 같은 방법으로 세로 대각선도 36 cm입니다.</li><li>정사각형은 마름모이기도 하므로 넓이는 36×36÷2 = 648 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"2\"><p>정사각형 모양의 색종이를 그림과 같이 5조각으로 잘랐습니다. 이때 만들어진 가운데 작은 정사각형의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 310\" role=\"img\" aria-label=\"45°로 잘라 5조각이 된 정사각형 색종이\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"58,264 288,264 288,34 58,34\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"211.3\" y1=\"34\" x2=\"96.3\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"58\" y1=\"110.7\" x2=\"173\" y2=\"225.7\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"134.7\" y1=\"264\" x2=\"249.7\" y2=\"149\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"288\" y1=\"187.3\" x2=\"173\" y2=\"72.3\" style=\"stroke:#222;stroke-width:1.4px\"/><polygon points=\"173,72.3 249.7,149 173,225.7 96.3,149\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M195.3,34 A16 16 0 0 0 200,45.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"184.5\" y=\"49.4\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M58,126.7 A16 16 0 0 0 69.3,122\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"69.1\" y=\"141.8\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M150.7,264 A16 16 0 0 0 146,252.7\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"161.5\" y=\"257.2\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M288,171.3 A16 16 0 0 0 276.7,176\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"276.9\" y=\"164.9\" text-anchor=\"middle\" style=\"font-size:12px;fill:#222\">45°</text><path d=\"M211.3,34 Q249.7,20 288,34\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"249.7\" y=\"19.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">25 cm</text><path d=\"M58,34 Q44,72.3 58,110.7\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"27.5\" y=\"77\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">25 cm</text><path d=\"M288,187.3 Q302,225.7 288,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"318.6\" y=\"230.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">25 cm</text><path d=\"M58,264 Q96.3,278 134.7,264\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"96.3\" y=\"287.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">25 cm</text></svg></div>","answer":"1250 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-2\" data-pool-index=\"2\"><ol><li>자른 선은 모두 변과 45°를 이루므로, 선을 따라 가로로 간 길이와 세로로 간 길이가 같습니다. 그래서 가운데 정사각형의 변도 45°로 기울어져 있고, 두 대각선은 가로와 세로 방향입니다.</li><li>위쪽 변의 점에서 내려오는 선을 늘이면, 가로로 (한 변 − 25) cm를 가는 동안 같은 길이만큼 내려가므로 왼쪽 변에서 아래 꼭짓점으로부터 25 cm 높이를 지납니다. 아래쪽 변의 점에서 올라가는 선은 같은 25 cm 높이에서 왼쪽 변으로부터 25 + 25 = 50 (cm) 떨어진 곳을 지납니다.</li><li>이 두 선은 서로 평행하므로 어느 높이에서나 가로로 50 cm 떨어져 있습니다. 가운데 정사각형의 왼쪽 꼭짓점과 오른쪽 꼭짓점은 각각 이 두 선 위에 같은 높이로 있으므로 가로 대각선의 길이는 50 cm입니다. 같은 방법으로 세로 대각선도 50 cm입니다.</li><li>정사각형은 마름모이기도 하므로 넓이는 50×50÷2 = 1250 (cm²)입니다.</li></ol></div>"},      ],
    },
    "5-1-u6-t6-5": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"0\"><p>직사각형 ㄱㄴㄷㄹ에 그림과 같이 몇 개의 선분을 그었습니다. 색칠한 부분의 넓이가 그림과 같을 때, 사각형 ㅁㅂㄷㅅ의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 350 200.5\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ 안의 선분과 색칠한 세 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"40,44 196.1,44 168.5,66.7 40,87.3\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"196.1,44 310,44 210.3,60\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,87.3 114.8,110.9 40,172.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,44 40,172.5 310,172.5 310,44\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"40\" y1=\"87.3\" x2=\"310\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"87.3\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"172.5\" x2=\"196.1\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"196.1\" y1=\"44\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"101.2\" y=\"65.2\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">10 cm²</text><text x=\"62.9\" y=\"128.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm²</text><path d=\"M254,23 Q238.8,22 238.8,47.3\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"284\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 cm²</text><text x=\"30\" y=\"41\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"30\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"320\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"322\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text><text x=\"170.5\" y=\"86.7\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅁ</text><text x=\"123.8\" y=\"130\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅂ</text><text x=\"197.3\" y=\"79\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅅ</text></svg></div>","answer":"19 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"0\"><ol><li>위쪽 변 위의 점과 꼭짓점 ㄴ, ㄷ을 이은 삼각형은 밑변이 ㄴㄷ이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>왼쪽 변 위의 점과 꼭짓점 ㄹ, ㄷ을 이은 삼각형은 밑변이 ㄹㄷ이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 사각형 ㅁㅂㄷㅅ에서 겹치고, 색칠한 세 부분은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분의 넓이는 두 삼각형이 덮지 못한 부분의 넓이와 같아서 사각형 ㅁㅂㄷㅅ의 넓이는 10 + 7 + 2 = 19 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"1\"><p>직사각형 ㄱㄴㄷㄹ에 그림과 같이 몇 개의 선분을 그었습니다. 색칠한 부분의 넓이가 그림과 같을 때, 사각형 ㅁㅂㄷㅅ의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 350 200.5\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ 안의 선분과 색칠한 세 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"40,44 196,44 167.5,67.5 40,88.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"196,44 310,44 210.6,60.4\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,88.5 114,111.5 40,172.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,44 40,172.5 310,172.5 310,44\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"40\" y1=\"88.5\" x2=\"310\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"88.5\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"172.5\" x2=\"196\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"196\" y1=\"44\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"100.9\" y=\"65.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 cm²</text><text x=\"62.7\" y=\"128.9\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">10 cm²</text><path d=\"M254,23 Q238.9,22 238.9,47.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"284\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 cm²</text><text x=\"30\" y=\"41\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"30\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"320\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"322\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text><text x=\"169.5\" y=\"87.5\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅁ</text><text x=\"123\" y=\"130.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅂ</text><text x=\"197.6\" y=\"79.4\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅅ</text></svg></div>","answer":"28 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"1\"><ol><li>위쪽 변 위의 점과 꼭짓점 ㄴ, ㄷ을 이은 삼각형은 밑변이 ㄴㄷ이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>왼쪽 변 위의 점과 꼭짓점 ㄹ, ㄷ을 이은 삼각형은 밑변이 ㄹㄷ이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 사각형 ㅁㅂㄷㅅ에서 겹치고, 색칠한 세 부분은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분의 넓이는 두 삼각형이 덮지 못한 부분의 넓이와 같아서 사각형 ㅁㅂㄷㅅ의 넓이는 15 + 10 + 3 = 28 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"2\"><p>직사각형 ㄱㄴㄷㄹ에 그림과 같이 몇 개의 선분을 그었습니다. 색칠한 부분의 넓이가 그림과 같을 때, 사각형 ㅁㅂㄷㅅ의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 350 200.5\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ 안의 선분과 색칠한 세 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"40,44 193.6,44 165.6,67.5 40,87.8\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"193.6,44 310,44 208.5,60.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,87.8 113.6,110.9 40,172.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,44 40,172.5 310,172.5 310,44\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"40\" y1=\"87.8\" x2=\"310\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"87.8\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"172.5\" x2=\"193.6\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"193.6\" y1=\"44\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"99.8\" y=\"65.5\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">19 cm²</text><text x=\"62.5\" y=\"128.4\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">13 cm²</text><path d=\"M254,23 Q237.4,22 237.4,47.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"284\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 cm²</text><text x=\"30\" y=\"41\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"30\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"320\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"322\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text><text x=\"167.6\" y=\"87.5\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅁ</text><text x=\"122.6\" y=\"130\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅂ</text><text x=\"195.5\" y=\"79.5\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅅ</text></svg></div>","answer":"36 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"2\"><ol><li>위쪽 변 위의 점과 꼭짓점 ㄴ, ㄷ을 이은 삼각형은 밑변이 ㄴㄷ이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>왼쪽 변 위의 점과 꼭짓점 ㄹ, ㄷ을 이은 삼각형은 밑변이 ㄹㄷ이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 사각형 ㅁㅂㄷㅅ에서 겹치고, 색칠한 세 부분은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분의 넓이는 두 삼각형이 덮지 못한 부분의 넓이와 같아서 사각형 ㅁㅂㄷㅅ의 넓이는 19 + 13 + 4 = 36 (cm²)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"0\"><p>직사각형 ㄱㄴㄷㄹ에 그림과 같이 몇 개의 선분을 그었습니다. 색칠한 부분의 넓이가 그림과 같을 때, 사각형 ㅁㅂㄷㅅ의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 350 200.5\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ 안의 선분과 색칠한 세 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"40,44 196.1,44 168,67.1 40,88\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"196.1,44 310,44 210.4,60.2\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,88 114.4,111.3 40,172.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,44 40,172.5 310,172.5 310,44\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"40\" y1=\"88\" x2=\"310\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"88\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"172.5\" x2=\"196.1\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"196.1\" y1=\"44\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"101\" y=\"65.5\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">50 cm²</text><text x=\"62.8\" y=\"128.6\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">34 cm²</text><path d=\"M254,23 Q238.8,22 238.8,47.4\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"284\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">10 cm²</text><text x=\"30\" y=\"41\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"30\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"320\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"322\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text><text x=\"170\" y=\"87.2\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅁ</text><text x=\"123.4\" y=\"130.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅂ</text><text x=\"197.4\" y=\"79.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅅ</text></svg></div>","answer":"94 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"0\"><ol><li>위쪽 변 위의 점과 꼭짓점 ㄴ, ㄷ을 이은 삼각형은 밑변이 ㄴㄷ이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>왼쪽 변 위의 점과 꼭짓점 ㄹ, ㄷ을 이은 삼각형은 밑변이 ㄹㄷ이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 사각형 ㅁㅂㄷㅅ에서 겹치고, 색칠한 세 부분은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분의 넓이는 두 삼각형이 덮지 못한 부분의 넓이와 같아서 사각형 ㅁㅂㄷㅅ의 넓이는 50 + 34 + 10 = 94 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"1\"><p>직사각형 ㄱㄴㄷㄹ에 그림과 같이 몇 개의 선분을 그었습니다. 색칠한 부분의 넓이가 그림과 같을 때, 사각형 ㅁㅂㄷㅅ의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 350 200.5\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ 안의 선분과 색칠한 세 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"40,44 191,44 163.5,67.4 40,87.2\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"191,44 310,44 206.4,60.6\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,87.2 113.1,110.3 40,172.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,44 40,172.5 310,172.5 310,44\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"40\" y1=\"87.2\" x2=\"310\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"87.2\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"172.5\" x2=\"191\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"191\" y1=\"44\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"98.6\" y=\"65.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">54 cm²</text><text x=\"62.4\" y=\"128\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">38 cm²</text><path d=\"M254,23 Q235.8,22 235.8,47.5\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"284\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">12 cm²</text><text x=\"30\" y=\"41\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"30\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"320\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"322\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text><text x=\"165.5\" y=\"87.5\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅁ</text><text x=\"122.1\" y=\"129.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅂ</text><text x=\"193.4\" y=\"79.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅅ</text></svg></div>","answer":"104 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"1\"><ol><li>위쪽 변 위의 점과 꼭짓점 ㄴ, ㄷ을 이은 삼각형은 밑변이 ㄴㄷ이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>왼쪽 변 위의 점과 꼭짓점 ㄹ, ㄷ을 이은 삼각형은 밑변이 ㄹㄷ이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 사각형 ㅁㅂㄷㅅ에서 겹치고, 색칠한 세 부분은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분의 넓이는 두 삼각형이 덮지 못한 부분의 넓이와 같아서 사각형 ㅁㅂㄷㅅ의 넓이는 54 + 38 + 12 = 104 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"2\"><p>직사각형 ㄱㄴㄷㄹ에 그림과 같이 몇 개의 선분을 그었습니다. 색칠한 부분의 넓이가 그림과 같을 때, 사각형 ㅁㅂㄷㅅ의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 350 200.5\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ 안의 선분과 색칠한 세 부분\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"40,44 192.8,44 165.6,66.9 40,86.8\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"192.8,44 310,44 207.6,60.2\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,86.8 114,110.3 40,172.5\" style=\"fill:#b5b5b5;stroke:none\"/><polygon points=\"40,44 40,172.5 310,172.5 310,44\" style=\"fill:none;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><line x1=\"40\" y1=\"86.8\" x2=\"310\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"86.8\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"40\" y1=\"172.5\" x2=\"192.8\" y2=\"44\" style=\"stroke:#222;stroke-width:1.4px\"/><line x1=\"192.8\" y1=\"44\" x2=\"310\" y2=\"172.5\" style=\"stroke:#222;stroke-width:1.4px\"/><text x=\"99.6\" y=\"65.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">56 cm²</text><text x=\"62.7\" y=\"127.9\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">40 cm²</text><path d=\"M254,23 Q236.8,22 236.8,47.4\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"284\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">12 cm²</text><text x=\"30\" y=\"41\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄱ</text><text x=\"30\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄴ</text><text x=\"320\" y=\"187.6\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄷ</text><text x=\"322\" y=\"45\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㄹ</text><text x=\"167.6\" y=\"86.9\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅁ</text><text x=\"123\" y=\"129.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅂ</text><text x=\"194.6\" y=\"79.3\" text-anchor=\"middle\" style=\"font-size:14px;fill:#222\">ㅅ</text></svg></div>","answer":"108 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-example-6-4\" data-pool-index=\"2\"><ol><li>위쪽 변 위의 점과 꼭짓점 ㄴ, ㄷ을 이은 삼각형은 밑변이 ㄴㄷ이고 높이가 직사각형의 세로와 같으므로 넓이가 직사각형의 반입니다.</li><li>왼쪽 변 위의 점과 꼭짓점 ㄹ, ㄷ을 이은 삼각형은 밑변이 ㄹㄷ이고 높이가 직사각형의 가로와 같으므로 넓이가 직사각형의 반입니다.</li><li>두 삼각형의 넓이의 합은 직사각형의 넓이와 같습니다. 두 삼각형은 사각형 ㅁㅂㄷㅅ에서 겹치고, 색칠한 세 부분은 어느 삼각형에도 들어가지 않습니다.</li><li>그러므로 겹친 부분의 넓이는 두 삼각형이 덮지 못한 부분의 넓이와 같아서 사각형 ㅁㅂㄷㅅ의 넓이는 56 + 40 + 12 = 108 (cm²)입니다.</li></ol></div>"},      ],
    },
    "5-1-u6-t6-7": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"0\"><p>직사각형 모양의 정원에 그림과 같이 폭이 2 m인 길을 만들었습니다. 이 길의 넓이가 70 m²일 때, 정원에서 길을 뺀 부분(색칠한 부분)의 넓이는 몇 m²인가요?</p><svg data-r03-area viewBox=\"0 0 436 250\" role=\"img\" aria-label=\"폭 2 m인 길이 있는 직사각형 정원\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:400px\"><polygon points=\"46,36 78,36 78,68 46,68\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"110,36 270,36 270,84 190,84 190,116 158,116 158,68 110,68\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"302,36 366,36 366,84 302,84\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"46,100 126,100 126,148 190,148 190,228 46,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"222,116 366,116 366,228 222,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M78,36 Q94,24 110,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"94\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M270,36 Q286,24 302,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"286\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M46,68 Q34,84 46,100\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"23.9\" y=\"88.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M270,36 Q260,60 270,84\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"248.9\" y=\"64.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 m</text><path d=\"M190,84 Q201,100 190,116\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><path d=\"M196,100 Q210,96 212,79\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"224\" y=\"77.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M366,36 Q390,132 366,228\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"397.9\" y=\"136.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">12 m</text></svg></div>","answer":"170 m²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"0\"><ol><li>길을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다.</li><li>세로로 놓인 부분: 왼쪽 위의 짧은 길과 그 아래 꼬리 모양 왼쪽의 길을 합하면 맨 위에서 꼬리 아래쪽 길의 아랫변까지의 길이와 같아 3 + 2 + 2 = 7 (m)입니다. 가운데 긴 세로 길은 12 − 3 = 9 (m), 오른쪽 위의 짧은 길은 3 m입니다. 길이의 합은 19 m이므로 넓이는 19×2 = 38 (m²)입니다.</li><li>가로로 놓인 부분의 넓이는 70 − 38 = 32 (m²)이므로 길이의 합은 32÷2 = 16 (m)입니다.</li><li>가로로 놓인 부분의 길이의 합은 정원의 가로에서 세로 길 두 개의 폭 2 m + 2 m를 뺀 것과 같으므로 정원의 가로는 16 + 4 = 20 (m)입니다.</li><li>정원의 넓이는 20×12 = 240 (m²)이므로 길을 뺀 부분의 넓이는 240 − 70 = 170 (m²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"1\"><p>직사각형 모양의 정원에 그림과 같이 폭이 2 m인 길을 만들었습니다. 이 길의 넓이가 90 m²일 때, 정원에서 길을 뺀 부분(색칠한 부분)의 넓이는 몇 m²인가요?</p><svg data-r03-area viewBox=\"0 0 436 250\" role=\"img\" aria-label=\"폭 2 m인 길이 있는 직사각형 정원\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:400px\"><polygon points=\"46,36 71.6,36 71.6,61.6 46,61.6\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"97.2,36 276.4,36 276.4,87.2 186.8,87.2 186.8,125.6 161.2,125.6 161.2,61.6 97.2,61.6\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"302,36 366,36 366,87.2 302,87.2\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"46,87.2 135.6,87.2 135.6,151.2 186.8,151.2 186.8,228 46,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"212.4,112.8 366,112.8 366,228 212.4,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M71.6,36 Q84.4,24 97.2,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"84.4\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M276.4,36 Q289.2,24 302,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"289.2\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M46,61.6 Q34,74.4 46,87.2\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"23.9\" y=\"79.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M276.4,36 Q266.4,61.6 276.4,87.2\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"255.2\" y=\"66.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 m</text><path d=\"M186.8,87.2 Q197.8,106.4 186.8,125.6\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><path d=\"M192.8,106.4 Q206.8,102.4 208.8,82.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"220.8\" y=\"80.9\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">3 m</text><path d=\"M366,36 Q390,132 366,228\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"397.9\" y=\"136.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">15 m</text></svg></div>","answer":"285 m²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"1\"><ol><li>길을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다.</li><li>세로로 놓인 부분: 왼쪽 위의 짧은 길과 그 아래 꼬리 모양 왼쪽의 길을 합하면 맨 위에서 꼬리 아래쪽 길의 아랫변까지의 길이와 같아 4 + 3 + 2 = 9 (m)입니다. 가운데 긴 세로 길은 15 − 4 = 11 (m), 오른쪽 위의 짧은 길은 4 m입니다. 길이의 합은 24 m이므로 넓이는 24×2 = 48 (m²)입니다.</li><li>가로로 놓인 부분의 넓이는 90 − 48 = 42 (m²)이므로 길이의 합은 42÷2 = 21 (m)입니다.</li><li>가로로 놓인 부분의 길이의 합은 정원의 가로에서 세로 길 두 개의 폭 2 m + 2 m를 뺀 것과 같으므로 정원의 가로는 21 + 4 = 25 (m)입니다.</li><li>정원의 넓이는 25×15 = 375 (m²)이므로 길을 뺀 부분의 넓이는 375 − 90 = 285 (m²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"2\"><p>직사각형 모양의 정원에 그림과 같이 폭이 2 m인 길을 만들었습니다. 이 길의 넓이가 80 m²일 때, 정원에서 길을 뺀 부분(색칠한 부분)의 넓이는 몇 m²인가요?</p><svg data-r03-area viewBox=\"0 0 436 261.6\" role=\"img\" aria-label=\"폭 2 m인 길이 있는 직사각형 정원\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:400px\"><polygon points=\"46,36 75.1,36 75.1,65.1 46,65.1\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"104.2,36 278.7,36 278.7,94.2 191.5,94.2 191.5,123.3 162.4,123.3 162.4,65.1 104.2,65.1\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"307.8,36 366,36 366,94.2 307.8,94.2\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"46,94.2 133.3,94.2 133.3,152.4 191.5,152.4 191.5,239.6 46,239.6\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"220.5,123.3 366,123.3 366,239.6 220.5,239.6\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M75.1,36 Q89.6,24 104.2,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"89.6\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M278.7,36 Q293.3,24 307.8,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"293.3\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M46,65.1 Q34,79.6 46,94.2\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"23.9\" y=\"84.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M278.7,36 Q268.7,65.1 278.7,94.2\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"257.6\" y=\"69.8\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">4 m</text><path d=\"M191.5,94.2 Q202.5,108.7 191.5,123.3\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><path d=\"M197.5,108.7 Q211.5,104.7 213.5,89.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"225.5\" y=\"87.9\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M366,36 Q390,137.8 366,239.6\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"397.9\" y=\"142.5\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">14 m</text></svg></div>","answer":"228 m²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"2\"><ol><li>길을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다.</li><li>세로로 놓인 부분: 왼쪽 위의 짧은 길과 그 아래 꼬리 모양 왼쪽의 길을 합하면 맨 위에서 꼬리 아래쪽 길의 아랫변까지의 길이와 같아 4 + 2 + 2 = 8 (m)입니다. 가운데 긴 세로 길은 14 − 4 = 10 (m), 오른쪽 위의 짧은 길은 4 m입니다. 길이의 합은 22 m이므로 넓이는 22×2 = 44 (m²)입니다.</li><li>가로로 놓인 부분의 넓이는 80 − 44 = 36 (m²)이므로 길이의 합은 36÷2 = 18 (m)입니다.</li><li>가로로 놓인 부분의 길이의 합은 정원의 가로에서 세로 길 두 개의 폭 2 m + 2 m를 뺀 것과 같으므로 정원의 가로는 18 + 4 = 22 (m)입니다.</li><li>정원의 넓이는 22×14 = 308 (m²)이므로 길을 뺀 부분의 넓이는 308 − 80 = 228 (m²)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"0\"><p>직사각형 모양의 정원에 그림과 같이 폭이 2 m인 길을 만들었습니다. 이 길의 넓이가 190 m²일 때, 정원에서 길을 뺀 부분(색칠한 부분)의 넓이는 몇 m²인가요?</p><svg data-r03-area viewBox=\"0 0 436 254.9\" role=\"img\" aria-label=\"폭 2 m인 길이 있는 직사각형 정원\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:400px\"><polygon points=\"46,36 70.6,36 70.6,48.3 46,48.3\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"82.9,36 273.7,36 273.7,85.2 156.8,85.2 156.8,116 144.5,116 144.5,48.3 82.9,48.3\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"286,36 366,36 366,85.2 286,85.2\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"46,60.6 132.2,60.6 132.2,128.3 156.8,128.3 156.8,232.9 46,232.9\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"169.1,97.5 366,97.5 366,232.9 169.1,232.9\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M70.6,36 Q76.8,24 82.9,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"76.8\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M273.7,36 Q279.8,24 286,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"279.8\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M46,48.3 Q34,54.5 46,60.6\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"23.9\" y=\"59.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M273.7,36 Q263.7,60.6 273.7,85.2\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"252.5\" y=\"65.3\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 m</text><path d=\"M156.8,85.2 Q167.8,100.6 156.8,116\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><path d=\"M162.8,100.6 Q176.8,96.6 178.8,80.2\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"190.8\" y=\"78.9\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">5 m</text><path d=\"M366,36 Q390,134.5 366,232.9\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"397.9\" y=\"139.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">32 m</text></svg></div>","answer":"1474 m²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"0\"><ol><li>길을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다.</li><li>세로로 놓인 부분: 왼쪽 위의 짧은 길과 그 아래 꼬리 모양 왼쪽의 길을 합하면 맨 위에서 꼬리 아래쪽 길의 아랫변까지의 길이와 같아 8 + 5 + 2 = 15 (m)입니다. 가운데 긴 세로 길은 32 − 8 = 24 (m), 오른쪽 위의 짧은 길은 8 m입니다. 길이의 합은 47 m이므로 넓이는 47×2 = 94 (m²)입니다.</li><li>가로로 놓인 부분의 넓이는 190 − 94 = 96 (m²)이므로 길이의 합은 96÷2 = 48 (m)입니다.</li><li>가로로 놓인 부분의 길이의 합은 정원의 가로에서 세로 길 두 개의 폭 2 m + 2 m를 뺀 것과 같으므로 정원의 가로는 48 + 4 = 52 (m)입니다.</li><li>정원의 넓이는 52×32 = 1664 (m²)이므로 길을 뺀 부분의 넓이는 1664 − 190 = 1474 (m²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"1\"><p>직사각형 모양의 정원에 그림과 같이 폭이 2 m인 길을 만들었습니다. 이 길의 넓이가 218 m²일 때, 정원에서 길을 뺀 부분(색칠한 부분)의 넓이는 몇 m²인가요?</p><svg data-r03-area viewBox=\"0 0 436 250\" role=\"img\" aria-label=\"폭 2 m인 길이 있는 직사각형 정원\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:400px\"><polygon points=\"46,36 72.7,36 72.7,46.7 46,46.7\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"83.3,36 275.3,36 275.3,84 152.7,84 152.7,116 142,116 142,46.7 83.3,46.7\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"286,36 366,36 366,84 286,84\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"46,57.3 131.3,57.3 131.3,126.7 152.7,126.7 152.7,228 46,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"163.3,94.7 366,94.7 366,228 163.3,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M72.7,36 Q78,24 83.3,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"78\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M275.3,36 Q280.7,24 286,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"280.7\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M46,46.7 Q34,52 46,57.3\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"23.9\" y=\"56.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M275.3,36 Q265.3,60 275.3,84\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"254.2\" y=\"64.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">9 m</text><path d=\"M152.7,84 Q163.7,100 152.7,116\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><path d=\"M158.7,100 Q172.7,96 174.7,79\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"186.7\" y=\"77.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 m</text><path d=\"M366,36 Q390,132 366,228\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"397.9\" y=\"136.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">36 m</text></svg></div>","answer":"1942 m²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"1\"><ol><li>길을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다.</li><li>세로로 놓인 부분: 왼쪽 위의 짧은 길과 그 아래 꼬리 모양 왼쪽의 길을 합하면 맨 위에서 꼬리 아래쪽 길의 아랫변까지의 길이와 같아 9 + 6 + 2 = 17 (m)입니다. 가운데 긴 세로 길은 36 − 9 = 27 (m), 오른쪽 위의 짧은 길은 9 m입니다. 길이의 합은 53 m이므로 넓이는 53×2 = 106 (m²)입니다.</li><li>가로로 놓인 부분의 넓이는 218 − 106 = 112 (m²)이므로 길이의 합은 112÷2 = 56 (m)입니다.</li><li>가로로 놓인 부분의 길이의 합은 정원의 가로에서 세로 길 두 개의 폭 2 m + 2 m를 뺀 것과 같으므로 정원의 가로는 56 + 4 = 60 (m)입니다.</li><li>정원의 넓이는 60×36 = 2160 (m²)이므로 길을 뺀 부분의 넓이는 2160 − 218 = 1942 (m²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"2\"><p>직사각형 모양의 정원에 그림과 같이 폭이 2 m인 길을 만들었습니다. 이 길의 넓이가 180 m²일 때, 정원에서 길을 뺀 부분(색칠한 부분)의 넓이는 몇 m²인가요?</p><svg data-r03-area viewBox=\"0 0 436 250\" role=\"img\" aria-label=\"폭 2 m인 길이 있는 직사각형 정원\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:400px\"><polygon points=\"46,36 71.6,36 71.6,48.8 46,48.8\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"84.4,36 276.4,36 276.4,80.8 161.2,80.8 161.2,112.8 148.4,112.8 148.4,48.8 84.4,48.8\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"289.2,36 366,36 366,80.8 289.2,80.8\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"46,61.6 135.6,61.6 135.6,125.6 161.2,125.6 161.2,228 46,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><polygon points=\"174,93.6 366,93.6 366,228 174,228\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M71.6,36 Q78,24 84.4,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"78\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M276.4,36 Q282.8,24 289.2,36\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"282.8\" y=\"22.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M46,48.8 Q34,55.2 46,61.6\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"23.9\" y=\"59.9\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">2 m</text><path d=\"M276.4,36 Q266.4,58.4 276.4,80.8\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"255.2\" y=\"63.1\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 m</text><path d=\"M161.2,80.8 Q172.2,96.8 161.2,112.8\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><path d=\"M167.2,96.8 Q181.2,92.8 183.2,75.8\" style=\"fill:none;stroke:#222;stroke-width:1px\"/><text x=\"195.2\" y=\"74.5\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">5 m</text><path d=\"M366,36 Q390,132 366,228\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"397.9\" y=\"136.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">30 m</text></svg></div>","answer":"1320 m²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-2\" data-pool-index=\"2\"><ol><li>길을 세로로 놓인 부분과 가로로 놓인 부분으로 나눕니다.</li><li>세로로 놓인 부분: 왼쪽 위의 짧은 길과 그 아래 꼬리 모양 왼쪽의 길을 합하면 맨 위에서 꼬리 아래쪽 길의 아랫변까지의 길이와 같아 7 + 5 + 2 = 14 (m)입니다. 가운데 긴 세로 길은 30 − 7 = 23 (m), 오른쪽 위의 짧은 길은 7 m입니다. 길이의 합은 44 m이므로 넓이는 44×2 = 88 (m²)입니다.</li><li>가로로 놓인 부분의 넓이는 180 − 88 = 92 (m²)이므로 길이의 합은 92÷2 = 46 (m)입니다.</li><li>가로로 놓인 부분의 길이의 합은 정원의 가로에서 세로 길 두 개의 폭 2 m + 2 m를 뺀 것과 같으므로 정원의 가로는 46 + 4 = 50 (m)입니다.</li><li>정원의 넓이는 50×30 = 1500 (m²)이므로 길을 뺀 부분의 넓이는 1500 − 180 = 1320 (m²)입니다.</li></ol></div>"},      ],
    },
    "5-1-u6-t6-8": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"0\"><p>한 변이 8 cm인 정사각형의 네 변에서 모양과 크기가 같은 부분을 잘라 냈습니다. 비스듬한 선은 정사각형 변과 45°를 이룹니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"-38 -22 260 228\" role=\"img\" aria-label=\"네 변에서 같은 모양을 오려 낸 정사각형\" style=\"width:100%;max-width:260px;height:auto;display:block;margin:6px auto\"><polygon points=\"0,0 46,0 69,23 115,23 138,0 184,0 184,46 161,69 161,115 184,138 184,184 138,184 115,161 69,161 46,184 0,184 0,138 23,115 23,69 0,46\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"23\" y=\"-11.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"161\" y=\"-11.5\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"92\" y=\"35.65\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"-16.1\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"200.1\" y=\"23\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"37.95\" y=\"92\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"146.05\" y=\"92\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"-16.1\" y=\"161\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"200.1\" y=\"161\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"23\" y=\"196.65\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"161\" y=\"196.65\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"92\" y=\"147.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text></svg></div>","answer":"52 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"0\"><ol><li>정사각형 한 변의 양쪽에 2 cm씩 남아 있으므로 잘라 낸 부분의 입구는 8 − 2 − 2 = 4 cm입니다.</li><li>안쪽에 남은 평행한 변은 2 cm입니다. 비스듬한 선의 각이 45°이므로 잘라 낸 깊이는 (4 − 2) ÷ 2 = 1 cm입니다.</li><li>잘라 낸 사다리꼴 네 개의 넓이는 (4 + 2) × 1 ÷ 2 × 4 = 12 cm²입니다.</li><li>색칠한 부분은 8 × 8 − 12 = 52 cm²입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"1\"><p>한 변이 10 cm인 정사각형의 네 변에서 모양과 크기가 같은 부분을 잘라 냈습니다. 비스듬한 선은 정사각형 변과 45°를 이룹니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"-38 -22 260 228\" role=\"img\" aria-label=\"네 변에서 같은 모양을 오려 낸 정사각형\" style=\"width:100%;max-width:260px;height:auto;display:block;margin:6px auto\"><polygon points=\"0,0 36.8,0 73.6,36.8 110.4,36.8 147.2,0 184,0 184,36.8 147.2,73.6 147.2,110.4 184,147.2 184,184 147.2,184 110.4,147.2 73.6,147.2 36.8,184 0,184 0,147.2 36.8,110.4 36.8,73.6 0,36.8\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"18.4\" y=\"-9.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"165.6\" y=\"-9.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"92\" y=\"46.92\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"-12.88\" y=\"18.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"196.88\" y=\"18.4\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"48.76\" y=\"92\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"135.24\" y=\"92\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"-12.88\" y=\"165.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"196.88\" y=\"165.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"18.4\" y=\"194.12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"165.6\" y=\"194.12\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"92\" y=\"136.16\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text></svg></div>","answer":"68 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"1\"><ol><li>정사각형 한 변의 양쪽에 2 cm씩 남아 있으므로 잘라 낸 부분의 입구는 10 − 2 − 2 = 6 cm입니다.</li><li>안쪽에 남은 평행한 변은 2 cm입니다. 비스듬한 선의 각이 45°이므로 잘라 낸 깊이는 (6 − 2) ÷ 2 = 2 cm입니다.</li><li>잘라 낸 사다리꼴 네 개의 넓이는 (6 + 2) × 2 ÷ 2 × 4 = 32 cm²입니다.</li><li>색칠한 부분은 10 × 10 − 32 = 68 cm²입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"2\"><p>한 변이 12 cm인 정사각형의 네 변에서 모양과 크기가 같은 부분을 잘라 냈습니다. 비스듬한 선은 정사각형 변과 45°를 이룹니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"-38 -22 260 228\" role=\"img\" aria-label=\"네 변에서 같은 모양을 오려 낸 정사각형\" style=\"width:100%;max-width:260px;height:auto;display:block;margin:6px auto\"><polygon points=\"0,0 30.667,0 76.667,46 107.333,46 153.333,0 184,0 184,30.667 138,76.667 138,107.333 184,153.333 184,184 153.333,184 107.333,138 76.667,138 30.667,184 0,184 0,153.333 46,107.333 46,76.667 0,30.667\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><text x=\"15.333\" y=\"-7.667\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"168.667\" y=\"-7.667\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"92\" y=\"54.433\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"-10.733\" y=\"15.333\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"194.733\" y=\"15.333\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"55.967\" y=\"92\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"128.033\" y=\"92\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"-10.733\" y=\"168.667\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"194.733\" y=\"168.667\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"15.333\" y=\"192.433\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"168.667\" y=\"192.433\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text><text x=\"92\" y=\"128.8\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:11px;font-family:inherit;fill:#222\">2 cm</text></svg></div>","answer":"84 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"2\"><ol><li>정사각형 한 변의 양쪽에 2 cm씩 남아 있으므로 잘라 낸 부분의 입구는 12 − 2 − 2 = 8 cm입니다.</li><li>안쪽에 남은 평행한 변은 2 cm입니다. 비스듬한 선의 각이 45°이므로 잘라 낸 깊이는 (8 − 2) ÷ 2 = 3 cm입니다.</li><li>잘라 낸 사다리꼴 네 개의 넓이는 (8 + 2) × 3 ÷ 2 × 4 = 60 cm²입니다.</li><li>색칠한 부분은 12 × 12 − 60 = 84 cm²입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"0\"><p>그림과 같이 한 변의 길이가 24 cm인 정사각형의 네 변에서 모양과 크기가 같은 부분을 잘라 냈습니다. 비스듬한 선은 정사각형의 변과 45°를 이룹니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 360\" role=\"img\" aria-label=\"네 변의 가운데를 잘라 낸 정사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"60,50 120,50 150,80 210,80 240,50 300,50 300,110 270,140 270,200 300,230 300,290 240,290 210,260 150,260 120,290 60,290 60,230 90,200 90,140 60,110\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M60,50 Q90,36 120,50\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"90\" y=\"35.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M240,50 Q270,36 300,50\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"270\" y=\"35.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M60,290 Q90,304 120,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"90\" y=\"313.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M240,290 Q270,304 300,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"270\" y=\"313.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M60,50 Q46,80 60,110\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"33.2\" y=\"84.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M60,230 Q46,260 60,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"33.2\" y=\"264.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M300,50 Q314,80 300,110\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"326.9\" y=\"84.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M300,230 Q314,260 300,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"326.9\" y=\"264.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M150,80 Q180,90 210,80\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"180\" y=\"101.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M150,260 Q180,250 210,260\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"180\" y=\"247.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M90,140 Q100,170 90,200\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"114.9\" y=\"174.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text><path d=\"M270,140 Q260,170 270,200\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"245.2\" y=\"174.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">6 cm</text></svg></div>","answer":"468 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"0\"><ol><li>한 변 24 cm에서 양 끝의 6 cm씩을 빼면 잘라 낸 부분의 입구는 24 − 6 − 6 = 12 (cm)입니다.</li><li>안쪽 변이 6 cm이므로 비스듬한 선 하나가 가로로 차지하는 길이는 (12 − 6)÷2 = 3 (cm)입니다. 비스듬한 선이 변과 45°를 이루어 직각이등변삼각형이 생기므로 잘라 낸 깊이도 3 cm입니다.</li><li>잘라 낸 부분 하나는 윗변 12 cm, 아랫변 6 cm, 높이 3 cm인 사다리꼴입니다. 두 개를 거꾸로 맞붙이면 밑변 12 + 6 = 18 (cm), 높이 3 cm인 평행사변형이 되고, 이런 평행사변형 두 개를 이어 붙이면 밑변 18 cm, 높이 3 + 3 = 6 (cm)인 평행사변형이 됩니다.</li><li>잘라 낸 네 부분의 넓이는 18×6 = 108 (cm²)이므로 색칠한 부분의 넓이는 24×24 − 108 = 468 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"1\"><p>그림과 같이 한 변의 길이가 28 cm인 정사각형의 네 변에서 모양과 크기가 같은 부분을 잘라 냈습니다. 비스듬한 선은 정사각형의 변과 45°를 이룹니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 360\" role=\"img\" aria-label=\"네 변의 가운데를 잘라 낸 정사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"60,50 120,50 150,80 210,80 240,50 300,50 300,110 270,140 270,200 300,230 300,290 240,290 210,260 150,260 120,290 60,290 60,230 90,200 90,140 60,110\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M60,50 Q90,36 120,50\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"90\" y=\"35.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M240,50 Q270,36 300,50\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"270\" y=\"35.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M60,290 Q90,304 120,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"90\" y=\"313.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M240,290 Q270,304 300,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"270\" y=\"313.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M60,50 Q46,80 60,110\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"33.2\" y=\"84.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M60,230 Q46,260 60,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"33.2\" y=\"264.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M300,50 Q314,80 300,110\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"326.9\" y=\"84.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M300,230 Q314,260 300,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"326.9\" y=\"264.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M150,80 Q180,90 210,80\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"180\" y=\"101.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M150,260 Q180,250 210,260\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"180\" y=\"247.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M90,140 Q100,170 90,200\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"114.9\" y=\"174.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text><path d=\"M270,140 Q260,170 270,200\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"245.2\" y=\"174.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">7 cm</text></svg></div>","answer":"637 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"1\"><ol><li>한 변 28 cm에서 양 끝의 7 cm씩을 빼면 잘라 낸 부분의 입구는 28 − 7 − 7 = 14 (cm)입니다.</li><li>안쪽 변이 7 cm이므로 비스듬한 선 하나가 가로로 차지하는 길이는 (14 − 7)÷2 = 3.5 (cm)입니다. 비스듬한 선이 변과 45°를 이루어 직각이등변삼각형이 생기므로 잘라 낸 깊이도 3.5 cm입니다.</li><li>잘라 낸 부분 하나는 윗변 14 cm, 아랫변 7 cm, 높이 3.5 cm인 사다리꼴입니다. 두 개를 거꾸로 맞붙이면 밑변 14 + 7 = 21 (cm), 높이 3.5 cm인 평행사변형이 되고, 이런 평행사변형 두 개를 이어 붙이면 밑변 21 cm, 높이 3.5 + 3.5 = 7 (cm)인 평행사변형이 됩니다.</li><li>잘라 낸 네 부분의 넓이는 21×7 = 147 (cm²)이므로 색칠한 부분의 넓이는 28×28 − 147 = 637 (cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"2\"><p>그림과 같이 한 변의 길이가 32 cm인 정사각형의 네 변에서 모양과 크기가 같은 부분을 잘라 냈습니다. 비스듬한 선은 정사각형의 변과 45°를 이룹니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p><svg data-r03-area viewBox=\"0 0 360 360\" role=\"img\" aria-label=\"네 변의 가운데를 잘라 낸 정사각형\" style=\"width:100%;height:auto;display:block;margin:6px auto;font-family:inherit;max-width:360px\"><polygon points=\"60,50 120,50 150,80 210,80 240,50 300,50 300,110 270,140 270,200 300,230 300,290 240,290 210,260 150,260 120,290 60,290 60,230 90,200 90,140 60,110\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.4px;stroke-linejoin:round\"/><path d=\"M60,50 Q90,36 120,50\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"90\" y=\"35.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M240,50 Q270,36 300,50\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"270\" y=\"35.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M60,290 Q90,304 120,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"90\" y=\"313.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M240,290 Q270,304 300,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"270\" y=\"313.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M60,50 Q46,80 60,110\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"33.2\" y=\"84.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M60,230 Q46,260 60,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"33.2\" y=\"264.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M300,50 Q314,80 300,110\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"326.9\" y=\"84.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M300,230 Q314,260 300,290\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"326.9\" y=\"264.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M150,80 Q180,90 210,80\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"180\" y=\"101.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M150,260 Q180,250 210,260\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"180\" y=\"247.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M90,140 Q100,170 90,200\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"114.9\" y=\"174.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text><path d=\"M270,140 Q260,170 270,200\" style=\"fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:4 3\"/><text x=\"245.2\" y=\"174.7\" text-anchor=\"middle\" style=\"font-size:13px;fill:#222\">8 cm</text></svg></div>","answer":"832 cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1-u6-e6-mission-3\" data-pool-index=\"2\"><ol><li>한 변 32 cm에서 양 끝의 8 cm씩을 빼면 잘라 낸 부분의 입구는 32 − 8 − 8 = 16 (cm)입니다.</li><li>안쪽 변이 8 cm이므로 비스듬한 선 하나가 가로로 차지하는 길이는 (16 − 8)÷2 = 4 (cm)입니다. 비스듬한 선이 변과 45°를 이루어 직각이등변삼각형이 생기므로 잘라 낸 깊이도 4 cm입니다.</li><li>잘라 낸 부분 하나는 윗변 16 cm, 아랫변 8 cm, 높이 4 cm인 사다리꼴입니다. 두 개를 거꾸로 맞붙이면 밑변 16 + 8 = 24 (cm), 높이 4 cm인 평행사변형이 되고, 이런 평행사변형 두 개를 이어 붙이면 밑변 24 cm, 높이 4 + 4 = 8 (cm)인 평행사변형이 됩니다.</li><li>잘라 낸 네 부분의 넓이는 24×8 = 192 (cm²)이므로 색칠한 부분의 넓이는 32×32 − 192 = 832 (cm²)입니다.</li></ol></div>"},      ],
    },
    "5-1s-u6-t48": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"0\"><p>다음 그림은 정사각형 3개를 나란히 이어 붙인 것입니다. 색칠한 부분의 넓이를 구하세요.</p><svg data-r03-area viewBox=\"-44.1 -110 288.1 114\" style=\"width:100%;max-width:289px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형 3개를 이어 붙이고 두 선을 그은 그림\"><polygon points=\"80,0 80,-26.7 160,-53.3 160,-40\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"0,0 80,0 80,-80 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"80,0 160,0 160,-80 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"160,0 240,0 240,-80 160,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><line x1=\"0\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><line x1=\"80\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><path d=\"M0,-80 Q40,-94 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"40\" y=\"-98.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">6cm</text><path d=\"M0,0 Q-14,-40 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"-25.6\" y=\"-40\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">6cm</text></svg></div>","answer":"9cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"0\"><ol><li>왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 그은 선은 가로로 18cm 가는 동안 6cm 올라가므로, 첫째 세로선에서의 높이는 6 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 2(cm), 둘째 세로선에서의 높이는 6 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = 4(cm)입니다.</li><li>둘째 정사각형의 왼쪽 아래 꼭짓점에서 그은 선은 가로로 12cm 가는 동안 6cm 올라가므로, 둘째 세로선에서의 높이는 6 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 3(cm)입니다.</li><li>색칠한 부분은 두 세로선 위의 변이 평행한 사다리꼴로, 평행한 두 변은 2cm와 4 − 3 = 1(cm)이고 높이는 6cm입니다.</li><li>넓이는 (2 + 1) × 6 ÷ 2 = 3 × 6 ÷ 2 = 9(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"1\"><p>다음 그림은 정사각형 3개를 나란히 이어 붙인 것입니다. 색칠한 부분의 넓이를 구하세요.</p><svg data-r03-area viewBox=\"-44.1 -110 288.1 114\" style=\"width:100%;max-width:289px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형 3개를 이어 붙이고 두 선을 그은 그림\"><polygon points=\"80,0 80,-26.7 160,-53.3 160,-40\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"0,0 80,0 80,-80 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"80,0 160,0 160,-80 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"160,0 240,0 240,-80 160,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><line x1=\"0\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><line x1=\"80\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><path d=\"M0,-80 Q40,-94 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"40\" y=\"-98.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">12cm</text><path d=\"M0,0 Q-14,-40 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"-25.6\" y=\"-40\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">12cm</text></svg></div>","answer":"36cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"1\"><ol><li>왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 그은 선은 가로로 36cm 가는 동안 12cm 올라가므로, 첫째 세로선에서의 높이는 12 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 4(cm), 둘째 세로선에서의 높이는 12 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = 8(cm)입니다.</li><li>둘째 정사각형의 왼쪽 아래 꼭짓점에서 그은 선은 가로로 24cm 가는 동안 12cm 올라가므로, 둘째 세로선에서의 높이는 12 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 6(cm)입니다.</li><li>색칠한 부분은 두 세로선 위의 변이 평행한 사다리꼴로, 평행한 두 변은 4cm와 8 − 6 = 2(cm)이고 높이는 12cm입니다.</li><li>넓이는 (4 + 2) × 12 ÷ 2 = 6 × 12 ÷ 2 = 36(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"2\"><p>다음 그림은 정사각형 3개를 나란히 이어 붙인 것입니다. 색칠한 부분의 넓이를 구하세요.</p><svg data-r03-area viewBox=\"-44.1 -110 288.1 114\" style=\"width:100%;max-width:289px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형 3개를 이어 붙이고 두 선을 그은 그림\"><polygon points=\"80,0 80,-26.7 160,-53.3 160,-40\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"0,0 80,0 80,-80 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"80,0 160,0 160,-80 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"160,0 240,0 240,-80 160,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><line x1=\"0\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><line x1=\"80\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><path d=\"M0,-80 Q40,-94 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"40\" y=\"-98.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">18cm</text><path d=\"M0,0 Q-14,-40 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"-25.6\" y=\"-40\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">18cm</text></svg></div>","answer":"81cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"2\"><ol><li>왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 그은 선은 가로로 54cm 가는 동안 18cm 올라가므로, 첫째 세로선에서의 높이는 18 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 6(cm), 둘째 세로선에서의 높이는 18 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = 12(cm)입니다.</li><li>둘째 정사각형의 왼쪽 아래 꼭짓점에서 그은 선은 가로로 36cm 가는 동안 18cm 올라가므로, 둘째 세로선에서의 높이는 18 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 9(cm)입니다.</li><li>색칠한 부분은 두 세로선 위의 변이 평행한 사다리꼴로, 평행한 두 변은 6cm와 12 − 9 = 3(cm)이고 높이는 18cm입니다.</li><li>넓이는 (6 + 3) × 18 ÷ 2 = 9 × 18 ÷ 2 = 81(cm²)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"0\"><p>다음 그림은 정사각형 3개를 나란히 이어 붙인 것입니다. 색칠한 부분의 넓이를 구하세요.</p><svg data-r03-area viewBox=\"-44.1 -110 288.1 114\" style=\"width:100%;max-width:289px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형 3개를 이어 붙이고 두 선을 그은 그림\"><polygon points=\"80,0 80,-26.7 160,-53.3 160,-40\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"0,0 80,0 80,-80 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"80,0 160,0 160,-80 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"160,0 240,0 240,-80 160,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><line x1=\"0\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><line x1=\"80\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><path d=\"M0,-80 Q40,-94 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"40\" y=\"-98.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">44cm</text><path d=\"M0,0 Q-14,-40 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"-25.6\" y=\"-40\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">44cm</text></svg></div>","answer":"484cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"0\"><ol><li>왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 그은 선은 가로로 132cm 가는 동안 44cm 올라가므로, 첫째 세로선에서의 높이는 44 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 14<span class=\"math-fraction\" role=\"img\" aria-label=\"14과 3분의 2\"><span>2</span><span>3</span></span>(cm), 둘째 세로선에서의 높이는 44 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = 29<span class=\"math-fraction\" role=\"img\" aria-label=\"29과 3분의 1\"><span>1</span><span>3</span></span>(cm)입니다.</li><li>둘째 정사각형의 왼쪽 아래 꼭짓점에서 그은 선은 가로로 88cm 가는 동안 44cm 올라가므로, 둘째 세로선에서의 높이는 44 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 22(cm)입니다.</li><li>색칠한 부분은 두 세로선 위의 변이 평행한 사다리꼴로, 평행한 두 변은 14<span class=\"math-fraction\" role=\"img\" aria-label=\"14과 3분의 2\"><span>2</span><span>3</span></span>cm와 29<span class=\"math-fraction\" role=\"img\" aria-label=\"29과 3분의 1\"><span>1</span><span>3</span></span> − 22 = 7<span class=\"math-fraction\" role=\"img\" aria-label=\"7과 3분의 1\"><span>1</span><span>3</span></span>(cm)이고 높이는 44cm입니다.</li><li>넓이는 (14<span class=\"math-fraction\" role=\"img\" aria-label=\"14과 3분의 2\"><span>2</span><span>3</span></span> + 7<span class=\"math-fraction\" role=\"img\" aria-label=\"7과 3분의 1\"><span>1</span><span>3</span></span>) × 44 ÷ 2 = 22 × 44 ÷ 2 = 484(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"1\"><p>다음 그림은 정사각형 3개를 나란히 이어 붙인 것입니다. 색칠한 부분의 넓이를 구하세요.</p><svg data-r03-area viewBox=\"-44.1 -110 288.1 114\" style=\"width:100%;max-width:289px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형 3개를 이어 붙이고 두 선을 그은 그림\"><polygon points=\"80,0 80,-26.7 160,-53.3 160,-40\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"0,0 80,0 80,-80 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"80,0 160,0 160,-80 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"160,0 240,0 240,-80 160,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><line x1=\"0\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><line x1=\"80\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><path d=\"M0,-80 Q40,-94 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"40\" y=\"-98.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">50cm</text><path d=\"M0,0 Q-14,-40 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"-25.6\" y=\"-40\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">50cm</text></svg></div>","answer":"625cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"1\"><ol><li>왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 그은 선은 가로로 150cm 가는 동안 50cm 올라가므로, 첫째 세로선에서의 높이는 50 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 16<span class=\"math-fraction\" role=\"img\" aria-label=\"16과 3분의 2\"><span>2</span><span>3</span></span>(cm), 둘째 세로선에서의 높이는 50 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = 33<span class=\"math-fraction\" role=\"img\" aria-label=\"33과 3분의 1\"><span>1</span><span>3</span></span>(cm)입니다.</li><li>둘째 정사각형의 왼쪽 아래 꼭짓점에서 그은 선은 가로로 100cm 가는 동안 50cm 올라가므로, 둘째 세로선에서의 높이는 50 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 25(cm)입니다.</li><li>색칠한 부분은 두 세로선 위의 변이 평행한 사다리꼴로, 평행한 두 변은 16<span class=\"math-fraction\" role=\"img\" aria-label=\"16과 3분의 2\"><span>2</span><span>3</span></span>cm와 33<span class=\"math-fraction\" role=\"img\" aria-label=\"33과 3분의 1\"><span>1</span><span>3</span></span> − 25 = 8<span class=\"math-fraction\" role=\"img\" aria-label=\"8과 3분의 1\"><span>1</span><span>3</span></span>(cm)이고 높이는 50cm입니다.</li><li>넓이는 (16<span class=\"math-fraction\" role=\"img\" aria-label=\"16과 3분의 2\"><span>2</span><span>3</span></span> + 8<span class=\"math-fraction\" role=\"img\" aria-label=\"8과 3분의 1\"><span>1</span><span>3</span></span>) × 50 ÷ 2 = 25 × 50 ÷ 2 = 625(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"2\"><p>다음 그림은 정사각형 3개를 나란히 이어 붙인 것입니다. 색칠한 부분의 넓이를 구하세요.</p><svg data-r03-area viewBox=\"-44.1 -110 288.1 114\" style=\"width:100%;max-width:289px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정사각형 3개를 이어 붙이고 두 선을 그은 그림\"><polygon points=\"80,0 80,-26.7 160,-53.3 160,-40\" style=\"fill:#d6d6d6;stroke:none\"/><polygon points=\"0,0 80,0 80,-80 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"80,0 160,0 160,-80 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"160,0 240,0 240,-80 160,-80\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><line x1=\"0\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><line x1=\"80\" y1=\"0\" x2=\"240\" y2=\"-80\" style=\"stroke:#222;stroke-width:1.5px;stroke-linecap:round\"/><path d=\"M0,-80 Q40,-94 80,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"40\" y=\"-98.2\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">56cm</text><path d=\"M0,0 Q-14,-40 0,-80\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"-25.6\" y=\"-40\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:13px;fill:#222\">56cm</text></svg></div>","answer":"784cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e5-example-5-3\" data-pool-index=\"2\"><ol><li>왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 그은 선은 가로로 168cm 가는 동안 56cm 올라가므로, 첫째 세로선에서의 높이는 56 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 18<span class=\"math-fraction\" role=\"img\" aria-label=\"18과 3분의 2\"><span>2</span><span>3</span></span>(cm), 둘째 세로선에서의 높이는 56 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = 37<span class=\"math-fraction\" role=\"img\" aria-label=\"37과 3분의 1\"><span>1</span><span>3</span></span>(cm)입니다.</li><li>둘째 정사각형의 왼쪽 아래 꼭짓점에서 그은 선은 가로로 112cm 가는 동안 56cm 올라가므로, 둘째 세로선에서의 높이는 56 × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 28(cm)입니다.</li><li>색칠한 부분은 두 세로선 위의 변이 평행한 사다리꼴로, 평행한 두 변은 18<span class=\"math-fraction\" role=\"img\" aria-label=\"18과 3분의 2\"><span>2</span><span>3</span></span>cm와 37<span class=\"math-fraction\" role=\"img\" aria-label=\"37과 3분의 1\"><span>1</span><span>3</span></span> − 28 = 9<span class=\"math-fraction\" role=\"img\" aria-label=\"9과 3분의 1\"><span>1</span><span>3</span></span>(cm)이고 높이는 56cm입니다.</li><li>넓이는 (18<span class=\"math-fraction\" role=\"img\" aria-label=\"18과 3분의 2\"><span>2</span><span>3</span></span> + 9<span class=\"math-fraction\" role=\"img\" aria-label=\"9과 3분의 1\"><span>1</span><span>3</span></span>) × 56 ÷ 2 = 28 × 56 ÷ 2 = 784(cm²)입니다.</li></ol></div>"},      ],
    },
    "5-1s-u6-t70": {
      easy: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"0\"><p>다음 그림과 같은 정사각형 모양의 도화지에서 색칠한 칸은 모두 정사각형이고, 색칠한 부분의 둘레가 26cm일 때 도화지의 넓이는 몇 cm²인가요? (단, 선의 두께는 생각하지 않습니다.)</p><svg data-r03-area viewBox=\"-4 -194 198 220.8\" style=\"width:100%;max-width:198px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"색칠한 정사각형 2개가 있는 정사각형 도화지\"><polygon points=\"71.2,-71.2 190,-71.2 190,-190 71.2,-190\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-71.2 71.2,-71.2 71.2,-142.5 0,-142.5\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-142.5 71.2,-142.5 71.2,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 71.2,0 71.2,-71.2 0,-71.2\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"71.2,0 154.4,0 154.4,-71.2 71.2,-71.2\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"154.4,0 190,0 190,-35.6 154.4,-35.6\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"154.4,-35.6 190,-35.6 190,-71.2 154.4,-71.2\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 190,0 190,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.8px;stroke-linejoin:round\"/><path d=\"M71.2,0 Q35.6,10 0,0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"35.6\" y=\"15.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:12px;fill:#222\">3 cm</text></svg></div>","answer":"64cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"0\"><ol><li>왼쪽 줄의 폭은 3cm이므로 작은 색칠한 정사각형의 한 변은 3cm입니다.</li><li>큰 색칠한 정사각형의 한 변을 □cm라 하면, 두 정사각형이 3cm만큼 맞닿아 있으므로 색칠한 부분의 둘레는 □ × 4 + 3 × 4 − 3 × 2 = □ × 4 + 6입니다.</li><li>□ × 4 + 6 = 26에서 □ × 4 = 20, □ = 5입니다.</li><li>도화지의 한 변은 3 + 5 = 8(cm)이므로 넓이는 8 × 8 = 64(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"1\"><p>다음 그림과 같은 정사각형 모양의 도화지에서 색칠한 칸은 모두 정사각형이고, 색칠한 부분의 둘레가 36cm일 때 도화지의 넓이는 몇 cm²인가요? (단, 선의 두께는 생각하지 않습니다.)</p><svg data-r03-area viewBox=\"-4 -194 198 220.8\" style=\"width:100%;max-width:198px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"색칠한 정사각형 2개가 있는 정사각형 도화지\"><polygon points=\"69.1,-69.1 190,-69.1 190,-190 69.1,-190\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-69.1 69.1,-69.1 69.1,-138.2 0,-138.2\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-138.2 69.1,-138.2 69.1,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 69.1,0 69.1,-69.1 0,-69.1\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"69.1,0 155.5,0 155.5,-69.1 69.1,-69.1\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"155.5,0 190,0 190,-34.5 155.5,-34.5\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"155.5,-34.5 190,-34.5 190,-69.1 155.5,-69.1\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 190,0 190,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.8px;stroke-linejoin:round\"/><path d=\"M69.1,0 Q34.5,10 0,0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"34.5\" y=\"15.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:12px;fill:#222\">4 cm</text></svg></div>","answer":"121cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"1\"><ol><li>왼쪽 줄의 폭은 4cm이므로 작은 색칠한 정사각형의 한 변은 4cm입니다.</li><li>큰 색칠한 정사각형의 한 변을 □cm라 하면, 두 정사각형이 4cm만큼 맞닿아 있으므로 색칠한 부분의 둘레는 □ × 4 + 4 × 4 − 4 × 2 = □ × 4 + 8입니다.</li><li>□ × 4 + 8 = 36에서 □ × 4 = 28, □ = 7입니다.</li><li>도화지의 한 변은 4 + 7 = 11(cm)이므로 넓이는 11 × 11 = 121(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"2\"><p>다음 그림과 같은 정사각형 모양의 도화지에서 색칠한 칸은 모두 정사각형이고, 색칠한 부분의 둘레가 46cm일 때 도화지의 넓이는 몇 cm²인가요? (단, 선의 두께는 생각하지 않습니다.)</p><svg data-r03-area viewBox=\"-4 -194 198 220.8\" style=\"width:100%;max-width:198px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"색칠한 정사각형 2개가 있는 정사각형 도화지\"><polygon points=\"67.9,-67.9 190,-67.9 190,-190 67.9,-190\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-67.9 67.9,-67.9 67.9,-135.7 0,-135.7\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-135.7 67.9,-135.7 67.9,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 67.9,0 67.9,-67.9 0,-67.9\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"67.9,0 156.1,0 156.1,-67.9 67.9,-67.9\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"156.1,0 190,0 190,-33.9 156.1,-33.9\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"156.1,-33.9 190,-33.9 190,-67.9 156.1,-67.9\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 190,0 190,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.8px;stroke-linejoin:round\"/><path d=\"M67.9,0 Q33.9,10 0,0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"33.9\" y=\"15.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:12px;fill:#222\">5 cm</text></svg></div>","answer":"196cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"2\"><ol><li>왼쪽 줄의 폭은 5cm이므로 작은 색칠한 정사각형의 한 변은 5cm입니다.</li><li>큰 색칠한 정사각형의 한 변을 □cm라 하면, 두 정사각형이 5cm만큼 맞닿아 있으므로 색칠한 부분의 둘레는 □ × 4 + 5 × 4 − 5 × 2 = □ × 4 + 10입니다.</li><li>□ × 4 + 10 = 46에서 □ × 4 = 36, □ = 9입니다.</li><li>도화지의 한 변은 5 + 9 = 14(cm)이므로 넓이는 14 × 14 = 196(cm²)입니다.</li></ol></div>"},      ],
      hard: [
        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"0\"><p>다음 그림과 같은 정사각형 모양의 도화지에서 색칠한 칸은 모두 정사각형이고, 색칠한 부분의 둘레가 76cm일 때 도화지의 넓이는 몇 cm²인가요? (단, 선의 두께는 생각하지 않습니다.)</p><svg data-r03-area viewBox=\"-4 -194 198 220.8\" style=\"width:100%;max-width:198px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"색칠한 정사각형 2개가 있는 정사각형 도화지\"><polygon points=\"66.1,-66.1 190,-66.1 190,-190 66.1,-190\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-66.1 66.1,-66.1 66.1,-132.2 0,-132.2\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-132.2 66.1,-132.2 66.1,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 66.1,0 66.1,-66.1 0,-66.1\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"66.1,0 157,0 157,-66.1 66.1,-66.1\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"157,0 190,0 190,-33 157,-33\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"157,-33 190,-33 190,-66.1 157,-66.1\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 190,0 190,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.8px;stroke-linejoin:round\"/><path d=\"M66.1,0 Q33,10 0,0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"33\" y=\"15.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:12px;fill:#222\">8 cm</text></svg></div>","answer":"529cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"0\"><ol><li>왼쪽 줄의 폭은 8cm이므로 작은 색칠한 정사각형의 한 변은 8cm입니다.</li><li>큰 색칠한 정사각형의 한 변을 □cm라 하면, 두 정사각형이 8cm만큼 맞닿아 있으므로 색칠한 부분의 둘레는 □ × 4 + 8 × 4 − 8 × 2 = □ × 4 + 16입니다.</li><li>□ × 4 + 16 = 76에서 □ × 4 = 60, □ = 15입니다.</li><li>도화지의 한 변은 8 + 15 = 23(cm)이므로 넓이는 23 × 23 = 529(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"1\"><p>다음 그림과 같은 정사각형 모양의 도화지에서 색칠한 칸은 모두 정사각형이고, 색칠한 부분의 둘레가 86cm일 때 도화지의 넓이는 몇 cm²인가요? (단, 선의 두께는 생각하지 않습니다.)</p><svg data-r03-area viewBox=\"-4 -194 198 220.8\" style=\"width:100%;max-width:198px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"색칠한 정사각형 2개가 있는 정사각형 도화지\"><polygon points=\"65.8,-65.8 190,-65.8 190,-190 65.8,-190\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-65.8 65.8,-65.8 65.8,-131.5 0,-131.5\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-131.5 65.8,-131.5 65.8,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 65.8,0 65.8,-65.8 0,-65.8\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"65.8,0 157.1,0 157.1,-65.8 65.8,-65.8\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"157.1,0 190,0 190,-32.9 157.1,-32.9\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"157.1,-32.9 190,-32.9 190,-65.8 157.1,-65.8\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 190,0 190,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.8px;stroke-linejoin:round\"/><path d=\"M65.8,0 Q32.9,10 0,0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"32.9\" y=\"15.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:12px;fill:#222\">9 cm</text></svg></div>","answer":"676cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"1\"><ol><li>왼쪽 줄의 폭은 9cm이므로 작은 색칠한 정사각형의 한 변은 9cm입니다.</li><li>큰 색칠한 정사각형의 한 변을 □cm라 하면, 두 정사각형이 9cm만큼 맞닿아 있으므로 색칠한 부분의 둘레는 □ × 4 + 9 × 4 − 9 × 2 = □ × 4 + 18입니다.</li><li>□ × 4 + 18 = 86에서 □ × 4 = 68, □ = 17입니다.</li><li>도화지의 한 변은 9 + 17 = 26(cm)이므로 넓이는 26 × 26 = 676(cm²)입니다.</li></ol></div>"},        {"prompt":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"2\"><p>다음 그림과 같은 정사각형 모양의 도화지에서 색칠한 칸은 모두 정사각형이고, 색칠한 부분의 둘레가 96cm일 때 도화지의 넓이는 몇 cm²인가요? (단, 선의 두께는 생각하지 않습니다.)</p><svg data-r03-area viewBox=\"-4 -194 198 220.8\" style=\"width:100%;max-width:198px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"색칠한 정사각형 2개가 있는 정사각형 도화지\"><polygon points=\"65.5,-65.5 190,-65.5 190,-190 65.5,-190\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-65.5 65.5,-65.5 65.5,-131 0,-131\" style=\"fill:#d6d6d6;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,-131 65.5,-131 65.5,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 65.5,0 65.5,-65.5 0,-65.5\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"65.5,0 157.2,0 157.2,-65.5 65.5,-65.5\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"157.2,0 190,0 190,-32.8 157.2,-32.8\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"157.2,-32.8 190,-32.8 190,-65.5 157.2,-65.5\" style=\"fill:none;stroke:#222;stroke-width:1.5px;stroke-linejoin:round\"/><polygon points=\"0,0 190,0 190,-190 0,-190\" style=\"fill:none;stroke:#222;stroke-width:1.8px;stroke-linejoin:round\"/><path d=\"M65.5,0 Q32.8,10 0,0\" style=\"fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5\"/><text x=\"32.8\" y=\"15.6\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-family:inherit;font-size:12px;fill:#222\">10 cm</text></svg></div>","answer":"841cm²","solution":"<div class=\"source6-original\" data-source-item-id=\"5-1s-u6-e7-example-7-3\" data-pool-index=\"2\"><ol><li>왼쪽 줄의 폭은 10cm이므로 작은 색칠한 정사각형의 한 변은 10cm입니다.</li><li>큰 색칠한 정사각형의 한 변을 □cm라 하면, 두 정사각형이 10cm만큼 맞닿아 있으므로 색칠한 부분의 둘레는 □ × 4 + 10 × 4 − 10 × 2 = □ × 4 + 20입니다.</li><li>□ × 4 + 20 = 96에서 □ × 4 = 76, □ = 19입니다.</li><li>도화지의 한 변은 10 + 19 = 29(cm)이므로 넓이는 29 × 29 = 841(cm²)입니다.</li></ol></div>"},      ],
    },
  });
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 5-2 합동과 대칭·가능성 쉬움·어려움 문항.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(pools, {
    "5-2-u6-e3-example-1-original": {
      easy: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-example-1-original\" data-pool-index=\"10\"><p>빨간색 주사위 한 개와 파란색 주사위 한 개를 동시에 던질 때, 주사위의 눈의 합이 9의 배수인 경우는 몇 가지인가?</p></div>", "answer": "4가지", "solution": "<div data-source-answer=\"5-2-u6-e3-example-1-original\"><p>두 주사위는 색으로 구분합니다. 합 하나를 정한 뒤 빨간 주사위의 눈을 1부터 6까지 대입해, 파란 주사위에 필요한 눈이 1부터 6 사이에 있는 경우를 셉니다.</p><p>조건을 만족하는 합과 경우의 수는 9이면 4가지입니다. 따라서 4 = <b>4가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-example-1-original\" data-pool-index=\"11\"><p>빨간색 주사위 한 개와 파란색 주사위 한 개를 동시에 던질 때, 주사위의 눈의 합이 8의 배수인 경우는 몇 가지인가?</p></div>", "answer": "5가지", "solution": "<div data-source-answer=\"5-2-u6-e3-example-1-original\"><p>두 주사위는 색으로 구분합니다. 합 하나를 정한 뒤 빨간 주사위의 눈을 1부터 6까지 대입해, 파란 주사위에 필요한 눈이 1부터 6 사이에 있는 경우를 셉니다.</p><p>조건을 만족하는 합과 경우의 수는 8이면 5가지입니다. 따라서 5 = <b>5가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-example-1-original\" data-pool-index=\"12\"><p>빨간색 주사위 한 개와 파란색 주사위 한 개를 동시에 던질 때, 주사위의 눈의 합이 7의 배수인 경우는 몇 가지인가?</p></div>", "answer": "6가지", "solution": "<div data-source-answer=\"5-2-u6-e3-example-1-original\"><p>두 주사위는 색으로 구분합니다. 합 하나를 정한 뒤 빨간 주사위의 눈을 1부터 6까지 대입해, 파란 주사위에 필요한 눈이 1부터 6 사이에 있는 경우를 셉니다.</p><p>조건을 만족하는 합과 경우의 수는 7이면 6가지입니다. 따라서 6 = <b>6가지</b>입니다.</p></div>"},
      ],
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-example-1-original\" data-pool-index=\"13\"><p>빨간색 주사위 한 개와 파란색 주사위 한 개를 동시에 던질 때, 주사위의 눈의 합이 3의 배수이거나 5의 배수인 경우는 몇 가지인가?</p></div>", "answer": "19가지", "solution": "<div data-source-answer=\"5-2-u6-e3-example-1-original\"><p>두 주사위는 색으로 구분합니다. 합 하나를 정한 뒤 빨간 주사위의 눈을 1부터 6까지 대입해, 파란 주사위에 필요한 눈이 1부터 6 사이에 있는 경우를 셉니다.</p><p>조건을 만족하는 합과 경우의 수는 3이면 2가지, 5이면 4가지, 6이면 5가지, 9이면 4가지, 10이면 3가지, 12이면 1가지입니다. 따라서 2 + 4 + 5 + 4 + 3 + 1 = <b>19가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-example-1-original\" data-pool-index=\"14\"><p>빨간색 주사위 한 개와 파란색 주사위 한 개를 동시에 던질 때, 주사위의 눈의 합이 2의 배수이거나 3의 배수인 경우는 몇 가지인가?</p></div>", "answer": "24가지", "solution": "<div data-source-answer=\"5-2-u6-e3-example-1-original\"><p>두 주사위는 색으로 구분합니다. 합 하나를 정한 뒤 빨간 주사위의 눈을 1부터 6까지 대입해, 파란 주사위에 필요한 눈이 1부터 6 사이에 있는 경우를 셉니다.</p><p>조건을 만족하는 합과 경우의 수는 2이면 1가지, 3이면 2가지, 4이면 3가지, 6이면 5가지, 8이면 5가지, 9이면 4가지, 10이면 3가지, 12이면 1가지입니다. 따라서 1 + 2 + 3 + 5 + 5 + 4 + 3 + 1 = <b>24가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-example-1-original\" data-pool-index=\"15\"><p>빨간색 주사위 한 개와 파란색 주사위 한 개를 동시에 던질 때, 주사위의 눈의 합이 3의 배수이거나 4의 배수인 경우는 몇 가지인가?</p></div>", "answer": "20가지", "solution": "<div data-source-answer=\"5-2-u6-e3-example-1-original\"><p>두 주사위는 색으로 구분합니다. 합 하나를 정한 뒤 빨간 주사위의 눈을 1부터 6까지 대입해, 파란 주사위에 필요한 눈이 1부터 6 사이에 있는 경우를 셉니다.</p><p>조건을 만족하는 합과 경우의 수는 3이면 2가지, 4이면 3가지, 6이면 5가지, 8이면 5가지, 9이면 4가지, 12이면 1가지입니다. 따라서 2 + 3 + 5 + 5 + 4 + 1 = <b>20가지</b>입니다.</p></div>"},
      ],
    },
    "5-2-u6-e3-mission-1-original": {
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1-original\" data-pool-index=\"13\"><p>6명이 각자의 자리가 지정된 6개의 자리에 앉습니다. 모두 자기 자리가 아닌 자리에 앉는 방법은 몇 가지인가요?</p></div>", "answer": "265가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1-original\"><p>첫째 사람이 앉을 남의 자리를 5곳 중 한 곳으로 정하고, 그 자리의 주인이 어디에 앉는지 두 경우로 나눕니다.</p><p>자리 주인이 첫째 자리에 앉으면 두 사람이 자리를 맞바꾼 셈입니다. 남은 사람들끼리 각자 자기 자리를 피하도록 앉으면 됩니다.</p><p>자리 주인이 첫째 자리에 앉지 않으면, 첫째 사람과 그가 차지한 자리를 빼고 첫째 자리를 그 자리 주인의 임시 자리로 봅니다. 이렇게 하면 한 사람이 줄어든 같은 문제가 됩니다.</p><p>따라서 한 사람을 줄인 경우와 두 사람을 줄인 경우의 수를 더하고, 첫째 사람이 앉을 자리의 수를 곱합니다. 두 사람은 서로 바꾸는 1가지, 세 사람은 서로 돌려 앉는 2가지입니다.</p><p>이 계산을 이어 가면 1명일 때 0가지, 2명일 때 1가지, 3명일 때 2가지, 4명일 때 9가지, 5명일 때 44가지, 6명일 때 265가지입니다. 따라서 <b>265가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1-original\" data-pool-index=\"14\"><p>7명이 각자의 자리가 지정된 7개의 자리에 앉습니다. 모두 자기 자리가 아닌 자리에 앉는 방법은 몇 가지인가요?</p></div>", "answer": "1854가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1-original\"><p>첫째 사람이 앉을 남의 자리를 6곳 중 한 곳으로 정하고, 그 자리의 주인이 어디에 앉는지 두 경우로 나눕니다.</p><p>자리 주인이 첫째 자리에 앉으면 두 사람이 자리를 맞바꾼 셈입니다. 남은 사람들끼리 각자 자기 자리를 피하도록 앉으면 됩니다.</p><p>자리 주인이 첫째 자리에 앉지 않으면, 첫째 사람과 그가 차지한 자리를 빼고 첫째 자리를 그 자리 주인의 임시 자리로 봅니다. 이렇게 하면 한 사람이 줄어든 같은 문제가 됩니다.</p><p>따라서 한 사람을 줄인 경우와 두 사람을 줄인 경우의 수를 더하고, 첫째 사람이 앉을 자리의 수를 곱합니다. 두 사람은 서로 바꾸는 1가지, 세 사람은 서로 돌려 앉는 2가지입니다.</p><p>이 계산을 이어 가면 1명일 때 0가지, 2명일 때 1가지, 3명일 때 2가지, 4명일 때 9가지, 5명일 때 44가지, 6명일 때 265가지, 7명일 때 1854가지입니다. 따라서 <b>1854가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1-original\" data-pool-index=\"15\"><p>8명이 각자의 자리가 지정된 8개의 자리에 앉습니다. 모두 자기 자리가 아닌 자리에 앉는 방법은 몇 가지인가요?</p></div>", "answer": "14833가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1-original\"><p>첫째 사람이 앉을 남의 자리를 7곳 중 한 곳으로 정하고, 그 자리의 주인이 어디에 앉는지 두 경우로 나눕니다.</p><p>자리 주인이 첫째 자리에 앉으면 두 사람이 자리를 맞바꾼 셈입니다. 남은 사람들끼리 각자 자기 자리를 피하도록 앉으면 됩니다.</p><p>자리 주인이 첫째 자리에 앉지 않으면, 첫째 사람과 그가 차지한 자리를 빼고 첫째 자리를 그 자리 주인의 임시 자리로 봅니다. 이렇게 하면 한 사람이 줄어든 같은 문제가 됩니다.</p><p>따라서 한 사람을 줄인 경우와 두 사람을 줄인 경우의 수를 더하고, 첫째 사람이 앉을 자리의 수를 곱합니다. 두 사람은 서로 바꾸는 1가지, 세 사람은 서로 돌려 앉는 2가지입니다.</p><p>이 계산을 이어 가면 1명일 때 0가지, 2명일 때 1가지, 3명일 때 2가지, 4명일 때 9가지, 5명일 때 44가지, 6명일 때 265가지, 7명일 때 1854가지, 8명일 때 14833가지입니다. 따라서 <b>14833가지</b>입니다.</p></div>"},
      ],
    },
    "5-2-u6-e3-mission-1": {
      easy: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1\" data-pool-index=\"10\"><p>각자의 자리가 정해진 서로 다른 2명이 2개의 자리에 앉습니다. 모든 사람이 자기 자리가 아닌 자리에 앉는 방법은 몇 가지인가요?</p></div>", "answer": "1가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1\"><p>두 사람이 자기 자리를 피하려면 서로 자리를 바꾸는 방법 한 가지뿐입니다. 따라서 <b>1가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1\" data-pool-index=\"11\"><p>서로 다른 4명에게 자기 자리가 하나씩 정해져 있습니다. 아무도 자기 자리에 앉지 않고, A는 반드시 B의 자리에 앉습니다. 이렇게 모두 앉는 방법은 몇 가지인가요?</p></div>", "answer": "3가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1\"><p>A는 이미 B의 자리에 앉았습니다. B가 A의 자리에 앉는지에 따라 두 경우로 나눕니다.</p><p>B가 A의 자리에 앉으면 두 자리가 확정됩니다. 나머지 2명이 자기 자리를 피하는 방법은 1가지입니다.</p><p>B가 A의 자리에 앉지 않으면 A와 A가 차지한 B의 자리를 빼고, A의 원래 자리를 B의 임시 자리로 봅니다. 이제 3명이 자기 자리를 피하는 문제이므로 2가지입니다.</p><p>두 사람이라면 자리를 서로 바꾸는 방법 1가지, 세 사람이라면 돌려 앉는 방법 2가지에서 시작합니다. 인원이 늘면 한 사람이 줄어든 경우와 두 사람이 줄어든 경우의 수를 더하고 그 사람이 앉을 자리 수를 곱해 계산합니다. 따라서 1 + 2 = <b>3가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1\" data-pool-index=\"12\"><p>각자의 자리가 정해진 서로 다른 4명이 4개의 자리에 앉습니다. 모든 사람이 자기 자리가 아닌 자리에 앉는 방법은 몇 가지인가요?</p></div>", "answer": "9가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1\"><p>첫째 사람이 앉을 남의 자리는 3곳입니다. 그 자리의 주인이 첫째 자리에 앉으면 남은 두 사람은 서로 자리를 바꾸는 1가지가 있습니다.</p><p>그 자리의 주인이 첫째 자리에 앉지 않으면 나머지 세 사람이 차례로 남의 자리에 앉는 2가지가 있습니다. 따라서 3 × (1 + 2) = <b>9가지</b>입니다.</p></div>"},
      ],
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1\" data-pool-index=\"13\"><p>서로 다른 7명에게 자기 자리가 하나씩 정해져 있습니다. 아무도 자기 자리에 앉지 않고, A는 반드시 B의 자리에 앉습니다. 이렇게 모두 앉는 방법은 몇 가지인가요?</p></div>", "answer": "309가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1\"><p>A는 이미 B의 자리에 앉았습니다. B가 A의 자리에 앉는지에 따라 두 경우로 나눕니다.</p><p>B가 A의 자리에 앉으면 두 자리가 확정됩니다. 나머지 5명이 자기 자리를 피하는 방법은 44가지입니다.</p><p>B가 A의 자리에 앉지 않으면 A와 A가 차지한 B의 자리를 빼고, A의 원래 자리를 B의 임시 자리로 봅니다. 이제 6명이 자기 자리를 피하는 문제이므로 265가지입니다.</p><p>두 사람이라면 자리를 서로 바꾸는 방법 1가지, 세 사람이라면 돌려 앉는 방법 2가지에서 시작합니다. 인원이 늘면 한 사람이 줄어든 경우와 두 사람이 줄어든 경우의 수를 더하고 그 사람이 앉을 자리 수를 곱해 계산합니다. 따라서 44 + 265 = <b>309가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1\" data-pool-index=\"14\"><p>서로 다른 8명에게 자기 자리가 하나씩 정해져 있습니다. 아무도 자기 자리에 앉지 않고, A는 반드시 B의 자리에 앉습니다. 이렇게 모두 앉는 방법은 몇 가지인가요?</p></div>", "answer": "2119가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1\"><p>A는 이미 B의 자리에 앉았습니다. B가 A의 자리에 앉는지에 따라 두 경우로 나눕니다.</p><p>B가 A의 자리에 앉으면 두 자리가 확정됩니다. 나머지 6명이 자기 자리를 피하는 방법은 265가지입니다.</p><p>B가 A의 자리에 앉지 않으면 A와 A가 차지한 B의 자리를 빼고, A의 원래 자리를 B의 임시 자리로 봅니다. 이제 7명이 자기 자리를 피하는 문제이므로 1854가지입니다.</p><p>두 사람이라면 자리를 서로 바꾸는 방법 1가지, 세 사람이라면 돌려 앉는 방법 2가지에서 시작합니다. 인원이 늘면 한 사람이 줄어든 경우와 두 사람이 줄어든 경우의 수를 더하고 그 사람이 앉을 자리 수를 곱해 계산합니다. 따라서 265 + 1854 = <b>2119가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-1\" data-pool-index=\"15\"><p>서로 다른 9명에게 자기 자리가 하나씩 정해져 있습니다. 아무도 자기 자리에 앉지 않고, A는 반드시 B의 자리에 앉습니다. 이렇게 모두 앉는 방법은 몇 가지인가요?</p></div>", "answer": "16687가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-1\"><p>A는 이미 B의 자리에 앉았습니다. B가 A의 자리에 앉는지에 따라 두 경우로 나눕니다.</p><p>B가 A의 자리에 앉으면 두 자리가 확정됩니다. 나머지 7명이 자기 자리를 피하는 방법은 1854가지입니다.</p><p>B가 A의 자리에 앉지 않으면 A와 A가 차지한 B의 자리를 빼고, A의 원래 자리를 B의 임시 자리로 봅니다. 이제 8명이 자기 자리를 피하는 문제이므로 14833가지입니다.</p><p>두 사람이라면 자리를 서로 바꾸는 방법 1가지, 세 사람이라면 돌려 앉는 방법 2가지에서 시작합니다. 인원이 늘면 한 사람이 줄어든 경우와 두 사람이 줄어든 경우의 수를 더하고 그 사람이 앉을 자리 수를 곱해 계산합니다. 따라서 1854 + 14833 = <b>16687가지</b>입니다.</p></div>"},
      ],
    },
    "5-2-u6-e3-mission-6-original": {
      easy: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-6-original\" data-pool-index=\"10\"><p>㉮, ㉯ 2명을 한 줄로 세웁니다. ㉮와 ㉯는 서로 이웃합니다. 이 조건을 만족하는 방법은 모두 몇 가지인가요?</p></div>", "answer": "2가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-6-original\"><p>㉮와 ㉯를 한 묶음으로 봅니다. 두 사람을 한 대상으로 세면 줄에 세울 대상은 1개입니다. 줄을 세우는 방법은 1 = 1가지입니다.</p><p>각 묶음 안에서 두 사람의 순서를 바꾸는 방법이 2가지 있으므로 1 × 2 = <b>2가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-6-original\" data-pool-index=\"11\"><p>㉮, ㉯, ㉰ 3명을 한 줄로 세웁니다. ㉮와 ㉯는 서로 이웃합니다. 이 조건을 만족하는 방법은 모두 몇 가지인가요?</p></div>", "answer": "4가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-6-original\"><p>㉮와 ㉯를 한 묶음으로 봅니다. 두 사람을 한 대상으로 세면 줄에 세울 대상은 2개입니다. 줄을 세우는 방법은 2 × 1 = 2가지입니다.</p><p>각 묶음 안에서 두 사람의 순서를 바꾸는 방법이 2가지 있으므로 2 × 2 = <b>4가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-6-original\" data-pool-index=\"12\"><p>㉮, ㉯, ㉰, ㉱ 4명을 한 줄로 세웁니다. ㉮와 ㉯는 서로 이웃합니다. 이 조건을 만족하는 방법은 모두 몇 가지인가요?</p></div>", "answer": "12가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-6-original\"><p>㉮와 ㉯를 한 묶음으로 봅니다. 두 사람을 한 대상으로 세면 줄에 세울 대상은 3개입니다. 줄을 세우는 방법은 3 × 2 × 1 = 6가지입니다.</p><p>각 묶음 안에서 두 사람의 순서를 바꾸는 방법이 2가지 있으므로 6 × 2 = <b>12가지</b>입니다.</p></div>"},
      ],
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-6-original\" data-pool-index=\"13\"><p>㉮, ㉯, ㉰, ㉱, ㉲, ㉳, ㉴ 7명을 한 줄로 세웁니다. ㉮와 ㉯는 서로 이웃합니다. ㉰와 ㉱도 서로 이웃합니다. 이 조건을 만족하는 방법은 모두 몇 가지인가요?</p></div>", "answer": "480가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-6-original\"><p>㉮와 ㉯를 한 묶음, ㉰와 ㉱를 다른 한 묶음으로 봅니다. 두 사람을 한 대상으로 세면 줄에 세울 대상은 5개입니다. 줄을 세우는 방법은 5 × 4 × 3 × 2 × 1 = 120가지입니다.</p><p>각 묶음 안에서 두 사람의 순서를 바꾸는 방법이 2가지 있으므로 120 × 2 × 2 = <b>480가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-6-original\" data-pool-index=\"14\"><p>㉮, ㉯, ㉰, ㉱, ㉲, ㉳ 6명을 한 줄로 세웁니다. ㉮와 ㉯는 서로 이웃합니다. ㉰와 ㉱도 서로 이웃합니다. 이 조건을 만족하는 방법은 모두 몇 가지인가요?</p></div>", "answer": "96가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-6-original\"><p>㉮와 ㉯를 한 묶음, ㉰와 ㉱를 다른 한 묶음으로 봅니다. 두 사람을 한 대상으로 세면 줄에 세울 대상은 4개입니다. 줄을 세우는 방법은 4 × 3 × 2 × 1 = 24가지입니다.</p><p>각 묶음 안에서 두 사람의 순서를 바꾸는 방법이 2가지 있으므로 24 × 2 × 2 = <b>96가지</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e3-mission-6-original\" data-pool-index=\"15\"><p>㉮, ㉯, ㉰, ㉱, ㉲, ㉳, ㉴, ㉵ 8명을 한 줄로 세웁니다. ㉮와 ㉯는 서로 이웃합니다. 이 조건을 만족하는 방법은 모두 몇 가지인가요?</p></div>", "answer": "10080가지", "solution": "<div data-source-answer=\"5-2-u6-e3-mission-6-original\"><p>㉮와 ㉯를 한 묶음으로 봅니다. 두 사람을 한 대상으로 세면 줄에 세울 대상은 7개입니다. 줄을 세우는 방법은 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5040가지입니다.</p><p>각 묶음 안에서 두 사람의 순서를 바꾸는 방법이 2가지 있으므로 5040 × 2 = <b>10080가지</b>입니다.</p></div>"},
      ],
    },
    "5-2-u6-e4-example-1-original": {
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e4-example-1-original\" data-pool-index=\"13\"><p>A와 B를 포함한 서로 다른 7명이 한 줄로 섭니다. 모든 배치는 같은 가능성으로 정해집니다. A가 맨 앞이나 맨 뒤에 서지 않고 B보다 오른쪽에 섭니다. 이 조건을 만족할 가능성을 수로 나타내세요.</p></div>", "answer": "5/14", "solution": "<div data-source-answer=\"5-2-u6-e4-example-1-original\"><p>A와 B의 자리만 먼저 정합니다. 남은 사람들의 줄 서는 방법 수는 어떤 두 자리를 골라도 같으므로 A와 B가 차지하는 자리의 조합만 비교할 수 있습니다.</p><p>A는 7곳 중 한 곳, B는 남은 6곳 중 한 곳에 설 수 있습니다. A와 B가 차지하는 두 자리의 순서쌍은 모두 7 × 6 = 42가지입니다.</p><p>A는 왼쪽에서 2번째부터 6번째에 설 수 있습니다. 각 자리에서 B가 A보다 왼쪽에 설 수 있는 방법은 차례로 1 + 2 + 3 + 4 + 5 = 15가지입니다.</p><p>따라서 가능성은 15/42 = <b>5/14</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e4-example-1-original\" data-pool-index=\"14\"><p>A와 B를 포함한 서로 다른 8명이 한 줄로 섭니다. 모든 배치는 같은 가능성으로 정해집니다. A가 맨 앞이나 맨 뒤에 서지 않고 B보다 오른쪽에 섭니다. 이 조건을 만족할 가능성을 수로 나타내세요.</p></div>", "answer": "3/8", "solution": "<div data-source-answer=\"5-2-u6-e4-example-1-original\"><p>A와 B의 자리만 먼저 정합니다. 남은 사람들의 줄 서는 방법 수는 어떤 두 자리를 골라도 같으므로 A와 B가 차지하는 자리의 조합만 비교할 수 있습니다.</p><p>A는 8곳 중 한 곳, B는 남은 7곳 중 한 곳에 설 수 있습니다. A와 B가 차지하는 두 자리의 순서쌍은 모두 8 × 7 = 56가지입니다.</p><p>A는 왼쪽에서 2번째부터 7번째에 설 수 있습니다. 각 자리에서 B가 A보다 왼쪽에 설 수 있는 방법은 차례로 1 + 2 + 3 + 4 + 5 + 6 = 21가지입니다.</p><p>따라서 가능성은 21/56 = <b>3/8</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e4-example-1-original\" data-pool-index=\"15\"><p>A와 B를 포함한 서로 다른 9명이 한 줄로 섭니다. 모든 배치는 같은 가능성으로 정해집니다. A가 맨 앞이나 맨 뒤에 서지 않고 B보다 오른쪽에 섭니다. 이 조건을 만족할 가능성을 수로 나타내세요.</p></div>", "answer": "7/18", "solution": "<div data-source-answer=\"5-2-u6-e4-example-1-original\"><p>A와 B의 자리만 먼저 정합니다. 남은 사람들의 줄 서는 방법 수는 어떤 두 자리를 골라도 같으므로 A와 B가 차지하는 자리의 조합만 비교할 수 있습니다.</p><p>A는 9곳 중 한 곳, B는 남은 8곳 중 한 곳에 설 수 있습니다. A와 B가 차지하는 두 자리의 순서쌍은 모두 9 × 8 = 72가지입니다.</p><p>A는 왼쪽에서 2번째부터 8번째에 설 수 있습니다. 각 자리에서 B가 A보다 왼쪽에 설 수 있는 방법은 차례로 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28가지입니다.</p><p>따라서 가능성은 28/72 = <b>7/18</b>입니다.</p></div>"},
      ],
    },
    "5-2-u6-e4-example-1": {
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u6-e4-example-1\" data-pool-index=\"13\"><p>A와 B를 포함한 서로 다른 8명이 한 줄로 섭니다. 모든 배치는 같은 가능성으로 정해집니다. A가 맨 앞이나 맨 뒤에 서지 않고 B보다 오른쪽에 섭니다. 또 A와 B 사이에는 적어도 한 사람이 있습니다. 이 조건을 만족할 가능성을 수로 나타내세요.</p></div>", "answer": "15/56", "solution": "<div data-source-answer=\"5-2-u6-e4-example-1\"><p>A와 B의 자리만 먼저 정합니다. 남은 사람들의 줄 서는 방법 수는 어떤 두 자리를 골라도 같으므로 A와 B가 차지하는 자리의 조합만 비교할 수 있습니다.</p><p>A는 8곳 중 한 곳, B는 남은 7곳 중 한 곳에 설 수 있습니다. A와 B가 차지하는 두 자리의 순서쌍은 모두 8 × 7 = 56가지입니다.</p><p>A는 왼쪽에서 3번째부터 7번째에 설 수 있습니다. 두 사람 사이에 한 명 이상 있어야 하므로 A 바로 왼쪽은 B의 자리에서 뺍니다. 각 자리에서 B가 A보다 왼쪽에 설 수 있는 방법은 차례로 1 + 2 + 3 + 4 + 5 = 15가지입니다.</p><p>따라서 가능성은 15/56 = <b>15/56</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e4-example-1\" data-pool-index=\"14\"><p>A와 B를 포함한 서로 다른 9명이 한 줄로 섭니다. 모든 배치는 같은 가능성으로 정해집니다. A가 맨 앞이나 맨 뒤에 서지 않고 B보다 오른쪽에 섭니다. 또 A와 B 사이에는 적어도 한 사람이 있습니다. 이 조건을 만족할 가능성을 수로 나타내세요.</p></div>", "answer": "7/24", "solution": "<div data-source-answer=\"5-2-u6-e4-example-1\"><p>A와 B의 자리만 먼저 정합니다. 남은 사람들의 줄 서는 방법 수는 어떤 두 자리를 골라도 같으므로 A와 B가 차지하는 자리의 조합만 비교할 수 있습니다.</p><p>A는 9곳 중 한 곳, B는 남은 8곳 중 한 곳에 설 수 있습니다. A와 B가 차지하는 두 자리의 순서쌍은 모두 9 × 8 = 72가지입니다.</p><p>A는 왼쪽에서 3번째부터 8번째에 설 수 있습니다. 두 사람 사이에 한 명 이상 있어야 하므로 A 바로 왼쪽은 B의 자리에서 뺍니다. 각 자리에서 B가 A보다 왼쪽에 설 수 있는 방법은 차례로 1 + 2 + 3 + 4 + 5 + 6 = 21가지입니다.</p><p>따라서 가능성은 21/72 = <b>7/24</b>입니다.</p></div>"},
        {"prompt": "<div data-source-item-id=\"5-2-u6-e4-example-1\" data-pool-index=\"15\"><p>A와 B를 포함한 서로 다른 10명이 한 줄로 섭니다. 모든 배치는 같은 가능성으로 정해집니다. A가 맨 앞이나 맨 뒤에 서지 않고 B보다 오른쪽에 섭니다. 또 A와 B 사이에는 적어도 한 사람이 있습니다. 이 조건을 만족할 가능성을 수로 나타내세요.</p></div>", "answer": "14/45", "solution": "<div data-source-answer=\"5-2-u6-e4-example-1\"><p>A와 B의 자리만 먼저 정합니다. 남은 사람들의 줄 서는 방법 수는 어떤 두 자리를 골라도 같으므로 A와 B가 차지하는 자리의 조합만 비교할 수 있습니다.</p><p>A는 10곳 중 한 곳, B는 남은 9곳 중 한 곳에 설 수 있습니다. A와 B가 차지하는 두 자리의 순서쌍은 모두 10 × 9 = 90가지입니다.</p><p>A는 왼쪽에서 3번째부터 9번째에 설 수 있습니다. 두 사람 사이에 한 명 이상 있어야 하므로 A 바로 왼쪽은 B의 자리에서 뺍니다. 각 자리에서 B가 A보다 왼쪽에 설 수 있는 방법은 차례로 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28가지입니다.</p><p>따라서 가능성은 28/90 = <b>14/45</b>입니다.</p></div>"},
      ],
    },
    "5-2-u3-e7-example-7-2-original": {
      easy: [
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e7-example-7-2-original\" data-pool-index=\"10\"><p>두 점 사이의 간격이 1cm인 점판에 점대칭도형의 경계 일부를 그렸습니다. 그려진 선의 두 끝점은 서로 대응합니다. 완성된 도형의 넓이는 몇 cm²인가요?</p><svg data-r04-geometry viewBox=\"0 0 170 215\" role=\"img\" aria-label=\"1cm 간격의 가로 3개, 세로 4개 점판과 제시된 꺾은 선\" style=\"display:block;width:100%;max-width:170px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"30,25 85,80 140,80 140,190\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/></svg></div>", "answer": "3cm²", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e7-example-7-2-original\"><ol><li>점판의 왼쪽 위와 오른쪽 아래를 잇는 선분의 중점을 중심으로 주어진 선을 반 바퀴 돌려 나머지 부분을 완성합니다. 점선이 새로 그린 선입니다.</li><li>1cm 간격으로 나눈 그림에서 색칠한 부분은 온칸 2개, 반 칸 2개입니다.</li><li>넓이는 2+2×½=<b>3cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 170 215\" role=\"img\" aria-label=\"1cm 간격의 점판과 제시된 꺾은 선, 반 바퀴 돌려 완성한 도형\" style=\"display:block;width:100%;max-width:170px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,25 85,80 140,80 140,190 85,135 30,135\" fill=\"#dedede\"/><g fill=\"none\" stroke=\"#aaa\" stroke-width=\".8\" stroke-dasharray=\"3 3\"><path d=\"M30 25V190M85 25V190M140 25V190M30 25H140M30 80H140M30 135H140M30 190H140\"/></g><polyline data-added=\"true\" points=\"140,190 85,135 30,135 30,25\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.8\" stroke-dasharray=\"6 4\"/><polyline points=\"30,25 85,80 140,80 140,190\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"107.5\" r=\"3\" fill=\"#222\"/><text x=\"90\" y=\"102.5\" font-family=\"inherit\" font-size=\"12\">중심</text></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e7-example-7-2-original\" data-pool-index=\"11\"><p>두 점 사이의 간격이 1cm인 점판에 점대칭도형의 경계 일부를 그렸습니다. 그려진 선의 두 끝점은 서로 대응합니다. 완성된 도형의 넓이는 몇 cm²인가요?</p><svg data-r04-geometry viewBox=\"0 0 170 215\" role=\"img\" aria-label=\"1cm 간격의 가로 3개, 세로 4개 점판과 제시된 꺾은 선\" style=\"display:block;width:100%;max-width:170px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"30,25 85,80 140,25 140,190\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/></svg></div>", "answer": "4cm²", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e7-example-7-2-original\"><ol><li>점판의 왼쪽 위와 오른쪽 아래를 잇는 선분의 중점을 중심으로 주어진 선을 반 바퀴 돌려 나머지 부분을 완성합니다. 점선이 새로 그린 선입니다.</li><li>1cm 간격으로 나눈 그림에서 색칠한 부분은 온칸 2개, 반 칸 4개입니다.</li><li>넓이는 2+4×½=<b>4cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 170 215\" role=\"img\" aria-label=\"1cm 간격의 점판과 제시된 꺾은 선, 반 바퀴 돌려 완성한 도형\" style=\"display:block;width:100%;max-width:170px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,25 85,80 140,25 140,190 85,135 30,190\" fill=\"#dedede\"/><g fill=\"none\" stroke=\"#aaa\" stroke-width=\".8\" stroke-dasharray=\"3 3\"><path d=\"M30 25V190M85 25V190M140 25V190M30 25H140M30 80H140M30 135H140M30 190H140\"/></g><polyline data-added=\"true\" points=\"140,190 85,135 30,190 30,25\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.8\" stroke-dasharray=\"6 4\"/><polyline points=\"30,25 85,80 140,25 140,190\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"107.5\" r=\"3\" fill=\"#222\"/><text x=\"90\" y=\"102.5\" font-family=\"inherit\" font-size=\"12\">중심</text></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e7-example-7-2-original\" data-pool-index=\"12\"><p>두 점 사이의 간격이 1cm인 점판에 점대칭도형의 경계 일부를 그렸습니다. 그려진 선의 두 끝점은 서로 대응합니다. 완성된 도형의 넓이는 몇 cm²인가요?</p><svg data-r04-geometry viewBox=\"0 0 170 215\" role=\"img\" aria-label=\"1cm 간격의 가로 3개, 세로 4개 점판과 제시된 꺾은 선\" style=\"display:block;width:100%;max-width:170px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"30,25 85,25 140,80 140,190\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/></svg></div>", "answer": "5cm²", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e7-example-7-2-original\"><ol><li>점판의 왼쪽 위와 오른쪽 아래를 잇는 선분의 중점을 중심으로 주어진 선을 반 바퀴 돌려 나머지 부분을 완성합니다. 점선이 새로 그린 선입니다.</li><li>1cm 간격으로 나눈 그림에서 색칠한 부분은 온칸 4개, 반 칸 2개입니다.</li><li>넓이는 4+2×½=<b>5cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 170 215\" role=\"img\" aria-label=\"1cm 간격의 점판과 제시된 꺾은 선, 반 바퀴 돌려 완성한 도형\" style=\"display:block;width:100%;max-width:170px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,25 85,25 140,80 140,190 85,190 30,135\" fill=\"#dedede\"/><g fill=\"none\" stroke=\"#aaa\" stroke-width=\".8\" stroke-dasharray=\"3 3\"><path d=\"M30 25V190M85 25V190M140 25V190M30 25H140M30 80H140M30 135H140M30 190H140\"/></g><polyline data-added=\"true\" points=\"140,190 85,190 30,135 30,25\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.8\" stroke-dasharray=\"6 4\"/><polyline points=\"30,25 85,25 140,80 140,190\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"107.5\" r=\"3\" fill=\"#222\"/><text x=\"90\" y=\"102.5\" font-family=\"inherit\" font-size=\"12\">중심</text></svg>"},
      ],
      hard: [
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e7-example-7-2-original\" data-pool-index=\"13\"><p>두 점 사이의 간격이 1cm인 점판에 점대칭도형의 경계 일부를 그렸습니다. 그려진 선의 두 끝점은 서로 대응합니다. 완성된 도형의 넓이는 몇 cm²인가요?</p><svg data-r04-geometry viewBox=\"0 0 280 270\" role=\"img\" aria-label=\"1cm 간격의 가로 5개, 세로 5개 점판과 제시된 꺾은 선\" style=\"display:block;width:100%;max-width:280px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"30,25 85,80 140,25 195,80 195,135 250,190 250,245\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"245\" r=\"4\" fill=\"#222\"/></svg></div>", "answer": "8cm²", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e7-example-7-2-original\"><ol><li>점판의 왼쪽 위와 오른쪽 아래를 잇는 선분의 중점을 중심으로 주어진 선을 반 바퀴 돌려 나머지 부분을 완성합니다. 점선이 새로 그린 선입니다.</li><li>1cm 간격으로 나눈 그림에서 색칠한 부분은 온칸 4개, 반 칸 8개입니다.</li><li>넓이는 4+8×½=<b>8cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 280 270\" role=\"img\" aria-label=\"1cm 간격의 점판과 제시된 꺾은 선, 반 바퀴 돌려 완성한 도형\" style=\"display:block;width:100%;max-width:280px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,25 85,80 140,25 195,80 195,135 250,190 250,245 195,190 140,245 85,190 85,135 30,80\" fill=\"#dedede\"/><g fill=\"none\" stroke=\"#aaa\" stroke-width=\".8\" stroke-dasharray=\"3 3\"><path d=\"M30 25V245M85 25V245M140 25V245M195 25V245M250 25V245M30 25H250M30 80H250M30 135H250M30 190H250M30 245H250\"/></g><polyline data-added=\"true\" points=\"250,245 195,190 140,245 85,190 85,135 30,80 30,25\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.8\" stroke-dasharray=\"6 4\"/><polyline points=\"30,25 85,80 140,25 195,80 195,135 250,190 250,245\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"3\" fill=\"#222\"/><text x=\"145\" y=\"130\" font-family=\"inherit\" font-size=\"12\">중심</text></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e7-example-7-2-original\" data-pool-index=\"14\"><p>두 점 사이의 간격이 1cm인 점판에 점대칭도형의 경계 일부를 그렸습니다. 그려진 선의 두 끝점은 서로 대응합니다. 완성된 도형의 넓이는 몇 cm²인가요?</p><svg data-r04-geometry viewBox=\"0 0 280 270\" role=\"img\" aria-label=\"1cm 간격의 가로 5개, 세로 5개 점판과 제시된 꺾은 선\" style=\"display:block;width:100%;max-width:280px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"30,25 140,25 195,80 250,25 250,135 195,190 250,245\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"245\" r=\"4\" fill=\"#222\"/></svg></div>", "answer": "12cm²", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e7-example-7-2-original\"><ol><li>점판의 왼쪽 위와 오른쪽 아래를 잇는 선분의 중점을 중심으로 주어진 선을 반 바퀴 돌려 나머지 부분을 완성합니다. 점선이 새로 그린 선입니다.</li><li>1cm 간격으로 나눈 그림에서 색칠한 부분은 온칸 8개, 반 칸 8개입니다.</li><li>넓이는 8+8×½=<b>12cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 280 270\" role=\"img\" aria-label=\"1cm 간격의 점판과 제시된 꺾은 선, 반 바퀴 돌려 완성한 도형\" style=\"display:block;width:100%;max-width:280px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,25 140,25 195,80 250,25 250,135 195,190 250,245 140,245 85,190 30,245 30,135 85,80\" fill=\"#dedede\"/><g fill=\"none\" stroke=\"#aaa\" stroke-width=\".8\" stroke-dasharray=\"3 3\"><path d=\"M30 25V245M85 25V245M140 25V245M195 25V245M250 25V245M30 25H250M30 80H250M30 135H250M30 190H250M30 245H250\"/></g><polyline data-added=\"true\" points=\"250,245 140,245 85,190 30,245 30,135 85,80 30,25\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.8\" stroke-dasharray=\"6 4\"/><polyline points=\"30,25 140,25 195,80 250,25 250,135 195,190 250,245\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"3\" fill=\"#222\"/><text x=\"145\" y=\"130\" font-family=\"inherit\" font-size=\"12\">중심</text></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e7-example-7-2-original\" data-pool-index=\"15\"><p>두 점 사이의 간격이 1cm인 점판에 점대칭도형의 경계 일부를 그렸습니다. 그려진 선의 두 끝점은 서로 대응합니다. 완성된 도형의 넓이는 몇 cm²인가요?</p><svg data-r04-geometry viewBox=\"0 0 280 270\" role=\"img\" aria-label=\"1cm 간격의 가로 5개, 세로 5개 점판과 제시된 꺾은 선\" style=\"display:block;width:100%;max-width:280px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"30,25 30,80 85,135 85,245 140,190 140,245 250,245\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"245\" r=\"4\" fill=\"#222\"/></svg></div>", "answer": "10cm²", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e7-example-7-2-original\"><ol><li>점판의 왼쪽 위와 오른쪽 아래를 잇는 선분의 중점을 중심으로 주어진 선을 반 바퀴 돌려 나머지 부분을 완성합니다. 점선이 새로 그린 선입니다.</li><li>1cm 간격으로 나눈 그림에서 색칠한 부분은 온칸 8개, 반 칸 4개입니다.</li><li>넓이는 8+4×½=<b>10cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 280 270\" role=\"img\" aria-label=\"1cm 간격의 점판과 제시된 꺾은 선, 반 바퀴 돌려 완성한 도형\" style=\"display:block;width:100%;max-width:280px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,25 30,80 85,135 85,245 140,190 140,245 250,245 250,190 195,135 195,25 140,80 140,25\" fill=\"#dedede\"/><g fill=\"none\" stroke=\"#aaa\" stroke-width=\".8\" stroke-dasharray=\"3 3\"><path d=\"M30 25V245M85 25V245M140 25V245M195 25V245M250 25V245M30 25H250M30 80H250M30 135H250M30 190H250M30 245H250\"/></g><polyline data-added=\"true\" points=\"250,245 250,190 195,135 195,25 140,80 140,25 30,25\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.8\" stroke-dasharray=\"6 4\"/><polyline points=\"30,25 30,80 85,135 85,245 140,190 140,245 250,245\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/><circle cx=\"30\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"30\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"85\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"195\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"25\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"80\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"135\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"190\" r=\"4\" fill=\"#222\"/><circle cx=\"250\" cy=\"245\" r=\"4\" fill=\"#222\"/><circle cx=\"140\" cy=\"135\" r=\"3\" fill=\"#222\"/><text x=\"145\" y=\"130\" font-family=\"inherit\" font-size=\"12\">중심</text></svg>"},
      ],
    },
    "5-2-u3-e7-example-2-dotboard-area-synthetic": {
      easy: [
        {"prompt": "<div data-source-item-id=\"5-2-u3-e7-example-2-dotboard-area-synthetic\" data-pool-index=\"10\"><p>가로 4cm, 세로 3cm인 점판에서 점 사이의 간격은 1cm입니다. 왼쪽 위 점과 오른쪽 아래 점이 서로 대응하도록 주어진 선을 반 바퀴 돌려 그립니다. 완성된 점대칭도형의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"0 0 216 152\" role=\"img\" aria-label=\"점판에 그려진 도형의 일부\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 176,25 176,59 142,59 142,93 176,93 176,127\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg></div>", "answer": "10cm²", "solution": "<div data-source-answer=\"5-2-u3-e7-example-2-dotboard-area-synthetic\"><p>왼쪽 위 점과 오른쪽 아래 점의 한가운데를 중심으로 주어진 선을 반 바퀴 돌려 나머지 경계를 그립니다.</p><p>전체 직사각형에서 양쪽으로 파인 직사각형 두 개를 빼면 됩니다. 전체 넓이는 4×3=12cm²이고, 파인 곳 하나는 1×1=1cm²입니다.</p><p>따라서 넓이는 12−1×2=<b>10cm²</b>입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 216 152\" role=\"img\" aria-label=\"완성한 점대칭도형과 점판\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon data-dotboard-result=\"true\" points=\"40,25 176,25 176,59 142,59 142,93 176,93 176,127 40,127 40,93 74,93 74,59 40,59\" fill=\"#dedede\" stroke=\"#222\" stroke-width=\"2.5\"/><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 176,25 176,59 142,59 142,93 176,93 176,127\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e7-example-2-dotboard-area-synthetic\" data-pool-index=\"11\"><p>가로 5cm, 세로 3cm인 점판에서 점 사이의 간격은 1cm입니다. 왼쪽 위 점과 오른쪽 아래 점이 서로 대응하도록 주어진 선을 반 바퀴 돌려 그립니다. 완성된 점대칭도형의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"0 0 250 152\" role=\"img\" aria-label=\"점판에 그려진 도형의 일부\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 210,25 210,59 142,59 142,93 210,93 210,127\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg></div>", "answer": "11cm²", "solution": "<div data-source-answer=\"5-2-u3-e7-example-2-dotboard-area-synthetic\"><p>왼쪽 위 점과 오른쪽 아래 점의 한가운데를 중심으로 주어진 선을 반 바퀴 돌려 나머지 경계를 그립니다.</p><p>전체 직사각형에서 양쪽으로 파인 직사각형 두 개를 빼면 됩니다. 전체 넓이는 5×3=15cm²이고, 파인 곳 하나는 2×1=2cm²입니다.</p><p>따라서 넓이는 15−2×2=<b>11cm²</b>입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 250 152\" role=\"img\" aria-label=\"완성한 점대칭도형과 점판\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon data-dotboard-result=\"true\" points=\"40,25 210,25 210,59 142,59 142,93 210,93 210,127 40,127 40,93 108,93 108,59 40,59\" fill=\"#dedede\" stroke=\"#222\" stroke-width=\"2.5\"/><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 210,25 210,59 142,59 142,93 210,93 210,127\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e7-example-2-dotboard-area-synthetic\" data-pool-index=\"12\"><p>가로 4cm, 세로 4cm인 점판에서 점 사이의 간격은 1cm입니다. 왼쪽 위 점과 오른쪽 아래 점이 서로 대응하도록 주어진 선을 반 바퀴 돌려 그립니다. 완성된 점대칭도형의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"0 0 216 186\" role=\"img\" aria-label=\"점판에 그려진 도형의 일부\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 176,25 176,59 142,59 142,127 176,127 176,161\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg></div>", "answer": "12cm²", "solution": "<div data-source-answer=\"5-2-u3-e7-example-2-dotboard-area-synthetic\"><p>왼쪽 위 점과 오른쪽 아래 점의 한가운데를 중심으로 주어진 선을 반 바퀴 돌려 나머지 경계를 그립니다.</p><p>전체 직사각형에서 양쪽으로 파인 직사각형 두 개를 빼면 됩니다. 전체 넓이는 4×4=16cm²이고, 파인 곳 하나는 1×2=2cm²입니다.</p><p>따라서 넓이는 16−2×2=<b>12cm²</b>입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 216 186\" role=\"img\" aria-label=\"완성한 점대칭도형과 점판\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon data-dotboard-result=\"true\" points=\"40,25 176,25 176,59 142,59 142,127 176,127 176,161 40,161 40,127 74,127 74,59 40,59\" fill=\"#dedede\" stroke=\"#222\" stroke-width=\"2.5\"/><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 176,25 176,59 142,59 142,127 176,127 176,161\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg>"},
      ],
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u3-e7-example-2-dotboard-area-synthetic\" data-pool-index=\"13\"><p>가로 8cm, 세로 6cm인 점판에서 점 사이의 간격은 1cm입니다. 왼쪽 위 점과 오른쪽 아래 점이 서로 대응하도록 주어진 선을 반 바퀴 돌려 그립니다. 완성된 점대칭도형의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"0 0 352 254\" role=\"img\" aria-label=\"점판에 그려진 도형의 일부\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 312,25 312,59 244,59 244,127 312,127 312,161 278,161 278,195 312,195 312,229\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg></div>", "answer": "38cm²", "solution": "<div data-source-answer=\"5-2-u3-e7-example-2-dotboard-area-synthetic\"><p>왼쪽 위 점과 오른쪽 아래 점의 한가운데를 중심으로 주어진 선을 반 바퀴 돌려 나머지 경계를 그립니다.</p><p>전체 직사각형에서 양쪽으로 파인 직사각형을 빼면 됩니다. 전체 넓이는 8×6=48cm²이고, 한쪽에 파인 곳은 2×2 + 1×1=5cm²이므로 양쪽에서는 5×2=10cm²입니다.</p><p>따라서 넓이는 48−10=<b>38cm²</b>입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 352 254\" role=\"img\" aria-label=\"완성한 점대칭도형과 점판\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon data-dotboard-result=\"true\" points=\"40,25 312,25 312,59 244,59 244,127 312,127 312,161 278,161 278,195 312,195 312,229 40,229 40,195 108,195 108,127 40,127 40,93 74,93 74,59 40,59\" fill=\"#dedede\" stroke=\"#222\" stroke-width=\"2.5\"/><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 312,25 312,59 244,59 244,127 312,127 312,161 278,161 278,195 312,195 312,229\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e7-example-2-dotboard-area-synthetic\" data-pool-index=\"14\"><p>가로 7cm, 세로 6cm인 점판에서 점 사이의 간격은 1cm입니다. 왼쪽 위 점과 오른쪽 아래 점이 서로 대응하도록 주어진 선을 반 바퀴 돌려 그립니다. 완성된 점대칭도형의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"0 0 318 254\" role=\"img\" aria-label=\"점판에 그려진 도형의 일부\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 278,25 278,59 210,59 210,93 278,93 278,127 244,127 244,195 278,195 278,229\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg></div>", "answer": "34cm²", "solution": "<div data-source-answer=\"5-2-u3-e7-example-2-dotboard-area-synthetic\"><p>왼쪽 위 점과 오른쪽 아래 점의 한가운데를 중심으로 주어진 선을 반 바퀴 돌려 나머지 경계를 그립니다.</p><p>전체 직사각형에서 양쪽으로 파인 직사각형을 빼면 됩니다. 전체 넓이는 7×6=42cm²이고, 한쪽에 파인 곳은 2×1 + 1×2=4cm²이므로 양쪽에서는 4×2=8cm²입니다.</p><p>따라서 넓이는 42−8=<b>34cm²</b>입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 318 254\" role=\"img\" aria-label=\"완성한 점대칭도형과 점판\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon data-dotboard-result=\"true\" points=\"40,25 278,25 278,59 210,59 210,93 278,93 278,127 244,127 244,195 278,195 278,229 40,229 40,195 108,195 108,161 40,161 40,127 74,127 74,59 40,59\" fill=\"#dedede\" stroke=\"#222\" stroke-width=\"2.5\"/><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"229\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 278,25 278,59 210,59 210,93 278,93 278,127 244,127 244,195 278,195 278,229\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e7-example-2-dotboard-area-synthetic\" data-pool-index=\"15\"><p>가로 8cm, 세로 5cm인 점판에서 점 사이의 간격은 1cm입니다. 왼쪽 위 점과 오른쪽 아래 점이 서로 대응하도록 주어진 선을 반 바퀴 돌려 그립니다. 완성된 점대칭도형의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"0 0 352 220\" role=\"img\" aria-label=\"점판에 그려진 도형의 일부\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 312,25 312,59 210,59 210,93 312,93 312,127 278,127 278,161 312,161 312,195\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg></div>", "answer": "32cm²", "solution": "<div data-source-answer=\"5-2-u3-e7-example-2-dotboard-area-synthetic\"><p>왼쪽 위 점과 오른쪽 아래 점의 한가운데를 중심으로 주어진 선을 반 바퀴 돌려 나머지 경계를 그립니다.</p><p>전체 직사각형에서 양쪽으로 파인 직사각형을 빼면 됩니다. 전체 넓이는 8×5=40cm²이고, 한쪽에 파인 곳은 3×1 + 1×1=4cm²이므로 양쪽에서는 4×2=8cm²입니다.</p><p>따라서 넓이는 40−8=<b>32cm²</b>입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"0 0 352 220\" role=\"img\" aria-label=\"완성한 점대칭도형과 점판\" style=\"display:block;width:100%;max-width:400px;height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><polygon data-dotboard-result=\"true\" points=\"40,25 312,25 312,59 210,59 210,93 312,93 312,127 278,127 278,161 312,161 312,195 40,195 40,161 142,161 142,127 40,127 40,93 74,93 74,59 40,59\" fill=\"#dedede\" stroke=\"#222\" stroke-width=\"2.5\"/><circle cx=\"40\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"40\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"74\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"108\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"142\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"176\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"210\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"244\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"278\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"25\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"59\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"93\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"127\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"161\" r=\"2.7\" fill=\"#222\"/><circle cx=\"312\" cy=\"195\" r=\"2.7\" fill=\"#222\"/><polyline points=\"40,25 312,25 312,59 210,59 210,93 312,93 312,127 278,127 278,161 312,161 312,195\" fill=\"none\" stroke=\"#222\" stroke-width=\"3\"/></svg>"},
      ],
    },
    "5-2-u3-e8-example-3-overlap-synthetic": {
      easy: [
        {"prompt": "<div data-source-item-id=\"5-2-u3-e8-example-3-overlap-synthetic\" data-pool-index=\"10\"><p>가로 4cm, 세로 4cm인 직사각형 왼쪽에 한 변이 1cm인 정사각형이 붙어 있습니다. 정사각형의 윗변은 직사각형 윗변보다 1cm 아래입니다. 직선 가는 직사각형의 왼쪽 변에서 1cm, 그 위의 점 O는 직사각형 윗변에서 아래로 1cm 떨어져 있습니다.</p><p>전체 도형을 선대칭축 가와 점대칭의 중심 O에 대해 각각 옮길 때, 두 도형이 겹치는 부분의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"75 24 136 146\" role=\"img\" aria-label=\"돌출된 도형, 선대칭축과 중심 O\" style=\"display:block;width:100%;max-width:316px;height:auto;margin:8px auto\"><polygon points=\"125,90 189,90 189,154 125,154 125,122 109,122 109,106 125,106\" fill=\"#f5f5f5\" stroke=\"#222\" stroke-width=\"2\"/><line x1=\"141\" y1=\"46\" x2=\"141\" y2=\"166\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"141\" cy=\"106\" r=\"3.5\" fill=\"#222\"/><text x=\"147\" y=\"101\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"145\" y=\"41\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg></div>", "answer": "8cm²", "solution": "<div data-source-answer=\"5-2-u3-e8-example-3-overlap-synthetic\"><p>선대칭과 점대칭을 각각 한 도형의 본체 직사각형 부분은 가로가 모두 4cm입니다. 점 O가 원래 윗변보다 1cm 아래에 있으므로 두 직사각형이 겹치는 세로 길이는 2cm입니다.</p><p>왼쪽 돌출부의 두 대응 부분은 선을 따라 만날 뿐 넓이가 겹치지 않습니다. 따라서 겹친 넓이는 4×2=8cm²입니다.</p><p>그림의 긴 점선은 선대칭, 짧은 점선은 점대칭 도형이며 색칠한 부분이 겹친 영역입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"75 24 136 146\" role=\"img\" aria-label=\"회색으로 표시한 선대칭 도형과 점대칭 도형의 겹친 영역\" style=\"display:block;width:100%;max-width:316px;height:auto;margin:8px auto\"><rect x=\"93\" y=\"90\" width=\"64\" height=\"32\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><polygon points=\"157,90 93,90 93,154 157,154 157,122 173,122 173,106 157,106\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/><polygon points=\"157,122 93,122 93,58 157,58 157,90 173,90 173,106 157,106\" fill=\"none\" stroke=\"#555\" stroke-width=\"2.4\" stroke-dasharray=\"2 4\"/><line x1=\"141\" y1=\"46\" x2=\"141\" y2=\"166\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"141\" cy=\"106\" r=\"3.5\" fill=\"#222\"/><text x=\"147\" y=\"101\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"145\" y=\"41\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e8-example-3-overlap-synthetic\" data-pool-index=\"11\"><p>가로 5cm, 세로 5cm인 직사각형 왼쪽에 한 변이 2cm인 정사각형이 붙어 있습니다. 정사각형의 윗변은 직사각형 윗변보다 1cm 아래입니다. 직선 가는 직사각형의 왼쪽 변에서 2cm, 그 위의 점 O는 직사각형 윗변에서 아래로 1cm 떨어져 있습니다.</p><p>전체 도형을 선대칭축 가와 점대칭의 중심 O에 대해 각각 옮길 때, 두 도형이 겹치는 부분의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"75 8 168 178\" role=\"img\" aria-label=\"돌출된 도형, 선대칭축과 중심 O\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><polygon points=\"125,90 205,90 205,170 125,170 125,138 93,138 93,106 125,106\" fill=\"#f5f5f5\" stroke=\"#222\" stroke-width=\"2\"/><line x1=\"157\" y1=\"30\" x2=\"157\" y2=\"182\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"157\" cy=\"106\" r=\"3.5\" fill=\"#222\"/><text x=\"163\" y=\"101\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"161\" y=\"25\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg></div>", "answer": "10cm²", "solution": "<div data-source-answer=\"5-2-u3-e8-example-3-overlap-synthetic\"><p>선대칭과 점대칭을 각각 한 도형의 본체 직사각형 부분은 가로가 모두 5cm입니다. 점 O가 원래 윗변보다 1cm 아래에 있으므로 두 직사각형이 겹치는 세로 길이는 2cm입니다.</p><p>왼쪽 돌출부의 두 대응 부분은 선을 따라 만날 뿐 넓이가 겹치지 않습니다. 따라서 겹친 넓이는 5×2=10cm²입니다.</p><p>그림의 긴 점선은 선대칭, 짧은 점선은 점대칭 도형이며 색칠한 부분이 겹친 영역입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"75 8 168 178\" role=\"img\" aria-label=\"회색으로 표시한 선대칭 도형과 점대칭 도형의 겹친 영역\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><rect x=\"109\" y=\"90\" width=\"80\" height=\"32\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><polygon points=\"189,90 109,90 109,170 189,170 189,138 221,138 221,106 189,106\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/><polygon points=\"189,122 109,122 109,42 189,42 189,74 221,74 221,106 189,106\" fill=\"none\" stroke=\"#555\" stroke-width=\"2.4\" stroke-dasharray=\"2 4\"/><line x1=\"157\" y1=\"30\" x2=\"157\" y2=\"182\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"157\" cy=\"106\" r=\"3.5\" fill=\"#222\"/><text x=\"163\" y=\"101\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"161\" y=\"25\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e8-example-3-overlap-synthetic\" data-pool-index=\"12\"><p>가로 4cm, 세로 6cm인 직사각형 왼쪽에 한 변이 2cm인 정사각형이 붙어 있습니다. 정사각형의 윗변은 직사각형 윗변보다 2cm 아래입니다. 직선 가는 직사각형의 왼쪽 변에서 2cm, 그 위의 점 O는 직사각형 윗변에서 아래로 2cm 떨어져 있습니다.</p><p>전체 도형을 선대칭축 가와 점대칭의 중심 O에 대해 각각 옮길 때, 두 도형이 겹치는 부분의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"75 24 168 178\" role=\"img\" aria-label=\"돌출된 도형, 선대칭축과 중심 O\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><polygon points=\"125,90 189,90 189,186 125,186 125,154 93,154 93,122 125,122\" fill=\"#f5f5f5\" stroke=\"#222\" stroke-width=\"2\"/><line x1=\"157\" y1=\"46\" x2=\"157\" y2=\"198\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"157\" cy=\"122\" r=\"3.5\" fill=\"#222\"/><text x=\"163\" y=\"117\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"161\" y=\"41\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg></div>", "answer": "16cm²", "solution": "<div data-source-answer=\"5-2-u3-e8-example-3-overlap-synthetic\"><p>선대칭과 점대칭을 각각 한 도형의 본체 직사각형 부분은 가로가 모두 4cm입니다. 점 O가 원래 윗변보다 2cm 아래에 있으므로 두 직사각형이 겹치는 세로 길이는 4cm입니다.</p><p>왼쪽 돌출부의 두 대응 부분은 선을 따라 만날 뿐 넓이가 겹치지 않습니다. 따라서 겹친 넓이는 4×4=16cm²입니다.</p><p>그림의 긴 점선은 선대칭, 짧은 점선은 점대칭 도형이며 색칠한 부분이 겹친 영역입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"75 24 168 178\" role=\"img\" aria-label=\"회색으로 표시한 선대칭 도형과 점대칭 도형의 겹친 영역\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><rect x=\"125\" y=\"90\" width=\"64\" height=\"64\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><polygon points=\"189,90 125,90 125,186 189,186 189,154 221,154 221,122 189,122\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/><polygon points=\"189,154 125,154 125,58 189,58 189,90 221,90 221,122 189,122\" fill=\"none\" stroke=\"#555\" stroke-width=\"2.4\" stroke-dasharray=\"2 4\"/><line x1=\"157\" y1=\"46\" x2=\"157\" y2=\"198\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"157\" cy=\"122\" r=\"3.5\" fill=\"#222\"/><text x=\"163\" y=\"117\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"161\" y=\"41\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg>"},
      ],
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u3-e8-example-3-overlap-synthetic\" data-pool-index=\"13\"><p>가로 6cm, 세로 10cm인 직사각형 왼쪽에 한 변이 3cm인 정사각형이 붙어 있습니다. 정사각형의 윗변은 직사각형 윗변보다 2cm 아래입니다. 직선 가는 직사각형의 왼쪽 변에서 3cm, 그 위의 점 O는 직사각형 윗변에서 아래로 3cm 떨어져 있습니다.</p><p>전체 도형을 선대칭축 가와 점대칭의 중심 O에 대해 각각 옮길 때, 두 도형이 겹치는 부분의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"59 -8 232 274\" role=\"img\" aria-label=\"돌출된 도형, 선대칭축과 중심 O\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><polygon points=\"125,90 221,90 221,250 125,250 125,170 77,170 77,122 125,122\" fill=\"#f5f5f5\" stroke=\"#222\" stroke-width=\"2\"/><line x1=\"173\" y1=\"14\" x2=\"173\" y2=\"262\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"173\" cy=\"138\" r=\"3.5\" fill=\"#222\"/><text x=\"179\" y=\"133\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"177\" y=\"9\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg></div>", "answer": "42cm²", "solution": "<div data-source-answer=\"5-2-u3-e8-example-3-overlap-synthetic\"><p>선대칭과 점대칭을 각각 한 도형의 본체 직사각형 부분은 가로가 모두 6cm입니다. 점 O가 원래 윗변보다 3cm 아래에 있으므로 두 직사각형이 겹치는 세로 길이는 6cm입니다.</p><p>돌출부의 두 대응 부분도 가로 3cm, 세로 2cm만큼 겹칩니다. 따라서 겹친 넓이는 6×6+3×2=36+6=42cm²입니다.</p><p>그림의 긴 점선은 선대칭, 짧은 점선은 점대칭 도형이며 색칠한 부분이 겹친 영역입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"59 -8 232 274\" role=\"img\" aria-label=\"회색으로 표시한 선대칭 도형과 점대칭 도형의 겹친 영역\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><rect x=\"125\" y=\"90\" width=\"96\" height=\"96\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><rect x=\"173\" y=\"122\" width=\"48\" height=\"32\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><polygon points=\"221,90 125,90 125,250 221,250 221,170 269,170 269,122 221,122\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/><polygon points=\"221,186 125,186 125,26 221,26 221,106 269,106 269,154 221,154\" fill=\"none\" stroke=\"#555\" stroke-width=\"2.4\" stroke-dasharray=\"2 4\"/><line x1=\"173\" y1=\"14\" x2=\"173\" y2=\"262\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"173\" cy=\"138\" r=\"3.5\" fill=\"#222\"/><text x=\"179\" y=\"133\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"177\" y=\"9\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e8-example-3-overlap-synthetic\" data-pool-index=\"14\"><p>가로 8cm, 세로 9cm인 직사각형 왼쪽에 한 변이 2cm인 정사각형이 붙어 있습니다. 정사각형의 윗변은 직사각형 윗변보다 3cm 아래입니다. 직선 가는 직사각형의 왼쪽 변에서 4cm, 그 위의 점 O는 직사각형 윗변에서 아래로 4cm 떨어져 있습니다.</p><p>전체 도형을 선대칭축 가와 점대칭의 중심 O에 대해 각각 옮길 때, 두 도형이 겹치는 부분의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"75 40 232 210\" role=\"img\" aria-label=\"돌출된 도형, 선대칭축과 중심 O\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><polygon points=\"125,90 253,90 253,234 125,234 125,170 93,170 93,138 125,138\" fill=\"#f5f5f5\" stroke=\"#222\" stroke-width=\"2\"/><line x1=\"189\" y1=\"62\" x2=\"189\" y2=\"246\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"189\" cy=\"154\" r=\"3.5\" fill=\"#222\"/><text x=\"195\" y=\"149\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"193\" y=\"57\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg></div>", "answer": "68cm²", "solution": "<div data-source-answer=\"5-2-u3-e8-example-3-overlap-synthetic\"><p>선대칭과 점대칭을 각각 한 도형의 본체 직사각형 부분은 가로가 모두 8cm입니다. 점 O가 원래 윗변보다 4cm 아래에 있으므로 두 직사각형이 겹치는 세로 길이는 8cm입니다.</p><p>돌출부의 두 대응 부분도 가로 2cm, 세로 2cm만큼 겹칩니다. 따라서 겹친 넓이는 8×8+2×2=64+4=68cm²입니다.</p><p>그림의 긴 점선은 선대칭, 짧은 점선은 점대칭 도형이며 색칠한 부분이 겹친 영역입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"75 40 232 210\" role=\"img\" aria-label=\"회색으로 표시한 선대칭 도형과 점대칭 도형의 겹친 영역\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><rect x=\"125\" y=\"90\" width=\"128\" height=\"128\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><rect x=\"189\" y=\"138\" width=\"32\" height=\"32\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><polygon points=\"253,90 125,90 125,234 253,234 253,170 285,170 285,138 253,138\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/><polygon points=\"253,218 125,218 125,74 253,74 253,138 285,138 285,170 253,170\" fill=\"none\" stroke=\"#555\" stroke-width=\"2.4\" stroke-dasharray=\"2 4\"/><line x1=\"189\" y1=\"62\" x2=\"189\" y2=\"246\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"189\" cy=\"154\" r=\"3.5\" fill=\"#222\"/><text x=\"195\" y=\"149\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"193\" y=\"57\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e8-example-3-overlap-synthetic\" data-pool-index=\"15\"><p>가로 7cm, 세로 8cm인 직사각형 왼쪽에 한 변이 3cm인 정사각형이 붙어 있습니다. 정사각형의 윗변은 직사각형 윗변보다 1cm 아래입니다. 직선 가는 직사각형의 왼쪽 변에서 3cm, 그 위의 점 O는 직사각형 윗변에서 아래로 3cm 떨어져 있습니다.</p><p>전체 도형을 선대칭축 가와 점대칭의 중심 O에 대해 각각 옮길 때, 두 도형이 겹치는 부분의 넓이를 구하세요.</p><svg data-r04-geometry viewBox=\"59 24 232 210\" role=\"img\" aria-label=\"돌출된 도형, 선대칭축과 중심 O\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><polygon points=\"125,90 237,90 237,218 125,218 125,154 77,154 77,106 125,106\" fill=\"#f5f5f5\" stroke=\"#222\" stroke-width=\"2\"/><line x1=\"173\" y1=\"46\" x2=\"173\" y2=\"230\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"173\" cy=\"138\" r=\"3.5\" fill=\"#222\"/><text x=\"179\" y=\"133\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"177\" y=\"41\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg></div>", "answer": "48cm²", "solution": "<div data-source-answer=\"5-2-u3-e8-example-3-overlap-synthetic\"><p>선대칭과 점대칭을 각각 한 도형의 본체 직사각형 부분은 가로가 모두 7cm입니다. 점 O가 원래 윗변보다 3cm 아래에 있으므로 두 직사각형이 겹치는 세로 길이는 6cm입니다.</p><p>돌출부의 두 대응 부분도 가로 3cm, 세로 2cm만큼 겹칩니다. 따라서 겹친 넓이는 7×6+3×2=42+6=48cm²입니다.</p><p>그림의 긴 점선은 선대칭, 짧은 점선은 점대칭 도형이며 색칠한 부분이 겹친 영역입니다.</p></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"59 24 232 210\" role=\"img\" aria-label=\"회색으로 표시한 선대칭 도형과 점대칭 도형의 겹친 영역\" style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto\"><rect x=\"109\" y=\"90\" width=\"112\" height=\"96\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><rect x=\"173\" y=\"122\" width=\"48\" height=\"32\" fill=\"#b5b5b5\" stroke=\"#333\" stroke-width=\"1.2\"/><polygon points=\"221,90 109,90 109,218 221,218 221,154 269,154 269,106 221,106\" fill=\"none\" stroke=\"#222\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/><polygon points=\"221,186 109,186 109,58 221,58 221,122 269,122 269,170 221,170\" fill=\"none\" stroke=\"#555\" stroke-width=\"2.4\" stroke-dasharray=\"2 4\"/><line x1=\"173\" y1=\"46\" x2=\"173\" y2=\"230\" stroke=\"#777\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><circle cx=\"173\" cy=\"138\" r=\"3.5\" fill=\"#222\"/><text x=\"179\" y=\"133\" font-family=\"inherit\" font-size=\"14\" fill=\"#222\">O</text><text x=\"177\" y=\"41\" font-family=\"inherit\" font-size=\"13\" fill=\"#222\">축 가</text></svg>"},
      ],
    },
    "5-2-u3-e5-mission-2-reflection-area-synthetic": {
      easy: [
        {"prompt": "<div data-source-item-id=\"5-2-u3-e5-mission-2-reflection-area-synthetic\" data-pool-index=\"10\"><p>모눈 한 칸의 가로와 세로는 각각 4cm입니다. 색칠한 삼각형을 직선 ㄱㄴ을 대칭축으로 하여 선대칭으로 옮길 때, 두 삼각형에서 서로 겹치지 않는 부분의 넓이를 모두 합하여 구하세요.</p><svg data-r04-geometry data-reflection-area-figure=\"problem\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"162,52 206,52 206,96\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg></div>", "answer": "32cm²", "solution": "<div data-source-answer=\"5-2-u3-e5-mission-2-reflection-area-synthetic\"><p>반사한 삼각형은 원래 삼각형과 넓이가 같습니다. 그림의 진한 회색 부분은 두 삼각형이 겹친 부분입니다.</p><ol><li>원래 삼각형의 밑변은 2칸, 높이는 2칸이므로 넓이는 2×2÷2=2칸입니다.</li><li>겹친 삼각형의 밑변은 2칸입니다. 원래 삼각형의 밑변에서 왼쪽 꼭짓점부터 축까지는 1칸이므로, 같은 기울기의 직선으로 만들어진 삼각형의 밑변과 높이의 비를 이용하면 겹친 부분의 높이는 2×1÷2=1칸입니다. 겹친 부분은 2×1÷2=1칸입니다.</li><li>한 삼각형에서 겹친 부분을 빼고 양쪽을 더하면 (2−1)×2=2칸입니다. 한 칸은 4×4=16cm²이므로 답은 2×16=<b>32cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry data-reflection-area-figure=\"solution\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축, 반사한 삼각형과 겹친 부분\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"162,52 206,52 206,96\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><polygon points=\"206,52 162,52 162,96\" fill=\"#d6d6d6\" fill-opacity=\"0.55\" stroke=\"#444\" stroke-width=\"2.4\" stroke-dasharray=\"6 4\"/><polygon points=\"162,52 206,52 184,74\" fill=\"#8f8f8f\" fill-opacity=\"0.8\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e5-mission-2-reflection-area-synthetic\" data-pool-index=\"11\"><p>모눈 한 칸의 가로와 세로는 각각 2cm입니다. 색칠한 삼각형을 직선 ㄱㄴ을 대칭축으로 하여 선대칭으로 옮길 때, 두 삼각형에서 서로 겹치지 않는 부분의 넓이를 모두 합하여 구하세요.</p><svg data-r04-geometry data-reflection-area-figure=\"problem\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"162,52 228,52 228,118\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg></div>", "answer": "28cm²", "solution": "<div data-source-answer=\"5-2-u3-e5-mission-2-reflection-area-synthetic\"><p>반사한 삼각형은 원래 삼각형과 넓이가 같습니다. 그림의 진한 회색 부분은 두 삼각형이 겹친 부분입니다.</p><ol><li>원래 삼각형의 밑변은 3칸, 높이는 3칸이므로 넓이는 3×3÷2=4.5칸입니다.</li><li>겹친 삼각형의 밑변은 2칸입니다. 원래 삼각형의 밑변에서 왼쪽 꼭짓점부터 축까지는 1칸이므로, 같은 기울기의 직선으로 만들어진 삼각형의 밑변과 높이의 비를 이용하면 겹친 부분의 높이는 3×1÷3=1칸입니다. 겹친 부분은 2×1÷2=1칸입니다.</li><li>한 삼각형에서 겹친 부분을 빼고 양쪽을 더하면 (4.5−1)×2=7칸입니다. 한 칸은 2×2=4cm²이므로 답은 7×4=<b>28cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry data-reflection-area-figure=\"solution\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축, 반사한 삼각형과 겹친 부분\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"162,52 228,52 228,118\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><polygon points=\"206,52 140,52 140,118\" fill=\"#d6d6d6\" fill-opacity=\"0.55\" stroke=\"#444\" stroke-width=\"2.4\" stroke-dasharray=\"6 4\"/><polygon points=\"162,52 206,52 184,74\" fill=\"#8f8f8f\" fill-opacity=\"0.8\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e5-mission-2-reflection-area-synthetic\" data-pool-index=\"12\"><p>모눈 한 칸의 가로와 세로는 각각 1cm입니다. 색칠한 삼각형을 직선 ㄱㄴ을 대칭축으로 하여 선대칭으로 옮길 때, 두 삼각형에서 서로 겹치지 않는 부분의 넓이를 모두 합하여 구하세요.</p><svg data-r04-geometry data-reflection-area-figure=\"problem\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"140,52 228,52 228,140\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg></div>", "answer": "8cm²", "solution": "<div data-source-answer=\"5-2-u3-e5-mission-2-reflection-area-synthetic\"><p>반사한 삼각형은 원래 삼각형과 넓이가 같습니다. 그림의 진한 회색 부분은 두 삼각형이 겹친 부분입니다.</p><ol><li>원래 삼각형의 밑변은 4칸, 높이는 4칸이므로 넓이는 4×4÷2=8칸입니다.</li><li>겹친 삼각형의 밑변은 4칸입니다. 원래 삼각형의 밑변에서 왼쪽 꼭짓점부터 축까지는 2칸이므로, 같은 기울기의 직선으로 만들어진 삼각형의 밑변과 높이의 비를 이용하면 겹친 부분의 높이는 4×2÷4=2칸입니다. 겹친 부분은 4×2÷2=4칸입니다.</li><li>한 삼각형에서 겹친 부분을 빼고 양쪽을 더하면 (8−4)×2=8칸입니다. 한 칸은 1×1=1cm²이므로 답은 8×1=<b>8cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry data-reflection-area-figure=\"solution\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축, 반사한 삼각형과 겹친 부분\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"140,52 228,52 228,140\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><polygon points=\"228,52 140,52 140,140\" fill=\"#d6d6d6\" fill-opacity=\"0.55\" stroke=\"#444\" stroke-width=\"2.4\" stroke-dasharray=\"6 4\"/><polygon points=\"140,52 228,52 184,96\" fill=\"#8f8f8f\" fill-opacity=\"0.8\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg>"},
      ],
      hard: [
        {"prompt": "<div data-source-item-id=\"5-2-u3-e5-mission-2-reflection-area-synthetic\" data-pool-index=\"13\"><p>모눈 한 칸의 가로와 세로는 각각 4cm입니다. 색칠한 삼각형을 직선 ㄱㄴ을 대칭축으로 하여 선대칭으로 옮길 때, 두 삼각형에서 서로 겹치지 않는 부분의 넓이를 모두 합하여 구하세요.</p><svg data-r04-geometry data-reflection-area-figure=\"problem\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"118,52 250,52 250,184\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg></div>", "answer": "288cm²", "solution": "<div data-source-answer=\"5-2-u3-e5-mission-2-reflection-area-synthetic\"><p>반사한 삼각형은 원래 삼각형과 넓이가 같습니다. 그림의 진한 회색 부분은 두 삼각형이 겹친 부분입니다.</p><ol><li>원래 삼각형의 밑변은 6칸, 높이는 6칸이므로 넓이는 6×6÷2=18칸입니다.</li><li>겹친 삼각형의 밑변은 6칸입니다. 원래 삼각형의 밑변에서 왼쪽 꼭짓점부터 축까지는 3칸이므로, 같은 기울기의 직선으로 만들어진 삼각형의 밑변과 높이의 비를 이용하면 겹친 부분의 높이는 6×3÷6=3칸입니다. 겹친 부분은 6×3÷2=9칸입니다.</li><li>한 삼각형에서 겹친 부분을 빼고 양쪽을 더하면 (18−9)×2=18칸입니다. 한 칸은 4×4=16cm²이므로 답은 18×16=<b>288cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry data-reflection-area-figure=\"solution\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축, 반사한 삼각형과 겹친 부분\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"118,52 250,52 250,184\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><polygon points=\"250,52 118,52 118,184\" fill=\"#d6d6d6\" fill-opacity=\"0.55\" stroke=\"#444\" stroke-width=\"2.4\" stroke-dasharray=\"6 4\"/><polygon points=\"118,52 250,52 184,118\" fill=\"#8f8f8f\" fill-opacity=\"0.8\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e5-mission-2-reflection-area-synthetic\" data-pool-index=\"14\"><p>모눈 한 칸의 가로와 세로는 각각 2cm입니다. 색칠한 삼각형을 직선 ㄱㄴ을 대칭축으로 하여 선대칭으로 옮길 때, 두 삼각형에서 서로 겹치지 않는 부분의 넓이를 모두 합하여 구하세요.</p><svg data-r04-geometry data-reflection-area-figure=\"problem\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"140,52 316,52 316,140\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg></div>", "answer": "112cm²", "solution": "<div data-source-answer=\"5-2-u3-e5-mission-2-reflection-area-synthetic\"><p>반사한 삼각형은 원래 삼각형과 넓이가 같습니다. 그림의 진한 회색 부분은 두 삼각형이 겹친 부분입니다.</p><ol><li>원래 삼각형의 밑변은 8칸, 높이는 4칸이므로 넓이는 8×4÷2=16칸입니다.</li><li>겹친 삼각형의 밑변은 4칸입니다. 원래 삼각형의 밑변에서 왼쪽 꼭짓점부터 축까지는 2칸이므로, 같은 기울기의 직선으로 만들어진 삼각형의 밑변과 높이의 비를 이용하면 겹친 부분의 높이는 4×2÷8=1칸입니다. 겹친 부분은 4×1÷2=2칸입니다.</li><li>한 삼각형에서 겹친 부분을 빼고 양쪽을 더하면 (16−2)×2=28칸입니다. 한 칸은 2×2=4cm²이므로 답은 28×4=<b>112cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry data-reflection-area-figure=\"solution\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축, 반사한 삼각형과 겹친 부분\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"140,52 316,52 316,140\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><polygon points=\"228,52 52,52 52,140\" fill=\"#d6d6d6\" fill-opacity=\"0.55\" stroke=\"#444\" stroke-width=\"2.4\" stroke-dasharray=\"6 4\"/><polygon points=\"140,52 228,52 184,74\" fill=\"#8f8f8f\" fill-opacity=\"0.8\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg>"},
        {"prompt": "<div data-source-item-id=\"5-2-u3-e5-mission-2-reflection-area-synthetic\" data-pool-index=\"15\"><p>모눈 한 칸의 가로와 세로는 각각 5cm입니다. 색칠한 삼각형을 직선 ㄱㄴ을 대칭축으로 하여 선대칭으로 옮길 때, 두 삼각형에서 서로 겹치지 않는 부분의 넓이를 모두 합하여 구하세요.</p><svg data-r04-geometry data-reflection-area-figure=\"problem\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"118,52 250,52 250,140\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg></div>", "answer": "300cm²", "solution": "<div data-source-answer=\"5-2-u3-e5-mission-2-reflection-area-synthetic\"><p>반사한 삼각형은 원래 삼각형과 넓이가 같습니다. 그림의 진한 회색 부분은 두 삼각형이 겹친 부분입니다.</p><ol><li>원래 삼각형의 밑변은 6칸, 높이는 4칸이므로 넓이는 6×4÷2=12칸입니다.</li><li>겹친 삼각형의 밑변은 6칸입니다. 원래 삼각형의 밑변에서 왼쪽 꼭짓점부터 축까지는 3칸이므로, 같은 기울기의 직선으로 만들어진 삼각형의 밑변과 높이의 비를 이용하면 겹친 부분의 높이는 4×3÷6=2칸입니다. 겹친 부분은 6×2÷2=6칸입니다.</li><li>한 삼각형에서 겹친 부분을 빼고 양쪽을 더하면 (12−6)×2=12칸입니다. 한 칸은 5×5=25cm²이므로 답은 12×25=<b>300cm²</b>입니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry data-reflection-area-figure=\"solution\" style=\"display:block;width:min(100%,390px);height:auto;margin:8px auto\" viewBox=\"0 0 390 300\" role=\"img\" aria-label=\"모눈 위 삼각형과 세로 대칭축, 반사한 삼각형과 겹친 부분\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#b7b7b7\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"140\" y1=\"30\" x2=\"140\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"272\" y1=\"30\" x2=\"272\" y2=\"250\"/><line x1=\"294\" y1=\"30\" x2=\"294\" y2=\"250\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"250\"/><line x1=\"338\" y1=\"30\" x2=\"338\" y2=\"250\"/><line x1=\"360\" y1=\"30\" x2=\"360\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"360\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"360\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"360\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"360\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"360\" y2=\"118\"/><line x1=\"30\" y1=\"140\" x2=\"360\" y2=\"140\"/><line x1=\"30\" y1=\"162\" x2=\"360\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"360\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"360\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"360\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"360\" y2=\"250\"/></g><polygon points=\"118,52 250,52 250,140\" fill=\"#dedede\" fill-opacity=\"0.75\" stroke=\"#222\" stroke-width=\"2.4\"/><polygon points=\"250,52 118,52 118,140\" fill=\"#d6d6d6\" fill-opacity=\"0.55\" stroke=\"#444\" stroke-width=\"2.4\" stroke-dasharray=\"6 4\"/><polygon points=\"118,52 250,52 184,96\" fill=\"#8f8f8f\" fill-opacity=\"0.8\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"#191919\" stroke-width=\"2\"/><g fill=\"#191919\" font-family=\"inherit\" font-size=\"17\"><text x=\"177\" y=\"20\">ㄱ</text><text x=\"177\" y=\"271\">ㄴ</text></g></svg>"},
      ],
    },
    "5-2-u3-practice-21-original": {
      hard: [
        {"prompt": "<div class=\"u3p87practice-question\" data-source-item-id=\"5-2-u3-practice-21-original\" data-pool-index=\"0\"><p>삼각형 ㄱㄴㄷ은 변 ㄱㄴ의 길이와 변 ㄱㄷ의 길이가 같은 이등변삼각형이다. 변 ㄴㄷ의 길이를 6등분하여 각각의 점을 점 ㄹ, 점 ㅁ, 점 ㅂ, 점 ㅅ, 점 ㅇ이라 할 때, 삼각형 ㄱㄴㄷ에서 합동인 삼각형은 모두 몇 쌍인가?</p><svg data-r04-geometry class=\"u3p87-figure\" viewBox=\"0 -8 320 183\" role=\"img\" aria-label=\"이등변삼각형 ㄱㄴㄷ의 밑변 ㄴㄷ가 5개의 점에 의해 6등분되고 각 점과 꼭짓점 ㄱ이 연결됨\"><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><path d=\"M160 18 L20 145 H300 Z M160 18 L66.7 145 M160 18 L113.3 145 M160 18 L206.7 145 M160 18 L253.3 145 M160 18 L160 145\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"17\" text-anchor=\"middle\"><text x=\"160\" y=\"15\">ㄱ</text><text x=\"12\" y=\"163\">ㄴ</text><text x=\"66.7\" y=\"163\">ㄹ</text><text x=\"113.3\" y=\"163\">ㅁ</text><text x=\"160\" y=\"163\">ㅂ</text><text x=\"206.7\" y=\"163\">ㅅ</text><text x=\"253.3\" y=\"163\">ㅇ</text><text x=\"307\" y=\"163\">ㄷ</text></g></svg></div>", "answer": "9쌍", "solution": "<div class=\"u3p87practice-solution\" data-source-answer=\"5-2-u3-practice-21-original\"><p>밑변의 7개 점에서 두 점을 골라 꼭짓점 ㄱ과 이으면 삼각형은 모두 21개입니다. 좌우 대칭으로 서로 다른 삼각형끼리 짝을 지으면 9쌍이 생깁니다.</p><p>밑변 가운데를 중심으로 좌우 대칭인 삼각형 3개는 각자 자기 자신과 대칭이므로 서로 다른 두 삼각형의 쌍에 넣지 않습니다. 따라서 <strong>9쌍</strong>입니다.</p></div>"},
        {"prompt": "<div class=\"u3p87practice-question\" data-source-item-id=\"5-2-u3-practice-21-original\" data-pool-index=\"1\"><p>삼각형 ㄱㄴㄷ은 변 ㄱㄴ의 길이와 변 ㄱㄷ의 길이가 같은 이등변삼각형이다. 변 ㄴㄷ의 길이를 7등분하여 각각의 점을 점 ㄹ, 점 ㅁ, 점 ㅂ, 점 ㅅ, 점 ㅇ, 점 ㅈ이라 할 때, 삼각형 ㄱㄴㄷ에서 합동인 삼각형은 모두 몇 쌍인가?</p><svg data-r04-geometry class=\"u3p87-figure\" viewBox=\"0 -8 320 183\" role=\"img\" aria-label=\"이등변삼각형 ㄱㄴㄷ의 밑변 ㄴㄷ가 6개의 점에 의해 7등분되고 각 점과 꼭짓점 ㄱ이 연결됨\"><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><path d=\"M160 18 L20 145 H300 Z M160 18 L60 145 M160 18 L100 145 M160 18 L140 145 M160 18 L180 145 M160 18 L220 145 M160 18 L260 145\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"17\" text-anchor=\"middle\"><text x=\"160\" y=\"15\">ㄱ</text><text x=\"12\" y=\"163\">ㄴ</text><text x=\"60\" y=\"163\">ㄹ</text><text x=\"100\" y=\"163\">ㅁ</text><text x=\"140\" y=\"163\">ㅂ</text><text x=\"180\" y=\"163\">ㅅ</text><text x=\"220\" y=\"163\">ㅇ</text><text x=\"260\" y=\"163\">ㅈ</text><text x=\"307\" y=\"163\">ㄷ</text></g></svg></div>", "answer": "12쌍", "solution": "<div class=\"u3p87practice-solution\" data-source-answer=\"5-2-u3-practice-21-original\"><p>밑변의 8개 점에서 두 점을 골라 꼭짓점 ㄱ과 이으면 삼각형은 모두 28개입니다. 좌우 대칭으로 서로 다른 삼각형끼리 짝을 지으면 12쌍이 생깁니다.</p><p>밑변 가운데를 중심으로 좌우 대칭인 삼각형 4개는 각자 자기 자신과 대칭이므로 서로 다른 두 삼각형의 쌍에 넣지 않습니다. 따라서 <strong>12쌍</strong>입니다.</p></div>"},
        {"prompt": "<div class=\"u3p87practice-question\" data-source-item-id=\"5-2-u3-practice-21-original\" data-pool-index=\"2\"><p>삼각형 ㄱㄴㄷ은 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형입니다. 변 ㄴㄷ을 8등분하는 점을 점 ㄹ, 점 ㅁ, 점 ㅂ, 점 ㅅ, 점 ㅇ, 점 ㅈ, 점 ㅊ으로 표시하고 각 점을 꼭짓점 ㄱ과 이었습니다. 그림에서 서로 합동인 삼각형은 모두 몇 쌍인가요?</p><svg data-r04-geometry class=\"u3p87-figure\" viewBox=\"0 -8 320 183\" role=\"img\" aria-label=\"밑변을 8등분하고 각 점을 꼭짓점 ㄱ에 연결한 이등변삼각형\"><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><path d=\"M160 18 L20 145 H300 Z M160 18 L55 145 M160 18 L90 145 M160 18 L125 145 M160 18 L160 145 M160 18 L195 145 M160 18 L230 145 M160 18 L265 145\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"17\" text-anchor=\"middle\"><text x=\"160\" y=\"15\">ㄱ</text><text x=\"12\" y=\"163\">ㄴ</text><text x=\"55\" y=\"163\">ㄹ</text><text x=\"90\" y=\"163\">ㅁ</text><text x=\"125\" y=\"163\">ㅂ</text><text x=\"160\" y=\"163\">ㅅ</text><text x=\"195\" y=\"163\">ㅇ</text><text x=\"230\" y=\"163\">ㅈ</text><text x=\"265\" y=\"163\">ㅊ</text><text x=\"307\" y=\"163\">ㄷ</text></g></svg></div>", "answer": "16쌍", "solution": "<div class=\"u3p87practice-solution\" data-source-answer=\"5-2-u3-practice-21-original\"><p>밑변의 9개 점에서 두 점을 골라 꼭짓점 ㄱ과 이으면 삼각형은 36개입니다. 스스로 좌우 대칭인 삼각형은 4개로, 서로 다른 두 삼각형의 쌍에는 포함되지 않습니다.</p><p>나머지 삼각형은 가운데 선을 기준으로 서로 거울처럼 마주 보는 두 개씩 짝을 이룹니다. 따라서 (36 − 4) ÷ 2 = <b>16쌍</b>입니다.</p></div>"},
      ],
    },
    "5-2s-u3-t45": {
      easy: [
        {"prompt": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"10\"><p>다음은 일정한 규칙에 따라 그림을 나열한 것입니다. □ 안에 들어갈 알맞은 그림을 그리세요.</p><svg data-r04-geometry viewBox=\"-6.0 -6.0 296.4 88.8\" style=\"width:100%;max-width:314px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"숫자와 그 대칭 모양을 붙인 그림\"><path d=\"M 40.8 14.4 L 40.8 62.4 M 40.8 14.4 L 29.3 21.6 M 28.8 62.4 L 52.8 62.4 M 16.8 14.4 L 16.8 62.4 M 16.8 14.4 L 28.3 21.6 M 28.8 62.4 L 4.8 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 105.6 27.6 C 106.8 10.8 128.4 10.8 127.2 27.6 M 127.2 27.6 C 126.0 39.6 112.8 48.0 105.6 62.4 M 105.6 62.4 L 129.6 62.4 M 105.6 27.6 C 104.4 10.8 82.8 10.8 84.0 27.6 M 84.0 27.6 C 85.2 39.6 98.4 48.0 105.6 62.4 M 105.6 62.4 L 81.6 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 182.4 15.6 C 210.0 8.4 210.0 40.8 182.4 37.2 M 182.4 37.2 C 210.0 33.6 210.0 68.4 182.4 61.2 M 182.4 15.6 C 154.8 8.4 154.8 40.8 182.4 37.2 M 182.4 37.2 C 154.8 33.6 154.8 68.4 182.4 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><polygon points=\"228.0,76.8 290.4,76.8 290.4,0.0 228.0,0.0\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round;stroke-dasharray:4 3\"/></svg></div>", "answer": "숫자 4의 모양과 선대칭 모양을 붙인 그림", "solution": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"10\"><ol><li>각 그림은 숫자 1, 2, 3을 차례로 쓰고, 세로 직선(대칭축)에 대하여 그 숫자를 뒤집은 모양을 반대쪽에 붙인 선대칭도형입니다.</li><li>따라서 □ 안에는 숫자 4를 대칭축 오른쪽에 쓰고, 대칭축 왼쪽에 4의 대칭 모양을 그린 그림이 들어갑니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"-6.0 -6.0 98.4 105.6\" style=\"width:100%;max-width:113px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정답 예시: 숫자 모양과 그 선대칭 모양을 붙인 그림\"><path d=\"M 65.6 10.8 L 65.6 86.4 M 65.6 10.8 L 43.2 55.8 M 43.2 55.8 L 79.2 55.8 M 20.9 10.8 L 20.9 86.4 M 20.9 10.8 L 43.2 55.8 M 43.2 55.8 L 7.2 55.8\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/></svg>"},
        {"prompt": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"11\"><p>다음은 일정한 규칙에 따라 그림을 나열한 것입니다. □ 안에 들어갈 알맞은 그림을 그리세요.</p><svg data-r04-geometry viewBox=\"-6.0 -6.0 296.4 88.8\" style=\"width:100%;max-width:314px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"숫자와 그 대칭 모양을 붙인 그림\"><path d=\"M 28.8 15.6 C 56.4 8.4 56.4 40.8 28.8 37.2 M 28.8 37.2 C 56.4 33.6 56.4 68.4 28.8 61.2 M 28.8 15.6 C 1.2 8.4 1.2 40.8 28.8 37.2 M 28.8 37.2 C 1.2 33.6 1.2 68.4 28.8 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 120.5 14.4 L 120.5 64.8 M 120.5 14.4 L 105.6 44.4 M 105.6 44.4 L 129.6 44.4 M 90.7 14.4 L 90.7 64.8 M 90.7 14.4 L 105.6 44.4 M 105.6 44.4 L 81.6 44.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 182.4 14.4 L 205.2 14.4 M 182.4 14.4 L 182.4 36.0 M 182.4 36.0 C 212.4 30.0 211.2 68.4 182.4 61.2 M 182.4 14.4 L 159.6 14.4 M 182.4 14.4 L 182.4 36.0 M 182.4 36.0 C 152.4 30.0 153.6 68.4 182.4 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><polygon points=\"228.0,76.8 290.4,76.8 290.4,0.0 228.0,0.0\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round;stroke-dasharray:4 3\"/></svg></div>", "answer": "숫자 6의 모양과 선대칭 모양을 붙인 그림", "solution": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"11\"><ol><li>각 그림은 숫자 3, 4, 5를 차례로 쓰고, 세로 직선(대칭축)에 대하여 그 숫자를 뒤집은 모양을 반대쪽에 붙인 선대칭도형입니다.</li><li>따라서 □ 안에는 숫자 6을 대칭축 오른쪽에 쓰고, 대칭축 왼쪽에 6의 대칭 모양을 그린 그림이 들어갑니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"-6.0 -6.0 98.4 105.6\" style=\"width:100%;max-width:113px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정답 예시: 숫자 모양과 그 선대칭 모양을 붙인 그림\"><path d=\"M 70.2 9.0 C 57.6 25.2 43.2 46.8 43.2 63.0 M 43.2 63.0 C 43.2 88.2 77.4 88.2 77.4 64.8 M 77.4 64.8 C 77.4 43.2 48.6 43.2 43.2 61.2 M 16.2 9.0 C 28.8 25.2 43.2 46.8 43.2 63.0 M 43.2 63.0 C 43.2 88.2 9.0 88.2 9.0 64.8 M 9.0 64.8 C 9.0 43.2 37.8 43.2 43.2 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/></svg>"},
        {"prompt": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"12\"><p>다음은 일정한 규칙에 따라 그림을 나열한 것입니다. □ 안에 들어갈 알맞은 그림을 그리세요.</p><svg data-r04-geometry viewBox=\"-6.0 -6.0 296.4 88.8\" style=\"width:100%;max-width:314px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"숫자와 그 대칭 모양을 붙인 그림\"><path d=\"M 28.8 14.4 L 51.6 14.4 M 28.8 14.4 L 28.8 36.0 M 28.8 36.0 C 58.8 30.0 57.6 68.4 28.8 61.2 M 28.8 14.4 L 6.0 14.4 M 28.8 14.4 L 28.8 36.0 M 28.8 36.0 C -1.2 30.0 -0.0 68.4 28.8 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 123.6 13.2 C 115.2 24.0 105.6 38.4 105.6 49.2 M 105.6 49.2 C 105.6 66.0 128.4 66.0 128.4 50.4 M 128.4 50.4 C 128.4 36.0 109.2 36.0 105.6 48.0 M 87.6 13.2 C 96.0 24.0 105.6 38.4 105.6 49.2 M 105.6 49.2 C 105.6 66.0 82.8 66.0 82.8 50.4 M 82.8 50.4 C 82.8 36.0 102.0 36.0 105.6 48.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 182.4 14.4 L 206.4 14.4 M 206.4 14.4 L 188.4 62.4 M 182.4 14.4 L 158.4 14.4 M 158.4 14.4 L 176.4 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><polygon points=\"228.0,76.8 290.4,76.8 290.4,0.0 228.0,0.0\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round;stroke-dasharray:4 3\"/></svg></div>", "answer": "숫자 8의 모양과 선대칭 모양을 붙인 그림", "solution": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"12\"><ol><li>각 그림은 숫자 5, 6, 7을 차례로 쓰고, 세로 직선(대칭축)에 대하여 그 숫자를 뒤집은 모양을 반대쪽에 붙인 선대칭도형입니다.</li><li>따라서 □ 안에는 숫자 8을 대칭축 오른쪽에 쓰고, 대칭축 왼쪽에 8의 대칭 모양을 그린 그림이 들어갑니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"-6.0 -6.0 98.4 105.6\" style=\"width:100%;max-width:113px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정답 예시: 숫자 모양과 그 선대칭 모양을 붙인 그림\"><path d=\"M 43.2 46.8 C 81.0 39.6 81.0 1.8 43.2 10.8 M 43.2 46.8 C 86.4 52.2 86.4 93.6 43.2 82.8 M 43.2 46.8 C 5.4 39.6 5.4 1.8 43.2 10.8 M 43.2 46.8 C -0.0 52.2 -0.0 93.6 43.2 82.8\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/></svg>"},
      ],
      hard: [
        {"prompt": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"13\"><p>다음은 일정한 규칙에 따라 그림을 나열한 것입니다. □ 안에 들어갈 알맞은 그림을 그리세요.</p><svg data-r04-geometry viewBox=\"-6.0 -6.0 450.0 88.8\" style=\"width:100%;max-width:468px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"숫자와 그 대칭 모양을 붙인 그림\"><path d=\"M 49.2 27.6 C 49.2 10.8 28.8 10.8 30.0 27.6 M 30.0 27.6 C 31.2 40.8 49.2 39.6 49.2 27.6 M 49.2 27.6 L 45.6 62.4 M 8.4 27.6 C 8.4 10.8 28.8 10.8 27.6 27.6 M 27.6 27.6 C 26.4 40.8 8.4 39.6 8.4 27.6 M 8.4 27.6 L 12.0 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 105.6 38.4 C 130.8 33.6 130.8 8.4 105.6 14.4 M 105.6 38.4 C 134.4 42.0 134.4 69.6 105.6 62.4 M 105.6 38.4 C 80.4 33.6 80.4 8.4 105.6 14.4 M 105.6 38.4 C 76.8 42.0 76.8 69.6 105.6 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 182.4 14.4 L 206.4 14.4 M 206.4 14.4 L 188.4 62.4 M 182.4 14.4 L 158.4 14.4 M 158.4 14.4 L 176.4 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 277.2 13.2 C 268.8 24.0 259.2 38.4 259.2 49.2 M 259.2 49.2 C 259.2 66.0 282.0 66.0 282.0 50.4 M 282.0 50.4 C 282.0 36.0 262.8 36.0 259.2 48.0 M 241.2 13.2 C 249.6 24.0 259.2 38.4 259.2 49.2 M 259.2 49.2 C 259.2 66.0 236.4 66.0 236.4 50.4 M 236.4 50.4 C 236.4 36.0 255.6 36.0 259.2 48.0\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 336.0 14.4 L 358.8 14.4 M 336.0 14.4 L 336.0 36.0 M 336.0 36.0 C 366.0 30.0 364.8 68.4 336.0 61.2 M 336.0 14.4 L 313.2 14.4 M 336.0 14.4 L 336.0 36.0 M 336.0 36.0 C 306.0 30.0 307.2 68.4 336.0 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><polygon points=\"381.6,76.8 444.0,76.8 444.0,0.0 381.6,0.0\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round;stroke-dasharray:4 3\"/></svg></div>", "answer": "숫자 4의 모양과 선대칭 모양을 붙인 그림", "solution": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"13\"><ol><li>각 그림은 숫자 9, 8, 7, 6, 5를 차례로 쓰고, 세로 직선(대칭축)에 대하여 그 숫자를 뒤집은 모양을 반대쪽에 붙인 선대칭도형입니다.</li><li>따라서 □ 안에는 숫자 4를 대칭축 오른쪽에 쓰고, 대칭축 왼쪽에 4의 대칭 모양을 그린 그림이 들어갑니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"-6.0 -6.0 98.4 105.6\" style=\"width:100%;max-width:113px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정답 예시: 숫자 모양과 그 선대칭 모양을 붙인 그림\"><path d=\"M 65.6 10.8 L 65.6 86.4 M 65.6 10.8 L 43.2 55.8 M 43.2 55.8 L 79.2 55.8 M 20.9 10.8 L 20.9 86.4 M 20.9 10.8 L 43.2 55.8 M 43.2 55.8 L 7.2 55.8\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/></svg>"},
        {"prompt": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"14\"><p>다음은 일정한 규칙에 따라 그림을 나열한 것입니다. □ 안에 들어갈 알맞은 그림을 그리세요.</p><svg data-r04-geometry viewBox=\"-6.0 -6.0 373.2 88.8\" style=\"width:100%;max-width:391px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"숫자와 그 대칭 모양을 붙인 그림\"><path d=\"M 40.8 14.4 L 40.8 62.4 M 40.8 14.4 L 29.3 21.6 M 28.8 62.4 L 52.8 62.4 M 16.8 14.4 L 16.8 62.4 M 16.8 14.4 L 28.3 21.6 M 28.8 62.4 L 4.8 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 105.6 15.6 C 133.2 8.4 133.2 40.8 105.6 37.2 M 105.6 37.2 C 133.2 33.6 133.2 68.4 105.6 61.2 M 105.6 15.6 C 78.0 8.4 78.0 40.8 105.6 37.2 M 105.6 37.2 C 78.0 33.6 78.0 68.4 105.6 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 182.4 14.4 L 205.2 14.4 M 182.4 14.4 L 182.4 36.0 M 182.4 36.0 C 212.4 30.0 211.2 68.4 182.4 61.2 M 182.4 14.4 L 159.6 14.4 M 182.4 14.4 L 182.4 36.0 M 182.4 36.0 C 152.4 30.0 153.6 68.4 182.4 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 259.2 14.4 L 283.2 14.4 M 283.2 14.4 L 265.2 62.4 M 259.2 14.4 L 235.2 14.4 M 235.2 14.4 L 253.2 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><polygon points=\"304.8,76.8 367.2,76.8 367.2,0.0 304.8,0.0\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round;stroke-dasharray:4 3\"/></svg></div>", "answer": "숫자 9의 모양과 선대칭 모양을 붙인 그림", "solution": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"14\"><ol><li>각 그림은 숫자 1, 3, 5, 7을 차례로 쓰고, 세로 직선(대칭축)에 대하여 그 숫자를 뒤집은 모양을 반대쪽에 붙인 선대칭도형입니다.</li><li>따라서 □ 안에는 숫자 9를 대칭축 오른쪽에 쓰고, 대칭축 왼쪽에 9의 대칭 모양을 그린 그림이 들어갑니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"-6.0 -6.0 98.4 105.6\" style=\"width:100%;max-width:113px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정답 예시: 숫자 모양과 그 선대칭 모양을 붙인 그림\"><path d=\"M 73.8 30.6 C 73.8 5.4 43.2 5.4 45.0 30.6 M 45.0 30.6 C 46.8 50.4 73.8 48.6 73.8 30.6 M 73.8 30.6 L 68.4 82.8 M 12.6 30.6 C 12.6 5.4 43.2 5.4 41.4 30.6 M 41.4 30.6 C 39.6 50.4 12.6 48.6 12.6 30.6 M 12.6 30.6 L 18.0 82.8\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/></svg>"},
        {"prompt": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"15\"><p>다음은 일정한 규칙에 따라 그림을 나열한 것입니다. □ 안에 들어갈 알맞은 그림을 그리세요.</p><svg data-r04-geometry viewBox=\"-6.0 -6.0 373.2 88.8\" style=\"width:100%;max-width:391px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"숫자와 그 대칭 모양을 붙인 그림\"><path d=\"M 49.2 27.6 C 49.2 10.8 28.8 10.8 30.0 27.6 M 30.0 27.6 C 31.2 40.8 49.2 39.6 49.2 27.6 M 49.2 27.6 L 45.6 62.4 M 8.4 27.6 C 8.4 10.8 28.8 10.8 27.6 27.6 M 27.6 27.6 C 26.4 40.8 8.4 39.6 8.4 27.6 M 8.4 27.6 L 12.0 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 105.6 14.4 L 129.6 14.4 M 129.6 14.4 L 111.6 62.4 M 105.6 14.4 L 81.6 14.4 M 81.6 14.4 L 99.6 62.4\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 182.4 14.4 L 205.2 14.4 M 182.4 14.4 L 182.4 36.0 M 182.4 36.0 C 212.4 30.0 211.2 68.4 182.4 61.2 M 182.4 14.4 L 159.6 14.4 M 182.4 14.4 L 182.4 36.0 M 182.4 36.0 C 152.4 30.0 153.6 68.4 182.4 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><path d=\"M 259.2 15.6 C 286.8 8.4 286.8 40.8 259.2 37.2 M 259.2 37.2 C 286.8 33.6 286.8 68.4 259.2 61.2 M 259.2 15.6 C 231.6 8.4 231.6 40.8 259.2 37.2 M 259.2 37.2 C 231.6 33.6 231.6 68.4 259.2 61.2\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/><polygon points=\"304.8,76.8 367.2,76.8 367.2,0.0 304.8,0.0\" style=\"fill:none;stroke:#222;stroke-width:1.1px;stroke-linejoin:round;stroke-dasharray:4 3\"/></svg></div>", "answer": "숫자 1의 모양과 선대칭 모양을 붙인 그림", "solution": "<div class=\"source6-original\" data-source-item-id=\"5-2s-u3-e5-exploration\" data-pool-index=\"15\"><ol><li>각 그림은 숫자 9, 7, 5, 3을 차례로 쓰고, 세로 직선(대칭축)에 대하여 그 숫자를 뒤집은 모양을 반대쪽에 붙인 선대칭도형입니다.</li><li>따라서 □ 안에는 숫자 1을 대칭축 오른쪽에 쓰고, 대칭축 왼쪽에 1의 대칭 모양을 그린 그림이 들어갑니다.</li></ol></div>", "answerVisual": "<svg data-r04-geometry viewBox=\"-6.0 -6.0 98.4 105.6\" style=\"width:100%;max-width:113px;height:auto;display:block;margin:8px auto\" role=\"img\" aria-label=\"정답 예시: 숫자 모양과 그 선대칭 모양을 붙인 그림\"><path d=\"M 61.2 10.8 L 61.2 82.8 M 61.2 10.8 L 44.0 21.6 M 43.2 82.8 L 79.2 82.8 M 25.2 10.8 L 25.2 82.8 M 25.2 10.8 L 42.5 21.6 M 43.2 82.8 L 7.2 82.8\" style=\"fill:none;stroke:#222;stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round\"/></svg>"},
      ],
    },
    "5-2-u3-e6-example-4-original": {
      easy: [
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e6-example-4-original\" data-pool-index=\"10\"><p>그림처럼 두 거울이 18°의 각을 이루고 있습니다. 아래 거울의 ㄱ 지점에 거울과 36°를 이루며 들어온 빛이 반사되어 다시 ㄱ으로 돌아옵니다. 처음 ㄱ에서 반사한 후 다시 ㄱ으로 돌아오기까지 거울에서 총 몇 번 반사되는지 구하세요. 처음 ㄱ에서 반사한 순간과 다시 ㄱ에 도달한 순간은 세지 않습니다.</p><svg data-r04-geometry data-two-mirrors=\"problem\" data-alpha=\"18\" data-beta=\"36\" viewBox=\"0 99 430 183\" role=\"img\" aria-label=\"각도 18도인 두 거울, 아래 거울의 점 ㄱ과 36도 입사 광선\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-10-p\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,119.53 378.15,113.82 38.15,224.29\"/><path d=\"M82 230 A42 42 0 0 0 79.94 217.02\"/><path d=\"M380.00 200.94 L340 230\"/><path d=\"M340 230 L275.00 182.77\" marker-end=\"url(#arrow-r04-10-p)\"/><path d=\"M370 230 A30 30 0 0 0 364.27 212.37\" stroke-width=\"1.4\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"201.20\" text-anchor=\"end\">18°</text><text x=\"388.00\" y=\"226.00\">36°</text></g></svg></div>", "answer": "5번", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e6-example-4-original\"><ol><li>두 거울 사이에서 번갈아 반사될 때 빛이 다음 거울과 이루는 각은 반사할 때마다 18°씩 커집니다.</li><li>처음 각 36°에서 36°+18°×3=90°이므로 처음 ㄱ에서 반사한 뒤 3번째 중간 반사에서 빛이 거울에 수직으로 부딪힙니다.</li><li>수직으로 반사된 빛은 왔던 길을 되돌아갑니다. 수직 반사까지 3번, 그 뒤 ㄱ에 돌아오기 전까지 2번 더 반사하므로 답은 3+2=<b>5번</b>입니다.</li></ol><p>처음 ㄱ에서의 반사와 ㄱ에 돌아온 순간은 세지 않습니다.</p></div>", "answerVisual": "<svg data-r04-geometry data-two-mirrors=\"solution\" data-alpha=\"18\" data-beta=\"36\" viewBox=\"0 99 430 183\" role=\"img\" aria-label=\"각도 18도인 두 거울, 아래 거울의 점 ㄱ과 36도 입사 광선, 수직으로 부딪힌 뒤 되돌아가는 경로\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-10-s\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,119.53 378.15,113.82 38.15,224.29\"/><path d=\"M82 230 A42 42 0 0 0 79.94 217.02\"/><path d=\"M380.00 200.94 L340 230\"/><path d=\"M340 230 L275.00 182.77\" marker-end=\"url(#arrow-r04-10-s)\"/><path d=\"M370 230 A30 30 0 0 0 364.27 212.37\" stroke-width=\"1.4\"/><polyline points=\"340.00,230.00 247.29,162.65 225.41,230.00 207.71,175.51\" stroke=\"#444\" stroke-width=\"2.6\"/><circle cx=\"207.71\" cy=\"175.51\" r=\"5\" fill=\"#444\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"201.20\" text-anchor=\"end\">18°</text><text x=\"388.00\" y=\"226.00\">36°</text><text x=\"190\" y=\"275\" text-anchor=\"middle\" font-size=\"13\">표시한 점에서 수직 반사 후 경로를 되돌아갑니다.</text></g></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e6-example-4-original\" data-pool-index=\"11\"><p>그림처럼 두 거울이 15°의 각을 이루고 있습니다. 아래 거울의 ㄱ 지점에 거울과 30°를 이루며 들어온 빛이 반사되어 다시 ㄱ으로 돌아옵니다. 처음 ㄱ에서 반사한 후 다시 ㄱ으로 돌아오기까지 거울에서 총 몇 번 반사되는지 구하세요. 처음 ㄱ에서 반사한 순간과 다시 ㄱ에 도달한 순간은 세지 않습니다.</p><svg data-r04-geometry data-two-mirrors=\"problem\" data-alpha=\"15\" data-beta=\"30\" viewBox=\"0 119 430 163\" role=\"img\" aria-label=\"각도 15도인 두 거울, 아래 거울의 점 ㄱ과 30도 입사 광선\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-11-p\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,138.90 378.45,133.10 38.45,224.20\"/><path d=\"M82 230 A42 42 0 0 0 80.57 219.13\"/><path d=\"M380.00 206.91 L340 230\"/><path d=\"M340 230 L275.00 192.47\" marker-end=\"url(#arrow-r04-11-p)\"/><path d=\"M370 230 A30 30 0 0 0 365.98 215.00\" stroke-width=\"1.4\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"204.71\" text-anchor=\"end\">15°</text><text x=\"388.00\" y=\"226.00\">30°</text></g></svg></div>", "answer": "7번", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e6-example-4-original\"><ol><li>두 거울 사이에서 번갈아 반사될 때 빛이 다음 거울과 이루는 각은 반사할 때마다 15°씩 커집니다.</li><li>처음 각 30°에서 30°+15°×4=90°이므로 처음 ㄱ에서 반사한 뒤 4번째 중간 반사에서 빛이 거울에 수직으로 부딪힙니다.</li><li>수직으로 반사된 빛은 왔던 길을 되돌아갑니다. 수직 반사까지 4번, 그 뒤 ㄱ에 돌아오기 전까지 3번 더 반사하므로 답은 4+3=<b>7번</b>입니다.</li></ol><p>처음 ㄱ에서의 반사와 ㄱ에 돌아온 순간은 세지 않습니다.</p></div>", "answerVisual": "<svg data-r04-geometry data-two-mirrors=\"solution\" data-alpha=\"15\" data-beta=\"30\" viewBox=\"0 119 430 163\" role=\"img\" aria-label=\"각도 15도인 두 거울, 아래 거울의 점 ㄱ과 30도 입사 광선, 수직으로 부딪힌 뒤 되돌아가는 경로\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-11-s\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,138.90 378.45,133.10 38.45,224.20\"/><path d=\"M82 230 A42 42 0 0 0 80.57 219.13\"/><path d=\"M380.00 206.91 L340 230\"/><path d=\"M340 230 L275.00 192.47\" marker-end=\"url(#arrow-r04-11-s)\"/><path d=\"M370 230 A30 30 0 0 0 365.98 215.00\" stroke-width=\"1.4\"/><polyline points=\"340.00,230.00 244.90,175.10 213.21,230.00 190.00,189.81 190.00,230.00\" stroke=\"#444\" stroke-width=\"2.6\"/><circle cx=\"190.00\" cy=\"230.00\" r=\"5\" fill=\"#444\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"204.71\" text-anchor=\"end\">15°</text><text x=\"388.00\" y=\"226.00\">30°</text><text x=\"190\" y=\"275\" text-anchor=\"middle\" font-size=\"13\">표시한 점에서 수직 반사 후 경로를 되돌아갑니다.</text></g></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e6-example-4-original\" data-pool-index=\"12\"><p>그림처럼 두 거울이 10°의 각을 이루고 있습니다. 아래 거울의 ㄱ 지점에 거울과 40°를 이루며 들어온 빛이 반사되어 다시 ㄱ으로 돌아옵니다. 처음 ㄱ에서 반사한 후 다시 ㄱ으로 돌아오기까지 거울에서 총 몇 번 반사되는지 구하세요. 처음 ㄱ에서 반사한 순간과 다시 ㄱ에 도달한 순간은 세지 않습니다.</p><svg data-r04-geometry data-two-mirrors=\"problem\" data-alpha=\"10\" data-beta=\"40\" viewBox=\"0 150 430 132\" role=\"img\" aria-label=\"각도 10도인 두 거울, 아래 거울의 점 ㄱ과 40도 입사 광선\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-12-p\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,170.05 378.96,164.14 38.96,224.09\"/><path d=\"M82 230 A42 42 0 0 0 81.36 222.71\"/><path d=\"M380.00 196.44 L340 230\"/><path d=\"M340 230 L275.00 175.46\" marker-end=\"url(#arrow-r04-12-p)\"/><path d=\"M370 230 A30 30 0 0 0 362.98 210.72\" stroke-width=\"1.4\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"210.33\" text-anchor=\"end\">10°</text><text x=\"388.00\" y=\"226.00\">40°</text></g></svg></div>", "answer": "9번", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e6-example-4-original\"><ol><li>두 거울 사이에서 번갈아 반사될 때 빛이 다음 거울과 이루는 각은 반사할 때마다 10°씩 커집니다.</li><li>처음 각 40°에서 40°+10°×5=90°이므로 처음 ㄱ에서 반사한 뒤 5번째 중간 반사에서 빛이 거울에 수직으로 부딪힙니다.</li><li>수직으로 반사된 빛은 왔던 길을 되돌아갑니다. 수직 반사까지 5번, 그 뒤 ㄱ에 돌아오기 전까지 4번 더 반사하므로 답은 5+4=<b>9번</b>입니다.</li></ol><p>처음 ㄱ에서의 반사와 ㄱ에 돌아온 순간은 세지 않습니다.</p></div>", "answerVisual": "<svg data-r04-geometry data-two-mirrors=\"solution\" data-alpha=\"10\" data-beta=\"40\" viewBox=\"0 150 430 132\" role=\"img\" aria-label=\"각도 10도인 두 거울, 아래 거울의 점 ㄱ과 40도 입사 광선, 수직으로 부딪힌 뒤 되돌아가는 경로\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-12-s\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,170.05 378.96,164.14 38.96,224.09\"/><path d=\"M82 230 A42 42 0 0 0 81.36 222.71\"/><path d=\"M380.00 196.44 L340 230\"/><path d=\"M340 230 L275.00 175.46\" marker-end=\"url(#arrow-r04-12-s)\"/><path d=\"M370 230 A30 30 0 0 0 362.98 210.72\" stroke-width=\"1.4\"/><polyline points=\"340.00,230.00 287.91,186.29 262.67,230.00 242.09,194.37 235.81,230.00 229.91,196.51\" stroke=\"#444\" stroke-width=\"2.6\"/><circle cx=\"229.91\" cy=\"196.51\" r=\"5\" fill=\"#444\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"210.33\" text-anchor=\"end\">10°</text><text x=\"388.00\" y=\"226.00\">40°</text><text x=\"190\" y=\"275\" text-anchor=\"middle\" font-size=\"13\">표시한 점에서 수직 반사 후 경로를 되돌아갑니다.</text></g></svg>"},
      ],
      hard: [
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e6-example-4-original\" data-pool-index=\"13\"><p>그림처럼 두 거울이 6°의 각을 이루고 있습니다. 아래 거울의 ㄱ 지점에 거울과 18°를 이루며 들어온 빛이 반사되어 다시 ㄱ으로 돌아옵니다. 처음 ㄱ에서 반사한 후 다시 ㄱ으로 돌아오기까지 거울에서 총 몇 번 반사되는지 구하세요. 처음 ㄱ에서 반사한 순간과 다시 ㄱ에 도달한 순간은 세지 않습니다.</p><svg data-r04-geometry data-two-mirrors=\"problem\" data-alpha=\"6\" data-beta=\"18\" viewBox=\"0 174 430 108\" role=\"img\" aria-label=\"각도 6도인 두 거울, 아래 거울의 점 ㄱ과 18도 입사 광선\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-13-p\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,194.26 379.37,188.30 39.37,224.03\"/><path d=\"M82 230 A42 42 0 0 0 81.77 225.61\"/><path d=\"M380.00 217.00 L340 230\"/><path d=\"M340 230 L275.00 208.88\" marker-end=\"url(#arrow-r04-13-p)\"/><path d=\"M370 230 A30 30 0 0 0 368.53 220.73\" stroke-width=\"1.4\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"214.66\" text-anchor=\"end\">6°</text><text x=\"388.00\" y=\"226.00\">18°</text></g></svg></div>", "answer": "23번", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e6-example-4-original\"><ol><li>두 거울 사이에서 번갈아 반사될 때 빛이 다음 거울과 이루는 각은 반사할 때마다 6°씩 커집니다.</li><li>처음 각 18°에서 18°+6°×12=90°이므로 처음 ㄱ에서 반사한 뒤 12번째 중간 반사에서 빛이 거울에 수직으로 부딪힙니다.</li><li>수직으로 반사된 빛은 왔던 길을 되돌아갑니다. 수직 반사까지 12번, 그 뒤 ㄱ에 돌아오기 전까지 11번 더 반사하므로 답은 12+11=<b>23번</b>입니다.</li></ol><p>처음 ㄱ에서의 반사와 ㄱ에 돌아온 순간은 세지 않습니다.</p></div>", "answerVisual": "<svg data-r04-geometry data-two-mirrors=\"solution\" data-alpha=\"6\" data-beta=\"18\" viewBox=\"0 174 430 108\" role=\"img\" aria-label=\"각도 6도인 두 거울, 아래 거울의 점 ㄱ과 18도 입사 광선, 수직으로 부딪힌 뒤 되돌아가는 경로\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-13-s\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,194.26 379.37,188.30 39.37,224.03\"/><path d=\"M82 230 A42 42 0 0 0 81.77 225.61\"/><path d=\"M380.00 217.00 L340 230\"/><path d=\"M340 230 L275.00 208.88\" marker-end=\"url(#arrow-r04-13-s)\"/><path d=\"M370 230 A30 30 0 0 0 368.53 220.73\" stroke-width=\"1.4\"/><polyline points=\"340.00,230.00 266.68,206.18 225.41,230.00 196.86,213.51 178.55,230.00 164.06,216.96 154.59,230.00 146.46,218.81 141.48,230.00 136.94,219.81 134.78,230.00 132.71,220.26 132.71,230.00\" stroke=\"#444\" stroke-width=\"2.6\"/><circle cx=\"132.71\" cy=\"230.00\" r=\"5\" fill=\"#444\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"214.66\" text-anchor=\"end\">6°</text><text x=\"388.00\" y=\"226.00\">18°</text><text x=\"190\" y=\"275\" text-anchor=\"middle\" font-size=\"13\">표시한 점에서 수직 반사 후 경로를 되돌아갑니다.</text></g></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e6-example-4-original\" data-pool-index=\"14\"><p>그림처럼 두 거울이 5°의 각을 이루고 있습니다. 아래 거울의 ㄱ 지점에 거울과 10°를 이루며 들어온 빛이 반사되어 다시 ㄱ으로 돌아옵니다. 처음 ㄱ에서 반사한 후 다시 ㄱ으로 돌아오기까지 거울에서 총 몇 번 반사되는지 구하세요. 처음 ㄱ에서 반사한 순간과 다시 ㄱ에 도달한 순간은 세지 않습니다.</p><svg data-r04-geometry data-two-mirrors=\"problem\" data-alpha=\"5\" data-beta=\"10\" viewBox=\"0 180 430 102\" role=\"img\" aria-label=\"각도 5도인 두 거울, 아래 거울의 점 ㄱ과 10도 입사 광선\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-14-p\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,200.25 379.48,194.28 39.48,224.02\"/><path d=\"M82 230 A42 42 0 0 0 81.84 226.34\"/><path d=\"M380.00 222.95 L340 230\"/><path d=\"M340 230 L275.00 218.54\" marker-end=\"url(#arrow-r04-14-p)\"/><path d=\"M370 230 A30 30 0 0 0 369.54 224.79\" stroke-width=\"1.4\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"215.73\" text-anchor=\"end\">5°</text><text x=\"388.00\" y=\"226.00\">10°</text></g></svg></div>", "answer": "31번", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e6-example-4-original\"><ol><li>두 거울 사이에서 번갈아 반사될 때 빛이 다음 거울과 이루는 각은 반사할 때마다 5°씩 커집니다.</li><li>처음 각 10°에서 10°+5°×16=90°이므로 처음 ㄱ에서 반사한 뒤 16번째 중간 반사에서 빛이 거울에 수직으로 부딪힙니다.</li><li>수직으로 반사된 빛은 왔던 길을 되돌아갑니다. 수직 반사까지 16번, 그 뒤 ㄱ에 돌아오기 전까지 15번 더 반사하므로 답은 16+15=<b>31번</b>입니다.</li></ol><p>처음 ㄱ에서의 반사와 ㄱ에 돌아온 순간은 세지 않습니다.</p></div>", "answerVisual": "<svg data-r04-geometry data-two-mirrors=\"solution\" data-alpha=\"5\" data-beta=\"10\" viewBox=\"0 180 430 102\" role=\"img\" aria-label=\"각도 5도인 두 거울, 아래 거울의 점 ㄱ과 10도 입사 광선, 수직으로 부딪힌 뒤 되돌아가는 경로\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-14-s\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,200.25 379.48,194.28 39.48,224.02\"/><path d=\"M82 230 A42 42 0 0 0 81.84 226.34\"/><path d=\"M380.00 222.95 L340 230\"/><path d=\"M340 230 L275.00 218.54\" marker-end=\"url(#arrow-r04-14-s)\"/><path d=\"M370 230 A30 30 0 0 0 369.54 224.79\" stroke-width=\"1.4\"/><polyline points=\"340.00,230.00 240.51,212.46 192.31,230.00 162.80,219.26 144.19,230.00 130.48,222.08 121.04,230.00 113.39,223.58 108.00,230.00 103.35,224.46 100.15,230.00 97.26,224.99 95.44,230.00 93.73,225.30 92.90,230.00 92.09,225.44 92.09,230.00\" stroke=\"#444\" stroke-width=\"2.6\"/><circle cx=\"92.09\" cy=\"230.00\" r=\"5\" fill=\"#444\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"215.73\" text-anchor=\"end\">5°</text><text x=\"388.00\" y=\"226.00\">10°</text><text x=\"190\" y=\"275\" text-anchor=\"middle\" font-size=\"13\">표시한 점에서 수직 반사 후 경로를 되돌아갑니다.</text></g></svg>"},
        {"prompt": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-item-id=\"5-2-u3-e6-example-4-original\" data-pool-index=\"15\"><p>그림처럼 두 거울이 4°의 각을 이루고 있습니다. 아래 거울의 ㄱ 지점에 거울과 14°를 이루며 들어온 빛이 반사되어 다시 ㄱ으로 돌아옵니다. 처음 ㄱ에서 반사한 후 다시 ㄱ으로 돌아오기까지 거울에서 총 몇 번 반사되는지 구하세요. 처음 ㄱ에서 반사한 순간과 다시 ㄱ에 도달한 순간은 세지 않습니다.</p><svg data-r04-geometry data-two-mirrors=\"problem\" data-alpha=\"4\" data-beta=\"14\" viewBox=\"0 186 430 96\" role=\"img\" aria-label=\"각도 4도인 두 거울, 아래 거울의 점 ㄱ과 14도 입사 광선\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-15-p\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,206.22 379.58,200.24 39.58,224.01\"/><path d=\"M82 230 A42 42 0 0 0 81.90 227.07\"/><path d=\"M380.00 220.03 L340 230\"/><path d=\"M340 230 L275.00 213.79\" marker-end=\"url(#arrow-r04-15-p)\"/><path d=\"M370 230 A30 30 0 0 0 369.11 222.74\" stroke-width=\"1.4\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"216.79\" text-anchor=\"end\">4°</text><text x=\"388.00\" y=\"226.00\">14°</text></g></svg></div>", "answer": "37번", "solution": "<div style=\"font-family: &quot;Noto Serif KR&quot;, serif\" data-source-answer=\"5-2-u3-e6-example-4-original\"><ol><li>두 거울 사이에서 번갈아 반사될 때 빛이 다음 거울과 이루는 각은 반사할 때마다 4°씩 커집니다.</li><li>처음 각 14°에서 14°+4°×19=90°이므로 처음 ㄱ에서 반사한 뒤 19번째 중간 반사에서 빛이 거울에 수직으로 부딪힙니다.</li><li>수직으로 반사된 빛은 왔던 길을 되돌아갑니다. 수직 반사까지 19번, 그 뒤 ㄱ에 돌아오기 전까지 18번 더 반사하므로 답은 19+18=<b>37번</b>입니다.</li></ol><p>처음 ㄱ에서의 반사와 ㄱ에 돌아온 순간은 세지 않습니다.</p></div>", "answerVisual": "<svg data-r04-geometry data-two-mirrors=\"solution\" data-alpha=\"4\" data-beta=\"14\" viewBox=\"0 186 430 96\" role=\"img\" aria-label=\"각도 4도인 두 거울, 아래 거울의 점 ㄱ과 14도 입사 광선, 수직으로 부딪힌 뒤 되돌아가는 경로\" style=\"display:block;width:min(100%,460px);height:auto;margin:8px auto\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arrow-r04-15-s\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#222\"/></marker></defs><g fill=\"none\" stroke=\"#222\" stroke-width=\"2\"><polygon stroke-width=\"1.6\" points=\"40,230 380,230 380,236 40,236\"/><polygon stroke-width=\"1.6\" points=\"40,230 380,206.22 379.58,200.24 39.58,224.01\"/><path d=\"M82 230 A42 42 0 0 0 81.90 227.07\"/><path d=\"M380.00 220.03 L340 230\"/><path d=\"M340 230 L275.00 213.79\" marker-end=\"url(#arrow-r04-15-s)\"/><path d=\"M370 230 A30 30 0 0 0 369.11 222.74\" stroke-width=\"1.4\"/><polyline points=\"340.00,230.00 274.29,213.62 233.74,230.00 205.16,218.45 185.15,230.00 169.47,220.95 157.88,230.00 148.20,222.43 140.89,230.00 134.51,223.39 129.71,230.00 125.37,224.03 122.20,230.00 119.25,224.46 117.23,230.00 115.32,224.73 114.20,230.00 113.11,224.89 112.75,230.00 112.40,224.94\" stroke=\"#444\" stroke-width=\"2.6\"/><circle cx=\"112.40\" cy=\"224.94\" r=\"5\" fill=\"#444\"/></g><g fill=\"#222\" font-family=\"inherit\" font-size=\"19\"><circle cx=\"340\" cy=\"230\" r=\"3\"/><text x=\"335\" y=\"253\">ㄱ</text><text x=\"100.00\" y=\"216.79\" text-anchor=\"end\">4°</text><text x=\"388.00\" y=\"226.00\">14°</text><text x=\"190\" y=\"275\" text-anchor=\"middle\" font-size=\"13\">표시한 점에서 수직 반사 후 경로를 되돌아갑니다.</text></g></svg>"},
      ],
    },
  });
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// Independently checked difficulty variants for angle, symmetry and solid geometry types.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const p = text => `<p>${text}</p>`;
  const steps = (...items) => `<ol>${items.map(text => `<li>${text}</li>`).join("")}</ol>`;
  const round = value => Number(value.toFixed(3));
  const point = ([x, y]) => `${round(x)},${round(y)}`;
  const line = (a, b, more = "") => `<path d="M${point(a)}L${point(b)}" ${more}/>`;
  const path = (points, more = "") => `<path d="M${points.map(point).join("L")}" ${more}/>`;
  const polygon = (points, more = "") => `<polygon points="${points.map(point).join(" ")}" ${more}/>`;
  const label = ([x, y], value, size = 11) => `<text x="${round(x)}" y="${round(y)}" fill="#222" stroke="none" font-size="${size}" text-anchor="middle" dominant-baseline="central">${value}</text>`;
  const circle = ([x, y], radius, more = "") => `<circle cx="${round(x)}" cy="${round(y)}" r="${radius}" ${more}/>`;
  const rect = (x, y, w, h, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${more}/>`;
  const svg = (w, h, title, body, width = w) => `<svg data-r07-diagram="true" viewBox="0 0 ${w} ${h}" style="display:block;width:100%;max-width:${width}px;height:auto;margin:5px auto" role="img" aria-label="${title}"><g fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const arrow = (a, b) => {
    const [dx, dy] = b.map((n, i) => n - a[i]);
    const length = Math.hypot(dx, dy);
    const [u, v] = [dx / length, dy / length];
    return line(a, b) + path([[b[0] - 5 * u + 3 * v, b[1] - 5 * v - 3 * u], b, [b[0] - 5 * u - 3 * v, b[1] - 5 * v + 3 * u]]);
  };
  const item = (text, figure, answer, solution, answerVisual = "") => ({
    prompt: `<div data-four-up-balanced>${p(text)}${figure}</div>`, answer, solution, ...(answerVisual ? { answerVisual } : {})
  });
  const add = (id, factory, easy, hard) => {
    pools[id] = { easy: easy.map(factory), hard: hard.map(factory) };
  };

  function ray([x, y], angle, length) {
    const radians = angle * Math.PI / 180;
    return [x + length * Math.cos(radians), y - length * Math.sin(radians)];
  }

  function angleArc(center, a, b, radius, text, labelDistance) {
    const start = ray(center, a, radius);
    const end = ray(center, b, radius);
    return `<path d="M${point(start)}A${radius},${radius} 0 0 0 ${point(end)}" stroke-width=".7"/>`
      + label(ray(center, (a + b) / 2, labelDistance), text);
  }

  function setSquares({ leg, atIntersection }) {
    const B = [127, 143];
    const A = ray(B, 90, 100);
    const D = ray(B, 0, 100 * Math.sqrt(3));
    const R = ray(B, leg, 125);
    const L = ray(B, leg + 90, 125);
    const radians = leg * Math.PI / 180;
    const intersection = ray(B, leg, 100 / (Math.sin(radians) + Math.cos(radians) / Math.sqrt(3)));
    const given = atIntersection ? 150 - leg : 90 + leg;
    const answer = 90 - leg;
    const diagram = polygon([B, A, D], 'fill="#f1f1f1"')
      + polygon([B, R, L], 'fill="#bdbdbd" fill-opacity=".24"')
      + line(A, D) + path([ray(B, 0, 7), [B[0] + 7, B[1] - 7], ray(B, 90, 7)], 'stroke-width=".7"')
      + (atIntersection
        ? angleArc(intersection, leg + 180, 330, 15, `${given}°`, 28)
        : angleArc(B, 0, leg + 90, 48, `${given}°`, 62))
      + angleArc(B, leg, 90, 29, "㉠", 44);
    const solution = atIntersection
      ? steps("오른쪽 꼭짓점의 30°와 두 삼각자가 만나는 곳의 주어진 각을 써서, 직각을 두 부분으로 나눈 각 중 바닥 쪽 각을 구합니다.",
        `바닥 쪽 각은 180°−30°−${given}°=${leg}°입니다.`, `㉠은 90°−${leg}°=${answer}°입니다.`)
      : steps("왼쪽 위와 오른쪽 위로 향하는 두 변은 45° 삼각자의 직각을 이룹니다.",
        `주어진 ${given}°에서 그 직각을 빼면, 바닥과 오른쪽 위로 향하는 변 사이의 각은 ${given}°−90°=${leg}°입니다.`,
        `㉠은 90°−${leg}°=${answer}°입니다.`);
    const description = atIntersection
      ? `겹친 삼각자. 오른쪽 빗변의 교점에 ${given}°, 아래 공통 꼭짓점에 ㉠이 표시되어 있습니다.`
      : `겹친 삼각자. 아래 공통 꼭짓점에 ${given}°와 ㉠이 표시되어 있습니다.`;
    return item("두 삼각자를 그림과 같이 겹쳤습니다. 두 삼각자의 각은 각각 30°, 60°, 90°와 45°, 45°, 90°입니다. 각 ㉠의 크기를 구하세요.",
      svg(318, 159, description, diagram, 258), `${answer}°`, solution);
  }

  add("4-1-u2-t5-2", setSquares,
    [49, 63, 68].map(leg => ({ leg })),
    [39, 48, 56].map(leg => ({ leg, atIntersection: true })));

  function obtuseCount(count) {
    const A = [52, 114], B = [255, 114], C = [230, 24], D = [27, 24];
    const t = (C[0] - D[0]) * (B[0] - C[0]) / ((B[0] - C[0]) ** 2 + (B[1] - C[1]) ** 2);
    const P = [D[0] + t * (A[0] - D[0]), D[1] + t * (A[1] - D[1])];
    const toRight = ray(C, -Math.atan2(B[1] - C[1], B[0] - C[0]) * 180 / Math.PI, 9);
    const toLeft = P.map((coordinate, index) => C[index] + (coordinate - C[index]) * 9 / Math.hypot(P[0] - C[0], P[1] - C[1]));
    const rightMarker = path([toRight, toRight.map((coordinate, index) => coordinate + toLeft[index] - C[index]), toLeft], 'stroke-width=".7"');
    const feet = Array.from({ length: count }, (_, i) => [A[0] + (i + 1) * 156 / (count + 1), A[1]]);
    const diagram = polygon([A, B, C, D]) + line(C, P) + line(C, A)
      + feet.map(foot => line(C, foot)).join("") + rightMarker + label([A[0], 128], "ㄱ");
    const solution = steps(
      "ㄱ과 오른쪽 위 꼭짓점의 평행사변형 안쪽 각은 둔각입니다. 예각이 가장 많으려면 그 두 곳에서는 이 두 각과 표시된 직각을 빼고 나머지 각을 모두 예각으로 만들 수 있어야 합니다.",
      "왼쪽 변과 오른쪽 변은 평행하므로, 두 변을 가로지르는 선분은 왼쪽 변과도 직각을 이룹니다. 왼쪽 변 중간에 둔각은 생기지 않습니다.",
      count ? `아랫변 중간의 ${count}곳에서는 한 선분이 평각을 나눕니다. 한쪽을 예각으로 만들면 다른 쪽이 둔각이므로, 그곳마다 둔각 한 개씩이 생깁니다.` : "아랫변 중간에는 각을 더 만드는 선분이 없습니다.",
      `따라서 둔각은 2+${count}=${count + 2}(개)입니다.`);
    return item("평행사변형 안에 그림과 같이 선분을 그었습니다. 각 ㄱ은 둔각입니다. 예각의 개수가 가장 많을 때, 둔각은 몇 개인가요?",
      svg(274, 144, "오른쪽 위 꼭짓점에서 왼쪽 변과 아랫변으로 선분이 뻗은 평행사변형", diagram),
      `${count + 2}개`, solution);
  }

  add("4-1s-u2-t3", obtuseCount, [0, 1, 3], [4, 5, 6]);

  // Draw the exact letter shapes so that the reflection does not depend on a font.
  const consonants = {
    ㄱ: "M5 5H23V23", ㄴ: "M5 5V23H23", ㄷ: "M23 5H5V23H23",
    ㄹ: "M5 5H23V14H5V23H23", ㅁ: "M5 5H23V23H5Z",
    ㅂ: "M5 5V23H23V5M5 13H23", ㅅ: "M4 23L14 6L24 23",
    ㅇ: "M14 5a9 9 0 1 0 0 18a9 9 0 1 0 0-18",
    ㅈ: "M5 6H23M4 23L14 6L24 23", ㅊ: "M10 4H18M5 9H23M4 23L14 9L24 23",
    ㅋ: "M5 5H23V23M5 13H23", ㅌ: "M23 5H5V23H23M5 14H20",
    ㅍ: "M5 6H23M5 22H23M9 6V22M19 6V22",
    ㅎ: "M10 4H18M5 9H23M14 13a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"
  };
  const symmetric = new Set("ㅁㅂㅅㅇㅈㅊㅍㅎ");

  function letterReflection(value) {
    const marks = Array.from(value);
    const matching = marks.filter(mark => symmetric.has(mark));
    const diagram = answer => marks.map((mark, i) => {
      const x = 10 + 34 * (i % 7), y = 8 + 35 * Math.floor(i / 7);
      return `<g transform="translate(${x} ${y})">${answer && symmetric.has(mark)
        ? line([14, 0], [14, 29], 'stroke="#888" stroke-dasharray="2 2" stroke-width=".7"')
        : ""}<path d="${consonants[mark]}" stroke-width="1.6"/></g>`;
    }).join("");
    const height = marks.length > 7 ? 75 : 43;
    return item("그림의 자음자를 왼쪽으로 뒤집었을 때, 처음 모양과 같은 것은 모두 몇 개인가요?",
      svg(259, height, `그림에 주어진 자음자 ${marks.join(", ")}`, diagram(false)),
      `${matching.length}개`, steps("글자의 가운데를 지나는 세로선을 기준으로 왼쪽과 오른쪽이 꼭 겹치는 자음자를 찾습니다.",
        `${matching.join(", ")}이므로 모두 ${matching.length}개입니다.`),
      svg(259, height, `세로 대칭인 글자 ${matching.join(", ")}에 대칭축을 표시한 정답 그림`, diagram(true)));
  }

  add("4-1s-u4-t38", letterReflection,
    ["ㄱㄴㅂㄹㅇㅋ", "ㄷㅁㅅㅋㅌㅎ", "ㄱㅇㅈㄹㅍㅊ"],
    ["ㄱㅂㄴㄷㅁㅅㅈㄹㅋㅎ", "ㅈㄴㅂㅁㅌㅇㅊㄹㅅㅋ", "ㅍㄴㅂㄷㅁㄱㅅㅈㅋㅊㅎ"]);
  const circled = "①②③④⑤⑥⑦⑧";
  const digitSegments = {
    0: "abcdef", 1: "hi", 2: "abged", 3: "abgcd", 4: "fgbc",
    5: "afgcd", 6: "afgecd", 7: "abc", 8: "abcdefg", 9: "abfgcd"
  };
  const segmentEnds = {
    a: [[3, 2], [17, 2]], b: [[19, 4], [19, 14]], c: [[19, 18], [19, 28]],
    d: [[3, 30], [17, 30]], e: [[1, 18], [1, 28]], f: [[1, 4], [1, 14]],
    g: [[3, 16], [17, 16]], h: [[10, 2], [10, 14]], i: [[10, 18], [10, 30]]
  };
  const digits = value => Array.from(digitSegments[value], id => line(...segmentEnds[id])).join("");

  function pathReflection({ route, digit }) {
    let x = 0, y = 0, vertical = 1, horizontal = 1;
    const states = [[x, y, vertical, horizontal]];
    for (const direction of route) {
      if (direction === "R") { x++; vertical *= -1; }
      else { y++; horizontal *= -1; }
      states.push([x, y, vertical, horizontal]);
    }
    const originals = states.flatMap(([, , a, b], i) => i && a === 1 && b === 1 ? [circled[i - 1]] : []);
    const diagram = show => states.map(([column, row, a, b], i) => {
      const sx = 9 + 39 * column, sy = 9 + 38 * row;
      const connector = i ? (() => {
        const [lastX, lastY] = states[i - 1];
        return lastX < column
          ? arrow([sx - 13, sy + 13], [sx - 1, sy + 13])
          : arrow([sx + 13, sy - 12], [sx + 13, sy - 1]);
      })() : "";
      return rect(sx, sy, 27, 27, show && originals.includes(circled[i - 1]) ? 'fill="#ddd"' : 'fill="#fff"')
        + `<g transform="translate(${sx + 13.5} ${sy + 14}) scale(${a * .49} ${b * .49}) translate(-10 -16)" stroke-width="2.7">${digits(digit)}</g>`
        + (i ? label([sx + 28, sy + 31], circled[i - 1], 10) : label([sx + 13, sy - 4], "출발", 8))
        + connector;
    }).join("");
    const w = 50 + 39 * x, h = 49 + 38 * y;
    return item(`출발 칸에 수 ${digit}를 써 놓았습니다. 화살표를 따라 옆 칸으로 한 칸씩 선대칭 이동했습니다. 출발 칸의 수와 모양 및 방향이 같은 칸을 모두 찾으세요.`,
      svg(w, h, "화살표 순서대로 선대칭 이동한 수 카드", diagram(false), 247),
      originals.join(", "), steps("오른쪽으로 한 칸 갈 때는 좌우가, 아래로 한 칸 갈 때는 위아래가 한 번씩 뒤집힙니다.",
        "한 방향으로 두 번 뒤집으면 그 방향은 처음과 같아집니다. 좌우 뒤집기와 위아래 뒤집기가 모두 짝수 번인 칸을 찾습니다.",
        `그림에서 처음과 같은 칸은 ${originals.join(", ")}입니다.`),
      svg(w, h, "처음 수와 방향이 같은 칸을 음영으로 표시한 정답 그림", diagram(true), 247));
  }
  add("5-2s-u3-t51", pathReflection,
    [{ route: "RRDR", digit: 4 }, { route: "RDRD", digit: 7 }, { route: "RRRRD", digit: 4 }],
    [{ route: "RRDDRDRD", digit: 4 }, { route: "DDRRRRDD", digit: 7 }, { route: "RDRRDRRD", digit: 7 }]);

  function twiceFoldedPaper() {
    return rect(3, 4, 38, 38, 'fill="#eee"') + line([22, 4], [22, 42], 'stroke="#666" stroke-dasharray="2 2"')
      + arrow([46, 23], [60, 23]) + rect(65, 4, 20, 38, 'fill="#eee"')
      + line([65, 23], [85, 23], 'stroke="#666" stroke-dasharray="2 2"') + arrow([90, 23], [104, 23]);
  }

  function fraction(n, d) {
    return `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  }

  function paperCut({ size, width, height, cut }) {
    const x = 116, y = 7, scale = 42 / size;
    const region = cut
      ? [[0, size], [width, size], [width, size - cut], [0, size - height]]
      : [[0, size], [width, size], [0, size - height]];
    const grid = Array.from({ length: size - 1 }, (_, i) => {
      const s = (i + 1) * scale;
      return line([x + s, y], [x + s, y + 42], 'stroke="#999" stroke-width=".5"')
        + line([x, y + s], [x + 42, y + s], 'stroke="#999" stroke-width=".5"');
    }).join("");
    const diagram = twiceFoldedPaper() + rect(x, y, 42, 42, 'fill="#eee"') + grid
      + polygon(region.map(([a, b]) => [x + a * scale, y + b * scale]), 'fill="#999" fill-opacity=".55"')
      + line([x, y], [x + 42, y], 'stroke-dasharray="2 2"')
      + line([x, y], [x, y + 42], 'stroke-dasharray="2 2"');
    const denominator = 2 * size * size;
    const cutArea = width * (height + (cut || 0));
    let n = denominator - cutArea, d = denominator;
    for (let factor = Math.min(n, d); factor > 1; factor--) {
      if (n % factor === 0 && d % factor === 0) { n /= factor; d /= factor; break; }
    }
    const outline = rect(12, 8, 80, 80, 'fill="#bdbdbd" stroke="none"');
    const holes = [1, -1].flatMap(horizontal => [1, -1].map(vertical =>
      polygon(region.map(([a, b]) => [52 + horizontal * a * 40 / size, 48 + vertical * b * 40 / size]),
        'fill="#fff" stroke="none"'))).join("");
    return item("정사각형 종이를 반으로 접고 다시 반으로 접은 뒤, 색칠한 부분을 잘라 냈습니다. 종이를 펼쳤을 때 남은 모양을 그리고, 남은 넓이가 처음 넓이의 몇 분의 몇인지 구하세요. 마지막 그림의 점선 두 변은 접힌 선입니다.",
      svg(166, 54, "정사각형 종이를 두 번 반으로 접고 모눈에서 색칠한 부분을 잘라 내는 과정", diagram),
      `${n}/${d} (모양은 정답 그림)`, steps(
        "마지막 종이는 네 겹입니다. 점선으로 표시된 접힌 선을 기준으로 자른 부분을 두 번 대칭 이동하면, 펼친 모양을 그릴 수 있습니다.",
        cut ? `색칠한 부분은 높이 ${height}칸, ${cut}칸인 두 변이 평행하고 그 사이 거리가 ${width}칸인 사다리꼴입니다. 넓이는 (${height}+${cut})×${width}÷2=${cutArea / 2}(칸)입니다.`
          : `색칠한 삼각형의 넓이는 ${width}×${height}÷2=${cutArea / 2}(칸)입니다.`,
        `네 겹 모두 같은 비율로 잘립니다. 한 겹에서 전체 ${size * size}칸 중 ${cutArea / 2}칸을 빼면, 남은 비율은 ${fraction(n, d)}입니다.`),
      svg(104, 96, "위쪽과 아래쪽의 가장자리가 대칭으로 잘린 펼친 종이", outline + holes));
  }
  add("5-2s-u3-t59", paperCut,
    [{ size: 4, width: 2, height: 3 }, { size: 4, width: 3, height: 3 }, { size: 5, width: 4, height: 3 }],
    [{ size: 5, width: 3, height: 4, cut: 1 }, { size: 5, width: 4, height: 4, cut: 2 }, { size: 6, width: 4, height: 5, cut: 3 }]);

  const rotatedDigits = { 0: 0, 1: 1, 2: 2, 5: 5, 6: 9, 8: 8, 9: 6 };

  function numberRotation({ cards, condition = "both" }) {
    const candidates = Array.from(cards, Number).filter(digit => Object.hasOwn(rotatedDigits, digit));
    const ends = candidates.flatMap(first => candidates.filter(last => first && last && first !== last).map(last => [first, last]))
      .filter(([first, last]) => condition === "both" ||
        (condition === "upper-even" && last % 2 === 0) ||
        (condition === "both-even" && last % 2 === 0 && rotatedDigits[first] % 2 === 0) ||
        (condition === "lower-nine" && rotatedDigits[last] === 9));
    const m = candidates.length;
    const answer = ends.length * (m - 2) * (m - 3);
    const extras = {
      both: "",
      "upper-even": " 이때 위쪽 수는 짝수입니다.",
      "both-even": " 이때 위쪽과 아래쪽 수는 모두 짝수입니다.",
      "lower-nine": " 이때 아래쪽 수의 천의 자리 숫자는 9입니다."
    };
    const cardsGraphic = Array.from(cards, (digit, i) => {
      const x = 7 + 24 * i;
      return rect(x, 3, 21, 25, 'fill="#fff"')
        + `<g transform="translate(${x + 4} 5) scale(.64)" stroke-width="2">${digits(digit)}</g>`;
    }).join("");
    const blanks = Array.from({ length: 4 }, (_, i) => rect(5 + 21 * i, 3, 21, 20)).join("")
      + circle([47, 23], 1.6, 'fill="#222"') + label([47, 30], "ㅇ", 9);
    let explanation = "두 수가 모두 네 자리 수이려면 위쪽 수의 맨 앞과 맨 뒤가 모두 0이 아니어야 합니다.";
    if (condition === "upper-even") explanation += " 위쪽 수가 짝수이려면 맨 뒤에는 0이 아닌 짝수 카드를 놓습니다.";
    if (condition === "both-even") explanation += " 위쪽 수의 맨 뒤는 짝수이고, 맨 앞은 반 바퀴 돌렸을 때 짝수여야 합니다.";
    if (condition === "lower-nine") explanation += " 아래쪽 수의 천의 자리를 9로 만들려면 위쪽 수의 맨 뒤에는 6을 놓아야 합니다.";
    const counts = candidates.filter(first => ends.some(pair => pair[0] === first))
      .map(first => [first, ends.filter(pair => pair[0] === first).length]);
    return item(`수 카드 중 4장을 골라 위쪽 칸에 한 장씩 놓습니다. 점 ㅇ을 대칭의 중심으로 하여 아래쪽을 채웠을 때, 위와 아래가 각각 네 자리 수가 되는 경우는 몇 가지인가요?${extras[condition]}`,
      svg(15 + 24 * cards.length, 32, `카드 ${Array.from(cards).join(", ")}의 모양`, cardsGraphic)
        + svg(94, 36, "네 칸의 아랫변 가운데에 대칭의 중심 ㅇ이 있습니다.", blanks),
      `${answer}가지`, steps(`반 바퀴 돌려도 숫자가 되는 카드는 ${candidates.join(", ")}입니다.`, explanation,
        `맨 앞을 각각 ${counts.map(([first]) => first).join(", ")}으로 정하면, 가능한 맨 뒤 카드 수는 차례로 ${counts.map(([, n]) => n).join(", ")}개입니다. 따라서 두 끝을 정하는 방법은 ${ends.length}가지입니다.`,
        `끝을 정한 뒤 가운데 두 칸에는 남은 카드 중 차례로 ${m - 2}장, ${m - 3}장 중 하나를 놓습니다. 모두 ${ends.length}×${m - 2}×${m - 3}=${answer}(가지)입니다.`));
  }
  add("5-2s-u3-t80", numberRotation,
    [{ cards: "0134567" }, { cards: "1234789" }, { cards: "123456789" }],
    [{ cards: "0123456789", condition: "upper-even" }, { cards: "0123456789", condition: "both-even" }, { cards: "0123456789", condition: "lower-nine" }]);

  const reflectAcross = {
    left(point) { return [50 - point[1], 50 - point[0]]; },
    right(point) { return [50 + point[1], point[0] - 50]; },
    center(point) { return [100 - point[1], 100 - point[0]]; },
    diagonal(point) { return [point[1], point[0]]; }
  };

  function unfoldHoles(hole, side) {
    const shapes = [hole];
    for (const fold of [side, "center", "diagonal"]) {
      shapes.push(...shapes.map(shape => shape.map(reflectAcross[fold])));
    }
    return shapes;
  }

  function punchedPaper({ offset, right, choice, hard }) {
    const triangleX = right ? 58 + offset : 40 - offset;
    const squareX = right ? 38 : 62;
    const triangle = [[triangleX - 4, 25], [triangleX + 4, 23], [triangleX + 1, 31]];
    const square = [[squareX - 3, 23], [squareX + 3, 23], [squareX + 3, 29], [squareX - 3, 29]];
    const triangleSet = unfoldHoles(triangle, right ? "right" : "left");
    const squareSet = unfoldHoles(square, right ? "left" : "right");
    const correct = [...triangleSet, ...squareSet];
    const distortShape = shape => {
      const center = shape.reduce((sum, [a, b]) => [sum[0] + a / shape.length, sum[1] + b / shape.length], [0, 0]);
      return shape.map(([a, b]) => [2 * center[0] - a, b]);
    };
    const exchanged = [...triangleSet.map((_, i) => {
      const [x, y] = squareSet[i].reduce(([a, b], [c, d]) => [a + c / 4, b + d / 4], [0, 0]);
      return [[x - 4, y - 2], [x + 4, y - 4], [x + 1, y + 4]];
    }), ...triangleSet.map(shape => {
      const [x, y] = shape.reduce(([a, b], [c, d]) => [a + c / 3, b + d / 3], [0, 0]);
      return [[x - 3, y - 3], [x + 3, y - 3], [x + 3, y + 3], [x - 3, y + 3]];
    })];
    const alternatives = [
      [...triangleSet.map((shape, i) => i % 2 ? distortShape(shape) : shape), ...squareSet],
      [...triangleSet, ...squareSet.map((shape, i) => i % 2 ? shape.map(([x, y]) => [x + 3, y]) : shape)],
      exchanged,
      [...triangleSet.map((shape, i) => i % 2 ? shape : distortShape(shape)), ...squareSet]
    ];
    if (!hard) {
      alternatives[1] = alternatives[1].slice(0, 12);
      alternatives[3] = alternatives[3].filter((_, i) => i !== 1 && i !== 4);
    }
    alternatives.splice(choice - 1, 0, correct);
    const fill = 'fill="#b5b5b5"';
    const punch = shape => polygon(shape, 'fill="#fff" stroke-width=".55"');
    const folded = [
      [[0, 0], [100, 0], [100, 100], [0, 100]],
      [[0, 0], [100, 0], [100, 100]],
      [[0, 0], [100, 0], [50, 50]],
      [[25, 25], [50, 0], [75, 25], [50, 50]]
    ];
    const foldGuides = [
      [[[0, 0], [100, 100]]],
      [[[100, 0], [50, 50]]],
      [[[25, 25], [50, 0]], [[50, 0], [75, 25]]],
      []
    ];
    const process = folded.map((shape, i) => {
      const marks = foldGuides[i].map(points => line(...points, 'stroke="#666" stroke-dasharray="4 3"')).join("");
      return `<g transform="translate(${9 + 62 * i} 5) scale(.49)" stroke-width="1.7">${polygon(shape, fill)}${marks}${i === 3 ? punch(triangle) + punch(square) : ""}</g>`
        + (i < 3 ? arrow([60 + i * 62, 21], [69 + i * 62, 21]) : "");
    }).join("");
    const optionBoard = (holes, n, show = false) => {
      const x = show ? 6 : 7 + (n % 3) * 78;
      const y = show ? 6 : 11 + 76 * Math.floor(n / 3);
      const scale = show ? .77 : .53;
      return `<g transform="translate(${x + 10} ${y}) scale(${scale})">${rect(0, 0, 100, 100, fill)}${holes.map(punch).join("")}</g>`
        + (show ? "" : label([x + 3, y + 4], circled[n], 10));
    };
    return item("정사각형 종이를 점선을 따라 차례로 접고, 마지막에 삼각형과 정사각형 모양의 구멍을 냈습니다. 종이를 완전히 펼쳤을 때의 그림을 고르세요.",
      svg(244, 59, "정사각형을 접어 마름모 모양을 만든 뒤 두 구멍을 낸 순서", process)
        + svg(232, 150, "펼쳤을 때 나타날 수 있는 모양의 보기 ①부터 ⑤까지", alternatives.map((holes, n) => optionBoard(holes, n)).join("")),
      circled[choice - 1], steps("종이를 접은 순서의 반대로 한 단계씩 펼칩니다. 한 번 펼칠 때마다 접힌 선을 축으로 구멍과 그 거울 모양이 생깁니다.",
        "세 번 펼치므로 삼각형과 정사각형이 각각 8개씩 생깁니다. 삼각형의 방향과 정사각형의 위치를 세 접는 선에 맞추어 확인합니다.",
        `이와 같이 배열된 그림은 ${circled[choice - 1]}입니다.`),
      svg(100, 92, "접힌 선마다 두 구멍을 대칭 이동해 펼친 정답 그림", optionBoard(correct, 0, true)));
  }
  add("5-2s-u3-t56", punchedPaper,
    [{ offset: 0, right: false, choice: 1 }, { offset: 1, right: true, choice: 2 }, { offset: 2, right: false, choice: 3 }],
    [{ offset: -3, right: true, choice: 4, hard: true }, { offset: 4, right: false, choice: 5, hard: true }, { offset: 4, right: true, choice: 2, hard: true }]);

  const vadd = (a, b) => a.map((n, i) => n + b[i]);
  const vmul = (a, factor) => a.map(n => n * factor);
  const corners = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const vertex = ([o, u, v], [a, b]) => vadd(vadd(o, vmul(u, a)), vmul(v, b));
  const coordinate = value => Array.from(value, Number);
  const vertexOrder = ["000", "100", "110", "010", "001", "101", "111", "011"];
  const vertexNames = "ㄱㄴㄷㄹㅁㅂㅅㅇ";
  const vertexName = (q, shift) => vertexNames[(vertexOrder.indexOf(q) + shift) % 8];
  const faceVertices = {
    top: ["000", "100", "110", "010"], front: ["000", "100", "101", "001"], right: ["100", "110", "111", "101"],
    back: ["010", "110", "111", "011"], left: ["000", "010", "011", "001"], bottom: ["001", "101", "111", "011"]
  };
  const insideEdge = 'stroke="#222" stroke-width="2.1"';
  const dashedEdge = 'stroke="#666" stroke-width=".65" stroke-dasharray="3 2"';

  function projection([wide, deep, high], origin = [15, 13]) {
    const ratio = 80 / (wide + deep * .52);
    const vertical = Math.min(ratio, 81 / (high + deep * .52));
    return ([x, y, z]) => [origin[0] + ratio * (x * wide + y * deep * .52),
      origin[1] + vertical * ((1 - y) * deep * .52 + z * high)];
  }

  function solidFigure(dimensions, { origin, marks = [], shift = 0, withNames = true, shaded = false } = {}) {
    const project = projection(dimensions, origin);
    const base = ["top", "front", "right"].map((name, i) =>
      polygon(faceVertices[name].map(q => project(coordinate(q))), `fill="${shaded && i === 2 ? "#9a9a9a" : ["#eee", "#fff", "#fff"][i]}"`)).join("");
    const hidden = ["001", "010", "111"].map(q => line(project(coordinate(q)), project([0, 1, 1]), dashedEdge)).join("");
    const offsets = [[-9, -4], [1, -9], [8, -7], [0, -7], [-8, 4], [1, 7], [8, 4], [-9, 2]];
    const labels = withNames ? vertexOrder.map((q, i) =>
      label(vadd(project(coordinate(q)), offsets[i]), vertexName(q, shift), 10)).join("") : "";
    const drawn = marks.map(({ a, b, face }) => line(project(a), project(b), ["top", "front", "right"].includes(face)
      ? insideEdge : 'stroke="#333" stroke-width="1.6" stroke-dasharray="4 3"')).join("");
    return base + hidden + drawn + labels;
  }

  const nets = [
    [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]],
    [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]],
    [[0, 1], [1, 1], [2, 1], [3, 1], [2, 0], [0, 2]],
    [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [2, 2]],
    [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [1, 2]],
    [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]
  ];

  const same = (a, b) => a.join() === b.join();
  const frameMoves = [
    [1, 0, (o, u, v, w) => [vadd(o, u), w, v, vmul(u, -1)]],
    [-1, 0, (o, u, v, w) => [vadd(o, w), vmul(w, -1), v, u]],
    [0, 1, (o, u, v, w) => [vadd(o, v), u, w, vmul(v, -1)]],
    [0, -1, (o, u, v, w) => [vadd(o, w), u, vmul(w, -1), v]]
  ];
  const measure = (axis, lengths) => lengths[axis.findIndex(Boolean)];

  function layoutNet(cells, dimensions) {
    const first = cells.reduce((min, q) => q[1] < min[1] || (q[1] === min[1] && q[0] < min[0]) ? q : min);
    const faces = [{ cell: first, frame: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]], x: 0, y: 0,
      width: dimensions[0], height: dimensions[1] }];
    for (const f of faces) {
      for (const [dx, dy, fold] of frameMoves) {
        const next = vadd(f.cell, [dx, dy]);
        if (!cells.some(cell => same(cell, next)) || faces.some(({ cell }) => same(cell, next))) continue;
        const frame = fold(...f.frame);
        const width = measure(frame[1], dimensions), height = measure(frame[2], dimensions);
        const x = f.x + (dx === 1 ? f.width : dx === -1 ? -width : 0);
        const y = f.y + (dy === 1 ? f.height : dy === -1 ? -height : 0);
        faces.push({ cell: next, frame, x, y, width, height });
      }
    }
    const minX = Math.min(...faces.map(f => f.x)), minY = Math.min(...faces.map(f => f.y));
    for (const face of faces) {
      face.x -= minX;
      face.y -= minY;
      face.vertices = corners.map(q => vertex(face.frame, q).join(""));
    }
    if (faces.length !== 6 || new Set(faces.map(f => f.vertices.slice().sort().join())).size !== 6) {
      throw new Error("The worksheet net must fold into six different faces");
    }
    return faces;
  }

  function flatPoint(face, point3D) {
    const [origin, u, v] = face.frame;
    const fromOrigin = point3D.map((n, i) => n - origin[i]);
    const dot = (a, b) => a.reduce((sum, n, i) => sum + n * b[i], 0);
    return [face.x + dot(fromOrigin, u) * face.width, face.y + dot(fromOrigin, v) * face.height];
  }

  const edgeKey = (a, b) => [a, b].sort().join("/");
  function netEdges(faces) {
    const groups = new Map();
    for (const f of faces) {
      for (let i = 0; i < 4; i++) {
        const a = f.vertices[i], b = f.vertices[(i + 1) % 4];
        const edge = edgeKey(a, b);
        const pair = [flatPoint(f, coordinate(a)), flatPoint(f, coordinate(b))];
        const drawn = edgeKey(...pair.map(q => q.join()));
        if (!groups.has(edge)) groups.set(edge, new Map());
        groups.get(edge).set(drawn, pair);
      }
    }
    return groups;
  }

  function labelsOnNet(faces, blankCount) {
    const taken = new Set();
    const dots = faces.flatMap((f, i) => corners.flatMap(([a, b], j) => {
      const p = [f.x + a * f.width, f.y + b * f.height];
      if (taken.has(p.join())) return [];
      taken.add(p.join());
      return [{ p, q: f.vertices[j], anchor: i === 0 }];
    }));
    const free = dots.filter(dot => !dot.anchor).sort((a, b) => a.p[1] - b.p[1] || a.p[0] - b.p[0]);
    const indexes = new Map(free.slice(0, blankCount).map(({ p }, i) => [p.join(), i + 1]));
    return [...dots.filter(dot => dot.anchor), ...free.filter(dot => indexes.has(dot.p.join()))]
      .map(dot => ({ ...dot, number: indexes.get(dot.p.join()) }));
  }

  function netLabelOffset([x, y], faces) {
    const quadrants = [[1, -1], [-1, -1], [1, 1], [-1, 1]];
    const inside = ([a, b]) => faces.some(f =>
      f.x < x + a * .1 && x + a * .1 < f.x + f.width && f.y < y + b * .1 && y + b * .1 < f.y + f.height);
    const outside = quadrants.filter(q => !inside(q));
    if (outside.length === 1) return vmul(outside[0], 8.5);
    if (outside.length === 3) return vmul(quadrants.find(inside), -8.5);
    return vmul(outside.reduce(vadd, [0, 0]), 4.25);
  }

  function netFigure(faces, { marks = [], edge, labels = [], shift, answer = false } = {}) {
    const width = Math.max(...faces.map(f => f.x + f.width)), height = Math.max(...faces.map(f => f.y + f.height));
    const scale = Math.min(126 / width, 92 / height);
    const project = ([x, y]) => [133 + x * scale, 15 + y * scale];
    const outline = faces.map((f, i) => {
      const [x, y] = project([f.x, f.y]);
      return rect(round(x), round(y), round(f.width * scale), round(f.height * scale), i ? 'fill="#fff"' : 'fill="#eee"');
    }).join("");
    const tracks = marks.map(({ face, a, b }) => {
      const expected = faceVertices[face];
      const f = faces.find(f => f.vertices.every(q => expected.includes(q)));
      return line(project(flatPoint(f, a)), project(flatPoint(f, b)), insideEdge);
    }).join("");
    const edgeMarks = edge ? [...edge.values()].map(([a, b]) => line(project(a), project(b), insideEdge)).join("") : "";
    const letters = labels.map(({ p, q, number }) => {
      const [x, y] = vadd(project(p), netLabelOffset(p, faces));
      return number && !answer
        ? rect(round(x - 5.1), round(y - 5.1), 10.2, 10.2, 'fill="#fff" stroke-width=".65"') + label([x, y], number, 7.4)
        : label([x, y], vertexName(q, shift), 10);
    }).join("");
    return outline + tracks + edgeMarks + letters;
  }

  const facePaths = [
    [["top", "000", "110"], ["right", "110", "101"], ["front", "101", "000"]],
    [["front", "001", "100"], ["right", "100", "111"], ["top", "100", "010"]],
    [["top", "100", "010"], ["left", "010", "001"], ["front", "001", "100"]]
  ];

  function diagonals(which, count) {
    return facePaths[which].slice(0, count).map(([face, a, b]) => ({ face, a: coordinate(a), b: coordinate(b) }));
  }

  function middleTracks(axis) {
    const hits = [];
    for (const [face, verts] of Object.entries(faceVertices)) {
      const points = verts.flatMap((q, i) => {
        const a = coordinate(q), b = coordinate(verts[(i + 1) % 4]);
        return a[axis] !== b[axis] ? [vmul(vadd(a, b), .5)] : [];
      });
      if (points.length === 2) hits.push({ face, a: points[0], b: points[1] });
    }
    return hits;
  }

  function netTransfer(mode, { index, which, shift, hard }) {
    const isCube = ["edge", "combined", "missing", "toSolid"].includes(mode);
    const dimensions = isCube ? [1, 1, 1] : [[5, 3, 3], [7, 4, 3], [4, 3, 6]][which];
    const faces = layoutNet(nets[index], dimensions);
    const blanks = mode === "edge" || mode === "combined" ? (hard ? 6 : 3) : 0;
    const labels = labelsOnNet(faces, blanks);
    const toSolid = mode === "toSolid";
    const count = mode === "vertices" ? hard ? 3 : 2
      : mode === "entire" || mode === "missing" ? 3 : hard ? 3 : 2;
    const marks = mode === "edge" ? [] : mode === "middle" ? middleTracks(which) : diagonals(which, count);
    const shown = mode === "missing" ? marks.slice(0, hard ? 1 : 2)
      : mode === "middle" ? marks.slice(0, hard ? 1 : 2) : [];
    const edgeEntry = mode === "edge"
      ? [...netEdges(faces)].filter(([, copies]) => copies.size === 2)[(index + which) % 7] : null;
    const vertexAnswers = labels.filter(({ number }) => number).map(({ q, number }) => `${number}번 ${vertexName(q, shift)}`);
    const edgeName = edgeEntry ? edgeEntry[0].split("/").map(q => vertexName(q, shift)).join("") : "";
    const missing = marks.filter(m => !shown.includes(m));
    const body = solidFigure(dimensions, { marks: toSolid ? [] : marks, shift })
      + netFigure(faces, { marks: toSolid ? marks : shown, labels, shift });
    const solved = toSolid
      ? solidFigure(dimensions, { marks, shift }) + netFigure(faces, { marks, labels, shift })
      : solidFigure(dimensions, { marks, shift })
        + netFigure(faces, { marks, edge: edgeEntry?.[1], labels, shift, answer: true });
    const questions = {
      edge: `정육면체의 겨냥도와 전개도입니다. 전개도의 □에 알맞은 꼭짓점 이름을 쓰고, 접었을 때 모서리 ${edgeName}이 되는 곳을 모두 표시하세요.`,
      combined: "정육면체의 겨냥도를 보고, 전개도의 □에 알맞은 꼭짓점 이름을 쓰세요. 겨냥도에 그은 선분도 전개도에 옮겨 그리세요.",
      missing: "정육면체 표면에 굵은 선분을 그었습니다. 오른쪽 전개도에 표시된 선분을 보고, 빠진 선분을 더 그리세요.",
      toSolid: "정육면체의 전개도에 굵은 선분을 그었습니다. 이 전개도를 접었을 때 겨냥도에서 선분이 나타날 자리를 그리세요.",
      entire: "직육면체의 표면에 그림과 같이 굵은 선분을 그었습니다. 선분이 지나간 자리를 전개도에 그리세요.",
      vertices: "직육면체의 꼭짓점을 이어 표면에 굵은 선분을 그었습니다. 이 선분을 오른쪽 전개도에 옮겨 그리세요.",
      middle: "직육면체의 모서리 중점을 이어 표면에 굵은 선분을 그었습니다. 오른쪽 전개도에 이미 그려진 부분을 보고, 빠진 선분을 그리세요."
    };
    const segments = mode === "middle" ? "" : missing.map(({ a, b }) => `선분 ${vertexName(a.join(""), shift)}${vertexName(b.join(""), shift)}`).join(", ");
    const answers = [];
    if (vertexAnswers.length) answers.push(vertexAnswers.join(", "));
    if (edgeEntry) answers.push(`모서리 ${edgeName} 2곳`);
    if (segments) answers.push(segments);
    if (mode === "middle") answers.push(`빠진 선분 ${missing.length}개`);
    const detail = edgeEntry
      ? `모서리 ${edgeName}을 사이에 두고 두 면이 만납니다. 전개도에서 이 두 면에 각각 한 번씩 있어 모두 2곳에 표시합니다.`
      : mode === "middle"
        ? `굵은 선분을 모서리의 가운데 점까지 따라갑니다. 맞닿는 면에서 같은 위치의 가운데 점을 이어야 하며, 전개도에 빠진 선분은 ${missing.length}개입니다.`
        : `면에서 먼저 두 끝점을 찾습니다. ${toSolid ? "겨냥도" : "전개도"}에 ${segments}을 표시합니다.`;
    return item(questions[mode] + " 전개도에서 회색 면은 겨냥도의 윗면입니다.", svg(276, 121, "왼쪽 겨냥도와 오른쪽 전개도", body),
      `${answers.join(" / ")} (정답 그림)`, steps(
        "회색 면을 윗면으로 놓고 변을 따라 한 면씩 접어 봅니다. 한 모서리를 함께 쓰는 두 면에서는 그 모서리의 두 꼭짓점이 각각 같아집니다.",
        ...(vertexAnswers.length ? [`□에 들어갈 이름은 ${vertexAnswers.join(", ")}입니다.`] : []), detail),
      svg(276, 121, "겨냥도와 전개도에 대응하는 점과 선을 표시한 정답 그림", solved));
  }

  const netTypes = { t23: "edge", t24: "missing", t27: "entire", t28: "combined", t30: "toSolid", t31: "vertices", t32: "middle" };
  Object.entries(netTypes).forEach(([id, mode], i) => {
    const easy = Array.from({ length: 3 }, (_, j) => ({ index: (i + j) % 3, which: j, shift: i + j }));
    const hard = Array.from({ length: 3 }, (_, j) => ({ index: 3 + (i + j) % 3, which: (j + 1) % 3, shift: (i + j + 4) % 8, hard: true }));
    add(`5-2s-u5-${id}`, config => netTransfer(mode, config), easy, hard);
  });

  function lengthCurve(a, b, bend, value) {
    const x = (a[0] + b[0]) / 2 + bend[0], y = (a[1] + b[1]) / 2 + bend[1];
    const toward = (from, to, factor) => from.map((n, i) => n + factor * (to[i] - n));
    const stopA = toward([x, y], a, .42), stopB = toward([x, y], b, .42);
    return `<path d="M${point(a)}Q${point(toward(a, [x, y], .80))} ${point(stopA)} M${point(stopB)}Q${point(toward(b, [x, y], .80))} ${point(b)}" ${dashedEdge}/>`
      + label([x, y], value, 8.1);
  }

  function netFromPaper({ front, depth, harder }) {
    const tall = depth * 2, total = 2 * tall + front, cutTop = tall + depth;
    const scale = 91 / total;
    const pos = (x, y) => [38 + x * scale, 27 + y * scale];
    const piece = (left, top, width, height, more = "") => {
      const [x, y] = pos(left, top);
      return rect(round(x), round(y), round(width * scale), round(height * scale), more);
    };
    const hatch = (left, top, width, height) => {
      const stroke = [];
      for (let t = 5; t < (width + height) * scale; t += 5) {
        const h = height * scale, w = width * scale;
        const a = [Math.max(0, t - h), Math.min(h, t)];
        const b = [Math.min(w, t), Math.max(0, t - w)];
        stroke.push(line(pos(left + a[0] / scale, top + a[1] / scale), pos(left + b[0] / scale, top + b[1] / scale), 'stroke="#777" stroke-width=".5"'));
      }
      return piece(left, top, width, height, 'fill="#f4f4f4"') + stroke.join("");
    };
    const pack = piece(0, 0, total, total)
      + hatch(0, 0, tall, cutTop) + hatch(tall + front, 0, tall, cutTop)
      + hatch(0, cutTop + depth, tall + front, front)
      + piece(0, cutTop, tall, depth, 'fill="#9a9a9a"')
      + line(pos(tall, depth), pos(tall + front, depth), dashedEdge)
      + line(pos(tall, cutTop), pos(tall + front, cutTop), dashedEdge)
      + line(pos(tall, cutTop + depth), pos(total, cutTop + depth), dashedEdge)
      + line(pos(tall + front, cutTop), pos(tall + front, total), dashedEdge)
      + lengthCurve(pos(0, 0), pos(total, 0), [0, -17], `${total} cm`)
      + lengthCurve(pos(0, 0), pos(0, cutTop), [-17, 0], `${cutTop} cm`)
      + (harder ? lengthCurve(pos(0, total), pos(tall + front, total), [0, 12], `${tall + front} cm`)
        : lengthCurve(pos(tall + front, 0), pos(total, 0), [0, -6], `${tall} cm`));
    const dimensions = [front, depth, tall];
    const project = projection(dimensions, [162, 27]);
    const cube = answer => solidFigure(dimensions, { origin: [162, 27], withNames: false, shaded: true })
      + lengthCurve(project([0, 0, 1]), project([1, 0, 1]), [0, 12], answer ? `${front} cm` : "Ⓐ cm")
      + lengthCurve(project([1, 0, 1]), project([1, 1, 1]), [13, 5], answer ? `${depth} cm` : "Ⓑ cm")
      + lengthCurve(project([1, 1, 0]), project([1, 1, 1]), [18, 0], answer ? `${tall} cm` : "Ⓒ cm");
    return item("정사각형 종이에서 빗금 친 부분을 모두 잘라 내고 남은 부분을 접어 직육면체를 만들었습니다. 그림의 Ⓐ, Ⓑ, Ⓒ에 들어갈 길이를 차례대로 구하세요.",
      svg(278, 140, "정사각형 종이의 잘라 낼 부분과 세 모서리를 표시한 직육면체", pack + arrow([138, 71], [154, 71]) + cube(false)),
      `Ⓐ ${front} cm, Ⓑ ${depth} cm, Ⓒ ${tall} cm`, steps(
        harder ? `맨 아랫줄에서 빗금 친 부분을 빼면 오른쪽 칸의 가로는 ${total}−${tall + front}=${tall}(cm)입니다. 왼쪽 칸도 같은 길이입니다.`
          : `오른쪽 위 빗금 부분의 가로는 ${tall} cm입니다. 왼쪽의 같은 위치도 ${tall} cm입니다.`,
        `가운데 칸의 가로는 ${total}−${tall}−${tall}=${front}(cm)입니다. 오른쪽 맨 아래 면은 접었을 때 그 가로 길이가 있는 면과 마주 보므로, 맨 아랫줄의 세로 길이 역시 ${front} cm입니다.`,
        `가운데 짙은 면이 있는 줄의 세로는 ${total}−${cutTop}−${front}=${depth}(cm)입니다. 이 면은 접었을 때 오른쪽 옆면이므로 Ⓐ, Ⓑ, Ⓒ는 각각 ${front} cm, ${depth} cm, ${tall} cm입니다.`),
      svg(278, 140, "세 모서리에 답을 표시한 직육면체", pack + arrow([138, 71], [154, 71]) + cube(true)));
  }
  add("5-2s-u5-t19", netFromPaper,
    [{ front: 7, depth: 2 }, { front: 5, depth: 3 }, { front: 9, depth: 4 }],
    [{ front: 7, depth: 5, harder: true }, { front: 8, depth: 6, harder: true }, { front: 11, depth: 7, harder: true }]);

  const pipPositions = [[], [[.5, .5]], [[.25, .25], [.75, .75]], [[.25, .25], [.5, .5], [.75, .75]],
    [[.25, .25], [.25, .75], [.75, .25], [.75, .75]],
    [[.25, .25], [.25, .75], [.5, .5], [.75, .25], [.75, .75]],
    [[.25, .22], [.25, .5], [.25, .78], [.75, .22], [.75, .5], [.75, .78]]];

  function outsideDice({ a, b, c, reverse, harder }) {
    function faceNumber(axis, x, y, z) {
      const flip = [(y + z + reverse) % 2, x % 2, reverse][axis];
      const n = [a, b, c][axis];
      return flip ? 7 - n : n;
    }
    const view = projection([1, 1, 1]);
    const faces = [
      { name: "윗면", axis: 2, coords: (u, v) => [u, v, 0], index: (u, v) => [u, v, 0], fill: "#f0f0f0" },
      { name: "앞면", axis: 1, coords: (u, v) => [u, 0, v], index: (u, v) => [u, 0, v], fill: "#fff" },
      { name: "오른쪽 면", axis: 0, coords: (u, v) => [1, u, v], index: (u, v) => [1, u, v], fill: "#ddd" }
    ];
    const visible = [];
    const diagram = answer => faces.map(({ name, axis, coords, index, fill }) => {
      const values = [];
      const side = [0, 1].flatMap(v => [0, 1].map(u => {
        const place = (p, q) => view(coords((u + p) / 2, (v + q) / 2));
        const n = faceNumber(axis, ...index(u, v));
        values.push(n);
        const pips = harder && !answer && axis === 2 && u === 0 && v === 0
          ? label(place(.5, .5), "?", 11)
          : pipPositions[n].map(([p, q]) => circle(place(p, q), 1.45, 'fill="#333" stroke="none"')).join("");
        return polygon(corners.map(([p, q]) => place(p, q)), `fill="${fill}"`) + pips;
      })).join("");
      if (!answer) visible.push({ name, values });
      return side;
    }).join("");
    const questionFigure = diagram(false);
    const covered = faceNumber(2, 0, 0, 0);
    const shownSum = visible.flatMap(f => f.values).reduce((sum, n) => sum + n, 0);
    const extra = harder
      ? ` 윗면의 ?를 제외한 세 눈의 합은 ?의 눈 수를 2배 한 것보다 ${covered}만큼 큽니다.` : "";
    const stepsForCovered = harder ? [`윗면에서 보이는 세 눈의 합은 ${3 * covered}입니다. ?의 눈은 (${3 * covered}−${covered})÷2=${covered}입니다.`] : [];
    return item(`마주 보는 두 면의 눈의 합이 7인 주사위 8개를 붙여 큰 정육면체를 만들었습니다. 맞붙은 면끼리는 눈의 수가 같습니다.${extra} 큰 정육면체의 바깥쪽 면에 있는 눈의 수를 모두 더하세요.`,
      svg(110, 104, "주사위 8개를 붙여 만든 정육면체. 윗면, 앞면과 오른쪽 면의 주사위 눈", questionFigure, 130),
      String(2 * shownSum), steps(...stepsForCovered,
        "한 줄에 붙은 주사위 두 개는 붙인 면의 눈이 같습니다. 그 수를 각각 7에서 빼면 양쪽 바깥 면의 눈도 같음을 알 수 있습니다.",
        `${visible.map(({ name, values }) => `${name} ${values.join("+")}=${values.reduce((s, n) => s + n, 0)}`).join(", ")}입니다.`,
        `보이지 않는 반대쪽 면까지 합하면 ${shownSum}×2=${2 * shownSum}입니다.`),
      harder ? svg(110, 104, "가려졌던 주사위 눈을 표시한 정답 그림", diagram(true), 130) : "");
  }
  add("5-2s-u5-t40", outsideDice,
    [{ a: 2, b: 3, c: 1, reverse: 0 }, { a: 1, b: 3, c: 2, reverse: 0 }, { a: 1, b: 2, c: 3, reverse: 0 }],
    [{ a: 2, b: 3, c: 1, reverse: 1, harder: true }, { a: 1, b: 3, c: 2, reverse: 1, harder: true }, { a: 1, b: 2, c: 3, reverse: 1, harder: true }]);

})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// Variation pools retain the one-, four- and nine-item counts of the corresponding base pools.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const fmt = n => n.toLocaleString("ko-KR");
  const list = (length, build) => Array.from({ length }, (_, i) => build(i));
  const sum = values => values.reduce((a, b) => a + b, 0);
  const floor = (value, place) => Math.floor(value / place) * place;
  const round = (value, place) => floor(value + place / 2, place);
  const item = (text, answer, steps, figure = "") => ({
    prompt: `<div data-four-up-balanced><p>${text}</p>${figure}</div>`,
    answer, solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });

  function add(id, build, easy, hard) {
    pools[`5-2-u1-${id}`] = { easy: easy.map(build), hard: hard.map(build) };
  }

  function coinRange({ bills, retained, lower, upper }) {
    const base = bills * 1000;
    const minimum = base + retained + lower;
    const maximum = base + retained + upper;
    const kept = retained ? `먼저 ${fmt(retained)}원을 따로 두고 나머지를` : "동전을 모두 모아";
    const remainder = retained
      ? ` 바꾸고 남은 동전은 ${fmt(lower)}원 이상 ${fmt(upper)}원 이하였습니다.`
      : " 바꾸고 남은 동전은 없을 수도 있습니다.";
    return item(`10원, 50원, 100원, 500원짜리 동전이 있습니다. ${kept} 1,000원짜리 지폐로 가능한 한 많이 바꾸었더니 ${bills}장이 되었습니다.${remainder} 처음 동전의 금액 범위를 이상과 이하를 사용하여 나타내세요.`,
      `${fmt(minimum)}원 이상 ${fmt(maximum)}원 이하`, [
        `바꾼 지폐의 금액은 1,000×${bills}=${fmt(base)}(원)입니다.`,
        retained ? `남은 동전 ${fmt(lower)}원 이상 ${fmt(upper)}원 이하와 따로 둔 ${fmt(retained)}원을 모두 더합니다.`
          : "1,000원을 더 바꿀 수 없으므로 남은 동전은 0원 이상 1,000원 미만입니다. 모든 동전의 단위가 10원이므로 남은 동전은 많아도 990원입니다.",
        `처음 금액은 ${fmt(minimum)}원 이상 ${fmt(maximum)}원 이하입니다.`
      ]);
  }
  add("practice-13-clarified-similar", coinRange,
    list(9, i => ({ bills: 5 + 2 * i, retained: 0, lower: 0, upper: 990 })),
    list(9, i => ({ bills: 29 + 3 * i, retained: 150 + 20 * i, lower: 60 + 30 * i, upper: 550 + 40 * i })));

  function decimalRangeCount({ a, b, hard }) {
    const dec = n => (n / 100).toFixed(2);
    const first = a + (hard ? 1 : 0);
    const last = b - 1;
    const acceptable = list(last - first + 1, i => first + i)
      .filter(n => !hard || n % 10 === Math.floor(n / 100) % 10);
    const ask = hard ? "일의 자리 숫자와 소수 둘째 자리 숫자가 같은 수는 모두 몇 개인가요?" : "조건에 맞는 수는 모두 몇 개인가요?";
    const places = [...new Set(acceptable.map(n => Math.floor(n / 100)))];
    return item(`${dec(a)} ${hard ? "초과" : "이상"} ${dec(b)} 미만인 수를 소수 둘째 자리까지 씁니다. ${ask} (소수 둘째 자리 숫자가 0인 수도 포함합니다.)`,
      `${fmt(acceptable.length)}개`, [
        `0.01씩 차례로 쓰면 처음 수는 ${dec(first)}, 마지막 수는 ${dec(last)}입니다.`,
        hard ? `정수 부분이 정해지면 소수 둘째 자리 숫자는 하나로 정해집니다. 가능한 수를 정수 부분 ${places.map(fmt).join(", ")}별로 세면 차례로 ${places.map(base => acceptable.filter(n => Math.floor(n / 100) === base).length).join(", ")}개입니다.`
          : `100을 곱하면 ${first}부터 ${last}까지의 자연수와 하나씩 대응합니다.`,
        hard ? `모두 더하면 ${acceptable.length}개입니다.` : `${last}−${first}+1=${acceptable.length}(개)입니다.`
      ]);
  }
  add("practice-11-clarified-similar", decimalRangeCount,
    list(9, i => ({ a: 103 + 11 * i, b: 148 + 17 * i })),
    list(9, i => ({ a: 116 + 21 * i, b: 327 + 52 * i, hard: true })));

  function busRange({ seats, buses, alternative }) {
    const lower = (buses - 1) * seats + 1;
    const upper = buses * seats;
    const extra = alternative ? ` 같은 회원들이 ${alternative.seats}인승 버스만 이용하면 적어도 ${alternative.buses}대가 필요합니다.` : "";
    const otherLower = alternative ? (alternative.buses - 1) * alternative.seats + 1 : lower;
    const otherUpper = alternative ? alternative.buses * alternative.seats : upper;
    const low = Math.max(lower, otherLower), high = Math.min(upper, otherUpper);
    return item(`회원 모두가 타려면 ${seats}인승 버스가 적어도 ${buses}대 필요합니다.${extra} 회원 수의 범위를 초과와 미만을 사용하여 나타내세요.`,
      `${fmt(low - 1)}명 초과 ${fmt(high + 1)}명 미만`, [
        `${seats}인승 버스 ${buses - 1}대는 ${fmt(lower - 1)}명까지 탈 수 있고 ${buses}대는 ${fmt(upper)}명까지 탈 수 있습니다. 따라서 ${fmt(lower)}명부터 ${fmt(upper)}명까지입니다.`,
        ...(alternative ? [`${alternative.seats}인승 버스에서도 같은 방법으로 세면 ${fmt(otherLower)}명부터 ${fmt(otherUpper)}명까지입니다. 두 범위에 모두 드는 수를 고릅니다.`] : []),
        `${fmt(low)}명부터 ${fmt(high)}명까지이므로 ${fmt(low - 1)}명 초과 ${fmt(high + 1)}명 미만입니다.`
      ]);
  }
  add("practice-8-bus-range-similar", busRange,
    list(9, i => ({ seats: 18 + 2 * i, buses: 3 + i % 3 })),
    [[4, 26, 3], [4, 28, 3], [5, 39, 3], [5, 42, 3], [6, 41, 4],
      [6, 44, 4], [7, 44, 5], [7, 47, 5], [8, 57, 5]]
      .map(([buses, secondSeats, secondBuses], i) => ({
        seats: 22 + 2 * i, buses, alternative: { seats: secondSeats, buses: secondBuses }
      })));

  function estimatedRange({ tensFloor, rounded, shift }) {
    const place = shift ? 100 : 10;
    const floorLower = tensFloor, floorUpper = tensFloor + place - 1;
    const roundLower = rounded - 5, roundUpper = rounded + 4;
    const lo = Math.max(floorLower, roundLower) - shift, hi = Math.min(floorUpper, roundUpper) - shift;
    const text = shift ? `구슬을 처음에 몇 개 가지고 있었습니다. ${shift}개를 더 넣은 뒤의 개수를` : "상자에 들어 있는 구슬 수를";
    return item(`${text} 버림하여 ${shift ? "백" : "십"}의 자리까지 나타내면 ${fmt(tensFloor)}개, 반올림하여 십의 자리까지 나타내면 ${fmt(rounded)}개입니다. 처음 구슬 수의 범위를 이상과 이하를 사용하여 나타내세요.`,
      `${fmt(lo)}개 이상 ${fmt(hi)}개 이하`, [
        `버림 조건을 만족하는 수는 ${fmt(floorLower)}개부터 ${fmt(floorUpper)}개까지입니다.`,
        `반올림 조건을 만족하는 수는 ${fmt(roundLower)}개부터 ${fmt(roundUpper)}개까지입니다.`,
        `두 조건을 모두 만족하는 수는 ${fmt(lo + shift)}개부터 ${fmt(hi + shift)}개까지입니다.${shift ? ` 각각에서 넣은 ${shift}개를 빼면 ${fmt(lo)}개 이상 ${fmt(hi)}개 이하입니다.` : ""}`
      ]);
  }
  add("t2-2", estimatedRange,
    list(9, i => ({ tensFloor: 110 + 10 * i, rounded: 110 + 10 * i, shift: 0 })),
    list(9, i => ({ tensFloor: 200 + 100 * i, rounded: 200 + 100 * i + (i % 2 ? 100 : 0), shift: 17 + 3 * i })));

  function packingTime({ apples, count, time, faster, first }) {
    const boxes = Math.floor(apples / count);
    const remaining = apples - boxes * count;
    const minutes = faster ? first * faster + (boxes - first) * time : boxes * time;
    const work = faster
      ? ` 처음 ${first}상자는 한 상자에 ${faster}분씩, 그 뒤의 상자는 한 상자에 ${time}분씩 걸립니다.`
      : ` 한 상자를 포장하는 데 ${time}분이 걸립니다.`;
    return item(`사과 ${fmt(apples)}개를 한 상자에 ${count}개씩 넣어 포장합니다. 가득 찬 상자만 포장합니다.${work} 모두 포장하는 데 몇 분이 걸리나요?`,
      `${fmt(minutes)}분`, [
        `${fmt(apples)}÷${count}의 몫은 ${boxes}, 나머지는 ${remaining}입니다. 가득 찬 상자는 ${boxes}개입니다.`,
        faster ? `처음 ${first}개에는 ${first}×${faster}=${first * faster}(분), 그 뒤 ${boxes - first}개에는 ${boxes - first}×${time}=${(boxes - first) * time}(분)이 걸립니다. 합하면 ${fmt(minutes)}분입니다.`
          : `${boxes}×${time}=${fmt(minutes)}(분)이 걸립니다.`
      ]);
  }
  add("practice-37-packing-time-similar", packingTime,
    list(9, i => ({ apples: 153 + 31 * i, count: 11 + i, time: 3 + i % 4 })),
    list(9, i => ({ apples: 712 + 77 * i, count: 17 + i, time: 5 + i % 4, faster: 2 + i % 3, first: 6 + 2 * i })));

  function ricePacking({ weight, capacity, price, discount }) {
    const full = Math.floor(weight / capacity);
    const remaining = weight % capacity;
    const total = full * price + (remaining ? price - discount : 0);
    const bills = Math.floor(total / 10000);
    const partial = discount ? `가득 찬 포대는 한 포대에 ${fmt(price)}원, 채우지 못한 마지막 포대는 그보다 ${fmt(discount)}원 싸게 팝니다.`
      : `가득 찬 포대와 채우지 못한 포대를 모두 한 포대에 ${fmt(price)}원씩 팝니다.`;
    return item(`쌀 ${fmt(weight)}kg을 한 포대에 ${capacity}kg씩 담고, 남은 쌀은 마지막 포대에 담습니다. ${partial} 받은 돈을 만 원짜리 지폐로 가능한 한 많이 바꾸면 몇 장인가요?`,
      `${fmt(bills)}장`, [
        `가득 찬 포대는 ${full}개이고 ${remaining}kg은 마지막 포대 하나에 더 담습니다.`,
        `가득 찬 포대의 값은 ${full}×${fmt(price)}=${fmt(full * price)}(원)입니다. 마지막 포대의 값 ${fmt(price - discount)}원을 더하면 ${fmt(total)}원입니다.`,
        `만 원짜리 지폐 ${fmt(bills)}장의 값은 ${fmt(bills * 10000)}원이고, 남은 ${fmt(total - bills * 10000)}원으로는 한 장을 더 바꿀 수 없습니다.`
      ]);
  }
  add("practice-32-clarified-similar", ricePacking,
    list(9, i => ({ weight: (4 + i) * (12 + i) + 2, capacity: 12 + i, price: 18000 + 1600 * i, discount: 0 })),
    list(9, i => ({ weight: (8 + i) * (24 + i) + 3 + i, capacity: 24 + i, price: 52700 + 1600 * i, discount: 6800 + 1100 * i })));

  function ticketTable({ values, missing, prefix, suffix, up, cap }) {
    const known = values.map(value => round(value, 1000));
    const empty = prefix * 1000 + suffix;
    const unknownRounded = prefix * 1000 + (up ? 1000 : 0);
    const total = sum(known) + unknownRounded;
    const constrained = cap !== null;
    const maxRaw = constrained ? sum(values) + empty + 100 * cap : 0;
    const digits = list(10, i => i).filter(i => round(empty + 100 * i, 1000) === unknownRounded && (!constrained || i <= cap));
    const amounts = values.map(fmt);
    amounts.splice(missing, 0, `${prefix}□${suffix.toString().padStart(2, "0")}`);
    const months = list(amounts.length, i => `${i + 4}월`);
    const row = (head, cells) => `<tr><th scope="row">${head}</th>${cells.map(c => `<td>${c}</td>`).join("")}</tr>`;
    const table = `<table class="difficulty-u1-admission-table" aria-label="월별 입장객 수">${row("달", months)}${row("입장객 수(명)", amounts)}</table>`;
    const cond = constrained ? ` 반올림하기 전 실제 입장객 수를 모두 더하면 ${fmt(maxRaw)}명 이하입니다.` : "";
    return item(`표는 달마다 입장한 사람 수입니다. 각 달의 수를 반올림하여 천의 자리까지 나타낸 다음 더했더니 ${fmt(total)}명이 되었습니다.${cond} □에 들어갈 수 있는 숫자를 모두 구하세요.`,
      digits.join(", "), [
        `수가 주어진 달의 입장객 수를 반올림하면 각각 ${known.map(fmt).join(", ")}명입니다.`,
        `이를 전체에서 빼면 □가 있는 달의 반올림한 수는 ${fmt(total)}−${fmt(sum(known))}=${fmt(unknownRounded)}(명)입니다. 따라서 □는 ${up ? "5부터 9" : "0부터 4"}까지입니다.`,
        ...(constrained ? [`실제 입장객 수 조건으로 보면 □가 있는 달은 ${fmt(maxRaw)}−${fmt(sum(values))}=${fmt(maxRaw - sum(values))}(명) 이하이므로 □는 ${cap} 이하입니다.`] : []),
        `조건을 모두 만족하는 숫자는 ${digits.join(", ")}입니다.`
      ], table);
  }
  add("practice-55-table-similar", ticketTable,
    list(9, i => ({ values: [3765 + 591 * i], missing: i % 2, prefix: 5 + i, suffix: 26 + 4 * i, up: i % 2 === 0, cap: null })),
    list(9, i => ({ values: [17246 + 637 * i, 23138 + 839 * i, 19332 + 353 * i], missing: i % 4,
      prefix: 21 + i, suffix: 16 + 6 * i, up: i % 2 === 0, cap: i % 2 ? i % 4 : 5 + i % 4 })));

  function fruitSale({ boxes, boxSize, bundles, bundleSize, boxPrice, packPrice, early, deal }) {
    const fruit = boxes * boxSize + bundles * bundleSize;
    const sale = boxes * boxPrice + (early || 0) * (deal || 0) + (bundles - (early || 0)) * packPrice;
    const price = early ? `상자는 한 상자에 ${fmt(boxPrice)}원입니다. 작은 묶음은 처음 ${early}묶음을 한 묶음에 ${fmt(deal)}원, 그 뒤에는 한 묶음에 ${fmt(packPrice)}원씩 팔았습니다.`
      : `상자는 한 상자에 ${fmt(boxPrice)}원, 작은 묶음은 한 묶음에 ${fmt(packPrice)}원입니다.`;
    return item(`사과 ${fmt(fruit)}개를 ${boxSize}개들이 상자에 가능한 한 많이 담았습니다. 남은 사과는 ${bundleSize}개씩 묶고, 상자와 묶음을 모두 팔았습니다. ${price} 사과를 판 돈은 모두 얼마인가요?`,
      `${fmt(sale)}원`, [
        `${fmt(fruit)}÷${boxSize}의 몫은 ${boxes}, 나머지는 ${bundles * bundleSize}입니다. 상자 ${boxes}개와 작은 묶음 ${bundles * bundleSize}÷${bundleSize}=${bundles}(개)를 팝니다.`,
        early ? `작은 묶음의 판매액은 ${early}×${fmt(deal)}+${bundles - early}×${fmt(packPrice)}=${fmt(sale - boxes * boxPrice)}(원)입니다.`
          : `작은 묶음의 판매액은 ${bundles}×${fmt(packPrice)}=${fmt(sale - boxes * boxPrice)}(원)입니다.`,
        `상자 판매액 ${fmt(boxes * boxPrice)}원과 작은 묶음 판매액을 더하면 ${fmt(sale)}원입니다.`
      ]);
  }
  add("e3-example-3-synthetic", fruitSale,
    list(4, i => ({ boxes: 12 + 5 * i, boxSize: 20 + 4 * i, bundles: 2 + i % 2, bundleSize: 4,
      boxPrice: 16000 + 2000 * i, packPrice: 3000 + 200 * i })),
    list(4, i => ({ boxes: 38 + 7 * i, boxSize: 36 + 8 * i, bundles: 5 + i, bundleSize: 4,
      boxPrice: 27400 + 1600 * i, packPrice: 5100 + 600 * i, early: 2 + i, deal: 4700 + 500 * i })));

  function taxiFare({ start, base, distance, step, fare, hardRate, softSteps, short }) {
    const segments = Math.ceil((distance - start) / step);
    const cheaper = Math.min(segments, softSteps || segments);
    const rest = segments - cheaper;
    const value = base + cheaper * fare + rest * (hardRate || fare);
    const baseText = short
      ? `이 택시의 요금은 ${fmt(start)}m 미만까지 ${fmt(short)}원이고, 정확히 ${fmt(start)}m를 갔을 때 ${fmt(base)}원입니다.`
      : `택시의 기본거리는 ${fmt(start)}m이고 기본요금은 ${fmt(base)}원입니다.`;
    const after = hardRate
      ? `기본거리 다음 ${fmt(softSteps * step)}m까지는 ${step}m마다 ${fare}원, 그 거리를 또 넘으면 ${step}m마다 ${hardRate}원이 붙습니다.`
      : `기본거리를 넘으면 ${step}m마다 ${fare}원이 붙습니다.`;
    return item(`${baseText} ${after} 한 구간을 채우지 못해도 한 구간 요금을 냅니다. ${fmt(distance)}m를 갔을 때 요금은 얼마인가요?`,
      `${fmt(value)}원`, [
        `기본거리를 뺀 거리는 ${fmt(distance)}−${fmt(start)}=${fmt(distance - start)}(m)입니다.`,
        `${step}m씩 묶으면 ${Math.floor((distance - start) / step)}구간과 ${(distance - start) % step}m입니다. 마지막에 남는 거리도 요금을 내므로 ${segments}구간의 요금을 계산합니다.`,
        hardRate ? `추가 요금은 ${cheaper}×${fare}+${rest}×${hardRate}=${fmt(value - base)}(원)입니다. ${fmt(base)}원을 더하면 ${fmt(value)}원입니다.`
          : `${fmt(base)}+${segments}×${fare}=${fmt(value)}(원)입니다.`
      ]);
  }

  function taxiCases(linked, hard) {
    return list(4, i => {
      const start = (linked ? 900 : 1300) + i * 100;
      const step = linked ? 100 : 150;
      const softSteps = hard ? 4 + i : 0;
      return {
        start, base: (linked ? 3500 : 3800) + i * 200, step,
        distance: start + (hard ? softSteps + 7 + i : 3 + i) * step + 15 + 11 * i,
        fare: (linked ? 130 : 170) + 20 * i,
        hardRate: hard ? (linked ? 210 : 270) + i * 20 : 0,
        softSteps, short: linked ? 2600 + i * 110 : 0
      };
    });
  }
  add("t3-3", taxiFare, taxiCases(true, false), taxiCases(true, true));
  add("e3-example-4-synthetic", taxiFare, taxiCases(false, false), taxiCases(false, true));

  function roundingPlaceCount({ target, choices, bounds }) {
    const names = { 10: "십", 100: "백", 1000: "천", 10000: "만" };
    const possible = choices.filter(place => target % place === 0)
      .map(place => {
        const lo = Math.max(bounds?.[0] || 1, target - place / 2);
        const hi = Math.min(bounds?.[1] || Infinity, target + place / 2 - 1);
        return { place, lo, hi, count: Math.max(0, hi - lo + 1) };
      }).filter(range => range.count > 0);
    const counts = possible.map(range => range.count);
    const min = Math.min(...counts), max = Math.max(...counts);
    const placeText = bounds ? "십의 자리 이상, 만의 자리 이하에서 한 자리" : `${names[choices[0]]}의 자리 또는 ${names[choices[1]]}의 자리`;
    const boundText = bounds ? ` 자연수는 ${fmt(bounds[0])} 이상 ${fmt(bounds[1])} 이하입니다.` : "";
    return item(`어떤 자연수를 반올림하여 ${placeText}까지 나타내면 ${fmt(target)}이 됩니다.${boundText} 반올림한 자리에 따라 가능한 자연수의 개수가 달라질 때, 가능한 자연수가 가장 적을 때의 개수를 ㄱ, 가장 많을 때의 개수를 ㄴ으로 놓고 각각 구하세요.`,
      `ㄱ=${fmt(min)}개, ㄴ=${fmt(max)}개`, [
        ...(bounds ? ["반올림한 자리보다 아래는 0이 되어야 합니다. 주어진 수가 그 자리의 단위로 나누어떨어지는 경우만 확인합니다."] : []),
        ...possible.map(({ place, lo, hi, count }) => `${names[place]}의 자리까지 반올림하고 주어진 범위를 적용하면 ${fmt(lo)}부터 ${fmt(hi)}까지 ${fmt(count)}개입니다.`),
        `따라서 가장 적을 때는 ${fmt(min)}개, 가장 많을 때는 ${fmt(max)}개입니다.`
      ]);
  }
  add("e4-mission-6-rounded-place-synthetic", roundingPlaceCount,
    [{ target: 1800, choices: [10, 100] }, { target: 3000, choices: [100, 1000] },
      { target: 20000, choices: [1000, 10000] }, { target: 4600, choices: [10, 100] }],
    list(4, i => {
      const target = [5200, 8000, 20000, 17500][i];
      return { target, choices: [10, 100, 1000, 10000], bounds: [target - (31 + 42 * i), target + (8 + 19 * i)] };
    }));
  const mills = n => (n / 1000).toFixed(3);
  function roundingDigits({ whole, rounded, total, last, added }) {
    const values = list(9, i => i + 1);
    const found = values.flatMap(a => values.flatMap(b => values
      .filter(c => a > b && b > c && (last === null || c === last) && a + b + c === total &&
        round(100 * a + 10 * b + c + added, 100) === rounded * 100).map(c => [a, b, c])));
    if (found.length !== 1) throw new Error("The rounding puzzle must have a unique answer");
    const [a, b, c] = found[0];
    const shown = (whole + rounded / 10).toFixed(1);
    const begin = whole * 1000 + rounded * 100 - 50 - added;
    const end = begin + 99;
    const digitText = last === null ? `${whole}.㉠㉡㉢` : `${whole}.㉠㉡${last}`;
    const after = added ? `에 ${mills(added)}을 더한 수를` : "을";
    const constraint = last === null ? "㉠＞㉡＞㉢이며" : `㉠＞㉡＞${last}이며`;
    const sumText = last === null ? "㉠+㉡+㉢" : `㉠+㉡+${last}`;
    const trialAs = list(9, i => i + 1).filter(d => begin <= whole * 1000 + d * 100 + 99 && end >= whole * 1000 + d * 100);
    return item(`소수 세 자리 수 ${digitText}${after} 반올림하여 소수 첫째 자리까지 나타내면 ${shown}입니다. 기호로 표시한 자리는 1부터 9까지의 숫자입니다. ${constraint} ${sumText}=${total}일 때, ㉡을 구하세요.`,
      String(b), [
        `${shown}으로 반올림되는 소수 세 자리 수는 ${mills(begin + added)} 이상 ${mills(end + added)} 이하입니다.`,
        added ? `각 끝에서 ${mills(added)}을 빼면 처음 수는 ${mills(begin)} 이상 ${mills(end)} 이하입니다.`
          : `따라서 ㉠으로 확인할 숫자는 ${trialAs.join(", ")}입니다.`,
        `처음 수가 이 범위에 들도록 ㉠을 ${trialAs.join(", ")}으로 놓고, 나머지 숫자의 합이 ${total}에서 ㉠을 뺀 값이 되도록 찾습니다.`,
        `자리 순서와 범위를 모두 만족하는 수는 ${mills(whole * 1000 + 100 * a + 10 * b + c)}이므로 ㉡은 ${b}입니다.`
      ]);
  }
  add("e2-example-2-4-synthetic", roundingDigits,
    [[3, 6, 1], [4, 8, 1], [5, 10, 1], [7, 15, 4], [8, 14, 1], [9, 16, 1], [10, 18, 1], [10, 24, 7], [10, 23, 6]]
      .map(([rounded, total, last], i) => ({ whole: i + 1, rounded, total, last, added: 0 })),
    [[11, 9, 12], [17, 5, 10], [24, 6, 12], [28, 7, 15], [35, 8, 17], [46, 9, 20], [55, 10, 13], [68, 11, 19], [73, 11, 18]]
      .map(([added, rounded, total], i) => ({ whole: 9 - i, rounded, total, last: null, added })));

  function dimension(a, b, bend, value) {
    const [x, y] = [(a[0] + b[0]) / 2 + bend[0], (a[1] + b[1]) / 2 + bend[1]];
    const point = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t).join(",");
    const middle = [x, y];
    const half = Math.hypot(...b.map((v, i) => v - a[i])) / 2;
    const gap = Math.min(.85, (value.length * 2.25 + 3) / half);
    return `<path fill="none" stroke="#333" stroke-width=".85" stroke-dasharray="3 2" d="M${a}Q${point(a, middle, .7)} ${point(middle, a, gap)} M${point(middle, b, gap)}Q${point(b, middle, .7)} ${b}"/>`
      + `<text x="${x}" y="${y}" fill="#222" text-anchor="middle" dominant-baseline="central" font-size="9.5">${value}</text>`;
  }

  function stairPerimeter({ height, widths, split }) {
    const width = sum(widths);
    const mm = 2 * (height + width);
    const cm = Math.floor((mm + 5) / 10);
    const start = 55;
    const ends = widths.reduce((pts, value) => [...pts, pts.at(-1) + 157 * value / width], [start]);
    const levels = [30, 58, 88], bottom = 124;
    const trace = `M${start},${levels[0]} H${ends[1]} V${levels[1]} H${ends[2]} V${levels[2]} H${ends[3]} V${bottom} H${start}Z`;
    const heightLabel = dimension([start - 2, levels[0]], [start - 2, bottom], [-21, 0], `${height} mm`);
    const widthLabels = split
      ? widths.map((v, i) => dimension([ends[i] + 1, levels[i] - 2], [ends[i + 1] - 1, levels[i] - 2], [0, -12],
        i === 1 ? `${(v / 10).toFixed(1)} cm` : `${v} mm`)).join("")
      : dimension([start, bottom + 3], [ends[3], bottom + 3], [0, 15], `${width} mm`);
    const description = split
      ? `세로 ${height} mm, 위쪽 가로 변 세 개가 차례로 ${widths[0]} mm, ${(widths[1] / 10).toFixed(1)} cm, ${widths[2]} mm인 계단 모양 도형`
      : `세로 ${height} mm, 가로 ${width} mm인 계단 모양 도형`;
    const figure = `<svg viewBox="0 0 227 152" role="img" aria-label="${description}" style="display:block;width:100%;max-width:255px;height:auto;margin:5px auto"><path d="${trace}" stroke="#222" stroke-width="1.15" fill="none"/>${heightLabel}${widthLabels}</svg>`;
    return item("계단 모양 도형의 둘레는 몇 cm인가요? cm로 나타낸 뒤 반올림하여 자연수로 쓰세요.",
      `${cm}cm`, [
        ...(split ? [`위쪽 가로 변을 합하면 ${widths[0]}+${widths[1]}+${widths[2]}=${width}(mm)입니다. 가운데 길이는 ${(widths[1] / 10).toFixed(1)} cm=${widths[1]} mm로 바꾸었습니다.`] : []),
        `가로 변끼리, 세로 변끼리 모으면 각각 전체 가로 ${width} mm와 전체 세로 ${height} mm의 두 배가 됩니다.`,
        `둘레는 (${width}+${height})×2=${mm}(mm)=${mm / 10} cm입니다. 반올림하면 ${cm} cm입니다.`
      ], figure);
  }
  add("practice-34-stair-similar", stairPerimeter,
    list(9, i => ({ height: 215 + 13 * i, widths: [85 + 9 * i, 102 + 7 * i, 115 + 6 * i], split: false })),
    list(9, i => ({ height: 358 + 17 * i, widths: [135 + 7 * i, 163 + 9 * i, 146 + 11 * i], split: true })));
  pools["5-2-u3-t6"] = {
    easy: [item(
      "바로 읽은 수와 거꾸로 읽은 수가 같은 수를 대칭수라고 합니다. 세 자리 대칭수를 작은 수부터 나열할 때 12번째 수를 구하세요.",
      "212", [
        "백의 자리가 1이면 일의 자리도 1입니다. 십의 자리에 0부터 9까지를 써서 101부터 191까지 10개를 만들 수 있습니다.",
        "그 다음은 백의 자리와 일의 자리가 모두 2인 대칭수입니다. 11번째는 202이므로 12번째는 212입니다."
      ])],
    hard: [item(
      "바로 읽은 수와 거꾸로 읽은 수가 같은 수를 대칭수라고 합니다. 세 자리 이상의 대칭수를 작은 수부터 나열할 때 108번째 수를 구하세요.",
      "2772", [
        "세 자리 대칭수는 백의 자리마다 10개씩 있으므로 9×10=90(개)입니다. 108번째는 네 자리 대칭수 중 108−90=18번째입니다.",
        "네 자리 대칭수는 천의 자리와 일의 자리가 같고, 가운데 두 자리도 같습니다. 천의 자리가 1인 수는 1001부터 1991까지 10개입니다.",
        "18번째는 천의 자리가 2인 대칭수 중 여덟 번째입니다. 가운데 두 자리는 00부터 시작하므로 여덟 번째는 77이며, 답은 2772입니다."
      ])]
  };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 5-2 심화 분수의 곱셈: 확인학습 80–82쪽. 난이도별 고정 문항 수는 9개다.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const times = (n, build) => Array.from({ length: n }, (_, index) => build(index));
  const F = (n, d = 1) => {
    let a = Math.abs(n), b = d;
    while (b) [a, b] = [b, a % b];
    return [n / a, d / a];
  };
  const add = ([a, b], [c, d]) => F(a * d + b * c, b * d);
  const sub = ([a, b], [c, d]) => F(a * d - b * c, b * d);
  const mul = ([a, b], [c, d]) => F(a * c, b * d);
  const div = ([a, b], [c, d]) => F(a * d, b * c);
  const ONE = F(1);
  const part = '<span class="math-fraction"><span>㉠</span><span>㉡</span></span>';
  const text = ([n, d], mixed = false) => {
    if (d === 1) return String(n);
    if (mixed && n > d) return `${Math.floor(n / d)} ${n % d}/${d}`;
    return `${n}/${d}`;
  };
  const frac = ([n, d]) => d === 1 ? String(n)
    : `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const mixed = ([n, d]) => n > d && d !== 1 ? `${Math.floor(n / d)} ${frac([n % d, d])}` : frac([n, d]);
  const regular = n => Number(n).toLocaleString("ko-KR");
  const item = (prompt, answer, steps) => ({
    prompt: `<div data-four-up-balanced><p>${prompt}</p></div>`,
    answer,
    solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });

  function fixed(type, render, easy, hard) {
    pools[`5-2-u2-practice-${type}-similar`] = { easy: easy.map(render), hard: hard.map(render) };
  }

  function train({ length, tunnel, transit, trip, mixedUnits }) {
    const everyMetre = length + tunnel;
    const speed = div(F(everyMetre), F(transit, 60));
    const answer = mul(speed, F(trip, 60));
    const duration = n => n % 60 ? `${Math.floor(n / 60)}분 ${n % 60}초` : `${n / 60}분`;
    const tunnelText = mixedUnits ? `${mixed(F(tunnel, 1000))} km` : `${regular(tunnel)} m`;
    return item(
      `길이가 ${length} m인 기차가 일정한 빠르기로 길이가 ${tunnelText}인 터널을 완전히 통과하는 데 걸린 시간은 ${duration(transit)}입니다. 이 기차가 같은 빠르기로 ${duration(trip)} 동안 달린 거리를 m로 구하세요.`,
      `${text(answer, true)}m`, [
        `기차가 완전히 통과할 때 기차 앞부분은 터널 길이와 기차 길이의 합인 ${tunnel}+${length}=${everyMetre}(m)를 움직입니다.`,
        `${duration(transit)}은 ${frac(F(transit, 60))}분입니다. 따라서 1분에 ${everyMetre}÷${frac(F(transit, 60))}=${mixed(speed)}(m)를 달립니다.`,
        `${duration(trip)}은 ${mixed(F(trip, 60))}분이므로 이동 거리는 ${mixed(speed)}×${mixed(F(trip, 60))}=${mixed(answer)}(m)입니다.`
      ]);
  }

  fixed("44-train", train,
    times(9, i => ({ length: 140 + i * 10, tunnel: 700 + i * 50, transit: 120 + 60 * (i % 2), trip: 300 + 60 * i, mixedUnits: false })),
    times(9, i => ({ transit: (5 + i) * 30, trip: 255 + i * 30, length: (5 + i) * 20, tunnel: (5 + i) * (130 + i * 20), mixedUnits: true })));

  function correction({ subtrahend, multiplier, remaining, wrongAdd }) {
    const wrong = wrongAdd ? add(remaining, multiplier) : sub(remaining, multiplier);
    const correct = mul(remaining, multiplier);
    const x = add(remaining, subtrahend);
    const op = wrongAdd ? "더했" : "더 뺐";
    return item(
      `어떤 수에서 ${frac(subtrahend)}만큼 빼고 그 결과를 ${mixed(multiplier)}배 해야 합니다. 그러나 처음 수에서 ${frac(subtrahend)}만큼 뺀 다음 ${mixed(multiplier)}만큼 ${op}더니 결과는 ${mixed(wrong)}입니다. 바르게 계산한 값을 구하세요.`,
      text(correct, true), [
        `잘못한 마지막 계산인 ${wrongAdd ? "덧셈" : "뺄셈"}을 되돌리면 ${mixed(wrong)}${wrongAdd ? "−" : "+"}${mixed(multiplier)}=${mixed(remaining)}입니다.`,
        `따라서 어떤 수는 ${mixed(remaining)}+${frac(subtrahend)}=${mixed(x)}입니다.`,
        `바르게 계산하면 (${mixed(x)}−${frac(subtrahend)})×${mixed(multiplier)}=${mixed(remaining)}×${mixed(multiplier)}=${mixed(correct)}입니다.`
      ]);
  }

  fixed("46-correction", correction,
    times(9, i => ({ subtrahend: F(1, i + 4), multiplier: F(6 + i), remaining: F(i + 4, 3), wrongAdd: true })),
    times(9, i => ({ subtrahend: F(2, 2 * i + 5), multiplier: F(5 + 2 * i, 3), remaining: F(61 + 15 * i, 15), wrongAdd: false })));

  function sumDifference({ big, small }) {
    const sum = add(big, small);
    const diff = sub(big, small);
    const product = mul(big, small);
    return item(
      `합이 ${mixed(sum)}이고 차가 ${frac(diff)}인 두 분수가 있습니다. 두 분수의 곱을 기약분수 ${part}로 나타낼 때 ㉠×㉡을 구하세요.`,
      String(product[0] * product[1]), [
        `합과 차를 더하면 큰 분수의 2배입니다. 큰 분수는 (${mixed(sum)}+${frac(diff)})÷2=${frac(big)}입니다.`,
        `합에서 큰 분수를 빼면 작은 분수는 ${mixed(sum)}−${frac(big)}=${frac(small)}입니다.`,
        `두 분수의 곱은 ${frac(big)}×${frac(small)}=${frac(product)}이므로 ㉠×㉡=${product[0]}×${product[1]}=${product[0] * product[1]}입니다.`
      ]);
  }

  fixed("47-sum-difference", sumDifference,
    times(9, i => ({ big: F(5, 13 + 2 * i), small: F(2, 13 + 2 * i) })),
    times(9, i => ({ big: F(11 + i, 13 + i), small: F(4, 9 + 2 * i) })));

  function areaChange({ grow, shrink, comparedToNew }) {
    const scaleW = comparedToNew ? div(ONE, sub(ONE, grow)) : add(ONE, grow);
    const scaleH = sub(ONE, shrink);
    const ratio = mul(scaleW, scaleH);
    const widthCondition = comparedToNew
      ? `가로를 늘렸더니 늘어난 길이가 늘린 뒤 가로 길이의 ${frac(grow)}입니다.`
      : `가로 길이를 처음 길이의 ${frac(grow)}만큼 늘렸습니다.`;
    return item(
      `정사각형의 ${widthCondition} 세로 길이는 처음 길이의 ${frac(shrink)}만큼 줄였습니다. 이렇게 만든 직사각형의 넓이는 처음 정사각형 넓이의 몇 배인가요?`,
      `${text(ratio, true)}배`, [
        comparedToNew
          ? `처음 가로는 늘린 뒤 가로의 1−${frac(grow)}=${frac(sub(ONE, grow))}입니다. 늘린 뒤 가로는 처음 가로의 1÷${frac(sub(ONE, grow))}=${mixed(scaleW)}배입니다.`
          : `늘린 뒤 가로는 처음 가로의 1+${frac(grow)}=${mixed(scaleW)}배입니다.`,
        `줄인 뒤 세로는 처음 세로의 1−${frac(shrink)}=${frac(scaleH)}배입니다.`,
        `넓이는 가로와 세로의 곱이므로 넓이는 처음의 ${mixed(scaleW)}×${frac(scaleH)}=${mixed(ratio)}배입니다.`
      ]);
  }

  fixed("48-area-change", areaChange,
    times(9, i => ({ grow: F(1, 13 + i), shrink: F(1, 13 + i), comparedToNew: false })),
    times(9, i => ({ grow: F(1 + i % 2, 3 + i), shrink: F(2, 5 + 2 * i), comparedToNew: true })));

  function perimeter({ width, height, afterGrow }) {
    const double = mul(add(width, height), F(2));
    const ratio = div(height, width);
    const finishedRatio = afterGrow ? mul(ratio, add(ONE, afterGrow)) : ratio;
    const condition = afterGrow
      ? `세로를 원래 세로의 ${frac(afterGrow)}만큼 늘리면 늘린 세로가 가로의 ${frac(finishedRatio)}가 됩니다.`
      : `세로는 가로의 ${frac(ratio)}입니다.`;
    return item(
      `둘레가 ${mixed(double)} m인 직사각형 모양의 땅이 있습니다. ${condition} 처음 가로와 세로를 각각 m로 구하세요.`,
      `가로 ${text(width, true)}m, 세로 ${text(height, true)}m`, [
        ...(afterGrow ? [`늘린 세로는 처음 세로의 ${mixed(add(ONE, afterGrow))}배이므로 처음 세로는 가로의 ${frac(finishedRatio)}÷${mixed(add(ONE, afterGrow))}=${frac(ratio)}입니다.`] : []),
        `가로와 세로의 합은 둘레의 절반인 ${mixed(div(double, F(2)))} m입니다.`,
        `가로의 1+${frac(ratio)}=${mixed(add(ONE, ratio))}배가 그 합이므로 가로는 ${mixed(div(double, F(2)))}÷${mixed(add(ONE, ratio))}=${mixed(width)}(m)입니다.`,
        `세로는 ${mixed(width)}×${frac(ratio)}=${mixed(height)}(m)입니다.`
      ]);
  }

  fixed("49-perimeter", perimeter,
    times(9, i => ({ width: F(i + 3), height: F(i + 3, i % 3 + 2), afterGrow: null })),
    times(9, i => ({ width: F(9 + 2 * i, 4 + i % 3), height: F(7 + i, 8 + i % 3), afterGrow: F(1, i + 3) })));

  function students({ school, fifth, girls, glasses, givenBoys }) {
    const grade = mul(F(school), fifth);
    const girlCount = mul(grade, girls);
    const count = mul(girlCount, glasses);
    const girlText = givenBoys ? `5학년 학생 중 ${frac(sub(ONE, girls))}에 해당하는 학생이 남학생입니다.` : `5학년 학생 중 ${frac(girls)}에 해당하는 학생이 여학생입니다.`;
    return item(
      `어느 학교에서 전교생의 ${frac(fifth)}에 해당하는 학생이 5학년입니다. ${girlText} 5학년 여학생의 ${frac(glasses)}에 해당하는 학생이 안경을 씁니다. 안경을 쓴 5학년 여학생이 ${count[0]}명이면 전교생은 몇 명인가요?`,
      `${school}명`, [
        ...(givenBoys ? [`안경을 쓴 학생이 포함된 여학생은 5학년의 1−${frac(sub(ONE, girls))}=${frac(girls)}입니다.`] : []),
        `5학년 여학생은 ${count[0]}÷${frac(glasses)}=${girlCount[0]}(명)입니다.`,
        `5학년 전체는 ${girlCount[0]}÷${frac(girls)}=${grade[0]}(명)입니다.`,
        `전교생은 ${grade[0]}÷${frac(fifth)}=${school}(명)입니다.`
      ]);
  }

  fixed("53-students", students,
    times(9, i => {
      const a = 3 + i % 3, b = 2 + i % 2, c = 3 + i % 4;
      return { school: a * b * c * (11 + i), fifth: F(1, a), girls: F(1, b), glasses: F(1, c), givenBoys: false };
    }),
    times(9, i => ({
      school: 7 * (5 + i % 2) * (7 + i % 3) * (4 + i),
      fifth: F(2, 7), girls: F(2, 5 + i % 2), glasses: F(3, 7 + i % 3), givenBoys: true
    })));

  function candy({ remaining, ratios }) {
    const portions = ratios.map(ratio => sub(ONE, ratio));
    const counts = [remaining];
    for (let i = 3; i >= 0; i--) counts.unshift(div(counts[0], portions[i]));
    const initial = counts[0][0];
    const acts = ["친구들에게 주고", "동생에게 주고", "간식으로 나누어 먹고", "먹었습니다"];
    const stages = ["친구들에게 주기 전", "동생에게 주기 전", "간식으로 나누어 먹기 전", "마지막으로 먹기 전"];
    return item(
      `사탕을 한 통 받았습니다. 처음 사탕의 ${frac(ratios[0])}만큼 ${acts[0]}, 남은 사탕의 ${frac(ratios[1])}만큼 ${acts[1]}, 다시 남은 사탕의 ${frac(ratios[2])}만큼 ${acts[2]}, 마지막으로 그 나머지의 ${frac(ratios[3])}만큼 ${acts[3]}. 사탕이 ${remaining[0]}개 남았다면 처음 사탕은 몇 개인가요?`,
      `${initial}개`, stages.map((stage, i) => {
        const j = 3 - i;
        return `${stages[j]} 사탕에서 남은 비율은 1−${frac(ratios[j])}=${frac(portions[j])}입니다. 따라서 그때 사탕은 ${counts[j + 1][0]}÷${frac(portions[j])}=${counts[j][0]}(개)입니다.`;
      }));
  }

  function candyCase(startMultiplier, denominators, numerators) {
    const ratios = denominators.map((d, i) => F(numerators[i], d));
    const initial = F(denominators.reduce((product, d) => product * d, startMultiplier));
    const remaining = ratios.reduce((count, ratio) => mul(count, sub(ONE, ratio)), initial);
    return { remaining, ratios };
  }

  fixed("55-candy", candy,
    times(9, i => candyCase(1 + i % 2, [2, 3, 2 + i % 3, 2 + Math.floor(i / 3)], [1, 1, 1, 1])),
    times(9, i => candyCase(1 + i % 2, [5 + i % 2, 7, 3 + i % 3, 5 + Math.floor(i / 3)], [2, 3, 1 + i % 2, 2])));

  function equalFractions({ boys, girls, ofBoys, ofGirls }) {
    const ratio = div(ofGirls, ofBoys);
    const total = boys + girls;
    return item(
      `어느 반 학생은 모두 ${total}명입니다. 남학생 수에 ${frac(ofBoys)}를 곱한 값과 여학생 수에 ${frac(ofGirls)}를 곱한 값이 같을 때, 이 반의 남학생은 몇 명인가요?`,
      `${boys}명`, [
        `양쪽에 ${frac(div(ONE, ofBoys))}를 곱하면 남학생 수는 여학생 수의 ${frac(ofGirls)}÷${frac(ofBoys)}=${mixed(ratio)}배입니다.`,
        `남학생 수와 여학생 수는 ${ratio[0]}:${ratio[1]}이므로 전체를 ${ratio[0] + ratio[1]}부분으로 나누면 남학생은 그중 ${ratio[0]}부분입니다.`,
        `남학생은 ${total}×${frac(F(ratio[0], ratio[0] + ratio[1]))}=${boys}(명)입니다.`
      ]);
  }

  function equalCase(ofBoys, ofGirls, scale) {
    const [male, female] = div(ofGirls, ofBoys);
    return { boys: male * scale, girls: female * scale, ofBoys, ofGirls };
  }

  fixed("57-equal-fractions", equalFractions,
    [[4, 2, 9], [5, 2, 5], [6, 2, 7], [4, 3, 5], [5, 3, 3], [6, 3, 8], [7, 4, 3], [5, 4, 4], [6, 4, 7]]
      .map(([a, b, scale]) => equalCase(F(1, a), F(1, b), scale)),
    [[2, 7, 3, 7], [3, 8, 1, 2], [4, 9, 2, 3], [3, 10, 1, 2], [3, 8, 1, 4],
      [2, 5, 3, 5], [2, 3, 3, 4], [4, 7, 6, 7], [4, 5, 2, 3]]
      .map(([a, b, c, d], i) => equalCase(F(a, b), F(c, d), 2 + i % 3)));

  function growth({ first, factors, changing }) {
    const growthFactors = factors.map(r => add(ONE, r));
    const wholeFactor = growthFactors.reduce(mul, ONE);
    const increase = mul(first, sub(wholeFactor, ONE));
    const rule = changing
      ? `첫 이틀 동안은 하루에 전날 키의 ${frac(factors[0])}만큼씩 자랐고, 그 다음 하루에는 전날 키의 ${frac(factors[2])}만큼 자랐습니다.`
      : `하루마다 전날 키의 ${frac(factors[0])}만큼씩 자랐습니다.`;
    return item(
      `매일 같은 시각에 대나무의 키를 쟀습니다. ${rule} 처음 키를 재고 ${factors.length}일 뒤에 첫날보다 ${mixed(increase)} cm 더 자라 있었다면 처음 키는 몇 cm인가요?`,
      `${text(first, true)}cm`, [
        `전날 키에 전날 키의 일정한 부분을 더하므로 하루 뒤 키는 전날 키의 1+자란 비율만큼에 해당합니다.`,
        `${factors.length}일 뒤 키는 처음 키의 ${growthFactors.map(mixed).join("×")}=${mixed(wholeFactor)}배입니다.`,
        `늘어난 크기는 처음 키의 ${mixed(wholeFactor)}−1=${mixed(sub(wholeFactor, ONE))}배입니다. 처음 키는 ${mixed(increase)}÷${mixed(sub(wholeFactor, ONE))}=${mixed(first)}(cm)입니다.`
      ]);
  }

  fixed("58-growth", growth,
    times(9, i => {
      const d = 2 + Math.floor(i / 2);
      return { first: F(d * d * (1 + i % 2)), factors: [F(1, d), F(1, d)], changing: false };
    }),
    times(9, i => ({
      first: F(((3 + i % 3) ** 2) * (7 + i), 4 + i % 2),
      factors: [F(1, 3 + i % 3), F(1, 3 + i % 3), F(2, 7 + i)],
      changing: true
    })));

  function growPerimeter({ width, height, growthRate, comparedToNew }) {
    const factor = comparedToNew ? div(ONE, sub(ONE, growthRate)) : add(ONE, growthRate);
    const change = sub(factor, ONE);
    const original = mul(add(width, height), F(2));
    const changed = mul(add(mul(width, factor), height), F(2));
    const delta = div(sub(changed, original), F(2));
    const condition = comparedToNew
      ? `가로만 늘렸더니 늘어난 길이는 늘린 뒤 가로 길이의 ${frac(growthRate)}입니다.`
      : `가로만 원래 가로 길이의 ${frac(growthRate)}만큼 늘렸습니다.`;
    return item(
      `직사각형의 둘레가 ${mixed(original)} cm입니다. ${condition} 둘레가 ${mixed(changed)} cm가 되었다면 처음 가로는 몇 cm인가요?`,
      `${text(width, true)}cm`, [
        `세로는 그대로이므로 가로가 늘어난 길이는 둘레가 늘어난 길이의 절반인 (${mixed(changed)}−${mixed(original)})÷2=${mixed(delta)}(cm)입니다.`,
        comparedToNew
          ? `늘린 뒤 가로는 ${mixed(delta)}÷${frac(growthRate)}=${mixed(mul(width, factor))}(cm)이고, 처음 가로는 여기서 늘어난 길이를 뺀 ${mixed(mul(width, factor))}−${mixed(delta)}=${mixed(width)}(cm)입니다.`
          : `늘어난 길이는 처음 가로의 ${frac(change)}이므로 처음 가로는 ${mixed(delta)}÷${frac(change)}=${mixed(width)}(cm)입니다.`
      ]);
  }

  fixed("60-perimeter-change", growPerimeter,
    times(9, i => ({ width: F(9 + i), height: F(6 + 2 * i), growthRate: F(1, 2 + i % 4), comparedToNew: false })),
    times(9, i => ({ width: F(11 + 2 * i, 3 + i % 3), height: F(8 + i, 4 + i % 2), growthRate: F(2, 5 + 2 * i), comparedToNew: true })));
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 5-2 심화 분수의 곱셈: 확인학습 80–82쪽. 난이도별 고정 문항 수는 9개다.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const times = (n, build) => Array.from({ length: n }, (_, index) => build(index));
  const F = (n, d = 1) => {
    let a = Math.abs(n), b = d;
    while (b) [a, b] = [b, a % b];
    return [n / a, d / a];
  };
  const add = ([a, b], [c, d]) => F(a * d + b * c, b * d);
  const sub = ([a, b], [c, d]) => F(a * d - b * c, b * d);
  const mul = ([a, b], [c, d]) => F(a * c, b * d);
  const div = ([a, b], [c, d]) => F(a * d, b * c);
  const ONE = F(1);
  const part = '<span class="math-fraction"><span>㉠</span><span>㉡</span></span>';
  const text = ([n, d], mixed = false) => {
    if (d === 1) return String(n);
    if (mixed && n > d) return `${Math.floor(n / d)} ${n % d}/${d}`;
    return `${n}/${d}`;
  };
  const frac = ([n, d]) => d === 1 ? String(n)
    : `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const mixed = ([n, d]) => n > d && d !== 1 ? `${Math.floor(n / d)} ${frac([n % d, d])}` : frac([n, d]);
  const regular = n => Number(n).toLocaleString("ko-KR");
  const item = (prompt, answer, steps) => ({
    prompt: `<div data-four-up-balanced><p>${prompt}</p></div>`,
    answer,
    solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });

  function fixed(type, render, easy, hard) {
    pools[`5-2-u2-practice-${type}-similar`] = { easy: easy.map(render), hard: hard.map(render) };
  }

  function grid(values) {
    return `<span class="u2p81-matrix" aria-label="첫째 줄 ${values.slice(0, 2).map(v => v ? text(v, true) : "빈칸").join(", ")}. 둘째 줄 ${values.slice(2).map(v => text(v, true)).join(", ")}">${values.map(v => `<span>${v ? mixed(v) : "□"}</span>`).join("")}</span>`;
  }

  function matrix({ first, second }) {
    const val = ([a, b, c, d]) => sub(mul(a, d), mul(b, c));
    const [a, x, c, d] = first;
    const secondValue = second ? val(second) : F(0);
    const total = add(val(first), secondValue);
    const crossed = sub(mul(a, d), sub(total, secondValue));
    const notation = '<span class="u2p81-matrix"><span>㉮</span><span>㉯</span><span>㉰</span><span>㉱</span></span>';
    return {
      prompt: `<div data-four-up-balanced><p>${notation}=㉮×㉱−㉯×㉰로 약속할 때, □에 알맞은 기약분수를 구하세요.</p><p class="u2p81-expression">${grid([a, null, c, d])}${second ? ` + ${grid(second)}` : ""} = ${mixed(total)}</p></div>`,
      answer: text(x, true),
      solution: `<ol><li>□가 있는 표의 계산은 ${mixed(a)}×${mixed(d)}−□×${mixed(c)}=${mixed(mul(a, d))}−□×${mixed(c)}입니다.</li>${second ? `<li>다른 표의 계산은 ${mixed(second[0])}×${mixed(second[3])}−${mixed(second[1])}×${mixed(second[2])}=${mixed(secondValue)}이므로 □가 있는 표의 값은 ${mixed(total)}−${mixed(secondValue)}=${mixed(sub(total, secondValue))}입니다.</li>` : ""}<li>□×${mixed(c)}=${mixed(crossed)}이므로 □=${mixed(crossed)}÷${mixed(c)}=${mixed(x)}입니다.</li></ol>`
    };
  }

  fixed("50-matrix", matrix,
    times(9, i => ({ first: [F(3 + i), F(1, 3 + i), F(2 + i % 3), F(1, 2)], second: null })),
    times(9, i => ({
      first: [F(11 + i, 3), F(2 + i, 13 + i), F(7 + i, 6), F(8 + i, 5)],
      second: [F(2, 3), F(1, 4 + i), F(3, 2), F(22 + i, 4)]
    })));

  function transport({ total, busPart, taxiRate, subwayBus, subwayTaxi }) {
    const taxiPart = mul(sub(ONE, busPart), taxiRate);
    const subwayPart = add(mul(busPart, subwayBus), mul(taxiPart, subwayTaxi));
    const leftPart = sub(ONE, add(add(busPart, taxiPart), subwayPart));
    const left = mul(F(total), leftPart);
    const taxiCondition = subwayTaxi[1] === 1 ? "택시로 간 거리 전체" : `택시로 간 거리의 ${frac(subwayTaxi)}에 해당하는 거리`;
    return item(
      `집에서 도서관으로 가는 거리의 ${frac(busPart)}만큼은 버스로 갔습니다. 다음에는 남은 거리의 ${frac(taxiRate)}만큼 택시를 탔습니다. 버스로 간 거리의 ${frac(subwayBus)}에 해당하는 거리와 ${taxiCondition}를 합한 만큼 지하철로 이동하고도 ${mixed(left)} km가 남았습니다. 집에서 도서관까지의 전체 거리는 몇 km인가요?`,
      `${total}km`, [
        `택시로 간 거리는 전체 거리의 (1−${frac(busPart)})×${frac(taxiRate)}=${frac(taxiPart)}입니다.`,
        `지하철로 간 거리는 전체 거리의 ${frac(busPart)}×${frac(subwayBus)}+${frac(taxiPart)}×${frac(subwayTaxi)}=${frac(subwayPart)}입니다.`,
        `남은 거리가 전체에서 차지하는 부분은 1−(${frac(busPart)}+${frac(taxiPart)}+${frac(subwayPart)})=${frac(leftPart)}입니다.`,
        `따라서 전체 거리는 ${mixed(left)}÷${frac(leftPart)}=${total}(km)입니다.`
      ]);
  }

  fixed("51-transport", transport,
    times(9, i => {
      const bus = 5 + i % 3, taxi = 3 + Math.floor(i / 3);
      return { total: 2 * bus * taxi, busPart: F(1, bus), taxiRate: F(1, taxi), subwayBus: F(1, 2), subwayTaxi: ONE };
    }),
    times(9, i => ({
      total: 30 + 8 * i, busPart: F(2, 7 + i % 3), taxiRate: F(2, 5 + i % 2),
      subwayBus: F(3, 5 + Math.floor(i / 3)), subwayTaxi: F(2, 3)
    })));

  function marbles({ total, shares, offsets }) {
    const unit = shares.reduce(add, F(0));
    const shifts = offsets.reduce((sum, n) => sum + n, 0);
    const have = shares.map((share, i) => add(mul(F(total), share), F(offsets[i]))[0]);
    const left = total - have.reduce((sum, n) => sum + n, 0);
    const role = ["첫째 학생", "둘째 학생", "셋째 학생"];
    const conditions = shares.map((share, i) => `${role[i]}은 전체의 ${frac(share)}보다 ${Math.abs(offsets[i])}개 ${offsets[i] > 0 ? "더" : "적게"} 가졌습니다.`).join(" ");
    const operations = offsets.map((n, i) => i ? ` ${n > 0 ? "+" : "−"} ${Math.abs(n)}` : (n < 0 ? "−" : "") + Math.abs(n)).join("");
    const leftoverIfNoShifts = left + shifts;
    return item(
      `학생 세 명이 구슬을 나누어 갖고 나니 ${left}개가 남았습니다. ${conditions} 첫째 학생이 가진 구슬은 몇 개인가요?`,
      `${have[0]}개`, [
        `구슬을 더하거나 빼기 전의 세 몫을 합하면 전체의 ${shares.map(frac).join("+")}=${frac(unit)}입니다.`,
        `세 몫에서 더하거나 뺀 수의 합은 ${operations}=${shifts}입니다. 조정 전 남는 개수는 ${left}${shifts < 0 ? "−" : "+"}${Math.abs(shifts)}=${leftoverIfNoShifts}(개)입니다.`,
        `전체에서 남는 분수는 1−${frac(unit)}=${frac(sub(ONE, unit))}이므로 전체 구슬은 ${leftoverIfNoShifts}÷${frac(sub(ONE, unit))}=${total}(개)입니다.`,
        `첫째 학생의 구슬은 ${total}×${frac(shares[0])}${offsets[0] < 0 ? "−" : "+"}${Math.abs(offsets[0])}=${have[0]}(개)입니다.`
      ]);
  }

  fixed("56-marbles", marbles,
    times(9, i => ({
      total: 24 + 12 * i, shares: [F(1, 3), F(1, 4), F(1, 6)], offsets: [1 + i % 4, 3 + i, -1 - i % 3]
    })),
    times(9, i => ({
      total: 200 + i * 20, shares: [F(2, 5), F(1, 4), F(3, 10)], offsets: [-2 - i, 12 + 2 * i, -6 - i % 3]
    })));

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }

  function unitFraction({ first, second }) {
    const [a, b] = [first[0], second[0]];
    const smallest = a * b / gcd(a, b);
    return item(
      `두 수 ${mixed(first)}, ${mixed(second)}에 각각 같은 단위분수를 곱했습니다. 각각의 곱을 기약분수로 나타냈더니 두 결과 모두 단위분수였습니다. 처음에 곱한 단위분수 중 가장 큰 것을 구하세요.`,
      `1/${smallest}`, [
        `${mixed(first)}=${frac(first)}, ${mixed(second)}=${frac(second)}입니다. 분자가 1인 기약분수를 만들려면 곱한 단위분수의 분모가 각 분수의 분자로 나누어떨어져야 합니다.`,
        `따라서 그 분모는 ${a}와 ${b}의 공배수입니다. 단위분수에서 분모가 작을수록 크므로 최소공배수 ${smallest}를 분모로 합니다.`,
        `확인하면 두 곱은 각각 ${frac(mul(first, F(1, smallest)))}, ${frac(mul(second, F(1, smallest)))}이므로 답은 ${frac(F(1, smallest))}입니다.`
      ]);
  }

  fixed("61-unit-fraction", unitFraction,
    times(9, i => ({ first: F(2 + i, 2 * i + 5), second: F(1, 7 + i) })),
    [[6, 8], [6, 9], [8, 12], [10, 15], [12, 18], [14, 21], [15, 25], [16, 24], [18, 27]]
      .map(([a, b], i) => ({ first: F(a, a % 5 === 0 ? 7 : 5), second: F(b, i % 2 ? 11 : 13) })));
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// Grade 5 fraction multiplication, nine questions in each variation pool.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const seq = (n, build) => Array.from({ length: n }, (_, i) => build(i));
  const fraction = (n,d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  function gcd(a,b) { while (b) [a,b]=[b,a%b]; return a; }
  const make = (text,answer,steps) => ({
    prompt: `<div data-four-up-balanced><p>${text}</p></div>`,
    answer, solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });
  const add = (id,build,easy,hard) => {
    pools[`5-2-u2-${id}`] = { easy:easy.map(build),hard:hard.map(build) };
  };

  function travelDistance({ speed, first, second }) {
    const distance1 = speed*first/60;
    const speed2 = speed*3/4;
    const distance2 = speed2*(second || 0)/60;
    const given = first>=60 ? `${Math.floor(first/60)}시간 ${first%60}분` : `${first}분`;
    return make(second
      ? `자동차가 시속 ${speed} km로 ${given} 동안 달렸습니다. 이후 처음 빠르기의 ${fraction(3,4)}로 ${second}분 동안 더 달렸습니다. 달린 거리는 모두 몇 km인가요?`
      : `한 시간에 ${speed} km를 달리는 자동차가 있습니다. 같은 빠르기로 ${given} 동안 달리면 몇 km를 가나요?`,
      `${distance1+distance2}km`, [
        `${given}은 ${fraction(first,60)}시간입니다. 처음에 달린 거리는 ${speed}×${fraction(first,60)}=${distance1}(km)입니다.`,
        ...(second ? [`두 번째 빠르기는 시속 ${speed}×${fraction(3,4)}=${speed2} km입니다. ${second}분 동안 ${speed2}×${fraction(second,60)}=${distance2}(km)를 갑니다.`,
          `거리를 더하면 ${distance1}+${distance2}=${distance1+distance2}(km)입니다.`] : [])
      ]);
  }
  add("practice-6-distance-similar",travelDistance,
    seq(9,i=>({speed:48+12*i,first:[15,20,30,40,45,50,75,80,90][i]})),
    seq(9,i=>({speed:60+12*i,first:[15,20,25,30,35,40,45,50,55][i],second:20+20*(i%3)})));

  function threeGroups({ total, groups, visitors }) {
    const [staff, trade, school]=groups;
    const remaining=[total];
    for(const [n,d] of groups) remaining.push(remaining.at(-1)*(d-n)/d);
    const afterEach=remaining.slice(0,-1).map((count,i)=>count-remaining[i+1]);
    const text=visitors ? `행사 참가자는 ${total+visitors}명입니다. 그중 마을 밖에서 온 ${visitors}명을 제외한 주민을 조사했습니다.`
      : `마을 주민은 모두 ${total}명입니다.`;
    return make(`${text} 주민의 ${fraction(...staff)}은 회사원입니다. 회사원이 아닌 주민 중 ${fraction(...trade)}은 상인이고, 회사원도 상인도 아닌 주민 중 ${fraction(...school)}은 학생입니다. 세 집단 어디에도 속하지 않는 마을 주민은 몇 명인가요?`,
      `${remaining[3]}명`, [
        ...(visitors ? [`먼저 마을 주민을 세면 ${total+visitors}−${visitors}=${total}(명)입니다.`] : []),
        ...["회사원","상인","학생"].map((label,i)=>`${label}은 ${remaining[i]}×${fraction(...groups[i])}=${afterEach[i]}(명)입니다. 이들을 제외하면 ${remaining[i]}−${afterEach[i]}=${remaining[i+1]}(명)이 남습니다.`)
      ]);
  }
  add("practice-17-three-groups-similar",threeGroups,
    seq(9,i=>({total:96+48*i,groups:[[1,2],[1,3],[1,2]],visitors:0})),
    seq(9,i=>({total:360+180*i,groups:[[2,5],[1,4],[1+(i%2),3]],visitors:21+7*i})));

  function fractionalMultiples({ a,b,d,first,last }) {
    const step=d*a/gcd(b,d*a);
    const count=Math.floor(last/step)-Math.floor((first-1)/step);
    const range = `${fraction(first,d)}, ${fraction(first+1,d)}, …, ${fraction(last,d)}`;
    return make(`다음 수 중에서 ${fraction(a,b)}에 자연수를 곱한 값으로 나타낼 수 있는 것은 모두 몇 개인가요? ${range}`,
      `${count}개`, [
        `분자가 □인 수를 ${fraction("□",d)}로 놓습니다. ${fraction(a,b)}에 어떤 자연수를 곱한 수와 같다고 놓고, 양쪽에 ${b}×${d}를 곱합니다. 따라서 ${b}×□가 ${a*d}의 배수여야 합니다.`,
        `따라서 □는 ${step}의 배수입니다. ${first}부터 ${last}까지에서 ${step}의 배수를 세면 ${count}개입니다.`
      ]);
  }
  add("practice-20-source-faithful-similar",fractionalMultiples,
    seq(9,i=>({a:1+(i%2),b:[3,5,4,7,6,9,8,11,10][i],d:2*[3,5,4,7,6,9,8,11,10][i],first:1,last:28+7*i})),
    seq(9,i=>({a:[3,2,4,3,5,4,5,6,7][i],b:[5,7,9,8,12,11,13,17,15][i],
      d:[12,15,21,10,18,22,21,27,20][i],first:18+3*i,last:133+16*i})));

  function inequality({ n,d,upper,lower }) {
    const candidates=seq(Math.ceil(n*upper/d),i=>i+1).filter(k=>d*k<n*upper && (!lower || d*k>=n*lower));
    const result=candidates.join(", ");
    const expr=`${fraction(n,d)} × ${fraction(1,"□")}`;
    const condition=lower ? `${fraction(1,upper)} &lt; ${expr} ≤ ${fraction(1,lower)}` : `${expr} &gt; ${fraction(1,upper)}`;
    return make(`□에 들어갈 수 있는 자연수를 모두 구하세요.<span style="display:block;margin-top:.3em;white-space:nowrap">${condition}</span>`,
      result, [
        `가운데 곱은 ${fraction(n,`${d}×□`)}입니다. 분자를 ${n}으로 맞추면 ${fraction(1,upper)}은 ${fraction(n,n*upper)}입니다.`,
        `가운데 곱이 이 분수보다 크려면 가운데 분모 ${d}×□는 ${n*upper}보다 작아야 합니다.`,
        ...(lower ? [`${fraction(1,lower)}는 ${fraction(n,n*lower)}입니다. 가운데 곱이 이 분수 이하가 되려면 ${d}×□는 ${n*lower} 이상이어야 합니다.`] : []),
        `${lower ? "두 조건을" : "이 조건을"} 적용해 가능한 자연수를 쓰면 ${result}입니다.`
      ]);
  }
  add("practice-25-inequality-similar",inequality,
    seq(9,i=>({n:1,d:4+i,upper:(4+i)*(2+i)+1+(i%2)})),
    seq(9,i=>({n:2+i%3,d:7+i,upper:(7+i)*(5+i),lower:12+3*i})));

  function reducedProduct({ p,q,lowD,highD,lowN,highN }) {
    const denoms=seq(highD-lowD+1,i=>i+lowD).filter(d=>p%d===0);
    const nums=seq(highN-lowN+1,i=>i+lowN).filter(n=>n%q===0);
    const terms=denoms.flatMap(d=>nums.filter(n=>gcd(n,d)===1).map(n=>[n,d]));
    if(!terms.length)throw new Error("A valid reduced fraction is required");
    const result=terms.map(([n,d])=>`${n}/${d}`).join(", ");
    const nWhole=Math.floor(p/q),nRemain=p%q;
    const expr=`${nWhole} ${fraction(nRemain,q)}`;
    return make(`${expr}을 어떤 기약분수와 곱했더니 자연수가 되었습니다. 기약분수의 분모는 ${lowD} 이상 ${highD} 이하이고 분자는 ${lowN} 이상 ${highN} 이하입니다. 가능한 기약분수를 모두 구하세요.`,
      result, [
        `대분수를 가분수로 바꾸면 ${fraction(p,q)}입니다. 곱해서 자연수가 되려면 기약분수의 분모는 ${p}의 약수, 분자는 ${q}의 배수여야 합니다.`,
        `범위에 드는 분모는 ${denoms.join(", ")}, 분자는 ${nums.join(", ")}입니다.`,
        `분자와 분모의 공약수가 1뿐인 것만 남기면 ${terms.map(([n,d])=>fraction(n,d)).join(", ")}입니다.`
      ]);
  }
  add("practice-62-coprime-fractions-similar",reducedProduct,
    [[12,5],[14,3],[15,4],[16,7],[18,5],[20,3],[21,4],[22,5],[24,7]].map(([p,q],i)=>({p,q,lowD:p,highD:p+4+i%2,lowN:1,highN:q*3+1})),
    [[24,5],[30,7],[36,5],[40,7],[42,5],[45,7],[48,5],[54,7],[60,7]].map(([p,q],i)=>({p,q,lowD:7+i%3,highD:Math.floor(p/2),lowN:q+1,highN:q*(5+i%2)+1})));
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// Fixed four-item difficulty pools for triangles and packing.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const list = (count, build) => Array.from({ length: count }, (_, i) => build(i));
  const make = (text, answer, steps) => ({
    prompt: `<div data-four-up-balanced><p>${text}</p></div>`,
    answer,
    solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });
  const add = (id, build, easy, hard) => {
    pools[id] = { easy: easy.map(build), hard: hard.map(build) };
  };

  function triangleLengths({ rods, perimeter, even, loose }) {
    const valid = new Map();
    for (let i = 0; i < rods.length - 2; i++) {
      for (let j = i + 1; j < rods.length - 1; j++) {
        for (let k = j + 1; k < rods.length; k++) {
          const a = rods[i], b = rods[j], c = rods[k], total = a + b + c;
          if (a + b <= c) continue;
          if (perimeter && !(perimeter[0] <= total && total <= perimeter[1])) continue;
          if (even && total % 2) continue;
          valid.set(`${a}, ${b}, ${c}`, c);
        }
      }
    }
    const longest = [...new Set(valid.values())].sort((a, b) => a - b);
    const grouped = longest.map(c => [c, [...valid].filter(([, side]) => side === c).map(([combo]) => combo)]);
    const boundary = perimeter ? ` 둘레가 ${perimeter[0]} cm 이상 ${perimeter[1]} cm 이하인 것만 셉니다.`
      : even ? " 둘레의 길이를 cm로 나타냈을 때 짝수인 것만 셉니다." : "";
    const request = loose ? "서로 다른 삼각형은 모두 몇 개인가요?" : "서로 다른 삼각형은 모두 몇 가지인가요?";
    const pieces = loose ? "선분" : "나무 도막";
    return make(`길이가 ${rods.map(n => `${n} cm`).join(", ")}인 ${pieces}이 있습니다. 이 중 세 개를 골라 삼각형을 만듭니다. 세 변의 길이가 같은 삼각형은 한 가지로 봅니다.${boundary} ${request}`,
      `${valid.size}${loose ? "개" : "가지"}`, [
        "가장 긴 변을 하나씩 고릅니다. 짧은 두 변의 길이의 합이 가장 긴 변보다 커야 삼각형이 됩니다.",
        ...(perimeter ? [`세 변의 합이 ${perimeter[0]} cm 이상 ${perimeter[1]} cm 이하인 조합만 남깁니다.`]
          : even ? ["세 변의 합이 짝수인 조합만 남기고, 세 길이가 같은 조합은 한 번만 셉니다."] : []),
        `가장 긴 변이 ${grouped.map(([c, combos]) => `${c} cm일 때 ${combos.length}가지`).join(", ")}입니다.`,
        `가능한 세 변의 길이는 ${[...valid.keys()].map(combo => `(${combo})`).join(", ")}입니다. 모두 ${valid.size}가지입니다.`
      ]);
  }

  add("5-2-u3-t1-2", triangleLengths,
    [[3, 5, 7, 10, 13], [4, 5, 7, 11, 14], [5, 6, 9, 13, 16], [4, 7, 8, 9, 12]]
      .map(rods => ({ rods, loose: true })),
    [{ rods: [3, 5, 7, 8, 11, 13], perimeter: [17, 24] }, { rods: [4, 6, 7, 9, 11, 15], perimeter: [19, 29] },
      { rods: [3, 6, 8, 10, 12, 17], perimeter: [22, 30] }, { rods: [5, 7, 8, 11, 13, 16], perimeter: [25, 33] }]
      .map(input => ({ ...input, loose: true })));

  add("5-2-u3-t2-2", triangleLengths,
    [[3, 4, 5, 11], [3, 4, 5, 8], [3, 4, 5, 7], [4, 5, 7, 8]].map(rods => ({ rods })),
    [[3, 3, 5, 6, 8, 9], [4, 4, 4, 7, 9, 10], [3, 5, 5, 7, 8, 12], [4, 6, 6, 6, 9, 11]]
      .map(rods => ({ rods, even: true })));

  function triangleAngles({ choices, third }) {
    const pairs = [];
    for (let i = 0; i < choices.length - 1; i++) {
      for (let j = i + 1; j < choices.length; j++) {
        const a = choices[i], b = choices[j], c = 180 - a - b;
        if (c <= 0 || (third && !(third[0] <= c && c <= third[1]))) continue;
        pairs.push([a, b, c]);
      }
    }
    const extras = third ? ` 나머지 한 각의 크기는 ${third[0]}° 이상 ${third[1]}° 이하입니다.` : "";
    return make(`길이가 정해진 한 변의 양 끝 각을 ${choices.map(a => `${a}°`).join(", ")} 중 서로 다른 두 각으로 정해 삼각형을 그리려고 합니다.${extras} 모양과 크기가 서로 다른 삼각형은 모두 몇 가지인가요?`,
      `${pairs.length}가지`, [
        "두 각의 합이 180°보다 작으면 나머지 한 각의 크기는 180°에서 그 합을 뺀 값입니다. 양 끝 각의 순서만 바꾸면 같은 삼각형이 됩니다.",
        ...(third ? [`나머지 각이 ${third[0]}° 이상 ${third[1]}° 이하이려면 양 끝 각의 합이 ${180 - third[1]}° 이상 ${180 - third[0]}° 이하여야 합니다.`] : []),
        `가능한 양 끝 각은 ${pairs.map(([a, b]) => `(${a}°, ${b}°)`).join(", ")}이므로 ${pairs.length}가지입니다.`
      ]);
  }
  add("5-2-u3-t1-3", triangleAngles,
    [[25, 40, 68, 112], [30, 45, 70, 145], [50, 70, 100, 131], [45, 55, 125, 150]].map(choices => ({ choices })),
    [{ choices: [20, 35, 50, 65, 85, 110], third: [35, 80] }, { choices: [24, 36, 48, 72, 96, 120], third: [32, 65] },
      { choices: [30, 42, 57, 72, 81, 108], third: [20, 44] }, { choices: [26, 40, 54, 75, 94, 118], third: [36, 65] }]);

  function thirdSide({ a, b, perimeter }) {
    const difference = Math.abs(a - b), total = a + b;
    const low = Math.max(difference + 1, perimeter ? perimeter[0] - total : 1);
    const high = Math.min(total - 1, perimeter ? perimeter[1] - total : total - 1);
    const count = high - low + 1;
    return make(`삼각형의 두 변의 길이는 ${a} cm와 ${b} cm입니다.${perimeter ? ` 둘레는 ${perimeter[0]} cm 이상 ${perimeter[1]} cm 이하입니다.` : ""} 나머지 한 변의 길이를 자연수 cm로 나타낼 때 가능한 값은 모두 몇 개인가요?`,
      `${count}개`, [
        `나머지 변의 길이는 두 변의 차 ${difference} cm보다 크고, 두 변의 합 ${total} cm보다 작아야 합니다.`,
        ...(perimeter ? [`둘레에서 알려진 두 변의 합 ${total} cm를 빼면 나머지 변은 ${perimeter[0] - total} cm 이상 ${perimeter[1] - total} cm 이하입니다.`] : []),
        `조건을 모두 만족하는 자연수는 ${low}부터 ${high}까지입니다. ${high}−${low}+1=${count}(개)입니다.`
      ]);
  }
  add("5-2-u3-t2", thirdSide,
    [[4, 2], [5, 3], [6, 4], [7, 5]].map(([a, b]) => ({ a, b })),
    [{ a: 14, b: 9, perimeter: [29, 40] }, { a: 18, b: 12, perimeter: [42, 61] },
      { a: 21, b: 13, perimeter: [39, 56] }, { a: 25, b: 14, perimeter: [55, 82] }]);
  const product = dimensions => dimensions.reduce((a, b) => a * b, 1);

  function exactPacking({ object, carton }) {
    const capacity = product(carton) / product(object);
    const [a,b,c] = object;
    const [cols,rows,layers] = carton.map((length, i) => length / object[i]);
    return make(`가로·세로·높이가 각각 ${carton.join(" cm, ")} cm인 큰 상자에, 세 모서리의 길이가 ${a} cm, ${b} cm, ${c} cm인 물건을 넣습니다. 방향을 바꾸어 넣을 수 있을 때 최대 몇 개를 넣을 수 있나요?`,
      `${capacity}개`, [
        `가로 방향으로 ${cols}개, 세로 방향으로 ${rows}개씩 놓고 같은 층을 ${layers}층 쌓으면 빈틈이 없습니다.`,
        `${cols}×${rows}×${layers}=${capacity}(개)입니다. 빈틈 없이 채웠으므로 더 넣을 수 없습니다.`
      ]);
  }

  function mixedPacking({ object, carton }) {
    const [a,b,c]=object;
    const [width,depth,height]=carton;
    const perLayer = (x,y) => [Math.floor(width/x), Math.floor(depth/y)];
    const counts = (x,y) => product(perLayer(x,y));
    const bottom = counts(b,c) >= counts(c,b) ? [b,c] : [c,b];
    const top = counts(a,b) >= counts(b,a) ? [a,b] : [b,a];
    const layers = height - a;
    const capacity=Math.floor(product(carton)/product(object));
    const [cols1,rows1]=perLayer(...bottom);
    const [cols2,rows2]=perLayer(...top);
    if (layers!==c || cols1*rows1+cols2*rows2!==capacity) throw new Error("The mixed layers must reach the volume bound");
    return make(`가로 ${width} cm, 세로 ${depth} cm, 높이 ${height} cm인 직육면체 상자에 ${a} cm×${b} cm×${c} cm인 직육면체 물건을 넣습니다. 각 물건을 돌려 방향을 바꾸어도 될 때, 서로 겹치지 않게 최대 몇 개를 넣을 수 있나요?`,
      `${capacity}개`, [
        `상자의 부피는 ${product(carton)} cm³이고 물건 한 개의 부피는 ${product(object)} cm³입니다. ${capacity+1}개의 부피는 ${(capacity+1)*product(object)} cm³이므로 ${capacity}개가 최대 한도입니다.`,
        `아래 ${a} cm 층에는 가로·세로가 ${bottom[0]} cm와 ${bottom[1]} cm가 되게 놓아 ${cols1}×${rows1}=${cols1*rows1}(개)를 넣습니다.`,
        `남은 ${c} cm 층에는 물건을 돌려 가로·세로가 ${top[0]} cm와 ${top[1]} cm가 되게 놓습니다. ${cols2}×${rows2}=${cols2*rows2}(개)를 넣습니다.`,
        `두 층에 ${cols1*rows1}+${cols2*rows2}=${capacity}(개)를 넣을 수 있습니다. 부피로 구한 한도와 같으므로 최대는 ${capacity}개입니다.`
      ]);
  }
  const simpleA = [[[2,4,5],[12,12,10]], [[3,4,7],[9,16,14]], [[2,5,6],[8,10,24]], [[3,5,7],[15,10,21]]];
  const simpleB = [[[2,3,5],[10,15,10]], [[2,4,7],[8,12,14]], [[3,5,6],[9,25,12]], [[3,6,8],[12,18,24]]];
  const complexA = [[[3,5,7],[15,15,10]], [[3,4,7],[15,16,10]], [[4,5,7],[15,16,11]], [[3,7,8],[14,18,11]]];
  const complexB = [[[3,5,8],[15,18,11]], [[3,4,5],[16,21,8]], [[5,6,7],[15,18,12]], [[3,5,9],[15,20,12]]];
  const packCases = rows => rows.map(([object, carton]) => ({ object, carton }));
  for (const [id, easy, hard] of [
    ["5-2-u5-check108-q8-packing-synthetic", simpleA, complexA],
    ["5-2-u5-t4-3", simpleB, complexB]
  ]) {
    pools[id] = { easy: packCases(easy).map(exactPacking), hard: packCases(hard).map(mixedPacking) };
  }
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 초등 심화 5-2 소수의 곱셈. 분류표의 고정 문항 수를 난이도별로 적용한다.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const times = (length, build) => Array.from({ length }, (_, i) => build(i));

  function decimal(value, places = 2, keepZeros = false) {
    const scale = 10 ** places;
    const magnitude = Math.abs(value);
    const whole = Math.floor(magnitude / scale);
    const fraction = String(magnitude % scale).padStart(places, "0");
    const tail = places === 0 ? "" : keepZeros ? fraction : fraction.replace(/0+$/, "");
    return `${value < 0 ? "−" : ""}${whole}${tail ? "." + tail : ""}`;
  }

  function item(prompt, answer, steps, extra = "") {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${extra}</div>`,
      answer,
      solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
    };
  }

  function register(suffix, length, build) {
    pools[`5-2-u4-${suffix}`] = {
      easy: times(length, i => build(i, false)),
      hard: times(length, i => build(i, true))
    };
  }

  function mixed(i, hard) {
    const x = hard ? 513 + 17 * i : 260 + 10 * i;
    const y = hard ? 135 + i * 5 : 250;
    const z = hard ? 48 + i * 7 : 400;
    const first = decimal(x * y * z, 6);
    const a = (hard ? 451 : 250) + 19 * i, b = (hard ? 236 : 110) + 7 * i;
    const c = (hard ? 127 : 200) + 11 * i, d = (hard ? 87 : 30) + 3 * i;
    const secondMiddle = hard ? a - b + d : a - b;
    const second = decimal(secondMiddle * c, 4);
    const e = (hard ? 38 : 16) + i, f = (hard ? 19 : 9) + (i % 3);
    const g = (hard ? 162 : 140) + 17 * i;
    const j = (hard ? 21 : 10) + 3 * i;
    const thirdMiddle = (e - f) * 100 + (hard ? -j : j);
    const third = decimal(thirdMiddle * g, 4);
    const k = (hard ? 331 : 180) + 9 * i, m = (hard ? 265 : 310) + 11 * i;
    const n = (hard ? 144 : 230) + 4 * i, s = (hard ? 86 : 50) + 5 * i;
    const fourth = decimal(k * (m - n) * s, 6);
    const expressions = [
      `${decimal(x)}×${decimal(y)}×${decimal(z)}`,
      hard ? `${decimal(c)}×${decimal(a)}−${decimal(b)}×${decimal(c)}+${decimal(d)}×${decimal(c)}`
        : `${decimal(a)}×${decimal(c)}−${decimal(b)}×${decimal(c)}`,
      `(${e}−${f})×${decimal(g)}${hard ? "−" : "+"}${decimal(j)}×${decimal(g)}`,
      `(${decimal(k)}×${decimal(m)}−${decimal(k)}×${decimal(n)})×${decimal(s)}`
    ];
    const firstSteps = hard
      ? `${decimal(x)}×${decimal(y)}=${decimal(x * y, 4)}이므로 이 수와 ${decimal(z)}의 곱은 ${first}입니다.`
      : `${decimal(y)}×${decimal(z)}=10으로 묶어 계산하면 ${decimal(x)}×10=${first}입니다.`;
    return item("다음 네 식의 값을 차례대로 구하세요.", `(${[first, second, third, fourth].join(", ")})`, [
      firstSteps,
      `공통으로 곱해진 수 ${decimal(c)}로 묶으면 ${decimal(secondMiddle)}×${decimal(c)}=${second}입니다.`,
      `괄호 안은 ${e - f}입니다. 두 항을 공통 인수 ${decimal(g)}로 묶으면 ${decimal(thirdMiddle)}×${decimal(g)}=${third}입니다.`,
      `두 곱을 공통 인수 ${decimal(k)}로 묶어 ${decimal(k)}×(${decimal(m)}−${decimal(n)})×${decimal(s)}=${fourth}입니다.`
    ], expressions.map((expression, ix) => `<div>(${ix + 1}) ${expression}</div>`).join(""));
  }
  register("e2-mission-1", 9, mixed);

  function hundredths(i, hard) {
    const a = (hard ? 121 : 125) + i * (hard ? 13 : 5);
    const b = (hard ? 163 : 230) + i * (hard ? 15 : 10);
    const c = hard ? 34 + i % 3 : 20 + 10 * (i % 3);
    const d = hard ? 45 + i % 3 : 40 + 10 * (i % 2);
    const digit = (hard ? 9 - i : i + 1) % 10;
    const lower = a * c, upper = b * d;
    const first = Math.floor(lower / 10) + 1;
    const last = Math.ceil(upper / 10) - 1;
    const start = first + (digit - first % 10 + 10) % 10;
    const end = last - (last % 10 - digit + 10) % 10;
    const count = Math.floor((end - start) / 10) + 1;
    return item(`${decimal(a)}×${decimal(c, 1)}의 값보다 크고 ${decimal(b)}×${decimal(d, 1)}의 값보다 작은 수 중, 소수 둘째 자리까지 나타낼 수 있고 그 자리의 숫자가 ${digit}인 수는 모두 몇 개인가요?`, `${count}개`, [
      `두 곱은 각각 ${decimal(lower, 3)}과 ${decimal(upper, 3)}입니다. 두 끝의 값은 포함하지 않습니다.`,
      `조건에 맞는 첫 수는 ${decimal(start, 2, true)}, 마지막 수는 ${decimal(end, 2, true)}입니다. 소수 둘째 자리 숫자를 그대로 두려면 0.1씩 증가해야 합니다.`,
      `(${decimal(end, 2, true)}−${decimal(start, 2, true)})÷0.1+1=${count}이므로 모두 ${count}개입니다.`
    ]);
  }
  register("e2-mission-2", 9, hundredths);

  function recoverProduct(i, hard) {
    const divisor = hard ? 337 + 63 * i : 140 + 25 * i;
    const quotient = hard ? 237 + 18 * i : 200 + 100 * i;
    const remainder = hard ? 11 + 4 * i : 2500 + 125 * i;
    const restored = divisor * quotient + remainder;
    const answer = decimal(restored * divisor, 6);
    const d = decimal(divisor), q = decimal(quotient, 2, hard), r = decimal(remainder, 4);
    const quotientScale = hard ? "소수 둘째 자리" : "자연수";
    return item(`어떤 수와 ${d}의 곱을 구해야 하는데 잘못하여 처음 수를 ${d}로 나누었습니다. 몫을 ${quotientScale}까지 구했더니 몫은 ${q}, 나머지는 ${r}입니다. 바르게 계산한 값을 구하세요.`, answer, [
      `처음 수는 나누는 수와 몫을 곱한 뒤 나머지를 더하면 구할 수 있습니다.`,
      `${d}×${q}+${r}=${decimal(restored, 4)}이므로 처음 수는 ${decimal(restored, 4)}입니다.`,
      `바르게 계산하면 ${decimal(restored, 4)}×${d}=${answer}입니다.`
    ]);
  }
  register("e2-mission-3", 9, recoverProduct);

  function distanceGap(i, hard) {
    if (!hard) {
      const car = 302 + 7 * i, bus = 280 + 4 * i, laps = 3 + i % 4;
      return item(`승용차는 30분에 ${decimal(car, 1)} km, 버스는 30분에 ${decimal(bus, 1)} km를 일정한 빠르기로 달립니다. 두 차가 동시에 같은 곳에서 같은 방향으로 출발했습니다. ${laps * 30}분 뒤 두 차 사이의 거리는 몇 km인가요?`, `${decimal((car - bus) * laps, 1)}km`, [
        `30분에 두 차가 달리는 거리의 차는 ${decimal(car, 1)}−${decimal(bus, 1)}=${decimal(car - bus, 1)}(km)입니다.`,
        `${laps * 30}분은 30분의 ${laps}배이므로, 두 차 사이의 거리는 ${decimal(car - bus, 1)}×${laps}=${decimal((car - bus) * laps, 1)}(km)입니다.`
      ]);
    }
    const car = 649 + i * 24, bus = 194 + i * 7, elapsed = 117 + i * 12, stopped = 15 + (i % 3) * 6;
    const carMeters = car * elapsed * 5 / 3, busMeters = bus * (elapsed - stopped) * 20 / 3;
    const answer = decimal(Math.abs(carMeters - busMeters), 3);
    return item(`승용차는 1시간에 ${decimal(car, 1)} km, 버스는 15분에 ${decimal(bus, 1)} km를 일정한 빠르기로 달립니다. 두 차가 동시에 같은 곳에서 같은 방향으로 출발했습니다. 출발한 지 ${elapsed}분 뒤까지 버스는 모두 ${stopped}분간 정차했고, 승용차는 쉬지 않고 달렸습니다. 이때 두 차 사이의 거리는 몇 km인가요?`, `${answer}km`, [
      `승용차는 60분당 ${decimal(car, 1)} km를 ${elapsed}분 동안 달렸으므로 ${decimal(car, 1)}×(${elapsed}÷60)=${decimal(carMeters, 3)}(km)를 이동했습니다.`,
      `버스가 달린 시간은 ${elapsed}−${stopped}=${elapsed - stopped}(분)입니다. 이동한 거리는 ${decimal(bus, 1)}×(${elapsed - stopped}÷15)=${decimal(busMeters, 3)}(km)입니다.`,
      `이동한 거리의 차는 ${answer} km입니다.`
    ]);
  }
  register("e2-mission-4", 9, distanceGap);

  function omittedPoint(i, hard) {
    const a = hard ? 5123 + 246 * i : 2100 + 300 * i;
    const b = hard ? 2370 + 520 * i : 1900 + 200 * i;
    const factor = hard ? 1000 : 10;
    const total = a + b, wrong = a * factor - b;
    const aa = decimal(a, 3, hard), bb = decimal(b, 3), ss = decimal(total, 3), ww = decimal(wrong, 3);
    const answer = decimal(a * b, 6);
    const places = hard ? "가는 소수 세 자리 수이고 나는 소수 두 자리 수입니다." : "가와 나는 모두 소수 한 자리 수입니다.";
    return item(`${places} 두 수의 합은 ${ss}입니다. 가에서 나를 빼는 계산에서 가의 소수점만 빠뜨렸더니 계산 결과는 ${ww}입니다. 가와 나의 곱을 구하세요.`, answer, [
      `가의 소수점을 빼면 가의 ${factor}배가 됩니다. 잘못 구한 값은 가의 ${factor}배에서 나를 뺀 값입니다.`,
      `여기에 가와 나의 합을 더하면 나는 없어지고 가의 ${factor + 1}배가 남습니다. ${ww}+${ss}=${decimal(a * (factor + 1), 3)}입니다.`,
      `가는 ${decimal(a * (factor + 1), 3)}÷${factor + 1}=${aa}이고, 나는 ${ss}−${aa}=${bb}입니다.`,
      `두 수의 곱은 ${aa}×${bb}=${answer}입니다.`
    ]);
  }
  register("e2-mission-5", 9, omittedPoint);

  function decimalProductCount(i, hard) {
    const factor = hard ? 12 + 2 * i : 15 + 10 * (i % 4);
    const lo = hard ? 24 + 3 * i : 9 + 5 * i, hi = hard ? 99 + 12 * i : 38 + 9 * i;
    const candidates = [];
    const answers = [];
    for (let n = 1; n * factor < hi * 10; n++) {
      if (n % 10 === 0 || (hard ? n * factor < lo * 10 : n * factor <= lo * 10)) continue;
      candidates.push(n);
      if ((n * factor) % 10 === 0 && (n * factor) % 100 !== 0) answers.push(n);
    }
    const lowerWord = hard ? " 이상이고" : "보다 크고";
    return item(`${decimal(factor, 1)}에 정수가 아닌 소수 한 자리 수 □를 곱했더니 ${decimal(lo, 1)}${lowerWord} ${decimal(hi, 1)}보다 작은 수가 됩니다. 곱도 정수가 아닌 소수 한 자리 수일 때, □에 들어갈 수 있는 수는 모두 몇 개인가요?`, `${answers.length}개`, [
      `범위 조건에 맞는 정수가 아닌 소수 한 자리 수는 ${decimal(candidates[0], 1)}부터 ${decimal(candidates[candidates.length - 1], 1)}까지에서 정수를 제외한 수입니다.`,
      `소수점을 빼고 ${factor}와 □의 10배를 곱하면 실제 곱의 100배입니다. 이 값이 10의 배수이면서 100의 배수가 아닐 때 실제 곱이 정수가 아닌 소수 한 자리 수가 됩니다.`,
      `이에 맞는 □는 ${answers.map(n => decimal(n, 1)).join(", ")}이므로 ${answers.length}개입니다.`
    ]);
  }
  register("e2-mission-6", 9, decimalProductCount);

  function commonFactor(i, hard) {
    const a = (hard ? 1925 : 1250) + i * (hard ? 152 : 125);
    const b = hard ? 1655 + i * 119 : 2750 - i * 125;
    const c = 375 + i * 63;
    const k = 3 + i;
    const removed = 280 + i * 35;
    const middle = a + b - (hard ? removed : 0);
    const answer = decimal(middle * k * c, 4);
    const expression = hard
      ? `${decimal(a)}×${k}×${decimal(c)}+${decimal(c)}×${decimal(b)}×${k}−${k}×${decimal(removed)}×${decimal(c)}`
      : `${decimal(a)}×${k}×${decimal(c)}+${decimal(b)}×${k}×${decimal(c)}`;
    const grouped = `(${decimal(a)}+${decimal(b)}${hard ? "−" + decimal(removed) : ""})×${k}×${decimal(c)}`;
    return item("다음 식의 값을 구하세요.", answer, [
      `공통으로 곱하는 수는 ${k}, ${decimal(c)}입니다. 곱하는 순서를 바꾸어 공통인 두 수를 묶습니다.`,
      `${grouped}=${decimal(middle)}×${k}×${decimal(c)}=${answer}입니다.`
    ], `<div>${expression}</div>`);
  }
  register("t1-3", 4, commonFactor);

  function distribution(i, hard) {
    const unit = (hard ? 19 : 8) + i * 3;
    const x = (hard ? 38 : 16) + i * 11;
    const y = (hard ? 21 : 9) + i * 4;
    const z = 16 + i * 5;
    const combined = hard ? 2 * x + 3 * y - 5 * z : x + 2 * y;
    const answer = decimal(unit * combined);
    const expression = hard
      ? `${decimal(x)}×${2 * unit}+${decimal(y)}×${3 * unit}−${decimal(z)}×${5 * unit}`
      : `${decimal(x)}×${unit}+${decimal(y)}×${2 * unit}`;
    const inside = hard ? `2×${decimal(x)}+3×${decimal(y)}−5×${decimal(z)}` : `${decimal(x)}+2×${decimal(y)}`;
    return item("다음 식의 값을 구하세요.", answer, [
      hard
        ? `수 ${2 * unit}, ${3 * unit}, ${5 * unit}의 크기는 각각 ${unit}의 2배, 3배, 5배입니다.`
        : `${2 * unit}=${unit}×2입니다.`,
      `공통으로 곱하는 수를 묶으면 ${unit}×(${inside})=${unit}×${decimal(combined)}=${answer}입니다.`
    ], `<div>${expression}</div>`);
  }
  register("t2-6", 4, distribution);

  function areaDifference(i, hard) {
    const side = (hard ? 78 : 45) + i * (hard ? 11 : 9);
    const add = (hard ? 35 : 12) + i * (hard ? 5 : 4);
    const cut = hard ? 13 + i * 3 : 0;
    const increased = (side + add) * (side - cut) - side * side;
    const answer = decimal(side, 1);
    const change = hard ? `가로를 ${decimal(add, 1)} cm 늘리고 세로를 ${decimal(cut, 1)} cm 줄여서` : `가로만 ${decimal(add, 1)} cm 늘여`;
    const prompt = `정사각형의 ${change} 직사각형을 만들었습니다. 새 직사각형의 넓이는 처음보다 ${decimal(increased)} cm² 넓습니다. 처음 정사각형의 한 변은 몇 cm인가요?`;
    if (!hard) {
      return item(prompt, `${answer}cm`, [
        `늘어난 부분은 가로가 ${decimal(add, 1)} cm이고 세로가 처음 정사각형의 한 변과 같은 직사각형입니다.`,
        `그러므로 처음 한 변은 ${decimal(increased)}÷${decimal(add, 1)}=${answer}(cm)입니다.`
      ]);
    }
    return item(prompt, `${answer}cm`, [
      `처음 정사각형에서 가로를 늘리면 한 변의 길이에 ${decimal(add, 1)}를 곱한 만큼 넓이가 늘어납니다. 그 상태에서 세로를 ${decimal(cut, 1)} cm 줄이면, 줄어든 부분의 가로는 처음 한 변보다 ${decimal(add, 1)} cm 더 깁니다.`,
      `따라서 실제 늘어난 넓이는 처음 한 변의 길이와 ${decimal(add - cut, 1)}의 곱에서, 모서리 직사각형의 넓이 ${decimal(add, 1)}×${decimal(cut, 1)}=${decimal(add * cut)}(cm²)를 뺀 값입니다.`,
      `처음 한 변은 (${decimal(increased)}+${decimal(add * cut)})÷${decimal(add - cut, 1)}=${answer}(cm)입니다.`
    ]);
  }
  register("t1-8", 4, areaDifference);

  function tunnelTime(i, hard) {
    const train = (hard ? 168 : 120) + i * (hard ? 22 : 20);
    if (!hard) {
      const interval = 112 + i * 16;
      const duration = 2 + i;
      const moved = interval * duration * 10;
      const answer = decimal(moved - train, 3);
      return item(`10분 동안 ${decimal(interval, 1)} km를 달리는 기차가 터널 입구에 진입해 완전히 빠져나오는 데 ${duration}분이 걸렸습니다. 기차의 길이가 ${train} m일 때, 터널의 길이는 몇 km인가요?`, `${answer}km`, [
        `1분에 ${decimal(interval, 1)}÷10=${decimal(interval)}(km)를 가므로 ${duration}분에 ${decimal(moved, 3)} km를 이동합니다.`,
        `완전히 통과할 때까지 이동한 거리는 터널 길이와 기차 길이의 합입니다. ${train} m는 ${decimal(train, 3)} km이므로 터널은 ${decimal(moved, 3)}−${decimal(train, 3)}=${answer}(km)입니다.`
      ]);
    }
    const speed = 18 + 3 * i, firstTime = 42 + 8 * i, secondTime = 69 + 11 * i;
    const firstLength = speed * firstTime - train, secondMoved = speed * secondTime;
    const answer = decimal(secondMoved - train, 3);
    return item(`길이가 ${train} m인 기차가 일정한 빠르기로 두 터널을 지납니다. 길이가 ${firstLength} m인 첫 터널을 완전히 통과하는 데 ${firstTime}초, 둘째 터널을 완전히 통과하는 데 ${secondTime}초가 걸렸습니다. 둘째 터널의 길이는 몇 km인가요?`, `${answer}km`, [
      `첫 터널을 완전히 통과하는 동안 기차 앞부분은 ${firstLength}+${train}=${firstLength + train}(m) 이동합니다.`,
      `기차는 1초에 ${firstLength + train}÷${firstTime}=${speed}(m)를 가므로 둘째 터널을 통과하는 동안 ${speed}×${secondTime}=${secondMoved}(m)를 이동합니다.`,
      `기차 길이를 빼면 둘째 터널은 ${secondMoved}−${train}=${secondMoved - train}(m), 즉 ${answer} km입니다.`
    ]);
  }
  register("t1-9", 4, tunnelTime);
})(typeof window === "undefined" ? globalThis : window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
