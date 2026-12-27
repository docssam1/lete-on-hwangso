
try {
// 5-2 합동과 대칭의 원문 단일 유형. 검산한 동형 문항의 도형을 회색 인쇄용으로 재구성했다.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  Object.assign(pools, {
  "5-2-u3-e3-mission-1-scope": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>두 삼각형 ㄱㄴㄷ과 ㄹㄴㅁ은 합동인 이등변삼각형입니다. ㄱㄴ=ㄱㄷ이고 ㄹㄴ=ㄹㅁ입니다. 그림에서 주어진 각의 크기를 이용하여 ∠ㄱㄹㅅ의 크기를 구하세요.</p><svg viewBox=\"95.92 -5.17 319 359\" role=\"img\" aria-label=\"합동인 이등변삼각형 두 개, 74도와 88도 조건, 교점 ㅅ과 교점 ㅂ\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"170\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"124.9176\" y1=\"263.97743\" x2=\"395.0824\" y2=\"263.97743\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"124.9176\" y1=\"263.97743\" x2=\"354.03086\" y2=\"120.8117\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"395.0824\" y1=\"263.97743\" x2=\"354.03086\" y2=\"120.8117\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"244.00895\" y1=\"40\" x2=\"395.0824\" y2=\"263.97743\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"395.0824\" y1=\"263.97743\" x2=\"253.4377\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"244.00895\" y1=\"40\" x2=\"253.4377\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"124.9176\" y1=\"263.97743\" x2=\"244.00895\" y2=\"40\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-dasharray: 5px, 5px; stroke-linecap: round;\"></line></g><path d=\"M359.2679022770173 139.075691573277 A19 19 0 0 1 337.9179422448575 130.88015973404134\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><path d=\"M268.83022 263.97743 A17 17 0 0 1 252.4236354930576 280.9670697269807\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><text x=\"114.9176\" y=\"253.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"376.0824\" y=\"285.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"366.03086\" y=\"125.8117\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"223.00895\" y=\"29\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"225.4377\" y=\"330\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"234.83022\" y=\"254.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅅ</text><text x=\"257.12046\" y=\"205.36718\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"372.03086\" y=\"104.8117\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">74°</text><text x=\"283.83022\" y=\"311.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">88°</text></svg></div>",
        "answer": "30°",
        "solution": "<p>먼저 두 합동 이등변삼각형의 꼭짓각을 구합니다.</p><ol><li>△ㄱㄴㄷ에서 밑각은 각각 74°이므로 꼭짓각 ∠ㄴㄱㄷ은 180°−2×74°=32°입니다.</li><li>합동인 △ㄹㄴㅁ의 꼭짓각 ∠ㄴㄹㅁ도 32°입니다. 또 ㄹ, ㅅ, ㅁ은 한 직선 위에 있으므로 ∠ㄹㅅㄴ은 88°와 일직선 위의 이웃한 각이므로 180°−88°=92°입니다.</li><li>△ㄹㄴㅅ에서 ∠ㄹㄴㅅ=180°−32°−92°=56°입니다. ㄴ, ㅅ, ㄱ이 한 직선 위이므로 ∠ㄱㄴㄹ도 56°입니다.</li><li>합동인 이등변삼각형의 같은 변 ㄱㄴ=ㄹㄴ이므로 △ㄱㄴㄹ의 두 밑각은 각각 62°입니다. 따라서 ∠ㄱㄹㅅ=62°−32°=<b>30°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"95.92 -5.17 319 359\" role=\"img\" aria-label=\"합동인 이등변삼각형 두 개, 74도와 88도 조건, 교점 ㅅ과 교점 ㅂ, 정답 30도 표시\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"195\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"124.9176\" y1=\"263.97743\" x2=\"395.0824\" y2=\"263.97743\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"124.9176\" y1=\"263.97743\" x2=\"354.03086\" y2=\"120.8117\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"395.0824\" y1=\"263.97743\" x2=\"354.03086\" y2=\"120.8117\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"244.00895\" y1=\"40\" x2=\"395.0824\" y2=\"263.97743\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"395.0824\" y1=\"263.97743\" x2=\"253.4377\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"244.00895\" y1=\"40\" x2=\"253.4377\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"124.9176\" y1=\"263.97743\" x2=\"244.00895\" y2=\"40\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-dasharray: 5px, 5px; stroke-linecap: round;\"></line></g><path d=\"M359.2679022770173 139.075691573277 A19 19 0 0 1 337.9179422448575 130.88015973404134\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><path d=\"M268.83022 263.97743 A17 17 0 0 1 252.4236354930576 280.9670697269807\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><path d=\"M232.27212727889335 62.07367192864193 A25 25 0 0 0 244.88141578037158 64.98477143105536\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.2px;\"></path><text x=\"195.00895\" y=\"78\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">30°</text><text x=\"114.9176\" y=\"253.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"376.0824\" y=\"285.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"366.03086\" y=\"125.8117\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"223.00895\" y=\"29\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"225.4377\" y=\"330\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"234.83022\" y=\"254.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅅ</text><text x=\"257.12046\" y=\"205.36718\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"372.03086\" y=\"104.8117\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">74°</text><text x=\"283.83022\" y=\"311.97743\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">88°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>두 삼각형 ㄱㄴㄷ과 ㄹㄴㅁ은 합동인 이등변삼각형입니다. ㄱㄴ=ㄱㄷ이고 ㄹㄴ=ㄹㅁ입니다. 그림에서 주어진 각의 크기를 이용하여 ∠ㄱㄹㅅ의 크기를 구하세요.</p><svg viewBox=\"93.92 -5.17 339 383\" role=\"img\" aria-label=\"합동인 이등변삼각형 두 개, 78도와 100도 조건, 교점 ㅅ과 교점 ㅂ\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"169\" height=\"191\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"122.91772\" y1=\"306.02187\" x2=\"397.08228\" y2=\"306.02187\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"122.91772\" y1=\"306.02187\" x2=\"373.38075\" y2=\"194.50818\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"397.08228\" y1=\"306.02187\" x2=\"373.38075\" y2=\"194.50818\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"330.75639\" y1=\"40\" x2=\"397.08228\" y2=\"306.02187\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"397.08228\" y1=\"306.02187\" x2=\"283.14771\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"330.75639\" y1=\"40\" x2=\"283.14771\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"122.91772\" y1=\"306.02187\" x2=\"330.75639\" y2=\"40\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-dasharray: 5px, 5px; stroke-linecap: round;\"></line></g><path d=\"M377.3308430632183 213.09303310116587 A19 19 0 0 1 356.0233956891295 202.2361972959761\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><path d=\"M300.84958 306.02187 A17 17 0 0 1 280.8958535196174 322.76330064015394\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><text x=\"112.91772\" y=\"296.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"378.08228\" y=\"328.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"385.38075\" y=\"199.50818\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"309.75639\" y=\"29\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"255.14771\" y=\"330\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"266.84958\" y=\"297.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅅ</text><text x=\"305.56054\" y=\"247.26606\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"391.38075\" y=\"178.50818\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">78°</text><text x=\"315.84958\" y=\"354.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">100°</text></svg></div>",
        "answer": "28°",
        "solution": "<p>먼저 두 합동 이등변삼각형의 꼭짓각을 구합니다.</p><ol><li>△ㄱㄴㄷ에서 밑각은 각각 78°이므로 꼭짓각 ∠ㄴㄱㄷ은 180°−2×78°=24°입니다.</li><li>합동인 △ㄹㄴㅁ의 꼭짓각 ∠ㄴㄹㅁ도 24°입니다. 또 ㄹ, ㅅ, ㅁ은 한 직선 위에 있으므로 ∠ㄹㅅㄴ은 100°와 일직선 위의 이웃한 각이므로 180°−100°=80°입니다.</li><li>△ㄹㄴㅅ에서 ∠ㄹㄴㅅ=180°−24°−80°=76°입니다. ㄴ, ㅅ, ㄱ이 한 직선 위이므로 ∠ㄱㄴㄹ도 76°입니다.</li><li>합동인 이등변삼각형의 같은 변 ㄱㄴ=ㄹㄴ이므로 △ㄱㄴㄹ의 두 밑각은 각각 52°입니다. 따라서 ∠ㄱㄹㅅ=52°−24°=<b>28°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"93.92 -5.17 339 383\" role=\"img\" aria-label=\"합동인 이등변삼각형 두 개, 78도와 100도 조건, 교점 ㅅ과 교점 ㅂ, 정답 28도 표시\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"194\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"122.91772\" y1=\"306.02187\" x2=\"397.08228\" y2=\"306.02187\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"122.91772\" y1=\"306.02187\" x2=\"373.38075\" y2=\"194.50818\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"397.08228\" y1=\"306.02187\" x2=\"373.38075\" y2=\"194.50818\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"330.75639\" y1=\"40\" x2=\"397.08228\" y2=\"306.02187\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"397.08228\" y1=\"306.02187\" x2=\"283.14771\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"330.75639\" y1=\"40\" x2=\"283.14771\" y2=\"310\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.2px; stroke-linecap: round;\"></line><line x1=\"122.91772\" y1=\"306.02187\" x2=\"330.75639\" y2=\"40\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-dasharray: 5px, 5px; stroke-linecap: round;\"></line></g><path d=\"M377.3308430632183 213.09303310116587 A19 19 0 0 1 356.0233956891295 202.2361972959761\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><path d=\"M300.84958 306.02187 A17 17 0 0 1 280.8958535196174 322.76330064015394\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><path d=\"M315.3648712060008 59.70028297294152 A25 25 0 0 0 326.41518763530235 64.62019419153195\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.2px;\"></path><text x=\"281.75639\" y=\"78\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">28°</text><text x=\"112.91772\" y=\"296.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"378.08228\" y=\"328.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"385.38075\" y=\"199.50818\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"309.75639\" y=\"29\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"255.14771\" y=\"330\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"266.84958\" y=\"297.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅅ</text><text x=\"305.56054\" y=\"247.26606\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"391.38075\" y=\"178.50818\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">78°</text><text x=\"315.84958\" y=\"354.02187\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">100°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-mission-4-scope": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>직사각형 ㄱㄹㄷㄴ을 ㅂㄷ을 따라 접어 점 ㄴ을 점 ㅁ으로 옮겼습니다. 다시 ㅈㅇ을 따라 접어 점 ㅁ을 점 ㅅ으로 옮겼습니다. 그림에서 ∠ㅅㅇㅈ의 크기를 구하세요.</p><svg viewBox=\"14 63.6 446 321\" role=\"img\" aria-label=\"직사각형에서 ㄴ을 ㅁ으로 접고 다시 ㅁ을 ㅅ으로 접은 그림. ∠ㅂㅅㅈ은 26도, ∠ㅇㄷㄹ은 50도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"183\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"52\" y1=\"112.59646051\" x2=\"412\" y2=\"112.59646051\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"ND\" x1=\"412\" y1=\"112.59646051\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"DR\" x1=\"412\" y1=\"344\" x2=\"52\" y2=\"344\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"RB\" x1=\"52\" y1=\"344\" x2=\"52\" y2=\"212.97071566\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BG\" x1=\"52\" y1=\"212.97071566\" x2=\"52\" y2=\"112.59646051\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line data-segment=\"BS\" x1=\"52\" y1=\"212.97071566\" x2=\"78.79220842\" y2=\"181.04100503\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SM\" x1=\"78.79220842\" y1=\"181.04100503\" x2=\"136.22400048\" y2=\"112.59646051\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"MO\" x1=\"136.22400048\" y1=\"112.59646051\" x2=\"212.23936819\" y2=\"176.38092752\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"OD\" x1=\"212.23936819\" y1=\"176.38092752\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BJ\" x1=\"52\" y1=\"212.97071566\" x2=\"140.85854959\" y2=\"245.31258278\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JD\" x1=\"140.85854959\" y1=\"245.31258278\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SO\" x1=\"78.79220842\" y1=\"181.04100503\" x2=\"212.23936819\" y2=\"176.38092752\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SJ\" x1=\"78.79220842\" y1=\"181.04100503\" x2=\"140.85854959\" y2=\"245.31258278\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JO\" x1=\"140.85854959\" y1=\"245.31258278\" x2=\"212.23936819\" y2=\"176.38092752\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M118.30592669 237.10409934 A24 24 0 0 1 124.1867487 228.04842757\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"98.85854959\" y=\"277.31258278\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">26°</text><path d=\"M387.48657782 323.43079649 A32 32 0 0 1 412 312\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"364\" y=\"302\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">50°</text><path d=\"M212.23936819 176.38092752 L182.25764338 177.42791242 A30 30 0 0 0 190.65917418 197.22067863 Z\" style=\"fill: rgb(200, 200, 200); stroke: none; stroke-width: 1px;\"></path><path d=\"M182.25764338 177.42791242 A30 30 0 0 0 190.65917418 197.22067863\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><g><text x=\"33\" y=\"104.59646051\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"424\" y=\"104.59646051\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"424\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"33\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"34\" y=\"220.97071566\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"133.22400048\" y=\"97.59646051\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"55.79220842\" y=\"175.04100503\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅈ</text><text x=\"219.23936819\" y=\"168.38092752\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text><text x=\"135.85854959\" y=\"269.31258278\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text></g></svg></div>",
        "answer": "42°",
        "solution": "<ol><li>첫 접기에서 ㄷㄴ은 ㄷㅁ으로 옮겨지고 ㄷㅂ은 두 선 사이의 각을 이등분합니다. ∠ㅁㄷㄴ=90°−50°=40°이므로 ∠ㅂㄷㅁ=20°입니다. 접힌 직각삼각형 ㅂㅁㄷ에서 ∠ㄷㅂㅁ=70°입니다.</li><li>△ㅂㅅㅈ에서 ∠ㅅㅂㅈ=70°, ∠ㅂㅅㅈ=26°이므로 ∠ㅂㅈㅅ=84°입니다. ㅂ, ㅈ, ㅁ은 일직선이므로 ∠ㅁㅈㅅ=96°입니다.</li><li>두 번째 접기에서 ㅈㅇ은 ∠ㅁㅈㅅ을 이등분하므로 ∠ㅁㅈㅇ=48°입니다. ㅁ에서 직각인 △ㅈㅁㅇ에서 ∠ㅈㅇㅁ=90°−48°=42°입니다.</li><li>접기 전 ㅇㅁ은 접은 뒤 ㅇㅅ과 겹치므로 ∠ㅅㅇㅈ=∠ㅈㅇㅁ=<strong>42°</strong>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"14 63.6 446 321\" role=\"img\" aria-label=\"직사각형에서 ㄴ을 ㅁ으로 접고 다시 ㅁ을 ㅅ으로 접은 그림. ∠ㅂㅅㅈ은 26도, ∠ㅇㄷㄹ은 50도, 목표각은 42도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"183\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"52\" y1=\"112.59646051\" x2=\"412\" y2=\"112.59646051\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"ND\" x1=\"412\" y1=\"112.59646051\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"DR\" x1=\"412\" y1=\"344\" x2=\"52\" y2=\"344\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"RB\" x1=\"52\" y1=\"344\" x2=\"52\" y2=\"212.97071566\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BG\" x1=\"52\" y1=\"212.97071566\" x2=\"52\" y2=\"112.59646051\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line data-segment=\"BS\" x1=\"52\" y1=\"212.97071566\" x2=\"78.79220842\" y2=\"181.04100503\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SM\" x1=\"78.79220842\" y1=\"181.04100503\" x2=\"136.22400048\" y2=\"112.59646051\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"MO\" x1=\"136.22400048\" y1=\"112.59646051\" x2=\"212.23936819\" y2=\"176.38092752\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"OD\" x1=\"212.23936819\" y1=\"176.38092752\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BJ\" x1=\"52\" y1=\"212.97071566\" x2=\"140.85854959\" y2=\"245.31258278\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JD\" x1=\"140.85854959\" y1=\"245.31258278\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SO\" x1=\"78.79220842\" y1=\"181.04100503\" x2=\"212.23936819\" y2=\"176.38092752\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SJ\" x1=\"78.79220842\" y1=\"181.04100503\" x2=\"140.85854959\" y2=\"245.31258278\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JO\" x1=\"140.85854959\" y1=\"245.31258278\" x2=\"212.23936819\" y2=\"176.38092752\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M118.30592669 237.10409934 A24 24 0 0 1 124.1867487 228.04842757\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"98.85854959\" y=\"277.31258278\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">26°</text><path d=\"M387.48657782 323.43079649 A32 32 0 0 1 412 312\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"364\" y=\"302\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">50°</text><path d=\"M133.21730752 237.39984498 L141.13004532 229.7586029 L148.77128739 237.6713407\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.7px;\"></path><path data-answer-angle=\"42\" d=\"M177.26068924 177.60240991 A35 35 0 0 0 187.06247518 200.69397049\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.4px;\"></path><text x=\"192.23936819\" y=\"211.38092752\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">42°</text><g><text x=\"33\" y=\"104.59646051\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"424\" y=\"104.59646051\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"424\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"33\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"34\" y=\"220.97071566\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"133.22400048\" y=\"97.59646051\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"55.79220842\" y=\"175.04100503\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅈ</text><text x=\"219.23936819\" y=\"168.38092752\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text><text x=\"135.85854959\" y=\"269.31258278\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text></g></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>직사각형 ㄱㄹㄷㄴ을 ㅂㄷ을 따라 접어 점 ㄴ을 점 ㅁ으로 옮겼습니다. 다시 ㅈㅇ을 따라 접어 점 ㅁ을 점 ㅅ으로 옮겼습니다. 그림에서 ∠ㅅㅇㅈ의 크기를 구하세요.</p><svg viewBox=\"14 83.4 446 301\" role=\"img\" aria-label=\"직사각형에서 ㄴ을 ㅁ으로 접고 다시 ㅁ을 ㅅ으로 접은 그림. ∠ㅂㅅㅈ은 30도, ∠ㅇㄷㄹ은 54도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"171\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"52\" y1=\"132.39730917\" x2=\"412\" y2=\"132.39730917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"ND\" x1=\"412\" y1=\"132.39730917\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"DR\" x1=\"412\" y1=\"344\" x2=\"52\" y2=\"344\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"RB\" x1=\"52\" y1=\"344\" x2=\"52\" y2=\"227.02890936\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BG\" x1=\"52\" y1=\"227.02890936\" x2=\"52\" y2=\"132.39730917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line data-segment=\"BS\" x1=\"52\" y1=\"227.02890936\" x2=\"75.69097318\" y2=\"194.42108219\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SM\" x1=\"75.69097318\" y1=\"194.42108219\" x2=\"120.75388203\" y2=\"132.39730917\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"MO\" x1=\"120.75388203\" y1=\"132.39730917\" x2=\"197.34686296\" y2=\"188.04536717\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"OD\" x1=\"197.34686296\" y1=\"188.04536717\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BJ\" x1=\"52\" y1=\"227.02890936\" x2=\"126.99027237\" y2=\"251.39472588\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JD\" x1=\"126.99027237\" y1=\"251.39472588\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SO\" x1=\"75.69097318\" y1=\"194.42108219\" x2=\"197.34686296\" y2=\"188.04536717\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SJ\" x1=\"75.69097318\" y1=\"194.42108219\" x2=\"126.99027237\" y2=\"251.39472588\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JO\" x1=\"126.99027237\" y1=\"251.39472588\" x2=\"197.34686296\" y2=\"188.04536717\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M104.16491598 243.97831801 A24 24 0 0 1 110.93113782 233.55925007\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"84.99027237\" y=\"283.39472588\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">30°</text><path d=\"M386.11145618 325.19087193 A32 32 0 0 1 412 312\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"364\" y=\"302\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">54°</text><path d=\"M197.34686296 188.04536717 L167.38797692 189.61544586 A30 30 0 0 0 175.0525182 208.11928536 Z\" style=\"fill: rgb(200, 200, 200); stroke: none; stroke-width: 1px;\"></path><path d=\"M167.38797692 189.61544586 A30 30 0 0 0 175.0525182 208.11928536\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><g><text x=\"33\" y=\"124.39730917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"424\" y=\"124.39730917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"424\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"33\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"34\" y=\"235.02890936\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"117.75388203\" y=\"117.39730917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"52.69097318\" y=\"188.42108219\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅈ</text><text x=\"204.34686296\" y=\"180.04536717\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text><text x=\"121.99027237\" y=\"275.39472588\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text></g></svg></div>",
        "answer": "39°",
        "solution": "<ol><li>첫 접기에서 ㄷㄴ은 ㄷㅁ으로 옮겨지고 ㄷㅂ은 두 선 사이의 각을 이등분합니다. ∠ㅁㄷㄴ=90°−54°=36°이므로 ∠ㅂㄷㅁ=18°입니다. 접힌 직각삼각형 ㅂㅁㄷ에서 ∠ㄷㅂㅁ=72°입니다.</li><li>△ㅂㅅㅈ에서 ∠ㅅㅂㅈ=72°, ∠ㅂㅅㅈ=30°이므로 ∠ㅂㅈㅅ=78°입니다. ㅂ, ㅈ, ㅁ은 일직선이므로 ∠ㅁㅈㅅ=102°입니다.</li><li>두 번째 접기에서 ㅈㅇ은 ∠ㅁㅈㅅ을 이등분하므로 ∠ㅁㅈㅇ=51°입니다. ㅁ에서 직각인 △ㅈㅁㅇ에서 ∠ㅈㅇㅁ=90°−51°=39°입니다.</li><li>접기 전 ㅇㅁ은 접은 뒤 ㅇㅅ과 겹치므로 ∠ㅅㅇㅈ=∠ㅈㅇㅁ=<strong>39°</strong>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"14 83.4 446 301\" role=\"img\" aria-label=\"직사각형에서 ㄴ을 ㅁ으로 접고 다시 ㅁ을 ㅅ으로 접은 그림. ∠ㅂㅅㅈ은 30도, ∠ㅇㄷㄹ은 54도, 목표각은 39도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"171\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"52\" y1=\"132.39730917\" x2=\"412\" y2=\"132.39730917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"ND\" x1=\"412\" y1=\"132.39730917\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"DR\" x1=\"412\" y1=\"344\" x2=\"52\" y2=\"344\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"RB\" x1=\"52\" y1=\"344\" x2=\"52\" y2=\"227.02890936\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BG\" x1=\"52\" y1=\"227.02890936\" x2=\"52\" y2=\"132.39730917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line data-segment=\"BS\" x1=\"52\" y1=\"227.02890936\" x2=\"75.69097318\" y2=\"194.42108219\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SM\" x1=\"75.69097318\" y1=\"194.42108219\" x2=\"120.75388203\" y2=\"132.39730917\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"MO\" x1=\"120.75388203\" y1=\"132.39730917\" x2=\"197.34686296\" y2=\"188.04536717\" style=\"fill: none; stroke: rgb(101, 101, 101); stroke-width: 2.4px; stroke-dasharray: 5px, 5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"OD\" x1=\"197.34686296\" y1=\"188.04536717\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"BJ\" x1=\"52\" y1=\"227.02890936\" x2=\"126.99027237\" y2=\"251.39472588\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JD\" x1=\"126.99027237\" y1=\"251.39472588\" x2=\"412\" y2=\"344\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SO\" x1=\"75.69097318\" y1=\"194.42108219\" x2=\"197.34686296\" y2=\"188.04536717\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.1px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"SJ\" x1=\"75.69097318\" y1=\"194.42108219\" x2=\"126.99027237\" y2=\"251.39472588\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line data-segment=\"JO\" x1=\"126.99027237\" y1=\"251.39472588\" x2=\"197.34686296\" y2=\"188.04536717\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M104.16491598 243.97831801 A24 24 0 0 1 110.93113782 233.55925007\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"84.99027237\" y=\"283.39472588\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">30°</text><path d=\"M386.11145618 325.19087193 A32 32 0 0 1 412 312\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.6px;\"></path><text x=\"364\" y=\"302\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">54°</text><path d=\"M119.6298357 243.2201328 L127.80442878 235.85969613 L135.16486545 244.03428921\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.7px;\"></path><path data-answer-angle=\"39\" d=\"M162.39482924 189.87712564 A35 35 0 0 0 171.33679407 211.46493839\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.4px;\"></path><text x=\"177.34686296\" y=\"223.04536717\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">39°</text><g><text x=\"33\" y=\"124.39730917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"424\" y=\"124.39730917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"424\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"33\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"34\" y=\"235.02890936\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"117.75388203\" y=\"117.39730917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"52.69097318\" y=\"188.42108219\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅈ</text><text x=\"204.34686296\" y=\"180.04536717\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text><text x=\"121.99027237\" y=\"275.39472588\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text></g></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-mission-3-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>ㄱㄴ=ㄱㄷ인 △ㄱㄴㄷ을 ㄷ을 중심으로 45° 돌려 △ㄹㅂㄷ을 만들었습니다. ㄱㄷ과 ㄹㅂ의 교점은 ㅁ입니다. ∠ㄷㅁㅂ을 구하세요.</p><svg viewBox=\"41.65 0.33 425 350\" role=\"img\" aria-label=\"이등변삼각형 ㄱㄴㄷ과 점 ㄷ을 중심으로 시계 방향 45도 회전한 삼각형 ㄹㅂㄷ, 밑각 61도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"200\" height=\"165\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"212.2929759\" y1=\"69.7051429\" x2=\"79.6496751\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"79.6496751\" y1=\"309\" x2=\"344.9362767\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"344.9362767\" y1=\"309\" x2=\"212.2929759\" y2=\"69.7051429\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line></g><g><line x1=\"420.3503249\" y1=\"46\" x2=\"157.3503249\" y2=\"121.4140482\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"157.3503249\" y1=\"121.4140482\" x2=\"344.9362767\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"344.9362767\" y1=\"309\" x2=\"420.3503249\" y2=\"46\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line></g><path d=\"M90.8002961 288.8837466 A23 23 0 0 1 102.6496751 309\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"106.6496751\" y=\"298\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">61°</text><path d=\"M239.6704808 119.0954914 A21 21 0 0 1 209.3029827 106.5168626\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"204.2929759\" y=\"57.7051429\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"60.6496751\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"353.9362767\" y=\"327\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"429.3503249\" y=\"36\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"137.3503249\" y=\"140.4140482\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"237.4894782\" y=\"93.7284779\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg></div>",
        "answer": "103°",
        "solution": "<p>회전 전의 이등변삼각형에서 꼭짓각을 구한 뒤, 문제에서 주어진 45° 회전을 이용합니다.</p><ol><li>ㄱㄴ=ㄱㄷ이므로 △ㄱㄴㄷ의 밑각 ∠ㄴ=∠ㄷ=61°입니다. 따라서 꼭짓각 ∠ㄴㄱㄷ=180°−2×61°=58°입니다.</li><li>△ㄱㄴㄷ을 ㄷ을 중심으로 시계 방향 45° 돌리면 변 ㄱㄴ은 변 ㄹㅂ이 됩니다. 점 ㄱ을 지나 ㅁㅂ과 평행한 반직선을 ㅁ에서 ㅂ으로 향하는 쪽과 같은 방향으로 그어 보세요. 이 반직선은 회전 전 변 ㄱㄴ과 45°를 이루고, ㄱㄷ과는 꼭짓각에 45°를 더한 각을 이룹니다. ㄱㄷ과 같은 방향인 ㅁㄷ, 그 반직선과 평행한 ㅁㅂ이 이루는 각도 같습니다.</li><li>∠ㄷㅁㅂ=58°+45°=<b>103°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"41.65 0.33 425 350\" role=\"img\" aria-label=\"이등변삼각형 ㄱㄴㄷ과 점 ㄷ을 중심으로 시계 방향 45도 회전한 삼각형 ㄹㅂㄷ, 밑각 61도, 목표각 103도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"209\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"212.2929759\" y1=\"69.7051429\" x2=\"79.6496751\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"79.6496751\" y1=\"309\" x2=\"344.9362767\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"344.9362767\" y1=\"309\" x2=\"212.2929759\" y2=\"69.7051429\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line></g><g><line x1=\"420.3503249\" y1=\"46\" x2=\"157.3503249\" y2=\"121.4140482\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"157.3503249\" y1=\"121.4140482\" x2=\"344.9362767\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"344.9362767\" y1=\"309\" x2=\"420.3503249\" y2=\"46\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line></g><path d=\"M90.8002961 288.8837466 A23 23 0 0 1 102.6496751 309\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"106.6496751\" y=\"298\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">61°</text><path d=\"M242.5793387 124.3432096 A27 27 0 0 1 203.5354125 108.1706868\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.2px;\"></path><text x=\"242.4894782\" y=\"139.7284779\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">103°</text><text x=\"204.2929759\" y=\"57.7051429\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"60.6496751\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"353.9362767\" y=\"327\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"429.3503249\" y=\"36\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"137.3503249\" y=\"140.4140482\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"237.4894782\" y=\"93.7284779\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>ㄱㄴ=ㄱㄷ인 △ㄱㄴㄷ을 ㄷ을 중심으로 45° 돌려 △ㄹㅂㄷ을 만들었습니다. ㄱㄷ과 ㄹㅂ의 교점은 ㅁ입니다. ∠ㄷㅁㅂ을 구하세요.</p><svg viewBox=\"67.04 -1.67 374 352\" role=\"img\" aria-label=\"이등변삼각형 ㄱㄴㄷ과 점 ㄷ을 중심으로 시계 방향 45도 회전한 삼각형 ㄹㅂㄷ, 밑각 73도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"175\" height=\"165\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"185.4436834\" y1=\"46\" x2=\"105.0365192\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"105.0365192\" y1=\"309\" x2=\"265.8508477\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"265.8508477\" y1=\"309\" x2=\"185.4436834\" y2=\"46\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line></g><g><line x1=\"394.9634808\" y1=\"66.1744712\" x2=\"152.1379519\" y2=\"195.2871043\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"152.1379519\" y1=\"195.2871043\" x2=\"265.8508477\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"265.8508477\" y1=\"309\" x2=\"394.9634808\" y2=\"66.1744712\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line></g><path d=\"M111.761068 287.0049905 A23 23 0 0 1 128.0365192 309\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"132.0365192\" y=\"298\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">73°</text><path d=\"M226.1859795 179.2620381 A21 21 0 0 1 201.5042779 169.0385458\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"177.4436834\" y=\"34\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"86.0365192\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"274.8508477\" y=\"327\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"403.9634808\" y=\"56.1744712\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"132.1379519\" y=\"214.2871043\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"228.0461747\" y=\"152.1796379\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg></div>",
        "answer": "79°",
        "solution": "<p>회전 전의 이등변삼각형에서 꼭짓각을 구한 뒤, 문제에서 주어진 45° 회전을 이용합니다.</p><ol><li>ㄱㄴ=ㄱㄷ이므로 △ㄱㄴㄷ의 밑각 ∠ㄴ=∠ㄷ=73°입니다. 따라서 꼭짓각 ∠ㄴㄱㄷ=180°−2×73°=34°입니다.</li><li>△ㄱㄴㄷ을 ㄷ을 중심으로 시계 방향 45° 돌리면 변 ㄱㄴ은 변 ㄹㅂ이 됩니다. 점 ㄱ을 지나 ㅁㅂ과 평행한 반직선을 ㅁ에서 ㅂ으로 향하는 쪽과 같은 방향으로 그어 보세요. 이 반직선은 회전 전 변 ㄱㄴ과 45°를 이루고, ㄱㄷ과는 꼭짓각에 45°를 더한 각을 이룹니다. ㄱㄷ과 같은 방향인 ㅁㄷ, 그 반직선과 평행한 ㅁㅂ이 이루는 각도 같습니다.</li><li>∠ㄷㅁㅂ=34°+45°=<b>79°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"67.04 -1.67 374 352\" role=\"img\" aria-label=\"이등변삼각형 ㄱㄴㄷ과 점 ㄷ을 중심으로 시계 방향 45도 회전한 삼각형 ㄹㅂㄷ, 밑각 73도, 목표각 79도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"233\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"185.4436834\" y1=\"46\" x2=\"105.0365192\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"105.0365192\" y1=\"309\" x2=\"265.8508477\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line><line x1=\"265.8508477\" y1=\"309\" x2=\"185.4436834\" y2=\"46\" style=\"fill: rgb(0, 0, 0); stroke: rgb(22, 22, 22); stroke-width: 2.3px; stroke-linecap: round;\"></line></g><g><line x1=\"394.9634808\" y1=\"66.1744712\" x2=\"152.1379519\" y2=\"195.2871043\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"152.1379519\" y1=\"195.2871043\" x2=\"265.8508477\" y2=\"309\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line><line x1=\"265.8508477\" y1=\"309\" x2=\"394.9634808\" y2=\"66.1744712\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 2.1px; stroke-dasharray: 2px, 6px; stroke-linecap: round;\"></line></g><path d=\"M111.761068 287.0049905 A23 23 0 0 1 128.0365192 309\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"132.0365192\" y=\"298\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">73°</text><path d=\"M227.9402094 184.9998667 A27 27 0 0 1 196.2065932 171.8553766\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.2px;\"></path><text x=\"233.0461747\" y=\"198.1796379\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">79°</text><text x=\"177.4436834\" y=\"34\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"86.0365192\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"274.8508477\" y=\"327\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"403.9634808\" y=\"56.1744712\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"132.1379519\" y=\"214.2871043\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"228.0461747\" y=\"152.1796379\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-mission-5-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>정삼각형 ㄱㄴㄷ의 세 변 위에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점 ㅁ, ㅂ, ㄹ을 찍고 세 점을 이었습니다. 그림에서 ∠ㅁㅂㄹ의 크기를 구하세요.</p><svg viewBox=\"43.88 4.33 417 379\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ의 세 변에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점을 표시하고 ㅁ, ㅂ, ㄹ을 이은 그림. 표시한 각은 점 ㅂ의 안쪽 각.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"211\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"250\" y1=\"52.0000012\" x2=\"84.877823\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"84.877823\" y1=\"338\" x2=\"415.122177\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"415.122177\" y1=\"338\" x2=\"250\" y2=\"52.0000012\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><line x1=\"212.8475102\" y1=\"116.3499993\" x2=\"159.1828027\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"159.1828027\" y1=\"338\" x2=\"377.9696872\" y2=\"273.6499986\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"377.9696872\" y1=\"273.6499986\" x2=\"212.8475102\" y2=\"116.3499993\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><path d=\"M250 52.0000012 Q205.6837559 69.3140043 212.8475102 116.3499993\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"225.2499079\" y1=\"77.1464262\" x2=\"214.8576031\" y2=\"71.146426\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"222.2499078\" y1=\"82.3425785\" x2=\"211.8576031\" y2=\"76.3425784\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M84.877823 338 Q122.0303129 367.7219919 159.1828027 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"119.0303129\" y1=\"346.8609959\" x2=\"119.0303129\" y2=\"358.8609959\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"125.0303129\" y1=\"346.8609959\" x2=\"125.0303129\" y2=\"358.8609959\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M415.122177 338 Q422.2859327 290.9640034 377.9696872 273.6499986\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"405.7197799\" y1=\"303.9925775\" x2=\"416.1120848\" y2=\"297.9925776\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"402.71978\" y1=\"298.7964251\" x2=\"413.1120849\" y2=\"292.7964252\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line></g><path d=\"M182.2075486 331.2279193 A24 24 0 0 0 164.8303819 314.6739448\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"241\" y=\"40.0000012\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"62.877823\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"423.122177\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"192.8475102\" y=\"106.3499993\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"151.1828027\" y=\"360\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"386.9696872\" y=\"281.6499986\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg></div>",
        "answer": "60°",
        "solution": "<ol><li>정삼각형 ㄱㄴㄷ의 세 변은 길이가 같고 ㄱㅁ=ㄴㅂ=ㄷㄹ이므로, 나머지 부분인 ㅁㄴ=ㅂㄷ=ㄹㄱ도 같습니다.</li><li>△ㄱㅁㄹ, △ㄴㅂㅁ, △ㄷㄹㅂ에서 꼭짓각은 각각 60°이고 양쪽 두 변의 길이도 각각 같으므로 세 삼각형은 서로 합동입니다.</li><li>대응하는 변 ㅁㄹ, ㅂㅁ, ㄹㅂ의 길이가 같습니다. 따라서 △ㅁㅂㄹ은 정삼각형이므로 ∠ㅁㅂㄹ=<b>60°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"43.88 4.33 417 379\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ의 세 변에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점을 표시하고 ㅁ, ㅂ, ㄹ을 이은 그림. 표시한 각은 점 ㅂ의 안쪽 각, 60도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"242\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"250\" y1=\"52.0000012\" x2=\"84.877823\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"84.877823\" y1=\"338\" x2=\"415.122177\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"415.122177\" y1=\"338\" x2=\"250\" y2=\"52.0000012\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><line x1=\"212.8475102\" y1=\"116.3499993\" x2=\"159.1828027\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"159.1828027\" y1=\"338\" x2=\"377.9696872\" y2=\"273.6499986\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"377.9696872\" y1=\"273.6499986\" x2=\"212.8475102\" y2=\"116.3499993\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><path d=\"M250 52.0000012 Q205.6837559 69.3140043 212.8475102 116.3499993\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"225.2499079\" y1=\"77.1464262\" x2=\"214.8576031\" y2=\"71.146426\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"222.2499078\" y1=\"82.3425785\" x2=\"211.8576031\" y2=\"76.3425784\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M84.877823 338 Q122.0303129 367.7219919 159.1828027 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"119.0303129\" y1=\"346.8609959\" x2=\"119.0303129\" y2=\"358.8609959\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"125.0303129\" y1=\"346.8609959\" x2=\"125.0303129\" y2=\"358.8609959\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M415.122177 338 Q422.2859327 290.9640034 377.9696872 273.6499986\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"405.7197799\" y1=\"303.9925775\" x2=\"416.1120848\" y2=\"297.9925776\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"402.71978\" y1=\"298.7964251\" x2=\"413.1120849\" y2=\"292.7964252\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line></g><path d=\"M182.2075486 331.2279193 A24 24 0 0 0 164.8303819 314.6739448\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.2px;\"></path><text x=\"182.221505\" y=\"311.4178122\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">60°</text><text x=\"241\" y=\"40.0000012\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"62.877823\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"423.122177\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"192.8475102\" y=\"106.3499993\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"151.1828027\" y=\"360\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"386.9696872\" y=\"281.6499986\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>정삼각형 ㄱㄴㄷ의 세 변 위에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점 ㅁ, ㅂ, ㄹ을 찍고 세 점을 이었습니다. 그림에서 ∠ㅁㄹㅂ의 크기를 구하세요.</p><svg viewBox=\"43.88 4.33 417 391\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ의 세 변에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점을 표시하고 ㅁ, ㅂ, ㄹ을 이은 그림. 표시한 각은 점 ㄹ의 안쪽 각.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"204\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"250\" y1=\"51.9999989\" x2=\"84.877823\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"84.877823\" y1=\"338\" x2=\"415.122177\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"415.122177\" y1=\"338\" x2=\"250\" y2=\"51.9999989\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><line x1=\"171.5669659\" y1=\"187.8500004\" x2=\"241.7438912\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"241.7438912\" y1=\"338\" x2=\"336.6891429\" y2=\"202.1500008\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"336.6891429\" y1=\"202.1500008\" x2=\"171.5669659\" y2=\"187.8500004\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><path d=\"M250 51.9999989 Q156.4434824 88.551786 171.5669659 187.8500004\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"190.3096351\" y1=\"104.6403166\" x2=\"179.9173302\" y2=\"98.6403166\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"187.3096351\" y1=\"109.836469\" x2=\"176.9173302\" y2=\"103.8364691\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M84.877823 338 Q163.3108571 400.7464273 241.7438912 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"160.3108571\" y1=\"363.3732136\" x2=\"160.3108571\" y2=\"375.3732136\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"166.3108571\" y1=\"363.3732136\" x2=\"166.3108571\" y2=\"375.3732136\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M415.122177 338 Q430.2456596 238.7017868 336.6891429 202.1500008\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"399.3795074\" y1=\"259.9864698\" x2=\"409.7718122\" y2=\"253.9864698\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"396.3795074\" y1=\"254.7903174\" x2=\"406.7718122\" y2=\"248.7903174\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line></g><path d=\"M312.7786398 200.0792904 A24 24 0 0 0 322.9406036 221.8217487\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.9px;\"></path><text x=\"241\" y=\"39.9999989\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"62.877823\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"423.122177\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"151.5669659\" y=\"177.8500004\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"233.7438912\" y=\"360\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"345.6891429\" y=\"210.1500008\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg></div>",
        "answer": "60°",
        "solution": "<ol><li>정삼각형 ㄱㄴㄷ의 세 변은 길이가 같고 ㄱㅁ=ㄴㅂ=ㄷㄹ이므로, 나머지 부분인 ㅁㄴ=ㅂㄷ=ㄹㄱ도 같습니다.</li><li>△ㄱㅁㄹ, △ㄴㅂㅁ, △ㄷㄹㅂ에서 꼭짓각은 각각 60°이고 양쪽 두 변의 길이도 각각 같으므로 세 삼각형은 서로 합동입니다.</li><li>대응하는 변 ㅁㄹ, ㅂㅁ, ㄹㅂ의 길이가 같습니다. 따라서 △ㅁㅂㄹ은 정삼각형이므로 ∠ㅁㄹㅂ=<b>60°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"43.88 4.33 417 391\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ의 세 변에 ㄱㅁ, ㄴㅂ, ㄷㄹ의 길이가 같도록 점을 표시하고 ㅁ, ㅂ, ㄹ을 이은 그림. 표시한 각은 점 ㄹ의 안쪽 각, 60도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"234\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"250\" y1=\"51.9999989\" x2=\"84.877823\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"84.877823\" y1=\"338\" x2=\"415.122177\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"415.122177\" y1=\"338\" x2=\"250\" y2=\"51.9999989\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><line x1=\"171.5669659\" y1=\"187.8500004\" x2=\"241.7438912\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"241.7438912\" y1=\"338\" x2=\"336.6891429\" y2=\"202.1500008\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line><line x1=\"336.6891429\" y1=\"202.1500008\" x2=\"171.5669659\" y2=\"187.8500004\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round;\"></line></g><g><path d=\"M250 51.9999989 Q156.4434824 88.551786 171.5669659 187.8500004\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"190.3096351\" y1=\"104.6403166\" x2=\"179.9173302\" y2=\"98.6403166\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"187.3096351\" y1=\"109.836469\" x2=\"176.9173302\" y2=\"103.8364691\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M84.877823 338 Q163.3108571 400.7464273 241.7438912 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"160.3108571\" y1=\"363.3732136\" x2=\"160.3108571\" y2=\"375.3732136\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"166.3108571\" y1=\"363.3732136\" x2=\"166.3108571\" y2=\"375.3732136\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><path d=\"M415.122177 338 Q430.2456596 238.7017868 336.6891429 202.1500008\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><line x1=\"399.3795074\" y1=\"259.9864698\" x2=\"409.7718122\" y2=\"253.9864698\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line><line x1=\"396.3795074\" y1=\"254.7903174\" x2=\"406.7718122\" y2=\"248.7903174\" style=\"fill: rgb(0, 0, 0); stroke: rgb(92, 92, 92); stroke-width: 1.7px; stroke-linecap: round;\"></line></g><path d=\"M312.7786398 200.0792904 A24 24 0 0 0 322.9406036 221.8217487\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2.2px;\"></path><text x=\"287.9220336\" y=\"227.2036828\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">60°</text><text x=\"241\" y=\"39.9999989\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"62.877823\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"423.122177\" y=\"358\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"151.5669659\" y=\"177.8500004\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"233.7438912\" y=\"360\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅂ</text><text x=\"345.6891429\" y=\"210.1500008\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-mission-6-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>정삼각형 ㄱㄴㄷ의 변 ㄴㄷ과 ㄷㄱ에 점 ㄹ, ㅁ이 있습니다. ㄴㄹ=ㄷㅁ이고 선분 ㄱㄹ과 ㄴㅁ이 점 ㅂ에서 만날 때, 그림의 ∠ㄱㅂㅁ의 크기를 구하세요.</p><svg viewBox=\"12 6.42 415 405\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ에서 ㄴㄹ과 ㄷㅁ의 길이는 각각 4센티미터이고 선분 ㄱㄹ과 ㄴㅁ은 ㅂ에서 만납니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"196\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"217.122177\" y1=\"52.0000012\" x2=\"52\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"382.244354\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"382.244354\" y1=\"338\" x2=\"217.122177\" y2=\"52.0000012\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line x1=\"217.122177\" y1=\"52.0000012\" x2=\"240.7110594\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"287.8888243\" y2=\"174.5714293\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><path d=\"M52 338 Q146.3555297 421.0328661 240.7110594 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><rect x=\"120.3555297\" y=\"369.5164331\" width=\"52\" height=\"22\" style=\"fill: rgb(255, 255, 255); stroke: none; stroke-width: 1px;\"></rect><text x=\"146.3555297\" y=\"386.5164331\" style=\"text-anchor: middle; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">4cm</text><path d=\"M382.244354 338 Q406.9751603 214.7692816 287.8888243 174.5714293\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><text x=\"377.0208747\" y=\"241.5274981\" style=\"text-anchor: start; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">4cm</text></g><text x=\"209.122177\" y=\"40.0000012\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"31\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"390.244354\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"248.7110594\" y=\"356\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"295.8888243\" y=\"170.5714293\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"209.5104624\" y=\"218.3243245\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "60°",
        "solution": "<ol><li>ㄱㄴ=ㄴㄷ, ㄴㄹ=ㄷㅁ이고 끼인 각 ∠ㄱㄴㄹ과 ∠ㄴㄷㅁ이 모두 60°이므로 △ㄱㄴㄹ과 △ㄴㄷㅁ은 합동입니다. 따라서 ∠ㄴㄱㄹ=∠ㄷㄴㅁ입니다.</li><li>두 각의 크기를 각각 x라 하면 ∠ㄱㄴㅂ=60°−x입니다. △ㄱㄴㅂ에서 ∠ㄱㅂㄴ=180°−x−(60°−x)=120°입니다.</li><li>ㄴ, ㅂ, ㅁ과 ㄱ, ㅂ, ㄹ은 각각 한 직선 위에 있으므로 ∠ㄱㅂㅁ=60°, ∠ㄹㅂㅁ=120°입니다. 따라서 ∠ㄱㅂㅁ=<b>60°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"12 6.42 415 405\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ에서 ㄴㄹ과 ㄷㅁ의 길이는 각각 4센티미터이고 선분 ㄱㄹ과 ㄴㅁ은 ㅂ에서 만납니다. 표시한 각은 60도입니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"225\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"217.122177\" y1=\"52.0000012\" x2=\"52\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"382.244354\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"382.244354\" y1=\"338\" x2=\"217.122177\" y2=\"52.0000012\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line x1=\"217.122177\" y1=\"52.0000012\" x2=\"240.7110594\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"287.8888243\" y2=\"174.5714293\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M228.7020734 192.3987748 A22 22 0 0 1 248.594351 201.795439\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"242.5953062\" y=\"183.1565473\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">60°</text><g><path d=\"M52 338 Q146.3555297 421.0328661 240.7110594 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><rect x=\"120.3555297\" y=\"369.5164331\" width=\"52\" height=\"22\" style=\"fill: rgb(255, 255, 255); stroke: none; stroke-width: 1px;\"></rect><text x=\"146.3555297\" y=\"386.5164331\" style=\"text-anchor: middle; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">4cm</text><path d=\"M382.244354 338 Q406.9751603 214.7692816 287.8888243 174.5714293\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><text x=\"377.0208747\" y=\"241.5274981\" style=\"text-anchor: start; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">4cm</text></g><text x=\"209.122177\" y=\"40.0000012\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"31\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"390.244354\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"248.7110594\" y=\"356\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"295.8888243\" y=\"170.5714293\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"209.5104624\" y=\"218.3243245\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>정삼각형 ㄱㄴㄷ의 변 ㄴㄷ과 ㄷㄱ에 점 ㄹ, ㅁ이 있습니다. ㄴㄹ=ㄷㅁ이고 선분 ㄱㄹ과 ㄴㅁ이 점 ㅂ에서 만날 때, 그림의 ∠ㄹㅂㅁ의 크기를 구하세요.</p><svg viewBox=\"12 6.42 415 397\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ에서 ㄴㄹ과 ㄷㅁ의 길이는 각각 7센티미터이고 선분 ㄱㄹ과 ㄴㅁ은 ㅂ에서 만납니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"200\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"217.122177\" y1=\"51.999999\" x2=\"52\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"382.244354\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"382.244354\" y1=\"338\" x2=\"217.122177\" y2=\"51.999999\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line x1=\"217.122177\" y1=\"51.999999\" x2=\"206.1140319\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"305.187338\" y2=\"204.5333339\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><path d=\"M52 338 Q129.0570159 405.810174 206.1140319 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><rect x=\"103.0570159\" y=\"361.905087\" width=\"52\" height=\"22\" style=\"fill: rgb(255, 255, 255); stroke: none; stroke-width: 1px;\"></rect><text x=\"129.0570159\" y=\"378.905087\" style=\"text-anchor: middle; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">7cm</text><path d=\"M382.244354 338 Q402.4411791 237.3615799 305.187338 204.5333339\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><text x=\"379.0785125\" y=\"260.3141234\" style=\"text-anchor: start; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">7cm</text></g><text x=\"209.122177\" y=\"39.999999\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"31\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"390.244354\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"214.1140319\" y=\"356\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"313.187338\" y=\"200.5333339\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"188.3057423\" y=\"259.0769241\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "120°",
        "solution": "<ol><li>ㄱㄴ=ㄴㄷ, ㄴㄹ=ㄷㅁ이고 끼인 각 ∠ㄱㄴㄹ과 ∠ㄴㄷㅁ이 모두 60°이므로 △ㄱㄴㄹ과 △ㄴㄷㅁ은 합동입니다. 따라서 ∠ㄴㄱㄹ=∠ㄷㄴㅁ입니다.</li><li>두 각의 크기를 각각 x라 하면 ∠ㄱㄴㅂ=60°−x입니다. △ㄱㄴㅂ에서 ∠ㄱㅂㄴ=180°−x−(60°−x)=120°입니다.</li><li>ㄴ, ㅂ, ㅁ과 ㄱ, ㅂ, ㄹ은 각각 한 직선 위에 있으므로 ∠ㄱㅂㅁ=60°, ∠ㄹㅂㅁ=120°입니다. 따라서 ∠ㄹㅂㅁ=<b>120°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"12 6.42 415 397\" role=\"img\" aria-label=\"정삼각형 ㄱㄴㄷ에서 ㄴㄹ과 ㄷㅁ의 길이는 각각 7센티미터이고 선분 ㄱㄹ과 ㄴㅁ은 ㅂ에서 만납니다. 표시한 각은 120도입니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"229\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"217.122177\" y1=\"51.999999\" x2=\"52\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"382.244354\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"382.244354\" y1=\"338\" x2=\"217.122177\" y2=\"51.999999\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><g><line x1=\"217.122177\" y1=\"51.999999\" x2=\"206.1140319\" y2=\"338\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"52\" y1=\"338\" x2=\"305.187338\" y2=\"204.5333339\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.4px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M208.4595885 277.0606459 A22 22 0 0 0 228.7672807 244.8178539\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"238.1518962\" y=\"281.3944724\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">120°</text><g><path d=\"M52 338 Q129.0570159 405.810174 206.1140319 338\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><rect x=\"103.0570159\" y=\"361.905087\" width=\"52\" height=\"22\" style=\"fill: rgb(255, 255, 255); stroke: none; stroke-width: 1px;\"></rect><text x=\"129.0570159\" y=\"378.905087\" style=\"text-anchor: middle; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">7cm</text><path d=\"M382.244354 338 Q402.4411791 237.3615799 305.187338 204.5333339\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><text x=\"379.0785125\" y=\"260.3141234\" style=\"text-anchor: start; fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 15px; font-family: inherit;\">7cm</text></g><text x=\"209.122177\" y=\"39.999999\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"31\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"390.244354\" y=\"357\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"214.1140319\" y=\"356\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"313.187338\" y=\"200.5333339\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"188.3057423\" y=\"259.0769241\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-exploration-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>두 삼각형 ㄱㄴㄷ과 ㄹㅁㄷ은 서로 합동이고, 대응점은 ㄱ과 ㄹ, ㄴ과 ㅁ, ㄷ과 ㄷ입니다. ㄱㄴ=ㄱㄷ이고 ㄹㅁ=ㄹㄷ입니다. 선분 ㄱㄷ과 ㄹㅁ이 점 ㅂ에서 만날 때, ∠ㄱㄴㄷ=60°, ∠ㅁㅂㄷ=76°이면 ∠ㄷㄱㄹ의 크기를 구하세요.</p><svg viewBox=\"73 104.08 311 308\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"193\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"170.81415712957917\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"170.81415712957917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"284.3579640120764\" y1=\"146.83198295652087\" x2=\"118.90980993418665\" y2=\"306.6034081620902\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"118.90980993418665\" y1=\"306.6034081620902\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"170.81415712957917\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.05339010936825 165.94427141517232 A13 13 0 0 1 231.5 182.07248737877688\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">60°</text><text x=\"217.3581777820985\" y=\"225.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">76°</text><text x=\"205\" y=\"161.81415712957917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"291.3579640120764\" y=\"138.83198295652087\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"98.90980993418665\" y=\"308.6034081620902\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"219.3581777820985\" y=\"195.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "82°",
        "solution": "<ol><li>ㄱㄴ=ㄱㄷ이므로 밑각 ∠ㄴㄷㄱ도 60°입니다. 점 ㅂ을 지나 ㄴㄷ에 평행한 선을 오른쪽으로 그으면, 그 선과 ㅂㄷ이 이루는 각은 60°입니다.</li><li>직선 ㄹㅁ 위에서 ∠ㅁㅂㄷ=76°이므로, 그 평행선과 ㅂㄹ이 이루는 각은 180°−60°−76°=44°입니다. 따라서 ㄴㄱ의 방향과 ㅁㄹ의 방향이 이루는 각은 60°−44°=16°입니다.</li><li>합동인 두 삼각형의 대응점 ㄱ→ㄹ, ㄴ→ㅁ, ㄷ→ㄷ은 ㄷ을 중심으로 16° 돌아간 관계입니다. 따라서 ∠ㄱㄷㄹ=16°이고 ㄷㄱ=ㄷㄹ이므로 △ㄱㄷㄹ의 밑각 ∠ㄷㄱㄹ=(180°−16°)÷2=<b>82°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"73 104.08 311 308\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림, 목표각 82도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"222\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"170.81415712957917\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"170.81415712957917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"284.3579640120764\" y1=\"146.83198295652087\" x2=\"118.90980993418665\" y2=\"306.6034081620902\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"118.90980993418665\" y1=\"306.6034081620902\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"170.81415712957917\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.05339010936825 165.94427141517232 A13 13 0 0 1 231.5 182.07248737877688\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">60°</text><text x=\"217.3581777820985\" y=\"225.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">76°</text><text x=\"250\" y=\"183.81415712957917\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">82°</text><text x=\"205\" y=\"161.81415712957917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"291.3579640120764\" y=\"138.83198295652087\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"98.90980993418665\" y=\"308.6034081620902\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"219.3581777820985\" y=\"195.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>두 삼각형 ㄱㄴㄷ과 ㄹㅁㄷ은 서로 합동이고, 대응점은 ㄱ과 ㄹ, ㄴ과 ㅁ, ㄷ과 ㄷ입니다. ㄱㄴ=ㄱㄷ이고 ㄹㅁ=ㄹㄷ입니다. 선분 ㄱㄷ과 ㄹㅁ이 점 ㅂ에서 만날 때, ∠ㄱㄴㄷ=68°, ∠ㅁㅂㄷ=68°이면 ∠ㄷㄱㄹ의 크기를 구하세요.</p><svg viewBox=\"73 20.45 321 391\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"157\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"85.36501185712592\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"85.36501185712592\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"350.7137519502537\" y1=\"63.198285542204815\" x2=\"129.8845447422018\" y2=\"276.45057209256595\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"129.8845447422018\" y1=\"276.45057209256595\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"85.36501185712592\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.8025007891587 83.10758554745583 A13 13 0 0 1 229.86988571440685 97.41840196649416\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"233.84048351434024\" y=\"189.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"205\" y=\"76.36501185712592\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"357.7137519502537\" y=\"55.198285542204815\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"109.8845447422018\" y=\"278.45057209256595\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"235.84048351434024\" y=\"159.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "78°",
        "solution": "<ol><li>ㄱㄴ=ㄱㄷ이므로 밑각 ∠ㄴㄷㄱ도 68°입니다. 점 ㅂ을 지나 ㄴㄷ에 평행한 선을 오른쪽으로 그으면, 그 선과 ㅂㄷ이 이루는 각은 68°입니다.</li><li>직선 ㄹㅁ 위에서 ∠ㅁㅂㄷ=68°이므로, 그 평행선과 ㅂㄹ이 이루는 각은 180°−68°−68°=44°입니다. 따라서 ㄴㄱ의 방향과 ㅁㄹ의 방향이 이루는 각은 68°−44°=24°입니다.</li><li>합동인 두 삼각형의 대응점 ㄱ→ㄹ, ㄴ→ㅁ, ㄷ→ㄷ은 ㄷ을 중심으로 24° 돌아간 관계입니다. 따라서 ∠ㄱㄷㄹ=24°이고 ㄷㄱ=ㄷㄹ이므로 △ㄱㄷㄹ의 밑각 ∠ㄷㄱㄹ=(180°−24°)÷2=<b>78°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"73 20.45 321 391\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림, 목표각 78도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"180\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"85.36501185712592\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"85.36501185712592\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"350.7137519502537\" y1=\"63.198285542204815\" x2=\"129.8845447422018\" y2=\"276.45057209256595\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"129.8845447422018\" y1=\"276.45057209256595\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"85.36501185712592\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.8025007891587 83.10758554745583 A13 13 0 0 1 229.86988571440685 97.41840196649416\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"233.84048351434024\" y=\"189.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"250\" y=\"98.36501185712592\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">78°</text><text x=\"205\" y=\"76.36501185712592\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"357.7137519502537\" y=\"55.198285542204815\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"109.8845447422018\" y=\"278.45057209256595\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"235.84048351434024\" y=\"159.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-exploration-scope": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>두 삼각형 ㄱㄴㄷ과 ㄹㅁㄷ은 서로 합동이고, 대응점은 ㄱ과 ㄹ, ㄴ과 ㅁ, ㄷ과 ㄷ입니다. ㄱㄴ=ㄱㄷ이고 ㄹㅁ=ㄹㄷ입니다. 선분 ㄱㄷ과 ㄹㅁ이 점 ㅂ에서 만날 때, ∠ㄱㄴㄷ=60°, ∠ㅁㅂㄷ=76°이면 ∠ㄷㄱㄹ의 크기를 구하세요.</p><svg viewBox=\"73 104.08 311 308\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"193\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"170.81415712957917\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"170.81415712957917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"284.3579640120764\" y1=\"146.83198295652087\" x2=\"118.90980993418665\" y2=\"306.6034081620902\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"118.90980993418665\" y1=\"306.6034081620902\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"170.81415712957917\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.05339010936825 165.94427141517232 A13 13 0 0 1 231.5 182.07248737877688\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">60°</text><text x=\"217.3581777820985\" y=\"225.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">76°</text><text x=\"205\" y=\"161.81415712957917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"291.3579640120764\" y=\"138.83198295652087\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"98.90980993418665\" y=\"308.6034081620902\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"219.3581777820985\" y=\"195.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "82°",
        "solution": "<ol><li>ㄱㄴ=ㄱㄷ이므로 밑각 ∠ㄴㄷㄱ도 60°입니다. 점 ㅂ을 지나 ㄴㄷ에 평행한 선을 오른쪽으로 그으면, 그 선과 ㅂㄷ이 이루는 각은 60°입니다.</li><li>직선 ㄹㅁ 위에서 ∠ㅁㅂㄷ=76°이므로, 그 평행선과 ㅂㄹ이 이루는 각은 180°−60°−76°=44°입니다. 따라서 ㄴㄱ의 방향과 ㅁㄹ의 방향이 이루는 각은 60°−44°=16°입니다.</li><li>합동인 두 삼각형의 대응점 ㄱ→ㄹ, ㄴ→ㅁ, ㄷ→ㄷ은 ㄷ을 중심으로 16° 돌아간 관계입니다. 따라서 ∠ㄱㄷㄹ=16°이고 ㄷㄱ=ㄷㄹ이므로 △ㄱㄷㄹ의 밑각 ∠ㄷㄱㄹ=(180°−16°)÷2=<b>82°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"73 104.08 311 308\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림, 목표각 82도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"222\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"170.81415712957917\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"170.81415712957917\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"284.3579640120764\" y1=\"146.83198295652087\" x2=\"118.90980993418665\" y2=\"306.6034081620902\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"118.90980993418665\" y1=\"306.6034081620902\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"170.81415712957917\" x2=\"284.3579640120764\" y2=\"146.83198295652087\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.05339010936825 165.94427141517232 A13 13 0 0 1 231.5 182.07248737877688\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">60°</text><text x=\"217.3581777820985\" y=\"225.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">76°</text><text x=\"250\" y=\"183.81415712957917\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">82°</text><text x=\"205\" y=\"161.81415712957917\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"291.3579640120764\" y=\"138.83198295652087\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"98.90980993418665\" y=\"308.6034081620902\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"219.3581777820985\" y=\"195.21914893714262\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>두 삼각형 ㄱㄴㄷ과 ㄹㅁㄷ은 서로 합동이고, 대응점은 ㄱ과 ㄹ, ㄴ과 ㅁ, ㄷ과 ㄷ입니다. ㄱㄴ=ㄱㄷ이고 ㄹㅁ=ㄹㄷ입니다. 선분 ㄱㄷ과 ㄹㅁ이 점 ㅂ에서 만날 때, ∠ㄱㄴㄷ=68°, ∠ㅁㅂㄷ=68°이면 ∠ㄷㄱㄹ의 크기를 구하세요.</p><svg viewBox=\"73 20.45 321 391\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"157\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"85.36501185712592\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"85.36501185712592\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"350.7137519502537\" y1=\"63.198285542204815\" x2=\"129.8845447422018\" y2=\"276.45057209256595\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"129.8845447422018\" y1=\"276.45057209256595\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"85.36501185712592\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.8025007891587 83.10758554745583 A13 13 0 0 1 229.86988571440685 97.41840196649416\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"233.84048351434024\" y=\"189.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"205\" y=\"76.36501185712592\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"357.7137519502537\" y=\"55.198285542204815\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"109.8845447422018\" y=\"278.45057209256595\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"235.84048351434024\" y=\"159.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "78°",
        "solution": "<ol><li>ㄱㄴ=ㄱㄷ이므로 밑각 ∠ㄴㄷㄱ도 68°입니다. 점 ㅂ을 지나 ㄴㄷ에 평행한 선을 오른쪽으로 그으면, 그 선과 ㅂㄷ이 이루는 각은 68°입니다.</li><li>직선 ㄹㅁ 위에서 ∠ㅁㅂㄷ=68°이므로, 그 평행선과 ㅂㄹ이 이루는 각은 180°−68°−68°=44°입니다. 따라서 ㄴㄱ의 방향과 ㅁㄹ의 방향이 이루는 각은 68°−44°=24°입니다.</li><li>합동인 두 삼각형의 대응점 ㄱ→ㄹ, ㄴ→ㅁ, ㄷ→ㄷ은 ㄷ을 중심으로 24° 돌아간 관계입니다. 따라서 ∠ㄱㄷㄹ=24°이고 ㄷㄱ=ㄷㄹ이므로 △ㄱㄷㄹ의 밑각 ∠ㄷㄱㄹ=(180°−24°)÷2=<b>78°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"73 20.45 321 391\" role=\"img\" aria-label=\"합동인 이등변삼각형 ㄱㄴㄷ과 ㄹㅁㄷ이 겹치고 ㄱㄷ과 ㄹㅁ의 교점이 ㅂ인 그림, 목표각 78도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"180\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"225\" y1=\"85.36501185712592\" x2=\"110\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"110\" y1=\"370\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DG\" x1=\"340\" y1=\"370\" x2=\"225\" y2=\"85.36501185712592\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"RM\" x1=\"350.7137519502537\" y1=\"63.198285542204815\" x2=\"129.8845447422018\" y2=\"276.45057209256595\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"MD\" x1=\"129.8845447422018\" y1=\"276.45057209256595\" x2=\"340\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"DR\" x1=\"340\" y1=\"370\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"225\" y1=\"85.36501185712592\" x2=\"350.7137519502537\" y2=\"63.198285542204815\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M237.8025007891587 83.10758554745583 A13 13 0 0 1 229.86988571440685 97.41840196649416\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"135\" y=\"361\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"233.84048351434024\" y=\"189.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 14px; font-family: inherit;\">68°</text><text x=\"250\" y=\"98.36501185712592\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">78°</text><text x=\"205\" y=\"76.36501185712592\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"92\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"348\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"357.7137519502537\" y=\"55.198285542204815\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"109.8845447422018\" y=\"278.45057209256595\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"235.84048351434024\" y=\"159.7477134496389\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-example-3-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>∠ㄱㄷㄴ=90°인 직각삼각형 ㄱㄴㄷ을 꼭짓점 ㄷ을 중심으로 돌려 ㄴ은 빗변 ㄱㄴ 위의 점 ㄹ로, ㄱ은 점 ㅁ으로 옮겼습니다. ㄴㄷ과 ㄹㅁ이 평행할 때 ∠ㄷㅁㄹ의 크기를 구하세요.</p><svg viewBox=\"21 81.87 434 333\" role=\"img\" aria-label=\"직각삼각형 ㄱㄴㄷ을 ㄷ을 중심으로 돌려 ㄱ은 ㅁ으로, ㄴ은 빗변 ㄱㄴ 위의 ㄹ로 옮긴 그림. ㄴㄷ과 ㄹㅁ은 평행합니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"250\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"200\" y1=\"127.512887\" x2=\"60\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"ND\" x1=\"60\" y1=\"370\" x2=\"200\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"DG\" x1=\"200\" y1=\"370\" x2=\"200\" y2=\"127.512887\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line></g><g><line data-segment=\"RM\" x1=\"130\" y1=\"248.7564435\" x2=\"410\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"MD\" x1=\"410\" y1=\"248.7564435\" x2=\"200\" y2=\"370\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"DR\" x1=\"200\" y1=\"370\" x2=\"130\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line></g><path d=\"M184 370 L184 354 L200 354\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"188\" y=\"117.512887\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"40\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"208\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"108\" y=\"243.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"418\" y=\"253.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg></div>",
        "answer": "30°",
        "solution": "<ol><li>점 ㄴ이 ㄷ을 중심으로 돌아 ㄹ이 되었으므로 ㄷㄴ=ㄷㄹ입니다. 따라서 △ㄴㄷㄹ에서 ∠ㄷㄴㄹ과 ∠ㄴㄹㄷ은 같습니다. 이 각을 x°라 합시다.</li><li>회전으로 ∠ㄷㄴㄱ은 ∠ㄷㄹㅁ으로 옮겨지므로 ∠ㄷㄹㅁ도 x°입니다. 그림에서 ∠ㄴㄹㅁ은 두 각의 합인 2x°입니다.</li><li>ㄴㄷ∥ㄹㅁ이고 ㄴ, ㄹ, ㄱ이 한 직선 위에 있으므로 ∠ㄴㄹㅁ과 ∠ㄷㄴㄹ의 합은 180°입니다. 따라서 2x+x=180, x=60입니다.</li><li>△ㄱㄴㄷ의 직각을 이용하면 ∠ㄴㄱㄷ=30°입니다. 회전으로 ∠ㄷㅁㄹ=30°이고, ∠ㄴㄷㄹ=60°, 회전각 ∠ㄱㄷㅁ=60°입니다. 따라서 ∠ㄷㅁㄹ=<b>30°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"21 81.87 434 333\" role=\"img\" aria-label=\"직각삼각형 ㄱㄴㄷ을 ㄷ을 중심으로 돌려 ㄱ은 ㅁ으로, ㄴ은 빗변 ㄱㄴ 위의 ㄹ로 옮긴 그림. ㄴㄷ과 ㄹㅁ은 평행합니다, 목표각 30도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"195\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"200\" y1=\"127.512887\" x2=\"60\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"ND\" x1=\"60\" y1=\"370\" x2=\"200\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"DG\" x1=\"200\" y1=\"370\" x2=\"200\" y2=\"127.512887\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line></g><g><line data-segment=\"RM\" x1=\"130\" y1=\"248.7564435\" x2=\"410\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"MD\" x1=\"410\" y1=\"248.7564435\" x2=\"200\" y2=\"370\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"DR\" x1=\"200\" y1=\"370\" x2=\"130\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line></g><path d=\"M184 370 L184 354 L200 354\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M389.2153903078954 260.75644349778634 A24 24 0 0 1 386 248.7564435\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"360.4651894689774\" y=\"264.8856624371966\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 700; font-family: inherit;\">30°</text><text x=\"188\" y=\"117.512887\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"40\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"208\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"108\" y=\"243.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"418\" y=\"253.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>∠ㄱㄷㄴ=90°인 직각삼각형 ㄱㄴㄷ을 꼭짓점 ㄷ을 중심으로 돌려 ㄴ은 빗변 ㄱㄴ 위의 점 ㄹ로, ㄱ은 점 ㅁ으로 옮겼습니다. ㄴㄷ과 ㄹㅁ이 평행할 때 ∠ㄴㄷㄹ의 크기를 구하세요.</p><svg viewBox=\"21 81.87 434 333\" role=\"img\" aria-label=\"직각삼각형 ㄱㄴㄷ을 ㄷ을 중심으로 돌려 ㄱ은 ㅁ으로, ㄴ은 빗변 ㄱㄴ 위의 ㄹ로 옮긴 그림. ㄴㄷ과 ㄹㅁ은 평행합니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"250\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"200\" y1=\"127.512887\" x2=\"60\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"ND\" x1=\"60\" y1=\"370\" x2=\"200\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"DG\" x1=\"200\" y1=\"370\" x2=\"200\" y2=\"127.512887\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line></g><g><line data-segment=\"RM\" x1=\"130\" y1=\"248.7564435\" x2=\"410\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"MD\" x1=\"410\" y1=\"248.7564435\" x2=\"200\" y2=\"370\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"DR\" x1=\"200\" y1=\"370\" x2=\"130\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line></g><path d=\"M184 370 L184 354 L200 354\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"188\" y=\"117.512887\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"40\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"208\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"108\" y=\"243.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"418\" y=\"253.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg></div>",
        "answer": "60°",
        "solution": "<ol><li>점 ㄴ이 ㄷ을 중심으로 돌아 ㄹ이 되었으므로 ㄷㄴ=ㄷㄹ입니다. 따라서 △ㄴㄷㄹ에서 ∠ㄷㄴㄹ과 ∠ㄴㄹㄷ은 같습니다. 이 각을 x°라 합시다.</li><li>회전으로 ∠ㄷㄴㄱ은 ∠ㄷㄹㅁ으로 옮겨지므로 ∠ㄷㄹㅁ도 x°입니다. 그림에서 ∠ㄴㄹㅁ은 두 각의 합인 2x°입니다.</li><li>ㄴㄷ∥ㄹㅁ이고 ㄴ, ㄹ, ㄱ이 한 직선 위에 있으므로 ∠ㄴㄹㅁ과 ∠ㄷㄴㄹ의 합은 180°입니다. 따라서 2x+x=180, x=60입니다.</li><li>△ㄱㄴㄷ의 직각을 이용하면 ∠ㄴㄱㄷ=30°입니다. 회전으로 ∠ㄷㅁㄹ=30°이고, ∠ㄴㄷㄹ=60°, 회전각 ∠ㄱㄷㅁ=60°입니다. 따라서 ∠ㄴㄷㄹ=<b>60°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"21 81.87 434 333\" role=\"img\" aria-label=\"직각삼각형 ㄱㄴㄷ을 ㄷ을 중심으로 돌려 ㄱ은 ㅁ으로, ㄴ은 빗변 ㄱㄴ 위의 ㄹ로 옮긴 그림. ㄴㄷ과 ㄹㅁ은 평행합니다, 목표각 60도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"195\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line data-segment=\"GN\" x1=\"200\" y1=\"127.512887\" x2=\"60\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"ND\" x1=\"60\" y1=\"370\" x2=\"200\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line><line data-segment=\"DG\" x1=\"200\" y1=\"370\" x2=\"200\" y2=\"127.512887\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px;\"></line></g><g><line data-segment=\"RM\" x1=\"130\" y1=\"248.7564435\" x2=\"410\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"MD\" x1=\"410\" y1=\"248.7564435\" x2=\"200\" y2=\"370\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line><line data-segment=\"DR\" x1=\"200\" y1=\"370\" x2=\"130\" y2=\"248.7564435\" style=\"stroke-dasharray: none; fill: none; stroke: rgb(92, 92, 92); stroke-width: 2.5px;\"></line></g><path d=\"M184 370 L184 354 L200 354\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M176 370 A24 24 0 0 1 187.99999999778632 349.21539031045154\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"154.76090763612422\" y=\"353.5000000019831\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 700; font-family: inherit;\">60°</text><text x=\"188\" y=\"117.512887\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"40\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"208\" y=\"390\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"108\" y=\"243.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text><text x=\"418\" y=\"253.7564435\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e3-example-4-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>직사각형 ㄱㄴㄷㄹ에서 ∠ㄹㄱㄷ=18°입니다. ㄱㄷ을 따라 ㄹ을 ㅁ에, ㄴㄷ을 따라 ㅁ을 ㅂ에 접습니다. ㅅ은 ㄱㅁ과 ㄴㄷ의 교점이고, ㅇ은 ㄱㄷ과 ㅅㅂ의 교점입니다. ∠ㅂㅇㄷ을 구하세요.</p><svg viewBox=\"8 127.98 360 249\" role=\"img\" aria-label=\"직사각형의 ㄹ을 대각선 ㄱㄷ으로 접어 ㅁ으로, 이어 아래 변을 따라 접어 ㅂ으로 옮긴 그림.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"220\" height=\"152\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"45.00\" y1=\"169.02\" x2=\"45.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"45.00\" y1=\"260.00\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"45.00\" y1=\"169.02\" x2=\"325.00\" y2=\"169.02\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"RD\" x1=\"325.00\" y1=\"169.02\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GO\" x1=\"45.00\" y1=\"169.02\" x2=\"218.05\" y2=\"225.25\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"OD\" x1=\"218.05\" y1=\"225.25\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GS\" x1=\"45.00\" y1=\"169.02\" x2=\"170.22\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"SM\" x1=\"170.22\" y1=\"260.00\" x2=\"271.52\" y2=\"333.60\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"MD\" x1=\"271.52\" y1=\"333.60\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"SB\" x1=\"170.22\" y1=\"260.00\" x2=\"271.52\" y2=\"186.40\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"BD\" x1=\"271.52\" y1=\"186.40\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M218.0495168499706 225.2496815029299 L235.84789072621942 212.31840595249548 A22 22 0 0 1 238.97276020846397 232.04805537917872 Z\" style=\"fill: rgb(200, 200, 200); stroke: none; stroke-width: 1px;\"></path><path d=\"M235.84789072621942 212.31840595249548 A22 22 0 0 1 238.97276020846397 232.04805537917872\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M77 169.02248505478624 A32 32 0 0 1 75.43380852144492 178.91102887478456\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"84\" y=\"180.02248505478624\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 12px; font-family: inherit;\">18°</text><text x=\"27.00\" y=\"162.02\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"27.00\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"332.00\" y=\"277.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"332.00\" y=\"162.02\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"266.52\" y=\"353.60\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"278.52\" y=\"187.40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"152.22\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text><text x=\"196.05\" y=\"220.25\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text></svg></div>",
        "answer": "54°",
        "solution": "<ol><li>첫 번째 접기에서 ㄱㄹ은 ㄱㅁ으로 옮겨지고 ㄱㄷ은 접는 선입니다. 따라서 ∠ㄹㄱㄷ=∠ㄷㄱㅁ=18°이고, ㄱㄹ과 ㄱㅁ이 이루는 각은 36°입니다.</li><li>ㄱㄹ∥ㄴㄷ이므로 ㄱㅁ과 ㄴㄷ이 이루는 각은 36°입니다. 두 번째 접기에서 ㄴㄷ은 접는 선이고 ㅁ은 ㅂ으로 옮겨지므로 ㅅㅂ과 ㄴㄷ이 이루는 각도 36°입니다.</li><li>ㄱㄷ은 가로선과 18°, ㅅㅂ은 반대쪽으로 가로선과 36°를 이룹니다. 따라서 ∠ㅂㅇㄷ=18°+36°=<b>54°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"8 127.98 360 249\" role=\"img\" aria-label=\"직사각형의 ㄹ을 대각선 ㄱㄷ으로 접어 ㅁ으로, 이어 아래 변을 따라 접어 ㅂ으로 옮긴 그림, 목표각 54도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"175\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"45.00\" y1=\"169.02\" x2=\"45.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"45.00\" y1=\"260.00\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"45.00\" y1=\"169.02\" x2=\"325.00\" y2=\"169.02\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"RD\" x1=\"325.00\" y1=\"169.02\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GO\" x1=\"45.00\" y1=\"169.02\" x2=\"218.05\" y2=\"225.25\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"OD\" x1=\"218.05\" y1=\"225.25\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GS\" x1=\"45.00\" y1=\"169.02\" x2=\"170.22\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"SM\" x1=\"170.22\" y1=\"260.00\" x2=\"271.52\" y2=\"333.60\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"MD\" x1=\"271.52\" y1=\"333.60\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"SB\" x1=\"170.22\" y1=\"260.00\" x2=\"271.52\" y2=\"186.40\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"BD\" x1=\"271.52\" y1=\"186.40\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M235.84789072621942 212.31840595249548 A22 22 0 0 1 238.97276020846397 232.04805537917872\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"245.0495168499706\" y=\"218.2496815029299\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">54°</text><path d=\"M77 169.02248505478624 A32 32 0 0 1 75.43380852144492 178.91102887478456\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"84\" y=\"180.02248505478624\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 12px; font-family: inherit;\">18°</text><text x=\"27.00\" y=\"162.02\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"27.00\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"332.00\" y=\"277.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"332.00\" y=\"162.02\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"266.52\" y=\"353.60\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"278.52\" y=\"187.40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"152.22\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text><text x=\"196.05\" y=\"220.25\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>직사각형 ㄱㄴㄷㄹ에서 ∠ㄹㄱㄷ=26°입니다. ㄱㄷ을 따라 ㄹ을 ㅁ에, ㄴㄷ을 따라 ㅁ을 ㅂ에 접습니다. ㅅ은 ㄱㅁ과 ㄴㄷ의 교점이고, ㅇ은 ㄱㄷ과 ㅅㅂ의 교점입니다. ∠ㅂㅇㄷ을 구하세요.</p><svg viewBox=\"8 82.39 360 305\" role=\"img\" aria-label=\"직사각형의 ㄹ을 대각선 ㄱㄷ으로 접어 ㅁ으로, 이어 아래 변을 따라 접어 ㅂ으로 옮긴 그림.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"179\" height=\"152\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"45.00\" y1=\"123.43\" x2=\"45.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"45.00\" y1=\"260.00\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"45.00\" y1=\"123.43\" x2=\"325.00\" y2=\"123.43\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"RD\" x1=\"325.00\" y1=\"123.43\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GO\" x1=\"45.00\" y1=\"123.43\" x2=\"199.51\" y2=\"198.80\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"OD\" x1=\"199.51\" y1=\"198.80\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GS\" x1=\"45.00\" y1=\"123.43\" x2=\"151.70\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"SM\" x1=\"151.70\" y1=\"260.00\" x2=\"217.39\" y2=\"344.08\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"MD\" x1=\"217.39\" y1=\"344.08\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"SB\" x1=\"151.70\" y1=\"260.00\" x2=\"217.39\" y2=\"175.92\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"BD\" x1=\"217.39\" y1=\"175.92\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M199.51390668559708 198.79634287874904 L213.05845914276156 181.46010629940116 A22 22 0 0 1 219.28737570417874 208.44050810810876 Z\" style=\"fill: rgb(200, 200, 200); stroke: none; stroke-width: 1px;\"></path><path d=\"M213.05845914276156 181.46010629940116 A22 22 0 0 1 219.28737570417874 208.44050810810876\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M77 123.43487520155881 A32 32 0 0 1 73.76140948157334 137.4627518988093\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"84\" y=\"134.4348752015588\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 12px; font-family: inherit;\">26°</text><text x=\"27.00\" y=\"116.43\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"27.00\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"332.00\" y=\"277.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"332.00\" y=\"116.43\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"212.39\" y=\"364.08\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"224.39\" y=\"176.92\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"133.70\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text><text x=\"177.51\" y=\"193.80\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text></svg></div>",
        "answer": "78°",
        "solution": "<ol><li>첫 번째 접기에서 ㄱㄹ은 ㄱㅁ으로 옮겨지고 ㄱㄷ은 접는 선입니다. 따라서 ∠ㄹㄱㄷ=∠ㄷㄱㅁ=26°이고, ㄱㄹ과 ㄱㅁ이 이루는 각은 52°입니다.</li><li>ㄱㄹ∥ㄴㄷ이므로 ㄱㅁ과 ㄴㄷ이 이루는 각은 52°입니다. 두 번째 접기에서 ㄴㄷ은 접는 선이고 ㅁ은 ㅂ으로 옮겨지므로 ㅅㅂ과 ㄴㄷ이 이루는 각도 52°입니다.</li><li>ㄱㄷ은 가로선과 26°, ㅅㅂ은 반대쪽으로 가로선과 52°를 이룹니다. 따라서 ∠ㅂㅇㄷ=26°+52°=<b>78°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"8 82.39 360 305\" role=\"img\" aria-label=\"직사각형의 ㄹ을 대각선 ㄱㄷ으로 접어 ㅁ으로, 이어 아래 변을 따라 접어 ㅂ으로 옮긴 그림, 목표각 78도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"215\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"GN\" x1=\"45.00\" y1=\"123.43\" x2=\"45.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"ND\" x1=\"45.00\" y1=\"260.00\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"GR\" x1=\"45.00\" y1=\"123.43\" x2=\"325.00\" y2=\"123.43\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"RD\" x1=\"325.00\" y1=\"123.43\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GO\" x1=\"45.00\" y1=\"123.43\" x2=\"199.51\" y2=\"198.80\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"OD\" x1=\"199.51\" y1=\"198.80\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"GS\" x1=\"45.00\" y1=\"123.43\" x2=\"151.70\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"SM\" x1=\"151.70\" y1=\"260.00\" x2=\"217.39\" y2=\"344.08\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"MD\" x1=\"217.39\" y1=\"344.08\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(136, 136, 136); stroke-width: 2px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"SB\" x1=\"151.70\" y1=\"260.00\" x2=\"217.39\" y2=\"175.92\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line data-segment=\"BD\" x1=\"217.39\" y1=\"175.92\" x2=\"325.00\" y2=\"260.00\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><path d=\"M213.05845914276156 181.46010629940116 A22 22 0 0 1 219.28737570417874 208.44050810810876\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M77 123.43487520155881 A32 32 0 0 1 73.76140948157334 137.4627518988093\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"84\" y=\"134.4348752015588\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 12px; font-family: inherit;\">26°</text><text x=\"27.00\" y=\"116.43\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"27.00\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"332.00\" y=\"277.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"332.00\" y=\"116.43\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"212.39\" y=\"364.08\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"224.39\" y=\"176.92\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text><text x=\"133.70\" y=\"278.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text><text x=\"177.51\" y=\"193.80\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅇ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-exploration-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 점 ㅁ, 변 ㄷㄹ 위에 점 ㅂ이 있습니다. ∠ㅁㄱㅂ=45°, ∠ㄱㅁㅂ=54°일 때, 그림에서 ∠ㄱㅂㄹ의 크기를 구하세요.</p><svg viewBox=\"51 6.42 405 411\" role=\"img\" aria-label=\"정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 ㅁ, 변 ㄷㄹ 위에 ㅂ이 있습니다. ∠ㅁㄱㅂ=45도, ∠ㄱㅁㅂ=54도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"189\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"ㄱㄴ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄴㄷ\" x1=\"408\" y1=\"50\" x2=\"408\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄷㄹ\" x1=\"408\" y1=\"370\" x2=\"88\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄹㄱ\" x1=\"88\" y1=\"370\" x2=\"88\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅁ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"282.493609\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅂ\" x1=\"88\" y1=\"50\" x2=\"138.683021\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㅁㅂ\" x1=\"408\" y1=\"282.493609\" x2=\"138.683021\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><path d=\"M396 50 L396 62 L408 62 M88 358 L100 358 L100 370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><path d=\"M107.416408 64.106846 A24 24 0 0 1 91.754427 73.70452\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"102.512435\" y=\"93.368807\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">45°</text><path d=\"M389.392609 268.974548 A23 23 0 0 0 386.1257 289.601\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"356.529401\" y=\"280.766927\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">54°</text><path d=\"M134.772159 345.307791 A25 25 0 0 0 113.683021 370\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><text x=\"70\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"419\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"419\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"70\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"420\" y=\"286.493609\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"132.683021\" y=\"394\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "81°",
        "solution": "<ol><li>ㄴㄷ을 ㄴ 너머로 늘려 ㄴㅅ=ㄹㅂ이 되도록 잡고 ㄱㅅ을 잇습니다. △ㄱㄴㅅ과 △ㄱㄹㅂ은 두 변과 끼인 직각이 같아 합동이므로 ㄱㅅ=ㄱㅂ이고 ∠ㅂㄱㅅ=90°입니다.</li><li>∠ㅁㄱㅂ=45°이므로 ∠ㅁㄱㅅ=45°입니다. △ㄱㅁㅂ과 △ㄱㅁㅅ은 두 변과 끼인각이 같아 합동이므로 ∠ㄱㅁㅅ=∠ㄱㅁㅂ=54°입니다.</li><li>∠ㅅㅁㅂ=54°+54°=108°입니다. ㅅ, ㅁ, ㄷ이 일직선이므로 ∠ㅂㅁㄷ=180°−108°=72°이고, 직각삼각형 ㅁㅂㄷ에서 ∠ㅁㅂㄷ=18°입니다.</li><li>△ㄱㅁㅂ에서 ∠ㄱㅂㅁ=180°−45°−54°=81°입니다. ㅂ에서 ㄹ과 ㄷ이 일직선임을 이용하면 ∠ㄱㅂㄹ=180°−81°−18°=81°이므로 답은 <b>81°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"51 -31.31 403 448\" role=\"img\" aria-label=\"정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 ㅁ, 변 ㄷㄹ 위에 ㅂ이 있습니다. ∠ㅁㄱㅂ=45도, ∠ㄱㅁㅂ=54도. 구하는 각은 81도입니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"197\" height=\"219\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"ㄱㄴ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄴㄷ\" x1=\"408\" y1=\"50\" x2=\"408\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄷㄹ\" x1=\"408\" y1=\"370\" x2=\"88\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄹㄱ\" x1=\"88\" y1=\"370\" x2=\"88\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅁ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"282.493609\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅂ\" x1=\"88\" y1=\"50\" x2=\"138.683021\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㅁㅂ\" x1=\"408\" y1=\"282.493609\" x2=\"138.683021\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄴㅅ\" x1=\"408\" y1=\"50\" x2=\"408\" y2=\"-0.683021\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.8px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"ㄱㅅ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"-0.683021\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.8px; stroke-dasharray: 5px, 4px;\"></line><text x=\"417\" y=\"3.316979\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text><path d=\"M396 50 L396 62 L408 62 M88 358 L100 358 L100 370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><path d=\"M107.416408 64.106846 A24 24 0 0 1 91.754427 73.70452\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"102.512435\" y=\"93.368807\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">45°</text><path d=\"M389.392609 268.974548 A23 23 0 0 0 386.1257 289.601\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"356.529401\" y=\"280.766927\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">54°</text><path d=\"M134.772159 345.307791 A25 25 0 0 0 113.683021 370\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 1.8px;\"></path><text x=\"93.943941\" y=\"344.475942\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">81°</text><text x=\"70\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"419\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"419\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"70\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"420\" y=\"286.493609\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"132.683021\" y=\"394\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 점 ㅁ, 변 ㄷㄹ 위에 점 ㅂ이 있습니다. ∠ㅁㄱㅂ=45°, ∠ㄱㅁㅂ=71°일 때, 그림에서 ∠ㄱㅂㅁ의 크기를 구하세요.</p><svg viewBox=\"51 6.42 405 411\" role=\"img\" aria-label=\"정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 ㅁ, 변 ㄷㄹ 위에 ㅂ이 있습니다. ∠ㅁㄱㅂ=45도, ∠ㄱㅁㅂ=71도.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"189\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"ㄱㄴ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄴㄷ\" x1=\"408\" y1=\"50\" x2=\"408\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄷㄹ\" x1=\"408\" y1=\"370\" x2=\"88\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄹㄱ\" x1=\"88\" y1=\"370\" x2=\"88\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅁ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"160.184836\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅂ\" x1=\"88\" y1=\"50\" x2=\"244.074428\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㅁㅂ\" x1=\"408\" y1=\"160.184836\" x2=\"244.074428\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><path d=\"M396 50 L396 62 L408 62 M88 358 L100 358 L100 370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><path d=\"M110.692446 57.813636 A24 24 0 0 1 98.520908 71.571057\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"112.703007\" y=\"84.817902\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">45°</text><path d=\"M386.253073 152.696769 A23 23 0 0 0 393.839786 178.309084\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"357.770751\" y=\"177.397496\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">71°</text><path d=\"M233.11515 347.530149 A25 25 0 0 1 259.465965 350.299731\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 1.8px;\"></path><text x=\"70\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"419\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"419\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"70\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"420\" y=\"164.184836\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"238.074428\" y=\"394\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "64°",
        "solution": "<ol><li>ㄴㄷ을 ㄴ 너머로 늘려 ㄴㅅ=ㄹㅂ이 되도록 잡고 ㄱㅅ을 잇습니다. △ㄱㄴㅅ과 △ㄱㄹㅂ은 두 변과 끼인 직각이 같아 합동이므로 ㄱㅅ=ㄱㅂ이고 ∠ㅂㄱㅅ=90°입니다.</li><li>∠ㅁㄱㅂ=45°이므로 ∠ㅁㄱㅅ=45°입니다. △ㄱㅁㅂ과 △ㄱㅁㅅ은 두 변과 끼인각이 같아 합동이므로 ∠ㄱㅁㅅ=∠ㄱㅁㅂ=71°입니다.</li><li>∠ㅅㅁㅂ=71°+71°=142°입니다. ㅅ, ㅁ, ㄷ이 일직선이므로 ∠ㅂㅁㄷ=180°−142°=38°이고, 직각삼각형 ㅁㅂㄷ에서 ∠ㅁㅂㄷ=52°입니다.</li><li>△ㄱㅁㅂ에서 ∠ㄱㅂㅁ=180°−45°−71°=64°입니다. ㅂ에서 ㄹ과 ㄷ이 일직선임을 이용하면 ∠ㄱㅂㅁ=64°이므로 답은 <b>64°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"51 -136.7 403 553\" role=\"img\" aria-label=\"정사각형 ㄱㄴㄷㄹ의 변 ㄴㄷ 위에 ㅁ, 변 ㄷㄹ 위에 ㅂ이 있습니다. ∠ㅁㄱㅂ=45도, ∠ㄱㅁㅂ=71도. 구하는 각은 64도입니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"160\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line data-segment=\"ㄱㄴ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄴㄷ\" x1=\"408\" y1=\"50\" x2=\"408\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄷㄹ\" x1=\"408\" y1=\"370\" x2=\"88\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄹㄱ\" x1=\"88\" y1=\"370\" x2=\"88\" y2=\"50\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅁ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"160.184836\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄱㅂ\" x1=\"88\" y1=\"50\" x2=\"244.074428\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㅁㅂ\" x1=\"408\" y1=\"160.184836\" x2=\"244.074428\" y2=\"370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.3px;\"></line><line data-segment=\"ㄴㅅ\" x1=\"408\" y1=\"50\" x2=\"408\" y2=\"-106.074428\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.8px; stroke-dasharray: 5px, 4px;\"></line><line data-segment=\"ㄱㅅ\" x1=\"88\" y1=\"50\" x2=\"408\" y2=\"-106.074428\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.8px; stroke-dasharray: 5px, 4px;\"></line><text x=\"417\" y=\"-102.074428\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅅ</text><path d=\"M396 50 L396 62 L408 62 M88 358 L100 358 L100 370\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><path d=\"M110.692446 57.813636 A24 24 0 0 1 98.520908 71.571057\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"112.703007\" y=\"84.817902\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">45°</text><path d=\"M386.253073 152.696769 A23 23 0 0 0 393.839786 178.309084\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 1.8px;\"></path><text x=\"357.770751\" y=\"177.397496\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">71°</text><path d=\"M233.11515 347.530149 A25 25 0 0 1 259.465965 350.299731\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 1.8px;\"></path><text x=\"239.987266\" y=\"328.257471\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 17px; font-weight: 700; font-family: inherit;\">64°</text><text x=\"70\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄱ</text><text x=\"419\" y=\"40\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄴ</text><text x=\"419\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄷ</text><text x=\"70\" y=\"388\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㄹ</text><text x=\"420\" y=\"164.184836\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅁ</text><text x=\"238.074428\" y=\"394\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 17px; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-example-1-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>원 O 위에 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ이 차례대로 있습니다. ㄱㄴ=ㄴㄷ=ㄷㄹ이고 ㄹㅁ=ㅁㅂ=ㅂㄱ입니다. 그림에서 ∠ㄷㄹㅁ의 크기를 구하세요.</p><svg viewBox=\"64.17 4.42 379 360\" role=\"img\" aria-label=\"원 중심 O에서 점 ㄹ, ㄷ, ㅁ로 반지름을 그린 그림. 표시한 각을 구합니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"202\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><circle cx=\"250\" cy=\"200\" r=\"145\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></circle><line x1=\"250\" y1=\"55\" x2=\"357.756\" y2=\"102.976062\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"357.756\" y1=\"102.976062\" x2=\"394.205675\" y2=\"215.156627\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"394.205675\" y1=\"215.156627\" x2=\"335.228862\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"335.228862\" y1=\"317.307464\" x2=\"164.771138\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"164.771138\" y1=\"317.307464\" x2=\"112.096805\" y2=\"155.192536\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"112.096805\" y1=\"155.192536\" x2=\"250\" y2=\"55\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><circle cx=\"250\" cy=\"200\" r=\"3\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px;\"></circle><text x=\"258\" y=\"215\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">O</text><text text-anchor=\"middle\" x=\"250\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄱ</text><text text-anchor=\"middle\" x=\"374.105186\" y=\"93.255189\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄴ</text><text text-anchor=\"middle\" x=\"416.085157\" y=\"222.456253\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄷ</text><text text-anchor=\"middle\" x=\"348.160138\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄹ</text><text text-anchor=\"middle\" x=\"151.839862\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅁ</text><text text-anchor=\"middle\" x=\"91.173562\" y=\"153.394162\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "120°",
        "solution": "<ol><li>원의 중심과 여섯 점을 이으면 모두 반지름입니다. 같은 길이의 선분과 두 반지름으로 만든 삼각형은 서로 합동입니다.</li><li>첫 번째 묶음의 중심각을 a°, 두 번째 묶음의 중심각을 b°라 하면 3a+3b=360°이므로 a+b=120°입니다.</li><li>물어보는 각은 두 이등변삼각형의 밑각의 합입니다. 따라서 표시한 한 각은 (180°−a°)÷2+(180°−b°)÷2=(360°−120°)÷2=<b>120°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"65.25 4.42 377 360\" role=\"img\" aria-label=\"원 중심 O에서 점 ㄹ, ㄷ, ㅁ로 반지름을 그린 그림. 표시한 각은 120도입니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"230\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><circle cx=\"250\" cy=\"200\" r=\"145\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></circle><line x1=\"250\" y1=\"55\" x2=\"357.756\" y2=\"102.976062\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"357.756\" y1=\"102.976062\" x2=\"394.205675\" y2=\"215.156627\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"394.205675\" y1=\"215.156627\" x2=\"335.228862\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"335.228862\" y1=\"317.307464\" x2=\"164.771138\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"164.771138\" y1=\"317.307464\" x2=\"112.096805\" y2=\"155.192536\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"112.096805\" y1=\"155.192536\" x2=\"250\" y2=\"55\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"250\" y1=\"200\" x2=\"335.228862\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><line x1=\"250\" y1=\"200\" x2=\"394.205675\" y2=\"215.156627\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><line x1=\"250\" y1=\"200\" x2=\"164.771138\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><circle cx=\"250\" cy=\"200\" r=\"3\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px;\"></circle><text x=\"258\" y=\"215\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">O</text><path d=\"M346.728862 297.38888 A23 23 0 0 0 312.228862 317.307464\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"301.954096\" y=\"287.519733\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">120°</text><text text-anchor=\"middle\" x=\"250\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄱ</text><text text-anchor=\"middle\" x=\"374.105186\" y=\"93.255189\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄴ</text><text text-anchor=\"middle\" x=\"416.085157\" y=\"222.456253\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄷ</text><text text-anchor=\"middle\" x=\"348.160138\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄹ</text><text text-anchor=\"middle\" x=\"151.839862\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅁ</text><text text-anchor=\"middle\" x=\"91.173562\" y=\"153.394162\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>원 O 위에 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ이 차례대로 있습니다. ㄱㄴ=ㄴㄷ=ㄷㄹ이고 ㄹㅁ=ㅁㅂ=ㅂㄱ입니다. 중심각 ㄱOㄴ이 72°일 때 그림에서 ∠ㄱㄴㄷ의 크기를 구하세요.</p><svg viewBox=\"56.92 4.42 379 360\" role=\"img\" aria-label=\"원 중심 O에서 점 ㄴ, ㄱ, ㄷ로 반지름을 그린 그림. 중심각 ㄱOㄴ은 72도. 표시한 각을 구합니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"202\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><circle cx=\"250\" cy=\"200\" r=\"145\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></circle><line x1=\"250\" y1=\"55\" x2=\"387.903195\" y2=\"155.192536\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"387.903195\" y1=\"155.192536\" x2=\"335.228862\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"335.228862\" y1=\"317.307464\" x2=\"164.771138\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"164.771138\" y1=\"317.307464\" x2=\"105.794325\" y2=\"215.156627\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"105.794325\" y1=\"215.156627\" x2=\"142.244\" y2=\"102.976062\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"142.244\" y1=\"102.976062\" x2=\"250\" y2=\"55\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"250\" y1=\"200\" x2=\"250\" y2=\"55\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><line x1=\"250\" y1=\"200\" x2=\"387.903195\" y2=\"155.192536\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><circle cx=\"250\" cy=\"200\" r=\"3\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px;\"></circle><text x=\"258\" y=\"215\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">O</text><path d=\"M250 172 A28 28 0 0 1 276.629582 191.347524\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"264.038122\" y=\"167.785218\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">72°</text><text text-anchor=\"middle\" x=\"250\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄱ</text><text text-anchor=\"middle\" x=\"408.826438\" y=\"153.394162\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄴ</text><text text-anchor=\"middle\" x=\"348.160138\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄷ</text><text text-anchor=\"middle\" x=\"151.839862\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄹ</text><text text-anchor=\"middle\" x=\"83.914843\" y=\"222.456253\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅁ</text><text text-anchor=\"middle\" x=\"125.894814\" y=\"93.255189\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "108°",
        "solution": "<ol><li>반지름 Oㄱ, Oㄴ, Oㄷ은 같고 ㄱㄴ=ㄴㄷ이므로 △Oㄱㄴ과 △Oㄴㄷ은 합동입니다.</li><li>∠ㄴOㄷ=72°이고 각 삼각형은 이등변삼각형입니다. 따라서 ∠ㄱㄴO=∠Oㄴㄷ=(180°−72°)÷2=54°입니다.</li><li>두 각을 더하면 ∠ㄱㄴㄷ=<b>108°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"57.99 4.42 377 360\" role=\"img\" aria-label=\"원 중심 O에서 점 ㄴ, ㄱ, ㄷ로 반지름을 그린 그림. 중심각 ㄱOㄴ은 72도. 표시한 각은 108도입니다.\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"230\" height=\"220\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><circle cx=\"250\" cy=\"200\" r=\"145\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></circle><line x1=\"250\" y1=\"55\" x2=\"387.903195\" y2=\"155.192536\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"387.903195\" y1=\"155.192536\" x2=\"335.228862\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"335.228862\" y1=\"317.307464\" x2=\"164.771138\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"164.771138\" y1=\"317.307464\" x2=\"105.794325\" y2=\"215.156627\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"105.794325\" y1=\"215.156627\" x2=\"142.244\" y2=\"102.976062\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"142.244\" y1=\"102.976062\" x2=\"250\" y2=\"55\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></line><line x1=\"250\" y1=\"200\" x2=\"387.903195\" y2=\"155.192536\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><line x1=\"250\" y1=\"200\" x2=\"250\" y2=\"55\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><line x1=\"250\" y1=\"200\" x2=\"335.228862\" y2=\"317.307464\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 1.4px; stroke-dasharray: 5px, 3px;\"></line><circle cx=\"250\" cy=\"200\" r=\"3\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px;\"></circle><text x=\"258\" y=\"215\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">O</text><path d=\"M250 172 A28 28 0 0 1 276.629582 191.347524\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"264.038122\" y=\"167.785218\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; font-family: inherit;\">72°</text><path d=\"M369.295804 141.673475 A23 23 0 0 0 380.795804 177.066836\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"339.007765\" y=\"173.480267\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 16px; font-weight: 700; font-family: inherit;\">108°</text><text text-anchor=\"middle\" x=\"250\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄱ</text><text text-anchor=\"middle\" x=\"408.826438\" y=\"153.394162\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄴ</text><text text-anchor=\"middle\" x=\"348.160138\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄷ</text><text text-anchor=\"middle\" x=\"151.839862\" y=\"340.105838\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㄹ</text><text text-anchor=\"middle\" x=\"83.914843\" y=\"222.456253\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅁ</text><text text-anchor=\"middle\" x=\"125.894814\" y=\"93.255189\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 16px; text-anchor: middle; font-family: inherit;\">ㅂ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-example-4-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>ㄱㄴ=ㄴㄷ이고 △ㄱㄴㅁ과 △ㄱㄷㄹ은 정삼각형입니다. ∠ㄴㄱㄷ=64°일 때 ∠ㅁㄷㄴ과 ∠ㄴㄹㄷ을 차례대로 구하세요.</p><svg viewBox=\"24 24.87 465 278\" role=\"img\" aria-label=\"이등변삼각형과 두 정삼각형, ㄱㄴ과 ㄴㄷ이 같고 ∠ㄴㄱㄷ은 64도, 표시한 각을 구함\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"152\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"261.784002\" y1=\"98.894005\" x2=\"136.332534\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"136.332534\" y1=\"259.464737\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"60\" y2=\"70.535263\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"70.535263\" x2=\"136.332534\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"340.099613\" y1=\"259.464737\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"136.332534\" y1=\"259.464737\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"70.535263\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M250.086442 113.866216 A19 19 0 0 0 270.113057 115.971091\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></path><text x=\"249.393821\" y=\"145.663926\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">64°</text><path d=\"M323.518859 248.280883 A20 20 0 0 0 320.099613 259.464737\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"243.784002\" y=\"86.894005\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"118.332534\" y=\"278.464737\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"332.099613\" y=\"279.464737\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"43\" y=\"60.535263\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"452\" y=\"116.355965\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg></div>",
        "answer": "㉠ 34°, ㉡ 30°",
        "solution": "<ol><li>△ㄱㄴㄷ이 이등변삼각형이므로 두 밑각은 각각 64°, ∠ㄱㄴㄷ은 52°입니다.</li><li>ㄴㅁ=ㄱㄴ=ㄴㄷ이고 ∠ㅁㄴㄷ=60°+52°=112°입니다. 따라서 ㉠인 ∠ㅁㄷㄴ=(180°−112°)÷2=34°입니다.</li><li>삼각형 ㄴㄱㄹ과 ㄴㄷㄹ은 세 변씩 같아 합동입니다. 따라서 ∠ㄱㄹㄷ의 60°를 ㄴㄹ이 반으로 나눕니다. ㉡인 ∠ㄴㄹㄷ=30°입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"24 24.87 465 278\" role=\"img\" aria-label=\"이등변삼각형과 두 정삼각형, ㄱㄴ과 ㄴㄷ이 같고 ∠ㄴㄱㄷ은 64도, 표시한 각은 34도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"152\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"261.784002\" y1=\"98.894005\" x2=\"136.332534\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"136.332534\" y1=\"259.464737\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"60\" y2=\"70.535263\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"70.535263\" x2=\"136.332534\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"340.099613\" y1=\"259.464737\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"136.332534\" y1=\"259.464737\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"70.535263\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M250.086442 113.866216 A19 19 0 0 0 270.113057 115.971091\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></path><text x=\"249.393821\" y=\"145.663926\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">64°</text><path d=\"M323.518859 248.280883 A20 20 0 0 0 320.099613 259.464737\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"290.978507\" y=\"251.892759\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 700; font-family: inherit;\">34°</text><text x=\"243.784002\" y=\"86.894005\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"118.332534\" y=\"278.464737\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"332.099613\" y=\"279.464737\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"43\" y=\"60.535263\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"452\" y=\"116.355965\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg><svg viewBox=\"24 24.87 465 278\" role=\"img\" aria-label=\"이등변삼각형과 두 정삼각형, ㄱㄴ과 ㄴㄷ이 같고 ∠ㄴㄱㄷ은 64도, 표시한 각은 30도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"152\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"261.784002\" y1=\"98.894005\" x2=\"136.332534\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"136.332534\" y1=\"259.464737\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"60\" y2=\"70.535263\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"70.535263\" x2=\"136.332534\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"261.784002\" y1=\"98.894005\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"340.099613\" y1=\"259.464737\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"136.332534\" y1=\"259.464737\" x2=\"440\" y2=\"111.355965\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"70.535263\" x2=\"340.099613\" y2=\"259.464737\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M250.086442 113.866216 A19 19 0 0 0 270.113057 115.971091\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></path><text x=\"249.393821\" y=\"145.663926\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">64°</text><path d=\"M422.024125 120.1234 A20 20 0 0 0 428.81616 127.936729\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"399.547513\" y=\"144.566532\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 700; font-family: inherit;\">30°</text><text x=\"243.784002\" y=\"86.894005\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"118.332534\" y=\"278.464737\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"332.099613\" y=\"279.464737\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"43\" y=\"60.535263\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"452\" y=\"116.355965\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>ㄱㄴ=ㄴㄷ이고 △ㄱㄴㅁ과 △ㄱㄷㄹ은 정삼각형입니다. ∠ㄱㄴㄷ=48°일 때 ∠ㅁㄷㄴ과 ∠ㄴㄹㄷ을 차례대로 구하세요.</p><svg viewBox=\"24 18.22 465 292\" role=\"img\" aria-label=\"각 ㄱㄴㄷ이 주어진 이등변삼각형과 두 정삼각형\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"159\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"267.980806\" y1=\"108.097415\" x2=\"125.705348\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"125.705348\" y1=\"266.110264\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"60\" y2=\"63.889736\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"63.889736\" x2=\"125.705348\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"338.332726\" y1=\"266.110264\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"125.705348\" y1=\"266.110264\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"63.889736\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M322.152385 254.35456 A20 20 0 0 0 318.332726 266.110264\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"249.980806\" y=\"96.097415\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"107.705348\" y=\"285.110264\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"330.332726\" y=\"286.110264\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"43\" y=\"53.889736\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"452\" y=\"131.177359\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg></div>",
        "answer": "㉠ 36°, ㉡ 30°",
        "solution": "<ol><li>△ㄱㄴㄷ이 이등변삼각형이므로 두 밑각은 각각 66°, ∠ㄱㄴㄷ은 48°입니다.</li><li>ㄴㅁ=ㄱㄴ=ㄴㄷ이고 ∠ㅁㄴㄷ=60°+48°=108°입니다. 따라서 ㉠인 ∠ㅁㄷㄴ=(180°−108°)÷2=36°입니다.</li><li>삼각형 ㄴㄱㄹ과 ㄴㄷㄹ은 세 변씩 같아 합동입니다. 따라서 ∠ㄱㄹㄷ의 60°를 ㄴㄹ이 반으로 나눕니다. ㉡인 ∠ㄴㄹㄷ=30°입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"24 18.22 465 292\" role=\"img\" aria-label=\"이등변삼각형과 두 정삼각형, ㄱㄴ과 ㄴㄷ이 같고 ∠ㄴㄱㄷ은 66도, 표시한 각은 36도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"159\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"267.980806\" y1=\"108.097415\" x2=\"125.705348\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"125.705348\" y1=\"266.110264\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"60\" y2=\"63.889736\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"63.889736\" x2=\"125.705348\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"338.332726\" y1=\"266.110264\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"125.705348\" y1=\"266.110264\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"63.889736\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M255.267322 122.217164 A19 19 0 0 0 275.708808 125.454776\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></path><text x=\"253.410562\" y=\"154.580326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">66°</text><path d=\"M322.152385 254.35456 A20 20 0 0 0 318.332726 266.110264\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"289.437295\" y=\"257.822535\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 700; font-family: inherit;\">36°</text><text x=\"249.980806\" y=\"96.097415\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"107.705348\" y=\"285.110264\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"330.332726\" y=\"286.110264\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"43\" y=\"53.889736\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"452\" y=\"131.177359\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg><svg viewBox=\"24 18.22 465 292\" role=\"img\" aria-label=\"이등변삼각형과 두 정삼각형, ㄱㄴ과 ㄴㄷ이 같고 ∠ㄴㄱㄷ은 66도, 표시한 각은 30도\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"159\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><g><line x1=\"267.980806\" y1=\"108.097415\" x2=\"125.705348\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"125.705348\" y1=\"266.110264\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"60\" y2=\"63.889736\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"63.889736\" x2=\"125.705348\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"267.980806\" y1=\"108.097415\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"338.332726\" y1=\"266.110264\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"125.705348\" y1=\"266.110264\" x2=\"440\" y2=\"126.177359\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line><line x1=\"60\" y1=\"63.889736\" x2=\"338.332726\" y2=\"266.110264\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2.5px; stroke-linecap: round; stroke-linejoin: round;\"></line></g><path d=\"M255.267322 122.217164 A19 19 0 0 0 275.708808 125.454776\" style=\"fill: none; stroke: rgb(22, 22, 22); stroke-width: 2px;\"></path><text x=\"253.410562\" y=\"154.580326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">66°</text><path d=\"M421.729089 134.312088 A20 20 0 0 0 428.24429 142.357695\" style=\"fill: none; stroke: rgb(100, 100, 100); stroke-width: 2px;\"></path><text x=\"398.582716\" y=\"158.238127\" style=\"fill: rgb(100, 100, 100); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 700; font-family: inherit;\">30°</text><text x=\"249.980806\" y=\"96.097415\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄱ</text><text x=\"107.705348\" y=\"285.110264\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄴ</text><text x=\"330.332726\" y=\"286.110264\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄷ</text><text x=\"43\" y=\"53.889736\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㅁ</text><text x=\"452\" y=\"131.177359\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">ㄹ</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-mission-3-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>정삼각형 ㄱㄴㄷ과 정삼각형 ㄷㄹㅁ이 있습니다. ∠ㄴㅁㄷ=126°일 때 그림의 ∠ㄱㄹㅁ의 크기를 구하세요.</p><svg data-source52-figure=\"equilateral-rotation\" data-target-angle=\"126\" viewBox=\"-131.04 -19.2 254 268\" role=\"img\" aria-label=\"공통 꼭짓점 ㄷ을 둔 두 정삼각형, 주어진 각과 목표각 ㄱㄹㅁ 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"181\" height=\"191\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line x1=\"80.00\" y1=\"175.00\" x2=\"-90.04\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-90.04\" y1=\"175.00\" x2=\"-5.02\" y2=\"27.75\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-5.02\" y1=\"27.75\" x2=\"80.00\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"80.00\" y1=\"175.00\" x2=\"-63.78\" y2=\"200.35\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-63.78\" y1=\"200.35\" x2=\"-13.85\" y2=\"63.16\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-13.85\" y1=\"63.16\" x2=\"80.00\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-63.78\" y1=\"200.35\" x2=\"-90.04\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-13.85\" y1=\"63.16\" x2=\"-5.02\" y2=\"27.75\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M-76.73,187.85 A18 18 0 0 1 -46.06,197.23\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M-9.49,45.69 A18 18 0 0 0 -20,80.07\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text style=\"paint-order: stroke; stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; fill: rgb(92, 92, 92); font-size: 14px; font-weight: 600; font-family: inherit;\" x=\"-75.01\" y=\"175.66\">126°</text><text x=\"-11.02\" y=\"15.75\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"-112.04\" y=\"191.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"88.00\" y=\"191.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"-3.85\" y=\"59.16\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"-69.78\" y=\"224.35\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅁ</text></svg></div>",
        "answer": "174°",
        "solution": "<ol><li>점 ㄷ을 중심으로 시계 방향 60° 회전하면 ㄴ은 ㄱ으로, ㅁ은 ㄹ로 옮겨지고 ㄷ은 그대로입니다. 따라서 ∠ㄱㄹㄷ=∠ㄴㅁㄷ=126°입니다.</li><li>정삼각형 ㄷㄹㅁ에서 ∠ㄷㄹㅁ=60°입니다. 그림에서 ∠ㄱㄹㅁ은 점 ㄹ의 나머지 각이므로 ∠ㄱㄹㅁ=360°−126°−60°=<b>174°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 5 229 68\" role=\"img\" aria-label=\"정삼각형의 목표각: 174°\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"76\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M18 54 A32 32 0 0 1 45 24\" fill=\"none\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 3px;\"></path><text x=\"62\" y=\"48\" fill=\"#191511\" font-size=\"21\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 21px; font-family: inherit;\">∠ㄱㄹㅁ = 174°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>정삼각형 ㄱㄴㄷ과 정삼각형 ㄷㄹㅁ이 있습니다. ∠ㄴㅁㄷ=138°일 때 그림의 ∠ㄱㄹㅁ의 크기를 구하세요.</p><svg data-source52-figure=\"equilateral-rotation\" data-target-angle=\"138\" viewBox=\"-145.35 -31.97 268 281\" role=\"img\" aria-label=\"공통 꼭짓점 ㄷ을 둔 두 정삼각형, 주어진 각과 목표각 ㄱㄹㅁ 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"183\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><line x1=\"80.00\" y1=\"175.00\" x2=\"-104.35\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-104.35\" y1=\"175.00\" x2=\"-12.18\" y2=\"15.34\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-12.18\" y1=\"15.34\" x2=\"80.00\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"80.00\" y1=\"175.00\" x2=\"-63.78\" y2=\"200.35\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-63.78\" y1=\"200.35\" x2=\"-13.85\" y2=\"63.16\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-13.85\" y1=\"63.16\" x2=\"80.00\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-63.78\" y1=\"200.35\" x2=\"-104.35\" y2=\"175.00\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"-13.85\" y1=\"63.16\" x2=\"-12.18\" y2=\"15.34\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M-79.05,190.81 A18 18 0 0 1 -46.06,197.23\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M-13.22,45.17 A18 18 0 0 0 -20,80.07\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text style=\"paint-order: stroke; stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; fill: rgb(92, 92, 92); font-size: 14px; font-weight: 600; font-family: inherit;\" x=\"-78.06\" y=\"174.90\">138°</text><text x=\"-18.18\" y=\"3.34\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"-126.35\" y=\"191.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"88.00\" y=\"191.00\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"-3.85\" y=\"59.16\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"-69.78\" y=\"224.35\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅁ</text></svg></div>",
        "answer": "162°",
        "solution": "<ol><li>점 ㄷ을 중심으로 시계 방향 60° 회전하면 ㄴ은 ㄱ으로, ㅁ은 ㄹ로 옮겨지고 ㄷ은 그대로입니다. 따라서 ∠ㄱㄹㄷ=∠ㄴㅁㄷ=138°입니다.</li><li>정삼각형 ㄷㄹㅁ에서 ∠ㄷㄹㅁ=60°입니다. 그림에서 ∠ㄱㄹㅁ은 점 ㄹ의 나머지 각이므로 ∠ㄱㄹㅁ=360°−138°−60°=<b>162°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 5 229 68\" role=\"img\" aria-label=\"정삼각형의 목표각: 162°\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"76\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M18 54 A32 32 0 0 1 45 24\" fill=\"none\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 3px;\"></path><text x=\"62\" y=\"48\" fill=\"#191511\" font-size=\"21\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 21px; font-family: inherit;\">∠ㄱㄹㅁ = 162°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-mission-4-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>넓이가 441cm²인 정사각형 ㄱㄴㄷㄹ의 각 변의 삼등분점을 이어 작은 정사각형 ㅁㅂㅅㅇ을 그렸습니다. 작은 정사각형 ㅁㅂㅅㅇ의 넓이를 구하세요.</p><svg data-source52-figure=\"square-trisection-inner-area\" data-k=\"7\" data-side-length=\"21\" data-outer-area=\"441\" data-g=\"72,44\" data-n=\"72,320\" data-d=\"348,320\" data-r=\"348,44\" data-m=\"256,44\" data-b=\"72,136\" data-s=\"164,320\" data-o=\"348,228\" viewBox=\"27 -16.19 373 396\" role=\"img\" aria-label=\"넓이가 441제곱센티미터인 정사각형의 각 변을 삼등분한 점을 이어 만든 작은 정사각형의 넓이 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"180\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"72,44 256,44 72,136\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"348,44 256,44 348,228\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"348,320 348,228 164,320\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"72,320 164,320 72,136\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"256,44 72,136 164,320 348,228\" style=\"fill: rgb(255, 255, 255); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><path d=\"M72,44 L348,44 L348,320 L72,320 Z\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></path><path d=\"M256,44 L72,136 L164,320 L348,228 Z\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></path><text x=\"48\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"356\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"356\" y=\"342\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"48\" y=\"342\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"245\" y=\"28\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"54\" y=\"140\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"154\" y=\"352\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅅ</text><text x=\"356\" y=\"232\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅇ</text></svg></div>",
        "answer": "245cm²",
        "solution": "<ol><li>바깥 정사각형의 넓이는 441cm²=21cm×21cm이므로 한 변은 21cm입니다. 한 변을 3등분한 길이는 21÷3=7cm이므로, 각 모서리의 삼각형 두 변은 7cm와 14cm입니다.</li><li>모서리의 직각삼각형 하나의 넓이는 7×14÷2=49cm²입니다. 이런 삼각형은 네 개이므로 넓이의 합은 49×4=196cm²입니다.</li><li>작은 정사각형의 넓이는 바깥 정사각형에서 네 삼각형의 넓이를 뺀 값입니다.<br>441−196=245cm²</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 -7 329 86\" role=\"img\" aria-label=\"작은 정사각형 넓이: 245cm²\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"67\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><rect x=\"18\" y=\"12\" width=\"48\" height=\"48\" fill=\"#e9f0e7\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: rgb(238, 238, 238); stroke: rgb(92, 92, 92); stroke-width: 3px;\"></rect><text x=\"82\" y=\"46\" fill=\"#191511\" font-size=\"18\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">작은 정사각형 넓이 = 245cm²</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>넓이가 1296cm²인 정사각형 ㄱㄴㄷㄹ의 각 변의 삼등분점을 이어 작은 정사각형 ㅁㅂㅅㅇ을 그렸습니다. 작은 정사각형 ㅁㅂㅅㅇ의 넓이를 구하세요.</p><svg data-source52-figure=\"square-trisection-inner-area\" data-k=\"12\" data-side-length=\"36\" data-outer-area=\"1296\" data-g=\"72,44\" data-n=\"72,320\" data-d=\"348,320\" data-r=\"348,44\" data-m=\"256,44\" data-b=\"72,136\" data-s=\"164,320\" data-o=\"348,228\" viewBox=\"27 -16.19 373 396\" role=\"img\" aria-label=\"넓이가 1296제곱센티미터인 정사각형의 각 변을 삼등분한 점을 이어 만든 작은 정사각형의 넓이 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"180\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"72,44 256,44 72,136\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"348,44 256,44 348,228\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"348,320 348,228 164,320\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"72,320 164,320 72,136\" style=\"fill: rgb(214, 214, 214); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><polygon points=\"256,44 72,136 164,320 348,228\" style=\"fill: rgb(255, 255, 255); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><path d=\"M72,44 L348,44 L348,320 L72,320 Z\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></path><path d=\"M256,44 L72,136 L164,320 L348,228 Z\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></path><text x=\"48\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"356\" y=\"38\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"356\" y=\"342\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"48\" y=\"342\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"245\" y=\"28\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"54\" y=\"140\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"154\" y=\"352\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅅ</text><text x=\"356\" y=\"232\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅇ</text></svg></div>",
        "answer": "720cm²",
        "solution": "<ol><li>바깥 정사각형의 넓이는 1296cm²=36cm×36cm이므로 한 변은 36cm입니다. 한 변을 3등분한 길이는 36÷3=12cm이므로, 각 모서리의 삼각형 두 변은 12cm와 24cm입니다.</li><li>모서리의 직각삼각형 하나의 넓이는 12×24÷2=144cm²입니다. 이런 삼각형은 네 개이므로 넓이의 합은 144×4=576cm²입니다.</li><li>작은 정사각형의 넓이는 바깥 정사각형에서 네 삼각형의 넓이를 뺀 값입니다.<br>1296−576=720cm²</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 -7 329 86\" role=\"img\" aria-label=\"작은 정사각형 넓이: 720cm²\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"67\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><rect x=\"18\" y=\"12\" width=\"48\" height=\"48\" fill=\"#e9f0e7\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: rgb(238, 238, 238); stroke: rgb(92, 92, 92); stroke-width: 3px;\"></rect><text x=\"82\" y=\"46\" fill=\"#191511\" font-size=\"18\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">작은 정사각형 넓이 = 720cm²</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-mission-5-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>삼각형 ㄱㄴㄷ과 삼각형 ㄷㄹㅁ은 서로 합동입니다. ㄱㄴ=8cm, ㄹㅁ=6cm일 때 삼각형 ㄱㄷㅁ의 넓이를 구하세요.</p><svg data-source52-figure=\"congruent-triangle-area\" data-height=\"8\" data-width=\"6\" data-g=\"132,171.71\" data-d=\"229.71,302\" data-m=\"360,204.29\" data-n=\"132,302\" data-r=\"360,302\" viewBox=\"15.91 123.71 434 230\" role=\"img\" aria-label=\"서로 합동인 두 직각삼각형이 이어져 있고, 가운데 삼각형 ㄱㄷㅁ의 넓이를 구하는 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"135\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"132,171.71 229.71,302 360,204.29\" style=\"fill: rgb(234, 234, 234); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><line x1=\"132\" y1=\"302\" x2=\"132\" y2=\"171.71428571428572\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"132\" y1=\"302\" x2=\"229.71428571428572\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"229.71428571428572\" y1=\"302\" x2=\"132\" y2=\"171.71428571428572\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"229.71428571428572\" y1=\"302\" x2=\"360\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"360\" y1=\"302\" x2=\"360\" y2=\"204.28571428571428\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"229.71428571428572\" y1=\"302\" x2=\"360\" y2=\"204.28571428571428\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M145,302 L145,289 L132,289\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 1.8px;\"></path><path d=\"M347,302 L347,289 L360,289\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 1.8px;\"></path><path d=\"M132,171.71 Q98,236.86 132,302 M360,204.29 Q390,253.14 360,302\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><text x=\"106\" y=\"167.71428571428572\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"105\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"219.71428571428572\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"367\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"367\" y=\"208.28571428571428\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"112\" y=\"241.85714285714286\" style=\"text-anchor: end; fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">8 cm</text><text x=\"378\" y=\"258.1428571428571\" style=\"text-anchor: start; fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">6 cm</text></svg></div>",
        "answer": "50cm²",
        "solution": "<ol><li>합동 표기 순서대로 대응점을 맞추면 ㄱ↔ㄷ, ㄴ↔ㄹ, ㄷ↔ㅁ입니다.<br>따라서 ㄴㄷ=ㄹㅁ=6cm, ㄷㄹ=ㄱㄴ=8cm입니다.</li><li>ㄱ과 같은 높이의 점 ㅂ을 ㄹ 위에 잡아 직사각형 ㄱㄴㄹㅂ을 만듭니다.<svg viewBox=\"31 132.4 316 218\" role=\"img\" aria-label=\"점 ㅂ을 더해 직사각형을 만들고 삼각형 ㄱㄷㅁ을 남긴 넓이 풀이 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"175\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"76,171.71 173.71,302 304,204.29\" style=\"fill: rgb(234, 234, 234); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><rect x=\"76\" y=\"171.71428571428572\" width=\"228\" height=\"130.28571428571428\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></rect><line x1=\"76\" y1=\"302\" x2=\"76\" y2=\"171.71428571428572\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"76\" y1=\"302\" x2=\"173.71428571428572\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"173.71428571428572\" y1=\"302\" x2=\"76\" y2=\"171.71428571428572\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"173.71428571428572\" y1=\"302\" x2=\"304\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"304\" y1=\"302\" x2=\"304\" y2=\"204.28571428571428\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"173.71428571428572\" y1=\"302\" x2=\"304\" y2=\"204.28571428571428\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><text x=\"51\" y=\"167.71428571428572\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"50\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"163.71428571428572\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"312\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"312\" y=\"207.28571428571428\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"312\" y=\"175.71428571428572\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅂ</text></svg>직사각형의 가로는 14cm, 세로는 8cm이므로 넓이는 8×14=112cm²입니다.</li><li>직사각형에서 삼각형 ㄱㄷㅁ을 제외한 세 부분을 뺍니다. 왼쪽 아래와 오른쪽 아래 삼각형은 각각 8×6÷2=24cm²이고, 위쪽 삼각형은 14×(8−6)÷2=14cm²입니다.</li><li>따라서 삼각형 ㄱㄷㅁ의 넓이는 112−24−24−14=50cm²입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 -7 261 86\" role=\"img\" aria-label=\"삼각형 넓이: 50cm²\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"84\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"18,60 42,12 66,60\" fill=\"#e9f0e7\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: rgb(238, 238, 238); stroke: rgb(92, 92, 92); stroke-width: 3px;\"></polygon><text x=\"82\" y=\"46\" fill=\"#191511\" font-size=\"18\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">삼각형 넓이 = 50cm²</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>삼각형 ㄱㄴㄷ과 삼각형 ㄷㄹㅁ은 서로 합동입니다. ㄱㄴ=16cm, ㄹㅁ=10cm일 때 삼각형 ㄱㄷㅁ의 넓이를 구하세요.</p><svg data-source52-figure=\"congruent-triangle-area\" data-height=\"16\" data-width=\"10\" data-g=\"132,161.69\" data-d=\"219.69,302\" data-m=\"360,214.31\" data-n=\"132,302\" data-r=\"360,302\" viewBox=\"6.99 113.69 454 240\" role=\"img\" aria-label=\"서로 합동인 두 직각삼각형이 이어져 있고, 가운데 삼각형 ㄱㄷㅁ의 넓이를 구하는 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"134\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"132,161.69 219.69,302 360,214.31\" style=\"fill: rgb(234, 234, 234); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><line x1=\"132\" y1=\"302\" x2=\"132\" y2=\"161.69230769230768\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"132\" y1=\"302\" x2=\"219.6923076923077\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"219.6923076923077\" y1=\"302\" x2=\"132\" y2=\"161.69230769230768\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"219.6923076923077\" y1=\"302\" x2=\"360\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"360\" y1=\"302\" x2=\"360\" y2=\"214.3076923076923\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"219.6923076923077\" y1=\"302\" x2=\"360\" y2=\"214.3076923076923\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M145,302 L145,289 L132,289\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 1.8px;\"></path><path d=\"M347,302 L347,289 L360,289\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 1.8px;\"></path><path d=\"M132,161.69 Q98,231.85 132,302 M360,214.31 Q390,258.15 360,302\" style=\"fill: none; stroke: rgb(34, 34, 34); stroke-width: 1.1px; stroke-dasharray: 4px, 3px;\"></path><text x=\"106\" y=\"157.69230769230768\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"105\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"209.6923076923077\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"367\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"367\" y=\"218.3076923076923\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"112\" y=\"236.84615384615384\" style=\"text-anchor: end; fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">16 cm</text><text x=\"378\" y=\"263.15384615384613\" style=\"text-anchor: start; fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">10 cm</text></svg></div>",
        "answer": "178cm²",
        "solution": "<ol><li>합동 표기 순서대로 대응점을 맞추면 ㄱ↔ㄷ, ㄴ↔ㄹ, ㄷ↔ㅁ입니다.<br>따라서 ㄴㄷ=ㄹㅁ=10cm, ㄷㄹ=ㄱㄴ=16cm입니다.</li><li>ㄱ과 같은 높이의 점 ㅂ을 ㄹ 위에 잡아 직사각형 ㄱㄴㄹㅂ을 만듭니다.<svg viewBox=\"31 122.38 316 228\" role=\"img\" aria-label=\"점 ㅂ을 더해 직사각형을 만들고 삼각형 ㄱㄷㅁ을 남긴 넓이 풀이 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"183\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"76,161.69 163.69,302 304,214.31\" style=\"fill: rgb(234, 234, 234); stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><rect x=\"76\" y=\"161.69230769230768\" width=\"228.00000000000003\" height=\"140.30769230769232\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></rect><line x1=\"76\" y1=\"302\" x2=\"76\" y2=\"161.69230769230768\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"76\" y1=\"302\" x2=\"163.6923076923077\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"163.6923076923077\" y1=\"302\" x2=\"76\" y2=\"161.69230769230768\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"163.6923076923077\" y1=\"302\" x2=\"304\" y2=\"302\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"304\" y1=\"302\" x2=\"304\" y2=\"214.3076923076923\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"163.6923076923077\" y1=\"302\" x2=\"304\" y2=\"214.3076923076923\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><text x=\"51\" y=\"157.69230769230768\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"50\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"153.6923076923077\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"312\" y=\"326\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"312\" y=\"217.3076923076923\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"312\" y=\"165.69230769230768\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅂ</text></svg>직사각형의 가로는 26cm, 세로는 16cm이므로 넓이는 16×26=416cm²입니다.</li><li>직사각형에서 삼각형 ㄱㄷㅁ을 제외한 세 부분을 뺍니다. 왼쪽 아래와 오른쪽 아래 삼각형은 각각 16×10÷2=80cm²이고, 위쪽 삼각형은 26×(16−10)÷2=78cm²입니다.</li><li>따라서 삼각형 ㄱㄷㅁ의 넓이는 416−80−80−78=178cm²입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 -7 270 86\" role=\"img\" aria-label=\"삼각형 넓이: 178cm²\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"81\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"18,60 42,12 66,60\" fill=\"#e9f0e7\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: rgb(238, 238, 238); stroke: rgb(92, 92, 92); stroke-width: 3px;\"></polygon><text x=\"82\" y=\"46\" fill=\"#191511\" font-size=\"18\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-family: inherit;\">삼각형 넓이 = 178cm²</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-mission-1-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>정사각형 ㄱㄴㄷㄹ에서 점 ㅁ은 변 ㄱㄴ 위에, 점 ㅂ은 변 ㄴㄷ 위에 있습니다. ∠ㄱㄹㅁ=7°, ∠ㄷㄹㅂ=38°일 때 ∠ㄹㅁㅂ을 구하세요.</p><svg data-source52-figure=\"square-angle\" viewBox=\"28 -14 434 441\" role=\"img\" aria-label=\"정사각형 안에서 두 선분이 만나는 각 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"188\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"70,38 410,38 410,378 70,378\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><line x1=\"410\" y1=\"38\" x2=\"70\" y2=\"79.74675070698757\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"410\" y1=\"38\" x2=\"144.36288698771614\" y2=\"378\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"70\" y1=\"79.74675070698757\" x2=\"144.36288698771614\" y2=\"378\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M388,38 A22 22 0 0 0 388.16,40.68\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M410,60 A22 22 0 0 1 396.46,55.34\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M70,79.75 L91.84,77.07 A22 22 0 0 1 75.32,101.09 Z\" style=\"fill: rgb(200, 200, 200); stroke: none; stroke-width: 2.25px;\"></path><path d=\"M91.84,77.07 A22 22 0 0 1 75.32,101.09\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"50\" y=\"30\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"418\" y=\"30\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"418\" y=\"398\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"48\" y=\"398\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"47\" y=\"85.7\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"149.4\" y=\"400\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "83°",
        "solution": "<p>풀이에 필요한 점 ㅅ과 점 ㅇ은 그림과 같이 잡습니다.</p><svg data-source52-figure=\"square-angle-proof\" viewBox=\"89 41.74 324 517\" role=\"img\" aria-label=\"대각선 ㄴㄹ에 대한 대칭점 ㅅ과 ㄱㄴ을 연장해 만든 점 ㅇ을 표시한 풀이 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"137\" height=\"219\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"130,270 370,270 370,510 130,510\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><line x1=\"130\" y1=\"510\" x2=\"370\" y2=\"270\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></line><line x1=\"370\" y1=\"270\" x2=\"130\" y2=\"299.4682946166971\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"370\" y1=\"270\" x2=\"182.49144963838785\" y2=\"510\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"370\" y1=\"270\" x2=\"130\" y2=\"82.49144963838785\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"130\" y1=\"82.49144963838785\" x2=\"130\" y2=\"270\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></line><line x1=\"130\" y1=\"510\" x2=\"340.5317053833029\" y2=\"510\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></line><line x1=\"124.50\" y1=\"404.73\" x2=\"135.50\" y2=\"404.73\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"235.27\" y1=\"504.50\" x2=\"235.27\" y2=\"515.50\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"124.50\" y1=\"179.25\" x2=\"135.50\" y2=\"179.25\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"124.50\" y1=\"173.25\" x2=\"135.50\" y2=\"173.25\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"279.25\" y1=\"515.50\" x2=\"279.25\" y2=\"504.50\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"273.25\" y1=\"515.50\" x2=\"273.25\" y2=\"504.50\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><path d=\"M351,270 A19 19 0 0 0 351.14,272.32\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M370,289 A19 19 0 0 1 358.3,284.97\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"108\" y=\"266\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"378\" y=\"266\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"378\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"108\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"108\" y=\"306.5\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"158.5\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"347.5\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅅ</text><text x=\"108\" y=\"76.5\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅇ</text></svg><ol><li>대각선 ㄴㄹ에 대해 점 ㅁ을 대칭이동한 점을 ㅅ이라 둡니다. △ㄴㄹㅁ과 △ㄴㄹㅅ은 ㄴㄹ을 공통으로 하고 ㄴㅁ=ㄴㅅ, 두 변 사이의 각이 각각 45°이므로 합동입니다. 따라서 ∠ㄴㄹㅅ=45°−7°=38°이고, ∠ㅅㄹㄷ=7°입니다.</li><li>ㄴㄱ을 ㄱ 너머로 연장하고 ㄱㅇ=ㄷㅂ이 되게 점 ㅇ을 잡습니다. △ㄹㄷㅂ과 △ㄹㄱㅇ은 두 변과 그 사이의 각이 각각 같아 합동이므로 ㄹㅂ=ㄹㅇ, ∠ㄱㄹㅇ=38°입니다.</li><li>∠ㅂㄹㅁ=90°−7°−38°=45°이고 ∠ㅁㄹㅇ=7°+38°=45°입니다. ㄹㅂ=ㄹㅇ, ㄹㅁ은 공통이고 두 변 사이의 각도 45°로 같으므로 △ㄹㅂㅁ과 △ㄹㅇㅁ은 합동입니다. 직각삼각형 ㄹㄱㅇ에서 ∠ㄹㅇㄱ=90°−38°이고 ㄱ, ㅇ, ㅁ이 한 직선 위에 있으므로 △ㄹㅇㅁ의 나머지 각은 ∠ㄹㅁㅇ=90°−7°입니다. 따라서 ∠ㄹㅁㅂ=∠ㄹㅁㅇ=90°−7°=<b>83°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 5 218 68\" role=\"img\" aria-label=\"정사각형 안의 목표각: 83°\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"79\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M18 54 A32 32 0 0 1 45 24\" fill=\"none\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 3px;\"></path><text x=\"62\" y=\"48\" fill=\"#191511\" font-size=\"21\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 21px; font-family: inherit;\">∠ㄹㅁㅂ = 83°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>정사각형 ㄱㄴㄷㄹ에서 점 ㅁ은 변 ㄱㄴ 위에, 점 ㅂ은 변 ㄴㄷ 위에 있습니다. ∠ㄱㄹㅁ=16°, ∠ㄷㄹㅂ=29°일 때 ∠ㄹㅁㅂ을 구하세요.</p><svg data-source52-figure=\"square-angle\" viewBox=\"28 -14 434 441\" role=\"img\" aria-label=\"정사각형 안에서 두 선분이 만나는 각 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"188\" height=\"192\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"70,38 410,38 410,378 70,378\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><line x1=\"410\" y1=\"38\" x2=\"70\" y2=\"135.49343115799468\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"410\" y1=\"38\" x2=\"221.53492250605854\" y2=\"378\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"70\" y1=\"135.49343115799468\" x2=\"221.53492250605854\" y2=\"378\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M388,38 A22 22 0 0 0 388.85,44.06\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M410,60 A22 22 0 0 1 399.33,57.24\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M70,135.49 L91.15,129.43 A22 22 0 0 1 81.66,154.15 Z\" style=\"fill: rgb(200, 200, 200); stroke: none; stroke-width: 2.25px;\"></path><path d=\"M91.15,129.43 A22 22 0 0 1 81.66,154.15\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"50\" y=\"30\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"418\" y=\"30\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"418\" y=\"398\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"48\" y=\"398\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"47\" y=\"141.5\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"226.5\" y=\"400\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text></svg></div>",
        "answer": "74°",
        "solution": "<p>풀이에 필요한 점 ㅅ과 점 ㅇ은 그림과 같이 잡습니다.</p><svg data-source52-figure=\"square-angle-proof\" viewBox=\"89 96.24 324 463\" role=\"img\" aria-label=\"대각선 ㄴㄹ에 대한 대칭점 ㅅ과 ㄱㄴ을 연장해 만든 점 ㅇ을 표시한 풀이 그림\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"153\" height=\"219\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><polygon points=\"130,270 370,270 370,510 130,510\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></polygon><line x1=\"130\" y1=\"510\" x2=\"370\" y2=\"270\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></line><line x1=\"370\" y1=\"270\" x2=\"130\" y2=\"338.8188925821139\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"370\" y1=\"270\" x2=\"236.96582765133545\" y2=\"510\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"370\" y1=\"270\" x2=\"130\" y2=\"136.96582765133545\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"130\" y1=\"136.96582765133545\" x2=\"130\" y2=\"270\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></line><line x1=\"130\" y1=\"510\" x2=\"301.1811074178861\" y2=\"510\" style=\"fill: none; stroke: rgb(112, 112, 112); stroke-width: 2.25px; stroke-dasharray: 6px, 5px;\"></line><line x1=\"124.50\" y1=\"424.41\" x2=\"135.50\" y2=\"424.41\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"215.59\" y1=\"504.50\" x2=\"215.59\" y2=\"515.50\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"124.50\" y1=\"206.48\" x2=\"135.50\" y2=\"206.48\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"124.50\" y1=\"200.48\" x2=\"135.50\" y2=\"200.48\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"306.48\" y1=\"515.50\" x2=\"306.48\" y2=\"504.50\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"300.48\" y1=\"515.50\" x2=\"300.48\" y2=\"504.50\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><path d=\"M351,270 A19 19 0 0 0 351.74,275.24\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M370,289 A19 19 0 0 1 360.79,286.62\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"108\" y=\"266\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"378\" y=\"266\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"378\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"108\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"108\" y=\"345.8\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"213\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"308.2\" y=\"535\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅅ</text><text x=\"108\" y=\"131\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 18px; font-weight: 500; font-family: inherit;\">ㅇ</text></svg><ol><li>대각선 ㄴㄹ에 대해 점 ㅁ을 대칭이동한 점을 ㅅ이라 둡니다. △ㄴㄹㅁ과 △ㄴㄹㅅ은 ㄴㄹ을 공통으로 하고 ㄴㅁ=ㄴㅅ, 두 변 사이의 각이 각각 45°이므로 합동입니다. 따라서 ∠ㄴㄹㅅ=45°−16°=29°이고, ∠ㅅㄹㄷ=16°입니다.</li><li>ㄴㄱ을 ㄱ 너머로 연장하고 ㄱㅇ=ㄷㅂ이 되게 점 ㅇ을 잡습니다. △ㄹㄷㅂ과 △ㄹㄱㅇ은 두 변과 그 사이의 각이 각각 같아 합동이므로 ㄹㅂ=ㄹㅇ, ∠ㄱㄹㅇ=29°입니다.</li><li>∠ㅂㄹㅁ=90°−16°−29°=45°이고 ∠ㅁㄹㅇ=16°+29°=45°입니다. ㄹㅂ=ㄹㅇ, ㄹㅁ은 공통이고 두 변 사이의 각도 45°로 같으므로 △ㄹㅂㅁ과 △ㄹㅇㅁ은 합동입니다. 직각삼각형 ㄹㄱㅇ에서 ∠ㄹㅇㄱ=90°−29°이고 ㄱ, ㅇ, ㅁ이 한 직선 위에 있으므로 △ㄹㅇㅁ의 나머지 각은 ∠ㄹㅁㅇ=90°−16°입니다. 따라서 ∠ㄹㅁㅂ=∠ㄹㅁㅇ=90°−16°=<b>74°</b>입니다.</li></ol>",
        "answerVisual": "<svg viewBox=\"-1 5 218 68\" role=\"img\" aria-label=\"정사각형 안의 목표각: 74°\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"79\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M18 54 A32 32 0 0 1 45 24\" fill=\"none\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 3px;\"></path><text x=\"62\" y=\"48\" fill=\"#191511\" font-size=\"21\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 21px; font-family: inherit;\">∠ㄹㅁㅂ = 74°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  },
  "5-2-u3-e4-mission-2-original": {
    "easy": [
      {
        "prompt": "<div data-four-up-balanced><p>중심이 ㄷ인 반원의 호 위에 ㄱ, ㄹ, ㅁ, ㅂ, ㄴ이 차례로 놓여 있습니다. ㄷㄹ=ㄷㅁ이고, ㄱㄹ=ㅁㅂ이며, ∠ㅁㄷㅂ=∠ㅂㄷㄴ입니다. ∠ㄷㄹㅁ=42°일 때 ∠ㄹㅁㅂ을 구하세요.</p><svg data-source52-figure=\"semicircle-angle\" data-central-arc=\"96\" viewBox=\"21 46.48 471 259\" role=\"img\" aria-label=\"지름 ㄱㄷㄴ, 같은 현 ㄱㄹ과 ㅁㅂ, 같은 중심각, 목표각 ㄹㅁㅂ을 표시한 반원\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"140\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M60,260 A190 190 0 0 1 440,260 Z\" style=\"fill: rgb(214, 214, 214); stroke: none; stroke-width: 2.25px;\"></path><path d=\"M60,260 A190 190 0 0 1 440,260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.5px;\"></path><line x1=\"60\" y1=\"260\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"82.23995735680393\" y2=\"170.8004030706807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"356.2466516594419\" y2=\"102.48286121454208\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"417.76004264319613\" y2=\"170.80040307068074\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"60\" y1=\"260\" x2=\"82.23995735680393\" y2=\"170.8004030706807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"82.23995735680393\" y1=\"170.8004030706807\" x2=\"356.2466516594419\" y2=\"102.48286121454208\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"356.2466516594419\" y1=\"102.48286121454208\" x2=\"417.76004264319613\" y2=\"170.80040307068074\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"417.76004264319613\" y1=\"170.80040307068074\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M96.37,178.31 A16 16 0 0 0 97.76,166.93\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"258\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"40\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"68.24\" y=\"160.8\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"352.25\" y=\"90.48\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"416.76\" y=\"158.8\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"448\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"94\" y=\"178.2\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">42°</text></svg></div>",
        "answer": "118°",
        "solution": "<ol><li>ㄷㄹ과 ㄷㅁ은 반지름이므로 △ㄷㄹㅁ은 이등변삼각형입니다. 두 밑각은 각각 42°이므로 ∠ㄹㄷㅁ=180°−42°−42°=96°입니다.</li><li>ㄷㄱ, ㄷㄹ, ㄷㅁ, ㄷㅂ은 모두 반지름이고 ㄱㄹ=ㅁㅂ이므로 △ㄷㄱㄹ과 △ㄷㅁㅂ은 세 변의 길이가 각각 같아 합동입니다. 따라서 ∠ㄱㄷㄹ=∠ㅁㄷㅂ이고, 문제에서 ∠ㅁㄷㅂ=∠ㅂㄷㄴ이므로 이 세 각은 같습니다.</li><li>그 세 각을 각각 x°라 하면 반원에서 3x+96=180입니다. 따라서 x=28이고 ∠ㅁㄷㅂ=28°입니다.</li><li>△ㄷㅁㅂ도 두 반지름이 같은 이등변삼각형이므로 ∠ㄷㅁㅂ=(180°−28°)÷2=76°입니다. 그림에서 ㄷㅁ은 ∠ㄹㅁㅂ 안에 있으므로 ∠ㄹㅁㅂ=42°+76°=118°입니다.</li></ol><svg data-source52-figure=\"semicircle-angle\" data-central-arc=\"96\" viewBox=\"21 46.48 471 259\" role=\"img\" aria-label=\"지름 ㄱㄷㄴ, 같은 현 ㄱㄹ과 ㅁㅂ, 같은 중심각, 목표각 ㉠을 표시한 반원\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"140\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M60,260 A190 190 0 0 1 440,260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.5px;\"></path><line x1=\"60\" y1=\"260\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"82.23995735680393\" y2=\"170.8004030706807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"356.2466516594419\" y2=\"102.48286121454208\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"417.76004264319613\" y2=\"170.80040307068074\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"60\" y1=\"260\" x2=\"82.23995735680393\" y2=\"170.8004030706807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"82.23995735680393\" y1=\"170.8004030706807\" x2=\"356.2466516594419\" y2=\"102.48286121454208\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"356.2466516594419\" y1=\"102.48286121454208\" x2=\"417.76004264319613\" y2=\"170.80040307068074\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"417.76004264319613\" y1=\"170.80040307068074\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"65.78\" y1=\"214.07\" x2=\"76.46\" y2=\"216.73\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"391.09\" y1=\"132.96\" x2=\"382.92\" y2=\"140.32\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><circle cx=\"250\" cy=\"260\" r=\"4\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></circle><path d=\"M96.37,178.31 A16 16 0 0 0 97.76,166.93\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M339.75,106.6 A17 17 0 0 0 367.62,115.12\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"258\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"40\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"68.24\" y=\"160.8\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"352.25\" y=\"90.48\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"416.76\" y=\"158.8\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"448\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"94\" y=\"178.2\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">42°</text><text x=\"283.4\" y=\"229.9\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">x</text><text x=\"316\" y=\"243.5\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">x</text><text x=\"339.8\" y=\"134.2\" style=\"fill: rgb(127, 127, 127); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 16px; font-weight: 700; font-family: inherit;\">㉠</text></svg>",
        "answerVisual": "<svg viewBox=\"-1 5 165 68\" role=\"img\" aria-label=\"반원 속 목표각: 118°\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"105\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M18 54 A32 32 0 0 1 45 24\" fill=\"none\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 3px;\"></path><text x=\"62\" y=\"48\" fill=\"#191511\" font-size=\"21\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 21px; font-family: inherit;\">㉠ = 118°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ],
    "hard": [
      {
        "prompt": "<div data-four-up-balanced><p>중심이 ㄷ인 반원의 호 위에 ㄱ, ㄹ, ㅁ, ㅂ, ㄴ이 차례로 놓여 있습니다. ㄷㄹ=ㄷㅁ이고, ㄱㄹ=ㅁㅂ이며, ∠ㅁㄷㅂ=∠ㅂㄷㄴ입니다. ∠ㄷㄹㅁ=63°일 때 ∠ㄹㅁㅂ을 구하세요.</p><svg data-source52-figure=\"semicircle-angle\" data-central-arc=\"54\" viewBox=\"21 15.04 471 291\" role=\"img\" aria-label=\"지름 ㄱㄷㄴ, 같은 현 ㄱㄹ과 ㅁㅂ, 같은 중심각, 목표각 ㄹㅁㅂ을 표시한 반원\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"157\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M60,260 A190 190 0 0 1 440,260 Z\" style=\"fill: rgb(214, 214, 214); stroke: none; stroke-width: 2.25px;\"></path><path d=\"M60,260 A190 190 0 0 1 440,260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.5px;\"></path><line x1=\"60\" y1=\"260\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"108.80248315929512\" y2=\"132.8651847918169\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"269.86040802085415\" y2=\"71.04083988002807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"391.1975168407049\" y2=\"132.86518479181694\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"60\" y1=\"260\" x2=\"108.80248315929512\" y2=\"132.8651847918169\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"108.80248315929512\" y1=\"132.8651847918169\" x2=\"269.86040802085415\" y2=\"71.04083988002807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"269.86040802085415\" y1=\"71.04083988002807\" x2=\"391.1975168407049\" y2=\"132.86518479181694\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"391.1975168407049\" y1=\"132.86518479181694\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><path d=\"M120.69,143.57 A16 16 0 0 0 123.74,127.13\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"258\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"40\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"94.8\" y=\"122.87\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"265.86\" y=\"59.04\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"390.2\" y=\"120.87\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"448\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"120.3\" y=\"142\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">63°</text></svg></div>",
        "answer": "132°",
        "solution": "<ol><li>ㄷㄹ과 ㄷㅁ은 반지름이므로 △ㄷㄹㅁ은 이등변삼각형입니다. 두 밑각은 각각 63°이므로 ∠ㄹㄷㅁ=180°−63°−63°=54°입니다.</li><li>ㄷㄱ, ㄷㄹ, ㄷㅁ, ㄷㅂ은 모두 반지름이고 ㄱㄹ=ㅁㅂ이므로 △ㄷㄱㄹ과 △ㄷㅁㅂ은 세 변의 길이가 각각 같아 합동입니다. 따라서 ∠ㄱㄷㄹ=∠ㅁㄷㅂ이고, 문제에서 ∠ㅁㄷㅂ=∠ㅂㄷㄴ이므로 이 세 각은 같습니다.</li><li>그 세 각을 각각 x°라 하면 반원에서 3x+54=180입니다. 따라서 x=42이고 ∠ㅁㄷㅂ=42°입니다.</li><li>△ㄷㅁㅂ도 두 반지름이 같은 이등변삼각형이므로 ∠ㄷㅁㅂ=(180°−42°)÷2=69°입니다. 그림에서 ㄷㅁ은 ∠ㄹㅁㅂ 안에 있으므로 ∠ㄹㅁㅂ=63°+69°=132°입니다.</li></ol><svg data-source52-figure=\"semicircle-angle\" data-central-arc=\"54\" viewBox=\"21 15.04 471 291\" role=\"img\" aria-label=\"지름 ㄱㄷㄴ, 같은 현 ㄱㄹ과 ㅁㅂ, 같은 중심각, 목표각 ㉠을 표시한 반원\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"157\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M60,260 A190 190 0 0 1 440,260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.5px;\"></path><line x1=\"60\" y1=\"260\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"108.80248315929512\" y2=\"132.8651847918169\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"269.86040802085415\" y2=\"71.04083988002807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"250\" y1=\"260\" x2=\"391.1975168407049\" y2=\"132.86518479181694\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"60\" y1=\"260\" x2=\"108.80248315929512\" y2=\"132.8651847918169\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"108.80248315929512\" y1=\"132.8651847918169\" x2=\"269.86040802085415\" y2=\"71.04083988002807\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"269.86040802085415\" y1=\"71.04083988002807\" x2=\"391.1975168407049\" y2=\"132.86518479181694\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"391.1975168407049\" y1=\"132.86518479181694\" x2=\"440\" y2=\"260\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></line><line x1=\"79.27\" y1=\"194.46\" x2=\"89.54\" y2=\"198.40\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><line x1=\"333.03\" y1=\"97.05\" x2=\"328.03\" y2=\"106.85\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></line><circle cx=\"250\" cy=\"260\" r=\"4\" style=\"fill: none; stroke: rgb(37, 37, 37); stroke-width: 2.25px;\"></circle><path d=\"M120.69,143.57 A16 16 0 0 0 123.74,127.13\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><path d=\"M253.99,77.13 A17 17 0 0 0 285.01,78.76\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 2px;\"></path><text x=\"258\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄷ</text><text x=\"40\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄱ</text><text x=\"94.8\" y=\"122.87\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄹ</text><text x=\"265.86\" y=\"59.04\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅁ</text><text x=\"390.2\" y=\"120.87\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㅂ</text><text x=\"448\" y=\"278\" style=\"fill: rgb(22, 22, 22); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 28px; font-weight: 500; font-family: inherit;\">ㄴ</text><text x=\"120.3\" y=\"142\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">63°</text><text x=\"270.4\" y=\"219.9\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">x</text><text x=\"313.5\" y=\"235.6\" style=\"fill: rgb(92, 92, 92); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 25px; font-weight: 600; font-family: inherit;\">x</text><text x=\"260.3\" y=\"104\" style=\"fill: rgb(127, 127, 127); stroke: rgb(255, 255, 255); stroke-width: 4px; stroke-linejoin: round; font-size: 16px; font-weight: 700; font-family: inherit;\">㉠</text></svg>",
        "answerVisual": "<svg viewBox=\"-1 5 166 68\" role=\"img\" aria-label=\"반원 속 목표각: 132°\" xmlns=\"http://www.w3.org/2000/svg\" data-derived-congruence=\"\" width=\"253\" height=\"104\" style=\"display:block;margin:2px auto;max-width:100%;height:auto;color:#242424\"><path d=\"M18 54 A32 32 0 0 1 45 24\" fill=\"none\" stroke=\"#2f6b4a\" stroke-width=\"3\" style=\"fill: none; stroke: rgb(92, 92, 92); stroke-width: 3px;\"></path><text x=\"62\" y=\"48\" fill=\"#191511\" font-size=\"21\" font-family=\"serif\" style=\"fill: rgb(22, 22, 22); stroke: none; stroke-width: 1px; font-size: 21px; font-family: inherit;\">㉠ = 132°</text></svg>",
        "answerVisualStatus": "verified-reconstruction"
      }
    ]
  }
});
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 원문 한 문항 유형의 쉬움·어려움. 5-2 심화 합동과 대칭의 검산 가능한 도형 모델.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const P = ([x,y]) => `${Number(x.toFixed(3))},${Number(y.toFixed(3))}`;
  const sub = (a,b) => a.map((x,i)=>x-b[i]);
  const cross = ([x,y],[u,v]) => x*v-y*u;
  const dot = ([x,y],[u,v]) => x*u+y*v;
  const dist = (a,b) => Math.hypot(...sub(a,b));
  const radians = x=>x*Math.PI/180;
  const mix = (a,b,t) => a.map((x,i)=>x+(b[i]-x)*t);
  const ray = ([x,y],s,d) => [x+s*Math.cos(radians(d)),y+s*Math.sin(radians(d))];
  const angle = (a,b,c) => Math.acos(Math.max(-1,Math.min(1,dot(sub(a,b),sub(c,b))/(dist(a,b)*dist(c,b)))))*180/Math.PI;
  const intersect = (a,b,c,d) => mix(a,b,cross(sub(c,a),sub(d,c))/cross(sub(b,a),sub(d,c)));
  const reflect = (p,a,b) => mix(p,mix(a,b,dot(sub(p,a),sub(b,a))/dot(sub(b,a),sub(b,a))),2);
  const line = (a,b,dash=false) => `<path d="M${P(a)} L${P(b)}" fill="none" stroke="#262626" stroke-width="${dash?.9:1.4}"${dash?' stroke-dasharray="4 3"':""}/>`;
  const polygon = (pts,paint="none") => `<polygon points="${pts.map(P).join(" ")}" fill="${paint}" stroke="#262626" stroke-width="1.4"/>`;
  const label = ([x,y],s) => `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle">${s}</text>`;
  const dotMark = ([x,y]) => `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2"/>`;
  const right = ([x,y],sx,sy) => line([x+7*sx,y],[x+7*sx,y+7*sy])+line([x+7*sx,y+7*sy],[x,y+7*sy]);
  const colors=["#b8b8b8","#d5d5d5","#eee","#a9a9a9","#c8c8c8","#e3e3e3"];

  function arc(vertex,first,second,r) {
    const dir=p=>Math.atan2(p[1]-vertex[1],p[0]-vertex[0])*180/Math.PI;
    const a=dir(first),b=dir(second),sweep=(b-a+360)%360<180?1:0;
    return `<path d="M${P(ray(vertex,r,a))} A${r} ${r} 0 0 ${sweep} ${P(ray(vertex,r,b))}" fill="none" stroke="#494949" stroke-width="1"/>`;
  }

  function svg(key,title,w,h,body,shown=220) {
    const width=Math.min(shown,Math.floor(w*182/h));
    return `<svg xmlns="http://www.w3.org/2000/svg" data-complete-figure="${key}" width="${width}" height="${Math.ceil(h*width/w)}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" style="display:block;margin:3px auto;max-width:100%;height:auto"><g fill="#262626" font-size="13" font-family="inherit">${body}</g></svg>`;
  }

  const names=(points,offsets)=>Object.entries(points).map(([k,[x,y]])=>label([x+offsets[k][0],y+offsets[k][1]],k)).join("");
  function item(prompt,figure,answer,steps,proof="") {
    return {
      prompt:`<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,
      solution:`<ol>${steps.map(step=>`<li>${step}</li>`).join("")}</ol>`,
      answer,
      ...(proof?{answerVisual:proof,answerVisualStatus:"verified-reconstruction"}:{})
    };
  }
  function add(id,easy,hard) {
    pools[`5-2-u3-${id}`]={easy:[easy],hard:[hard]};
  }

  function dodecagon(radius,hard) {
    const o=[119,82], corners=Array.from({length:12},(_,i)=>ray(o,63,-73+i*30));
    const [a,b]=corners;
    const u=sub(a,o);
    const foot=mix(o,a,dot(sub(b,o),u)/dot(u,u));
    const draw=proof=>svg(proof?"dodecagon-proof":"dodecagon","정십이각형에서 중심 O와 이웃한 꼭짓점 A, B",238,163,
      (proof?polygon([o,a,b],"#d4d4d4")+line(b,foot,true)+label([foot[0]-8,foot[1]+4],"H"): "")+polygon(corners)+
      line(o,a)+line(o,b)+dotMark(o)+label([o[0]-9,o[1]+10],"O")+label([a[0]+7,a[1]-6],"A")+label([b[0]+9,b[1]-3],"B"));
    const area=3*radius*radius;
    const given=hard?`직선 OA에서 꼭짓점 B까지의 거리는 ${radius/2} cm`:`OA는 ${radius} cm`;
    return item(`정십이각형의 중심은 O이고 A, B는 이웃한 꼭짓점입니다. ${given}입니다. 정십이각형의 넓이를 구하세요.`,
      draw(false),`${area}cm²`,[
        "중심에서 각 꼭짓점을 이으면 합동인 삼각형이 12개 생깁니다. ∠AOB는 360°÷12=30°입니다.",
        hard?`B에서 OA에 내린 수선의 길이는 30°의 맞은편에 있고 빗변 OB의 절반입니다. 따라서 OB=OA=${radius/2}×2=${radius} (cm)입니다.`
          :`B에서 OA에 내린 수선은 30° 맞은편이므로 빗변 OB의 절반인 ${radius}÷2=${radius/2} (cm)입니다.`,
        `정십이각형의 넓이는 ${radius}×${radius/2}÷2×12=${area} (cm²)입니다.`
      ],draw(true));
  }
  add("practice-53-clarified-similar",dodecagon(10,false),dodecagon(14,true));

  function equilateralLength(first,gap,hard) {
    const scale=169/(first+gap), n=[37,105],l=[37+first*scale,105],d=[206,105];
    const g=ray(n,first*scale,-60);
    // ㄱ을 중심으로 같은 방향으로 60° 돌리면 ㄴ은 ㄹ로, ㅁ은 ㄷ으로 옮겨진다.
    const actual=ray(g,dist(g,d),Math.atan2(d[1]-g[1],d[0]-g[0])*180/Math.PI+60);
    const points={"ㄱ":g,"ㄴ":n,"ㄹ":l,"ㄷ":d,"ㅁ":actual};
    const draw=proof=>svg(proof?"equilateral-length-proof":"equilateral-length","정삼각형 두 개와 일직선 위의 점 ㄴ, ㄹ, ㄷ",253,222,
      polygon([g,n,l])+polygon([g,actual,d])+line(n,actual)+line(l,d)+
      (proof?arc(g,n,l,12)+arc(g,actual,d,18):"")+
      names(points,{"ㄱ":[-11,-4],"ㄴ":[-10,11],"ㄹ":[0,15],"ㄷ":[10,10],"ㅁ":[7,-6]}));
    const answer=first+gap;
    return item(`△ㄱㄴㄹ과 △ㄱㅁㄷ은 정삼각형입니다. ㄴ, ㄹ, ㄷ은 차례로 한 직선 위에 있습니다. ${hard?`△ㄱㄴㄹ의 둘레는 ${3*first} cm`:`ㄱㄹ은 ${first} cm`}이고 ㄴㅁ은 ${gap} cm입니다. ㄴㄷ의 길이를 구하세요.`,
      draw(false),`${answer}cm`,[
        ...(hard?[`정삼각형의 한 변은 ${3*first}÷3=${first} (cm)입니다.`]:[]),
        `ㄱ을 중심으로 60° 돌리면 ㄴ은 ㄹ로, ㅁ은 ㄷ으로 옮겨지므로 ㄹㄷ=ㄴㅁ=${gap} cm입니다.`,
        `ㄴㄹ=ㄱㄹ=${first} cm이므로 ㄴㄷ=${first}+${gap}=${answer} (cm)입니다.`
      ],draw(true));
  }
  add("practice-54-clarified-similar",equilateralLength(5,8,false),equilateralLength(7,10,true));

  function trapezoid(total,top,bottom,height,hard) {
    const scale=205/total,x=30,y=37,h=height*scale;
    const a=[x,y],b=[x+205,y],c=[x+205,y+h],d=[x,y+h];
    const r=[x+top*scale,y],s=[x+bottom*scale,y+h],u=[b[0]-bottom*scale,y],v=[b[0]-top*scale,y+h];
    const segment=Math.hypot(bottom-top,height), overlap=top+bottom-total, answer=2*(overlap+segment);
    const draw=proof=>svg(proof?"trapezoid-overlap-proof":"trapezoid-overlap","합동 사다리꼴의 회색 겹침",265,Math.max(154,Math.ceil(y+h+28)),
      polygon([u,r,s,v],"#ccc")+polygon([a,b,c,d])+line(r,s)+line(u,v)+
      label([131,20],`${total} cm`)+(proof?label([131,y+h+18],`겹친 밑변 ${overlap} cm`):""));
    return item(`합동인 두 사다리꼴 중 하나를 180° 돌려 겹쳐 가로 ${total} cm인 직사각형을 만들었습니다. 왼쪽 사다리꼴의 윗변은 ${top} cm, ${hard?`아랫변은 윗변보다 ${bottom-top} cm 깁니다`:`아랫변은 ${bottom} cm입니다`}. 기울어진 변은 ${segment} cm입니다. 회색 부분의 둘레를 구하세요.`,
      draw(false),`${answer}cm`,[
        ...(hard?[`왼쪽 사다리꼴의 아랫변은 ${top}+${bottom-top}=${bottom} (cm)입니다.`]:[]),
        `오른쪽 사다리꼴의 윗변과 아랫변 길이는 왼쪽 것의 아랫변과 윗변 길이와 각각 같습니다. 겹친 위와 아래는 각각 ${top}+${bottom}−${total}=${overlap} (cm)입니다.`,
        `색칠한 부분의 기울어진 두 변은 각각 ${segment} cm이므로 둘레는 ${overlap}×2+${segment}×2=${answer} (cm)입니다.`
      ],draw(true));
  }
  add("practice-39-clarified-similar",trapezoid(16,9,12,4,false),trapezoid(22,12,17,12,true));

  const tilings=[
    [["ABCD","ABCD","ABCD"],["AABB","CADB","CCDD"]],
    [["ABCDEF","ABCDEF","ABCDEF","ABCDEF"],["AABBCC","AABBCC","DDEEFF","DDEEFF"],["AAABBB","CCABDD","CEEEFD","CEFFFD"]]
  ];
  function cutGrid(w,h,rows=[]) {
    const s=22,ox=(244-s*w)/2,oy=11;
    let body="";
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const px=ox+x*s,py=oy+y*s,current=rows[y]?.[x], paint=current?colors[current.charCodeAt(0)-65]:"#fff";
      if(current)body+=`<rect x="${px}" y="${py}" width="${s}" height="${s}" fill="${paint}"/>`;
      if(x<w-1)body+=line([px+s,py],[px+s,py+s],!current||current===rows[y][x+1]);
      if(y<h-1)body+=line([px,py+s],[px+s,py+s],!current||current===rows[y+1][x]);
    }
    body+=polygon([[ox,oy],[ox+w*s,oy],[ox+w*s,oy+h*s],[ox,oy+h*s]]);
    return svg(rows.length?"grid-cut-proof":"grid-cut",`${w}칸 곱하기 ${h}칸 모눈${rows.length?", 합동 조각끼리 구분":""}`,244,h*s+22,body,208);
  }

  function cut(hard) {
    const [w,h,count,examples]=hard?[6,4,6,tilings[1]]:[4,3,4,tilings[0]];
    return item(`모눈선을 따라 직사각형을 ${count}조각으로 나누되 조각들이 모두 합동이 되게 하세요. 조각의 모양이 서로 다른 나누기 방법을 ${examples.length}가지 그리세요.`,
      cutGrid(w,h),`${examples.length}가지`,[
        `모눈은 ${w*h}칸이고 조각은 ${count}개이므로 한 조각은 ${w*h/count}칸으로 이루어집니다.`,
        hard?"예를 들어 각 조각이 막대 모양, 정사각형 모양, ㄴ자 모양이 되게 나눕니다. 한 그림 안의 조각들은 돌리거나 뒤집어 포갤 수 있습니다."
          :"예를 들어 세 칸을 한 줄로 이은 모양과, 세 칸을 ㄴ자로 이은 모양으로 각각 나눌 수 있습니다."
      ],`<div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center">${examples.map(row=>cutGrid(w,h,row)).join("")}</div>`);
  }
  add("t2-3",cut(false),cut(true));

  function squareFold(which) {
    const g=[40,28], n=[40,168], d=[180,168], r=[180,28], p=[180-70*Math.sqrt(3),98];
    const u=intersect(g,n,r,mix(g,p,.5)), v=intersect(g,n,d,mix(n,p,.5));
    const namesText=names({"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"P":p,"U":u,"V":v},{"ㄱ":[-10,-3],"ㄴ":[-8,11],"ㄷ":[10,10],"ㄹ":[10,-3],"P":[8,12],"U":[-10,0],"V":[-10,5]});
    const marks=[[r,g,u,15],[u,g,r,15],[p,r,d,13],[u,v,p,13]][which];
    const picture=svg("square-fold","두 왼쪽 꼭짓점을 같은 점 P에 놓도록 접은 정사각형",225,190,
      line(g,r,true)+line(g,n,true)+line(n,d,true)+line(r,d)+polygon([u,r,p],"#dedede")+polygon([v,d,p],"#dedede")+arc(...marks)+namesText);
    const targets=["ㄱㄹU","ㄱUㄹ","ㄹPㄷ","VUP"], values=[15,75,60,30];
    return item(`정사각형 ㄱㄴㄷㄹ을 두 번 접어 ㄱ과 ㄴ을 같은 점 P로 옮겼습니다. 접는 선은 ㄹU와 ㄷV입니다. ∠${targets[which]}의 크기를 구하세요.`,picture,`${values[which]}°`,[
      "접어도 길이가 같으므로 ㄹP=ㄹㄱ, ㄷP=ㄷㄴ입니다. 모두 정사각형 한 변과 같아서 삼각형 ㄹPㄷ은 정삼각형입니다.",
      ...(
       which===2?["따라서 ∠ㄹPㄷ=60°입니다."]:
       which===0?["∠ㄱㄹP는 직각에서 60°를 뺀 30°입니다. 접는 선 ㄹU가 그 각을 반으로 나누므로 ∠ㄱㄹU=15°입니다."]:
       which===1?["∠ㄱㄹP=90°−60°=30°이고 접는 선 ㄹU는 이를 반으로 나눕니다. 따라서 직각삼각형 ㄱㄹU에서 ∠ㄱUㄹ=90°−15°=75°입니다."]:
       ["접은 뒤의 ㄹUP는 원래 ㄹUㄱ과 같아 75°입니다. 점 U에서 일직선인 ㄱUV 사이가 180°이므로 ∠VUP=180°−75°−75°=30°입니다."]
      )
    ]);
  }
  add("t3",squareFold(0),squareFold(3));
  add("practice-46-original",squareFold(1),squareFold(2));

  function overlapSquare(small,big,turn,hard) {
    const center=[126,98], sides=big/small;
    const scale=Math.min(104,108/sides);
    const a=[center[0]-scale/2,center[1]-scale/2],b=[center[0]+scale/2,a[1]],c=[b[0],center[1]+scale/2],d=[a[0],c[1]];
    const e=ray(center,scale*sides,turn),f=ray(center,scale*sides,turn+90),g=[e[0]+f[0]-center[0],e[1]+f[1]-center[1]];
    const inner=[a,b,c,d],outer=[center,e,g,f];
    const signed=(p,q,v)=>cross(sub(q,p),sub(v,p));
    const clipped=outer.reduce((pts,start,i)=>{
      const end=outer[(i+1)%4];
      return pts.flatMap((now,j)=>{
        const prev=pts[(j+pts.length-1)%pts.length];
        const n=signed(start,end,now)>=0,p=signed(start,end,prev)>=0;
        return [...(p!==n?[intersect(prev,now,start,end)]:[]),...(n?[now]:[])];
      });
    },inner);
    const draw=proof=>svg(proof?"centered-overlap-proof":"centered-overlap","정사각형의 중심과 다른 정사각형의 한 꼭짓점이 일치함",276,258,
      (proof?polygon(clipped,"#c6c6c6"):"")+
      polygon(inner)+polygon(outer)+dotMark(center)+label([center[0]+7,center[1]+11],"O"));
    const area=small*small/4;
    return item(`한 정사각형의 한 꼭짓점 O는 다른 정사각형의 중심입니다. ${hard ? `중심이 O인 정사각형에서 겹치지 않은 부분의 넓이는 ${area*3} cm²` : `중심이 O인 정사각형의 한 변은 ${small} cm`}입니다. ${big===small ? "두 정사각형은 합동입니다." : "꼭짓점이 O인 정사각형이 더 큽니다."} 겹친 넓이를 구하세요.`,
      draw(false),`${area}cm²`,[
        "O에서 겹치는 두 변은 서로 수직입니다. O를 중심으로 직각 모양을 90°씩 돌리면 중심이 O인 정사각형을 넓이가 같은 네 부분으로 나눕니다.",
        "꼭짓점이 O인 정사각형의 한 변은 중심에서 작은 정사각형의 가장 먼 점까지의 길이보다 깁니다. 그래서 네 부분 중 하나가 온전히 겹칩니다.",
        hard?`겹치지 않은 부분은 같은 넓이 세 개입니다. 따라서 겹친 넓이는 ${area*3}÷3=${area} (cm²)입니다.`
          :`겹친 넓이는 ${small}×${small}÷4=${area} (cm²)입니다.`
      ],draw(true));
  }
  add("e3-mission-2-original",overlapSquare(8,12,77,false),overlapSquare(14,20,64,true));
  add("e3-example-1-original",overlapSquare(10,10,74,false),overlapSquare(12,12,70,true));

  function sideSquares(side, hard) {
    const o=[38,139],a=[120,139],b=[120,57],c=[38,57];
    const d=ray(o,82,-60),e=ray(o,82,30),f=[d[0]+e[0]-o[0],d[1]+e[1]-o[1]];
    const options={"ㄷ":o,"ㄴ":a,"ㄱ":d};
    const picture=proof=>svg(proof?"two-square-segment-proof":"two-square-segment","공통 꼭짓점 ㄷ을 가진 두 합동 정사각형",178,203,
      polygon([o,a,b,c])+polygon([o,d,f,e])+line(d,a, !proof)+arc(o,d,a,17)+names(options,{"ㄷ":[-12,4],"ㄴ":[-1,17],"ㄱ":[-6,-9]}));
    return item(`두 합동 정사각형이 꼭짓점 ㄷ을 공유합니다. 그림에서 ∠ㄱㄷㄴ은 60°이고, ${hard?`한 정사각형의 둘레는 ${4*side} cm`:`각 정사각형의 한 변은 ${side} cm`}입니다. ㄱㄴ의 길이를 구하세요.`,
      picture(false),`${side}cm`,[
        ...(hard?[`한 변은 둘레를 4로 나눈 ${4*side}÷4=${side} (cm)입니다.`]:[]),
        `ㄷㄱ과 ㄷㄴ은 각각 두 정사각형의 한 변이므로 모두 ${side} cm입니다. ∠ㄱㄷㄴ이 60°라서 다른 두 각도 (180°−60°)÷2=60°입니다.`,
        `삼각형 ㄱㄷㄴ은 정삼각형이므로 ㄱㄴ=${side} cm입니다.`
      ],picture(true));
  }
  add("e3-example-2-original",sideSquares(7,false),sideSquares(11,true));

  function rotatedRight(short,hard) {
    const tall=60*Math.sqrt(3);
    const n=[131,136],g=[131,136-tall],d=[191,136],r=ray(n,tall,-150),m=ray(n,60,-60);
    const points={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m};
    const picture=svg("rotated-right-triangle","점 ㄴ을 중심으로 돌린 직각삼각형과 서로 평행한 ㄴㄷ, ㄹㅁ",249,165,
      polygon([n,r,m])+line(n,g,true)+line(g,d,true)+line(n,d,true)+right(n,1,-1)+
      arc(n,g,r,18)+names(points,{"ㄱ":[0,-7],"ㄴ":[-9,15],"ㄷ":[10,9],"ㄹ":[-9,-5],"ㅁ":[8,-9]}));
    const answer=short*2;
    return item(`△ㄱㄴㄷ을 ㄴ을 중심으로 돌려 ㄱ은 ㄹ, ㄷ은 ㅁ으로 옮겼습니다. ∠ㄱㄴㄷ=90°, ∠ㄱㄴㄹ=60°, ㄹㅁ∥ㄴㄷ입니다. ${hard?`ㄴㄷ과 ㄹㅁ의 길이의 합은 ${short*3} cm입니다`:`ㄴㄷ=${short} cm입니다`}. ㄹㅁ의 길이를 구하세요.`,
      picture,`${answer}cm`,[
        "회전으로 ∠ㄹㄴㅁ=90°이고 ㄴㅁ=ㄴㄷ입니다. ㄹㅁ이 ㄴㄷ과 평행하므로 ㄱㄴ과 수직이고, ∠ㄴㄹㅁ=90°−60°=30°입니다.",
        "30°의 맞은편 변 ㄴㅁ은 빗변 ㄹㅁ의 절반이므로 ㄹㅁ=2×ㄴㄷ입니다.",
        hard?`두 선분 길이의 합이 ${short*3} cm이므로 ㄴㄷ=${short*3}÷3=${short} (cm), ㄹㅁ=${answer} cm입니다.`
          :`ㄹㅁ=${short}×2=${answer} (cm)입니다.`
      ]);
  }
  add("practice-33-original",rotatedRight(6,false),rotatedRight(11,true));

  function foldedApex(apex,departure,hard) {
    const baseAngle=(180-apex)/2, direction=baseAngle-180+departure;
    const height=100*Math.tan(radians(baseAngle)), n=[38,190],d=[238,190],g=[138,190-height];
    const t=-Math.sin(radians(direction))/(Math.sin(radians(baseAngle))-Math.sin(radians(direction)));
    const r=mix(n,g,t),m=ray(r,dist(r,g),-direction);
    const mid=mix(g,m,.5), turn=ray(mid,1,Math.atan2(m[1]-g[1],m[0]-g[0])*180/Math.PI+90);
    const b=intersect(g,d,mid,turn);
    const points={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("folded-apex","이등변삼각형에서 꼭짓점 ㄱ을 밑변의 ㅁ으로 접은 그림",273,214,
      polygon([r,m,b],"#dedede")+line(n,d)+line(n,r)+line(b,d)+line(r,g,true)+line(g,b,true)+arc(r,n,m,14)+
      names(points,{"ㄱ":[0,11],"ㄴ":[-10,12],"ㄷ":[10,12],"ㄹ":[-10,-4],"ㅁ":[0,16],"ㅂ":[10,-4]}));
    const target=baseAngle+departure-apex;
    return item(`이등변삼각형 ㄱㄴㄷ에서 ㄱㄴ=ㄱㄷ입니다. ㄹㅂ을 따라 접으면 ㄱ이 밑변 위의 ㅁ으로 옮겨집니다. ${hard?`각 ㄱㄴㄷ의 바깥각은 ${180-baseAngle}°`:`∠ㄴㄱㄷ=${apex}°`}이고 ∠ㄴㄹㅁ=${departure}°일 때 ∠ㅂㅁㄷ을 구하세요.`,
      picture,`${target}°`,[
        hard?`안쪽 밑각은 180°−${180-baseAngle}°=${baseAngle}°입니다. 따라서 꼭짓각은 180°−2×${baseAngle}°=${apex}°입니다.`
          :`두 밑각은 각각 (180°−${apex}°)÷2=${baseAngle}°입니다.`,
        `삼각형 ㄴㄹㅁ에서 ∠ㄴㅁㄹ=180°−${baseAngle}°−${departure}°이므로 ∠ㄹㅁㄷ=${baseAngle+departure}°입니다.`,
        `접기 전후의 각이 같아서 ∠ㄹㅁㅂ=${apex}°입니다. 따라서 ∠ㅂㅁㄷ=${baseAngle+departure}°−${apex}°=${target}°입니다.`
      ]);
  }
  add("practice-37-original",foldedApex(60,32,false),foldedApex(56,28,true));

  function crossedRight(turn,hard) {
    const long=107,short=long/Math.tan(radians(turn));
    const d=[213,152],g=[213,152-long],n=[213-short,152],r=[213-long,152],b=[213,152-short];
    const m=intersect(g,n,r,b);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅂ":b,"ㅁ":m};
    const picture=svg("crossed-right","공통 꼭짓점 ㄷ을 가진 두 합동 직각삼각형",252,176,
      polygon([g,n,d])+polygon([r,b,d])+right(d,-1,-1)+arc(n,d,g,14)+
      names(pts,{"ㄱ":[5,-8],"ㄴ":[-3,15],"ㄷ":[11,12],"ㄹ":[-10,11],"ㅂ":[12,-3],"ㅁ":[-12,-1]}));
    const acute=90-turn,answer=2*turn-90;
    return item(`△ㄱㄴㄷ과 △ㄹㅂㄷ은 합동이고 직각은 모두 ㄷ에 있습니다. 대응점은 ㄱ과 ㄹ, ㄴ과 ㅂ입니다. ${hard?`∠ㄴㄱㄷ=${acute}°`:`∠ㄱㄴㄷ=${turn}°`}일 때 ∠ㄹㅁㄴ을 구하세요.`,picture,`${answer}°`,[
      `직각삼각형 ㄱㄴㄷ의 두 예각은 ${acute}°, ${turn}°입니다. 합동이므로 ∠ㅁㄹㄴ=${acute}°입니다.`,
      `ㄹ, ㄴ, ㄷ은 일직선 위에 있으므로 ∠ㄹㄴㅁ=180°−${turn}°=${180-turn}°입니다.`,
      `따라서 ∠ㄹㅁㄴ=180°−${acute}°−${180-turn}°=${answer}°입니다.`
    ]);
  }
  add("practice-38-original",crossedRight(56,false),crossedRight(66,true));

  function overlapIsosceles(base,hard) {
    const turn=4*base-180, apex=180-2*base, n=[30,151],d=[154,151],g=[92,151-62*Math.tan(radians(base))];
    const r=ray(g,dist(g,d),base+turn),m=ray(g,124,turn),b=intersect(g,r,n,d);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("overlap-isosceles","두 합동 이등변삼각형과 겹치는 부분",253,202,
      polygon([g,n,d])+polygon([r,m,g])+arc(g,r,d,16)+
      names(pts,{"ㄱ":[0,-7],"ㄴ":[-10,10],"ㄷ":[3,17],"ㄹ":[5,14],"ㅁ":[12,3],"ㅂ":[-7,-6]}));
    const target=base-turn;
    return item(`△ㄱㄴㄷ과 △ㄹㅁㄱ은 서로 합동인 이등변삼각형이고 꼭짓각은 각각 ㄱ과 ㄹ에 있습니다. ${hard?`꼭짓각 ㄴㄱㄷ은 ${apex}°`:`밑각 ㄱㄴㄷ은 ${base}°`}이고 ∠ㅂㄱㄷ=${turn}°일 때 ∠ㄹㄷㅂ을 구하세요.`,
      picture,`${target}°`,[
        ...(hard?[`삼각형 ㄱㄴㄷ의 각 밑각은 (180°−${apex}°)÷2=${base}°입니다.`]:[]),
        `합동이므로 ∠ㄱㅁㄷ=${base}°, ∠ㄹㄱㅁ=${base}°입니다. 따라서 ∠ㄷㄱㅁ=${base}°−${turn}°=${target}°입니다.`,
        `삼각형 ㄱㄷㅁ에서 ∠ㄱㄷㅁ=180°−${base}°−${target}°입니다. ㄹ, ㄷ, ㅁ은 일직선이고 ∠ㄱㄷㅂ=${base}°이므로 ∠ㄹㄷㅂ은 ${target}°입니다.`
      ]);
  }
  add("practice-34-original",overlapIsosceles(49,false),overlapIsosceles(54,true));

  function foldDiagonal(height,hard) {
    const n=[37,153],d=[182,153],r=[182,153-145/Math.sqrt(3)],g=[37,r[1]],m=reflect(d,n,r);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m};
    const picture=svg("rectangle-diagonal","직사각형의 한 꼭짓점을 대각선에 대하여 접은 그림",227,178,
      polygon([n,r,m],"#dedede")+line(g,n,true)+line(g,r,true)+line(r,d,true)+line(d,n,true)+
      (hard?arc(r,n,m,13):arc(n,r,m,16))+names(pts,{"ㄱ":[-10,-4],"ㄴ":[-10,10],"ㄷ":[11,10],"ㄹ":[8,-5],"ㅁ":[-1,-7]}));
    return item(`직사각형 ㄱㄴㄷㄹ을 대각선 ㄴㄹ을 따라 접어 ㄷ을 ㅁ으로 옮깁니다. ${hard?`ㄷㄹ은 ${height} cm이고 ㄴㄹ은 ㄷㄹ의 두 배`:`ㄷㄹ은 ${height} cm, ㄴㄹ은 ${2*height} cm`}입니다. ∠${hard?"ㄴㄹㅁ":"ㄹㄴㅁ"}을 구하세요.`,picture,`${hard?60:30}°`,[
      `직각삼각형 ㄴㄷㄹ에서 ㄷㄹ은 빗변 ㄴㄹ의 절반입니다. 따라서 ㄷㄹ의 맞은편 ∠ㄹㄴㄷ은 30°입니다.`,
      hard?"나머지 예각 ㄴㄹㄷ은 60°입니다. 접으면 ㄹㄷ이 ㄹㅁ과 겹치므로 ∠ㄴㄹㅁ=60°입니다."
        :"접는 선 ㄴㄹ을 기준으로 ㄴㄷ과 ㄴㅁ이 겹치므로 ∠ㄹㄴㅁ=30°입니다."
    ]);
  }
  add("practice-40-original",foldDiagonal(5,false),foldDiagonal(7,true));

  function foldedRectangleArea(k,hard) {
    const g=[28,30],n=[28,83],d=[187,83],r=[187,30],m=[28+159*4/9,83],b=reflect(r,g,d);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("folded-rectangle-area","직사각형의 대각선 ㄱㄷ을 접는 선으로 사용한 그림",235,157,
      polygon([g,d,b],"#dedede")+polygon([g,n,d,r])+line(g,d)+line(g,b)+
      names(pts,{"ㄱ":[-10,-6],"ㄴ":[-9,13],"ㄷ":[11,6],"ㄹ":[10,-6],"ㅁ":[-5,17],"ㅂ":[4,13]}));
    const answer=27*k*k;
    return item(`직사각형 ㄱㄴㄷㄹ을 대각선 ㄱㄷ을 따라 접어 ㄹ을 ㅂ으로 옮겼습니다. ㅁ은 ㄱㅂ과 ㄴㄷ의 교점입니다. ${hard?`△ㅁㅂㄷ의 둘레는 ${12*k} cm이고 ㅂㄷ=${3*k} cm, ㅁㄷ=${5*k} cm`:`ㅁㅂ=${4*k} cm, ㅂㄷ=${3*k} cm, ㅁㄷ=${5*k} cm`}입니다. 직사각형의 넓이는 얼마인가요?`,
      picture,`${answer}cm²`,[
        ...(hard?[`ㅁㅂ=${12*k}−${3*k}−${5*k}=${4*k} (cm)입니다.`]:[]),
        "접어서 대응하는 ㅂㄷ과 ㄹㄷ은 같고, 직사각형에서 ㄹㄷ=ㄱㄴ입니다. 삼각형 ㄱㄴㅁ과 ㄷㅂㅁ은 직각, 맞꼭지각 및 대응하는 변을 이용해 합동입니다.",
        `따라서 ㄴㅁ=ㅂㅁ=${4*k} cm이고 ㄴㄷ=${4*k}+${5*k}=${9*k} (cm)입니다. 넓이는 ${9*k}×${3*k}=${answer} (cm²)입니다.`
      ]);
  }
  add("practice-41-original",foldedRectangleArea(2,false),foldedRectangleArea(3,true));

  function rotatedSquares(turn,hard) {
    const o=[139,136],l=65;
    const a=ray(o,l,180),b=ray(o,l,180+turn),c=ray(o,l,270),d=ray(o,l,270+turn);
    const corner=(u,v)=>[u[0]+v[0]-o[0],u[1]+v[1]-o[1]];
    const pts={"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"O":o};
    const figure=svg("rotated-squares","공통 꼭짓점 O를 중심으로 포갠 두 합동 정사각형",235,159,
      polygon([o,a,corner(a,c),c])+polygon([o,b,corner(b,d),d])+arc(o,a,b,14)+arc(o,b,c,20)+arc(o,c,d,14)+
      names(pts,{"ㄱ":[-8,12],"ㄴ":[-6,-5],"ㄷ":[-4,-8],"ㄹ":[7,-4],"O":[8,12]}));
    return item(`두 정사각형의 한 꼭짓점이 O에서 만납니다. ㄱOㄷ과 ㄴOㄹ은 직각입니다. ${hard?`∠ㄱOㄴ이 ∠ㄴOㄷ보다 ${2*turn-90}° 클`:"∠ㄱOㄴ이 ∠ㄴOㄷ의 3배일"} 때 ∠ㄷOㄹ을 구하세요.`,
      figure,`${turn}°`,[
        "∠ㄱOㄴ과 ∠ㄴOㄷ의 합은 직각입니다. ∠ㄴOㄷ과 ∠ㄷOㄹ의 합도 직각이므로 ∠ㄱOㄴ=∠ㄷOㄹ입니다.",
        hard?`두 각의 합이 90°, 차가 ${2*turn-90}°이므로 큰 각 ∠ㄱOㄴ=(90°+${2*turn-90}°)÷2=${turn}°입니다.`
          :`작은 각을 1로 보면 합은 4입니다. ∠ㄴOㄷ=90°÷4=22.5°이므로 ∠ㄱOㄴ=${turn}°입니다.`,
        `따라서 ∠ㄷOㄹ은 ${turn}°입니다.`
      ]);
  }
  add("practice-45-original",rotatedSquares(67.5,false),rotatedSquares(54,true));

  function verticalFold(left,rightAngle,hard) {
    const n=[28,145],d=[218,145],g=intersect(n,ray(n,1,-left),d,ray(d,1,180+rightAngle));
    const r=mix(n,g,.52),m=[r[0],145],b=reflect(n,r,m);
    const points={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const figure=svg("vertical-fold","밑변에 수직인 ㄹㅁ으로 점 ㄴ을 점 ㅂ에 접은 삼각형",248,174,
      polygon([g,n,d])+line(r,m,true)+line(r,b)+right(m,1,-1)+
      names(points,{"ㄱ":[0,-7],"ㄴ":[-10,12],"ㄷ":[10,12],"ㄹ":[-12,-5],"ㅁ":[0,17],"ㅂ":[0,17]}));
    const top=180-left-rightAngle, gt=180-2*left;
    return item(`△ㄱㄴㄷ에서 ㄹㅁ은 ㄴㄷ에 수직이고 ㄹ은 변 ㄱㄴ 위에 있습니다. ㄹㅁ을 따라 접으면 ㄴ이 ㅂ으로 옮겨집니다. ${hard?`각 ㄱ의 바깥각은 ${180-top}°`:`각 ㄱ은 ${top}°`}이고 각 ㄷ은 ${rightAngle}°입니다. ∠ㄴㅂㄹ, ∠ㄴㄹㅂ을 차례대로 구하세요.`,figure,`(각 ㄴㅂㄹ) ${left}°, (각 ㄴㄹㅂ) ${gt}°`,[
      ...(hard?[`각 ㄱ은 180°−${180-top}°=${top}°입니다.`]:[]),
      `삼각형의 각 ㄴ은 180°−${top}°−${rightAngle}°=${left}°입니다.`,
      `접어서 ㄹㄴ=ㄹㅂ이므로 두 밑각은 각각 ${left}°이고, ∠ㄴㄹㅂ=180°−2×${left}°=${gt}°입니다.`
    ]);
  }
  add("practice-48-original",verticalFold(32,43,false),verticalFold(36,48,true));

  function equalTriangleOverlap(base,height,hard) {
    const g=[110,22],u=150, turn=height/base>.42?40:30;
    const n=ray(g,u,114),r=ray(g,u,114-turn);
    const geometry=start=>{
      const side=u*Math.cos(radians(114-start-1.5*turn))/Math.cos(radians(turn/2));
      const m=ray(g,side,start),d=ray(g,side,start+turn),b=intersect(n,d,g,r);
      const measured=Math.abs(cross(sub(n,g),sub(b,g)))/u;
      return {d,m,b,measured};
    };
    let lo=0,hi=40;
    for(let i=0;i<35;i++){
      const mid=(lo+hi)/2;
      if(geometry(mid).measured/u<height/base)lo=mid;
      else hi=mid;
    }
    const {d,m,b}=geometry((lo+hi)/2), projection=mix(g,n,dot(sub(b,g),sub(n,g))/(u*u));
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const figure=svg("equal-triangle-overlap","합동인 두 삼각형의 공통부분과 회색 두 부분",279,195,
      polygon([g,m,d],"#ccc")+polygon([b,d,r],"#ccc")+polygon([g,n,d])+polygon([g,r,m])+line(projection,b,true)+
      names(pts,{"ㄱ":[0,-6],"ㄴ":[-10,10],"ㄷ":[9,-1],"ㄹ":[7,14],"ㅁ":[11,0],"ㅂ":[-6,15]}));
    const answer=base*height/2;
    return item(`△ㄱㄴㄷ과 △ㄱㄹㅁ은 합동입니다. ㄱㄴ=${base} cm이고, ㅂ에서 ㄱㄴ까지의 수직 거리는 ${hard?`ㄱㄴ의 ${height}/${base}입니다`:`${height} cm입니다`}. 회색인 두 부분의 넓이의 합을 구하세요.`,
      figure,`${answer}cm²`,[
        "넓이가 같은 두 합동삼각형에서 공통으로 겹친 부분을 각각 빼도 남는 넓이는 같습니다. 따라서 회색인 두 부분의 넓이 합은 삼각형 ㄱㄴㅂ의 넓이와 같습니다.",
        ...(hard?[`밑변 ㄱㄴ에 대한 높이는 ${base}×(${height}/${base})=${height} (cm)입니다.`]:[]),
        `따라서 구하는 넓이는 ${base}×${height}÷2=${answer} (cm²)입니다.`
      ]);
  }
  add("practice-47-original",equalTriangleOverlap(18,6,false),equalTriangleOverlap(24,12,true));
  add("t4",equalTriangleOverlap(16,6,false),equalTriangleOverlap(24,10,true));

  function sixTriangles(base,height,hard) {
    const o=[123,142], short=base, long=height/Math.sin(radians(25));
    const scale=106/Math.max(short,long);
    const xs=Array.from({length:7},(_,i)=>ray(o,(i%2?short:long)*scale,-165+25*i));
    const [n,d,r]=xs;
    const foot=mix(o,d,dot(sub(n,o),sub(d,o))/(dist(o,d)**2));
    const pts={"ㄱ":o,"ㄴ":n,"ㄷ":d,"ㄹ":r};
    const draw=proof=>svg(proof?"six-congruent-triangles-proof":"six-congruent-triangles","한 꼭짓점에서 여섯 합동 삼각형이 이어진 부채꼴",246,170,
      polygon([o,...xs])+xs.slice(1,-1).map(p=>line(o,p)).join("")+
      (proof?line(n,r,true)+line(d,foot,true):"")+
      names(pts,{"ㄱ":[0,14],"ㄴ":[-6,12],"ㄷ":[-10,-3],"ㄹ":[-4,-7]}));
    const total=3*base*height;
    return item(`여섯 합동삼각형을 ㄱ을 중심으로 이어 붙였습니다. 그림에서 ㄴ과 ㄹ은 직선 ㄱㄷ을 기준으로 대칭입니다. ㄱㄷ=${base} cm이고 ${hard?`전체 넓이의 절반이 ${total/2} cm²`:`전체 넓이는 ${total} cm²`}입니다. ㄴㄹ의 길이를 구하세요.`,
      draw(false),`${2*height}cm`,[
        ...(hard?[`전체 넓이는 ${total/2}×2=${total} (cm²)입니다.`]:[]),
        `한 삼각형의 넓이는 ${total}÷6=${total/6} (cm²)입니다. 삼각형 ㄱㄴㄷ에서 ㄱㄷ을 밑변으로 보면 높이는 ${total/6}×2÷${base}=${height} (cm)입니다.`,
        `ㄴ과 ㄹ은 ㄱㄷ을 기준으로 대칭이므로 ㄴㄹ=${height}×2=${2*height} (cm)입니다.`
      ],draw(true));
  }
  add("practice-55-original",sixTriangles(10,7,false),sixTriangles(12,8,true));

  function innerSquare(a,b,hard) {
    const s=a+b,k=129/s,o=[62,20],g=o,n=[o[0],o[1]+129],d=[o[0]+129,n[1]],r=[d[0],o[1]];
    const m=[r[0]-a*k,r[1]],p=[g[0],g[1]+a*k],u=[n[0]+a*k,n[1]],v=[r[0],r[1]+b*k];
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":p,"ㅅ":u,"ㅇ":v};
    const figure=svg("tilted-inner-square","한 변의 길이가 다른 두 구간으로 나뉜 정사각형에 기울어진 정사각형",252,177,
      polygon([g,n,d,r])+polygon([m,p,u,v],"#dedede")+
      names(pts,{"ㄱ":[-9,-3],"ㄴ":[-9,12],"ㄷ":[10,12],"ㄹ":[10,-3],"ㅁ":[0,-6],"ㅂ":[-10,4],"ㅅ":[0,15],"ㅇ":[11,1]}));
    const answer=a*a+b*b;
    return item(`정사각형 ㄱㄴㄷㄹ의 네 변 위에 꼭짓점이 있는 정사각형 ㅁㅂㅅㅇ을 그렸습니다. ${hard?`바깥 정사각형의 둘레는 ${4*s} cm이고 ㅁㄹ=${a} cm`:`ㅁㄹ=${a} cm이고 ㄹㅇ=${b} cm`}입니다. 안쪽 정사각형의 넓이를 구하세요.`,figure,`${answer}cm²`,[
      hard?`바깥 정사각형의 한 변은 ${4*s}÷4=${s} (cm)입니다. 꼭짓점마다 모서리 삼각형이 같은 모양으로 돌아가므로, ㄹㅇ=${s}−${a}=${b} (cm)입니다.`
        :`네 모서리의 직각삼각형은 안쪽 정사각형 한 변에 대응하는 빗변이 같고, 서로 접한 두 예각은 90°를 이룹니다. 따라서 한 모서리의 두 변 ${a} cm와 ${b} cm가 다른 모서리에도 반복되고 바깥 정사각형 한 변은 ${s} cm입니다.`,
      `바깥 정사각형에서 직각삼각형 네 개를 빼면 안쪽 넓이는 ${s}×${s}−4×(${a}×${b}÷2)=${answer} (cm²)입니다.`
    ]);
  }
  add("practice-49-original",innerSquare(6,3,false),innerSquare(8,5,true));

  function crossedEquilateral(given,hard) {
    const n=[37,153],g=ray(n,155,-60),d=ray(n,155,0);
    const cut=ratio=>[ray(n,155*ratio,-24),ray(n,155*ratio,36)];
    let lo=.36,hi=.7;
    for(let i=0;i<34;i++){
      const mid=(lo+hi)/2, [r,m]=cut(mid);
      if(angle(r,d,m)<given)lo=mid;else hi=mid;
    }
    const [r,m]=cut((lo+hi)/2), x=mix(r,d,1.34);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,...(hard?{"X":x}:{})};
    const picture=svg("crossed-equilateral","한 꼭짓점을 공유한 두 정삼각형과 연결선",269,235,
      polygon([g,n,d])+polygon([n,r,m])+line(g,r)+line(r,d)+line(d,m)+(hard?line(d,x):"")+
      (hard?arc(d,x,m,15):arc(d,r,m,15))+
      names(pts,{"ㄱ":[0,-7],"ㄴ":[-10,10],"ㄷ":[10,-7],"ㄹ":[-10,-5],"ㅁ":[0,15],"X":[11,4]}));
    const answer=given+60;
    return item(`△ㄱㄴㄷ과 △ㄴㄹㅁ은 정삼각형입니다. ${hard?`ㄹㄷ을 ㄷ 너머 X까지 늘였을 때 ∠Xㄷㅁ은 ${180-given}°`:`∠ㄹㄷㅁ은 ${given}°`}입니다. ∠ㄱㄹㄷ을 구하세요.`,picture,`${answer}°`,[
      ...(hard?[`∠ㄹㄷㅁ=180°−${180-given}°=${given}°입니다.`]:[]),
      "ㄴ을 중심으로 60° 돌리면 ㄱ은 ㄷ으로, ㄹ은 ㅁ으로 옮겨집니다. 따라서 ∠ㄴㄱㄹ=∠ㄴㄷㅁ입니다.",
      `∠ㄴㄷㄹ을 x°라 하면 ∠ㄴㄷㅁ=${given}°−x°입니다. 삼각형 ㄱㄹㄷ에서 ∠ㄹㄱㄷ=60°−(${given}°−x°), ∠ㄱㄷㄹ=60°−x°입니다.`,
      `두 각의 합은 120°−${given}°이므로 ∠ㄱㄹㄷ=180°−(120°−${given}°)=${answer}°입니다.`
    ]);
  }
  add("practice-50-original",crossedEquilateral(43,false),crossedEquilateral(62,true));

  function threeSquares(big,small,hard) {
    const size=105,s=size*small/big;
    const g=[28,25],n=[28,130],d=[133,130],r=[133,25],b=[133+s,130],m=[133+s,25],a=[238+s,130],o=[238+s,25],j=[133,130-s],c=[133+s,130-s];
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅂ":b,"ㅁ":m,"ㅅ":a,"ㅇ":o,"ㅈ":j,"ㅊ":c};
    const picture=svg("three-square-diagonals","큰 정사각형 두 개 사이에 작은 정사각형을 놓은 그림",354,155,
      polygon([g,n,d,r],"#ddd")+polygon([m,b,a,o],"#ddd")+polygon([j,d,b,c])+line(d,m)+line(c,a)+
      names(pts,{"ㄱ":[-8,-5],"ㄴ":[-8,12],"ㄷ":[-3,15],"ㄹ":[3,-5],"ㅂ":[2,15],"ㅁ":[0,-5],"ㅅ":[9,12],"ㅇ":[8,-5],"ㅈ":[-10,1],"ㅊ":[10,-4]}));
    const length=Math.hypot(big,small),perimeter=big+small+length;
    return item(`합동인 큰 정사각형 ㄱㄴㄷㄹ과 ㅁㅂㅅㅇ 사이에 작은 정사각형 ㅈㄷㅂㅊ을 놓았습니다. ${hard?`큰 정사각형 하나의 둘레는 ${4*big} cm, 작은 정사각형 넓이는 ${small*small} cm²`:`큰 정사각형의 한 변은 ${big} cm, 작은 정사각형의 한 변은 ${small} cm`}입니다. 삼각형 ㅅㅊㅂ의 둘레가 ${perimeter} cm일 때 ㄷㅁ의 길이를 구하세요.`,picture,`${length}cm`,[
      ...(hard?[`큰 정사각형의 한 변은 ${4*big}÷4=${big} (cm)입니다. ${small}×${small}=${small*small}이므로 작은 정사각형의 한 변은 ${small} cm입니다.`]:[]),
      `ㅅㅊ의 길이는 삼각형 ㅅㅊㅂ의 둘레에서 나머지 두 변의 길이를 빼서 ${perimeter}−${big}−${small}=${length} (cm)입니다.`,
      `직각삼각형 ㄷㅂㅁ과 ㅊㅂㅅ은 직각을 이루는 두 변이 각각 같으므로 합동입니다. 따라서 ㄷㅁ=ㅅㅊ=${length} cm입니다.`
    ]);
  }
  add("practice-51-original",threeSquares(8,6,false),threeSquares(15,8,true));
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 초등 5-2 합동과 대칭: 고정 1문항의 독립된 난이도 연습.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const key = point => point.map(n => +n.toFixed(7)).join(",");
  const names = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅈ", "ㅊ"];
  const reflect = (p, c) => [2 * c[0] - p[0], 2 * c[1] - p[1]];
  const turned = (shape, c) => shape.map(p => reflect(p, c));
  const area = vertices => Math.abs(vertices.reduce((s, p, i) => {
    const q = vertices[(i + 1) % vertices.length];
    return s + p[0] * q[1] - p[1] * q[0];
  }, 0)) / 2;
  const step = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const close = (a, b) => a.every((n, i) => Math.abs(n - b[i]) < 1e-8);

  function item(prompt, drawing, answer, steps, answerVisual) {
    return {
      prompt: `<div data-four-up-balanced><p>${prompt}</p>${drawing}</div>`,
      answer: String(answer),
      solution: `<ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol>`,
      ...(answerVisual ? { answerVisual, answerVisualRequired: true, answerVisualStatus: "verified-reconstruction" } : {})
    };
  }

  function add(id, build, easy, hard) {
    pools[`5-2-u3-${id}`] = {easy: [build(...easy)], hard: [build(...hard)]};
  }

  function board(w, h, shapes, marks = [], opt = {}) {
    const size = opt.size || Math.min(23, 225 / w, 112 / h);
    const pad = opt.pad || 15;
    const width = Math.ceil(w * size + 2 * pad);
    const height = Math.ceil(h * size + 2 * pad);
    const at = ([x, y]) => [+(pad + x * size).toFixed(2), +(pad + y * size).toFixed(2)];
    const grid = opt.grid === false ? "" : `<g stroke="#bbb" stroke-width=".65">` +
      Array.from({length: w + 1}, (_, x) => `<path d="M${at([x, 0]).join(",")}v${size * h}"/>`).join("") +
      Array.from({length: h + 1}, (_, y) => `<path d="M${at([0, y]).join(",")}h${size * w}"/>`).join("") + "</g>";
    const art = shapes.map(({p, role, closed = true, fill = "none", stroke = "#202020", dash = "", weight = 1.65}) => {
      const tag = closed ? "polygon" : "polyline";
      return `<${tag} points="${p.map(point => at(point).join(",")).join(" ")}" data-role="${role || "shape"}" data-points="${p.map(key).join(";")}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
    }).join("");
    const labels = marks.map(({p, text = "", side = "U", dot = true, role = ""}) => {
      const [x, y] = at(p);
      const d = {U: [0, -9, "middle"], D: [0, 11, "middle"], R: [5, 0, "start"], L: [-5, 0, "end"]}[side];
      return (dot ? `<circle cx="${x}" cy="${y}" r="2.4" fill="#222" data-mark="${role}" data-xy="${key(p)}"/>` : "") +
        (text ? `<text x="${x + d[0]}" y="${y + d[1]}" text-anchor="${d[2]}" dominant-baseline="middle" font-size="11" fill="#222" stroke="#fff" stroke-width="2" paint-order="stroke">${text}</text>` : "");
    }).join("");
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${opt.label || "대칭과 도형을 나타낸 그림"}" data-board="${w},${h}" style="display:block;width:min(100%,${width}px);height:auto;margin:4px auto 0">${grid}${art}${labels}</svg>`;
  }

  const line = (p, role = "line", stroke = "#222", dash = "") => ({p, role, closed: false, stroke, dash});
  const body = (p, role = "shape", fill = "none") => ({p, role, fill});
  const center = (p, text = "ㅇ", side = "D") => ({p, text, side, role: "center"});
  const text = (p, value, side = "U") => ({p, text: value, side, dot: false});

  function pointDrawing(w, h, shape, o, half = false) {
    const reflected = turned(shape, o);
    const source = half ? line(shape, "source") : body(shape, "source");
    const added = half ? line(reflected, "turned", "#606060", "3 2") : {...body(reflected, "turned", "#efefef"), stroke: "#555", dash: "3 2"};
    const point = half ? "ㄱ" : "ㅇ";
    return item(half ? "점 ㄱ을 대칭의 중심으로 하여 점대칭도형의 나머지 부분을 그려 보세요." : "점 ㅇ을 대칭의 중심으로 하여 주어진 도형과 점대칭인 위치에 도형을 그려 보세요.",
      board(w,h,[source],[center(o,point)]), half ? "점대칭 완성 그림" : "점대칭 이동 그림", [
        `각 꼭짓점에서 점 ${point}을 지나도록 선을 잇고, 그 반대편에서 점 ${point}까지의 거리가 같은 점을 찍습니다.`,
        "찾은 대응점을 처음 도형과 같은 순서로 이으면 정답 그림이 됩니다."
      ], board(w,h,[source,added],[center(o,point)]));
  }

  add("t7", pointDrawing,
    [10,8,[[1,2],[3,2],[3,3],[2,3],[2,4],[1,4]],[5,4]],
    [12,9,[[1,1],[4,2],[3,3],[4,4],[2,5],[2,3],[1,2]],[6,4.5]]);
  add("practice-90-original", pointDrawing,
    [9,7,[[1,1],[3,1],[2,2],[3,3],[1,3]],[4.5,3.5]],
    [12,9,[[1,3],[3,1],[4,1],[4,2],[3,3],[4,4],[2,5],[2,3]],[6.5,4.5]]);
  add("practice-89-original", pointDrawing,
    [8,8,[[1,4],[2,2],[4,2],[5,1],[7,4]],[4,4],true],
    [10,8,[[1,4],[2,3],[4,3],[3,1],[6,2],[7,1],[9,4]],[5,4],true]);

  function stagedTurn(shape, first, second, w, h) {
    const a = turned(shape,first);
    const b = turned(a,second);
    const marks = [center(first,"ㅇ"),center(second,"ㅅ"), ...shape.map((p,i) => ({p,text:names[i],role:"vertex"}))];
    return item("점 ㅇ을 대칭의 중심으로 하여 삼각형 ㄱㄴㄷ의 점대칭 도형 가를 그리세요. 이어서 점 ㅅ을 대칭의 중심으로 하여 도형 가의 점대칭 도형 나를 그리세요.",
      board(w,h,[body(shape,"source")],marks),"도형 가와 나는 풀이 그림 참고", [
        "먼저 ㅇ을 가운데에 두고, 원래 삼각형의 각 꼭짓점에서 ㅇ까지의 거리만큼 반대쪽에 가의 꼭짓점을 찍습니다.",
        "가의 꼭짓점마다 이번에는 ㅅ을 사이에 두고 같은 거리에 나의 꼭짓점을 찍습니다.",
        `두 번 이동한 결과 원래 도형에서 가로로 ${2 * Math.abs(second[0]-first[0])}칸, 세로로 ${2 * Math.abs(second[1]-first[1])}칸 옮긴 것과 같습니다.`
      ],board(w,h,[body(shape,"source"),{...body(a,"first"),dash:"4 2"},{...body(b,"second","#ededed"),stroke:"#555"}],
          [...marks,text(a[0],"가","R"),text(b[0],"나","R")]));
  }

  add("e8-mission-1-original", stagedTurn,
    [[[1,1],[3,1],[2,3]],[4,3],[6,3],10,7],
    [[[1,3],[4,2],[3,4]],[5,3],[7,4],12,8]);

  function fourTwos(shape, centers, w, h) {
    const marks=centers.map((p,i)=>center(p,names[i],i < 2 ? "U" : "D"));
    const source=line(shape,"source");
    return item("가운데에 있는 2 모양을 점 ㄱ, ㄴ, ㄷ, ㄹ을 대칭의 중심으로 하여 각각 점대칭 이동한 그림을 그려 보세요.",
      board(w,h,[source],marks),"네 점에 대한 점대칭 이동 그림",
      ["2 모양의 구부러진 점마다 대칭의 중심을 지나 반대편으로 같은 가로·세로 칸 수만큼 옮깁니다.",
        "같은 중심으로부터 찾은 점들을 처음 순서대로 이으면, 각각 위아래와 왼쪽·오른쪽이 함께 바뀐 2 모양이 됩니다."],
      board(w,h,[source,...centers.map((p,i)=>line(turned(shape,p),`turned${i}`,"#555","3 2"))],marks));
  }

  add("practice-95-original", fourTwos,
    [[[5,4],[7,4],[7,5],[5,5],[5,6],[7,6]],[[4,3],[8,3],[4,7],[8,7]],12,10],
    [[[6,5],[8,5],[8,6],[6,6],[6,8],[8,8]],[[4,4],[10,4],[4,9],[10,9]],14,13]);

  const glyphs = [
    [[.2,.25],[.72,.25],[.72,.72]],
    [[.23,.25],[.23,.73],[.73,.73]],
    [[.73,.25],[.23,.25],[.23,.73],[.73,.73]],
    [[.24,.25],[.74,.25],[.74,.48],[.24,.48],[.24,.73],[.74,.73]],
    [[.24,.25],[.74,.25],[.74,.73],[.24,.73],[.24,.25]]
  ];

  function letterBoard(cells, o, w, h) {
    const shapes = cells.flatMap(([x,y,g]) => [body([[x,y],[x+1,y],[x+1,y+1],[x,y+1]],"source-square"),
      line(glyphs[g].map(([a,b]) => [x+a,y+b]),"source-glyph")]);
    const answer = shapes.map(s => ({...s,role:s.role.replace("source","turned"),p:turned(s.p,o),stroke:"#555"}));
    return item("점 ㅇ이 대칭의 중심이 되도록 정사각형의 나머지 부분을 그리고, 각 칸에 들어갈 글자 모양도 완성하세요.",
      board(w,h,shapes,[center(o)],{grid:false}),"점대칭 완성 그림",[
        "정사각형 꼭짓점마다 ㅇ을 기준으로 마주 보는 위치를 찾아 칸을 그립니다.",
        "칸의 위치를 옮긴 뒤 글자 모양도 반 바퀴 돌려 그려야 합니다. ㄱ처럼 꺾인 방향이 바뀌는 글자도 그대로 따라 돌립니다."
      ],board(w,h,[...shapes,...answer],[center(o)],{grid:false}));
  }

  add("practice-93-original", letterBoard,
    [[[1,1,0],[1,2,1],[2,2,2],[3,2,4]],[4,2.5],7,5],
    [[[1,1,1],[2,1,4],[2,2,3],[3,2,0],[3,3,2]],[4,2.5],7,5]);

  function hexagons(w,h,tiles,o) {
    const radius=.58;
    const art=[];
    const marks=[];
    for (const [x,y,spots] of tiles) {
      const vertices=Array.from({length:6},(_,i)=>[x+radius*Math.sin(i*Math.PI/3),y-radius*Math.cos(i*Math.PI/3)]);
      art.push(body(vertices,"source-hex"));
      spots.forEach(([a,b])=>marks.push({p:[x+a,y+b],role:"source-dot"}));
    }
    const answerArt=art.map(s=>({...s,role:"turned-hex",p:turned(s.p,o),stroke:"#666"}));
    const answerMarks=marks.map(m=>({...m,role:"turned-dot",p:reflect(m.p,o)}));
    const options={grid:false,size:26};
    return item("점 ㅇ이 대칭의 중심이 되도록 육각형과 육각형 안에 찍힌 점의 나머지 부분을 완성하세요.",
      board(w,h,art,[...marks,center(o)],options),"점대칭 완성 그림",[
        "육각형의 꼭짓점뿐 아니라 그 안에 있는 점도 옮깁니다.",
        "점 ㅇ을 지나 각 원래 점과 같은 거리의 반대쪽에 대응점을 찍고 육각형의 변을 이어 그립니다."
      ], board(w,h,[...art,...answerArt],[...marks,...answerMarks,center(o)],options));
  }

  add("practice-94-original", hexagons,
    [7,5,[[1,2,[[-.12,-.13]]],[1+Math.sqrt(3)*.58,2,[]],[1+Math.sqrt(3)*.29,2.87,[[.12,.12]]]],
      [1+Math.sqrt(3)*.87,2]],
    [9,6,[[1,2.4,[]],[1+Math.sqrt(3)*.58,2.4,[[.13,-.14],[-.18,.13]]],[1+Math.sqrt(3)*1.16,2.4,[[.14,.15]]],
      [1+Math.sqrt(3)*.29,1.53,[]],[1+Math.sqrt(3)*.87,1.53,[[.16,.16]]]],
      [1+Math.sqrt(3)*1.45,2.4]]);

  function chosenPolygon(w,h,half,o,given,pointCount) {
    const all=[...half,...turned(half,o)];
    const prefix=half.slice(0,given);
    const markNames=pointCount?prefix.map((p,i)=>({p,text:names[i],role:"given-vertex"})):[];
    const options={label:"모눈 한 칸의 넓이가 1제곱센티미터인 모눈 그림"};
    const value=area(all);
    const problem=pointCount?
      `넓이가 1cm²인 모눈의 교점에 여섯 점을 잡아 굵은 선으로 이었습니다. 점 8개를 더 잡아 총 14점을 차례대로 연결하여 점 ㅇ에 대한 넓이 ${value}cm²의 점대칭도형을 그려 보세요.`:
      `모눈 한 칸의 넓이는 1cm²입니다. 표시된 굵은 선을 포함하고 점 ㅇ이 대칭의 중심인 넓이 ${value}cm²의 도형을 한 가지 그려 보세요.`;
    const answer=pointCount?`넓이 ${value}cm²인 점대칭도형의 예`:"가능한 그림 한 가지는 풀이 참고";
    return item(problem,board(w,h,[line(prefix,"source")],[...markNames,center(o)],options),answer,[
      "주어진 선을 점 ㅇ을 기준으로 반 바퀴 돌려 마주 보는 쪽에 같은 모양의 선을 그립니다.",
      "필요한 모눈 교점을 대칭으로 짝지어 고르고, 대응하는 변의 모양이 같도록 양쪽을 이으면 닫힌 도형을 만들 수 있습니다.",
      `정답 그림은 가로줄을 기준으로 나누어 온전한 모눈과 삼각형 부분을 합하면 ${value}cm²입니다.`
    ],board(w,h,[body(all,"answer","#eeeeee"),line(prefix,"source")],[...markNames,center(o)],options));
  }

  add("e7-mission-4", chosenPolygon,
    [8,8,[[2,3],[2,2],[6,2],[6,3]],[4,4],3,false],
    [9,9,[[2,4],[2,2],[5,2],[5,1],[6,2],[6,3],[7,4]],[4.5,4.5],5,false]);
  add("practice-97-original", chosenPolygon,
    [8,8,[[1,4],[2,2],[3,2],[3,1],[5,1],[5,2],[6,3]],[4,4],6,true],
    [10,9,[[1,4],[2,2],[4,2],[4,1],[6,1],[7,2],[7,3]],[5,4.5],6,true]);

  function completeArea(w,h,half,o,cellArea) {
    const bottom=turned(half,o);
    const outline=[...half,...bottom];
    const value=area(outline)*cellArea;
    const task=`모눈 한 칸의 넓이는 ${cellArea}cm²입니다. O를 대칭의 중심으로 굵은 선을 한 번 옮겨 그리고, 가운데 가로 격자선에서 가장 가까운 끝점끼리 이어 도형을 완성합니다. 완성한 도형의 넓이는 얼마입니까?`;
    const mid=half[0][1];
    return item(task,board(w,h,[line(half,"source")],[center(o,"O")]),`${value}cm²`,[
      "굵은 선의 모든 꼭짓점을 O에 대하여 반 바퀴 돌려 아래쪽에 같은 선을 그립니다.",
      "가운데 가로줄에 있는 왼쪽 두 끝점을 잇고 오른쪽 두 끝점도 이으면 도형이 닫힙니다.",
      `정답 그림을 가운데 가로줄 위아래로 나누어 모눈을 세면 ${area(outline)/2}칸씩입니다. 따라서 ${area(outline)/2} × 2 × ${cellArea} = ${value}cm²입니다.`
    ],board(w,h,[body(outline,"answer","#ededed"),line(half,"source"),line([[0,mid],[w,mid]],"middle","#aaa","4 3")],[center(o,"O")]));
  }

  add("practice-98-clarified-similar", completeArea,
    [6,6,[[1,3],[1,1],[4,1],[4,3]],[3,3],1],
    [8,8,[[2,4],[1,2],[3,2],[3,1],[6,1],[6,3],[7,4]],[4,4],3]);

  function pairInfo(shape,o,w,h,letters) {
    const counterpart=turned(shape,o);
    const [left,right,middle]=letters;
    const mark=[...shape.map((p,i)=>({p,text:left[i],side:i < 2 ? "U" : "D",role:"source-vertex"})),
      ...counterpart.map((p,i)=>({p,text:right[i],side:i < 2 ? "D" : "U",role:"turned-vertex"})),center(o,middle)];
    return item(`두 사각형을 보고 물음에 답하세요. (1) 대칭의 중심은 어느 점입니까? (2) 점 ${left[0]}, 점 ${left[3]}의 대응점을 차례로 쓰세요. (3) 선분 ${left[1]}${middle}과 길이가 같은 대응 선분을 쓰세요. (4) 각 ${left[0]}${left[1]}${left[2]}의 대응각을 쓰세요.`,
      board(w,h,[body(shape,"source","#ededed"),body(counterpart,"turned","#ededed"),
        ...shape.map((p,i)=>line([p,counterpart[i]],"connector","#888","3 2"))],mark,{grid:false}),
      `(1) ${middle} (2) ${right[0]}, ${right[3]} (3) 선분 ${right[1]}${middle} (4) 각 ${right[0]}${right[1]}${right[2]}`,[
        `각 대응점을 이은 선분은 모두 점 ${middle}을 가운데에서 지납니다. 이 점이 대칭의 중심입니다.`,
        `대응점은 ${left.map((a,i)=>`${a}↔${right[i]}`).join(", ")}입니다. 대칭의 중심 자체는 옮겨지지 않습니다.`,
        `선분과 각의 끝점도 순서대로 바꾸면 선분 ${right[1]}${middle}과 각 ${right[0]}${right[1]}${right[2]}이 됩니다.`
      ]);
  }

  add("practice-91-original", pairInfo,
    [[[1,1],[4,2],[4,4],[1,3]],[5,3.5],10,7,[["ㄱ","ㄴ","ㄷ","ㄹ"],["ㅁ","ㅂ","ㅅ","ㅈ"],"ㅇ"]],
    [[[1,2],[4,1],[5,3],[2,4]],[6,4],12,8,[["ㄴ","ㄱ","ㄹ","ㄷ"],["ㅂ","ㅈ","ㅁ","ㅅ"],"ㅇ"]]);

  function halfPerimeter(hard) {
    const half=hard?[[0,7],[3,3],[3,0],[8,0],[8,3],[11,7]]:[[0,4],[0,0],[3,0],[6,4]];
    const w=hard?11:6;
    const h=hard?7:4;
    const sizes=half.slice(1).map((p,i)=>step(p,half[i]));
    const displayed=half.slice(1).map((p,i)=>{
      const q=half[i];
      return text([(p[0]+q[0])/2,(p[1]+q[1])/2],hard&&i===2?"?":`${sizes[i]}cm`,p[0]===q[0]?"R":"U");
    });
    const ignored=hard?[text([5.5,7],"11cm","D"),text([1.5,7],"3cm"),text([9.5,7],"3cm")]:[];
    const marks=[center([w/2,h],"ㅇ","U"),...displayed,...ignored];
    const diagram=[line(half,"source"),line([[0,h],[w,h]],"guide","#888","4 3")];
    const doubled=2*sizes.reduce((s,n)=>s+n,0);
    return item(`그림은 점 ㅇ을 대칭의 중심으로 하는 도형의 절반입니다. 굵은 선은 둘레의 일부이고, 점선은 참고선입니다. ${hard?"두 비스듬한 변의 가로 길이는 각각 3cm입니다. ":""}점대칭도형 전체의 둘레는 얼마입니까?`,
      board(w,h,diagram,marks,{grid:false,pad:18}),`${doubled}cm`,[
        ...(hard?["가로로 전체 11cm 중 양쪽 비스듬한 변의 가로 길이가 3cm씩이므로 가운데 가로변은 11 − 3 − 3 = 5(cm)입니다."]:[]),
        `굵은 선의 길이를 더하면 ${sizes.join(" + ")} = ${doubled/2}(cm)입니다.`,
        `나머지 절반도 길이가 같은 굵은 선으로 되므로 전체 둘레는 ${doubled/2} × 2 = ${doubled}(cm)입니다.`
      ]);
  }

  add("practice-99-original", halfPerimeter,[false],[true]);

  function twoRectangles(first,second,w,h) {
    const outline=([a,b,c,d])=>[[a,b],[c,b],[c,d],[a,d]];
    const mid=([a,b,c,d])=>[(a+c)/2,(b+d)/2];
    const a=mid(first);
    const b=mid(second);
    const shapes=[body(outline(first),"rectangle"),body(outline(second),"rectangle")];
    const lineEnd=(t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
    return item("서로 크기가 다른 두 직사각형을 변끼리 붙였습니다. 이 도형 전체의 넓이를 반으로 나누는 직선을 하나 그려 보세요.",
      board(w,h,shapes,[],{grid:false}),"두 직사각형의 중심을 잇는 직선",[
        "각 직사각형에서 두 대각선을 그으면 그 교점이 직사각형의 대칭의 중심입니다.",
        "두 중심을 지나는 직선을 그으면 각 직사각형의 넓이를 각각 반으로 나눕니다. 이어 붙인 도형의 넓이도 반으로 나뉩니다."
      ],board(w,h,[...shapes,line([lineEnd(-.6),lineEnd(1.6)],"answer","#555","5 2")],
          [center(a,""),center(b,"")],{grid:false}));
  }

  add("practice-108-original",twoRectangles,[[1,1,5,4],[4,4,7,6],9,7],[[1,1,7,4],[4,4,8,8],10,9]);

  function cutPoint(base,o,chosen,w,h) {
    const second=turned(base,o);
    const shapes=[body(base,"triangle"),body(second,"turned-triangle")];
    const mark={p:chosen,text:"ㄱ",side:"L",role:"given-vertex"};
    const far=reflect(chosen,o);
    const extend=[chosen[0]*1.15-o[0]*.15,chosen[1]*1.15-o[1]*.15];
    return item("합동인 두 직각이등변삼각형을 붙인 점대칭도형입니다. 점 ㄱ을 지나면서 이 도형의 넓이를 반으로 나누는 직선을 그어 보세요.",
      board(w,h,shapes,[mark],{grid:false}),"점 ㄱ과 대칭의 중심을 잇는 직선",[
        "두 삼각형에서 서로 대응하는 꼭짓점을 찾습니다. 두 점 사이의 가운데가 도형 전체의 대칭의 중심입니다.",
        "점 ㄱ과 대칭의 중심을 지나는 직선을 긋습니다. 이 직선의 양쪽 부분은 반 바퀴 돌려 겹치므로 넓이가 같습니다."
      ],board(w,h,[...shapes,line([extend,reflect(extend,o)],"answer","#555","4 2")],[mark,center(o),{p:far,role:"turned-vertex"}],{grid:false}));
  }

  add("practice-109-original",cutPoint,
    [[[1,6],[5,2],[5,6]],[5,4.5],[3,4],10,8],
    [[[1,7],[6,2],[6,7]],[6,5.5],[2,6],12,10]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 초등 5-2 점대칭: 겹침, 둘레, 회전.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const mid = (a,b) => [(a[0]+b[0])/2,(a[1]+b[1])/2];
  const reflect = (shape,o) => shape.map(([x,y])=>[2*o[0]-x,2*o[1]-y]);
  const rect = (a,b,c,d) => [[a,b],[c,b],[c,d],[a,d]];
  const sum = a => a.reduce((total,n)=>total+n,0);
  const area=(poly)=>Math.abs(poly.reduce((s,[x,y],i)=>{
    const [a,b]=poly[(i+1)%poly.length];
    return s+x*b-y*a;
  },0))/2;
  const tidy = value => +value.toFixed(7);
  const coordinateKey = point => point.map(tidy).join(",");
  const degrees = value => ((value*180/Math.PI)%360+360)%360;
  const names=["ㄱ","ㄴ","ㄷ","ㄹ"];
  const hexLetters=["ㄱ","ㅂ","ㅁ","ㄹ","ㄷ","ㄴ"];

  function intersection(poly, clip) {
    let output=poly;
    for(let i=0;i<clip.length;i++) {
      const a=clip[i], b=clip[(i+1)%clip.length];
      const input=output;
      output=[];
      for(let j=0;j<input.length;j++) {
        const p=input[j], q=input[(j+1)%input.length];
        const dp=cross(a,b,p), dq=cross(a,b,q);
        const inside=dp>=-1e-8, next=dq>=-1e-8;
        if(inside) output.push(p);
        if(inside!==next) {
          const t=dp/(dp-dq);
          output.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
        }
      }
    }
    return output.filter((p,i,a)=>i===0 || Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>1e-7)
      .filter((p,i,a)=>i===0 || i!==a.length-1 || Math.hypot(p[0]-a[0][0],p[1]-a[0][1])>1e-7);
  }

  function item(text, diagram, answer, steps, visual) {
    return {prompt:`<div data-four-up-balanced><p>${text}</p>${diagram}</div>`,answer:String(answer),
      solution:`<ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol>`,
      ...(visual?{answerVisual:visual,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction"}:{})};
  }

  function add(id, build, easy, hard) {
    pools[`5-2-u3-${id}`]={easy:[build(...easy)],hard:[build(...hard)]};
  }

  const body=(p,role,fill="none")=>({p,role,fill});
  const line=(p,role,dash="")=>({p,role,dash,line:true});
  const dot=(p,label,side="D",role="center")=>({p,label,side,role});
  const text=(p,label,side="U")=>({p,label,side,dot:false});

  function draw(box,shapes,marks=[],grid=false,heightLimit=105) {
    const [l,t,r,b]=box;
    const scale=Math.min(22,205/(r-l),heightLimit/(b-t));
    const margin=17;
    const w=Math.ceil((r-l)*scale)+2*margin;
    const h=Math.ceil((b-t)*scale)+2*margin;
    const at=([x,y])=>[(x-l)*scale+margin,(y-t)*scale+margin].map(n=>+n.toFixed(2));
    const list=shapes.map(s=>{
      const tag=s.line?"polyline":"polygon";
      return `<${tag} points="${s.p.map(p=>at(p).join(",")).join(" ")}" data-shape="${s.role}" data-points="${s.p.map(coordinateKey).join(";")}" fill="${s.fill||"none"}" stroke="${s.stroke||"#333"}" stroke-width="${s.thin||1.35}" stroke-linejoin="round"${s.dash?` stroke-dasharray="${s.dash}"`:""}/>`;
    }).join("");
    const gridLines=[];
    if(grid) {
      for(let x=Math.ceil(l);x<=r;x++) gridLines.push(`M${at([x,t]).join(",")}V${at([x,b])[1]}`);
      for(let y=Math.ceil(t);y<=b;y++) gridLines.push(`M${at([l,y]).join(",")}H${at([r,y])[0]}`);
    }
    const captions=marks.map(m=>{
      const [x,y]=at(m.p);
      const [dx,dy,anchor]={U:[0,-9,"middle"],D:[0,10,"middle"],L:[-5,0,"end"],R:[5,0,"start"]}[m.side];
      return (m.dot===false?"":`<circle cx="${x}" cy="${y}" r="2.3" fill="#222" data-mark="${m.role}" data-xy="${coordinateKey(m.p)}"/>`) +
        (m.label?`<text x="${x+dx}" y="${y+dy}" text-anchor="${anchor}" dominant-baseline="middle" font-size="11" fill="#222" stroke="#fff" stroke-width="2" paint-order="stroke">${m.label}</text>`:"");
    }).join("");
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="문제에서 주어진 도형과 점" style="display:block;width:min(100%,${w}px);height:auto;margin:3px auto 0"><path d="${gridLines.join(" ")}" fill="none" stroke="#bbb" stroke-width=".6"/>${list}${captions}</svg>`;
  }

  function cellsFromRows(rows,x0=0,y0=0) {
    return rows.flatMap((row,i)=>[...row].flatMap((n,j)=>n==="1"?[[x0+j,y0+i]]:[]));
  }

  function outline(cells) {
    const edges=new Map();
    for(const [x,y] of cells) {
      const vertices=rect(x,y,x+1,y+1);
      vertices.forEach((p,i)=>{
        const q=vertices[(i+1)%4];
        const code=[p.join(","),q.join(",")].sort().join(";");
        if(edges.has(code)) edges.delete(code); else edges.set(code,[p,q]);
      });
    }
    return [...edges.values()].map((p)=>line(p,"outline"));
  }

  function overlapCells(rows,points,w,h,unit,sides=["L","U","R","D"]) {
    const cells=cellsFromRows(rows,1,1);
    const lookup=new Set(cells.map(p=>p.join(",")));
    const variants=points.map(([x,y])=>cells.filter(([a,b])=>lookup.has([2*x-a-1,2*y-b-1].join(","))));
    const counts=variants.map(row=>row.length);
    const maximum=Math.max(...counts);
    const index=counts.indexOf(maximum);
    const answer=variants[index].map(([x,y])=>({...body(rect(x,y,x+1,y+1),"overlap","#cfcfcf"),thin:.45}));
    const source=outline(cells);
    const marks=points.map((p,i)=>dot(p,names[i],sides[i],`candidate${i}`));
    return item(`모눈 한 칸의 넓이는 ${unit}cm²입니다. ㄱ, ㄴ, ㄷ, ㄹ을 각각 대칭의 중심으로 주어진 도형을 반 바퀴 돌립니다. 원래 도형과 겹치는 넓이가 가장 클 때의 중심과 넓이를 구하세요.`,
      draw([0,0,w,h],source,marks,true),`${names[index]}, ${maximum*unit}cm²`,[
        "대칭의 중심마다 모눈 네 꼭짓점의 대응점을 찍어 옮긴 도형을 그립니다.",
        `모눈이 완전히 겹친 칸의 수는 ${counts.map((n,i)=>`${names[i]}가 ${n}칸`).join(", ")}입니다.`,
        `${names[index]}가 가장 크므로 넓이는 ${maximum} × ${unit} = ${maximum*unit}cm²입니다.`
      ],draw([0,0,w,h],[...answer,...source],marks,true));
  }

  add("t7-3",overlapCells,
    [["1110","0111","0011"],[[2,1],[2,2],[3,2.5],[4,2]],6,5,1,["U","L","U","R"]],
    [["11000","11110","01111","00111"],[[2,2],[3.5,3],[4,2.5],[4,3.5]],7,6,2,["U","L","U","R"]]);
  add("practice-105-original",overlapCells,
    [["0111","1110","1100"],[[2,2.5],[2.5,2.5],[3.5,2],[3.5,3]],6,5,1],
    [["11100","01111","00111","00110"],[[3.5,2.5],[4,2.5],[4.5,3],[4.5,3.5]],7,6,3]);

  function arrowArea(radius,tail,height) {
    const source=[[-tail,-height],[0,-height],[0,-radius],[radius,0],[0,radius],[0,height],[-tail,height]];
    const end=Math.min(radius,tail);
    const straight=radius-height;
    const overlap=[[0,-height],[Math.min(end,straight),-height],...(end>straight?[[end,-radius+end],[end,radius-end]]:[]),
      [Math.min(end,straight),height],[0,height]];
    const one=area(overlap);
    const box=[-radius-1,-radius-1,radius+1,radius+1];
    const marks=[dot([0,0],"ㅇ")];
    return item("모눈 한 칸의 가로와 세로는 각각 1cm입니다. 화살표를 점 ㅇ에 대해 점대칭 이동했을 때, 옮기기 전의 화살표와 겹치는 부분의 넓이를 구하세요.",
      draw(box,[body(source,"source")],marks,true),`${2*one}cm²`,[
        "반 바퀴 돌리면 화살표의 머리와 꼬리가 반대쪽으로 갑니다. ㅇ의 왼쪽과 오른쪽에 생긴 겹침은 서로 합동입니다.",
        `한쪽은 꼬리의 폭 ${2*height}cm와 머리의 사선이 만나는 곳부터 좁아집니다. 정답 그림의 한쪽을 직사각형과 사다리꼴 또는 삼각형으로 나누어 더하면 ${one}cm²입니다.`,
        `양쪽을 더하면 ${one} × 2 = ${2*one}cm²입니다.`
      ],draw(box,[body(overlap,"overlap","#ccc"),body(reflect(overlap,[0,0]),"overlap","#ccc"),
        body(source,"source"),{...body(reflect(source,[0,0]),"turned"),dash:"4 2"}],marks,true));
  }

  add("e7-mission-2",arrowArea,[4,4,1],[6,5,3]);

  function axesOverlap(rows,o,axis,w,h,unit) {
    const cells=cellsFromRows(rows,1,1);
    const reflected=cells.map(([x,y])=>[2*axis-x-1,y]);
    const turned=cells.map(([x,y])=>[2*o[0]-x-1,2*o[1]-y-1]);
    const known=new Set(reflected.map(p=>p.join(",")));
    const common=turned.filter(p=>known.has(p.join(",")));
    const axisLine=line([[axis,0],[axis,h]],"axis","4 2");
    const marks=[dot(o,"ㅇ","R"),text([axis,0],"가")];
    return item(`모눈 한 칸의 넓이는 ${unit}cm²입니다. 굵은 도형을 직선 가에 대하여 선대칭한 도형과 점 ㅇ에 대하여 점대칭한 도형을 각각 그립니다. 새로 그린 두 도형의 겹친 부분의 넓이는 얼마입니까?`,
      draw([0,0,w,h],[...outline(cells),axisLine],marks,true),`${common.length*unit}cm²`,[
        "선을 기준으로 옮길 때는 같은 가로줄에서 반대편 대칭점을 찾습니다. 점을 기준으로 옮길 때는 가로와 세로 방향을 모두 반대로 옮깁니다.",
        `두 도형 모두에 들어가는 모눈이 ${common.length}칸입니다. 따라서 넓이는 ${common.length} × ${unit} = ${common.length*unit}cm²입니다.`
      ],draw([0,0,w,h],[...common.map(([x,y])=>body(rect(x,y,x+1,y+1),"overlap","#ccc")),
        ...outline(reflected).map(s=>({...s,role:"reflected",dash:"4 2"})),...outline(turned).map(s=>({...s,role:"turned"})),axisLine],marks,true));
  }

  add("e8-example-8-3-original",axesOverlap,
    [["010","111","011"],[3,3],3,7,7,1],
    [["0111","0110","1110","0100"],[4.5,3],4,9,7,2]);

  function triangleOverlap(shape,o,axis,w,h) {
    const mirror=shape.map(([x,y])=>[2*axis-x,y]).reverse();
    const turn=reflect(shape,o);
    const raw=intersection(mirror,turn);
    const overlap=raw.filter((p,i,a)=>Math.abs(cross(a[(i+a.length-1)%a.length],p,a[(i+1)%a.length]))>1e-7);
    const axisLine=line([[axis,0],[axis,h]],"axis","4 2");
    const marks=[dot(o,"ㅈ","R"),text([axis,0],"ㅅ"),text([axis,h],"ㅇ","D"),...shape.map((p,i)=>dot(p,names[i],"U","vertex"))];
    const korean={3:"삼각형",4:"사각형",5:"오각형",6:"육각형"};
    return item("삼각형 ㄱㄴㄷ을 직선 ㅅㅇ에 대하여 선대칭한 삼각형과 점 ㅈ에 대하여 점대칭한 삼각형을 각각 그립니다. 두 삼각형의 겹친 부분은 몇 각형입니까?",
      draw([0,0,w,h],[body(shape,"source"),axisLine],marks,true),korean[overlap.length],[
        "각 꼭짓점에서 대칭축까지의 거리만큼 축의 반대쪽에 대응점을 찍어 선대칭 삼각형을 그립니다.",
        "각 꼭짓점에서 ㅈ까지의 거리만큼 ㅈ의 반대쪽에 대응점을 찍어 점대칭 삼각형을 그립니다.",
        `겹친 부분의 테두리를 따라가며 꺾이는 꼭짓점을 세면 ${overlap.length}개이므로 ${korean[overlap.length]}입니다.`
      ],draw([0,0,w,h],[body(overlap,"overlap","#ccc"),{...body(mirror,"reflected"),dash:"4 2"},body(turn,"turned"),axisLine],marks,true));
  }

  add("practice-101-original",triangleOverlap,
    [[[2,2],[5,2],[3,5]],[5,3.5],5,9,7],
    [[[1,1],[6,2],[4,6]],[5.5,3.5],5,11,7]);

  function halfAngles(angle,hard) {
    const a=5;
    const b=a*Math.tan(angle*Math.PI/180);
    const p=[[-b,-a],[-a,b],[-a,a],[b,a],[a,-b],[a,-a]];
    const o=[0,0];
    const marks=[dot(o,"ㅇ","U"),...p.map((point,i)=>dot(point,["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"][i],i===0||i===5?"U":"D","vertex"))];
    const paths=[body(p,"source"),line([p[0],p[3]],"axis","3 2"),line([p[1],p[4]],"axis","3 2"),line([p[2],p[5]],"axis","3 2")];
    const question=hard?"각 ㅇㄴㄷ, 각 ㅇㄱㅂ, 각 ㅇㅂㄱ의 크기를 모두 더하세요.":`각 ㅇㄴㄷ이 ${90+angle}°일 때, 각 ㅇㄱㅂ의 크기는 얼마입니까?`;
    return item(`그림은 점 ㅇ이 중심인 점대칭도형입니다. 선분 ㄱㅇ과 ㅁㅇ은 서로 수직이고 길이가 같습니다. ㄱㅂ은 가로이고 ㄴㄷ은 세로입니다. ${hard?"ㄷㅂ은 가로선과 45°를 이룹니다. ":""}${question}`,
      draw([-6,-6,6,6],paths,marks,false,hard?83:105),hard?"225°":`${90-angle}°`,[
        "ㄴ과 ㅁ은 서로 대응하므로 ㄱㅇ에 수직인 ㅁㅇ과 ㄴㅇ은 한 직선에 있습니다.",
        "ㄴㅇ이 가로 방향에서 위쪽으로 기운 각과 ㄱㅇ이 세로 방향에서 오른쪽으로 기운 각의 크기는 같습니다. 그 크기를 가라고 하면 각 ㅇㄴㄷ은 90° + 가, 각 ㅇㄱㅂ은 90° − 가입니다.",
        hard?"두 각을 더하면 180°입니다. 여기에 각 ㅇㅂㄱ의 45°를 더하면 225°입니다.":`두 각을 더하면 180°이므로 각 ㅇㄱㅂ은 180° − ${90+angle}° = ${90-angle}°입니다.`
      ]);
  }

  add("practice-100-original",halfAngles,[20,false],[27,true]);

  function joinedPerimeter(a,b,d,rhombus) {
    const sx=0.6*b,sy=0.8*b;
    const p=[[0,0],[a,0],[a+sx,-sy],[sx,-sy]];
    const o=[a-d,0];
    const shared=2*Math.min(a-d,d);
    const perimeter=4*(a+b)-2*shared;
    const marks=[dot(o,"ㅇ","U"),text([a/2+sx,-sy],`${a}cm`),text([sx/2,-sy/2],`${b}cm`,"L"),text([a-d/2,0],`${d}cm`,"D")];
    return item(`점 ㅇ을 중심으로 그림의 ${rhombus?"마름모":"평행사변형"}을 반 바퀴 돌립니다. 처음 도형과 옮긴 도형을 붙인 전체 도형의 둘레는 얼마입니까? ㅇ과 같은 변의 오른쪽 끝 사이의 거리는 ${d}cm입니다.`,
      draw([-1,-sy,a+sx+1,2],[body(p,"source")],marks),`${perimeter}cm`,[
        `대칭으로 옮기면 ㅇ에서 변의 왼쪽 끝까지 ${a-d}cm, 오른쪽 끝까지 ${d}cm인 길이가 서로 바뀝니다.`,
        `겹치는 변은 ㅇ 양옆에 짧은 쪽인 ${Math.min(a-d,d)}cm씩, 모두 ${shared}cm입니다.`,
        `두 도형의 둘레를 더한 ${4*(a+b)}cm에서 공통 부분을 두 번 빼면 ${4*(a+b)} − ${shared} × 2 = ${perimeter}cm입니다.`
      ]);
  }

  add("practice-102-original",joinedPerimeter,[20,13,4,false],[31,18,19,false]);
  add("practice-103-original",joinedPerimeter,[12,12,3,true],[23,23,15,true]);

  function tornRectangle(tilt,scale) {
    const o=[8,4];
    const boxes=[rect(1,2,6,6),rect(10,2,15,6)];
    const lineY=x=>4+tilt*(x-8);
    const pieces=boxes.map(p=>[ [p[0][0],lineY(p[0][0])],[p[1][0],lineY(p[1][0])],p[2],p[3] ]);
    const portions=[6-lineY(6),6-lineY(10)].map(n=>tidy(n*scale));
    const width=5*scale, height=sum(portions), ans=2*(width+height);
    const marks=[dot(o,"ㅇ","U"),text([3.5,6],"가","D"),text([15.15,5.85],"나","R"),
      text(mid(pieces[0][1],pieces[0][2]),`${portions[0]}cm`,"L"),text(mid(pieces[1][0],pieces[1][3]),`${portions[1]}cm`,"R"),text([12.5,6],`${width}cm`,"D")];
    const dotted=line([[0,lineY(0)],[16,lineY(16)]],"tear","3 2");
    return item("점 ㅇ을 중심으로 서로 점대칭인 두 직사각형 가와 나가 그려진 종이가 점선을 따라 찢어졌습니다. 찢어지기 전 직사각형 가의 둘레는 몇 cm입니까?",
      draw([0,1,16,7],[...pieces.map(p=>body(p,"visible","#f0f0f0")),dotted],marks),`${ans}cm`,[
        `두 직사각형은 합동이므로 가로 길이는 나와 같은 ${width}cm입니다.`,
        `가의 오른쪽 변에서 없어진 부분을 반 바퀴 돌리면 나의 왼쪽에 표시된 부분이 됩니다. 따라서 가의 세로 길이는 ${portions[0]} + ${portions[1]} = ${height}cm입니다.`,
        `둘레는 (${width} + ${height}) × 2 = ${ans}cm입니다.`
      ],draw([0,1,16,7],[...boxes.map(p=>({...body(p,"recovered"),dash:"3 2"})),...pieces.map(p=>body(p,"visible","#ededed")),dotted],marks));
  }

  add("practice-104-original",tornRectangle,[0,1],[.25,2]);

  function hexagon(s) {
    return Array.from({length:6},(_,i)=>[s*Math.cos(i*Math.PI/3),s*Math.sin(i*Math.PI/3)]);
  }

  function hexDifference(side,a,b) {
    const outer=hexagon(side);
    const vx=-a, hy=-b;
    const shadings=[intersection(outer,rect(-side-1,-side-1,vx,hy)),intersection(outer,rect(vx,hy,side+1,side+1))];
    const marks=[dot([0,0],"ㅇ","U"),text([vx/2,0],`${a}cm`,"D"),text([vx,hy/2],`${b}cm`,"L")];
    const setup=[...shadings.map(p=>body(p,"shaded","#ddd")),body(outer,"hexagon"),
      line([[vx,-side*Math.sqrt(3)/2],[vx,side*Math.sqrt(3)/2]],"cut"),
      line([[-side,0],[side,0]],"centerline","4 2")];
    return item(`한 변이 ${side}cm인 정육각형입니다. 대칭의 중심 ㅇ에서 왼쪽으로 ${a}cm 떨어진 세로선, 위로 ${b}cm 떨어진 가로선을 긋고 서로 마주 보는 두 부분을 그림처럼 칠했습니다. 색칠한 부분과 색칠하지 않은 부분의 넓이 차는 얼마입니까?`,
      draw([-side-1,-side-1,side+1,side+1],setup,marks),`${4*a*b}cm²`,[
        "세로선을 ㅇ을 지나는 자리까지 옮겨 생각하면 왼쪽과 오른쪽이 서로 선대칭입니다. 색칠한 부분과 색칠하지 않은 부분의 넓이가 같습니다.",
        `세로선을 왼쪽으로 ${a}cm 옮기면 두 세로선 사이에서 색이 서로 바뀝니다. 가로선 위아래에서 서로 짝이 되지 않는 부분은 가로 ${a}cm, 세로 ${2*b}cm인 직사각형 하나입니다.`,
        `그 넓이 ${2*a*b}cm²만큼 한쪽은 늘고 다른 쪽은 줄므로 두 넓이의 차는 ${4*a*b}cm²입니다.`
      ]);
  }

  add("practice-110-original",hexDifference,[8,1,2],[12,3,4]);

  function rotateHex(shift,swap) {
    const raw=Array.from({length:6},(_,i)=>[5*Math.sin(i*Math.PI/3),-5*Math.cos(i*Math.PI/3)]);
    const named=i=>(i+shift)%6;
    const point=i=>raw[named(i)];
    const mark=i=>hexLetters[named(i)];
    const pivot=point(4);
    const first=swap?[5,0]:[3,6];
    const second=swap?[6,2]:[6,5];
    const vertex=i=>i===6?[0,0]:point(i);
    const letter=i=>i===6?"ㅇ":mark(i);
    const source=[pivot,...first.map(vertex)], target=[pivot,...second.map(vertex)];
    const a=Math.atan2(source[1][1]-pivot[1],source[1][0]-pivot[0]);
    const b=Math.atan2(target[1][1]-pivot[1],target[1][0]-pivot[0]);
    const angle=tidy(degrees(b-a-Math.PI));
    const src=mark(4)+first.map(letter).join("");
    const dst=mark(4)+second.map(letter).join("");
    const labels=[...raw.map((p,i)=>dot(p,hexLetters[i],p[1]>0?"D":"U","vertex")),dot([0,0],"ㅇ")];
    return item(`정육각형과 그 중심 ㅇ입니다. 색칠한 삼각형 ${src}을 점 ${mark(4)}을 중심으로 먼저 점대칭 이동합니다. 이동한 뒤 다시 점 ${mark(4)}을 중심으로 시계 방향으로 몇 도 회전하면 삼각형 ${dst}과 겹칩니까?`,
      draw([-6,-6,6,6],[body(raw,"hexagon"),body(source,"source","#ccc"),{...body(target,"target"),dash:"4 2"}],labels),`시계방향 ${angle}°`,[
        "정육각형을 중심에서 꼭짓점까지 이으면 정삼각형 6개가 생깁니다. 각 정삼각형의 각은 60°입니다.",
        `회전의 중심에서 서로 대응하는 두 변을 비교합니다. 점대칭 이동 전의 두 변이 이루는 작은 각은 60°이며, 출발 삼각형을 반 바퀴 돌면 이어 시계 방향으로 ${angle}° 더 돌아야 두 변이 겹칩니다.`,
        "중심에서 나가는 다른 변도 같은 방향으로 옮겨지므로 두 삼각형 전체가 겹칩니다."
      ]);
  }

  add("practice-112-original",rotateHex,[1,false],[3,true]);

  function star(hard,given) {
    const a=[[-4,3],[0,-3.928203230275509],[4,3]];
    const o=[0,(3+3-3.928203230275509)/3];
    const b=reflect(a,o);
    const inside=intersection(a,b);
    const value=hard?given*2:given*2/3;
    const textInfo=hard?`그 삼각형에서 옮긴 도형과 겹치지 않는 부분의 넓이가 ${given}cm²입니다.`:
      `정삼각형의 넓이는 ${given}cm²입니다.`;
    return item(`정삼각형의 세 꼭짓점에서 거리가 같은 점 ㅇ을 대칭의 중심으로 정삼각형을 옮겼습니다. ${textInfo}두 삼각형이 겹치는 넓이는 얼마입니까?`,
      draw([-5,-5,5,6],[body(a,"source")],[dot(o,"ㅇ")]),`${value}cm²`,[
        "중심 ㅇ은 세 중선을 2:1로 나누는 점입니다. 두 삼각형의 대응하는 변은 서로 평행합니다.",
        "겹치지 않는 부분 중 원래 삼각형의 세 꼭짓점에 있는 작은 정삼각형은 높이가 처음 높이의 1/3입니다. 따라서 넓이는 각각 처음 넓이의 1/9입니다.",
        hard?`겹치지 않는 부분 세 곳이 원래 넓이의 1/3이므로, 겹치는 넓이는 그 두 배인 ${given} × 2 = ${value}cm²입니다.`:
          `겹치는 넓이는 전체의 1 − 3/9 = 2/3이므로 ${given} × 2/3 = ${value}cm²입니다.`
      ],draw([-5,-5,5,6],[body(inside,"overlap","#ccc"),body(a,"source"),{...body(b,"turned"),dash:"3 2"}],[dot(o,"ㅇ")]));
  }

  add("practice-115-original",star,[false,54],[true,33]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 황소 초등 5-2 점대칭: 그림으로 확인하는 자르기와 경우의 수.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const key = p => p.join(",");
  const sum = list => list.reduce((a,b)=>a+b,0);

  function row(problem,svg,answer,steps,visual) {
    return {
      prompt:`<div data-four-up-balanced><p>${problem}</p>${svg}</div>`,answer,
      solution:`<ol>${steps.map(text=>`<li>${text}</li>`).join("")}</ol>`,
      ...(visual?{answerVisual:visual,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction"}:{})
    };
  }

  function add(id,build,easy,hard) {
    pools[`5-2-u3-${id}`]={easy:[build(...easy)],hard:[build(...hard)]};
  }

  function fit(w,h,description,markup,meta="") {
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${description}" ${meta} style="display:block;width:min(100%,${w}px);height:auto;margin:3px auto">${markup}</svg>`;
  }

  function label(x,y,s,size=11) {
    return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="middle" fill="#222" stroke="#fff" stroke-width="1.6" paint-order="stroke">${s}</text>`;
  }

  const bounds=(w,h)=>[[0,0],[w,0],[w,h],[0,h],[0,0]];

  function grid(w,h,kind,details={}) {
    const sq=details.small?Math.min(15,72/w,61/h):Math.min(28,180/w,99/h);
    const pad=details.small?4:16;
    const width=Math.ceil(w*sq)+2*pad;
    const height=Math.ceil(h*sq)+2*pad;
    const map=([x,y])=>[pad + x*sq,pad + y*sq];
    const element=(tag,p,stroke,color,weight,dash="",role="")=>
      `<${tag} points="${p.map(q=>map(q).join(",")).join(" ")}" fill="${color}" stroke="${stroke}" stroke-width="${weight}" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:""} data-role="${role}" data-points="${p.map(key).join(";")}"/>`;
    const ln=(p,stroke,weight,dash,role)=>element("polyline",p,stroke,"none",weight,dash,role);
    const layers=[];
    if(kind==="dots") {
      for(let x=0;x<=w;x++) for(let y=0;y<=h;y++) {
        const [a,b]=map([x,y]);
        layers.push(`<circle cx="${a}" cy="${b}" r="${details.small?1:2}" fill="#333"/>`);
      }
    } else if(kind==="square"||kind==="diagonal") {
      for(let x=1;x<w;x++) layers.push(ln([[x,0],[x,h]],"#888",.7,"2 1","grid"));
      for(let y=1;y<h;y++) layers.push(ln([[0,y],[w,y]],"#888",.7,"2 1","grid"));
      if(kind==="diagonal") for(let x=0;x<w;x++) for(let y=0;y<h;y++) {
        const line=(x+y)%2?[[x+1,y],[x,y+1]]:[[x,y],[x+1,y+1]];
        layers.push(ln(line,"#777",.7,"2 1","diagonal"));
      }
    }
    if(details.pieces) {
      const plateAt=new Map();
      const colors=["#f4f4f4","#d8d8d8","#eee","#c2c2c2"];
      for(const [i,plate] of details.pieces.entries()) {
        for(const cell of plate) {
          const [x,y]=cell;
          plateAt.set(key(cell),i);
          layers.push(element("polygon",[[x,y],[x+1,y],[x+1,y+1],[x,y+1]],"#999",colors[i],.45,"",`piece-${i}`));
        }
      }
      for(const [[x,y],i] of [...plateAt.entries()].map(([p,index])=>[p.split(",").map(Number),index])) {
        if(x+1<w && plateAt.get(key([x+1,y]))!==i) layers.push(ln([[x+1,y],[x+1,y+1]],"#222",1.5,"","cut"));
        if(y+1<h && plateAt.get(key([x,y+1]))!==i) layers.push(ln([[x,y+1],[x+1,y+1]],"#222",1.5,"","cut"));
      }
    }
    for(const p of details.roads||[]) layers.push(ln(p,"#555",.9,"","road"));
    if(details.loop) layers.push(element("polygon",details.loop,"#222","#ddd",1.3,"","answer-shape"));
    if(details.cut) layers.push(ln(details.cut,"#222",1.6,"","cut"));
    if(details.required) layers.push(ln(details.required,"#222",2.7,"","required"));
    layers.push(ln(bounds(w,h),"#222",1.35,"","boundary"));
    for(const [p,text,side] of details.marks||[]) {
      const [x,y]=map(p);
      layers.push(`<circle cx="${x}" cy="${y}" r="2.4" fill="#222" data-point="${key(p)}"/>`);
      layers.push(label(x,y+(side==="D"?8:-8),text,10));
    }
    return fit(width,height,`가로 ${w}칸, 세로 ${h}칸 그림`,layers.join(""),`data-board="${w},${h}" data-board-kind="${kind}"`);
  }

  function gallery(images) {
    return `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 6px">${images.map(img=>`<div>${img}</div>`).join("")}</div>`;
  }

  function countQuads(w,h,roads,choices) {
    const rectangles=choices.filter(([a,b,c])=>Math.abs((a[0]-b[0])*(c[0]-b[0])+(a[1]-b[1])*(c[1]-b[1]))<1e-7).length;
    return row(`가로 ${w}cm, 세로 ${h}cm인 직사각형에 선을 그었습니다. 선만을 따라 그릴 수 있는 사각형 중 점대칭인 모양은 몇 가지입니까? 내부에 남는 선은 무시하고 돌리거나 뒤집어 겹치는 모양은 한 번만 셉니다.`,
      grid(w,h,"web",{roads}),`${choices.length}가지`,[
        "점대칭인 사각형은 두 대각선의 가운데 점이 같은 평행사변형입니다. 선이 만나는 점끼리 이어 만든 사각형의 대각선 가운데를 확인합니다.",
        `모양과 크기가 같은 것은 한 번만 세면 직사각형이 ${rectangles}가지, 나머지 평행사변형이 ${choices.length-rectangles}가지입니다.`
      ],gallery(choices.map(loop=>grid(w,h,"web",{roads,loop,small:true}))));
  }

  function triangleCuts(n,required,cuts) {
    const marks=[[[0,0],"ㄱ","U"],...(required?[[required,"ㅇ","D"]]:[])];
    return row(`정사각형을 크기가 같은 직각이등변삼각형 ${2*n*n}개로 나누었습니다. ㄱ에서 시작하여 점선을 따라 자릅니다. ${required?"반드시 점 ㅇ을 지나야 합니다. ":""}합동인 두 조각으로 자르는 방법은 몇 가지입니까? 자른 조각을 돌리거나 뒤집어서 같은 모양이면 한 가지로 셉니다.`,
      grid(n,n,"diagonal",{marks}),`${cuts.length}가지`,[
        `두 조각에 작은 삼각형이 ${n*n}개씩 들어가야 합니다. ㄱ에서 선을 이어 가며 다시 테두리에 닿는 위치를 찾습니다.`,
        `${required?"ㅇ을 지나고 ":""}삼각형의 개수가 같아진 선 중에서, 잘라낸 조각의 모양을 움직여 나머지 조각에 완전히 포갤 수 있는 것만 남깁니다.`,
        `같은 모양이 나오는 선을 한 번씩 표시하면 그림과 같이 ${cuts.length}가지입니다.`
      ],gallery(cuts.map(cut=>grid(n,n,"diagonal",{cut,small:true}))));
  }

  function pointCuts(w,h,bends,example,choices) {
    return row(`보기처럼 점판의 테두리 위 한 점에서 시작하여 점들을 잇는 선분으로 자릅니다. 안쪽 점에서 ${bends}번까지만 꺾을 수 있으며, 다시 테두리에 닿으면 자르기를 끝냅니다. 합동인 두 조각이 되는 방법 중 보기를 빼면 몇 가지입니까? 돌리거나 뒤집어 겹치는 조각 모양은 한 가지로 셉니다.`,
      grid(w,h,"dots",{cut:example}),`${choices.length}가지`,[
        `각 조각의 넓이는 전체의 절반인 ${w*h/2}모눈 칸이어야 합니다.`,
        "자르기 시작하는 점을 테두리에서 고르고 안쪽 점을 한 개씩 더 지나게 하면서, 같은 넓이가 되며 두 조각을 그대로 포갤 수 있는 선을 찾습니다.",
        `보기와 같은 조각 모양을 빼고 나면 정답 그림의 ${choices.length}가지입니다.`
      ],gallery(choices.map(cut=>grid(w,h,"dots",{cut,small:true}))));
  }

  function mandatoryBetween(positions) {
    if(!positions)return null;
    const [[x,y],[a,b]]=positions;
    return x===a?[[x,Math.max(y,b)],[x+1,Math.max(y,b)]]:[[Math.max(x,a),y],[Math.max(x,a),y+1]];
  }

  function gridTiling(n,pieces,requirement,witnesses,drawAll) {
    const required=mandatoryBetween(requirement);
    const all=drawAll?"가능한 서로 다른 자르기 방법을 모두 그려 보세요.":"서로 다른 자르기 방법은 몇 가지입니까?";
    return row(`한 변이 ${n}cm인 정사각형에 1cm 간격으로 점선을 그었습니다. ${required?"굵은 한 칸은 반드시 자르는 선에 포함해야 합니다. ":""}선에 따라 잘라 ${pieces}개의 합동인 조각을 만듭니다. ${all} 조각을 돌리거나 뒤집어서 같은 모양이면 한 가지로 셉니다.`,
      grid(n,n,"square",{required}),`${witnesses.length}가지`,[
        `한 조각에는 작은 정사각형이 ${n*n} ÷ ${pieces} = ${n*n/pieces}개씩 있어야 합니다.`,
        `그 수만큼 변으로 이어 붙인 모양을 만들어 같은 모양 ${pieces}개로 큰 정사각형을 빈틈없이 채울 수 있는지 확인합니다.`,
        `${required?"굵은 선 양쪽이 서로 다른 조각이어야 합니다. ":""}같은 모양의 조각을 한 번만 세면 정답 그림의 ${witnesses.length}가지입니다.`
      ],gallery(witnesses.map(variant=>grid(n,n,"square",{pieces:variant,small:true}))));
  }

  function arrow([x,y],[dx,dy],scale=7) {
    const [u,v]=[x-dx*scale,y-dy*scale], [a,b]=[x+dx*scale,y+dy*scale];
    return `<path d="M${u},${v}L${a},${b}l${-dx*3-dy*2},${-dy*3+dx*2}M${a},${b}l${-dx*3+dy*2},${-dy*3-dx*2}" fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round"/>`;
  }

  function arrowPlacements(cells,moves,counts) {
    const w=24*(Math.max(...cells.map(p=>p[0]))+1)+18;
    const yMin=Math.min(...cells.map(p=>p[1]));
    const height=24*(Math.max(...cells.map(p=>p[1]))-yMin+1)+51;
    const markers=moves.map((m,i)=>arrow([17+i*21,height-13],m,5)).join("");
    const tiles=cells.map(([x,y])=>`<rect x="${9+x*24}" y="${8+(y-yMin)*24}" width="24" height="24" fill="#fff" stroke="#555" stroke-width=".9" data-cell="${x},${y}"/>`).join("");
    const diagram=fit(Math.max(w,25*moves.length),height,"화살표를 넣는 정사각형 배열과 사용할 화살표",tiles+markers,`data-moves="${moves.map(key).join(";")}"`);
    const positionPairs=cells.length/2, directionPairs=moves.length/2;
    const detail=counts.map((x,i)=>{
      const options=i===0?positionPairs:i===1?positionPairs*(positionPairs-1)/2:positionPairs;
      const headings=Array.from({length:i+1},(_,j)=>(directionPairs-j)*2);
      return `${i+1}쌍을 채울 때 ${options} × ${headings.join(" × ")} = ${x}가지`;
    }).join(", ");
    return row(`정사각형 ${cells.length}개를 붙인 그림에 아래 화살표를 넣습니다. 한 칸에 화살표를 하나씩만 넣고, 같은 화살표를 두 번 쓸 수 없습니다. 적어도 한 칸을 채워 점대칭이 되게 하는 서로 다른 방법은 몇 가지입니까? 돌리거나 뒤집어 같은 모양은 한 가지로 셉니다.`,
      diagram,`${sum(counts)}가지`,[
        `마주 보는 칸이 ${positionPairs}쌍입니다. 점대칭인 배치에서는 한쪽을 채울 때 반대쪽 칸에 방향이 반대인 화살표를 넣어야 합니다.`,
        "그림의 바깥 모양을 그대로 두는 움직임은 반 바퀴 돌리기뿐입니다. 그 움직임을 해도 이미 같은 배치가 되므로 경우의 수를 더 줄이지 않습니다.",
        `${detail}입니다. 모두 더하면 ${sum(counts)}가지입니다.`
      ]);
  }

  function shadePanel(size,triangles,colored=[],small=false) {
    const step=small?12:20;
    const width=4+size*2*step;
    const d=triangles.map((p,i)=>`<polygon points="${p.map(([x,y])=>[2+x*step,2+y*step].join(",")).join(" ")}" fill="${colored.includes(i)?"#888":"#fff"}" stroke="#333" stroke-width=".85" data-triangle="${p.map(key).join(";")}"/>`).join("");
    return fit(width,width,"합동인 직각이등변삼각형으로 나눈 정사각형",d,`data-color-tiles="${triangles.length}"`);
  }

  function symmetricShade(size,connected,count,triangles,answers,raw) {
    return row(`그림의 합동인 삼각형 ${triangles.length}개 중 ${count}개를 칠해 선대칭이면서 점대칭이 되게 합니다. 큰 정사각형의 중심과 대칭축 하나를 사용합니다. ${connected?"색칠한 삼각형은 변끼리 한 덩어리로 이어져야 합니다. ":""}돌리거나 뒤집어 같은 것은 한 가지로 셀 때, 몇 가지입니까?`,
      shadePanel(size,triangles),`${answers.length}가지`,[
        `정사각형의 중심을 기준으로 서로 마주 보는 삼각형 ${triangles.length/2}쌍 중에서 ${count/2}쌍을 고릅니다.`,
        "가로선, 세로선, 두 대각선 중 한 선을 따라 접었을 때 색칠한 삼각형이 서로 포개지는 것만 남깁니다.",
        `${connected?`위 조건을 만족하는 ${raw}개의 배치 중에서, 색칠한 삼각형끼리 변을 따라 이어지는 것만 확인합니다. `:""}돌리거나 뒤집어서 같은 것을 하나로 세면 ${answers.length}가지입니다. ${gallery(answers.map(chosen=>shadePanel(size,triangles,chosen,true)))}`
      ]);
  }

  function triangularTiles(cells,chosen=[]) {
    const pts=cells.flat();
    const step=24;
    const raw=([x,y])=>[step*(x+y/2),step*y*Math.sqrt(3)/2];
    const projected=pts.map(raw);
    const [x0,y0]=[0,1].map(i=>Math.min(...projected.map(p=>p[i])));
    const at=(p)=>[raw(p)[0]-x0+7,raw(p)[1]-y0+7];
    const width=Math.ceil(Math.max(...projected.map(p=>p[0]))-x0)+14;
    const height=Math.ceil(Math.max(...projected.map(p=>p[1]))-y0)+14;
    const selected=chosen.map(key).join(";");
    return fit(width,height,"정삼각형을 변끼리 이어 붙인 모양",cells.map(p=>
      `<polygon points="${p.map(q=>at(q).join(",")).join(" ")}" fill="${selected&&p.map(key).join(";")===selected?"#aaa":"#fff"}" stroke="#444" stroke-width="1" data-triangle="${p.map(key).join(";")}"/>`
    ).join(""));
  }

  function initialTriangle([x,y,kind]) {
    const parts=[[x,y],[x+1,y],[x,y+1],[x+1,y+1]];
    return (kind?[parts[1],parts[2],parts[3]]:parts.slice(0,3)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  }

  function moveTile(source,choices) {
    return row(`정삼각형 ${source.length}개를 그림처럼 붙였습니다. 정삼각형 하나를 떼어 원래 있던 칸이 아닌 곳에 변끼리 이어 붙여 점대칭도형을 만듭니다. 모든 삼각형은 변을 따라 한 덩어리로 이어져야 합니다. 돌리거나 뒤집어 같은 모양을 한 가지로 셀 때 몇 가지입니까?`,
      triangularTiles(source.map(initialTriangle)),`${choices.length}가지`,[
        "삼각형을 하나씩 떼어 보고, 남은 도형의 바깥 변마다 새로 이어 붙일 수 있는 자리를 확인합니다.",
        "완성된 그림에서 모든 삼각형이 변으로 이어지고, 한가운데를 기준으로 반 바퀴 돌려도 그대로 겹치는 모양만 고릅니다.",
        `같은 모양을 한 번만 세면 다음 ${choices.length}가지입니다. 옮겨 붙인 삼각형을 회색으로 표시했습니다. ${gallery(choices.map(([,next,tiles])=>triangularTiles(tiles,next)))}`
      ]);
  }

  const digitSegments=["abcdef","h","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abfgcd"];
  function digitCards(count) {
    const strokes={a:[[1,1],[9,1]],b:[[9,1],[9,7]],c:[[9,7],[9,13]],d:[[1,13],[9,13]],
      e:[[1,7],[1,13]],f:[[1,1],[1,7]],g:[[1,7],[9,7]],h:[[5,1],[5,13]]};
    const cards=digitSegments.map((segments,i)=>{
      const x=12+i*18;
      const paths=[...segments].map(s=>{
        const [[a,b],[c,d]]=strokes[s];
        return `<path d="M${x+a} ${8+b}L${x+c} ${8+d}" stroke="#222" stroke-width="1.3" fill="none" stroke-linecap="square"/>`;
      }).join("");
      return `<g data-digit="${i}" data-segments="${segments}"><rect x="${x-2}" y="6" width="14" height="18" fill="#fff" stroke="#666" stroke-width=".75"/>${paths}</g>`;
    }).join("");
    const start=103-11*count;
    const blank=Array.from({length:count},(_,i)=>
      `<path d="M${start+i*22} 30h22v36h-22z M${start+i*22} 48h22" fill="none" stroke="#555" stroke-width=".8"/>`).join("");
    return fit(206,80,"0부터 9까지의 수 카드와 위아래 점대칭 배열의 빈칸",cards+blank+`<circle cx="103" cy="48" r="2.4" fill="#222"/>`+label(103,75,"ㅇ"),
      `data-card-count="${count}"`);
  }

  function digitCount(count,limit) {
    const answer=limit?1800:210;
    return row(`0부터 9까지의 카드 중 서로 다른 ${count}장을 골라 빈칸의 아랫줄에 놓습니다. 점 ㅇ을 중심으로 각 카드를 반 바퀴 돌려 윗줄을 완성합니다. ${limit?"위·아래 두 줄 모두 맨 왼쪽 칸에는 0이 올 수 없습니다. ":""}윗줄에서도 모든 카드가 숫자로 읽히는 경우는 몇 가지입니까?`,
      digitCards(count),`${answer}가지`,[
        "반 바퀴 돌려도 숫자로 읽히는 카드는 0, 1, 2, 5, 6, 8, 9입니다. 이 중 6과 9는 서로 바뀌고 나머지는 그대로입니다.",
        limit?"아랫줄의 맨 왼쪽과 맨 오른쪽은 각각 아랫줄과 윗줄의 맨 왼쪽이 되는 자리입니다. 양끝에는 0을 쓸 수 없으므로 6 × 5가지입니다. 가운데 세 자리에는 나머지 다섯 장에서 3장을 골라 놓아 5 × 4 × 3가지입니다.":
          "아랫줄의 세 자리에는 각각 7장, 6장, 5장 중 하나를 고릅니다.",
        limit?"6 × 5 × 5 × 4 × 3 = 1800가지입니다.":"7 × 6 × 5 = 210가지입니다."
      ]);
  }

  add("practice-111-clarified-similar", countQuads,
    [
      6,
      4,
      [[[0,0],[6,0]],[[6,0],[6,4]],[[6,4],[0,4]],[[0,4],[0,0]],[[3,0],[3,4]],[[0,2],[6,2]],[[0,0],[6,4]]],
      [[[0.0,0.0],[0.0,2.0],[3.0,2.0],[3.0,0.0]],[[0.0,0.0],[0.0,4.0],[3.0,4.0],[3.0,0.0]],[[0.0,0.0],[0.0,2.0],[6.0,2.0],[6.0,0.0]],[[0.0,0.0],[0.0,4.0],[6.0,4.0],[6.0,0.0]]]
    ],
    [
      8,
      6,
      [[[0,0],[8,0]],[[8,0],[8,6]],[[8,6],[0,6]],[[0,6],[0,0]],[[4,0],[4,6]],[[0,3],[8,3]],[[0,0],[8,6]],[[0,6],[8,0]],[[0,3],[4,0]],[[4,6],[8,3]]],
      [[[0.0,0.0],[0.0,3.0],[4.0,3.0],[4.0,0.0]],[[0.0,0.0],[0.0,6.0],[4.0,6.0],[4.0,0.0]],[[0.0,3.0],[0.0,6.0],[4.0,3.0],[4.0,0.0]],[[0.0,0.0],[0.0,3.0],[8.0,3.0],[8.0,0.0]],[[0.0,3.0],[4.0,0.0],[8.0,0.0],[4.0,3.0]],[[0.0,0.0],[0.0,6.0],[8.0,6.0],[8.0,0.0]]]
    ]);

  add("e8-mission-4-original", triangleCuts,
    [
      2,
      null,
      [[[0,0],[1,1],[2,2]]]
    ],
    [
      4,
      [1,2],
      [[[0,0],[1,1],[1,2],[1,3],[2,2],[3,1],[3,2],[3,3],[4,4]],[[0,0],[1,1],[1,2],[1,3],[2,3],[2,2],[2,1],[3,1],[3,2],[3,3],[4,4]],[[0,0],[1,1],[1,2],[2,2],[3,2],[3,3],[4,4]]]
    ]);

  add("e8-mission-3-original", pointCuts,
    [
      4,
      2,
      1,
      [[2,0],[2,2]],
      [[[0,0],[4,2]],[[1,0],[3,2]],[[4,1],[0,1]]]
    ],
    [
      3,
      2,
      2,
      [[0,0],[3,2]],
      [[[0,0],[1,1],[2,1],[3,2]],[[0,0],[2,1],[1,1],[3,2]],[[1,0],[2,2]],[[1,0],[1,1],[2,1],[2,2]],[[1,0],[2,1],[1,1],[2,2]],[[3,1],[0,1]]]
    ]);

  add("e8-example-8-2-original", gridTiling,
    [
      2,
      2,
      null,
      [[[[0,0],[0,1]],[[1,0],[1,1]]]],
      false
    ],
    [
      4,
      2,
      [[0,1],[0,2]],
      [[[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]],[[0,2],[0,3],[1,2],[1,3],[2,2],[2,3],[3,2],[3,3]]],[[[0,0],[0,1],[1,0],[1,1],[1,2],[2,0],[3,0],[3,1]],[[0,2],[0,3],[1,3],[2,1],[2,2],[2,3],[3,2],[3,3]]]],
      false
    ]);

  add("practice-106-original", gridTiling,
    [
      4,
      2,
      [[0,0],[1,0]],
      [[[[0,0],[0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[2,3]],[[1,0],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,2],[1,3],[2,2],[2,3]],[[1,0],[1,1],[2,0],[2,1],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,1],[1,3],[2,1],[2,3]],[[1,0],[1,2],[2,0],[2,2],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,3],[2,1],[2,2],[2,3]],[[1,0],[1,1],[1,2],[2,0],[3,0],[3,1],[3,2],[3,3]]]],
      true
    ],
    [
      4,
      2,
      [[1,1],[1,2]],
      [[[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]],[[0,2],[0,3],[1,2],[1,3],[2,2],[2,3],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,0],[1,1],[2,0],[2,1],[3,0]],[[0,3],[1,2],[1,3],[2,2],[2,3],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,3],[2,1]],[[1,2],[2,0],[2,2],[2,3],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[2,0],[2,1]],[[1,2],[1,3],[2,2],[2,3],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,2],[2,0],[2,2]],[[1,1],[1,3],[2,1],[2,3],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,0],[1,2],[2,0],[2,2],[3,0]],[[0,3],[1,1],[1,3],[2,1],[2,3],[3,1],[3,2],[3,3]]]],
      true
    ]);

  add("practice-107-original", gridTiling,
    [
      4,
      4,
      [[0,0],[1,0]],
      [[[[0,0],[0,1],[0,2],[0,3]],[[1,0],[1,1],[1,2],[1,3]],[[2,0],[2,1],[2,2],[2,3]],[[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,2]],[[0,3],[1,3],[2,2],[2,3]],[[1,0],[1,1],[2,0],[3,0]],[[2,1],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,1]],[[0,3],[1,2],[1,3],[2,3]],[[1,0],[2,0],[2,1],[3,0]],[[2,2],[3,1],[3,2],[3,3]]]],
      true
    ],
    [
      4,
      4,
      [[1,1],[1,2]],
      [[[[0,0],[1,0],[2,0],[3,0]],[[0,1],[1,1],[2,1],[3,1]],[[0,2],[1,2],[2,2],[3,2]],[[0,3],[1,3],[2,3],[3,3]]],[[[0,0],[0,1],[0,2],[1,2]],[[0,3],[1,3],[2,2],[2,3]],[[1,0],[1,1],[2,0],[3,0]],[[2,1],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,1]],[[0,3],[1,2],[1,3],[2,3]],[[1,0],[2,0],[2,1],[3,0]],[[2,2],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[1,0],[1,1]],[[0,2],[0,3],[1,2],[1,3]],[[2,0],[2,1],[3,0],[3,1]],[[2,2],[2,3],[3,2],[3,3]]]],
      true
    ]);

  add("practice-116-original", arrowPlacements,
    [
      [[0,0],[1,0],[1,1],[2,1]],
      [[1,1],[-1,-1],[-1,1],[1,-1]],
      [8,8]
    ],
    [
      [[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[5,0]],
      [[1,1],[-1,-1],[-1,1],[1,-1],[1,0],[-1,0]],
      [24,144,192]
    ]);

  add("practice-113-original", symmetricShade,
    [
      2,
      false,
      4,
      [[[0,0],[2,0],[2,2]],[[0,0],[0,2],[2,2]],[[0,2],[0,4],[2,2]],[[0,4],[2,2],[2,4]],[[2,0],[2,2],[4,0]],[[2,2],[4,0],[4,2]],[[2,2],[4,2],[4,4]],[[2,2],[2,4],[4,4]]],
      [[0,1,6,7],[0,3,4,7]],
      4
    ],
    [
      2,
      true,
      8,
      [[[0,0],[1,1],[2,0]],[[1,1],[2,0],[2,2]],[[0,2],[1,1],[2,2]],[[0,0],[0,2],[1,1]],[[0,2],[1,3],[2,2]],[[1,3],[2,2],[2,4]],[[0,4],[1,3],[2,4]],[[0,2],[0,4],[1,3]],[[2,0],[3,1],[4,0]],[[3,1],[4,0],[4,2]],[[2,2],[3,1],[4,2]],[[2,0],[2,2],[3,1]],[[2,2],[3,3],[4,2]],[[3,3],[4,2],[4,4]],[[2,4],[3,3],[4,4]],[[2,2],[2,4],[3,3]]],
      [[1,2,4,5,10,11,12,15]],
      10
    ]);

  add("practice-114-original", moveTile,
    [
      [[0,0,0],[0,0,1],[1,0,0],[0,1,0]],
      [[[[1,0],[1,1],[2,0]],[[0,0],[1,-1],[1,0]],[[[0,0],[0,1],[1,0]],[[0,0],[1,-1],[1,0]],[[0,1],[0,2],[1,1]],[[0,1],[1,0],[1,1]]]]]
    ],
    [
      [[0,0,1],[1,0,0],[1,0,1],[2,0,0],[1,1,0],[0,1,0]],
      [[[[2,0],[2,1],[3,0]],[[0,2],[1,1],[1,2]],[[[0,1],[0,2],[1,1]],[[0,1],[1,0],[1,1]],[[0,2],[1,1],[1,2]],[[1,0],[1,1],[2,0]],[[1,1],[1,2],[2,1]],[[1,1],[2,0],[2,1]]]],[[[0,1],[0,2],[1,1]],[[1,0],[2,-1],[2,0]],[[[0,1],[1,0],[1,1]],[[1,0],[1,1],[2,0]],[[1,0],[2,-1],[2,0]],[[1,1],[1,2],[2,1]],[[1,1],[2,0],[2,1]],[[2,0],[2,1],[3,0]]]],[[[1,1],[1,2],[2,1]],[[2,0],[3,-1],[3,0]],[[[0,1],[0,2],[1,1]],[[0,1],[1,0],[1,1]],[[1,0],[1,1],[2,0]],[[1,1],[2,0],[2,1]],[[2,0],[2,1],[3,0]],[[2,0],[3,-1],[3,0]]]]]
    ]);

  add("practice-117-original", digitCount,
    [
      3,
      false
    ],
    [
      5,
      true
    ]);
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-02 원장님 결정("다 만들어"): 난이도를 바꿔도 같은 문제가 나오던 유형에 쉬움·어려움 문항 묶음을 둔다.
// - 보통(난이도 0)은 지금 문항(원문 pool 0과 비슷한 문항 pool 1·2) 그대로 — 이 파일은 손대지 않는다.
// - 쉬움(-1)·어려움(1)을 고르면 그 유형의 쉬움·어려움 묶음(고정 유형은 분류표 수량)에서 낸다. 묶음이 없는 유형은 지금처럼.
// - 데이터: source-difficulty-<묶음>.js가 window.HSE_DIFFICULTY_POOLS[유형 id] = { easy: [...], hard: [...] }로 넣는다.
//   문항: { prompt, answer, solution, answerVisual? } (원문 문항과 같은 HTML 틀).
// - 실력 복사 유형(copyOfTypeId)은 심화 유형의 묶음을 함께 쓴다.
(function (root) {
  "use strict";
  const generators = root.HSE_GENERATORS;
  if (!generators || typeof generators.generate !== "function") return;
  const POOLS = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  // 쉬움·어려움 그림에서 글자가 서로 겹쳐(자동 검사 poollint) 쓰지 않는 유형 — 그림을 새로 그린 뒤 이 목록에서 뺀다.
  // 4-1s-u2-t16·t20(각도 라벨 35°↔25°·150°↔140°), 6-1s-u6-t18(치수 글자), 6-1s-u6-t34, 6-1-u2-e2-mission-3(길이↔꼭짓점 글자).
  const SKIP = new Set(["4-1s-u2-t16", "4-1s-u2-t20", "6-1s-u6-t18", "6-1s-u6-t34", "6-1-u2-e2-mission-3"]);

  const hash = text => { let h = 2166136261; for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const valid = item => item && typeof item.prompt === "string" && item.prompt.trim() && item.answer !== undefined && item.answer !== null && String(item.answer).trim() && typeof item.solution === "string";

  function poolFor(type, difficulty) {
    // 실력 복사 유형은 심화 유형과 같은 문제를 내야 하므로 복사한 심화 유형이 제외되면 함께 제외한다.
    if (!type || !Number(difficulty) || SKIP.has(type.id) || (type.copyOfTypeId && SKIP.has(type.copyOfTypeId))) return null;
    const entry = POOLS[type.id] || (type.copyOfTypeId ? POOLS[type.copyOfTypeId] : null);
    if (!entry) return null;
    const items = entry[Number(difficulty) < 0 ? "easy" : "hard"];
    if (!Array.isArray(items) || !items.length || !items.every(valid)) return null;
    // 고정 문항 유형은 앱이 문항 수를 분류표(verifiedVariantCount)와 맞춰 보므로 수가 같을 때만 쓴다.
    if (type.generationMode === "fixed-verified-pool" && items.length !== Number(type.verifiedVariantCount)) return null;
    return items;
  }

  const previousGenerate = generators.generate.bind(generators);
  generators.generate = function (type, rank, difficulty, seed, variant) {
    const items = poolFor(type, difficulty);
    if (!items) return previousGenerate(type, rank, difficulty, seed, variant);
    const fixed = type.generationMode === "fixed-verified-pool";
    const index = fixed ? Number(variant) : hash(`${(!POOLS[type.id] && type.copyOfTypeId) || type.id}|${seed}|${variant}`) % items.length; // 복사 유형이 심화 묶음을 쓰면 심화와 같은 id로 골라 같은 문항을 낸다
    if (!Number.isInteger(index) || index < 0 || index >= items.length) return null;
    const base = previousGenerate(type, rank, 0, seed, fixed ? 0 : variant);
    if (!base || typeof base !== "object") return base;
    const item = items[index];
    const level = Number(difficulty) < 0 ? "easy" : "hard";
    const next = {
      ...base,
      prompt: item.prompt,
      answer: String(item.answer),
      solution: item.solution,
      answerVisual: item.answerVisual || "",
      difficultyPool: level,
      sourceExact: false
    };
    if (fixed) {
      next.verifiedPoolIndex = index;
      next.verifiedVariantCount = Number(type.verifiedVariantCount);
      if (base.verifiedVariantId) next.verifiedVariantId = `${type.sourceItemId || base.sourceItemId}:v${index}`;
      if (next.verifiedVariantCount === 1) {
        next.variantProvenance = "synthetic-verified-difficulty";
        next.answerVerification = "independent-variant-verification";
        next.answerVisualStatus = item.answerVisual ? item.answerVisualStatus || "verified-reconstruction" : "not-required";
        delete next.answerModel;
        delete next.answerAssumption;
      }
    }
    if (typeof base.structuralFingerprint === "string") next.structuralFingerprint = `${base.structuralFingerprint}|${level}|${index}`;
    return next;
  };
  root.HSE_DIFFICULTY_POOL_API = { poolFor };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-01 원장님 제안: 비슷한 문항(원문이 아닌 문항)은 그림의 기준을 바꿔(돌리기·뒤집기) 문항을 다양하게 한다.
// - 원문 문항(고정 3문항의 첫 문항, sourceExact)은 그대로 둔다.
// - 그림 전체를 돌리거나 뒤집되, 글자는 언제나 똑바로(글자 자리만 따라 움직이고 글자 모양은 돌리지 않음).
// - 문제·풀이 글에 방향 말이 있으면 그 방향을 바꾸는 변형은 쓰지 않는다:
//   왼쪽·오른쪽 → 좌우가 바뀌는 변형 금지, 위쪽·아래쪽·윗변·아랫변 → 위아래가 바뀌는 변형 금지,
//   가로·세로·수평 → 90° 돌리기 금지, 시계 방향 → 뒤집기 금지.
// - 같은 문항의 답 그림(같은 viewBox의 그림)에도 같은 변형을 해 문제와 풀이가 어긋나지 않게 한다.
// 범위(2026-12-01 넓힘): 평면도형 단원 — 4-1 각도, 4-2 삼각형·사각형·다각형, 5-1 다각형의 둘레와 넓이, 5-2 합동과 대칭, 6-2 원의 넓이(심화·실력).
// 넣지 않는 단원: 평면도형의 이동(뒤집기·돌리기가 문제 내용), 입체(겨냥도 보는 방향 규칙), 그래프·수직선·표.
(function (root) {
  "use strict";
  const generators = root.HSE_GENERATORS;
  if (!generators || typeof generators.generate !== "function" || typeof root.DOMParser !== "function") return;

  const SCOPE = /^(4-1s?-u2|4-2s?-u[246]|5-1s?-u6|5-2s?-u3|6-2-u5)-/;
  // 시계·방위처럼 방향 자체가 뜻인 문제는 그림을 바꾸지 않는다.
  const NEVER = /(시계|시각|시침|분침|동쪽|서쪽|남쪽|북쪽|동서남북|방위)/;
  // "오른쪽 그림", "아래 그림과 같이"처럼 그림이 놓인 자리를 가리키는 말은 방향 말로 보지 않는다.
  const PLACEMENT = /(오른쪽|왼쪽|아래|위)(의|과|와|에\s*있는)?\s*(그림|표|도형|모양)|(오른쪽|왼쪽|아래|위)(과|와)\s*같이/g;
  const WORDS = {
    leftRight: /(왼쪽|오른쪽)/,
    upDown: /(위쪽|아래쪽|윗변|아랫변|위로|아래로)/,
    axes: /(가로|세로|수평)/,
    clock: /시계/
  };
  // [이름, 선형 부분(a,b,c,d), 좌우 바뀜, 위아래 바뀜, 90° 돌림, 뒤집힘]
  const TRANSFORMS = [
    { name: "flipH", m: [-1, 0, 0, 1], leftRight: true, upDown: false, quarter: false, mirror: true },
    { name: "flipV", m: [1, 0, 0, -1], leftRight: false, upDown: true, quarter: false, mirror: true },
    { name: "rot180", m: [-1, 0, 0, -1], leftRight: true, upDown: true, quarter: false, mirror: false },
    { name: "rot90", m: [0, 1, -1, 0], leftRight: true, upDown: true, quarter: true, mirror: false },
    { name: "rot270", m: [0, -1, 1, 0], leftRight: true, upDown: true, quarter: true, mirror: false }
  ];

  const plain = html => String(html || "").replace(/<[^>]+>/g, " ");
  const hash = text => { let h = 2166136261; for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  function allowedTransforms(raw) {
    if (NEVER.test(raw)) return [];
    const turning = /(왼쪽|오른쪽|시계|반시계)\s*(방향)?(으로|쪽으로)?\s*(돌|회전)/.test(String(raw));
    const text = String(raw).replace(PLACEMENT, " ");
    return TRANSFORMS.filter(t =>
      !(WORDS.leftRight.test(text) && t.leftRight)
      && !(WORDS.upDown.test(text) && t.upDown)
      && !(WORDS.axes.test(text) && t.quarter)
      && !(WORDS.clock.test(text) && t.mirror)
      // "왼쪽으로 돌려"처럼 돌리는 방향이 문제 글에 있으면 뒤집기(좌우·상하)는 쓰지 않는다 — 그림 속 돌림 방향이 반대로 보인다.
      && !(turning && t.mirror));
  }

  function parseViewBox(svg) {
    const parts = String(svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
    return parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0 ? parts : null;
  }

  // 원래 viewBox(x0,y0,w,h)를 변형한 그림이 들어갈 새 viewBox와 전체 행렬
  function placement(transform, [x0, y0, w, h]) {
    switch (transform.name) {
      case "flipH": return { box: [x0, y0, w, h], e: 2 * x0 + w, f: 0 };
      case "flipV": return { box: [x0, y0, w, h], e: 0, f: 2 * y0 + h };
      case "rot180": return { box: [x0, y0, w, h], e: 2 * x0 + w, f: 2 * y0 + h };
      case "rot90": return { box: [x0, y0, h, w], e: x0 + y0 + h, f: y0 - x0 };
      case "rot270": return { box: [x0, y0, h, w], e: x0 - y0, f: y0 + x0 + w };
      default: return null;
    }
  }

  const fmt = n => Number(n.toFixed(3)).toString();

  // 글자 자리(x,y)는 그림과 함께 움직이고, 글자 모양은 그 자리를 중심으로 되돌려 똑바로 둔다.
  function uprightText(text, transform) {
    const x = Number(text.getAttribute("x") || 0), y = Number(text.getAttribute("y") || 0);
    const [a, b, c, d] = transform.m;
    const det = a * d - b * c;
    const inv = [d / det, -b / det, -c / det, a / det];
    const before = text.getAttribute("transform") || "";
    text.setAttribute("transform", `translate(${fmt(x)} ${fmt(y)}) matrix(${inv.map(fmt).join(" ")} 0 0) translate(${fmt(-x)} ${fmt(-y)})${before ? " " + before : ""}`);
    // 좌우가 바뀌면 글자를 붙이는 쪽도 바꾼다(꼭짓점 바깥에 놓인 이름표가 도형 안으로 들어가지 않게).
    const anchor = text.getAttribute("text-anchor");
    if (transform.quarter && (anchor === "start" || anchor === "end")) text.setAttribute("text-anchor", "middle");
    else if (transform.leftRight && anchor === "start") text.setAttribute("text-anchor", "end");
    else if (transform.leftRight && anchor === "end") text.setAttribute("text-anchor", "start");
  }

  function transformSvg(svg, transform) {
    if (svg.querySelector("image, foreignObject")) return false;
    const box = parseViewBox(svg);
    if (!box) return false;
    const [a, b, c, d] = transform.m;
    if (!transform.quarter) {
      // 뒤집기·180° 돌리기: 그림 구조는 그대로 두고 그림 전체에 표시 변형만 건다(viewBox·좌표·자식 순서 유지).
      const style = (svg.getAttribute("style") || "").replace(/;?\s*$/, "");
      svg.setAttribute("style", `${style ? style + ";" : ""}transform:scale(${a},${d});transform-origin:50% 50%`);
      svg.querySelectorAll("text").forEach(text => { if (!text.parentElement.closest("text")) uprightText(text, transform); });
      svg.setAttribute("data-figure-variety", transform.name);
      return true;
    }
    // 90° 돌리기는 가로세로가 거의 같은 그림에만(가로로 긴 그림을 세우면 A4에서 그림이 작아지고 쪽이 넘친다).
    const [, , w, h] = box;
    if (Math.abs(w - h) / Math.max(w, h) > 0.08) return false;
    const place = placement(transform, box);
    const doc = svg.ownerDocument;
    const group = doc.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("transform", `matrix(${[a, b, c, d, place.e, place.f].map(fmt).join(" ")})`);
    group.setAttribute("data-figure-variety", transform.name);
    const keep = new Set(["defs", "style", "title", "desc"]);
    for (const child of [...svg.childNodes]) {
      if (child.nodeType === 1 && keep.has(child.localName)) continue;
      group.appendChild(child);
    }
    svg.appendChild(group);
    group.querySelectorAll("text").forEach(text => { if (!text.parentElement.closest("text")) uprightText(text, transform); });
    svg.setAttribute("viewBox", place.box.map(fmt).join(" "));
    svg.setAttribute("data-figure-variety", transform.name);
    return true;
  }

  // 문제 글의 그림(<svg>…</svg>) 부분만 바꾸고 나머지 HTML은 글자 하나 바꾸지 않는다.
  function topLevelSvgRanges(html) {
    const ranges = [];
    const token = /<svg\b|<\/svg\s*>/gi;
    let depth = 0, start = -1, match;
    while ((match = token.exec(html))) {
      if (match[0][1] !== "/") { if (depth === 0) start = match.index; depth += 1; }
      else if (depth > 0) { depth -= 1; if (depth === 0 && start >= 0) { ranges.push([start, match.index + match[0].length]); start = -1; } }
    }
    return ranges;
  }

  function applyToMarkup(markup, transform, onlyViewBoxes) {
    const html = String(markup || "");
    if (!html.includes("<svg")) return { html, boxes: [] };
    const boxes = [];
    let out = "", last = 0;
    for (const [from, to] of topLevelSvgRanges(html)) {
      const piece = html.slice(from, to);
      const doc = new root.DOMParser().parseFromString(`<body>${piece}</body>`, "text/html");
      const svg = doc.body.firstElementChild;
      let replaced = piece;
      if (svg && svg.localName === "svg") {
        const viewBox = svg.getAttribute("viewBox");
        if ((!onlyViewBoxes || onlyViewBoxes.includes(viewBox)) && transformSvg(svg, transform)) { boxes.push(viewBox); replaced = svg.outerHTML; }
      }
      out += html.slice(last, from) + replaced;
      last = to;
    }
    out += html.slice(last);
    return { html: boxes.length ? out : html, boxes };
  }

  // 변형한 그림을 실제 한 단 너비(A4 한 단 330px, PC 한 단 470px)로 그려 보아 글자가 그림 밖으로 나가거나
  // 서로 조금이라도 겹치면 그 변형은 쓰지 않는다.
  function textProblems(markup) {
    const body = root.document && root.document.body;
    if (!body) return 0;
    let count = 0;
    for (const width of [330, 470]) {
      const probe = root.document.createElement("div");
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText = `position:absolute;left:-10000px;top:0;width:${width}px;visibility:hidden;pointer-events:none`;
      probe.className = "question-item";
      probe.innerHTML = `<div class="question-prompt">${markup}</div>`;
      body.appendChild(probe);
      try {
        for (const svg of probe.querySelectorAll("svg")) {
          if (svg.parentElement && svg.parentElement.closest("svg")) continue;
          const frame = svg.getBoundingClientRect();
          const boxes = [...svg.querySelectorAll("text")].filter(node => node.textContent.trim()).map(node => node.getBoundingClientRect()).filter(box => box.width);
          for (const box of boxes) if (box.left < frame.left + 1 || box.right > frame.right - 1 || box.top < frame.top + 1 || box.bottom > frame.bottom - 1) count += 1;
          for (let i = 0; i < boxes.length; i += 1) for (let j = i + 1; j < boxes.length; j += 1) {
            const one = boxes[i], two = boxes[j];
            // 웹폰트가 아직 다 불러와지기 전에는 글자가 더 좁게 재지므로, 2px 안으로 닿은 글자도 겹침으로 본다.
            if (Math.min(one.right, two.right) - Math.max(one.left, two.left) > -2 && Math.min(one.bottom, two.bottom) - Math.max(one.top, two.top) > -2) count += 1;
          }
        }
      } finally {
        probe.remove();
      }
    }
    return count;
  }

  function vary(type, question, seed, difficulty, variant) {
    if (!question || typeof question !== "object") return question;
    if (question.sourceExact === true) return question;
    if (type.generationMode === "fixed-verified-pool" && Number(question.verifiedPoolIndex ?? variant) === 0) return question;
    const words = `${plain(question.prompt)} ${plain(question.solution)} ${plain(question.answer)}`;
    const options = allowedTransforms(words);
    if (!options.length) return question;
    // 문항마다 정해진 순서로 허용된 변형을 차례로 시도해, 원래 그림보다 글자 문제가 늘지 않는 첫 변형을 쓴다.
    const start = hash(`${type.id}|${seed}|${difficulty}|${variant}|${question.verifiedPoolIndex ?? ""}`) % options.length;
    // 원래 그림에서 이미 글자가 맞닿거나 겹쳐 있으면(예: 4-2-u6-t3-6 "4cm"와 "➡") 뒤집었을 때 글자 크기 차이로
    // 겹침이 커질 수 있으므로 그 그림은 바꾸지 않는다.
    const baseline = textProblems(question.prompt);
    if (baseline > 0) return question;
    for (let step = 0; step < options.length; step += 1) {
      const transform = options[(start + step) % options.length];
      const prompt = applyToMarkup(question.prompt, transform, null);
      if (!prompt.boxes.length) return question;
      if (textProblems(prompt.html) > baseline) continue;
      const next = { ...question, prompt: prompt.html, figureVariety: transform.name };
      if (question.answerVisual) next.answerVisual = applyToMarkup(question.answerVisual, transform, prompt.boxes).html;
      return next;
    }
    return question;
  }

  const previousGenerate = generators.generate.bind(generators);
  generators.generate = function (type, rank, difficulty, seed, variant) {
    const result = previousGenerate(type, rank, difficulty, seed, variant);
    if (!type || !SCOPE.test(String(type.id || ""))) return result;
    try {
      return Array.isArray(result) ? result.map(item => vary(type, item, seed, difficulty, variant)) : vary(type, result, seed, difficulty, variant);
    } catch (error) {
      return result;
    }
  };
  root.HSE_FIGURE_VARIETY = { scope: SCOPE, transforms: TRANSFORMS.map(t => t.name), allowedTransforms };
})(typeof window !== "undefined" ? window : globalThis);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
