
try {
// 2026-12-16: 6-2 심화 확인학습 원문 데이터 (1단원 확인학습 1~69번, PDF 78~86쪽). 항목 형식과 규칙은 source-6-2-simhwa-practice.js 머리말과 작업 지시서를 본다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA62_PRACTICE = root.HSE_SIMHWA62_PRACTICE || {};
  P["6-2-u1-practice-1"] = {
    unit: 1, number: 1, page: 78,
    name: "분수의 덧셈·뺄셈·곱셈·나눗셈이 섞인 혼합 계산",
    prompt: "<p>다음을 계산하세요.</p><p>(1) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 3분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> ÷ (<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span>)</p><p>(2) <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> + (<span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span> ÷ 2)</p><p>(3) <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> ÷ (<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>) + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ (<span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 5\"><span>5</span><span>16</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>)</p><p>(4) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 11분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 2\"><span>2</span><span>11</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 8분의 7\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span> ÷ (<span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 8분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>)</p><p>(5) 33 × (<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 24분의 7\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 7\"><span>7</span><span>24</span></span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 4\"><span>4</span><span>33</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 9\"><span>9</span><span>22</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>)</p>",
    answer: "(1) 2 29/183 (2) 13/24 (3) 1 7/10 (4) 16/25 (5) 13",
    solution: "<p>(1) 괄호 안부터 계산합니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 55\"><span>55</span><span>36</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 55\"><span>55</span><span>36</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 61\"><span>61</span><span>36</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"36분의 61\"><span>61</span><span>36</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"61분의 30\"><span>30</span><span>61</span></span>이므로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 3분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"61분의 30\"><span>30</span><span>61</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"183분의 395\"><span>395</span><span>183</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 183분의 29\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"183분의 29\"><span>29</span><span>183</span></span></span>입니다.</p><p>(2) <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span>이므로 괄호 안은 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 1\"><span>1</span><span>24</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 13\"><span>13</span><span>24</span></span>입니다.</p><p>(3) <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 20\"><span>20</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 17\"><span>17</span><span>10</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 10분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span></span>입니다.</p><p>(4) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 11분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 2\"><span>2</span><span>11</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 8분의 7\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 46\"><span>46</span><span>11</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"23분의 8\"><span>8</span><span>23</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 8분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 16\"><span>16</span><span>25</span></span>입니다.</p><p>(5) <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 24분의 7\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 7\"><span>7</span><span>24</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 6\"><span>6</span><span>11</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 9\"><span>9</span><span>22</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 3\"><span>3</span><span>11</span></span>이므로 괄호 안은 <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 18\"><span>18</span><span>33</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 4\"><span>4</span><span>33</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 9\"><span>9</span><span>33</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 13\"><span>13</span><span>33</span></span>이고, 33 × <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 13\"><span>13</span><span>33</span></span> = 13입니다.</p>"
  };
  P["6-2-u1-practice-2"] = {
    unit: 1, number: 2, page: 78,
    name: "수직선에서 ㉠ ÷ 12/25의 값(기약분수)",
    prompt: "<p>다음 수직선에서 ㉠ ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 12\"><span>12</span><span>25</span></span>의 값을 기약분수로 나타내어 보세요.</p><svg viewBox=\"0 0 560 120\" style=\"width:100%;max-width:460px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"8/25에서 3/5까지 일곱 칸으로 나눈 수직선, 8/25에서 다섯 번째 눈금을 ㉠으로 표시\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"40\" y1=\"40\" x2=\"534\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"70\" y1=\"32\" x2=\"70\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"132\" y1=\"32\" x2=\"132\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"194\" y1=\"32\" x2=\"194\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"256\" y1=\"32\" x2=\"256\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"318\" y1=\"32\" x2=\"318\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"380\" y1=\"32\" x2=\"380\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"442\" y1=\"32\" x2=\"442\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"504\" y1=\"32\" x2=\"504\" y2=\"48\" stroke=\"#111\" stroke-width=\"2\"/><text x=\"70\" y=\"64.04\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >8</text><line x1=\"56.41\" y1=\"68\" x2=\"83.59\" y2=\"68\" stroke=\"#111\" stroke-width=\"1.2857142857142858\"/><text x=\"70\" y=\"84.56\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >25</text><text x=\"504\" y=\"64.04\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >3</text><line x1=\"495.63\" y1=\"68\" x2=\"512.37\" y2=\"68\" stroke=\"#111\" stroke-width=\"1.2857142857142858\"/><text x=\"504\" y=\"84.56\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >5</text><path d=\"M380 76 L380 52\" stroke=\"#111\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M376 58 L380 50 L384 58 Z\" fill=\"#111\"/><text x=\"380\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >㉠</text></svg>",
    answer: "13/12",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 8\"><span>8</span><span>25</span></span>에서 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 15\"><span>15</span><span>25</span></span>까지 눈금이 7칸이므로 눈금 한 칸은 <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 1\"><span>1</span><span>25</span></span>입니다.</p><p>㉠은 <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 8\"><span>8</span><span>25</span></span>에서 5칸 오른쪽이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 13\"><span>13</span><span>25</span></span>이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 13\"><span>13</span><span>25</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 12\"><span>12</span><span>25</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 13\"><span>13</span><span>12</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-3"] = {
    unit: 1, number: 3, page: 78,
    name: "수직선에서 ㉮ × ㉯ ÷ ㉰의 값",
    prompt: "<p>다음 수직선에서 ㉮ × ㉯ ÷ ㉰의 값을 구하세요.</p><svg viewBox=\"0 0 680 100\" style=\"width:100%;max-width:560px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"3과 40분의 7에서 3과 4분의 1까지 여섯 칸으로 나눈 수직선, 눈금 위에 ㉮ ㉯ ㉰ 표시\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"14\" y1=\"36\" x2=\"664\" y2=\"36\" stroke=\"#111\" stroke-width=\"2\"/><path d=\"M14 36 L28 30 L28 42 Z\" fill=\"#111\"/><path d=\"M664 36 L650 30 L650 42 Z\" fill=\"#111\"/><line x1=\"60\" y1=\"28\" x2=\"60\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"116\" y1=\"28\" x2=\"116\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"172\" y1=\"28\" x2=\"172\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"228\" y1=\"28\" x2=\"228\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"284\" y1=\"28\" x2=\"284\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"340\" y1=\"28\" x2=\"340\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"396\" y1=\"28\" x2=\"396\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"452\" y1=\"28\" x2=\"452\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"508\" y1=\"28\" x2=\"508\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"564\" y1=\"28\" x2=\"564\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"620\" y1=\"28\" x2=\"620\" y2=\"44\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90.235\" y=\"75.95\" text-anchor=\"start\" font-size=\"17\" fill=\"#111\" style=\"font-family:inherit\" >3</text><text x=\"116.92999999999999\" y=\"66.26\" text-anchor=\"middle\" font-size=\"17\" fill=\"#111\" style=\"font-family:inherit\" >7</text><line x1=\"104.095\" y1=\"70\" x2=\"129.765\" y2=\"70\" stroke=\"#111\" stroke-width=\"1.2142857142857142\"/><text x=\"116.92999999999999\" y=\"85.64\" text-anchor=\"middle\" font-size=\"17\" fill=\"#111\" style=\"font-family:inherit\" >40</text><text x=\"228\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >㉮</text><text x=\"396\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >㉯</text><text x=\"433.165\" y=\"75.95\" text-anchor=\"start\" font-size=\"17\" fill=\"#111\" style=\"font-family:inherit\" >3</text><text x=\"454.93\" y=\"66.26\" text-anchor=\"middle\" font-size=\"17\" fill=\"#111\" style=\"font-family:inherit\" >1</text><line x1=\"447.02500000000003\" y1=\"70\" x2=\"462.835\" y2=\"70\" stroke=\"#111\" stroke-width=\"1.2142857142857142\"/><text x=\"454.93\" y=\"85.64\" text-anchor=\"middle\" font-size=\"17\" fill=\"#111\" style=\"font-family:inherit\" >4</text><text x=\"564\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" fill=\"#111\" style=\"font-family:inherit\" >㉰</text></svg>",
    answer: "3 107/655",
    solution: "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 40분의 7\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 3\"><span>3</span><span>40</span></span>이 6칸이므로 눈금 한 칸은 <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 3\"><span>3</span><span>40</span></span> ÷ 6 = <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 1\"><span>1</span><span>80</span></span>입니다.</p><p>㉮ = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 40분의 7\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 2\"><span>2</span><span>80</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 1\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 16\"><span>16</span><span>5</span></span>, ㉯ = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 40분의 7\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 5\"><span>5</span><span>80</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 80분의 19\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 19\"><span>19</span><span>80</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 259\"><span>259</span><span>80</span></span>, ㉰ = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 40분의 7\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 8\"><span>8</span><span>80</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 40분의 11\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 11\"><span>11</span><span>40</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 131\"><span>131</span><span>40</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 16\"><span>16</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 259\"><span>259</span><span>80</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 131\"><span>131</span><span>40</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 16\"><span>16</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"80분의 259\"><span>259</span><span>80</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"131분의 40\"><span>40</span><span>131</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"655분의 2072\"><span>2072</span><span>655</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 655분의 107\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"655분의 107\"><span>107</span><span>655</span></span></span>입니다.</p>"
  };
  P["6-2-u1-practice-4"] = {
    unit: 1, number: 4, page: 78,
    name: "가♥나 = 나÷(가+나)로 약속한 식 계산",
    prompt: "<p>가♥나 = 나 ÷ (가 + 나)라고 할 때 다음을 계산하세요.</p><div style=\"border:1px solid #222;border-radius:5px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;text-align:center\"><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 10분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span> ♥ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span></div>",
    answer: "12/25",
    solution: "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 10분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span> ♥ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> ÷ (<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 10분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span>)입니다.</p><p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 10분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"25분의 12\"><span>12</span><span>25</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-5"] = {
    unit: 1, number: 5, page: 78,
    name: "◆로 약속한 식 계산",
    prompt: "<p>기호 ◆를 ㉮◆㉯ = (㉮ − ㉯) ÷ (㉯ ÷ ㉮)로 약속할 때 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>◆<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>을 계산하세요.</p>",
    answer: "29 1/3",
    solution: "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>◆<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> = (<span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span>) ÷ (<span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 3분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>)입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 22\"><span>22</span><span>9</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 22\"><span>22</span><span>9</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 22\"><span>22</span><span>9</span></span> × 12 = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 88\"><span>88</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"29과 3분의 1\"><span>29</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>입니다.</p>"
  };
  P["6-2-u1-practice-6"] = {
    unit: 1, number: 6, page: 79,
    name: "두 분수의 나눗셈 값의 비교(몇 배)",
    prompt: "<p>분수 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>를 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 7분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span>으로 나눈 값은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>를 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 8분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span></span>로 나눈 값의 몇 배인지 구하세요.</p>",
    answer: "203/136 (= 1 67/136)",
    solution: "<p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 7분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 7\"><span>7</span><span>17</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"85분의 63\"><span>63</span><span>85</span></span>, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 8분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"29분의 8\"><span>8</span><span>29</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"145분의 72\"><span>72</span><span>145</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"85분의 63\"><span>63</span><span>85</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"145분의 72\"><span>72</span><span>145</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"85분의 63\"><span>63</span><span>85</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 145\"><span>145</span><span>72</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"136분의 203\"><span>203</span><span>136</span></span>(배)입니다.</p>"
  };
  P["6-2-u1-practice-7"] = {
    unit: 1, number: 7, page: 79,
    name: "분모와 분자에 같은 수를 더한 분수의 곱",
    prompt: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 17\"><span>17</span><span>4</span></span>의 분모와 분자에 각각 어떤 수를 더한 후 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>를 곱하였더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>이 되었다. 어떤 수는 얼마인지 구하세요.</p>",
    answer: "4",
    solution: "<p>분모와 분자에 더한 후의 분수를 □라 하면 □ × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>이므로 □ = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 21\"><span>21</span><span>8</span></span>입니다.</p><p>어떤 수를 ■라 하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"4 더하기 네모분의 17 더하기 네모\"><span>17 + ■</span><span>4 + ■</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 21\"><span>21</span><span>8</span></span>에서 8 × (17 + ■) = 21 × (4 + ■), 136 + 8 × ■ = 84 + 21 × ■이므로 13 × ■ = 52, ■ = 4입니다. 확인: <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 21\"><span>21</span><span>8</span></span>은 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 21\"><span>21</span><span>8</span></span>과 같습니다.</p>"
  };
  P["6-2-u1-practice-8"] = {
    unit: 1, number: 8, page: 79,
    name: "잘못 계산한 곱셈에서 바른 나눗셈 구하기",
    prompt: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 11\"><span>11</span><span>12</span></span>을 어떤 수로 나누어야 할 것을 잘못하여 곱했더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 55\"><span>55</span><span>72</span></span>가 되었다. 바르게 계산하면 얼마인지 기약분수로 나타내세요.</p>",
    answer: "11/10 (= 1 1/10)",
    solution: "<p>어떤 수를 □라 하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 11\"><span>11</span><span>12</span></span> × □ = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 55\"><span>55</span><span>72</span></span>이므로 □ = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 55\"><span>55</span><span>72</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 11\"><span>11</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"72분의 55\"><span>55</span><span>72</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 12\"><span>12</span><span>11</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>입니다.</p><p>바르게 계산하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 11\"><span>11</span><span>12</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 11\"><span>11</span><span>12</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 11\"><span>11</span><span>10</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-9"] = {
    unit: 1, number: 9, page: 79,
    name: "나눗셈 식에서 ㉡에 알맞은 기약분수",
    prompt: "<p>㉡에 알맞은 기약분수를 구하세요.</p><div style=\"border:1px solid #222;border-radius:5px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;text-align:center\">12 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 8\"><span>8</span><span>11</span></span> = ㉠&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 9\"><span>9</span><span>8</span></span> ÷ ㉠ = ㉡</div>",
    answer: "3/44",
    solution: "<p>㉠ = 12 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"11분의 8\"><span>8</span><span>11</span></span> = 12 × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 11\"><span>11</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 33\"><span>33</span><span>2</span></span>입니다.</p><p>㉡ = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 9\"><span>9</span><span>8</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 33\"><span>33</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 9\"><span>9</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"33분의 2\"><span>2</span><span>33</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"264분의 18\"><span>18</span><span>264</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"44분의 3\"><span>3</span><span>44</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-10"] = {
    unit: 1, number: 10, page: 79,
    name: "나눗셈 부등식에서 □에 들어갈 자연수의 합",
    prompt: "<p>□ 안에 들어갈 수 있는 모든 자연수들의 합을 구하세요.</p><div style=\"border:1px solid #222;border-radius:5px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;text-align:center\"><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> < <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 □\"><span>□</span><span>4</span></span></div>",
    answer: "6",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span> × 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span>이고, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 4분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 □\"><span>□</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 4\"><span>4</span><span>□</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 9\"><span>9</span><span>□</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span> < <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 9\"><span>9</span><span>□</span></span>에서 분자가 같으므로 분모를 비교하면 □ < 4입니다. □ 안에 들어갈 수 있는 자연수는 1, 2, 3이므로 합은 1 + 2 + 3 = 6입니다.</p>"
  };
  P["6-2-u1-practice-11"] = {
    unit: 1, number: 11, page: 79,
    name: "두 수 가, 나의 비례 관계와 차로 합 구하기",
    prompt: "<p>서로 다른 두 수 가, 나가 있다. 가의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>배는 나의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>배와 같고 가와 나의 차는 21일 때, 가와 나의 합을 구하세요.</p>",
    answer: "51",
    solution: "<p>가 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 나 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>이므로 가 = 나 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 나 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span>입니다.</p><p>가 − 나 = 나 × (<span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> − 1) = 나 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span> = 21이므로 나 = 21 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span> = 15, 가 = 15 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> = 36입니다. 따라서 합은 36 + 15 = 51입니다.</p>"
  };
  P["6-2-u1-practice-12"] = {
    unit: 1, number: 12, page: 79,
    name: "□가 같은 네 식의 계산 결과 크기 비교",
    prompt: "<p>다음에서 □는 모두 같은 수이다. 계산 결과가 큰 순서대로 기호를 쓰세요.</p><p>㉠ = □ × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 12분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 6분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;㉡ = □ ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 2\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"34분의 9\"><span>9</span><span>34</span></span></p><p>㉢ = □ ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;㉣ = □ ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 7분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 8\"><span>8</span><span>21</span></span></p>",
    answer: "㉠, ㉢, ㉡, ㉣",
    solution: "<p>□에 곱해지는 수를 각각 구합니다. ㉠: <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 41\"><span>41</span><span>12</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 11\"><span>11</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 41\"><span>41</span><span>22</span></span>, ㉡: <span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 5\"><span>5</span><span>17</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 34\"><span>34</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 10\"><span>10</span><span>9</span></span>, ㉢: <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span>, ㉣: <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 7\"><span>7</span><span>16</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 8\"><span>8</span><span>21</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"22분의 41\"><span>41</span><span>22</span></span>(약 1.86) > <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span> = 1.5 > <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 10\"><span>10</span><span>9</span></span>(약 1.11) > <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>이므로 □가 같은 수일 때 계산 결과가 큰 순서는 ㉠, ㉢, ㉡, ㉣입니다.</p>"
  };
  P["6-2-u1-practice-13"] = {
    unit: 1, number: 13, page: 79,
    name: "세 식을 만족하는 수 ㉮, ㉯, ㉰의 곱",
    prompt: "<p>다음 세 식을 만족하는 수 ㉮, ㉯, ㉰에 대하여 ㉮ × ㉯ × ㉰의 값을 구하세요.</p><p>㉮ ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = ㉯ × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 9분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 1\"><span>1</span><span>9</span></span></span>,&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;12 × ㉯ = 5 × ㉰,&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;㉮ + ㉰ = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 15분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span></span></p>",
    answer: "1/10",
    solution: "<p>㉮ = ㉯ × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 10\"><span>10</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> = ㉯ × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span>, ㉰ = ㉯ × 12 ÷ 5 = ㉯ × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span>입니다.</p><p>㉮ + ㉰ = ㉯ × (<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span>) = ㉯ × <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 76\"><span>76</span><span>15</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 19\"><span>19</span><span>15</span></span>이므로 ㉯ = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 19\"><span>19</span><span>15</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 76\"><span>76</span><span>15</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>입니다.</p><p>㉮ = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, ㉰ = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>이므로 ㉮ × ㉯ × ㉰ = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 1\"><span>1</span><span>10</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-14"] = {
    unit: 1, number: 14, page: 80,
    name: "일정한 양씩 물이 찰 때 더 필요한 시간",
    prompt: "<p>빈 물탱크에 수도를 틀어 놓고 14분 후에 보았더니 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>만큼 물이 찼다. 이 물탱크에 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>만큼 채우려면 수도를 몇 분 동안 더 틀어야 하는가? (수도에서 나오는 물의 양은 일정하다.)</p>",
    answer: "7분",
    solution: "<p>14분 동안 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>가 찼으므로 1분에 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> ÷ 14 = <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 1\"><span>1</span><span>56</span></span>만큼 찹니다.</p><p>전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span>가 되려면 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>만큼 더 채워야 하므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"56분의 1\"><span>1</span><span>56</span></span> = 7(분) 더 틀어야 합니다.</p>"
  };
  P["6-2-u1-practice-15"] = {
    unit: 1, number: 15, page: 80,
    name: "전체의 일부가 주어진 학생 수 구하기",
    prompt: "<p>민우네 반 전체 학생의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>는 남학생이고 남학생 수는 12명이다. 민우네 반 여학생 수를 구하세요.</p>",
    answer: "18명",
    solution: "<p>전체 학생 수 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = 12이므로 전체 학생 수는 12 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = 30(명)입니다.</p><p>여학생 수는 30 − 12 = 18(명)입니다.</p>"
  };
  P["6-2-u1-practice-16"] = {
    unit: 1, number: 16, page: 80,
    name: "색칠하지 않은 부분의 길이로 전체 길이 구하기",
    prompt: "<p>색칠한 부분은 색 테이프 전체 길이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>이다. 이 색 테이프의 전체 길이는 몇 cm인가?</p><svg viewBox=\"0 0 880 250\" style=\"width:100%;max-width:460px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"색 테이프: 왼쪽 흰 부분 22 cm, 가운데 색칠한 부분, 오른쪽 흰 부분 12 cm, 전체 길이 표시\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"35\" y=\"108\" width=\"810\" height=\"67\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"2.5\"/><rect x=\"250\" y=\"108\" width=\"475\" height=\"67\" fill=\"#555\" stroke=\"#111\" stroke-width=\"2.5\"/><path d=\"M35 100 Q440 10 845 100\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><rect x=\"355\" y=\"30\" width=\"170\" height=\"38\" fill=\"#fff\"/><text x=\"440\" y=\"58\" text-anchor=\"middle\" font-size=\"30\" fill=\"#111\" style=\"font-family:inherit\" font-weight=\"700\">전체 길이</text><path d=\"M35 182 Q140 240 250 182\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><rect x=\"70\" y=\"196\" width=\"140\" height=\"36\" fill=\"#fff\"/><text x=\"140\" y=\"224\" text-anchor=\"middle\" font-size=\"30\" fill=\"#111\" style=\"font-family:inherit\" font-weight=\"700\">22 cm</text><path d=\"M725 182 Q785 240 845 182\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><rect x=\"722\" y=\"196\" width=\"125\" height=\"36\" fill=\"#fff\"/><text x=\"785\" y=\"224\" text-anchor=\"middle\" font-size=\"30\" fill=\"#111\" style=\"font-family:inherit\" font-weight=\"700\">12 cm</text></svg>",
    answer: "408/5 cm (= 81 3/5 cm)",
    solution: "<p>색칠하지 않은 부분은 22 + 12 = 34(cm)이고, 이것은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>입니다.</p><p>전체 길이는 34 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = 34 × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 408\"><span>408</span><span>5</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"81과 5분의 3\"><span>81</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>(cm)입니다.</p>"
  };
  P["6-2-u1-practice-17"] = {
    unit: 1, number: 17, page: 80,
    name: "등분한 한 개의 길이 차로 다른 차 구하기",
    prompt: "<p>세빈이가 가진 색 테이프를 5등분한 것 중 한 개와 3등분한 것 중 한 개의 길이는 14cm 차이가 난다. 이 색 테이프를 7등분한 것 중 한 개와 5등분한 것 중 한 개의 차이는 몇 cm인가?</p>",
    answer: "6 cm",
    solution: "<p>전체 길이를 1로 보면 3등분한 한 개는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>, 5등분한 한 개는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>이고 차는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 2\"><span>2</span><span>15</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 2\"><span>2</span><span>15</span></span>이 14cm이므로 전체는 14 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 2\"><span>2</span><span>15</span></span> = 105(cm)입니다. 7등분한 한 개는 15cm, 5등분한 한 개는 21cm이므로 차는 21 − 15 = 6(cm)입니다.</p>"
  };
  P["6-2-u1-practice-18"] = {
    unit: 1, number: 18, page: 80,
    name: "터널을 통과하는 열차의 속력 구하기",
    prompt: "<p>길이가 62m인 열차가 길이가 570m인 터널을 통과하는 데 터널에 들어가는 순간부터 달리던 빠르기의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>로 줄여서 달렸더니 터널을 완전히 빠져나오는 데 40초가 걸렸다. 이 열차가 빠르기를 줄이기 전에는 1시간에 몇 km를 달렸겠는가?</p>",
    answer: "142.2 km",
    solution: "<p>열차가 터널에 들어가서 완전히 빠져나오는 동안 달린 거리는 570 + 62 = 632(m)입니다.</p><p>줄인 빠르기는 1초에 632 ÷ 40 = 15.8(m)이고, 줄이기 전에는 15.8 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = 39.5(m)입니다.</p><p>1시간은 3600초이므로 39.5 × 3600 = 142200(m) = 142.2(km)입니다.</p>"
  };
  P["6-2-u1-practice-19"] = {
    unit: 1, number: 19, page: 80,
    name: "여러 번 부은 물의 양으로 필요한 횟수 구하기",
    prompt: "<p>어떤 그릇에 물을 가득 채워 4번 부었더니 5L가 되었다. 이 그릇을 사용하여 들이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 9분의 2\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span>L인 빈 수조에 물을 가득 채우려면 적어도 몇 번 부어야 하는지 구하세요.</p>",
    answer: "6번",
    solution: "<p>그릇의 들이는 5 ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span>(L)입니다.</p><p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 9분의 2\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 2\"><span>2</span><span>9</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 65\"><span>65</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 52\"><span>52</span><span>9</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 9분의 7\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span>이므로 5번으로는 모자라고, 적어도 6번 부어야 합니다.</p>"
  };
  P["6-2-u1-practice-20"] = {
    unit: 1, number: 20, page: 80,
    name: "한 봉지에 담아 팔 수 있는 금액",
    prompt: "<p>한 상자에 꿀이 5kg씩 들어있는 상자가 6개 있다. 이 꿀을 한 봉지에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>kg씩 담아서 4000원씩 받고 팔려고 한다. 봉지에 담은 꿀을 모두 판다면 받을 수 있는 금액은 얼마인가?</p>",
    answer: "64000원",
    solution: "<p>꿀은 모두 5 × 6 = 30(kg)입니다.</p><p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 4\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>kg씩 담으면 30 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"16과 3분의 2\"><span>16</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>이므로 가득 담은 봉지는 16개입니다.</p><p>받을 수 있는 금액은 4000 × 16 = 64000(원)입니다.</p>"
  };
  P["6-2-u1-practice-21"] = {
    unit: 1, number: 21, page: 80,
    name: "넓이로 세로를 구하고 ㉠×㉡ 구하기",
    prompt: "<p>가로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 3분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>m인 직사각형 모양의 꽃밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>에 무궁화를 심었는데, 그 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>m²이다. 꽃밭의 세로가 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉡분의 ㉠\"><span>㉠</span><span>㉡</span></span>m일 때, ㉠ × ㉡의 값은 얼마인가? 단, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉡분의 ㉠\"><span>㉠</span><span>㉡</span></span>은 기약분수이다.</p>",
    answer: "120",
    solution: "<p>꽃밭 전체의 넓이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 35\"><span>35</span><span>8</span></span>(m²)입니다.</p><p>세로는 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 35\"><span>35</span><span>8</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 3분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 35\"><span>35</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 15\"><span>15</span><span>8</span></span>(m)이므로 ㉠ = 15, ㉡ = 8이고 ㉠ × ㉡ = 120입니다.</p>"
  };
  P["6-2-u1-practice-22"] = {
    unit: 1, number: 22, page: 81,
    name: "넓이가 같은 사다리꼴과 평행사변형의 밑변",
    prompt: "<p>다음 두 도형의 넓이가 같을 때, 평행사변형 밑변의 길이는 몇 m인가?</p><svg viewBox=\"0 0 484 205\" style=\"width:100%;max-width:460px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"왼쪽은 윗변 1과 3분의 1 미터, 아랫변 2와 4분의 3 미터, 높이 2와 7분의 4 미터인 사다리꼴, 오른쪽은 높이 1과 8분의 1 미터인 평행사변형\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"scale(0.42)\"><polygon points=\"110,138 245,138 312,388 48,388\" fill=\"#6d6d6d\" stroke=\"#111\" stroke-width=\"3\"/><line x1=\"180\" y1=\"138\" x2=\"180\" y2=\"388\" stroke=\"#222\" stroke-width=\"3\" stroke-dasharray=\"9 7\"/><rect x=\"153\" y=\"366\" width=\"27\" height=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"2.5\"/><path d=\"M184 142 Q236 265 184 384\" fill=\"none\" stroke=\"#222\" stroke-width=\"2\" stroke-dasharray=\"6 6\"/><path d=\"M330 222 Q322 262 226 266\" fill=\"none\" stroke=\"#111\" stroke-width=\"2.5\"/><path d=\"M232 256 L216 266 L232 276 Z\" fill=\"#111\"/><text x=\"130.8\" y=\"98\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >1</text><text x=\"176.6\" y=\"75.2\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >1</text><line x1=\"158\" y1=\"84\" x2=\"195.2\" y2=\"84\" stroke=\"#111\" stroke-width=\"2.857142857142857\"/><text x=\"176.6\" y=\"120.80000000000001\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >3</text><text x=\"205.2\" y=\"98\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >m</text><path d=\"M112 134 Q122 116 142 110\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\" transform=\"scale(1)\"/><path d=\"M243 134 Q233 116 216 110\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><text x=\"300.8\" y=\"202\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >2</text><text x=\"346.6\" y=\"179.2\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >4</text><line x1=\"328\" y1=\"188\" x2=\"365.20000000000005\" y2=\"188\" stroke=\"#111\" stroke-width=\"2.857142857142857\"/><text x=\"346.6\" y=\"224.8\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >7</text><text x=\"375.2\" y=\"202\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >m</text><text x=\"130.8\" y=\"454\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >2</text><text x=\"176.6\" y=\"431.2\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >3</text><line x1=\"158\" y1=\"440\" x2=\"195.2\" y2=\"440\" stroke=\"#111\" stroke-width=\"2.857142857142857\"/><text x=\"176.6\" y=\"476.8\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >4</text><text x=\"205.2\" y=\"454\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >m</text><path d=\"M52 394 Q68 424 100 434\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><path d=\"M308 394 Q292 424 262 434\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><polygon points=\"570,216 1022,216 925,330 478,330\" fill=\"#dcdcdc\" stroke=\"#111\" stroke-width=\"3\"/><line x1=\"570\" y1=\"216\" x2=\"570\" y2=\"330\" stroke=\"#222\" stroke-width=\"3\" stroke-dasharray=\"9 7\"/><rect x=\"545\" y=\"306\" width=\"25\" height=\"24\" fill=\"none\" stroke=\"#111\" stroke-width=\"2.5\"/><path d=\"M574 220 Q614 275 574 326\" fill=\"none\" stroke=\"#222\" stroke-width=\"2\" stroke-dasharray=\"6 6\"/><path d=\"M664 196 Q662 262 612 268\" fill=\"none\" stroke=\"#111\" stroke-width=\"2.5\"/><path d=\"M620 258 L604 268 L620 278 Z\" fill=\"#111\"/><text x=\"620.8\" y=\"164\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >1</text><text x=\"666.6\" y=\"141.2\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >1</text><line x1=\"648\" y1=\"150\" x2=\"685.2\" y2=\"150\" stroke=\"#111\" stroke-width=\"2.857142857142857\"/><text x=\"666.6\" y=\"186.8\" text-anchor=\"middle\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >8</text><text x=\"695.2\" y=\"164\" text-anchor=\"start\" font-size=\"40\" fill=\"#111\" style=\"font-family:inherit\" >m</text><text x=\"705\" y=\"382\" text-anchor=\"middle\" font-size=\"36\" fill=\"#111\" style=\"font-family:inherit\" >밑변</text><path d=\"M482 336 Q520 368 636 374\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><path d=\"M922 336 Q886 368 772 374\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/></g></svg>",
    answer: "4 2/3 m",
    solution: "<p>사다리꼴의 넓이는 (<span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 3분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 4분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>) × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 7분의 4\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 49\"><span>49</span><span>12</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 18\"><span>18</span><span>7</span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span>(m²)입니다.</p><p>평행사변형의 넓이도 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span>m²이므로 밑변은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 8분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 14\"><span>14</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 3분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>(m)입니다.</p>"
  };
  P["6-2-u1-practice-23"] = {
    unit: 1, number: 23, page: 81,
    name: "과자·빵을 만드는 밀가루 양으로 상자 수 구하기",
    prompt: "<p>빵과 과자를 1상자씩 만드는 데 각각 밀가루를 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>kg, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 14분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 5\"><span>5</span><span>14</span></span></span>kg이 필요하다. 전체 밀가루를 남김없이 사용하여 과자만 만들면 4상자를 만들 수 있다. 이 밀가루로 빵만 만든다면 모두 몇 상자를 만들 수 있겠는가?</p>",
    answer: "19상자",
    solution: "<p>전체 밀가루는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 14분의 5\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 5\"><span>5</span><span>14</span></span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"14분의 19\"><span>19</span><span>14</span></span> × 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 38\"><span>38</span><span>7</span></span>(kg)입니다.</p><p>빵만 만들면 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 38\"><span>38</span><span>7</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span> = 19(상자)를 만들 수 있습니다.</p>"
  };
  P["6-2-u1-practice-24"] = {
    unit: 1, number: 24, page: 81,
    name: "세 명이 하루 몇 시간씩 며칠 동안 만든 장난감 수",
    prompt: "<p>어느 장난감 공장에서 한 사람이 장난감 한 개를 만드는데 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span>시간이 걸린다고 한다. 3명이 하루에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 3분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>시간씩 6일 동안 만든다면 몇 개의 장난감을 만들 수 있겠는가? (단, 3명이 일을 하는 빠르기는 같다.)</p>",
    answer: "108개",
    solution: "<p>3명이 함께 만들면 장난감 한 개를 만드는 데 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span> ÷ 3 = <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 7\"><span>7</span><span>27</span></span>(시간)이 걸립니다.</p><p>3명이 일하는 시간은 모두 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 3분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span> × 6 = 28(시간)이므로 만들 수 있는 장난감은 28 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 7\"><span>7</span><span>27</span></span> = 28 × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 27\"><span>27</span><span>7</span></span> = 108(개)입니다.</p>"
  };
  P["6-2-u1-practice-25"] = {
    unit: 1, number: 25, page: 81,
    name: "별 모양 7개를 만든 철사로 달 모양 만들기",
    prompt: "<p>철사를 사용하여 별 모양과 달 모양을 한 개씩 만드는 데 철사가 각각 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 2\"><span>2</span><span>15</span></span>m, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>m 필요하다. 대호가 가지고 있는 철사를 모두 사용하여 별 모양 7개를 만들 수 있다. 대호가 가지고 있는 철사로 달 모양을 몇 개까지 만들 수 있는가?</p>",
    answer: "4개",
    solution: "<p>대호가 가진 철사의 길이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 2\"><span>2</span><span>15</span></span> × 7 = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 14\"><span>14</span><span>15</span></span>(m)입니다.</p><p>달 모양은 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 14\"><span>14</span><span>15</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 14\"><span>14</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 3분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span></span>이므로 4개까지 만들 수 있습니다.</p>"
  };
  P["6-2-u1-practice-26"] = {
    unit: 1, number: 26, page: 81,
    name: "물을 넣고 덜어낸 무게로 빈 수조의 무게 구하기",
    prompt: "<p>빈 수조에 전체 들이의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>만큼 물을 넣고 그 무게를 재어 보니 925g이었고, 넣은 물의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>만큼을 덜어낸 후 다시 무게를 재어 보니 766g이었다. 빈 수조의 무게는 몇 g인지 구하세요.</p>",
    answer: "395 g",
    solution: "<p>덜어낸 물의 무게는 925 − 766 = 159(g)이고, 이것이 넣은 물의 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>입니다.</p><p>넣은 물의 무게는 159 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> = 530(g)이므로 빈 수조의 무게는 925 − 530 = 395(g)입니다.</p>"
  };
  P["6-2-u1-practice-27"] = {
    unit: 1, number: 27, page: 81,
    name: "창수와 동성이가 함께 한 일의 날수",
    prompt: "<p>어떤 일을 하는 데 창수는 8일 동안 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>를 하고, 동성이는 12일 동안 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>을 한다. 이 빠르기로 창수가 5일 동안 일을 한 후 동성이가 나머지 일을 마쳤다. 동성이는 며칠 동안 일을 한 것인지 구하세요.</p>",
    answer: "12일",
    solution: "<p>창수는 하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> ÷ 8 = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span>, 동성이는 하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ 12 = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 1\"><span>1</span><span>16</span></span>만큼 합니다.</p><p>창수가 5일 동안 한 일은 <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 1\"><span>1</span><span>20</span></span> × 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>이므로 나머지는 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>입니다. 동성이가 일한 날수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 1\"><span>1</span><span>16</span></span> = 12(일)입니다.</p>"
  };
  P["6-2-u1-practice-28"] = {
    unit: 1, number: 28, page: 81,
    name: "일하는 사람 수가 줄었을 때 더 걸리는 날수",
    prompt: "<p>어떤 일을 매일 같은 수의 사람이 16일간 하여 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>을 끝냈다. 처음 사람 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>로 남은 일을 해야 한다면 일을 끝내는 데 며칠이 더 걸리겠는가?</p>",
    answer: "8일",
    solution: "<p>처음 사람 수로는 하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ 16 = <span class=\"math-fraction\" role=\"img\" aria-label=\"64분의 3\"><span>3</span><span>64</span></span>만큼 하므로, 사람 수가 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이면 하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"64분의 3\"><span>3</span><span>64</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 1\"><span>1</span><span>32</span></span>만큼 합니다.</p><p>남은 일은 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 1\"><span>1</span><span>32</span></span> = 8(일)이 더 걸립니다.</p>"
  };
  P["6-2-u1-practice-29"] = {
    unit: 1, number: 29, page: 81,
    name: "빨라지고 느려지는 두 시계의 차가 생기는 날수",
    prompt: "<p>재민이의 시계는 하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>분씩 빨라지고, 우진이의 시계는 하루에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>분씩 느려진다. 두 사람이 4월 1일 낮 12시에 시계를 정확히 맞추었다면 두 사람의 시계가 처음으로 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>시간만큼 차이가 나게 될 때는 며칠 후인가?</p>",
    answer: "40일 후",
    solution: "<p>한쪽은 빨라지고 한쪽은 느려지므로 하루에 두 시계는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span>(분)씩 차이가 벌어집니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>시간 = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> × 60 = 18(분)이므로 18 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 9\"><span>9</span><span>20</span></span> = 40(일) 후입니다.</p>"
  };
  P["6-2-u1-practice-30"] = {
    unit: 1, number: 30, page: 82,
    name: "가△나 = (가+나)/(가−나)로 약속한 식 계산",
    prompt: "<p>가△나 = <span class=\"math-fraction\" role=\"img\" aria-label=\"가 − 나분의 가 + 나\"><span>가 + 나</span><span>가 − 나</span></span>라고 할 때, (<span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> △ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>) △ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>을 계산하세요.</p>",
    answer: "18/17 (= 1 1/17)",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> △ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1 더하기 4분의 1 분의 3분의 1 빼기 4분의 1\"><span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span><span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span> = 7입니다.</p><p>7 △ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> = (7 + <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>) ÷ (7 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>) = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 36\"><span>36</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 34\"><span>34</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"34분의 36\"><span>36</span><span>34</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"17분의 18\"><span>18</span><span>17</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-31"] = {
    unit: 1, number: 31, page: 82,
    name: "번분수(분수 안의 분수) 계산 1",
    prompt: "<p>다음을 계산하세요.</p><p style=\"text-align:center\">5 − <span class=\"math-fraction\" role=\"img\" aria-label=\"분자 1, 분모 4 빼기 1을 3 빼기 2분의 1로 나눈 수\"><span>1</span><span>4 − <span class=\"math-fraction\" role=\"img\" aria-label=\"3 빼기 2분의 1분의 1\"><span>1</span><span>3 − <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span></span></span></span></p>",
    answer: "85/18 (= 4 13/18)",
    solution: "<p>안쪽부터 계산합니다. 3 − <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span>이고 1 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span>입니다.</p><p>4 − <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span>이고 1 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 5\"><span>5</span><span>18</span></span>입니다. 따라서 5 − <span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 5\"><span>5</span><span>18</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 85\"><span>85</span><span>18</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 18분의 13\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"18분의 13\"><span>13</span><span>18</span></span></span>입니다.</p>"
  };
  P["6-2-u1-practice-32"] = {
    unit: 1, number: 32, page: 82,
    name: "번분수와 나눗셈 계산",
    prompt: "<p>다음을 계산하세요.</p><p style=\"text-align:center\"><span class=\"math-fraction\" role=\"img\" aria-label=\"1 나누기 1과 2분의 1 분의 4 나누기 1과 5분의 1\"><span>1 ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span></span><span>4 ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 7분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span></p>",
    answer: "7/40",
    solution: "<p>1 ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = 1 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이고 4 ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> = 4 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 6\"><span>6</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 10\"><span>10</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 7분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"40분의 7\"><span>7</span><span>40</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-33"] = {
    unit: 1, number: 33, page: 82,
    name: "번분수 계산 2",
    prompt: "<p>다음을 계산하세요.</p><p style=\"text-align:center\"><span class=\"math-fraction\" role=\"img\" aria-label=\"분자 1 빼기 1 더하기 4분의 3 분의 1, 분모 1 더하기 1 빼기 4분의 3 분의 1\"><span>1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"1 더하기 4분의 3 분의 1\"><span>1</span><span>1 + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span></span></span><span>1 + <span class=\"math-fraction\" role=\"img\" aria-label=\"1 빼기 4분의 3 분의 1\"><span>1</span><span>1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span></span></span></span></p>",
    answer: "3/35",
    solution: "<p>분자: 1 + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span>이므로 1 − 1 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span> = 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span>입니다.</p><p>분모: 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>이므로 1 + 1 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = 1 + 4 = 5입니다.</p><p>따라서 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> ÷ 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 3\"><span>3</span><span>35</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-34"] = {
    unit: 1, number: 34, page: 82,
    name: "단위분수를 나눈 값이 자연수가 되는 가장 작은 수",
    prompt: "<p>단위분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 1\"><span>1</span><span>9</span></span>을 단위분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 1\"><span>1</span><span>㉠</span></span>로 나눈 값이 모두 자연수가 되었다. 이때 ㉠의 값이 될 수 있는 가장 작은 수는 얼마인가?</p>",
    answer: "180",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 1\"><span>1</span><span>㉠</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 ㉠\"><span>㉠</span><span>3</span></span>이므로 ㉠은 3의 배수이고, 같은 방법으로 4, 5, 9의 배수이기도 합니다.</p><p>㉠은 3, 4, 5, 9의 공배수이므로 가장 작은 수는 최소공배수인 180입니다.</p>"
  };
  P["6-2-u1-practice-35"] = {
    unit: 1, number: 35, page: 82,
    name: "분수의 합에 곱해 얻은 대분수에서 □ 구하기",
    prompt: "<p>다음 식의 □에 알맞은 자연수를 구하세요.</p><p style=\"text-align:center\">(<span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 1\"><span>1</span><span>□</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 2\"><span>2</span><span>□</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 3\"><span>3</span><span>□</span></span> + ⋯ + <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 □ − 1\"><span>□ − 1</span><span>□</span></span>) × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 4분의 3\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span></p>",
    answer: "106",
    solution: "<p>괄호 안의 분모는 모두 □이므로 분자의 합 1 + 2 + 3 + ⋯ + (□ − 1) = □ × (□ − 1) ÷ 2를 □로 나누면 괄호 안은 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 □ − 1\"><span>□ − 1</span><span>2</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 □ − 1\"><span>□ − 1</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 □ − 1\"><span>□ − 1</span><span>12</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 4분의 3\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 35\"><span>35</span><span>4</span></span>이므로 □ − 1 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 35\"><span>35</span><span>4</span></span> × 12 = 105, □ = 106입니다.</p>"
  };
  P["6-2-u1-practice-36"] = {
    unit: 1, number: 36, page: 82,
    name: "두 나눗셈의 몫이 자연수가 되는 공통인 □",
    prompt: "<p>다음 두 나눗셈의 몫이 자연수일 때 두 나눗셈의 □ 안에 공통으로 들어갈 수 있는 자연수를 모두 구하세요.</p><div style=\"border:1px solid #222;border-radius:5px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;text-align:center\"><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 □\"><span>□</span><span>15</span></span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 □\"><span>□</span><span>20</span></span></div>",
    answer: "1, 3",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 □\"><span>□</span><span>15</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 15\"><span>15</span><span>□</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 9\"><span>9</span><span>□</span></span>가 자연수이므로 □는 9의 약수인 1, 3, 9입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 □\"><span>□</span><span>20</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 20\"><span>20</span><span>□</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"□분의 15\"><span>15</span><span>□</span></span>가 자연수이므로 □는 15의 약수인 1, 3, 5, 15입니다. 공통으로 들어갈 수 있는 수는 1, 3입니다.</p>"
  };
  P["6-2-u1-practice-37"] = {
    unit: 1, number: 37, page: 82,
    name: "5/9, 7/12로 나누어도 자연수인 가장 작은 분수",
    prompt: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span>로 나누어도 계산 결과가 자연수이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>로 나누어도 계산 결과가 자연수인 분수 중에서 크기가 가장 작은 분수를 구하세요.</p>",
    answer: "35/3 (= 11 2/3)",
    solution: "<p>구하는 기약분수를 <span class=\"math-fraction\" role=\"img\" aria-label=\"■분의 ▲\"><span>▲</span><span>■</span></span>라 하면 <span class=\"math-fraction\" role=\"img\" aria-label=\"■분의 ▲\"><span>▲</span><span>■</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 5\"><span>5</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"■ × 5분의 ▲ × 9\"><span>▲ × 9</span><span>■ × 5</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"■분의 ▲\"><span>▲</span><span>■</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"■ × 7분의 ▲ × 12\"><span>▲ × 12</span><span>■ × 7</span></span>이 모두 자연수여야 합니다.</p><p>그러려면 분자 ▲는 5와 7의 공배수여야 하고, 분모 ■는 9와 12의 공약수(1, 3)여야 합니다. 분자가 가장 작고 분모가 가장 큰 경우가 가장 작은 분수이므로 ▲ = 35, ■ = 3이어서 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 35\"><span>35</span><span>3</span></span>입니다.</p>"
  };
  P["6-2-u1-practice-38"] = {
    unit: 1, number: 38, page: 83,
    name: "나눗셈 식을 만족하는 순서쌍의 개수",
    prompt: "<p>서로 다른 두 자연수 ㉮와 ㉯가 다음 식을 만족하도록 하는 순서쌍 (㉮, ㉯)는 모두 몇 쌍인가?</p><div style=\"border:1px solid #222;border-radius:5px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%;text-align:center\">18 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 ㉮\"><span>㉮</span><span>5</span></span> = ㉯</div>",
    answer: "12쌍",
    solution: "<p>18 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 ㉮\"><span>㉮</span><span>5</span></span> = 18 × <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮분의 5\"><span>5</span><span>㉮</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮분의 90\"><span>90</span><span>㉮</span></span> = ㉯에서 ㉮가 자연수이고 ㉯도 자연수가 되려면 ㉮는 90의 약수여야 합니다.</p><p>90의 약수는 1, 2, 3, 5, 6, 9, 10, 15, 18, 30, 45, 90으로 12개이고, ㉮와 ㉯(= 90 ÷ ㉮)가 같아지는 자연수는 없으므로 순서쌍은 모두 12쌍입니다.</p>"
  };
  P["6-2-u1-practice-39"] = {
    unit: 1, number: 39, page: 83,
    name: "세 분수와 ×, ÷로 만든 식의 값이 자연수일 때",
    prompt: "<p>세 분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>과 ×, ÷ 기호를 각각 한 번씩만 사용하여 만든 식의 값이 자연수일 때, 그 값은 얼마인가?</p>",
    answer: "3",
    solution: "<p>곱하는 두 수와 나누는 한 수를 정하면 값이 정해지므로, 나누는 수를 하나씩 정해 봅니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 4\"><span>4</span><span>27</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 3\"><span>3</span><span>16</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = 3입니다. 자연수가 되는 값은 3입니다.</p>"
  };
  P["6-2-u1-practice-40"] = {
    unit: 1, number: 40, page: 83,
    name: "수 카드로 (자연수)÷(진분수)를 만들 때 몫의 차",
    prompt: "<p>수 카드 <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">3</span> <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">5</span> <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">7</span> <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">8</span> 중에서 3장을 골라 한 번씩만 사용하여 (자연수) ÷ (진분수)를 만들려고 한다. 나눗셈의 몫이 가장 클 때와 가장 작을 때의 몫의 차를 구하세요.</p>",
    answer: "320/21 (= 15 5/21)",
    solution: "<p>(자연수) ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"나분의 가\"><span>가</span><span>나</span></span> = (자연수) × <span class=\"math-fraction\" role=\"img\" aria-label=\"가분의 나\"><span>나</span><span>가</span></span>이므로 몫을 크게 하려면 자연수와 분모 ‘나’를 크게, 분자 ‘가’를 작게 해야 합니다. 가장 큰 몫은 8 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 56\"><span>56</span><span>3</span></span>입니다.</p><p>몫을 작게 하려면 자연수와 분모를 작게, 분자를 크게 해야 하므로 가장 작은 몫은 3 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span>입니다.</p><p>차는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 56\"><span>56</span><span>3</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 24\"><span>24</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 392\"><span>392</span><span>21</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 72\"><span>72</span><span>21</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 320\"><span>320</span><span>21</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"15과 21분의 5\"><span>15</span><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 5\"><span>5</span><span>21</span></span></span>입니다.</p>"
  };
  P["6-2-u1-practice-41"] = {
    unit: 1, number: 41, page: 83,
    name: "수 카드로 (가분수)÷(가분수)를 만들 때 가장 큰 몫",
    prompt: "<p>수 카드 <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">3</span> <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">4</span> <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">5</span> <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">7</span> 을 한 번씩만 사용하여 (가분수) ÷ (가분수)를 만들려고 한다. 나눗셈의 몫이 가장 클 때의 몫을 구하세요.</p>",
    answer: "28/15 (= 1 13/15)",
    solution: "<p>카드를 두 장씩 짝지어 (큰 수)/(작은 수) 꼴의 가분수 두 개를 만들고, 큰 분수를 작은 분수로 나눌 때 몫이 더 큽니다.</p><p>짝지는 방법은 (7, 5)와 (4, 3): <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 4\"><span>4</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 21\"><span>21</span><span>20</span></span>, (7, 4)와 (5, 3): <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 21\"><span>21</span><span>20</span></span>, (7, 3)과 (5, 4): <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 28\"><span>28</span><span>15</span></span>의 세 가지입니다. 가장 큰 몫은 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 28\"><span>28</span><span>15</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 15분의 13\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 13\"><span>13</span><span>15</span></span></span>입니다.</p>"
  };
  P["6-2-u1-practice-42"] = {
    unit: 1, number: 42, page: 83,
    name: "수 카드 4장으로 (가분수)÷(진분수)를 만들 때 가장 큰 몫",
    prompt: "<p>수 카드 <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">2</span>, <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">3</span>, <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">5</span>, <span style=\"display:inline-block;border:1px solid #222;padding:0 5px;margin:0 1px;line-height:1.25\">7</span>을 한 번씩 모두 사용하여 (가분수) ÷ (진분수)를 만들려고 한다. 나눗셈의 몫이 가장 클 때의 몫을 구하세요.</p>",
    answer: "35/6 (= 5 5/6)",
    solution: "<p>카드를 두 장씩 짝지어 가분수와 진분수를 하나씩 만들고 (가분수) ÷ (진분수)의 몫을 구합니다. 가분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"b분의 a\"><span>a</span><span>b</span></span>, 진분수 <span class=\"math-fraction\" role=\"img\" aria-label=\"d분의 c\"><span>c</span><span>d</span></span>이면 몫은 <span class=\"math-fraction\" role=\"img\" aria-label=\"b × c분의 a × d\"><span>a × d</span><span>b × c</span></span>입니다.</p><p>(7, 5)와 (2, 3): <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 21\"><span>21</span><span>10</span></span>, (7, 2)와 (3, 5): <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 7\"><span>7</span><span>2</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span>, (7, 3)과 (2, 5): <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 7\"><span>7</span><span>3</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span>, (5, 3)과 (2, 7): <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span>, (5, 2)와 (3, 7): <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 5\"><span>5</span><span>2</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 3\"><span>3</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span>, (3, 2)와 (5, 7): <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 21\"><span>21</span><span>10</span></span>입니다. 가장 큰 몫은 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 35\"><span>35</span><span>6</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 6분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>입니다.</p>"
  };
  P["6-2-u1-practice-43"] = {
    unit: 1, number: 43, page: 83,
    name: "기약분수인 진분수 ㉡/㉠로 나눈 값이 4/9보다 작을 때 ㉠+㉡의 최솟값",
    prompt: "<p>㉠과 ㉡은 1부터 9까지의 서로 다른 자연수이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>은 기약분수인 진분수이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span>의 값이 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>보다 작을 때, ㉠ + ㉡의 값 중에서 가장 작은 것은 얼마인가?</p>",
    answer: "13",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8 × ㉡분의 3 × ㉠\"><span>3 × ㉠</span><span>8 × ㉡</span></span> < <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>에서 27 × ㉠ < 32 × ㉡이므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 ㉡\"><span>㉡</span><span>㉠</span></span> > <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 27\"><span>27</span><span>32</span></span>(약 0.84)입니다.</p><p>기약분수인 진분수 중 <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 27\"><span>27</span><span>32</span></span>보다 큰 것은 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 6\"><span>6</span><span>7</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 7\"><span>7</span><span>8</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>입니다. (<span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span>은 약 0.83이라 작습니다.) ㉠ + ㉡은 각각 13, 15, 17이므로 가장 작은 것은 13입니다.</p>"
  };
  P["6-2-u1-practice-44"] = {
    unit: 1, number: 44, page: 83,
    name: "세 진분수를 곱하고 나눈 값이 1일 때 세 자리 수",
    prompt: "<p>㉠, ㉡, ㉢은 1부터 9까지의 서로 다른 자연수이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉡분의 3\"><span>3</span><span>㉡</span></span>, <span class=\"math-fraction\" role=\"img\" aria-label=\"㉢분의 2\"><span>2</span><span>㉢</span></span>는 모두 진분수이다. <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"㉡분의 3\"><span>3</span><span>㉡</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"㉢분의 2\"><span>2</span><span>㉢</span></span> = 1일 때, 세 자리의 수 ㉠㉡㉢은 얼마인가?</p>",
    answer: "946",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"㉠분의 4\"><span>4</span><span>㉠</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"㉡분의 3\"><span>3</span><span>㉡</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"㉢분의 2\"><span>2</span><span>㉢</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠ × ㉡ × 2분의 4 × 3 × ㉢\"><span>4 × 3 × ㉢</span><span>㉠ × ㉡ × 2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"㉠ × ㉡분의 6 × ㉢\"><span>6 × ㉢</span><span>㉠ × ㉡</span></span> = 1이므로 ㉠ × ㉡ = 6 × ㉢입니다. 진분수이므로 ㉠은 4보다 크고, ㉡은 3보다 크고, ㉢은 2보다 큽니다.</p><p>㉠ × ㉡은 6의 배수이고, 6으로 나눈 값 ㉢이 한 자리 수이면서 ㉠, ㉡과 모두 달라야 합니다. ㉠ = 5, 6, 7, 8, 9와 ㉡ = 4, 5, 6, 7, 8, 9로 곱을 차례로 조사하면, 예를 들어 6 × 4 = 24는 ㉢ = 4가 ㉡과 같고, 9 × 6 = 54는 ㉢ = 9가 ㉠과 같아 안 됩니다.</p><p>조건에 맞는 경우는 ㉠ = 9, ㉡ = 4, ㉢ = 6 (9 × 4 = 36 = 6 × 6)뿐입니다. 따라서 ㉠㉡㉢ = 946입니다.</p>"
  };
  P["6-2-u1-practice-45"] = {
    unit: 1, number: 45, page: 83,
    name: "분모가 n×n−n꼴인 분수의 합으로 ㉮ 구하기",
    prompt: "<p>다음 식에서 ㉮에 알맞은 자연수를 구하세요.</p><p style=\"text-align:center\"><span class=\"math-fraction\" role=\"img\" aria-label=\"1을 5 곱하기 5 빼기 5분의 1 더하기 6 곱하기 6 빼기 6분의 1 더하기 계속 더하기 ㉮ 곱하기 ㉮ 빼기 ㉮분의 1 로 나눈 값\"><span>1</span><span><span class=\"math-fraction\" role=\"img\" aria-label=\"5 × 5 − 5분의 1\"><span>1</span><span>5 × 5 − 5</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"6 × 6 − 6분의 1\"><span>1</span><span>6 × 6 − 6</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"7 × 7 − 7분의 1\"><span>1</span><span>7 × 7 − 7</span></span> ⋯ + <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮ × ㉮ − ㉮분의 1\"><span>1</span><span>㉮ × ㉮ − ㉮</span></span></span></span> = 6</p>",
    answer: "12",
    solution: "<p>분모의 합이 <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>이어야 하므로 <span class=\"math-fraction\" role=\"img\" aria-label=\"5 × 5 − 5분의 1\"><span>1</span><span>5 × 5 − 5</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"6 × 6 − 6분의 1\"><span>1</span><span>6 × 6 − 6</span></span> + ⋯ + <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮ × ㉮ − ㉮분의 1\"><span>1</span><span>㉮ × ㉮ − ㉮</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>입니다.</p><p>n × n − n = n × (n − 1)이고 <span class=\"math-fraction\" role=\"img\" aria-label=\"n × (n − 1)분의 1\"><span>1</span><span>n × (n − 1)</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"n − 1분의 1\"><span>1</span><span>n − 1</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"n분의 1\"><span>1</span><span>n</span></span>이므로 이 합은 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮분의 1\"><span>1</span><span>㉮</span></span>입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮분의 1\"><span>1</span><span>㉮</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span>에서 <span class=\"math-fraction\" role=\"img\" aria-label=\"㉮분의 1\"><span>1</span><span>㉮</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 1\"><span>1</span><span>6</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span>이므로 ㉮ = 12입니다.</p>"
  };
  P["6-2-u1-practice-46"] = {
    unit: 1, number: 46, page: 84,
    name: "1 m²당 무게로 다른 넓이 유리판의 무게 구하기",
    prompt: "<p>유리판 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>m²의 무게가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 8분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>kg이라고 한다. 이 유리판 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 7분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span>m²의 무게는 몇 kg인가?</p>",
    answer: "57/7 kg (= 8 1/7 kg)",
    solution: "<p>유리판 1m²의 무게는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 8분의 3\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 19\"><span>19</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 19\"><span>19</span><span>10</span></span>(kg)입니다.</p><p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 7분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span>m²의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 19\"><span>19</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 30\"><span>30</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 57\"><span>57</span><span>7</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"8과 7분의 1\"><span>8</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 1\"><span>1</span><span>7</span></span></span>(kg)입니다.</p>"
  };
  P["6-2-u1-practice-47"] = {
    unit: 1, number: 47, page: 84,
    name: "음료수 1 L의 무게로 다른 양의 무게 구하기",
    prompt: "<p>음료수 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 9분의 4\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span></span>L의 무게를 재어 보니 7kg이었다. 이 음료수 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>L의 무게는 얼마인가?</p>",
    answer: "15/28 kg",
    solution: "<p>음료수 1L의 무게는 7 ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 9분의 4\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span></span> = 7 × <span class=\"math-fraction\" role=\"img\" aria-label=\"49분의 9\"><span>9</span><span>49</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 9\"><span>9</span><span>7</span></span>(kg)입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>L의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 9\"><span>9</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span>(kg)입니다.</p>"
  };
  P["6-2-u1-practice-48"] = {
    unit: 1, number: 48, page: 84,
    name: "휘발유 1 L로 갈 수 있는 거리로 구하기",
    prompt: "<p>휘발유 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span>L로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 2분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>km를 가는 자동차가 있다. 이 자동차는 휘발유 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>L로 몇 km를 갈 수 있는가?</p>",
    answer: "88/7 km (= 12 4/7 km)",
    solution: "<p>휘발유 1L로 갈 수 있는 거리는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 2분의 1\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 11\"><span>11</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 10\"><span>10</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 55\"><span>55</span><span>7</span></span>(km)입니다.</p><p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>L로는 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 55\"><span>55</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 8\"><span>8</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 88\"><span>88</span><span>7</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"12과 7분의 4\"><span>12</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span></span>(km)를 갈 수 있습니다.</p>"
  };
  P["6-2-u1-practice-49"] = {
    unit: 1, number: 49, page: 84,
    name: "300 km를 달린 후 남은 휘발유의 양",
    prompt: "<p>1L의 휘발유로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 4분의 1\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>km를 달리는 자동차가 있다. 출발 전 30L의 휘발유가 채워져 있었다면, 300km를 달린 후에는 얼마만큼의 휘발유가 남아 있겠는가?</p>",
    answer: "390/53 L (= 7 19/53 L)",
    solution: "<p>300km를 달리는 데 쓰는 휘발유는 300 ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"13과 4분의 1\"><span>13</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> = 300 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 53\"><span>53</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 1200\"><span>1200</span><span>53</span></span>(L)입니다.</p><p>남은 휘발유는 30 − <span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 1200\"><span>1200</span><span>53</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 1590\"><span>1590</span><span>53</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 1200\"><span>1200</span><span>53</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 390\"><span>390</span><span>53</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"7과 53분의 19\"><span>7</span><span class=\"math-fraction\" role=\"img\" aria-label=\"53분의 19\"><span>19</span><span>53</span></span></span>(L)입니다.</p>"
  };
  P["6-2-u1-practice-50"] = {
    unit: 1, number: 50, page: 84,
    name: "휘발유를 넣고 달린 후 남은 휘발유",
    prompt: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>L의 휘발유로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9과 10분의 7\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span></span>km를 달리는 자동차가 있다. 휘발유 32L를 넣은 후 291km를 달렸다면 자동차에 남은 휘발유는 몇 L인가?</p>",
    answer: "14 L",
    solution: "<p>휘발유 1L로 달리는 거리는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"9과 10분의 7\"><span>9</span><span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 7\"><span>7</span><span>10</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 97\"><span>97</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 97\"><span>97</span><span>6</span></span>(km)입니다.</p><p>291km를 달리는 데 필요한 휘발유는 291 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 97\"><span>97</span><span>6</span></span> = 291 × <span class=\"math-fraction\" role=\"img\" aria-label=\"97분의 6\"><span>6</span><span>97</span></span> = 18(L)이므로 남은 휘발유는 32 − 18 = 14(L)입니다.</p>"
  };
  P["6-2-u1-practice-51"] = {
    unit: 1, number: 51, page: 84,
    name: "하루에 일정 시간씩 일주일 동안 캘 수 있는 상자 수",
    prompt: "<p>감자 한 상자를 캐는데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>시간이 걸린다. 하루에 5시간씩 일주일 동안에는 감자를 모두 몇 상자 캘 수 있는가?</p>",
    answer: "20상자",
    solution: "<p>일주일 동안 캐는 시간은 5 × 7 = 35(시간)입니다.</p><p>한 상자를 캐는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 4분의 3\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>시간이 걸리므로 35 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 7\"><span>7</span><span>4</span></span> = 35 × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 4\"><span>4</span><span>7</span></span> = 20(상자)를 캘 수 있습니다.</p>"
  };
  P["6-2-u1-practice-52"] = {
    unit: 1, number: 52, page: 84,
    name: "페인트 양으로 칠할 수 있는 벽의 넓이",
    prompt: "<p>가로가 5m이고, 세로가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>m인 직사각형 모양의 벽을 칠하는데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>L의 페인트가 사용되었다. 같은 방법으로 칠할 때, 5L의 페인트로는 몇 m²의 벽을 칠할 수 있겠는가?</p>",
    answer: "30 m²",
    solution: "<p>벽의 넓이는 5 × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 2분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 45\"><span>45</span><span>2</span></span>(m²)이고 이것을 칠하는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>L가 듭니다.</p><p>페인트 1L로 칠하는 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 45\"><span>45</span><span>2</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 15\"><span>15</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 45\"><span>45</span><span>2</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span> = 6(m²)이므로 5L로는 6 × 5 = 30(m²)를 칠할 수 있습니다.</p>"
  };
  P["6-2-u1-practice-53"] = {
    unit: 1, number: 53, page: 84,
    name: "사다리꼴 모양 벽을 칠하는 페인트로 칠할 수 있는 넓이",
    prompt: "<div style=\"display:flex;flex-wrap:wrap;align-items:center;gap:12px\"><p style=\"flex:1 1 140px;margin:0\">오른쪽 그림과 같은 사다리꼴 모양을 칠하는 데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 20분의 11\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span></span>L의 페인트를 사용하였다. 같은 방법으로 칠할 때, <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 7분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span>L의 페인트로는 몇 m²를 칠할 수 있겠는가?</p><svg viewBox=\"0 0 690 540\" style=\"flex:0 1 250px;width:250px;max-width:100%;height:auto;display:block;margin:0 auto;font-family:inherit\" role=\"img\" aria-label=\"윗변 3 미터, 아랫변 4와 4분의 3 미터, 높이 2와 5분의 2 미터인 사다리꼴\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"118,133 465,133 605,415 52,415\" fill=\"#808080\" stroke=\"#111\" stroke-width=\"3\"/><line x1=\"200\" y1=\"133\" x2=\"200\" y2=\"415\" stroke=\"#222\" stroke-width=\"3\" stroke-dasharray=\"9 7\"/><rect x=\"200\" y=\"387\" width=\"30\" height=\"28\" fill=\"none\" stroke=\"#111\" stroke-width=\"2.5\"/><path d=\"M204 140 Q310 258 232 386\" fill=\"none\" stroke=\"#222\" stroke-width=\"2\" stroke-dasharray=\"6 6\"/><text x=\"248.44\" y=\"282.7\" text-anchor=\"start\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" stroke=\"#fff\" stroke-width=\"5\" paint-order=\"stroke\" stroke-linejoin=\"round\">2</text><text x=\"296.33000000000004\" y=\"258.76\" text-anchor=\"middle\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" stroke=\"#fff\" stroke-width=\"5\" paint-order=\"stroke\" stroke-linejoin=\"round\">2</text><line x1=\"276.80000000000007\" y1=\"268\" x2=\"315.86\" y2=\"268\" stroke=\"#111\" stroke-width=\"3\"/><text x=\"296.33000000000004\" y=\"306.64\" text-anchor=\"middle\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" stroke=\"#fff\" stroke-width=\"5\" paint-order=\"stroke\" stroke-linejoin=\"round\">5</text><text x=\"326.36\" y=\"282.7\" text-anchor=\"start\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" stroke=\"#fff\" stroke-width=\"5\" paint-order=\"stroke\" stroke-linejoin=\"round\">m</text><text x=\"285\" y=\"92\" text-anchor=\"middle\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" >3 m</text><path d=\"M120 128 Q150 100 238 94\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><path d=\"M464 128 Q430 100 352 94\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><text x=\"278.44\" y=\"492.7\" text-anchor=\"start\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" >4</text><text x=\"326.33000000000004\" y=\"468.76\" text-anchor=\"middle\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" >3</text><line x1=\"306.80000000000007\" y1=\"478\" x2=\"345.86\" y2=\"478\" stroke=\"#111\" stroke-width=\"3\"/><text x=\"326.33000000000004\" y=\"516.64\" text-anchor=\"middle\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" >4</text><text x=\"356.36\" y=\"492.7\" text-anchor=\"start\" font-size=\"42\" fill=\"#111\" style=\"font-family:inherit\" >m</text><path d=\"M56 422 Q80 462 210 482\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/><path d=\"M602 422 Q580 460 445 482\" fill=\"none\" stroke=\"#555\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/></svg></div>",
    answer: "156/7 m² (= 22 2/7 m²)",
    solution: "<p>사다리꼴의 넓이는 (3 + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 4분의 3\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>) × <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 31\"><span>31</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 93\"><span>93</span><span>10</span></span>(m²)입니다.</p><p>페인트 1L로 칠하는 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 93\"><span>93</span><span>10</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 20분의 11\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 11\"><span>11</span><span>20</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 93\"><span>93</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"31분의 20\"><span>20</span><span>31</span></span> = 6(m²)입니다.</p><p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 7분의 5\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span></span>L로는 6 × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 26\"><span>26</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 156\"><span>156</span><span>7</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"22과 7분의 2\"><span>22</span><span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span></span>(m²)를 칠할 수 있습니다.</p>"
  };
  P["6-2-u1-practice-54"] = {
    unit: 1, number: 54, page: 85,
    name: "벽 넓이에 따라 달라지는 페인트 칠하는 시간",
    prompt: "<p>넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 6분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span>m²인 벽면에 페인트를 칠하는데 5분 15초가 걸린다. 같은 빠르기로 넓이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"23과 3분의 1\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>m²인 벽면에 페인트를 칠하는데 걸리는 시간은 몇 분인가?</p>",
    answer: "21분",
    solution: "<p>5분 15초 = 5<span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>분 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span>분이므로 1m²를 칠하는 데 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"5과 6분의 5\"><span>5</span><span class=\"math-fraction\" role=\"img\" aria-label=\"6분의 5\"><span>5</span><span>6</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 21\"><span>21</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"35분의 6\"><span>6</span><span>35</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span>(분)이 걸립니다.</p><p><span class=\"math-mixed-number\" role=\"img\" aria-label=\"23과 3분의 1\"><span>23</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>m²를 칠하는 데는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 9\"><span>9</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 70\"><span>70</span><span>3</span></span> = 21(분)이 걸립니다.</p>"
  };
  P["6-2-u1-practice-55"] = {
    unit: 1, number: 55, page: 85,
    name: "정사각형 유리판의 무게로 다른 넓이의 무게 구하기",
    prompt: "<p>한 변의 길이가 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>m인 정사각형 모양 유리판의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>kg이다. 이 유리판 <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 10\"><span>10</span><span>21</span></span>m²의 무게는 몇 kg인지 기약분수로 나타내세요. (단, 유리판의 두께는 일정하다.)</p>",
    answer: "5/8 kg",
    solution: "<p>유리판의 넓이는 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span>(m²)이고 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span>kg입니다. 1m²의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 4\"><span>4</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 7\"><span>7</span><span>12</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 9\"><span>9</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 21\"><span>21</span><span>16</span></span>(kg)입니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 10\"><span>10</span><span>21</span></span>m²의 무게는 <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 21\"><span>21</span><span>16</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"21분의 10\"><span>10</span><span>21</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"16분의 10\"><span>10</span><span>16</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>(kg)입니다.</p>"
  };
  P["6-2-u1-practice-56"] = {
    unit: 1, number: 56, page: 85,
    name: "기름을 사용한 빠르기로 남은 기름을 다 쓰는 시간",
    prompt: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 81\"><span>81</span><span>5</span></span>L 들이 기름통에 기름을 가득 채운 다음 <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>시간 동안 사용한 후 남은 기름의 양을 다시 재었더니 5L였다. 같은 빠르기로 남은 기름을 다 사용하는 데 걸리는 시간은 몇 시간인가?</p>",
    answer: "25/63시간",
    solution: "<p><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span>시간 동안 사용한 기름은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 81\"><span>81</span><span>5</span></span> − 5 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 56\"><span>56</span><span>5</span></span>(L)입니다.</p><p>1시간에 사용하는 기름은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 56\"><span>56</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 8\"><span>8</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 56\"><span>56</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 9\"><span>9</span><span>8</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 63\"><span>63</span><span>5</span></span>(L)이므로 남은 5L를 다 쓰는 데는 5 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 63\"><span>63</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"63분의 25\"><span>25</span><span>63</span></span>(시간)이 걸립니다.</p>"
  };
  P["6-2-u1-practice-57"] = {
    unit: 1, number: 57, page: 85,
    name: "서비스별 요금으로 오늘 이용한 요금 구하기",
    prompt: "<p>태희가 이용하는 휴대 전화 요금제의 서비스별 요금이다. 태희는 오늘 10분 동안 친구와 통화하고 데이터를 5MB 사용하였다. 오늘 태희가 이용한 요금을 구하세요. (단, 1MB는 1024KB이다.)</p><table style=\"border-collapse:collapse;margin:12px auto;text-align:center;font-size:inherit\"><tr><td style=\"border:1px solid #222;background:#d9d9d9;padding:6px 14px;min-width:70px\"></td><td style=\"border:1px solid #222;background:#d9d9d9;padding:6px 14px;font-weight:700\">음성 통화</td><td style=\"border:1px solid #222;background:#d9d9d9;padding:6px 14px;font-weight:700\">데이터 사용</td></tr><tr><td style=\"border:1px solid #222;background:#d9d9d9;padding:6px 14px;font-weight:700\">사용량</td><td style=\"border:1px solid #222;padding:6px 14px\"><span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> 분</td><td style=\"border:1px solid #222;padding:6px 14px\"><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> KB</td></tr><tr><td style=\"border:1px solid #222;background:#d9d9d9;padding:6px 14px;font-weight:700\">사용 요금</td><td style=\"border:1px solid #222;padding:6px 14px\">240 원</td><td style=\"border:1px solid #222;padding:6px 14px\"><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> 원</td></tr></table>",
    answer: "1920원",
    solution: "<p>통화 요금: <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 4분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>분에 240원이므로 10분은 10 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 15\"><span>15</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span>(배)이고, 240 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 8\"><span>8</span><span>3</span></span> = 640(원)입니다.</p><p>데이터 요금: 5MB = 5 × 1024 = 5120(KB)이고, <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>KB에 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span>원이므로 5120 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span> = 10240(배), <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 1\"><span>1</span><span>8</span></span> × 10240 = 1280(원)입니다.</p><p>따라서 요금은 640 + 1280 = 1920(원)입니다.</p>"
  };
  P["6-2-u1-practice-58"] = {
    unit: 1, number: 58, page: 85,
    name: "타고 남은 양초가 다 타는 데 걸리는 시간",
    prompt: "<p>길이가 14cm인 양초에 불을 붙이고 4분이 지난 후 남은 양초의 길이를 재어 보니 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"12과 5분의 3\"><span>12</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>cm였다. 양초가 같은 빠르기로 탈 때 남은 양초가 다 타는 데 걸리는 시간은 몇 분인지 구하세요. (양초는 일정한 빠르기로 탄다.)</p>",
    answer: "36분",
    solution: "<p>4분 동안 탄 길이는 14 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"12과 5분의 3\"><span>12</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 5분의 2\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span>(cm)이므로 1분에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7\"><span>7</span><span>5</span></span> ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 7\"><span>7</span><span>20</span></span>(cm)씩 탑니다.</p><p>남은 양초 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 63\"><span>63</span><span>5</span></span>cm가 다 타는 데는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 63\"><span>63</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"20분의 7\"><span>7</span><span>20</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 63\"><span>63</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 20\"><span>20</span><span>7</span></span> = 36(분)이 걸립니다.</p>"
  };
  P["6-2-u1-practice-59"] = {
    unit: 1, number: 59, page: 85,
    name: "알코올램프의 남은 알코올이 모두 타는 시간",
    prompt: "<p>160mL의 알코올이 들어있는 알코올램프에 불을 붙이고 4분이 지났을 때 남은 알코올의 양이 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"140과 5분의 4\"><span>140</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span>mL이었다. 남은 알코올이 모두 연소 되는 데 걸리는 시간은 몇 분 몇 초인가? (단, 연소 되는 알코올의 양은 일정하다.)</p>",
    answer: "29분 20초",
    solution: "<p>4분 동안 연소된 알코올은 160 − <span class=\"math-mixed-number\" role=\"img\" aria-label=\"140과 5분의 4\"><span>140</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"19과 5분의 1\"><span>19</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 96\"><span>96</span><span>5</span></span>(mL)이므로 1분에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 96\"><span>96</span><span>5</span></span> ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 24\"><span>24</span><span>5</span></span>(mL)씩 연소됩니다.</p><p>남은 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 704\"><span>704</span><span>5</span></span>mL가 모두 연소되는 데는 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 704\"><span>704</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 24\"><span>24</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 88\"><span>88</span><span>3</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"29과 3분의 1\"><span>29</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>(분)이 걸립니다. <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>분 = 20초이므로 29분 20초입니다.</p>"
  };
  P["6-2-u1-practice-60"] = {
    unit: 1, number: 60, page: 85,
    name: "소희와 성겸이가 한 시간 동안 간 거리의 차",
    prompt: "<p>자전거로 소희는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 3\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span>km를 가는데 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>시간이 걸렸고, 성겸이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>km를 가는데 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span>시간이 걸렸다. 이와 같은 빠르기로 소희와 성겸이가 같은 곳에서 출발하여 같은 방향으로 한 시간 동안 쉬지 않고 자전거를 타고 간다면 누가 몇 km 더 멀리 가겠는가?</p>",
    answer: "소희, 67/24 km (= 2 19/24 km)",
    solution: "<p>소희는 1시간에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"6과 4분의 3\"><span>6</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 27\"><span>27</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 3\"><span>3</span><span>2</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 81\"><span>81</span><span>8</span></span>(km)를 갑니다.</p><p>성겸이는 1시간에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 5분의 2\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 22\"><span>22</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 5\"><span>5</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 22\"><span>22</span><span>3</span></span>(km)를 갑니다.</p><p><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 81\"><span>81</span><span>8</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 22\"><span>22</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 243\"><span>243</span><span>24</span></span> − <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 176\"><span>176</span><span>24</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 67\"><span>67</span><span>24</span></span>이므로 소희가 <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 67\"><span>67</span><span>24</span></span>km 더 멀리 갑니다.</p>"
  };
  P["6-2-u1-practice-61"] = {
    unit: 1, number: 61, page: 85,
    name: "터널을 지나는 기차가 30분 동안 달리는 거리",
    prompt: "<p>길이가 32m인 기차가 길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"69과 4분의 1\"><span>69</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>m인 터널을 통과하는데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 8분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span>초가 걸렸다. 이 기차가 같은 빠르기로 30분 동안 달리는 거리는 몇 km인가?</p>",
    answer: "54 km",
    solution: "<p>기차가 터널을 완전히 통과하는 동안 달린 거리는 32 + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"69과 4분의 1\"><span>69</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"101과 4분의 1\"><span>101</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 405\"><span>405</span><span>4</span></span>(m)입니다.</p><p>1초에 달리는 거리는 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 405\"><span>405</span><span>4</span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 8분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 3\"><span>3</span><span>8</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 405\"><span>405</span><span>4</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"27분의 8\"><span>8</span><span>27</span></span> = 30(m)입니다.</p><p>30분 = 1800초이므로 30 × 1800 = 54000(m) = 54(km)입니다.</p>"
  };
  P["6-2-u1-practice-62"] = {
    unit: 1, number: 62, page: 86,
    name: "철교를 건너는 기차가 8분 동안 달리는 거리",
    prompt: "<p>길이가 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"90과 5분의 2\"><span>90</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>m인 기차가 1400m 길이의 철교를 완전히 건너는데 3분 36초가 걸렸다. 이 기차가 같은 빠르기로 8분을 달린다면 몇 m를 가겠는가?</p>",
    answer: "3312 m",
    solution: "<p>철교를 건너는 동안 달린 거리는 1400 + <span class=\"math-mixed-number\" role=\"img\" aria-label=\"90과 5분의 2\"><span>90</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1490과 5분의 2\"><span>1490</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7452\"><span>7452</span><span>5</span></span>(m)입니다.</p><p>3분 36초 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"3과 5분의 3\"><span>3</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 3\"><span>3</span><span>5</span></span></span>분 = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span>분이므로 1분에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 7452\"><span>7452</span><span>5</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 18\"><span>18</span><span>5</span></span> = 414(m)를 달리고, 8분 동안에는 414 × 8 = 3312(m)를 갑니다.</p>"
  };
  P["6-2-u1-practice-63"] = {
    unit: 1, number: 63, page: 86,
    name: "서로 마주 보고 걸을 때 3시간 후의 거리",
    prompt: "<p>준수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 2\"><span>2</span><span>15</span></span>시간 동안 720m를 걷고 민지는 25시간에 12.25km를 걷는다고 한다. 두 사람이 동시에 출발하여 18km의 거리를 서로 마주 보고 걸으면 3시간 후에 두 사람 사이의 거리는 몇 km인가?</p>",
    answer: "0.33 km",
    solution: "<p>준수는 1시간에 0.72 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 2\"><span>2</span><span>15</span></span> = 5.4(km)를 걷고, 민지는 1시간에 12.25 ÷ 25 = 0.49(km)를 걷습니다.</p><p>두 사람은 1시간에 5.4 + 0.49 = 5.89(km)씩 가까워지므로 3시간 동안 5.89 × 3 = 17.67(km)가 줄어듭니다.</p><p>따라서 3시간 후 두 사람 사이의 거리는 18 − 17.67 = 0.33(km)입니다.</p>"
  };
  P["6-2-u1-practice-64"] = {
    unit: 1, number: 64, page: 86,
    name: "반대 방향으로 걸어 10 km 떨어질 때까지의 시간",
    prompt: "<p>서윤이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span>km를 가는데 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 3분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span>시간이 걸리고, 태곤이는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 9분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span>km를 가는데 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span>시간이 걸린다. 이 빠르기로 두 사람이 같은 곳에서 동시에 출발하여 반대 방향으로 쉬지 않고 갔을 때, 두 사람 사이의 거리가 10km가 될 때까지 걸리는 시간을 분수로 나타내세요.</p>",
    answer: "2 88/181시간",
    solution: "<p>서윤이는 1시간에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 5분의 2\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 2\"><span>2</span><span>5</span></span></span> ÷ <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 3분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 12\"><span>12</span><span>5</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span>(km), 태곤이는 1시간에 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 9분의 7\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 7\"><span>7</span><span>9</span></span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 16\"><span>16</span><span>9</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 5\"><span>5</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 20\"><span>20</span><span>9</span></span>(km)를 갑니다.</p><p>반대 방향으로 가므로 1시간에 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 9\"><span>9</span><span>5</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"9분의 20\"><span>20</span><span>9</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 181\"><span>181</span><span>45</span></span>(km)씩 멀어집니다.</p><p>10km가 되는 데 걸리는 시간은 10 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"45분의 181\"><span>181</span><span>45</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"181분의 450\"><span>450</span><span>181</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 181분의 88\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"181분의 88\"><span>88</span><span>181</span></span></span>(시간)입니다.</p>"
  };
  P["6-2-u1-practice-65"] = {
    unit: 1, number: 65, page: 86,
    name: "구간마다 속력이 다를 때 한 시간에 간 평균 거리",
    prompt: "<p>희원이는 9km의 거리를 가는 데 처음에는 그 거리의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>을 시속 4km로 걷고 다음에는 처음 걸은 거리의 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span>을 시속 8km로 달렸다. 그리고 남은 거리를 시속 4km로 걸었다. 희원이는 한 시간에 몇 km씩 간 셈인가?</p>",
    answer: "288/71 km (= 4 4/71 km)",
    solution: "<p>처음 걸은 거리는 9 × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> = 3(km), 달린 거리는 3 × <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 1\"><span>1</span><span>12</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>(km), 남은 거리는 9 − 3 − <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 23\"><span>23</span><span>4</span></span>(km)입니다.</p><p>걸린 시간은 3 ÷ 4 + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span> ÷ 8 + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 23\"><span>23</span><span>4</span></span> ÷ 4 = <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 24\"><span>24</span><span>32</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 1\"><span>1</span><span>32</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 46\"><span>46</span><span>32</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 71\"><span>71</span><span>32</span></span>(시간)입니다.</p><p>한 시간에 간 거리는 9 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"32분의 71\"><span>71</span><span>32</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"71분의 288\"><span>288</span><span>71</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 71분의 4\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"71분의 4\"><span>4</span><span>71</span></span></span>(km)입니다.</p>"
  };
  P["6-2-u1-practice-66"] = {
    unit: 1, number: 66, page: 86,
    name: "동화책을 읽고 남은 쪽수로 전체 쪽수 구하기",
    prompt: "<p>선균이는 동화책을 어제는 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span>를 읽었고, 오늘은 어제 읽고 남은 부분의 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>을 읽었더니 45쪽이 남았다. 이 동화책은 모두 몇 쪽인가?</p>",
    answer: "84쪽",
    solution: "<p>어제 읽고 남은 부분은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 2\"><span>2</span><span>7</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span>입니다.</p><p>오늘 그 <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span>을 읽었으니 남은 부분은 <span class=\"math-fraction\" role=\"img\" aria-label=\"7분의 5\"><span>5</span><span>7</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span>이고, 이것이 45쪽이므로 전체는 45 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"28분의 15\"><span>15</span><span>28</span></span> = 84(쪽)입니다.</p>"
  };
  P["6-2-u1-practice-67"] = {
    unit: 1, number: 67, page: 86,
    name: "색 테이프를 쓰고 남은 길이로 산 길이 구하기",
    prompt: "<p>정현이는 색 테이프를 사서 전체의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>로 선물을 포장하고, 나머지의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>로 리본을 만들었더니 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>m가 남았다. 정현이가 산 색 테이프는 몇 m인가?</p>",
    answer: "9/8 m (= 1 1/8 m)",
    solution: "<p>선물을 포장하고 남은 것은 전체의 1 − <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span>입니다.</p><p>그 중 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>로 리본을 만들고 남은 것은 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 1\"><span>1</span><span>3</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 4\"><span>4</span><span>5</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span>이고, 이것이 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span>m이므로 전체는 <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"15분의 4\"><span>4</span><span>15</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"10분의 3\"><span>3</span><span>10</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 15\"><span>15</span><span>4</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 9\"><span>9</span><span>8</span></span>(m)입니다.</p>"
  };
  P["6-2-u1-practice-68"] = {
    unit: 1, number: 68, page: 86,
    name: "어머니, 누나, 동생 나이의 합으로 누나 나이 구하기",
    prompt: "<p>어머니, 누나, 동생 세 사람의 나이의 합은 85살이다. 어머니의 나이는 누나 나이의 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>배이고, 어머니와 누나의 나이 차는 동생 나이의 2배이다. 이때 누나의 나이는 몇 살인가?</p>",
    answer: "20살",
    solution: "<p>누나의 나이를 1로 보면 어머니는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>이고, 어머니와 누나의 나이 차는 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> − 1 = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span>입니다.</p><p>동생의 나이는 그 차의 <span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span>이므로 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"1과 2분의 1\"><span>1</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> ÷ 2 = <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span>입니다. 세 사람의 나이의 합은 <span class=\"math-mixed-number\" role=\"img\" aria-label=\"2과 2분의 1\"><span>2</span><span class=\"math-fraction\" role=\"img\" aria-label=\"2분의 1\"><span>1</span><span>2</span></span></span> + 1 + <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 3\"><span>3</span><span>4</span></span> = <span class=\"math-mixed-number\" role=\"img\" aria-label=\"4과 4분의 1\"><span>4</span><span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 1\"><span>1</span><span>4</span></span></span>이고 이것이 85살이므로 누나의 나이는 85 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"4분의 17\"><span>17</span><span>4</span></span> = 20(살)입니다.</p>"
  };
  P["6-2-u1-practice-69"] = {
    unit: 1, number: 69, page: 86,
    name: "세 수의 합과 비율 관계로 둘째 수 구하기",
    prompt: "<p>합이 98인 세 수가 있다. 첫째 수는 둘째 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span>이고 둘째 수는 셋째 수의 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>일 때, 둘째 수는 얼마인가?</p>",
    answer: "30",
    solution: "<p>셋째 수를 1로 보면 둘째 수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span>, 첫째 수는 <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> × <span class=\"math-fraction\" role=\"img\" aria-label=\"3분의 2\"><span>2</span><span>3</span></span> = <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span>입니다.</p><p>세 수의 합은 <span class=\"math-fraction\" role=\"img\" aria-label=\"12분의 5\"><span>5</span><span>12</span></span> + <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> + 1 = <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 49\"><span>49</span><span>24</span></span>이고 이것이 98이므로 셋째 수는 98 ÷ <span class=\"math-fraction\" role=\"img\" aria-label=\"24분의 49\"><span>49</span><span>24</span></span> = 48입니다. 둘째 수는 48 × <span class=\"math-fraction\" role=\"img\" aria-label=\"8분의 5\"><span>5</span><span>8</span></span> = 30입니다.</p>"
  };
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-16: 6-2 심화 확인학습 원문 데이터. 항목 형식과 규칙은 source-6-2-simhwa-practice.js 머리말과 작업 지시서를 본다.
// 이 파일(P2): PDF 87~95쪽 = 1단원 확인학습 70~106번, 2단원 확인학습 1~32번.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA62_PRACTICE = root.HSE_SIMHWA62_PRACTICE || {};

  // ---------- 마크업 도우미 ----------
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const mx = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n, d)}</span>`;
  const p = (...a) => a.map(x => `<p>${x}</p>`).join("");
  const frame = (body, round) => `<div style="border:1.4px solid #222;border-radius:${round ? 8 : 2}px;padding:8px 18px;margin:8px auto;width:fit-content;max-width:100%;box-sizing:border-box">${body}</div>`;
  const bx = t => `<span style="display:inline-block;min-width:1.7em;height:1.7em;line-height:1.7em;text-align:center;border:1.4px solid #222;box-sizing:border-box;vertical-align:middle;margin:0 1px">${t === undefined ? "" : t}</span>`;
  const cols = (...a) => `<div style="display:flex;flex-wrap:wrap;gap:6px 40px;margin:6px 0">${a.map(x => `<span>${x}</span>`).join("")}</div>`;

  // ---------- 그림 도우미 ----------
  const ST = "stroke:#222;stroke-width:1.3px";
  const DOT = "fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:1.5 2.5";
  const DASH = "fill:none;stroke:#222;stroke-width:1px;stroke-dasharray:4 3";
  const GRAY = "#c9c9c9";
  const svg = (w, h, label, body, max) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max || w}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, a, sz) => `<text x="${x}" y="${y}" text-anchor="${a || "middle"}" font-size="${sz || 14}" fill="#222" style="font-family:inherit">${t}</text>`;
  const L = (x1, y1, x2, y2, s) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="${s || ST}"/>`;
  const R = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill || "#fff"}" stroke="#222" stroke-width="1.3"/>`;
  const PL = d => `<path d="${d}" fill="none" stroke="#222" stroke-width="1"/>`; // 직각 표시 등 가는 실선
  // 그림 안의 대분수 (가운데 정렬 기준 x, 기준선 y)
  const sMix = (x, y, w, n, d, unit) => {
    const ws = String(w).length * 8, fw = String(d).length > 1 ? 16 : 10, tw = ws + fw + 4 + (unit ? unit.length * 8 + 2 : 0), x0 = x - tw / 2, fx = x0 + ws + 2 + fw / 2;
    return T(x0, y + 5, w, "start", 14) + T(fx, y - 3, n, "middle", 12) + L(fx - fw / 2, y, fx + fw / 2, y, "stroke:#222;stroke-width:1px") + T(fx, y + 13, d, "middle", 12) + (unit ? T(fx + fw / 2 + 3, y + 5, unit, "start", 14) : "");
  };
  // 점 a에서 점 b 방향의 길이 k짜리 벡터
  const toward = (a, b, k) => { const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy); return [dx / n * k, dy / n * k]; };
  // 꼭짓점 v에서 두 방향 a, b로 이루어진 직각 표시(한 변 k)
  const rightMark = (v, a, b, k) => { const u1 = toward(v, a, k || 8), u2 = toward(v, b, k || 8), f = n => +n.toFixed(1); return PL(`M${f(v[0] + u1[0])} ${f(v[1] + u1[1])}L${f(v[0] + u1[0] + u2[0])} ${f(v[1] + u1[1] + u2[1])}L${f(v[0] + u2[0])} ${f(v[1] + u2[1])}`); };

  // =====================================================================
  // 1단원 분수의 나눗셈 (PDF 87~91쪽, 교재 89~93쪽)
  // =====================================================================
  P["6-2-u1-practice-70"] = {
    unit: 1, number: 70, page: 87, name: "낮의 길이가 밤의 길이의 분수일 때 낮의 시간",
    prompt: p(`어떤 날 낮의 길이는 밤의 길이의 ${ff(9, 11)}였다. 이날 낮의 길이는 몇 시간 몇 분인가?`),
    answer: "10시간 48분",
    solution: p(`하루는 24시간이고 낮의 길이가 밤의 길이의 ${ff(9, 11)}이므로, 밤을 11칸, 낮을 9칸으로 놓으면 하루는 20칸입니다.`, `낮은 하루의 ${ff(9, 20)}이므로 24 × ${ff(9, 20)} = ${mx(10, 4, 5)}(시간)이고, ${ff(4, 5)}시간은 48분이므로 10시간 48분입니다.`)
  };

  P["6-2-u1-practice-71"] = {
    unit: 1, number: 71, page: 87, name: "사용하고 남은 돈의 합으로 처음 가지고 있던 돈 구하기",
    prompt: p(`효준이가 가지고 있던 돈은 주아가 가지고 있던 돈의 2배였다. 효준이는 가지고 있던 돈의 ${ff(1, 2)}을 사용하고, 주아는 가지고 있던 돈의 ${ff(1, 3)}을 사용했다. 두 사람이 사용하고 남은 돈의 합이 8500원이라면, 처음에 효준이가 가지고 있던 돈은 얼마인가?`),
    answer: "10200원",
    solution: p(`주아가 처음 가지고 있던 돈을 1로 놓으면 효준이는 2입니다. 남은 돈은 효준이가 2 × ${ff(1, 2)} = 1, 주아가 1 × ${ff(2, 3)} = ${ff(2, 3)}이므로 합은 ${mx(1, 2, 3)}입니다.`, `${mx(1, 2, 3)}(= ${ff(5, 3)})이 8500원이므로 1은 8500 ÷ ${ff(5, 3)} = 5100(원)이고, 효준이의 처음 돈은 2배인 10200원입니다.`)
  };

  P["6-2-u1-practice-72"] = {
    unit: 1, number: 72, page: 87, name: "세 과목의 평균으로 수학 점수 구하기",
    prompt: p(`규원이의 국어 점수는 수학 점수의 ${mx(1, 1, 10)}배이고 과학 점수는 국어 점수의 ${ff(3, 4)}배이다. 수학, 국어, 과학 세 과목의 평균이 78점이라면 수학 점수는 몇 점인가?`),
    answer: "80점",
    solution: p(`수학 점수를 1로 놓으면 국어는 ${ff(11, 10)}, 과학은 ${ff(11, 10)} × ${ff(3, 4)} = ${ff(33, 40)}입니다. 세 과목의 합은 1 + ${ff(11, 10)} + ${ff(33, 40)} = ${ff(117, 40)}입니다.`, `세 과목의 점수의 합은 78 × 3 = 234(점)이므로 수학 점수는 234 ÷ ${ff(117, 40)} = 80(점)입니다.`)
  };

  const fig73 = svg(190, 200, "세 원 가, 나, 다가 서로 겹쳐 있는 그림. 원 가와 다가 겹친 부분이 ㉠, 원 가와 나가 겹친 부분이 ㉡입니다.",
    `<defs><clipPath id="s62p73a"><circle cx="71.5" cy="55" r="42"/></clipPath></defs>` +
    `<circle cx="55" cy="132" r="52" fill="#ececec" style="${ST}"/>` +
    `<circle cx="122.6" cy="33" r="30" fill="#fff" style="${ST}"/>` +
    `<circle cx="71.5" cy="55" r="42" fill="#bdbdbd" style="${ST}"/>` +
    `<circle cx="122.6" cy="33" r="30" fill="#7a7a7a" clip-path="url(#s62p73a)"/>` +
    `<circle cx="55" cy="132" r="52" fill="#7a7a7a" clip-path="url(#s62p73a)"/>` +
    `<circle cx="71.5" cy="55" r="42" fill="none" style="${ST}"/><circle cx="122.6" cy="33" r="30" fill="none" style="${ST}"/><circle cx="55" cy="132" r="52" fill="none" style="${ST}"/>` +
    T(58, 52, "가", "middle", 15) + T(55, 150, "나", "middle", 15) + T(133, 30, "다", "middle", 15) + T(102, 46, "㉠", "middle", 13) + T(64, 93, "㉡", "middle", 13), 190);
  P["6-2-u1-practice-73"] = {
    unit: 1, number: 73, page: 87, name: "겹친 세 원의 넓이 비교",
    prompt: p(`오른쪽 그림과 같이 세 원 가, 나, 다가 서로 겹쳐져 있다. ㉠의 넓이는 원 다의 넓이의 ${ff(2, 5)}이고, ㉡의 넓이는 원 나의 넓이의 ${ff(1, 7)}이다. ㉠과 ㉡의 넓이가 같다면 원 다의 넓이는 원 나의 넓이의 몇 배인가?`) + fig73,
    answer: "5/14배",
    solution: p(`㉠과 ㉡의 넓이가 같으므로 (원 다의 넓이) × ${ff(2, 5)} = (원 나의 넓이) × ${ff(1, 7)}입니다.`, `원 나의 넓이를 1로 놓으면 (원 다의 넓이) = ${ff(1, 7)} ÷ ${ff(2, 5)} = ${ff(1, 7)} × ${ff(5, 2)} = ${ff(5, 14)}입니다. 따라서 원 다의 넓이는 원 나의 넓이의 ${ff(5, 14)}배입니다.`)
  };

  P["6-2-u1-practice-74"] = {
    unit: 1, number: 74, page: 87, name: "학생 수 변화로 올해 남학생 수 구하기",
    prompt: p(`서현이네 학교 6학년 학생 수는 작년에 280명에서 올해는 250명으로 줄었다. 올해 남학생 수는 작년과 같고, 올해 여학생 수는 작년 여학생 수의 ${ff(6, 29)}만큼 줄었다. 올해 6학년 남학생은 몇 명인가?`),
    answer: "135명",
    solution: p(`줄어든 학생 수는 280 − 250 = 30(명)이고, 이는 모두 여학생이 줄어든 수입니다. 작년 여학생 수의 ${ff(6, 29)}이 30명이므로 작년 여학생은 30 ÷ ${ff(6, 29)} = 145(명)입니다.`, `남학생 수는 작년과 올해가 같으므로 280 − 145 = 135(명)입니다.`)
  };

  P["6-2-u1-practice-75"] = {
    unit: 1, number: 75, page: 87, name: "걷고 기차 타고 남은 거리가 버스일 때 전체 거리",
    prompt: p(`정혜는 가족과 함께 할머니 댁에 갔다. 집에서 할머니 댁까지 거리의 ${ff(1, 24)}은 걸어서 가고 나머지의 ${ff(7, 11)}은 기차를 타고 갔다. 걷고 기차를 탄 거리를 뺀 나머지 23 km는 버스를 타고 갔다면 집에서 할머니 댁까지의 거리는 몇 km인가?`),
    answer: "66 km",
    solution: p(`전체 거리를 1로 놓으면 걸은 거리를 뺀 나머지는 ${ff(23, 24)}입니다. 기차를 탄 거리는 그 나머지의 ${ff(7, 11)}이므로, 버스를 탄 거리는 나머지의 ${ff(4, 11)}입니다.`, `버스를 탄 거리는 ${ff(23, 24)} × ${ff(4, 11)} = ${ff(23, 66)}이고 이것이 23 km이므로 전체 거리는 23 ÷ ${ff(23, 66)} = 66(km)입니다.`)
  };

  P["6-2-u1-practice-76"] = {
    unit: 1, number: 76, page: 87, name: "한 변은 늘이고 다른 변은 줄인 직사각형의 넓이 비교",
    prompt: p(`직사각형의 한 변의 길이는 ${ff(3, 4)}만큼 늘이고, 다른 한 변의 길이는 ${ff(2, 7)}만큼 줄여서 새로운 직사각형을 만들었다면, 나중 직사각형의 넓이는 처음 직사각형 넓이의 몇 배인가?`),
    answer: "5/4배",
    solution: p(`${ff(3, 4)}만큼 늘이면 처음 길이의 1 + ${ff(3, 4)} = ${ff(7, 4)}(배)가 되고, ${ff(2, 7)}만큼 줄이면 1 − ${ff(2, 7)} = ${ff(5, 7)}(배)가 됩니다.`, `직사각형의 넓이는 (가로) × (세로)이므로 ${ff(7, 4)} × ${ff(5, 7)} = ${ff(5, 4)}(배)입니다.`)
  };

  P["6-2-u1-practice-77"] = {
    unit: 1, number: 77, page: 87, name: "남학생과 여학생 수의 증감으로 작년 남학생 수 구하기",
    prompt: p(`정원이네 학교의 작년 학생 수는 1660명이었다. 올해는 작년과 비교하여 남학생은 ${ff(1, 6)}만큼 늘고, 여학생은 ${ff(1, 5)}만큼 줄어 전체 학생 수는 1680명이 되었다. 정원이네 학교의 작년 남학생 수를 구하세요.`),
    answer: "960명",
    solution: p(`작년 남학생 수를 □명이라 하면 여학생은 (1660 − □)명입니다. 올해는 □ × ${ff(7, 6)} + (1660 − □) × ${ff(4, 5)} = 1680입니다.`, `1660 × ${ff(4, 5)} = 1328이므로 □ × (${ff(7, 6)} − ${ff(4, 5)}) = 1680 − 1328 = 352, 즉 □ × ${ff(11, 30)} = 352이고 □ = 352 ÷ ${ff(11, 30)} = 960(명)입니다. (확인: 남학생 960 × ${ff(7, 6)} = 1120, 여학생 700 × ${ff(4, 5)} = 560, 1120 + 560 = 1680)`)
  };

  P["6-2-u1-practice-78"] = {
    unit: 1, number: 78, page: 88, name: "남학생·여학생 수 조건으로 전교생 수 구하기",
    prompt: p(`종훈이네 학교 남학생 수는 전교생의 ${ff(5, 9)}보다 130명이 더 많고, 여학생 수는 전교생의 ${ff(2, 7)}보다 20명이 더 많다. 종훈이네 학교 전교생은 모두 몇 명인가?`),
    answer: "945명",
    solution: p(`전교생을 1로 놓으면 남학생과 여학생 수의 합이 전교생이므로 1 = ${ff(5, 9)} + ${ff(2, 7)} + (130 + 20)명입니다.`, `${ff(5, 9)} + ${ff(2, 7)} = ${ff(53, 63)}이므로 150명은 전교생의 1 − ${ff(53, 63)} = ${ff(10, 63)}입니다. 따라서 전교생은 150 ÷ ${ff(10, 63)} = 945(명)입니다.`)
  };

  P["6-2-u1-practice-79"] = {
    unit: 1, number: 79, page: 88, name: "공이 두 번 튀어 오를 때까지 움직인 거리",
    prompt: p(`공을 아래로 떨어뜨렸더니 첫 번째에는 떨어진 높이의 ${ff(5, 8)}만큼 튀어 오른 후 두 번째에는 떨어진 높이의 ${ff(3, 5)}만큼 튀어 올랐다. 두 번째에 튀어 오른 높이가 ${mx(44, 1, 4)} cm라면, 공을 아래로 떨어뜨린 후 두 번 튀어 올랐을 때까지 이 공이 움직인 거리를 구하세요.`),
    answer: "309 3/4 cm",
    solution: p(`처음 떨어뜨린 높이를 1로 놓으면 첫 번째에 튀어 오른 높이는 ${ff(5, 8)}, 두 번째에 튀어 오른 높이는 ${ff(5, 8)} × ${ff(3, 5)} = ${ff(3, 8)}입니다. ${ff(3, 8)}이 ${mx(44, 1, 4)} cm이므로 처음 높이는 ${ff(177, 4)} ÷ ${ff(3, 8)} = 118(cm)입니다.`, `공이 움직인 거리는 (내려온 118) + (올라간 118 × ${ff(5, 8)}) + (내려온 118 × ${ff(5, 8)}) + (올라간 118 × ${ff(3, 8)}) = 118 × ${ff(21, 8)} = ${mx(309, 3, 4)}(cm)입니다.`)
  };

  P["6-2-u1-practice-80"] = {
    unit: 1, number: 80, page: 88, name: "물탱크 물의 양이 변할 때 남은 양",
    prompt: p(`물탱크에 가득 차 있던 물을, 첫날은 전체의 ${ff(1, 3)}을 썼고, 다음 날은 남아 있던 물의 ${ff(1, 5)}를 썼다. 셋째 날에 남아 있던 물의 ${ff(2, 3)}만큼을 채워 넣었다. 현재 물탱크에 있는 물의 양은 물탱크 전체의 몇 분의 몇인가?`),
    answer: "8/9",
    solution: p(`첫날 쓰고 남은 물은 전체의 1 − ${ff(1, 3)} = ${ff(2, 3)}입니다. 다음 날 남은 물의 ${ff(1, 5)}를 썼으니 ${ff(2, 3)} × ${ff(4, 5)} = ${ff(8, 15)}이 남습니다.`, `셋째 날 남아 있던 물의 ${ff(2, 3)}만큼을 채웠으므로 ${ff(8, 15)} × (1 + ${ff(2, 3)}) = ${ff(8, 15)} × ${ff(5, 3)} = ${ff(8, 9)}입니다.`)
  };

  P["6-2-u1-practice-81"] = {
    unit: 1, number: 81, page: 88, name: "감자와 고구마를 판 뒤 같아진 양으로 처음 고구마의 양 구하기",
    prompt: p(`감자와 고구마를 합쳐서 ${mx(280, 4, 5)} kg 있다. 이중 감자는 ${mx(30, 1, 2)} kg을 팔고, 고구마는 고구마 전체의 ${ff(1, 5)}만큼을 팔았더니 남은 감자와 고구마의 양이 같아졌다. 처음 고구마의 양을 구하세요.`),
    answer: "139 1/18 kg",
    solution: p(`처음 고구마의 양을 □ kg이라 하면 처음 감자는 (${mx(280, 4, 5)} − □) kg입니다. 팔고 남은 감자는 ${mx(280, 4, 5)} − □ − ${mx(30, 1, 2)} = ${mx(250, 3, 10)} − □, 남은 고구마는 □ × ${ff(4, 5)}입니다.`, `둘이 같으므로 ${mx(250, 3, 10)} = □ + □ × ${ff(4, 5)} = □ × ${mx(1, 4, 5)}입니다. □ = ${ff(2503, 10)} ÷ ${ff(9, 5)} = ${ff(2503, 18)} = ${mx(139, 1, 18)}(kg)입니다.`)
  };

  P["6-2-u1-practice-82"] = {
    unit: 1, number: 82, page: 88, name: "막대가 물에 잠긴 비율로 수영장의 깊이 구하기",
    prompt: p(`세 막대 가, 나, 다로 바닥이 평평한 수영장의 깊이를 쟀더니 나 막대는 ${ff(2, 9)}만큼, 다 막대는 ${ff(5, 12)}만큼 물에 잠겼다. 가 막대와 나 막대의 길이의 합은 32 m, 가 막대와 다 막대의 길이의 합은 25 m일 때, 수영장의 깊이는 몇 m인가?`),
    answer: "10/3 m",
    solution: p(`수영장의 깊이를 1로 놓으면 나 막대의 길이는 1 ÷ ${ff(2, 9)} = ${ff(9, 2)}, 다 막대의 길이는 1 ÷ ${ff(5, 12)} = ${ff(12, 5)}입니다.`, `가와 나의 합 32 m와 가와 다의 합 25 m의 차는 나와 다의 길이의 차이므로 7 m가 ${ff(9, 2)} − ${ff(12, 5)} = ${ff(21, 10)}에 해당합니다. 따라서 깊이는 7 ÷ ${ff(21, 10)} = ${ff(10, 3)}(m)입니다. (확인: 나 = 15 m, 다 = 8 m, 가 = 17 m)`)
  };

  P["6-2-u1-practice-83"] = {
    unit: 1, number: 83, page: 88, name: "수면 위로 나온 막대 길이의 비로 수영장의 깊이 구하기",
    prompt: p(`길이가 서로 다른 가, 나, 다 3개의 막대로 바닥이 평평한 수영장의 깊이를 재려고 한다. 세 막대의 길이의 합은 ${mx(7, 3, 8)} m이고 막대를 수영장의 바닥에 닿도록 수면에 수직으로 세웠을 때, 수면 위로 나온 부분의 길이는 각각 가의 ${ff(2, 5)}, 나의 ${ff(3, 7)}, 다의 ${ff(1, 3)}이다. 수영장의 깊이는 몇 m인가?`),
    answer: "3/2 m",
    solution: p(`수영장의 깊이는 막대 중 물에 잠긴 부분의 길이입니다. 가는 ${ff(3, 5)}, 나는 ${ff(4, 7)}, 다는 ${ff(2, 3)}이 잠겼으므로 깊이를 1로 놓으면 가는 ${ff(5, 3)}, 나는 ${ff(7, 4)}, 다는 ${ff(3, 2)}입니다.`, `세 막대의 길이의 합은 ${ff(5, 3)} + ${ff(7, 4)} + ${ff(3, 2)} = ${ff(59, 12)}이고 이것이 ${mx(7, 3, 8)} = ${ff(59, 8)} m이므로 깊이는 ${ff(59, 8)} ÷ ${ff(59, 12)} = ${ff(3, 2)}(m)입니다. (확인: 가 ${ff(5, 2)} m, 나 ${ff(21, 8)} m, 다 ${ff(9, 4)} m로 서로 다르고 합은 ${ff(59, 8)} m)`)
  };

  P["6-2-u1-practice-84"] = {
    unit: 1, number: 84, page: 88, name: "구슬 수의 조건으로 파란색 구슬의 수 구하기",
    prompt: p(`주머니 안에 빨간색, 노란색, 파란색 구슬이 들어있다. 노란색 구슬은 42개이고, 노란색 구슬의 수는 빨간색 구슬의 수의 ${ff(5, 8)}보다 12개 더 많다. 빨간색, 노란색 구슬 수의 합이 전체 구슬 수의 ${ff(3, 4)}이라면, 파란색 구슬은 몇 개인가?`),
    answer: "30개",
    solution: p(`노란색 구슬 42개는 빨간색의 ${ff(5, 8)}보다 12개 많으므로 빨간색의 ${ff(5, 8)}은 42 − 12 = 30(개)이고, 빨간색 구슬은 30 ÷ ${ff(5, 8)} = 48(개)입니다.`, `빨간색과 노란색의 합은 48 + 42 = 90(개)이고 이것이 전체의 ${ff(3, 4)}이므로 전체 구슬은 90 ÷ ${ff(3, 4)} = 120(개)입니다. 파란색 구슬은 120 − 90 = 30(개)입니다.`)
  };

  P["6-2-u1-practice-85"] = {
    unit: 1, number: 85, page: 88, name: "평균 점수의 조건으로 낮은 점수 학생들의 평균 구하기",
    prompt: p(`윤영이네 반 36명의 수학 시험의 평균은 68.25점이다. 점수가 75점과 같거나 높은 학생은 전체의 ${ff(1, 4)}이고 그 학생들의 평균 점수는 그렇지 않은 학생들의 평균 점수의 ${mx(1, 1, 3)}배이다. 점수가 75점보다 낮은 학생들의 평균은 몇 점인가?`),
    answer: "63점",
    solution: p(`전체 학생의 점수의 합은 68.25 × 36 = 2457(점)입니다. 75점 이상인 학생은 36 × ${ff(1, 4)} = 9(명), 75점보다 낮은 학생은 27명입니다.`, `75점보다 낮은 학생들의 평균을 □점이라 하면 75점 이상인 학생들의 평균은 □ × ${ff(4, 3)}점이므로 9 × □ × ${ff(4, 3)} + 27 × □ = 2457, 즉 12 × □ + 27 × □ = 39 × □ = 2457이고 □ = 63(점)입니다.`)
  };

  P["6-2-u1-practice-86"] = {
    unit: 1, number: 86, page: 89, name: "분수와 소수의 혼합계산",
    prompt: p("다음을 계산하세요.") +
      p(`(1) (3.6 × ${ff(2, 3)} − 1.5) ÷ ${mx(4, 1, 2)}`,
        `(2) (13.5 − 0.25) ÷ ${ff(1, 2)} − (3.4 + 62.6) × ${ff(1, 4)}`,
        `(3) (2.6 − ${ff(1, 5)}) ÷ ${mx(1, 3, 5)} − (1.75 + ${ff(1, 6)}) ÷ ${mx(3, 5, 6)}`,
        `(4) (${ff(5, 12)} − 0.375) × 192 ÷ 1.25`,
        `(5) 1 ÷ [1 − {${ff(2, 3)} − (0.8 − ${ff(1, 2)}) × 0.5}]`,
        `(6) (${mx(1, 5, 12)} − ${ff(1, 3)} × 0.625) ÷ {1 − (2 − ${ff(3, 4)}) ÷ 1.6}`,
        `(7) {(0.24 + ${mx(3, 1, 4)}) ÷ 6.98 − ${ff(11, 28)}} × ${mx(3, 2, 3)}`),
    answer: "(1) 1/5, (2) 10, (3) 1, (4) 6 2/5, (5) 2 2/29, (6) 5 11/21, (7) 11/28",
    solution: p(
      `(1) 3.6 × ${ff(2, 3)} = 2.4, 2.4 − 1.5 = 0.9 = ${ff(9, 10)}이므로 ${ff(9, 10)} ÷ ${ff(9, 2)} = ${ff(1, 5)}입니다.`,
      `(2) (13.5 − 0.25) ÷ ${ff(1, 2)} = 13.25 × 2 = 26.5, (3.4 + 62.6) × ${ff(1, 4)} = 66 × ${ff(1, 4)} = 16.5이므로 26.5 − 16.5 = 10입니다.`,
      `(3) 앞: (2.6 − ${ff(1, 5)}) ÷ ${mx(1, 3, 5)} = ${ff(12, 5)} ÷ ${ff(8, 5)} = ${ff(3, 2)}, 뒤: (1.75 + ${ff(1, 6)}) ÷ ${mx(3, 5, 6)} = ${ff(23, 12)} ÷ ${ff(23, 6)} = ${ff(1, 2)}이므로 ${ff(3, 2)} − ${ff(1, 2)} = 1입니다.`,
      `(4) ${ff(5, 12)} − 0.375 = ${ff(5, 12)} − ${ff(3, 8)} = ${ff(1, 24)}, ${ff(1, 24)} × 192 = 8, 8 ÷ 1.25 = 6.4 = ${mx(6, 2, 5)}입니다.`,
      `(5) 0.8 − ${ff(1, 2)} = 0.3, 0.3 × 0.5 = 0.15 = ${ff(3, 20)}이고 ${ff(2, 3)} − ${ff(3, 20)} = ${ff(31, 60)}, 1 − ${ff(31, 60)} = ${ff(29, 60)}이므로 1 ÷ ${ff(29, 60)} = ${ff(60, 29)} = ${mx(2, 2, 29)}입니다.`,
      `(6) ${mx(1, 5, 12)} − ${ff(1, 3)} × ${ff(5, 8)} = ${ff(17, 12)} − ${ff(5, 24)} = ${ff(29, 24)}, 2 − ${ff(3, 4)} = ${ff(5, 4)}이고 ${ff(5, 4)} ÷ ${ff(8, 5)} = ${ff(25, 32)}, 1 − ${ff(25, 32)} = ${ff(7, 32)}이므로 ${ff(29, 24)} ÷ ${ff(7, 32)} = ${ff(116, 21)} = ${mx(5, 11, 21)}입니다.`,
      `(7) 0.24 + ${mx(3, 1, 4)} = 3.49, 3.49 ÷ 6.98 = ${ff(1, 2)}이고 ${ff(1, 2)} − ${ff(11, 28)} = ${ff(3, 28)}이므로 ${ff(3, 28)} × ${ff(11, 3)} = ${ff(11, 28)}입니다.`)
  };

  P["6-2-u1-practice-87"] = {
    unit: 1, number: 87, page: 89, name: "두 파이프를 1 m씩 잘라 잰 무게의 합",
    prompt: p("다음 두 파이프를 1 m씩 잘라 무게를 재면 그 합은 몇 kg인가?",
      `㈎ 파이프 : 길이 1.75 m, 무게 ${mx(5, 1, 4)} kg`,
      `㈏ 파이프 : 길이 ${mx(4, 2, 5)} m, 무게 8.8 kg`),
    answer: "5 kg",
    solution: p(`㈎ 파이프 1 m의 무게는 ${mx(5, 1, 4)} ÷ 1.75 = ${ff(21, 4)} ÷ ${ff(7, 4)} = 3(kg)입니다.`, `㈏ 파이프 1 m의 무게는 8.8 ÷ ${mx(4, 2, 5)} = 8.8 ÷ 4.4 = 2(kg)입니다. 따라서 합은 3 + 2 = 5(kg)입니다.`)
  };

  P["6-2-u1-practice-88"] = {
    unit: 1, number: 88, page: 89, name: "네 식의 계산 결과가 같을 때 수의 크기 비교",
    prompt: p("㉠, ㉡, ㉢, ㉣은 모두 0보다 큰 수이고, 다음 네 식의 계산 결과는 모두 같다. ㉠, ㉡, ㉢, ㉣을 비교하여 큰 수부터 차례로 기호를 쓰세요.",
      `㉠ ÷ 0.6 × ${mx(1, 1, 2)}, &nbsp; ㉡ × ${ff(5, 8)} ÷ 1.5,`,
      `㉢ ÷ ${ff(5, 7)} ÷ 1.75, &nbsp; ㉣ × 0.6 × ${mx(1, 1, 4)}`),
    answer: "㉡, ㉣, ㉢, ㉠",
    solution: p(`계산 결과를 모두 1이라 하고 각각을 구합니다. ㉠ = 1 × 0.6 ÷ ${ff(3, 2)} = ${ff(2, 5)}, ㉡ = 1 × 1.5 ÷ ${ff(5, 8)} = ${ff(12, 5)}, ㉢ = 1 × ${ff(5, 7)} × 1.75 = ${ff(5, 4)}, ㉣ = 1 ÷ 0.6 ÷ ${ff(5, 4)} = ${ff(4, 3)}입니다.`, `${ff(12, 5)} = 2.4, ${ff(4, 3)} = 1.33…, ${ff(5, 4)} = 1.25, ${ff(2, 5)} = 0.4이므로 큰 수부터 ㉡, ㉣, ㉢, ㉠입니다.`)
  };

  P["6-2-u1-practice-89"] = {
    unit: 1, number: 89, page: 89, name: "한 시간에 청소하는 거리로 걸리는 시간 구하기",
    prompt: p(`환경미화원 아저씨는 한 시간에 0.7 km의 거리를 청소한다고 한다. 이 아저씨가 ${mx(3, 3, 4)} km의 ${ff(2, 3)}를 청소하려면 몇 시간이 걸리겠는가?`),
    answer: "3 4/7시간",
    solution: p(`청소할 거리는 ${mx(3, 3, 4)} × ${ff(2, 3)} = ${ff(15, 4)} × ${ff(2, 3)} = ${ff(5, 2)}(km)입니다.`, `한 시간에 0.7 km씩 청소하므로 걸리는 시간은 ${ff(5, 2)} ÷ 0.7 = ${ff(5, 2)} ÷ ${ff(7, 10)} = ${ff(25, 7)} = ${mx(3, 4, 7)}(시간)입니다.`)
  };

  P["6-2-u1-practice-90"] = {
    unit: 1, number: 90, page: 89, name: "밀가루의 양으로 빵을 만드는 데 걸리는 시간",
    prompt: p(`어느 제과점에서는 18분 36초 동안 빵 3개를 만든다고 한다. 빵 1개를 만드는데 ${mx(1, 6, 25)} kg의 밀가루가 필요하다고 할 때, 117.8 kg의 밀가루로 빵을 만드는 데는 몇 시간이 걸리겠는가?`),
    answer: "9시간 49분",
    solution: p(`빵 1개에 ${mx(1, 6, 25)} = 1.24(kg)의 밀가루가 필요하므로 117.8 kg으로는 117.8 ÷ 1.24 = 95(개)를 만듭니다.`, `빵 1개를 만드는 시간은 (18분 36초) ÷ 3 = 1116초 ÷ 3 = 372초 = 6분 12초입니다. 95개를 만드는 시간은 372 × 95 = 35340(초) = 589분 = 9시간 49분입니다.`)
  };

  P["6-2-u1-practice-91"] = {
    unit: 1, number: 91, page: 90, name: "달린 시간으로 필요한 휘발유의 양 구하기",
    prompt: p(`자동차로 332.2 km를 3시간 40분 동안 달렸다. 1 km를 가는데 0.1 L의 휘발유를 사용했다면, ${mx(1, 1, 9)}시간 동안 달리는 데 필요한 휘발유는 몇 L인가?`),
    answer: "10 1/15 L",
    solution: p(`3시간 40분 = ${mx(3, 2, 3)}시간이므로 한 시간에 달리는 거리는 332.2 ÷ ${ff(11, 3)} = 90.6(km)입니다.`, `${mx(1, 1, 9)}시간 동안 달리는 거리는 90.6 × ${ff(10, 9)} = ${ff(302, 3)}(km)이고, 필요한 휘발유는 ${ff(302, 3)} × 0.1 = ${ff(151, 15)} = ${mx(10, 1, 15)}(L)입니다.`)
  };

  P["6-2-u1-practice-92"] = {
    unit: 1, number: 92, page: 90, name: "휘발유의 양으로 달릴 수 있는 시간 구하기",
    prompt: p(`4시간 30분 동안 398.25 km를 달리는 자동차가 있다. 이 자동차가 ${mx(9, 3, 5)} km를 달리는데 1.2 L의 휘발유를 사용했다면, 17.7 L의 휘발유로는 몇 시간을 달릴 수 있는가?`),
    answer: "1 3/5시간",
    solution: p(`${mx(9, 3, 5)} = 9.6(km)를 달리는 데 1.2 L를 쓰므로 1 L로는 9.6 ÷ 1.2 = 8(km)를 가고, 17.7 L로는 8 × 17.7 = 141.6(km)를 갑니다.`, `한 시간에 달리는 거리는 398.25 ÷ 4.5 = 88.5(km)이므로 달릴 수 있는 시간은 141.6 ÷ 88.5 = 1.6 = ${mx(1, 3, 5)}(시간)입니다.`)
  };

  const fig93 = svg(380, 222, "사다리꼴을 직사각형 ㉠과 직각삼각형 ㉡으로 나눈 그림. 왼쪽 세로 3.5 cm, 아래쪽은 ㉠ 부분 2과 4분의 1 cm, ㉡ 부분 4.4 cm입니다.",
    `<polygon points="94,30 193,30 193,168 94,168" fill="${GRAY}" style="${ST}"/><polygon points="193,30 354,168 193,168" fill="${GRAY}" style="${ST}"/>` +
    L(193, 30, 193, 168) + PL("M94 160h8v8") + PL("M193 160h8v8") + PL("M185 30v8h8") +
    T(134, 104, "㉠", "middle", 15) + T(224, 104, "㉡", "middle", 15) +
    `<path d="M89 30Q66 99 89 168" style="${DOT}"/>` + T(60, 104, "3.5cm", "end", 14) +
    `<path d="M96 176Q143 192 191 176" style="${DOT}"/>` + sMix(143, 204, 2, 1, 4, "cm") +
    `<path d="M196 176Q275 192 352 176" style="${DOT}"/>` + T(274, 209, "4.4cm", "middle", 14), 380);
  P["6-2-u1-practice-93"] = {
    unit: 1, number: 93, page: 90, name: "사다리꼴을 나눈 두 부분의 넓이의 차",
    prompt: p("다음 그림과 같이 사다리꼴을 ㉠과 ㉡ 두 부분으로 나누었다. ㉠ 부분과 ㉡ 부분의 넓이의 차를 구하세요.") + fig93,
    answer: "7/40 cm²",
    solution: p(`㉠은 가로 ${mx(2, 1, 4)} cm, 세로 3.5 cm인 직사각형이므로 넓이는 ${ff(9, 4)} × 3.5 = 7.875(cm<sup>2</sup>)입니다.`, `㉡은 밑변 4.4 cm, 높이 3.5 cm인 삼각형이므로 넓이는 4.4 × 3.5 ÷ 2 = 7.7(cm<sup>2</sup>)입니다. 두 넓이의 차는 7.875 − 7.7 = 0.175 = ${ff(7, 40)}(cm<sup>2</sup>)입니다.`)
  };

  const fig94 = svg(330, 230, "직사각형 ㄱㄴㄷㄹ. 위쪽 변 ㄱㅁ은 2와 5분의 1 cm, 왼쪽 변 ㄱㄴ은 3과 5분의 2 cm. 점 ㅁ에서 아래로, 점 ㅂ에서 오른쪽으로 점선을 그으면 대각선 ㄴㄹ 위의 점 ㅈ에서 만나고, 선분 ㅁㅈ의 길이는 1.8 cm입니다.",
    `<rect x="95" y="50" width="203" height="139" fill="#d0d0d0" style="${ST}"/>` +
    L(298, 50, 95, 189) +
    `<path d="M184 50V189" style="${DASH}"/><path d="M95 128H298" style="${DASH}"/><path d="M184 50Q212 90 184 128" style="${DOT}"/>` +
    `<path d="M95 46Q140 18 184 46" style="${DOT}"/>` + sMix(140, 14, 2, 1, 5, "cm") +
    `<path d="M90 50Q58 120 90 189" style="${DOT}"/>` + sMix(40, 120, 3, 2, 5, "cm") +
    T(240, 16, "1.8 cm", "middle", 14) + `<path d="M232 22Q226 50 201 88" fill="none" stroke="#222" stroke-width="1"/>` +
    T(86, 44, "ㄱ", "end", 13) + T(184, 44, "ㅁ", "middle", 13) + T(304, 44, "ㄹ", "start", 13) + T(104, 124, "ㅂ", "start", 13) + T(304, 134, "ㅇ", "start", 13) + T(190, 144, "ㅈ", "start", 13) + T(86, 208, "ㄴ", "end", 13) + T(184, 208, "ㅅ", "middle", 13) + T(304, 208, "ㄷ", "start", 13), 330);
  P["6-2-u1-practice-94"] = {
    unit: 1, number: 94, page: 90, name: "직사각형의 대각선 위의 점으로 선분 ㅅㄷ의 길이 구하기",
    prompt: p("다음 그림에서 사각형 ㄱㄴㄷㄹ은 직사각형이다. 선분 ㅅㄷ의 길이를 구하세요.") + fig94,
    answer: "2 19/40 cm",
    solution: p(`선분 ㅁㅈ이 1.8 cm이므로 선분 ㅅㅈ은 ${mx(3, 2, 5)} − 1.8 = 1.6(cm)이고, 선분 ㅂㅈ은 선분 ㄱㅁ과 같은 ${mx(2, 1, 5)} = 2.2(cm)입니다.`, `대각선 ㄴㄹ이 직사각형을 나눌 때 점 ㅈ을 지나는 두 직사각형 ㄱㅁㅈㅂ과 ㅈㅅㄷㅇ의 넓이는 같습니다. ㄱㅁㅈㅂ의 넓이는 2.2 × 1.8 = 3.96(cm<sup>2</sup>)이므로 선분 ㅅㄷ은 3.96 ÷ 1.6 = 2.475 = ${mx(2, 19, 40)}(cm)입니다.`)
  };

  P["6-2-u1-practice-95"] = {
    unit: 1, number: 95, page: 90, name: "다섯 수의 평균으로 더해야 할 분수 구하기",
    prompt: p(`4개의 수 ${ff(1, 2)}, 0.75, 0.8, ${ff(5, 6)}에 어떤 분수를 더하면 5개 수의 평균은 ${ff(2, 3)}이다. 어떤 분수를 구하세요.`),
    answer: "9/20",
    solution: p(`5개 수의 합은 ${ff(2, 3)} × 5 = ${ff(10, 3)}입니다. 4개의 수의 합은 ${ff(1, 2)} + ${ff(3, 4)} + ${ff(4, 5)} + ${ff(5, 6)} = ${ff(173, 60)}입니다.`, `어떤 분수는 ${ff(10, 3)} − ${ff(173, 60)} = ${ff(200, 60)} − ${ff(173, 60)} = ${ff(27, 60)} = ${ff(9, 20)}입니다.`)
  };

  P["6-2-u1-practice-96"] = {
    unit: 1, number: 96, page: 90, name: "직사각형과 넓이가 같은 평행사변형의 높이",
    prompt: p(`가로가 1.5 m, 세로가 2.4 m인 직사각형이 있다. 이 직사각형과 넓이가 같은 평행사변형을 만들려고 한다. 평행사변형의 밑변을 ${mx(3, 1, 2)} m로 하려면, 높이는 몇 m로 해야 하겠는가?`),
    answer: "36/35 m",
    solution: p(`직사각형의 넓이는 1.5 × 2.4 = 3.6(m<sup>2</sup>)입니다.`, `평행사변형의 넓이 = (밑변) × (높이)이므로 높이는 3.6 ÷ ${mx(3, 1, 2)} = ${ff(18, 5)} ÷ ${ff(7, 2)} = ${ff(36, 35)}(m)입니다.`)
  };

  P["6-2-u1-practice-97"] = {
    unit: 1, number: 97, page: 90, name: "두 테이프를 이은 길이로 주황색 테이프의 처음 길이 구하기",
    prompt: p(`길이가 9.6 m인 초록색 테이프의 ${ff(1, 6)}과 주황색 테이프의 ${ff(1, 3)}을 겹치지 않게 이었더니 4 m가 되었다. 주황색 테이프의 처음 길이는 몇 m인가?`),
    answer: "36/5 m",
    solution: p(`초록색 테이프의 ${ff(1, 6)}은 9.6 × ${ff(1, 6)} = 1.6(m)입니다.`, `주황색 테이프의 ${ff(1, 3)}은 4 − 1.6 = 2.4(m)이므로 주황색 테이프의 처음 길이는 2.4 ÷ ${ff(1, 3)} = 7.2 = ${ff(36, 5)}(m)입니다.`)
  };

  P["6-2-u1-practice-98"] = {
    unit: 1, number: 98, page: 90, name: "잘못 계산한 몫으로 바른 몫 구하기",
    prompt: p(`태곤이는 어떤 수를 2.5로 나누어야 할 것을 잘못하여 ${ff(2, 5)}로 나누어서 몫이 12.5가 되었다. 바르게 계산하면 몫이 얼마인가?`),
    answer: "2",
    solution: p(`잘못 계산한 식은 (어떤 수) ÷ ${ff(2, 5)} = 12.5이므로 어떤 수는 12.5 × ${ff(2, 5)} = 5입니다.`, `바르게 계산하면 5 ÷ 2.5 = 2입니다.`)
  };

  P["6-2-u1-practice-99"] = {
    unit: 1, number: 99, page: 91, name: "튀어 오르는 비율이 다른 두 공의 셋째 번 높이의 차",
    prompt: p(`떨어뜨린 높이의 ${ff(2, 5)}와 0.6만큼씩 각각 튀어 오르는 공이 2개 있다. 이 두 공을 같은 높이에서 떨어뜨렸을 때 셋째 번에 튀어 오른 높이의 차가 19 cm라면, 처음 공을 떨어뜨린 높이는 몇 m인가?`),
    answer: "1.25 m",
    solution: p(`처음 높이를 1로 놓으면 ${ff(2, 5)}만큼 튀어 오르는 공의 셋째 번 높이는 ${ff(2, 5)} × ${ff(2, 5)} × ${ff(2, 5)} = ${ff(8, 125)}, 0.6만큼 튀어 오르는 공은 0.6 × 0.6 × 0.6 = 0.216 = ${ff(27, 125)}입니다.`, `차는 ${ff(27, 125)} − ${ff(8, 125)} = ${ff(19, 125)}이고 이것이 19 cm이므로 처음 높이는 19 ÷ ${ff(19, 125)} = 125(cm) = 1.25(m)입니다.`)
  };

  P["6-2-u1-practice-100"] = {
    unit: 1, number: 100, page: 91, name: "밭에 심은 작물의 넓이를 비교해 반올림하기",
    prompt: p(`태희네 밭의 0.5에는 배추를 심고, 나머지의 ${ff(3, 4)}에는 무를 심고, 그 나머지의 ${ff(1, 3)}에는 파를 심었다. 아무것도 심지 않은 밭의 넓이는 무를 심은 밭의 넓이의 몇 배가 되는지 반올림하여 소수 둘째 자리까지 나타내세요.`),
    answer: "0.22배",
    solution: p(`밭 전체를 1로 놓으면 배추를 심고 남은 밭은 0.5이고, 무를 심은 밭은 0.5 × ${ff(3, 4)} = ${ff(3, 8)}입니다.`, `무를 심고 남은 밭은 0.5 × ${ff(1, 4)} = ${ff(1, 8)}이고, 파를 심은 뒤 아무것도 심지 않은 밭은 ${ff(1, 8)} × ${ff(2, 3)} = ${ff(1, 12)}입니다. ${ff(1, 12)} ÷ ${ff(3, 8)} = ${ff(2, 9)} = 0.222…이므로 반올림하여 소수 둘째 자리까지 나타내면 0.22배입니다.`)
  };

  P["6-2-u1-practice-101"] = {
    unit: 1, number: 101, page: 91, name: "간장병과 간장의 무게 비교",
    prompt: p(`간장병에 간장이 0.8만큼 들고 무게는 ${mx(1, 7, 8)} kg이었다. 간장이 병에 ${ff(5, 7)}만큼 남았을 때, 무게를 달았더니 1.74 kg이었다. 처음에 들어있던 간장의 무게는 빈 간장병 무게의 몇 배인가?`),
    answer: "2 2/41배",
    solution: p(`간장이 병에 0.8만큼 들어 있던 것이 ${ff(5, 7)}만큼 남았으므로 줄어든 간장은 병의 0.8 − ${ff(5, 7)} = ${ff(3, 35)}만큼이고, 그 무게는 ${mx(1, 7, 8)} − 1.74 = 0.135(kg)입니다.`, `간장이 병에 가득 찼을 때의 무게는 0.135 ÷ ${ff(3, 35)} = 1.575(kg)이므로 처음 간장의 무게는 1.575 × 0.8 = 1.26(kg)이고 빈 병의 무게는 ${mx(1, 7, 8)} − 1.26 = 0.615(kg)입니다. 따라서 1.26 ÷ 0.615 = ${ff(84, 41)} = ${mx(2, 2, 41)}(배)입니다.`)
  };

  P["6-2-u1-practice-102"] = {
    unit: 1, number: 102, page: 91, name: "두 공이 다시 튀어 오른 높이의 차로 처음 높이 구하기",
    prompt: p(`두 개의 공 ㈎, ㈏는 각각 떨어진 높이의 0.3, ${ff(2, 5)}만큼 다시 튀어 오른다고 한다. 두 개의 공을 같은 높이에서 떨어뜨려 둘째 번에 튀어 오른 높이의 차가 3.64 cm이면, 처음 공을 떨어뜨린 높이는 몇 cm인가?`),
    answer: "52 cm",
    solution: p(`처음 높이를 1로 놓으면 ㈎는 둘째 번에 0.3 × 0.3 = 0.09, ㈏는 ${ff(2, 5)} × ${ff(2, 5)} = 0.16만큼 튀어 오릅니다.`, `차는 0.16 − 0.09 = 0.07이고 이것이 3.64 cm이므로 처음 높이는 3.64 ÷ 0.07 = 52(cm)입니다.`)
  };

  P["6-2-u1-practice-103"] = {
    unit: 1, number: 103, page: 91, name: "지하철과 버스를 탄 시간으로 전체 시간 구하기",
    prompt: p(`혜교가 삼촌네 집에 가는데, 지하철과 버스를 타고 있던 시간은 전체 시간의 0.75이고, 지하철에 타고 있던 시간은 지하철과 버스에 타고 있던 시간의 ${ff(3, 4)}인 45분이었다. 삼촌네 집까지 가는데 몇 시간 몇 분이 걸렸는가?`),
    answer: "1시간 20분",
    solution: p(`지하철에 탄 시간 45분이 지하철과 버스에 탄 시간의 ${ff(3, 4)}이므로 지하철과 버스에 탄 시간은 45 ÷ ${ff(3, 4)} = 60(분)입니다.`, `60분이 전체 시간의 0.75이므로 전체 시간은 60 ÷ 0.75 = 80(분) = 1시간 20분입니다.`)
  };

  P["6-2-u1-practice-104"] = {
    unit: 1, number: 104, page: 91, name: "삼각형의 밑변과 높이를 바꿔 넓이가 줄었을 때 높이 구하기",
    prompt: p(`어떤 삼각형의 밑변과 높이를 각각 0.8배, ${mx(1, 1, 6)}배 하였더니 넓이가 처음보다 8 cm<sup>2</sup> 줄었다. 처음 삼각형의 밑변의 길이가 ${mx(9, 3, 5)} cm일 때 높이를 구하세요.`),
    answer: "25 cm",
    solution: p(`새 삼각형의 넓이는 처음 넓이의 0.8 × ${ff(7, 6)} = ${ff(14, 15)}(배)이므로 줄어든 넓이 8 cm<sup>2</sup>는 처음 넓이의 ${ff(1, 15)}입니다.`, `처음 삼각형의 넓이는 8 ÷ ${ff(1, 15)} = 120(cm<sup>2</sup>)입니다. 높이는 120 × 2 ÷ ${mx(9, 3, 5)} = 240 ÷ 9.6 = 25(cm)입니다.`)
  };

  P["6-2-u1-practice-105"] = {
    unit: 1, number: 105, page: 91, name: "형과 동생이 주고받은 돈으로 두 사람의 돈의 합 구하기",
    prompt: p(`처음에 동생이 형의 ${ff(3, 7)}만큼의 돈을 갖고 있다가, 형이 동생에게 3000원을 주어 동생이 가진 돈이 형이 가진 돈의 0.6이 되었다. 두 형제가 갖고 있던 돈의 합계를 구하세요.`),
    answer: "40000원",
    solution: p(`처음 형의 돈을 7칸, 동생의 돈을 3칸이라 하고 한 칸을 □원이라 하면 합계는 10칸이고 (3 × □ + 3000) = 0.6 × (7 × □ − 3000)입니다.`, `3 × □ + 3000 = 4.2 × □ − 1800에서 1.2 × □ = 4800이므로 □ = 4000입니다. 두 형제의 돈의 합계는 4000 × 10 = 40000(원)입니다. (확인: 형 28000원, 동생 12000원일 때 3000원을 주면 형 25000원, 동생 15000원이고 15000 ÷ 25000 = 0.6)`)
  };

  P["6-2-u1-practice-106"] = {
    unit: 1, number: 106, page: 91, name: "북반구와 남반구의 육지 넓이 비교",
    prompt: p(`지구의 넓이 중에서 북반구의 70 %가 바다이고, 바다의 ${ff(4, 7)}는 남반구에 있다. 북반구의 육지는 남반구의 육지의 몇 배인가?`),
    answer: "4.5배",
    solution: p(`북반구와 남반구의 넓이를 각각 1로 놓으면 북반구의 바다는 0.7, 육지는 0.3입니다. 북반구의 바다 0.7은 전체 바다의 1 − ${ff(4, 7)} = ${ff(3, 7)}이므로 전체 바다는 0.7 ÷ ${ff(3, 7)} = ${ff(49, 30)}입니다.`, `남반구의 바다는 ${ff(49, 30)} × ${ff(4, 7)} = ${ff(14, 15)}이므로 남반구의 육지는 1 − ${ff(14, 15)} = ${ff(1, 15)}입니다. 북반구 육지 ÷ 남반구 육지 = 0.3 ÷ ${ff(1, 15)} = 4.5(배)입니다.`)
  };

  // =====================================================================
  // 2단원 소수의 나눗셈 (PDF 92~95쪽, 교재 94~97쪽)
  // =====================================================================
  P["6-2-u2-practice-1"] = {
    unit: 2, number: 1, page: 92, name: "계산 결과가 같을 때 ㉠~㉣을 큰 것부터 나열하기",
    prompt: p("다음 식의 계산 결과가 모두 같을 때, ㉠, ㉡, ㉢, ㉣을 큰 것부터 차례로 나열하세요.") + cols("㉠ × 40 ÷ 1.6", "㉡ × 42 ÷ 1.75", "㉢ × 52 ÷ 3.25", "㉣ × 16 ÷ 0.8"),
    answer: "㉢, ㉣, ㉡, ㉠",
    solution: p(`곱하고 나누는 수를 하나로 줄이면 ㉠ × (40 ÷ 1.6) = ㉠ × 25, ㉡ × (42 ÷ 1.75) = ㉡ × 24, ㉢ × (52 ÷ 3.25) = ㉢ × 16, ㉣ × (16 ÷ 0.8) = ㉣ × 20입니다.`, `결과가 모두 같으므로 곱하는 수가 작을수록 ㉠~㉣은 큽니다. 곱하는 수가 16, 20, 24, 25인 순서이므로 큰 것부터 ㉢, ㉣, ㉡, ㉠입니다.`)
  };

  P["6-2-u2-practice-2"] = {
    unit: 2, number: 2, page: 92, name: "나눗셈의 몫이 큰 것부터 기호 쓰기",
    prompt: p("다음 계산의 몫이 큰 것부터 차례로 기호를 쓰세요.") + cols("㉠ 1.86 ÷ 1.24", "㉡ 5.52 ÷ 2.4", "㉢ 7.8 ÷ 3.9", "㉣ 8.64 ÷ 7.2"),
    answer: "㉡, ㉢, ㉠, ㉣",
    solution: p(`㉠ 1.86 ÷ 1.24 = 1.5, ㉡ 5.52 ÷ 2.4 = 2.3, ㉢ 7.8 ÷ 3.9 = 2, ㉣ 8.64 ÷ 7.2 = 1.2입니다.`, `2.3 &gt; 2 &gt; 1.5 &gt; 1.2이므로 큰 것부터 ㉡, ㉢, ㉠, ㉣입니다.`)
  };

  P["6-2-u2-practice-3"] = {
    unit: 2, number: 3, page: 92, name: "나눗셈의 몫과 소수의 크기 비교에서 □에 들어갈 숫자의 개수",
    prompt: p("다음 □ 안에 들어갈 수 있는 숫자는 모두 몇 개인가?") + frame("0.6 ÷ 1.25 &gt; 0.□8", true),
    answer: "4개",
    solution: p(`0.6 ÷ 1.25 = 0.48이므로 0.48 &gt; 0.□8이어야 합니다.`, `소수 첫째 자리 □가 0, 1, 2, 3이면 0.08, 0.18, 0.28, 0.38로 0.48보다 작고, 4이면 0.48로 같아서 안 됩니다. 따라서 □ 안에 들어갈 수 있는 숫자는 0, 1, 2, 3의 4개입니다.`)
  };

  P["6-2-u2-practice-4"] = {
    unit: 2, number: 4, page: 92, name: "두 몫 사이에 있는 자연수들의 합",
    prompt: p("□ 안에 들어갈 수 있는 자연수들의 합을 구하세요.") + frame("72.67 ÷ 8.81 &lt; □ &lt; 17.3 ÷ 0.92", false),
    answer: "135",
    solution: p(`8.81 × 8 = 70.48, 8.81 × 9 = 79.29이므로 72.67 ÷ 8.81은 8과 9 사이의 수(약 8.25)입니다. 0.92 × 18 = 16.56, 0.92 × 19 = 17.48이므로 17.3 ÷ 0.92는 18과 19 사이의 수(약 18.8)입니다.`, `□ 안에 들어갈 수 있는 자연수는 9부터 18까지이고, 합은 9 + 10 + … + 18 = (9 + 18) × 10 ÷ 2 = 135입니다.`)
  };

  const fig205 = (() => {
    const Nn = [18, 145], Dd = [191, 145], G = [191, 15];
    const vx = G[0] - Nn[0], vy = G[1] - Nn[1], t = ((Dd[0] - Nn[0]) * vx + (Dd[1] - Nn[1]) * vy) / (vx * vx + vy * vy);
    const Rr = [+(Nn[0] + t * vx).toFixed(1), +(Nn[1] + t * vy).toFixed(1)];
    return svg(290, 200, "직각삼각형 ㄱㄴㄷ. 빗변 ㄴㄱ은 7.75 cm, 변 ㄱㄷ은 4.65 cm, 변 ㄴㄷ은 6.2 cm이고, 점 ㄹ은 빗변 위에 있으며 선분 ㄹㄷ은 빗변과 수직입니다.",
      `<polygon points="${Nn} ${Dd} ${G}" fill="${GRAY}" style="${ST}"/>` + L(Rr[0], Rr[1], Dd[0], Dd[1]) +
      `<path d="M${Nn[0] - 4} ${Nn[1] - 6}Q${Nn[0] + 55} ${G[1] - 8} ${G[0] - 4} ${G[1] - 4}" style="${DOT}"/>` +
      `<path d="M${G[0] + 6} ${G[1] + 2}Q${G[0] + 22} ${(G[1] + Dd[1]) / 2} ${Dd[0] + 6} ${Dd[1] - 2}" style="${DOT}"/>` +
      `<path d="M${Nn[0] + 2} ${Nn[1] + 8}Q${(Nn[0] + Dd[0]) / 2} ${Nn[1] + 26} ${Dd[0] - 2} ${Nn[1] + 8}" style="${DOT}"/>` +
      PL(`M${Dd[0] - 8} ${Dd[1]}V${Dd[1] - 8}H${Dd[0]}`) + rightMark(Rr, G, Dd, 8) +
      T(86, 56, "7.75 cm", "middle", 14) + T(Rr[0] + 4, Rr[1] - 8, "ㄹ", "start", 12) + T(G[0] + 2, G[1] - 6, "ㄱ", "middle", 12) + T(Nn[0] - 8, Nn[1] + 6, "ㄴ", "end", 12) + T(Dd[0] + 8, Dd[1] + 8, "ㄷ", "start", 12) +
      T(Dd[0] + 14, 84, "4.65 cm", "start", 14) + T((Nn[0] + Dd[0]) / 2, Nn[1] + 34, "6.2 cm", "middle", 14), 290);
  })();
  P["6-2-u2-practice-5"] = {
    unit: 2, number: 5, page: 92, name: "직각삼각형의 빗변에 내린 수선의 길이",
    prompt: p("다음 그림에서 선분 ㄹㄷ의 길이를 구하세요.") + fig205,
    answer: "3.72 cm",
    solution: p(`삼각형 ㄱㄴㄷ의 넓이는 (변 ㄴㄷ) × (변 ㄱㄷ) ÷ 2 = 6.2 × 4.65 ÷ 2 = 14.415(cm<sup>2</sup>)입니다.`, `같은 삼각형의 넓이를 (빗변 ㄴㄱ) × (선분 ㄹㄷ) ÷ 2로도 나타낼 수 있으므로 7.75 × (선분 ㄹㄷ) ÷ 2 = 14.415이고, 선분 ㄹㄷ = 14.415 × 2 ÷ 7.75 = 3.72(cm)입니다.`)
  };

  P["6-2-u2-practice-6"] = {
    unit: 2, number: 6, page: 92, name: "약속한 기호 ★으로 계산한 값",
    prompt: p("기호 ★을 다음과 같이 약속할 때 2.7★1.3의 값을 구하세요.") + frame("㉮★㉯ = ㉮ ÷ 0.45 − 5.2 ÷ ㉯", false),
    answer: "2",
    solution: p(`㉮ 자리에 2.7, ㉯ 자리에 1.3을 넣으면 2.7★1.3 = 2.7 ÷ 0.45 − 5.2 ÷ 1.3입니다.`, `2.7 ÷ 0.45 = 6, 5.2 ÷ 1.3 = 4이므로 6 − 4 = 2입니다.`)
  };

  P["6-2-u2-practice-7"] = {
    unit: 2, number: 7, page: 92, name: "나눗셈식을 만족하는 두 수의 배수 관계",
    prompt: p("다음 식을 만족하는 ㉮는 ㉯의 몇 배인가?", "39.8 = 1683.54 ÷ ㉮ &nbsp;&nbsp;&nbsp; ㉯ = 16.8354 ÷ 3.98"),
    answer: "10배",
    solution: p(`39.8 = 1683.54 ÷ ㉮에서 ㉮ = 1683.54 ÷ 39.8 = 42.3입니다.`, `㉯ = 16.8354 ÷ 3.98 = 4.23입니다. 42.3 ÷ 4.23 = 10이므로 ㉮는 ㉯의 10배입니다.`)
  };

  P["6-2-u2-practice-8"] = {
    unit: 2, number: 8, page: 92, name: "순환하는 몫의 소수 200번째 자리 수",
    prompt: p("41.6 ÷ 3.7의 몫을 구할 때, 몫의 소수 200번째 자리 수를 구하세요."),
    answer: "4",
    solution: p(`41.6 ÷ 3.7 = 416 ÷ 37 = 11.243243243…으로, 소수 첫째 자리부터 2, 4, 3이 되풀이됩니다.`, `200 ÷ 3 = 66…2이므로 소수 200번째 자리 수는 되풀이되는 2, 4, 3 중 두 번째 수인 4입니다.`)
  };

  P["6-2-u2-practice-9"] = {
    unit: 2, number: 9, page: 93, name: "소수점이 이동한 세 나눗셈의 합",
    prompt: p("다음에서 ㉠+㉡+㉢의 값을 구하세요.") + frame(`㉠ = 1.88 ÷ 0.47<br>㉡ = 18.8 ÷ 0.47<br>㉢ = 188 ÷ 0.47`, false),
    answer: "444",
    solution: p(`1.88 ÷ 0.47 = 188 ÷ 47 = 4이므로 ㉠ = 4입니다.`, `나누어지는 수가 10배, 100배가 되면 몫도 10배, 100배가 되므로 ㉡ = 40, ㉢ = 400입니다. 따라서 ㉠ + ㉡ + ㉢ = 4 + 40 + 400 = 444입니다.`)
  };

  P["6-2-u2-practice-10"] = {
    unit: 2, number: 10, page: 93, name: "곱이 소수 한 자리 수가 되는 소수 한 자리 수의 개수",
    prompt: p("소수 2.5에 소수 한 자리 수 ㉠을 곱하면 3보다 크고 10보다 작은 소수 한 자리 수가 된다. ㉠이 될 수 있는 수는 모두 몇 개인가?"),
    answer: "6개",
    solution: p(`㉠ = 0.1 × □(□는 자연수)라 하면 2.5 × ㉠ = 0.25 × □입니다. 3 &lt; 0.25 × □ &lt; 10이므로 □는 13부터 39까지입니다.`, `0.25 × □가 소수 한 자리 수가 되려면 □를 4로 나눈 나머지가 2여야 하므로 □ = 14, 18, 22, 26, 30, 34, 38입니다. 이 중 □ = 30이면 ㉠ = 3으로 소수 한 자리 수가 아니므로 ㉠은 1.4, 1.8, 2.2, 2.6, 3.4, 3.8의 6개입니다.`)
  };

  P["6-2-u2-practice-11"] = {
    unit: 2, number: 11, page: 93, name: "□에 알맞은 수가 작은 것부터 기호 쓰기",
    prompt: p("□ 안에 알맞은 수가 작은 것부터 차례로 기호를 써라.") + frame(`㉠ 1.955 ÷ □ = 0.85<br>㉡ 1.25 × □ = 3.5<br>㉢ 6.048 ÷ 1.12 = □`, false),
    answer: "㉠, ㉡, ㉢",
    solution: p(`㉠ □ = 1.955 ÷ 0.85 = 2.3, ㉡ □ = 3.5 ÷ 1.25 = 2.8, ㉢ □ = 6.048 ÷ 1.12 = 5.4입니다.`, `2.3 &lt; 2.8 &lt; 5.4이므로 작은 것부터 ㉠, ㉡, ㉢입니다.`)
  };

  P["6-2-u2-practice-12"] = {
    unit: 2, number: 12, page: 93, name: "두 식을 만족하는 ㉠, ㉡의 합",
    prompt: p("다음을 만족하는 ㉠과 ㉡에 대하여 ㉠+㉡의 값을 구하세요.") + frame("5.92 ÷ ㉠ = 1.6 &nbsp;&nbsp;&nbsp; 2.7 × ㉡ = 9.18", false),
    answer: "7.1",
    solution: p(`5.92 ÷ ㉠ = 1.6에서 ㉠ = 5.92 ÷ 1.6 = 3.7입니다.`, `2.7 × ㉡ = 9.18에서 ㉡ = 9.18 ÷ 2.7 = 3.4입니다. 따라서 ㉠ + ㉡ = 3.7 + 3.4 = 7.1입니다.`)
  };

  P["6-2-u2-practice-13"] = {
    unit: 2, number: 13, page: 93, name: "수 카드로 몫이 가장 큰 나눗셈식 만들기",
    prompt: p(`수 카드 ${bx(0)} ${bx(4)} ${bx(6)} ${bx(8)} ${bx(9)}를 한 번씩 써서 다음과 같은 나눗셈식을 만들려고 한다. 몫이 가장 클 때의 몫을 구하세요.`) +
      `<div style="margin:14px 0;font-size:1.25em;text-align:center">${bx()}.${bx()}${bx()} ÷ ${bx()}.${bx()}</div>`,
    answer: "24.65",
    solution: p(`몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게 만들어야 합니다.`, `나누는 수의 일의 자리에 0을 쓰고 소수 첫째 자리에 가장 작은 수 4를 쓰면 0.4이고, 나누어지는 수는 남은 6, 8, 9로 9.86입니다. 몫은 9.86 ÷ 0.4 = 24.65입니다.`)
  };

  const fig214 = svg(250, 240, "나눗셈 계산 과정의 빈칸 채우기. 나누는 수는 □.□, 나누어지는 수는 7.□4, 몫은 □.8입니다.",
    R(120, 12, 28, 30) + T(156, 36, ".", "middle", 20) + T(172, 36, "8", "middle", 20) +
    `<path d="M84 46H205" style="${ST}"/><path d="M84 46Q92 66 84 88" fill="none" stroke="#222" stroke-width="1.3"/>` +
    R(8, 50, 28, 32) + T(42, 76, ".", "middle", 20) + R(48, 50, 28, 32) +
    T(104, 74, "7", "middle", 20) + T(121, 74, ".", "middle", 20) + R(126, 50, 28, 32) + T(172, 74, "4", "middle", 20) +
    T(104, 108, "6", "middle", 20) + T(140, 108, "5", "middle", 20) + L(90, 118, 195, 118) +
    R(92, 124, 64, 32) + T(172, 148, "4", "middle", 20) +
    T(104, 184, "1", "middle", 20) + T(140, 184, "0", "middle", 20) + T(172, 184, "4", "middle", 20) + L(90, 196, 195, 196) + T(172, 222, "0", "middle", 20), 250);
  P["6-2-u2-practice-14"] = {
    unit: 2, number: 14, page: 93, name: "나눗셈 계산 과정의 빈칸 채우기",
    prompt: p("□ 안에 알맞은 수를 써넣으세요.") + fig214,
    answer: "몫의 □: 5, 나누는 수: 1.3(□.□에 1과 3), 7.□4의 □: 5, 나머지 칸: 10",
    solution: p(`몫의 소수 첫째 자리는 8이고 8 × (나누는 수) = 104이므로 나누는 수는 1.3(13)입니다.`, `몫의 일의 자리 수를 □라 하면 □ × 13 = 65에서 □ = 5입니다. 75 − 65 = 10이므로 나누어지는 수 7.□4의 □는 5이고, 나머지 칸에는 10이 들어갑니다. (1.3 × 5.8 = 7.54로 확인)`)
  };

  const fig215 = svg(260, 240, "나눗셈 계산 과정. 몫은 8.㉣, 나누는 수는 ㉠.㉡, 나누어지는 수는 39.㉢1이고 첫 번째 뺄셈 줄은 빈칸 3개, 그 아래 141, 141, 0입니다.",
    T(148, 34, "8", "middle", 20) + T(166, 34, ".", "middle", 20) + T(184, 34, "㉣", "middle", 20) +
    `<path d="M62 44H215" style="${ST}"/><path d="M62 44Q72 64 62 84" fill="none" stroke="#222" stroke-width="1.3"/>` +
    T(10, 72, "㉠", "start", 20) + T(30, 72, ".", "middle", 20) + T(42, 72, "㉡", "start", 20) +
    T(84, 72, "3", "middle", 20) + T(114, 72, "9", "middle", 20) + T(133, 72, ".", "middle", 20) + T(148, 72, "㉢", "middle", 20) + T(184, 72, "1", "middle", 20) +
    R(70, 84, 28, 28) + R(100, 84, 28, 28) + R(134, 84, 28, 28) + L(66, 122, 200, 122) +
    T(114, 152, "1", "middle", 20) + T(148, 152, "4", "middle", 20) + T(184, 152, "1", "middle", 20) +
    T(114, 184, "1", "middle", 20) + T(148, 184, "4", "middle", 20) + T(184, 184, "1", "middle", 20) + L(100, 194, 200, 194) + T(184, 220, "0", "middle", 20), 260);
  P["6-2-u2-practice-15"] = {
    unit: 2, number: 15, page: 93, name: "나눗셈 계산 과정에서 서로 다른 숫자 ㉠~㉣의 합",
    prompt: p("다음 나눗셈의 계산에서 ㉠, ㉡, ㉢, ㉣은 서로 다른 숫자이다. ㉠+㉡+㉢+㉣의 값을 구하세요.") + fig215,
    answer: "14",
    solution: p(`몫의 소수 첫째 자리 ㉣과 나누는 수의 곱이 1.41이므로 ㉣ × (㉠㉡) = 141입니다. 141 = 3 × 47이므로 ㉣ = 3, 나누는 수 ㉠.㉡ = 4.7(㉠ = 4, ㉡ = 7)입니다.`, `나누는 수 4.7에 일의 자리 몫 8을 곱하면 37.6이고, 39.㉢1 − 37.6 = 1.41이므로 ㉢ = 0입니다(39.01 ÷ 4.7 = 8.3). 서로 다른 숫자 4, 7, 0, 3의 합은 4 + 7 + 0 + 3 = 14입니다.`)
  };

  P["6-2-u2-practice-16"] = {
    unit: 2, number: 16, page: 93, name: "자리 숫자가 같은 나눗셈식에서 ㉠의 값",
    prompt: p("다음 나눗셈식에서 자리 숫자 ㉠이 같은 수일 때, ㉠은 얼마인가?") + `<div style="text-align:center;font-size:1.1em;margin:8px 0">2㉠.4 ÷ 0.3 = ㉠8</div>`,
    answer: "9",
    solution: p(`2㉠.4 = 20 + ㉠ + 0.4, ㉠8 = ㉠ × 10 + 8입니다. 나눗셈을 곱셈으로 바꾸면 2㉠.4 = ㉠8 × 0.3입니다.`, `20.4 + ㉠ = ㉠ × 3 + 2.4에서 18 = ㉠ × 2이므로 ㉠ = 9입니다. (29.4 ÷ 0.3 = 98로 확인)`)
  };

  P["6-2-u2-practice-17"] = {
    unit: 2, number: 17, page: 94, name: "평균과 가장 큰 키의 차의 합으로 학생 수 구하기",
    prompt: p("명빈이네 반 학생들 키의 평균은 148.5 cm이고, 키가 가장 큰 의진이의 키는 168 cm이다. 명빈이네 반 학생들과 의진이 키의 차를 모두 합하면 780 cm가 된다. 명빈이네 반 학생은 모두 몇 명인가?"),
    answer: "40명",
    solution: p(`학생이 모두 □명이라면 (의진이 키 − 각 학생의 키)를 모두 더한 값은 168 × □ − (키의 합)입니다. 키의 합은 148.5 × □이므로 168 × □ − 148.5 × □ = 780입니다.`, `19.5 × □ = 780이므로 □ = 780 ÷ 19.5 = 40(명)입니다. (의진이 자신과의 차는 0이므로 의진이도 학생 수에 포함됩니다.)`)
  };

  P["6-2-u2-practice-18"] = {
    unit: 2, number: 18, page: 94, name: "잘못 계산한 결과로 바르게 계산한 값 구하기",
    prompt: p("어떤 수에 2.73을 더한 후 8.4로 나누어야 할 것을 잘못하여 2.73을 뺀 후 8.4를 곱했더니 511.56이 되었다. 바르게 계산했을 때의 값은 얼마인가?"),
    answer: "7.9",
    solution: p(`잘못 계산한 식은 (어떤 수 − 2.73) × 8.4 = 511.56이므로 어떤 수 − 2.73 = 511.56 ÷ 8.4 = 60.9이고, 어떤 수는 60.9 + 2.73 = 63.63입니다.`, `바르게 계산하면 (63.63 + 2.73) ÷ 8.4 = 66.36 ÷ 8.4 = 7.9입니다.`)
  };

  P["6-2-u2-practice-19"] = {
    unit: 2, number: 19, page: 94, name: "0.31배를 올림해 같아지는 서로 다른 세 자연수의 합",
    prompt: p("서로 다른 세 자연수 ㉮, ㉯, ㉰를 각각 0.31배 한 다음 올림하여 일의 자리까지 나타내면 모두 16이 된다. 세 자연수 ㉮, ㉯, ㉰의 합을 구하세요."),
    answer: "150",
    solution: p(`올림하여 16이 되는 수는 15보다 크고 16 이하인 수이므로 자연수 □에 대하여 15 &lt; □ × 0.31 ≤ 16입니다.`, `□ &gt; 15 ÷ 0.31 = 48.38…이고 □ ≤ 16 ÷ 0.31 = 51.6…이므로 □는 49, 50, 51입니다. 서로 다른 세 자연수이므로 합은 49 + 50 + 51 = 150입니다.`)
  };

  P["6-2-u2-practice-20"] = {
    unit: 2, number: 20, page: 94, name: "세 수의 곱으로 세 수의 합 구하기",
    prompt: p("세 수 가, 나, 다가 있다. 가와 나를 곱하면 0.56, 나와 다를 곱하면 0.96, 가와 다를 곱하면 0.84가 된다. 세 수를 모두 더한 값을 구하세요."),
    answer: "2.7",
    solution: p(`세 식을 모두 곱하면 (가 × 나 × 다) × (가 × 나 × 다) = 0.56 × 0.96 × 0.84 = 0.451584이고, 0.672 × 0.672 = 0.451584이므로 가 × 나 × 다 = 0.672입니다.`, `가 = 0.672 ÷ 0.96 = 0.7, 나 = 0.672 ÷ 0.84 = 0.8, 다 = 0.672 ÷ 0.56 = 1.2입니다. 세 수의 합은 0.7 + 0.8 + 1.2 = 2.7입니다.`)
  };

  P["6-2-u2-practice-21"] = {
    unit: 2, number: 21, page: 94, name: "양초가 타들어 가는 길이로 지난 시간 구하기",
    prompt: p("길이가 31.6 cm인 양초가 있다. 이 양초는 1분에 0.3 cm씩 타들어 간다고 한다. 양초의 길이가 12.4 cm가 되는 때는 불을 붙이고 몇 분이 지났을 때인가?"),
    answer: "64분",
    solution: p(`줄어든 길이는 31.6 − 12.4 = 19.2(cm)입니다.`, `1분에 0.3 cm씩 타들어 가므로 걸린 시간은 19.2 ÷ 0.3 = 64(분)입니다.`)
  };

  P["6-2-u2-practice-22"] = {
    unit: 2, number: 22, page: 94, name: "물이 들어오고 빠지는 물통이 가득 찰 때까지의 시간",
    prompt: p("들이가 453.6 L인 물통에 1분에 3.6 L의 물이 들어오고 1분에 0.45 L씩 물이 빠져나가는 구멍이 있다. 물통에 물을 받기 시작하여 물이 가득 찰 때까지 걸리는 시간은 몇 시간 몇 분인가?"),
    answer: "2시간 24분",
    solution: p(`1분에 늘어나는 물의 양은 3.6 − 0.45 = 3.15(L)입니다.`, `가득 찰 때까지 걸리는 시간은 453.6 ÷ 3.15 = 144(분) = 2시간 24분입니다.`)
  };

  P["6-2-u2-practice-23"] = {
    unit: 2, number: 23, page: 94, name: "도로 양쪽에 간격을 두고 세우는 가로등의 수",
    prompt: p("길이가 0.36 km인 직선 도로 양쪽에 2.4 m 간격으로 가로등을 세우려고 한다. 도로의 시작점과 끝나는 점에도 가로등을 세운다면 필요한 가로등은 모두 몇 개인가? (단, 가로등의 두께는 생각하지 않는다.)"),
    answer: "302개",
    solution: p(`0.36 km = 360 m이고, 한쪽 도로에는 간격이 360 ÷ 2.4 = 150(군데)입니다.`, `시작점과 끝점에도 세우므로 한쪽에 150 + 1 = 151(개)이고, 도로 양쪽에는 151 × 2 = 302(개)가 필요합니다.`)
  };

  P["6-2-u2-practice-24"] = {
    unit: 2, number: 24, page: 94, name: "통나무를 같은 길이로 자르는 횟수",
    prompt: p("길이가 9.84 m인 통나무를 0.82 m씩 자르려고 한다. 모두 몇 번 잘라야 하는가?"),
    answer: "11번",
    solution: p(`9.84 ÷ 0.82 = 12이므로 통나무가 12도막이 됩니다.`, `12도막이 되려면 자르는 횟수는 12 − 1 = 11(번)입니다.`)
  };

  P["6-2-u2-practice-25"] = {
    unit: 2, number: 25, page: 95, name: "가로를 줄이고 세로를 늘인 직사각형의 넓이의 배수",
    prompt: p("가로가 6.2 cm, 세로가 5.4 cm인 직사각형이 있다. 이 직사각형의 가로를 0.155 cm 줄이고, 세로를 1.8 cm 늘여 새로운 직사각형을 만들었을 때, 새로 만든 직사각형의 넓이는 처음 직사각형의 넓이의 몇 배가 되는가?"),
    answer: "13/10배 (1.3배)",
    solution: p(`처음 직사각형의 넓이는 6.2 × 5.4 = 33.48(cm<sup>2</sup>)입니다. 새 직사각형은 가로 6.2 − 0.155 = 6.045(cm), 세로 5.4 + 1.8 = 7.2(cm)이므로 넓이는 6.045 × 7.2 = 43.524(cm<sup>2</sup>)입니다.`, `43.524 ÷ 33.48 = 1.3이므로 새로 만든 직사각형의 넓이는 처음의 ${ff(13, 10)}배입니다.`)
  };

  P["6-2-u2-practice-26"] = {
    unit: 2, number: 26, page: 95, name: "직선 도로 양쪽에 간격이 다르게 세운 깃발의 수",
    prompt: p("길이가 116.64 m인 직선 도로의 양쪽에 처음부터 끝까지 깃발을 세웠다. 도로의 한쪽은 4.86 m 간격으로 세웠고, 다른 한쪽은 3.24 m 간격으로 세웠다. 직선 도로의 양쪽에 세운 깃발은 모두 몇 개인가? (단, 깃발의 두께는 생각하지 않는다.)"),
    answer: "62개",
    solution: p(`4.86 m 간격으로 세운 쪽은 간격이 116.64 ÷ 4.86 = 24(군데)이므로 깃발은 24 + 1 = 25(개)입니다.`, `3.24 m 간격으로 세운 쪽은 간격이 116.64 ÷ 3.24 = 36(군데)이므로 깃발은 36 + 1 = 37(개)입니다. 양쪽에 세운 깃발은 25 + 37 = 62(개)입니다.`)
  };

  P["6-2-u2-practice-27"] = {
    unit: 2, number: 27, page: 95, name: "넓이가 같은 두 직사각형의 둘레의 차",
    prompt: p("세로의 길이가 각각 20.4 cm, 15.3 cm인 두 직사각형의 넓이는 244.8 cm<sup>2</sup>로 같다. 두 직사각형의 둘레의 차는 몇 cm인가?"),
    answer: "2.2 cm",
    solution: p(`가로는 각각 244.8 ÷ 20.4 = 12(cm), 244.8 ÷ 15.3 = 16(cm)입니다.`, `둘레는 (12 + 20.4) × 2 = 64.8(cm), (16 + 15.3) × 2 = 62.6(cm)이므로 차는 64.8 − 62.6 = 2.2(cm)입니다.`)
  };

  const fig228 = svg(330, 190, "마름모. 가로 대각선은 점선이고 왼쪽 꼭짓점에서 중심까지 6.1 cm, 세로 대각선은 점선이며 그 전체 길이를 □ cm로 나타내었습니다.",
    `<polygon points="15,113 165,48 315,113 165,178" fill="${GRAY}" style="${ST}"/>` +
    `<path d="M15 113H315" style="${DASH}"/><path d="M165 48V178" style="${DASH}"/>` +
    PL("M165 105h8v8") +
    T(62, 108, "6.1 cm", "middle", 14) + `<path d="M96 108L162 113" style="${DOT}"/>` +
    `<path d="M165 48Q190 113 165 178" style="${DOT}"/>` +
    R(206, 6, 30, 30) + T(246, 28, "cm", "start", 15) +
    `<path d="M221 36Q222 66 184 78" fill="none" stroke="#222" stroke-width="1"/><polygon points="180,79 189,72 190,82" fill="#222"/>`, 330);
  P["6-2-u2-practice-28"] = {
    unit: 2, number: 28, page: 95, name: "마름모의 넓이로 대각선의 길이 구하기",
    prompt: p(`아래 그림의 마름모 넓이가 32.94 cm<sup>2</sup>일 때, □ 안에 알맞은 수를 구하세요.`) + fig228,
    answer: "5.4",
    solution: p(`가로 대각선은 왼쪽 꼭짓점에서 중심까지가 6.1 cm이므로 전체 길이는 6.1 × 2 = 12.2(cm)입니다.`, `마름모의 넓이 = (한 대각선) × (다른 대각선) ÷ 2이므로 12.2 × □ ÷ 2 = 32.94이고, □ = 32.94 × 2 ÷ 12.2 = 5.4입니다.`)
  };

  const fig229 = svg(340, 240, "사다리꼴. 윗변은 2.52 m, 왼쪽의 높이는 3.2 m이고 넓이는 10.656 제곱미터입니다. 윗변의 오른쪽 끝 ㄱ에서 점선으로 이어진 직사각형 모양의 오른쪽 위 꼭짓점이 ㄴ입니다.",
    `<polygon points="70,35 201,35 287,202 70,202" fill="#b8b8b8" style="${ST}"/>` +
    `<path d="M201 35H287V202" style="${DOT}"/>` +
    PL("M70 43h8v-8") + PL("M70 194h8v8") + PL("M279 35v8h8") +
    `<path d="M70 30Q135 8 201 30" style="${DOT}"/>` + T(135, 22, "2.52 m", "middle", 14) +
    `<path d="M64 35Q18 118 64 202" style="${DOT}"/>` + T(34, 124, "3.2 m", "middle", 14) +
    T(166, 124, "10.656 m²", "middle", 14) +
    T(207, 28, "ㄱ", "start", 13) + T(293, 28, "ㄴ", "start", 13), 340);
  P["6-2-u2-practice-29"] = {
    unit: 2, number: 29, page: 95, name: "사다리꼴의 넓이로 선분 ㄱㄴ의 길이 구하기",
    prompt: p("오른쪽 그림과 같은 사다리꼴 넓이가 10.656 m<sup>2</sup>일 때, 선분 ㄱㄴ의 길이를 구하세요.") + fig229,
    answer: "1.62 m",
    solution: p(`사다리꼴의 아랫변을 □ m라 하면 (2.52 + □) × 3.2 ÷ 2 = 10.656이므로 2.52 + □ = 10.656 × 2 ÷ 3.2 = 6.66이고 □ = 4.14(m)입니다.`, `선분 ㄱㄴ은 아랫변에서 윗변을 뺀 길이이므로 4.14 − 2.52 = 1.62(m)입니다.`)
  };

  const fig230 = svg(350, 222, "직사각형 안에 삼각형 ㄱㄴㄷ과 삼각형 ㄹㅁㄷ을 그린 그림. 왼쪽 변의 길이는 5.4 cm이고 점 ㅁ은 아랫변 위에 있습니다.",
    `<polygon points="90,28 90,178 320,178" fill="${GRAY}" style="${ST}"/><polygon points="320,28 150,178 320,178" fill="${GRAY}" style="${ST}"/>` +
    L(90, 28, 320, 178) + L(320, 28, 150, 178) + L(320, 28, 320, 178) + `<path d="M90 28H320" style="${DOT}"/>` +
    PL("M90 36h8v-8") + PL("M320 36h-8v-8") + PL("M90 170h8v8") +
    `<path d="M84 28Q44 103 84 178" style="${DOT}"/>` + T(46, 108, "5.4 cm", "end", 14) +
    T(84, 20, "ㄱ", "end", 13) + T(326, 20, "ㄹ", "start", 13) + T(84, 198, "ㄴ", "end", 13) + T(150, 198, "ㅁ", "middle", 13) + T(326, 198, "ㄷ", "start", 13), 350);
  P["6-2-u2-practice-30"] = {
    unit: 2, number: 30, page: 95, name: "두 삼각형의 넓이의 비로 변 ㅁㄷ의 길이 구하기",
    prompt: p("오른쪽 그림에서 삼각형 ㄱㄴㄷ의 넓이는 삼각형 ㄹㅁㄷ의 넓이의 1.35배이다. 삼각형 ㄱㄴㄷ의 넓이가 21.87 cm<sup>2</sup>라면, 변 ㅁㄷ의 길이는 몇 cm인가?") + fig230,
    answer: "6 cm",
    solution: p(`삼각형 ㄹㅁㄷ의 넓이는 21.87 ÷ 1.35 = 16.2(cm<sup>2</sup>)입니다. 삼각형 ㄹㅁㄷ의 높이는 변 ㄹㄷ의 길이이고 직사각형의 세로와 같은 5.4 cm입니다.`, `밑변 ㅁㄷ의 길이를 □ cm라 하면 □ × 5.4 ÷ 2 = 16.2이므로 □ = 16.2 × 2 ÷ 5.4 = 6(cm)입니다. (삼각형 ㄱㄴㄷ의 밑변 ㄴㄷ은 21.87 × 2 ÷ 5.4 = 8.1 cm로 확인)`)
  };

  const fig231 = (() => {
    const A = [105, 48], M = [228, 48], Nn = [23, 193], Dd = [145, 193], Rr = [316, 193];
    const vx = Dd[0] - M[0], vy = Dd[1] - M[1], tt = ((A[0] - M[0]) * vx + (A[1] - M[1]) * vy) / (vx * vx + vy * vy);
    const F = [+(M[0] + tt * vx).toFixed(1), +(M[1] + tt * vy).toFixed(1)];
    const ang = Math.atan2(M[1] - Dd[1], M[0] - Dd[0]), ax = +(Dd[0] + 26 * Math.cos(ang)).toFixed(1), ay = +(Dd[1] + 26 * Math.sin(ang)).toFixed(1);
    return svg(340, 235, "사다리꼴 ㄱㄴㄹㅁ 안의 평행사변형 ㄱㄴㄷㅁ. 윗변 ㄱㅁ은 2.4 m이고, 점 ㄱ에서 변 ㅁㄷ에 내린 수선의 길이는 2.1 m이며, 각 ㅁㄷㄹ은 60도입니다.",
      `<polygon points="${A} ${M} ${Rr} ${Nn}" fill="${GRAY}" style="${ST}"/>` + L(M[0], M[1], Dd[0], Dd[1]) + L(Nn[0], Nn[1], Rr[0], Rr[1], "stroke:#222;stroke-width:0.8px;stroke-dasharray:1.5 1.5") +
      `<path d="M${A[0]} ${A[1]}L${F[0]} ${F[1]}" style="${DASH}"/>` + rightMark(F, A, M, 8) +
      `<path d="M${A[0] - 2} ${A[1] + 6}L${A[0] + 4} ${A[1] + 40}" style="${DOT}"/>` + `<path d="M${F[0] - 26} ${F[1] + 2}L${F[0] - 6} ${F[1] + 2}" style="${DOT}"/>` +
      `<path d="M${A[0] + 2} ${A[1] - 4}Q${(A[0] + M[0]) / 2} ${A[1] - 26} ${M[0] - 2} ${M[1] - 4}" style="${DOT}"/>` + T((A[0] + M[0]) / 2, 33, "2.4 m", "middle", 14) +
      T(F[0] - 66, F[1] + 4, "2.1 m", "middle", 14) + `<path d="M${Dd[0] + 26} ${Dd[1]}A26 26 0 0 0 ${ax} ${ay}" fill="none" stroke="#222" stroke-width="1"/>` +
      T(Dd[0] + 34, Dd[1] - 8, "60°", "start", 13) +
      T(A[0] - 8, A[1] - 2, "ㄱ", "end", 13) + T(M[0] + 6, M[1] - 2, "ㅁ", "start", 13) + T(Nn[0] - 4, Nn[1] + 18, "ㄴ", "end", 13) + T(Dd[0], Dd[1] + 18, "ㄷ", "middle", 13) + T(Rr[0] + 6, Rr[1] + 18, "ㄹ", "start", 13), 340);
  })();
  P["6-2-u2-practice-31"] = {
    unit: 2, number: 31, page: 95, name: "평행사변형과 삼각형을 붙인 사다리꼴의 넓이",
    prompt: p("다음 그림에서 사각형 ㄱㄴㄷㅁ은 평행사변형이고 넓이는 8.4 m<sup>2</sup>이다. 변 ㅁㄷ의 길이와 변 ㅁㄹ의 길이가 같을 때, 사다리꼴 ㄱㄴㄹㅁ의 넓이를 구하세요.") + fig231,
    answer: "15.4 m²",
    solution: p(`평행사변형 ㄱㄴㄷㅁ에서 변 ㅁㄷ을 밑변으로 보면 높이가 2.1 m이므로 변 ㅁㄷ = 8.4 ÷ 2.1 = 4(m)입니다. 변 ㄱㅁ을 밑변으로 보면 높이는 8.4 ÷ 2.4 = 3.5(m)입니다.`, `삼각형 ㅁㄷㄹ은 변 ㅁㄷ과 변 ㅁㄹ의 길이가 같고 각 ㅁㄷㄹ이 60°이므로 세 각이 모두 60°인 정삼각형이고 변 ㄷㄹ = 4 m입니다. 윗변 2.4 m, 아랫변 2.4 + 4 = 6.4(m), 높이 3.5 m이므로 사다리꼴의 넓이는 (2.4 + 6.4) × 3.5 ÷ 2 = 15.4(m<sup>2</sup>)입니다. (평행사변형 8.4 + 삼각형 4 × 3.5 ÷ 2 = 7 → 15.4로 확인)`)
  };

  const fig232 = (() => {
    const s = 18, X = v => +(30 + v * s).toFixed(1), Y = v => +(222 - v * s).toFixed(1);
    const Nn = [X(0), Y(0)], Dd = [X(12.3), Y(0)], G = [X(4.1), Y(10.4)], Rr = [X(12.3), Y(10.4)], Mm = [X(6.15), Y(5.2)];
    return svg(300, 262, "사다리꼴 ㄱㄴㄷㄹ. 윗변 ㄱㄹ은 8.2 cm, 아랫변 ㄴㄷ은 12.3 cm이고 변 ㄹㄷ은 두 밑변에 수직입니다. 대각선 ㄴㄹ의 가운데 점 ㅁ과 꼭짓점 ㄱ, ㄷ을 이어 삼각형 ㄱㅁㄷ을 만들었습니다.",
      `<polygon points="${G} ${Rr} ${Dd} ${Nn}" fill="none" style="${ST}"/>` + L(Nn[0], Nn[1], Rr[0], Rr[1]) + L(G[0], G[1], Dd[0], Dd[1]) + L(G[0], G[1], Mm[0], Mm[1]) + L(Mm[0], Mm[1], Dd[0], Dd[1]) +
      `<circle cx="${Mm[0]}" cy="${Mm[1]}" r="2" fill="#222"/>` +
      PL(`M${Rr[0] - 8} ${Rr[1]}v8h8`) + PL(`M${Dd[0] - 8} ${Dd[1]}v-8h8`) +
      `<path d="M${G[0] + 2} ${G[1] - 4}Q${(G[0] + Rr[0]) / 2} ${G[1] - 24} ${Rr[0] - 2} ${Rr[1] - 4}" style="${DOT}"/>` + T((G[0] + Rr[0]) / 2, G[1] - 10, "8.2 cm", "middle", 14) +
      `<path d="M${Nn[0] + 2} ${Nn[1] + 6}Q${(Nn[0] + Dd[0]) / 2} ${Nn[1] + 26} ${Dd[0] - 2} ${Dd[1] + 6}" style="${DOT}"/>` + T((Nn[0] + Dd[0]) / 2, Nn[1] + 38, "12.3 cm", "middle", 14) +
      T(G[0] - 6, G[1] - 6, "ㄱ", "end", 13) + T(Rr[0] + 6, Rr[1] - 6, "ㄹ", "start", 13) + T(Nn[0] - 6, Nn[1] + 14, "ㄴ", "end", 13) + T(Dd[0] + 6, Dd[1] + 14, "ㄷ", "start", 13) + T(Mm[0], Mm[1] + 18, "ㅁ", "middle", 13), 300);
  })();
  P["6-2-u2-practice-32"] = {
    unit: 2, number: 32, page: 95, name: "사다리꼴 안에서 삼각형 ㄱㅁㄷ의 넓이 구하기",
    prompt: p("사다리꼴 ㄱㄴㄷㄹ의 넓이는 106.6 cm<sup>2</sup>이다. 선분 ㄴㅁ과 선분 ㅁㄹ의 길이가 같을 때 삼각형 ㄱㅁㄷ의 넓이는 몇 cm<sup>2</sup>인지 구하세요.") + fig232,
    answer: "533/50 cm² (10.66 cm²)",
    solution: p(`사다리꼴의 높이는 106.6 × 2 ÷ (8.2 + 12.3) = 10.4(cm)입니다. 대각선 ㄴㄹ로 나누면 삼각형 ㄱㄴㄹ은 8.2 × 10.4 ÷ 2 = 42.64(cm<sup>2</sup>), 삼각형 ㄴㄷㄹ은 12.3 × 10.4 ÷ 2 = 63.96(cm<sup>2</sup>)입니다.`, `점 ㅁ이 선분 ㄴㄹ의 가운데이므로 삼각형 ㄱㄴㅁ과 삼각형 ㄱㅁㄹ은 넓이가 각각 42.64 ÷ 2 = 21.32(cm<sup>2</sup>)이고, 삼각형 ㄴㄷㅁ과 삼각형 ㅁㄷㄹ은 넓이가 각각 63.96 ÷ 2 = 31.98(cm<sup>2</sup>)입니다. 사각형 ㄱㅁㄷㄹ의 넓이는 21.32 + 31.98 = 53.3(cm<sup>2</sup>)이고, 여기서 삼각형 ㄱㄷㄹ(8.2 × 10.4 ÷ 2 = 42.64)을 빼면 삼각형 ㄱㅁㄷ의 넓이는 53.3 − 42.64 = 10.66(cm<sup>2</sup>)입니다.`)
  };
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-16: 6-2 심화 확인학습 원문 데이터(2단원 소수의 나눗셈, PDF 96~104쪽, 교재 확인학습 33~104번). 항목 형식과 규칙은 source-6-2-simhwa-practice.js 머리말과 작업 지시서를 본다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA62_PRACTICE = root.HSE_SIMHWA62_PRACTICE || {};
  P["6-2-u2-practice-33"] = { unit: 2, number: 33, page: 96,
    name: "겹쳐 그린 원의 개수 구하기",
    prompt: "<p>지름이 15.4cm인 원을 2.5cm씩 겹치게 한 줄로 길게 그렸더니 전체 길이가 196cm가 되었다. 그린 원은 모두 몇 개인지 구하세요.</p><svg viewBox=\"0 0 360 140\" style=\"width:100%;max-width:360px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"지름 15.4cm인 원을 2.5cm씩 겹치게 한 줄로 그린 그림. 전체 길이는 196cm입니다.\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"50\" cy=\"52\" r=\"40\" stroke=\"#222\" stroke-width=\"1.4\" fill=\"none\"/><circle cx=\"50\" cy=\"52\" r=\"2\" fill=\"#222\"/><circle cx=\"117\" cy=\"52\" r=\"40\" stroke=\"#222\" stroke-width=\"1.4\" fill=\"none\"/><circle cx=\"117\" cy=\"52\" r=\"2\" fill=\"#222\"/><circle cx=\"300\" cy=\"52\" r=\"40\" stroke=\"#222\" stroke-width=\"1.4\" fill=\"none\"/><circle cx=\"300\" cy=\"52\" r=\"2\" fill=\"#222\"/><line x1=\"10\" y1=\"52\" x2=\"90\" y2=\"52\" stroke=\"#222\" stroke-width=\"1.4\"/><path d=\"M12 49 Q50 8 88 49\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"24.0\" y=\"33.0\" width=\"52.0\" height=\"15.0\" fill=\"#fff\"/><text x=\"50.0\" y=\"44.0\" text-anchor=\"middle\" font-size=\"11\" fill=\"#222\" style=\"font-family:inherit\">15.4 cm</text><line x1=\"77\" y1=\"60\" x2=\"90\" y2=\"60\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M78 60 l4 -2.5 v5 z M89 60 l-4 -2.5 v5 z\" fill=\"#222\"/><line x1=\"84\" y1=\"64\" x2=\"98\" y2=\"92\" stroke=\"#444\" stroke-width=\".8\"/><text x=\"100.0\" y=\"104.0\" text-anchor=\"start\" font-size=\"11\" fill=\"#222\" style=\"font-family:inherit\">2.5 cm</text><text x=\"205.0\" y=\"56.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"#222\" style=\"font-family:inherit\">......</text><line x1=\"10\" y1=\"94\" x2=\"10\" y2=\"130\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"340\" y1=\"94\" x2=\"340\" y2=\"130\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"10\" y1=\"122\" x2=\"340\" y2=\"122\" stroke=\"#222\" stroke-width=\"1\" stroke-dasharray=\"1.5 1.5\"/><path d=\"M10 122 l7 -3 v6 z M340 122 l-7 -3 v6 z\" fill=\"#222\"/><rect x=\"145.0\" y=\"114.0\" width=\"60.0\" height=\"16.0\" fill=\"#fff\"/><text x=\"175.0\" y=\"126.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"#222\" style=\"font-family:inherit\">196 cm</text></svg>",
    answer: "15개",
    solution: "<p>원이 □개이면 전체 길이는 (15.4×□)−(2.5×(□−1))입니다.</p><p>15.4×□−2.5×□+2.5=196이므로 12.9×□=193.5, □=193.5÷12.9=15입니다.</p>" };
  P["6-2-u2-practice-34"] = { unit: 2, number: 34, page: 96,
    name: "겹쳐 이은 색 테이프의 장수 구하기",
    prompt: "<p>한 장의 길이가 23.5cm인 색 테이프를 3.2cm씩 겹치게 이었더니 이은 색 테이프의 전체 길이가 348.3cm가 되었다. 이은 색 테이프는 모두 몇 장인지 구하세요.</p>",
    answer: "17장",
    solution: "<p>색 테이프가 □장이면 전체 길이는 23.5×□−3.2×(□−1)입니다.</p><p>23.5×□−3.2×□+3.2=348.3이므로 20.3×□=345.1, □=345.1÷20.3=17입니다.</p>" };
  P["6-2-u2-practice-35"] = { unit: 2, number: 35, page: 96,
    name: "직사각형을 나눈 가로선의 개수 구하기",
    prompt: "<p>오른쪽 그림과 같이 직사각형 안에 세로로 선을 6개 그어서 합동인 직사각형 7개로 나누었다. 가로로 선을 몇 개 더 그어서 합동인 작은 직사각형을 만들었더니 직사각형 한 개의 넓이가 89.25cm²가 되었다. 가로로 그은 선은 모두 몇 개인가?</p><svg viewBox=\"0 0 340 185\" style=\"width:100%;max-width:330px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"가로 73.5cm, 세로 42.5cm인 직사각형을 세로선 6개로 합동인 직사각형 7개로 나눈 그림\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"36\" width=\"216\" height=\"125\" fill=\"#dcdcdc\" stroke=\"#222\" stroke-width=\"1.4\" fill=\"none\"/><line x1=\"60.9\" y1=\"36\" x2=\"60.9\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"91.7\" y1=\"36\" x2=\"91.7\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"122.6\" y1=\"36\" x2=\"122.6\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"153.4\" y1=\"36\" x2=\"153.4\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"184.3\" y1=\"36\" x2=\"184.3\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"215.1\" y1=\"36\" x2=\"215.1\" y2=\"161\" stroke=\"#222\" stroke-width=\"1.4\"/><path d=\"M30 34 Q138.0 2 246 34\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"110.0\" y=\"10.0\" width=\"56.0\" height=\"18.0\" fill=\"#fff\"/><text x=\"138.0\" y=\"24.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"#222\" style=\"font-family:inherit\">73.5cm</text><path d=\"M248 36 Q290 98.5 248 161\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"258.0\" y=\"89.5\" width=\"56.0\" height=\"18.0\" fill=\"#fff\"/><text x=\"260.0\" y=\"103.5\" text-anchor=\"start\" font-size=\"14\" fill=\"#222\" style=\"font-family:inherit\">42.5cm</text></svg>",
    answer: "4개",
    solution: "<p>전체 넓이는 73.5×42.5=3123.75(cm²)이므로 작은 직사각형은 3123.75÷89.25=35(개)입니다.</p><p>세로선 6개로 이미 7칸이므로 가로로 35÷7=5줄이 되어야 하고, 가로선은 5−1=4(개)입니다.</p>" };
  P["6-2-u2-practice-36"] = { unit: 2, number: 36, page: 96,
    name: "벽에 붙일 정사각형 타일의 장수 구하기",
    prompt: "<p>다음 그림과 같은 직사각형 모양의 벽에 한 변의 길이가 15cm인 정사각형 모양의 타일을 빈틈없이 붙이려고 한다. 필요한 타일은 모두 몇 장인가?</p><svg viewBox=\"0 0 220 225\" style=\"width:100%;max-width:220px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"세로 3.3m, 가로 1.8m인 직사각형 모양의 벽\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"80\" y=\"16\" width=\"90\" height=\"165\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1.4\" fill=\"none\"/><path d=\"M78 16 Q46 98.5 78 181\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"16.0\" y=\"89.5\" width=\"48.0\" height=\"18.0\" fill=\"#fff\"/><text x=\"62.0\" y=\"103.5\" text-anchor=\"end\" font-size=\"14\" fill=\"#222\" style=\"font-family:inherit\">3.3 m</text><path d=\"M80 184 Q125.0 213 170 184\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"101.0\" y=\"189.0\" width=\"48.0\" height=\"18.0\" fill=\"#fff\"/><text x=\"125.0\" y=\"203.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"#222\" style=\"font-family:inherit\">1.8 m</text></svg>",
    answer: "264장",
    solution: "<p>3.3m=330cm, 1.8m=180cm이므로 가로로 180÷15=12(장), 세로로 330÷15=22(장)이 필요합니다.</p><p>타일은 모두 12×22=264(장)입니다.</p>" };
  P["6-2-u2-practice-37"] = { unit: 2, number: 37, page: 96,
    name: "페달을 돌린 횟수 구하기",
    prompt: "<p>어떤 자전거는 바퀴가 한 바퀴 돌 때 144cm씩 가고, 페달을 한 번 돌릴 때마다 바퀴는 2.5바퀴씩 돈다고 한다. 이 자전거로 46.8m를 가려면 페달을 몇 번 돌려야 하는가?</p>",
    answer: "13번",
    solution: "<p>페달을 한 번 돌리면 144×2.5=360(cm)를 갑니다.</p><p>46.8m=4680cm이므로 4680÷360=13(번) 돌려야 합니다.</p>" };
  P["6-2-u2-practice-38"] = { unit: 2, number: 38, page: 96,
    name: "한국인 승객 수 구하기",
    prompt: "<p>어느 여객기에 남자 승객 140명이 탑승했다. 그중 0.8은 한국인이고 이 인원은 한국인 여자 승객의 0.7이다. 이 여객기에 탑승한 한국인은 모두 몇 명인가?</p>",
    answer: "272명",
    solution: "<p>한국인 남자 승객은 140×0.8=112(명)입니다.</p><p>한국인 여자 승객을 □명이라 하면 □×0.7=112이므로 □=112÷0.7=160입니다.</p><p>한국인은 모두 112+160=272(명)입니다.</p>" };
  P["6-2-u2-practice-39"] = { unit: 2, number: 39, page: 96,
    name: "소설책 전체 쪽수 구하기",
    prompt: "<p>정아는 어제까지 소설책을 전체의 0.25만큼 읽었고 오늘은 어제까지 읽고 남은 부분의 0.2만큼 읽었더니 156쪽이 남았다. 정아가 읽고 있는 소설책은 모두 몇 쪽인가?</p>",
    answer: "260쪽",
    solution: "<p>어제까지 읽고 남은 부분은 전체의 1−0.25=0.75입니다.</p><p>오늘 읽고 남은 부분은 0.75×(1−0.2)=0.6이므로 전체의 0.6이 156쪽입니다.</p><p>전체는 156÷0.6=260(쪽)입니다.</p>" };
  P["6-2-u2-practice-40"] = { unit: 2, number: 40, page: 96,
    name: "규칙에 따라 색칠한 부분의 넓이 구하기",
    prompt: "<p>똑같은 크기의 직사각형에 다음과 같은 규칙으로 똑같이 나누어 색칠하였다. 열째 직사각형의 색칠한 부분의 넓이가 2.6cm²일 때 여덟째 직사각형의 색칠한 부분의 넓이는 몇 cm²인가?</p><svg viewBox=\"0 0 460 160\" style=\"width:100%;max-width:460px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"똑같은 크기의 직사각형을 첫째는 전체 색칠, 둘째는 2×2칸 중 대각선 2칸, 셋째는 3×3칸 중 대각선 3칸, 넷째는 4×4칸 중 대각선 4칸 색칠한 그림\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"10\" width=\"84\" height=\"118\" fill=\"#8c8c8c\" stroke=\"#222\" stroke-width=\"1.6\"/><rect x=\"157.0\" y=\"10.0\" width=\"42.0\" height=\"59.0\" fill=\"#8c8c8c\"/><rect x=\"115.0\" y=\"69.0\" width=\"42.0\" height=\"59.0\" fill=\"#8c8c8c\"/><line x1=\"157.0\" y1=\"10\" x2=\"157.0\" y2=\"128\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"115\" y1=\"69.0\" x2=\"199\" y2=\"69.0\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"115\" y=\"10\" width=\"84\" height=\"118\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><rect x=\"276.0\" y=\"10.0\" width=\"28.0\" height=\"39.3\" fill=\"#8c8c8c\"/><rect x=\"248.0\" y=\"49.3\" width=\"28.0\" height=\"39.3\" fill=\"#8c8c8c\"/><rect x=\"220.0\" y=\"88.7\" width=\"28.0\" height=\"39.3\" fill=\"#8c8c8c\"/><line x1=\"248.0\" y1=\"10\" x2=\"248.0\" y2=\"128\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"220\" y1=\"49.3\" x2=\"304\" y2=\"49.3\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"276.0\" y1=\"10\" x2=\"276.0\" y2=\"128\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"220\" y1=\"88.7\" x2=\"304\" y2=\"88.7\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"220\" y=\"10\" width=\"84\" height=\"118\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><rect x=\"388.0\" y=\"10.0\" width=\"21.0\" height=\"29.5\" fill=\"#8c8c8c\"/><rect x=\"367.0\" y=\"39.5\" width=\"21.0\" height=\"29.5\" fill=\"#8c8c8c\"/><rect x=\"346.0\" y=\"69.0\" width=\"21.0\" height=\"29.5\" fill=\"#8c8c8c\"/><rect x=\"325.0\" y=\"98.5\" width=\"21.0\" height=\"29.5\" fill=\"#8c8c8c\"/><line x1=\"346.0\" y1=\"10\" x2=\"346.0\" y2=\"128\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"325\" y1=\"39.5\" x2=\"409\" y2=\"39.5\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"367.0\" y1=\"10\" x2=\"367.0\" y2=\"128\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"325\" y1=\"69.0\" x2=\"409\" y2=\"69.0\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"388.0\" y1=\"10\" x2=\"388.0\" y2=\"128\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"325\" y1=\"98.5\" x2=\"409\" y2=\"98.5\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"325\" y=\"10\" width=\"84\" height=\"118\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><text x=\"52.0\" y=\"150.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"#222\" style=\"font-family:inherit\">첫째</text><text x=\"157.0\" y=\"150.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"#222\" style=\"font-family:inherit\">둘째</text><text x=\"262.0\" y=\"150.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"#222\" style=\"font-family:inherit\">셋째</text><text x=\"367.0\" y=\"150.0\" text-anchor=\"middle\" font-size=\"12\" fill=\"#222\" style=\"font-family:inherit\">넷째</text><text x=\"430.0\" y=\"73.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">......</text></svg>",
    answer: "3.25cm²",
    solution: "<p>□째 직사각형은 가로, 세로를 각각 □칸으로 나눈 □×□칸 중 □칸을 색칠하므로 색칠한 부분은 전체의 1/□입니다.</p><p>열째는 전체의 1/10이 2.6cm²이므로 직사각형 전체의 넓이는 26cm²입니다.</p><p>여덟째는 전체의 1/8이므로 26÷8=3.25(cm²)입니다.</p>" };
  P["6-2-u2-practice-41"] = { unit: 2, number: 41, page: 97,
    name: "몫을 반올림했을 때 각 자리 수의 합",
    prompt: "<p>14.6÷0.37의 몫을 반올림하여 소수 100째 자리까지 나타냈을 때, 몫의 각 자리 수의 합을 구하세요.</p>",
    answer: "611",
    solution: "<p>14.6÷0.37=39.459459459…로 소수 첫째 자리부터 4, 5, 9가 되풀이됩니다.</p><p>99째 자리까지 4, 5, 9가 33번 되풀이되고, 100째 자리는 4, 101째 자리는 5이므로 반올림하면 100째 자리는 5가 됩니다.</p><p>각 자리 수의 합은 3+9+(4+5+9)×33+5=611입니다.</p>" };
  P["6-2-u2-practice-42"] = { unit: 2, number: 42, page: 97,
    name: "소수 1000째·2000째 자리 숫자의 합",
    prompt: "<p>13.57÷2.7의 몫을 구할 때, 몫의 소수 1000째 자리에 해당하는 숫자와 2000째 자리에 해당하는 숫자의 합을 구하세요.</p>",
    answer: "11",
    solution: "<p>13.57÷2.7=5.0259259259…로 소수 둘째 자리부터 2, 5, 9가 되풀이됩니다.</p><p>1000째 자리는 둘째 자리부터 999번째 수이고 999÷3=333이므로 되풀이되는 마지막 수 9입니다.</p><p>2000째 자리는 1999번째 수이고 1999÷3=666…1이므로 되풀이되는 첫째 수 2입니다.</p><p>따라서 9+2=11입니다.</p>" };
  P["6-2-u2-practice-43"] = { unit: 2, number: 43, page: 97,
    name: "수 카드로 몫이 가장 큰 나눗셈식 만들기",
    prompt: "<p>수 카드 <span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">6</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">4</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">8</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">3</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">9</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">1</span>을 □ 안에 한 번씩만 써넣어 몫이 가장 크게 되는 나눗셈식을 만들고, 몫을 반올림하여 소수 둘째 자리까지 나타내세요.</p><p style=\"text-align:center\"><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">&nbsp;</span>.<span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">&nbsp;</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">&nbsp;</span> ÷ <span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">&nbsp;</span>.<span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">&nbsp;</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">&nbsp;</span></p>",
    answer: "9.86÷1.34, 몫 7.36",
    solution: "<p>몫이 가장 크려면 나누어지는 수는 가장 크게, 나누는 수는 가장 작게 만들어야 합니다.</p><p>큰 수부터 9, 8, 6으로 9.86, 작은 수부터 1, 3, 4로 1.34를 만듭니다.</p><p>9.86÷1.34=7.358…이므로 반올림하여 소수 둘째 자리까지 나타내면 7.36입니다.</p>" };
  P["6-2-u2-practice-44"] = { unit: 2, number: 44, page: 97,
    name: "몫이 가장 클 때의 값 어림하기",
    prompt: "<p>두 수 ㉮, ㉯가 있다. ㉮는 51 이상 61 이하인 수이고 ㉯는 2.97 이상 5.86 이하인 수이다. ㉮÷㉯의 몫 중 가장 큰 수를 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
    answer: "20.54",
    solution: "<p>몫이 가장 크려면 ㉮는 가장 큰 수인 61, ㉯는 가장 작은 수인 2.97이어야 합니다.</p><p>61÷2.97=20.538…이므로 반올림하여 소수 둘째 자리까지 나타내면 20.54입니다.</p>" };
  P["6-2-u2-practice-45"] = { unit: 2, number: 45, page: 97,
    name: "올림·버림 기호를 쓴 식 계산하기",
    prompt: "<p>[ ]는 [1.75]=2와 같이 올림하여 일의 자리까지 나타내고, { }는 {8.14}=8과 같이 버림하여 일의 자리까지 나타낼 때, 다음을 계산하세요.</p><p style=\"text-align:center\">{{180.9÷5.2}÷[33.7÷2.6]}</p>",
    answer: "2",
    solution: "<p>180.9÷5.2=34.78…이므로 {180.9÷5.2}=34입니다.</p><p>33.7÷2.6=12.96…이므로 [33.7÷2.6]=13입니다.</p><p>34÷13=2.61…이므로 {34÷13}=2입니다.</p>" };
  P["6-2-u2-practice-46"] = { unit: 2, number: 46, page: 97,
    name: "몫의 어림값에서 □ 안에 들어갈 숫자",
    prompt: "<p>나눗셈의 몫을 반올림하여 소수 둘째 자리까지 나타내면 1.08이다. 1부터 9까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 구하세요.</p><p style=\"text-align:center\">10.□2÷9.9</p>",
    answer: "7",
    solution: "<p>몫이 1.075 이상 1.085 미만이므로 나누어지는 수는 9.9×1.075=10.6425 이상 9.9×1.085=10.7415 미만입니다.</p><p>10.□2가 이 범위에 들어가는 경우는 10.72뿐이므로 □ 안에 들어갈 숫자는 7입니다.</p>" };
  P["6-2-u2-practice-47"] = { unit: 2, number: 47, page: 97,
    name: "몫을 어림한 값으로 가장 작은 수 구하기",
    prompt: "<p>어떤 수를 3.8로 나눈 몫을 반올림하여 소수 첫째 자리까지 나타내면 0.7이 된다고 한다. 어떤 수 중에서 가장 작은 수를 구하세요.</p>",
    answer: "2.47",
    solution: "<p>몫은 0.65 이상 0.75 미만입니다.</p><p>어떤 수는 3.8×0.65=2.47 이상 3.8×0.75=2.85 미만이므로 가장 작은 수는 2.47입니다.</p>" };
  P["6-2-u2-practice-48"] = { unit: 2, number: 48, page: 97,
    name: "버림한 몫으로 ㉠이 될 수 있는 수의 개수",
    prompt: "<p>23.5÷㉠의 몫을 버림하여 소수 첫째 자리까지 나타내면 3.1이 된다. ㉠이 소수 두 자리 수라고 할 때, ㉠이 될 수 있는 수는 모두 몇 개인가?</p>",
    answer: "22개",
    solution: "<p>몫은 3.1 이상 3.2 미만이므로 ㉠은 23.5÷3.2=7.34375 초과, 23.5÷3.1=7.58… 이하입니다.</p><p>소수 두 자리 수는 7.35부터 7.58까지 24개이고, 그중 소수 두 자리 수가 아닌 7.40, 7.50을 빼면 24−2=22(개)입니다.</p>" };
  P["6-2-u2-practice-49"] = { unit: 2, number: 49, page: 98,
    name: "반올림한 몫으로 소수 두 자리 수 구하기",
    prompt: "<p>78.25를 어떤 소수 두 자리 수로 나눈 몫을 반올림하여 소수 첫째 자리까지 구하면 18.3이다. 어떤 소수 두 자리 수를 모두 구하세요.</p>",
    answer: "4.27, 4.28",
    solution: "<p>몫은 18.25 이상 18.35 미만입니다.</p><p>어떤 수는 78.25÷18.35=4.264… 초과, 78.25÷18.25=4.287… 이하인 소수 두 자리 수이므로 4.27, 4.28입니다.</p>" };
  P["6-2-u2-practice-50"] = { unit: 2, number: 50, page: 98,
    name: "합과 차로 두 수를 구해 몫 어림하기",
    prompt: "<p>합이 15.31, 차가 3.15인 두 수가 있다. 이 두 수 중에서 큰 수를 작은 수로 나눈 몫을 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
    answer: "1.52",
    solution: "<p>큰 수는 (15.31+3.15)÷2=9.23, 작은 수는 (15.31−3.15)÷2=6.08입니다.</p><p>9.23÷6.08=1.518…이므로 반올림하여 소수 둘째 자리까지 나타내면 1.52입니다.</p>" };
  P["6-2-u2-practice-51"] = { unit: 2, number: 51, page: 98,
    name: "약속한 식을 계산하고 반올림하기",
    prompt: "<p>㉮☆㉯=<span class=\"math-fraction\" role=\"img\" aria-label=\"㉮−㉯분의 ㉮÷㉯\"><span>㉮÷㉯</span><span>㉮−㉯</span></span>, ㉮★㉯=<span class=\"math-fraction\" role=\"img\" aria-label=\"㉮+㉯분의 ㉮÷㉯\"><span>㉮÷㉯</span><span>㉮+㉯</span></span>와 같이 약속할 때, (6☆2)☆(2★8)의 값을 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
    answer: "41.38",
    solution: "<p>6☆2=(6÷2)÷(6−2)=3÷4=0.75, 2★8=(2÷8)÷(2+8)=0.25÷10=0.025입니다.</p><p>0.75☆0.025=(0.75÷0.025)÷(0.75−0.025)=30÷0.725=41.379…이므로 41.38입니다.</p>" };
  P["6-2-u2-practice-52"] = { unit: 2, number: 52, page: 98,
    name: "사탕을 만들 때 필요한 물엿의 양",
    prompt: "<p>어느 가게에서 사탕 한 개를 만드는 데 설탕 26.7g과 물엿은 11.4g이 필요하다. 이 가게에서 설탕 520.8g을 사용하여 가능한 많은 사탕을 만든다고 할 때, 필요한 물엿의 양은 몇 g인가?</p>",
    answer: "216.6g",
    solution: "<p>520.8÷26.7=19.5…이므로 사탕을 19개까지 만들 수 있습니다.</p><p>필요한 물엿은 11.4×19=216.6(g)입니다.</p>" };
  P["6-2-u2-practice-53"] = { unit: 2, number: 53, page: 98,
    name: "만들 수 있는 금반지의 개수",
    prompt: "<p>20g짜리 금괴를 녹여 한 개의 무게가 3.75g인 금반지를 만들었다. 금반지 1개를 만들 때마다 0.02g의 금이 사라진다고 할 때, 만들 수 있는 금반지는 모두 몇 개인가?</p>",
    answer: "5개",
    solution: "<p>금반지 1개를 만들 때마다 3.75+0.02=3.77(g)의 금이 필요합니다.</p><p>20÷3.77=5.3…이므로 금반지는 5개까지 만들 수 있습니다.</p>" };
  P["6-2-u2-practice-54"] = { unit: 2, number: 54, page: 98,
    name: "만들 수 있는 크림 빵의 개수",
    prompt: "<p>어느 빵집에서 크림 빵 한 개를 만드는 데 밀가루 35.2g과 크림 46.5g이 필요하다. 현재 이 빵집에는 크림 909.7g과 밀가루 1255.5g이 남아 있다. 남은 재료로 만들 수 있는 크림 빵은 최대 몇 개인가?</p>",
    answer: "19개",
    solution: "<p>크림으로는 909.7÷46.5=19.5…이므로 19개, 밀가루로는 1255.5÷35.2=35.6…이므로 35개를 만들 수 있습니다.</p><p>두 재료가 모두 충분해야 하므로 최대 19개입니다.</p>" };
  P["6-2-u2-practice-55"] = { unit: 2, number: 55, page: 98,
    name: "1시간 동안 달리는 거리 어림하기",
    prompt: "<p>어느 마라톤 선수가 42.195km를 2시간 24분 만에 완주하였다고 한다. 이 선수가 1시간 동안 달리는 거리는 약 몇 km인지 반올림하여 소수 둘째 자리까지 구하세요.</p>",
    answer: "17.58km",
    solution: "<p>2시간 24분=2.4시간입니다.</p><p>42.195÷2.4=17.58125이므로 반올림하여 소수 둘째 자리까지 나타내면 17.58km입니다.</p>" };
  P["6-2-u2-practice-56"] = { unit: 2, number: 56, page: 98,
    name: "직사각형의 가로 길이 어림하기",
    prompt: "<p>넓이가 72.4cm²인 직사각형 모양의 종이가 있다. 세로가 9.7cm일 때 가로는 약 몇 cm인지 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
    answer: "7.46cm",
    solution: "<p>(가로)=(넓이)÷(세로)=72.4÷9.7=7.463…입니다.</p><p>반올림하여 소수 둘째 자리까지 나타내면 7.46cm입니다.</p>" };
  P["6-2-u2-practice-57"] = { unit: 2, number: 57, page: 99,
    name: "직사각형에서 자를 수 있는 정사각형의 개수",
    prompt: "<p>다음 그림과 같은 직사각형을 한 변의 길이가 4.5cm인 정사각형 모양으로 최대한 많이 나누어 자르려고 한다. 잘라서 만들어진 정사각형은 모두 몇 개인가?</p><svg viewBox=\"0 0 290 205\" style=\"width:100%;max-width:300px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"가로 43.5cm, 세로 38.6cm인 직사각형\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"36\" y=\"40\" width=\"170\" height=\"151\" fill=\"#707070\" stroke=\"#222\" stroke-width=\"1.4\" fill=\"none\"/><path d=\"M36 38 Q121.0 10 206 38\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"91.0\" y=\"14.0\" width=\"60.0\" height=\"18.0\" fill=\"#fff\"/><text x=\"121.0\" y=\"28.0\" text-anchor=\"middle\" font-size=\"14\" fill=\"#222\" style=\"font-family:inherit\">43.5 cm</text><path d=\"M208 40 Q240 115.5 208 191\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"216.0\" y=\"106.5\" width=\"60.0\" height=\"18.0\" fill=\"#fff\"/><text x=\"218.0\" y=\"120.5\" text-anchor=\"start\" font-size=\"14\" fill=\"#222\" style=\"font-family:inherit\">38.6 cm</text></svg>",
    answer: "72개",
    solution: "<p>가로로는 43.5÷4.5=9.6…이므로 9개, 세로로는 38.6÷4.5=8.5…이므로 8개를 자를 수 있습니다.</p><p>정사각형은 모두 9×8=72(개)입니다.</p>" };
  P["6-2-u2-practice-58"] = { unit: 2, number: 58, page: 99,
    name: "창고에 넣을 수 있는 상자의 개수",
    prompt: "<p>가로가 8.25m, 세로가 20.5m, 높이가 4.6m인 창고가 있다. 이 창고에 한 모서리의 길이가 1.24m인 정육면체 모양의 상자를 넣으려고 한다. 넣을 수 있는 상자는 모두 몇 개인가? 단, 상자의 두께는 생각하지 않는다.</p>",
    answer: "288개",
    solution: "<p>가로로 8.25÷1.24=6.6…이므로 6개, 세로로 20.5÷1.24=16.5…이므로 16개, 높이로 4.6÷1.24=3.7…이므로 3개를 넣을 수 있습니다.</p><p>상자는 모두 6×16×3=288(개)입니다.</p>" };
  P["6-2-u2-practice-59"] = { unit: 2, number: 59, page: 99,
    name: "음료수 한 개의 무게 어림하기",
    prompt: "<p>똑같은 음료수 42개를 담은 상자의 무게를 달아 보니 12.88kg이었다. 음료수 23개가 팔린 후 남은 음료수와 상자의 무게를 달아보니 5.39kg이었다. 음료수 한 개의 무게는 약 몇 kg인지 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
    answer: "0.33kg",
    solution: "<p>팔린 음료수 23개의 무게는 12.88−5.39=7.49(kg)입니다.</p><p>7.49÷23=0.3256…이므로 반올림하여 소수 둘째 자리까지 나타내면 0.33kg입니다.</p>" };
  P["6-2-u2-practice-60"] = { unit: 2, number: 60, page: 99,
    name: "늘어난 몸무게가 몇 배인지 어림하기",
    prompt: "<p>우성이의 현재 몸무게는 작년 몸무게의 1.3배인 48.75kg이고 희수의 작년 몸무게는 39.52kg이었고, 현재는 43.97kg이다. 작년보다 현재 늘어난 몸무게는 우성이가 희수의 몇 배인지 반올림하여 소수 첫째 자리까지 나타내세요.</p>",
    answer: "2.5배",
    solution: "<p>우성이의 작년 몸무게는 48.75÷1.3=37.5(kg)이므로 11.25kg 늘었습니다.</p><p>희수는 43.97−39.52=4.45(kg) 늘었습니다.</p><p>11.25÷4.45=2.52…이므로 반올림하여 소수 첫째 자리까지 나타내면 2.5배입니다.</p>" };
  P["6-2-u2-practice-61"] = { unit: 2, number: 61, page: 99,
    name: "소수 첫째·둘째 자리까지 구한 나머지의 차",
    prompt: "<p>32.62÷6.7의 몫을 소수 첫째 자리까지 구할 때의 나머지와 소수 둘째 자리까지 구할 때의 나머지의 차를 구하세요.</p>",
    answer: "0.402",
    solution: "<p>소수 첫째 자리까지 구하면 몫이 4.8이고 나머지는 32.62−6.7×4.8=0.46입니다.</p><p>소수 둘째 자리까지 구하면 몫이 4.86이고 나머지는 32.62−6.7×4.86=0.058입니다.</p><p>나머지의 차는 0.46−0.058=0.402입니다.</p>" };
  P["6-2-u2-practice-62"] = { unit: 2, number: 62, page: 99,
    name: "나눗셈식에서 □ 안에 알맞은 수",
    prompt: "<p>□ 안에 알맞은 수를 구하세요.</p><p style=\"text-align:center\">41.93÷□=17…0.28</p>",
    answer: "2.45",
    solution: "<p>나누어지는 수에서 나머지를 뺀 41.93−0.28=41.65가 □×17과 같습니다.</p><p>□=41.65÷17=2.45입니다.</p>" };
  P["6-2-u2-practice-63"] = { unit: 2, number: 63, page: 99,
    name: "몫과 나머지로 나누는 수 구하기",
    prompt: "<p>72.325를 어떤 수로 나누어 몫을 소수 둘째 자리까지 구하면 11.26이고, 그때의 나머지는 0.0358이다. 어떤 수는 얼마인가?</p>",
    answer: "6.42",
    solution: "<p>72.325−0.0358=72.2892가 (어떤 수)×11.26과 같습니다.</p><p>어떤 수는 72.2892÷11.26=6.42입니다.</p>" };
  P["6-2-u2-practice-64"] = { unit: 2, number: 64, page: 99,
    name: "두 나눗셈의 나머지의 합",
    prompt: "<p>5.8÷3.29의 몫을 소수 첫째 자리까지 구할 때의 나머지와 42.6÷13.5의 몫을 소수 둘째 자리까지 구할 때의 나머지의 합을 구하세요.</p>",
    answer: "0.282",
    solution: "<p>5.8÷3.29의 몫은 1.7이고 나머지는 5.8−3.29×1.7=0.207입니다.</p><p>42.6÷13.5의 몫은 3.15이고 나머지는 42.6−13.5×3.15=0.075입니다.</p><p>나머지의 합은 0.207+0.075=0.282입니다.</p>" };
  P["6-2-u2-practice-65"] = { unit: 2, number: 65, page: 100,
    name: "나머지로 어떤 수를 구해 다른 수로 나눈 나머지",
    prompt: "<p>어떤 수를 2.8로 나누어 몫을 자연수 부분까지 구하면 17이고, 나머지는 0.12이다. 어떤 수를 3.9로 나눈 몫을 자연수 부분까지 구했을 때의 나머지를 구하세요.</p>",
    answer: "0.92",
    solution: "<p>어떤 수는 2.8×17+0.12=47.72입니다.</p><p>47.72÷3.9의 몫은 자연수 부분까지 12이고 나머지는 47.72−3.9×12=0.92입니다.</p>" };
  P["6-2-u2-practice-66"] = { unit: 2, number: 66, page: 100,
    name: "어떤 수를 구해 다시 나눈 몫 어림하기",
    prompt: "<p>어떤 수를 4.6으로 나눈 몫은 7.38이고 나머지는 0.042이다. 어떤 수를 7.8로 나눈 몫을 반올림하여 소수 둘째 자리까지 구하세요.</p>",
    answer: "4.36",
    solution: "<p>어떤 수는 4.6×7.38+0.042=33.99입니다.</p><p>33.99÷7.8=4.357…이므로 반올림하여 소수 둘째 자리까지 나타내면 4.36입니다.</p>" };
  P["6-2-u2-practice-67"] = { unit: 2, number: 67, page: 100,
    name: "병에 나누어 담을 때 필요한 병의 수와 마지막 병의 양",
    prompt: "<p>125.7mL의 식염수가 있다. 이것을 3.52mL씩 작은 병에 나누어 담으려고 한다. 몇 개의 작은 병이 필요하겠는가? 또, 가장 적게 들어간 병에는 몇 mL가 들어가겠는가?</p>",
    answer: "36개, 2.5mL",
    solution: "<p>125.7÷3.52의 몫은 35이고 나머지는 125.7−3.52×35=2.5입니다.</p><p>3.52mL씩 가득 채운 병이 35개이고 2.5mL가 남으므로 병은 모두 36개 필요하며, 가장 적게 들어간 병에는 2.5mL가 들어갑니다.</p>" };
  P["6-2-u2-practice-68"] = { unit: 2, number: 68, page: 100,
    name: "몫이 소수 첫째 자리에서 나누어떨어지게 더할 수",
    prompt: "<p>다음 나눗셈에서 나누어지는 수에 얼마를 더하여 몫이 소수 첫째 자리에서 나누어떨어지게 하려고 한다. 더해야 하는 가장 작은 수를 구하세요.</p><p style=\"text-align:center\">26.9÷3.5</p>",
    answer: "0.05",
    solution: "<p>26.9÷3.5의 몫을 소수 첫째 자리까지 구하면 7.6이고 나머지는 26.9−3.5×7.6=0.3입니다.</p><p>몫이 소수 첫째 자리에서 나누어떨어지는 가장 작은 경우는 7.7이므로 나누어지는 수가 3.5×7.7=26.95가 되어야 합니다.</p><p>따라서 26.95−26.9=0.05를 더해야 합니다.</p>" };
  P["6-2-u2-practice-69"] = { unit: 2, number: 69, page: 100,
    name: "몫이 소수 첫째 자리에서 나누어떨어지게 뺄 수",
    prompt: "<p>26.32÷3.6의 몫이 소수 첫째 자리에서 나누어떨어지도록 나누어지는 수에서 가능한 작은 수를 빼려고 한다. 얼마를 빼야 하는가?</p>",
    answer: "0.04",
    solution: "<p>26.32÷3.6의 몫을 소수 첫째 자리까지 구하면 7.3이고 나머지는 26.32−3.6×7.3=0.04입니다.</p><p>나머지 0.04를 빼면 26.28÷3.6=7.3으로 소수 첫째 자리에서 나누어떨어집니다.</p>" };
  P["6-2-u2-practice-70"] = { unit: 2, number: 70, page: 100,
    name: "수 카드로 몫이 가장 큰 식을 만들고 나머지 구하기",
    prompt: "<p>수 카드 <span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">2</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">3</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">4</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">7</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">8</span><span style=\"display:inline-block;min-width:1.1em;padding:0 .2em;margin:0 .1em;border:1px solid #222;text-align:center;line-height:1.35\">9</span>를 모두 사용하여 몫이 가장 큰 수가 되도록 (소수 세 자리 수)÷(소수 한 자리 수)의 나눗셈식을 만들었을 때, 이 나눗셈식의 몫을 소수 둘째 자리까지 구하고, 나머지를 구하세요.</p>",
    answer: "몫 4.29, 나머지 0.007",
    solution: "<p>카드 6장으로 (소수 세 자리 수)÷(소수 한 자리 수)를 만들면 □.□□□÷□.□입니다.</p><p>몫이 가장 크려면 나누어지는 수는 9.874, 나누는 수는 2.3이어야 합니다.</p><p>9.874÷2.3의 몫을 소수 둘째 자리까지 구하면 4.29이고 나머지는 9.874−2.3×4.29=0.007입니다.</p>" };
  P["6-2-u2-practice-71"] = { unit: 2, number: 71, page: 100,
    name: "잘못 계산한 것으로 바른 몫 구하기",
    prompt: "<p>48.2를 어떤 수로 나누어야 할 것을 잘못하여 어떤 수를 4.82로 나누어 몫을 자연수 부분까지 구했더니 몫이 2가 되고 나머지가 2.86이 되었다. 바르게 계산하였을 때의 몫을 구하세요.</p>",
    answer: "3.856",
    solution: "<p>어떤 수는 4.82×2+2.86=12.5입니다.</p><p>바르게 계산하면 48.2÷12.5=3.856입니다.</p>" };
  P["6-2-u2-practice-72"] = { unit: 2, number: 72, page: 100,
    name: "잘못 계산한 것으로 바른 몫 어림하기",
    prompt: "<p>어떤 수를 4.9로 나누어야 할 것을 잘못하여 9.4로 나누어 몫을 자연수까지 나타내었더니 몫이 7이고, 나머지가 0.2였다. 바르게 계산하였을 때의 몫을 반올림하여 일의 자리까지 나타내세요.</p>",
    answer: "13",
    solution: "<p>어떤 수는 9.4×7+0.2=66입니다.</p><p>66÷4.9=13.46…이므로 반올림하여 일의 자리까지 나타내면 13입니다.</p>" };
  P["6-2-u2-practice-73"] = { unit: 2, number: 73, page: 101,
    name: "계속 나누어 나누어떨어지게 더할 수",
    prompt: "<p>어떤 수를 0.32로 나누어 몫을 소수 둘째 자리까지 구했더니 나머지가 0.0027이었다. 나눗셈을 계속하여 몫이 소수 셋째 자리에서 나누어떨어지게 하려면 나누어지는 가장 작은 수에 얼마를 더해야 하겠는가?</p>",
    answer: "0.00018",
    solution: "<p>나머지 0.0027을 0.32로 나누면 몫의 소수 셋째 자리는 0.008이고 0.0027−0.32×0.008=0.00014가 남습니다.</p><p>나누어떨어지려면 나머지가 0.32×0.009=0.00288이 되어야 하므로 0.00288−0.0027=0.00018을 더해야 합니다.</p>" };
  P["6-2-u2-practice-74"] = { unit: 2, number: 74, page: 101,
    name: "몫과 나머지로 어떤 소수를 구해 계속 나누기",
    prompt: "<p>어떤 소수를 3.74로 나눈 몫을 소수 첫째 자리까지 구하면 몫이 8.7이고 나머지가 0.108이 된다고 한다. 이 소수를 3.74로 계속 나누어 그 몫을 소수 둘째 자리까지 나타낸다면 나머지는 얼마가 되겠는가?</p>",
    answer: "0.0332",
    solution: "<p>어떤 소수는 3.74×8.7+0.108=32.646입니다.</p><p>몫을 소수 둘째 자리까지 구하면 8.72이고 나머지는 32.646−3.74×8.72=0.0332입니다.</p>" };
  P["6-2-u2-practice-75"] = { unit: 2, number: 75, page: 101,
    name: "어림한 몫으로 어떤 수 구하기",
    prompt: "<p>어떤 수를 3.2로 나누어 몫을 소수 둘째 자리까지 구했더니 나머지가 0.008이었고 소수 셋째 자리까지 구한 몫을 반올림하여 소수 둘째 자리까지 나타내었더니 4.86이 되었다. 어떤 수는 얼마인가?</p>",
    answer: "15.56",
    solution: "<p>소수 둘째 자리까지 구한 몫을 □라 하면, 나머지 0.008을 3.2로 나누면 0.0025이므로 소수 셋째 자리 숫자는 2입니다.</p><p>□+0.002를 반올림하여 4.86이 되는 것은 □=4.86일 때이므로(4.85이면 4.852→4.85) 어떤 수는 3.2×4.86+0.008=15.56입니다.</p>" };
  P["6-2-u2-practice-76"] = { unit: 2, number: 76, page: 101,
    name: "나머지와 어림한 몫으로 나누는 수 구하기",
    prompt: "<p>65.123을 어떤 수로 나누어 몫을 소수 첫째 자리까지 구했더니 나머지가 0.227이었고 몫을 반올림하여 소수 첫째 자리까지 나타내었더니 20.9가 되었다. 42.3을 어떤 수로 나누었을 때의 몫을 반올림하여 소수 둘째 자리까지 나타내세요.</p>",
    answer: "13.56",
    solution: "<p>65.123−0.227=64.896이 (어떤 수)×(몫)입니다. 몫은 20.8 또는 20.9인데 64.896÷20.9는 나누어떨어지지 않으므로 몫은 20.8이고 어떤 수는 64.896÷20.8=3.12입니다.</p><p>(확인: 65.123÷3.12=20.87…이므로 반올림하면 20.9입니다.)</p><p>42.3÷3.12=13.557…이므로 반올림하여 소수 둘째 자리까지 나타내면 13.56입니다.</p>" };
  P["6-2-u2-practice-77"] = { unit: 2, number: 77, page: 101,
    name: "1m²의 가격 구하기",
    prompt: "<p>어느 과수원의 넓이는 293.6m²이고, 가격은 2억 2천 2십만 원이다. 이 과수원 1m²의 가격은 몇만 원인가?</p>",
    answer: "75만 원",
    solution: "<p>가격은 220200000원입니다.</p><p>220200000÷293.6=750000(원)이므로 1m²의 가격은 75만 원입니다.</p>" };
  P["6-2-u2-practice-78"] = { unit: 2, number: 78, page: 101,
    name: "더 필요한 페인트의 양",
    prompt: "<p>3.5m²의 벽을 칠하는 데 0.56L의 페인트가 필요하다. 140m²의 벽을 칠하려고 하는데 페인트가 20L 있다면 페인트는 몇 L가 더 필요한가?</p>",
    answer: "2.4L",
    solution: "<p>140m²는 3.5m²의 140÷3.5=40(배)이므로 필요한 페인트는 0.56×40=22.4(L)입니다.</p><p>더 필요한 페인트는 22.4−20=2.4(L)입니다.</p>" };
  P["6-2-u2-practice-79"] = { unit: 2, number: 79, page: 101,
    name: "두 수도를 동시에 틀어 물을 받는 시간",
    prompt: "<p>2분 45초 동안 물이 43.45L 나오는 ㉮ 수도와 2분 30초 동안 물이 35.6L 나오는 ㉯ 수도가 있다. ㉮ 수도와 ㉯ 수도에서 1분 동안 나오는 물의 양이 각각 일정할 때 두 수도를 동시에 틀어서 물을 165.22L 받으려면 몇 분 몇 초가 걸리겠는가?</p>",
    answer: "5분 30초",
    solution: "<p>㉮는 2분 45초=2.75분에 43.45L이므로 1분에 43.45÷2.75=15.8(L), ㉯는 2분 30초=2.5분에 35.6L이므로 1분에 35.6÷2.5=14.24(L)입니다.</p><p>두 수도를 함께 틀면 1분에 15.8+14.24=30.04(L)이므로 165.22÷30.04=5.5(분)=5분 30초가 걸립니다.</p>" };
  P["6-2-u2-practice-80"] = { unit: 2, number: 80, page: 101,
    name: "욕조에 처음 있던 물의 양",
    prompt: "<p>물이 6분에 10.52L씩 나오는 수도꼭지가 있다. 물이 조금 담겨 있는 욕조에 이 수도꼭지를 이용하여 1시간 동안 물을 채웠더니, 욕조에 있는 물의 양은 처음에 있던 물의 양의 3.63배가 되었다. 욕조에 처음에 있던 물의 양은 몇 L인가?</p>",
    answer: "40L",
    solution: "<p>1시간=60분 동안 채운 물은 10.52×(60÷6)=105.2(L)입니다.</p><p>이 양이 처음 양의 3.63−1=2.63(배)이므로 처음에 있던 물의 양은 105.2÷2.63=40(L)입니다.</p>" };
  P["6-2-u2-practice-81"] = { unit: 2, number: 81, page: 102,
    name: "배가 강물을 따라 갈 때 걸리는 시간",
    prompt: "<p>한 시간 동안 15.6km를 가는 빠르기로 흐르는 강이 있다. 일정한 빠르기로 1시간 24분 동안 35km를 가는 배가 강물이 흐르는 방향으로 203km를 가는 데 걸리는 시간을 구하세요.</p>",
    answer: "5시간",
    solution: "<p>1시간 24분=1.4시간이므로 배는 강물이 흐르지 않을 때 한 시간에 35÷1.4=25(km)를 갑니다.</p><p>강물을 따라가면 한 시간에 25+15.6=40.6(km)를 가므로 203÷40.6=5(시간)이 걸립니다.</p>" };
  P["6-2-u2-practice-82"] = { unit: 2, number: 82, page: 102,
    name: "일정한 빠르기로 달린 거리",
    prompt: "<p>1시간 30분 동안 134.55km를 달리는 자동차가 있다. 이 자동차가 같은 빠르기로 쉬지 않고 달린다면, 5시간 12분 동안에는 몇 km를 가겠는가?</p>",
    answer: "466.44km",
    solution: "<p>1시간 30분=1.5시간이므로 한 시간에 134.55÷1.5=89.7(km)를 갑니다.</p><p>5시간 12분=5.2시간이므로 89.7×5.2=466.44(km)를 갑니다.</p>" };
  P["6-2-u2-practice-83"] = { unit: 2, number: 83, page: 102,
    name: "더 필요한 휘발유의 양",
    prompt: "<p>23.02L의 휘발유로 460.4km를 달리는 자동차가 있다. 이 자동차에 휘발유 2.5L가 들어 있다면 65km를 달리려면 몇 L의 휘발유가 더 필요한가?</p>",
    answer: "0.75L (3/4L)",
    solution: "<p>460.4÷23.02=20이므로 휘발유 1L로 20km를 갑니다.</p><p>65km를 가려면 65÷20=3.25(L)가 필요하므로 더 필요한 휘발유는 3.25−2.5=0.75(L)입니다.</p>" };
  P["6-2-u2-practice-84"] = { unit: 2, number: 84, page: 102,
    name: "두 사람이 달린 거리의 비교",
    prompt: "<p>자전거를 타고 일정한 빠르기로 민수는 1시간 36분 동안 10.64km를 달렸고, 효정이는 2시간 12분 동안 10.45km를 달렸다. 1시간 동안 민수가 달린 거리는 효정이가 달린 거리의 몇 배인가?</p>",
    answer: "1.4배 (7/5배)",
    solution: "<p>민수는 1시간 36분=1.6시간에 10.64km이므로 한 시간에 10.64÷1.6=6.65(km)를 달렸습니다.</p><p>효정이는 2시간 12분=2.2시간에 10.45km이므로 한 시간에 10.45÷2.2=4.75(km)를 달렸습니다.</p><p>6.65÷4.75=1.4(배)입니다.</p>" };
  P["6-2-u2-practice-85"] = { unit: 2, number: 85, page: 102,
    name: "기차가 터널을 통과하는 시간",
    prompt: "<p>길이가 76m인 기차가 길이가 81.2m인 다리를 완전히 지나가는 데 12초가 걸렸다. 이 기차가 같은 빠르기로 길이가 700m인 터널을 완전히 통과하는 데 약 몇 초가 걸리겠는가? 반올림하여 소수 둘째 자리까지 구하세요.</p>",
    answer: "59.24초",
    solution: "<p>다리를 지나갈 때 기차는 76+81.2=157.2(m)를 12초에 가므로 1초에 157.2÷12=13.1(m)를 갑니다.</p><p>터널을 통과하려면 700+76=776(m)를 가야 하므로 776÷13.1=59.236…이고, 반올림하여 소수 둘째 자리까지 나타내면 59.24초입니다.</p>" };
  P["6-2-u2-practice-86"] = { unit: 2, number: 86, page: 102,
    name: "필요한 휘발유의 값",
    prompt: "<p>휘발유 1.6L로 20km를 갈 수 있는 자동차가 있다. 휘발유 1L의 값이 1320원이라면, 이 자동차가 400km를 가는 데 필요한 휘발유의 값을 구하세요.</p>",
    answer: "42240원",
    solution: "<p>400km는 20km의 400÷20=20(배)이므로 필요한 휘발유는 1.6×20=32(L)입니다.</p><p>휘발유의 값은 1320×32=42240(원)입니다.</p>" };
  P["6-2-u2-practice-87"] = { unit: 2, number: 87, page: 102,
    name: "버스가 달린 시간",
    prompt: "<p>어떤 버스가 287.64km를 달리는데 3시간 24분이 걸렸다. 이 버스가 1km를 달리는데 0.24L의 휘발유가 필요하다. 이 버스가 50.76L의 휘발유를 사용하였다면, 몇 시간 동안 달린 셈인가?</p>",
    answer: "2.5시간",
    solution: "<p>50.76L로 갈 수 있는 거리는 50.76÷0.24=211.5(km)입니다.</p><p>3시간 24분=3.4시간이므로 버스는 한 시간에 287.64÷3.4=84.6(km)를 갑니다.</p><p>211.5÷84.6=2.5(시간) 동안 달린 셈입니다.</p>" };
  P["6-2-u2-practice-88"] = { unit: 2, number: 88, page: 102,
    name: "구리선으로 만든 조각의 개수",
    prompt: "<p>길이가 25cm인 구리선을 무게가 3.5g인 조각으로 잘라 가전제품을 수리하였다. 구리선 1.5cm의 무게가 2.5g이라 할 때, 가전제품을 수리하는 데 사용된 무게가 3.5g인 조각은 최대 몇 개인가?</p>",
    answer: "11개",
    solution: "<p>구리선 25cm의 무게는 25÷1.5×2.5=41.66…(g)입니다.</p><p>41.66…÷3.5=11.9…이므로 3.5g짜리 조각은 최대 11개입니다.</p>" };
  P["6-2-u2-practice-89"] = { unit: 2, number: 89, page: 103,
    name: "빈 병의 무게",
    prompt: "<p>8L의 주스가 들어있는 병의 무게는 15.9kg이다. 이 병에서 2.5L의 주스를 마시고 무게를 재어 보니 12.9kg이었다. 빈 병만의 무게는 몇 kg인가?</p>",
    answer: "6.3kg",
    solution: "<p>주스 2.5L의 무게가 15.9−12.9=3(kg)이므로 주스 1L의 무게는 3÷2.5=1.2(kg)입니다.</p><p>주스 8L의 무게는 1.2×8=9.6(kg)이므로 빈 병의 무게는 15.9−9.6=6.3(kg)입니다.</p>" };
  P["6-2-u2-practice-90"] = { unit: 2, number: 90, page: 103,
    name: "양초가 타는 데 걸린 시간",
    prompt: "<p>길이가 25.4cm인 양초가 있다. 이 양초에 불을 붙여 0.24cm가 타는 데 30분이 걸린다면, 양초의 길이가 8.6cm가 되는 때는 처음 불을 붙이고 나서 몇 시간 후인가?</p>",
    answer: "35시간",
    solution: "<p>양초가 탄 길이는 25.4−8.6=16.8(cm)입니다.</p><p>16.8÷0.24=70이므로 30분의 70배인 2100분, 즉 35시간 후입니다.</p>" };
  P["6-2-u2-practice-91"] = { unit: 2, number: 91, page: 103,
    name: "원유 1L의 수입 값",
    prompt: "<p>1배럴은 158.9L이고, 1달러는 우리나라 돈으로 1217원이다. 원유 1배럴을 32달러에 수입할 때, 원유 1L는 우리나라 돈으로 얼마에 수입되는 것인지 반올림하여 소수 둘째 자리까지 구하세요.</p>",
    answer: "245.08원",
    solution: "<p>원유 1배럴의 값은 1217×32=38944(원)입니다.</p><p>38944÷158.9=245.084…이므로 반올림하여 소수 둘째 자리까지 나타내면 245.08원입니다.</p>" };
  P["6-2-u2-practice-92"] = { unit: 2, number: 92, page: 103,
    name: "모이의 양 구하기",
    prompt: "<p>태우는 병아리를 기른다. 이번 달 1일 오전 9시에 모이통에 43.2g의 모이를 넣어두었더니 13일 오전 9시에 모이가 모두 없어졌다. 다시 모이를 넣고 27일 오전 9시에 살펴보았더니 13일 오전 9시에 넣어둔 모이의 0.3만큼 남아 있었다. 13일 오전 9시에 넣은 모이의 양은 몇 g인지 구하세요. 단, 병아리가 하루 동안 먹는 모이의 양은 항상 같다.</p>",
    answer: "72g",
    solution: "<p>1일부터 13일까지 12일 동안 43.2g을 먹었으므로 하루에 43.2÷12=3.6(g)을 먹습니다.</p><p>13일부터 27일까지 14일 동안 3.6×14=50.4(g)을 먹었고, 이것은 처음 넣은 양의 1−0.3=0.7입니다.</p><p>따라서 13일에 넣은 모이는 50.4÷0.7=72(g)입니다.</p>" };
  P["6-2-u2-practice-93"] = { unit: 2, number: 93, page: 103,
    name: "형의 키로 동생의 키 구하기",
    prompt: "<p>정준이의 키는 동생의 키의 1.2배이고, 형의 키는 정준이의 키의 1.4배이다. 형의 키가 182.7cm일 때, 동생의 키는 몇 cm인가?</p>",
    answer: "108.75cm",
    solution: "<p>정준이의 키는 182.7÷1.4=130.5(cm)입니다.</p><p>동생의 키는 130.5÷1.2=108.75(cm)입니다.</p>" };
  P["6-2-u2-practice-94"] = { unit: 2, number: 94, page: 103,
    name: "합과 차로 두 수를 구해 나눈 몫",
    prompt: "<p>두 수의 합은 43.4이고, 두 수의 차는 40.6이다. 두 수 중에서 큰 수를 작은 수로 나눈 몫을 구하세요.</p>",
    answer: "30",
    solution: "<p>큰 수는 (43.4+40.6)÷2=42, 작은 수는 (43.4−40.6)÷2=1.4입니다.</p><p>42÷1.4=30입니다.</p>" };
  P["6-2-u2-practice-95"] = { unit: 2, number: 95, page: 103,
    name: "넓이가 같도록 변의 길이 바꾸기",
    prompt: "<p>가로가 8.4cm, 세로가 6.8cm인 직사각형이 있다. 이 직사각형의 가로를 2.8cm 줄이고 세로는 몇 cm 늘렸더니 처음 직사각형의 넓이와 같아졌다. 세로를 몇 cm 늘렸는가?</p>",
    answer: "3.4cm",
    solution: "<p>처음 넓이는 8.4×6.8=57.12(cm²), 새 가로는 8.4−2.8=5.6(cm)입니다.</p><p>새 세로는 57.12÷5.6=10.2(cm)이므로 세로를 10.2−6.8=3.4(cm) 늘렸습니다.</p>" };
  P["6-2-u2-practice-96"] = { unit: 2, number: 96, page: 103,
    name: "몸무게의 비교로 민호의 몸무게 구하기",
    prompt: "<p>수진이의 몸무게는 연주의 몸무게의 80%이고, 연주의 몸무게는 민호의 몸무게의 70%이다. 수진이의 몸무게와 연주의 몸무게의 합이 69.3kg일 때, 민호의 몸무게는 몇 kg인가?</p>",
    answer: "55kg",
    solution: "<p>수진이의 몸무게는 연주의 0.8배이므로 두 사람의 합은 연주의 1.8배입니다.</p><p>연주의 몸무게는 69.3÷1.8=38.5(kg)이고, 이것이 민호의 0.7배이므로 민호의 몸무게는 38.5÷0.7=55(kg)입니다.</p>" };
  P["6-2-u2-practice-97"] = { unit: 2, number: 97, page: 104,
    name: "튀어 오른 공이 움직인 거리",
    prompt: "<p>떨어진 높이의 0.6만큼 수직으로 튀어 오르는 공이 있다. 세 번째로 오른 공의 높이가 77.76cm일 때, 이 공이 처음 높이에서 세 번째로 튀어 오를 때까지 움직인 거리는 모두 몇 cm인가?</p>",
    answer: "1128.96cm",
    solution: "<p>처음 높이를 □라 하면 □×0.6×0.6×0.6=77.76이므로 □=360(cm)입니다.</p><p>튀어 오른 높이는 첫 번째 216cm, 두 번째 129.6cm, 세 번째 77.76cm입니다.</p><p>움직인 거리는 360+(216×2)+(129.6×2)+77.76=1128.96(cm)입니다.</p>" };
  P["6-2-u2-practice-98"] = { unit: 2, number: 98, page: 104,
    name: "밭의 넓이 비교",
    prompt: "<p>성규네 밭의 <span class=\"math-fraction\" role=\"img\" aria-label=\"5분의 1\"><span>1</span><span>5</span></span>에는 무를 심고 나머지의 25%에는 상추를 심었다. 또, 무와 상추를 심고 난 나머지의 0.75에는 호박을 심었다. 아무것도 심지 않은 밭의 넓이는 상추를 심은 밭의 넓이의 몇 배인가?</p>",
    answer: "0.75배 (3/4배)",
    solution: "<p>밭 전체를 1이라 하면 무를 심은 밭은 0.2, 나머지는 0.8이고 상추를 심은 밭은 0.8×0.25=0.2입니다.</p><p>무와 상추를 심고 난 나머지는 0.6이고 호박을 심은 밭은 0.6×0.75=0.45이므로 아무것도 심지 않은 밭은 0.6−0.45=0.15입니다.</p><p>0.15÷0.2=0.75(배)입니다.</p>" };
  P["6-2-u2-practice-99"] = { unit: 2, number: 99, page: 104,
    name: "찰흙을 나눈 양으로 처음 양 구하기",
    prompt: "<p>규석, 소현, 하늘 세 사람은 찰흙을 나누어 가졌다. 규석이는 전체의 0.2를, 소현이는 규석이가 가진 것의 1.3배를, 하늘이는 규석이와 소현이가 갖고 남은 나머지를 모두 가졌다. 하늘이가 가진 찰흙의 무게가 8.37kg이라면 처음에 가지고 있던 찰흙의 무게는 몇 kg인가?</p>",
    answer: "15.5kg",
    solution: "<p>전체를 1이라 하면 규석이는 0.2, 소현이는 0.2×1.3=0.26을 가졌으므로 하늘이는 1−0.2−0.26=0.54를 가졌습니다.</p><p>전체의 0.54가 8.37kg이므로 처음 찰흙의 무게는 8.37÷0.54=15.5(kg)입니다.</p>" };
  P["6-2-u2-practice-100"] = { unit: 2, number: 100, page: 104,
    name: "딴 딸기의 양 비교",
    prompt: "<p>슬기와 진우, 민욱이는 과수원에서 딸기를 땄다. 슬기가 딴 딸기의 양은 진우가 딴 딸기의 양의 반과 같고, 민욱이가 딴 딸기의 0.84만큼과 같다. 진우가 딴 딸기의 양이 21kg일 때 민욱이가 딴 딸기는 몇 kg인지 구하세요.</p>",
    answer: "12.5kg",
    solution: "<p>슬기가 딴 딸기는 21÷2=10.5(kg)입니다.</p><p>(민욱이가 딴 양)×0.84=10.5이므로 민욱이가 딴 딸기는 10.5÷0.84=12.5(kg)입니다.</p>" };
  P["6-2-u2-practice-101"] = { unit: 2, number: 101, page: 104,
    name: "마을의 남학생 수 구하기",
    prompt: "<p>어느 마을 남학생 수는 전체 학생 수의 0.6보다 90명 적고, 여학생 수는 전체 학생 수의 0.3보다 270명 많다. 이 마을의 남학생은 몇 명인가?</p>",
    answer: "990명",
    solution: "<p>전체 학생 수를 □명이라 하면 남학생은 □×0.6−90, 여학생은 □×0.3+270입니다.</p><p>두 수의 합이 □이므로 □×0.9+180=□, □×0.1=180, □=1800입니다.</p><p>남학생은 1800×0.6−90=990(명)입니다.</p>" };
  P["6-2-u2-practice-102"] = { unit: 2, number: 102, page: 104,
    name: "가방의 원가 구하기",
    prompt: "<p>어떤 가방을 원가의 0.25만큼 이익을 붙여 정가를 매겼다. 이 가방을 정가의 0.1만큼 할인하여 팔았을 때의 이익금이 1500원이라면 이 가방의 원가는 얼마인가?</p>",
    answer: "12000원",
    solution: "<p>원가를 1이라 하면 정가는 1.25, 할인하여 판 값은 1.25×(1−0.1)=1.125입니다.</p><p>이익금은 1.125−1=0.125이므로 원가는 1500÷0.125=12000(원)입니다.</p>" };
  P["6-2-u2-practice-103"] = { unit: 2, number: 103, page: 104,
    name: "소리의 속력으로 기온 구하기",
    prompt: "<p>공기 중에서 기온이 0℃일 때 소리는 1초에 331.5m를 이동하고 온도가 1℃씩 높아지면 1초에 0.61m씩 더 많이 이동한다. 공기 중에서 소리가 4초 동안 이동한 거리가 1384.56m라면 기온은 몇 ℃인가?</p>",
    answer: "24℃",
    solution: "<p>소리는 1초에 1384.56÷4=346.14(m)를 이동했습니다.</p><p>0℃일 때보다 346.14−331.5=14.64(m) 더 이동했으므로 기온은 14.64÷0.61=24(℃)입니다.</p>" };
  P["6-2-u2-practice-104"] = { unit: 2, number: 104, page: 104,
    name: "겹친 도형에서 선분의 길이 구하기",
    prompt: "<p>다음 그림에서 변 ㄱㄹ의 길이는 변 ㅅㅇ의 길이의 1.7배이고, 전체 도형의 넓이가 34.11cm²일 때, 선분 ㅁㄷ의 길이는 몇 cm인가?</p><svg viewBox=\"0 0 430 350\" style=\"width:100%;max-width:400px;height:auto;display:block;margin:8px auto;font-family:inherit\" role=\"img\" aria-label=\"직사각형 ㄱㄴㄷㄹ과 직사각형 ㅁㅂㅅㅇ이 겹친 도형. ㄱㄹ은 5.1cm, ㄱㄴ은 4.7cm, ㅁㅇ은 4.1cm, ㅂㄷ은 1.8cm입니다.\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"60.0,50.0 243.6,50.0 243.6,132.8 361.7,221.4 296.9,307.8 178.8,219.2 60.0,219.2\" fill=\"#b4b4b4\" stroke=\"#222\" stroke-width=\"1.5\" stroke-linejoin=\"miter\"/><line x1=\"243.6\" y1=\"132.8\" x2=\"178.8\" y2=\"219.2\" stroke=\"#222\" stroke-width=\"1.5\"/><line x1=\"243.6\" y1=\"132.8\" x2=\"243.6\" y2=\"219.2\" stroke=\"#222\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/><line x1=\"178.8\" y1=\"219.2\" x2=\"243.6\" y2=\"219.2\" stroke=\"#222\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/><polyline points=\"68.0,50.0 68.0,58.0 60.0,58.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"235.6,50.0 235.6,58.0 243.6,58.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"68.0,219.2 68.0,211.2 60.0,211.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"235.6,219.2 235.6,211.2 243.6,211.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"250.0,137.6 245.2,144.0 238.8,139.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"183.6,212.8 190.0,217.6 185.2,224.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"355.3,216.6 350.5,223.0 356.9,227.8\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><polyline points=\"290.5,303.0 295.3,296.6 301.7,301.4\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M60.0 48.0 Q151.8 20 243.6 48.0\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"124.8\" y=\"25.0\" width=\"54.0\" height=\"17.0\" fill=\"#fff\"/><text x=\"151.8\" y=\"38.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">5.1 cm</text><path d=\"M58.0 50.0 Q26.0 134.6 58.0 219.2\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"-8.0\" y=\"126.6\" width=\"54.0\" height=\"17.0\" fill=\"#fff\"/><text x=\"44.0\" y=\"139.6\" text-anchor=\"end\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">4.7 cm</text><path d=\"M246.6 130.8 Q323.0 149.9 364.7 219.4\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"285.8\" y=\"155.5\" width=\"54.0\" height=\"17.0\" fill=\"#fff\"/><text x=\"312.8\" y=\"168.5\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">4.1 cm</text><path d=\"M178.8 222.2 Q211.2 241.2 243.6 222.2\" fill=\"none\" stroke=\"#444\" stroke-width=\"1\" stroke-dasharray=\"2 2\"/><path d=\"M170.8 255.2 Q186.8 255.2 200.8 235.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M200.8 235.2 l-1 6 l-5 -4 z\" fill=\"#222\"/><text x=\"164.8\" y=\"262.2\" text-anchor=\"end\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">1.8 cm</text><text x=\"51.0\" y=\"46.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㄱ</text><text x=\"255.6\" y=\"48.0\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㄹ</text><text x=\"255.6\" y=\"128.8\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㅁ</text><text x=\"50.0\" y=\"233.2\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㄴ</text><text x=\"170.8\" y=\"235.2\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㅂ</text><text x=\"253.6\" y=\"233.2\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㄷ</text><text x=\"375.7\" y=\"225.4\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㅇ</text><text x=\"294.9\" y=\"323.8\" text-anchor=\"middle\" font-size=\"13\" fill=\"#222\" style=\"font-family:inherit\">ㅅ</text></svg>",
    answer: "2.4cm",
    solution: "<p>변 ㅅㅇ의 길이는 5.1÷1.7=3(cm)이므로 변 ㅁㅂ도 3cm이고, 직사각형 ㅁㅂㅅㅇ의 넓이는 4.1×3=12.3(cm²)입니다.</p><p>직사각형 ㄱㄴㄷㄹ의 넓이는 5.1×4.7=23.97(cm²)이므로 겹친 삼각형 ㅁㅂㄷ의 넓이는 23.97+12.3−34.11=2.16(cm²)입니다.</p><p>1.8×(선분 ㅁㄷ)÷2=2.16이므로 선분 ㅁㄷ은 2.16×2÷1.8=2.4(cm)입니다.</p>" };
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-16: 6-2 심화 확인학습 원문 데이터(PDF 105~113쪽: 2단원 끝 105~112번, 3단원 공간과 입체 1~64번).
// 항목 형식과 규칙은 source-6-2-simhwa-practice.js 머리말과 작업 지시서를 본다. 그림은 교재 원본을 보고 SVG로 다시 그렸다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA62_PRACTICE = root.HSE_SIMHWA62_PRACTICE || {};
  const add = (unit, number, page, name, prompt, answer, solution, extra) => {
    P[`6-2-u${unit}-practice-${number}`] = Object.assign({ unit, number, page, name, prompt, answer, solution }, extra || {});
  };
  const p = t => `<p>${t}</p>`;
  const HOLD_FIG = "원문 그림·정답을 더 확인해야 합니다.";

  // ---------- 공통 도우미 ----------
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const f1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
  const svg = (w, h, label, body, maxw) => `<svg viewBox="0 0 ${f1(w)} ${f1(h)}" style="width:100%;max-width:${maxw || Math.round(w)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, a, sz, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "middle"}" font-size="${sz || 13}" fill="#222" style="font-family:inherit"${extra || ""}>${t}</text>`;
  const L = (x1, y1, x2, y2, st) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="${st || "stroke:#222;stroke-width:1.2px"}"/>`;
  const poly = (pts, st) => `<polygon points="${pts.map(p => f1(p[0]) + "," + f1(p[1])).join(" ")}" style="${st}"/>`;
  const wrapRow = items => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 14px;margin:6px 0">${items.join("")}</div>`;
  const cap = (txt, inner) => `<div style="text-align:center">${inner}<div style="font-size:14px;margin-top:-2px">${txt}</div></div>`;
  // 위/앞/옆 이름표(회색 상자)
  const tag = txt => `<span style="display:inline-block;background:#888;color:#fff;border-radius:4px;padding:0 8px;font-weight:700;font-size:14px;line-height:22px">${txt}</span>`;
  const tagged = (txt, inner) => `<div style="text-align:center">${tag(txt)}${inner}</div>`;

  // ---------- 평면 칸 그림 ----------
  // rows: 위에서 아래 줄 배열, 각 줄은 칸 값 배열. 값: 0=빈 칸, 1=색칠, 문자열/숫자(>1)=색칠하고 그 글자를 씀, "n"=빈 칸에 글자 없음.
  // opt: cols,rowsN(전체 칸 수; 없으면 rows 크기), cell(한 칸 길이), dash(점선 바탕 칸), fill(색), text(숫자 표시 여부), plain(바탕 점선 없음), frame(바깥 상자)
  function grid(rows, opt) {
    opt = opt || {};
    const R = opt.rowsN || rows.length, C = opt.cols || Math.max(...rows.map(r => r.length)), c = opt.cell || 26;
    const pad = 3, W = C * c + pad * 2, H = R * c + pad * 2, fill = opt.fill || "#b3b3b3";
    let b = "";
    if (opt.dash !== false) {
      for (let i = 0; i <= R; i += 1) b += L(pad, pad + i * c, pad + C * c, pad + i * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
      for (let j = 0; j <= C; j += 1) b += L(pad + j * c, pad, pad + j * c, pad + R * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
    }
    rows.forEach((row, i) => row.forEach((v, j) => {
      if (v === 0 || v === "" || v === undefined || v === null) return;
      b += `<rect x="${pad + j * c}" y="${pad + i * c}" width="${c}" height="${c}" style="fill:${fill};stroke:#222;stroke-width:1.2px"/>`;
      if (opt.text) b += T(pad + j * c + c / 2, pad + i * c + c / 2 + 5, v, "middle", Math.round(c * 0.6));
    }));
    return svg(W, H, opt.label || "칸 그림", b, W);
  }
  // 높이 배열(뒤→앞 줄, 왼→오른 칸)에서 세 방향 그림용 칸 값을 만든다
  function viewTop(h) { return h.map(r => r.map(v => (v > 0 ? 1 : 0))); }
  function viewFront(h) { const C = h[0].length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let c = 0; c < C; c += 1) row.push(Math.max(...h.map(r => r[c])) >= z ? 1 : 0); out.push(row); } return out; }
  // 오른쪽 옆에서 볼 때 왼쪽이 앞, 오른쪽이 뒤
  function viewSide(h) { const R = h.length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let r = R - 1; r >= 0; r -= 1) row.push(Math.max(...h[r]) >= z ? 1 : 0); out.push(row); } return out; }

  // ---------- 쌓기나무 입체 그림 (등각) ----------
  // cubes: [행(뒤→앞), 열(왼→오른), 층(0부터)] 목록. 앞(왼쪽 아래)과 옆(오른쪽 아래)에서 본다.
  // opt: s(모서리), color(r,c,z)->"top|left|right" 색 묶음 이름, tags(위·앞·옆 화살표), max(최대 너비), label
  const PAL = {
    n: { top: "#e4e4e4", left: "#b4b4b4", right: "#8a8a8a" },
    lt: { top: "#ffffff", left: "#f1f1f1", right: "#d9d9d9" },
    dk: { top: "#6e6e6e", left: "#4a4a4a", right: "#2c2c2c" },
    gy: { top: "#9a9a9a", left: "#767676", right: "#555555" },
    bk: { top: "#3a3a3a", left: "#1c1c1c", right: "#0a0a0a" }
  };
  function isoCubes(cubes, opt) {
    opt = opt || {};
    const s = opt.s || 26, w = s * (opt.wk || 0.866), hs = s * (opt.hk || 0.5), zs = s * (opt.zk || 1);
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * zs];
    const list = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const upd = p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); };
    list.forEach(([r, c, z]) => { upd(P(r, c, z + 1)); upd(P(r + 1, c, z)); upd(P(r, c + 1, z)); upd(P(r + 1, c + 1, z)); upd(P(r + 1, c, z + 1)); upd(P(r + 1, c + 1, z + 1)); upd(P(r, c + 1, z + 1)); });
    const board = opt.board; // [r0,c0,r1,c1] 바닥 판
    if (board) [P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].forEach(upd);
    const tg = opt.tags, showTop = tg === true, showFront = tg === true || tg === "fs" || tg === "front", showSide = !!tg && tg !== "front";
    const padX = tg ? 42 : 8, padT = (showTop || tg === "side") ? 40 : 8, padB = tg ? 36 : 8;
    const ox = padX - minX, oy = padT - minY;
    const st = "stroke:#222;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    const mkText = [];
    let mkb = "";
    const sh = p => [p[0] + ox, p[1] + oy];
    if (board) b += poly([P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].map(sh), "fill:#f2f2f2;stroke:#777;stroke-width:1px");
    list.forEach(([r, c, z]) => {
      const pal = PAL[(opt.color && opt.color(r, c, z)) || "n"];
      const a = sh(P(r, c, z + 1)), bq = sh(P(r, c + 1, z + 1)), cq = sh(P(r + 1, c + 1, z + 1)), dq = sh(P(r + 1, c, z + 1));
      const c0 = sh(P(r + 1, c + 1, z)), d0 = sh(P(r + 1, c, z)), b0 = sh(P(r, c + 1, z));
      const mk = (opt.marks || []).find(m => m[0] === r && m[1] === c && m[2] === z);
      b += poly([a, bq, cq, dq], `fill:${mk ? "#8a8a8a" : pal.top};${st}`);
      if (mk) { const x = (a[0] + cq[0]) / 2, y = (a[1] + cq[1]) / 2; mkText.push([x, y, mk[3]]); }
      b += poly([dq, cq, c0, d0], `fill:${pal.left};${st}`);
      b += poly([cq, bq, b0, c0], `fill:${pal.right};${st}`);
      if (mk) { mkb += `<circle cx="${f1((a[0] + cq[0]) / 2)}" cy="${f1((a[1] + cq[1]) / 2)}" r="${f1(s * 0.3)}" style="fill:#fff;stroke:#222;stroke-width:1px"/>` + T((a[0] + cq[0]) / 2, (a[1] + cq[1]) / 2 + s * 0.11, mk[3], "middle", s * 0.36); }
    });
    b += mkb;
    const W = maxX - minX + padX * 2 + (opt.padR || 0), H = maxY - minY + padT + padB;
    if (opt.tags) {
      const circ = (x, y, t) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, y + 4.5, t, "middle", 12, ' font-weight="700"');
      const arrow = (x1, y1, x2, y2) => L(x1, y1, x2, y2, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(x2)},${f1(y2)} ${f1(x2 - (x2 - x1) * 0.18 + (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 - (x2 - x1) * 0.09)} ${f1(x2 - (x2 - x1) * 0.18 - (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 + (x2 - x1) * 0.09)}" style="fill:#222"/>`;
      const mx = (minX + maxX) / 2 + ox;
      if (showTop) b += circ(mx, 12, "위") + arrow(mx, 24, mx, 36);
      if (showFront) b += circ(12, H - 12, "앞") + arrow(26, H - 20, 44, H - 30);
      if (showSide) b += circ(W - 12, H - 12, "옆") + arrow(W - 26, H - 20, W - 44, H - 30);
    }
    if (opt.extra) b += opt.extra({ P: (r, c, z) => sh(P(r, c, z)), s, W, H });
    return svg(W, H, opt.label || "쌓기나무로 쌓은 모양", b, Math.min(opt.max || 320, W * 1.25));
  }
  const heightsToCubes = h => { const out = []; h.forEach((row, r) => row.forEach((v, c) => { for (let z = 0; z < v; z += 1) out.push([r, c, z]); })); return out; };
  const iso = (h, opt) => isoCubes(heightsToCubes(h), opt);
  // 위·앞·옆에서 본 모양 세 그림(정답용)
  const views = (h, names) => wrapRow((names || ["위", "앞", "옆"]).map(n => {
    const rows = n === "위" ? viewTop(h) : n === "앞" ? viewFront(h) : viewSide(h);
    return tagged(n, grid(rows, { text: false, label: n + "에서 본 모양" }));
  }));
  // 빈 칸 그림 틀(문제용)
  const blank = (n, cols, rows, cell) => tagged(n, grid([], { cols, rowsN: rows, cell, label: n + "에서 본 모양을 그리는 칸" }));
  // 쌓기나무 모양 번호 칸(숫자가 적힌 위에서 본 모양)
  const numgrid = (rows, opt) => grid(rows.map(r => r.map(v => (v ? v : 0))), Object.assign({ text: true, fill: "#bdbdbd", dash: false }, opt || {}));
  // 위에서 본 모양의 숫자(높이)로 바깥 면 수를 센다: 바닥 포함 여부
  const countFaces = (H, bottom) => {
    const R = H.length, C = H[0].length, out = [0, 0, 0, 0, 0, 0, 0];
    const h = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? H[r][c] : 0);
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 0; z < H[r][c]; z += 1) {
      let n = 0;
      if (z === 0 && bottom) n += 1;
      if (z === H[r][c] - 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (h(r + dr, c + dc) <= z) n += 1; });
      out[n] += 1;
    }
    return out;
  };
  const padTop = (rows, n) => { const C = rows[0].length, out = rows.slice(); while (out.length < n) out.unshift(new Array(C).fill(0)); return out; };
  const padLeft = (rows, n) => rows.map(r => r.concat(new Array(Math.max(0, n - r.length)).fill(0)));
  const tbl = (head, body) => `<table style="border-collapse:collapse;margin:8px auto;text-align:center"><tr>${head.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr><tr>${body.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr></table>`;
  const lattice = (W, H, s) => {
    let b = ""; const w = s * 0.866, hs = s * 0.5, st = "stroke:#555;stroke-width:.8px";
    for (let k = -Math.ceil(H / hs); k * w * 2 < W + H * 2; k += 1) {
      b += L(k * w * 2, 0, k * w * 2 + (H / hs) * w, H, st) + L(k * w * 2, 0, k * w * 2 - (H / hs) * w, H, st);
    }
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block;margin:8px auto;border:1px solid #555;border-radius:8px;background:#fff" role="img" aria-label="쌓기나무를 그리는 점 눈금 칸" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="lc"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#lc)">${b}</g></svg>`;
  };


  // ================= 2차 작업(2026-12-16): 보류 문항 재작업용 도우미 =================
  PAL.wh = { top: "#ffffff", left: "#ffffff", right: "#ffffff" };
  PAL.lt2 = { top: "#f6f6f6", left: "#a9a9a9", right: "#8c8c8c" };
  PAL.dk2 = { top: "#6a6a6a", left: "#3c3c3c", right: "#222222" };
  // 직육면체(왼쪽 면 가로 L칸, 오른쪽 면 가로 W칸, 높이 H칸) 등각 그림. 왼쪽 면=앞쪽, 오른쪽 면=옆쪽.
  // o: c(한 칸), fill{top,left,right}, grid(면마다 칸 선, 기본 true), dash(선을 점선으로), shade{top:[[x,y]],left:[[x,위에서 몇째 줄]],right:[[y,위에서 몇째 줄]]},
  //    shadeFill, cut[[[x,y,z],[x,y,z]]...](자른 선), labels[{p,t,dx,dy,dot}], stroke, front(가장 앞 세로 모서리를 굵은 실선으로)
  function box3(L, W, H, o) {
    o = o || {};
    const c = o.c || 28, w = c * 0.866, hs = c * 0.5, s = c;
    const P = (x, y, z) => [(x + y) * w, (x - y) * hs - z * s];
    const fill = Object.assign({ top: "#fff", left: "#fff", right: "#fff" }, o.fill || {});
    const stroke = o.stroke || "#222";
    const dash = o.dash ? "stroke-dasharray:3 2.5;" : "";
    const gridSt = `stroke:${o.gridStroke || stroke};stroke-width:${o.gridW || 0.8}px;${dash}`;
    const edgeSt = `stroke:${stroke};stroke-width:${o.edgeW || 1.4}px;stroke-linejoin:round;${dash}`;
    const pts = [P(0, 0, H), P(L, 0, H), P(L, W, H), P(0, W, H), P(0, 0, 0), P(L, 0, 0), P(L, W, 0)];
    const labels = o.labels || [];
    let minX = Math.min(...pts.map(q => q[0])), maxX = Math.max(...pts.map(q => q[0]));
    let minY = Math.min(...pts.map(q => q[1])), maxY = Math.max(...pts.map(q => q[1]));
    labels.forEach(l => { const q = P(...l.p); minX = Math.min(minX, q[0] + (l.dx || 0) - 12); maxX = Math.max(maxX, q[0] + (l.dx || 0) + 12); minY = Math.min(minY, q[1] + (l.dy || 0) - 14); maxY = Math.max(maxY, q[1] + (l.dy || 0) + 8); });
    const pad = 6, ox = pad - minX, oy = pad - minY;
    const S = (x, y, z) => { const q = P(x, y, z); return [q[0] + ox, q[1] + oy]; };
    let b = "";
    const face = (arr, f) => poly(arr, `fill:${f};${edgeSt}`);
    const sh = o.shade || {}, shf = o.shadeFill || "#6e6e6e";
    // 윗면
    b += face([S(0, 0, H), S(L, 0, H), S(L, W, H), S(0, W, H)], fill.top);
    (sh.top || []).forEach(([x, y]) => { b += poly([S(x, y, H), S(x + 1, y, H), S(x + 1, y + 1, H), S(x, y + 1, H)], `fill:${shf};stroke:none`); });
    // 왼쪽 면
    b += face([S(0, 0, H), S(L, 0, H), S(L, 0, 0), S(0, 0, 0)], fill.left);
    (sh.left || []).forEach(([x, r]) => { b += poly([S(x, 0, H - r), S(x + 1, 0, H - r), S(x + 1, 0, H - r - 1), S(x, 0, H - r - 1)], `fill:${shf};stroke:none`); });
    // 오른쪽 면
    b += face([S(L, 0, H), S(L, W, H), S(L, W, 0), S(L, 0, 0)], fill.right);
    (sh.right || []).forEach(([y, r]) => { b += poly([S(L, y, H - r), S(L, y + 1, H - r), S(L, y + 1, H - r - 1), S(L, y, H - r - 1)], `fill:${shf};stroke:none`); });
    if (o.grid !== false) {
      for (let i = 1; i < L; i += 1) { b += L_(S(i, 0, H), S(i, W, H), gridSt) + L_(S(i, 0, H), S(i, 0, 0), gridSt); }
      for (let j = 1; j < W; j += 1) { b += L_(S(0, j, H), S(L, j, H), gridSt) + L_(S(L, j, H), S(L, j, 0), gridSt); }
      for (let k = 1; k < H; k += 1) { b += L_(S(0, 0, k), S(L, 0, k), gridSt) + L_(S(L, 0, k), S(L, W, k), gridSt); }
    }
    // 겉선 다시 그리기(칸 색 위)
    b += `<polyline points="${[S(0, 0, H), S(L, 0, H), S(L, W, H)].map(q => f1(q[0]) + "," + f1(q[1])).join(" ")}" style="fill:none;${edgeSt}"/>`;
    b += L_(S(L, 0, H), S(L, 0, 0), `stroke:${stroke};stroke-width:${o.frontW || 1.6}px;`);
    (o.cut || []).forEach(([p1, p2]) => { b += L_(S(...p1), S(...p2), `stroke:${o.cutStroke || "#222"};stroke-width:${o.cutW || 1.3}px;`); });
    labels.forEach(l => {
      const q = S(...l.p);
      if (l.dot) b += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="2.6" style="fill:#111"/>`;
      b += T(q[0] + (l.dx || 0), q[1] + (l.dy || 0), l.t, "middle", l.size || 14);
    });
    const Wd = maxX - minX + pad * 2, Ht = maxY - minY + pad * 2;
    return svg(Wd, Ht, o.label || "쌓기나무로 쌓은 직육면체", b, o.max || Math.round(Wd * 1.1));
  }
  function L_(a, b2, st) { return `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b2[0])}" y2="${f1(b2[1])}" style="${st}"/>`; }

  // ---------- 비스듬히(캐비닛) 그린 쌓기나무: 앞면은 정사각형, 윗면·오른쪽 면은 평행사변형 ----------
  // H[행(뒤 0 → 앞)][열(왼→오른)] 높이. o: c(한 칸), dx,dy(깊이 한 칸의 이동), fill{front,top,side}
  function oblique(H, o) {
    o = o || {};
    const c = o.c || 30, dx = o.dx || c * 0.5, dy = o.dy || c * 0.48;
    const R = H.length, C = H[0].length, maxH = Math.max(...H.flat());
    const pad = 4, Wd = C * c + R * dx + pad * 2, Ht = maxH * c + R * dy + pad * 2;
    const st = "stroke:#222;stroke-width:1.1px;stroke-linejoin:round;";
    const fl = Object.assign({ front: "#fff", top: "#fff", side: "#fff" }, o.fill || {});
    const cubes = [];
    H.forEach((row, r) => row.forEach((v, col) => { for (let z = 0; z < v; z += 1) cubes.push([r, col, z]); }));
    cubes.sort((a, b2) => a[0] - b2[0] || a[2] - b2[2] || a[1] - b2[1]);
    let b = "";
    cubes.forEach(([r, col, z]) => {
      const px = pad + col * c + (R - 1 - r) * dx, py = pad + R * dy + (maxH - 1 - z) * c - (R - 1 - r) * dy;
      const f = [[px, py], [px + c, py], [px + c, py + c], [px, py + c]];
      const t = [[px, py], [px + c, py], [px + c + dx, py - dy], [px + dx, py - dy]];
      const sd = [[px + c, py], [px + c + dx, py - dy], [px + c + dx, py + c - dy], [px + c, py + c]];
      b += poly(t, `fill:${fl.top};${st}`) + poly(sd, `fill:${fl.side};${st}`) + poly(f, `fill:${fl.front};${st}`);
    });
    const sh = o.shade || {}, shf = o.shadeFill || "#777";
    const PX = (r, col) => pad + col * c + (R - 1 - r) * dx, PY = (r, z) => pad + R * dy + (maxH - 1 - z) * c - (R - 1 - r) * dy;
    (sh.front || []).forEach(([col, k]) => { const px = PX(R - 1, col), py = PY(R - 1, maxH - 1 - k); b += poly([[px, py], [px + c, py], [px + c, py + c], [px, py + c]], `fill:${shf};${st}`); });
    (sh.top || []).forEach(([col, r]) => { const px = PX(r, col), py = PY(r, maxH - 1); b += poly([[px, py], [px + c, py], [px + c + dx, py - dy], [px + dx, py - dy]], `fill:${shf};${st}`); });
    (sh.side || []).forEach(([r, k]) => { const px = PX(r, C - 1), py = PY(r, maxH - 1 - k); b += poly([[px + c, py], [px + c + dx, py - dy], [px + c + dx, py + c - dy], [px + c, py + c]], `fill:${shf};${st}`); });
    return svg(Wd, Ht, o.label || "쌓기나무로 쌓은 모양", b, o.max || Math.round(Wd * 1.2));
  }

  // ---------- 주사위 벽(한 줄) 등각 그림: cols[열] = {h, left:[위→아래 왼쪽 면 눈], top, right:{레벨:눈}} ----------
  const PIPS = { 1: [[.5, .5]], 2: [[.28, .28], [.72, .72]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.28, .28], [.72, .28], [.28, .72], [.72, .72]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.3, .25], [.7, .25], [.3, .5], [.7, .5], [.3, .75], [.7, .75]] };
  function diceWall(cols, o) {
    o = o || {};
    const s = o.s || 40, w = s * 0.866, hs = s * 0.5;
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * s];
    const maxH = Math.max(...cols.map(q => q.h)), C = cols.length;
    const pad = 10, ox = pad + w, oy = pad + maxH * s + 4 + (o.arrow ? 26 : 0);
    const sh = q => [q[0] + ox, q[1] + oy];
    let b = "";
    const st = "stroke:#222;stroke-width:1.1px;stroke-linejoin:round;";
    const pip = (org, u, v, n) => (PIPS[n] || []).map(([a, c2]) => `<circle cx="${f1(org[0] + u[0] * a + v[0] * c2)}" cy="${f1(org[1] + u[1] * a + v[1] * c2)}" r="${f1(s * 0.07)}" style="fill:#111"/>`).join("");
    const list = [];
    cols.forEach((q, c) => { for (let z = 0; z < q.h; z += 1) list.push([c, z]); });
    list.sort((a, b2) => a[0] + a[1] - (b2[0] + b2[1]) || a[1] - b2[1]);
    list.forEach(([c, z]) => {
      const q = cols[c], k = q.h - 1 - z; // 위에서 몇째
      const A = sh(P(0, c, z + 1)), B = sh(P(0, c + 1, z + 1)), Cc = sh(P(1, c + 1, z + 1)), D = sh(P(1, c, z + 1)), C0 = sh(P(1, c + 1, z)), D0 = sh(P(1, c, z)), B0 = sh(P(0, c + 1, z));
      b += poly([A, B, Cc, D], `fill:#fff;${st}`) + poly([D, Cc, C0, D0], `fill:#f3f3f3;${st}`) + poly([Cc, B, B0, C0], `fill:#9a9a9a;${st}`);
      if (z === q.h - 1 && q.top) b += pip(A, [B[0] - A[0], B[1] - A[1]], [D[0] - A[0], D[1] - A[1]], q.top);
      b += pip(D, [Cc[0] - D[0], Cc[1] - D[1]], [D0[0] - D[0], D0[1] - D[1]], q.left[k]);
      const rv = q.right && q.right[k];
      if (rv) b += pip(Cc, [B[0] - Cc[0], B[1] - Cc[1]], [C0[0] - Cc[0], C0[1] - Cc[1]], rv);
    });
    const Wd = C * w * 2 + pad * 2 + w, Ht = oy + C * hs + pad + 8;
    if (o.arrow) b += T(Wd - 20, 16, "A", "middle", 18) + `<line x1="${f1(Wd - 34)}" y1="22" x2="${f1(Wd - 62)}" y2="34" style="stroke:#222;stroke-width:1.2px"/><polygon points="${f1(Wd - 64)},35 ${f1(Wd - 55)},33 ${f1(Wd - 58)},27" style="fill:#222"/>`;
    return svg(Wd, Ht, o.label || "주사위로 쌓은 입체도형", b, o.max || Math.round(Wd));
  }

  // ================= 2단원(소수의 나눗셈) 105~112번 (PDF 105쪽) =================
  add(2, 105, 105, "남은 물의 비율로 처음 물의 양 구하기",
    p("욕조에 물이 들어있다. 물 전체의 0.25만큼은 꽃밭에 물을 주는 데 사용하고, 전체의 0.5만큼은 빨래하는 데 사용하였다. 이때 남은 물의 0.8만큼은 운동화를 빠는 데 사용하였고 남은 물을 모두 사용하여 손을 씻었다. 손을 씻는 데 사용한 물의 양이 0.908 L라고 할 때, 처음에 욕조에 들어있던 물의 양은 몇 L인가?"),
    "18.16 L",
    p("처음 물을 1이라 하면 꽃밭과 빨래에 쓴 뒤 남은 물은 1 − 0.25 − 0.5 = 0.25입니다.") + p("남은 물의 0.8만큼을 운동화에 썼으므로 손을 씻은 물은 남은 물의 1 − 0.8 = 0.2이고, 처음 물의 0.25 × 0.2 = 0.05입니다.") + p("처음 물의 양 × 0.05 = 0.908이므로 처음 물의 양은 0.908 ÷ 0.05 = 18.16 (L)입니다. 검산: 18.16 × 0.05 = 0.908."));

  add(2, 106, 105, "나무 높이의 합과 배수 관계로 은행나무 높이 구하기",
    p("다음은 소희네 집에 있는 나무들의 높이에 대한 설명이다. 은행나무의 높이는 몇 m인가?") +
    `<div style="border:1.5px solid #222;border-radius:4px;padding:8px 12px;margin:8px 0"><div>• 소희네 집에 있는 나무들 중 소나무, 감나무, 벚나무, 은행나무의 높이의 합은 9.91 m이다.</div><div>• 소나무의 높이는 감나무의 높이의 2.4배이다.</div><div>• 감나무의 높이는 벚나무의 높이의 1.6배보다 0.14 m 더 높다.</div><div>• 소나무의 높이는 3.6 m이다.</div></div>`,
    "3.96 m",
    p("감나무의 높이는 3.6 ÷ 2.4 = 1.5 (m)입니다.") + p("벚나무의 높이의 1.6배는 1.5 − 0.14 = 1.36 (m)이므로 벚나무의 높이는 1.36 ÷ 1.6 = 0.85 (m)입니다.") + p("은행나무의 높이는 9.91 − 3.6 − 1.5 − 0.85 = 3.96 (m)입니다."));

  add(2, 107, 105, "짝지은 막대 길이의 평균으로 길이의 비 구하기",
    p("세 막대가 있다. 두 개씩 짝을 지은 막대 길이의 평균이 각각 148.6 cm, 147.5 cm, 141.6 cm이다. 가장 긴 막대는 가장 짧은 막대의 길이의 몇 배가 되는지 반올림하여 소수 첫째 자리까지 나타내어라."),
    "1.1배",
    p("두 막대씩 짝지은 길이의 합은 148.6 × 2 = 297.2, 147.5 × 2 = 295, 141.6 × 2 = 283.2 (cm)입니다.") + p("세 합을 더하면 막대 세 개의 길이의 합이 두 번 들어가므로 (297.2 + 295 + 283.2) ÷ 2 = 437.7 (cm)입니다.") + p("각 막대의 길이는 437.7 − 295 = 142.7, 437.7 − 283.2 = 154.5, 437.7 − 297.2 = 140.5 (cm)이므로 154.5 ÷ 140.5 = 1.0996…이고, 반올림하여 소수 첫째 자리까지 나타내면 1.1배입니다."));

  add(2, 108, 105, "마주 보고 걸어서 만나는 시각 구하기",
    p("명수와 지연이는 4.988 km 떨어진 위치에서 서로 마주 보고 서 있다. 오전 10시에 명수가 지연이 쪽으로 한 시간에 2.46 km를 가는 빠르기로 걸어가고, 지연이는 명수가 출발한 지 10분 뒤에 한 시간에 1.9 km를 가는 빠르기로 명수 쪽으로 걸었다면, 두 사람이 만나는 시각은 언제인가?"),
    "오전 11시 13분",
    p("10분 동안 명수는 2.46 ÷ 6 = 0.41 (km)를 걸어 두 사람 사이의 거리는 4.988 − 0.41 = 4.578 (km)가 됩니다.") + p("이때부터 두 사람은 한 시간에 2.46 + 1.9 = 4.36 (km)씩 가까워지므로 만나기까지 4.578 ÷ 4.36 = 1.05 (시간) = 63분이 걸립니다.") + p("지연이가 출발한 시각은 10시 10분이므로 만나는 시각은 10시 10분 + 63분 = 11시 13분입니다."));

  const ballFig = svg(430, 215, "계단 위에서 공을 떨어뜨렸을 때 튀어 오르는 모양", [
    `<polygon points="20,120 118,120 118,146 196,146 196,176 410,176 410,184 20,184" style="fill:#9a9a9a;stroke:#222;stroke-width:1.2px"/>`,
    L(20, 184, 410, 184, "stroke:#222;stroke-width:1.2px"),
    `<circle cx="52" cy="22" r="10" style="fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:3 2"/>`,
    L(52, 32, 52, 120, "stroke:#222;stroke-width:1.1px"),
    `<polygon points="52,32 49,42 55,42" style="fill:#222"/><polygon points="52,120 49,110 55,110" style="fill:#222"/>`,
    T(4, 70, "처음 공을", "start", 11) + T(4, 84, "떨어뜨린", "start", 11) + T(4, 98, "높이", "start", 11),
    `<path d="M52 32 C 85 28 112 70 118 120" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M118 120 C 135 40 165 30 196 146" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M196 146 C 215 60 245 48 268 176" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M268 176 C 285 100 330 90 350 176" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M309 176 L309 100" style="fill:none;stroke:#444;stroke-width:1px;stroke-dasharray:3 2"/>`,
    T(382, 118, "121.92 cm", "middle", 12), L(352, 122, 312, 138, "stroke:#222;stroke-width:.9px"),
    `<circle cx="380" cy="168" r="8" style="fill:#fff;stroke:#222;stroke-width:1px"/>`,
    T(86, 138, "25 cm", "middle", 12), T(157, 168, "30 cm", "middle", 12)
  ].join(""), 430);
  add(2, 109, 105, "계단에서 공이 튀어 오르는 높이로 처음 높이 구하기",
    p("떨어뜨린 높이의 0.8만큼 튀어 오르는 공이 있다. 다음과 같이 공을 계단 위에서 떨어뜨렸을 때 세 번째로 튀어 오른 공의 높이는 바닥에서부터 121.92 cm였다. 처음 공을 떨어뜨린 높이는 몇 cm인지 구하여라.") + ballFig,
    "160 cm",
    p("처음 떨어뜨린 높이를 x cm라 하면 첫 번째로 튀어 오른 높이는 0.8x cm입니다. 이 공이 25 cm 아래의 계단에 떨어지므로 두 번째 튀어 오르기 전 떨어진 높이는 0.8x + 25 (cm)이고, 두 번째로 튀어 오른 높이는 0.8 × (0.8x + 25) = 0.64x + 20 (cm)입니다.") + p("다시 30 cm 아래의 바닥에 떨어지므로 떨어진 높이는 0.64x + 50 (cm), 세 번째로 튀어 오른 높이는 0.8 × (0.64x + 50) = 0.512x + 40 (cm)입니다.") + p("0.512x + 40 = 121.92에서 0.512x = 81.92이므로 x = 81.92 ÷ 0.512 = 160 (cm)입니다. 검산: x = 160이면 첫 번째 튀어 오른 높이 128, 떨어진 높이 153, 두 번째 튀어 오른 높이 122.4, 떨어진 높이 152.4, 세 번째 튀어 오른 높이 152.4 × 0.8 = 121.92입니다."));

  add(2, 110, 105, "두 수도로 물탱크 채우는 시간 구하기",
    p("A 수도에서는 3분 9초 동안 77.49 L의 물이 나오고, B 수도에서는 5분 24초 동안 159.3 L의 물이 나온다. 들이가 1495.71 L인 물탱크에 물을 가득 채우기 위해 A 수도를 10분 동안 틀다가 B 수도를 중간에 함께 틀어서 물을 가득 채웠다. B 수도를 튼 시간은 몇 분 몇 초인지 구하여라."),
    "23분 6초",
    p("A 수도는 3분 9초 = 3.15분 동안 77.49 L이므로 1분에 77.49 ÷ 3.15 = 24.6 (L)가 나옵니다. B 수도는 5분 24초 = 5.4분 동안 159.3 L이므로 1분에 159.3 ÷ 5.4 = 29.5 (L)가 나옵니다.") + p("A 수도를 10분 동안 틀면 246 L가 차고, 남은 물은 1495.71 − 246 = 1249.71 (L)입니다.") + p("두 수도를 함께 틀면 1분에 24.6 + 29.5 = 54.1 (L)씩 차므로 1249.71 ÷ 54.1 = 23.1 (분) = 23분 6초입니다."));

  const stickFig = svg(300, 190, "연못에 꽂은 길이가 같은 막대 A, B, C", [
    L(10, 60, 290, 60, "stroke:#222;stroke-width:1.3px"),
    `<rect x="36" y="20" width="18" height="100" style="fill:#f4f4f4;stroke:#222;stroke-width:1.2px"/>`,
    `<rect x="116" y="31.5" width="18" height="100" style="fill:#f4f4f4;stroke:#222;stroke-width:1.2px"/>`,
    `<rect x="196" y="45" width="18" height="100" style="fill:#f4f4f4;stroke:#222;stroke-width:1.2px"/>`,
    `<path d="M10 118 C 25 124 40 128 55 120 C 80 130 100 132 116 133 C 160 140 170 146 196 148 L214 148 C 240 150 265 150 290 152" style="fill:none;stroke:#222;stroke-width:1.2px"/>`,
    L(36, 20, 134, 20, "stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"), L(116, 31.5, 214, 31.5, "stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"),
    T(86, 17, "23 cm", "middle", 12), T(166, 28, "27 cm", "middle", 12),
    T(45, 14, "A", "middle", 14), T(125, 26, "B", "middle", 14), T(205, 40, "C", "middle", 14),
    T(18, 98, "60 %", "middle", 12), T(238, 112, "85 %", "middle", 12),
    `<path d="M60 70 C 72 82 72 108 60 118" style="fill:none;stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"/>`,
    `<path d="M220 72 C 236 88 236 122 220 140" style="fill:none;stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"/>`
  ].join(""), 300);
  add(2, 111, 105, "막대가 물에 잠긴 비율로 막대가 잠긴 깊이 구하기",
    p("그림과 같이 길이가 같은 3개의 막대로 A, B, C 세 곳에서 연못의 깊이를 재었다. C에서는 막대의 85 %가, A에서는 막대의 60 %가 물 속에 잠겼고, A와 C에서 수면 위로 나온 막대의 길이의 차는 50 cm였다. B에서의 연못의 깊이는 몇 cm인가?") + stickFig,
    "143 cm",
    p("수면 위로 나온 부분은 A가 막대의 40 %, C가 15 %이므로 두 길이의 차 50 cm가 막대의 0.25배입니다. 막대의 길이는 50 ÷ 0.25 = 200 (cm)입니다.") + p("A에서 수면 위로 나온 길이는 200 × 0.4 = 80 (cm)이고, B의 윗부분은 A보다 23 cm 낮으므로 B에서 수면 위로 나온 길이는 80 − 23 = 57 (cm)입니다.") + p("B에서 물 속에 잠긴 길이, 곧 연못의 깊이는 200 − 57 = 143 (cm)입니다. 검산: C에서 수면 위로 나온 길이는 200 × 0.15 = 30 = 57 − 27입니다."));

  add(2, 112, 105, "남은 밭의 넓이로 콩을 심은 밭의 넓이 구하기",
    p("정원이네는 밭을 가지고 있다. 이 밭의 0.55보다 23.7 m² 더 많게 콩을 심고, 나머지의 0.65보다 1.2 m² 적게 팥을 심었다. 아무것도 심지 않은 밭의 넓이가 186 m²일 때, 콩을 심은 밭의 넓이는 몇 m²인가?"),
    "698 m²",
    p("콩을 심고 남은 밭의 넓이를 □라 하면 팥을 심은 넓이는 □ × 0.65 − 1.2이므로 아무것도 심지 않은 밭은 □ − (□ × 0.65 − 1.2) = □ × 0.35 + 1.2 = 186입니다. □ × 0.35 = 184.8이므로 □ = 528 (m²)입니다.") + p("전체 밭의 넓이를 ◇라 하면 ◇ × 0.45 − 23.7 = 528이므로 ◇ × 0.45 = 551.7, ◇ = 1226 (m²)입니다.") + p("콩을 심은 밭의 넓이는 1226 × 0.55 + 23.7 = 674.3 + 23.7 = 698 (m²)입니다. 검산: 콩 698 + 팥 (528 × 0.65 − 1.2 = 342) + 186 = 1226."));

  // ================= 3단원 공간과 입체 1~16번 (PDF 106~107쪽) =================
  const g33 = (n, cell) => blank(n, 3, 3, cell || 28);
  const row3 = (cell) => wrapRow([g33("위", cell), g33("앞", cell), g33("옆", cell)]);
  const H1 = [[0, 0, 2], [0, 3, 2], [1, 2, 1]];
  add(3, 1, 106, "11개로 만든 모양을 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽은 쌓기나무 11개로 만든 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H1, { s: 26, tags: true, max: 230 }) + row3(),
    "위: 3층 모양은 오른쪽 위에서 시작해 아래로 내려오는 계단 모양, 앞: 왼쪽부터 1, 3, 2칸 높이, 옆: 왼쪽부터 2, 3, 2칸 높이 (그림 참고)",
    p("위에서 본 모양: 쌓기나무가 있는 칸은 뒷줄 1칸, 가운데 줄 2칸, 앞줄 3칸입니다.") + p("앞에서 본 모양: 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 1개, 3개, 2개입니다.") + p("옆(오른쪽)에서 본 모양: 왼쪽(앞쪽) 줄부터 2개, 3개, 2개입니다. 쌓기나무는 모두 2 + 3 + 2 + 1 + 2 + 1 = 11개이므로 그림과 맞습니다."),
    { answerVisual: views(H1) });

  const cell3 = (txt, rows) => `<div style="text-align:center"><div style="font-weight:700;margin-bottom:2px">${txt}</div>${numgrid(rows, { cols: 3, rowsN: 3, cell: 24, dash: false })}<div style="font-size:12px;line-height:1">↑</div><div style="font-size:13px">앞</div></div>`;
  add(3, 3, 106, "위에서 본 모양의 수로 옆에서 본 모양이 다른 것 찾기",
    p("쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 옆에서 본 모양이 다른 하나를 찾아 써 보아라.") +
    `<div style="border:1.2px solid #777;border-radius:8px;padding:6px 10px;margin:6px auto;max-width:420px">` + wrapRow([
      cell3("가", [[0, 1, 0], [2, 3, 0], [1, 2, 2]]), cell3("나", [[0, 0, 1], [0, 1, 2], [2, 3, 1]]), cell3("다", [[0, 1, 0], [2, 1, 1], [3, 1, 0]])
    ]) + `</div>`,
    "가",
    p("위에서 본 모양의 수는 그 칸에 쌓은 쌓기나무의 개수입니다. 옆(오른쪽)에서 보면 앞쪽 줄부터 줄마다 가장 많은 개수가 보입니다.") + p("가: 앞줄 2개, 가운데 줄 3개, 뒷줄 1개이므로 2, 3, 1입니다. 나: 앞줄 3개, 가운데 줄 2개, 뒷줄 1개이므로 3, 2, 1입니다. 다: 앞줄 3개, 가운데 줄 2개, 뒷줄 1개이므로 3, 2, 1입니다.") + p("나와 다는 같고 가만 다르므로 옆에서 본 모양이 다른 것은 가입니다."));

  const H4 = [[3, 2, 2], [0, 2, 2], [1, 2, 1]];
  add(3, 4, 106, "15개로 쌓은 모양을 위, 앞, 옆에서 본 모양 그리기",
    p("쌓기나무 15개로 쌓은 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H4, { s: 26, tags: true, max: 230 }) + row3(),
    "위: 8칸(뒷줄 3칸, 가운데 줄 2칸, 앞줄 3칸), 앞: 왼쪽부터 3, 2, 2칸 높이, 옆: 왼쪽부터 2, 2, 3칸 높이 (그림 참고)",
    p("위에서 본 모양: 쌓기나무가 있는 칸은 뒷줄 3칸, 가운데 줄 2칸, 앞줄 3칸입니다.") + p("앞에서 본 모양: 왼쪽 줄부터 가장 높은 쌓기나무가 3개, 2개, 2개입니다.") + p("옆(오른쪽)에서 본 모양: 앞쪽 줄부터 2개, 2개, 3개입니다. 쌓기나무는 3 + 2 + 2 + 2 + 2 + 1 + 2 + 1 = 15개입니다."),
    { answerVisual: views(H4) });

  const H6 = [[0, 1, 0], [3, 2, 1], [2, 1, 0]], H6n = [[0, 2, 0], [3, 3, 1], [2, 2, 0]];
  add(3, 6, 106, "쌓기나무를 1개씩 더 쌓은 모양을 옆에서 본 모양 그리기",
    p("다음 그림은 쌓기나무 10개로 만든 모양이다. ①, ②, ③ 위에 쌓기나무를 각각 1개씩 더 쌓았을 때 옆에서 본 모양을 그려 보아라.") +
    wrapRow([iso(H6, { s: 28, tags: "side", marks: [[2, 1, 0, "①"], [1, 1, 1, "②"], [0, 1, 0, "③"]], max: 240 }), grid([], { cols: 4, rowsN: 4, cell: 28, label: "옆에서 본 모양을 그리는 칸" })]),
    "옆에서 본 모양: 왼쪽부터 2, 3, 2칸 높이",
    p("①, ②, ③ 위에 1개씩 더 쌓으면 ①의 자리는 1개에서 2개, ②의 자리는 2개에서 3개, ③의 자리는 1개에서 2개가 됩니다.") + p("옆(오른쪽)에서 보면 앞쪽 줄부터 줄마다 가장 높은 쌓기나무가 보입니다. 앞줄은 2개, 가운데 줄은 3개, 뒷줄은 2개이므로 왼쪽부터 2칸, 3칸, 2칸 높이로 그립니다."),
    { answerVisual: tagged("옆", grid(padTop(viewSide(H6n), 4), { cols: 4, rowsN: 4, cell: 28, label: "옆에서 본 모양" })) });

  const g55 = rows => grid(rows, { cols: 5, rowsN: 5, cell: 26 });
  const z5 = () => [0, 0, 0, 0, 0];
  const top7 = [z5(), z5().map((v, i) => (i >= 1 && i <= 3 ? 1 : 0)), z5().map((v, i) => (i >= 1 && i <= 3 ? 1 : 0)), z5(), z5()].slice();
  top7[0] = z5(); top7[1] = z5(); top7[2] = [0, 1, 1, 1, 0]; top7[3] = [0, 1, 1, 1, 0]; top7[4] = z5();
  const side7 = [z5(), [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 1, 1, 0, 0], z5()];
  add(3, 7, 106, "위, 옆에서 본 모양을 보고 앞에서 본 모양 그리기",
    p("쌓기나무 12개로 만든 모양을 위, 오른쪽 옆에서 본 모양이다. 앞에서 본 모양을 그려 보아라.") +
    wrapRow([tagged("위", g55(top7)), tagged("옆", g55(side7)), tagged("앞", grid([], { cols: 5, rowsN: 5, cell: 26, label: "앞에서 본 모양을 그리는 칸" }))]),
    "앞에서 본 모양: 가로 3칸, 세로 3칸의 정사각형",
    p("위에서 본 모양에서 쌓기나무가 있는 칸은 뒷줄 3칸, 앞줄 3칸으로 모두 6칸입니다.") + p("옆(오른쪽)에서 본 모양은 앞쪽 줄이 1층, 뒷줄이 3층입니다. 앞줄 3칸에 1개씩 3개를 쌓고, 나머지 12 − 3 = 9개를 뒷줄 3칸에 쌓는데 뒷줄의 가장 높은 층이 3층이므로 3개씩 쌓아야 합니다.") + p("따라서 앞에서 보면 세 줄 모두 3층이므로 가로 3칸, 세로 3칸의 정사각형 모양입니다."),
    { answerVisual: tagged("앞", g55([z5(), [0, 1, 1, 1, 0], [0, 1, 1, 1, 0], [0, 1, 1, 1, 0], z5()])) });

  add(3, 9, 107, "쌓은 모양의 겉면에 칠할 페인트의 양 구하기",
    p("한 모서리의 길이가 4 cm인 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 쌓은 모양의 바닥에 닿는 면을 포함한 모든 겉면에 페인트를 칠하려고 한다. 14 cm²를 칠하는 데 1 mL의 페인트가 필요하다면 모든 겉면을 칠하는 데는 몇 mL의 페인트가 필요한지 구하여라.") +
    wrapRow([tagged("위", grid([[5, 0, 2], [3, 2, 2], [1, 0, 1]], { text: true, cell: 30, label: "위에서 본 모양에 쓴 수" })), `<div style="font-size:13px;align-self:center">← 옆<br>↑ 앞</div>`]),
    "64 mL",
    p("쌓기나무의 한 면의 넓이는 4 × 4 = 16 (cm²)입니다.") + p("위와 아래에서 보이는 면은 각각 7개이므로 14개, 앞과 뒤에서 보이는 면은 (왼쪽 줄 10개) + (가운데 줄 4개) + (오른쪽 줄 4개) = 18개, 왼쪽과 오른쪽에서 보이는 면은 (뒷줄 14개) + (가운데 줄 6개) + (앞줄 4개) = 24개입니다. 겉면은 모두 14 + 18 + 24 = 56 (개)입니다.") + p("칠하는 넓이는 56 × 16 = 896 (cm²)이므로 필요한 페인트는 896 ÷ 14 = 64 (mL)입니다."));

  const L10 = [[[1, 1, 1], [1, 1, 1], [1, 0, 0]], [[1, 1, 1], [1, 0, 0], [0, 0, 0]], [[1, 0, 1], [0, 0, 0], [0, 0, 0]]];
  const H10 = [[3, 2, 3], [2, 1, 1], [1, 0, 0]];
  const layer = (n, rows) => `<div style="text-align:center"><div style="font-weight:700;margin-bottom:2px">${n}층</div>${grid(rows, { cols: 3, rowsN: rows.length, cell: 22, label: n + "층 모양" })}<div style="font-size:12px;line-height:1">↑</div><div style="font-size:13px">앞</div></div>`;
  add(3, 10, 107, "층별로 나타낸 모양을 위, 앞, 옆에서 본 모양 그리기",
    p("쌓기나무로 쌓은 모양을 층별로 나타낸 모양을 보고 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려 보아라.") + wrapRow(L10.map((r, i) => layer(i + 1, r))) + row3(24),
    "위: 앞줄 1칸을 뺀 L자 모양(뒤 두 줄 3칸씩, 앞줄 왼쪽 1칸), 앞: 왼쪽부터 3, 2, 3칸 높이, 옆: 왼쪽부터 1, 2, 3칸 높이",
    p("1층은 뒤쪽 두 줄 6칸과 앞줄 왼쪽 1칸, 2층은 뒷줄 3칸과 가운데 줄 왼쪽 1칸, 3층은 뒷줄 양 끝 2칸입니다. 칸마다 쌓은 층 수를 세면 뒷줄은 3, 2, 3, 가운데 줄은 2, 1, 1, 앞줄은 1, 0, 0입니다.") + p("위에서 본 모양은 1층과 같습니다. 앞에서 보면 왼쪽부터 3, 2, 3칸 높이이고, 오른쪽 옆에서 보면 앞쪽 줄부터 1, 2, 3칸 높이입니다."),
    { answerVisual: views(H10) });

  const top14 = [[0, 1, 0, 0, 0], [0, 1, 0, 0, 0], [1, 1, 1, 0, 0], [0, 0, 1, 1, 1], [0, 1, 1, 0, 0]];
  const front14 = [[1, 0, 1, 0, 0], [1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1]];
  const side14 = [[0, 0, 0, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 1, 1]];
  add(3, 14, 107, "위와 앞에서 본 모양으로 옆에서 본 모양 그리기",
    p("위와 앞에서 본 모양이 각각 그림과 같이 되도록 쌓기나무를 쌓았다. 사용한 쌓기나무가 24개일 때, 쌓은 모양의 옆에서 본 모양을 그려 보아라.") +
    wrapRow([tagged("위", grid(top14, { cols: 5, rowsN: 5, cell: 22 })), tagged("앞", grid(front14, { cols: 5, rowsN: 4, cell: 22 })), tagged("오른쪽 옆", grid([], { cols: 5, rowsN: 5, cell: 22, label: "옆에서 본 모양을 그리는 칸" }))]),
    "옆에서 본 모양: 왼쪽부터 4, 4, 4, 1, 1칸 높이",
    p("앞에서 본 모양에서 줄(왼쪽부터)마다 가장 높은 쌓기나무의 개수는 4, 1, 4, 2, 2개입니다.") + p("두 번째 줄에는 쌓기나무가 놓인 칸이 4칸이고 가장 높은 것이 1개이므로 모두 1개씩 4개입니다. 첫째 줄은 4개, 넷째·다섯째 줄은 각각 2개이므로 합이 4 + 4 + 2 + 2 = 12개이고, 셋째 줄 3칸은 24 − 12 = 12개를 쌓아야 하므로 모두 4개씩입니다.") + p("옆(오른쪽)에서는 앞쪽 줄부터 가장 높은 것이 4, 4, 4, 1, 1개이므로 왼쪽부터 4칸, 4칸, 4칸, 1칸, 1칸 높이로 그립니다."),
    { answerVisual: tagged("오른쪽 옆", grid([[0, 0, 0, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 1, 1]], { cols: 5, rowsN: 5, cell: 22, label: "옆에서 본 모양" })) });

  const H16 = [[2, 2, 1], [1, 0, 0]];
  add(3, 16, 107, "위, 앞, 옆에서 본 모양으로 쌓기나무 모양 그리기",
    p("위, 앞, 오른쪽 옆에서 본 모양이 각각 다음과 같을 때 쌓기나무의 모양을 그려 보아라.") +
    wrapRow([tagged("위", grid([[1, 1, 1], [1, 0, 0]], { cols: 3, rowsN: 2, cell: 28 })), tagged("앞", grid([[1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 2, cell: 28 })), tagged("옆(오른쪽)", grid([[0, 1], [1, 1]], { cols: 2, rowsN: 2, cell: 28 }))]) + lattice(400, 170, 28),
    "쌓기나무의 모양: 뒷줄에 2개, 2개, 1개를 쌓고 앞줄 왼쪽에 1개를 쌓은 모양(6개)",
    p("위에서 본 모양에서 쌓기나무가 있는 칸은 뒷줄 3칸과 앞줄 왼쪽 1칸입니다.") + p("옆(오른쪽)에서 본 모양에서 앞줄은 1층, 뒷줄은 2층입니다. 앞에서 본 모양에서 왼쪽·가운데 줄은 2층, 오른쪽 줄은 1층이므로 뒷줄은 왼쪽부터 2개, 2개, 1개이고 앞줄 왼쪽은 1개입니다.") + p("모두 2 + 2 + 1 + 1 = 6개입니다."),
    { answerVisual: iso(H16, { s: 28, max: 220 }) });


  // ---- 3단원 보류(그림 판독·정답 확인 필요) 1쪽 ----
  const H2 = [[3, 1, 1], [2, 2, 1], [1, 1, 0]];
  const dark2 = new Set(["2,0,0", "1,1,1", "1,2,0"]);
  const H2n = [[3, 1, 1], [2, 1, 0], [0, 1, 0]];
  add(3, 2, 106, "색칠한 쌓기나무를 빼낸 뒤 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽은 쌓기나무 12개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H2, { s: 26, tags: true, max: 230, color: (r, c, z) => (dark2.has(r + "," + c + "," + z) ? "dk" : "n") }) + row3(),
    "위: 뒷줄 3칸, 가운데 줄 왼쪽 2칸, 앞줄 가운데 1칸 / 앞: 왼쪽부터 3, 1, 1칸 높이 / 옆: 왼쪽부터 1, 2, 3칸 높이 (그림 참고)",
    p("색칠한 쌓기나무 3개를 빼면 12 − 3 = 9개가 남습니다. 남은 모양을 줄별로 세면 뒷줄은 왼쪽부터 3개, 1개, 1개, 가운데 줄은 왼쪽부터 2개, 1개, 앞줄은 가운데 1개입니다.") + p("위에서 본 모양은 쌓기나무가 놓인 칸을 그리고, 앞에서 본 모양은 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 3개, 1개, 1개, 옆(오른쪽)에서 본 모양은 앞쪽 줄부터 1개, 2개, 3개이므로 그 높이만큼 칸을 그립니다."),
    { answerVisual: views(H2n) });
  const H5 = [[0, 0, 2], [2, 3, 1], [0, 1, 2]];
  const dark5 = new Set(["2,1,0", "2,2,1", "1,1,2"]);
  const H5n = [[0, 0, 2], [2, 2, 1], [0, 0, 1]];
  add(3, 5, 106, "색칠한 쌓기나무 3개를 빼낸 뒤 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽은 쌓기나무 11개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 옆에서 본 모양을 각각 그려 보아라.") + iso(H5, { s: 26, tags: true, max: 230, color: (r, c, z) => (dark5.has(r + "," + c + "," + z) ? "bk" : "n") }) + row3(),
    "위: 뒷줄 오른쪽 1칸, 가운데 줄 3칸, 앞줄 오른쪽 1칸 / 앞: 왼쪽부터 2, 2, 2칸 높이 / 옆: 왼쪽부터 1, 2, 2칸 높이 (그림 참고)",
    p("색칠한 쌓기나무 3개를 빼면 11 − 3 = 8개가 남습니다. 남은 모양을 줄별로 세면 뒷줄은 오른쪽에 2개, 가운데 줄은 왼쪽부터 2개, 2개, 1개, 앞줄은 오른쪽에 1개입니다.") + p("위에서 본 모양은 쌓기나무가 놓인 칸을 그리고, 앞에서 본 모양은 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 2개, 2개, 2개, 옆(오른쪽)에서 본 모양은 앞쪽 줄부터 1개, 2개, 2개이므로 그 높이만큼 칸을 그립니다."),
    { answerVisual: views(H5n) });
  add(3, 8, 106, "위, 앞, 옆에서 본 모양이 될 수 있는 쌓은 모양 찾기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 가능한 모양을 모두 찾아 기호를 써라.") +
    wrapRow([tagged("위", grid([[1, 1, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("앞", grid([[1, 0, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("옆", grid([[0, 1, 0], [0, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24 }))]),
    "가, 다", p("위, 앞, 옆에서 본 모양에 맞게 가, 나, 다의 쌓기나무 개수를 세어 맞는 것을 찾습니다."), { hold: HOLD_FIG });
  add(3, 11, 107, "주사위로 쌓은 입체도형을 A 방향에서 본 모양과 눈의 수 쓰기",
    p("주사위는 마주 보는 면의 눈의 수의 합이 7이다. 주사위 9개를 쌓아 다음과 같은 입체도형을 만들었을 때, A 방향에서 본 모양을 그리고 주사위의 눈의 수를 써넣어라."),
    "원본 그림을 확인한 뒤 정합니다.", p("마주 보는 면의 눈의 수의 합이 7임을 이용합니다."), { hold: HOLD_FIG });
  const H12 = [[6, 3, 2, 2, 1, 1, 1], [4, 3, 2, 2, 1, 0, 0], [3, 2, 2, 1, 0, 0, 0], [2, 1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0, 0]];
  add(3, 12, 107, "40개로 쌓은 계단 모양을 앞, 옆에서 본 모양 그리기",
    p("쌓기나무 40개를 오른쪽 그림과 같이 쌓았다. 이 도형을 앞, 옆에서 본 모양을 그려 보아라.") + iso(H12, { s: 22, tags: "fs", max: 330 }) + wrapRow([blank("앞", 8, 8, 24), blank("옆", 8, 8, 24)]),
    "앞: 왼쪽부터 6, 3, 2, 2, 1, 1, 1칸 높이 / 옆: 왼쪽부터 1, 2, 3, 4, 6칸 높이 (그림 참고)",
    p("앞에서 본 모양은 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 6개, 3개, 2개, 2개, 1개, 1개, 1개입니다.") + p("옆(오른쪽)에서 본 모양은 앞쪽 줄부터 가장 높은 쌓기나무의 개수가 1개, 2개, 3개, 4개, 6개입니다. 앞쪽 줄부터 쌓기나무를 세면 1 + 3 + 8 + 12 + 16 = 40(개)로 맞습니다."),
    { answerVisual: wrapRow([tagged("앞", grid(padLeft(padTop(viewFront(H12), 8), 8), { cols: 8, rowsN: 8, cell: 24, label: "앞에서 본 모양" })), tagged("옆", grid(padLeft(padTop(viewSide(H12), 8), 8), { cols: 8, rowsN: 8, cell: 24, label: "옆에서 본 모양" }))]) });
  add(3, 13, 107, "위에서 본 모양의 수로 페인트를 칠한 면의 넓이 구하기",
    p("한 모서리의 길이가 2 cm인 정육면체 모양의 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 이 모양의 바깥쪽 면에 페인트를 칠했다. 페인트를 칠한 면의 넓이는 모두 몇 cm²인가? (단, 바닥면에 닿는 면도 칠한다.)") +
    wrapRow([tagged("위", grid([[0, 0, 0, 3], [2, 3, 4, 2], [0, 1, 0, 0]], { text: true, cols: 4, rowsN: 3, cell: 30 })), `<div style="font-size:13px;align-self:center">← 옆<br>↑ 앞</div>`]),
    "208 cm²",
    p("위와 아래에서 보이는 면은 각각 6개씩 12개, 앞뒤로 보이는 면은 24개, 왼쪽·오른쪽으로 보이는 면은 16개입니다. 모두 12 + 24 + 16 = 52개이고 한 면의 넓이가 2 × 2 = 4 (cm²)이므로 52 × 4 = 208 (cm²)입니다."),
    { hold: HOLD_FIG });
  const H15 = [[0, 2, 3], [1, 2, 2]];
  const H15max = [[1, 0, 0], [1, 2, 0], [1, 2, 3], [1, 2, 2]];
  add(3, 15, 107, "뒤쪽이 보이지 않을 때 쌓기나무가 가장 많은 경우의 앞, 옆에서 본 모양",
    p("오른쪽 쌓기나무 모양에서 뒤쪽에 쌓은 쌓기나무는 보이지 않는다. 사용된 쌓기나무의 개수가 가장 많을 때, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H15, { s: 28, tags: "fs", max: 230 }) + wrapRow([blank("앞", 4, 4, 26), blank("옆", 4, 4, 26)]),
    "앞: 왼쪽부터 1, 2, 3칸 높이 / 옆: 왼쪽부터 2, 3, 2, 1칸 높이 (그림 참고)",
    p("그림에서 보이지 않는 뒤쪽 칸에는 보이는 모양이 달라지지 않는 범위에서 쌓기나무를 가장 많이 쌓습니다. 왼쪽 줄의 뒤쪽 3칸에 1개씩, 가운데 줄의 뒤쪽 한 칸에 2개를 더 쌓을 수 있습니다. 뒷줄부터 세면 쌓기나무는 모두 1 + 3 + 6 + 5 = 15(개)입니다.") + p("앞에서 본 모양은 왼쪽 줄부터 1개, 2개, 3개, 옆(오른쪽)에서 본 모양은 앞쪽 줄부터 2개, 3개, 2개, 1개입니다."),
    { answerVisual: wrapRow([tagged("앞", grid(padLeft(padTop(viewFront(H15max), 4), 4), { cols: 4, rowsN: 4, cell: 26, label: "앞에서 본 모양" })), tagged("옆", grid(padLeft(padTop(viewSide(H15max), 4), 4), { cols: 4, rowsN: 4, cell: 26, label: "옆에서 본 모양" }))]) });


  // ================= 3단원 17~32번 (PDF 108~109쪽) =================
  // 위층부터 6층 1개, 5층 4개, 4층 7개: 가운데 1개에 세 방향으로 한 개씩 늘어나는 팔(층 사이를 띄워 그림)
  const L17 = [["6층", 0, 5.6], ["5층", 1, 2.8], ["4층", 2, 0]];
  const cubes17 = []; L17.forEach(([, k, z]) => { cubes17.push([0, 0, z]); for (let i = 1; i <= k; i += 1) cubes17.push([i, 0, z], [0, i, z], [0, -i, z]); });
  const fig17 = isoCubes(cubes17, {
    s: 26, max: 300, padR: 70, label: "1층부터 6층까지 쌓은 쌓기나무 중 위 세 층",
    extra: g => {
      const dash = "stroke:#222;stroke-width:1px;stroke-dasharray:3 3";
      let o = "";
      L17.slice(0, 2).forEach(([, k, z], li) => { const zb = L17[li + 1][2] + 1;
        const cells = [[0, 0]]; for (let i = 1; i <= k; i += 1) cells.push([i, 0], [0, i], [0, -i]);
        cells.forEach(([r, c]) => [[r + 1, c], [r + 1, c + 1], [r, c + 1]].forEach(([a, b]) => { const p = g.P(a, b, z), q = g.P(a, b, zb); o += L(p[0], p[1], q[0], q[1], dash); }));
      });
      const d = g.P(1, 1, 0); o += L(d[0], d[1] + 4, d[0], d[1] + 46, "stroke:#222;stroke-width:2.4px;stroke-dasharray:2.4 5;stroke-linecap:round");
      L17.forEach(([t, k, z]) => {
        const q = g.P(0.5, k + 1, z + 0.5), y = q[1], x0 = g.W - 50;
        o += L(x0, y, q[0] + 6, y, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(q[0] + 1)},${f1(y)} ${f1(q[0] + 9)},${f1(y - 3.5)} ${f1(q[0] + 9)},${f1(y + 3.5)}" style="fill:#222"/>` + T(g.W - 26, y + 5, t, "middle", 14);
      });
      return o;
    }
  });
  add(3, 17, 108, "같은 규칙으로 6층까지 쌓은 쌓기나무의 개수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("오른쪽과 같은 규칙으로 1층부터 6층까지 쌓기나무를 쌓았다. 사용한 쌓기나무는 모두 몇 개인가?") + `</div><div style="flex:0 0 46%">${fig17}</div></div>`,
    "51개",
    p("6층은 1개, 5층은 가운데 1개에 세 방향으로 1개씩 붙인 4개, 4층은 세 방향으로 2개씩 붙인 7개입니다. 한 층 내려갈 때마다 세 방향으로 1개씩, 모두 3개씩 늘어납니다.") + p("3층은 10개, 2층은 13개, 1층은 16개입니다.") + p("따라서 사용한 쌓기나무는 1 + 4 + 7 + 10 + 13 + 16 = 51 (개)입니다."));

  const Lsh = n => { const h = []; for (let r = 0; r < 2 * n; r += 1) { h.push([]); for (let c = 0; c < 2 * n; c += 1) h[r].push(r >= n && c >= n ? 0 : n); } return h; };
  add(3, 18, 108, "규칙에 따라 만든 다섯 번째 도형의 쌓기나무 개수 구하기",
    p("어떤 규칙에 따라 아래와 같이 쌓기나무로 도형을 만든다. 다섯 번째 도형을 만드는 데 필요한 쌓기나무는 모두 몇 개인가?") +
    wrapRow([cap("첫 번째", iso(Lsh(1), { s: 18, max: 120 })), cap("두 번째", iso(Lsh(2), { s: 18, max: 190 })), cap("세 번째", iso(Lsh(3), { s: 18, max: 250 })), "<div style=\"align-self:center\">…</div>"]),
    "375개",
    p("첫 번째 도형은 쌓기나무 3개이고, 두 번째 도형은 한 층에 2 × 2 = 4개씩 놓인 3묶음(12개)이 2층이어서 24개, 세 번째 도형은 3 × 3 = 9개씩 3묶음(27개)이 3층이어서 81개입니다.") + p("n번째 도형은 한 모서리가 n개인 정육면체 모양 3묶음이므로 n × n × n × 3 (개)입니다.") + p("다섯 번째 도형은 5 × 5 × 5 × 3 = 375 (개)입니다."));

  // 5층(2x2) 4층(3x3) 3층(4x4): 가운데 맞춰 쌓은 위 세 층이 보인다
  const T19 = [["5층", 2, 2], ["4층", 3, 1], ["3층", 4, 0]];
  const tower19 = (() => { const cu = []; T19.forEach(([, n, z]) => { const o = (4 - n) / 2; for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) cu.push([r + o, c + o, z]); }); return cu; })();
  const tower19Fig = isoCubes(tower19, {
    s: 30, max: 340, padR: 76, label: "5층 돌탑의 위 세 층",
    extra: g => T19.map(([t, n, z]) => {
      const o = (4 - n) / 2, q = g.P(o + n * 0.7, o + n, z + 0.5), y = q[1], x0 = g.W - 52;
      return L(x0, y, q[0] + 6, y, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(q[0] + 1)},${f1(y)} ${f1(q[0] + 9)},${f1(y - 3.5)} ${f1(q[0] + 9)},${f1(y + 3.5)}" style="fill:#222"/>` + T(g.W - 28, y + 5, t, "middle", 14);
    }).join("")
  });
  add(3, 19, 108, "돌탑에서 어느 방향에서도 보이지 않는 돌의 개수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("크기가 같은 정육면체 모양의 돌을 가장 적게 사용하여 오른쪽 그림과 같이 일정한 규칙으로 5층짜리 돌탑을 쌓았다. 어느 방향에서 보아도 보이지 않는 돌은 모두 몇 개인가? (단, 바닥에 닿는 면은 보이지 않는 면으로 생각한다.)") + `</div><div style="flex:0 0 52%">${tower19Fig}</div></div>`,
    "30개",
    p("돌탑은 위에서부터 5층 2 × 2개, 4층 3 × 3개, 3층 4 × 4개, 2층 5 × 5개, 1층 6 × 6개로 한 층씩 가운데 맞춰 쌓았습니다.") + p("어느 방향에서 보아도 보이지 않는 돌은 위층의 돌에 덮이고, 앞·뒤·왼쪽·오른쪽 옆면도 모두 다른 돌에 닿는 안쪽 돌입니다. 각 층에서 가장 바깥 줄의 돌은 옆면이 보이므로, 바깥 줄을 뺀 (한 줄의 개수 − 2) × (한 줄의 개수 − 2)개가 안쪽 돌입니다.") + p("5층은 0개, 4층은 1 × 1 = 1(개), 3층은 2 × 2 = 4(개), 2층은 3 × 3 = 9(개), 1층은 4 × 4 = 16(개)입니다. (바닥에 닿는 면은 보이지 않는 면으로 보므로 1층도 같은 방법으로 셉니다.)") + p("따라서 보이지 않는 돌은 0 + 1 + 4 + 9 + 16 = 30 (개)입니다."));

  const n20 = (a, b, c) => numgrid([[1, a, 0], [3, b, 0], [0, c, 1]], { cols: 3, rowsN: 3, cell: 24, dash: false });
  const p20 = (t, a, b, c, d) => `<div style="text-align:center"><div style="font-weight:700">위</div>${numgrid([[1, a, 0], [3, b, 0], [0, c, d]], { cols: 3, rowsN: 3, cell: 24, dash: false })}<div style="font-size:12px;line-height:1">↑</div><div style="font-size:13px">앞</div><div style="margin-top:2px">${t}</div></div>`;
  add(3, 20, 108, "규칙에 따라 쌓은 열 번째 모양의 쌓기나무 개수 구하기",
    p("쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 다음과 같은 규칙에 따라 쌓기나무를 쌓을 때 10째에 올 모양의 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([p20("첫째", 1, 2, 3, 1), p20("둘째", 2, 4, 4, 1), p20("셋째", 3, 6, 5, 1), "<div style=\"align-self:center\">……</div>"]),
    "47개",
    p("첫째, 둘째, 셋째 모양의 칸에 쓴 수를 비교합니다. 왼쪽 두 칸(1, 3)과 오른쪽 아래 칸(1)은 항상 같고, 가운데 줄의 위 칸은 1, 2, 3, 가운데 칸은 2, 4, 6, 아래 칸은 3, 4, 5로 변합니다.") + p("□째 모양에서 이 세 칸은 □, □ × 2, □ + 2이므로 쌓기나무는 모두 1 + 3 + 1 + □ + □ × 2 + □ + 2 = □ × 4 + 7 (개)입니다. 첫째 11개, 둘째 15개, 셋째 19개와 맞습니다.") + p("10째에는 10 × 4 + 7 = 47 (개)입니다."));

  add(3, 21, 108, "위, 앞, 옆에서 본 모양대로 쌓는 방법의 수 구하기",
    p("쌓기나무를 쌓아 만든 입체도형을 위, 앞, 오른쪽 옆에서 본 모양이 다음 그림과 같다. 이와 같이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지가 있는가?") +
    wrapRow([cap("&lt;위&gt;", `<div style="display:flex;align-items:center;gap:4px">${grid([[0, 1, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 26 })}<div style="font-size:12px">← 옆</div></div><div style="font-size:12px;line-height:1">↑<br>앞</div>`), cap("&lt;앞&gt;", grid([[0, 0, 1], [1, 0, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 26 })), cap("&lt;옆&gt;", grid([[1, 0, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 26 }))]),
    "2가지",
    p("위에서 본 모양의 칸에 쌓은 개수를 정합니다. 옆에서 본 모양에서 앞쪽 줄이 3개, 가운데 줄이 2개, 뒷줄이 1개로 보이고, 앞에서 본 모양에서 왼쪽 줄이 2개, 가운데 줄이 1개, 오른쪽 줄이 3개로 보입니다.") + p("뒷줄(1칸)은 1개입니다. 앞줄의 오른쪽 끝 칸은 3개입니다. 가운데 줄에서 앞에서 본 가운데 줄(1개)에 있는 칸은 모두 1개이므로 가운데 줄의 가운데 칸은 1개이고, 가운데 줄이 2개가 되려면 왼쪽 칸이 2개입니다. 앞줄의 가운데 칸도 1개입니다.") + p("남은 칸은 앞줄의 왼쪽 칸 하나뿐이고, 이 칸은 앞에서 본 모양의 왼쪽 줄이 2개이므로 1개 또는 2개가 가능합니다. 따라서 쌓는 방법은 2가지입니다."));

  const H22 = [[1, 2, 2], [1, 0, 0], [3, 2, 0]];
  add(3, 22, 108, "쌓은 모양에 쌓기나무를 더 쌓아 정육면체로 만들기",
    p("다음은 쌓기나무로 쌓은 모양과 위에서 본 모양이다. 쌓은 모양에 쌓기나무를 더 쌓아서 정육면체 모양을 만들려고 한다. 가장 작은 정육면체 모양을 만들 때 더 필요한 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([iso(H22, { s: 30, tags: "front", max: 250 }), tagged("위", grid([[1, 1, 1], [1, 0, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 28 }))]),
    "16개",
    p("위에서 본 모양에서 쌓기나무가 놓인 칸은 6칸입니다. 그림에서 앞줄 왼쪽 두 칸은 3개, 2개이고 뒷줄 오른쪽 두 칸은 2개씩입니다. 뒷줄 왼쪽 칸과 가운데 줄 왼쪽 칸은 그림에서 가려져 있지만 위에서 본 모양에 있으므로 쌓기나무가 있고, 더 높이 쌓으면 그림에 보이므로 1개씩입니다.") + p("쌓은 쌓기나무는 3 + 2 + 2 + 2 + 1 + 1 = 11(개)입니다. 가장 높은 곳이 3개이고 위에서 본 모양이 3칸 × 3칸이므로 가장 작은 정육면체는 한 모서리에 쌓기나무가 3개인 3 × 3 × 3 = 27(개)입니다.") + p("더 필요한 쌓기나무는 27 − 11 = 16(개)입니다."));

  add(3, 23, 108, "정육면체를 만들 때 더 쌓아야 하는 쌓기나무의 개수 구하기",
    p("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓았다. 가장 적은 개수의 쌓기나무를 더 쌓아 정육면체를 만들려고 할 때 더 쌓아야 하는 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([tagged("위", grid([[1, 1, 1], [1, 1, 1], [0, 1, 0]], { cols: 3, rowsN: 3, cell: 28 })), tagged("앞", grid([[1, 1, 0], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 })), tagged("옆", grid([[0, 0, 1], [0, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 }))]),
    "12개",
    p("위에서 본 모양에서 쌓기나무가 놓인 칸은 7칸이고, 앞에서 본 모양은 왼쪽부터 3, 3, 2층, 옆에서 본 모양은 앞쪽 줄부터 1, 2, 3층입니다. 정육면체를 만들기 위해 더 쌓을 개수가 가장 적으려면 쌓아 놓은 쌓기나무가 가장 많은 경우를 생각합니다.") + p("뒷줄은 3, 3, 2개, 가운데 줄은 모두 2개(옆에서 본 모양의 가운데 줄이 2층), 앞줄은 가운데 칸 1개입니다. 쌓은 쌓기나무는 3 + 3 + 2 + 2 + 2 + 2 + 1 = 15 (개)이고, 만들어야 할 정육면체는 3 × 3 × 3 = 27 (개)입니다.") + p("더 쌓아야 하는 쌓기나무는 27 − 15 = 12 (개)입니다."));

  add(3, 24, 108, "받침대 위에 쌓은 도형의 쌓는 방법의 수 구하기",
    p("쌓기나무를 이용하여 다음과 같은 받침대 위에 어떤 도형을 만든다. 이 도형을 위에서 본 모양, 앞에서 본 모양, 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓는 방법은 모두 몇 가지인가? (단, 받침대에서 7, 8, 9번이 보이는 방향이 앞에서 본 모양이며, 3, 6, 9번이 보이는 방향이 옆에서 본 모양이다.)") +
    wrapRow([cap("(받침대)", grid([[1, 2, 3], [4, 5, 6], [7, 8, 9]], { text: true, cols: 3, rowsN: 3, cell: 24, fill: "#fff", dash: false })), cap("(위에서 본 모양)", grid([[1, 1, 1], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24, fill: "#fff" })), cap("(앞에서 본 모양)", grid([[0, 0, 1], [1, 0, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24, fill: "#fff" })), cap("(옆에서 본 모양)", grid([[0, 1, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24, fill: "#fff" }))]),
    "5가지",
    p("위에서 본 모양이 3 × 3 정사각형이므로 9칸에 모두 쌓기나무가 1개 이상 있습니다. 받침대의 번호를 칸 이름으로 하면 앞에서 본 모양에서 세로줄(1·4·7번, 2·5·8번, 3·6·9번)의 가장 높은 층은 2, 1, 3이고, 옆에서 본 모양에서 가로줄(1·2·3번, 4·5·6번, 7·8·9번)의 가장 높은 층은 1, 3, 2입니다.") + p("가운데 세로줄이 1층이므로 2, 5, 8번은 1개이고, 첫 가로줄이 1층이므로 1, 3번도 1개입니다. 둘째 가로줄의 3층은 6번이어야 하므로 6번은 3개입니다. 4번은 1개나 2개, 7번은 1개나 2개, 9번은 1개나 2개입니다.") + p("첫 세로줄(1·4·7번)에 2층이 있으려면 4번이나 7번이 2개이고, 셋째 가로줄(7·8·9번)에 2층이 있으려면 7번이나 9번이 2개여야 합니다. 7번이 2개이면 4번, 9번은 각각 1개 또는 2개로 4가지, 7번이 1개이면 4번과 9번이 모두 2개로 1가지이므로 모두 5가지입니다."));


  const stair4 = [[0, 0, 0, 1], [0, 0, 1, 1], [0, 1, 1, 1], [1, 1, 1, 1]];
  add(3, 25, 109, "앞, 옆에서 본 모양으로 쌓기나무 개수의 차 구하기",
    p("앞과 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무의 개수의 차는 몇 개인가? (단, 쌓기나무는 면끼리 맞닿게 쌓는다.)") +
    wrapRow([tagged("앞", grid(stair4, { cols: 4, rowsN: 4, cell: 28 })), tagged("옆", grid(stair4, { cols: 4, rowsN: 4, cell: 28 }))]),
    "17개",
    p("앞에서 본 모양은 왼쪽 줄부터 1, 2, 3, 4층이고, 옆에서 본 모양은 앞쪽 줄부터 1, 2, 3, 4층입니다.") + p("가장 많을 때: 각 칸에는 (그 칸이 속한 앞쪽 줄의 층, 세로줄의 층) 중 작은 쪽까지 쌓을 수 있습니다. 뒷줄부터 1+2+3+4, 1+2+3+3, 1+2+2+2, 1+1+1+1 = 10 + 9 + 7 + 4 = 30 (개)입니다.") + p("가장 적을 때: 4층, 3층, 2층, 1층이 보이도록 대각선으로 놓으면 10개이지만 면끼리 맞닿아야 하므로 서로 떨어진 4곳을 잇는 쌓기나무 3개가 더 필요하여 13개입니다.") + p("따라서 개수의 차는 30 − 13 = 17 (개)입니다."));

  add(3, 26, 109, "위, 앞, 옆에서 본 모양으로 쌓기나무 모양의 가짓수 구하기",
    p("위, 앞, 오른쪽 옆에서 본 모양을 보고 쌓기나무를 쌓아 모양을 만들려고 한다. 모두 몇 가지로 만들 수 있는지 구하여라. (단, 돌렸을 때 같은 모양은 한 가지로 생각한다.)") +
    wrapRow([tagged("위", grid([[1, 1, 1], [1, 1, 0], [1, 0, 0]], { cols: 3, rowsN: 3, cell: 28 })), tagged("앞", grid([[0, 1, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 })), tagged("옆(오른쪽)", grid([[0, 1, 0], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 }))]),
    "6가지",
    p("위에서 본 모양의 칸을 뒷줄 왼쪽부터 ①, ②, ③, 가운데 줄 왼쪽부터 ④, ⑤, 앞줄을 ⑥이라 합니다. 앞에서 본 모양은 왼쪽부터 2, 3, 1층, 옆에서 본 모양은 앞쪽 줄부터 2, 3, 2층입니다.") + p("⑥은 앞쪽 줄의 2층이므로 2개, ③은 앞에서 본 오른쪽 줄이 1층이므로 1개입니다. 가운데 줄이 3층인데 ④는 앞에서 본 왼쪽 줄이 2층이어서 2개 이하이므로 ⑤가 3개입니다. ④는 1개 또는 2개(2가지)입니다.") + p("뒷줄은 2층이 있어야 하는데 ①, ②는 2개 이하이므로 (①, ②)가 (2, 1), (1, 2), (2, 2)인 3가지입니다. 따라서 모두 2 × 3 = 6 (가지)입니다."));

  add(3, 27, 109, "같은 모양을 만들기 위해 필요한 쌓기나무의 최소와 최대 개수의 합 구하기",
    p("쌓기나무로 위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓으려고 한다. 이와 같은 모양을 만들기 위해 필요한 쌓기나무의 최소 개수와 최대 개수의 합을 구하여라.") +
    wrapRow([tagged("위", grid([[0, 0, 1, 1], [1, 1, 1, 1], [0, 1, 0, 1]], { cols: 4, rowsN: 3, cell: 26 })), tagged("앞", grid([[0, 0, 1, 0], [0, 0, 1, 1], [0, 1, 1, 1], [1, 1, 1, 1]], { cols: 4, rowsN: 4, cell: 26 })), tagged("옆", grid([[0, 1, 0], [1, 1, 1], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 4, cell: 26 }))]),
    "37개",
    p("위에서 본 모양의 칸을 뒷줄 ㄱ, ㄴ, 가운데 줄 왼쪽부터 ㄷ, ㄹ, ㅁ, ㅂ, 앞줄 ㅅ, ㅇ이라 합니다. 앞에서 본 모양은 왼쪽부터 1, 2, 4, 3층, 옆에서 본 모양은 앞쪽 줄부터 3, 4, 3층입니다.") + p("ㄷ은 1개, 가운데 줄이 4층이고 ㅁ만 4층까지 쌓을 수 있으므로 ㅁ은 4개, 앞줄이 3층이고 ㅅ은 2개 이하이므로 ㅇ은 3개입니다. ㄱ, ㄴ 중 한 칸은 3개(뒷줄 3층), ㄹ, ㅅ 중 한 칸은 2개(앞에서 본 둘째 줄 2층)여야 합니다.") + p("가장 적을 때는 1 + 4 + 3 + (3 + 1) + 1 + (2 + 1) = 16 (개), 가장 많을 때는 1 + 4 + 3 + (3 + 3) + 3 + (2 + 2) = 21 (개)입니다. 따라서 합은 16 + 21 = 37 (개)입니다."));

  add(3, 28, 109, "위에서 본 모양대로 가장 높은 층이 4층인 모양의 방법의 수 구하기",
    p("쌓기나무 10개를 쌓아서 가장 높은 층이 4층인 모양을 만들려고 한다. 위에서 본 모양이 오른쪽 그림과 같이 되도록 쌓는 모든 방법의 수를 구하여라.") + tagged("위", grid([[1, 0, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 30 })),
    "30가지",
    p("위에서 본 모양은 6칸이므로 칸마다 1개씩 쌓으면 6개이고, 나머지 10 − 6 = 4개를 더 쌓습니다.") + p("가장 높은 층이 4층이므로 한 칸에 3개를 더 쌓아 4개로 만들고, 남은 1개를 다른 한 칸에 더 쌓아 2개로 만듭니다. 4개가 되는 칸을 고르는 방법은 6가지, 2개가 되는 칸을 나머지 5칸에서 고르는 방법은 5가지입니다.") + p("따라서 쌓는 방법은 모두 6 × 5 = 30 (가지)입니다."));

  add(3, 29, 109, "조건을 모두 만족하는 쌓기나무 모양의 가짓수 구하기",
    p("쌓기나무 7개를 사용하여 &lt;조건&gt;을 모두 만족하는 모양을 만들려고 한다. 만들 수 있는 모양은 모두 몇 가지인지 구하여라. (단, 돌렸을 때 같은 모양은 한 가지로 생각한다.)") +
    `<div style="border:1.2px solid #444;border-radius:6px;padding:6px 12px;margin:8px auto;max-width:420px"><div style="font-weight:700">&lt;조건&gt;</div><div>• 쌓기나무로 쌓은 모양은 3층입니다.</div><div>• 각 층의 쌓기나무의 개수는 모두 다릅니다.</div><div style="display:flex;align-items:center;gap:6px">• 위에서 본 모양은 ${grid([[1, 1, 1, 1]], { cols: 4, rowsN: 1, cell: 22, dash: false })} 입니다.</div></div>`,
    "6가지",
    p("위에서 본 모양이 가로로 4칸이므로 1층은 4개입니다. 층마다 개수가 모두 다르고 전체가 7개이므로 2층은 2개, 3층은 1개입니다(4 + 2 + 1 = 7).") + p("4칸 중 2층이 놓이는 2칸을 고르는 방법은 6가지이고, 그 두 칸 중 3층이 놓이는 칸을 고르는 방법은 2가지이므로 12가지입니다. 이 모양은 한 줄이므로 180° 돌려서 같아지는 것이 짝을 이루어 12 ÷ 2 = 6 (가지)입니다."));

  add(3, 30, 109, "위, 앞, 옆에서 본 모양이 모두 같을 때 쌓기나무 개수의 차 구하기",
    p("위, 앞, 옆(오른쪽)에서 본 모양이 모두 오른쪽 그림과 같이 되도록 쌓기나무를 쌓았다. 쌓은 쌓기나무의 개수가 최대일 때와 최소일 때의 개수의 차는 몇 개인가?") + grid([[1, 1, 1], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 34, label: "위, 앞, 옆에서 본 모양" }),
    "12개",
    p("세 방향에서 본 모양이 모두 3 × 3 정사각형이므로 위에서 보면 9칸에 모두 쌓여 있고, 앞과 옆에서 보면 줄마다 가장 높은 층이 3층입니다.") + p("가장 많을 때는 9칸에 모두 3개씩 쌓아 27개입니다.") + p("가장 적을 때는 3층이 되는 칸을 3개(가로줄과 세로줄이 겹치지 않게)만 두고 나머지 6칸은 1개씩 쌓아 3 × 3 + 6 = 15 (개)입니다. 따라서 차는 27 − 15 = 12 (개)입니다."));

  add(3, 31, 109, "층별로 나타낸 모양에 쌓기나무를 더 쌓아 정육면체 만들기",
    p("쌓기나무를 더 쌓아 정육면체 모양을 만들려고 한다. 층별로 나타낸 모양을 보고 쌓기나무를 적어도 몇 개 더 쌓아야 하는지 구해 보아라.") +
    wrapRow([layer(1, [[1, 1, 1], [1, 0, 0]]), layer(2, [[1, 1, 0], [1, 0, 0]]), layer(3, [[1, 0, 0], [0, 0, 0]])]),
    "19개",
    p("1층은 4개, 2층은 3개, 3층은 1개이므로 지금 쌓인 쌓기나무는 4 + 3 + 1 = 8 (개)입니다.") + p("3층까지 쌓인 모양을 모두 담는 가장 작은 정육면체는 한 모서리가 3개인 정육면체이므로 3 × 3 × 3 = 27 (개)가 필요합니다.") + p("더 쌓아야 하는 쌓기나무는 27 − 8 = 19 (개)입니다."));

  add(3, 32, 109, "앞에서 볼 때 보이지 않는 쌓기나무의 개수 구하기",
    p("쌓기나무 13개로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이다. 쌓은 모양을 앞에서 볼 때, 보이지 않는 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([tagged("위", grid([[0, 1, 0, 0], [1, 1, 0, 0], [1, 1, 1, 1], [0, 0, 0, 1]], { cols: 4, rowsN: 4, cell: 24 })), tagged("앞", grid([[0, 0, 0, 0], [0, 0, 1, 0], [1, 1, 1, 1], [1, 1, 1, 1]], { cols: 4, rowsN: 4, cell: 24 })), tagged("옆", grid([[0, 0, 0, 0], [0, 1, 0, 0], [1, 1, 0, 0], [1, 1, 1, 1]], { cols: 4, rowsN: 4, cell: 24 }))]),
    "4개",
    p("옆에서 본 모양은 앞쪽 줄부터 2, 3, 1, 1층입니다. 위에서 본 모양의 뒤 두 줄의 칸은 모두 1층이므로 1개씩(3칸 3개)이고, 앞줄의 칸은 2개입니다.") + p("앞에서 본 모양은 왼쪽부터 2, 2, 3, 2층이므로 셋째 줄의 왼쪽 두 칸은 2개씩, 셋째 칸은 3개입니다. 지금까지 3 + 2 + 2 + 3 + 2 = 12 (개)이므로 남은 셋째 줄의 오른쪽 끝 칸은 13 − 12 = 1 (개)입니다.") + p("앞에서 보이는 쌓기나무는 줄마다 가장 높은 층만큼이므로 2 + 2 + 3 + 2 = 9 (개)이고, 보이지 않는 쌓기나무는 13 − 9 = 4 (개)입니다."));


  // ================= 3단원 33~48번 (PDF 110~111쪽) =================
  const EMPTY6 = () => tbl([0, 1, 2, 3, 4, 5], ["", "", "", "", "", ""]);
  const fill6 = a => tbl([0, 1, 2, 3, 4, 5], a);
  const tableAns = a => `색칠된 면의 수가 0, 1, 2, 3, 4, 5개인 쌓기나무: ${a.join(", ")}개`;
  const faceNote = "쌓기나무마다 칠해진 면은 (위쪽 면이 드러나면 1) + (바닥에 닿으면 1) + (이웃한 네 칸 중 그 층에 쌓기나무가 없는 쪽의 수)입니다. 이를 쌓기나무마다 세어 표로 정리합니다.";
  add(3, 33, 110, "13개를 쌓아 색칠한 뒤 색칠된 면의 수가 같은 쌓기나무의 개수 세기",
    p("오른쪽 그림과 같이 쌓기나무 13개를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.") + EMPTY6(),
    tableAns([0, 0, 4, 5, 3, 1]), p("원본 그림의 쌓은 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });

  const H34 = [[0, 2, 4, 3], [0, 2, 3, 0], [1, 1, 2, 0], [0, 1, 0, 0]];
  add(3, 34, 110, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H34, { text: true, cols: 4, rowsN: 4, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H34, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 2 + 4 + 3 + 2 + 3 + 1 + 1 + 2 + 1 = 19개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H34, true).slice(0, 6)) + p("합이 0 + 2 + 5 + 5 + 4 + 3 = 19 (개)로 쌓기나무의 수와 같습니다."));

  add(3, 35, 110, "95개를 쌓은 모양에서 어느 한 면도 보이지 않는 쌓기나무 세기",
    p("쌓기나무 95개를 오른쪽 그림과 같이 쌓아 놓았다. 어느 한 면도 보이지 않는 쌓기나무는 모두 몇 개 인지 구하여라. (단, 바닥에 닿는 면도 칠한다.)"),
    "13개", p("원본 그림의 쌓은 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });

  const H36 = [[3, 3, 1], [2, 2, 0], [2, 0, 0]];
  add(3, 36, 110, "바깥쪽 면에 페인트를 칠했을 때 두 면이 색칠된 쌓기나무 세기",
    p("오른쪽 그림은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 쌓은 모양의 바깥쪽 면에 페인트를 칠했을 때 두 면이 색칠된 쌓기나무는 모두 몇 개인지 구하여라. (단, 바닥에 닿는 면도 칠한다.)") + tagged("위", grid(H36, { text: true, cols: 3, rowsN: 3, cell: 30, label: "위에서 본 모양에 쓴 수" })),
    "5개",
    p(faceNote) + p("쌓은 쌓기나무는 3 + 3 + 1 + 2 + 2 + 2 = 13개입니다. 한 면도 빠짐없이 세면 색칠된 면의 수가 2, 3, 4, 5개인 쌓기나무가 각각 5개, 3개, 4개, 1개입니다.") + p("따라서 두 면이 색칠된 쌓기나무는 5개입니다."));

  add(3, 37, 110, "34개로 만든 입체도형에서 색칠된 면의 수가 같은 쌓기나무 세기",
    p("쌓기나무 34개를 접착제로 붙여 오른쪽 그림과 같은 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + EMPTY6(),
    tableAns([1, 9, 12, 9, 3, 0]), p("원본 그림의 쌓은 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });

  const H38 = [[4, 3, 1, 0], [3, 2, 2, 1], [0, 1, 2, 1], [0, 0, 0, 1]];
  add(3, 38, 110, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H38, { text: true, cols: 4, rowsN: 4, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H38, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 4 + 3 + 1 + 3 + 2 + 2 + 1 + 1 + 2 + 1 + 1 = 21개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H38, true).slice(0, 6)) + p("합이 0 + 2 + 7 + 4 + 6 + 2 = 21 (개)로 쌓기나무의 수와 같습니다."));

  const PYR39 = [];
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 3; c += 1) PYR39.push([r, c, 0]);
  [0.5, 1.5].forEach(r => [0.5, 1.5].forEach(c => PYR39.push([r, c, 1])));
  PYR39.push([1, 1, 2]);
  add(3, 39, 110, "10층 모양에서 한 면도 칠해지지 않은 쌓기나무 세기",
    p("오른쪽 그림과 같은 방법으로 판 위에 정육면체 모양의 쌓기나무를 10층까지 쌓은 후 판에 닿는 부분을 제외한 모든 겉면에 파란색 페인트를 칠하였다. 한 면도 파란색 페인트가 칠해지지 않은 쌓기나무는 몇 개인가?") + isoCubes(PYR39, { s: 26, board: [-0.6, -0.6, 3.6, 3.6], max: 230 }),
    "204개",
    p("위에서부터 k층(k = 1, 2, …, 10)은 한 모서리가 k개인 정사각형 모양으로 k × k개입니다. 한 면도 칠해지지 않으려면 그 층의 가장자리에 있지 않아야 하므로 가장자리를 뺀 (k − 2) × (k − 2)개입니다.") + p("1층과 2층(위에서부터 1, 2층)은 0개이고, 3층부터 10층까지는 1 × 1, 2 × 2, 3 × 3, …, 8 × 8개입니다.") + p("모두 1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 = 204 (개)입니다."));

  const tri = n => { const rows = []; for (let r = 0; r < n; r += 1) { rows.push([]); for (let c = 0; c < n; c += 1) rows[r].push(c >= r ? 2 * (c - r + 1) : 0); } return rows; };
  const g40 = n => grid(tri(n), { text: true, cols: n, rowsN: n, cell: 22, fill: "#fff", dash: false });
  add(3, 40, 110, "여섯 번째 모양에서 한 면도 색칠되지 않는 쌓기나무 세기",
    p("다음 그림에서 □ 안의 수는 그 자리에 쌓아 올린 쌓기나무의 개수이다. 규칙에 따라 쌓을 때 여섯 번째에 올 모양의 쌓기나무의 바닥면을 포함한 모든 면에 색을 칠하였다. 한 면도 색칠되지 않는 쌓기나무는 모두 몇 개인가? (단, 다음의 그림은 쌓기나무를 위에서 본 모양이다.)") +
    wrapRow([cap("첫 번째", g40(1)), cap("두 번째", g40(2)), cap("세 번째", g40(3)), cap("네 번째", g40(4))]),
    "14개",
    p("여섯 번째 모양은 첫째 줄이 2, 4, 6, 8, 10, 12개, 둘째 줄이 2, 4, 6, 8, 10개, 셋째 줄이 2, 4, 6, 8개, 넷째 줄이 2, 4, 6개, 다섯째 줄이 2, 4개, 여섯째 줄이 2개입니다(줄마다 한 칸씩 오른쪽으로 밀려 있습니다).") + p("한 면도 칠해지지 않으려면 맨 아래층(바닥)이 아니고, 맨 위층이 아니고, 앞뒤·좌우의 쌓기나무가 모두 있어야 합니다. 첫째 줄, 줄마다 가장 왼쪽 칸(2개), 줄마다 가장 오른쪽 칸은 옆이 비어 있으므로 제외합니다.") + p("이웃한 네 칸이 모두 그 층 이상으로 쌓여 있는 칸만 세어 봅니다. 둘째 줄의 6, 8, 10개 쌓인 칸에서 1개, 3개, 5개, 셋째 줄의 6, 8개 쌓인 칸에서 1개, 3개, 넷째 줄의 6개 쌓인 칸에서 1개가 해당합니다.") + p("따라서 한 면도 칠해지지 않는 쌓기나무는 (1 + 3 + 5) + (1 + 3) + 1 = 14 (개)입니다."));


  const H41 = [[0, 0, 2, 2], [4, 3, 2, 1], [3, 2, 1, 0]];
  add(3, 41, 111, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H41, { text: true, cols: 4, rowsN: 3, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H41, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 2 + 2 + 4 + 3 + 2 + 1 + 3 + 2 + 1 = 20개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H41, true).slice(0, 6)) + p("합이 0 + 2 + 5 + 7 + 5 + 1 = 20 (개)로 쌓기나무의 수와 같습니다."));

  add(3, 42, 111, "216개의 정육면체를 만들기 위해 정육면체를 자르는 횟수 구하기",
    p("오른쪽 그림과 같이 정육면체의 바닥면을 포함한 모든 겉면에 색이 칠해져 있다. 이 정육면체의 가로, 세로, 높이를 각각 같은 횟수로 잘라 작은 정육면체를 만들 때, 한 면도 색이 칠해지지 않은 정육면체를 216개 만들려면 정육면체를 몇 번 잘라야 하는가?") + iso([[1]], { s: 60, max: 150, label: "정육면체" }),
    "21번",
    p("한 방향으로 □조각으로 나누면 작은 정육면체는 □ × □ × □개이고, 한 면도 색이 칠해지지 않은 것은 겉에서 한 겹씩 뺀 (□ − 2) × (□ − 2) × (□ − 2)개입니다.") + p("(□ − 2)³ = 216 = 6 × 6 × 6이므로 □ − 2 = 6, □ = 8입니다. 한 방향을 8조각으로 나누려면 7번 잘라야 합니다.") + p("가로, 세로, 높이 세 방향으로 각각 7번씩 잘라야 하므로 7 × 3 = 21 (번)입니다."));

  add(3, 43, 111, "검은색 면이 나타나는 최대 넓이 구하기",
    p("한 모서리의 길이가 1 cm인 작은 정육면체가 64개 있다. 이 중 12개는 모든 면에, 30개는 한 면에 검은색 페인트를 칠하고, 나머지 정육면체에는 페인트를 칠하지 않았다. 이 정육면체들을 쌓아 올려 커다란 정육면체를 만들 때 바닥면을 포함한 겉면에 나타난 검은색 면의 최대 넓이를 구하여라."),
    "62 cm²",
    p("64개로 만든 커다란 정육면체는 한 모서리에 4개씩입니다. 꼭짓점에 놓인 쌓기나무는 3개의 면, 모서리에 놓인 것은 2개의 면, 면의 가운데에 놓인 것은 1개의 면이 겉으로 나옵니다(각각 8개, 24개, 24개).") + p("모든 면에 칠한 12개를 가장 많이 나오게 하려면 꼭짓점 8곳에 놓아 3 × 8 = 24개의 면, 나머지 4개는 모서리에 놓아 2 × 4 = 8개의 면이 나옵니다. 한 면에만 칠한 30개는 겉에 놓고 칠한 면을 밖으로 향하게 하면 1개씩 30개의 면이 나옵니다.") + p("검은색 면은 모두 24 + 8 + 30 = 62 (개)이고, 한 면의 넓이가 1 cm²이므로 최대 넓이는 62 cm²입니다."));

  const H44 = [[4, 3, 2, 1], [3, 2, 1, 0], [2, 1, 0, 0], [1, 0, 0, 0]];
  add(3, 44, 111, "20층까지 쌓은 후 칠한 페인트의 양 구하기",
    p("오른쪽 그림과 같은 방법으로 쌓기나무를 20층까지 쌓은 후 모든 겉면에 페인트를 칠하였다. 쌓기나무의 한 면을 칠하는 데 3 mL의 페인트가 사용된다면 페인트는 모두 몇 L 필요한가? (단, 바닥에 닿은 면은 칠하지 않는다.)") + iso(H44, { s: 22, max: 220 }),
    "3.15 L",
    p("위에서 본 모양은 1층에서 20층까지 줄마다 20개, 19개, …, 1개가 놓이므로 1 + 2 + … + 20 = 210 (칸)입니다. 위에서 보이는 면은 210개입니다.") + p("앞, 뒤, 왼쪽, 오른쪽에서 본 모양도 모두 이와 같은 계단 모양이어서 보이는 면이 각각 210개입니다. 겉면은 모두 210 × 5 = 1050 (개)입니다.") + p("페인트는 1050 × 3 = 3150 (mL) = 3.15 (L)가 필요합니다."));

  const H45 = [[4, 0, 0, 0], [3, 3, 2, 1], [1, 2, 2, 1], [0, 1, 0, 1]];
  add(3, 45, 111, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H45, { text: true, cols: 4, rowsN: 4, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H45, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 4 + 3 + 3 + 2 + 1 + 1 + 2 + 2 + 1 + 1 + 1 = 21개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H45, true).slice(0, 6)) + p("합이 0 + 2 + 5 + 7 + 4 + 3 = 21 (개)로 쌓기나무의 수와 같습니다."));

  add(3, 46, 111, "붉게 칠해진 면의 수에 따라 쌓은 쌓기나무의 개수 구하기",
    p("한 모서리의 길이가 1 cm인 쌓기나무를 여러 개 쌓아서 큰 정육면체를 만든 후 큰 정육면체의 6개의 면에 붉은색 페인트를 칠하였다. 한 면이 붉게 칠해진 쌓기나무의 개수가 두 면이 붉게 칠해진 쌓기나무의 개수의 3배였다면 쌓기나무를 몇 개 쌓은 것인가?"),
    "512개",
    p("큰 정육면체의 한 모서리에 쌓기나무를 □개 쌓았다고 합니다. 한 면만 칠해진 것은 각 면의 가운데 (□ − 2) × (□ − 2)개씩 6면이므로 6 × (□ − 2) × (□ − 2)개이고, 두 면이 칠해진 것은 12개의 모서리마다 양 끝을 뺀 (□ − 2)개씩이므로 12 × (□ − 2)개입니다.") + p("6 × (□ − 2) × (□ − 2) = 3 × 12 × (□ − 2)에서 (□ − 2) = 6, 곧 □ = 8입니다.") + p("쌓은 쌓기나무는 8 × 8 × 8 = 512 (개)입니다."));

  // 뒤에서부터 3333 / 3222 / 3311 / 3221 (37개)
  const H47 = [[3, 3, 3, 3], [3, 2, 2, 2], [3, 3, 1, 1], [3, 2, 2, 1]];
  // 원본처럼 앞면이 정면으로 보이고 뒤쪽이 오른쪽 위로 비스듬히 보이는 그림
  const oblique47 = (() => {
    const s = 34, kx = s * 0.37, ky = s * 0.62, R = H47.length;
    const P = (r, c, z) => [c * s + (R - r) * kx, -z * s - (R - r) * ky];
    const cu = heightsToCubes(H47).sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    cu.forEach(([r, c, z]) => [[r, c, z], [r + 1, c + 1, z + 1], [r, c + 1, z + 1], [r + 1, c, z]].forEach(q => { const p = P(...q); minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); }));
    const pad = 6, sh = q => { const p = P(...q); return [p[0] - minX + pad, p[1] - minY + pad]; };
    const st = "stroke:#111;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    cu.forEach(([r, c, z]) => {
      b += poly([sh([r + 1, c, z]), sh([r + 1, c + 1, z]), sh([r + 1, c + 1, z + 1]), sh([r + 1, c, z + 1])], "fill:#6a6a6a;" + st);
      b += poly([sh([r + 1, c + 1, z]), sh([r, c + 1, z]), sh([r, c + 1, z + 1]), sh([r + 1, c + 1, z + 1])], "fill:#4a4a4a;" + st);
      b += poly([sh([r + 1, c, z + 1]), sh([r + 1, c + 1, z + 1]), sh([r, c + 1, z + 1]), sh([r, c, z + 1])], "fill:#858585;" + st);
    });
    const W = maxX - minX + pad * 2, Hh = maxY - minY + pad * 2;
    return svg(W, Hh, "검정색 쌓기나무 37개로 만든 모양", b, 230);
  })();
  add(3, 47, 111, "검정색 쌓기나무를 둘러싸는 흰색 쌓기나무의 최소 개수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("오른쪽 그림과 같이 정육면체 모양의 검정색 쌓기나무 37개로 만들어진 모양이 있다. 검정색 쌓기나무가 보이지 않도록 같은 크기의 흰색 쌓기나무로 이 모양을 둘러싸려고 할 때, 필요한 흰색 쌓기나무는 최소 몇 개인가? (단, 바닥은 보이지 않는다.)") + `</div><div style="flex:0 0 40%">${oblique47}</div></div>`,
    "56개",
    p("위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 3, 3, 3, 3 / 3, 2, 2, 2 / 3, 3, 1, 1 / 3, 2, 2, 1이고 모두 37개입니다.") + p("검정색 쌓기나무의 앞·뒤·왼쪽·오른쪽 면과 윗면에 닿는 빈 칸마다 흰색 쌓기나무를 하나씩 놓으면 검정색이 보이지 않습니다. 층별로 세어 봅니다.") + p("1층: 모양의 바깥 둘레 16개") + p("2층: 2층까지 쌓은 칸의 바깥 둘레 13개와, 1개만 쌓은 칸 3곳의 위 3개를 더해 16개") + p("3층: 3층까지 쌓은 칸의 바깥 둘레 10개와, 2개 이하로 쌓은 칸 중 3층 쌓기나무 옆이나 2층 쌓기나무 위에 있는 6개를 더해 16개") + p("4층: 3개를 쌓은 칸 8곳의 위 8개") + p("따라서 필요한 흰색 쌓기나무는 최소 16 + 16 + 16 + 8 = 56 (개)입니다."));

  const cross = n => { const out = [[0, 0, 0]]; for (let k = 1; k < n; k += 1) [[k, 0, 0], [-k, 0, 0], [0, k, 0], [0, -k, 0], [0, 0, k], [0, 0, -k]].forEach(q => out.push(q)); return out; };
  add(3, 48, 111, "규칙적으로 쌓기나무를 붙인 입체도형에서 물감이 칠해지는 면의 수 구하기",
    p("다음과 같이 규칙적으로 쌓기나무를 붙이고 있다. 10단계까지 쌓기나무를 붙여서 입체도형을 빨간색 물감통에 넣었을 때, 빨간색 물감이 칠해지는 면은 모두 몇 개인가?") +
    wrapRow([cap("1단계", isoCubes(cross(1), { s: 14, max: 70 })), cap("2단계", isoCubes(cross(2), { s: 14, max: 120 })), cap("3단계", isoCubes(cross(3), { s: 14, max: 160 })), cap("4단계", isoCubes(cross(4), { s: 14, max: 200 })), "<div style=\"align-self:center\">…</div>"]),
    "222개",
    p("1단계는 쌓기나무 1개이고, 2단계는 가운데 쌓기나무에 위, 아래, 앞, 뒤, 왼쪽, 오른쪽으로 1개씩 6개가 붙고, 단계가 하나 올라갈 때마다 여섯 방향의 팔이 1개씩 길어져 6개씩 늘어납니다(1, 7, 13, …).") + p("2단계 이상에서는 가운데 쌓기나무의 면이 모두 가려지고, 여섯 개의 팔은 한 방향으로 (단계 − 1)개씩 일렬로 이어져 있습니다. 팔 하나는 옆면이 4 × (단계 − 1)개, 끝면이 1개 보이므로 4 × (단계 − 1) + 1개의 면이 물감에 닿습니다.") + p("10단계에서 팔 하나는 4 × 9 + 1 = 37 (개)이고, 팔이 6개이므로 37 × 6 = 222 (개)입니다."));


  // ================= 3단원 49~64번 (PDF 112~113쪽) =================
  add(3, 49, 112, "쌓기나무 3개를 붙인 모양에 1개를 더 붙여 만들 수 있는 모양의 수",
    p("오른쪽 모양은 쌓기나무에 접착제를 붙여서 만든 모양이다. 여기에 쌓기나무 1개를 붙여서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 뒤집거나 돌렸을 때 같은 모양은 한 가지로 센다.)") + iso([[1, 1, 1]], { s: 30, max: 170 }),
    "3가지",
    p("가로로 3개가 이어진 모양에 쌓기나무 1개를 더 붙이는 방법은 다음과 같습니다.") + p("① 일렬로 이어 붙이면 4개가 한 줄인 모양, ② 양 끝 쌓기나무의 옆이나 위에 붙이면 ㄱ자 모양(어느 쪽에 붙여도 돌리거나 뒤집으면 같습니다), ③ 가운데 쌓기나무의 옆이나 위에 붙이면 T자 모양(어느 쪽에 붙여도 돌리면 같습니다)입니다.") + p("따라서 서로 다른 모양은 3가지입니다."));

  const holdShape = (n, name, text, ans) => add(3, n, n < 57 ? 112 : 113, name, p(text), ans, p("원본 그림의 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });
  holdShape(50, "쌓기나무 1개를 더 붙여 만들 수 있는 서로 다른 모양의 수", "오른쪽 모양은 쌓기나무에 접착제를 붙여서 만든 모양이다. 여기에 쌓기나무 1개를 더 붙여서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 뒤집거나 돌렸을 때 같은 모양은 한 가지로 센다.)", "원본 그림을 확인한 뒤 정합니다.");
  holdShape(51, "쌓기나무 1개를 더 쌓아 만들 수 있는 서로 다른 모양의 수", "오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "13가지");
  holdShape(52, "직육면체를 두 방향에서 본 모양으로 정면에서 본 모양 그리기", "정육면체 모양의 36개의 투명한 유리 상자로 다음과 같이 직육면체를 만들었다. 이 중에서 몇 개의 유리 상자를 빼내고 같은 크기의 어두운 색 상자로 바꾸어 넣었다. 직육면체를 두 방향에서 보았을 때의 모양이 다음과 같을 때, 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.", "원본 그림을 확인한 뒤 정합니다.");
  holdShape(53, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수", "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "11가지");
  holdShape(54, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수", "쌓기나무 6개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "16가지");
  holdShape(55, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수", "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "13가지");
  // 뒤에서부터 3223 / 2112 / 0110 (18개), 원본처럼 낮은 눈높이에서 본 그림
  const H56 = [[3, 2, 2, 3], [2, 1, 1, 2], [0, 1, 1, 0]];
  const col56 = { "0,0,2": "dk", "1,0,1": "dk", "2,2,0": "dk", "1,2,0": "dk", "1,3,0": "dk", "0,3,2": "dk", "0,1,1": "lt" };
  add(3, 56, 112, "블록 18개를 고정할 양면테이프의 장수 구하기",
    p("은찬이는 크기가 같은 정육면체 모양의 블록 18개로 다음과 같은 모양을 만들었다. 모양을 고정시키기 위해 블록의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?") +
    `<div style="text-align:center">${iso(H56, { s: 40, wk: 0.62, hk: 0.2, zk: 0.95, max: 230, color: (r, c, z) => col56[r + "," + c + "," + z] || "gy", label: "블록 18개로 만든 모양" })}</div>`,
    "26장",
    p("위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 3, 2, 2, 3 / 2, 1, 1, 2 / 0, 1, 1, 0입니다.") + p("위아래로 맞닿는 곳: 바닥에 놓인 칸은 10곳이므로 그 위에 올린 블록 18 − 10 = 8 (개)마다 한 곳씩, 8곳입니다.") + p("옆으로 맞닿는 곳: 1층은 뒷줄 3곳, 가운데 줄 3곳, 앞줄 1곳, 뒷줄과 가운데 줄 사이 4곳, 가운데 줄과 앞줄 사이 2곳으로 13곳입니다. 2층은 뒷줄 3곳, 뒷줄과 가운데 줄 사이 2곳으로 5곳이고, 3층은 두 블록이 떨어져 있어 0곳입니다.") + p("따라서 양면테이프는 8 + 13 + 5 = 26 (장) 필요합니다."));
  holdShape(57, "세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 수", "다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?", "8개");
  holdShape(58, "세 점을 지나는 평면으로 잘랐을 때 잘린 면이 있는 쌓기나무의 수", "크기가 같은 정육면체 모양의 쌓기나무를 쌓아 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘린 면이 있는 쌓기나무는 모두 몇 개인가?", "26개");
  // 59: 앞면(왼쪽 아래 면)·오른쪽 옆면·윗면의 색칠한 면 10개. 좌표 (r: 뒤 0 → 앞 3, c: 왼쪽 0 → 오른쪽 3, z: 아래 0 → 위 3)
  const dark59 = new Set(["1,1,3", "0,2,3", "2,2,3", "3,0,2", "3,2,1", "3,1,0", "2,3,2", "2,3,1", "1,3,1", "1,3,0"]);
  const cube59 = []; for (let r = 0; r < 4; r += 1) for (let c = 0; c < 4; c += 1) for (let z = 0; z < 4; z += 1) cube59.push([r, c, z]);
  add(3, 59, 112, "색칠된 면에서 구멍을 뚫을 때 구멍이 뚫린 쌓기나무의 수",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("쌓기나무 64개를 사용하여 오른쪽과 같이 정육면체 모양을 만들었다. 색칠된 10개의 면에서 반대쪽 면 끝까지 구멍을 뚫는다면 구멍이 뚫린 쌓기나무는 모두 몇 개인가?") + `</div><div style="flex:0 0 40%">${isoCubes(cube59, { s: 24, max: 220, color: (r, c, z) => (dark59.has(r + "," + c + "," + z) ? "bk" : "n"), label: "쌓기나무 64개로 만든 정육면체와 색칠된 면 10개" })}</div></div>`,
    "31개",
    p("윗면의 구멍 3개는 위에서 아래로 쌓기나무 4개씩, 앞면의 구멍 3개는 앞에서 뒤로 4개씩, 오른쪽 옆면의 구멍 4개는 오른쪽에서 왼쪽으로 4개씩 뚫습니다. 두 구멍이 함께 지나가는 쌓기나무는 한 번만 셉니다.") + p("층마다 위에서 본 모양으로 구멍이 뚫린 칸을 세면 맨 위층 3개, 셋째 층 9개, 둘째 층 10개, 맨 아래층 9개입니다.") + p("따라서 구멍이 뚫린 쌓기나무는 3 + 9 + 10 + 9 = 31 (개)입니다."));
  // 60: 면마다 조각 번호가 적힌 쌓기나무 그림. 조각은 [r, c, z] (r: 뒤 → 앞, c: 왼쪽 → 오른쪽, z: 아래 → 위)
  const numCubes = (cubes, opt) => {
    opt = opt || {};
    const s = opt.s || 28, w = s * 0.866, hs = s * 0.5;
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * s];
    const list = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    list.forEach(([r, c, z]) => [[r, c, z + 1], [r + 1, c, z], [r, c + 1, z], [r + 1, c + 1, z]].forEach(q => { const p = P(...q); minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); }));
    const pad = 4, sh = q => { const p = P(...q); return [p[0] - minX + pad, p[1] - minY + pad]; };
    const st = "stroke:#555;stroke-width:0.9px;stroke-dasharray:2 1.6;stroke-linejoin:round;";
    const mid = pts => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
    const fz = s * 0.46;
    let b = "";
    list.forEach(([r, c, z, t]) => {
      const top = [sh([r, c, z + 1]), sh([r, c + 1, z + 1]), sh([r + 1, c + 1, z + 1]), sh([r + 1, c, z + 1])];
      const left = [sh([r + 1, c, z + 1]), sh([r + 1, c + 1, z + 1]), sh([r + 1, c + 1, z]), sh([r + 1, c, z])];
      const right = [sh([r + 1, c + 1, z + 1]), sh([r, c + 1, z + 1]), sh([r, c + 1, z]), sh([r + 1, c + 1, z])];
      [[top, "#fbfbfb"], [left, "#f0f0f0"], [right, "#e4e4e4"]].forEach(([pts, fill]) => { b += poly(pts, `fill:${fill};${st}`); const m = mid(pts); b += T(m[0], m[1] + fz * 0.36, t, "middle", fz); });
    });
    const W = maxX - minX + pad * 2;
    return svg(W, maxY - minY + pad * 2, opt.label || "쌓기나무 조각", b, Math.min(opt.max || W, W));
  };
  const piece60 = {
    "가": [[0, 0, 0], [0, 0, 1], [0, 0, 2], [1, 0, 0], [0, 1, 0]],
    "나": [[1, 0, 0], [1, 1, 0], [1, 2, 0], [0, 1, 0]],
    "다": [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 2, 0]],
    "라": [[0, 0, 1], [0, 1, 1], [0, 1, 0]],
    "마": [[0, 0, 0], [1, 0, 0], [2, 0, 0]],
    "바": [[0, 0, 0], [0, 0, 1], [0, 1, 0], [1, 1, 0]]
  };
  const num60 = { "가": 1, "나": 2, "다": 3, "라": 4, "마": 5, "바": 6 };
  // 완성한 모양: 가 조각의 블록 하나(1, 0, 0)는 앞쪽 블록에 가려 보이지 않는다.
  const built60 = {
    "가": [[0, 1, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 1, 2]],
    "나": [[2, 1, 0], [2, 2, 0], [2, 2, 1], [2, 3, 0]],
    "다": [[0, 1, 1], [0, 2, 0], [0, 2, 1], [0, 3, 0]],
    "라": [[1, 2, 0], [1, 2, 1], [1, 3, 0]],
    "마": [[0, 3, 1], [1, 3, 1], [2, 3, 1]],
    "바": [[2, 1, 1], [3, 1, 0], [3, 1, 1], [3, 2, 0]]
  };
  const all60 = []; Object.keys(built60).forEach(k => built60[k].forEach(q => all60.push([...q, num60[k]])));
  const box60 = `<div style="position:relative;border:1px solid #888;border-radius:12px;padding:18px 10px 8px;margin:16px 0 4px"><span style="position:absolute;top:-11px;left:18px;background:#fff;border:1px solid #888;border-radius:10px;padding:0 12px;font-size:13px;line-height:20px">보기</span>` +
    wrapRow(Object.keys(piece60).map(k => `<div style="display:flex;align-items:flex-start;gap:4px;flex:0 0 30%;justify-content:center"><span style="font-size:15px;margin-top:4px">${k}</span><div>${numCubes(piece60[k].map(q => [...q, num60[k]]), { s: 22, label: k + " 조각" })}</div></div>`)) + `</div>`;
  add(3, 60, 113, "보기의 조각으로 만든 모양에서 겉에 있는 면의 수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("보기의 조각을 모두 한 번씩만 사용하여 오른쪽과 같은 모양을 만들었다. 마 모양의 조각을 뺐을 때, 바닥을 포함하여 겉에 있는 면은 모두 몇 개인가? (단, 숫자의 방향은 생각하지 않는다.)") + `</div><div style="flex:0 0 42%">${numCubes(all60, { s: 26, max: 230, label: "보기의 조각 6개로 만든 모양" })}</div></div>` + box60,
    "56개",
    p("조각의 쌓기나무는 가 5개, 나 4개, 다 4개, 라 3개, 마 3개, 바 4개로 모두 23개입니다. 그림에서 보이는 쌓기나무는 22개이므로 1개는 가려져 있습니다. 가 조각은 3층 기둥의 맨 아래 블록 양옆에 블록이 하나씩 붙은 모양이므로, 1이 적힌 기둥의 맨 아래 블록 왼쪽에 보이지 않는 블록 1개가 더 있습니다.") +
    p("마 조각 3개를 빼면 쌓기나무는 20개입니다. 쌓기나무 하나의 면은 6개이므로 모두 6 × 20 = 120 (개)이고, 두 쌓기나무가 맞닿은 곳은 32곳이며 한 곳마다 면 2개가 가려집니다.") +
    p("따라서 겉에 있는 면은 120 − 32 × 2 = 56 (개)입니다."));

  const full5 = [];
  for (let r = 0; r < 5; r += 1) for (let c = 0; c < 5; c += 1) for (let z = 0; z < 5; z += 1) full5.push([r, c, z]);
  add(3, 61, 113, "두 가지 색의 쌓기나무를 번갈아 쌓은 정육면체에서 어두운 색이 아닌 쌓기나무의 수",
    p("작은 정육면체 모양의 쌓기나무 125개를 쌓아서 큰 정육면체를 만들었다. 두 가지 색의 쌓기나무를 오른쪽과 같이 번갈아 가며 쌓았을 때, 125개의 쌓기나무 중에서 어두운 색 쌓기나무가 아닌 것은 모두 몇 개인가?") +
    isoCubes(full5, { s: 22, max: 240, color: (r, c, z) => ((r + c + z) % 2 === 0 ? "lt2" : "dk2"), label: "두 가지 색의 쌓기나무를 번갈아 쌓은 정육면체" }),
    "63개",
    p("쌓기나무를 가로, 세로, 높이로 번갈아 놓으면 같은 층에서 이웃한 쌓기나무는 서로 다른 색입니다. 그림에서 꼭짓점의 쌓기나무는 밝은 색이므로 모서리 8개의 꼭짓점이 모두 밝은 색입니다.") + p("1층, 3층, 5층은 5 × 5 = 25개 중 꼭짓점과 같은 색이 13개, 다른 색이 12개이고, 2층, 4층은 반대로 밝은 색이 12개, 어두운 색이 13개입니다.") + p("밝은 색 쌓기나무는 13 × 3 + 12 × 2 = 39 + 24 = 63 (개)이고, 어두운 색은 12 × 3 + 13 × 2 = 62 (개)이므로 어두운 색이 아닌 것은 63개입니다."));
  holdShape(62, "세 점을 지나는 평면으로 잘렸을 때 잘려진 쌓기나무의 수", "크기가 같은 정육면체 모양의 쌓기나무를 다음과 같이 쌓아 놓고, 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 잘랐다. 잘려진 쌓기나무는 모두 몇 개인가?", "9개");
  holdShape(63, "색칠된 쌓기나무를 뚫어 덜어 낸 뒤 남은 쌓기나무의 수", "쌓기나무로 만든 오른쪽 직육면체에서 색칠된 쌓기나무를 반대쪽까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?", "40개");
  holdShape(64, "작은 정육면체를 쌓아 만든 정육면체를 색칠한 면으로 잘랐을 때 잘린 개수", "[그림 1]은 한 모서리의 길이가 1 cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8 cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?", "원본 그림을 확인한 뒤 정합니다.");


  // ================= 2차 작업: 보류였던 문항을 원본 확대 대조 후 다시 등록(같은 id를 덮어씀) =================
  const WH = { color: () => "wh" };
  const cell3x = (txt, inner) => cap(txt, inner);
  // 모서리 글자가 붙은 칸 그림
  const lab = (rows, cols, rowsN, c, tl, tr, bl, br) => `<div style="display:inline-block;text-align:center"><div style="display:flex;justify-content:space-between;font-size:14px;width:${cols * c + 6}px;margin:0 auto"><span>${tl}</span><span>${tr}</span></div>${grid(rows, { cols, rowsN, cell: c, dash: false, label: "칸 그림", fill: "#b8b8b8" })}<div style="display:flex;justify-content:space-between;font-size:14px;width:${cols * c + 6}px;margin:0 auto"><span>${bl}</span><span>${br}</span></div></div>`;
  const dots = (txt) => p(txt);

  // 8
  const f8 = (name, H) => cap(name, iso(H, Object.assign({ s: 30, max: 190, color: () => "lt2" })));
  add(3, 8, 106, "위, 앞, 옆에서 본 모양이 될 수 있는 쌓은 모양 찾기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 가능한 모양을 모두 찾아 기호를 써라.") +
    wrapRow([tagged("위", grid([[1, 1, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("앞", grid([[1, 0, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("옆", grid([[0, 1, 0], [0, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24 }))]) +
    wrapRow([f8("가", [[2, 2], [3, 2], [1, 1]]), f8("나", [[3, 3], [2, 2], [1, 1]]), f8("다", [[2, 1], [3, 2], [1, 1]])]),
    "가, 다",
    p("위에서 본 모양은 가로 2칸, 세로 3줄이고, 앞에서 본 모양은 왼쪽 줄이 3층, 오른쪽 줄이 2층입니다. 옆에서 본 모양은 앞쪽 줄부터 1층, 3층, 2층입니다.") + p("나는 가장 뒷줄에 3층이 있어 옆에서 보면 뒷줄이 3층으로 보이므로 맞지 않습니다. 가와 다는 앞줄 1층, 가운데 줄 3층, 뒷줄 2층이어서 세 방향에서 본 모양이 모두 같습니다."));

  // 11 주사위
  const dice11 = diceWall([
    { h: 3, left: [1, 4, 2], top: 3, right: { 0: 2 } },
    { h: 2, left: [3, 6], top: 1 },
    { h: 3, left: [5, 6, 1], top: 3, right: { 0: 1, 1: 3 } },
    { h: 1, left: [3], top: 1, right: { 0: 2 } }
  ], { s: 36, arrow: true, max: 300 });
  add(3, 11, 107, "주사위로 쌓은 입체도형을 A 방향에서 본 모양과 눈의 수 쓰기",
    p("주사위는 마주 보는 면의 눈의 수의 합이 7이다. 주사위 9개를 쌓아 다음과 같은 입체도형을 만들었을 때, A 방향에서 본 모양을 그리고 주사위의 눈의 수를 써넣어라.") +
    wrapRow([dice11, `<div style="align-self:center;font-size:20px">⇨</div>`, grid([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], { cols: 4, rowsN: 4, cell: 34, label: "A 방향에서 본 모양을 그리는 칸" })]),
    "눈의 수(왼쪽 줄부터, 위에서 아래로): 4 / 2, 1, 6 / 4, 1 / 6, 3, 5",
    p("A 방향은 그림에서 보이는 면의 반대쪽입니다. 그림에서 보이는 앞쪽 면의 눈은 왼쪽 줄부터 (1, 4, 2), (3, 6), (5, 6, 1), (3)이고, 마주 보는 면의 눈의 수의 합이 7이므로 반대쪽 면은 각각 (6, 3, 5), (4, 1), (2, 1, 6), (4)입니다.") + p("A 방향에서 보면 왼쪽과 오른쪽이 바뀌므로 왼쪽 줄부터 (4), (2, 1, 6), (4, 1), (6, 3, 5)이고, 쌓은 높이는 1층, 3층, 2층, 3층입니다."),
    { answerVisual: numgrid([[0, 0, 0, 0], [0, 2, 0, 6], [0, 1, 4, 3], [4, 6, 1, 5]], { cols: 4, rowsN: 4, cell: 34, dash: true, label: "A 방향에서 본 모양과 눈의 수" }) });

  // 13 (그림은 그대로, 보류 해제)
  add(3, 13, 107, "위에서 본 모양의 수로 페인트를 칠한 면의 넓이 구하기",
    p("한 모서리의 길이가 2 cm인 정육면체 모양의 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 이 모양의 바깥쪽 면에 페인트를 칠했다. 페인트를 칠한 면의 넓이는 모두 몇 cm²인가? (단, 바닥면에 닿는 면도 칠한다.)") +
    wrapRow([tagged("위", grid([[0, 0, 0, 3], [2, 3, 4, 2], [0, 1, 0, 0]], { text: true, cols: 4, rowsN: 3, cell: 30 })), `<div style="font-size:13px;align-self:center">← 옆<br>↑ 앞</div>`]),
    "208 cm²",
    p("위와 아래에서 보이는 면은 각각 6개씩 12개, 앞뒤로 보이는 면은 24개, 왼쪽·오른쪽으로 보이는 면은 16개입니다. 모두 12 + 24 + 16 = 52개이고 한 면의 넓이가 2 × 2 = 4 (cm²)이므로 52 × 4 = 208 (cm²)입니다.") + p("쌓기나무는 모두 15개이고 맞닿은 면이 19군데이므로 15 × 6 − 19 × 2 = 52 (개)로도 확인됩니다."));

  // 33
  const H33 = [[4, 2, 2], [3, 2, 0]];
  add(3, 33, 110, "13개를 쌓아 색칠한 뒤 색칠된 면의 수가 같은 쌓기나무의 개수 세기",
    p("오른쪽 그림과 같이 쌓기나무 13개를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.") + iso(H33, Object.assign({ s: 30, max: 220 }, WH)) + EMPTY6(),
    tableAns(countFaces(H33, true).slice(0, 6)),
    p(faceNote) + p("위에서 본 모양의 수는 뒷줄 4, 2, 2, 앞줄 3, 2입니다. 쌓기나무마다 칠해진 면을 세면 2면이 4개, 3면이 5개, 4면이 3개, 5면이 1개이고 0면, 1면은 없습니다(4 + 5 + 3 + 1 = 13)."));

  // 35
  const H35 = []; for (let a = 0; a < 5; a += 1) { H35.push([]); for (let c2 = 0; c2 < 5; c2 += 1) H35[a].push(Math.max(4 - a, 4 - c2) + 1); }
  add(3, 35, 110, "95개를 쌓아 놓았을 때 어느 한 면도 보이지 않는 쌓기나무의 수",
    p("쌓기나무 95개를 오른쪽 그림과 같이 쌓아 놓았다. 어느 한 면도 보이지 않는 쌓기나무는 모두 몇 개인지 구하여라. (단, 바닥에 닿는 면도 칠한다.)") + iso(H35, Object.assign({ s: 22, max: 300, label: "쌓기나무 95개를 쌓은 모양" }, WH)),
    "13개",
    p("앞쪽 모서리 쌓기나무가 1층이고, 한 줄씩 뒤로 갈수록 1층씩 높아져 가장 뒤쪽 두 줄은 5층입니다(1 + 3 × 2 + 5 × 3 + 7 × 4 + 9 × 5 = 95).") + p("한 면도 보이지 않으려면 1층(바닥에 닿음)이 아니고, 위·앞·뒤·왼쪽·오른쪽이 모두 쌓기나무로 막혀 있어야 합니다. 2층에서는 8개, 3층에서는 5개가 해당하고 4층, 5층에는 없습니다.") + p("따라서 모두 8 + 5 = 13 (개)입니다."));

  // 37
  const H37 = [[4, 4, 4, 4], [4, 3, 2, 2], [3, 2, 1, 1]];
  add(3, 37, 110, "34개로 만든 입체도형에서 색칠된 면의 수가 같은 쌓기나무 세기",
    p("쌓기나무 34개를 접착제로 붙여 오른쪽 그림과 같은 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + oblique(H37, { c: 34, max: 300, label: "쌓기나무 34개로 만든 입체도형" }) + EMPTY6(),
    tableAns(countFaces(H37, true).slice(0, 6)),
    p("앞줄부터 쌓은 개수는 3, 2, 1, 1 / 4, 3, 2, 2 / 4, 4, 4, 4이므로 모두 7 + 11 + 16 = 34 (개)입니다.") + p(faceNote) + p("쌓기나무마다 칠해진 면의 수를 세면 0면 1개, 1면 7개, 2면 11개, 3면 11개, 4면 4개입니다(1 + 7 + 11 + 11 + 4 = 34). 칠해진 면은 모두 1 × 7 + 2 × 11 + 3 × 11 + 4 × 4 = 78 (개)로 겉넓이와 같습니다."));

  // 40, 26, 27은 기존 항목 유지(원본 재대조 완료)

  // 50~55 쌓기나무 1개 더
  const sh = (H, mx) => iso(H, Object.assign({ s: 28, max: mx || 190 }, { color: () => "lt2" }));
  add(3, 50, 112, "쌓기나무 1개를 더 붙여 만들 수 있는 서로 다른 모양의 수",
    p("오른쪽 모양은 쌓기나무에 접착제를 붙여서 만든 모양이다. 여기에 쌓기나무 1개를 더 붙여서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 뒤집거나 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[0, 1, 0], [1, 1, 1]]),
    "8가지",
    p("모양은 쌓기나무 3개가 한 줄로 놓이고 가운데 쌓기나무의 옆에 1개가 붙은 T자 모양입니다. 새 쌓기나무를 붙일 수 있는 자리를 옆(바닥 쪽)과 위로 나누어 찾습니다.") + p("옆에 붙이는 경우는 뒤집거나 돌려서 같은 모양을 한 가지로 세면 5가지, 위에 올리는 경우는 3가지입니다. 따라서 서로 다른 모양은 모두 5 + 3 = 8 (가지)입니다."));
  add(3, 51, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 서로 다른 모양의 수",
    p("오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[1, 0, 0], [1, 1, 1]]),
    "13가지",
    p("쌓기나무를 바닥에 놓는 자리(옆에 붙이기)와 쌓기나무 위에 올리는 자리로 나누어 찾습니다. 돌렸을 때 같은 모양을 한 가지로 세면 바닥에 놓는 경우는 9가지, 위에 쌓는 경우는 4가지입니다.") + p("따라서 모두 9 + 4 = 13 (가지)입니다."));
  add(3, 53, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수",
    p("쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[2, 1], [1, 1]], 150),
    "11가지",
    p("바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 돌렸을 때 같은 모양을 한 가지로 세면 바닥에 놓는 경우는 8가지, 위에 쌓는 경우는 3가지입니다.") + p("따라서 모두 8 + 3 = 11 (가지)입니다."));
  add(3, 54, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수",
    p("쌓기나무 6개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[1, 1, 1], [1, 1, 0], [1, 0, 0]], 210),
    "16가지",
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다. 바닥에서 옆에 붙이는 자리는 10곳, 쌓기나무 위에 올리는 자리는 6곳입니다.") + p("바닥에 둔 채 돌려 보아도 같아지는 모양이 없으므로 모두 10 + 6 = 16 (가지)입니다."));
  add(3, 55, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수",
    p("쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[1, 2, 1], [1, 0, 0]], 190),
    "13가지",
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다. 바닥에서 옆에 붙이는 자리는 9곳, 쌓기나무 위에 올리는 자리는 4곳입니다.") + p("바닥에 둔 채 돌려 보아도 같아지는 모양이 없으므로 모두 9 + 4 = 13 (가지)입니다."));

  // 52
  const box52 = box3(3, 3, 4, { c: 24, dash: true, gridStroke: "#555", gridW: 0.8, edgeW: 1, labels: [{ p: [0, 3, 4], t: "A", dy: -4 }, { p: [0, 0, 4], t: "B", dx: -10, dy: 4 }, { p: [3, 0, 4], t: "C", dx: 9, dy: 14 }, { p: [3, 3, 4], t: "D", dx: 10, dy: 4 }, { p: [0, 0, 0], t: "E", dx: -10, dy: 6 }, { p: [3, 0, 0], t: "F", dy: 16 }, { p: [3, 3, 0], t: "G", dx: 10, dy: 8 }], max: 190 });
  const v52a = lab([[1, 0, 0], [0, 1, 0], [0, 0, 1]], 3, 3, 26, "A", "D", "B", "C");
  const v52b = lab([[0, 1, 1], [1, 0, 0], [0, 1, 0], [1, 0, 1]], 3, 4, 26, "B", "C", "E", "F");
  add(3, 52, 112, "직육면체를 두 방향에서 본 모양으로 정면에서 본 모양 그리기",
    p("정육면체 모양의 36개의 투명한 유리 상자로 다음과 같이 직육면체를 만들었다. 이 중에서 몇 개의 유리 상자를 빼내고 같은 크기의 어두운 색 상자로 바꾸어 넣었다. 직육면체를 두 방향에서 보았을 때의 모양이 다음과 같을 때, 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.") +
    wrapRow([box52, `<div style="align-self:center;font-size:18px">⇨</div>`, v52a, v52b, `<div style="display:inline-block;text-align:center"><div style="display:flex;justify-content:space-between;font-size:14px"><span>C</span><span>D</span></div>${numgrid([[0,0,0],[0,0,0],[0,0,0],[0,0,0]], { cols: 3, rowsN: 4, cell: 26, dash: true, label: "정면에서 본 모양을 그리는 칸" })}<div style="display:flex;justify-content:space-between;font-size:14px"><span>F</span><span>G</span></div></div>`]),
    "정면(CFGD)에서 본 모양(위 C D, 아래 F G): 첫째 줄 C쪽 2칸, 둘째 줄 G쪽 1칸, 셋째 줄 가운데 1칸, 넷째 줄 양 끝 2칸이 어두운 색",
    p("위에서 본 모양에서 어두운 칸은 가로·세로가 서로 다른 세 줄(대각선)에 하나씩 있고, 앞(BCEF)에서 본 모양의 어두운 칸 6개는 각각 그 세 줄 가운데 한 줄에서만 나올 수 있어 어두운 상자가 놓이는 칸이 하나로 정해집니다.") + p("어두운 상자는 6개이고, 이를 CFGD 쪽에서 보면 위쪽 줄부터 (C쪽·가운데), (D쪽), (가운데), (C쪽·D쪽)에 어두운 칸이 나타납니다."),
    { answerVisual: lab([[1, 1, 0], [0, 0, 1], [0, 1, 0], [1, 0, 1]], 3, 4, 30, "C", "D", "F", "G") });

  // 57, 58, 62 자른 면
  const cutSt = { cutStroke: "#222", cutW: 1.4 };
  add(3, 57, 113, "세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 수",
    p("다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?") +
    box3(4, 2, 2, { c: 34, fill: { top: "#d9d9d9", left: "#d0d0d0", right: "#b4b4b4" }, cut: [[[0, 0, 2], [4, 2, 2]], [[0, 0, 2], [4, 0, 0]], [[4, 2, 2], [4, 0, 0]]], cutW: 1.8, labels: [{ p: [0, 0, 2], t: "가", dx: -14, dy: 0, dot: true }, { p: [4, 2, 2], t: "나", dx: 16, dy: 6, dot: true }, { p: [4, 0, 0], t: "다", dy: 18, dot: true }], max: 320, label: "쌓기나무 16개로 쌓은 직육면체" }),
    "8개",
    p("쌓기나무는 가로 4개, 세로 2개, 2층으로 쌓았습니다. 가, 나, 다를 지나는 평면이 지나는 쌓기나무를 층별로 세어 봅니다.") + p("아래층에서 2개, 위층에서 6개의 쌓기나무가 잘리므로 모두 2 + 6 = 8 (개)입니다."));
  add(3, 58, 113, "세 점을 지나는 평면으로 잘랐을 때 잘린 면이 있는 쌓기나무의 수",
    p("크기가 같은 정육면체 모양의 쌓기나무를 쌓아 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘린 면이 있는 쌓기나무는 모두 몇 개인가?") +
    box3(4, 5, 4, { c: 22, fill: { top: "#f4f4f4", left: "#dcdcdc", right: "#a8a8a8" }, gridStroke: "#666", labels: [{ p: [0, 0, 4], t: "B", dx: -10, dy: 2 }, { p: [4, 5, 4], t: "A", dx: 11, dy: 2 }, { p: [4, 0, 0], t: "C", dy: 16 }], max: 300, label: "쌓기나무를 쌓아 놓은 직육면체" }),
    "26개",
    p("쌓기나무는 앞쪽 줄이 4개, 옆쪽 줄이 5개, 4층으로 쌓여 있습니다. 평면이 지나는 쌓기나무를 층별로 세면 위에서부터 11개, 8개, 5개, 2개입니다.") + p("따라서 잘린 면이 있는 쌓기나무는 11 + 8 + 5 + 2 = 26 (개)입니다."));
  add(3, 62, 113, "세 점을 지나는 평면으로 잘렸을 때 잘려진 쌓기나무의 수",
    p("크기가 같은 정육면체 모양의 쌓기나무를 다음과 같이 쌓아 놓고, 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 잘랐다. 잘려진 쌓기나무는 모두 몇 개인가?") +
    box3(3, 2, 3, { c: 34, cut: [[[0, 0, 3], [3, 2, 3]], [[0, 0, 3], [3, 0, 0]], [[3, 2, 3], [3, 0, 0]]], cutW: 1.3, labels: [{ p: [0, 0, 3], t: "ㄱ", dx: -12, dy: -2 }, { p: [3, 2, 3], t: "ㄴ", dx: 14, dy: 4 }, { p: [3, 0, 0], t: "ㄷ", dy: 18 }], max: 280, label: "쌓기나무를 쌓아 놓은 직육면체" }),
    "9개",
    p("쌓기나무는 앞쪽 줄이 3개, 옆쪽 줄이 2개, 3층으로 쌓여 있습니다. 세 점을 지나는 평면이 지나는 쌓기나무를 층별로 세면 위에서부터 5개, 3개, 1개입니다.") + p("따라서 잘려진 쌓기나무는 5 + 3 + 1 = 9 (개)입니다."));

  // 63
  add(3, 63, 113, "색칠된 쌓기나무를 뚫어 덜어 낸 뒤 남은 쌓기나무의 수",
    p("쌓기나무로 만든 오른쪽 직육면체에서 색칠된 쌓기나무를 반대쪽까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?") +
    oblique([[4, 4, 4, 4, 4], [4, 4, 4, 4, 4], [4, 4, 4, 4, 4]], { c: 34, dx: 17, dy: 16, max: 340, shade: { front: [[2, 1], [2, 2], [3, 2]], top: [[1, 1], [2, 1], [3, 1]], side: [[1, 1]] }, label: "색칠된 쌓기나무가 있는 직육면체" }),
    "40개",
    p("쌓기나무는 가로 5개, 세로 3개, 4층이므로 5 × 3 × 4 = 60 (개)입니다. 앞면의 색칠된 3칸은 뒤까지 3개씩 9개, 윗면의 색칠된 3칸은 아래까지 4개씩 12개, 옆면의 색칠된 1칸은 반대쪽까지 5개입니다.") + p("겹치는 쌓기나무를 빼면 덜어 낸 쌓기나무는 9 + 12 + 5 − 3 − 1 − 3 + 1 = 20 (개)입니다. 따라서 남은 쌓기나무는 60 − 20 = 40 (개)입니다."));

  // 64
  const fig64 = (() => {
    const c = 120, dx = 60, dy = 55, x0 = 10, y0 = 10 + dy;
    const FBL = [x0, y0 + c], FBR = [x0 + c, y0 + c], FTL = [x0, y0], FTR = [x0 + c, y0], BTL = [x0 + dx, y0 - dy], BTR = [x0 + c + dx, y0 - dy], BBR = [x0 + c + dx, y0 + c - dy], BBL = [x0 + dx, y0 + c - dy];
    const e = (a, b2, d) => L(a[0], a[1], b2[0], b2[1], `stroke:#222;stroke-width:1.2px;${d ? "stroke-dasharray:3 2.5;" : ""}`);
    return svg(x0 * 2 + c + dx, y0 + c + 12, "색칠한 면으로 자르는 정육면체", poly([BTL, FTR, FBL], "fill:#c4c4c4;stroke:none") + e(FTL, FTR) + e(FTR, FBR) + e(FBR, FBL) + e(FBL, FTL) + e(FTL, BTL) + e(FTR, BTR) + e(BTL, BTR) + e(BTR, BBR) + e(FBR, BBR) + e(BBL, BBR, true) + e(FBL, BBL, true) + e(BBL, BTL, true) + e(BTL, FBL) + e(BTL, FTR) + e(FBL, FTR), 180);
  })();
  const H64 = []; for (let i = 0; i < 8; i += 1) H64.push(new Array(8).fill(8));
  add(3, 64, 113, "작은 정육면체를 쌓아 만든 정육면체를 색칠한 면으로 잘랐을 때 잘린 개수",
    p("[그림 1]은 한 모서리의 길이가 1 cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8 cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?") +
    wrapRow([cap("[그림 1]", oblique(H64, { c: 14, dx: 7, dy: 6.5, max: 230, label: "작은 정육면체 512개로 만든 정육면체" })), cap("[그림 2]", fig64)]),
    "64개",
    p("[그림 2]의 평면은 정육면체의 한 꼭짓점에서 시작해 세 면의 대각선을 지납니다. 아래에서부터 1층, 2층, …, 8층으로 나누어 잘리는 작은 정육면체를 세어 봅니다.") + p("각 층에서 잘리는 개수는 1, 3, 5, 7, 9, 11, 13, 15개이므로 모두 1 + 3 + 5 + 7 + 9 + 11 + 13 + 15 = 8 × 8 = 64 (개)입니다."));
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }

try {
// 2026-12-16: 6-2 심화 확인학습 원문 데이터(4단원 비례식과 비례배분, PDF 114~122쪽, 교재 확인학습 1~71번). 항목 형식과 규칙은 source-6-2-simhwa-practice.js 머리말과 작업 지시서를 본다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA62_PRACTICE = root.HSE_SIMHWA62_PRACTICE || {};
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const mx = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${ff(n, d)}</span>`;
  const box = html => `<div style="display:inline-block;border:1.5px solid #222;padding:.35em 1em;margin:.4em 0;line-height:1.9">${html}</div>`;
  const svg = (viewBox, width, label, inner) => `<svg viewBox="${viewBox}" width="${width}" style="max-width:100%;height:auto;display:block;margin:.5em 0" role="img" aria-label="${label}" font-family="inherit">${inner}</svg>`;
  // 꼭짓점 V에서 이웃 점 A, B 사이의 안쪽 각을 나타내는 작은 호
  const angleArc = (V, A, B, r) => {
    const unit = Q => { const dx = Q[0] - V[0], dy = Q[1] - V[1], len = Math.hypot(dx, dy); return [dx / len, dy / len]; };
    const u = unit(A), w = unit(B), cross = u[0] * w[1] - u[1] * w[0];
    const s = [V[0] + r * u[0], V[1] + r * u[1]], e = [V[0] + r * w[0], V[1] + r * w[1]];
    return `<path d="M${s[0].toFixed(1)} ${s[1].toFixed(1)}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${e[0].toFixed(1)} ${e[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.3"/>`;
  };
  const add = (number, page, name, prompt, answer, solution, extra) => {
    P[`6-2-u4-practice-${number}`] = Object.assign({ unit: 4, number, page, name, prompt, answer, solution }, extra || {});
  };

  // ---------- 1. 비의 성질과 비례식 (PDF 114쪽) ----------
  add(1, 114, "소수와 대분수의 비를 간단한 자연수의 비로 나타내기", `<p>2.1:${mx(3, 3, 5)}을 간단한 자연수의 비로 나타내었을 때, 전항과 후항의 차를 구하세요.</p>`,
    "5", `<p>${mx(3, 3, 5)}=3.6이므로 2.1:3.6의 두 항에 10을 곱하면 21:36입니다. 두 항을 3으로 나누면 7:12이므로 전항 7과 후항 12의 차는 12−7=5입니다.</p>`);
  add(2, 114, "비율이 같은 비에서 두 항의 차가 조건에 맞는 비의 개수", `<p>㉮:㉯의 비율은 0.85입니다. ㉮:㉯를 자연수의 비로 나타낼 때 두 항의 차가 150 미만인 비는 모두 몇 개인가요?</p>`,
    "49개", `<p>0.85=${ff(17, 20)}이므로 ㉮:㉯=17:20입니다. 자연수의 비는 17×△:20×△(△=1, 2, 3, …)로 쓸 수 있고 두 항의 차는 3×△입니다. 3×△<150이므로 △<50이고, △는 1부터 49까지이므로 모두 49개입니다.</p>`);
  add(3, 114, "비율이 같고 각 항이 조건에 맞는 자연수의 비의 개수", `<p>180:72와 비율이 같고, 각 항이 90보다 작은 자연수로 된 비는 모두 몇 개인가요?</p>`,
    "17개", `<p>180:72의 두 항을 36으로 나누면 5:2입니다. 비율이 같은 비는 5×△:2×△(△는 자연수)이고, 각 항이 90보다 작으려면 큰 항 5×△<90, 곧 △<18이어야 합니다. △=1, 2, …, 17이므로 모두 17개입니다.</p>`);
  add(4, 114, "분수 비를 자연수의 비로 나타낸 조건에서 □ 구하기", `<p>${ff(3, 16)}:${ff("□", 12)}을 간단한 자연수의 비로 나타내면 9:20입니다. □ 안에 알맞은 수를 구하세요.</p>`,
    "5", `<p>비의 전항을 후항으로 나눈 값(비율)이 같으므로 ${ff(3, 16)}÷${ff("□", 12)}=${ff(9, 20)}입니다. ${ff(3, 16)}×${ff(12, "□")}=${ff(9, 20)}에서 ${ff(36, "16×□")}=${ff(9, 20)}이므로 16×□=80이고 □=5입니다.</p>`);
  add(5, 114, "소금물에서 물과 소금의 양의 비", `<p>진하기가 15%인 소금물 600 g 안에 들어있는 물과 소금의 양의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "17:3", `<p>소금의 양은 600×0.15=90 g이고 물의 양은 600−90=510 g입니다. 물과 소금의 양의 비는 510:90이고 두 항을 30으로 나누면 17:3입니다.</p>`);
  add(6, 114, "서로 다른 소금물에 들어있는 소금의 양의 비", `<p>진하기가 8%인 소금물 250 g 안에 들어있는 소금의 양에 대한 진하기가 5%인 소금물 300 g 안에 들어있는 소금의 양의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "3:4", `<p>진하기가 8%인 소금물 250 g 안의 소금은 250×0.08=20 g이고, 5%인 소금물 300 g 안의 소금은 300×0.05=15 g입니다. 기준이 되는 앞의 양 20 g에 대한 뒤의 양 15 g의 비이므로 15:20이고, 두 항을 5로 나누면 3:4입니다.</p>`);
  add(7, 114, "전체의 분수만큼 쓴 뒤 나머지의 분수만큼 쓴 양의 비", `<p>재민이는 가지고 있던 지점토의 ${ff(7, 15)}으로 곰 모양을 만들고 나머지의 ${ff(3, 4)}은 토끼 모양을 만드는 데 사용하였습니다. 곰 모양과 토끼 모양을 만드는 데 사용한 양의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "7:6", `<p>지점토 전체를 1로 보면 곰 모양에 ${ff(7, 15)}을 쓰고 나머지는 1−${ff(7, 15)}=${ff(8, 15)}입니다. 토끼 모양에 쓴 양은 ${ff(8, 15)}×${ff(3, 4)}=${ff(2, 5)}=${ff(6, 15)}입니다. 곰:토끼=${ff(7, 15)}:${ff(6, 15)}=7:6입니다.</p>`);
  add(8, 114, "분수 배 관계로 연결된 세 사람의 몸무게 비", `<p>민수의 몸무게는 아버지의 몸무게의 ${ff(3, 5)}이고, 동생의 몸무게는 민수의 몸무게의 ${ff(5, 6)}입니다. 아버지와 동생의 몸무게의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "2:1", `<p>아버지의 몸무게를 1로 보면 민수는 ${ff(3, 5)}이고, 동생은 ${ff(3, 5)}×${ff(5, 6)}=${ff(1, 2)}입니다. 아버지와 동생의 몸무게의 비는 1:${ff(1, 2)}이고 두 항에 2를 곱하면 2:1입니다.</p>`);

  // ---------- 1. 비의 성질과 비례식 (PDF 115쪽) ----------
  add(9, 115, "두 달 연속 10%씩 오른 가격의 비", `<p>국제 유가의 상승으로 어느 주유소의 휘발유의 가격은 5월부터 두 달 연속 10%씩 인상되었습니다. 5월과 7월 휘발유 가격의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "100:121", `<p>5월 가격을 100이라 하면 6월은 100×1.1=110이고, 7월은 110×1.1=121입니다. 5월과 7월 가격의 비는 100:121이고 더 간단히 할 수 없습니다.</p>`);
  add(10, 115, "비가 주어진 직사각형에서 색칠한 부분의 넓이", `<p>다음 그림과 같이 세로와 가로의 비가 3:4인 직사각형이 있습니다. 색칠한 부분의 넓이는 몇 cm²인가요?</p>`
    + svg("20 0 280 190", 280, "세로 6 cm인 직사각형 안에 윗변 4 cm, 아랫변 3 cm인 흰 사다리꼴이 있고 양옆이 색칠된 그림",
      `<rect x="40" y="30" width="160" height="120" fill="#777" stroke="#111" stroke-width="2"/>
<polygon points="81,30 161,30 161,150 101,150" fill="#fff" stroke="#111" stroke-width="1.5"/>
<path d="M81 30Q121 8 161 30" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="2 2.5"/><text x="121" y="23" text-anchor="middle" font-size="14" fill="#111" stroke="#fff" stroke-width="3" paint-order="stroke">4 cm</text>
<path d="M101 150Q131 172 161 150" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="2 2.5"/><text x="131" y="177" text-anchor="middle" font-size="14" fill="#111">3 cm</text>
<path d="M200 30Q232 90 200 150" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="2 2.5"/><text x="224" y="97" font-size="14" fill="#111">6 cm</text>
<text x="238" y="44" font-size="12" fill="#111">세로</text><path d="M236 40L203 40" stroke="#111" stroke-width="1.2"/><path d="M203 40l6-3.5v7z" fill="#111"/>`),
    "27 cm²", `<p>세로가 6 cm이고 세로와 가로의 비가 3:4이므로 가로는 6÷3×4=8 cm이고 직사각형의 넓이는 6×8=48 cm²입니다. 흰 사다리꼴은 윗변 4 cm, 아랫변 3 cm, 높이 6 cm이므로 넓이가 (4+3)×6÷2=21 cm²입니다. 색칠한 부분의 넓이는 48−21=27 cm²입니다.</p>`);
  add(11, 115, "평행선 사이의 평행사변형과 사다리꼴의 넓이의 비", `<p>다음 그림에서 직선 가와 나는 서로 평행합니다. 평행사변형 ㄱㄴㄷㄹ과 사다리꼴 ㅁㅂㅅㅇ의 넓이의 비를 간단한 자연수의 비로 나타내세요.</p>`
    + svg("170 235 540 245", 480, "평행한 두 직선 가와 나 사이에 평행사변형 ㄱㄴㄷㄹ과 사다리꼴 ㅁㅂㅅㅇ이 있고 ㄱㄹ은 8 cm, ㅁㅇ은 7 cm, ㅂㅅ은 12 cm인 그림",
      `<g stroke="#111" stroke-width="1.5" fill="none"><path d="M222 280H700"/><path d="M222 440H700"/><path d="M283 280L243 440"/><path d="M422 280L383 440"/><path d="M470 280V440"/><path d="M590 280L676 440"/></g>
<g font-size="17" fill="#111"><text x="180" y="287">가</text><text x="180" y="447">나</text>
<text x="278" y="268">ㄱ</text><text x="418" y="268">ㄹ</text><text x="465" y="268">ㅁ</text><text x="585" y="268">ㅇ</text>
<text x="233" y="468">ㄴ</text><text x="373" y="468">ㄷ</text><text x="463" y="468">ㅂ</text><text x="672" y="468">ㅅ</text>
<text x="352" y="268" text-anchor="middle">8 cm</text><text x="528" y="268" text-anchor="middle">7 cm</text><text x="573" y="474" text-anchor="middle">12 cm</text></g>
<g stroke="#111" stroke-width="1" stroke-dasharray="2 2.5" fill="none"><path d="M293 272Q352 252 412 272"/><path d="M480 272Q528 252 580 272"/><path d="M482 452Q572 480 668 452"/></g>`),
    "16:19", `<p>평행선 사이의 거리가 높이로 같으므로 높이를 △ cm라 합니다. 평행사변형의 넓이는 8×△이고, 사다리꼴의 넓이는 (7+12)×△÷2=9.5×△입니다. 넓이의 비는 8:9.5이고 두 항에 2를 곱하면 16:19입니다.</p>`);
  add(12, 115, "평행사변형을 나눈 두 부분의 넓이의 비로 선분의 길이의 비 구하기", `<p>다음 그림에서 평행사변형 ㄱㄴㄷㄹ을 두 부분으로 나누었습니다. ㉮와 ㉯의 넓이의 비가 7:3일 때, 선분 ㄱㅁ과 선분 ㅁㄹ의 길이의 비를 간단한 자연수의 비로 나타내세요.</p>`
    + svg("220 240 400 220", 340, "평행사변형 ㄱㄴㄷㄹ에서 변 ㄱㄹ 위의 점 ㅁ과 꼭짓점 ㄷ을 선분으로 이어 사다리꼴 ㉮와 삼각형 ㉯로 나눈 그림",
      `<path d="M318 288H590L545 435H270Z" fill="none" stroke="#111" stroke-width="2"/><path d="M430 288L545 435" stroke="#111" stroke-width="1.2"/>
<g font-size="17" fill="#111"><text x="308" y="274">ㄱ</text><text x="424" y="274">ㅁ</text><text x="592" y="274">ㄹ</text><text x="248" y="446">ㄴ</text><text x="552" y="451">ㄷ</text><text x="384" y="376" text-anchor="middle">㉮</text><text x="522" y="341" text-anchor="middle">㉯</text></g>`),
    "2:3", `<p>ㄱㅁ=a, ㅁㄹ=b라 하면 ㄴㄷ=ㄱㄹ=a+b이고, 높이는 같습니다. ㉮는 사다리꼴이므로 (a+a+b)×높이÷2, ㉯는 삼각형이므로 b×높이÷2입니다. (2×a+b):b=7:3이므로 3×(2×a+b)=7×b, 6×a=4×b이고 a:b=2:3입니다.</p>`);
  add(13, 115, "가로와 세로의 비와 길이 제한이 있는 직사각형의 최대 넓이", `<p>가로와 세로의 비가 5:4이고 가로와 세로가 각각 80 cm보다 짧은 직사각형을 그리려고 합니다. 직사각형의 넓이는 최대 몇 cm²가 될 수 있나요? (단, 가로와 세로는 모두 자연수입니다.)</p>`,
    "4500 cm²", `<p>가로를 5×△ cm, 세로를 4×△ cm라 하면 둘 다 80보다 짧아야 하므로 큰 쪽인 5×△<80, △<16입니다. 가로와 세로가 모두 자연수이므로 △는 자연수이고 가장 큰 △=15입니다. 이때 가로 75 cm, 세로 60 cm이므로 넓이는 75×60=4500 cm²입니다.</p>`);
  add(14, 115, "뽑기 기계에서 비를 이용해 뽑아야 하는 횟수 구하기", `<p>어느 장난감 뽑기 기계는 9개의 장난감을 뽑았을 때 6개의 레어템이 나온다고 합니다. 이와 같은 비율로 레어템이 나온다고 할 때, 100개의 레어템을 얻기 위해서는 몇 개의 장난감을 뽑아야 하나요?</p>`,
    "150개", `<p>(뽑은 장난감 수):(레어템 수)=9:6이므로 뽑아야 하는 장난감을 □개라 하면 □:100=9:6입니다. 외항의 곱과 내항의 곱이 같으므로 □×6=100×9, □=900÷6=150입니다.</p>`);
  add(15, 115, "나이의 비와 합에서 몇 년 뒤의 비", `<p>올해 서진이의 나이와 어머니의 나이의 비는 1:3이고, 나이의 합은 56살입니다. 어머니가 48살이 되었을 때 서진이와 어머니 나이의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "5:12", `<p>올해 서진이는 56×${ff(1, 4)}=14살, 어머니는 56−14=42살입니다. 어머니가 48살이 되려면 6년이 지나므로 서진이는 14+6=20살입니다. 나이의 비는 20:48이고 두 항을 4로 나누면 5:12입니다.</p>`);
  add(16, 115, "낮과 밤의 길이의 차로 낮과 밤의 길이의 비 구하기", `<p>어느 날 밤의 길이가 낮의 길이보다 2시간 30분 짧았다고 합니다. 이날의 낮과 밤의 길이의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "53:43", `<p>하루는 24시간이고 낮이 밤보다 2시간 30분 깁니다. 낮은 (24시간+2시간 30분)÷2=13시간 15분, 밤은 24시간−13시간 15분=10시간 45분입니다. 낮:밤=13시간 15분:10시간 45분=795분:645분이고 두 항을 15로 나누면 53:43입니다.</p>`);

  // ---------- 2. 비례식의 성질 (PDF 116쪽) ----------
  add(17, 116, "비례식에서 □ 안에 알맞은 수 구하기 (여섯 문제)", `<p>다음 비례식에서 □ 안에 알맞은 수를 구하세요.</p>
<p>(1) 7:□=11.2:16</p>
<p>(2) ${ff(1, 3)}:${ff(2, 7)}=${mx(2, 1, 3)}:□</p>
<p>(3) 8:6+□=56:105</p>
<p>(4) □+7:2×□+6=6:7</p>
<p>(5) 3×□−600:2×□−100=6:5</p>
<p>(6) 5×□+6:4×□−9=3:2</p>`,
    "(1) 10 (2) 2 (3) 9 (4) 2.6 (5) 800 (6) 19 1/2",
    `<p>비례식은 외항의 곱과 내항의 곱이 같습니다. (1) 11.2×□=7×16=112이므로 □=10. (2) ${ff(1, 3)}×□=${ff(2, 7)}×${mx(2, 1, 3)}=${ff(2, 7)}×${ff(7, 3)}=${ff(2, 3)}이므로 □=2. (3) 8:6+□=56:105에서 56×(6+□)=8×105이므로 6+□=15, □=9. (4) 7×(□+7)=6×(2×□+6)에서 7×□+49=12×□+36이므로 5×□=13, □=2.6. (5) 5×(3×□−600)=6×(2×□−100)에서 15×□−3000=12×□−600이므로 3×□=2400, □=800. (6) 2×(5×□+6)=3×(4×□−9)에서 10×□+12=12×□−27이므로 2×□=39, □=${mx(19, 1, 2)}.</p>`);
  add(18, 116, "외항의 곱이 주어진 비례식의 □ 구하기", `<p>다음 비례식에서 외항의 곱이 286일 때, □ 안에 알맞은 수를 각각 써넣으세요.</p>`
    + box(`<span style="font-size:1.25em">□:13=□:26</span>`),
    "왼쪽 □ 11, 오른쪽 □ 22", `<p>외항은 왼쪽 □와 26이므로 □×26=286이고 왼쪽 □=286÷26=11입니다. 비례식은 11:13=□:26이고 내항의 곱도 13×□=286이므로 오른쪽 □=286÷13=22입니다.</p>`);
  add(19, 116, "곱의 조건이 있는 비례식에서 가장 큰 자연수 구하기", `<p>다음 비례식에서 ㉮와 ㉯의 곱은 160보다 작은 7의 배수입니다. □ 안에 들어갈 수 있는 자연수 중에서 가장 큰 수를 구하세요.</p>`
    + box(`<span style="font-size:1.25em">㉮:2=□:㉯</span>`),
    "77", `<p>외항의 곱과 내항의 곱이 같으므로 ㉮×㉯=2×□입니다. 따라서 ㉮와 ㉯의 곱은 2의 배수이고 7의 배수이므로 14의 배수이며 160보다 작아야 합니다. 14의 배수 중 160보다 작은 가장 큰 수는 14×11=154이므로 □=154÷2=77입니다.</p>`);
  add(20, 116, "두 비례식을 만족하는 가장 작은 자연수로 식의 값 구하기", `<p>다음 두 비례식을 만족하는 가장 작은 자연수 ㄱ, ㄴ, ㄷ에 대하여, ㄱ×ㄴ+ㄷ의 값은 얼마인가요?</p>`
    + box(`<div>(1) ㄱ:ㄴ=2:3</div><div>(2) ㄱ+ㄴ:ㄴ+ㄷ=3:4</div>`),
    "65", `<p>(1)에서 ㄱ=2×△, ㄴ=3×△로 쓰면 ㄱ+ㄴ=5×△입니다. (2)에서 5×△:3×△+ㄷ=3:4이므로 3×(3×△+ㄷ)=4×5×△, 곧 3×ㄷ=11×△이므로 △는 3의 배수이어야 하고 가장 작은 자연수는 △=3입니다. 그러면 ㄱ=6, ㄴ=9, ㄷ=11이고 ㄱ×ㄴ+ㄷ=6×9+11=65입니다.</p>`);
  add(21, 116, "겹친 부분이 차지하는 분수로 두 도형의 넓이의 비 구하기", `<p>평행사변형 ㉮와 삼각형 ㉯가 다음 그림과 같이 겹쳐져 있습니다. 겹쳐진 부분의 넓이는 ㉮의 ${ff(1, 4)}이고, ㉯의 ${ff(5, 7)}입니다. ㉮와 ㉯의 넓이의 비를 간단한 자연수의 비로 나타내세요.</p>`
    + svg("270 295 270 205", 230, "평행사변형 ㉮와 삼각형 ㉯가 겹쳐 있고 겹친 부분이 색칠된 그림",
      `<path d="M313 308H525L488 452H283Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
<polygon points="448,333 495,432 488,452 395,452" fill="#bbb"/>
<path d="M313 308H525L488 452H283Z" fill="none" stroke="#111" stroke-width="1.5"/><path d="M448 333L378 490H522Z" fill="none" stroke="#111" stroke-width="1.5"/>
<g font-size="17" fill="#111" text-anchor="middle"><text x="373" y="389">㉮</text><text x="492" y="479">㉯</text></g>`),
    "20:7", `<p>겹쳐진 부분의 넓이가 ㉮의 ${ff(1, 4)}이고 ㉯의 ${ff(5, 7)}이므로 ㉮×${ff(1, 4)}=㉯×${ff(5, 7)}입니다. ㉮:㉯는 곱하는 분수의 비를 거꾸로 한 ${ff(5, 7)}:${ff(1, 4)}이고, 두 항에 28을 곱하면 20:7입니다.</p>`);
  add(22, 116, "할인한 금액이 같을 때 정가의 비", `<p>상품 ㉮를 정가에서 35% 할인하여 판매한 금액과 상품 ㉯를 정가에서 45% 할인하여 판매한 금액이 같았습니다. 상품 ㉮와 ㉯의 정가의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "11:13", `<p>35% 할인한 금액은 정가의 1−0.35=0.65이고, 45% 할인한 금액은 정가의 1−0.45=0.55입니다. ㉮×0.65=㉯×0.55이므로 ㉮:㉯=0.55:0.65이고, 두 항에 100을 곱해 5로 나누면 11:13입니다.</p>`);
  add(23, 116, "쓰고 남은 철사의 비로 처음 철사의 비 구하기", `<p>은수는 가지고 있던 철사의 ${ff(5, 8)}를 사용하고, 석재는 가지고 있던 철사의 ${ff(7, 12)}을 사용하였더니 은수와 석재에게 남은 철사의 비가 5:7이었습니다. 은수와 석재가 처음에 가지고 있던 철사의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "50:63", `<p>은수가 처음 가진 철사를 ㉮, 석재가 처음 가진 철사를 ㉯라 하면 남은 양은 은수 ㉮×${ff(3, 8)}, 석재 ㉯×${ff(5, 12)}입니다. ㉮×${ff(3, 8)}:㉯×${ff(5, 12)}=5:7이므로 ㉮×${ff(3, 8)}×7=㉯×${ff(5, 12)}×5, 곧 ㉮×${ff(21, 8)}=㉯×${ff(25, 12)}입니다. ㉮:㉯=${ff(25, 12)}:${ff(21, 8)}이고 두 항에 24를 곱하면 50:63입니다.</p>`);
  // ---------- 2. 비례식의 성질 (PDF 117쪽) ----------
  add(24, 117, "분수만큼의 돈이 같을 때 학용품의 가격", `<p>어떤 학용품의 가격은 영명이가 가지고 있는 돈의 ${ff(1, 3)}과 같고 민구가 가지고 있는 돈의 ${ff(2, 5)}와 같습니다. 두 사람이 가지고 있는 돈의 차가 600원일 때 학용품의 가격은 얼마인가요?</p>`,
    "1200원", `<p>영명이의 돈×${ff(1, 3)}=민구의 돈×${ff(2, 5)}이므로 영명:민구=${ff(2, 5)}:${ff(1, 3)}=6:5입니다. 두 사람의 돈의 차 1에 해당하는 것이 600원이므로 영명이는 600×6=3600원, 민구는 600×5=3000원입니다. 학용품의 가격은 3600×${ff(1, 3)}=1200원입니다.</p>`);
  add(25, 117, "섞은 비와 한 재료의 양으로 전체 무게 구하기", `<p>구리와 아연의 양을 65:35의 비로 섞어 올림픽 기념주화를 만들었습니다. 이 기념주화 한 개를 만드는 데 구리 ${mx(14, 19, 20)} g을 사용했다면 기념주화 한 개의 무게는 몇 g인지 구하세요.</p>`,
    "23 g", `<p>구리:아연=65:35=13:7이므로 기념주화 한 개에서 구리는 전체의 ${ff(13, 20)}입니다. 구리가 ${mx(14, 19, 20)} g=14.95 g이므로 무게의 ${ff(1, 20)}은 14.95÷13=1.15 g입니다. 기념주화 한 개의 무게는 1.15×20=23 g입니다.</p>`);
  add(26, 117, "땅을 나눈 비와 백분율로 넓이 구하기", `<p>다음 그림과 같이 가, 나, 다로 나누어진 땅이 있습니다. 가의 넓이는 전체의 40%이고, 나와 다의 넓이의 비는 1:2입니다. 나의 넓이가 80 m²일 때, 가의 넓이는 몇 m²인가요?</p>`
    + svg("0 0 285 110", 260, "직사각형 땅이 가, 나, 다로 나뉜 그림",
      `<rect x="5" y="5" width="275" height="100" fill="#666" stroke="#111" stroke-width="2"/><path d="M115 5V105M170 5V105" stroke="#111" stroke-width="1.5"/>
<g font-size="17" fill="#fff" text-anchor="middle"><text x="60" y="62">가</text><text x="142" y="62">나</text><text x="225" y="62">다</text></g>`),
    "160 m²", `<p>나와 다의 넓이의 합은 전체의 100−40=60%이고 나:다=1:2이므로 나는 전체의 60÷3=20%입니다. 나의 넓이 80 m²가 전체의 20%이므로 전체는 80÷0.2=400 m²입니다. 가의 넓이는 400×0.4=160 m²입니다.</p>`);
  add(27, 117, "나오는 양과 새는 양의 비로 채워지는 물의 양", `<p>10분에 63 L의 물이 나오는 수도로 물탱크를 채우려고 하는데 탱크에 구멍이 나서 물이 샙니다. 수도에서 나오는 물의 양과 구멍으로 새는 물의 양의 비가 7:1이라고 할 때, 1시간 10분 후에 이 수조에는 몇 L의 물이 채워지겠나요? (처음 물탱크는 비어있습니다.)</p>`,
    "378 L", `<p>1시간 10분은 70분이므로 수도에서 나온 물은 63×7=441 L입니다. 나오는 양과 새는 양의 비가 7:1이므로 새는 물은 441÷7=63 L입니다. 채워진 물은 441−63=378 L입니다.</p>`);
  add(28, 117, "넓이가 주어진 직사각형 조각의 넓이의 합", `<p>큰 직사각형이 9개의 작은 직사각형으로 나누어져 있습니다. 이들 중에서 넓이가 5개가 다음 그림과 같을 때, ㉠+㉡+㉢+㉣의 값을 구하세요.</p>`
    + svg("0 0 505 240", 300, "큰 직사각형을 가로 3칸 세로 3칸으로 나눈 그림. 윗줄은 ㉠ cm², 27 cm², 15 cm², 가운데 줄은 12 cm², 18 cm², ㉡ cm², 아랫줄은 ㉢ cm², ㉣ cm², 5 cm²",
      `<rect x="5" y="5" width="493" height="228" fill="#eee" stroke="#111" stroke-width="3"/><path d="M151 5V233M359 5V233M5 93H498M5 163H498" stroke="#111" stroke-width="1.5"/>
<g font-size="22" fill="#111" text-anchor="middle" font-style="italic"><text x="78" y="57">㉠ cm²</text><text x="255" y="57">27cm²</text><text x="428" y="57">15cm²</text>
<text x="78" y="136">12cm²</text><text x="255" y="136">18cm²</text><text x="428" y="136">㉡ cm²</text>
<text x="78" y="206">㉢ cm²</text><text x="255" y="206">㉣ cm²</text><text x="428" y="206">5cm²</text></g>`),
    "43", `<p>윗줄에서 27 cm²와 15 cm²는 높이가 같으므로 가운데 칸과 오른쪽 칸의 가로의 비는 27:15=9:5이고, 가운데 줄에서 12 cm²와 18 cm²이므로 왼쪽 칸과 가운데 칸의 가로의 비는 12:18=2:3=6:9입니다. 가로를 왼쪽부터 6, 9, 5라 하면 윗줄의 높이는 27÷9=3, 가운데 줄의 높이는 18÷9=2, 아랫줄의 높이는 5÷5=1입니다. ㉠=6×3=18, ㉡=5×2=10, ㉢=6×1=6, ㉣=9×1=9이므로 ㉠+㉡+㉢+㉣=18+10+6+9=43입니다.</p>`);
  add(29, 117, "연비에서 한 그릇의 들이로 다른 그릇의 들이 구하기", `<p>다음은 ㉮, ㉯, ㉰ 세 그릇의 들이의 비를 나타낸 것입니다. ㉮ 그릇의 들이가 20 L일 때, ㉰ 그릇의 들이는 몇 L인가요?</p>`
    + box(`<span style="margin-right:3em">㉮:㉯=${ff(1, 5)}:${ff(1, 4)}</span><span>㉯:㉰=4:7</span>`),
    "43.75 L", `<p>㉮:㉯=${ff(1, 5)}:${ff(1, 4)}의 두 항에 20을 곱하면 4:5이고, ㉯를 4와 5의 최소공배수 20으로 맞추면 ㉮:㉯=16:20, ㉯:㉰=20:35이므로 ㉮:㉯:㉰=16:20:35입니다. ㉮가 20 L이면 비의 1에 해당하는 양은 20÷16=1.25 L이므로 ㉰는 35×1.25=43.75 L입니다.</p>`);
  add(30, 117, "사다리꼴의 변의 길이의 비로 넓이 구하기", `<p>다음 사다리꼴에서 ㉠과 ㉡의 길이의 비는 13:10이고, ㉡과 ㉢의 길이의 비는 2:3입니다. ㉢의 길이가 12 cm일 때 사다리꼴의 넓이는 몇 cm²인지 소수로 나타내세요.</p>`
    + svg("300 265 300 300", 250, "윗변 ㉠, 아랫변 ㉡, 높이 ㉢인 사다리꼴. 왼쪽 두 각은 직각",
      `<path d="M373 325H548L508 523H373Z" fill="none" stroke="#111" stroke-width="2"/>
<path d="M373 337H385V325" fill="none" stroke="#111" stroke-width="1.2"/><path d="M373 511H385V523" fill="none" stroke="#111" stroke-width="1.2"/>
<g stroke="#111" stroke-width="1.1" stroke-dasharray="2.5 2.5" fill="none"><path d="M373 325Q455 292 548 325"/><path d="M373 325Q320 425 373 523"/><path d="M373 523Q440 555 508 523"/></g>
<g font-size="16" fill="#111" text-anchor="middle"><circle cx="458" cy="299" r="12" fill="#fff" stroke="#111"/><text x="458" y="305">㉠</text><circle cx="341" cy="428" r="12" fill="#fff" stroke="#111"/><text x="341" y="434">㉢</text><circle cx="445" cy="548" r="12" fill="#fff" stroke="#111"/><text x="445" y="554">㉡</text></g>`),
    "110.4 cm²", `<p>㉡:㉢=2:3이고 ㉢이 12 cm이므로 ㉡=12÷3×2=8 cm입니다. ㉠:㉡=13:10이므로 ㉠=8÷10×13=10.4 cm입니다. ㉠과 ㉡이 평행한 두 변이고 높이가 ㉢이므로 넓이는 (10.4+8)×12÷2=110.4 cm²입니다.</p>`);
  add(31, 117, "평행선 사이 도형의 넓이의 비로 사다리꼴의 두 변의 비 구하기", `<p>직선 가와 직선 나는 서로 평행합니다. 직사각형 ㉮와 삼각형 ㉯의 넓이의 비는 4:3이고, 삼각형 ㉯와 사다리꼴 ㉰의 넓이의 비는 5:8입니다. 사다리꼴 ㉰의 윗변의 길이와 아랫변의 길이의 비를 간단한 자연수의 비로 나타내세요.</p>`
    + svg("130 330 700 220", 560, "평행한 두 직선 가와 나 사이에 직사각형 ㉮, 삼각형 ㉯, 사다리꼴 ㉰가 있고 ㉮의 밑변은 8 cm, ㉰의 윗변은 6 cm인 그림",
      `<path d="M175 368H810M175 508H810" stroke="#111" stroke-width="1.5"/>
<rect x="228" y="368" width="102" height="140" fill="#ddd" stroke="#111" stroke-width="1.5"/>
<path d="M428 368L395 508H543Z" fill="#eee" stroke="#111" stroke-width="1.5"/>
<path d="M604 368H680L768 508H604Z" fill="#999" stroke="#111" stroke-width="1.5"/>
<g stroke="#111" stroke-width="1.1" stroke-dasharray="2.5 2.5" fill="none"><path d="M228 510Q279 538 330 510"/><path d="M604 368Q642 342 680 368"/></g>
<g font-size="18" fill="#111" text-anchor="middle"><text x="279" y="545">8 cm</text><text x="642" y="346">6 cm</text><text x="279" y="447">㉮</text><text x="447" y="471">㉯</text><text x="662" y="447">㉰</text></g>
<g font-size="19" fill="#111"><text x="140" y="375">가</text><text x="140" y="515">나</text></g>`),
    "5:11", `<p>세 도형의 높이는 두 평행선 사이의 거리로 모두 같습니다. 높이를 △ cm라 하면 ㉮의 넓이는 8×△이고, ㉮:㉯=4:3이므로 ㉯의 넓이는 6×△입니다. ㉯:㉰=5:8이므로 ㉰의 넓이는 6×△×${ff(8, 5)}=9.6×△입니다. ㉰의 아랫변을 □ cm라 하면 (6+□)×△÷2=9.6×△이므로 □=13.2이고, 윗변과 아랫변의 비는 6:13.2=5:11입니다.</p>`);
  // ---------- 2. 비례식의 성질 (PDF 118쪽) ----------
  add(32, 118, "꽃병 그림에서 길이의 비로 두 길이의 합 구하기", `<p>오른쪽 그림에서 ㉠과 ㉡의 길이의 비는 2:11이고, ㉢의 길이는 ㉡의 길이의 ${ff(18, 55)}입니다. ㉢의 길이가 9 cm일 때 ㉠과 ㉡의 길이의 합은 몇 cm인지 소수로 나타내세요.</p>`
    + svg("540 50 260 380", 190, "꽃병 그림. 입구의 너비가 ㉠, 높이가 ㉡, 바닥의 너비가 ㉢",
      `<path d="M630 100H675L678 112C700 120 742 150 745 195C748 250 700 300 690 340C690 360 700 372 702 380H608C610 372 620 360 618 340C605 300 565 250 568 195C570 150 610 120 628 112Z" fill="#1d1d1d" stroke="#111" stroke-width="1.5"/>
<g stroke="#111" stroke-width="1.3" fill="none"><path d="M630 78H675"/><path d="M630 72V84M675 72V84"/><path d="M752 100V382"/><path d="M745 100H759M745 382H759"/><path d="M608 395H702"/><path d="M608 389V401M702 389V401"/></g><g fill="#111"><path d="M752 100l-3.5 9h7zM752 382l-3.5-9h7zM608 395l9-3.5v7zM702 395l-9-3.5v7zM630 78l8-3v6zM675 78l-8-3v6z"/></g>
<g font-size="15" fill="#111" text-anchor="middle"><circle cx="653" cy="62" r="11" fill="#fff" stroke="#111"/><text x="653" y="67.5">㉠</text><circle cx="768" cy="240" r="11" fill="#fff" stroke="#111"/><text x="768" y="245.5">㉡</text><circle cx="653" cy="412" r="11" fill="#fff" stroke="#111"/><text x="653" y="417.5">㉢</text></g>`),
    "32.5 cm", `<p>㉢=㉡×${ff(18, 55)}=9 cm이므로 ㉡=9÷18×55=27.5 cm입니다. ㉠:㉡=2:11이므로 ㉠=27.5÷11×2=5 cm입니다. ㉠과 ㉡의 길이의 합은 5+27.5=32.5 cm입니다.</p>`);
  add(33, 118, "비와 조건이 주어진 두 자연수의 합", `<p>두 자연수 가와 나가 있습니다. 가와 나의 비는 5:3이고 가에 25를 더한 수는 나에서 25를 뺀 후 2배 한 수와 같습니다. 두 수 가와 나의 합을 구하세요.</p>`,
    "600", `<p>가=5×△, 나=3×△라 하면 가+25=5×△+25이고 (나−25)×2=6×△−50입니다. 5×△+25=6×△−50에서 △=75이므로 가=375, 나=225입니다. 두 수의 합은 375+225=600입니다.</p>`);
  add(34, 118, "백분율과 넓이의 배 관계로 두 도시의 넓이의 비", `<p>㉮ 도시 전체의 78%와 ㉯ 도시 전체의 36%는 산입니다. ㉮ 도시의 산의 넓이가 ㉯ 도시의 산의 넓이의 2배일 때, ㉮ 도시와 ㉯ 도시의 넓이의 비를 간단한 자연수의 비로 나타내세요.</p>`,
    "12:13", `<p>㉮ 도시의 산의 넓이는 ㉮×0.78, ㉯ 도시의 산의 넓이는 ㉯×0.36이고 ㉮×0.78=㉯×0.36×2=㉯×0.72입니다. ㉮:㉯=0.72:0.78이고 두 항에 100을 곱해 6으로 나누면 12:13입니다.</p>`);
  add(35, 118, "전체와 여학생의 증가율로 남학생의 증가율 구하기", `<p>여학생 수와 남학생 수의 비가 11:9인 학교가 있습니다. 6년 후 이 학교의 전체 학생 수는 12.15% 증가하고, 여학생 수는 9% 증가한다면 남학생 수는 몇 % 증가하겠나요?</p>`,
    "16 %", `<p>여학생 수를 11×△, 남학생 수를 9×△라 하면 전체는 20×△입니다. 전체 증가량은 20×△×0.1215=2.43×△이고 여학생 증가량은 11×△×0.09=0.99×△이므로 남학생 증가량은 2.43×△−0.99×△=1.44×△입니다. 남학생 수 9×△에 대한 증가량의 비율은 1.44÷9=0.16이므로 16% 증가합니다.</p>`);
  add(36, 118, "축척을 이용해 지도 속 밭의 실제 넓이 구하기", `<p>지도에서의 길이와 실제 거리의 비를 축척이라 한다. 다음 지도의 축척은 1:25000이다. 이 지도에 그려진 직사각형 모양의 밭의 길이를 재어 보니 가로는 3.8 cm이고, 세로는 2.4 cm였다. 밭의 실제 넓이는 몇 km²인지 소수로 나타내세요.</p>`
    + svg("240 335 290 220", 270, "지도 안에 직사각형 모양의 밭이 있고 가로는 3.8 cm, 세로는 2.4 cm로 표시된 그림",
      `<rect x="245" y="343" width="275" height="205" fill="#d9d9d9" stroke="#111" stroke-width="2.5"/>
<path d="M255 352H348V395H255Z M360 352H455V400H360Z M470 352H512V400H470Z" fill="#bdbdbd" stroke="#555" stroke-width="1"/>
<path d="M254 425H278V540H254Z M290 520H330V540H290Z M345 520H405V540H345Z" fill="#bdbdbd" stroke="#555" stroke-width="1"/>
<path d="M430 415H512V438H430Z M470 505H512V540H470Z" fill="#bdbdbd" stroke="#555" stroke-width="1"/>
<rect x="283" y="420" width="135" height="85" fill="#fff" stroke="#111" stroke-width="1.2"/>
<g stroke="#444" stroke-width="1" fill="none"><path d="M300 440v8M300 444h-3M300 444h3M338 436v8M334 440h8M380 442v8M376 446h8M318 470v8M314 474h8M352 468v8M348 472h8M398 462v8M394 466h8M330 492v8M326 496h8M375 490v8M371 494h8"/></g>
<g stroke="#111" stroke-width="1.1" stroke-dasharray="2.5 2.5" fill="none"><path d="M283 420Q350 400 418 420"/><path d="M418 420Q440 462 418 505"/></g>
<g font-size="14" fill="#111" stroke="#d9d9d9" stroke-width="3" paint-order="stroke" text-anchor="middle"><text x="350" y="416">3.8 cm</text><text x="468" y="470">2.4 cm</text></g>`),
    "0.57 km²", `<p>실제 가로는 3.8×25000=95000 cm=0.95 km이고, 실제 세로는 2.4×25000=60000 cm=0.6 km입니다. 밭의 실제 넓이는 0.95×0.6=0.57 km²입니다.</p>`);
  add(37, 118, "동전 개수의 비와 금액으로 50원짜리 동전의 개수 구하기", `<p>영민이의 저금통에는 50원짜리 동전과 100원짜리 동전만 들어있습니다. 이 동전을 꺼내어 개수를 세어 보니 50원짜리 동전 개수와 100원짜리 동전 개수의 비가 4:3이었고 합한 돈의 액수는 10000원이었습니다. 50원짜리 동전은 몇 개인가요?</p>`,
    "80개", `<p>50원짜리를 4×△개, 100원짜리를 3×△개라 하면 금액은 50×4×△+100×3×△=500×△원입니다. 500×△=10000이므로 △=20이고 50원짜리 동전은 4×20=80개입니다.</p>`);
  add(38, 118, "같은 이율일 때 원금의 비로 받는 금액 구하기", `<p>동미와 미현이는 이율이 같은 예금통장에 같은 기간 동안 예금하였습니다. 동미는 120만 원을 예금하였고, 미현이는 동미의 ${mx(2, 1, 4)}배를 예금하였습니다. 동미가 원금과 이자를 합하여 128만 원을 받았다면, 미현이는 원금과 이자를 합하여 얼마를 받을 수 있겠나요?</p>`,
    "288만 원", `<p>이율과 기간이 같으므로 원금과 이자의 합은 원금에 비례합니다. 미현이의 원금은 120×${mx(2, 1, 4)}=270만 원이고, 동미는 원금 120만 원이 128만 원이 되었으므로 원금의 128÷120=${ff(16, 15)}배를 받습니다. 미현이가 받을 금액은 270×${ff(16, 15)}=288만 원입니다.</p>`);
  add(39, 118, "일정한 빠르기로 달릴 때 같은 시각의 위치의 비", `<p>세호, 주헌, 제이 세 명이 500 m 달리기를 합니다. 세호가 결승점을 지날 때 주헌이는 450 m 지점을 지나고 제이는 480 m 지점을 지났습니다. 주헌이와 제이가 일정한 빠르기로 계속 달린다면 제이가 결승점을 지날 때 주헌이는 몇 m 지점을 지나겠나요?</p>`,
    "468.75 m", `<p>같은 시간 동안 주헌이와 제이가 달린 거리의 비는 450:480=15:16입니다. 제이가 결승점까지 500 m를 달리는 동안 주헌이가 달린 거리를 □ m라 하면 □:500=15:16이므로 □×16=500×15입니다. □=7500÷16=468.75이므로 주헌이는 468.75 m 지점을 지납니다.</p>`);
  // ---------- 3. 비례식을 세워 풀기 (PDF 119쪽) ----------
  add(40, 119, "나이의 비율이 되는 해를 비례식으로 구하기", `<p>올해 민지의 나이는 12살이고, 아버지의 나이는 38살입니다. 민지와 아버지 나이의 비율이 ${ff(8, 21)}이 되는 가장 가까운 해는 몇 년 후인가요?</p>`,
    "4년 후", `<p>□년 후에 민지는 12+□살, 아버지는 38+□살이므로 (12+□):(38+□)=8:21입니다. 외항의 곱과 내항의 곱이 같으므로 (12+□)×21=(38+□)×8, 252+21×□=304+8×□이고 13×□=52입니다. □=4이므로 4년 후입니다.</p>`);
  add(41, 119, "주고받은 뒤의 비로 옮긴 공깃돌의 개수 구하기", `<p>문구점에서 산 공깃돌을 수정이는 21개, 은희는 19개씩 나누어 가졌습니다. 은희가 가지고 있는 공깃돌 몇 개를 수정이에게 주었더니 수정이와 은희의 공깃돌 수의 비가 5:3이 되었습니다. 은희가 수정이에게 준 공깃돌은 몇 개인가요?</p>`,
    "4개", `<p>공깃돌 전체는 21+19=40개이고 주고받아도 변하지 않습니다. 5:3이 되었을 때 수정이는 40×${ff(5, 8)}=25개이므로 은희가 준 공깃돌은 25−21=4개입니다. 확인하면 (21+4):(19−4)=25:15=5:3입니다.</p>`);
  add(42, 119, "옮긴 뒤의 비로 처음 물의 양 구하기", `<p>가, 나 2개의 물통에 3:1의 비로 물이 들어 있습니다. 가에서 물 250 cm³를 나로 옮겼더니 물의 비가 5:3이 되었습니다. 처음에 가에 들어있던 물은 몇 cm³였나요?</p>`,
    "1500 cm³", `<p>처음 가에 3×△, 나에 1×△가 있다고 하면 전체는 4×△이고 옮겨도 변하지 않습니다. 옮긴 뒤 가는 전체의 ${ff(5, 8)}이므로 4×△×${ff(5, 8)}=2.5×△이고, 옮긴 양은 3×△−2.5×△=0.5×△=250입니다. △=500이므로 처음 가에 들어있던 물은 3×500=1500 cm³입니다.</p>`);
  add(43, 119, "두 사람씩의 합과 비로 세 사람의 우표 수 구하기", `<p>예나, 준우, 민경이는 우표를 모으고 있습니다. 예나와 민경이가 모은 우표는 153장이고, 준우와 민경이가 모은 우표는 189장입니다. 예나와 준우가 모은 우표 장수의 비가 4:7일 때, 예나, 준우, 민경이가 모은 우표의 장수를 각각 구하세요.</p>`,
    "예나 48장, 준우 84장, 민경 105장", `<p>준우와 민경이의 합에서 예나와 민경이의 합을 빼면 준우−예나=189−153=36장입니다. 예나:준우=4:7이므로 비의 차 3이 36장이고 1은 12장입니다. 예나는 4×12=48장, 준우는 7×12=84장이고 민경이는 153−48=105장입니다.</p>`);
  add(44, 119, "개수의 합과 금액의 비로 동전의 개수 구하기", `<p>규석이는 100원짜리 동전과 50원짜리 동전을 합하여 40개 가지고 있습니다. 100원짜리 동전과 50원짜리 동전의 금액의 비가 6:7일 때, 100원짜리 동전은 몇 개 가지고 있나요?</p>`,
    "12개", `<p>100원짜리를 □개, 50원짜리를 40−□개라 하면 (100×□):(50×(40−□))=6:7입니다. 100×□×7=50×(40−□)×6에서 700×□=12000−300×□이므로 1000×□=12000이고 □=12입니다. 확인하면 금액이 1200원과 1400원이므로 6:7입니다.</p>`);
  add(45, 119, "전학 간 뒤의 비로 전체 학생 수 구하기", `<p>정민이네 학교 6학년 남학생과 여학생 수의 비는 17:13이었는데 남학생 4명이 전학 가서 남학생과 여학생 수의 비가 50:39가 되었습니다. 정민이네 학교 6학년 전체 학생 수는 모두 몇 명이 되었나요?</p>`,
    "356명", `<p>처음 남학생을 17×△명, 여학생을 13×△명이라 하면 전학 후 (17×△−4):(13×△)=50:39입니다. (17×△−4)×39=13×△×50에서 663×△−156=650×△이므로 13×△=156이고 △=12입니다. 전학 후 남학생은 17×12−4=200명, 여학생은 13×12=156명이므로 모두 200+156=356명입니다.</p>`);
  add(46, 119, "구슬을 준 뒤의 비로 처음 구슬 수 구하기", `<p>세민이와 형규가 가진 구슬 개수의 비는 5:4입니다. 세민이가 구슬 8개를 형규에게 주었더니 세민이와 형규가 가진 구슬 개수의 비가 1:2가 되었습니다. 처음에 세민이가 가지고 있던 구슬은 몇 개인가요?</p>`,
    "20개", `<p>처음 세민이를 5×△개, 형규를 4×△개라 하면 (5×△−8):(4×△+8)=1:2입니다. (5×△−8)×2=4×△+8에서 10×△−16=4×△+8이므로 6×△=24이고 △=4입니다. 처음 세민이의 구슬은 5×4=20개입니다.</p>`);
  add(47, 119, "사과와 배를 바꾼 뒤의 비로 처음 사과의 개수 구하기", `<p>상자 안에 사과와 배가 2:5의 비율로 들어있습니다. 상자 안에 들어있는 배 5개를 사과 5개로 바꾸어 넣으면 사과와 배는 3:5의 비가 됩니다. 처음 상자 안에 들어있던 사과는 몇 개인가요?</p>`,
    "16개", `<p>처음 사과를 2×△개, 배를 5×△개라 하면 바꾼 뒤 사과는 2×△+5개, 배는 5×△−5개이므로 (2×△+5):(5×△−5)=3:5입니다. (2×△+5)×5=(5×△−5)×3에서 10×△+25=15×△−15이므로 5×△=40이고 △=8입니다. 처음 사과는 2×8=16개입니다.</p>`);
  // ---------- 3. 비례식을 세워 풀기 (PDF 120쪽) ----------
  add(48, 120, "같은 양을 덜어낸 뒤의 비로 처음 물의 양 구하기", `<p>물이 가득 들어있는 주전자 ㉮와 ㉯의 들이의 비는 4:5입니다. 두 주전자에 들어있던 물을 0.2 L씩 덜어냈더니 ㉮와 ㉯의 물의 양의 비가 2:5가 되었습니다. 주전자 ㉮에 처음 들어있던 물의 양은 몇 L인가요?</p>`,
    "0.24 L", `<p>㉮의 처음 물의 양을 4×△ L, ㉯를 5×△ L라 하면 (4×△−0.2):(5×△−0.2)=2:5입니다. (4×△−0.2)×5=(5×△−0.2)×2에서 20×△−1=10×△−0.4이므로 10×△=0.6이고 △=0.06입니다. ㉮에 처음 들어있던 물은 4×0.06=0.24 L입니다.</p>`);
  add(49, 120, "같은 길이만큼 늘린 직사각형의 비와 넓이로 처음 가로 구하기", `<p>가로와 세로의 비가 3:5인 직사각형이 있습니다. 이 직사각형의 가로와 세로를 각각 같은 길이만큼씩 늘렸더니 가로와 세로의 비가 7:9가 되었고, 넓이는 252 cm²가 되었습니다. 처음 직사각형의 가로의 길이는 몇 cm인가요?</p>`,
    "6 cm", `<p>늘린 뒤의 가로를 7×□ cm, 세로를 9×□ cm라 하면 넓이가 7×□×9×□=63×□×□=252이므로 □×□=4, □=2입니다. 그러므로 늘린 뒤의 가로는 14 cm, 세로는 18 cm이고 둘의 차는 4 cm입니다. 같은 길이만큼 늘려도 가로와 세로의 차는 변하지 않으므로 처음 가로 3×△와 세로 5×△의 차 2×△=4에서 △=2이고, 처음 가로는 3×2=6 cm입니다.</p>`);
  add(50, 120, "불합격한 비율과 합격자의 비로 합격한 학생 수 구하기", `<p>수학 경시 대회에 참가할 학생을 선발하는 시험에 남학생이 여학생보다 240명 더 많이 응시하였습니다. 응시한 학생 중 남학생의 90%, 여학생의 96%가 불합격하여 합격한 남학생과 여학생 수의 비는 4:1이 되었습니다. 합격한 학생은 모두 몇 명인가요?</p>`,
    "80명", `<p>합격한 학생은 남학생이 응시한 남학생의 10%, 여학생이 응시한 여학생의 4%입니다. 응시한 여학생을 □명이라 하면 응시한 남학생은 □+240명이므로 (□+240)×0.1:□×0.04=4:1이고 (□+240)×0.1=□×0.16입니다. 0.1×□+24=0.16×□이므로 □=400이고, 합격한 남학생은 640×0.1=64명, 여학생은 400×0.04=16명이므로 모두 64+16=80명입니다.</p>`);
  add(51, 120, "맞힌 문제와 틀린 문제의 비로 푼 문제 수 구하기", `<p>수학 문제집에서 민수와 정희가 푼 문제 수의 비는 6:5입니다. 민수와 정희가 푼 문제 중에서 맞힌 문제 수의 비는 2:1이며 틀린 문제 수의 비는 2:3입니다. 민수가 맞힌 문제가 40개라면 민수가 푼 문제는 모두 몇 개인가요?</p>`,
    "60개", `<p>민수가 맞힌 문제가 40개이므로 맞힌 문제 수의 비 2:1에서 정희가 맞힌 문제는 20개입니다. 민수가 틀린 문제를 2×□개라 하면 정희가 틀린 문제는 3×□개이고 푼 문제 수의 비가 6:5이므로 (40+2×□):(20+3×□)=6:5입니다. 5×(40+2×□)=6×(20+3×□)에서 200+10×□=120+18×□이므로 □=10입니다. 민수가 푼 문제는 40+2×10=60개입니다.</p>`);
  add(52, 120, "수면 위로 나온 막대의 비가 변한 뒤 늘어난 연못의 깊이", `<p>연못에 길고 짧은 두 개의 막대를 세웠더니 수면 위로 나온 막대 길이의 비가 3:1이었습니다. 그런데 비가 온 뒤 이 길이의 비가 9:2로 바뀌었습니다. 비 온 뒤 짧은 막대의 수면 위로 나온 부분이 4 cm라고 하면 비 온 뒤 연못 깊이는 몇 cm 늘어난 것인가요?</p>`,
    "3 cm", `<p>비 온 뒤 짧은 막대가 4 cm이고 비가 9:2이므로 긴 막대는 4÷2×9=18 cm입니다. 연못이 □ cm 깊어지면 두 막대가 모두 □ cm씩 잠기므로 비 오기 전에는 (18+□):(4+□)=3:1이었습니다. 18+□=3×(4+□)에서 18+□=12+3×□이므로 □=3입니다.</p>`);
  add(53, 120, "하루에 일정하게 느려지는 시계가 가리키는 시각", `<p>하루에 3분씩 일정하게 느려지는 시계가 있습니다. 어느 날 낮 12시에 정확한 시각을 맞추었다면 다음날 오후 8시에 이 시계가 가리키는 시각은 오후 몇 시 몇 분인가요?</p>`,
    "오후 7시 56분", `<p>낮 12시부터 다음날 오후 8시까지는 24+8=32시간입니다. 24시간에 3분씩 느려지므로 32시간 동안 느려지는 시간을 □분이라 하면 24:3=32:□이고 □=32×3÷24=4입니다. 다음날 오후 8시에 이 시계는 8시보다 4분 느린 오후 7시 56분을 가리킵니다.</p>`);
  add(54, 120, "늦어지는 시계와 빨라지는 시계가 가리키는 시각", `<p>1시간에 2분씩 늦어지는 시계 A와 1시간에 2분씩 빨라지는 시계 B가 있습니다. 어느 날 정오에 시계 A, B를 각각 12시로 맞추었습니다. 정오 이후 시계 A가 처음으로 4시 21분을 가리킬 때, 시계 B는 몇 시 몇 분을 가리키겠나요?</p>`,
    "4시 39분", `<p>실제로 60분이 지나는 동안 시계 A는 58분, 시계 B는 62분을 갑니다. 시계 A가 12시부터 4시 21분까지 4×60+21=261분을 갔으므로 실제로 흐른 시간을 □분이라 하면 60:58=□:261이고 □=261×60÷58=270분입니다. 그동안 시계 B가 간 시간을 △분이라 하면 60:62=270:△이고 △=270×62÷60=279분=4시간 39분이므로 시계 B는 4시 39분을 가리킵니다.</p>`);
  add(55, 120, "빨라지는 시계가 가리킬 때 정확한 시계의 시각", `<p>한서는 정확한 시계와 이상한 시계를 가지고 있습니다. 이상한 시계는 한 시간에 45초씩 빨라진다고 합니다. 한서는 어느 날 오전 11시에 정확한 시계와 이상한 시계를 각각 정확히 맞추어 놓았습니다. 다음날 이상한 시계가 오후 2시를 가리킬 때, 정확한 시계는 오후 몇 시 몇 분을 가리키겠나요?</p>`,
    "오후 1시 40분", `<p>이상한 시계는 실제로 3600초가 지나는 동안 3645초를 가므로 (실제 시간):(이상한 시계가 간 시간)=3600:3645=80:81입니다. 오전 11시부터 다음날 오후 2시까지 이상한 시계가 간 시간은 27시간이므로 실제로 흐른 시간을 □시간이라 하면 80:81=□:27이고 □=27×80÷81=${ff(80, 3)}시간=26시간 40분입니다. 오전 11시에서 26시간 40분 뒤는 다음날 오후 1시 40분입니다.</p>`);
  // ---------- 4. 연비 (PDF 121쪽) ----------
  add(56, 121, "곱의 관계로 주어진 세 수의 연비", `<p>다음을 보고 ㉮:㉯:㉰를 간단한 자연수의 연비로 나타내세요.</p><p style="padding-left:2em">㉮×5=㉯×3, ㉯×8=㉰×7</p>`,
    "21:35:40", `<p>㉮×5=㉯×3이므로 ㉮:㉯=3:5이고, ㉯×8=㉰×7이므로 ㉯:㉰=7:8입니다. ㉯의 비 5와 7의 최소공배수 35에 맞추면 ㉮:㉯=21:35, ㉯:㉰=35:40이므로 ㉮:㉯:㉰=21:35:40입니다.</p>`);
  add(57, 121, "분수의 곱이 같은 세 수의 연비", `<p>다음을 보고 ㉮:㉯:㉰를 간단한 자연수의 연비로 나타내세요.</p><p style="padding-left:2em">㉮×${ff(1, 4)}=㉯×${ff(1, 5)}, ㉯×${ff(1, 2)}=㉰×${ff(1, 3)}</p>`,
    "8:10:15", `<p>㉮×${ff(1, 4)}=㉯×${ff(1, 5)}이므로 ㉮:㉯=${ff(1, 5)}:${ff(1, 4)}=4:5이고, ㉯×${ff(1, 2)}=㉰×${ff(1, 3)}이므로 ㉯:㉰=${ff(1, 3)}:${ff(1, 2)}=2:3입니다. ㉯의 비 5와 2의 최소공배수 10에 맞추면 ㉮:㉯=8:10, ㉯:㉰=10:15이므로 ㉮:㉯:㉰=8:10:15입니다.</p>`);
  add(58, 121, "연비를 이용해 비례식의 □와 △ 구하기", `<p>가:나=40:□, 나:다=28:△ 일 때, 가:나:다=32:12:15입니다. □+△의 값을 구하세요.</p>`,
    "50", `<p>가:나=32:12이므로 40:□=32:12에서 □=40×12÷32=15입니다. 나:다=12:15이므로 28:△=12:15에서 △=28×15÷12=35입니다. 따라서 □+△=15+35=50입니다.</p>`);
  add(59, 121, "곱이 같은 세 수의 연비", `<p>${mx(2, 1, 3)}×㉠=2×㉡=0.75×㉢이라 할 때 ㉠:㉡:㉢을 간단한 자연수의 연비로 나타내세요.</p>`,
    "18:21:56", `<p>곱이 같으면 곱하는 수의 비가 거꾸로이므로 ${mx(2, 1, 3)}=${ff(7, 3)}, 2, 0.75=${ff(3, 4)}의 역수의 비인 ㉠:㉡:㉢=${ff(3, 7)}:${ff(1, 2)}:${ff(4, 3)}입니다. 세 분수의 분모 7, 2, 3의 최소공배수 42를 곱하면 18:21:56입니다.</p>`);
  add(60, 121, "이어진 비로 처음 항과 끝 항의 비 구하기", `<p>다음에서 ㉮와 ㉲를 간단한 자연수의 비로 나타내세요.</p><p style="padding-left:2em">㉮:㉯=5:2, ㉯:㉰=3:4,<br>㉰:㉱=7:2, ㉱:㉲=4:5</p>`,
    "21:4", `<p>㉯를 2와 3의 최소공배수 6에 맞추면 ㉮:㉯=15:6, ㉯:㉰=6:8이므로 ㉮:㉯:㉰=15:6:8입니다. ㉰를 8과 7의 최소공배수 56에 맞추면 ㉮:㉯:㉰=105:42:56이고 ㉰:㉱=56:16입니다. ㉱를 16과 4의 최소공배수 16에 맞추면 ㉱:㉲=16:20이므로 ㉮:㉲=105:20이고 5로 나누면 21:4입니다.</p>`);
  add(61, 121, "합의 배로 주어진 세 수의 연비", `<p>㉮:㉯=3:4이고 ㉯는 ㉮와 ㉰의 합의 0.4배일 때, ㉮, ㉯, ㉰의 연비를 간단한 자연수의 연비로 나타내세요.</p>`,
    "3:4:7", `<p>㉮=3×△, ㉯=4×△라 하면 ㉯=(㉮+㉰)×0.4이므로 ㉮+㉰=4×△÷0.4=10×△입니다. ㉰=10×△−3×△=7×△이므로 ㉮:㉯:㉰=3:4:7입니다.</p>`);
  add(62, 121, "세 그릇의 들이의 비에서 한 그릇의 들이로 다른 그릇의 들이 구하기", `<p>가, 나, 다 세 그릇의 들이의 비가 다음과 같습니다. 나 그릇의 들이가 12 L일 때, 다 그릇의 들이는 몇 L인가요?</p>`
    + box(`<span style="margin-right:3em">가:나=0.25:1.2</span><span>가:다=${ff(1, 5)}:${ff(3, 8)}</span>`),
    "4 11/16 L", `<p>가:나=0.25:1.2=25:120=5:24이고 가:다=${ff(1, 5)}:${ff(3, 8)}=8:15입니다. 가의 비 5와 8의 최소공배수 40에 맞추면 가:나=40:192, 가:다=40:75이므로 가:나:다=40:192:75입니다. 나가 12 L이면 비의 1에 해당하는 양은 12÷192=${ff(1, 16)} L이므로 다는 75×${ff(1, 16)}=${mx(4, 11, 16)} L입니다.</p>`);
  add(63, 121, "비와 최소공배수의 조건으로 세 자연수의 합 구하기", `<p>다음 조건을 모두 만족하는 서로 다른 세 자연수 ㉠, ㉡, ㉢이 있습니다. ㉠+㉡+㉢의 값을 구하세요.</p><p style="padding-left:2em">㉠:㉢=5:2, ㉡:㉢=3:1<br>(㉠, ㉡, ㉢의 최소공배수)=120</p>`,
    "52", `<p>㉡:㉢=3:1=6:2이므로 ㉠:㉡:㉢=5:6:2이고 ㉠=5×△, ㉡=6×△, ㉢=2×△라 할 수 있습니다. 5, 6, 2의 최소공배수는 30이므로 세 수의 최소공배수는 30×△=120이고 △=4입니다. 세 수는 20, 24, 8이므로 ㉠+㉡+㉢=20+24+8=52입니다.</p>`);
  // ---------- 4. 연비 (PDF 122쪽) ----------
  add(64, 122, "분수·백분율로 주어진 세 수와 최소공배수로 합 구하기", `<p>세 수 ㉠, ㉡, ㉢이 있습니다. ㉠의 ${ff(2, 3)}는 ㉡의 ${ff(1, 4)}과 같고, ㉢은 ㉡의 25%와 같습니다. 세 수의 최소공배수가 384일 때, ㉠+㉡+㉢의 값을 구하세요.</p>`,
    "208", `<p>㉠×${ff(2, 3)}=㉡×${ff(1, 4)}이므로 ㉠:㉡=${ff(1, 4)}:${ff(2, 3)}=3:8이고, ㉢=㉡×0.25이므로 ㉡:㉢=4:1=8:2입니다. 따라서 ㉠:㉡:㉢=3:8:2이고 ㉠=3×△, ㉡=8×△, ㉢=2×△입니다. 3, 8, 2의 최소공배수가 24이므로 24×△=384, △=16이고 ㉠+㉡+㉢=13×16=208입니다.</p>`);
  add(65, 122, "한 바퀴 도는 데 걸리는 시간으로 걷는 빠르기의 연비", `<p>수진, 창렬, 은아가 원 모양의 호수 둘레를 일정한 빠르기로 걷고 있습니다. 호수를 한 바퀴 도는 데 수진이는 24분, 창렬이는 15분, 은아는 30분이 걸린다고 합니다. 수진, 창렬, 은아가 걷는 빠르기를 간단한 자연수의 연비로 나타내세요.</p>`,
    "5:8:4", `<p>같은 거리를 걸을 때 빠르기는 걸리는 시간에 반비례하므로 빠르기의 비는 ${ff(1, 24)}:${ff(1, 15)}:${ff(1, 30)}입니다. 24, 15, 30의 최소공배수 120을 곱하면 5:8:4입니다.</p>`);
  add(66, 122, "나이의 비가 되는 해의 세 사람의 나이의 연비", `<p>올해 아버지, 원호, 동생의 나이는 각각 43살, 13살, 8살입니다. 아버지와 원호의 나이의 비가 8:5가 되는 해 세 사람 나이를 간단한 자연수의 연비로 나타내세요.</p>`,
    "16:10:9", `<p>□년 후에 아버지는 43+□살, 원호는 13+□살이므로 (43+□):(13+□)=8:5입니다. (43+□)×5=(13+□)×8에서 215+5×□=104+8×□이므로 3×□=111, □=37입니다. 그때 세 사람의 나이는 80살, 50살, 45살이므로 80:50:45이고 5로 나누면 16:10:9입니다.</p>`);
  add(67, 122, "정사각형을 나눈 직사각형의 넓이의 비로 한 부분의 넓이 구하기", `<p>다음 그림과 같이 정사각형을 4개의 직사각형으로 나누었더니 가와 나의 넓이의 비가 2:5, 가와 라의 넓이의 비가 3:5가 되었습니다. 정사각형의 넓이가 175 cm²라고 할 때, 다의 넓이는 몇 cm²인가요?</p>`
    + svg("450 55 315 315", 230, "정사각형을 가로선과 세로선으로 나누어 왼쪽 위가 가, 오른쪽 위가 나, 왼쪽 아래가 다, 오른쪽 아래가 라인 그림",
      `<rect x="463" y="67" width="289" height="288" fill="none" stroke="#111" stroke-width="2"/><path d="M521 67V355M463 243H752" stroke="#111" stroke-width="1.5" stroke-dasharray="3 3"/>
<g font-size="22" fill="#111" text-anchor="middle"><text x="491" y="164">가</text><text x="640" y="164">나</text><text x="491" y="306">다</text><text x="640" y="306">라</text></g>`),
    "20 cm²", `<p>가와 나는 높이가 같은 직사각형이므로 가로의 비가 2:5이고, 가를 2×△라 하면 나는 5×△입니다. 가:라=3:5이므로 라는 2×△×${ff(5, 3)}=${ff(10, 3)}×△입니다. 다와 라도 높이가 같고 가로의 비가 가:나와 같은 2:5이므로 다=라×${ff(2, 5)}=${ff(10, 3)}×△×${ff(2, 5)}=${ff(4, 3)}×△입니다. 네 넓이의 합이 175이므로 (2+5+${ff(10, 3)}+${ff(4, 3)})×△=${ff(35, 3)}×△=175이고 △=15입니다. 따라서 다의 넓이는 ${ff(4, 3)}×15=20 cm²입니다.</p>`);
  add(68, 122, "분수의 비로 주어진 책의 권수로 한 사람의 권수 구하기", `<p>민석, 홍기, 연준이가 한 달 동안 읽은 책의 권수의 비는 ${ff(1, 2)}:${ff(4, 3)}:${ff(5, 6)}입니다. 민석이와 홍기가 읽은 책이 33권일 때, 연준이가 읽은 책은 몇 권인가요?</p>`,
    "15권", `<p>${ff(1, 2)}:${ff(4, 3)}:${ff(5, 6)}의 세 항에 6을 곱하면 3:8:5입니다. 민석이와 홍기가 읽은 책은 비의 3+8=11에 해당하므로 33권이면 비의 1은 33÷11=3권입니다. 연준이가 읽은 책은 5×3=15권입니다.</p>`);
  add(69, 122, "사각형의 네 각의 크기의 연비로 한 각의 크기 구하기", `<p>다음의 사각형에서 ㉠, ㉡, ㉣의 크기의 연비는 8:3:4이고 ㉢은 ㉡의 250%입니다. ㉠의 크기를 구하세요.</p>`
    + svg("270 200 310 190", 250, "네 각 ㉠, ㉡, ㉢, ㉣이 표시된 사각형",
      `<path d="M415 218L562 232L487 365L288 365Z" fill="none" stroke="#111" stroke-width="1.5"/>
${angleArc([415, 218], [288, 365], [562, 232], 17)}${angleArc([562, 232], [415, 218], [487, 365], 17)}${angleArc([487, 365], [562, 232], [288, 365], 17)}${angleArc([288, 365], [487, 365], [415, 218], 22)}
<g font-size="15" fill="#111" text-anchor="middle"><text x="428" y="254">㉠</text><text x="527" y="252">㉣</text><text x="452" y="352">㉢</text><text x="331" y="352">㉡</text></g>`),
    "128°", `<p>㉢은 ㉡의 250%이므로 ㉡을 3이라 하면 ㉢은 3×2.5=7.5입니다. 그러면 ㉠:㉡:㉣:㉢=8:3:4:7.5이고 비의 합은 8+3+4+7.5=22.5입니다. 사각형의 네 각의 크기의 합은 360°이므로 ㉠=360°×${ff(8, "22.5")}=128°입니다.</p>`);
  add(70, 122, "직사각형을 나눈 두 사다리꼴의 넓이의 비", `<p>다음 그림은 직사각형 ㄱㄴㄷㄹ을 ㉮, ㉯ 두 개의 사다리꼴로 나눈 것입니다. 선분 ㄱㅁ과 선분 ㄹㅁ의 비는 2:5이고, 선분 ㄹㅁ과 선분 ㅂㄷ의 비는 2:1일 때, 사다리꼴 ㉮와 ㉯의 넓이의 비를 간단한 자연수의 비로 나타내세요.</p>`
    + svg("240 315 390 215", 330, "직사각형 ㄱㄴㄷㄹ에서 윗변 위의 점 ㅁ과 아랫변 위의 점 ㅂ을 이어 사다리꼴 ㉮와 ㉯로 나눈 그림",
      `<rect x="268" y="345" width="332" height="155" fill="none" stroke="#111" stroke-width="1.8"/><path d="M390 345L484 500" stroke="#111" stroke-width="1.6"/>
<g font-size="15" fill="#111" text-anchor="middle"><text x="258" y="340">ㄱ</text><text x="391" y="336">ㅁ</text><text x="611" y="340">ㄹ</text><text x="258" y="520">ㄴ</text><text x="485" y="520">ㅂ</text><text x="611" y="520">ㄷ</text><text x="350" y="428">㉮</text><text x="510" y="428">㉯</text></g>`),
    "13:15", `<p>ㄹㅁ을 10이라 하면 ㄱㅁ:ㄹㅁ=2:5에서 ㄱㅁ=4이고, ㄹㅁ:ㅂㄷ=2:1에서 ㅂㄷ=5입니다. 직사각형의 윗변과 아랫변이 같으므로 ㄱㄹ=ㄴㄷ=14이고 ㄴㅂ=14−5=9입니다. 높이가 같으므로 ㉮:㉯는 (윗변+아랫변)의 비이고 ㉮=(4+9), ㉯=(10+5)이므로 13:15입니다.</p>`);
  add(71, 122, "겹친 세 원에서 비율로 두 원의 넓이의 차 구하기", `<p>다음 그림과 같이 원 3개를 겹쳐 놓았더니 전체 넓이가 228 cm²가 되었습니다. 색칠한 부분의 넓이와 원 ㉮의 넓이, 원 ㉯의 넓이, 원 ㉰의 넓이의 비율이 각각 ${ff(1, 36)}, ${ff(1, 15)}, ${ff(1, 18)}입니다. 원 ㉯의 넓이가 전체 넓이의 ${ff(5, 19)}일 때, 원 ㉮와 원 ㉰의 넓이의 차는 몇 cm²인가요?</p>`
    + svg("545 100 250 330", 210, "세 원을 겹친 그림. 왼쪽 위의 원이 ㉯, 오른쪽 위의 원이 ㉰, 아래의 큰 원이 ㉮이고 세 원이 모두 겹친 부분이 색칠되어 있다",
      `<defs><clipPath id="u4p71a"><circle cx="625" cy="188" r="65"/></clipPath><clipPath id="u4p71b"><circle cx="719" cy="190" r="71"/></clipPath></defs>
<g clip-path="url(#u4p71a)"><g clip-path="url(#u4p71b)"><circle cx="672" cy="310" r="105" fill="#999"/></g></g>
<g fill="none" stroke="#111" stroke-width="1.6"><circle cx="625" cy="188" r="65"/><circle cx="719" cy="190" r="71"/><circle cx="672" cy="310" r="105"/></g>
<g font-size="16" fill="#111" text-anchor="middle"><text x="607" y="188">㉯</text><text x="748" y="175">㉰</text><text x="672" y="336">㉮</text></g>`),
    "72 cm²", `<p>원 ㉯의 넓이는 전체 넓이의 ${ff(5, 19)}이므로 228×${ff(5, 19)}=60 cm²입니다. 색칠한 부분은 원 ㉯의 ${ff(1, 15)}이므로 60÷15=4 cm²이고, 원 ㉮는 색칠한 부분의 36배인 4×36=144 cm², 원 ㉰는 18배인 4×18=72 cm²입니다. 원 ㉮와 원 ㉰의 넓이의 차는 144−72=72 cm²입니다.</p>`);
})(window);

} catch (e) { if (typeof reportError === "function") reportError(e); else setTimeout(() => { throw e; }, 0); }
