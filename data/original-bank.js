// AI original practice drafts. Not official examination questions.
const originalBank = [
  {
    "id": "original-structure-001",
    "slug": "structure",
    "source": "original",
    "questionNo": 1,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁與支承反力",
    "question": "一根跨距 6 m 的簡支梁，全跨承受 8 kN/m 均布載重。忽略梁自重且不考慮其他載重，梁的最大彎矩大小為何？",
    "options": [
      "24 kN·m",
      "48 kN·m",
      "36 kN·m",
      "72 kN·m"
    ],
    "answer": 2,
    "solution": "兩端反力各為 wL/2＝24 kN。彎矩在剪力為零的跨中最大：Mmax＝wL²/8＝8×6²/8＝36 kN·m。此式適用全跨均布載重的簡支梁，不能直接用於懸臂梁。",
    "explanation": "兩端反力各為 wL/2＝24 kN。彎矩在剪力為零的跨中最大：Mmax＝wL²/8＝8×6²/8＝36 kN·m。此式適用全跨均布載重的簡支梁，不能直接用於懸臂梁。",
    "optionExplanations": [
      "24 kN 是支承反力的數值，不能當成彎矩。",
      "48 是總載重的數值；總力的單位是 kN。",
      "正確：全跨均布載重簡支梁使用 wL²/8。",
      "72 kN·m 是把全部均布載重錯當成跨中集中力所求的 WL/4；其內力分布不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "beam_udl",
      "w": 8,
      "L": 6
    },
    "choiceValues": [
      24,
      48,
      36,
      72
    ]
  },
  {
    "id": "original-structure-002",
    "slug": "structure",
    "source": "original",
    "questionNo": 2,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁與支承反力",
    "question": "一根跨距 5 m 的簡支梁，距左支承 2 m 處有向下集中力 30 kN。忽略自重，左支承的向上反力為何？",
    "options": [
      "18 kN",
      "15 kN",
      "12 kN",
      "30 kN"
    ],
    "answer": 0,
    "solution": "對右支承取力矩：RA×5＝30×3，故 RA＝18 kN；再由垂直力平衡得 RB＝12 kN。集中力偏左，左反力應大於右反力，可作為檢核。",
    "explanation": "對右支承取力矩：RA×5＝30×3，故 RA＝18 kN；再由垂直力平衡得 RB＝12 kN。集中力偏左，左反力應大於右反力，可作為檢核。",
    "optionExplanations": [
      "正確：左反力為 30×(5－2)/5。",
      "只有集中力位於跨中時，反力才各為 15 kN。",
      "12 kN 是右支承反力，左右距離不可對調。",
      "兩支承合計才承擔 30 kN，不能全配給左端。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "reaction",
      "P": 30,
      "L": 5,
      "a": 2
    },
    "choiceValues": [
      18,
      15,
      12,
      30
    ]
  },
  {
    "id": "original-structure-003",
    "slug": "structure",
    "source": "original",
    "questionNo": 3,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁與支承反力",
    "question": "長度 3 m 的懸臂梁，在自由端承受向下 4 kN 集中力。忽略自重，固定端反力矩的大小為何？",
    "options": [
      "4 kN·m",
      "6 kN·m",
      "36 kN·m",
      "12 kN·m"
    ],
    "answer": 3,
    "solution": "以固定端取力矩，外力矩大小為 PL＝4×3＝12 kN·m，固定端須提供反方向的反力矩維持平衡。本題問大小，不使用不同教材的正負號慣例。",
    "explanation": "以固定端取力矩，外力矩大小為 PL＝4×3＝12 kN·m，固定端須提供反方向的反力矩維持平衡。本題問大小，不使用不同教材的正負號慣例。",
    "optionExplanations": [
      "4 kN 是集中力大小，缺少力臂。",
      "6 kN·m 是把總力 4 kN 改成沿全長均布後的力矩，不符合自由端集中力。",
      "36 是重複乘上長度，量綱也不再是力矩。",
      "正確：反力矩大小為集中力乘上全長力臂。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "cantilever",
      "P": 4,
      "L": 3
    },
    "choiceValues": [
      4,
      6,
      36,
      12
    ]
  },
  {
    "id": "original-structure-004",
    "slug": "structure",
    "source": "original",
    "questionNo": 4,
    "year": 0,
    "subject": "建築結構",
    "chapter": "軸力與變形",
    "question": "一均質直桿承受通過截面形心的軸向拉力 120 kN，截面積 600 mm²。於遠離載入端的區域，平均軸向正應力為何？",
    "options": [
      "20 MPa",
      "200 MPa",
      "72 MPa",
      "720 MPa"
    ],
    "answer": 1,
    "solution": "平均正應力 σ＝N/A。先換成 N：120 kN＝120000 N；σ＝120000/600＝200 N/mm²＝200 MPa。假設為形心軸力，不含偏心彎曲與端部應力集中。",
    "explanation": "平均正應力 σ＝N/A。先換成 N：120 kN＝120000 N；σ＝120000/600＝200 N/mm²＝200 MPa。假設為形心軸力，不含偏心彎曲與端部應力集中。",
    "optionExplanations": [
      "20 MPa 少了一個十倍因子，須檢查單位換算。",
      "正確：N 除以 mm² 得 N/mm²，即 MPa。",
      "不能把載重與面積相乘來求應力。",
      "此值不符合 120000/600 的商。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "axial_stress",
      "N": 120,
      "A": 600
    },
    "choiceValues": [
      20,
      200,
      72,
      720
    ]
  },
  {
    "id": "original-structure-005",
    "slug": "structure",
    "source": "original",
    "questionNo": 5,
    "year": 0,
    "subject": "建築結構",
    "chapter": "軸力與變形",
    "question": "一線彈性等截面桿長 2500 mm，截面積 1000 mm²，E＝200000 N/mm²，承受形心拉力 80 kN。忽略溫度效應，其伸長量為何？",
    "options": [
      "1 mm",
      "0.1 mm",
      "10 mm",
      "100 mm"
    ],
    "answer": 0,
    "solution": "等截面軸向伸長 δ＝NL/(EA)。N＝80000 N，故 δ＝80000×2500/(200000×1000)＝1 mm。所用 E、長度與面積均採 N、mm 制，且應維持線彈性。",
    "explanation": "等截面軸向伸長 δ＝NL/(EA)。N＝80000 N，故 δ＝80000×2500/(200000×1000)＝1 mm。所用 E、長度與面積均採 N、mm 制，且應維持線彈性。",
    "optionExplanations": [
      "正確：δ＝NL/(EA)＝1 mm。",
      "0.1 mm 與代入公式的商相差十倍。",
      "10 mm 通常來自漏掉面積或剛性的十倍因子。",
      "100 mm 不符合給定軸向剛性，不能只按長度比例猜測。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "axial_delta",
      "N": 80,
      "L": 2500,
      "E": 200000,
      "A": 1000
    },
    "choiceValues": [
      1,
      0.1,
      10,
      100
    ]
  },
  {
    "id": "original-structure-006",
    "slug": "structure",
    "source": "original",
    "questionNo": 6,
    "year": 0,
    "subject": "建築結構",
    "chapter": "截面與彎曲",
    "question": "矩形截面以寬 b、高 h 表示，繞通過形心且平行於寬邊的軸彎曲。若寬度不變、高度改成原來 2 倍，該軸截面慣性矩變成幾倍？",
    "options": [
      "2 倍",
      "4 倍",
      "8 倍",
      "16 倍"
    ],
    "answer": 2,
    "solution": "此彎曲軸的矩形慣性矩 I＝bh³/12，因此 I新/I舊＝2³＝8。高度是到彎曲軸垂直方向的尺寸，不能誤用面積隨高度線性增加的比例。",
    "explanation": "此彎曲軸的矩形慣性矩 I＝bh³/12，因此 I新/I舊＝2³＝8。高度是到彎曲軸垂直方向的尺寸，不能誤用面積隨高度線性增加的比例。",
    "optionExplanations": [
      "2 倍是面積的變化比例，不是此軸慣性矩。",
      "4 倍較接近截面模數隨高度平方的變化。",
      "正確：對應的高度出現在三次方。",
      "16 倍並非 b 不變、h 加倍時的結果。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "inertia_ratio",
      "factor": 2
    },
    "choiceValues": [
      2,
      4,
      8,
      16
    ]
  },
  {
    "id": "original-structure-007",
    "slug": "structure",
    "source": "original",
    "questionNo": 7,
    "year": 0,
    "subject": "建築結構",
    "chapter": "截面與彎曲",
    "question": "矩形梁截面寬 150 mm、高 300 mm，繞平行寬邊的形心軸承受彎矩 45 kN·m。在線彈性純彎曲假設下，最外緣正應力大小為何？",
    "options": [
      "10 MPa",
      "20 MPa",
      "30 MPa",
      "60 MPa"
    ],
    "answer": 1,
    "solution": "矩形截面模數 Z＝bh²/6＝150×300²/6＝2250000 mm³。M＝45000000 N·mm，因此 σmax＝M/Z＝20 N/mm²＝20 MPa。假設平截面、線彈性，且不另疊加軸力。",
    "explanation": "矩形截面模數 Z＝bh²/6＝150×300²/6＝2250000 mm³。M＝45000000 N·mm，因此 σmax＝M/Z＝20 N/mm²＝20 MPa。假設平截面、線彈性，且不另疊加軸力。",
    "optionExplanations": [
      "10 MPa 不是此截面模數對應的應力。",
      "正確：45×10⁶/2.25×10⁶＝20 MPa。",
      "不能將截面高度直接當作截面模數。",
      "此值未使用 Z＝bh²/6 的正確數值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "bending_stress",
      "M": 45,
      "b": 150,
      "h": 300
    },
    "choiceValues": [
      10,
      20,
      30,
      60
    ]
  },
  {
    "id": "original-structure-008",
    "slug": "structure",
    "source": "original",
    "questionNo": 8,
    "year": 0,
    "subject": "建築結構",
    "chapter": "柱與穩定",
    "question": "兩根理想歐拉柱的 E、I 與有效長度係數 K 相同。第二根柱的實際長度是第一根的 2 倍，且兩者均符合細長線彈性挫屈假設。第二根臨界載重為第一根的幾倍？",
    "options": [
      "1/8 倍",
      "2 倍",
      "1/2 倍",
      "1/4 倍"
    ],
    "answer": 3,
    "solution": "歐拉載重 Pcr＝π²EI/(KL)²。其他量固定時，長度加倍使分母成為 4 倍，因此臨界載重為原來 1/4。此模型不適用材料先降伏的短柱。",
    "explanation": "歐拉載重 Pcr＝π²EI/(KL)²。其他量固定時，長度加倍使分母成為 4 倍，因此臨界載重為原來 1/4。此模型不適用材料先降伏的短柱。",
    "optionExplanations": [
      "長度的影響是平方，而非三次方。",
      "柱更長並不會因此提高理想挫屈載重。",
      "1/2 忽略了長度在公式中的平方。",
      "正確：Pcr 與長度平方成反比。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "euler_length",
      "factor": 2
    },
    "choiceValues": [
      0.125,
      2,
      0.5,
      0.25
    ]
  },
  {
    "id": "original-structure-009",
    "slug": "structure",
    "source": "original",
    "questionNo": 9,
    "year": 0,
    "subject": "建築結構",
    "chapter": "柱與穩定",
    "question": "相同 E、I、實際長度的兩根理想歐拉柱，一根兩端鉸支（K＝1），另一根一端固定一端自由（K＝2）。鉸支柱的臨界載重是固定自由柱的幾倍？",
    "options": [
      "1/4 倍",
      "1/2 倍",
      "2 倍",
      "4 倍"
    ],
    "answer": 3,
    "solution": "Pcr 與 K² 成反比。鉸支柱／固定自由柱＝(2/1)²＝4。這是題目給定的理想端部條件；真實構架柱的有效長度須另判斷，不能任意套用。",
    "explanation": "Pcr 與 K² 成反比。鉸支柱／固定自由柱＝(2/1)²＝4。這是題目給定的理想端部條件；真實構架柱的有效長度須另判斷，不能任意套用。",
    "optionExplanations": [
      "此為比值方向顛倒的結果。",
      "忽略平方且將比值方向顛倒。",
      "有注意到 K 的差異，但漏了平方。",
      "正確：固定自由柱的有效長度是兩倍。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "euler_K",
      "K1": 1,
      "K2": 2
    },
    "choiceValues": [
      0.25,
      0.5,
      2,
      4
    ]
  },
  {
    "id": "original-structure-010",
    "slug": "structure",
    "source": "original",
    "questionNo": 10,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁的變形",
    "question": "兩根全跨均布載重簡支梁，w、E、I 相同，均採小變形 Euler–Bernoulli 梁模型。第二根跨距為第一根的 0.8 倍，其跨中最大撓度為原來的幾倍？",
    "options": [
      "0.64 倍",
      "0.4096 倍",
      "0.8 倍",
      "1.25 倍"
    ],
    "answer": 1,
    "solution": "均布載重簡支梁 δmax＝5wL⁴/(384EI)。故撓度比＝0.8⁴＝0.4096。此處保持的是每單位長度載重 w，不是總載重；兩種條件不可混用。",
    "explanation": "均布載重簡支梁 δmax＝5wL⁴/(384EI)。故撓度比＝0.8⁴＝0.4096。此處保持的是每單位長度載重 w，不是總載重；兩種條件不可混用。",
    "optionExplanations": [
      "0.64 是平方比例，不是本題的四次方。",
      "正確：在 w 固定時，撓度隨 L 四次方變化。",
      "0.8 是線性比例，未反映梁變形公式。",
      "跨距縮短而剛性、w 不變，不應增加撓度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "deflection_span",
      "factor": 0.8
    },
    "choiceValues": [
      0.64,
      0.4096,
      0.8,
      1.25
    ]
  },
  {
    "id": "original-structure-011",
    "slug": "structure",
    "source": "original",
    "questionNo": 11,
    "year": 0,
    "subject": "建築結構",
    "chapter": "受力分配",
    "question": "一剛性頂板由兩根並聯、等長且同材質的直柱支承，兩柱均僅作軸向變形，頂板保持水平。柱一面積為柱二的 2 倍，頂板總承受 90 kN。柱一分擔多少？",
    "options": [
      "60 kN",
      "45 kN",
      "30 kN",
      "90 kN"
    ],
    "answer": 0,
    "solution": "兩柱頂端位移相同，軸力依軸向勁度 EA/L 分配。柱一勁度是柱二的 2 倍，因此分擔總力的 2/3：90×2/3＝60 kN。題設頂板無轉角，才能使用共同位移假設。",
    "explanation": "兩柱頂端位移相同，軸力依軸向勁度 EA/L 分配。柱一勁度是柱二的 2 倍，因此分擔總力的 2/3：90×2/3＝60 kN。題設頂板無轉角，才能使用共同位移假設。",
    "optionExplanations": [
      "正確：共同位移下，軸力與軸向勁度成正比。",
      "平均分配只適用兩柱勁度相同。",
      "30 kN 是面積較小的柱二分擔值。",
      "兩柱都有勁度，不能讓柱一承受全部載重。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "parallel_columns",
      "total": 90,
      "ratio": 2
    },
    "choiceValues": [
      60,
      45,
      30,
      90
    ]
  },
  {
    "id": "original-structure-012",
    "slug": "structure",
    "source": "original",
    "questionNo": 12,
    "year": 0,
    "subject": "建築結構",
    "chapter": "桁架與穩定",
    "question": "一平面鉸接桁架有 6 個節點、9 根桿件、3 個支承反力分量。只依 m＋r＝2j 的數量檢查，哪一個結論最適當？",
    "options": [
      "已保證結構穩定且為靜定",
      "必定是超靜定結構",
      "滿足靜定穩定的必要數量條件，仍須檢查幾何與支承配置",
      "必定是可動機構"
    ],
    "answer": 2,
    "solution": "本題 9＋3＝2×6，符合平面桁架常用的數量必要條件，但數量相等不能排除局部機構、共線桿件或不當支承。仍須檢查桿件配置、約束獨立性與外部穩定。",
    "explanation": "本題 9＋3＝2×6，符合平面桁架常用的數量必要條件，但數量相等不能排除局部機構、共線桿件或不當支承。仍須檢查桿件配置、約束獨立性與外部穩定。",
    "optionExplanations": [
      "數量相等不足以保證各約束獨立或幾何穩定。",
      "只憑此數量關係不能判成必定超靜定。",
      "正確：必要條件不能誤認為充分條件。",
      "同樣不能只靠此等式判定必定可動。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。"
  },
  {
    "id": "original-structure-013",
    "slug": "structure",
    "source": "original",
    "questionNo": 13,
    "year": 0,
    "subject": "建築結構",
    "chapter": "振動基本觀念",
    "question": "一理想無阻尼單自由度質量彈簧系統，質量 400 kg、彈簧勁度 10000 N/m。其自然頻率 f 約為何？",
    "options": [
      "0.08 Hz",
      "0.80 Hz",
      "5.00 Hz",
      "31.4 Hz"
    ],
    "answer": 1,
    "solution": "角頻率 ωn＝√(k/m)＝√25＝5 rad/s；頻率 fn＝ωn/(2π)＝0.7958 Hz，約 0.80 Hz。rad/s 與每秒循環數 Hz 不能直接視為同一數值。",
    "explanation": "角頻率 ωn＝√(k/m)＝√25＝5 rad/s；頻率 fn＝ωn/(2π)＝0.7958 Hz，約 0.80 Hz。rad/s 與每秒循環數 Hz 不能直接視為同一數值。",
    "optionExplanations": [
      "0.08 Hz 比正確頻率約小十倍。",
      "正確：先求角頻率，再除以 2π。",
      "5 是角頻率的數值，單位為 rad/s。",
      "31.4 是誤將角頻率乘以 2π。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "frequency",
      "k": 10000,
      "m": 400
    },
    "choiceValues": [
      0.08,
      0.8,
      5,
      31.4
    ]
  },
  {
    "id": "original-structure-014",
    "slug": "structure",
    "source": "original",
    "questionNo": 14,
    "year": 0,
    "subject": "建築結構",
    "chapter": "振動基本觀念",
    "question": "理想單自由度系統的質量不變，側向勁度變為原來 4 倍。其無阻尼自然週期變成原來的幾倍？",
    "options": [
      "1/4 倍",
      "4 倍",
      "2 倍",
      "1/2 倍"
    ],
    "answer": 3,
    "solution": "T＝2π√(m/k)。勁度為 4 倍而質量不變，T新/T舊＝1/√4＝1/2。此題只比較理想系統自然週期，不表示地震反應一定按同樣比例改變。",
    "explanation": "T＝2π√(m/k)。勁度為 4 倍而質量不變，T新/T舊＝1/√4＝1/2。此題只比較理想系統自然週期，不表示地震反應一定按同樣比例改變。",
    "optionExplanations": [
      "週期與勁度平方根成反比，而非直接反比。",
      "4 倍同時忽略平方根與反比關係。",
      "2 倍是比值方向相反。",
      "正確：勁度提高使自然週期縮短為一半。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "period_stiffness",
      "factor": 4
    },
    "choiceValues": [
      0.25,
      4,
      2,
      0.5
    ]
  },
  {
    "id": "original-structure-015",
    "slug": "structure",
    "source": "original",
    "questionNo": 15,
    "year": 0,
    "subject": "建築結構",
    "chapter": "二階效應",
    "question": "某層柱承受軸向壓力合計 600 kN，層間側移為 0.02 m。以簡化 P－Δ 模型估計，額外二階力矩的大小為何？",
    "options": [
      "0.012 kN·m",
      "30 kN·m",
      "12 kN·m",
      "1200 kN·m"
    ],
    "answer": 2,
    "solution": "簡化額外力矩為 PΔ＝600×0.02＝12 kN·m。這是重力沿變形後力臂產生的二階效應估計，不能單靠此一數值完成構架穩定或規範檢核。",
    "explanation": "簡化額外力矩為 PΔ＝600×0.02＝12 kN·m。這是重力沿變形後力臂產生的二階效應估計，不能單靠此一數值完成構架穩定或規範檢核。",
    "optionExplanations": [
      "0.012 通常是將 m 與 mm 的換算方向用錯。",
      "此值不是給定軸力與側移的乘積。",
      "正確：以 kN 乘 m，得到 kN·m。",
      "1200 未使用 0.02 m 的實際力臂。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "pdelta",
      "P": 600,
      "delta": 0.02
    },
    "choiceValues": [
      0.012,
      30,
      12,
      1200
    ]
  },
  {
    "id": "original-structure-016",
    "slug": "structure",
    "source": "original",
    "questionNo": 16,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓層剪力與傳力",
    "question": "一三層簡化建築模型，各樓層受同方向水平外力，由下至上為 10、20、30 kN。忽略其他水平外力，第一層柱群須傳遞的層剪力大小為何？",
    "options": [
      "60 kN",
      "30 kN",
      "50 kN",
      "10 kN"
    ],
    "answer": 0,
    "solution": "切開第一層柱群並取上方整體為自由體，須平衡上方所有樓層水平力：V1＝10＋20＋30＝60 kN。樓層外力不是該層柱群剪力，越下層通常須累積更多上方外力。",
    "explanation": "切開第一層柱群並取上方整體為自由體，須平衡上方所有樓層水平力：V1＝10＋20＋30＝60 kN。樓層外力不是該層柱群剪力，越下層通常須累積更多上方外力。",
    "optionExplanations": [
      "正確：第一層柱群承擔三個樓層外力總和。",
      "30 kN 只計頂樓外力。",
      "50 kN 漏掉第一樓層的 10 kN。",
      "10 kN 只計第一樓層施加的外力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "story_shear",
      "loads": [
        10,
        20,
        30
      ]
    },
    "choiceValues": [
      60,
      30,
      50,
      10
    ]
  },
  {
    "id": "original-structure-017",
    "slug": "structure",
    "source": "original",
    "questionNo": 17,
    "year": 0,
    "subject": "建築結構",
    "chapter": "溫度變形與約束",
    "question": "一鋼桿初始無應力，兩端完全限制軸向變形。E＝200000 MPa，線膨脹係數 12×10⁻⁶/K，均勻升溫 30 K。假設不挫屈、不降伏且約束無位移，產生何種應力？",
    "options": [
      "7.2 MPa 拉應力",
      "72 MPa 拉應力",
      "72 MPa 壓應力",
      "720 MPa 壓應力"
    ],
    "answer": 2,
    "solution": "自由熱應變為 αΔT＝0.00036。完全約束使機械應變須為其負值，σ＝－EαΔT＝－72 MPa，以拉為正則為壓應力。此為理想完全約束模型，實際約束柔度與挫屈會改變情況。",
    "explanation": "自由熱應變為 αΔT＝0.00036。完全約束使機械應變須為其負值，σ＝－EαΔT＝－72 MPa，以拉為正則為壓應力。此為理想完全約束模型，實際約束柔度與挫屈會改變情況。",
    "optionExplanations": [
      "升溫受阻應為壓應力，且數值少十倍。",
      "72 MPa 大小正確，但應力方向錯誤。",
      "正確：欲伸長卻受阻，形成 72 MPa 壓應力。",
      "數值大十倍，不符合 α 的微量級。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "thermal_stress",
      "E": 200000,
      "alpha": 1.2e-05,
      "dT": 30
    },
    "choiceValues": [
      7.2,
      72,
      -72,
      -720
    ]
  },
  {
    "id": "original-structure-018",
    "slug": "structure",
    "source": "original",
    "questionNo": 18,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁的變形",
    "question": "兩根梁的載重、跨距、支承條件與 E 相同，均以線彈性小變形梁理論比較。若第二根的 I 為第一根的 1/2，其撓度大小為原來的幾倍？",
    "options": [
      "2 倍",
      "1 倍",
      "1/2 倍",
      "4 倍"
    ],
    "answer": 0,
    "solution": "在題設其他條件完全相同時，彎曲撓度與 EI 成反比。I 減半使 EI 減半，因此撓度增為 2 倍。此比較不含剪切變形、開裂或材料非線性造成的改變。",
    "explanation": "在題設其他條件完全相同時，彎曲撓度與 EI 成反比。I 減半使 EI 減半，因此撓度增為 2 倍。此比較不含剪切變形、開裂或材料非線性造成的改變。",
    "optionExplanations": [
      "正確：彎曲剛度減半，撓度加倍。",
      "彎曲剛度改變，撓度通常也會改變。",
      "把撓度與 I 的關係誤認為正比。",
      "4 倍不是單純 I 減半所造成的比例。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "deflection_I",
      "factor": 0.5
    },
    "choiceValues": [
      2,
      1,
      0.5,
      4
    ]
  },
  {
    "id": "original-structure-019",
    "slug": "structure",
    "source": "original",
    "questionNo": 19,
    "year": 0,
    "subject": "建築結構",
    "chapter": "基礎平均壓力",
    "question": "一剛性基腳的底面為 2 m×2 m，承受通過底面形心的垂直合力 400 kN。合力已包含應計重量，忽略偏心及土壤非線性，平均接觸壓力為何？",
    "options": [
      "50 kPa",
      "100 kPa",
      "200 kPa",
      "400 kPa"
    ],
    "answer": 1,
    "solution": "底面積 A＝2×2＝4 m²，平均壓力 q＝N/A＝400/4＝100 kN/m²＝100 kPa。這是平均壓力，不等於已完成承載力、沉陷或偏心接觸檢核。",
    "explanation": "底面積 A＝2×2＝4 m²，平均壓力 q＝N/A＝400/4＝100 kN/m²＝100 kPa。這是平均壓力，不等於已完成承載力、沉陷或偏心接觸檢核。",
    "optionExplanations": [
      "50 kPa 相當於誤用 8 m² 面積。",
      "正確：400 kN 除以 4 m²。",
      "200 kPa 只除以一個邊長，未使用面積。",
      "400 kPa 相當於未除以實際底面積。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "bearing",
      "N": 400,
      "b": 2,
      "L": 2
    },
    "choiceValues": [
      50,
      100,
      200,
      400
    ]
  },
  {
    "id": "original-structure-020",
    "slug": "structure",
    "source": "original",
    "questionNo": 20,
    "year": 0,
    "subject": "建築結構",
    "chapter": "平面扭轉",
    "question": "某樓層的水平合力為 100 kN，其作用線至該層剛心的平面垂直距離為 4 m。只計此靜力偏心效應，繞剛心的扭矩大小為何？",
    "options": [
      "25 kN·m",
      "100 kN·m",
      "1600 kN·m",
      "400 kN·m"
    ],
    "answer": 3,
    "solution": "靜力扭矩 T＝Fe＝100×4＝400 kN·m。這裡的 e 是作用線到剛心的垂直距離；尚未計入規範要求的偶然偏心、動力耦合或扭轉放大。",
    "explanation": "靜力扭矩 T＝Fe＝100×4＝400 kN·m。這裡的 e 是作用線到剛心的垂直距離；尚未計入規範要求的偶然偏心、動力耦合或扭轉放大。",
    "optionExplanations": [
      "25 是將力除以偏心距，並非力矩。",
      "100 是力的數值，尚未乘上力臂。",
      "1600 重複乘上偏心距，不符合本題模型。",
      "正確：水平合力乘上平面偏心距。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：固體力學教材搜尋（延伸閱讀）",
        "url": "https://ocw.mit.edu/search/?q=solid%20mechanics"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "torsion",
      "F": 100,
      "e": 4
    },
    "choiceValues": [
      25,
      100,
      1600,
      400
    ]
  },
  {
    "id": "original-environment-001",
    "slug": "environment",
    "source": "original",
    "questionNo": 1,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼熱傳",
    "question": "某外牆總熱傳透率 U＝0.5 W/(m²·K)，面積 20 m²，兩側空氣溫差 12 K。假設穩態、U 已含表面熱阻且無其他熱源，傳導熱率為何？",
    "options": [
      "30 W",
      "240 W",
      "120 W",
      "480 W"
    ],
    "answer": 2,
    "solution": "穩態外殼熱率 Q̇＝UAΔT＝0.5×20×12＝120 W。U 已包含題設所有熱阻，不可再重複加入表面熱阻；本題不計太陽輻射與蓄熱。",
    "explanation": "穩態外殼熱率 Q̇＝UAΔT＝0.5×20×12＝120 W。U 已包含題設所有熱阻，不可再重複加入表面熱阻；本題不計太陽輻射與蓄熱。",
    "optionExplanations": [
      "30 W 不是三項給定量的乘積。",
      "240 W 相當於漏乘 U＝0.5。",
      "正確：W/(m²·K)×m²×K＝W。",
      "480 W 不符合此面積、溫差與 U 值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "heat_flow",
      "U": 0.5,
      "A": 20,
      "dT": 12
    },
    "choiceValues": [
      30,
      240,
      120,
      480
    ]
  },
  {
    "id": "original-environment-002",
    "slug": "environment",
    "source": "original",
    "questionNo": 2,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼熱傳",
    "question": "一均質保溫層厚 0.10 m，導熱係數 k＝0.04 W/(m·K)。只計此材料層的一維熱阻，其單位面積熱阻為何？",
    "options": [
      "2.5 m²·K/W",
      "0.25 m²·K/W",
      "0.004 m²·K/W",
      "25 m²·K/W"
    ],
    "answer": 0,
    "solution": "單位面積材料熱阻 R＝d/k＝0.10/0.04＝2.5 m²·K/W。不含內外表面熱阻，亦不將面積乘入；整塊構件的 K/W 熱阻則另須除以面積。",
    "explanation": "單位面積材料熱阻 R＝d/k＝0.10/0.04＝2.5 m²·K/W。不含內外表面熱阻，亦不將面積乘入；整塊構件的 K/W 熱阻則另須除以面積。",
    "optionExplanations": [
      "正確：厚度除以導熱係數。",
      "0.25 與正確 d/k 相差十倍。",
      "0.004 是將 d 與 k 相乘，公式錯誤。",
      "25 是厚度或小數點換算錯誤。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "thermal_R",
      "d": 0.1,
      "k": 0.04
    },
    "choiceValues": [
      2.5,
      0.25,
      0.004,
      25
    ]
  },
  {
    "id": "original-environment-003",
    "slug": "environment",
    "source": "original",
    "questionNo": 3,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼熱傳",
    "question": "一平面外牆各串聯熱阻（已包含表面熱阻）分別為 0.2、0.8、1.0 m²·K/W。忽略熱橋，其總熱傳透率 U 為何？",
    "options": [
      "0.2 W/(m²·K)",
      "2 W/(m²·K)",
      "1 W/(m²·K)",
      "0.5 W/(m²·K)"
    ],
    "answer": 3,
    "solution": "串聯熱阻相加得 R總＝0.2＋0.8＋1.0＝2.0 m²·K/W。U＝1/R總＝0.5 W/(m²·K)。不要把熱阻總和直接當成熱傳透率；兩者的單位也不同。",
    "explanation": "串聯熱阻相加得 R總＝0.2＋0.8＋1.0＝2.0 m²·K/W。U＝1/R總＝0.5 W/(m²·K)。不要把熱阻總和直接當成熱傳透率；兩者的單位也不同。",
    "optionExplanations": [
      "0.2 只是其中一項熱阻的數值，不能作為總 U。",
      "2 是 R總的數值，不是 U。",
      "1 並非總熱阻 2 的倒數。",
      "正確：先加總熱阻，再取倒數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "series_U",
      "R": [
        0.2,
        0.8,
        1
      ]
    },
    "choiceValues": [
      0.2,
      2,
      1,
      0.5
    ]
  },
  {
    "id": "original-environment-004",
    "slug": "environment",
    "source": "original",
    "questionNo": 4,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼熱橋",
    "question": "某牆面 20% 面積的 U 為 2.0 W/(m²·K)，其餘 80% 的 U 為 0.25 W/(m²·K)。各區兩側溫差相同，忽略側向熱流，其面積加權平均 U 為何？",
    "options": [
      "0.25 W/(m²·K)",
      "0.6 W/(m²·K)",
      "0.4 W/(m²·K)",
      "2 W/(m²·K)"
    ],
    "answer": 1,
    "solution": "平行熱流路徑按面積加權 U：U平均＝0.2×2.0＋0.8×0.25＝0.6 W/(m²·K)。這是題設忽略側向熱流的簡化模型，不是直接將各路徑的 R 串聯相加。",
    "explanation": "平行熱流路徑按面積加權 U：U平均＝0.2×2.0＋0.8×0.25＝0.6 W/(m²·K)。這是題設忽略側向熱流的簡化模型，不是直接將各路徑的 R 串聯相加。",
    "optionExplanations": [
      "只採保溫較好區域，漏掉熱橋區。",
      "正確：兩個路徑的面積加權貢獻相加。",
      "0.4 只計了 20% 高 U 區的貢獻。",
      "只採高 U 區，未按面積分配。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "parallel_U",
      "f": 0.2,
      "U1": 2,
      "U2": 0.25
    },
    "choiceValues": [
      0.25,
      0.6,
      0.4,
      2
    ]
  },
  {
    "id": "original-environment-005",
    "slug": "environment",
    "source": "original",
    "questionNo": 5,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "日射與遮陽",
    "question": "玻璃面積 5 m²，入射到玻璃面的太陽輻射強度為 600 W/m²，該條件下 SHGC＝0.4。忽略其他遮蔽與溫差傳熱，玻璃造成的太陽得熱率為何？",
    "options": [
      "1200 W",
      "600 W",
      "120 W",
      "3000 W"
    ],
    "answer": 0,
    "solution": "太陽得熱率 Q̇solar＝A×G×SHGC＝5×600×0.4＝1200 W。SHGC 是太陽得熱係數，不能以可見光透射率替代；本題不另計由溫差引起的傳導熱。",
    "explanation": "太陽得熱率 Q̇solar＝A×G×SHGC＝5×600×0.4＝1200 W。SHGC 是太陽得熱係數，不能以可見光透射率替代；本題不另計由溫差引起的傳導熱。",
    "optionExplanations": [
      "正確：面積、入射強度與 SHGC 相乘。",
      "600 是入射強度的數值，尚未乘面積與 SHGC。",
      "120 W 少了一個十倍因子。",
      "3000 W 是未經 SHGC 折算的入射功率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "solar",
      "A": 5,
      "G": 600,
      "shgc": 0.4
    },
    "choiceValues": [
      1200,
      600,
      120,
      3000
    ]
  },
  {
    "id": "original-environment-006",
    "slug": "environment",
    "source": "original",
    "questionNo": 6,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "通風與空氣品質",
    "question": "某房間體積為 90 m³，室外新鮮空氣供給量為 180 m³/h。以新鮮空氣量計算，其換氣次數為何？",
    "options": [
      "0.5 次/h",
      "3 次/h",
      "2 次/h",
      "180 次/h"
    ],
    "answer": 2,
    "solution": "換氣次數 ACH＝新鮮空氣體積流量／房間體積＝180/90＝2 h⁻¹。此數值是等效換氣次數，不表示每個位置的空氣都在半小時內完全替換，分布仍受混合與短路影響。",
    "explanation": "換氣次數 ACH＝新鮮空氣體積流量／房間體積＝180/90＝2 h⁻¹。此數值是等效換氣次數，不表示每個位置的空氣都在半小時內完全替換，分布仍受混合與短路影響。",
    "optionExplanations": [
      "0.5 h 是體積／流量的時間，不是換氣次數。",
      "3 並非 180/90 的商。",
      "正確：流量除以房間體積。",
      "180 的單位是 m³/h，尚未除以房間體積。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "ach",
      "Q": 180,
      "V": 90
    },
    "choiceValues": [
      0.5,
      3,
      2,
      180
    ]
  },
  {
    "id": "original-environment-007",
    "slug": "environment",
    "source": "original",
    "questionNo": 7,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "通風與空氣品質",
    "question": "一完全混合房間達穩態，CO₂ 產生量為 0.012 m³/h，室外濃度 400 ppm，欲使室內不超過 900 ppm。假設各體積量在相同溫壓基準且無其他來源或移除，所需最小理論新鮮空氣量為何？",
    "options": [
      "0.024 m³/h",
      "24 m³/h",
      "6 m³/h",
      "30 m³/h"
    ],
    "answer": 1,
    "solution": "穩態質量平衡為 G＝Q(Ci－Co)。濃度差 500 ppm＝500×10⁻⁶，故 Q＝0.012/0.0005＝24 m³/h。這是題設模型的計算量，不是宣稱符合任何現行通風法規。",
    "explanation": "穩態質量平衡為 G＝Q(Ci－Co)。濃度差 500 ppm＝500×10⁻⁶，故 Q＝0.012/0.0005＝24 m³/h。這是題設模型的計算量，不是宣稱符合任何現行通風法規。",
    "optionExplanations": [
      "忘記 ppm 必須換成百萬分率。",
      "正確：以產生量除以室內外濃度差。",
      "6 m³/h 對應的穩態濃度差為 2000 ppm，會使室內濃度超過目標。",
      "30 m³/h 可使穩態濃度降至 800 ppm，但不是維持不超過 900 ppm 的最小理論流量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "co2",
      "G": 0.012,
      "Ci": 900,
      "Co": 400
    },
    "choiceValues": [
      0.024,
      24,
      6,
      30
    ]
  },
  {
    "id": "original-environment-008",
    "slug": "environment",
    "source": "original",
    "questionNo": 8,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調顯熱",
    "question": "室外空氣以 0.2 m³/s 流入室內，須降低 10 K。取空氣密度 1.2 kg/m³、比熱 1000 J/(kg·K)，忽略潛熱及設備熱，其顯熱移除率為何？",
    "options": [
      "240 W",
      "1200 W",
      "24000 W",
      "2400 W"
    ],
    "answer": 3,
    "solution": "顯熱率 Q̇s＝ρcpV̇ΔT＝1.2×1000×0.2×10＝2400 W。先由體積流量乘密度得質量流量 0.24 kg/s；此式未處理除濕產生的潛熱。",
    "explanation": "顯熱率 Q̇s＝ρcpV̇ΔT＝1.2×1000×0.2×10＝2400 W。先由體積流量乘密度得質量流量 0.24 kg/s；此式未處理除濕產生的潛熱。",
    "optionExplanations": [
      "240 W 漏掉 10 K 溫差。",
      "1200 W 並非完整公式的乘積。",
      "24000 W 大十倍，應檢查流量或溫差。",
      "正確：質量流量×比熱×溫差＝2400 W。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "sensible",
      "rho": 1.2,
      "cp": 1000,
      "Q": 0.2,
      "dT": 10
    },
    "choiceValues": [
      240,
      1200,
      24000,
      2400
    ]
  },
  {
    "id": "original-environment-009",
    "slug": "environment",
    "source": "original",
    "questionNo": 9,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "通風熱回收",
    "question": "一平衡流量的顯熱回收器，室外空氣 10°C、排出室內空氣 25°C。若顯熱有效度為 0.7，忽略漏風、風機熱與結霜，外氣通過回收器後的供氣溫度為何？",
    "options": [
      "10.5°C",
      "17.5°C",
      "25°C",
      "20.5°C"
    ],
    "answer": 3,
    "solution": "ε＝(T供－T外)/(T排－T外)。因此 T供＝10＋0.7×(25－10)＝20.5°C。供氣溫度在兩入口溫度之間，且未完全到達 25°C，可用來檢查結果。",
    "explanation": "ε＝(T供－T外)/(T排－T外)。因此 T供＝10＋0.7×(25－10)＝20.5°C。供氣溫度在兩入口溫度之間，且未完全到達 25°C，可用來檢查結果。",
    "optionExplanations": [
      "不是以 10°C 直接乘上有效度。",
      "17.5°C 是入口溫度的簡單平均，不適用 ε＝0.7。",
      "25°C 代表此理想比較下有效度為 1。",
      "正確：回收 15 K 可用溫差的 70%。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "recovery",
      "outdoor": 10,
      "exhaust": 25,
      "eff": 0.7
    },
    "choiceValues": [
      10.5,
      17.5,
      25,
      20.5
    ]
  },
  {
    "id": "original-environment-010",
    "slug": "environment",
    "source": "original",
    "questionNo": 10,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給水與泵浦",
    "question": "水泵流量 0.005 m³/s、總揚程 12 m，泵浦及馬達合併總效率 0.6。取水密度 1000 kg/m³、g＝10 m/s²，所需電輸入功率為何？",
    "options": [
      "300 W",
      "1000 W",
      "600 W",
      "1667 W"
    ],
    "answer": 1,
    "solution": "水力功率 Ph＝ρgQH＝1000×10×0.005×12＝600 W。電輸入 P電＝Ph/η總＝600/0.6＝1000 W。題設已給合併總效率，不再重複除以另一個馬達效率。",
    "explanation": "水力功率 Ph＝ρgQH＝1000×10×0.005×12＝600 W。電輸入 P電＝Ph/η總＝600/0.6＝1000 W。題設已給合併總效率，不再重複除以另一個馬達效率。",
    "optionExplanations": [
      "輸入功率不能小於水力輸出功率。",
      "正確：輸入功率為水力功率除以總效率。",
      "600 W 是水力功率，尚未計效率損失。",
      "1667 W 是把總效率重複除以兩次。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "pump",
      "rho": 1000,
      "g": 10,
      "Q": 0.005,
      "H": 12,
      "eta": 0.6
    },
    "choiceValues": [
      300,
      1000,
      600,
      1667
    ]
  },
  {
    "id": "original-environment-011",
    "slug": "environment",
    "source": "original",
    "questionNo": 11,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明基本量",
    "question": "一可視為點光源的燈具，朝向受照點的光強度為 200 cd，距離受照點 2 m，光線垂直入射受照面。忽略其他光源與反射，其照度為何？",
    "options": [
      "50 lx",
      "25 lx",
      "100 lx",
      "400 lx"
    ],
    "answer": 0,
    "solution": "點光源照度 E＝I cosθ/r²；本題垂直入射，θ＝0，cosθ＝1，故 E＝200/2²＝50 lx。此式使用該方向光強度 cd，不是直接代入光通量 lm。",
    "explanation": "點光源照度 E＝I cosθ/r²；本題垂直入射，θ＝0，cosθ＝1，故 E＝200/2²＝50 lx。此式使用該方向光強度 cd，不是直接代入光通量 lm。",
    "optionExplanations": [
      "正確：200 cd 除以 4 m²。",
      "25 lx 不符合給定距離的平方。",
      "100 lx 是只除以距離、漏掉平方。",
      "400 lx 是將光強度乘距離，物理關係錯誤。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "illuminance",
      "I": 200,
      "r": 2
    },
    "choiceValues": [
      50,
      25,
      100,
      400
    ]
  },
  {
    "id": "original-environment-012",
    "slug": "environment",
    "source": "original",
    "questionNo": 12,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明設計估算",
    "question": "一空間面積 40 m²，目標平均照度 300 lx。每組燈具光通量 3000 lm，利用係數 0.5、維護係數 0.8。用流明法且僅採同款燈具，至少需幾組？",
    "options": [
      "5 組",
      "8 組",
      "10 組",
      "16 組"
    ],
    "answer": 2,
    "solution": "流明法 N＝EA/(ΦUF×MF)＝300×40/(3000×0.5×0.8)＝10 組；若結果非整數需向上取整。此估算法不能取代均勻度、眩光與實際配光檢核。",
    "explanation": "流明法 N＝EA/(ΦUF×MF)＝300×40/(3000×0.5×0.8)＝10 組；若結果非整數需向上取整。此估算法不能取代均勻度、眩光與實際配光檢核。",
    "optionExplanations": [
      "5 組提供的平均照度僅 150 lx，低於 300 lx。",
      "8 組提供的平均照度為 240 lx，仍低於目標。",
      "正確：每組有效貢獻為 1200 lm，需 10 組。",
      "16 組雖可達到目標，但不是流明法所求的最少數量；10 組已足夠。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "lumen",
      "E": 300,
      "A": 40,
      "flux": 3000,
      "UF": 0.5,
      "MF": 0.8
    },
    "choiceValues": [
      5,
      8,
      10,
      16
    ]
  },
  {
    "id": "original-environment-013",
    "slug": "environment",
    "source": "original",
    "questionNo": 13,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內聲學",
    "question": "在可使用 Sabine 公式的近似擴散聲場中，房間體積 300 m³，總等效吸音面積 120 m²。採 T60＝0.161V/A，殘響時間約為何？",
    "options": [
      "0.20 s",
      "0.40 s",
      "1.20 s",
      "2.48 s"
    ],
    "answer": 1,
    "solution": "代入 Sabine 公式：T60＝0.161×300/120＝0.4025 s，約 0.40 s。A 是等效吸音面積，不是單純地板面積；此簡式的聲場與吸音條件須符合適用假設。",
    "explanation": "代入 Sabine 公式：T60＝0.161×300/120＝0.4025 s，約 0.40 s。A 是等效吸音面積，不是單純地板面積；此簡式的聲場與吸音條件須符合適用假設。",
    "optionExplanations": [
      "0.20 s 並非給定 V/A 對應的結果。",
      "正確：0.4025 s 取兩位小數約 0.40 s。",
      "1.20 s 不是 0.161×300/120。",
      "2.48 約為正確殘響時間的倒數，單位成為 1/s，不能當成時間。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "sabine",
      "V": 300,
      "A": 120
    },
    "choiceValues": [
      0.2,
      0.4,
      1.2,
      2.48
    ]
  },
  {
    "id": "original-environment-014",
    "slug": "environment",
    "source": "original",
    "questionNo": 14,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "噪音量與疊加",
    "question": "兩個互不相關、可按聲能相加的噪音源，在同一受測點各自單獨運作時均為 60 dB。兩者同時運作時的總音壓級約為何？",
    "options": [
      "60 dB",
      "120 dB",
      "66 dB",
      "63 dB"
    ],
    "answer": 3,
    "solution": "互不相關聲源按能量相加：L總＝10log₁₀(10^(60/10)＋10^(60/10))＝60＋10log₁₀2＝63.01 dB。不能將分貝直接算術相加；相干同相聲源不適用本題假設。",
    "explanation": "互不相關聲源按能量相加：L總＝10log₁₀(10^(60/10)＋10^(60/10))＝60＋10log₁₀2＝63.01 dB。不能將分貝直接算術相加；相干同相聲源不適用本題假設。",
    "optionExplanations": [
      "兩個等級相同的非相干聲源一起運作仍會增加聲能。",
      "120 dB 是直接相加分貝的錯誤。",
      "6 dB 常見於振幅加倍，不是本題聲能加倍。",
      "正確：等強度互不相關聲源加倍，約增加 3 dB。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "sound_sum",
      "level": 60,
      "count": 2
    },
    "choiceValues": [
      60,
      120,
      66,
      63
    ]
  },
  {
    "id": "original-environment-015",
    "slug": "environment",
    "source": "original",
    "questionNo": 15,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "聲音傳播",
    "question": "在理想自由場中，固定點音源功率不變，忽略反射及空氣吸收。測點距音源由 2 m 增為 4 m，音壓級約降低多少？",
    "options": [
      "3 dB",
      "12 dB",
      "6 dB",
      "20 dB"
    ],
    "answer": 2,
    "solution": "球面擴散使強度與距離平方成反比，距離加倍後強度為 1/4。音壓級差的大小＝20log₁₀(4/2)＝6.02 dB，因此約降低 6 dB。此規則不能直接套用理想線音源。",
    "explanation": "球面擴散使強度與距離平方成反比，距離加倍後強度為 1/4。音壓級差的大小＝20log₁₀(4/2)＝6.02 dB，因此約降低 6 dB。此規則不能直接套用理想線音源。",
    "optionExplanations": [
      "3 dB 常用於能量減半，不是本題強度變為 1/4。",
      "12 dB 對應更大的距離倍率。",
      "正確：點音源自由場距離加倍約減少 6 dB。",
      "20 dB 不是距離加倍的結果。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "sound_distance",
      "r1": 2,
      "r2": 4
    },
    "choiceValues": [
      3,
      12,
      6,
      20
    ]
  },
  {
    "id": "original-environment-016",
    "slug": "environment",
    "source": "original",
    "questionNo": 16,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "隔音基本觀念",
    "question": "在單層隔板的質量控制頻域，遠離共振與吻合效應，且無漏縫或側向傳音。依簡化質量定律，頻率不變而面密度加倍，隔音量約增加多少？",
    "options": [
      "6 dB",
      "3 dB",
      "12 dB",
      "20 dB"
    ],
    "answer": 0,
    "solution": "質量定律比較式為 ΔTL＝20log₁₀(m新/m舊)。面密度加倍時增加 20log₁₀2＝6.02 dB。此為題設理想頻域的趨勢，不表示實際構件各頻率均增加相同隔音量。",
    "explanation": "質量定律比較式為 ΔTL＝20log₁₀(m新/m舊)。面密度加倍時增加 20log₁₀2＝6.02 dB。此為題設理想頻域的趨勢，不表示實際構件各頻率均增加相同隔音量。",
    "optionExplanations": [
      "正確：在適用頻域，面密度加倍約增加 6 dB。",
      "3 dB 不是此質量定律的 20log 比較結果。",
      "12 dB 約對應面密度增加至 4 倍。",
      "20 dB 約對應面密度增加至 10 倍。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "mass_law",
      "factor": 2
    },
    "choiceValues": [
      6,
      3,
      12,
      20
    ]
  },
  {
    "id": "original-environment-017",
    "slug": "environment",
    "source": "original",
    "questionNo": 17,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調效率",
    "question": "一冷凍設備在指定運轉點提供冷房能力 9000 W，設備電輸入功率 3000 W。以此邊界計算，其冷房 COP 為何？",
    "options": [
      "0.33",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "solution": "冷房 COP＝移除的熱率／電輸入功率＝9000/3000＝3。COP 為無因次的性能係數，不是把冷量與電力相加；也不等同熱機效率，數值可大於 1。",
    "explanation": "冷房 COP＝移除的熱率／電輸入功率＝9000/3000＝3。COP 為無因次的性能係數，不是把冷量與電力相加；也不等同熱機效率，數值可大於 1。",
    "optionExplanations": [
      "0.33 是把分子與分母顛倒。",
      "2 是先扣掉電力再除以電力，非本題冷房 COP。",
      "正確：冷房能力除以電輸入功率。",
      "4 較像把冷房量加上輸入功率後的供熱性能係數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "cop",
      "cooling": 9000,
      "power": 3000
    },
    "choiceValues": [
      0.33,
      2,
      3,
      4
    ]
  },
  {
    "id": "original-environment-018",
    "slug": "environment",
    "source": "original",
    "questionNo": 18,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調顯潛熱",
    "question": "某空調負荷顯熱 6 kW、潛熱 2 kW，且兩者構成此題的全部冷房負荷。其顯熱因數 SHF 為何？",
    "options": [
      "0.75",
      "0.33",
      "0.25",
      "3"
    ],
    "answer": 0,
    "solution": "顯熱因數 SHF＝顯熱／(顯熱＋潛熱)＝6/(6＋2)＝0.75。分母是總熱負荷；顯熱與潛熱的比值 6/2 並不是 SHF。",
    "explanation": "顯熱因數 SHF＝顯熱／(顯熱＋潛熱)＝6/(6＋2)＝0.75。分母是總熱負荷；顯熱與潛熱的比值 6/2 並不是 SHF。",
    "optionExplanations": [
      "正確：6 kW 除以總負荷 8 kW。",
      "0.33 約為潛熱／顯熱，不是 SHF。",
      "0.25 是潛熱占總熱的比例。",
      "3 是顯熱／潛熱，定義不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "shf",
      "sensible": 6,
      "latent": 2
    },
    "choiceValues": [
      0.75,
      0.33,
      0.25,
      3
    ]
  },
  {
    "id": "original-environment-019",
    "slug": "environment",
    "source": "original",
    "questionNo": 19,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "基地逕流估算",
    "question": "以簡化合理化法估算一均勻集水區，逕流係數 0.8、降雨強度 50 mm/h、面積 100 m²。假設已符合所採方法的降雨歷時條件，逕流量約為何？",
    "options": [
      "0.11 L/s",
      "1.11 L/s",
      "4 L/s",
      "40 L/s"
    ],
    "answer": 1,
    "solution": "1 mm 降雨落在 1 m² 上等於 1 L。因此 Q＝0.8×50×100＝4000 L/h，再除以 3600 得 1.111 L/s。這是簡化流量估算，不代表已完成排水設計暴雨、滯蓄或管徑檢核。",
    "explanation": "1 mm 降雨落在 1 m² 上等於 1 L。因此 Q＝0.8×50×100＝4000 L/h，再除以 3600 得 1.111 L/s。這是簡化流量估算，不代表已完成排水設計暴雨、滯蓄或管徑檢核。",
    "optionExplanations": [
      "0.11 L/s 少十倍。",
      "正確：4000 L/h＝1.111 L/s，約 1.11 L/s。",
      "4000 L/h 可換成 4 m³/h，但不能把這個數值直接標成 L/s。",
      "40 L/s 未正確將小時換算為秒。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。",
    "calculation": {
      "kind": "runoff",
      "C": 0.8,
      "i": 50,
      "A": 100
    },
    "choiceValues": [
      0.11,
      1.11,
      4,
      40
    ]
  },
  {
    "id": "original-environment-020",
    "slug": "environment",
    "source": "original",
    "questionNo": 20,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "濕空氣與結露",
    "question": "某室內空氣乾球溫度 25°C、露點 15°C，一表面溫度為 12°C 且與該空氣接觸。忽略其他特殊表面效應，下列判斷何者最適當？",
    "options": [
      "室溫高於 20°C，所以表面一定不結露",
      "露點是固定常數，不隨空氣含濕量改變",
      "室內相對濕度未達 100%，任何表面都不會結露",
      "表面低於露點，具備表面結露的條件"
    ],
    "answer": 3,
    "solution": "判斷表面結露應比較表面溫度與接觸空氣的露點。12°C 小於 15°C，空氣在表面附近冷卻可達飽和並凝結；不能只看室內乾球溫度。這不表示整個房間的空氣都已飽和。",
    "explanation": "判斷表面結露應比較表面溫度與接觸空氣的露點。12°C 小於 15°C，空氣在表面附近冷卻可達飽和並凝結；不能只看室內乾球溫度。這不表示整個房間的空氣都已飽和。",
    "optionExplanations": [
      "乾球溫度本身不能排除冷表面結露。",
      "在一定壓力下，露點會隨水蒸氣含量改變。",
      "整室未飽和，表面附近仍可能因降溫達到飽和。",
      "正確：表面溫度低於露點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理／工程簡化模型，未引用法規或設計規範條文。",
    "explanationSources": [
      {
        "title": "OpenStax：College Physics 2e（熱、流體、光與聲學參考教材）",
        "url": "https://openstax.org/details/books/college-physics-2e"
      }
    ],
    "sourceNote": "參考連結用於延伸閱讀，並非本題的官方答案或逐題審核證明。"
  },
  {
    "id": "original-structure-021",
    "slug": "structure",
    "source": "original",
    "questionNo": 21,
    "year": 0,
    "subject": "建築結構",
    "chapter": "支承與平衡",
    "question": "理想平面鉸支承可提供哪些反力？",
    "options": [
      "水平力與垂直力，不提供反力矩",
      "僅反力矩",
      "水平力、垂直力及反力矩",
      "不提供任何反力"
    ],
    "answer": 0,
    "solution": "鉸支承限制平面內兩個平移自由度，但允許轉動，因此有兩個力分量而無反力矩。分析時應先畫自由體圖，再用平衡方程求未知反力；固定支承才同時限制轉動。",
    "explanation": "鉸支承限制平面內兩個平移自由度，但允許轉動，因此有兩個力分量而無反力矩。分析時應先畫自由體圖，再用平衡方程求未知反力；固定支承才同時限制轉動。",
    "optionExplanations": [
      "正確：鉸支承限制兩向平移。",
      "鉸支承允許轉動，無反力矩。",
      "這是平面固定支承的理想模型。",
      "沒有反力就無法限制平移。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-structure-022",
    "slug": "structure",
    "source": "original",
    "questionNo": 22,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "同一線彈性軸向桿，長度與截面不變，拉力固定，楊氏模數增加一倍後，伸長量如何變化？",
    "options": [
      "不變",
      "減為一半",
      "增加一倍",
      "增加四倍"
    ],
    "answer": 1,
    "solution": "均勻桿在小變形及線彈性範圍內，伸長量為 NL/(EA)。力、長度與截面積均固定，伸長量與楊氏模數成反比，所以模數成為兩倍時，伸長量為原來的一半。",
    "explanation": "均勻桿在小變形及線彈性範圍內，伸長量為 NL/(EA)。力、長度與截面積均固定，伸長量與楊氏模數成反比，所以模數成為兩倍時，伸長量為原來的一半。",
    "optionExplanations": [
      "材料剛性改變會影響伸長。",
      "正確：伸長量與 E 成反比。",
      "較高剛性不會增加伸長。",
      "此處沒有平方倍率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-structure-023",
    "slug": "structure",
    "source": "original",
    "questionNo": 23,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構系統",
    "question": "理想鉸接桁架的荷載僅作用在節點，忽略桿自重，直桿兩端無其他外力時，桿件主要承受何種內力？",
    "options": [
      "純扭矩",
      "固定端彎矩",
      "軸向拉力或壓力",
      "必定只有拉力"
    ],
    "answer": 2,
    "solution": "桿件僅在兩端受力，且端部為理想鉸接。為滿足力與力矩平衡，兩端力須共線、等大且反向，形成二力構件。依幾何與荷載方向，桿件可以受拉，也可以受壓。",
    "explanation": "桿件僅在兩端受力，且端部為理想鉸接。為滿足力與力矩平衡，兩端力須共線、等大且反向，形成二力構件。依幾何與荷載方向，桿件可以受拉，也可以受壓。",
    "optionExplanations": [
      "二力構件無外加扭矩。",
      "理想鉸接不傳遞固定端彎矩。",
      "正確：二力構件承受軸力。",
      "不同桿件可以受壓，不能一概視為受拉。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-structure-024",
    "slug": "structure",
    "source": "original",
    "questionNo": 24,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震與動力",
    "question": "在線彈性單自由度模型中，質量不變、側向勁度降低時，自然週期如何變化？",
    "options": [
      "變為零",
      "縮短",
      "必定不變",
      "變長"
    ],
    "answer": 3,
    "solution": "自然週期 T＝2π√(m/k)。質量固定時，勁度降低使 m/k 增大，週期隨之變長。這是單自由度線彈性模型的關係，不可直接將週期變長解讀為所有地震下的反應都會降低。",
    "explanation": "自然週期 T＝2π√(m/k)。質量固定時，勁度降低使 m/k 增大，週期隨之變長。這是單自由度線彈性模型的關係，不可直接將週期變長解讀為所有地震下的反應都會降低。",
    "optionExplanations": [
      "正勁度與正質量的週期不為零。",
      "勁度降低不會使此模型週期縮短。",
      "週期受勁度影響。",
      "正確：週期與勁度平方根成反比。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-environment-021",
    "slug": "environment",
    "source": "original",
    "questionNo": 21,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "相同厚度與面積的均質牆層，在穩態一維導熱且兩面溫差相同時，哪種改變會減少傳熱量？",
    "options": [
      "降低材料導熱係數",
      "提高材料導熱係數",
      "減小牆層厚度",
      "增加兩面溫差"
    ],
    "answer": 0,
    "solution": "傅立葉定律下，傳熱量 Q＝kAΔT/d。此題固定厚度、面積與溫差，因此降低導熱係數 k 可降低傳熱量。此結論只討論該均質牆層的導熱，不包含熱橋、空氣滲漏或日射。",
    "explanation": "傅立葉定律下，傳熱量 Q＝kAΔT/d。此題固定厚度、面積與溫差，因此降低導熱係數 k 可降低傳熱量。此結論只討論該均質牆層的導熱，不包含熱橋、空氣滲漏或日射。",
    "optionExplanations": [
      "正確：Q 與 k 成正比。",
      "提高 k 會增加導熱。",
      "厚度減少會增加導熱。",
      "溫差增加會增加導熱。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-environment-022",
    "slug": "environment",
    "source": "original",
    "questionNo": 22,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "通風與空氣品質",
    "question": "室內容積 150 m³，室外新鮮空氣供應量為 450 m³/h，忽略滲漏時，新鮮空氣換氣次數是多少？",
    "options": [
      "0.33 次/h",
      "3 次/h",
      "30 次/h",
      "67500 次/h"
    ],
    "answer": 1,
    "solution": "新鮮空氣換氣次數為室外新鮮空氣流量除以室內容積，即 450/150＝3 次/h。分子必須採新鮮空氣量，不能把室內循環風量全數算入；此數值本身並非任何用途的法定最低標準。",
    "explanation": "新鮮空氣換氣次數為室外新鮮空氣流量除以室內容積，即 450/150＝3 次/h。分子必須採新鮮空氣量，不能把室內循環風量全數算入；此數值本身並非任何用途的法定最低標準。",
    "optionExplanations": [
      "這是將容積除以流量的倒數。",
      "正確：450÷150＝3。",
      "計算多了一個十倍。",
      "應相除，不能相乘。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-environment-023",
    "slug": "environment",
    "source": "original",
    "questionNo": 23,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與視環境",
    "question": "同一理想點光源，受光面垂直光線且無反射光，距離由 2 m 增為 4 m，照度變為原來多少？",
    "options": [
      "兩倍",
      "一半",
      "四分之一",
      "四倍"
    ],
    "answer": 2,
    "solution": "在光強固定、受光面垂直於入射光且點光源近似成立時，照度 E＝I/r²。距離加倍，照度成為原來的四分之一。大面積光源近距離或有顯著反射光時，不能直接套用此簡化結果。",
    "explanation": "在光強固定、受光面垂直於入射光且點光源近似成立時，照度 E＝I/r²。距離加倍，照度成為原來的四分之一。大面積光源近距離或有顯著反射光時，不能直接套用此簡化結果。",
    "optionExplanations": [
      "距離增加不會提高此模型照度。",
      "忽略了距離平方。",
      "正確：比例為 (2/4)²。",
      "比值方向顛倒。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-environment-024",
    "slug": "environment",
    "source": "original",
    "questionNo": 24,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "聲環境",
    "question": "同一空間在擴散音場與 Sabine 模型適用時，增加等效吸音面積而容積不變，殘響時間如何變化？",
    "options": [
      "必定增加",
      "完全不變",
      "變成負數",
      "縮短"
    ],
    "answer": 3,
    "solution": "Sabine 模型的殘響時間 T＝0.161V/A，其中 V 為空間容積，A 為等效吸音面積。容積固定時增加吸音量，聲能衰減加快而殘響縮短。吸音與隔音不同，不能據此保證鄰室噪音同樣降低。",
    "explanation": "Sabine 模型的殘響時間 T＝0.161V/A，其中 V 為空間容積，A 為等效吸音面積。容積固定時增加吸音量，聲能衰減加快而殘響縮短。吸音與隔音不同，不能據此保證鄰室噪音同樣降低。",
    "optionExplanations": [
      "吸音增加使衰減加快。",
      "模型中 A 直接影響 T。",
      "正容積與正吸音量給出正時間。",
      "正確：T 與 A 成反比。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "基礎工程簡化模型。",
    "explanationSources": [
      {
        "title": "延伸教材：MIT OpenCourseWare",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-law-001",
    "slug": "law",
    "source": "original",
    "questionNo": 1,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築許可",
    "question": "依建築法第28條，辦理一般建築物新建，應申領哪一種執照？",
    "options": [
      "建造執照",
      "拆除執照",
      "僅使用執照",
      "以營業登記代替"
    ],
    "answer": 0,
    "solution": "第28條將新建列入建造執照的範圍。取得施工許可不等於完成後即可使用；使用階段另有使用執照制度。題目詢問一般新建的執照種類，並非免申請執照的特殊情形。",
    "explanation": "第28條將新建列入建造執照的範圍。取得施工許可不等於完成後即可使用；使用階段另有使用執照制度。題目詢問一般新建的執照種類，並非免申請執照的特殊情形。",
    "optionExplanations": [
      "正確：新建屬建造執照範圍。",
      "拆除執照處理拆除。",
      "使用執照不能取代新建施工許可。",
      "營業登記不能取代建築執照。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第28條；官方資料庫修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第28條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=28"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-law-002",
    "slug": "law",
    "source": "original",
    "questionNo": 2,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "權責與管理",
    "question": "依建築法第26條，工程已取得建築執照，但施工侵害鄰人財產，何者正確？",
    "options": [
      "有執照即一律免責",
      "相關人員仍應依法負責",
      "責任必定全由發照機關承擔",
      "鄰人不得主張權利"
    ],
    "answer": 1,
    "solution": "第26條區別行政許可與侵害責任。取得建築執照不代表對鄰產造成損害即可免責；起造、設計、監造或承造等人員，仍須依實際情形負各自法律責任，不能只憑發照便判定責任歸屬。",
    "explanation": "第26條區別行政許可與侵害責任。取得建築執照不代表對鄰產造成損害即可免責；起造、設計、監造或承造等人員，仍須依實際情形負各自法律責任，不能只憑發照便判定責任歸屬。",
    "optionExplanations": [
      "行政許可並非免責證明。",
      "正確：仍須依情形依法負責。",
      "發照不使全部責任移轉。",
      "執照不剝奪鄰人依法主張權利。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第26條；官方資料庫修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第26條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=26"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-law-003",
    "slug": "law",
    "source": "original",
    "questionNo": 3,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建造行為分類",
    "question": "依建築法第9條，原建築物全部拆除後重新建築，屬何種建造行為？",
    "options": [
      "修建",
      "改建",
      "新建",
      "僅屬設備更新"
    ],
    "answer": 2,
    "solution": "第9條的新建定義包含全部拆除原建築物後重行建築。因此即使基地原本已有建物，也不能只因在原址施工就歸為改建。判斷重點是拆除與重建範圍，而非基地是否曾經使用。",
    "explanation": "第9條的新建定義包含全部拆除原建築物後重行建築。因此即使基地原本已有建物，也不能只因在原址施工就歸為改建。判斷重點是拆除與重建範圍，而非基地是否曾經使用。",
    "optionExplanations": [
      "修建並非全部拆除重建。",
      "改建涉及部分拆除及其他條件。",
      "正確：全部拆除再建屬新建。",
      "全部重建不是單純設備更新。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第9條；官方資料庫修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第9條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=9"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-law-004",
    "slug": "law",
    "source": "original",
    "questionNo": 4,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "申請文件",
    "question": "依建築法第30條，申請建造執照應準備的文件，何者正確？",
    "options": [
      "只有估價單即可",
      "僅需房屋照片",
      "不必提出土地權利文件",
      "申請書、土地權利證明文件、工程圖樣及說明書"
    ],
    "answer": 3,
    "solution": "第30條列出建造執照申請的基本文件，包括申請書、土地權利證明文件及工程圖樣與說明書。不能用估價單或照片替代這些文件；其他法令或個案需要的資料，仍須依適用規定辦理。",
    "explanation": "第30條列出建造執照申請的基本文件，包括申請書、土地權利證明文件及工程圖樣與說明書。不能用估價單或照片替代這些文件；其他法令或個案需要的資料，仍須依適用規定辦理。",
    "optionExplanations": [
      "估價單不能取代法定申請文件。",
      "照片不足以替代必要文件。",
      "土地權利證明是條文列明項目。",
      "正確：符合第30條列明的基本文件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第30條；官方資料庫修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第30條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=30"
      }
    ],
    "sourceNote": "原創練習草稿；來源不是逐題專家審核證明。"
  },
  {
    "id": "original-structure-025",
    "slug": "structure",
    "source": "original",
    "questionNo": 25,
    "year": 0,
    "subject": "建築結構",
    "chapter": "支承反力",
    "question": "6 m 簡支梁在距左端 2 m 處承受向下 18 kN 集中力，忽略自重，左端反力為多少 kN？",
    "options": [
      "12",
      "6",
      "18",
      "36"
    ],
    "answer": 0,
    "solution": "對右端取矩：左反力×6＝18×4，故左反力為12 kN；右反力為6 kN。兩端反力和必須等於18 kN，不能把集中力平均分配，因為荷載不在跨中。",
    "explanation": "對右端取矩：左反力×6＝18×4，故左反力為12 kN；右反力為6 kN。兩端反力和必須等於18 kN，不能把集中力平均分配，因為荷載不在跨中。",
    "optionExplanations": [
      "正確：對右端取矩：左反力×6＝18×4，故左反力為12 kN；右反力為6 kN。兩端反力和必須等於18 kN，不能把集中力平均分配，因為荷載不在跨中。",
      "6 並非題設條件下的計算結果。對右端取矩：左反力×6＝18×4，故左反力為12 kN；右反力為6 kN。兩端反力和必須等於18 kN，不能把集中力平均分配，因為荷載不在跨中。",
      "18 並非題設條件下的計算結果。對右端取矩：左反力×6＝18×4，故左反力為12 kN；右反力為6 kN。兩端反力和必須等於18 kN，不能把集中力平均分配，因為荷載不在跨中。",
      "36 並非題設條件下的計算結果。對右端取矩：左反力×6＝18×4，故左反力為12 kN；右反力為6 kN。兩端反力和必須等於18 kN，不能把集中力平均分配，因為荷載不在跨中。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "reaction",
      "P": 18,
      "L": 6,
      "a": 2
    },
    "choiceValues": [
      12,
      6,
      18,
      36
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-026",
    "slug": "structure",
    "source": "original",
    "questionNo": 26,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁彎矩",
    "question": "4 m 簡支梁全跨承受 6 kN/m 均布載重，忽略自重，最大彎矩為多少 kN·m？",
    "options": [
      "48",
      "12",
      "24",
      "6"
    ],
    "answer": 1,
    "solution": "全跨均布載重之簡支梁跨中彎矩最大，M＝wL²/8＝6×16/8＝12 kN·m。先確認支承形式；若改為懸臂梁，公式與最大值位置均不同。",
    "explanation": "全跨均布載重之簡支梁跨中彎矩最大，M＝wL²/8＝6×16/8＝12 kN·m。先確認支承形式；若改為懸臂梁，公式與最大值位置均不同。",
    "optionExplanations": [
      "48 並非題設條件下的計算結果。全跨均布載重之簡支梁跨中彎矩最大，M＝wL²/8＝6×16/8＝12 kN·m。先確認支承形式；若改為懸臂梁，公式與最大值位置均不同。",
      "正確：全跨均布載重之簡支梁跨中彎矩最大，M＝wL²/8＝6×16/8＝12 kN·m。先確認支承形式；若改為懸臂梁，公式與最大值位置均不同。",
      "24 並非題設條件下的計算結果。全跨均布載重之簡支梁跨中彎矩最大，M＝wL²/8＝6×16/8＝12 kN·m。先確認支承形式；若改為懸臂梁，公式與最大值位置均不同。",
      "6 並非題設條件下的計算結果。全跨均布載重之簡支梁跨中彎矩最大，M＝wL²/8＝6×16/8＝12 kN·m。先確認支承形式；若改為懸臂梁，公式與最大值位置均不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "beam_udl",
      "w": 6,
      "L": 4
    },
    "choiceValues": [
      48,
      12,
      24,
      6
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-027",
    "slug": "structure",
    "source": "original",
    "questionNo": 27,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁彎矩",
    "question": "長 3 m 的理想懸臂梁，自由端承受 8 kN 向下力，固定端彎矩絕對值為多少 kN·m？",
    "options": [
      "12",
      "72",
      "24",
      "8"
    ],
    "answer": 2,
    "solution": "對固定端取矩，外力矩為8×3＝24 kN·m，固定端提供反向力矩維持平衡。此題求絕對值，不涉及正負號慣例；集中力作用在自由端，力臂就是全長。",
    "explanation": "對固定端取矩，外力矩為8×3＝24 kN·m，固定端提供反向力矩維持平衡。此題求絕對值，不涉及正負號慣例；集中力作用在自由端，力臂就是全長。",
    "optionExplanations": [
      "12 並非題設條件下的計算結果。對固定端取矩，外力矩為8×3＝24 kN·m，固定端提供反向力矩維持平衡。此題求絕對值，不涉及正負號慣例；集中力作用在自由端，力臂就是全長。",
      "72 並非題設條件下的計算結果。對固定端取矩，外力矩為8×3＝24 kN·m，固定端提供反向力矩維持平衡。此題求絕對值，不涉及正負號慣例；集中力作用在自由端，力臂就是全長。",
      "正確：對固定端取矩，外力矩為8×3＝24 kN·m，固定端提供反向力矩維持平衡。此題求絕對值，不涉及正負號慣例；集中力作用在自由端，力臂就是全長。",
      "8 並非題設條件下的計算結果。對固定端取矩，外力矩為8×3＝24 kN·m，固定端提供反向力矩維持平衡。此題求絕對值，不涉及正負號慣例；集中力作用在自由端，力臂就是全長。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "cantilever",
      "P": 8,
      "L": 3
    },
    "choiceValues": [
      12,
      72,
      24,
      8
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-028",
    "slug": "structure",
    "source": "original",
    "questionNo": 28,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "均勻桿受 90 kN 軸向拉力，截面積 3000 mm²，平均正應力為多少 MPa？",
    "options": [
      "3",
      "300",
      "270",
      "30"
    ],
    "answer": 3,
    "solution": "先把90 kN轉成90000 N，再除以3000 mm²，得到30 N/mm²，即30 MPa。這是軸力通過截面形心時的平均正應力，不含局部應力集中或偏心彎曲。",
    "explanation": "先把90 kN轉成90000 N，再除以3000 mm²，得到30 N/mm²，即30 MPa。這是軸力通過截面形心時的平均正應力，不含局部應力集中或偏心彎曲。",
    "optionExplanations": [
      "3 並非題設條件下的計算結果。先把90 kN轉成90000 N，再除以3000 mm²，得到30 N/mm²，即30 MPa。這是軸力通過截面形心時的平均正應力，不含局部應力集中或偏心彎曲。",
      "300 並非題設條件下的計算結果。先把90 kN轉成90000 N，再除以3000 mm²，得到30 N/mm²，即30 MPa。這是軸力通過截面形心時的平均正應力，不含局部應力集中或偏心彎曲。",
      "270 並非題設條件下的計算結果。先把90 kN轉成90000 N，再除以3000 mm²，得到30 N/mm²，即30 MPa。這是軸力通過截面形心時的平均正應力，不含局部應力集中或偏心彎曲。",
      "正確：先把90 kN轉成90000 N，再除以3000 mm²，得到30 N/mm²，即30 MPa。這是軸力通過截面形心時的平均正應力，不含局部應力集中或偏心彎曲。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "axial_stress",
      "N": 90,
      "A": 3000
    },
    "choiceValues": [
      3,
      300,
      270,
      30
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-029",
    "slug": "structure",
    "source": "original",
    "questionNo": 29,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "線彈性等截面桿 N＝60 kN、L＝2000 mm、E＝200000 N/mm²、A＝1000 mm²，伸長量為多少 mm？",
    "options": [
      "0.6",
      "6",
      "0.06",
      "1.2"
    ],
    "answer": 0,
    "solution": "使用δ＝NL/(EA)，並先將60 kN轉成60000 N。代入60000×2000/(200000×1000)＝0.6 mm。公式假設等截面、均勻材料與軸向載重，且仍在線彈性範圍。",
    "explanation": "使用δ＝NL/(EA)，並先將60 kN轉成60000 N。代入60000×2000/(200000×1000)＝0.6 mm。公式假設等截面、均勻材料與軸向載重，且仍在線彈性範圍。",
    "optionExplanations": [
      "正確：使用δ＝NL/(EA)，並先將60 kN轉成60000 N。代入60000×2000/(200000×1000)＝0.6 mm。公式假設等截面、均勻材料與軸向載重，且仍在線彈性範圍。",
      "6 並非題設條件下的計算結果。使用δ＝NL/(EA)，並先將60 kN轉成60000 N。代入60000×2000/(200000×1000)＝0.6 mm。公式假設等截面、均勻材料與軸向載重，且仍在線彈性範圍。",
      "0.06 並非題設條件下的計算結果。使用δ＝NL/(EA)，並先將60 kN轉成60000 N。代入60000×2000/(200000×1000)＝0.6 mm。公式假設等截面、均勻材料與軸向載重，且仍在線彈性範圍。",
      "1.2 並非題設條件下的計算結果。使用δ＝NL/(EA)，並先將60 kN轉成60000 N。代入60000×2000/(200000×1000)＝0.6 mm。公式假設等截面、均勻材料與軸向載重，且仍在線彈性範圍。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "axial_delta",
      "N": 60,
      "L": 2000,
      "E": 200000,
      "A": 1000
    },
    "choiceValues": [
      0.6,
      6,
      0.06,
      1.2
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-030",
    "slug": "structure",
    "source": "original",
    "questionNo": 30,
    "year": 0,
    "subject": "建築結構",
    "chapter": "截面性質",
    "question": "矩形截面寬度不變，沿彎曲方向高度增為原來的3倍，形心軸慣性矩變為幾倍？",
    "options": [
      "81",
      "27",
      "3",
      "9"
    ],
    "answer": 1,
    "solution": "矩形截面的形心軸慣性矩為bh³/12。保持寬度b不變時，高度乘以3，慣性矩乘以3³＝27；應區分慣性矩與截面面積及截面模數，三者的高度次方不同。",
    "explanation": "矩形截面的形心軸慣性矩為bh³/12。保持寬度b不變時，高度乘以3，慣性矩乘以3³＝27；應區分慣性矩與截面面積及截面模數，三者的高度次方不同。",
    "optionExplanations": [
      "81 並非題設條件下的計算結果。矩形截面的形心軸慣性矩為bh³/12。保持寬度b不變時，高度乘以3，慣性矩乘以3³＝27；應區分慣性矩與截面面積及截面模數，三者的高度次方不同。",
      "正確：矩形截面的形心軸慣性矩為bh³/12。保持寬度b不變時，高度乘以3，慣性矩乘以3³＝27；應區分慣性矩與截面面積及截面模數，三者的高度次方不同。",
      "3 並非題設條件下的計算結果。矩形截面的形心軸慣性矩為bh³/12。保持寬度b不變時，高度乘以3，慣性矩乘以3³＝27；應區分慣性矩與截面面積及截面模數，三者的高度次方不同。",
      "9 並非題設條件下的計算結果。矩形截面的形心軸慣性矩為bh³/12。保持寬度b不變時，高度乘以3，慣性矩乘以3³＝27；應區分慣性矩與截面面積及截面模數，三者的高度次方不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "inertia_ratio",
      "factor": 3
    },
    "choiceValues": [
      81,
      27,
      3,
      9
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-031",
    "slug": "structure",
    "source": "original",
    "questionNo": 31,
    "year": 0,
    "subject": "建築結構",
    "chapter": "柱與穩定",
    "question": "理想歐拉柱 E、I、K 不變，實際長度縮成原來一半，臨界挫屈載重為原來幾倍？",
    "options": [
      "0.5",
      "0.25",
      "4",
      "2"
    ],
    "answer": 2,
    "solution": "歐拉公式Pcr＝π²EI/(KL)²。長度變成0.5倍，臨界載重比例為1/0.5²＝4。題目假設仍符合細長柱線彈性挫屈條件，不能套用至材料先降伏的短柱。",
    "explanation": "歐拉公式Pcr＝π²EI/(KL)²。長度變成0.5倍，臨界載重比例為1/0.5²＝4。題目假設仍符合細長柱線彈性挫屈條件，不能套用至材料先降伏的短柱。",
    "optionExplanations": [
      "0.5 並非題設條件下的計算結果。歐拉公式Pcr＝π²EI/(KL)²。長度變成0.5倍，臨界載重比例為1/0.5²＝4。題目假設仍符合細長柱線彈性挫屈條件，不能套用至材料先降伏的短柱。",
      "0.25 並非題設條件下的計算結果。歐拉公式Pcr＝π²EI/(KL)²。長度變成0.5倍，臨界載重比例為1/0.5²＝4。題目假設仍符合細長柱線彈性挫屈條件，不能套用至材料先降伏的短柱。",
      "正確：歐拉公式Pcr＝π²EI/(KL)²。長度變成0.5倍，臨界載重比例為1/0.5²＝4。題目假設仍符合細長柱線彈性挫屈條件，不能套用至材料先降伏的短柱。",
      "2 並非題設條件下的計算結果。歐拉公式Pcr＝π²EI/(KL)²。長度變成0.5倍，臨界載重比例為1/0.5²＝4。題目假設仍符合細長柱線彈性挫屈條件，不能套用至材料先降伏的短柱。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "euler_length",
      "factor": 0.5
    },
    "choiceValues": [
      0.5,
      0.25,
      4,
      2
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-032",
    "slug": "structure",
    "source": "original",
    "questionNo": 32,
    "year": 0,
    "subject": "建築結構",
    "chapter": "柱與穩定",
    "question": "兩根理想歐拉柱 E、I、L 相同，甲 K＝0.5、乙 K＝1，甲的臨界載重為乙的幾倍？",
    "options": [
      "2",
      "0.5",
      "1",
      "4"
    ],
    "answer": 3,
    "solution": "固定E、I、L時，臨界載重與有效長度係數K的平方成反比。甲對乙的比值為(1/0.5)²＝4。K值由題目直接給定，不應自行以未說明的真實接頭條件替代。",
    "explanation": "固定E、I、L時，臨界載重與有效長度係數K的平方成反比。甲對乙的比值為(1/0.5)²＝4。K值由題目直接給定，不應自行以未說明的真實接頭條件替代。",
    "optionExplanations": [
      "2 並非題設條件下的計算結果。固定E、I、L時，臨界載重與有效長度係數K的平方成反比。甲對乙的比值為(1/0.5)²＝4。K值由題目直接給定，不應自行以未說明的真實接頭條件替代。",
      "0.5 並非題設條件下的計算結果。固定E、I、L時，臨界載重與有效長度係數K的平方成反比。甲對乙的比值為(1/0.5)²＝4。K值由題目直接給定，不應自行以未說明的真實接頭條件替代。",
      "1 並非題設條件下的計算結果。固定E、I、L時，臨界載重與有效長度係數K的平方成反比。甲對乙的比值為(1/0.5)²＝4。K值由題目直接給定，不應自行以未說明的真實接頭條件替代。",
      "正確：固定E、I、L時，臨界載重與有效長度係數K的平方成反比。甲對乙的比值為(1/0.5)²＝4。K值由題目直接給定，不應自行以未說明的真實接頭條件替代。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "euler_K",
      "K1": 0.5,
      "K2": 1
    },
    "choiceValues": [
      2,
      0.5,
      1,
      4
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-033",
    "slug": "structure",
    "source": "original",
    "questionNo": 33,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁的變形",
    "question": "均布載重簡支梁 w、E、I 不變，跨距增加為1.5倍，最大撓度為原來幾倍？",
    "options": [
      "5.0625",
      "1.5",
      "2.25",
      "3.375"
    ],
    "answer": 0,
    "solution": "均布載重簡支梁最大撓度為5wL⁴/(384EI)。題設固定單位長度載重w，所以比例為1.5⁴＝5.0625。若固定的是總載重，不能沿用相同的四次方倍率。",
    "explanation": "均布載重簡支梁最大撓度為5wL⁴/(384EI)。題設固定單位長度載重w，所以比例為1.5⁴＝5.0625。若固定的是總載重，不能沿用相同的四次方倍率。",
    "optionExplanations": [
      "正確：均布載重簡支梁最大撓度為5wL⁴/(384EI)。題設固定單位長度載重w，所以比例為1.5⁴＝5.0625。若固定的是總載重，不能沿用相同的四次方倍率。",
      "1.5 並非題設條件下的計算結果。均布載重簡支梁最大撓度為5wL⁴/(384EI)。題設固定單位長度載重w，所以比例為1.5⁴＝5.0625。若固定的是總載重，不能沿用相同的四次方倍率。",
      "2.25 並非題設條件下的計算結果。均布載重簡支梁最大撓度為5wL⁴/(384EI)。題設固定單位長度載重w，所以比例為1.5⁴＝5.0625。若固定的是總載重，不能沿用相同的四次方倍率。",
      "3.375 並非題設條件下的計算結果。均布載重簡支梁最大撓度為5wL⁴/(384EI)。題設固定單位長度載重w，所以比例為1.5⁴＝5.0625。若固定的是總載重，不能沿用相同的四次方倍率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "deflection_span",
      "factor": 1.5
    },
    "choiceValues": [
      5.0625,
      1.5,
      2.25,
      3.375
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-034",
    "slug": "structure",
    "source": "original",
    "questionNo": 34,
    "year": 0,
    "subject": "建築結構",
    "chapter": "受力分配",
    "question": "剛性頂板保持水平，兩根等長同材質柱只作軸向變形，甲面積為乙的3倍，總力120 kN，甲分擔多少 kN？",
    "options": [
      "120",
      "90",
      "60",
      "30"
    ],
    "answer": 1,
    "solution": "兩柱位移相同，軸向勁度EA/L之比為3：1，所以甲承擔總力的3/4，即90 kN。題目已限制頂板保持水平，若容許轉動或存在偏心，不能只用這個比例分配。",
    "explanation": "兩柱位移相同，軸向勁度EA/L之比為3：1，所以甲承擔總力的3/4，即90 kN。題目已限制頂板保持水平，若容許轉動或存在偏心，不能只用這個比例分配。",
    "optionExplanations": [
      "120 並非題設條件下的計算結果。兩柱位移相同，軸向勁度EA/L之比為3：1，所以甲承擔總力的3/4，即90 kN。題目已限制頂板保持水平，若容許轉動或存在偏心，不能只用這個比例分配。",
      "正確：兩柱位移相同，軸向勁度EA/L之比為3：1，所以甲承擔總力的3/4，即90 kN。題目已限制頂板保持水平，若容許轉動或存在偏心，不能只用這個比例分配。",
      "60 並非題設條件下的計算結果。兩柱位移相同，軸向勁度EA/L之比為3：1，所以甲承擔總力的3/4，即90 kN。題目已限制頂板保持水平，若容許轉動或存在偏心，不能只用這個比例分配。",
      "30 並非題設條件下的計算結果。兩柱位移相同，軸向勁度EA/L之比為3：1，所以甲承擔總力的3/4，即90 kN。題目已限制頂板保持水平，若容許轉動或存在偏心，不能只用這個比例分配。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "parallel_columns",
      "total": 120,
      "ratio": 3
    },
    "choiceValues": [
      120,
      90,
      60,
      30
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-035",
    "slug": "structure",
    "source": "original",
    "questionNo": 35,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震與動力",
    "question": "單自由度線彈性系統質量不變，勁度成為9倍，自然週期變為原來多少倍？",
    "options": [
      "0.1111111111111111",
      "9",
      "0.3333333333333333",
      "3"
    ],
    "answer": 2,
    "solution": "自然週期T＝2π√(m/k)。勁度乘以9而質量不變，週期比例為1/√9＝1/3。週期變短只反映此理想模型，並不能直接推論任意地震下的位移或加速度大小。",
    "explanation": "自然週期T＝2π√(m/k)。勁度乘以9而質量不變，週期比例為1/√9＝1/3。週期變短只反映此理想模型，並不能直接推論任意地震下的位移或加速度大小。",
    "optionExplanations": [
      "0.1111111111111111 並非題設條件下的計算結果。自然週期T＝2π√(m/k)。勁度乘以9而質量不變，週期比例為1/√9＝1/3。週期變短只反映此理想模型，並不能直接推論任意地震下的位移或加速度大小。",
      "9 並非題設條件下的計算結果。自然週期T＝2π√(m/k)。勁度乘以9而質量不變，週期比例為1/√9＝1/3。週期變短只反映此理想模型，並不能直接推論任意地震下的位移或加速度大小。",
      "正確：自然週期T＝2π√(m/k)。勁度乘以9而質量不變，週期比例為1/√9＝1/3。週期變短只反映此理想模型，並不能直接推論任意地震下的位移或加速度大小。",
      "3 並非題設條件下的計算結果。自然週期T＝2π√(m/k)。勁度乘以9而質量不變，週期比例為1/√9＝1/3。週期變短只反映此理想模型，並不能直接推論任意地震下的位移或加速度大小。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "period_stiffness",
      "factor": 9
    },
    "choiceValues": [
      0.1111111111111111,
      9,
      0.3333333333333333,
      3
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-036",
    "slug": "structure",
    "source": "original",
    "questionNo": 36,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震與動力",
    "question": "柱承受固定軸向力500 kN，頂端相對側移0.03 m，簡化P–Δ附加彎矩為多少 kN·m？",
    "options": [
      "150",
      "0.06",
      "500",
      "15"
    ],
    "answer": 3,
    "solution": "簡化二階效應以軸力乘側移估計附加彎矩，即500×0.03＝15 kN·m。側移要用公尺才能得到kN·m；這只是題設的附加量，仍須與一階效應分開理解。",
    "explanation": "簡化二階效應以軸力乘側移估計附加彎矩，即500×0.03＝15 kN·m。側移要用公尺才能得到kN·m；這只是題設的附加量，仍須與一階效應分開理解。",
    "optionExplanations": [
      "150 並非題設條件下的計算結果。簡化二階效應以軸力乘側移估計附加彎矩，即500×0.03＝15 kN·m。側移要用公尺才能得到kN·m；這只是題設的附加量，仍須與一階效應分開理解。",
      "0.06 並非題設條件下的計算結果。簡化二階效應以軸力乘側移估計附加彎矩，即500×0.03＝15 kN·m。側移要用公尺才能得到kN·m；這只是題設的附加量，仍須與一階效應分開理解。",
      "500 並非題設條件下的計算結果。簡化二階效應以軸力乘側移估計附加彎矩，即500×0.03＝15 kN·m。側移要用公尺才能得到kN·m；這只是題設的附加量，仍須與一階效應分開理解。",
      "正確：簡化二階效應以軸力乘側移估計附加彎矩，即500×0.03＝15 kN·m。側移要用公尺才能得到kN·m；這只是題設的附加量，仍須與一階效應分開理解。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "pdelta",
      "P": 500,
      "delta": 0.03
    },
    "choiceValues": [
      150,
      0.06,
      500,
      15
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-037",
    "slug": "structure",
    "source": "original",
    "questionNo": 37,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓層剪力",
    "question": "三層建築各層水平力由下至上為10、20、30 kN且同向，第一層底部剪力為多少 kN？",
    "options": [
      "60",
      "30",
      "20",
      "10"
    ],
    "answer": 0,
    "solution": "在第一層底部切開自由體，其上全部樓層水平力均須經切面傳遞，因此剪力為10＋20＋30＝60 kN。樓層剪力是上方荷載累加，不等於該樓層單獨施加的水平力。",
    "explanation": "在第一層底部切開自由體，其上全部樓層水平力均須經切面傳遞，因此剪力為10＋20＋30＝60 kN。樓層剪力是上方荷載累加，不等於該樓層單獨施加的水平力。",
    "optionExplanations": [
      "正確：在第一層底部切開自由體，其上全部樓層水平力均須經切面傳遞，因此剪力為10＋20＋30＝60 kN。樓層剪力是上方荷載累加，不等於該樓層單獨施加的水平力。",
      "30 並非題設條件下的計算結果。在第一層底部切開自由體，其上全部樓層水平力均須經切面傳遞，因此剪力為10＋20＋30＝60 kN。樓層剪力是上方荷載累加，不等於該樓層單獨施加的水平力。",
      "20 並非題設條件下的計算結果。在第一層底部切開自由體，其上全部樓層水平力均須經切面傳遞，因此剪力為10＋20＋30＝60 kN。樓層剪力是上方荷載累加，不等於該樓層單獨施加的水平力。",
      "10 並非題設條件下的計算結果。在第一層底部切開自由體，其上全部樓層水平力均須經切面傳遞，因此剪力為10＋20＋30＝60 kN。樓層剪力是上方荷載累加，不等於該樓層單獨施加的水平力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "story_shear",
      "loads": [
        10,
        20,
        30
      ]
    },
    "choiceValues": [
      60,
      30,
      20,
      10
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-038",
    "slug": "structure",
    "source": "original",
    "questionNo": 38,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "兩端完全限制伸縮的線彈性桿，E＝200000 MPa、α＝0.00001/°C，升溫20°C，拉應力取正時熱應力為多少 MPa？",
    "options": [
      "4",
      "-40",
      "40",
      "-4"
    ],
    "answer": 1,
    "solution": "自由熱膨脹被完全拘束，須由壓縮機械應變抵銷，所以σ＝−EαΔT＝−200000×0.00001×20＝−40 MPa。若支承可以移動或材料產生塑性，不能直接套用完全拘束模型。",
    "explanation": "自由熱膨脹被完全拘束，須由壓縮機械應變抵銷，所以σ＝−EαΔT＝−200000×0.00001×20＝−40 MPa。若支承可以移動或材料產生塑性，不能直接套用完全拘束模型。",
    "optionExplanations": [
      "4 並非題設條件下的計算結果。自由熱膨脹被完全拘束，須由壓縮機械應變抵銷，所以σ＝−EαΔT＝−200000×0.00001×20＝−40 MPa。若支承可以移動或材料產生塑性，不能直接套用完全拘束模型。",
      "正確：自由熱膨脹被完全拘束，須由壓縮機械應變抵銷，所以σ＝−EαΔT＝−200000×0.00001×20＝−40 MPa。若支承可以移動或材料產生塑性，不能直接套用完全拘束模型。",
      "40 並非題設條件下的計算結果。自由熱膨脹被完全拘束，須由壓縮機械應變抵銷，所以σ＝−EαΔT＝−200000×0.00001×20＝−40 MPa。若支承可以移動或材料產生塑性，不能直接套用完全拘束模型。",
      "-4 並非題設條件下的計算結果。自由熱膨脹被完全拘束，須由壓縮機械應變抵銷，所以σ＝−EαΔT＝−200000×0.00001×20＝−40 MPa。若支承可以移動或材料產生塑性，不能直接套用完全拘束模型。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "thermal_stress",
      "E": 200000,
      "alpha": 1e-05,
      "dT": 20
    },
    "choiceValues": [
      4,
      -40,
      40,
      -4
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-039",
    "slug": "structure",
    "source": "original",
    "questionNo": 39,
    "year": 0,
    "subject": "建築結構",
    "chapter": "基礎與土壓",
    "question": "基礎承受通過底面形心的垂直力600 kN，底面2 m×3 m，假設均勻接觸壓力，平均壓力為多少 kPa？",
    "options": [
      "300",
      "3600",
      "100",
      "600"
    ],
    "answer": 2,
    "solution": "底面積為2×3＝6 m²，平均接觸壓力為600/6＝100 kN/m²，即100 kPa。這是中心受壓與均勻壓力假設下的平均值，不代表已完成承載力、沉陷或偏心檢核。",
    "explanation": "底面積為2×3＝6 m²，平均接觸壓力為600/6＝100 kN/m²，即100 kPa。這是中心受壓與均勻壓力假設下的平均值，不代表已完成承載力、沉陷或偏心檢核。",
    "optionExplanations": [
      "300 並非題設條件下的計算結果。底面積為2×3＝6 m²，平均接觸壓力為600/6＝100 kN/m²，即100 kPa。這是中心受壓與均勻壓力假設下的平均值，不代表已完成承載力、沉陷或偏心檢核。",
      "3600 並非題設條件下的計算結果。底面積為2×3＝6 m²，平均接觸壓力為600/6＝100 kN/m²，即100 kPa。這是中心受壓與均勻壓力假設下的平均值，不代表已完成承載力、沉陷或偏心檢核。",
      "正確：底面積為2×3＝6 m²，平均接觸壓力為600/6＝100 kN/m²，即100 kPa。這是中心受壓與均勻壓力假設下的平均值，不代表已完成承載力、沉陷或偏心檢核。",
      "600 並非題設條件下的計算結果。底面積為2×3＝6 m²，平均接觸壓力為600/6＝100 kN/m²，即100 kPa。這是中心受壓與均勻壓力假設下的平均值，不代表已完成承載力、沉陷或偏心檢核。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "bearing",
      "N": 600,
      "b": 2,
      "L": 3
    },
    "choiceValues": [
      300,
      3600,
      100,
      600
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-040",
    "slug": "structure",
    "source": "original",
    "questionNo": 40,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構系統",
    "question": "水平力40 kN的作用線距參考中心0.75 m，其靜力偏心扭矩絕對值為多少 kN·m？",
    "options": [
      "40",
      "53.33",
      "0.01875",
      "30"
    ],
    "answer": 3,
    "solution": "力矩為力乘垂直力臂，故40×0.75＝30 kN·m。須使用作用線到參考中心的垂直距離，不是沿任意方向量測的距離；此處僅求靜力偏心效應，未包含動力放大。",
    "explanation": "力矩為力乘垂直力臂，故40×0.75＝30 kN·m。須使用作用線到參考中心的垂直距離，不是沿任意方向量測的距離；此處僅求靜力偏心效應，未包含動力放大。",
    "optionExplanations": [
      "40 並非題設條件下的計算結果。力矩為力乘垂直力臂，故40×0.75＝30 kN·m。須使用作用線到參考中心的垂直距離，不是沿任意方向量測的距離；此處僅求靜力偏心效應，未包含動力放大。",
      "53.33 並非題設條件下的計算結果。力矩為力乘垂直力臂，故40×0.75＝30 kN·m。須使用作用線到參考中心的垂直距離，不是沿任意方向量測的距離；此處僅求靜力偏心效應，未包含動力放大。",
      "0.01875 並非題設條件下的計算結果。力矩為力乘垂直力臂，故40×0.75＝30 kN·m。須使用作用線到參考中心的垂直距離，不是沿任意方向量測的距離；此處僅求靜力偏心效應，未包含動力放大。",
      "正確：力矩為力乘垂直力臂，故40×0.75＝30 kN·m。須使用作用線到參考中心的垂直距離，不是沿任意方向量測的距離；此處僅求靜力偏心效應，未包含動力放大。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "torsion",
      "F": 40,
      "e": 0.75
    },
    "choiceValues": [
      40,
      53.33,
      0.01875,
      30
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-025",
    "slug": "environment",
    "source": "original",
    "questionNo": 25,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "牆體U＝0.8 W/(m²·K)、面積25 m²、溫差15 K，穩態傳熱量為多少 W？",
    "options": [
      "300",
      "30",
      "468.75",
      "750"
    ],
    "answer": 0,
    "solution": "以Q＝UAΔT計算，0.8×25×15＝300 W。U為整體熱傳透率，不是單一材料導熱係數；題目為穩態簡化計算，未計入日射、熱容量、空氣滲漏等額外影響。",
    "explanation": "以Q＝UAΔT計算，0.8×25×15＝300 W。U為整體熱傳透率，不是單一材料導熱係數；題目為穩態簡化計算，未計入日射、熱容量、空氣滲漏等額外影響。",
    "optionExplanations": [
      "正確：以Q＝UAΔT計算，0.8×25×15＝300 W。U為整體熱傳透率，不是單一材料導熱係數；題目為穩態簡化計算，未計入日射、熱容量、空氣滲漏等額外影響。",
      "30 並非題設條件下的計算結果。以Q＝UAΔT計算，0.8×25×15＝300 W。U為整體熱傳透率，不是單一材料導熱係數；題目為穩態簡化計算，未計入日射、熱容量、空氣滲漏等額外影響。",
      "468.75 並非題設條件下的計算結果。以Q＝UAΔT計算，0.8×25×15＝300 W。U為整體熱傳透率，不是單一材料導熱係數；題目為穩態簡化計算，未計入日射、熱容量、空氣滲漏等額外影響。",
      "750 並非題設條件下的計算結果。以Q＝UAΔT計算，0.8×25×15＝300 W。U為整體熱傳透率，不是單一材料導熱係數；題目為穩態簡化計算，未計入日射、熱容量、空氣滲漏等額外影響。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "heat_flow",
      "U": 0.8,
      "A": 25,
      "dT": 15
    },
    "choiceValues": [
      300,
      30,
      468.75,
      750
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-026",
    "slug": "environment",
    "source": "original",
    "questionNo": 26,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "均質保溫層厚0.08 m、導熱係數0.04 W/(m·K)，單位面積熱阻為多少 m²·K/W？",
    "options": [
      "20",
      "2",
      "0.5",
      "0.0032"
    ],
    "answer": 1,
    "solution": "材料層單位面積熱阻R＝d/k＝0.08/0.04＝2 m²·K/W。不能把厚度與導熱係數相乘；這只是該材料層熱阻，若求整體牆體U值還須加其他層與表面熱阻。",
    "explanation": "材料層單位面積熱阻R＝d/k＝0.08/0.04＝2 m²·K/W。不能把厚度與導熱係數相乘；這只是該材料層熱阻，若求整體牆體U值還須加其他層與表面熱阻。",
    "optionExplanations": [
      "20 並非題設條件下的計算結果。材料層單位面積熱阻R＝d/k＝0.08/0.04＝2 m²·K/W。不能把厚度與導熱係數相乘；這只是該材料層熱阻，若求整體牆體U值還須加其他層與表面熱阻。",
      "正確：材料層單位面積熱阻R＝d/k＝0.08/0.04＝2 m²·K/W。不能把厚度與導熱係數相乘；這只是該材料層熱阻，若求整體牆體U值還須加其他層與表面熱阻。",
      "0.5 並非題設條件下的計算結果。材料層單位面積熱阻R＝d/k＝0.08/0.04＝2 m²·K/W。不能把厚度與導熱係數相乘；這只是該材料層熱阻，若求整體牆體U值還須加其他層與表面熱阻。",
      "0.0032 並非題設條件下的計算結果。材料層單位面積熱阻R＝d/k＝0.08/0.04＝2 m²·K/W。不能把厚度與導熱係數相乘；這只是該材料層熱阻，若求整體牆體U值還須加其他層與表面熱阻。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "thermal_R",
      "d": 0.08,
      "k": 0.04
    },
    "choiceValues": [
      20,
      2,
      0.5,
      0.0032
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-027",
    "slug": "environment",
    "source": "original",
    "questionNo": 27,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "牆體各串聯層及內外表面熱阻合計為2.5 m²·K/W，整體U值為多少 W/(m²·K)？",
    "options": [
      "5",
      "0.2",
      "0.4",
      "2.5"
    ],
    "answer": 2,
    "solution": "一維串聯熱流下，總熱阻是各層及表面熱阻相加，整體熱傳透率為其倒數，所以U＝1/2.5＝0.4。題目已提供全部熱阻，不應再次加入表面熱阻而重複計算。",
    "explanation": "一維串聯熱流下，總熱阻是各層及表面熱阻相加，整體熱傳透率為其倒數，所以U＝1/2.5＝0.4。題目已提供全部熱阻，不應再次加入表面熱阻而重複計算。",
    "optionExplanations": [
      "5 並非題設條件下的計算結果。一維串聯熱流下，總熱阻是各層及表面熱阻相加，整體熱傳透率為其倒數，所以U＝1/2.5＝0.4。題目已提供全部熱阻，不應再次加入表面熱阻而重複計算。",
      "0.2 並非題設條件下的計算結果。一維串聯熱流下，總熱阻是各層及表面熱阻相加，整體熱傳透率為其倒數，所以U＝1/2.5＝0.4。題目已提供全部熱阻，不應再次加入表面熱阻而重複計算。",
      "正確：一維串聯熱流下，總熱阻是各層及表面熱阻相加，整體熱傳透率為其倒數，所以U＝1/2.5＝0.4。題目已提供全部熱阻，不應再次加入表面熱阻而重複計算。",
      "2.5 並非題設條件下的計算結果。一維串聯熱流下，總熱阻是各層及表面熱阻相加，整體熱傳透率為其倒數，所以U＝1/2.5＝0.4。題目已提供全部熱阻，不應再次加入表面熱阻而重複計算。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "series_U",
      "R": [
        0.1,
        2,
        0.4
      ]
    },
    "choiceValues": [
      5,
      0.2,
      0.4,
      2.5
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-028",
    "slug": "environment",
    "source": "original",
    "questionNo": 28,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "外牆80%面積的U值為0.5、20%為2，假設兩路平行熱流且溫差相同，平均U值為多少？",
    "options": [
      "1.25",
      "2.5",
      "0.4",
      "0.8"
    ],
    "answer": 3,
    "solution": "平行路徑在相同溫差下，各部分熱流按面積加總，故平均U＝0.8×0.5＋0.2×2＝0.8。應按面積加權U值，不是直接平均兩個數，也不是把兩條路徑當串聯熱阻。",
    "explanation": "平行路徑在相同溫差下，各部分熱流按面積加總，故平均U＝0.8×0.5＋0.2×2＝0.8。應按面積加權U值，不是直接平均兩個數，也不是把兩條路徑當串聯熱阻。",
    "optionExplanations": [
      "1.25 並非題設條件下的計算結果。平行路徑在相同溫差下，各部分熱流按面積加總，故平均U＝0.8×0.5＋0.2×2＝0.8。應按面積加權U值，不是直接平均兩個數，也不是把兩條路徑當串聯熱阻。",
      "2.5 並非題設條件下的計算結果。平行路徑在相同溫差下，各部分熱流按面積加總，故平均U＝0.8×0.5＋0.2×2＝0.8。應按面積加權U值，不是直接平均兩個數，也不是把兩條路徑當串聯熱阻。",
      "0.4 並非題設條件下的計算結果。平行路徑在相同溫差下，各部分熱流按面積加總，故平均U＝0.8×0.5＋0.2×2＝0.8。應按面積加權U值，不是直接平均兩個數，也不是把兩條路徑當串聯熱阻。",
      "正確：平行路徑在相同溫差下，各部分熱流按面積加總，故平均U＝0.8×0.5＋0.2×2＝0.8。應按面積加權U值，不是直接平均兩個數，也不是把兩條路徑當串聯熱阻。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "parallel_U",
      "f": 0.8,
      "U1": 0.5,
      "U2": 2
    },
    "choiceValues": [
      1.25,
      2.5,
      0.4,
      0.8
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-029",
    "slug": "environment",
    "source": "original",
    "questionNo": 29,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "日射與遮陽",
    "question": "玻璃面積8 m²、入射日射500 W/m²、SHGC＝0.3，簡化日射得熱為多少 W？",
    "options": [
      "1200",
      "4000",
      "150",
      "13333"
    ],
    "answer": 0,
    "solution": "日射得熱為面積乘日射強度再乘SHGC，8×500×0.3＝1200 W。SHGC為日射熱取得係數，不能當作可見光透射率；這裡未計入室內外溫差造成的另外導熱負荷。",
    "explanation": "日射得熱為面積乘日射強度再乘SHGC，8×500×0.3＝1200 W。SHGC為日射熱取得係數，不能當作可見光透射率；這裡未計入室內外溫差造成的另外導熱負荷。",
    "optionExplanations": [
      "正確：日射得熱為面積乘日射強度再乘SHGC，8×500×0.3＝1200 W。SHGC為日射熱取得係數，不能當作可見光透射率；這裡未計入室內外溫差造成的另外導熱負荷。",
      "4000 並非題設條件下的計算結果。日射得熱為面積乘日射強度再乘SHGC，8×500×0.3＝1200 W。SHGC為日射熱取得係數，不能當作可見光透射率；這裡未計入室內外溫差造成的另外導熱負荷。",
      "150 並非題設條件下的計算結果。日射得熱為面積乘日射強度再乘SHGC，8×500×0.3＝1200 W。SHGC為日射熱取得係數，不能當作可見光透射率；這裡未計入室內外溫差造成的另外導熱負荷。",
      "13333 並非題設條件下的計算結果。日射得熱為面積乘日射強度再乘SHGC，8×500×0.3＝1200 W。SHGC為日射熱取得係數，不能當作可見光透射率；這裡未計入室內外溫差造成的另外導熱負荷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "solar",
      "A": 8,
      "G": 500,
      "shgc": 0.3
    },
    "choiceValues": [
      1200,
      4000,
      150,
      13333
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-030",
    "slug": "environment",
    "source": "original",
    "questionNo": 30,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "通風與空氣品質",
    "question": "密閉均勻混合空間容積200 m³，室外新風600 m³/h，忽略其他進排氣，新風換氣次數為多少次/h？",
    "options": [
      "30",
      "3",
      "0.333",
      "1200"
    ],
    "answer": 1,
    "solution": "換氣次數等於室外新風量除以空間容積，即600/200＝3次/h。室內循環風量不應混入新風量；此題只算體積換氣率，並未據此宣稱符合特定用途的法定通風標準。",
    "explanation": "換氣次數等於室外新風量除以空間容積，即600/200＝3次/h。室內循環風量不應混入新風量；此題只算體積換氣率，並未據此宣稱符合特定用途的法定通風標準。",
    "optionExplanations": [
      "30 並非題設條件下的計算結果。換氣次數等於室外新風量除以空間容積，即600/200＝3次/h。室內循環風量不應混入新風量；此題只算體積換氣率，並未據此宣稱符合特定用途的法定通風標準。",
      "正確：換氣次數等於室外新風量除以空間容積，即600/200＝3次/h。室內循環風量不應混入新風量；此題只算體積換氣率，並未據此宣稱符合特定用途的法定通風標準。",
      "0.333 並非題設條件下的計算結果。換氣次數等於室外新風量除以空間容積，即600/200＝3次/h。室內循環風量不應混入新風量；此題只算體積換氣率，並未據此宣稱符合特定用途的法定通風標準。",
      "1200 並非題設條件下的計算結果。換氣次數等於室外新風量除以空間容積，即600/200＝3次/h。室內循環風量不應混入新風量；此題只算體積換氣率，並未據此宣稱符合特定用途的法定通風標準。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "ach",
      "Q": 600,
      "V": 200
    },
    "choiceValues": [
      30,
      3,
      0.333,
      1200
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-031",
    "slug": "environment",
    "source": "original",
    "questionNo": 31,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "通風與空氣品質",
    "question": "穩態完全混合房間CO₂產生量0.018 m³/h，室外400 ppm、室內1000 ppm，所需新風為多少 m³/h？",
    "options": [
      "10.8",
      "300",
      "30",
      "3"
    ],
    "answer": 2,
    "solution": "穩態質量平衡Q＝G/(Ci−Co)，濃度差600 ppm須轉為0.0006。故Q＝0.018/0.0006＝30 m³/h；假設CO₂只由室內源產生，且新風濃度固定，無其他去除機制。",
    "explanation": "穩態質量平衡Q＝G/(Ci−Co)，濃度差600 ppm須轉為0.0006。故Q＝0.018/0.0006＝30 m³/h；假設CO₂只由室內源產生，且新風濃度固定，無其他去除機制。",
    "optionExplanations": [
      "10.8 並非題設條件下的計算結果。穩態質量平衡Q＝G/(Ci−Co)，濃度差600 ppm須轉為0.0006。故Q＝0.018/0.0006＝30 m³/h；假設CO₂只由室內源產生，且新風濃度固定，無其他去除機制。",
      "300 並非題設條件下的計算結果。穩態質量平衡Q＝G/(Ci−Co)，濃度差600 ppm須轉為0.0006。故Q＝0.018/0.0006＝30 m³/h；假設CO₂只由室內源產生，且新風濃度固定，無其他去除機制。",
      "正確：穩態質量平衡Q＝G/(Ci−Co)，濃度差600 ppm須轉為0.0006。故Q＝0.018/0.0006＝30 m³/h；假設CO₂只由室內源產生，且新風濃度固定，無其他去除機制。",
      "3 並非題設條件下的計算結果。穩態質量平衡Q＝G/(Ci−Co)，濃度差600 ppm須轉為0.0006。故Q＝0.018/0.0006＝30 m³/h；假設CO₂只由室內源產生，且新風濃度固定，無其他去除機制。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "co2",
      "G": 0.018,
      "Ci": 1000,
      "Co": 400
    },
    "choiceValues": [
      10.8,
      300,
      30,
      3
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-032",
    "slug": "environment",
    "source": "original",
    "questionNo": 32,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "空氣ρ＝1.2 kg/m³、cp＝1 kJ/(kg·K)、流量0.5 m³/s、溫差10 K，顯熱負荷為多少 kW？",
    "options": [
      "60",
      "0.6",
      "12",
      "6"
    ],
    "answer": 3,
    "solution": "顯熱負荷為ρcpQΔT＝1.2×1×0.5×10＝6 kJ/s，即6 kW。比熱使用kJ單位，因此結果直接為kW；此題沒有計入濕度改變的潛熱，不是空調總冷負荷。",
    "explanation": "顯熱負荷為ρcpQΔT＝1.2×1×0.5×10＝6 kJ/s，即6 kW。比熱使用kJ單位，因此結果直接為kW；此題沒有計入濕度改變的潛熱，不是空調總冷負荷。",
    "optionExplanations": [
      "60 並非題設條件下的計算結果。顯熱負荷為ρcpQΔT＝1.2×1×0.5×10＝6 kJ/s，即6 kW。比熱使用kJ單位，因此結果直接為kW；此題沒有計入濕度改變的潛熱，不是空調總冷負荷。",
      "0.6 並非題設條件下的計算結果。顯熱負荷為ρcpQΔT＝1.2×1×0.5×10＝6 kJ/s，即6 kW。比熱使用kJ單位，因此結果直接為kW；此題沒有計入濕度改變的潛熱，不是空調總冷負荷。",
      "12 並非題設條件下的計算結果。顯熱負荷為ρcpQΔT＝1.2×1×0.5×10＝6 kJ/s，即6 kW。比熱使用kJ單位，因此結果直接為kW；此題沒有計入濕度改變的潛熱，不是空調總冷負荷。",
      "正確：顯熱負荷為ρcpQΔT＝1.2×1×0.5×10＝6 kJ/s，即6 kW。比熱使用kJ單位，因此結果直接為kW；此題沒有計入濕度改變的潛熱，不是空調總冷負荷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "sensible",
      "rho": 1.2,
      "cp": 1,
      "Q": 0.5,
      "dT": 10
    },
    "choiceValues": [
      60,
      0.6,
      12,
      6
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-033",
    "slug": "environment",
    "source": "original",
    "questionNo": 33,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "冬季室外5°C、排風25°C，等熱容量流率顯熱回收效率0.5，簡化送風出口溫度為多少°C？",
    "options": [
      "15",
      "10",
      "20",
      "30"
    ],
    "answer": 0,
    "solution": "送風出口溫度為室外溫度加上回收效率乘排風與室外溫差，即5＋0.5×(25−5)＝15°C。此題假設等熱容量流率、顯熱交換且無其他熱源，不處理水分轉移。",
    "explanation": "送風出口溫度為室外溫度加上回收效率乘排風與室外溫差，即5＋0.5×(25−5)＝15°C。此題假設等熱容量流率、顯熱交換且無其他熱源，不處理水分轉移。",
    "optionExplanations": [
      "正確：送風出口溫度為室外溫度加上回收效率乘排風與室外溫差，即5＋0.5×(25−5)＝15°C。此題假設等熱容量流率、顯熱交換且無其他熱源，不處理水分轉移。",
      "10 並非題設條件下的計算結果。送風出口溫度為室外溫度加上回收效率乘排風與室外溫差，即5＋0.5×(25−5)＝15°C。此題假設等熱容量流率、顯熱交換且無其他熱源，不處理水分轉移。",
      "20 並非題設條件下的計算結果。送風出口溫度為室外溫度加上回收效率乘排風與室外溫差，即5＋0.5×(25−5)＝15°C。此題假設等熱容量流率、顯熱交換且無其他熱源，不處理水分轉移。",
      "30 並非題設條件下的計算結果。送風出口溫度為室外溫度加上回收效率乘排風與室外溫差，即5＋0.5×(25−5)＝15°C。此題假設等熱容量流率、顯熱交換且無其他熱源，不處理水分轉移。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "recovery",
      "outdoor": 5,
      "exhaust": 25,
      "eff": 0.5
    },
    "choiceValues": [
      15,
      10,
      20,
      30
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-034",
    "slug": "environment",
    "source": "original",
    "questionNo": 34,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與設備",
    "question": "水泵流量0.01 m³/s、揚程10 m、效率0.5，ρ＝1000 kg/m³、g＝10 m/s²，輸入功率為多少 W？",
    "options": [
      "200",
      "2000",
      "1000",
      "500"
    ],
    "answer": 1,
    "solution": "水力輸出功率ρgQH＝1000×10×0.01×10＝1000 W。輸入功率須除以效率0.5，得到2000 W；不能把效率相乘，否則輸入反而小於輸出，違反能量關係。",
    "explanation": "水力輸出功率ρgQH＝1000×10×0.01×10＝1000 W。輸入功率須除以效率0.5，得到2000 W；不能把效率相乘，否則輸入反而小於輸出，違反能量關係。",
    "optionExplanations": [
      "200 並非題設條件下的計算結果。水力輸出功率ρgQH＝1000×10×0.01×10＝1000 W。輸入功率須除以效率0.5，得到2000 W；不能把效率相乘，否則輸入反而小於輸出，違反能量關係。",
      "正確：水力輸出功率ρgQH＝1000×10×0.01×10＝1000 W。輸入功率須除以效率0.5，得到2000 W；不能把效率相乘，否則輸入反而小於輸出，違反能量關係。",
      "1000 並非題設條件下的計算結果。水力輸出功率ρgQH＝1000×10×0.01×10＝1000 W。輸入功率須除以效率0.5，得到2000 W；不能把效率相乘，否則輸入反而小於輸出，違反能量關係。",
      "500 並非題設條件下的計算結果。水力輸出功率ρgQH＝1000×10×0.01×10＝1000 W。輸入功率須除以效率0.5，得到2000 W；不能把效率相乘，否則輸入反而小於輸出，違反能量關係。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "pump",
      "rho": 1000,
      "g": 10,
      "Q": 0.01,
      "H": 10,
      "eta": 0.5
    },
    "choiceValues": [
      200,
      2000,
      1000,
      500
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-035",
    "slug": "environment",
    "source": "original",
    "questionNo": 35,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與視環境",
    "question": "理想點光源沿受光方向光強800 cd，垂直照射距離4 m之受光面，忽略反射，照度為多少 lx？",
    "options": [
      "3200",
      "100",
      "50",
      "200"
    ],
    "answer": 2,
    "solution": "垂直入射點光源照度E＝I/r²＝800/16＝50 lx。若斜向入射還須考慮入射角餘弦；本題已排除反射光與大面積光源效應，因此可使用距離平方反比關係。",
    "explanation": "垂直入射點光源照度E＝I/r²＝800/16＝50 lx。若斜向入射還須考慮入射角餘弦；本題已排除反射光與大面積光源效應，因此可使用距離平方反比關係。",
    "optionExplanations": [
      "3200 並非題設條件下的計算結果。垂直入射點光源照度E＝I/r²＝800/16＝50 lx。若斜向入射還須考慮入射角餘弦；本題已排除反射光與大面積光源效應，因此可使用距離平方反比關係。",
      "100 並非題設條件下的計算結果。垂直入射點光源照度E＝I/r²＝800/16＝50 lx。若斜向入射還須考慮入射角餘弦；本題已排除反射光與大面積光源效應，因此可使用距離平方反比關係。",
      "正確：垂直入射點光源照度E＝I/r²＝800/16＝50 lx。若斜向入射還須考慮入射角餘弦；本題已排除反射光與大面積光源效應，因此可使用距離平方反比關係。",
      "200 並非題設條件下的計算結果。垂直入射點光源照度E＝I/r²＝800/16＝50 lx。若斜向入射還須考慮入射角餘弦；本題已排除反射光與大面積光源效應，因此可使用距離平方反比關係。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "illuminance",
      "I": 800,
      "r": 4
    },
    "choiceValues": [
      3200,
      100,
      50,
      200
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-036",
    "slug": "environment",
    "source": "original",
    "questionNo": 36,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與視環境",
    "question": "面積60 m²要求平均300 lx，每盞3000 lm、利用率0.6、維護率0.8，流明法至少需要幾盞？",
    "options": [
      "12",
      "10",
      "6",
      "13"
    ],
    "answer": 3,
    "solution": "所需盞數為EA/(ΦUF MF)＝300×60/(3000×0.6×0.8)＝12.5，必須向上取整為13盞。這是平均照度估算，尚未驗證均勻度、眩光或實際燈具配光條件。",
    "explanation": "所需盞數為EA/(ΦUF MF)＝300×60/(3000×0.6×0.8)＝12.5，必須向上取整為13盞。這是平均照度估算，尚未驗證均勻度、眩光或實際燈具配光條件。",
    "optionExplanations": [
      "12 並非題設條件下的計算結果。所需盞數為EA/(ΦUF MF)＝300×60/(3000×0.6×0.8)＝12.5，必須向上取整為13盞。這是平均照度估算，尚未驗證均勻度、眩光或實際燈具配光條件。",
      "10 並非題設條件下的計算結果。所需盞數為EA/(ΦUF MF)＝300×60/(3000×0.6×0.8)＝12.5，必須向上取整為13盞。這是平均照度估算，尚未驗證均勻度、眩光或實際燈具配光條件。",
      "6 並非題設條件下的計算結果。所需盞數為EA/(ΦUF MF)＝300×60/(3000×0.6×0.8)＝12.5，必須向上取整為13盞。這是平均照度估算，尚未驗證均勻度、眩光或實際燈具配光條件。",
      "正確：所需盞數為EA/(ΦUF MF)＝300×60/(3000×0.6×0.8)＝12.5，必須向上取整為13盞。這是平均照度估算，尚未驗證均勻度、眩光或實際燈具配光條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "lumen",
      "E": 300,
      "A": 60,
      "flux": 3000,
      "UF": 0.6,
      "MF": 0.8
    },
    "choiceValues": [
      12,
      10,
      6,
      13
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-037",
    "slug": "environment",
    "source": "original",
    "questionNo": 37,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "聲環境",
    "question": "擴散音場符合Sabine模型，容積300 m³、等效吸音面積60 m²，殘響時間取兩位小數為多少秒？",
    "options": [
      "0.81",
      "0.16",
      "5",
      "1.61"
    ],
    "answer": 0,
    "solution": "使用T＝0.161V/A＝0.161×300/60＝0.805秒，依題目要求取兩位小數為0.81秒。等效吸音面積已含材料面積與吸音係數，不能再以房間表面總面積直接代入。",
    "explanation": "使用T＝0.161V/A＝0.161×300/60＝0.805秒，依題目要求取兩位小數為0.81秒。等效吸音面積已含材料面積與吸音係數，不能再以房間表面總面積直接代入。",
    "optionExplanations": [
      "正確：使用T＝0.161V/A＝0.161×300/60＝0.805秒，依題目要求取兩位小數為0.81秒。等效吸音面積已含材料面積與吸音係數，不能再以房間表面總面積直接代入。",
      "0.16 並非題設條件下的計算結果。使用T＝0.161V/A＝0.161×300/60＝0.805秒，依題目要求取兩位小數為0.81秒。等效吸音面積已含材料面積與吸音係數，不能再以房間表面總面積直接代入。",
      "5 並非題設條件下的計算結果。使用T＝0.161V/A＝0.161×300/60＝0.805秒，依題目要求取兩位小數為0.81秒。等效吸音面積已含材料面積與吸音係數，不能再以房間表面總面積直接代入。",
      "1.61 並非題設條件下的計算結果。使用T＝0.161V/A＝0.161×300/60＝0.805秒，依題目要求取兩位小數為0.81秒。等效吸音面積已含材料面積與吸音係數，不能再以房間表面總面積直接代入。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "sabine",
      "V": 300,
      "A": 60
    },
    "choiceValues": [
      0.81,
      0.16,
      5,
      1.61
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-038",
    "slug": "environment",
    "source": "original",
    "questionNo": 38,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "聲環境",
    "question": "兩個互不相干、各自於測點造成60 dB的音源同時作用，總聲級約為多少 dB？",
    "options": [
      "66",
      "63",
      "120",
      "60"
    ],
    "answer": 1,
    "solution": "分貝為對數量，應先加聲能再取對數。兩個等強且不相干音源相加，增加10log10(2)約3 dB，因此總聲級約63 dB；不能直接將60與60相加為120。",
    "explanation": "分貝為對數量，應先加聲能再取對數。兩個等強且不相干音源相加，增加10log10(2)約3 dB，因此總聲級約63 dB；不能直接將60與60相加為120。",
    "optionExplanations": [
      "66 並非題設條件下的計算結果。分貝為對數量，應先加聲能再取對數。兩個等強且不相干音源相加，增加10log10(2)約3 dB，因此總聲級約63 dB；不能直接將60與60相加為120。",
      "正確：分貝為對數量，應先加聲能再取對數。兩個等強且不相干音源相加，增加10log10(2)約3 dB，因此總聲級約63 dB；不能直接將60與60相加為120。",
      "120 並非題設條件下的計算結果。分貝為對數量，應先加聲能再取對數。兩個等強且不相干音源相加，增加10log10(2)約3 dB，因此總聲級約63 dB；不能直接將60與60相加為120。",
      "60 並非題設條件下的計算結果。分貝為對數量，應先加聲能再取對數。兩個等強且不相干音源相加，增加10log10(2)約3 dB，因此總聲級約63 dB；不能直接將60與60相加為120。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "sound_sum",
      "level": 60,
      "count": 2
    },
    "choiceValues": [
      66,
      63,
      120,
      60
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-039",
    "slug": "environment",
    "source": "original",
    "questionNo": 39,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "冷凍機提供12 kW冷房能力、消耗3 kW電功率，冷房COP為多少？",
    "options": [
      "9",
      "15",
      "4",
      "0.25"
    ],
    "answer": 2,
    "solution": "冷房COP定義為移除的熱量率除以輸入電功率，因此12/3＝4。COP不是熱機效率，可以大於1，因為設備搬運熱量；它不表示設備從無到有產生四倍電能。",
    "explanation": "冷房COP定義為移除的熱量率除以輸入電功率，因此12/3＝4。COP不是熱機效率，可以大於1，因為設備搬運熱量；它不表示設備從無到有產生四倍電能。",
    "optionExplanations": [
      "9 並非題設條件下的計算結果。冷房COP定義為移除的熱量率除以輸入電功率，因此12/3＝4。COP不是熱機效率，可以大於1，因為設備搬運熱量；它不表示設備從無到有產生四倍電能。",
      "15 並非題設條件下的計算結果。冷房COP定義為移除的熱量率除以輸入電功率，因此12/3＝4。COP不是熱機效率，可以大於1，因為設備搬運熱量；它不表示設備從無到有產生四倍電能。",
      "正確：冷房COP定義為移除的熱量率除以輸入電功率，因此12/3＝4。COP不是熱機效率，可以大於1，因為設備搬運熱量；它不表示設備從無到有產生四倍電能。",
      "0.25 並非題設條件下的計算結果。冷房COP定義為移除的熱量率除以輸入電功率，因此12/3＝4。COP不是熱機效率，可以大於1，因為設備搬運熱量；它不表示設備從無到有產生四倍電能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "cop",
      "cooling": 12,
      "power": 3
    },
    "choiceValues": [
      9,
      15,
      4,
      0.25
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-environment-040",
    "slug": "environment",
    "source": "original",
    "questionNo": 40,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "室內冷負荷顯熱8 kW、潛熱2 kW，顯熱比SHF為多少？",
    "options": [
      "4",
      "0.2",
      "1.25",
      "0.8"
    ],
    "answer": 3,
    "solution": "顯熱比SHF＝顯熱/(顯熱＋潛熱)，因此8/(8＋2)＝0.8。分母應為總負荷而非僅潛熱；此數值表示負荷組成，並不等於設備效率或空氣的相對濕度。",
    "explanation": "顯熱比SHF＝顯熱/(顯熱＋潛熱)，因此8/(8＋2)＝0.8。分母應為總負荷而非僅潛熱；此數值表示負荷組成，並不等於設備效率或空氣的相對濕度。",
    "optionExplanations": [
      "4 並非題設條件下的計算結果。顯熱比SHF＝顯熱/(顯熱＋潛熱)，因此8/(8＋2)＝0.8。分母應為總負荷而非僅潛熱；此數值表示負荷組成，並不等於設備效率或空氣的相對濕度。",
      "0.2 並非題設條件下的計算結果。顯熱比SHF＝顯熱/(顯熱＋潛熱)，因此8/(8＋2)＝0.8。分母應為總負荷而非僅潛熱；此數值表示負荷組成，並不等於設備效率或空氣的相對濕度。",
      "1.25 並非題設條件下的計算結果。顯熱比SHF＝顯熱/(顯熱＋潛熱)，因此8/(8＋2)＝0.8。分母應為總負荷而非僅潛熱；此數值表示負荷組成，並不等於設備效率或空氣的相對濕度。",
      "正確：顯熱比SHF＝顯熱/(顯熱＋潛熱)，因此8/(8＋2)＝0.8。分母應為總負荷而非僅潛熱；此數值表示負荷組成，並不等於設備效率或空氣的相對濕度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-11-03",
    "regulation": "基礎物理及工程簡化模型。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare 延伸教材",
        "url": "https://ocw.mit.edu/"
      }
    ],
    "calculation": {
      "kind": "shf",
      "sensible": 8,
      "latent": 2
    },
    "choiceValues": [
      4,
      0.2,
      1.25,
      0.8
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-005",
    "slug": "law",
    "source": "original",
    "questionNo": 5,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "權責與管理",
    "question": "依建築法，中央主管建築機關為何？",
    "options": [
      "內政部",
      "教育部",
      "財政部",
      "法務部"
    ],
    "answer": 0,
    "solution": "第2條指定中央為內政部；地方主管機關則依行政區分為直轄市或縣市政府。判題時應先辨識中央與地方層級，不能把其他部會業務或地方政府承辦單位混作中央主管機關。",
    "explanation": "第2條指定中央為內政部；地方主管機關則依行政區分為直轄市或縣市政府。判題時應先辨識中央與地方層級，不能把其他部會業務或地方政府承辦單位混作中央主管機關。",
    "optionExplanations": [
      "正確：第2條指定中央為內政部；地方主管機關則依行政區分為直轄市或縣市政府。判題時應先辨識中央與地方層級，不能把其他部會業務或地方政府承辦單位混作中央主管機關。",
      "「教育部」與本題指定條文不符。第2條指定中央為內政部；地方主管機關則依行政區分為直轄市或縣市政府。判題時應先辨識中央與地方層級，不能把其他部會業務或地方政府承辦單位混作中央主管機關。",
      "「財政部」與本題指定條文不符。第2條指定中央為內政部；地方主管機關則依行政區分為直轄市或縣市政府。判題時應先辨識中央與地方層級，不能把其他部會業務或地方政府承辦單位混作中央主管機關。",
      "「法務部」與本題指定條文不符。第2條指定中央為內政部；地方主管機關則依行政區分為直轄市或縣市政府。判題時應先辨識中央與地方層級，不能把其他部會業務或地方政府承辦單位混作中央主管機關。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第2條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第2條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=2"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-006",
    "slug": "law",
    "source": "original",
    "questionNo": 6,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建造行為分類",
    "question": "在原建築物增加面積或高度，且不屬過廊連接例外，依建築法屬何者？",
    "options": [
      "純設備保養",
      "增建",
      "拆除",
      "修建"
    ],
    "answer": 1,
    "solution": "第9條將增加原建物面積或高度歸為增建，並另規定以過廊連接者視為新建。題目已排除該例外；重點為面積或高度增加，不是單看工程金額、施工天數或使用材料。",
    "explanation": "第9條將增加原建物面積或高度歸為增建，並另規定以過廊連接者視為新建。題目已排除該例外；重點為面積或高度增加，不是單看工程金額、施工天數或使用材料。",
    "optionExplanations": [
      "「純設備保養」與本題指定條文不符。第9條將增加原建物面積或高度歸為增建，並另規定以過廊連接者視為新建。題目已排除該例外；重點為面積或高度增加，不是單看工程金額、施工天數或使用材料。",
      "正確：第9條將增加原建物面積或高度歸為增建，並另規定以過廊連接者視為新建。題目已排除該例外；重點為面積或高度增加，不是單看工程金額、施工天數或使用材料。",
      "「拆除」與本題指定條文不符。第9條將增加原建物面積或高度歸為增建，並另規定以過廊連接者視為新建。題目已排除該例外；重點為面積或高度增加，不是單看工程金額、施工天數或使用材料。",
      "「修建」與本題指定條文不符。第9條將增加原建物面積或高度歸為增建，並另規定以過廊連接者視為新建。題目已排除該例外；重點為面積或高度增加，不是單看工程金額、施工天數或使用材料。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第9條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第9條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=9"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-007",
    "slug": "law",
    "source": "original",
    "questionNo": 7,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建造行為分類",
    "question": "將建物一部分拆除，在原基地改造且不增高、不擴大面積，依建築法屬何者？",
    "options": [
      "全部拆除重建",
      "例行清潔",
      "改建",
      "增建"
    ],
    "answer": 2,
    "solution": "第9條改建的判別需同時看部分拆除、在原基地改造及不增高不擴大面積。不能只看使用「改造」二字就判斷；若全部拆除重建，或增加高度與面積，分類條件便不同。",
    "explanation": "第9條改建的判別需同時看部分拆除、在原基地改造及不增高不擴大面積。不能只看使用「改造」二字就判斷；若全部拆除重建，或增加高度與面積，分類條件便不同。",
    "optionExplanations": [
      "「全部拆除重建」與本題指定條文不符。第9條改建的判別需同時看部分拆除、在原基地改造及不增高不擴大面積。不能只看使用「改造」二字就判斷；若全部拆除重建，或增加高度與面積，分類條件便不同。",
      "「例行清潔」與本題指定條文不符。第9條改建的判別需同時看部分拆除、在原基地改造及不增高不擴大面積。不能只看使用「改造」二字就判斷；若全部拆除重建，或增加高度與面積，分類條件便不同。",
      "正確：第9條改建的判別需同時看部分拆除、在原基地改造及不增高不擴大面積。不能只看使用「改造」二字就判斷；若全部拆除重建，或增加高度與面積，分類條件便不同。",
      "「增建」與本題指定條文不符。第9條改建的判別需同時看部分拆除、在原基地改造及不增高不擴大面積。不能只看使用「改造」二字就判斷；若全部拆除重建，或增加高度與面積，分類條件便不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第9條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第9條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=9"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-008",
    "slug": "law",
    "source": "original",
    "questionNo": 8,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築基地",
    "question": "依建築法，建築基地除建物本身占地外，尚包括何者？",
    "options": [
      "附近所有道路",
      "鄰地所有庭院",
      "整個行政區",
      "應留設的法定空地"
    ],
    "answer": 3,
    "solution": "第11條所稱基地涵蓋建物占地及應留法定空地。不可僅把建物外牆內的投影範圍視為全部基地；附近道路或鄰地不因鄰近就自動納入。應以合法基地範圍與相關規定判斷。",
    "explanation": "第11條所稱基地涵蓋建物占地及應留法定空地。不可僅把建物外牆內的投影範圍視為全部基地；附近道路或鄰地不因鄰近就自動納入。應以合法基地範圍與相關規定判斷。",
    "optionExplanations": [
      "「附近所有道路」與本題指定條文不符。第11條所稱基地涵蓋建物占地及應留法定空地。不可僅把建物外牆內的投影範圍視為全部基地；附近道路或鄰地不因鄰近就自動納入。應以合法基地範圍與相關規定判斷。",
      "「鄰地所有庭院」與本題指定條文不符。第11條所稱基地涵蓋建物占地及應留法定空地。不可僅把建物外牆內的投影範圍視為全部基地；附近道路或鄰地不因鄰近就自動納入。應以合法基地範圍與相關規定判斷。",
      "「整個行政區」與本題指定條文不符。第11條所稱基地涵蓋建物占地及應留法定空地。不可僅把建物外牆內的投影範圍視為全部基地；附近道路或鄰地不因鄰近就自動納入。應以合法基地範圍與相關規定判斷。",
      "正確：第11條所稱基地涵蓋建物占地及應留法定空地。不可僅把建物外牆內的投影範圍視為全部基地；附近道路或鄰地不因鄰近就自動納入。應以合法基地範圍與相關規定判斷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第11條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第11條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=11"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-009",
    "slug": "law",
    "source": "original",
    "questionNo": 9,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "權責與管理",
    "question": "依建築法，起造人係指何人？",
    "options": [
      "申請建造該建築物者",
      "所有工地工人",
      "附近里長",
      "材料送貨人"
    ],
    "answer": 0,
    "solution": "第12條以建造該建物的申請人界定起造人，並另定特定身分的代理與責任。起造人不是監造人或承造人的通稱，不能把所有參與工程的人都視為起造人。判斷應回到申請關係。",
    "explanation": "第12條以建造該建物的申請人界定起造人，並另定特定身分的代理與責任。起造人不是監造人或承造人的通稱，不能把所有參與工程的人都視為起造人。判斷應回到申請關係。",
    "optionExplanations": [
      "正確：第12條以建造該建物的申請人界定起造人，並另定特定身分的代理與責任。起造人不是監造人或承造人的通稱，不能把所有參與工程的人都視為起造人。判斷應回到申請關係。",
      "「所有工地工人」與本題指定條文不符。第12條以建造該建物的申請人界定起造人，並另定特定身分的代理與責任。起造人不是監造人或承造人的通稱，不能把所有參與工程的人都視為起造人。判斷應回到申請關係。",
      "「附近里長」與本題指定條文不符。第12條以建造該建物的申請人界定起造人，並另定特定身分的代理與責任。起造人不是監造人或承造人的通稱，不能把所有參與工程的人都視為起造人。判斷應回到申請關係。",
      "「材料送貨人」與本題指定條文不符。第12條以建造該建物的申請人界定起造人，並另定特定身分的代理與責任。起造人不是監造人或承造人的通稱，不能把所有參與工程的人都視為起造人。判斷應回到申請關係。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第12條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第12條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=12"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-010",
    "slug": "law",
    "source": "original",
    "questionNo": 10,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "權責與管理",
    "question": "依建築法第14條，承造人的一般資格為何？",
    "options": [
      "任何土地鄰居",
      "依法登記開業的營造廠商",
      "任一房客",
      "未登記的材料商"
    ],
    "answer": 1,
    "solution": "第14條以依法登記開業的營造業界定承造人。承造與起造、設計、監造分屬不同角色，不能僅因持有土地或提供材料就取得承造資格；其他法定例外須另依其規定審視。",
    "explanation": "第14條以依法登記開業的營造業界定承造人。承造與起造、設計、監造分屬不同角色，不能僅因持有土地或提供材料就取得承造資格；其他法定例外須另依其規定審視。",
    "optionExplanations": [
      "「任何土地鄰居」與本題指定條文不符。第14條以依法登記開業的營造業界定承造人。承造與起造、設計、監造分屬不同角色，不能僅因持有土地或提供材料就取得承造資格；其他法定例外須另依其規定審視。",
      "正確：第14條以依法登記開業的營造業界定承造人。承造與起造、設計、監造分屬不同角色，不能僅因持有土地或提供材料就取得承造資格；其他法定例外須另依其規定審視。",
      "「任一房客」與本題指定條文不符。第14條以依法登記開業的營造業界定承造人。承造與起造、設計、監造分屬不同角色，不能僅因持有土地或提供材料就取得承造資格；其他法定例外須另依其規定審視。",
      "「未登記的材料商」與本題指定條文不符。第14條以依法登記開業的營造業界定承造人。承造與起造、設計、監造分屬不同角色，不能僅因持有土地或提供材料就取得承造資格；其他法定例外須另依其規定審視。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第14條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第14條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=14"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-011",
    "slug": "law",
    "source": "original",
    "questionNo": 11,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築許可",
    "question": "公有建築依建築法應如何辦理建築執照？",
    "options": [
      "以內部會議取代",
      "由鄰居代為口頭核准",
      "由起造機關向主管機關請領",
      "一律免領"
    ],
    "answer": 2,
    "solution": "第24條仍要求公有建築由起造機關提出核定或決定的計畫、圖樣與說明書，向主管機關請領執照。公有身分不代表所有工程自動免除建築管理，也不能以內部核定完全取代請領程序。",
    "explanation": "第24條仍要求公有建築由起造機關提出核定或決定的計畫、圖樣與說明書，向主管機關請領執照。公有身分不代表所有工程自動免除建築管理，也不能以內部核定完全取代請領程序。",
    "optionExplanations": [
      "「以內部會議取代」與本題指定條文不符。第24條仍要求公有建築由起造機關提出核定或決定的計畫、圖樣與說明書，向主管機關請領執照。公有身分不代表所有工程自動免除建築管理，也不能以內部核定完全取代請領程序。",
      "「由鄰居代為口頭核准」與本題指定條文不符。第24條仍要求公有建築由起造機關提出核定或決定的計畫、圖樣與說明書，向主管機關請領執照。公有身分不代表所有工程自動免除建築管理，也不能以內部核定完全取代請領程序。",
      "正確：第24條仍要求公有建築由起造機關提出核定或決定的計畫、圖樣與說明書，向主管機關請領執照。公有身分不代表所有工程自動免除建築管理，也不能以內部核定完全取代請領程序。",
      "「一律免領」與本題指定條文不符。第24條仍要求公有建築由起造機關提出核定或決定的計畫、圖樣與說明書，向主管機關請領執照。公有身分不代表所有工程自動免除建築管理，也不能以內部核定完全取代請領程序。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第24條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第24條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=24"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-012",
    "slug": "law",
    "source": "original",
    "questionNo": 12,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築許可",
    "question": "營建雜項工作物，依建築法第28條應請領何種執照？",
    "options": [
      "只有使用執照",
      "營業登記證",
      "護照",
      "雜項執照"
    ],
    "answer": 3,
    "solution": "第28條區分建造、雜項、使用與拆除四類許可，其中雜項工作物的建築對應雜項執照。應先辨識工程對象，再判斷許可種類；不得以其他行政登記代替建築法規定的執照。",
    "explanation": "第28條區分建造、雜項、使用與拆除四類許可，其中雜項工作物的建築對應雜項執照。應先辨識工程對象，再判斷許可種類；不得以其他行政登記代替建築法規定的執照。",
    "optionExplanations": [
      "「只有使用執照」與本題指定條文不符。第28條區分建造、雜項、使用與拆除四類許可，其中雜項工作物的建築對應雜項執照。應先辨識工程對象，再判斷許可種類；不得以其他行政登記代替建築法規定的執照。",
      "「營業登記證」與本題指定條文不符。第28條區分建造、雜項、使用與拆除四類許可，其中雜項工作物的建築對應雜項執照。應先辨識工程對象，再判斷許可種類；不得以其他行政登記代替建築法規定的執照。",
      "「護照」與本題指定條文不符。第28條區分建造、雜項、使用與拆除四類許可，其中雜項工作物的建築對應雜項執照。應先辨識工程對象，再判斷許可種類；不得以其他行政登記代替建築法規定的執照。",
      "正確：第28條區分建造、雜項、使用與拆除四類許可，其中雜項工作物的建築對應雜項執照。應先辨識工程對象，再判斷許可種類；不得以其他行政登記代替建築法規定的執照。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第28條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第28條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=28"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-013",
    "slug": "law",
    "source": "original",
    "questionNo": 13,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築許可",
    "question": "依建築法第29條，哪種執照免費發給？",
    "options": [
      "拆除執照",
      "所有建造執照",
      "所有雜項執照",
      "所有使用執照"
    ],
    "answer": 0,
    "solution": "第29條對各類執照採不同規費方式，拆除執照列為免費發給。免費係指此處發照費用，不表示拆除施工、清運或其他必要程序完全沒有成本，也不代表拆除一律免申請。",
    "explanation": "第29條對各類執照採不同規費方式，拆除執照列為免費發給。免費係指此處發照費用，不表示拆除施工、清運或其他必要程序完全沒有成本，也不代表拆除一律免申請。",
    "optionExplanations": [
      "正確：第29條對各類執照採不同規費方式，拆除執照列為免費發給。免費係指此處發照費用，不表示拆除施工、清運或其他必要程序完全沒有成本，也不代表拆除一律免申請。",
      "「所有建造執照」與本題指定條文不符。第29條對各類執照採不同規費方式，拆除執照列為免費發給。免費係指此處發照費用，不表示拆除施工、清運或其他必要程序完全沒有成本，也不代表拆除一律免申請。",
      "「所有雜項執照」與本題指定條文不符。第29條對各類執照採不同規費方式，拆除執照列為免費發給。免費係指此處發照費用，不表示拆除施工、清運或其他必要程序完全沒有成本，也不代表拆除一律免申請。",
      "「所有使用執照」與本題指定條文不符。第29條對各類執照採不同規費方式，拆除執照列為免費發給。免費係指此處發照費用，不表示拆除施工、清運或其他必要程序完全沒有成本，也不代表拆除一律免申請。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第29條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第29條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=29"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-014",
    "slug": "law",
    "source": "original",
    "questionNo": 14,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "申請與審查",
    "question": "一般建造執照申請不屬供公眾使用或構造複雜案件，主管機關收到書件後原則應在幾日內審查完竣？",
    "options": [
      "180日",
      "10日",
      "1日",
      "90日"
    ],
    "answer": 1,
    "solution": "第33條的一般審查期限為10日，供公眾使用或構造複雜另有延長規定。題目已排除特殊案件；審查期限不等於任何案件一定核准，合格與否仍須依照審查結果判定。",
    "explanation": "第33條的一般審查期限為10日，供公眾使用或構造複雜另有延長規定。題目已排除特殊案件；審查期限不等於任何案件一定核准，合格與否仍須依照審查結果判定。",
    "optionExplanations": [
      "「180日」與本題指定條文不符。第33條的一般審查期限為10日，供公眾使用或構造複雜另有延長規定。題目已排除特殊案件；審查期限不等於任何案件一定核准，合格與否仍須依照審查結果判定。",
      "正確：第33條的一般審查期限為10日，供公眾使用或構造複雜另有延長規定。題目已排除特殊案件；審查期限不等於任何案件一定核准，合格與否仍須依照審查結果判定。",
      "「1日」與本題指定條文不符。第33條的一般審查期限為10日，供公眾使用或構造複雜另有延長規定。題目已排除特殊案件；審查期限不等於任何案件一定核准，合格與否仍須依照審查結果判定。",
      "「90日」與本題指定條文不符。第33條的一般審查期限為10日，供公眾使用或構造複雜另有延長規定。題目已排除特殊案件；審查期限不等於任何案件一定核准，合格與否仍須依照審查結果判定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第33條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第33條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=33"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-015",
    "slug": "law",
    "source": "original",
    "questionNo": 15,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "申請與審查",
    "question": "申請建造執照不合法令時，第35條要求主管機關如何通知？",
    "options": [
      "完全不說理由",
      "直接保證自動通過",
      "詳列不合條款並一次通知改正",
      "只口頭說不合格"
    ],
    "answer": 2,
    "solution": "第35條要求詳列不合條款，依規定期限一次通知起造人改正。此規定強調可辨識的改正事項及通知方式，並非允許申請人自行忽略法令，也不等於改正後不必經過後續審查。",
    "explanation": "第35條要求詳列不合條款，依規定期限一次通知起造人改正。此規定強調可辨識的改正事項及通知方式，並非允許申請人自行忽略法令，也不等於改正後不必經過後續審查。",
    "optionExplanations": [
      "「完全不說理由」與本題指定條文不符。第35條要求詳列不合條款，依規定期限一次通知起造人改正。此規定強調可辨識的改正事項及通知方式，並非允許申請人自行忽略法令，也不等於改正後不必經過後續審查。",
      "「直接保證自動通過」與本題指定條文不符。第35條要求詳列不合條款，依規定期限一次通知起造人改正。此規定強調可辨識的改正事項及通知方式，並非允許申請人自行忽略法令，也不等於改正後不必經過後續審查。",
      "正確：第35條要求詳列不合條款，依規定期限一次通知起造人改正。此規定強調可辨識的改正事項及通知方式，並非允許申請人自行忽略法令，也不等於改正後不必經過後續審查。",
      "「只口頭說不合格」與本題指定條文不符。第35條要求詳列不合條款，依規定期限一次通知起造人改正。此規定強調可辨識的改正事項及通知方式，並非允許申請人自行忽略法令，也不等於改正後不必經過後續審查。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第35條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第35條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=35"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-016",
    "slug": "law",
    "source": "original",
    "questionNo": 16,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "申請與審查",
    "question": "接獲第一次改正通知後，依建築法第36條，應在多久內改正完竣送復審？",
    "options": [
      "6日",
      "2年",
      "無期限",
      "6個月"
    ],
    "answer": 3,
    "solution": "第36條設定自第一次通知改正之日起6個月內改正送復審。逾期或復審仍不合規定，主管機關得駁回；不能把申請保留期間理解為無限延長，也不要與領照或開工期限混淆。",
    "explanation": "第36條設定自第一次通知改正之日起6個月內改正送復審。逾期或復審仍不合規定，主管機關得駁回；不能把申請保留期間理解為無限延長，也不要與領照或開工期限混淆。",
    "optionExplanations": [
      "「6日」與本題指定條文不符。第36條設定自第一次通知改正之日起6個月內改正送復審。逾期或復審仍不合規定，主管機關得駁回；不能把申請保留期間理解為無限延長，也不要與領照或開工期限混淆。",
      "「2年」與本題指定條文不符。第36條設定自第一次通知改正之日起6個月內改正送復審。逾期或復審仍不合規定，主管機關得駁回；不能把申請保留期間理解為無限延長，也不要與領照或開工期限混淆。",
      "「無期限」與本題指定條文不符。第36條設定自第一次通知改正之日起6個月內改正送復審。逾期或復審仍不合規定，主管機關得駁回；不能把申請保留期間理解為無限延長，也不要與領照或開工期限混淆。",
      "正確：第36條設定自第一次通知改正之日起6個月內改正送復審。逾期或復審仍不合規定，主管機關得駁回；不能把申請保留期間理解為無限延長，也不要與領照或開工期限混淆。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第36條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第36條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=36"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-017",
    "slug": "law",
    "source": "original",
    "questionNo": 17,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築基地",
    "question": "基地接連建築線部分的最小寬度，原則由誰統一規定？",
    "options": [
      "直轄市、縣市主管建築機關",
      "申請人任意決定",
      "鄰居投票決定",
      "材料商決定"
    ],
    "answer": 0,
    "solution": "第42條把接連部分最小寬度交由地方主管建築機關統一規定，並設特定情況例外。不能憑這條自行宣稱全國一律為某個數值，實際個案須再核對地方規定及例外要件。",
    "explanation": "第42條把接連部分最小寬度交由地方主管建築機關統一規定，並設特定情況例外。不能憑這條自行宣稱全國一律為某個數值，實際個案須再核對地方規定及例外要件。",
    "optionExplanations": [
      "正確：第42條把接連部分最小寬度交由地方主管建築機關統一規定，並設特定情況例外。不能憑這條自行宣稱全國一律為某個數值，實際個案須再核對地方規定及例外要件。",
      "「申請人任意決定」與本題指定條文不符。第42條把接連部分最小寬度交由地方主管建築機關統一規定，並設特定情況例外。不能憑這條自行宣稱全國一律為某個數值，實際個案須再核對地方規定及例外要件。",
      "「鄰居投票決定」與本題指定條文不符。第42條把接連部分最小寬度交由地方主管建築機關統一規定，並設特定情況例外。不能憑這條自行宣稱全國一律為某個數值，實際個案須再核對地方規定及例外要件。",
      "「材料商決定」與本題指定條文不符。第42條把接連部分最小寬度交由地方主管建築機關統一規定，並設特定情況例外。不能憑這條自行宣稱全國一律為某個數值，實際個案須再核對地方規定及例外要件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第42條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第42條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=42"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-018",
    "slug": "law",
    "source": "original",
    "questionNo": 18,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築界限",
    "question": "已公告道路的境界線原則指定為建築線，但細部計畫要求退縮時如何處理？",
    "options": [
      "依隔壁外牆決定",
      "依細部計畫退縮規定",
      "一律不退縮",
      "由施工人自行選擇"
    ],
    "answer": 1,
    "solution": "第48條以已公告道路境界線為原則，並明定細部計畫要求退縮時從其規定。因此不能只憑現況道路邊緣或隔壁建物判斷可建界限；應確認公告及都市計畫內容後再配置。",
    "explanation": "第48條以已公告道路境界線為原則，並明定細部計畫要求退縮時從其規定。因此不能只憑現況道路邊緣或隔壁建物判斷可建界限；應確認公告及都市計畫內容後再配置。",
    "optionExplanations": [
      "「依隔壁外牆決定」與本題指定條文不符。第48條以已公告道路境界線為原則，並明定細部計畫要求退縮時從其規定。因此不能只憑現況道路邊緣或隔壁建物判斷可建界限；應確認公告及都市計畫內容後再配置。",
      "正確：第48條以已公告道路境界線為原則，並明定細部計畫要求退縮時從其規定。因此不能只憑現況道路邊緣或隔壁建物判斷可建界限；應確認公告及都市計畫內容後再配置。",
      "「一律不退縮」與本題指定條文不符。第48條以已公告道路境界線為原則，並明定細部計畫要求退縮時從其規定。因此不能只憑現況道路邊緣或隔壁建物判斷可建界限；應確認公告及都市計畫內容後再配置。",
      "「由施工人自行選擇」與本題指定條文不符。第48條以已公告道路境界線為原則，並明定細部計畫要求退縮時從其規定。因此不能只憑現況道路邊緣或隔壁建物判斷可建界限；應確認公告及都市計畫內容後再配置。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第48條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第48條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=48"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-019",
    "slug": "law",
    "source": "original",
    "questionNo": 19,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工管理",
    "question": "領得建造或雜項執照後，依建築法第54條原則應在多久內開工？",
    "options": [
      "1日",
      "無限期",
      "6個月",
      "6年"
    ],
    "answer": 2,
    "solution": "第54條規定自領照日起6個月內開工，不能開工的展期另有程序與期限。此期限與主管機關核定的完工期限不同，計算起點也不同；領照後仍須完成開工前應辦備查事項。",
    "explanation": "第54條規定自領照日起6個月內開工，不能開工的展期另有程序與期限。此期限與主管機關核定的完工期限不同，計算起點也不同；領照後仍須完成開工前應辦備查事項。",
    "optionExplanations": [
      "「1日」與本題指定條文不符。第54條規定自領照日起6個月內開工，不能開工的展期另有程序與期限。此期限與主管機關核定的完工期限不同，計算起點也不同；領照後仍須完成開工前應辦備查事項。",
      "「無限期」與本題指定條文不符。第54條規定自領照日起6個月內開工，不能開工的展期另有程序與期限。此期限與主管機關核定的完工期限不同，計算起點也不同；領照後仍須完成開工前應辦備查事項。",
      "正確：第54條規定自領照日起6個月內開工，不能開工的展期另有程序與期限。此期限與主管機關核定的完工期限不同，計算起點也不同；領照後仍須完成開工前應辦備查事項。",
      "「6年」與本題指定條文不符。第54條規定自領照日起6個月內開工，不能開工的展期另有程序與期限。此期限與主管機關核定的完工期限不同，計算起點也不同；領照後仍須完成開工前應辦備查事項。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第54條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第54條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=54"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-law-020",
    "slug": "law",
    "source": "original",
    "questionNo": 20,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工管理",
    "question": "核定計畫指定必須勘驗的部分，承造人會同監造人應如何處理後才可繼續施工？",
    "options": [
      "自行跳過",
      "等全部完工才申報",
      "只向材料商報備",
      "按時申報"
    ],
    "answer": 3,
    "solution": "第56條要求指定勘驗部分由承造人會同監造人按時申報後，方得繼續施工，主管機關並得隨時勘驗。實際項目與方式還須依相關管理規定，不能把此規定解讀為完全免除現場勘驗。",
    "explanation": "第56條要求指定勘驗部分由承造人會同監造人按時申報後，方得繼續施工，主管機關並得隨時勘驗。實際項目與方式還須依相關管理規定，不能把此規定解讀為完全免除現場勘驗。",
    "optionExplanations": [
      "「自行跳過」與本題指定條文不符。第56條要求指定勘驗部分由承造人會同監造人按時申報後，方得繼續施工，主管機關並得隨時勘驗。實際項目與方式還須依相關管理規定，不能把此規定解讀為完全免除現場勘驗。",
      "「等全部完工才申報」與本題指定條文不符。第56條要求指定勘驗部分由承造人會同監造人按時申報後，方得繼續施工，主管機關並得隨時勘驗。實際項目與方式還須依相關管理規定，不能把此規定解讀為完全免除現場勘驗。",
      "「只向材料商報備」與本題指定條文不符。第56條要求指定勘驗部分由承造人會同監造人按時申報後，方得繼續施工，主管機關並得隨時勘驗。實際項目與方式還須依相關管理規定，不能把此規定解讀為完全免除現場勘驗。",
      "正確：第56條要求指定勘驗部分由承造人會同監造人按時申報後，方得繼續施工，主管機關並得隨時勘驗。實際項目與方式還須依相關管理規定，不能把此規定解讀為完全免除現場勘驗。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-11-03",
    "regulation": "建築法第56條；修正日期111年5月11日，查核2026-11-03。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第56條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=56"
      }
    ],
    "sourceNote": "原創草稿，尚待專家覆核；來源非逐題認證。"
  },
  {
    "id": "original-structure-041",
    "slug": "structure",
    "source": "original",
    "questionNo": 41,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁與支承反力",
    "question": "6 m 簡支梁的左半跨（距左支承 0～3 m）承受 8 kN/m 均布載重，忽略梁自重。右支承的向上反力為多少？",
    "options": [
      "6 kN",
      "12 kN",
      "18 kN",
      "24 kN"
    ],
    "answer": 0,
    "solution": "以左支承取矩。左半跨合力 8×3＝24 kN，作用點距左支承 1.5 m，因此右反力是 24×1.5/6＝6 kN。再查左反力為 18 kN，兩者合計 24 kN。",
    "explanation": "以左支承取矩。左半跨合力 8×3＝24 kN，作用點距左支承 1.5 m，因此右反力是 24×1.5/6＝6 kN。再查左反力為 18 kN，兩者合計 24 kN。",
    "optionExplanations": [
      "正確：以左支承取矩。左半跨合力 8×3＝24 kN，作用點距左支承 1.5 m，因此右反力是 24×1.5/6＝6 kN。再查左反力為 18 kN，兩者合計 24 kN。",
      "假設合力在全梁跨中而平均分配，忽略載重偏左。",
      "18 kN 是左支承反力。",
      "24 kN 是左半跨均布載重總量，不是單一支承反力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "partial_udl",
      "w": 8,
      "a": 3,
      "L": 6
    },
    "choiceValues": [
      6,
      12,
      18,
      24
    ]
  },
  {
    "id": "original-structure-042",
    "slug": "structure",
    "source": "original",
    "questionNo": 42,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁與支承反力",
    "question": "跨距 4 m 的簡支梁在兩支承之間承受一個順時針 12 kN·m 的純力偶，沒有其他外力。向上為正，左支承的垂直反力為何？",
    "options": [
      "-12 kN",
      "-3 kN",
      "3 kN",
      "0 kN"
    ],
    "answer": 1,
    "solution": "以左支承取矩，右反力的逆時針力矩應抵銷 12 kN·m，故 RB＝12/4＝3 kN。純力偶沒有垂直合力，所以 RA＝−RB＝−3 kN。假設支承可承受正反向反力。",
    "explanation": "以左支承取矩，右反力的逆時針力矩應抵銷 12 kN·m，故 RB＝12/4＝3 kN。純力偶沒有垂直合力，所以 RA＝−RB＝−3 kN。假設支承可承受正反向反力。",
    "optionExplanations": [
      "−12 kN·m 是外力偶，尚未除以支承間距。",
      "正確：以左支承取矩，右反力的逆時針力矩應抵銷 12 kN·m，故 RB＝12/4＝3 kN。純力偶沒有垂直合力，所以 RA＝−RB＝−3 kN。假設支承可承受正反向反力。",
      "3 kN 是右支承向上反力。",
      "純力偶合力為零不表示兩端各自沒有反力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "couple_reaction",
      "M": 12,
      "L": 4
    },
    "choiceValues": [
      -12,
      -3,
      3,
      0
    ]
  },
  {
    "id": "original-structure-043",
    "slug": "structure",
    "source": "original",
    "questionNo": 43,
    "year": 0,
    "subject": "建築結構",
    "chapter": "剪力與彎矩",
    "question": "一根 6 m 簡支梁在距左端 2 m 承受 20 kN、距左端 4 m 承受 10 kN 的向下集中力。忽略自重，本梁最大正彎矩出現在何處？",
    "options": [
      "距左端 4 m",
      "右支承 6 m",
      "距左端 2 m",
      "跨中 3 m"
    ],
    "answer": 2,
    "solution": "以左端取矩求得 RB＝(20×2＋10×4)/6＝13.33 kN，RA＝16.67 kN。剪力在 x＝2 m 從 +16.67 kN 跳到 −3.33 kN，所以彎矩在這個荷載點先增後減，達到最大。",
    "explanation": "以左端取矩求得 RB＝(20×2＋10×4)/6＝13.33 kN，RA＝16.67 kN。剪力在 x＝2 m 從 +16.67 kN 跳到 −3.33 kN，所以彎矩在這個荷載點先增後減，達到最大。",
    "optionExplanations": [
      "x＝4 m 前後剪力均為負，彎矩仍在下降。",
      "簡支梁無端力偶時，支承處彎矩為零。",
      "正確：以左端取矩求得 RB＝(20×2＋10×4)/6＝13.33 kN，RA＝16.67 kN。剪力在 x＝2 m 從 +16.67 kN 跳到 −3.33 kN，所以彎矩在這個荷載點先增後減，達到最大。",
      "兩個荷載作用點的中點不是剪力變號點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-structure-044",
    "slug": "structure",
    "source": "original",
    "questionNo": 44,
    "year": 0,
    "subject": "建築結構",
    "chapter": "剪力與彎矩",
    "question": "4 m 懸臂梁固定端在左，全長承受向下均布載重 3 kN/m。距固定端 1 m 的截面彎矩絕對值為何？",
    "options": [
      "1.5 kN·m",
      "9 kN·m",
      "24 kN·m",
      "13.5 kN·m"
    ],
    "answer": 3,
    "solution": "取截面右側自由體，右側尚有 3 m 均布載重，合力 9 kN 作用在距切口 1.5 m 處。截面彎矩絕對值為 9×1.5＝13.5 kN·m；題目不是求固定端彎矩。",
    "explanation": "取截面右側自由體，右側尚有 3 m 均布載重，合力 9 kN 作用在距切口 1.5 m 處。截面彎矩絕對值為 9×1.5＝13.5 kN·m；題目不是求固定端彎矩。",
    "optionExplanations": [
      "1.5 是誤把右側受載長度當 1 m 的結果。",
      "9 kN 是切面右側的總力，尚未乘力臂。",
      "24 kN·m 是固定端彎矩絕對值。",
      "正確：取截面右側自由體，右側尚有 3 m 均布載重，合力 9 kN 作用在距切口 1.5 m 處。截面彎矩絕對值為 9×1.5＝13.5 kN·m；題目不是求固定端彎矩。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "cantilever_cut",
      "w": 3,
      "L": 4,
      "x": 1
    },
    "choiceValues": [
      1.5,
      9,
      24,
      13.5
    ]
  },
  {
    "id": "original-structure-045",
    "slug": "structure",
    "source": "original",
    "questionNo": 45,
    "year": 0,
    "subject": "建築結構",
    "chapter": "桁架與內力",
    "question": "理想鉸接桁架的節點 J 連接三根桿：A、B 共線且分居 J 的兩側，C 與 A、B 不共線。J 無外載或支承反力，哪一項必然成立？",
    "options": [
      "C 為零力桿，A 與 B 不一定為零",
      "A、B 都是零力桿",
      "C 一定是受拉桿",
      "A 和 B 的軸力大小必不相等"
    ],
    "answer": 0,
    "solution": "沿垂直 A、B 共線方向做節點力平衡，只有 C 有該方向分量，故 C 的軸力必為零。沿共線方向則由 A、B 互相平衡，兩者可以同為零，也可承受等大的非零軸力。",
    "explanation": "沿垂直 A、B 共線方向做節點力平衡，只有 C 有該方向分量，故 C 的軸力必為零。沿共線方向則由 A、B 互相平衡，兩者可以同為零，也可承受等大的非零軸力。",
    "optionExplanations": [
      "正確：沿垂直 A、B 共線方向做節點力平衡，只有 C 有該方向分量，故 C 的軸力必為零。沿共線方向則由 A、B 互相平衡，兩者可以同為零，也可承受等大的非零軸力。",
      "共線桿可以傳力，不能由節點無外力推得都為零。",
      "該方向沒有其他力可以平衡非零的 C 桿拉力。",
      "剩下兩桿位在相反方向而且沒有外載，大小必相等。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-structure-046",
    "slug": "structure",
    "source": "original",
    "questionNo": 46,
    "year": 0,
    "subject": "建築結構",
    "chapter": "桁架與內力",
    "question": "一三角形理想鉸接桁架，A(0,0)、B(6,0)、C(3,4)，單位 m。A 鉸支、B 為水平面滾支，C 受垂直向下 24 kN。以受拉為正，水平底桿 AB 的軸力為何？",
    "options": [
      "12 kN",
      "9 kN",
      "-9 kN",
      "15 kN"
    ],
    "answer": 1,
    "solution": "荷載與幾何對稱，A、B 各承擔 12 kN。節點 A 垂直平衡給 AC＝−12÷(4/5)＝−15 kN；AC 的水平分量向左且為 9 kN，AB 須提供向右的 9 kN 拉力。",
    "explanation": "荷載與幾何對稱，A、B 各承擔 12 kN。節點 A 垂直平衡給 AC＝−12÷(4/5)＝−15 kN；AC 的水平分量向左且為 9 kN，AB 須提供向右的 9 kN 拉力。",
    "optionExplanations": [
      "12 kN 是支承垂直反力，不能直接當作水平桿力。",
      "正確：荷載與幾何對稱，A、B 各承擔 12 kN。節點 A 垂直平衡給 AC＝−12÷(4/5)＝−15 kN；AC 的水平分量向左且為 9 kN，AB 須提供向右的 9 kN 拉力。",
      "負號把底桿誤判為受壓。",
      "15 kN 是斜桿 AC 的軸力絕對值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "triangular_truss",
      "P": 24,
      "b": 6,
      "h": 4
    },
    "choiceValues": [
      12,
      9,
      -9,
      15
    ]
  },
  {
    "id": "original-structure-047",
    "slug": "structure",
    "source": "original",
    "questionNo": 47,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "同材質兩段線彈性直桿串聯，E＝200000 MPa，各長 1000 mm，截面積分別為 1000 與 500 mm²。兩端受等大反向拉力 40 kN，接點無外力，總伸長為何？",
    "options": [
      "0.4 mm",
      "0.3 mm",
      "0.6 mm",
      "0.2 mm"
    ],
    "answer": 2,
    "solution": "兩段串聯且接點無外力，兩段軸力同為 40000 N。δ₁＝40000×1000/(200000×1000)＝0.2 mm，δ₂＝0.4 mm；同方向伸長相加得 0.6 mm。",
    "explanation": "兩段串聯且接點無外力，兩段軸力同為 40000 N。δ₁＝40000×1000/(200000×1000)＝0.2 mm，δ₂＝0.4 mm；同方向伸長相加得 0.6 mm。",
    "optionExplanations": [
      "0.4 mm 只計小截面段。",
      "0.3 mm 是兩段伸長的平均，非串聯總位移。",
      "正確：兩段串聯且接點無外力，兩段軸力同為 40000 N。δ₁＝40000×1000/(200000×1000)＝0.2 mm，δ₂＝0.4 mm；同方向伸長相加得 0.6 mm。",
      "0.2 mm 只計大截面段。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "stepped_bar",
      "N": 40000,
      "E": 200000,
      "L1": 1000,
      "L2": 1000,
      "A1": 1000,
      "A2": 500
    },
    "choiceValues": [
      0.4,
      0.3,
      0.6,
      0.2
    ]
  },
  {
    "id": "original-structure-048",
    "slug": "structure",
    "source": "original",
    "questionNo": 48,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "兩端固定的線彈性鋼桿具有 500 mm² 截面積，E＝200000 MPa，長 1000 mm。原本無應力，均勻升溫 50 K、α＝12×10⁻⁶/K；固定支承之一同時沿桿軸向外移 0.20 mm，另一端不動。拉應力為正，最後的軸力為何？",
    "options": [
      "40 kN",
      "-60 kN",
      "-20 kN",
      "-40 kN"
    ],
    "answer": 3,
    "solution": "自由熱伸長 αLΔT＝0.60 mm，但支承只容許實際伸長 0.20 mm；機械伸長為 −0.40 mm。N＝EA(−0.40/1000)＝−40000 N＝−40 kN，故為壓力。",
    "explanation": "自由熱伸長 αLΔT＝0.60 mm，但支承只容許實際伸長 0.20 mm；機械伸長為 −0.40 mm。N＝EA(−0.40/1000)＝−40000 N＝−40 kN，故為壓力。",
    "optionExplanations": [
      "方向判反；實際伸長小於自由熱伸長。",
      "−60 kN 忽略了支承容許的 0.20 mm 位移。",
      "−20 kN 把實際位移直接當作機械變形。",
      "正確：自由熱伸長 αLΔT＝0.60 mm，但支承只容許實際伸長 0.20 mm；機械伸長為 −0.40 mm。N＝EA(−0.40/1000)＝−40000 N＝−40 kN，故為壓力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "thermal_restraint_released",
      "alpha": 1.2e-05,
      "L": 1000,
      "dT": 50,
      "move": 0.2,
      "E": 200000,
      "A": 500
    },
    "choiceValues": [
      40,
      -60,
      -20,
      -40
    ]
  },
  {
    "id": "original-structure-049",
    "slug": "structure",
    "source": "original",
    "questionNo": 49,
    "year": 0,
    "subject": "建築結構",
    "chapter": "截面性質",
    "question": "一組合截面關於水平軸對稱，由兩個各 100 mm² 的小面積組成；每個自身形心軸慣性矩均為 500 mm⁴，兩形心距組合形心軸均為 30 mm。組合慣性矩為多少？",
    "options": [
      "181000 mm⁴",
      "180000 mm⁴",
      "91000 mm⁴",
      "1000 mm⁴"
    ],
    "answer": 0,
    "solution": "平行軸定理 I＝Σ(Ic＋Ad²)。每塊貢獻 500＋100×30²＝90500 mm⁴，兩塊相加為 181000 mm⁴。30 mm 是到共同形心軸的距離，不能用兩塊之間的全距。",
    "explanation": "平行軸定理 I＝Σ(Ic＋Ad²)。每塊貢獻 500＋100×30²＝90500 mm⁴，兩塊相加為 181000 mm⁴。30 mm 是到共同形心軸的距離，不能用兩塊之間的全距。",
    "optionExplanations": [
      "正確：平行軸定理 I＝Σ(Ic＋Ad²)。每塊貢獻 500＋100×30²＝90500 mm⁴，兩塊相加為 181000 mm⁴。30 mm 是到共同形心軸的距離，不能用兩塊之間的全距。",
      "只計平移項，少了兩塊本身的形心慣性矩。",
      "不是兩塊對共同形心軸的總和。",
      "只加了各自形心軸慣性矩，忽略位置差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "parallel_axis",
      "I": 500,
      "A": 100,
      "d": 30
    },
    "choiceValues": [
      181000,
      180000,
      91000,
      1000
    ]
  },
  {
    "id": "original-structure-050",
    "slug": "structure",
    "source": "original",
    "questionNo": 50,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "截面 A＝1000 mm²、關於彎曲軸的截面模數 S＝20000 mm³。通過形心的軸向拉力 40 kN 使全截面均勻受拉，另有 1 kN·m 彎矩使上緣受壓下緣受拉。上緣合成應力為何？拉正、壓負。",
    "options": [
      "-50 MPa",
      "-10 MPa",
      "90 MPa",
      "10 MPa"
    ],
    "answer": 1,
    "solution": "形心拉力造成 +40 MPa；上緣彎曲應力為 −1×10⁶/20000＝−50 MPa。兩種應力依題設線性相加，上緣為 −10 MPa。截面模數須對同一彎曲軸使用。",
    "explanation": "形心拉力造成 +40 MPa；上緣彎曲應力為 −1×10⁶/20000＝−50 MPa。兩種應力依題設線性相加，上緣為 −10 MPa。截面模數須對同一彎曲軸使用。",
    "optionExplanations": [
      "−50 MPa 只算了彎曲項。",
      "正確：形心拉力造成 +40 MPa；上緣彎曲應力為 −1×10⁶/20000＝−50 MPa。兩種應力依題設線性相加，上緣為 −10 MPa。截面模數須對同一彎曲軸使用。",
      "90 MPa 是本題下緣的合成拉應力。",
      "壓應力大於拉應力，符號為負。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "combined_stress",
      "N": 40,
      "A": 1000,
      "M": 1,
      "S": 20000
    },
    "choiceValues": [
      -50,
      -10,
      90,
      10
    ]
  },
  {
    "id": "original-structure-051",
    "slug": "structure",
    "source": "original",
    "questionNo": 51,
    "year": 0,
    "subject": "建築結構",
    "chapter": "柱與穩定",
    "question": "截面兩主軸的慣性矩 Iy＝2Ix；同一均質理想細長柱繞 y 軸挫屈的有效長度是繞 x 軸的兩倍。兩軸歐拉臨界載重 Py/Px 為何？",
    "options": [
      "4 倍",
      "1 倍",
      "0.5 倍",
      "2 倍"
    ],
    "answer": 2,
    "solution": "Pcr 與 I 成正比、與有效長度平方成反比，故 Py/Px＝(Iy/Ix)×(Le,x/Le,y)²＝2×(1/2)²＝0.5。有效長度較長可抵銷較大慣性矩；比較的是兩個挫屈方向。",
    "explanation": "Pcr 與 I 成正比、與有效長度平方成反比，故 Py/Px＝(Iy/Ix)×(Le,x/Le,y)²＝2×(1/2)²＝0.5。有效長度較長可抵銷較大慣性矩；比較的是兩個挫屈方向。",
    "optionExplanations": [
      "把有效長度的關係顛倒或混淆平方。",
      "有效長度的影響是平方，不是與慣性矩的倍數一比一抵銷。",
      "正確：Pcr 與 I 成正比、與有效長度平方成反比，故 Py/Px＝(Iy/Ix)×(Le,x/Le,y)²＝2×(1/2)²＝0.5。有效長度較長可抵銷較大慣性矩；比較的是兩個挫屈方向。",
      "只比較慣性矩，忽略有效長度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "buckling_axes",
      "Iratio": 2,
      "Lratio": 2
    },
    "choiceValues": [
      4,
      1,
      0.5,
      2
    ]
  },
  {
    "id": "original-structure-052",
    "slug": "structure",
    "source": "original",
    "questionNo": 52,
    "year": 0,
    "subject": "建築結構",
    "chapter": "基礎與土壓",
    "question": "一剛性矩形基腳，底面沿偏心方向長 4 m、另一方向寬 2 m，含自重的垂直合力為 800 kN，沿長邊偏心距 0.5 m。假設全底面受壓且接觸壓力線性分布，較大邊緣壓力為何？",
    "options": [
      "100 kPa",
      "125 kPa",
      "200 kPa",
      "175 kPa"
    ],
    "answer": 3,
    "solution": "平均壓力為 800/8＝100 kPa，線性分布的邊緣增量為 (N/A)(6e/L)＝75 kPa，所以較大側 175 kPa、另一側 25 kPa。e＝0.5 m 小於 L/6，兩側皆為壓力，與題設相符。",
    "explanation": "平均壓力為 800/8＝100 kPa，線性分布的邊緣增量為 (N/A)(6e/L)＝75 kPa，所以較大側 175 kPa、另一側 25 kPa。e＝0.5 m 小於 L/6，兩側皆為壓力，與題設相符。",
    "optionExplanations": [
      "100 kPa 是平均壓力，不是偏心側的最大值。",
      "125 kPa 等於把偏心分布因子算為 0.25；此題為 0.75。",
      "200 kPa 對應較大偏心，不符合題目給定 0.5 m。",
      "正確：平均壓力為 800/8＝100 kPa，線性分布的邊緣增量為 (N/A)(6e/L)＝75 kPa，所以較大側 175 kPa、另一側 25 kPa。e＝0.5 m 小於 L/6，兩側皆為壓力，與題設相符。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "bearing_eccentric",
      "N": 800,
      "b": 2,
      "L": 4,
      "e": 0.5
    },
    "choiceValues": [
      100,
      125,
      200,
      175
    ]
  },
  {
    "id": "original-structure-053",
    "slug": "structure",
    "source": "original",
    "questionNo": 53,
    "year": 0,
    "subject": "建築結構",
    "chapter": "位移與相容",
    "question": "兩支線彈性、同軸直線彈簧串聯，勁度分別為 40 與 60 kN/m。自由端拉力增加 12 kN，兩彈簧另一端固定且中間接點無外力。自由端位移增加量為何？",
    "options": [
      "0.5 m",
      "0.12 m",
      "0.3 m",
      "0.2 m"
    ],
    "answer": 0,
    "solution": "串聯彈簧受相同拉力，兩支伸長分別為 12/40＝0.3 m 與 12/60＝0.2 m；總位移 0.5 m。等效勁度為 24 kN/m，小於任一個別勁度。",
    "explanation": "串聯彈簧受相同拉力，兩支伸長分別為 12/40＝0.3 m 與 12/60＝0.2 m；總位移 0.5 m。等效勁度為 24 kN/m，小於任一個別勁度。",
    "optionExplanations": [
      "正確：串聯彈簧受相同拉力，兩支伸長分別為 12/40＝0.3 m 與 12/60＝0.2 m；總位移 0.5 m。等效勁度為 24 kN/m，小於任一個別勁度。",
      "0.12 m 是錯用並聯勁度 40＋60 的結果。",
      "0.3 m 只算較軟彈簧。",
      "0.2 m 只算較硬彈簧。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "series_springs",
      "P": 12,
      "k1": 40,
      "k2": 60
    },
    "choiceValues": [
      0.5,
      0.12,
      0.3,
      0.2
    ]
  },
  {
    "id": "original-structure-054",
    "slug": "structure",
    "source": "original",
    "questionNo": 54,
    "year": 0,
    "subject": "建築結構",
    "chapter": "位移與相容",
    "question": "兩根等跨等 EI 的簡支梁分別承受跨中集中力 W，或全跨均布且總力同為 W。均布載重梁的跨中撓度是集中載重梁的幾倍？採小變形線彈性梁模型。",
    "options": [
      "1.6 倍",
      "0.625 倍",
      "1 倍",
      "0.5 倍"
    ],
    "answer": 1,
    "solution": "集中力跨中撓度 WL³/(48EI)，均布載重則為 5wL⁴/(384EI)。代入 w＝W/L 及相同 W、L、EI，比值為 5×48/384＝5/8＝0.625。相同總力不代表撓度相同。",
    "explanation": "集中力跨中撓度 WL³/(48EI)，均布載重則為 5wL⁴/(384EI)。代入 w＝W/L 及相同 W、L、EI，比值為 5×48/384＝5/8＝0.625。相同總力不代表撓度相同。",
    "optionExplanations": [
      "1.6 是倒過來求集中載重／均布載重。",
      "正確：集中力跨中撓度 WL³/(48EI)，均布載重則為 5wL⁴/(384EI)。代入 w＝W/L 及相同 W、L、EI，比值為 5×48/384＝5/8＝0.625。相同總力不代表撓度相同。",
      "忽略了兩種載重的空間分布不同。",
      "0.5 是兩種載重最大彎矩之比，不是撓度比。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "beam_deflection_ratio"
    },
    "choiceValues": [
      1.6,
      0.625,
      1,
      0.5
    ]
  },
  {
    "id": "original-structure-055",
    "slug": "structure",
    "source": "original",
    "questionNo": 55,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震與動力",
    "question": "某無阻尼單自由度線彈性系統 m＝400 kg、k＝10000 N/m。在外力去除後，自平衡位置以初速度 0.50 m/s 開始自由振動，初始位移為零。最大位移絕對值為何？",
    "options": [
      "0.02 m",
      "0.25 m",
      "0.1 m",
      "0.5 m"
    ],
    "answer": 2,
    "solution": "圓頻率 ω＝√(k/m)＝5 rad/s。初始位移為零時 x(t)＝(v₀/ω)sin(ωt)，故振幅為 0.50/5＝0.10 m。亦可令初始動能等於最大位移時的彈性勢能驗算。",
    "explanation": "圓頻率 ω＝√(k/m)＝5 rad/s。初始位移為零時 x(t)＝(v₀/ω)sin(ωt)，故振幅為 0.50/5＝0.10 m。亦可令初始動能等於最大位移時的彈性勢能驗算。",
    "optionExplanations": [
      "0.02 是誤除勁度／質量比，而非其平方根。",
      "0.25 做了平方但未按動能與彈性能等值求位移。",
      "正確：圓頻率 ω＝√(k/m)＝5 rad/s。初始位移為零時 x(t)＝(v₀/ω)sin(ωt)，故振幅為 0.50/5＝0.10 m。亦可令初始動能等於最大位移時的彈性勢能驗算。",
      "0.50 是初速度數值，量綱不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "initial_velocity_amplitude",
      "v": 0.5,
      "k": 10000,
      "m": 400
    },
    "choiceValues": [
      0.02,
      0.25,
      0.1,
      0.5
    ]
  },
  {
    "id": "original-structure-056",
    "slug": "structure",
    "source": "original",
    "questionNo": 56,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓層剪力",
    "question": "三層建築同方向水平外力由底至頂為 15、30、45 kN，樓層高度自基底量起為 3、6、9 m。以簡化平面靜力模型計算基底傾覆力矩為何？",
    "options": [
      "540 kN·m",
      "405 kN·m",
      "90 kN·m",
      "630 kN·m"
    ],
    "answer": 3,
    "solution": "以基底為取矩點，各樓層力乘其離基底的高度，M＝15×3＋30×6＋45×9＝630 kN·m。相同方向的外力矩才直接相加；不應把每一層的樓高都取成 3 m。",
    "explanation": "以基底為取矩點，各樓層力乘其離基底的高度，M＝15×3＋30×6＋45×9＝630 kN·m。相同方向的外力矩才直接相加；不應把每一層的樓高都取成 3 m。",
    "optionExplanations": [
      "540 kN·m 等於把總力集中在高度 6 m，並非題給作用高度。",
      "405 kN·m 只計最上層外力。",
      "90 kN 是基底剪力，不是傾覆力矩。",
      "正確：以基底為取矩點，各樓層力乘其離基底的高度，M＝15×3＋30×6＋45×9＝630 kN·m。相同方向的外力矩才直接相加；不應把每一層的樓高都取成 3 m。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "overturning",
      "forces": [
        15,
        30,
        45
      ],
      "heights": [
        3,
        6,
        9
      ]
    },
    "choiceValues": [
      540,
      405,
      90,
      630
    ]
  },
  {
    "id": "original-structure-057",
    "slug": "structure",
    "source": "original",
    "questionNo": 57,
    "year": 0,
    "subject": "建築結構",
    "chapter": "剪力與彎矩",
    "question": "理想簡支梁跨距 5 m，支承間距左端 2 m 處施加集中力偶而無集中力；只比較力偶作用點緊鄰兩側，哪一項正確？",
    "options": [
      "彎矩圖有跳躍，剪力圖不因該力偶而跳躍",
      "剪力圖有跳躍，彎矩圖連續",
      "剪力圖與彎矩圖各跳一次",
      "剪力圖跟彎矩圖皆無跳躍"
    ],
    "answer": 0,
    "solution": "以力偶兩側很短的一段作自由體：力偶沒有合力，兩側剪力在長度趨近零時相等；力矩平衡則需要兩側截面彎矩的差抵銷外力偶，使彎矩圖跳躍。支承反力仍可能存在。",
    "explanation": "以力偶兩側很短的一段作自由體：力偶沒有合力，兩側剪力在長度趨近零時相等；力矩平衡則需要兩側截面彎矩的差抵銷外力偶，使彎矩圖跳躍。支承反力仍可能存在。",
    "optionExplanations": [
      "正確：以力偶兩側很短的一段作自由體：力偶沒有合力，兩側剪力在長度趨近零時相等；力矩平衡則需要兩側截面彎矩的差抵銷外力偶，使彎矩圖跳躍。支承反力仍可能存在。",
      "這描述的是集中橫向力的典型情況，不是純力偶。",
      "純力偶不帶垂直合力，因此不造成局部剪力跳躍。",
      "忽略了截面兩側力矩差要平衡外力偶。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-structure-058",
    "slug": "structure",
    "source": "original",
    "questionNo": 58,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構系統",
    "question": "一樓層採理想剛性樓板，兩條抗側線位置距所選原點分別為 x＝0 與 6 m，兩線在同一側移方向的勁度為 40 與 80 kN/m。忽略其他抗側構件，若水平合力想不施加繞垂直軸的額外偏心扭矩，其作用線的 x 應為何？",
    "options": [
      "6 m",
      "4 m",
      "3 m",
      "2 m"
    ],
    "answer": 1,
    "solution": "在純平移狀態，兩抗側線有相同側移，反力與勁度成比，因此合力位置 x＝(40×0＋80×6)/(40＋80)＝4 m。較硬構件拉近反力合力的位置，非幾何中點。",
    "explanation": "在純平移狀態，兩抗側線有相同側移，反力與勁度成比，因此合力位置 x＝(40×0＋80×6)/(40＋80)＝4 m。較硬構件拉近反力合力的位置，非幾何中點。",
    "optionExplanations": [
      "第二條線雖較硬，但第一條線仍有非零貢獻。",
      "正確：在純平移狀態，兩抗側線有相同側移，反力與勁度成比，因此合力位置 x＝(40×0＋80×6)/(40＋80)＝4 m。較硬構件拉近反力合力的位置，非幾何中點。",
      "3 m 是幾何中點，兩條抗側線勁度不同。",
      "2 m 把兩條線的勁度權重對調。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "rigidity_center",
      "k": [
        40,
        80
      ],
      "x": [
        0,
        6
      ]
    },
    "choiceValues": [
      6,
      4,
      3,
      2
    ]
  },
  {
    "id": "original-structure-059",
    "slug": "structure",
    "source": "original",
    "questionNo": 59,
    "year": 0,
    "subject": "建築結構",
    "chapter": "支承與拘束",
    "question": "在理想平面靜力模型中，滾支承放在一個與水平面夾角 30° 的光滑斜面上。忽略摩擦與支承自重，反力作用線方向為何？",
    "options": [
      "必為鉛直方向",
      "必為水平方向",
      "垂直於斜面",
      "平行於斜面"
    ],
    "answer": 2,
    "solution": "無摩擦接觸只提供法向反力，滾支承允許沿斜面滑動。斜面不是水平或鉛直時，反力分解後一般同時有水平、垂直分量，但只是一個未知反力。",
    "explanation": "無摩擦接觸只提供法向反力，滾支承允許沿斜面滑動。斜面不是水平或鉛直時，反力分解後一般同時有水平、垂直分量，但只是一個未知反力。",
    "optionExplanations": [
      "只有斜面水平時，其法向才鉛直。",
      "只有斜面鉛直時，其法向才水平。",
      "正確：無摩擦接觸只提供法向反力，滾支承允許沿斜面滑動。斜面不是水平或鉛直時，反力分解後一般同時有水平、垂直分量，但只是一個未知反力。",
      "沿面沒有摩擦力，故不提供切向反力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-structure-060",
    "slug": "structure",
    "source": "original",
    "questionNo": 60,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "一矩形等截面梁寬 120 mm、高 240 mm，承受剪力 48 kN。依線彈性梁的小變形矩形剪應力公式，在中性軸的最大剪應力為何？",
    "options": [
      "1.6667 MPa",
      "0 MPa",
      "5 MPa",
      "2.5 MPa"
    ],
    "answer": 3,
    "solution": "面積 A＝120×240＝28800 mm²，矩形截面 τmax＝(3/2)V/A＝1.5×48000/28800＝2.5 MPa。梁模型下截面上下表面的剪應力為零，中性軸處最大。",
    "explanation": "面積 A＝120×240＝28800 mm²，矩形截面 τmax＝(3/2)V/A＝1.5×48000/28800＝2.5 MPa。梁模型下截面上下表面的剪應力為零，中性軸處最大。",
    "optionExplanations": [
      "約 1.6667 MPa 是平均剪應力，不是最大值。",
      "零剪應力在上下自由表面，不是中性軸。",
      "5 MPa 多乘了一倍，矩形截面倍率為 1.5。",
      "正確：面積 A＝120×240＝28800 mm²，矩形截面 τmax＝(3/2)V/A＝1.5×48000/28800＝2.5 MPa。梁模型下截面上下表面的剪應力為零，中性軸處最大。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "rectangle_shear",
      "V": 48000,
      "b": 120,
      "h": 240
    },
    "choiceValues": [
      1.6667,
      0,
      5,
      2.5
    ]
  },
  {
    "id": "original-environment-041",
    "slug": "environment",
    "source": "original",
    "questionNo": 41,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "一面牆冬季穩態一維熱流，室內空氣 22°C、室外 2°C；牆體含室內外表面總熱阻 2.0 m²·K/W，室內表面熱阻 0.15 m²·K/W。室內側牆面溫度為何？",
    "options": [
      "20.5 °C",
      "21.85 °C",
      "18 °C",
      "2 °C"
    ],
    "answer": 0,
    "solution": "熱流密度 q＝(22−2)/2.0＝10 W/m²；室內空氣到牆面下降 qRsi＝10×0.15＝1.5 K，因此牆面 20.5°C。用此表面溫度才可與室內露點比較。",
    "explanation": "熱流密度 q＝(22−2)/2.0＝10 W/m²；室內空氣到牆面下降 qRsi＝10×0.15＝1.5 K，因此牆面 20.5°C。用此表面溫度才可與室內露點比較。",
    "optionExplanations": [
      "正確：熱流密度 q＝(22−2)/2.0＝10 W/m²；室內空氣到牆面下降 qRsi＝10×0.15＝1.5 K，因此牆面 20.5°C。用此表面溫度才可與室內露點比較。",
      "把熱阻 0.15 直接當溫差，漏乘熱流密度。",
      "室內空氣到牆面不承擔全部熱降，題設亦無 4 K 表面溫降。",
      "2°C 是室外空氣溫度，不是內表面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      },
      {
        "title": "NIST：建築外殼熱完整性與氣密指南",
        "url": "https://www.wbdg.org/FFC/NIST/nist4821.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "surface_temp",
      "Ti": 22,
      "To": 2,
      "R": 2,
      "Rsi": 0.15
    },
    "choiceValues": [
      20.5,
      21.85,
      18,
      2
    ]
  },
  {
    "id": "original-environment-042",
    "slug": "environment",
    "source": "original",
    "questionNo": 42,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "面積 30 m² 外牆的基準 U＝0.55 W/(m²·K)。另計長 8 m 的線性熱橋 Ψ＝0.25 W/(m·K)，使用 Q＝(UA＋ΨL)ΔT，且基準 U 不含此熱橋，溫差 20 K 時，總傳熱率為何？",
    "options": [
      "410 W",
      "370 W",
      "330 W",
      "40 W"
    ],
    "answer": 1,
    "solution": "平面部分 UA＝0.55×30＝16.5 W/K，熱橋 ΨL＝0.25×8＝2 W/K；兩者相加後乘 20 K，共 370 W。自行把 Ψ 當成 U 值乘面積會使單位不一致。",
    "explanation": "平面部分 UA＝0.55×30＝16.5 W/K，熱橋 ΨL＝0.25×8＝2 W/K；兩者相加後乘 20 K，共 370 W。自行把 Ψ 當成 U 值乘面積會使單位不一致。",
    "optionExplanations": [
      "410 W 把熱橋增量重複計入一次。",
      "正確：平面部分 UA＝0.55×30＝16.5 W/K，熱橋 ΨL＝0.25×8＝2 W/K；兩者相加後乘 20 K，共 370 W。自行把 Ψ 當成 U 值乘面積會使單位不一致。",
      "330 W 只包含牆面傳熱。",
      "40 W 只包含線性熱橋增量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      },
      {
        "title": "NIST：建築外殼熱完整性與氣密指南",
        "url": "https://www.wbdg.org/FFC/NIST/nist4821.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "thermal_bridge",
      "U": 0.55,
      "A": 30,
      "psi": 0.25,
      "L": 8,
      "dT": 20
    },
    "choiceValues": [
      410,
      370,
      330,
      40
    ]
  },
  {
    "id": "original-environment-043",
    "slug": "environment",
    "source": "original",
    "questionNo": 43,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "濕空氣與除濕",
    "question": "某空調盤管每秒處理 0.50 kg 乾空氣，空氣的含濕比從 0.013 降至 0.009 kg 水/kg 乾空氣。忽略盤管水分累積，其凝結水量為何？",
    "options": [
      "23.4 kg/h",
      "14.4 kg/h",
      "7.2 kg/h",
      "0.002 kg/h"
    ],
    "answer": 2,
    "solution": "每公斤乾空氣移除 0.004 kg 水分，乘 0.50 kg/s 得 0.002 kg/s；一小時乘 3600 得 7.2 kg/h。用乾空氣質量流率，並取入口與出口含濕比之差。",
    "explanation": "每公斤乾空氣移除 0.004 kg 水分，乘 0.50 kg/s 得 0.002 kg/s；一小時乘 3600 得 7.2 kg/h。用乾空氣質量流率，並取入口與出口含濕比之差。",
    "optionExplanations": [
      "23.4 kg/h 是入口水分流量，未減去出口水分。",
      "14.4 kg/h 相當於誤把乾空氣流率取為 1 kg/s。",
      "正確：每公斤乾空氣移除 0.004 kg 水分，乘 0.50 kg/s 得 0.002 kg/s；一小時乘 3600 得 7.2 kg/h。用乾空氣質量流率，並取入口與出口含濕比之差。",
      "0.002 是每秒水量，不是每小時。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "condensate",
      "m": 0.5,
      "w1": 0.013,
      "w2": 0.009
    },
    "choiceValues": [
      23.4,
      14.4,
      7.2,
      0.002
    ]
  },
  {
    "id": "original-environment-044",
    "slug": "environment",
    "source": "original",
    "questionNo": 44,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "濕空氣與除濕",
    "question": "將 2 kg/s 的室內回風（含濕比 0.008）與 1 kg/s 的外氣（含濕比 0.014）絕熱混合。流率皆按乾空氣質量，且不凝結；混合含濕比為多少？單位 kg 水/kg 乾空氣。",
    "options": [
      "0.011",
      "0.012",
      "0.022",
      "0.01"
    ],
    "answer": 3,
    "solution": "水分守恆：混合流的含濕比為 (2×0.008＋1×0.014)/3＝0.010。不能直接平均兩個數，因為回風的乾空氣質量流率是外氣的兩倍。",
    "explanation": "水分守恆：混合流的含濕比為 (2×0.008＋1×0.014)/3＝0.010。不能直接平均兩個數，因為回風的乾空氣質量流率是外氣的兩倍。",
    "optionExplanations": [
      "0.011 是未考慮兩股流量的等權平均。",
      "0.012 把外氣與回風的流率權重對調。",
      "0.022 把兩股含濕比直接相加，未守恆。",
      "正確：水分守恆：混合流的含濕比為 (2×0.008＋1×0.014)/3＝0.010。不能直接平均兩個數，因為回風的乾空氣質量流率是外氣的兩倍。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "mix_humidity",
      "m1": 2,
      "m2": 1,
      "w1": 0.008,
      "w2": 0.014
    },
    "choiceValues": [
      0.011,
      0.012,
      0.022,
      0.01
    ]
  },
  {
    "id": "original-environment-045",
    "slug": "environment",
    "source": "original",
    "questionNo": 45,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "換氣與室內空氣",
    "question": "完全混合房間初始 CO₂ 為 1600 ppm，室外 400 ppm。停止室內產生後，連續新風為 2 次/h；採 C(t)−Co＝(C0−Co)e^(−Nt)。經有效經過時間多少後，室內降為 700 ppm？（約至小數第 2 位）",
    "options": [
      "0.69 h",
      "0.35 h",
      "1.39 h",
      "0.25 h"
    ],
    "answer": 0,
    "solution": "高於室外背景的濃度從 1200 ppm 降到 300 ppm，剩 1/4。故 e^(−2t)＝1/4，t＝ln4/2≈0.69 h。計算比例前必須扣除室外背景。",
    "explanation": "高於室外背景的濃度從 1200 ppm 降到 300 ppm，剩 1/4。故 e^(−2t)＝1/4，t＝ln4/2≈0.69 h。計算比例前必須扣除室外背景。",
    "optionExplanations": [
      "正確：高於室外背景的濃度從 1200 ppm 降到 300 ppm，剩 1/4。故 e^(−2t)＝1/4，t＝ln4/2≈0.69 h。計算比例前必須扣除室外背景。",
      "0.35 h 約是濃度差減半的時間，只到 1000 ppm。",
      "1.39 h 漏除以每小時換氣次數 2。",
      "時間不是濃度差比例的數值，應使用對數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "decay_ventilation",
      "C0": 1600,
      "Co": 400,
      "C": 700,
      "N": 2
    },
    "choiceValues": [
      0.69,
      0.35,
      1.39,
      0.25
    ]
  },
  {
    "id": "original-environment-046",
    "slug": "environment",
    "source": "original",
    "questionNo": 46,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "換氣與室內空氣",
    "question": "某房間供入 500 m³/h 空氣，其中 100 m³/h 是室外新風，400 m³/h 是經濾網處理的回風。若題目比較 CO₂ 的稀釋，且濾網不去除 CO₂，應以多少新風量計算？",
    "options": [
      "0 m³/h",
      "100 m³/h",
      "500 m³/h",
      "400 m³/h"
    ],
    "answer": 1,
    "solution": "無法移除 CO₂ 的回風只把室內 CO₂ 送回，不能等同室外新風。對房間整體做 CO₂ 收支時，回風項抵銷，真正與室外交換的是 100 m³/h。",
    "explanation": "無法移除 CO₂ 的回風只把室內 CO₂ 送回，不能等同室外新風。對房間整體做 CO₂ 收支時，回風項抵銷，真正與室外交換的是 100 m³/h。",
    "optionExplanations": [
      "系統明確提供了 100 m³/h 室外新風。",
      "正確：無法移除 CO₂ 的回風只把室內 CO₂ 送回，不能等同室外新風。對房間整體做 CO₂ 收支時，回風項抵銷，真正與室外交換的是 100 m³/h。",
      "500 m³/h 是總送風量，不等同新風。",
      "400 m³/h 是回風量，題設濾網不除 CO₂。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "outdoor_air",
      "supply": 500,
      "recirc": 400
    },
    "choiceValues": [
      0,
      100,
      500,
      400
    ]
  },
  {
    "id": "original-environment-047",
    "slug": "environment",
    "source": "original",
    "questionNo": 47,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "換氣與室內空氣",
    "question": "理想均勻混合室內，一台循環空氣清淨機處理風量 300 m³/h，單次對指定粒子的去除率 0.70。忽略漏風與系統其他損失，對該粒子的等效清淨空氣量為何？",
    "options": [
      "90 m³/h",
      "429 m³/h",
      "210 m³/h",
      "300 m³/h"
    ],
    "answer": 2,
    "solution": "等效清淨空氣量依同一污染物的單次去除量計算：300×0.70＝210 m³/h。此值只對題給粒子及效率適用，不等於新風量或 CO₂ 清除量。",
    "explanation": "等效清淨空氣量依同一污染物的單次去除量計算：300×0.70＝210 m³/h。此值只對題給粒子及效率適用，不等於新風量或 CO₂ 清除量。",
    "optionExplanations": [
      "90 m³/h 對應未被去除比例 0.30。",
      "429 是以流量除以效率，方向顛倒。",
      "正確：等效清淨空氣量依同一污染物的單次去除量計算：300×0.70＝210 m³/h。此值只對題給粒子及效率適用，不等於新風量或 CO₂ 清除量。",
      "300 m³/h 是全部處理風量，尚未乘效率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "clean_air",
      "Q": 300,
      "eff": 0.7
    },
    "choiceValues": [
      90,
      429,
      210,
      300
    ]
  },
  {
    "id": "original-environment-048",
    "slug": "environment",
    "source": "original",
    "questionNo": 48,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "風管流量 1.5 m³/s，風機克服全壓增量 400 Pa，風機及驅動的總效率 0.60。假設為單一穩定運轉工況，電輸入功率為何？",
    "options": [
      "0.6 kW",
      "0.36 kW",
      "1.5 kW",
      "1 kW"
    ],
    "answer": 3,
    "solution": "空氣獲得的有效功率 QΔp＝1.5×400＝600 W。電輸入功率要除以總效率：600/0.60＝1000 W＝1.0 kW。壓力差乘體積流率可直接得到 W。",
    "explanation": "空氣獲得的有效功率 QΔp＝1.5×400＝600 W。電輸入功率要除以總效率：600/0.60＝1000 W＝1.0 kW。壓力差乘體積流率可直接得到 W。",
    "optionExplanations": [
      "0.6 kW 是空氣有效功率，未算損失。",
      "0.36 kW 是再乘效率，把輸出與輸入關係用反。",
      "1.5 是流量的數值，單位不同。",
      "正確：空氣獲得的有效功率 QΔp＝1.5×400＝600 W。電輸入功率要除以總效率：600/0.60＝1000 W＝1.0 kW。壓力差乘體積流率可直接得到 W。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "fan_power",
      "Q": 1.5,
      "p": 400,
      "eff": 0.6
    },
    "choiceValues": [
      0.6,
      0.36,
      1.5,
      1
    ]
  },
  {
    "id": "original-environment-049",
    "slug": "environment",
    "source": "original",
    "questionNo": 49,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "兩台空調各自以固定功率運轉：甲 2 kW 運轉 3 小時、乙 1 kW 運轉 5 小時；兩者僅重疊運轉 1 小時。當天這兩台的耗電量為何？",
    "options": [
      "11 kWh",
      "3 kWh",
      "8 kWh",
      "10 kWh"
    ],
    "answer": 0,
    "solution": "逐台乘功率與運轉時間：甲 6 kWh、乙 5 kWh，合計 11 kWh。若題目問重疊時的尖峰功率才加 2＋1＝3 kW，電量需把各自的運轉時間計入。",
    "explanation": "逐台乘功率與運轉時間：甲 6 kWh、乙 5 kWh，合計 11 kWh。若題目問重疊時的尖峰功率才加 2＋1＝3 kW，電量需把各自的運轉時間計入。",
    "optionExplanations": [
      "正確：逐台乘功率與運轉時間：甲 6 kWh、乙 5 kWh，合計 11 kWh。若題目問重疊時的尖峰功率才加 2＋1＝3 kW，電量需把各自的運轉時間計入。",
      "3 是重疊時的總功率，單位 kW。",
      "8 是將 3 與 5 的小時直接相加，未乘功率。",
      "10 kWh 誤以為重疊的其中一台不耗電。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "sum_energy",
      "P1": 2,
      "P2": 1,
      "t1": 3,
      "t2": 5
    },
    "choiceValues": [
      11,
      3,
      8,
      10
    ]
  },
  {
    "id": "original-environment-050",
    "slug": "environment",
    "source": "original",
    "questionNo": 50,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與採光",
    "question": "點光源對某受照方向強度 600 cd，受照點距離 3 m。光線與受照面法線夾角 60°，忽略反射。照度約為多少？",
    "options": [
      "100 lx",
      "33.33 lx",
      "66.67 lx",
      "57.74 lx"
    ],
    "answer": 1,
    "solution": "照度 E＝I cosθ/r²，θ 是與法線的夾角。代入 600×0.5/9≈33.33 lx；斜入射使相同光束攤到較大面積，受照面照度低於垂直入射。",
    "explanation": "照度 E＝I cosθ/r²，θ 是與法線的夾角。代入 600×0.5/9≈33.33 lx；斜入射使相同光束攤到較大面積，受照面照度低於垂直入射。",
    "optionExplanations": [
      "100 lx 沒有按距離平方衰減。",
      "正確：照度 E＝I cosθ/r²，θ 是與法線的夾角。代入 600×0.5/9≈33.33 lx；斜入射使相同光束攤到較大面積，受照面照度低於垂直入射。",
      "66.67 lx 忽略了入射角的餘弦。",
      "57.74 lx 相當於誤用 30° 或 sin60°。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：Daylighting",
        "url": "https://www.energy.gov/cmei/articles/energy-101-daylighting"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "cos_illuminance",
      "I": 600,
      "r": 3,
      "theta": 60
    },
    "choiceValues": [
      100,
      33.33,
      66.67,
      57.74
    ]
  },
  {
    "id": "original-environment-051",
    "slug": "environment",
    "source": "original",
    "questionNo": 51,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與採光",
    "question": "在同一陰天時刻，某室內水平點照度為 300 lx，室外無遮蔽水平照度 15000 lx。採日光因子 DF＝室內自然照度/同時室外照度×100%，並假設室內無人工照明，DF 為多少？",
    "options": [
      "20 %",
      "50 %",
      "2 %",
      "0.02 %"
    ],
    "answer": 2,
    "solution": "DF＝300/15000×100%＝2%。室內外數據需同時取得，且照度都用 lx；兩者相除無量綱，再轉為百分比；若把室內人工照明也算入便不能代表自然採光。",
    "explanation": "DF＝300/15000×100%＝2%。室內外數據需同時取得，且照度都用 lx；兩者相除無量綱，再轉為百分比；若把室內人工照明也算入便不能代表自然採光。",
    "optionExplanations": [
      "20% 大了十倍。",
      "50 為倒數的數值，不是日光因子百分比。",
      "正確：DF＝300/15000×100%＝2%。室內外數據需同時取得，且照度都用 lx；兩者相除無量綱，再轉為百分比；若把室內人工照明也算入便不能代表自然採光。",
      "0.02 是尚未換成百分比的小數比值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：Daylighting",
        "url": "https://www.energy.gov/cmei/articles/energy-101-daylighting"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "daylight_factor",
      "inside": 300,
      "outside": 15000
    },
    "choiceValues": [
      20,
      50,
      2,
      0.02
    ]
  },
  {
    "id": "original-environment-052",
    "slug": "environment",
    "source": "original",
    "questionNo": 52,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與採光",
    "question": "點光源正下方的水平桌面照度為 100 lx。光源至桌面的垂直高度 2 m；在桌面水平移開 2 m 另一點。假設光源往兩點的光強相同且無反射，新點照度約為何？",
    "options": [
      "50 lx",
      "70.71 lx",
      "25 lx",
      "35.36 lx"
    ],
    "answer": 3,
    "solution": "斜距由 2 m 增為 √8 m，距離平方項減半；入射角為 45°，另乘 cos45°。因此 100×(4/8)×0.7071≈35.36 lx。距離與投影角度都改變。",
    "explanation": "斜距由 2 m 增為 √8 m，距離平方項減半；入射角為 45°，另乘 cos45°。因此 100×(4/8)×0.7071≈35.36 lx。距離與投影角度都改變。",
    "optionExplanations": [
      "50 lx 只算距離平方，忽略斜入射。",
      "70.71 lx 只算餘弦，忽略距離增長。",
      "25 lx 相當於假設斜距為 4 m 且垂直入射。",
      "正確：斜距由 2 m 增為 √8 m，距離平方項減半；入射角為 45°，另乘 cos45°。因此 100×(4/8)×0.7071≈35.36 lx。距離與投影角度都改變。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：Daylighting",
        "url": "https://www.energy.gov/cmei/articles/energy-101-daylighting"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "off_axis_light",
      "E": 100,
      "h": 2,
      "x": 2
    },
    "choiceValues": [
      50,
      70.71,
      25,
      35.36
    ]
  },
  {
    "id": "original-environment-053",
    "slug": "environment",
    "source": "original",
    "questionNo": 53,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "音環境",
    "question": "兩個互不相關的音源，在同一受測點各自單獨運作時為 60 與 70 dB。兩者同時運作時總音壓級約為何？（小數第 1 位）",
    "options": [
      "70.4 dB",
      "65 dB",
      "73 dB",
      "130 dB"
    ],
    "answer": 0,
    "solution": "音級是對數，先換成比例聲能加總：10log₁₀(10⁶＋10⁷)≈70.4 dB。弱源只有強源聲能的十分之一，所以總值只較 70 dB 稍高。",
    "explanation": "音級是對數，先換成比例聲能加總：10log₁₀(10⁶＋10⁷)≈70.4 dB。弱源只有強源聲能的十分之一，所以總值只較 70 dB 稍高。",
    "optionExplanations": [
      "正確：音級是對數，先換成比例聲能加總：10log₁₀(10⁶＋10⁷)≈70.4 dB。弱源只有強源聲能的十分之一，所以總值只較 70 dB 稍高。",
      "65 dB 直接平均分貝，錯把對數量當線性量。",
      "約 +3 dB 是兩個等級相同的獨立音源。",
      "分貝不能直接相加得 130 dB。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA 技術手冊：Noise",
        "url": "https://www.osha.gov/otm/section-3-health-hazards/chapter-5"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "levels_sum",
      "L1": 60,
      "L2": 70
    },
    "choiceValues": [
      70.4,
      65,
      73,
      130
    ]
  },
  {
    "id": "original-environment-054",
    "slug": "environment",
    "source": "original",
    "questionNo": 54,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "音環境",
    "question": "一隔間面積 10 m²，其餘 9.9 m² 的理想隔音量為 40 dB，但 0.1 m² 開口視為完全透射。忽略側向傳音，依面積平均透射係數計算，整體隔音量約為何？",
    "options": [
      "10 dB",
      "20 dB",
      "39.6 dB",
      "40 dB"
    ],
    "answer": 1,
    "solution": "牆體透射係數 10⁻⁴，開口為 1。平均係數 τ＝(9.9×10⁻⁴＋0.1)/10＝0.010099；−10log₁₀τ≈20 dB。很小的開口也可能主導整體透射。",
    "explanation": "牆體透射係數 10⁻⁴，開口為 1。平均係數 τ＝(9.9×10⁻⁴＋0.1)/10＝0.010099；−10log₁₀τ≈20 dB。很小的開口也可能主導整體透射。",
    "optionExplanations": [
      "10 dB 約對應 10% 完全開口，不是 1%。",
      "正確：牆體透射係數 10⁻⁴，開口為 1。平均係數 τ＝(9.9×10⁻⁴＋0.1)/10＝0.010099；−10log₁₀τ≈20 dB。很小的開口也可能主導整體透射。",
      "39.6 dB 是直接將兩部分隔音分貝按面積平均。",
      "40 dB 忽略了開口。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA 技術手冊：Noise",
        "url": "https://www.osha.gov/otm/section-3-health-hazards/chapter-5"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "composite_sound",
      "R": 40,
      "total": 10,
      "open": 0.1
    },
    "choiceValues": [
      10,
      20,
      39.6,
      40
    ]
  },
  {
    "id": "original-environment-055",
    "slug": "environment",
    "source": "original",
    "questionNo": 55,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "音環境",
    "question": "同一房間的容積不變，原總等效吸音面積為 60 m²。若將 20 m² 材料的吸音係數由 0.10 改成 0.60，其餘不變且可用 Sabine 模型，新的殘響時間是原來的幾倍？（約至小數第 2 位）",
    "options": [
      "0.75 倍",
      "0.5 倍",
      "0.86 倍",
      "1.17 倍"
    ],
    "answer": 2,
    "solution": "吸音增加量是 20×(0.60−0.10)＝10 m²，總量從 60 增為 70。容積相同時時間與吸音面積成反比，所以新／舊＝60/70≈0.86。",
    "explanation": "吸音增加量是 20×(0.60−0.10)＝10 m²，總量從 60 增為 70。容積相同時時間與吸音面積成反比，所以新／舊＝60/70≈0.86。",
    "optionExplanations": [
      "0.75 不是本題吸音調整造成的比值。",
      "0.5 表示等效吸音面積加倍，此題沒有。",
      "正確：吸音增加量是 20×(0.60−0.10)＝10 m²，總量從 60 增為 70。容積相同時時間與吸音面積成反比，所以新／舊＝60/70≈0.86。",
      "1.17 是比值倒數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA 技術手冊：Noise",
        "url": "https://www.osha.gov/otm/section-3-health-hazards/chapter-5"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "sabine_retrofit",
      "A": 60,
      "S": 20,
      "a1": 0.1,
      "a2": 0.6
    },
    "choiceValues": [
      0.75,
      0.5,
      0.86,
      1.17
    ]
  },
  {
    "id": "original-environment-056",
    "slug": "environment",
    "source": "original",
    "questionNo": 56,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "日射與遮陽",
    "question": "垂直窗戶高 1.8 m，自窗最上緣向外水平伸出 0.9 m 的遮陽板。此時太陽在垂直窗面法向剖面內，高度角 45°，忽略板厚與窗洞深度。窗戶高度中約有多少比例被板遮住？",
    "options": [
      "25 %",
      "75 %",
      "100 %",
      "50 %"
    ],
    "answer": 3,
    "solution": "在該剖面內，遮陽陰影自板下沿窗往下延伸 d tanα＝0.9×1＝0.9 m，占窗高 1.8 m 的一半。題目限制太陽落在指定剖面內，不需另做方位角投影。",
    "explanation": "在該剖面內，遮陽陰影自板下沿窗往下延伸 d tanα＝0.9×1＝0.9 m，占窗高 1.8 m 的一半。題目限制太陽落在指定剖面內，不需另做方位角投影。",
    "optionExplanations": [
      "25% 對應的陰影長 0.45 m，不是本題的 0.9 m。",
      "75% 對應的陰影長 1.35 m，超過題設角度的結果。",
      "遮陽板未讓陰影覆蓋整個窗高。",
      "正確：在該剖面內，遮陽陰影自板下沿窗往下延伸 d tanα＝0.9×1＝0.9 m，占窗高 1.8 m 的一半。題目限制太陽落在指定剖面內，不需另做方位角投影。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：Daylighting",
        "url": "https://www.energy.gov/cmei/articles/energy-101-daylighting"
      },
      {
        "title": "NIST：建築外殼熱完整性與氣密指南",
        "url": "https://www.wbdg.org/FFC/NIST/nist4821.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "overhang_shade",
      "d": 0.9,
      "alpha": 45,
      "H": 1.8
    },
    "choiceValues": [
      25,
      75,
      100,
      50
    ]
  },
  {
    "id": "original-environment-057",
    "slug": "environment",
    "source": "original",
    "questionNo": 57,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與水環境",
    "question": "水箱液面高出下方封閉取水口 12 m。兩處只有高程差，液面通大氣，取水口無流動；取水密度 1000 kg/m³、g＝9.81 m/s²。取水口表壓約為何？",
    "options": [
      "117.72 kPa",
      "12 kPa",
      "9.81 kPa",
      "219.02 kPa"
    ],
    "answer": 0,
    "solution": "無流動時使用靜水表壓 p＝ρgh＝1000×9.81×12＝117720 Pa＝117.72 kPa。液面通大氣，所以表壓計算不加大氣壓。",
    "explanation": "無流動時使用靜水表壓 p＝ρgh＝1000×9.81×12＝117720 Pa＝117.72 kPa。液面通大氣，所以表壓計算不加大氣壓。",
    "optionExplanations": [
      "正確：無流動時使用靜水表壓 p＝ρgh＝1000×9.81×12＝117720 Pa＝117.72 kPa。液面通大氣，所以表壓計算不加大氣壓。",
      "12 m 是水頭高度，不是 kPa 數值。",
      "9.81 kPa 約為一公尺水柱的表壓。",
      "219.02 kPa 約為加上大氣後的絕對壓力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "hydrostatic",
      "rho": 1000,
      "g": 9.81,
      "h": 12
    },
    "choiceValues": [
      117.72,
      12,
      9.81,
      219.02
    ]
  },
  {
    "id": "original-environment-058",
    "slug": "environment",
    "source": "original",
    "questionNo": 58,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與水環境",
    "question": "圓形管道每秒通過 0.012 m³ 的水。若流量保持不變、內徑由 100 mm 擴為 200 mm，兩截面都充滿，平均流速變為原來的幾倍？",
    "options": [
      "4 倍",
      "0.25 倍",
      "0.5 倍",
      "2 倍"
    ],
    "answer": 1,
    "solution": "連續方程 Q＝Av；管徑加倍使圓截面面積成為 4 倍。在流量不變時，平均速度成為原來 1/4，與沿程壓損係數的大小無關；要知道兩處壓力差，還要另作能量收支。",
    "explanation": "連續方程 Q＝Av；管徑加倍使圓截面面積成為 4 倍。在流量不變時，平均速度成為原來 1/4，與沿程壓損係數的大小無關；要知道兩處壓力差，還要另作能量收支。",
    "optionExplanations": [
      "4 是截面面積倍率，不是速度倍率。",
      "正確：連續方程 Q＝Av；管徑加倍使圓截面面積成為 4 倍。在流量不變時，平均速度成為原來 1/4，與沿程壓損係數的大小無關；要知道兩處壓力差，還要另作能量收支。",
      "0.5 誤把截面積當成隨直徑一次方增加。",
      "2 與連續方程的方向相反。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "continuity_diameter",
      "D1": 100,
      "D2": 200
    },
    "choiceValues": [
      4,
      0.25,
      0.5,
      2
    ]
  },
  {
    "id": "original-environment-059",
    "slug": "environment",
    "source": "original",
    "questionNo": 59,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "濕空氣與除濕",
    "question": "一密閉室內空氣由 18°C 加熱到 24°C，假設壓力近似不變、沒有增減水分、含濕比保持不變。相對濕度與露點各如何變化？",
    "options": [
      "相對濕度不變，露點等幅升高",
      "相對濕度與露點都等幅降低",
      "相對濕度降低，露點近似不變",
      "相對濕度提高，露點近似不變"
    ],
    "answer": 2,
    "solution": "在近似固定氣壓、含濕比不變時，水蒸氣分壓近似固定，故露點近似不變。升溫提高同溫度的飽和水蒸氣壓，分壓除以飽和壓的比值下降，也就是相對濕度下降。",
    "explanation": "在近似固定氣壓、含濕比不變時，水蒸氣分壓近似固定，故露點近似不變。升溫提高同溫度的飽和水蒸氣壓，分壓除以飽和壓的比值下降，也就是相對濕度下降。",
    "optionExplanations": [
      "未增減水分時，露點不跟著乾球溫度同幅上升。",
      "露點主要取決於水蒸氣分壓，此題近似固定。",
      "正確：在近似固定氣壓、含濕比不變時，水蒸氣分壓近似固定，故露點近似不變。升溫提高同溫度的飽和水蒸氣壓，分壓除以飽和壓的比值下降，也就是相對濕度下降。",
      "升溫提高飽和壓，使相對濕度下降而非上升。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-environment-060",
    "slug": "environment",
    "source": "original",
    "questionNo": 60,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "空氣處理設備每秒冷卻 1.2 kg 乾空氣。入口與出口濕空氣比焓分別為 62 與 46 kJ/kg 乾空氣。忽略凝結液離開帶走的顯熱等修正，估算盤管的總冷負荷為多少？",
    "options": [
      "16 kW",
      "74.4 kW",
      "55.2 kW",
      "19.2 kW"
    ],
    "answer": 3,
    "solution": "比焓差為 16 kJ/kg 乾空氣，乘乾空氣流率 1.2 kg/s，得到 19.2 kJ/s＝19.2 kW。比焓差考慮題設下的顯熱與潛熱，不是只算乾球溫差。",
    "explanation": "比焓差為 16 kJ/kg 乾空氣，乘乾空氣流率 1.2 kg/s，得到 19.2 kJ/s＝19.2 kW。比焓差考慮題設下的顯熱與潛熱，不是只算乾球溫差。",
    "optionExplanations": [
      "16 的單位是 kJ/kg，不是 kW。",
      "74.4 kW 只把入口比焓乘流率，沒有扣除出口。",
      "55.2 kW 是出口的比焓流率，不是總移除量。",
      "正確：比焓差為 16 kJ/kg 乾空氣，乘乾空氣流率 1.2 kg/s，得到 19.2 kJ/s＝19.2 kW。比焓差考慮題設下的顯熱與潛熱，不是只算乾球溫差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 EnergyPlus：Engineering Reference",
        "url": "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "enthalpy_cooling",
      "m": 1.2,
      "h1": 62,
      "h2": 46
    },
    "choiceValues": [
      16,
      74.4,
      55.2,
      19.2
    ]
  },
  {
    "id": "original-construction-001",
    "slug": "construction",
    "source": "original",
    "questionNo": 1,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "鋪面型屋頂雨後在入口處長期積水；抽查顯示防水層無破孔，積水點比落水口低 15 mm。若本題只問避免積水的根本處理，哪一項最直接？",
    "options": [
      "調整基層坡度與排水口高程，使水有連續下坡路徑",
      "在低點多塗一層防水材料",
      "提高屋面收邊高度但不改排水路徑",
      "將出水管加粗但保留入口處低點"
    ],
    "answer": 0,
    "solution": "防水阻止水穿過，排水則把水帶走。當積水點低於排水口而無其他連通出口，水位必須先抬高才能排出。檢查排水口、門檻與坡面高程連續性，對症是消除低點到出水口的逆坡。",
    "explanation": "防水阻止水穿過，排水則把水帶走。當積水點低於排水口而無其他連通出口，水位必須先抬高才能排出。檢查排水口、門檻與坡面高程連續性，對症是消除低點到出水口的逆坡。",
    "optionExplanations": [
      "正確：防水阻止水穿過，排水則把水帶走。當積水點低於排水口而無其他連通出口，水位必須先抬高才能排出。檢查排水口、門檻與坡面高程連續性，對症是消除低點到出水口的逆坡。",
      "加厚防水不會改變連通路徑的高低。",
      "收邊高度不消除低點。",
      "管徑增大不會讓低於入口的積水流上坡。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-002",
    "slug": "construction",
    "source": "original",
    "questionNo": 2,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "外牆開口採順水搭接的排水層構造。窗上方泛水片應與上游排水層如何搭接，才讓沿排水層下行的水流至外側？",
    "options": [
      "上下層均平接，不必考慮搭接方向",
      "上方排水層覆在泛水片上緣外側",
      "將泛水片上緣放於上方排水層外側，形成逆搭接",
      "把泛水片上緣完全封到接縫後面，因此不留向外水路"
    ],
    "answer": 1,
    "solution": "順水搭接像屋瓦：上游層壓在下游構件外側，使沿面下行的液態水留在排水層外側。窗頭泛水還需有向外出水路徑；本題不以接縫密封膠代替幾何搭接。",
    "explanation": "順水搭接像屋瓦：上游層壓在下游構件外側，使沿面下行的液態水留在排水層外側。窗頭泛水還需有向外出水路徑；本題不以接縫密封膠代替幾何搭接。",
    "optionExplanations": [
      "平接不提供可預期的重力排水路徑。",
      "正確：順水搭接像屋瓦：上游層壓在下游構件外側，使沿面下行的液態水留在排水層外側。窗頭泛水還需有向外出水路徑；本題不以接縫密封膠代替幾何搭接。",
      "逆搭接可能讓水流向泛水片的背後。",
      "阻斷向外出水會讓水滯留在構造中。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-003",
    "slug": "construction",
    "source": "original",
    "questionNo": 3,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "一座排水型雙層外牆的外層受到風雨，少量水穿過外層接縫。對後方空腔及內側排水面，何者最符合這種構造的設計目的？",
    "options": [
      "以吸水填料填滿排水空腔即可改善排水",
      "封死底部排水出口可避免腔內積水",
      "排水面接住越過外層的水，空腔提供向下與向外的排水路徑",
      "空腔的存在已保證內側防水層不需連續"
    ],
    "answer": 2,
    "solution": "外層先擋大部分雨水；跨過外層的水由空腔旁連續的排水面收集並排出。允許少量進水不等於容許水失控流入室內；底部出水與開口泛水都須配合。",
    "explanation": "外層先擋大部分雨水；跨過外層的水由空腔旁連續的排水面收集並排出。允許少量進水不等於容許水失控流入室內；底部出水與開口泛水都須配合。",
    "optionExplanations": [
      "吸水材料可能阻礙排水或形成毛細通道。",
      "封死出口會提高滯水風險。",
      "正確：外層先擋大部分雨水；跨過外層的水由空腔旁連續的排水面收集並排出。允許少量進水不等於容許水失控流入室內；底部出水與開口泛水都須配合。",
      "排水面仍須連續，否則水可能進入內層。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-004",
    "slug": "construction",
    "source": "original",
    "questionNo": 4,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "雨後牆腳近地坪的多孔砌體持續潮濕。假設診斷已排除漏管、雨水直接濺入與室內結露，查到水由濕土經連續多孔材料上升。下列何者直接中斷此機制？",
    "options": [
      "增加室內裝飾面厚度",
      "單純提高空調設定溫度",
      "在室內隔牆加裝吸音棉",
      "在吸水路徑設置連續的毛細阻斷層"
    ],
    "answer": 3,
    "solution": "題設已辨識為毛細上升。須在水由濕土進入砌體的路徑切斷相連細孔或設符合構造的連續防潮層；只有改飾面可能遮住症狀，對進水源無作用。",
    "explanation": "題設已辨識為毛細上升。須在水由濕土進入砌體的路徑切斷相連細孔或設符合構造的連續防潮層；只有改飾面可能遮住症狀，對進水源無作用。",
    "optionExplanations": [
      "裝飾面加厚不一定阻斷材料內連續孔隙。",
      "溫度設定主要影響室內濕熱，不是題設毛細路徑。",
      "吸音材料不是毛細阻斷構造。",
      "正確：題設已辨識為毛細上升。須在水由濕土進入砌體的路徑切斷相連細孔或設符合構造的連續防潮層；只有改飾面可能遮住症狀，對進水源無作用。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-005",
    "slug": "construction",
    "source": "original",
    "questionNo": 5,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "地面濕區牆腳與穿管處驗收時，何種檢查安排較容易在面磚施工前找到防水層的不連續？假設試驗方式依專案同意，不以本題代替施工規範。",
    "options": [
      "完成轉角、收頭與穿管處後，在覆蓋前檢查並依核准方式試水",
      "先貼完面磚，僅用目視判斷防水層各接點",
      "只試水泥砂漿的顏色，確認一致即可",
      "只檢查膜材型號，跳過每一處搭接或穿管"
    ],
    "answer": 0,
    "solution": "平面中部完整不代表收頭、管根或轉角連續。先查這些細節，再在防水層尚可接近時做約定試驗，才能在飾面遮蔽前定位和修補。試水方式與判定應依現場核准程序。",
    "explanation": "平面中部完整不代表收頭、管根或轉角連續。先查這些細節，再在防水層尚可接近時做約定試驗，才能在飾面遮蔽前定位和修補。試水方式與判定應依現場核准程序。",
    "optionExplanations": [
      "正確：平面中部完整不代表收頭、管根或轉角連續。先查這些細節，再在防水層尚可接近時做約定試驗，才能在飾面遮蔽前定位和修補。試水方式與判定應依現場核准程序。",
      "貼完後細部被覆蓋，缺陷定位與返工更難。",
      "砂漿顏色不證明防水層連續。",
      "即使材料正確，施工接點仍可能漏水。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-006",
    "slug": "construction",
    "source": "original",
    "questionNo": 6,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土與施工查驗",
    "question": "同一配比的剛澆置混凝土，外露表面在乾風下快速失去水分。下列何者最能解釋為何早期養護重要？",
    "options": [
      "養護可取代對配比與施工品質的查驗",
      "控制表面水分與溫度可支持水化，並減少早期失水造成的裂損風險",
      "養護的目的是把未凝固混凝土盡快吹乾",
      "只要日後混凝土會淋雨，早期是否大量失水沒有差別"
    ],
    "answer": 1,
    "solution": "混凝土強度發展依賴水泥水化，而新鮮表面失水過快、材料尚未有足夠抗拉力時，可能出現塑性收縮。養護是控制適當濕度與溫度，不是加速乾燥；它也不能修正錯配比。",
    "explanation": "混凝土強度發展依賴水泥水化，而新鮮表面失水過快、材料尚未有足夠抗拉力時，可能出現塑性收縮。養護是控制適當濕度與溫度，不是加速乾燥；它也不能修正錯配比。",
    "optionExplanations": [
      "養護是品質控制的一環而非其他環節的替代。",
      "正確：混凝土強度發展依賴水泥水化，而新鮮表面失水過快、材料尚未有足夠抗拉力時，可能出現塑性收縮。養護是控制適當濕度與溫度，不是加速乾燥；它也不能修正錯配比。",
      "加速失水與養護目的相反。",
      "日後補水無法保證消除早期已形成的裂損。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA：水泥混凝土養護指南・引言",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/02099/chapt1.cfm"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-007",
    "slug": "construction",
    "source": "original",
    "questionNo": 7,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土與施工查驗",
    "question": "實驗比較兩組混凝土，某工人為了提高其中一組的流動性，在水泥重量固定的前提下任意添加水，而且不調整其他材料。以題設為準，水膠比及可能影響何者合理？",
    "options": [
      "水膠比不變，只有運輸重量改變",
      "加水越多，泌水和離析風險通常越低",
      "水膠比上升，硬化後孔隙增多與強度下降的風險增加",
      "水膠比下降，強度當然上升"
    ],
    "answer": 2,
    "solution": "固定膠結材質量下，加入水會提高水膠比。增加的水不會全用於水化，乾燥後可能留下更多孔隙，並提高泌水或離析風險；實際調整應依核准配比，而非任意加水。",
    "explanation": "固定膠結材質量下，加入水會提高水膠比。增加的水不會全用於水化，乾燥後可能留下更多孔隙，並提高泌水或離析風險；實際調整應依核准配比，而非任意加水。",
    "optionExplanations": [
      "自由用水量改變即會改變比例。",
      "過量自由水通常不會降低泌水與離析。",
      "正確：固定膠結材質量下，加入水會提高水膠比。增加的水不會全用於水化，乾燥後可能留下更多孔隙，並提高泌水或離析風險；實際調整應依核准配比，而非任意加水。",
      "分子增加、分母固定，比例不會下降。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA：水泥混凝土養護指南・引言",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/02099/chapt1.cfm"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-008",
    "slug": "construction",
    "source": "original",
    "questionNo": 8,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土與施工查驗",
    "question": "混凝土拆模見疏鬆蜂窩，位置多集中在鋼筋密集區及模板縫周圍。就初步施工診斷，哪一項最應優先核對？",
    "options": [
      "把抗壓強度試體的標籤字體改大",
      "僅核對外觀顏色是否與鄰近樓層一致",
      "只查拆模後的塗料批號",
      "混凝土是否能通過密集鋼筋、是否充分填實，以及模板縫是否漏漿"
    ],
    "answer": 3,
    "solution": "蜂窩出現在密集配筋與漏漿敏感處，應核對入模路徑、集料是否架橋、填實情況及模板接縫。蜂窩程度還需另行判定，不能只看外觀就自行決定補抹，或當成必然結構失效。",
    "explanation": "蜂窩出現在密集配筋與漏漿敏感處，應核對入模路徑、集料是否架橋、填實情況及模板接縫。蜂窩程度還需另行判定，不能只看外觀就自行決定補抹，或當成必然結構失效。",
    "optionExplanations": [
      "試體標籤與局部填實機制不直接相關。",
      "顏色不能證明界面或鋼筋附近是否填實。",
      "拆模後塗料不是初始蜂窩成因的首要證據。",
      "正確：蜂窩出現在密集配筋與漏漿敏感處，應核對入模路徑、集料是否架橋、填實情況及模板接縫。蜂窩程度還需另行判定，不能只看外觀就自行決定補抹，或當成必然結構失效。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA：水泥混凝土養護指南・引言",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/02099/chapt1.cfm"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-009",
    "slug": "construction",
    "source": "original",
    "questionNo": 9,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土與施工查驗",
    "question": "一處構造確定要分兩次澆置，界面為設計指定的施工縫，不是可自由開合的伸縮縫。第二次澆置前應優先依核准細部檢查什麼？",
    "options": [
      "舊面狀況及清理、接合與必要止水細部是否依設計處理",
      "把施工縫任意改成完全切斷鋼筋的伸縮縫",
      "舊面有泥砂也可直接澆置，只增加新料厚度即可",
      "僅確認兩次混凝土的顏色相同"
    ],
    "answer": 0,
    "solution": "施工縫是分次澆置交界，是否需傳力、表面處理或止水依核准設計。舊面污染或浮漿可能妨礙接合；與讓構件相對位移的伸縮縫屬不同構造，不可混用。",
    "explanation": "施工縫是分次澆置交界，是否需傳力、表面處理或止水依核准設計。舊面污染或浮漿可能妨礙接合；與讓構件相對位移的伸縮縫屬不同構造，不可混用。",
    "optionExplanations": [
      "正確：施工縫是分次澆置交界，是否需傳力、表面處理或止水依核准設計。舊面污染或浮漿可能妨礙接合；與讓構件相對位移的伸縮縫屬不同構造，不可混用。",
      "任意切斷鋼筋會更改核准設計和傳力。",
      "增加厚度無法補救接合面污染。",
      "顏色不是接縫傳力、清潔或止水的檢驗方式。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA：水泥混凝土養護指南・引言",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/02099/chapt1.cfm"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-010",
    "slug": "construction",
    "source": "original",
    "questionNo": 10,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "金屬與構造",
    "question": "外牆金屬兩種部件直接導電接觸並長期受含鹽水膜浸潤，有人擔心電偶腐蝕。針對這個機制，在符合設計前提下哪個措施最能直接打斷電偶條件？",
    "options": [
      "只把其中一種金屬顏色改成相同",
      "隔絕金屬間的導電接觸並降低電解質長期滯留",
      "加大兩金屬直接接觸的面積",
      "增加導電水膜的停留時間"
    ],
    "answer": 1,
    "solution": "電偶腐蝕需有電位差、電性連通和電解質；以相容隔離層中斷導電並排除滯水，是針對機制的處理。實際選材還須考量曝露、表面保護及接合細節。",
    "explanation": "電偶腐蝕需有電位差、電性連通和電解質；以相容隔離層中斷導電並排除滯水，是針對機制的處理。實際選材還須考量曝露、表面保護及接合細節。",
    "optionExplanations": [
      "顏色不是電偶腐蝕條件。",
      "正確：電偶腐蝕需有電位差、電性連通和電解質；以相容隔離層中斷導電並排除滯水，是針對機制的處理。實際選材還須考量曝露、表面保護及接合細節。",
      "提高直接接觸不會消除電性連通。",
      "鹽水膜提供電解質，增加停留時間可能惡化。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國鍍鋅協會：異種金屬接觸腐蝕",
        "url": "https://galvanizeit.org/design-and-fabrication/design-considerations/dissimilar-metals-in-contact"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-011",
    "slug": "construction",
    "source": "original",
    "questionNo": 11,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "金屬與構造",
    "question": "一段長 12 m 的鋁製外牆構件可自由伸縮，線膨脹係數取 23×10⁻⁶/K，溫升 40 K。只計均勻熱膨脹，長度變化量為多少？",
    "options": [
      "0.92 mm",
      "110.4 mm",
      "11.04 mm",
      "1.104 mm"
    ],
    "answer": 2,
    "solution": "以 ΔL＝αLΔT，統一 L＝12000 mm，代入 23×10⁻⁶×12000×40＝11.04 mm。此題是自由伸長量；若拘束，仍需另評估力與接頭，不是直接把此數值當成通用預留規定。",
    "explanation": "以 ΔL＝αLΔT，統一 L＝12000 mm，代入 23×10⁻⁶×12000×40＝11.04 mm。此題是自由伸長量；若拘束，仍需另評估力與接頭，不是直接把此數值當成通用預留規定。",
    "optionExplanations": [
      "0.92 mm 是 1 m 長構件在此溫差下的伸長量。",
      "多乘一個十倍，與公尺及毫米換算不符。",
      "正確：以 ΔL＝αLΔT，統一 L＝12000 mm，代入 23×10⁻⁶×12000×40＝11.04 mm。此題是自由伸長量；若拘束，仍需另評估力與接頭，不是直接把此數值當成通用預留規定。",
      "少了一個十倍換算。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "linear_expansion",
      "alpha": 2.3e-05,
      "Lmm": 12000,
      "dT": 40
    },
    "choiceValues": [
      0.92,
      110.4,
      11.04,
      1.104
    ]
  },
  {
    "id": "original-construction-012",
    "slug": "construction",
    "source": "original",
    "questionNo": 12,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構造與含水率",
    "question": "同種類木板乾燥至纖維飽和點以下，且含水率在斷面內分布近似均勻。比較一般正常木材徑向、弦向與順紋方向的乾縮趨勢，哪項最適當？",
    "options": [
      "三個方向乾縮必然一樣",
      "順紋乾縮必然最大",
      "含水率降低只改變顏色，不改變尺寸",
      "順紋乾縮通常最小，弦向通常比徑向大"
    ],
    "answer": 3,
    "solution": "木材吸放濕時有異向性。一般正常木材在纖維飽和以下，順紋向變化通常很小，弦向乾縮通常大於徑向；實際數值應依樹種、紋理、材況及含水率變化決定。",
    "explanation": "木材吸放濕時有異向性。一般正常木材在纖維飽和以下，順紋向變化通常很小，弦向乾縮通常大於徑向；實際數值應依樹種、紋理、材況及含水率變化決定。",
    "optionExplanations": [
      "木材不是各向同性材料。",
      "正常木材順紋變化通常較小；特殊材況另論。",
      "纖維飽和點以下的含水率變化一般會引起尺寸變化。",
      "正確：木材吸放濕時有異向性。一般正常木材在纖維飽和以下，順紋向變化通常很小，弦向乾縮通常大於徑向；實際數值應依樹種、紋理、材況及含水率變化決定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國林務署《Wood Handbook》：木材濕度與物理性質",
        "url": "https://research.fs.usda.gov/treesearch/62243"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-013",
    "slug": "construction",
    "source": "original",
    "questionNo": 13,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構造與含水率",
    "question": "一塊木料重 5.6 kg，烘乾至恆重後重 5.0 kg。以烘乾木料質量為基準，求含水率。",
    "options": [
      "12 %",
      "10.71 %",
      "0.6 %",
      "112 %"
    ],
    "answer": 0,
    "solution": "含水質量為 5.6−5.0＝0.6 kg；以題設烘乾基準，含水率＝0.6/5.0×100%＝12%。與以濕重當分母的比例不同。",
    "explanation": "含水質量為 5.6−5.0＝0.6 kg；以題設烘乾基準，含水率＝0.6/5.0×100%＝12%。與以濕重當分母的比例不同。",
    "optionExplanations": [
      "正確：含水質量為 5.6−5.0＝0.6 kg；以題設烘乾基準，含水率＝0.6/5.0×100%＝12%。與以濕重當分母的比例不同。",
      "約 10.71% 是將 5.6 kg 濕重當分母。",
      "0.6 kg 是含水質量，不是含水率。",
      "112% 為濕重／乾重，不是水重／乾重。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國林務署《Wood Handbook》：木材濕度與物理性質",
        "url": "https://research.fs.usda.gov/treesearch/62243"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    "calculation": {
      "kind": "wood_moisture",
      "wet": 5.6,
      "dry": 5
    },
    "choiceValues": [
      12,
      10.71,
      0.6,
      112
    ]
  },
  {
    "id": "original-construction-014",
    "slug": "construction",
    "source": "original",
    "questionNo": 14,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構造與含水率",
    "question": "室內木面板運到工地後的含水率明顯高於未來使用環境下的平衡含水率。若過早緊密固定，又無預留濕度變形空間，最可能增加何種風險？",
    "options": [
      "面板越濕越不會產生接合問題",
      "乾縮接縫變寬、翹曲或局部拘束開裂",
      "含水率降低時板材必保持原尺寸",
      "只有顏色改變，不影響界面"
    ],
    "answer": 1,
    "solution": "木材趨向與使用環境重新平衡，較濕木板日後失水可造成收縮；若各方向失水或拘束不均，局部變形與開裂風險會增加。應按材料與核准工法控制進場適應及含水率。",
    "explanation": "木材趨向與使用環境重新平衡，較濕木板日後失水可造成收縮；若各方向失水或拘束不均，局部變形與開裂風險會增加。應按材料與核准工法控制進場適應及含水率。",
    "optionExplanations": [
      "濕度與使用環境差距越大，後續尺寸變化風險可能更高。",
      "正確：木材趨向與使用環境重新平衡，較濕木板日後失水可造成收縮；若各方向失水或拘束不均，局部變形與開裂風險會增加。應按材料與核准工法控制進場適應及含水率。",
      "纖維飽和點以下通常有乾縮，不可假設尺寸固定。",
      "濕度變化可直接改變板寬與界面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國林務署《Wood Handbook》：木材濕度與物理性質",
        "url": "https://research.fs.usda.gov/treesearch/62243"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-015",
    "slug": "construction",
    "source": "original",
    "questionNo": 15,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "接縫與飾面",
    "question": "設計要求密封膠能隨外牆兩側構件相對位移而伸縮。若槽底也與密封膠牢固黏結形成三面黏結，哪個說法合理？",
    "options": [
      "三面黏結與兩側黏結的變形完全相同",
      "只要密封膠顏色一致，三面黏結不影響位移能力",
      "槽底黏結會限制自由變形，易使局部應力集中",
      "黏結面越多一定越能吸收位移"
    ],
    "answer": 2,
    "solution": "設計移動接縫時一般讓密封膠與兩側基材黏結，而以相容背襯或防黏措施避免第三面拘束。槽底黏著可能造成應力集中或撕裂；施工深度與幾何須依核准細節及材料相容性。",
    "explanation": "設計移動接縫時一般讓密封膠與兩側基材黏結，而以相容背襯或防黏措施避免第三面拘束。槽底黏著可能造成應力集中或撕裂；施工深度與幾何須依核准細節及材料相容性。",
    "optionExplanations": [
      "拘束邊界不同，局部應力與變形不會完全相同。",
      "顏色不影響三面黏結造成的拘束。",
      "正確：設計移動接縫時一般讓密封膠與兩側基材黏結，而以相容背襯或防黏措施避免第三面拘束。槽底黏著可能造成應力集中或撕裂；施工深度與幾何須依核准細節及材料相容性。",
      "承受位移不只看黏住面積，多出的槽底可能限制變形。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Joint Sealants（國外接縫概念延伸）",
        "url": "https://www.wbdg.org/dod/ufgs/ufgs-07-92-00"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-016",
    "slug": "construction",
    "source": "original",
    "questionNo": 16,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "接縫與飾面",
    "question": "一段室內連續面磚飾面跨過下方結構設計用的移動縫；題設要求該縫能自由相對位移。下列處理原則何者正確？",
    "options": [
      "用整片硬質面磚跨縫，將兩側鎖成一體",
      "用剛性填縫材料把原移動縫整段填實",
      "只在遠離原縫的位置做裝飾線，原縫照常跨過",
      "讓面磚系統在對應位置延續可活動的接縫"
    ],
    "answer": 3,
    "solution": "下方移動縫已有相對位移的設計意圖，飾層若剛性跨越就會阻礙或在該處受拉壓、脫離。應依核准細部使移動接縫延續至飾面；不能把移動縫當成純裝飾分格。",
    "explanation": "下方移動縫已有相對位移的設計意圖，飾層若剛性跨越就會阻礙或在該處受拉壓、脫離。應依核准細部使移動接縫延續至飾面；不能把移動縫當成純裝飾分格。",
    "optionExplanations": [
      "硬質板材跨越時可能承受不預期的變形。",
      "剛性填實使設計預留的位移能力消失。",
      "兩處位置不對應，原本的位移仍作用於跨縫飾面。",
      "正確：下方移動縫已有相對位移的設計意圖，飾層若剛性跨越就會阻礙或在該處受拉壓、脫離。應依核准細部使移動接縫延續至飾面；不能把移動縫當成純裝飾分格。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Joint Sealants（國外接縫概念延伸）",
        "url": "https://www.wbdg.org/dod/ufgs/ufgs-07-92-00"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-017",
    "slug": "construction",
    "source": "original",
    "questionNo": 17,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "窗牆與氣密",
    "question": "某房間外窗完成後出現吹風感。診斷已排除玻璃破損，確認氣流從窗框與牆體間的連續縫進入。若只討論降低該處漏氣，下列何者最對症？",
    "options": [
      "使窗周接縫氣密層與相鄰牆面連續，並協調排水細部",
      "只改較淺色的玻璃，不處理窗周縫",
      "增加內裝厚度，但讓窗周縫保持連通",
      "在外窗玻璃貼隔熱膜即可消除接縫漏氣"
    ],
    "answer": 0,
    "solution": "題設找到的是穿透性的漏氣路徑，應在窗框與牆體之間補齊連續氣密層，並區分外圈排水與密封位置。玻璃的導熱或日射性能與窗周縫漏氣不是同一機制。",
    "explanation": "題設找到的是穿透性的漏氣路徑，應在窗框與牆體之間補齊連續氣密層，並區分外圈排水與密封位置。玻璃的導熱或日射性能與窗周縫漏氣不是同一機制。",
    "optionExplanations": [
      "正確：題設找到的是穿透性的漏氣路徑，應在窗框與牆體之間補齊連續氣密層，並區分外圈排水與密封位置。玻璃的導熱或日射性能與窗周縫漏氣不是同一機制。",
      "改玻璃顏色不能堵住窗周漏氣路徑。",
      "增加內裝厚度但保留通道，不會直接修正漏氣。",
      "隔熱膜可能改變日射熱，並不密封框牆縫。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "NIST：建築外殼熱完整性與氣密指南",
        "url": "https://www.wbdg.org/FFC/NIST/nist4821.pdf"
      },
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-018",
    "slug": "construction",
    "source": "original",
    "questionNo": 18,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "窗牆與氣密",
    "question": "同一外牆於冬季出現局部偏冷帶，位置與穿過連續保溫層的金屬托件一致，且氣密測試未發現該位置的漏氣。何者最符合題設現象？",
    "options": [
      "金屬托件的位置與傳熱不應相關",
      "高導熱托件連通內外，形成熱橋",
      "局部結露必證明窗扇氣密失效",
      "保溫層越不連續，整體熱阻必越高"
    ],
    "answer": 1,
    "solution": "連續保溫層被高導熱材料穿透時，熱可沿該材料旁路傳遞，形成熱橋，內表面局部較冷。此題的現象與位置相符；若要判定是否結露，仍需比較局部表面溫度與室內露點。",
    "explanation": "連續保溫層被高導熱材料穿透時，熱可沿該材料旁路傳遞，形成熱橋，內表面局部較冷。此題的現象與位置相符；若要判定是否結露，仍需比較局部表面溫度與室內露點。",
    "optionExplanations": [
      "托件穿透位置正是需要查熱橋的位置。",
      "正確：連續保溫層被高導熱材料穿透時，熱可沿該材料旁路傳遞，形成熱橋，內表面局部較冷。此題的現象與位置相符；若要判定是否結露，仍需比較局部表面溫度與室內露點。",
      "題設未證明結露，也未發現該處漏氣。",
      "保溫不連續通常提供較容易的傳熱路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "NIST：建築外殼熱完整性與氣密指南",
        "url": "https://www.wbdg.org/FFC/NIST/nist4821.pdf"
      },
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-019",
    "slug": "construction",
    "source": "original",
    "questionNo": 19,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "窗牆與氣密",
    "question": "設計圖上有一條連續的外牆保溫層及一條連續的氣密層。核對窗洞、突出板及樓板交界時，下列何者最有效地查出圖說斷點？",
    "options": [
      "因保溫層連續便推定氣密也連續",
      "只看示意立面，避免核對剖面",
      "沿每一功能層分別追線，查轉折、穿透與交接是否有連續銜接細部",
      "只檢查每張大樣是否有寫出材料名稱"
    ],
    "answer": 2,
    "solution": "不同控制層的用途不同：連續保溫阻抑傳導，連續氣密阻抑空氣流動。分別沿剖面追線最容易找到界面、開口、材料轉換或穿透的缺口，並可反查局部大樣。",
    "explanation": "不同控制層的用途不同：連續保溫阻抑傳導，連續氣密阻抑空氣流動。分別沿剖面追線最容易找到界面、開口、材料轉換或穿透的缺口，並可反查局部大樣。",
    "optionExplanations": [
      "同一材料不必然同時擔任兩個功能。",
      "立面較不易看出構造深度與控制層穿越關係。",
      "正確：不同控制層的用途不同：連續保溫阻抑傳導，連續氣密阻抑空氣流動。分別沿剖面追線最容易找到界面、開口、材料轉換或穿透的缺口，並可反查局部大樣。",
      "材料名稱無法證明接合處的連續性。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "NIST：建築外殼熱完整性與氣密指南",
        "url": "https://www.wbdg.org/FFC/NIST/nist4821.pdf"
      },
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-020",
    "slug": "construction",
    "source": "original",
    "questionNo": 20,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "基地壁面位於地下，暴雨時周圍土壤會暫時積水。若排水管堵塞，與排水暢通的情況相比，最應重新核對哪項構造條件？",
    "options": [
      "排水堵塞一般會使地下水壓降低",
      "只查頂樓遮陽板的色澤",
      "只把室內塗裝加厚即可證明地下水壓降低",
      "地下壁防水與結構系統是否面對較高水頭及水壓"
    ],
    "answer": 3,
    "solution": "排水功能失效可能抬高壁外水位，對同一壁面位置增加靜水壓。應核對實際排水條件、出水路徑、地下防水與結構設計假設；不能依靠內部飾面假定外部水壓消失。",
    "explanation": "排水功能失效可能抬高壁外水位，對同一壁面位置增加靜水壓。應核對實際排水條件、出水路徑、地下防水與結構設計假設；不能依靠內部飾面假定外部水壓消失。",
    "optionExplanations": [
      "排水堵塞可能累積水頭，方向不是必然降低。",
      "屋頂遮陽色澤與地下壁外水頭無直接關係。",
      "室內塗裝不會降低壁外土體水位。",
      "正確：排水功能失效可能抬高壁外水位，對同一壁面位置增加靜水壓。應核對實際排水條件、出水路徑、地下防水與結構設計假設；不能依靠內部飾面假定外部水壓消失。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：Moisture Management",
        "url": "https://legacy.wbdg.org/resources/moisture-management"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。"
  },
  {
    "id": "original-construction-021",
    "slug": "construction",
    "source": "original",
    "questionNo": 21,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土配比與量測",
    "question": "某批混凝土設計每立方公尺有效拌和水為 170 kg。秤砂時，砂超過飽和面乾狀態所帶入的表面自由水為 15 kg。其他材料均以飽和面乾或乾料狀態計，不另帶入水。攪拌機應另加多少水？",
    "options": [
      "140 kg",
      "155 kg",
      "170 kg",
      "185 kg"
    ],
    "answer": 1,
    "solution": "設計要的是總有效拌和水 170 kg，濕砂的表面自由水已貢獻 15 kg，故另加 170−15＝155 kg。要扣的是超過飽和面乾的自由水，而不是把骨材已吸收的水當成自由水。",
    "explanation": "設計要的是總有效拌和水 170 kg，濕砂的表面自由水已貢獻 15 kg，故另加 170−15＝155 kg。要扣的是超過飽和面乾的自由水，而不是把骨材已吸收的水當成自由水。",
    "optionExplanations": [
      "把同一筆 15 kg 自由水扣了兩次。",
      "正確：155＋15＝170 kg，和設計有效水相同。",
      "忽略濕砂，總有效水會變成 185 kg。",
      "把加料方向算反，另加 185 kg 時總有效水為 200 kg。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的施工與材料原理；非規範條文或個案施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：骨材表面含水修正（配料原理）",
        "url": "https://www.fhwa.dot.gov/pavement/pubs/014737.pdf#page=32"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供一般原理或量測單位參考。",
    "calculation": {
      "kind": "batch_water",
      "target": 170,
      "surface": 15
    },
    "choiceValues": [
      140,
      155,
      170,
      185
    ]
  },
  {
    "id": "original-construction-022",
    "slug": "construction",
    "source": "original",
    "questionNo": 22,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土試驗與品管",
    "question": "同批混凝土有標準養護試體與隨構件條件養護的試體。兩組同齡期試驗結果有差異，現場這一輪要判斷低溫是否拖慢樓板實際強度發展。哪一項判讀最合理？",
    "options": [
      "標準養護組數值可直接當作樓板實際強度",
      "只要同批試體，兩組強度必相同",
      "使用隨構件條件養護的結果作為線索，另核對溫度歷程與核准的原位強度判定方法",
      "取兩組較高結果，便可確定可拆支撐"
    ],
    "answer": 2,
    "solution": "標準養護讓材料強度驗收有一致條件，不必然代表樓板的現場強度；隨構件養護更能反映低溫，仍需確認試體確實代表構件，並按專案程序補原位資料。題目不要求用單一試體直接作拆撐決策。",
    "explanation": "標準養護讓材料強度驗收有一致條件，不必然代表樓板的現場強度；隨構件養護更能反映低溫，仍需確認試體確實代表構件，並按專案程序補原位資料。題目不要求用單一試體直接作拆撐決策。",
    "optionExplanations": [
      "樓板的溫度與濕度歷程可能不同。",
      "養護條件不同會影響水化及強度發展。",
      "正確：現場條件的試體搭配溫度與核准方法，才符合問題要判斷的目的。",
      "較高的結果不能取代代表性與拆撐條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的施工與材料原理；非規範條文或個案施工指示。",
    "explanationSources": [
      {
        "title": "ACI：標準與現場養護試體",
        "url": "https://www.concrete.org/frequentlyaskedquestions/faqid/884.aspx"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供一般原理或量測單位參考。"
  },
  {
    "id": "original-construction-023",
    "slug": "construction",
    "source": "original",
    "questionNo": 23,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工數量估算",
    "question": "一段 12 m² 的矩形地坪由一端到另一端做均勻線性找坡，填充層最薄 30 mm、最厚 70 mm。若只估這層的幾何淨用量，且不計耗損，體積為多少？",
    "options": [
      "0.36 m³",
      "0.48 m³",
      "0.84 m³",
      "0.60 m³"
    ],
    "answer": 3,
    "solution": "矩形寬度固定、厚度沿坡長線性變化，所以平均厚度是 (30＋70)÷2＝50 mm＝0.05 m。總體積等於底面積乘平均厚度，12×0.05＝0.60 m³。",
    "explanation": "矩形寬度固定、厚度沿坡長線性變化，所以平均厚度是 (30＋70)÷2＝50 mm＝0.05 m。總體積等於底面積乘平均厚度，12×0.05＝0.60 m³。",
    "optionExplanations": [
      "全區使用最薄的 30 mm，低估。",
      "相當於假設全區平均厚度 40 mm，與端點資料不符。",
      "全區使用最厚的 70 mm，高估。",
      "正確：依線性厚度分布，0.60 m³ 正確。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的施工與材料原理；非規範條文或個案施工指示。",
    "explanationSources": [
      {
        "title": "NIST：建築設計與施工的公制單位",
        "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote938.pdf"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供一般原理或量測單位參考。",
    "calculation": {
      "kind": "linear_screed",
      "area": 12,
      "thin": 30,
      "thick": 70
    },
    "choiceValues": [
      0.36,
      0.48,
      0.84,
      0.6
    ]
  },
  {
    "id": "original-construction-024",
    "slug": "construction",
    "source": "original",
    "questionNo": 24,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "保溫與封板查驗",
    "question": "輕隔牆外殼將封板。管線穿越牆腔使纖維保溫棉分成上下兩塊，棉材邊緣和管後可見空隙。合約要求維持保溫連續，封板前哪個檢查方式最直接？",
    "options": [
      "確認管後及邊緣貼合且無明顯空洞，並記錄封板前實況",
      "只查箱上標示的標稱熱阻就可判定安裝合格",
      "把棉材壓成很薄的一團以塞住每個缺口",
      "先封板，日後用塗料修補任何保溫不連續"
    ],
    "answer": 0,
    "solution": "保溫材料的標稱熱阻並不等於組裝後的表現。遮蔽前直接確認實際填充密合、管後連續，能查到箱標與完工面都看不見的問題；若另有氣密層，也須按圖獨立檢查，不把纖維棉當成氣密材料。",
    "explanation": "保溫材料的標稱熱阻並不等於組裝後的表現。遮蔽前直接確認實際填充密合、管後連續，能查到箱標與完工面都看不見的問題；若另有氣密層，也須按圖獨立檢查，不把纖維棉當成氣密材料。",
    "optionExplanations": [
      "正確：能驗到題目指定的缺口並保留查驗證據。",
      "箱標無法證明材料已填滿空間。",
      "過度壓縮可能改變厚度和性能，不是密合查驗的替代。",
      "塗裝無法補牆腔內缺失的保溫。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "自編條件下的施工與材料原理；非規範條文或個案施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：既有建築保溫與氣密施工指南",
        "url": "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/ba_airsealing_report.pdf#page=16"
      }
    ],
    "sourceNote": "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供一般原理或量測單位參考。"
  },
  {
    "id": "original-construction-025",
    "slug": "construction",
    "source": "original",
    "questionNo": 25,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "整地回填",
    "question": "某回填層現場濕密度 1.98 Mg/m³、以乾土質量為基準的含水率 10%，同土料夯實試驗最大乾密度 1.90 Mg/m³。只問相對夯實度，最接近多少？",
    "options": [
      "94.7%",
      "96.0%",
      "100.0%",
      "104.2%"
    ],
    "answer": 0,
    "solution": "相對夯實度必須以乾密度互比。現場乾密度為 1.98÷1.10＝1.80 Mg/m³；用 1.80÷1.90×100 得 94.7%。若合格門檻另有指定，應依該門檻及試驗精度另判。",
    "explanation": "相對夯實度必須以乾密度互比。現場乾密度為 1.98÷1.10＝1.80 Mg/m³；用 1.80÷1.90×100 得 94.7%。若合格門檻另有指定，應依該門檻及試驗精度另判。",
    "optionExplanations": [
      "正確：將現場濕值換成乾值再比較，約為 94.7%。",
      "數值較大，不能把濕值與乾值的差異用任意近似處理。",
      "現場乾密度並未達到試驗最大乾密度。",
      "這是直接拿濕密度除以最大乾密度，基準不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：土壤夯實與乾密度",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/05037/05a.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "relative_compaction",
      "wet": 1.98,
      "moisture": 0.1,
      "maximum": 1.9
    },
    "choiceValues": [
      94.7,
      96,
      100,
      104.2
    ]
  },
  {
    "id": "original-construction-026",
    "slug": "construction",
    "source": "original",
    "questionNo": 26,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "工程測量",
    "question": "工地基準點標高 22.680 m，儀器對它的後視讀數 1.245 m，再向新點讀得前視 1.510 m。假設同一架站，讀數皆為水平視線到點的垂直距離；新點標高為何？",
    "options": [
      "21.170 m",
      "22.415 m",
      "22.945 m",
      "23.925 m"
    ],
    "answer": 1,
    "solution": "後視加在已知標高上得到視線高 22.680＋1.245＝23.925 m；再扣前視 1.510 m 得 22.415 m。也可檢查前視比後視大 0.265 m，新點應較原基準點低。",
    "explanation": "後視加在已知標高上得到視線高 22.680＋1.245＝23.925 m；再扣前視 1.510 m 得 22.415 m。也可檢查前視比後視大 0.265 m，新點應較原基準點低。",
    "optionExplanations": [
      "從原標高直接減前視，漏加後視。",
      "正確：先得視線高再扣前視，結果 22.415 m。",
      "把前後視的標高差方向反過來了。",
      "23.925 m 是視線高，尚未扣除前視。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USGS：水準測量的後視與前視讀值",
        "url": "https://pubs.usgs.gov/tm/tm3A19/tm3A19.pdf#page=12"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "leveling",
      "base": 22.68,
      "bs": 1.245,
      "fs": 1.51
    },
    "choiceValues": [
      21.17,
      22.415,
      22.945,
      23.925
    ]
  },
  {
    "id": "original-construction-027",
    "slug": "construction",
    "source": "original",
    "questionNo": 27,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "面磚放樣",
    "question": "一段直線用 8 片實長皆為 300 mm 的面磚排成一列，片與片之間留 4 mm，兩端另各留 6 mm。先不考慮公差與切割，這一列需要的總長為多少？",
    "options": [
      "2428 mm",
      "2432 mm",
      "2440 mm",
      "2444 mm"
    ],
    "answer": 2,
    "solution": "8 片之間只有 7 道內縫，因此面磚合計 2400 mm、內縫 28 mm；再加兩端各 6 mm，得 2440 mm。題目給的是單片實際尺寸，而非已把部分縫算入的名目模矩。",
    "explanation": "8 片之間只有 7 道內縫，因此面磚合計 2400 mm、內縫 28 mm；再加兩端各 6 mm，得 2440 mm。題目給的是單片實際尺寸，而非已把部分縫算入的名目模矩。",
    "optionExplanations": [
      "只有面磚加內縫，漏掉兩端空隙。",
      "把 8 片當成有 8 內縫，又沒有另計兩端。",
      "正確：2400＋7×4＋2×6＝2440 mm。",
      "把 8 片當成 8 道內縫，再加兩端，多算一縫。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST：國際單位與導出單位",
        "url": "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "tile_run",
      "tiles": 8,
      "unit": 300,
      "inner": 4,
      "end": 6
    },
    "choiceValues": [
      2428,
      2432,
      2440,
      2444
    ]
  },
  {
    "id": "original-construction-028",
    "slug": "construction",
    "source": "original",
    "questionNo": 28,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構件施工保護",
    "question": "木構樓板雨後已無積水，但接縫、端木紋和開口周邊曾浸濕，下一道工序會以低透濕材料覆蓋。假設專案有指定含水率門檻，何者最能降低將水分封入的風險？",
    "options": [
      "只要表面摸起來乾就直接覆蓋",
      "只量樓板最乾的中央一點",
      "覆蓋前在濕處先刷一層阻水塗料就能替代查驗",
      "覆蓋前按核准程序抽查易濕點及含水深度，未達門檻則保持排水與乾燥通道"
    ],
    "answer": 3,
    "solution": "端木紋、接縫和穿孔周邊可能吸水較快或較難乾燥，表面乾不能保證內部低於門檻。依專案程序量測曾濕與不易乾的點位，符合判定條件再覆蓋，才不會將水分長時間封在構造內。",
    "explanation": "端木紋、接縫和穿孔周邊可能吸水較快或較難乾燥，表面乾不能保證內部低於門檻。依專案程序量測曾濕與不易乾的點位，符合判定條件再覆蓋，才不會將水分長時間封在構造內。",
    "optionExplanations": [
      "觸感只能粗判表面，不代表內部含水率。",
      "最乾的測點不能代表曾濕的高風險部位。",
      "塗層可能限制乾燥，不能取代含水率查驗。",
      "正確：先確認高風險部位達門檻，兼顧乾燥與查驗。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WoodWorks：重木構施工期間的含水管理",
        "url": "https://www.woodworks.org/resources/mass-timber-moisture-management-for-construction/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-029",
    "slug": "construction",
    "source": "original",
    "questionNo": 29,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工時程",
    "question": "某室內更新工程，自第 0 天起，拆除需 2 天；拆除完成後配管需 5 天、補牆需 3 天，兩支線可同時做。兩支線都完成才做需 2 天的聯合查驗。無其他限制，最早第幾天完工？",
    "options": [
      "9 天",
      "7 天",
      "10 天",
      "12 天"
    ],
    "answer": 0,
    "solution": "先做共同前置工作 2 天；兩支線同時開工，第 7 天配管完工、第 5 天補牆完工。聯合查驗須等到較晚的第 7 天才可開始，再加 2 天，所以第 9 天完工。",
    "explanation": "先做共同前置工作 2 天；兩支線同時開工，第 7 天配管完工、第 5 天補牆完工。聯合查驗須等到較晚的第 7 天才可開始，再加 2 天，所以第 9 天完工。",
    "optionExplanations": [
      "正確：共同前置加較長的支線，再加聯合查驗。",
      "只算到較長支線完成，沒加聯合查驗。",
      "第 10 天不對應任何完整路徑。",
      "把可並行的 5 天及 3 天都串接了。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "GAO：排程正推法和要徑",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf#page=44"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "cpm_merge",
      "setup": 2,
      "first": 5,
      "second": 3,
      "finish": 2
    },
    "choiceValues": [
      9,
      7,
      10,
      12
    ]
  },
  {
    "id": "original-construction-030",
    "slug": "construction",
    "source": "original",
    "questionNo": 30,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工管理與 BIM",
    "question": "整合三個專業模型時，只有機電模型整棟平移，所有樓層的管線相對柱網有相同偏差；各專業在自己的原檔中正常。要先排除假碰撞，最適當的作法是什麼？",
    "options": [
      "逐根移動風管直到不碰柱",
      "核對共用座標、基準控制點和連結定位，再重跑檢查",
      "提高碰撞容許值使報告沒有問題",
      "把建築柱網隱藏，再判斷管線是否正確"
    ],
    "answer": 1,
    "solution": "偏差一致且影響整個模型，應先查模型的定位轉換。用共用座標及已知控制點驗證平移、旋轉與標高，確認連結位置後重跑碰撞。未找出座標問題之前逐一編修原檔，可能把正確的模型改壞。",
    "explanation": "偏差一致且影響整個模型，應先查模型的定位轉換。用共用座標及已知控制點驗證平移、旋轉與標高，確認連結位置後重跑碰撞。未找出座標問題之前逐一編修原檔，可能把正確的模型改壞。",
    "optionExplanations": [
      "不能先把整體定位問題當成個別路由錯誤。",
      "正確：先釐清基準，再排除由定位造成的假碰撞。",
      "放寬容許值會掩蓋錯位和真實衝突。",
      "隱藏柱網不能修正對位，反而失去判斷基準。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Autodesk：建立共用座標",
        "url": "https://help.autodesk.com/cloudhelp/2026/ENU/Revit-Collaborate/files/GUID-B82147D6-7EAB-48AB-B0C3-3B160E2DCD17.htm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-031",
    "slug": "construction",
    "source": "original",
    "questionNo": 31,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工品質管制",
    "question": "一項即將被下一道工序永久遮蔽的查驗，核准品質計畫定為檢驗停留點，要求監造書面放行；廠商已自檢並拍照，尚未收到放行。何者正確？",
    "options": [
      "照片上傳後即可覆蓋",
      "工地主任口頭同意就可覆蓋",
      "保留現況並依計畫通報，收到監造書面放行才覆蓋",
      "先覆蓋，只有缺失發生才拆開查驗"
    ],
    "answer": 2,
    "solution": "停留點是工序能否往下進行的關卡，不是只留照片。廠商應先提供自檢資料、維持可查驗狀態並按計畫通報，待題設指定的監造書面放行後才施工。這是題設的品質計畫決策，不把書面形式外推至各工地。",
    "explanation": "停留點是工序能否往下進行的關卡，不是只留照片。廠商應先提供自檢資料、維持可查驗狀態並按計畫通報，待題設指定的監造書面放行後才施工。這是題設的品質計畫決策，不把書面形式外推至各工地。",
    "optionExplanations": [
      "照片是佐證，並不是放行。",
      "工地主任不能取代題設指定的放行權責。",
      "正確：留下可查驗狀態，確認放行才繼續。",
      "先覆蓋會使原定的檢驗失效。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "臺中市政府：品質計畫製作綱要的檢驗停留點",
        "url": "https://www.rdec.taichung.gov.tw/media/794042/%E5%93%81%E8%B3%AA%E8%A8%88%E7%95%AB%E8%A3%BD%E4%BD%9C%E7%B6%B1%E8%A6%811090427.pdf#page=21"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-032",
    "slug": "construction",
    "source": "original",
    "questionNo": 32,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "工程估算與 BIM",
    "question": "估算同一施工範圍的設備數量時，匯出清單發現同一具風機在機電模型為正式設備，在建築模型也以僅供空間協調的外形占位。兩個模型皆納入整合時，最適當的取量原則是什麼？",
    "options": [
      "兩筆都計入，因為不同模型各自出表",
      "只取建築模型的占位，因為其外形可見",
      "將兩筆平均後分別保留半個設備名額",
      "按設備識別與工項權責去重，只計正式設備並留下對照記錄"
    ],
    "answer": 3,
    "solution": "模型元素數不一定等於採購件數。先核對兩筆是否確實代表同一實體，確認正式模型來源和工項責任，計入一次並保留對照，讓後續估算能追溯。不能一律排除某專業，也不能單看圖形是否出現。",
    "explanation": "模型元素數不一定等於採購件數。先核對兩筆是否確實代表同一實體，確認正式模型來源和工項責任，計入一次並保留對照，讓後續估算能追溯。不能一律排除某專業，也不能單看圖形是否出現。",
    "optionExplanations": [
      "兩筆都列入會把同一設備算兩次。",
      "占位不一定含正確設備規格與估算屬性。",
      "平均不會解決責任來源及資料追溯問題。",
      "正確：確認實體與資料權責後去重，避免重複計量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIBS：BIM 應用定義與數量估算",
        "url": "https://nibs.org/nbims/v4/bud/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-033",
    "slug": "construction",
    "source": "original",
    "questionNo": 33,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工品質管制",
    "question": "一根混凝土圓柱試體的實測直徑為 100 mm，試驗最大軸向壓力讀值為 235.62 kN。只求最大荷重除以斷面積，不作其他修正，抗壓強度四捨五入至小數點第一位為多少？",
    "options": [
      "30.0 MPa",
      "7.5 MPa",
      "15.0 MPa",
      "300.0 MPa"
    ],
    "answer": 0,
    "solution": "圓面積是 π×50² 約 7,854 mm²；235.62 kN 先換成 235,620 N。兩者相除約 30.0 N/mm²，等同 30.0 MPa。單一試體的抗壓強度與整批是否依工程規定合格是兩件事。",
    "explanation": "圓面積是 π×50² 約 7,854 mm²；235.62 kN 先換成 235,620 N。兩者相除約 30.0 N/mm²，等同 30.0 MPa。單一試體的抗壓強度與整批是否依工程規定合格是兩件事。",
    "optionExplanations": [
      "正確：用最大荷重與圓斷面積相除，並正確換算單位。",
      "把直徑錯當半徑時，面積成為四倍，結果會剩四分之一。",
      "將正確計算結果除以二，沒有題設依據。",
      "多一個十倍量級，不符合荷重與面積的換算。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：混凝土圓柱壓縮試驗",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/07052/pro61.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "cylinder_strength",
      "load": 235.62,
      "diameter": 100
    },
    "choiceValues": [
      30,
      7.5,
      15,
      300
    ]
  },
  {
    "id": "original-construction-034",
    "slug": "construction",
    "source": "original",
    "questionNo": 34,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "塗裝品質管制",
    "question": "某塗膜在光滑試板上的濕膜厚度為 250 μm，塗料體積固成分為 64%。假設無稀釋、無吸收、乾燥時只移除揮發成分，預估乾膜厚度為多少？",
    "options": [
      "90 μm",
      "160 μm",
      "250 μm",
      "391 μm"
    ],
    "answer": 1,
    "solution": "同一塗覆面積上，乾膜厚度和留下的體積成正比。按題設，乾膜厚度＝250×0.64＝160 μm。這是理想估值，實際驗收使用專案要求的固化後量測，不直接用估值取代。",
    "explanation": "同一塗覆面積上，乾膜厚度和留下的體積成正比。按題設，乾膜厚度＝250×0.64＝160 μm。這是理想估值，實際驗收使用專案要求的固化後量測，不直接用估值取代。",
    "optionExplanations": [
      "把揮發掉的 36% 誤當成留下的塗膜。",
      "正確：以濕膜厚度乘留下的體積比例。",
      "把濕膜厚度直接當成乾膜厚度。",
      "把比例相除成反推濕膜的方向。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：濕膜及乾膜厚度",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/98084/intro.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "dry_film",
      "wet": 250,
      "solids": 0.64
    },
    "choiceValues": [
      90,
      160,
      250,
      391
    ]
  },
  {
    "id": "original-construction-035",
    "slug": "construction",
    "source": "original",
    "questionNo": 35,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "設備試運轉與驗收",
    "question": "一套送風設備在手動模式可以啟停，但合約要求依壓差感測值自動調速。交付前要證明自動控制符合設計，而非只證明風機有電，最適當的查驗是什麼？",
    "options": [
      "拍錄手動按鈕可以開機",
      "查設備型錄是否寫有變頻功能",
      "在核准的試驗程序下建立不同壓差條件，記錄感測值、命令與實際反應",
      "確認設備銘牌電壓後直接驗收"
    ],
    "answer": 2,
    "solution": "風機能手動運轉只證明基本機電功能。要驗證自動控制，應按核准程序改變或模擬代表性的感測條件，同時比對讀值、控制指令和實際轉速反應，確認控制鏈在不同條件的行為符合核准邏輯。",
    "explanation": "風機能手動運轉只證明基本機電功能。要驗證自動控制，應按核准程序改變或模擬代表性的感測條件，同時比對讀值、控制指令和實際轉速反應，確認控制鏈在不同條件的行為符合核准邏輯。",
    "optionExplanations": [
      "手動啟動未驗證任何感測或控制路徑。",
      "型錄能力不代表現場已正確設定。",
      "正確：功能性測試能比對自動控制的輸入、指令及實際結果。",
      "銘牌與迴路基本核對無法證明自動調速。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EPA：設備功能性試驗",
        "url": "https://www.wbdg.org/FFC/EPA/FEDGREEN/fgs_019100.pdf#page=8"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-036",
    "slug": "construction",
    "source": "original",
    "questionNo": 36,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "材料送審與查驗",
    "question": "隔間板材已有核准送審資料，本次進場的板材型號不同但外觀看來相似。依本案品質計畫，型號變更須經書面核准。最適當的處置是什麼？",
    "options": [
      "包裝顏色相同即可安裝",
      "先裝一面，日後若被發現才補辦手續",
      "請供應商口頭承諾相當即可放行",
      "先標識隔離、核對性能與適用構造，取得書面核准後再放行"
    ],
    "answer": 3,
    "solution": "核准的是特定型號及其性能、適用條件，不是只認外觀。先把尚未核准的材料隔離以免混用，再比對型號及性能證明，必要時依程序提出替代申請，待有權責的人核准後才放行。若未核准，不應直接安裝。",
    "explanation": "核准的是特定型號及其性能、適用條件，不是只認外觀。先把尚未核准的材料隔離以免混用，再比對型號及性能證明，必要時依程序提出替代申請，待有權責的人核准後才放行。若未核准，不應直接安裝。",
    "optionExplanations": [
      "顏色無法證明產品型號或性能等同。",
      "安裝後才補辦會失去進場檢驗和替代審查的控制。",
      "口頭承諾不符合題設的書面核准程序。",
      "正確：先隔離、比對及取得書面決議，保留材料可追溯性。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：設備及材料送審核對",
        "url": "https://legacy.wbdg.org/building-commissioning/commissioning-documents"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-021",
    "slug": "law",
    "source": "original",
    "questionNo": 21,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工管理",
    "question": "某案施工中改動室內的非主要構造，經確認未改主要構造或位置、未增加高度或面積、且建築設備內容及位置均未改。僅依建築法第39條，哪一種處理是該條允許的選項？",
    "options": [
      "竣工後備竣工平面與立面圖，一次報驗",
      "永遠不必報驗且不必記錄異動",
      "不論變更內容一律重領建造執照",
      "由施工廠商自行核發使用執照"
    ],
    "answer": 0,
    "solution": "第39條原則要求依核定圖說施工，改設計依規定申請。題設同時滿足該條列出的幾項例外條件，因此可以把這類變更留到竣工後，備齊規定的竣工圖一次報驗。這是延後報驗，不是免報。",
    "explanation": "第39條原則要求依核定圖說施工，改設計依規定申請。題設同時滿足該條列出的幾項例外條件，因此可以把這類變更留到竣工後，備齊規定的竣工圖一次報驗。這是延後報驗，不是免報。",
    "optionExplanations": [
      "正確：條文允許符合例外者於竣工後一次報驗。",
      "一次報驗並非免除報驗。",
      "條文對符合條件的案子允許例外，並非全部重領。",
      "使用執照由主管機關核發，非施工廠商。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "建築法第 39 條；民國 111 年 5 月 11 日公布版，2026-12-07 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 39 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=39",
        "version": "民國111年5月11日修正公布版；2026-12-07 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-law-022",
    "slug": "law",
    "source": "original",
    "questionNo": 22,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築執照",
    "question": "某起造人遺失已核發的建築執照，已依建築法第40條刊登新聞電子報作廢並向原機關申請補發。哪一個「補發期限與費用」組合符合該條？",
    "options": [
      "收件後十日內，免收工本費",
      "收件後五日內，另收執照工本費",
      "刊登當日立即發給，不得收費",
      "必須重新申請建造執照並按造價收取規費"
    ],
    "answer": 1,
    "solution": "這是原執照遺失後的補發，不是申請新的建造或使用執照。第40條由原發照機關於收到補發申請起五日內補發，並另收工本費。起算點是收到申請，不是刊登作廢當日。",
    "explanation": "這是原執照遺失後的補發，不是申請新的建造或使用執照。第40條由原發照機關於收到補發申請起五日內補發，並另收工本費。起算點是收到申請，不是刊登作廢當日。",
    "optionExplanations": [
      "十日和免費都與該條補發規定不同。",
      "正確：以收件日起算五日，並收工本費。",
      "刊登作廢不是機關收件，也不會自動補發。",
      "走的是補發程序，不是新的建造執照審查。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "建築法第 40 條；民國 111 年 5 月 11 日公布版，2026-12-07 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 40 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=40",
        "version": "民國111年5月11日修正公布版；2026-12-07 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-law-023",
    "slug": "law",
    "source": "original",
    "questionNo": 23,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工管理",
    "question": "施工中某部分與核定圖說的主要構造不符，屬建築法第58條情事。監造人已分別通知起造人與承造人修改，但二者仍未依規定修改。依第61條，監造人下一步為何？",
    "options": [
      "等使用執照查驗時再告知",
      "再通知分包商即可",
      "立即申報該管主管建築機關處理",
      "直接以監造人名義核發強制拆除命令"
    ],
    "answer": 2,
    "solution": "第61條分成兩階段：先通知承造人及起造人修改；未依規定修改時，監造人應立即申報主管建築機關。這不同於第56條的事前勘驗申報，也不把主管機關命停工或拆除的權限交給監造人。",
    "explanation": "第61條分成兩階段：先通知承造人及起造人修改；未依規定修改時，監造人應立即申報主管建築機關。這不同於第56條的事前勘驗申報，也不把主管機關命停工或拆除的權限交給監造人。",
    "optionExplanations": [
      "條文明定立即申報，不能延後到完工。",
      "通知分包商不能代替申報主管機關。",
      "正確：未改正已觸發第二階段申報義務。",
      "強制拆除不是監造人可以自行核發的命令。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "建築法第 61 條；民國 111 年 5 月 11 日公布版，2026-12-07 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 61 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=61",
        "version": "民國111年5月11日修正公布版；2026-12-07 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-law-024",
    "slug": "law",
    "source": "original",
    "questionNo": 24,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "使用管理",
    "question": "竣工的供公眾使用建物申領使用執照，主要構造等與設計圖樣相符，但依建築法第72條須會同檢查的消防設備尚未檢查合格。主管建築機關在這個時點能否就這次申請核發使用執照？",
    "options": [
      "能，核定設計相符就足夠",
      "能，消防設備可事後補查且不影響第72條",
      "能，起造人自行聲明消防合格即可",
      "不能，須會同消防主管機關檢查合格後方得核發"
    ],
    "answer": 3,
    "solution": "一般竣工查驗與消防設備檢查不是二選一。對供公眾使用的建物，第72條要求主管建築機關會同消防主管機關檢查其消防設備；即使其他竣工查驗項目合格，也須等消防設備合格後才可發照。",
    "explanation": "一般竣工查驗與消防設備檢查不是二選一。對供公眾使用的建物，第72條要求主管建築機關會同消防主管機關檢查其消防設備；即使其他竣工查驗項目合格，也須等消防設備合格後才可發照。",
    "optionExplanations": [
      "只符合設計圖樣並未滿足第72條。",
      "先發照再補查，顛倒了檢查合格與發照順序。",
      "起造人聲明不能替代主管機關會同檢查。",
      "正確：消防設備查驗合格是此類建物發照前的條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "建築法第 72 條；民國 111 年 5 月 11 日公布版，2026-12-07 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 72 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=72",
        "version": "民國111年5月11日修正公布版；2026-12-07 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-construction-037",
    "slug": "construction",
    "source": "original",
    "questionNo": 37,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土材料",
    "question": "某批新拌混凝土材料淨質量為 11,280 kg，代表性新拌混凝土試樣量得密度為 2,350 kg/m³。假設無拌和或搬運損失，此批混凝土產出的體積約為多少？",
    "options": [
      "4.80 m³",
      "5.00 m³",
      "5.76 m³",
      "48.00 m³"
    ],
    "answer": 0,
    "solution": "總質量等於密度乘體積，因此體積＝11,280÷2,350＝4.80 m³。要使用該批新拌混凝土的代表性實測密度，不以固化後的密度或標稱訂購量取代。",
    "explanation": "總質量等於密度乘體積，因此體積＝11,280÷2,350＝4.80 m³。要使用該批新拌混凝土的代表性實測密度，不以固化後的密度或標稱訂購量取代。",
    "optionExplanations": [
      "正確：用總質量除以實測密度，單位化為 m³。",
      "5.00 m³ 並非由題給質量與密度求出。",
      "5.76 m³ 以同一密度倒算的質量比題設更大。",
      "把小數點移錯一位，會高估十倍。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI：以質量與密度計算新拌混凝土的產出量",
        "url": "https://www.concrete.org/frequentlyaskedquestions.aspx?faqid=781"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "concrete_yield",
      "mass": 11280,
      "density": 2350
    },
    "choiceValues": [
      4.8,
      5,
      5.76,
      48
    ]
  },
  {
    "id": "original-construction-038",
    "slug": "construction",
    "source": "original",
    "questionNo": 38,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "金屬材料試驗",
    "question": "某圓形鋼材拉伸試片的原始直徑為 10 mm，拉斷後頸縮最細處的等效直徑為 8 mm。只按斷面積相對原始值的減少比例計算，斷面縮率是多少？",
    "options": [
      "20%",
      "36%",
      "64%",
      "56.25%"
    ],
    "answer": 1,
    "solution": "面積與直徑平方成正比。拉斷後頸縮的面積是原面積的 (8/10)²＝0.64；所以面積減少 1－0.64＝0.36，斷面縮率 36%。分母是原始斷面積，不是破斷後面積。",
    "explanation": "面積與直徑平方成正比。拉斷後頸縮的面積是原面積的 (8/10)²＝0.64；所以面積減少 1－0.64＝0.36，斷面縮率 36%。分母是原始斷面積，不是破斷後面積。",
    "optionExplanations": [
      "20% 是直徑的相對減少，不是面積。",
      "正確：面積剩 64%，因此減少 36%。",
      "64% 是剩餘面積占原始面積的比例。",
      "以破斷後的面積作分母，基準錯了。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國國家標準局：拉伸試片斷面縮率的定義",
        "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular447.pdf#page=13"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "section_reduction",
      "original": 10,
      "failed": 8
    },
    "choiceValues": [
      20,
      36,
      64,
      56.25
    ]
  },
  {
    "id": "original-construction-039",
    "slug": "construction",
    "source": "original",
    "questionNo": 39,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "預鑄構件品管",
    "question": "多塊牆板的單件尺寸都落在製造容許差內，但試排到最後一塊時，剩餘的接縫小於專案要求。構件尚未安裝。先要做哪一項查核？",
    "options": [
      "單件皆合格，不必再查整排",
      "先修改任一塊牆板，再找原因",
      "用同一基準複測開口、構件實長與實際接縫，核對偏差累積後提報",
      "只重測最後一塊，前面構件不影響剩餘尺寸"
    ],
    "answer": 2,
    "solution": "單件容許差並不保證整排都能就位。應在共同基準下把實際開口、每件尺寸與接縫連起來量，區分整體定位問題和同方向的累積誤差。確認來源後，依核准程序協調處理，不先自行裁改。",
    "explanation": "單件容許差並不保證整排都能就位。應在共同基準下把實際開口、每件尺寸與接縫連起來量，區分整體定位問題和同方向的累積誤差。確認來源後，依核准程序協調處理，不先自行裁改。",
    "optionExplanations": [
      "單件符合不代表與相鄰構件的介面也符合。",
      "改錯構件可能造成新缺失，也妨礙追查原始原因。",
      "正確：共同基準下複測整排可辨別偏差來源並保留記錄。",
      "單看末件無法分辨前面長度或接縫的累積影響。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：預鑄構件尺寸與容許差示例",
        "url": "https://www.fhwa.dot.gov/bridge/prefab/if09010/appc.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-040",
    "slug": "construction",
    "source": "original",
    "questionNo": 40,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工儀器查驗",
    "question": "混凝土試驗機歸零成功，但依實驗室核准的程序用可追溯的力量標準驗證時，工作量程的讀值偏差超出允許範圍。此時如何處理最妥？",
    "options": [
      "歸零成功，照常用來作合格判定",
      "把所有讀值減去同一固定常數即可",
      "重測三次取平均後正常出報告",
      "暫停用該機作合格判定，查明並校正，評估受影響的既有結果"
    ],
    "answer": 3,
    "solution": "歸零檢查只涵蓋無載狀態，不能證明力值在工作量程亦正確。既然以標準器查到超差，應先停止使用作合格判定，依程序查明、校正並重新確認，同時評估先前結果是否受影響。",
    "explanation": "歸零檢查只涵蓋無載狀態，不能證明力值在工作量程亦正確。既然以標準器查到超差，應先停止使用作合格判定，依程序查明、校正並重新確認，同時評估先前結果是否受影響。",
    "optionExplanations": [
      "零點正確時仍可能有比例或非線性的誤差。",
      "尚未辨識誤差型態，不能假設固定常數可修正。",
      "平均能減少部分隨機誤差，不能消除儀器偏差。",
      "正確：停用、校正複驗以及回溯受影響結果，才能維持判定可信度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：荷重元歸零及校正檢核",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/02034/chapt4.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-041",
    "slug": "construction",
    "source": "original",
    "questionNo": 41,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "玻璃工程",
    "question": "採購規格要求玻璃破碎後碎片傾向黏附於夾層；不把玻璃完整防墜視為已驗證。下列哪種材料機制直接對應這項要求？",
    "options": [
      "膠合玻璃的夾層黏住碎片",
      "單片全強化玻璃只靠碎片變小",
      "一般雙層中空玻璃只靠氣體腔",
      "玻璃表面鍍低放射膜"
    ],
    "answer": 0,
    "solution": "所問的是破裂後如何保留碎片，而非玻璃破裂前的強度。膠合玻璃的夾層可黏住碎片；整片破損後是否仍能留在框中還取決於支承及系統實測，不能只憑材料名稱作結論。",
    "explanation": "所問的是破裂後如何保留碎片，而非玻璃破裂前的強度。膠合玻璃的夾層可黏住碎片；整片破損後是否仍能留在框中還取決於支承及系統實測，不能只憑材料名稱作結論。",
    "optionExplanations": [
      "正確：夾層讓破碎的玻璃片仍附著於其上。",
      "小碎粒和碎片附著在夾層是不同機制。",
      "中空腔用於分隔兩片玻璃，不具夾層黏結機制。",
      "低放射膜主要用於熱輻射特性，不固定破碎片。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NGA：膠合玻璃的碎片保留",
        "url": "https://members.glass.org/cvweb/cgi-bin/msascartdll.dll/ProductInfo?productcd=LAMINATEDGLASS"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-042",
    "slug": "construction",
    "source": "original",
    "questionNo": 42,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "建材碳排比較",
    "question": "估算兩套具有相同隔音性能與服務年限的隔間系統的材料碳排。一份環境產品宣告以每公斤表示，另一份以每平方公尺表示，且兩者列出的生命週期階段不同。最可比較的做法是什麼？",
    "options": [
      "只看印在兩份宣告上的數字大小",
      "換成相同功能基準並對齊生命週期階段，再比較",
      "把每公斤欄位的數字直接改標成每平方公尺",
      "只比較材料的重量，較輕者一定較低碳"
    ],
    "answer": 1,
    "solution": "比較必須先讓產品提供相同功能，例如同等性能與服務年限下的一平方公尺隔間，再按實際材料用量換算。也要把納入的生命週期階段與評估規則對齊，否則數字即使換成同一外觀單位仍不相當。",
    "explanation": "比較必須先讓產品提供相同功能，例如同等性能與服務年限下的一平方公尺隔間，再按實際材料用量換算。也要把納入的生命週期階段與評估規則對齊，否則數字即使換成同一外觀單位仍不相當。",
    "optionExplanations": [
      "直接比較原值混用了單位與範圍。",
      "正確：在同等功能、用量及邊界下比較才有意義。",
      "換標籤沒有做正確的數量換算。",
      "重量與單位碳排強度是不同因素。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EPA：產品環境宣告、功能單位及類別規則",
        "url": "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101BDR2.TXT"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-043",
    "slug": "construction",
    "source": "original",
    "questionNo": 43,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "基礎施工品管",
    "question": "預鑄打入樁的日報只記載當天完成 12 支，沒有逐樁身分、位置或打設紀錄。若要讓後續異常可對到具體樁位，最直接的補強是什麼？",
    "options": [
      "只加照片，不再記打設過程",
      "將 12 支改列在同一編號下",
      "按樁號連結位置、現場打設紀錄和驗測資料",
      "只記打樁機型，其他資料以全日平均代替"
    ],
    "answer": 2,
    "solution": "全日合計只能看進度，不能追溯個別樁。應按樁號建立位置與實測的關聯，把打設進度、實際紀錄和驗收或檢測結果對到同一支樁，異常才有具體位置與資料可查。",
    "explanation": "全日合計只能看進度，不能追溯個別樁。應按樁號建立位置與實測的關聯，把打設進度、實際紀錄和驗收或檢測結果對到同一支樁，異常才有具體位置與資料可查。",
    "optionExplanations": [
      "未標示對應樁位的照片不能取代逐樁紀錄。",
      "共用編號無法區別異常在哪支。",
      "正確：以一樁一號連結位置及資料，能追溯個別狀況。",
      "全日平均會隱藏局部的異常。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：打樁檢查與施工紀錄",
        "url": "https://www.fhwa.dot.gov/construction/reviews/revpile1.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-044",
    "slug": "construction",
    "source": "original",
    "questionNo": 44,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鑽掘樁數量檢核",
    "question": "鑽掘樁的名義直徑為 1.20 m、長 15.0 m。僅以理想圓柱估算名義幾何體積，不含擴孔、超灌或耗損，四捨五入至小數點第二位為多少？",
    "options": [
      "11.31 m³",
      "14.40 m³",
      "67.86 m³",
      "16.96 m³"
    ],
    "answer": 3,
    "solution": "先從直徑得到半徑 0.60 m，再以圓面積乘長度：π×0.60²×15.0 約為 16.96 m³。這只是幾何基準量，不能當作實際澆置量或單憑差異判定品質。",
    "explanation": "先從直徑得到半徑 0.60 m，再以圓面積乘長度：π×0.60²×15.0 約為 16.96 m³。這只是幾何基準量，不能當作實際澆置量或單憑差異判定品質。",
    "optionExplanations": [
      "這不是名義圓截面乘完整 15 m 的結果。",
      "圓截面需乘 π 並以半徑平方計算。",
      "將直徑當成半徑會把體積算成約四倍。",
      "正確：使用半徑 0.60 m、長度 15 m 得到 16.96 m³。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：鑽掘樁施工程序及樁體查驗",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/nhi18024.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "nominal_shaft",
      "d": 1.2,
      "length": 15
    },
    "choiceValues": [
      11.31,
      14.4,
      67.86,
      16.96
    ]
  },
  {
    "id": "original-structure-061",
    "slug": "structure",
    "source": "original",
    "questionNo": 61,
    "year": 0,
    "subject": "建築結構",
    "chapter": "桁架節點平衡",
    "question": "理想平面鉸節點 J 只接兩根二力桿。桿 A 從 J 指向左上，其單位向量為（−3/5，4/5），桿 B 從 J 水平向右。節點另受向右 30 kN 及向下 24 kN。受拉取正，B 的軸力是多少？",
    "options": [
      "−12 kN",
      "＋12 kN",
      "−48 kN",
      "＋18 kN"
    ],
    "answer": 0,
    "solution": "假設兩桿都拉離節點，先用垂直平衡求 A：4/5×A＝24，故 A＝30 kN；它提供向左 18 kN。再以水平平衡：30－18＋B＝0，求得 B＝−12 kN。負號表示 B 作用於節點的方向與拉力假設相反，故受壓。",
    "explanation": "假設兩桿都拉離節點，先用垂直平衡求 A：4/5×A＝24，故 A＝30 kN；它提供向左 18 kN。再以水平平衡：30－18＋B＝0，求得 B＝−12 kN。負號表示 B 作用於節點的方向與拉力假設相反，故受壓。",
    "optionExplanations": [
      "正確：用兩方向平衡求出負值，B 受壓 12 kN。",
      "大小一致但遺漏了受壓符號。",
      "若把 A 的水平分量錯當成向右，會誤得 −48 kN。",
      "18 kN 是 A 的水平分量大小，不是 B 軸力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UPEI 開放教材：桁架節點法",
        "url": "https://pressbooks.library.upei.ca/statics/chapter/method-of-joints/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "joint_oblique",
      "horizontal": 30,
      "vertical": 24,
      "dx": 3,
      "dy": 4
    },
    "choiceValues": [
      -12,
      12,
      -48,
      18
    ]
  },
  {
    "id": "original-structure-062",
    "slug": "structure",
    "source": "original",
    "questionNo": 62,
    "year": 0,
    "subject": "建築結構",
    "chapter": "斜撐受力",
    "question": "矩形框架有兩根不相連的 X 形拉索，只能受拉且初始剛好拉直。兩底端固定，上部保持水平、向右做微小平移。忽略二階變形，下列何者正確？",
    "options": [
      "右下到左上的拉索伸長受力",
      "左下到右上的拉索伸長，另一條卸力",
      "兩條拉索同時伸長等量",
      "兩條拉索皆能承受壓力"
    ],
    "answer": 1,
    "solution": "上端向右位移時，左下到右上的斜索水平投影變長，斜索伸長。右下到左上的斜索水平投影的絕對值變小，會鬆弛；它不能以軸向壓力抵抗。側移方向反轉時，兩條索的角色互換。",
    "explanation": "上端向右位移時，左下到右上的斜索水平投影變長，斜索伸長。右下到左上的斜索水平投影的絕對值變小，會鬆弛；它不能以軸向壓力抵抗。側移方向反轉時，兩條索的角色互換。",
    "optionExplanations": [
      "該索長度反而變短。",
      "正確：向右側移使上行向右的斜索伸長，另一條縮短。",
      "兩條索的長度變化方向相反。",
      "不具受壓能力是題目給定條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "SCI：僅受拉的斜撐系統",
        "url": "https://steelconstruction.info/upload/Wiki-Files/0/01/6d6250ad-374d-4f5f-bbcb-d5a5a50ebf4a.pdf#page=51"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-063",
    "slug": "structure",
    "source": "original",
    "questionNo": 63,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓板傳力",
    "question": "一座以剪力牆抵抗側力的建物，改建時在樓板上增設大型挑空，位置剛好切斷原樓板至剪力牆的主要平面傳力路徑。只做概念性審查，第一項應重核什麼？",
    "options": [
      "因樓板不是垂直構材，無須重核側力",
      "只看挑空邊梁的垂直重力，不看平面作用",
      "確認開口周邊能否重新建立連續的樓板傳力、集力構材與牆體接合",
      "只增加外牆面材重量，原有路徑即可恢復"
    ],
    "answer": 2,
    "solution": "樓板不只承受重力，也把地震慣性力傳到抗側構架或剪力牆。原路徑被大型開口切斷時，要辨識開口周邊新的面內力流，並檢核集力構材及其和牆的連接能否連續傳力。",
    "explanation": "樓板不只承受重力，也把地震慣性力傳到抗側構架或剪力牆。原路徑被大型開口切斷時，要辨識開口周邊新的面內力流，並檢核集力構材及其和牆的連接能否連續傳力。",
    "optionExplanations": [
      "樓板有平面內的抗側力傳遞功能。",
      "只看重力無法證明開口周邊的面內傳力連續。",
      "正確：重建樓板到牆的連續力流直指題設風險。",
      "增加外牆重量不會補回傳力斷點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST：水平隔膜與集力構材的面內傳力",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2017/NIST.GCR.17-917-47.pdf#page=33"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-064",
    "slug": "structure",
    "source": "original",
    "questionNo": 64,
    "year": 0,
    "subject": "建築結構",
    "chapter": "基礎偏心",
    "question": "一剛性矩形基腳的受壓方向底面長度為 3.0 m，垂直合力僅在此方向偏心 0.50 m。採線性底壓，土壤不承拉且不考慮其他作用。底壓最符合何種狀態？",
    "options": [
      "整個底面承受均勻壓力",
      "一側壓力為負但仍維持接觸",
      "兩側邊緣壓力相等且皆大於零",
      "恰在一端壓力為零的全底面受壓臨界"
    ],
    "answer": 3,
    "solution": "矩形截面用線性分布表示時，最小底壓為平均值乘以 1－6e/B。此處 e＝0.50＝3.0/6，偏心落在中三分點，最小底壓等於零，另一端為最大值，底壓呈三角形，尚未形成有限寬度的脫離區。",
    "explanation": "矩形截面用線性分布表示時，最小底壓為平均值乘以 1－6e/B。此處 e＝0.50＝3.0/6，偏心落在中三分點，最小底壓等於零，另一端為最大值，底壓呈三角形，尚未形成有限寬度的脫離區。",
    "optionExplanations": [
      "均布只在無偏心等題設情況出現。",
      "土壤不承拉且這一組數值恰好未出現負底壓。",
      "有偏心且已達中三分點，兩端不相等。",
      "正確：e＝B/6 對應一端底壓剛好降為零。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：偏心、底壓與基腳接觸",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/bridge/14094/004.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-061",
    "slug": "environment",
    "source": "original",
    "questionNo": 61,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與能源",
    "question": "同一風機、相同空氣密度與系統阻力特性，忽略固定靜壓以及效率變化，依相似律將轉速降到原本的 70%。新軸功率約為原來多少？",
    "options": [
      "24.0%",
      "34.3%",
      "49.0%",
      "70.0%"
    ],
    "answer": 1,
    "solution": "同一幾何風機在題設的相似運轉條件下，流量正比於轉速、壓升正比於轉速平方；軸功率在效率不變時正比於兩者乘積，所以比例為 0.70×0.49＝0.343，即 34.3%。實機有固定靜壓或效率改變時不宜直接套用。",
    "explanation": "同一幾何風機在題設的相似運轉條件下，流量正比於轉速、壓升正比於轉速平方；軸功率在效率不變時正比於兩者乘積，所以比例為 0.70×0.49＝0.343，即 34.3%。實機有固定靜壓或效率改變時不宜直接套用。",
    "optionExplanations": [
      "相當於把速度近似取到四次方，多乘了一次。",
      "正確：流量一次方乘壓升二次方，功率為轉速三次方。",
      "這是壓升比例，尚未乘上流量比。",
      "這是理想流量比例，並非軸功率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "advanced",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：風機相似律",
        "url": "https://www.energy.gov/sites/prod/files/2014/04/f15/amo_motors_guidebook_web.pdf#page=107"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "fan_affinity_power",
      "speedRatio": 0.7
    },
    "choiceValues": [
      24,
      34.3,
      49,
      70
    ]
  },
  {
    "id": "original-environment-062",
    "slug": "environment",
    "source": "original",
    "questionNo": 62,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與能源",
    "question": "某小型熱泵一天向水箱供應 30 kWh 熱量，同一邊界內耗電 10 kWh。忽略機殼散熱與儲能變化，其一天蒸發側向環境吸收多少熱量？",
    "options": [
      "3 kWh",
      "10 kWh",
      "20 kWh",
      "40 kWh"
    ],
    "answer": 2,
    "solution": "以整台熱泵為控制體，題設下無額外漏熱或儲能，供給水箱的 30 kWh 由用電輸入和環境取熱共同構成。因此取熱為 30−10＝20 kWh；30÷10＝3 則是無單位的供熱性能係數。",
    "explanation": "以整台熱泵為控制體，題設下無額外漏熱或儲能，供給水箱的 30 kWh 由用電輸入和環境取熱共同構成。因此取熱為 30−10＝20 kWh；30÷10＝3 則是無單位的供熱性能係數。",
    "optionExplanations": [
      "數值 3 是供熱性能係數，不能當成 kWh。",
      "這是電力輸入，非蒸發側取熱。",
      "正確：輸出扣除電力輸入，其餘由外界供應。",
      "把電力加到供熱端，違反控制體能量平衡。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "advanced",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：熱泵熱水器如何搬運熱量",
        "url": "https://www.energy.gov/cmei/femp/articles/heat-pump-water-heaters"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "heating_evaporator_balance",
      "heatOut": 30,
      "electricIn": 10
    },
    "choiceValues": [
      3,
      10,
      20,
      40
    ]
  },
  {
    "id": "original-environment-063",
    "slug": "environment",
    "source": "original",
    "questionNo": 63,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "光環境與照明",
    "question": "同面積、同朝向四種玻璃，U 值相同。為降低夏季日射得熱且保留基本採光，設計明定可見光透射比 VT 至少 0.55，符合者再比 SHGC，選最低。應選何者？",
    "options": [
      "VT 0.58、SHGC 0.32",
      "VT 0.51、SHGC 0.22",
      "VT 0.65、SHGC 0.44",
      "VT 0.55、SHGC 0.38"
    ],
    "answer": 0,
    "solution": "先用採光門檻篩掉 VT 小於 0.55 的組合。剩下 A、C、D 都達標；同面積、同日射條件下，日射得熱與 SHGC 成正比，0.32 是三者最低。VT 與 SHGC 是不同物理量，不能用高亮度或低 U 值代替此比較。",
    "explanation": "先用採光門檻篩掉 VT 小於 0.55 的組合。剩下 A、C、D 都達標；同面積、同日射條件下，日射得熱與 SHGC 成正比，0.32 是三者最低。VT 與 SHGC 是不同物理量，不能用高亮度或低 U 值代替此比較。",
    "optionExplanations": [
      "正確：先達到 VT 門檻，且在達標方案中 SHGC 最低。",
      "SHGC 雖最低，但可見光透射比不達標。",
      "VT 最高不代表得熱最低；0.44 高於 A。",
      "0.55 恰好達標，但 0.38 高於 A。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：窗戶熱傳、得熱與可見光透射",
        "url": "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-residential-windows-doors-and-skylights"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-064",
    "slug": "environment",
    "source": "original",
    "questionNo": 64,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築聲學",
    "question": "一個小講堂的牆與門隔音符合需求，空調關閉時，在後排仍聽到距直達聲約 85 ms 的清楚單次回聲。測試證實回聲主要來自平整後牆。以下何者最直接處理這個問題？",
    "options": [
      "加厚門扇，維持後牆不變",
      "把講者麥克風與喇叭音量一起調高",
      "只加厚前牆的隔音板，不調整後牆表面",
      "針對後牆反射區加吸音處理，並複測該回聲"
    ],
    "answer": 3,
    "solution": "題目已把聲路定位在室內的後牆單次反射，不是門縫漏聲或空調背景噪音。直接於反射區用能吸收語音相關頻帶的材料降低回聲能量，之後在同一位置重測脈衝反應，確認那次遲到反射確實減弱。",
    "explanation": "題目已把聲路定位在室內的後牆單次反射，不是門縫漏聲或空調背景噪音。直接於反射區用能吸收語音相關頻帶的材料降低回聲能量，之後在同一位置重測脈衝反應，確認那次遲到反射確實減弱。",
    "optionExplanations": [
      "加重門主要改善跨空間透射，不針對已定位的後牆反射。",
      "提高音量同時可能提高直達與反射聲，未消除反射路徑。",
      "加厚前牆以增加隔音量，不直接降低後牆的反射。",
      "正確：控制聲音實際反射處，並用相同測點驗證。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：觀眾席與後牆吸音配置",
        "url": "https://legacy.wbdg.org/space-types/auditorium"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-045",
    "slug": "construction",
    "source": "original",
    "questionNo": 45,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工計畫與數量",
    "question": "同規格線板原料每支長 2.40 m。一段整修需 3 支 1.40 m 和 3 支 0.95 m 成品；每件須使用一整段且不可拼接。忽略鋸縫與修邊。最少要買幾支原料？",
    "options": [
      "2 支",
      "3 支",
      "4 支",
      "6 支"
    ],
    "answer": 1,
    "solution": "每支 2.40 m 原料放不下兩件 1.40 m，因此三件長料至少需要三支。每支各配一件 0.95 m，合長 2.35 m、不超過 2.40 m，可同時供滿三件短料。三支既是下界，也有可行切法，因此是最少。",
    "explanation": "每支 2.40 m 原料放不下兩件 1.40 m，因此三件長料至少需要三支。每支各配一件 0.95 m，合長 2.35 m、不超過 2.40 m，可同時供滿三件短料。三支既是下界，也有可行切法，因此是最少。",
    "optionExplanations": [
      "兩件長料不能同支容納，兩支最多產出兩件長料。",
      "正確：三支各配一長一短，長度不超限且能達到下界。",
      "可以做到，但不是最少，因為短件可從每支長件餘料取得。",
      "各件各用一支會忽略可以配切的長度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國環保署：建築材料減量及再利用",
        "url": "https://www.epa.gov/smm/best-practices-reducing-reusing-and-recycling-construction-and-demolition-materials"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "cut_stock_one_long",
      "stock": 240,
      "longLength": 140,
      "shortLength": 95,
      "longCount": 3,
      "shortCount": 3
    },
    "choiceValues": [
      2,
      3,
      4,
      6
    ]
  },
  {
    "id": "original-construction-046",
    "slug": "construction",
    "source": "original",
    "questionNo": 46,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "外牆與裝修工程",
    "question": "一面磚貼面排水牆的防水層與泛水連接正常，但雨後泛水帶後方積水。拆開檢查發現砂漿落屑堵住泛水上方的泄水孔入口。哪個處置直接恢復原本的排水路徑？",
    "options": [
      "將所有剩餘泄水孔從外側封死",
      "只為外牆表面重做塗裝",
      "核對核准細部，移除可達堵塞物並確認泛水至泄水孔通暢",
      "在空腔內灌滿砂漿，讓水找不到空間流動"
    ],
    "answer": 2,
    "solution": "排水牆允許少量水進入外皮後方，由泛水承接，再從泄水孔排出。題目已查出阻塞在出口上游，應恢復泛水到泄水孔的連續通路並複驗，不能因外皮會進水就取消排水設計；處理時應避免傷及背後防水。",
    "explanation": "排水牆允許少量水進入外皮後方，由泛水承接，再從泄水孔排出。題目已查出阻塞在出口上游，應恢復泛水到泄水孔的連續通路並複驗，不能因外皮會進水就取消排水設計；處理時應避免傷及背後防水。",
    "optionExplanations": [
      "剩餘孔洞封死會讓排出更困難。",
      "表面塗裝未移除既有堵塞，也不驗證排水。",
      "正確：直接復原已知阻塞位置及原排水路徑。",
      "填滿空腔可能破壞排水與毛細隔斷，並非復原。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "BIA：磚貼面泛水、排水空腔和泄水孔",
        "url": "https://www.gobrick.com/resources/builder-notes"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-047",
    "slug": "construction",
    "source": "original",
    "questionNo": 47,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "外牆與裝修工程",
    "question": "帷幕牆密封膠試作已完成養護。現場拉剝時，膠條大致完整，但從粉體塗裝鋁框界面乾淨剝離。題目只診斷這次試作的破壞位置，何者正確？",
    "options": [
      "界面黏著破壞，應核查底材清潔、相容性及底油條件並依程序重驗",
      "膠體內聚破壞，因此不用核查鋁框表面",
      "鋁材本體拉裂，表示試作黏著足夠",
      "槽底漏水，已證實與側面黏結無關"
    ],
    "answer": 0,
    "solution": "膠條大致完整且從膠與塗裝鋁框的接觸面分開，破壞面在界面，屬黏著破壞。膠條若在自身厚度內撕裂，才屬內聚破壞。現場應依指定程序查明底材清潔、相容性、底油與養護條件，不可因膠條仍完整就認為已通過。",
    "explanation": "膠條大致完整且從膠與塗裝鋁框的接觸面分開，破壞面在界面，屬黏著破壞。膠條若在自身厚度內撕裂，才屬內聚破壞。現場應依指定程序查明底材清潔、相容性、底油與養護條件，不可因膠條仍完整就認為已通過。",
    "optionExplanations": [
      "正確：界面分離吻合觀察，應按同型底材與施工條件重驗。",
      "內聚破壞的斷面在膠內，不是乾淨脫離框面。",
      "題設沒有金屬本體拉裂的跡象。",
      "試作現象反映黏結界面，不能據此判定槽底漏水。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UFGS 07 92 00：接縫密封與黏著試驗",
        "url": "https://www.wbdg.org/FFC/DOD/UFGS/07%2092%2000.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-048",
    "slug": "construction",
    "source": "original",
    "questionNo": 48,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土材料與施工",
    "question": "試驗題指定用溫時因子 M＝Σ(T−T₀)Δt，基準溫度 T₀＝−10°C。某試體前 12 小時平均 15°C，後 12 小時平均 25°C。只求這 24 小時的溫時因子，不推定強度，答案為何？",
    "options": [
      "240 °C·h",
      "480 °C·h",
      "600 °C·h",
      "720 °C·h"
    ],
    "answer": 3,
    "solution": "先扣除基準溫度再乘持續時間。第一段為 (15−(−10))×12＝300，第二段為 (25−(−10))×12＝420，相加得 720 °C·h。成熟度只是溫度歷程的量，若要估強度，還需要該配比的校正曲線等條件。",
    "explanation": "先扣除基準溫度再乘持續時間。第一段為 (15−(−10))×12＝300，第二段為 (25−(−10))×12＝420，相加得 720 °C·h。成熟度只是溫度歷程的量，若要估強度，還需要該配比的校正曲線等條件。",
    "optionExplanations": [
      "240 等於第二段與第一段的溫差 10 乘 24，不是基準修正後的積分。",
      "480 是把原溫度平均 20 直接乘 24，漏了基準修正。",
      "600 相當於把第一段修正後溫差 25 套到全部時段。",
      "正確：兩個時段各自扣基準後計入，合得 720 °C·h。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "advanced",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：混凝土成熟度與強度校正",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/05038/008.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "temperature_time_factor",
      "datum": -10,
      "temps": [
        15,
        25
      ],
      "hours": [
        12,
        12
      ]
    },
    "choiceValues": [
      240,
      480,
      600,
      720
    ]
  },
  {
    "id": "original-environment-065",
    "slug": "environment",
    "source": "original",
    "questionNo": 65,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與衛生設備",
    "question": "一個雨水回收系統的兩片相連斜屋面，其水平投影總面積為 180 m²（兩片無重疊），實際斜面積為 216 m²；雨水全接至回收槽。另有露台 40 m² 直接排入市政雨水管。若題設只估垂直降雨 20 mm、忽略損耗，回收槽理論進水量為何？",
    "options": [
      "3.6 m³",
      "4.32 m³",
      "4.4 m³",
      "5.12 m³"
    ],
    "answer": 0,
    "solution": "垂直均勻降雨的雨深以水平面為基準，因此使用兩片已接槽屋面的水平投影 180 m²，不用展開的斜面。露台雖然接到雨水管，並不入回收槽，亦不計。進水量是 180×0.020＝3.6 m³；這不是任一綠建築案件的法定認列結論。",
    "explanation": "垂直均勻降雨的雨深以水平面為基準，因此使用兩片已接槽屋面的水平投影 180 m²，不用展開的斜面。露台雖然接到雨水管，並不入回收槽，亦不計。進水量是 180×0.020＝3.6 m³；這不是任一綠建築案件的法定認列結論。",
    "optionExplanations": [
      "正確：只用接到槽的水平面積 180 m² 乘 0.02 m。",
      "誤以 216 m² 的斜面積乘雨深。",
      "把未接回收槽的露台也算入。",
      "既用斜面積，又加了不入槽的露台。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "德州水資源發展委員會：屋頂水平投影集雨面積",
        "url": "https://www.twdb.texas.gov/publications/brochures/conservation/doc/RainwaterHarvestingManual_3rdedition.pdf#page=34"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "roof_connected_rain",
      "area": 180,
      "depthmm": 20
    },
    "choiceValues": [
      3.6,
      4.32,
      4.4,
      5.12
    ]
  },
  {
    "id": "original-environment-066",
    "slug": "environment",
    "source": "original",
    "questionNo": 66,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與衛生設備",
    "question": "雨水槽有效容量 8 m³，降雨前已存 5 m³。本場雨扣除初期排除後仍有 6 m³ 進槽。降雨期間及結束前無用水，也無蒸發滲漏，超量立即溢流。問本場降雨實際新增多少槽內儲水？",
    "options": [
      "0 m³",
      "3 m³",
      "6 m³",
      "8 m³"
    ],
    "answer": 1,
    "solution": "先確定槽的空餘容量是 8−5＝3 m³。進水 6 m³ 大於空餘容量，只能多留 3 m³，其餘 3 m³ 立即溢流。事件後槽有 8 m³，但題目求比事件前的增加量，不是期末總庫存或管線累計進水。",
    "explanation": "先確定槽的空餘容量是 8−5＝3 m³。進水 6 m³ 大於空餘容量，只能多留 3 m³，其餘 3 m³ 立即溢流。事件後槽有 8 m³，但題目求比事件前的增加量，不是期末總庫存或管線累計進水。",
    "optionExplanations": [
      "槽未滿，並非完全不能多存。",
      "正確：空餘 3 m³ 小於進槽量，因此增加量等於空餘容量。",
      "6 m³ 是管線流入量，未扣掉滿槽溢流。",
      "8 m³ 是期末總存量，不是這場雨的增加量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "advanced",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國環保署：回收槽容量與溢流",
        "url": "https://www.epa.gov/sites/production/files/2015-10/documents/spartanburg_tech_assistance1.pdf#page=39"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "cistern_event_gain",
      "capacity": 8,
      "initial": 5,
      "inflow": 6
    },
    "choiceValues": [
      0,
      3,
      6,
      8
    ]
  },
  {
    "id": "original-environment-067",
    "slug": "environment",
    "source": "original",
    "questionNo": 67,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與衛生設備",
    "question": "一段屋頂集雨管有前置攔葉網、初期逕流排除器及回收槽。規劃者想把降雨剛開始、可能挾帶較多屋頂沉積物的一段水先導開，不讓它進槽。哪個零件直接負責此分流？",
    "options": [
      "攔葉網，因網孔可判斷雨勢先後",
      "水槽溢流管，因一開始就排走所有新水",
      "初期逕流排除器，導開先到的一段逕流",
      "回用加壓泵，因可控制末端供水壓力"
    ],
    "answer": 2,
    "solution": "攔葉網濾掉較大的落葉，初期逕流排除器則隔離先到的一部分逕流，避免把該段水直接送入槽。溢流是槽滿時的安全排放，幫浦是供水端設備；兩者都不等同初期分流。排除初期逕流也不代表儲水已達飲用水質。",
    "explanation": "攔葉網濾掉較大的落葉，初期逕流排除器則隔離先到的一部分逕流，避免把該段水直接送入槽。溢流是槽滿時的安全排放，幫浦是供水端設備；兩者都不等同初期分流。排除初期逕流也不代表儲水已達飲用水質。",
    "optionExplanations": [
      "攔葉網按尺寸過濾，不能選擇先到的水。",
      "溢流在儲槽滿時作用，與事件先後不是一回事。",
      "正確：將事件初期的水導出是其直接功能。",
      "加壓泵不決定哪一段屋頂逕流進槽。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "德州水資源發展委員會：攔葉、初期流分離和水槽",
        "url": "https://www.twdb.texas.gov/publications/brochures/conservation/doc/RainwaterHarvestingManual_3rdedition.pdf#page=10"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-068",
    "slug": "environment",
    "source": "original",
    "questionNo": 68,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "綠建築與基地",
    "question": "同一棟假設建築的剖面上，外牆 300 m² 的落水全部接到只限流排放的滯洪池；屋頂及露台另以獨立管線接回收槽。沒有兩槽連通。審圖要避免把外牆面積誤加到回收槽的集雨表，最有用的圖面核對是什麼？",
    "options": [
      "量出 300 m² 後直接加到回收槽，因兩者都接了管",
      "把外牆的實際面積投影到屋頂平面，當成屋頂增加量",
      "兩槽都含雨水，所以共用一張不標流向的面積表即可",
      "在分區圖上標每個集水面與末端槽體，逐一追到管線終點"
    ],
    "answer": 3,
    "solution": "同一案可同時有滯洪和回收；指定回收槽能取得的水，必須有實際連通的集排水路徑。題設外牆管通往另一槽，不能用面積大小或同為雨水改變其目的地。分區表應與管線圖逐一對應，再分別核對適用規則，避免重複認列。",
    "explanation": "同一案可同時有滯洪和回收；指定回收槽能取得的水，必須有實際連通的集排水路徑。題設外牆管通往另一槽，不能用面積大小或同為雨水改變其目的地。分區表應與管線圖逐一對應，再分別核對適用規則，避免重複認列。",
    "optionExplanations": [
      "接管不等於接到這個槽；目的地是另一滯洪池。",
      "投影不能把不連通的面變成回用來源。",
      "不標流向將無法排除重複或錯列。",
      "正確：核對集水面、供水路徑和終點，才能確認歸屬。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "內政部建研所：雨水貯集利用系統模組設計手冊",
        "url": "https://www.abri.gov.tw/News_Content_Table.aspx?n=862&s=212593"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-065",
    "slug": "structure",
    "source": "original",
    "questionNo": 65,
    "year": 0,
    "subject": "建築結構",
    "chapter": "桁架與平衡",
    "question": "在理想平面桁架取左半部做截面法。兩根被切桿的作用線延長後交於 O，第三根被切桿水平，位於 O 正上方 2 m；假設該水平桿受拉時在左半部切面向右。所有外力含支承反力對 O 的合矩為順時針 48 kN·m。受拉取正，水平桿軸力是多少？",
    "options": [
      "+24 kN",
      "−24 kN",
      "−48 kN",
      "+96 kN"
    ],
    "answer": 1,
    "solution": "選 O 取矩，前兩桿力臂為零。取逆時針為正：外力矩為 −48 kN·m；位於上方且向右的試設拉力 N 也給 −2N。寫 −48−2N＝0，得 N＝−24 kN，方向跟試設相反，因此受壓。",
    "explanation": "選 O 取矩，前兩桿力臂為零。取逆時針為正：外力矩為 −48 kN·m；位於上方且向右的試設拉力 N 也給 −2N。寫 −48−2N＝0，得 N＝−24 kN，方向跟試設相反，因此受壓。",
    "optionExplanations": [
      "大小對但符號錯；向右拉力無法抵銷順時針外力矩。",
      "正確：負值表示水平切力實際向左，在左截體為受壓。",
      "把 48 kN·m 直接當 48 kN，漏除 2 m 力臂。",
      "力須由矩除以垂直力臂，不是用矩乘距離。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "advanced",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UPEI 開放教材：桁架截面法",
        "url": "https://pressbooks.library.upei.ca/statics/chapter/method-of-sections/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "truss_section_signed",
      "momentCW": 48,
      "height": 2
    },
    "choiceValues": [
      24,
      -24,
      -48,
      96
    ]
  },
  {
    "id": "original-structure-066",
    "slug": "structure",
    "source": "original",
    "questionNo": 66,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震設計與結構系統",
    "question": "採用某單自由度的偽加速度反應譜。週期 T＝1.00 s 時讀得偽加速度 0.60g，取 g＝9.81 m/s²。依偽加速度＝ω²×最大相對位移，最大相對位移約多少？",
    "options": [
      "0.015 m",
      "0.094 m",
      "0.149 m",
      "0.937 m"
    ],
    "answer": 2,
    "solution": "週期一秒對應圓頻率 ω＝2π rad/s，譜值 0.60g＝5.886 m/s²。依定義最大相對位移為 5.886÷(2π)²≈0.149 m。這裡讀的是偽加速度，不是任意地震記錄的真實絕對加速度峰值。",
    "explanation": "週期一秒對應圓頻率 ω＝2π rad/s，譜值 0.60g＝5.886 m/s²。依定義最大相對位移為 5.886÷(2π)²≈0.149 m。這裡讀的是偽加速度，不是任意地震記錄的真實絕對加速度峰值。",
    "optionExplanations": [
      "把 0.60 直接當 m/s²，未將 g 換成加速度單位。",
      "未按 ω² 做正確換算；需要平方完整的 2π。",
      "正確：以正確單位及圓頻率平方換算。",
      "5.886 除 2π 是只除一次圓頻率，所得不是位移。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "advanced",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST 收錄：位移及偽加速度反應譜",
        "url": "https://nehrpsearch.nist.gov/static/files/NSF/PB83204339.pdf#page=26"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "pseudo_spectral_displ",
      "T": 1,
      "ag": 0.6,
      "g": 9.81
    },
    "choiceValues": [
      0.015,
      0.094,
      0.149,
      0.937
    ]
  },
  {
    "id": "original-structure-067",
    "slug": "structure",
    "source": "original",
    "questionNo": 67,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震設計與結構系統",
    "question": "假設超過某地震動門檻的事件是固定年發生率的卜瓦松過程，平均回歸期 100 年。問任一連續 50 年內至少超過該門檻一次的機率約為何？",
    "options": [
      "39.3%",
      "50.0%",
      "60.7%",
      "100.0%"
    ],
    "answer": 0,
    "solution": "年發生率 λ＝1/100；50 年的期望發生次數為 0.5。零次機率等於 e^(−0.5) 約 0.607；至少一次是其補事件，1−e^(−0.5) 約 0.393。回歸期是平均間隔，不是每 100 年一定剛好一次。",
    "explanation": "年發生率 λ＝1/100；50 年的期望發生次數為 0.5。零次機率等於 e^(−0.5) 約 0.607；至少一次是其補事件，1−e^(−0.5) 約 0.393。回歸期是平均間隔，不是每 100 年一定剛好一次。",
    "optionExplanations": [
      "正確：至少一次等於 1 減零次機率，約 39.3%。",
      "把期望次數 0.5 誤作至少一次的機率。",
      "這是一次也不超過門檻的機率。",
      "固定回歸期不是保證時程，50 年內可能一次也沒有。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USGS：地震危害超越機率與卜瓦松模型",
        "url": "https://pubs.usgs.gov/of/2007/1137/downloads/pdf/OF07-1137_508.pdf#page=27"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "poisson_exceedance",
      "years": 50,
      "returnYears": 100
    },
    "choiceValues": [
      39.3,
      50,
      60.7,
      100
    ]
  },
  {
    "id": "original-structure-068",
    "slug": "structure",
    "source": "original",
    "questionNo": 68,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構力學與支承",
    "question": "一理想平面梁在跨中設內鉸。鉸接處無外加集中力或力偶，也沒有滑槽；兩側構件仍連在一起。哪項敘述正確？",
    "options": [
      "內鉸可傳彎矩，但不能傳剪力",
      "內鉸兩側的轉角必然相同",
      "內鉸一旦設置，兩側梁就必然無法傳任何力",
      "鉸接不傳彎矩；仍能傳水平及豎向力，兩側轉角可不同"
    ],
    "answer": 3,
    "solution": "理想內鉸限制兩側在鉸點的相對平移，但釋放相對轉動；所以鉸點彎矩為零，平面內兩個方向的內力仍可傳遞，兩側自由體上的反力互為作用與反作用。個別荷載情況的力分量可以恰好為零，那並非鉸接構造的限制。",
    "explanation": "理想內鉸限制兩側在鉸點的相對平移，但釋放相對轉動；所以鉸點彎矩為零，平面內兩個方向的內力仍可傳遞，兩側自由體上的反力互為作用與反作用。個別荷載情況的力分量可以恰好為零，那並非鉸接構造的限制。",
    "optionExplanations": [
      "把受限制與釋放的自由度顛倒，鉸不傳彎矩。",
      "轉角相容是剛接的條件，內鉸不約束相對轉角。",
      "相對平移受約束，兩端可以互傳力。",
      "正確：符合內鉸只放開旋轉、不放開平移的模型。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-07",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "結構分析開放教材：內鉸、構架支承與平衡",
        "url": "https://eng.libretexts.org/Bookshelves/Civil_Engineering/Structural_Analysis_%28Udoeyo%29/01%253A_Chapters/1.03%253A_Equilibrium_Structures_Support_Reactions_Determinacy_and_Stability_of_Beams_and_Frames"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-025",
    "slug": "law",
    "source": "original",
    "questionNo": 25,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築法",
    "question": "某新建案鄰接既有建築，規劃挖土深度恰為 1.50 m。依法應做的鄰房防護已設計完成。僅依建築法第 69 條，該防護設計圖樣及說明書何時送審？",
    "options": [
      "恰等於 1.50 m，等開挖完才需要送審",
      "申請建造或雜項執照時一併送審",
      "只在使用執照查驗時交件",
      "只需監造人自行留存，不必送審"
    ],
    "answer": 1,
    "solution": "條文的觸發詞是「一公尺半以上」，包含剛好 1.50 m；符合門檻時，防護設計圖樣及說明書發照前即隨建造或雜項執照申請一併送審。是否應採鄰房防護本身仍要看需要，不等於低於此深度就一律無須防護。",
    "explanation": "條文的觸發詞是「一公尺半以上」，包含剛好 1.50 m；符合門檻時，防護設計圖樣及說明書發照前即隨建造或雜項執照申請一併送審。是否應採鄰房防護本身仍要看需要，不等於低於此深度就一律無須防護。",
    "optionExplanations": [
      "「以上」包含等於，且條文不是要求事後送審。",
      "正確：時間與適用執照類型均符合第 69 條。",
      "使用執照是另一個階段，並非本項防護圖說的送件時點。",
      "內部留存不能取代條文明定的一併送審。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-08",
    "regulation": "建築法第 69 條；民國 111 年 5 月 11 日公布版，2026-12-08 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 69 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=69",
        "version": "民國111年5月11日修正公布版；2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-law-026",
    "slug": "law",
    "source": "original",
    "questionNo": 26,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築法",
    "question": "一件整體仍在施工的建築工程中，某一部分已完竣，且該部分可供獨立使用。尚未辦任何使用執照。依建築法第 70 條之 1，下列何者正確？",
    "options": [
      "一經可獨立使用，就自動取得整棟使用許可",
      "只要起造人同意，就可以不經核發直接使用",
      "在符合相關適用範圍及查驗程序時，得核發部分使用執照",
      "整體未完時，法律絕對不容許核發任何形式的使用執照"
    ],
    "answer": 2,
    "solution": "第 70 條之 1 對部分完竣且能獨立使用的部分，設有核發部分使用執照的機制。「得核發」不是自動取得，也不是把許可效力擴張到整棟；效力、適用範圍、程序和查驗仍須依授權規定辦理。",
    "explanation": "第 70 條之 1 對部分完竣且能獨立使用的部分，設有核發部分使用執照的機制。「得核發」不是自動取得，也不是把許可效力擴張到整棟；效力、適用範圍、程序和查驗仍須依授權規定辦理。",
    "optionExplanations": [
      "部分合格不能自動取得整棟許可。",
      "起造人是工程當事人，不是使用執照核發機關。",
      "正確：同時符合部分完竣、獨立使用並依規定查驗，才落入此制度。",
      "此條即為整體未完時可依法處理的部分使用途徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-08",
    "regulation": "建築法第 70-1 條；民國 111 年 5 月 11 日公布版，2026-12-08 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 70-1 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=70-1",
        "version": "民國111年5月11日修正公布版；2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-law-027",
    "slug": "law",
    "source": "original",
    "questionNo": 27,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築法",
    "question": "某案竣工狀態與核定工程圖樣完全相符。起造人已按一般程序備妥申請書並有原建造執照。僅就建築法第 71 條的文件例外，哪一項正確？",
    "options": [
      "可免另附竣工平面圖及立面圖，不是免辦使用執照",
      "可免附原建造執照，因工程與圖樣相符",
      "可免送申請書，現場查驗時再口頭申請",
      "不必再申請使用執照，可以直接使用"
    ],
    "answer": 0,
    "solution": "第 71 條的免附對象只有竣工平面圖及立面圖，前提是建築物與核定工程圖樣完全相符。申請書和原建造執照或雜項執照仍是該條列明的書件，使用執照本身亦不是因圖樣吻合就自動免除。",
    "explanation": "第 71 條的免附對象只有竣工平面圖及立面圖，前提是建築物與核定工程圖樣完全相符。申請書和原建造執照或雜項執照仍是該條列明的書件，使用執照本身亦不是因圖樣吻合就自動免除。",
    "optionExplanations": [
      "正確：命中條文的特定圖面例外，未擴張為免請照。",
      "原建造執照不在免附的圖面之列。",
      "免附圖面不等於免用申請書。",
      "這是文件簡化，不是無照使用的許可。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-08",
    "regulation": "建築法第 71 條；民國 111 年 5 月 11 日公布版，2026-12-08 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 71 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=71",
        "version": "民國111年5月11日修正公布版；2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-law-028",
    "slug": "law",
    "source": "original",
    "questionNo": 28,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築法",
    "question": "某供公眾使用建築物的所有權人委託經認可的專業機構完成定期公共安全檢查簽證，取得結果後只放在物業辦公室。僅依建築法第 77 條，下列何者正確？",
    "options": [
      "合格結果只須自己保存，不需通知主管機關",
      "應一律把申報資料直接交內政部，而非當地機關",
      "只能由專業機構保管，主管機關不得複查",
      "仍應將檢查簽證結果向當地主管建築機關申報"
    ],
    "answer": 3,
    "solution": "第 77 條將受委託者資格與主管機關的申報分開：認可的專業機構或人員辦理檢查簽證，完成後仍應向當地主管建築機關申報檢查結果。自己留一份文件不能完成申報，主管機關也保有複查權。",
    "explanation": "第 77 條將受委託者資格與主管機關的申報分開：認可的專業機構或人員辦理檢查簽證，完成後仍應向當地主管建築機關申報檢查結果。自己留一份文件不能完成申報，主管機關也保有複查權。",
    "optionExplanations": [
      "條文未以合格結果為免申報的理由。",
      "中央負責認可及制度規範，申報對象是當地主管建築機關。",
      "主管建築機關得依本條派員或會同複查。",
      "正確：有檢查簽證結果後，仍須依規定向當地主管機關申報。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "medium",
    "createdAt": "2026-12-08",
    "regulation": "建築法第 77 條；民國 111 年 5 月 11 日公布版，2026-12-08 查核。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：建築法第 77 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=77",
        "version": "民國111年5月11日修正公布版；2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法條來源及版本已列示。"
  },
  {
    "id": "original-construction-049",
    "slug": "construction",
    "source": "original",
    "questionNo": 49,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構造",
    "question": "兩支結構木柱木料的樹種及斷面相同。其中一支在主要受壓段出現局部大節疤及明顯斜紋。只根據這些描述，最適當的判斷是什麼？",
    "options": [
      "同樹種同斷面，兩支柱的允許應力一定相同",
      "節疤越多越能抵抗順紋壓力",
      "應按結構木材分等判定，不能只看樹種和斷面",
      "斜紋只影響顏色，與傳力無關"
    ],
    "answer": 2,
    "solution": "樹種與斷面相同只代表名義材料種類和幾何相同。節疤會使局部纖維偏移，斜紋會影響相對於載重方向的力學表現；因此應依適用規範與分等資料檢視，不能從外觀單獨換算強度。",
    "explanation": "樹種與斷面相同只代表名義材料種類和幾何相同。節疤會使局部纖維偏移，斜紋會影響相對於載重方向的力學表現；因此應依適用規範與分等資料檢視，不能從外觀單獨換算強度。",
    "optionExplanations": [
      "未考慮節疤、纖維方向或分等。",
      "節疤會擾動纖維，不是通用補強方式。",
      "正確：應綜合分等及載重方向判定，不用名義尺寸代替。",
      "斜紋會改變纖維相對載重的角度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "內政部國土署：木構造建築物設計及施工技術規範",
        "url": "https://www.nlma.gov.tw/ch/legislation/law%26regusw/960"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-050",
    "slug": "construction",
    "source": "original",
    "questionNo": 50,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "基礎工程",
    "question": "地下連續壁水下澆置時，廠拌混凝土性質及槽底清理均符合題設。作業中發現特密管出料口曾短暫提離已澆混凝土面、進入穩定液。最應懷疑哪一種品質風險？",
    "options": [
      "穩定液或浮泥夾入新澆混凝土，形成弱層或不連續",
      "鋼筋保護層必然增加一倍",
      "已澆面會自動被管口抽平，不需記錄",
      "槽溝側壁垂直度已達到零偏差"
    ],
    "answer": 0,
    "solution": "特密管下端持續埋在新拌混凝土內，才能讓後續混凝土從內部置換並推升既有混凝土。提離後再出料時，穩定液或浮泥可能被捲入形成夾層；此資訊應納入品質檢查，並不代表已證實整片破壞。",
    "explanation": "特密管下端持續埋在新拌混凝土內，才能讓後續混凝土從內部置換並推升既有混凝土。提離後再出料時，穩定液或浮泥可能被捲入形成夾層；此資訊應納入品質檢查，並不代表已證實整片破壞。",
    "optionExplanations": [
      "正確：管端脫離提高污染及澆置不連續的風險。",
      "保護層由鋼筋位置與構造幾何控制，不由這個事件直接決定。",
      "流動不能保證消除污染，事件不能省略記錄。",
      "管端事件不能證明垂直精度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "臺北市工程施工規範：地下連續壁",
        "url": "https://www.laws.taipei.gov.tw/Law/File/0000365593#page=78"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-051",
    "slug": "construction",
    "source": "original",
    "questionNo": 51,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "室內工程",
    "question": "依建築設計施工編第 46 條之 4 第 3 款，只檢查一面輕型骨架分戶牆的填充層。若厚度 75 mm、材料密度 64 kg/m³ 且均勻填滿，則每平方公尺的填充材料質量為多少？",
    "options": [
      "0.48 kg",
      "4.8 kg",
      "48 kg",
      "64 kg"
    ],
    "answer": 1,
    "solution": "每平方公尺取 1 m²，厚度 75 mm 換成 0.075 m，體積是 0.075 m³。用 64 kg/m³ 乘體積得到 4.8 kg。計算值只代表填充層自重用的面質量，不是該條要求的板材總面密度，也不能單獨用來證明整牆合規。",
    "explanation": "每平方公尺取 1 m²，厚度 75 mm 換成 0.075 m，體積是 0.075 m³。用 64 kg/m³ 乘體積得到 4.8 kg。計算值只代表填充層自重用的面質量，不是該條要求的板材總面密度，也不能單獨用來證明整牆合規。",
    "optionExplanations": [
      "厚度換算少了一位。",
      "正確：正確將毫米換成公尺再乘密度。",
      "把 75 mm 當成 0.75 m。",
      "64 的單位是 kg/m³，不是每平方公尺質量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "內政部國土署：建築設計施工編第 46 條之 4",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/6175"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "layer_mass_per_square_meter",
      "thicknessMm": 75,
      "density": 64
    },
    "choiceValues": [
      0.48,
      4.8,
      48,
      64
    ]
  },
  {
    "id": "original-construction-052",
    "slug": "construction",
    "source": "original",
    "questionNo": 52,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "室內工程",
    "question": "一面認可具一小時防火時效的乾式牆，施工時想改成不同品牌、同厚度且同為耐燃一級的板材。須先確認什麼？",
    "options": [
      "只有兩者的表面顏色是否相同",
      "是否僅將原來認可編號貼到新材料上",
      "只要耐燃一級就能從 60 分鐘改標為 90 分鐘",
      "變更後整體牆組合是否仍在有效認可、試驗或准許替代的範圍內"
    ],
    "answer": 3,
    "solution": "整牆防火性能取決於所認可的完整組合，而不只是板材厚度與耐燃等級。換板後還需核對材料、骨架、固定、接縫及系統認可的適用範圍；若不在範圍內，不能直接沿用原有時效聲明。",
    "explanation": "整牆防火性能取決於所認可的完整組合，而不只是板材厚度與耐燃等級。換板後還需核對材料、骨架、固定、接縫及系統認可的適用範圍；若不在範圍內，不能直接沿用原有時效聲明。",
    "optionExplanations": [
      "表面顏色不能證明組合防火性能。",
      "沿用編號不能替代確認產品與組合在認可範圍。",
      "材料耐燃等級不能換算成組件時效。",
      "正確：應逐項確認變更是否仍適用完整構造的認可或替代條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "內政部國土署：建築設計施工編第 86、88 條與附表",
        "url": "https://www.nlma.gov.tw/ch/legislation/law%26regusw/6175"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-069",
    "slug": "environment",
    "source": "original",
    "questionNo": 69,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築聲學",
    "question": "某座位量到兩條由同一舞台音源出發的聲音路徑：直達 12.00 m，經一次反射的總路徑 28.15 m。若聲速取 340 m/s，反射聲比直達聲晚到約多少毫秒？",
    "options": [
      "35.3 ms",
      "47.5 ms",
      "82.8 ms",
      "118.1 ms"
    ],
    "answer": 1,
    "solution": "兩條路徑共用直達聲的到達時間作比較基準。先求路程差 28.15−12.00＝16.15 m，除以 340 m/s 為 0.0475 s，再乘 1,000 換成 47.5 ms。能否聽成獨立回音還取決於反射相對強度與聲音內容。",
    "explanation": "兩條路徑共用直達聲的到達時間作比較基準。先求路程差 28.15−12.00＝16.15 m，除以 340 m/s 為 0.0475 s，再乘 1,000 換成 47.5 ms。能否聽成獨立回音還取決於反射相對強度與聲音內容。",
    "optionExplanations": [
      "這是直達路徑自己所需的時間。",
      "正確：路程差除以聲速再轉成毫秒，得到晚到時間。",
      "這是從發聲到反射聲抵達的總時間。",
      "把兩條路徑的到達時間相加，而不是取差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Hidaka 與 Beranek：歌劇廳測量、早期反射與初始延遲",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10641646/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "reflected_sound_delay_ms",
      "directM": 12,
      "reflectionM": 28.15,
      "soundSpeed": 340
    },
    "choiceValues": [
      35.3,
      47.5,
      82.8,
      118.1
    ]
  },
  {
    "id": "original-environment-070",
    "slug": "environment",
    "source": "original",
    "questionNo": 70,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調",
    "question": "冰水主機只運轉兩段：第一段產生 16 kWh 冷量並用電 4 kWh，第二段產生 12 kWh 冷量並用電 2 kWh。若整段的有效 COP 定義為合計冷量除以合計用電，最接近哪一個值？",
    "options": [
      "4.00",
      "5.00",
      "6.00",
      "4.67"
    ],
    "answer": 3,
    "solution": "先把相同邊界的供冷量和用電量分別加總，得到 28 kWh 與 6 kWh。整段有效 COP＝28÷6≈4.67。時段各自的 COP 是 4 與 6，整體值按耗電量加權，不是求兩段的算術平均。",
    "explanation": "先把相同邊界的供冷量和用電量分別加總，得到 28 kWh 與 6 kWh。整段有效 COP＝28÷6≈4.67。時段各自的 COP 是 4 與 6，整體值按耗電量加權，不是求兩段的算術平均。",
    "optionExplanations": [
      "這只取第一時段的 COP。",
      "4 與 6 的算術平均漏掉兩時段耗電量不同。",
      "這只取第二時段的 COP。",
      "正確：整段冷量與用電各自加總，再相除。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Lawrence Berkeley National Laboratory：冰水系統效能與 COP",
        "url": "https://datacenters.lbl.gov/sites/default/files/EDR_DesignGuidelines_CoolToolsChilledWater.pdf#page=40"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。",
    "calculation": {
      "kind": "total_cooling_cop",
      "output": [
        16,
        12
      ],
      "input": [
        4,
        2
      ]
    },
    "choiceValues": [
      4,
      5,
      6,
      4.67
    ]
  },
  {
    "id": "original-environment-071",
    "slug": "environment",
    "source": "original",
    "questionNo": 71,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明",
    "question": "一間教室白天只有靠窗兩列座位能獲得足夠日光，室內深處仍偏暗。若不改變窗與室內裝修，哪種電照明控制最能兼顧工作面照度與省電？",
    "options": [
      "並列燈具沿窗深度分區，靠窗區按當地日光調光，深處獨立補光",
      "把靠窗測得的照度作為全室同時關燈的唯一條件",
      "所有燈都固定在最高輸出，等下課再關掉",
      "只把燈色改成更暖，維持所有輸出與控制不變"
    ],
    "answer": 0,
    "solution": "靠窗與深處的日光量不一樣。讓各區按本區工作面得到的光調節，靠窗可降功率，深處仍能補足不足；調光感測器還要依代表性的工作面條件校準，而不是用靠窗的亮度代替全室。",
    "explanation": "靠窗與深處的日光量不一樣。讓各區按本區工作面得到的光調節，靠窗可降功率，深處仍能補足不足；調光感測器還要依代表性的工作面條件校準，而不是用靠窗的亮度代替全室。",
    "optionExplanations": [
      "正確：透過分區按需求補光，避免深處不足或靠窗重複照明。",
      "同時關燈可能讓深處照度低於工作需要。",
      "沒有利用日光抵銷電照明。",
      "色溫變化本身不能保證電功率下降或均齊度達標。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "內政部建研所：教室照度、燈具配置與照明品質調查",
        "url": "https://www.abri.gov.tw/News_Content_Table.aspx?n=807&s=38953"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-072",
    "slug": "environment",
    "source": "original",
    "questionNo": 72,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "人體熱舒適",
    "question": "冬季靠窗座位與室內座位測得相同的空氣溫度、濕度及風速；靠窗者面向很冷的大玻璃，兩人衣著及活動大致相同。若要說明靠窗者覺得更冷，下列何者最合理？",
    "options": [
      "玻璃使著衣量的 clo 數值自行增加",
      "氣溫相同就表示人體感受的熱環境相同",
      "冷玻璃可降低靠窗者的平均輻射溫度，增加其淨輻射散熱",
      "應只以黑球溫度計直接量出人的代謝率"
    ],
    "answer": 2,
    "solution": "人體會和周圍表面交換長波輻射。大面積冷玻璃可能讓靠窗者承受的平均輻射溫度較低，因而淨輻射散熱較大；只比空氣溫度會漏掉這條傳熱途徑，也不能把這種差異解釋成他的衣著或代謝率改變。",
    "explanation": "人體會和周圍表面交換長波輻射。大面積冷玻璃可能讓靠窗者承受的平均輻射溫度較低，因而淨輻射散熱較大；只比空氣溫度會漏掉這條傳熱途徑，也不能把這種差異解釋成他的衣著或代謝率改變。",
    "optionExplanations": [
      "衣著及其熱阻由衣物決定，不因玻璃變冷而自動提高。",
      "空氣溫度相同，平均輻射溫度仍可能不同。",
      "正確：靠近大面積冷玻璃可因輻射散熱增強而較冷。",
      "黑球測溫和輻射環境有關，不能直接測人體代謝率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook 2021：熱舒適與標準有效溫度 SET*",
        "url": "https://handbook.ashrae.org/handbooks/F21/IP/f21_ch09/f21_ch09_ip.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-069",
    "slug": "structure",
    "source": "original",
    "questionNo": 69,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁與支承反力",
    "question": "平面內的一剛體用三根只能沿自身軸線傳力的理想連桿支承。三條桿軸延長後均交於 O，另有一組外力對 O 的合矩不為零。忽略摩擦及任何未畫出的支承，何者正確？",
    "options": [
      "反力未知數與平衡式同為三個，因此必能平衡",
      "這些連桿反力無法平衡該組外力",
      "只要三條桿軸不互相平行，就必能平衡",
      "必可由某根連桿另外提供力偶平衡"
    ],
    "answer": 1,
    "solution": "以 O 為取矩中心，三個連桿反力的作用線都通過 O，對 O 的力臂均為零；沒有反力矩可抵銷非零外力矩。因此反力個數等於平衡式數量仍不夠，還需確認各項拘束能獨立限制剛體運動。",
    "explanation": "以 O 為取矩中心，三個連桿反力的作用線都通過 O，對 O 的力臂均為零；沒有反力矩可抵銷非零外力矩。因此反力個數等於平衡式數量仍不夠，還需確認各項拘束能獨立限制剛體運動。",
    "optionExplanations": [
      "未知數個數只是一道初步檢查，無法排除幾何拘束相依。",
      "正確：三個反力都不能對 O 產生力矩，故力矩平衡無解。",
      "三條不平行的反力也可能共點，仍不能平衡繞該點的外力矩。",
      "理想二力連桿只傳軸力，不另外傳遞力偶。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-070",
    "slug": "structure",
    "source": "original",
    "questionNo": 70,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁與支承反力",
    "question": "一根梁由左側 A 鉸支與中間 B 滾支支承，梁向 B 右側外伸。只有外伸端一個向下載重，忽略自重；A 可傳垂直拉力，B 只受壓。靜力平衡時，哪項正確？",
    "options": [
      "A 向上，B 向下",
      "兩端支承都向上",
      "A 向下，B 向上",
      "A 沒有反力，B 向上抵銷全部載重"
    ],
    "answer": 2,
    "solution": "以 B 取矩，外伸端的向下載重使梁有順時針轉動趨勢。A 位於 B 左側，必須提供向下反力，才能產生逆時針力矩；垂直力平衡則要求 B 向上且大於外載重。若現實中的 A 支承無法拉住梁，便不能沿用此平衡模型。",
    "explanation": "以 B 取矩，外伸端的向下載重使梁有順時針轉動趨勢。A 位於 B 左側，必須提供向下反力，才能產生逆時針力矩；垂直力平衡則要求 B 向上且大於外載重。若現實中的 A 支承無法拉住梁，便不能沿用此平衡模型。",
    "optionExplanations": [
      "A 向上時與外載重對 B 產生同向力矩。",
      "A 在 B 左側且向上，無法抵銷右側向下載重對 B 的力矩。",
      "正確：這兩個反力方向可同時滿足垂直力及力矩平衡。",
      "B 反力對 B 的力矩為零，仍欠一個反向力矩。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-071",
    "slug": "structure",
    "source": "original",
    "questionNo": 71,
    "year": 0,
    "subject": "建築結構",
    "chapter": "剪力與彎矩",
    "question": "某靜定梁的全段三角形分布載重已知。把它替換為大小及作用位置均正確的等效集中力，僅就這個替換而言，哪項正確？",
    "options": [
      "可用於求整梁支承反力，但不能照此直接繪出原受載區的內力圖",
      "可求支承反力，且原受載區每一點的剪力與彎矩皆不變",
      "等效集中力只適用於求原受載區的剪力圖，不能求支承反力",
      "即使只對整梁取矩，等效集中力也必須作用在載重區段的幾何中點"
    ],
    "answer": 0,
    "solution": "等效集中力保留整段載重的合力及對任一點的合矩，適用於整梁自由體。但在載重區內切一個截面時，自由體只包含部分分布載重；各切口的局部合力和作用位置各自改變，不能直接用整段等效集中力取代。",
    "explanation": "等效集中力保留整段載重的合力及對任一點的合矩，適用於整梁自由體。但在載重區內切一個截面時，自由體只包含部分分布載重；各切口的局部合力和作用位置各自改變，不能直接用整段等效集中力取代。",
    "optionExplanations": [
      "正確：整梁平衡等效，但受載區內的各截面不等效。",
      "分布載重造成連續變化，集中力的剪力圖則有跳躍。",
      "集中的等效結果恰可用於整梁支承反力；區內截面需另算。",
      "三角形載重的重心通常不在區段中點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-072",
    "slug": "structure",
    "source": "original",
    "questionNo": 72,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "一根直梁以小變形線彈性理論分析，彎曲勁度 EI 在全跨為有限正值。某連續區間的彎矩由正穿過零變為負，沒有塑性鉸。零彎矩點的敘述何者正確？",
    "options": [
      "該點撓度一定是零",
      "該點切線一定水平",
      "該點一定是最大撓度處",
      "該點曲率為零且兩側曲率異號"
    ],
    "answer": 3,
    "solution": "在線彈性梁模型中，曲率與彎矩同號或整體差一個符號，視所採的正負號慣例而定；EI 始終為正，因此彎矩穿零變號時曲率也穿零變號。曲率是撓曲線的二階導數，與撓度、斜率是否為零是不同問題。",
    "explanation": "在線彈性梁模型中，曲率與彎矩同號或整體差一個符號，視所採的正負號慣例而定；EI 始終為正，因此彎矩穿零變號時曲率也穿零變號。曲率是撓曲線的二階導數，與撓度、斜率是否為零是不同問題。",
    "optionExplanations": [
      "撓度是累積的位移，局部零曲率不保證位移為零。",
      "切線水平要求一階斜率為零，不是曲率為零。",
      "最大撓度位置應檢查斜率與邊界，無法由局部彎矩單獨判斷。",
      "正確：由曲率與 M/EI 的關係可判斷，此點為反曲點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-073",
    "slug": "structure",
    "source": "original",
    "questionNo": 73,
    "year": 0,
    "subject": "建築結構",
    "chapter": "桁架與內力",
    "question": "理想正方形面板的四角皆為鉸接，僅有四條邊桿，底部兩個節點位置固定。各桿忽略彎曲剛度但可受拉壓，並忽略任何預力。若上方節點受水平側推，何者可直接抑制面板變為斜四邊形的機構？",
    "options": [
      "只把上方水平桿的截面增大",
      "在相對角之間加入一根能承受拉壓的斜桿，使面板三角化",
      "保持原外框，只把兩條側桿的材料強度提高",
      "只把正方形改成較寬的矩形，仍只用四條邊桿"
    ],
    "answer": 1,
    "solution": "由四根二力桿和四個鉸組成的四邊形，即使各邊長度保持，仍可藉由角度改變而側移。加入受拉壓斜桿後把面板分成三角形；在桿長不變的理想幾何下，原先的側移自由度被限制。",
    "explanation": "由四根二力桿和四個鉸組成的四邊形，即使各邊長度保持，仍可藉由角度改變而側移。加入受拉壓斜桿後把面板分成三角形；在桿長不變的理想幾何下，原先的側移自由度被限制。",
    "optionExplanations": [
      "機構可在上桿長度近似不變時發生，所以只加大上桿截面不能從幾何上消除。",
      "正確：固定斜對角的長度會限制四邊形自由改變角度。",
      "原模型沒有側桿抗彎作用，材料變強不會自動增加新拘束。",
      "矩形若無斜撐，仍可改變內角而發生同類機構。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-074",
    "slug": "structure",
    "source": "original",
    "questionNo": 74,
    "year": 0,
    "subject": "建築結構",
    "chapter": "位移與相容",
    "question": "兩根梁都採相同的鉸支加滾支與相同跨距，承受相同方向、大小及位置的集中力。乙梁全跨彎曲勁度 EI 比甲梁高；忽略自重差異與二階效應。哪一項應在兩梁完全相同？",
    "options": [
      "載重點的垂直撓度",
      "同一非零彎矩截面的曲率大小",
      "兩支承的垂直反力",
      "兩支承處的轉角"
    ],
    "answer": 2,
    "solution": "這是理想的靜定問題，用整梁垂直力及力矩平衡就能決定反力，不必知道截面彎曲勁度。荷載與幾何相同，反力及彎矩分布相同；但曲率與撓度須用 EI 計算，故不能說變形相同。",
    "explanation": "這是理想的靜定問題，用整梁垂直力及力矩平衡就能決定反力，不必知道截面彎曲勁度。荷載與幾何相同，反力及彎矩分布相同；但曲率與撓度須用 EI 計算，故不能說變形相同。",
    "optionExplanations": [
      "同樣彎矩下，較大 EI 一般使彎曲撓度較小。",
      "局部曲率的大小與同一截面的 EI 成反比。",
      "正確：理想靜定支承反力由外力平衡決定。",
      "兩支承可轉動，其轉角仍與撓曲線和剛度有關。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-075",
    "slug": "structure",
    "source": "original",
    "questionNo": 75,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料與變形",
    "question": "同一均質、等截面直梁受純彎曲且無軸力。平截面假設適用，材料在線彈性範圍。若截面上某點到中性軸的距離較小，哪項最符合沿梁方向的應變分布？",
    "options": [
      "在中性軸上縱向應變最大，因為剪應力也在該處最大",
      "截面各點縱向應變相同，僅有應力不同",
      "離中性軸越遠，縱向應變絕對值越小",
      "中性軸縱向應變為零，絕對值隨距離線性增加"
    ],
    "answer": 3,
    "solution": "平截面假設使截面變形後仍保持平面，於無軸力的純彎曲下，縱向應變由中性軸的零值向兩側線性增減。兩側分別受拉與受壓，距軸越遠，縱向應變的絕對值越大；這不應與剪應力分布混用。",
    "explanation": "平截面假設使截面變形後仍保持平面，於無軸力的純彎曲下，縱向應變由中性軸的零值向兩側線性增減。兩側分別受拉與受壓，距軸越遠，縱向應變的絕對值越大；這不應與剪應力分布混用。",
    "optionExplanations": [
      "純彎曲題目並不以矩形截面的剪應力公式判斷縱向應變。",
      "各點與中性軸的距離不同，應變一般不同。",
      "由線性彎曲應變關係得知，絕對值隨距離增加。",
      "正確：這是平截面且無軸力的純彎曲應變分布。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-076",
    "slug": "structure",
    "source": "original",
    "questionNo": 76,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構系統",
    "question": "一單層結構的樓板在平面內視為完全剛性，且只發生沿同一方向的平移，沒有扭轉。兩條平行抗側線連至基礎，均在線彈性範圍。哪一項可用來比較兩抗側線的受力？",
    "options": [
      "兩條線的頂部位移相同，側力依各自側向勁度成比例分配",
      "兩條線的側力必平均分配，與勁度無關",
      "較軟的抗側線因能變形較多，必分配較大側力",
      "若兩條線材料相同，側向勁度就必相同"
    ],
    "answer": 0,
    "solution": "剛性樓板且無扭轉時，兩條抗側線的頂端沿載重方向位移相同。以線彈性關係 F＝kδ，承受較大側力的是較硬的抗側線；實際若有偏心而扭轉、或樓板並非剛性，便不能按此簡化比例直接分配。",
    "explanation": "剛性樓板且無扭轉時，兩條抗側線的頂端沿載重方向位移相同。以線彈性關係 F＝kδ，承受較大側力的是較硬的抗側線；實際若有偏心而扭轉、或樓板並非剛性，便不能按此簡化比例直接分配。",
    "optionExplanations": [
      "正確：共同位移是此題的相容條件，代入線彈性關係便得受力比例。",
      "只有兩抗側線勁度相等時才平均。",
      "題設位移相同；在相同位移下較軟者出力較小。",
      "抗側勁度也受構件截面、尺寸、邊界和系統配置影響。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare：Solid Mechanics 授課講義",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/pages/lecture-notes/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-053",
    "slug": "construction",
    "source": "original",
    "questionNo": 53,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "土方與地工",
    "question": "某排水盲溝中的碎石與周圍細粒土直接接觸。降雨後，水仍能進入溝體，但下游排水逐漸混濁且排水能力降低；檢視發現碎石孔隙被細土填入。若核准設計以透水土工織物作濾材，哪項最符合其主要機制？",
    "options": [
      "其濾孔應適當留住周圍土粒，同時讓水排入碎石",
      "織物完全不透水才可避免碎石阻塞",
      "以選到最大孔洞的織物為優先，才能同時阻土及排水",
      "織物不需連續，只要排水管管徑足夠即可"
    ],
    "answer": 0,
    "solution": "土工濾材的作用不是截斷水路，而是讓水通過並限制土粒遷移，避免排水料的孔隙逐漸被塞住。孔徑、透水性能及抗阻塞性必須按鄰接土與使用條件核對；不透水與過大開口皆不是本題的正解。",
    "explanation": "土工濾材的作用不是截斷水路，而是讓水通過並限制土粒遷移，避免排水料的孔隙逐漸被塞住。孔徑、透水性能及抗阻塞性必須按鄰接土與使用條件核對；不透水與過大開口皆不是本題的正解。",
    "optionExplanations": [
      "正確：兼顧保土與透水，符合細土遷移造成阻塞的題設。",
      "完全阻水會阻斷盲溝所需的進水路徑。",
      "孔洞過大可能放任細土穿越，不能單看初始流量。",
      "管徑增加不會限制細土遷移；織物間的破口亦可能形成旁通。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國聯邦公路總署：土工材料與排水濾層",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/05037/07d.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-054",
    "slug": "construction",
    "source": "original",
    "questionNo": 54,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "土方與地工",
    "question": "工區從可壓縮飽和土層抽水，鄰近既有地基下方的孔隙水壓持續下降；先假設土層承受的總垂直應力近似不變，且不討論沖蝕。為何仍需關注既有地基沉陷？",
    "options": [
      "孔隙水壓下降必使土骨架承受的有效應力降低",
      "既有建物未額外加重，孔隙水壓改變不會影響沉陷",
      "有效應力只由土粒重量決定，與孔隙水壓無關",
      "孔隙水壓下降使土骨架承受較高有效應力，可壓縮土層可能壓密"
    ],
    "answer": 3,
    "solution": "飽和土的有效應力可表示為總應力減去孔隙水壓。按照題設總應力近似不變而孔壓下降，土骨架有效應力因而提高；若為可壓縮土，可能隨時間出現壓密沉陷。實際大小與抽水影響範圍及地層條件有關。",
    "explanation": "飽和土的有效應力可表示為總應力減去孔隙水壓。按照題設總應力近似不變而孔壓下降，土骨架有效應力因而提高；若為可壓縮土，可能隨時間出現壓密沉陷。實際大小與抽水影響範圍及地層條件有關。",
    "optionExplanations": [
      "此題孔壓下降且總應力固定，兩者相減反而使有效應力上升。",
      "荷重不變不表示土骨架分攤的應力不變。",
      "飽和土的有效應力同時取決於總應力和孔隙水壓。",
      "正確：這是降水可能影響鄰近地基的有效應力機制。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國聯邦公路總署：淺基礎工程指引之土壤沉陷",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/010943.pdf#page=144"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-055",
    "slug": "construction",
    "source": "original",
    "questionNo": 55,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土與施工查驗",
    "question": "既有樓板圖說不完整。此次調查只需在尚未開孔前標示疑似鋼筋位置，並記錄估計深度供後續核對；不要求判定鋼筋材質或混凝土強度。下列哪種手段及判讀相符？",
    "options": [
      "用壓力試驗機在樓板表面直接讀出鋼筋位置",
      "可用透地雷達辨識反射，再依現場校核估算位置與深度，不把結果視為完整放行",
      "一律由板面裂縫位置推定每根鋼筋的深度",
      "以表面溫度計直接判定每根鋼筋的鋼種與保護層厚度"
    ],
    "answer": 1,
    "solution": "透地雷達透過電磁波衝擊異質介面所產生的反射，可協助調查混凝土內鋼筋的位置及估算深度；深度估算受材料電磁波速、含水狀況及其他埋設物影響，須按現場校核，不能直接代替開孔審核。",
    "explanation": "透地雷達透過電磁波衝擊異質介面所產生的反射，可協助調查混凝土內鋼筋的位置及估算深度；深度估算受材料電磁波速、含水狀況及其他埋設物影響，須按現場校核，不能直接代替開孔審核。",
    "optionExplanations": [
      "壓力試驗機的負荷讀值並非板內埋設物定位工具。",
      "正確：這是透地雷達與校核適用的調查範圍，也保留後續驗證。",
      "裂縫成因很多，無法從表面裂紋反推全部鋼筋深度。",
      "表面溫度不是判定鋼種或完整埋深資料的直接證據。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國聯邦公路總署：用透地雷達定位鋼筋",
        "url": "https://infotechnology.fhwa.dot.gov/ground-penetrating-radar-locating-reinforcement/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-056",
    "slug": "construction",
    "source": "original",
    "questionNo": 56,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土與施工查驗",
    "question": "巡檢一處既有混凝土板，部分區域表面完整但敲擊時呈與周邊不同的空鼓聲。假設已排除表面飾材本身空鼓，這次敲擊結果最適合拿來做什麼？",
    "options": [
      "直接換算空鼓區混凝土的抗壓強度",
      "完全證明板底鋼筋已發生嚴重鏽蝕",
      "初步圈定疑似剝離區，供後續檢查核對",
      "證明空鼓區一定沒有任何分層"
    ],
    "answer": 2,
    "solution": "表面下若有分層剝離，受敲擊的局部反應與健全、連續的混凝土不同，可能呈較沉或空鼓的音色。可依現場對照將疑似區域圈定，仍須用合適的調查確認異常深度、原因和程度，不能由聲音判定強度。",
    "explanation": "表面下若有分層剝離，受敲擊的局部反應與健全、連續的混凝土不同，可能呈較沉或空鼓的音色。可依現場對照將疑似區域圈定，仍須用合適的調查確認異常深度、原因和程度，不能由聲音判定強度。",
    "optionExplanations": [
      "敲擊聲響不是可直接換算抗壓強度的量測。",
      "空鼓可能由不同機制形成，單靠聲響不能確定鏽蝕或嚴重程度。",
      "正確：聲響差異可用於篩查疑似區，而不是直接作最終診斷。",
      "空鼓聲恰是需要進一步調查分層的跡象之一。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國聯邦公路總署：敲擊與拖鏈檢測剝離",
        "url": "https://infotechnology.fhwa.dot.gov/chain-drag-and-hammer-sounding/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-057",
    "slug": "construction",
    "source": "original",
    "questionNo": 57,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "屋頂與構造",
    "question": "某「保護式膜屋頂」以保溫層遮護防水膜，且保溫材料已按可能接觸水的使用條件選定。哪一項最符合此系統的層次關係？",
    "options": [
      "防水膜通常在保溫層下方，保溫層外側仍須配合相應的保護與排水構造",
      "防水膜必置於全部保溫材料之上，在屋面最外側直接曝露",
      "保溫材料施工後可取消全部防水膜",
      "有保溫層即可取消屋面排水出口"
    ],
    "answer": 0,
    "solution": "保護式膜屋頂將防水膜設於相容的保溫及保護構造之下，減少膜層直接受到曝曬與部分外在作用。上方的保溫、保護及排水仍須按核准做法配合；覆蓋膜面不會讓防水、收頭或落水路徑變得不重要。",
    "explanation": "保護式膜屋頂將防水膜設於相容的保溫及保護構造之下，減少膜層直接受到曝曬與部分外在作用。上方的保溫、保護及排水仍須按核准做法配合；覆蓋膜面不會讓防水、收頭或落水路徑變得不重要。",
    "optionExplanations": [
      "正確：此層次與保護式膜屋頂的防水膜相對位置相符。",
      "這會使防水膜直接曝露，不符合題設的保護層次。",
      "保溫不自動取得防水膜及節點的功能。",
      "蓄水與排水仍須核對，保溫層不會將水帶離屋面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：保護式膜屋頂構造（美國 UFGS 07 55 00，原理參考）",
        "url": "https://legacy.wbdg.org/FFC/DOD/UFGS/UFGS%2007%2055%2000.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-058",
    "slug": "construction",
    "source": "original",
    "questionNo": 58,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "屋頂與構造",
    "question": "設有植栽介質、濾層及排水層的綠屋頂，暴雨後發現介質顆粒大量進入排水層，但防水膜尚未漏水。若要辨識哪一層的功能可能未達要求，優先核對什麼？",
    "options": [
      "屋頂裝修面的顏色是否均勻",
      "只核對樓板的隔音表現",
      "介質與排水層之間的濾層是否完整，能否保留介質而讓水通過",
      "只核對室內天花板骨架，與上部構造無須比對"
    ],
    "answer": 2,
    "solution": "綠屋頂的濾層將植栽介質和排水空間分隔。若濾層缺損或搭接失效，介質可能隨水進入排水空間並形成阻塞；當題設未顯示防水層破損時，應分辨排水功能異常和防水失效並非同一件事。",
    "explanation": "綠屋頂的濾層將植栽介質和排水空間分隔。若濾層缺損或搭接失效，介質可能隨水進入排水空間並形成阻塞；當題設未顯示防水層破損時，應分辨排水功能異常和防水失效並非同一件事。",
    "optionExplanations": [
      "顏色不能說明介質顆粒的移動路徑。",
      "隔音表現與介質是否進入排水層沒有直接關聯。",
      "正確：優先查兩層之間的屏障是否保土、透水且連續。",
      "室內天花檢視不能直接判斷濾層的完整與否。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：薄層型綠屋頂構造",
        "url": "https://stg.wbdg.org/resources/extensive-vegetative-roofs"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-059",
    "slug": "construction",
    "source": "original",
    "questionNo": 59,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "工程交付前需定位防水膜中的穿孔；尚未安裝保護層。準備採低電壓濕式電子漏點檢測，題設已確認膜材不導電、膜下有合適且連續的導電層。哪項說明與檢測原理相符？",
    "options": [
      "只看膜表面哪裡比較乾，無須建立電性路徑",
      "利用缺陷讓電流可由帶電濕膜面通到膜下導電層，依電訊號追查漏點",
      "只用室內空調的濕度變化即可定位膜上穿孔",
      "完整不導電膜的阻隔效果不影響此檢測，因此所有膜材可直接用同一做法"
    ],
    "answer": 1,
    "solution": "在此方法和題設條件下，完整的非導電膜把膜面與膜下導電層隔開；若破損可使兩側經水建立導電路徑，就能用訊號定位。膜材電性、膜下導電條件和檢測邊界是否符合，均影響辨識結果。",
    "explanation": "在此方法和題設條件下，完整的非導電膜把膜面與膜下導電層隔開；若破損可使兩側經水建立導電路徑，就能用訊號定位。膜材電性、膜下導電條件和檢測邊界是否符合，均影響辨識結果。",
    "optionExplanations": [
      "乾濕目視不是低電壓濕式漏點檢測的測量機制。",
      "正確：有局部導通時可追查電流路徑，前提是其餘構造符合題設。",
      "室內濕度不提供穿孔的確切座標。",
      "是否具理想絕緣界面正是本法的前提，不能對所有膜材直接通用。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：屋頂及防水膜完整性測試",
        "url": "https://stg.wbdg.org/resources/integrity-testing-roofing-and-waterproofing-membranes"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-060",
    "slug": "construction",
    "source": "original",
    "questionNo": 60,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "窗牆與氣密",
    "question": "同一外牆細部要分別控制水蒸氣擴散與空氣漏流。比較兩張構造圖時，甲描繪了一片低透濕材料，但在接縫和穿管周圍未給出密封；乙的氣密層連續，但未提供其透濕性能資料。何者是合理判斷？",
    "options": [
      "甲既有低透濕材料，所有接縫就一定氣密",
      "乙具連續氣密層，透濕率必為零",
      "水蒸氣擴散與空氣漏流是完全相同機制，不必分別查核",
      "須分別檢查材料的透濕性能與整個構造的氣密連續性"
    ],
    "answer": 3,
    "solution": "水蒸氣可以經材料擴散，也可隨漏氣穿過縫隙。材料本體低透濕不代表施工縫氣密；連續氣密層也不必然同時是低透濕層。是否需要一層兼任兩種功能，仍需按設計目標、材料及環境條件核對。",
    "explanation": "水蒸氣可以經材料擴散，也可隨漏氣穿過縫隙。材料本體低透濕不代表施工縫氣密；連續氣密層也不必然同時是低透濕層。是否需要一層兼任兩種功能，仍需按設計目標、材料及環境條件核對。",
    "optionExplanations": [
      "材料本體的透濕特性不證明接縫及穿透界面密閉。",
      "氣密及透濕性是不同性能；部分氣密層仍可透濕。",
      "兩者的傳輸方式及控制細部不同。",
      "正確：同時查材料性能與接縫、穿透連續性，才可區分這兩項功能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG：建築氣密層系統",
        "url": "https://legacy.wbdg.org/resources/air-barrier-systems-buildings"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-073",
    "slug": "environment",
    "source": "original",
    "questionNo": 73,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "一台空調箱有外氣冷房功能。題設的控制策略只有在外氣焓低於回風焓、室內需要冷房且其他條件允許時，才可把外氣開到超過最低通風量。現在外氣乾球溫度較低，但外氣焓較高。依這套策略應如何處理？",
    "options": [
      "開大外氣，因乾球較低已足以判定符合條件",
      "停止全部外氣，直到外氣焓下降",
      "不因乾球較低而開大外氣，維持所需最低通風量",
      "開大外氣，並以加熱盤管提高送風溫度來補償"
    ],
    "answer": 2,
    "solution": "這套控制比較的是焓，不是只比較乾球溫度。外氣雖然較涼，但若更潮濕，焓可能較高；依題設門檻不應增加外氣作免費冷房。最低通風量屬於另一項要求，不能因不使用外氣冷房就停止供應。",
    "explanation": "這套控制比較的是焓，不是只比較乾球溫度。外氣雖然較涼，但若更潮濕，焓可能較高；依題設門檻不應增加外氣作免費冷房。最低通風量屬於另一項要求，不能因不使用外氣冷房就停止供應。",
    "optionExplanations": [
      "忽略題設總焓門檻，較涼的外氣也可能挾帶較多水分。",
      "冷房節能判斷不會取消例行最低通風。",
      "正確：符合焓比較，以及最低通風仍維持的兩項要求。",
      "不符題設外氣冷房條件，加熱也不是該門檻的替代。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 Better Buildings：空調外氣焓值控制案例",
        "url": "https://betterbuildingssolutioncenter.energy.gov/showcase-projects/general-electric-hvac-enthalpy-controls-upgrade"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-074",
    "slug": "environment",
    "source": "original",
    "questionNo": 74,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "變風量空調系統在連續輕載時，區域溫度及實測送風量皆符合設定，所有末端風門都遠未全開。假設感測器與風門正常，所需通風亦已驗證。為減少多餘的風壓，哪項調整較合理？",
    "options": [
      "在各末端仍能達到所需風量的前提下，逐步調低風管靜壓設定值",
      "提高風管靜壓設定，使所有末端風門繼續關小",
      "把目前最接近全開的風門固定關閉，再維持原靜壓",
      "把末端風量讀值停用，並直接將風機永久設到最低速度"
    ],
    "answer": 0,
    "solution": "末端風門大多只需少量開度就能維持所需送風量，代表送風壓力有下調空間。逐步降低靜壓設定並觀察需求最高的區域是否仍有足夠風量，可降低不必要的節流及風機負擔。若末端開始無法達量，就不能繼續降壓。",
    "explanation": "末端風門大多只需少量開度就能維持所需送風量，代表送風壓力有下調空間。逐步降低靜壓設定並觀察需求最高的區域是否仍有足夠風量，可降低不必要的節流及風機負擔。若末端開始無法達量，就不能繼續降壓。",
    "optionExplanations": [
      "正確：在保留風量要求下減少節流損失，且末端達量狀態提供調整回饋。",
      "增加靜壓會加重末端節流，方向與題意相反。",
      "固定關閉原本需求最高的區域風門，會破壞其供風控制。",
      "放棄流量回饋不利於判斷各區是否仍滿足需求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國太平洋西北國家實驗室：變風量系統與空調箱調校",
        "url": "https://buildingretuning.pnnl.gov/documents/chapters/ch5_air_handling.pdf#page=41"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-075",
    "slug": "environment",
    "source": "original",
    "questionNo": 75,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "換氣與室內空氣",
    "question": "有一中央變風量系統，外氣風門開度固定。總送風隨區域冷負荷下降後，必須確認中央設備仍引入專案要求的室外空氣體積流率。哪一項提供最直接的證據？",
    "options": [
      "總送風機仍顯示運轉",
      "量測並校核外氣入口實際的體積流率",
      "外氣風門開度百分比與昨天相同",
      "當下最冷區域的室內乾球溫度仍符合設定"
    ],
    "answer": 1,
    "solution": "固定風門開度只固定通道開啟程度，通過的體積流率仍受氣壓差、風機工況及氣路變化影響。要證明中央外氣達標，需測得並校核入口實際流量。這只確認系統總外氣，並不自動證明每區分配皆合格。",
    "explanation": "固定風門開度只固定通道開啟程度，通過的體積流率仍受氣壓差、風機工況及氣路變化影響。要證明中央外氣達標，需測得並校核入口實際流量。這只確認系統總外氣，並不自動證明每區分配皆合格。",
    "optionExplanations": [
      "風機有在轉不能分辨實際引入外氣多少。",
      "正確：直接測到所要驗證的物理量，當然仍需正確校核。",
      "開度不等於流量，壓差改變時兩者的對應也可能改變。",
      "室溫符合可能只是冷熱調節結果，不能代替外氣量量測。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 FEMP：通風評估與改善指引",
        "url": "https://www.energy.gov/cmei/femp/articles/ventilation-assessment-and-action-guide"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-076",
    "slug": "environment",
    "source": "original",
    "questionNo": 76,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "換氣與室內空氣",
    "question": "一間辦公室只有少數人到場，量得 CO₂ 濃度偏低；但旁邊新裝家具正在釋出不以人員為主的揮發性有機物。下列對以 CO₂ 訊號操作需求控制通風（DCV）的理解，何者最合理？",
    "options": [
      "CO₂ 低就表示所有室內污染物都低",
      "只要窗戶密閉，CO₂ 訊號便可直接推算家具的排放濃度",
      "因人少，其他污染源就不必再另外評估",
      "CO₂ 有助反映人員／外氣稀釋的情況，但無法單獨判斷家具排放，仍要查污染源及基礎通風需求"
    ],
    "answer": 3,
    "solution": "室內 CO₂ 主要隨人員活動及稀釋條件變化，而家具排放的揮發性有機物有自身的源強，不會必然隨 CO₂ 同步。因此 CO₂ 可作為部分通風控制訊號，但不能當成全面空氣品質合格的證明，也不應忽略非人員污染源。",
    "explanation": "室內 CO₂ 主要隨人員活動及稀釋條件變化，而家具排放的揮發性有機物有自身的源強，不會必然隨 CO₂ 同步。因此 CO₂ 可作為部分通風控制訊號，但不能當成全面空氣品質合格的證明，也不應忽略非人員污染源。",
    "optionExplanations": [
      "兩種污染物的來源與去除條件不同，讀值無法互相代替。",
      "密閉狀態不會建立兩種污染物的固定排放關係。",
      "即使人少，建材與家具仍可能有獨立排放。",
      "正確：把人員相關訊號和獨立污染源分開評估。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國環保署：通風控制、能耗與室內空氣品質研究",
        "url": "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100Q3BG.TXT"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-077",
    "slug": "environment",
    "source": "original",
    "questionNo": 77,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "某單區有獨立供暖與供冷控制。現場記錄顯示兩套設備在接近同一室溫設定點時頻繁輪流啟停；題設排除除濕再熱、外氣調節及安全聯鎖需求，感測器正常。何者最直接修正設定點太接近造成的互相抵消？",
    "options": [
      "設置分離的供暖與供冷設定點，在兩者之間保留不要求供暖或供冷的區間",
      "把供暖設定點調得高於供冷設定點，增加兩套同時要求的區間",
      "把兩套設定維持一致，只調大設備容量",
      "將供暖與供冷設成總是同時全開，以穩定系統"
    ],
    "answer": 0,
    "solution": "先依使用需求保留一段適當的舒適區間：低於較低設定點才要求供暖，高於較高設定點才要求供冷，中間不啟用兩者作溫控。這減少小幅溫度波動引發反覆切換，也降低在此題沒有特殊目的的冷熱互相抵消。",
    "explanation": "先依使用需求保留一段適當的舒適區間：低於較低設定點才要求供暖，高於較高設定點才要求供冷，中間不啟用兩者作溫控。這減少小幅溫度波動引發反覆切換，也降低在此題沒有特殊目的的冷熱互相抵消。",
    "optionExplanations": [
      "正確：分開設定點形成死區，直接針對題設的控制重疊。",
      "若供暖設定高於供冷設定，反而可能形成兩者都要求運轉的區間。",
      "提高容量不修正重疊的控制條件，還可能縮短運轉循環。",
      "同時全開不是互相抵消問題的解法。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 FEMP：建築調校及同時冷暖診斷",
        "url": "https://www.energy.gov/cmei/femp/screening-building-re-tuning-potential-0"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-078",
    "slug": "environment",
    "source": "original",
    "questionNo": 78,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "一組空調濾網兩端裝有壓差計。以相同、已校核的實測風量比較，使用一段時間後的濾網壓差持續比初裝高；感測器與壓力取樣口正常。最合理的判讀是什麼？",
    "options": [
      "證明通過濾網的風量一定變大",
      "這能直接量出室內 CO₂ 是否超標",
      "濾網本體及其使用狀況可能已增加氣流阻力，應依維護基準查驗，而非只憑壓差判定過濾效率",
      "風量固定時，濾網阻力不可能影響壓差"
    ],
    "answer": 2,
    "solution": "題目先控制了風量，排除了風量變大本來就可能造成壓差上升的干擾。若量測正確，同風量下壓差較高代表濾網段阻力增加，常見原因包括積塵。壓差是風路阻力的訊號，不直接等於顆粒捕集率或室內污染濃度。",
    "explanation": "題目先控制了風量，排除了風量變大本來就可能造成壓差上升的干擾。若量測正確，同風量下壓差較高代表濾網段阻力增加，常見原因包括積塵。壓差是風路阻力的訊號，不直接等於顆粒捕集率或室內污染濃度。",
    "optionExplanations": [
      "題設指定在相同實測風量下比較，不應將變化歸給風量增大。",
      "濾網段壓差和室內 CO₂ 濃度是不同物理量。",
      "正確：符合阻力判讀，並未把壓差曲解成過濾品質的充分證據。",
      "固定風量時，阻力升高正可反映為壓降增加。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 FEMP：設備操作與維護摘要",
        "url": "https://www.energy.gov/cmei/femp/equipment-operations-and-maintenance-summaries"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-079",
    "slug": "environment",
    "source": "original",
    "questionNo": 79,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與採光",
    "question": "一間小會議室白天常有充足自然光。使用者希望進門不會因人體感測而自動開燈，有需要時才能自己開；忘記關燈離開後，仍要在延時結束時自動關燈。以下何種控制符合兩項要求？",
    "options": [
      "人體感測自動開燈，離開後由使用者手動關燈",
      "手動開燈，感測無人一段時間後自動關燈",
      "僅按固定時間表，不偵測室內有無人",
      "把感測器改為有人時亮度全開、無人時也維持同一亮度"
    ],
    "answer": 1,
    "solution": "題目選的是「手動開、無人自動關」的空置控制。自然光足夠時，人不必先把被自動點亮的燈再關掉；若需要電照明，仍可手動開啟，離開後由傳感控制按設定延時熄燈。這和自動感測開燈是不同策略。",
    "explanation": "題目選的是「手動開、無人自動關」的空置控制。自然光足夠時，人不必先把被自動點亮的燈再關掉；若需要電照明，仍可手動開啟，離開後由傳感控制按設定延時熄燈。這和自動感測開燈是不同策略。",
    "optionExplanations": [
      "與使用者要求的開啟及離開後行為相反。",
      "正確：同時符合進門不自動開與無人逾時自動關的兩項條件。",
      "固定時間表不是依實際無人狀態關燈。",
      "沒有自動關燈，也會在進門時無條件全亮。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 FEMP：照明人體感測控制應用指引",
        "url": "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/wireless_occupancy_sensor_guide.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-080",
    "slug": "environment",
    "source": "original",
    "questionNo": 80,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與採光",
    "question": "一間辦公室以一支天花光感測器作閉迴路調光，目標是讓一片工作面維持照度。午後一束日光剛好直射感測器，但照不到工作面，燈具卻因感測值突然很高而過度調暗。哪項處理最對症？",
    "options": [
      "永久提高光感測器受直射的程度",
      "直接關閉全部燈具，假設工作面和天花感測點的照度一致",
      "改用只偵測人員進出的感測器替代工作面校準",
      "重新選擇或遮蔽感測器的視域，並以代表性工作面實測重新校準"
    ],
    "answer": 3,
    "solution": "閉迴路控制以感測訊號推估需要維持的工作面照度。直接曬到感測器、卻沒有照到目標區域，就會高估區域受光並過度調暗。需讓感測視域有代表性，再拿工作面實測校準，而不是以單點高讀值直接當作區域均已達標。",
    "explanation": "閉迴路控制以感測訊號推估需要維持的工作面照度。直接曬到感測器、卻沒有照到目標區域，就會高估區域受光並過度調暗。需讓感測視域有代表性，再拿工作面實測校準，而不是以單點高讀值直接當作區域均已達標。",
    "optionExplanations": [
      "更多直射會放大讀值偏高的問題。",
      "題設已明說兩處受光不一致，不能直接視為相同。",
      "有沒有人和工作面有多亮是不同控制資訊。",
      "正確：修正不具代表性的讀值，並重新建立工作面與感測值的關係。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：照明系統最佳化與感測控制",
        "url": "https://www.energy.gov/cmei/ssl/articles/optimization-lighting-systems"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-029",
    "slug": "law",
    "source": "original",
    "questionNo": 29,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修與變更",
    "question": "一間供公眾使用的店面只增設自地板面起高恰為 1.20 公尺的固定隔屏；它不兼作櫥櫃，且無其他室內裝修行為。純依《建築物室內裝修管理辦法》第 3 條第 3 款，該隔屏是否達到這款所定的固定隔屏高度條件？",
    "options": [
      "沒有，條文要求超過 1.20 公尺，本題又無兼作櫥櫃的情形",
      "有，達到 1.20 公尺即屬「超過」",
      "有，只要是固定隔屏，便不必判斷高度或用途",
      "沒有，因為供公眾使用的建築物本來就不適用該辦法"
    ],
    "answer": 0,
    "solution": "第 3 條第 3 款的高度門檻是「超過」，不是「達到」；恰為 1.20 公尺不符合這項高度條件。條文另列兼作櫥櫃使用的隔屏，題設刻意排除，不可把它與單純固定隔屏的高度判斷混為一談。（法規查核：115/12/08。）",
    "explanation": "第 3 條第 3 款的高度門檻是「超過」，不是「達到」；恰為 1.20 公尺不符合這項高度條件。條文另列兼作櫥櫃使用的隔屏，題設刻意排除，不可把它與單純固定隔屏的高度判斷混為一談。（法規查核：115/12/08。）",
    "optionExplanations": [
      "正確：恰好等於不是大於，且題設排除了兼作櫥櫃的情況。",
      "把嚴格大於誤當成大於或等於。",
      "固定本身不是這一款判斷的全部條件。",
      "供公眾使用建築物是第 2 條所明定的適用對象之一。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《建築物室內裝修管理辦法》第 3 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《建築物室內裝修管理辦法》第 3 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=3",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-030",
    "slug": "law",
    "source": "original",
    "questionNo": 30,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修與變更",
    "question": "一棟既有辦公大樓的室內裝修申請，送審圖說包含消防安全設備變更，尚未施工。依《建築物室內裝修管理辦法》第 28 條，就該設備變更應在何時取得當地消防主管機關審核合格文件？",
    "options": [
      "可以開工後再補，期限到竣工查驗即可",
      "取得物業管理公司同意即無須消防審核文件",
      "只要裝修圖說已送件，須不須取得文件由施工廠商自決",
      "施工前，尚須依消防法規辦理"
    ],
    "answer": 3,
    "solution": "室內裝修不得妨害或破壞消防安全設備。申請圖說涉及其變更時，第 28 條將消防審核文件放在施工前的程序，不是竣工才補齊。即使另有室內裝修圖說審核或管理方同意，也不能省略消防程序。（法規查核：115/12/08。）",
    "explanation": "室內裝修不得妨害或破壞消防安全設備。申請圖說涉及其變更時，第 28 條將消防審核文件放在施工前的程序，不是竣工才補齊。即使另有室內裝修圖說審核或管理方同意，也不能省略消防程序。（法規查核：115/12/08。）",
    "optionExplanations": [
      "混淆施工前審核與竣工階段查驗。",
      "物業管理公司的同意不是當地消防主管機關的審核。",
      "條文已指定要求，不由施工廠商任意決定。",
      "正確：依消防法規辦理，且須在施工前取得消防主管機關審核合格文件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《建築物室內裝修管理辦法》第 28 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《建築物室內裝修管理辦法》第 28 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=28",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-031",
    "slug": "law",
    "source": "original",
    "questionNo": 31,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修與變更",
    "question": "主管建築機關認為室內裝修施工中有必要查驗，並派員到場。題設所派人員未出示身分證明文件。只依《建築物室內裝修管理辦法》第 31 條，室內裝修從業者得如何處理？",
    "options": [
      "不得拒絕，派來的人口頭表示曾受指派便足夠",
      "得拒絕此次未出示身分證明的查驗",
      "得永久拒絕此案的任何查驗，即使人員日後出示證明",
      "得逕自宣布本案不需再接受竣工查驗"
    ],
    "answer": 1,
    "solution": "第 31 條分別規定主管建築機關的施工中查驗權，以及所派人員到場的身分證明義務。未出示證明時，相關權利人或室內裝修從業者可以拒絕該次查驗；這不是免除往後合法查驗，也不涉及竣工查驗是否要辦。（法規查核：115/12/08。）",
    "explanation": "第 31 條分別規定主管建築機關的施工中查驗權，以及所派人員到場的身分證明義務。未出示證明時，相關權利人或室內裝修從業者可以拒絕該次查驗；這不是免除往後合法查驗，也不涉及竣工查驗是否要辦。（法規查核：115/12/08。）",
    "optionExplanations": [
      "條文要求出示身分證明，不以口頭自報身分取代。",
      "正確：未出示身分證明是條文明定可拒絕的情形。",
      "該次程序有欠缺不代表未來永遠不得查驗。",
      "施工中臨時查驗與竣工查驗是不同程序。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《建築物室內裝修管理辦法》第 31 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《建築物室內裝修管理辦法》第 31 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=31",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-032",
    "slug": "law",
    "source": "original",
    "questionNo": 32,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修與變更",
    "question": "某非住宅室內裝修範圍貫通第 10 層與第 11 層，面積分別是 60 m²、50 m²；其他申報施工的分隔及未變更條件全部符合。只依《建築物室內裝修管理辦法》第 33 條，第 10、11 層相連的這個範圍是否符合面積條件？",
    "options": [
      "符合，兩層分別低於各自樓層上限即可",
      "符合，可把兩層的 300 m² 與 100 m² 上限相加",
      "不符合，應累加至 110 m²，已超過兩層中較小的 100 m² 上限",
      "不符合，第 33 條一律不允許跨層室內裝修"
    ],
    "answer": 2,
    "solution": "第 33 條的跨層規則是累加裝修面積，並與涉及樓層中最小的允許值比較。這題第 10 層上限 300 m²，第 11 層上限 100 m²，合計 110 m² 大於 100 m²，因此不能依此面積條件採該申報施工程序；不等於工程一概不得申請。（法規查核：115/12/08。）",
    "explanation": "第 33 條的跨層規則是累加裝修面積，並與涉及樓層中最小的允許值比較。這題第 10 層上限 300 m²，第 11 層上限 100 m²，合計 110 m² 大於 100 m²，因此不能依此面積條件採該申報施工程序；不等於工程一概不得申請。（法規查核：115/12/08。）",
    "optionExplanations": [
      "各層分開看會遺漏跨層必須累計的規定。",
      "較寬鬆的上限不能和較嚴格上限相加。",
      "正確：先加 60 與 50，再比兩層最小上限；結果為超出。",
      "有跨層累計的審查規則，並非一律禁止跨層。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《建築物室內裝修管理辦法》第 33 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《建築物室內裝修管理辦法》第 33 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=33",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-033",
    "slug": "law",
    "source": "original",
    "questionNo": 33,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理",
    "question": "公寓大廈的共用排水立管漏水。管理委員會為維修已確認必須進入甲戶專有部分，別無適當路徑。甲戶認為專有部分可一律拒絕進入。依《公寓大廈管理條例》第 6 條，何者正確？",
    "options": [
      "甲戶因是所有權人，對合法必要的進入也可一律拒絕",
      "管委會既有修繕目的，便可任選施工路線且無須理會損害",
      "只有維修甲戶自己的設備才適用必要進入義務",
      "甲戶不得拒絕這種必要進入；進入使用應選損害最小的處所、方法，並修復或補償所生損害"
    ],
    "answer": 3,
    "solution": "第 6 條處理的是必要的進入或使用，不會把專有部分變成任意開放的區域。為維修共用部分所必須的進入，住戶不得拒絕；同時法律要求選擇損害最小的處所及方法，並對所生損害予以修復或補償。（法規查核：115/12/08。）",
    "explanation": "第 6 條處理的是必要的進入或使用，不會把專有部分變成任意開放的區域。為維修共用部分所必須的進入，住戶不得拒絕；同時法律要求選擇損害最小的處所及方法，並對所生損害予以修復或補償。（法規查核：115/12/08。）",
    "optionExplanations": [
      "專有權並不排除本條明定的必要維修進入。",
      "必要可進入不等於可選損害較大的方法或免除損害處理。",
      "條文亦包括管理方為共用部分維修的必要進入。",
      "正確：同時反映必要進入及損害最小、修復或補償兩面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《公寓大廈管理條例》第 6 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《公寓大廈管理條例》第 6 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=6",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-034",
    "slug": "law",
    "source": "original",
    "questionNo": 34,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理",
    "question": "某大樓想把連通三個專有單位、通往共同樓梯的共用走廊，以規約約定僅供最靠近樓梯的一戶使用。只依《公寓大廈管理條例》第 7 條，哪項正確？",
    "options": [
      "這種連通數個專有部分的走廊，不得指定為約定專用部分",
      "只要在規約中寫清楚，由誰使用和如何清掃均可",
      "不是樓梯本體就一定可以指定為約定專用",
      "只要坪數不大，這條走廊即可改作約定專用"
    ],
    "answer": 0,
    "solution": "第 7 條對特定共用部分禁止約定專用，其中包括連通數個專有部分的走廊，及其通往室外的通路等。這個限制取決於走廊的共用通行性質；不因寫進規約、面積大小，或它不是樓梯本體而解除。（法規查核：115/12/08。）",
    "explanation": "第 7 條對特定共用部分禁止約定專用，其中包括連通數個專有部分的走廊，及其通往室外的通路等。這個限制取決於走廊的共用通行性質；不因寫進規約、面積大小，或它不是樓梯本體而解除。（法規查核：115/12/08。）",
    "optionExplanations": [
      "正確：這類走廊是第 7 條點名限制的共用部分。",
      "規約不能排除條例的禁止規定。",
      "條文的列舉不只樓梯，也包括連通數個專有部分的走廊。",
      "這不是按走廊坪數判斷的例外。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《公寓大廈管理條例》第 7 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《公寓大廈管理條例》第 7 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=7",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-035",
    "slug": "law",
    "source": "original",
    "questionNo": 35,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理",
    "question": "乙戶擅自鑽鑿，經核對已確認因此弄破兩戶共同壁內的管線，損害事由可歸責於乙戶區分所有權人。題設只問該管線的維修費，依《公寓大廈管理條例》第 12 條該由誰負擔？",
    "options": [
      "兩戶區分所有權人永遠各負擔一部分，即使一方可歸責亦同",
      "由該可歸責的乙戶區分所有權人負擔",
      "一律由沒有造成損害的另一側住戶先負擔",
      "一律由全棟住戶依應有部分比例分攤"
    ],
    "answer": 1,
    "solution": "共同壁、樓地板或其內管線的維修費，一般由共同壁兩側或樓地板上下方區分所有權人共同負擔。第 12 條另設可歸責事由的例外，本題責任已查明，費用應由該乙戶區分所有權人負擔。（法規查核：115/12/08。）",
    "explanation": "共同壁、樓地板或其內管線的維修費，一般由共同壁兩側或樓地板上下方區分所有權人共同負擔。第 12 條另設可歸責事由的例外，本題責任已查明，費用應由該乙戶區分所有權人負擔。（法規查核：115/12/08。）",
    "optionExplanations": [
      "只用了共同負擔的原則，忽略可歸責的例外。",
      "正確：題設符合可歸責於個別區分所有權人的例外。",
      "沒有任何條件把費用轉嫁給無可歸責的另一戶。",
      "本題特定共同壁內管線按第 12 條處理，不是全棟共用部分的一般費用。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《公寓大廈管理條例》第 12 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《公寓大廈管理條例》第 12 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=12",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-036",
    "slug": "law",
    "source": "original",
    "questionNo": 36,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理",
    "question": "甲出售社區住宅，所有權移轉給乙。甲向管委會要求把自己以前繳入公共基金所生的權利留下，打算日後以個人名義將它另行讓與親友。依《公寓大廈管理條例》第 19 條，何者正確？",
    "options": [
      "權利可留給甲，因過去是甲自行繳納",
      "權利一律由管委會以現金返還給甲",
      "該權利隨區分所有權移給乙，不得因個人事由另外讓與",
      "甲乙可自由約定該基金權利只移轉給不買房的親友"
    ],
    "answer": 2,
    "solution": "公共基金權利不是可以與住宅分開移轉的個人債權。按第 19 條，區分所有權移轉時，對基金的權利也一併移轉；不因先前誰繳納而保留給原所有權人，亦不能因個人事由自行另作讓與。（法規查核：115/12/08。）",
    "explanation": "公共基金權利不是可以與住宅分開移轉的個人債權。按第 19 條，區分所有權移轉時，對基金的權利也一併移轉；不因先前誰繳納而保留給原所有權人，亦不能因個人事由自行另作讓與。（法規查核：115/12/08。）",
    "optionExplanations": [
      "基金權利不單以當初繳納者作單獨歸屬。",
      "條文規定的是隨權利移轉，沒有一律退現金的規定。",
      "正確：同時符合隨區分所有權移轉及不得因個人事由另行讓與。",
      "不能藉約定將該權利與區分所有權拆給第三人。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《公寓大廈管理條例》第 19 條（115/12/08 查核）；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《公寓大廈管理條例》第 19 條（115/12/08 查核）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=19",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-061",
    "slug": "construction",
    "source": "original",
    "questionNo": 61,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防水與排水",
    "question": "外窗採有排水出口的窗臺盤細部。窗臺盤的內側擋水邊與兩端均完好，但完工前發現外側排水出口被連續的填縫膠封死。若水可能進入窗臺盤，應優先依核准細部處理什麼？",
    "options": [
      "恢復窗臺盤通向室外的出口並保留內側擋水邊",
      "在內側擋水邊鑽孔，把水放入室內處理",
      "只加高內側擋水邊，外側出口繼續封住",
      "拿掉兩端擋水邊，讓水先進入窗洞兩側牆腔"
    ],
    "answer": 0,
    "solution": "窗臺盤是收集漏入開口的水並將水導回室外的次道防線。外側出口被封住，即使內側及兩端擋水邊完整，水仍可能停留；應依核准細部恢復對外排水，並避免破壞另行設置的氣密線。",
    "explanation": "窗臺盤是收集漏入開口的水並將水導回室外的次道防線。外側出口被封住，即使內側及兩端擋水邊完整，水仍可能停留；應依核准細部恢復對外排水，並避免破壞另行設置的氣密線。",
    "optionExplanations": [
      "正確：恢復預設出水路徑，並保留阻止水往室內走的構造。",
      "內側開孔會破壞阻水目的，還把水引進室內。",
      "加高內側不會打通已堵住的室外出口。",
      "拆掉端部擋水會讓水有旁流入牆腔的路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 BSESC｜門窗開口窗臺盤泛水",
        "url": "https://bsesc.energy.gov/energy-basics/build-sill-pan-fully-flashed-window-and-door-openings"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-062",
    "slug": "construction",
    "source": "original",
    "questionNo": 62,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "砌體與外牆構造",
    "question": "分層支承的磚飾面由各樓層的鋼托角承托；詳圖指定托角下方為非承重的水平位移縫。巡檢發現施工人員用硬砂漿把該縫填實。哪項是最直接的風險？",
    "options": [
      "砂漿會使托角上方磚飾面重量完全消失",
      "原本容許的相對位移受阻，可能把非預期壓力傳到下層磚飾面",
      "砂漿會讓縫自動變成對外泄水孔",
      "只有表面色差，因位移與填縫材料剛性無關"
    ],
    "answer": 1,
    "solution": "托角用於承托其上方的磚飾面，托角下方的水平縫則保留相對位移空間。若把設計為可變形的縫硬填，原有空間被占據，荷載和位移可能透過硬填料作用到下方飾面，引發局部擠壓或開裂。",
    "explanation": "托角用於承托其上方的磚飾面，托角下方的水平縫則保留相對位移空間。若把設計為可變形的縫硬填，原有空間被占據，荷載和位移可能透過硬填料作用到下方飾面，引發局部擠壓或開裂。",
    "optionExplanations": [
      "砂漿不會消除由托角承托的上部自重。",
      "正確：硬填限制相對位移，也可能建立設計未預期的傳力路徑。",
      "實填不會留下泄水通道，位移縫也不等同泄水孔。",
      "是否能變形與填充剛性及構造細部直接相關。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "CMHA TEK 05-06A｜砌體帷幕牆與面板牆細部",
        "url": "https://www.cmha.org/resource/tek-05-06a/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-063",
    "slug": "construction",
    "source": "original",
    "questionNo": 63,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "砌體施工查驗",
    "question": "配筋混凝土砌塊牆的核准工法要求灌漿前查驗牆底清掃口。查驗時發現孔道底部有硬化砂漿塊，部分垂直孔道不暢。下一步以何者最適當？",
    "options": [
      "先灌填漿，之後從牆外量厚度替代查驗",
      "只把漿體調稀以繞過障礙，不必清理",
      "暫不封清掃口，清除障礙並複查孔道與鋼筋位置，合格後才按工序封口灌漿",
      "把垂直鋼筋割短以便灌漿，不需設計同意"
    ],
    "answer": 2,
    "solution": "砌塊牆待灌的垂直孔道必須連續且無妨礙充填的雜物。清掃口用來清除砂漿塊並讓查驗人員檢查清潔度與鋼筋位置；確認後再封口灌漿，避免把障礙封入牆內而留下空洞。",
    "explanation": "砌塊牆待灌的垂直孔道必須連續且無妨礙充填的雜物。清掃口用來清除砂漿塊並讓查驗人員檢查清潔度與鋼筋位置；確認後再封口灌漿，避免把障礙封入牆內而留下空洞。",
    "optionExplanations": [
      "外部量厚無法取代灌漿前的孔道及鋼筋查驗。",
      "提高流動性不能保證障礙後方充滿，也不是核准清理程序的替代。",
      "正確：保留查驗窗口、排除障礙並核對鋼筋，符合隱蔽前的施工順序。",
      "截短鋼筋改變設計並未解決既有砂漿障礙。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "CMHA TEK 03-02A｜混凝土砌塊牆灌漿",
        "url": "https://www.cmha.org/resource/tek-03-02a/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-064",
    "slug": "construction",
    "source": "original",
    "questionNo": 64,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "砌體施工查驗",
    "question": "同一批混凝土砌塊、同配比砂漿的兩片試作外牆，一片在砂漿達指壓能留印的適當硬度時，用工具壓成凹形灰縫；另一片把灰縫挖成較深凹槽，不做壓實。只比較水平灰縫局部抵抗雨水入滲的機制，何者正確？",
    "options": [
      "只要砂漿配比相同，表面加工不會影響灰縫入滲",
      "深挖灰縫等同壓實接縫，可消除邊緣空隙",
      "凹形壓縫可讓砌體在任何暴風雨下完全不進水",
      "適時工具壓縫可壓密砂漿，並改善與砌塊接觸邊緣的密合"
    ],
    "answer": 3,
    "solution": "影響入滲的不只是配比，還有灰縫截面和砂漿與砌塊的界面。砂漿達適當硬度再以工具壓成凹形，有助於壓密灰縫及兩側接合部；單純挖深不等於壓密，良好壓縫也不代表外牆因此完全不透水。",
    "explanation": "影響入滲的不只是配比，還有灰縫截面和砂漿與砌塊的界面。砂漿達適當硬度再以工具壓成凹形，有助於壓密灰縫及兩側接合部；單純挖深不等於壓密，良好壓縫也不代表外牆因此完全不透水。",
    "optionExplanations": [
      "同配比不會消除施工造成的灰縫界面差異。",
      "挖去砂漿並不等於施壓密實接合邊。",
      "壓縫可以改善抗雨能力，但不能保證絕對不漏，也不能替代其他排水構造。",
      "正確：工具壓實和接觸界面密合是本題的重點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "CMHA TEK 19-02B｜單層砌體牆水分控制與灰縫壓型",
        "url": "https://www.cmha.org/resource/tek-19-02b/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-065",
    "slug": "construction",
    "source": "original",
    "questionNo": 65,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構螺栓接合",
    "question": "某鋼梁高強度螺栓接頭按核准設計屬滑移臨界型，摩擦面不得使用未取得本案要求抗滑資格的塗料。現場發現接合板貼合面在裝配前被塗上普通防鏽底漆，沒有抗滑資格資料。此時最合適的處置是什麼？",
    "options": [
      "同色底漆可視為同摩擦性能，直接組裝",
      "停在組裝前，依設計與核准處置確認接觸面符合要求後再施工",
      "現場自行提高所有螺栓的預拉力，當作足以補償",
      "僅清除板外露面的漆，兩片板互貼處可不處理"
    ],
    "answer": 1,
    "solution": "滑移臨界型接頭在滑移前依靠鎖緊後的板間摩擦傳遞剪力，貼合面狀態是設計假設的一部分。普通防鏽底漆不因外觀相似就有同等抗滑性能；裝配前應釐清並按核准程序處理，而非自行改變螺栓預拉力。",
    "explanation": "滑移臨界型接頭在滑移前依靠鎖緊後的板間摩擦傳遞剪力，貼合面狀態是設計假設的一部分。普通防鏽底漆不因外觀相似就有同等抗滑性能；裝配前應釐清並按核准程序處理，而非自行改變螺栓預拉力。",
    "optionExplanations": [
      "顏色不能作為抗滑性能或塗層資格證明。",
      "正確：先確認真正互貼的摩擦面符合設計，再組裝可避免把不符條件藏入接頭。",
      "擅改預拉力既無法證明摩擦面合格，也可能損及螺栓組件。",
      "摩擦發生在兩板貼合面，而非只在板外露面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜高強度螺栓、接觸面與安裝前驗證技術問答",
        "url": "https://www.aisc.org/aisc/solutions-center/engineering-faqs/6-bolting/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-066",
    "slug": "construction",
    "source": "original",
    "questionNo": 66,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構螺栓接合",
    "question": "鋼構工程品質計畫要求指定高強度螺栓預拉作業做安裝前驗證。承包商說各組件已附材證，因此不必用本案實際螺栓組件與安裝方式驗證。何者最能指出兩種證明的差異？",
    "options": [
      "材證及施工驗證功能相同，可任選其一",
      "只需確認螺栓外觀顏色，就能證明會達到預拉要求",
      "只要電動工具可以啟動，便代表現場各組件都能達到要求",
      "材證證明材料或組件符合相應規格，安裝前驗證則確認實際組件、設備與施工方法能達到要求"
    ],
    "answer": 3,
    "solution": "構件材證與安裝前驗證解決的是不同問題。材證關心材料或組件的規格符合性，安裝前驗證則用適用的組件及施工方法確認設備與程序能否形成規定預拉力；一項合格不能推定另一項也完成。",
    "explanation": "構件材證與安裝前驗證解決的是不同問題。材證關心材料或組件的規格符合性，安裝前驗證則用適用的組件及施工方法確認設備與程序能否形成規定預拉力；一項合格不能推定另一項也完成。",
    "optionExplanations": [
      "不能用產品合格抽象推定現場施工方法經過驗證。",
      "外觀無法證明施作時會形成足夠預拉力。",
      "能啟動只表示設備運轉，不能驗證實際施工組合的結果。",
      "正確：產品符合規格與實際裝配方法達到預拉力，須分開驗證。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜高強度螺栓、接觸面與安裝前驗證技術問答",
        "url": "https://www.aisc.org/aisc/solutions-center/engineering-faqs/6-bolting/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-067",
    "slug": "construction",
    "source": "original",
    "questionNo": 67,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構銲道查驗",
    "question": "某鋼板對接槽銲道外觀平整，但查驗重點為靠近銲道中央、未延伸到表面的可能未熔合。題設為適用超音波法的鋼材和構型，並可由合格人員按核准程序操作。哪種方法直接符合此查驗目的？",
    "options": [
      "超音波檢測，以內部不連續面的反射訊號判讀",
      "只用目視放大鏡查看銲道外觀",
      "用液體滲透法，要求顯示未與表面相通的缺陷",
      "只做塗層乾膜厚度量測"
    ],
    "answer": 0,
    "solution": "外觀良好不能排除銲道內部不連續。符合幾何和材料條件時，超音波可由檢測面把聲波送入材料，根據回波評估內部反射體；是否達拒收程度仍須依校準、核准程序及本案判定標準。",
    "explanation": "外觀良好不能排除銲道內部不連續。符合幾何和材料條件時，超音波可由檢測面把聲波送入材料，根據回波評估內部反射體；是否達拒收程度仍須依校準、核准程序及本案判定標準。",
    "optionExplanations": [
      "正確：可檢查鋼材內部不連續，與題設位置相符。",
      "目視可查外觀，不能直接看到未到達表面的未熔合。",
      "液體滲透法要求缺陷開口連通檢查表面。",
      "乾膜厚度反映塗層，不用來檢查銲道內部。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜鋼橋超音波檢測原理與銲道用途",
        "url": "https://infotechnology.fhwa.dot.gov/ultrasonic-testing-ut/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-068",
    "slug": "construction",
    "source": "original",
    "questionNo": 68,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "塗裝品質管制",
    "question": "清晨準備對戶外鋼柱塗底漆，鋼材表面沒有肉眼可見水珠，但量得鋼材表面溫度低於現場空氣露點。題設塗裝規格要求表面乾燥且高於露點達指定裕度。此刻應如何處理？",
    "options": [
      "只看空氣溫度比露點高就可以塗漆",
      "用乾膜厚度計確認空氣不潮濕後施工",
      "暫緩塗裝，複測表面溫度與露點，確認表面乾燥且達裕度才施工",
      "在相同條件下提高一次塗膜厚度即可避免表面結露"
    ],
    "answer": 2,
    "solution": "結露要比較鋼材表面溫度與空氣露點，而不是只看空氣溫度。低於露點有結露風險，即使看不出水珠也不能視為符合塗裝條件；應待表面乾燥並確認達到本案要求的露點裕度，再進行塗裝。",
    "explanation": "結露要比較鋼材表面溫度與空氣露點，而不是只看空氣溫度。低於露點有結露風險，即使看不出水珠也不能視為符合塗裝條件；應待表面乾燥並確認達到本案要求的露點裕度，再進行塗裝。",
    "optionExplanations": [
      "冷鋼材與空氣不一定同溫，應使用構件表面溫度。",
      "乾膜厚度計不是露點或表面乾燥程度的量測工具。",
      "正確：暫停並複測，直接回應題設的乾燥及露點裕度要求。",
      "增加濕塗量不會消除施工前鋼材表面的結露條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜橋梁塗裝查驗手冊・露點與表面溫度量測",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/98084/98084.pdf#page=34"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-077",
    "slug": "structure",
    "source": "original",
    "questionNo": 77,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓板傳力",
    "question": "某矩形樓板在側向荷載下以平面內深梁類比分析。若一截面承受平面內彎矩，且須由位於此方向有效深度兩側的弦桿平衡，弦桿受力何者最符合該類比？",
    "options": [
      "一側受拉、另一側受壓，形成抵抗平面內彎矩的力偶",
      "兩側只受垂直剪力，不承擔平面內軸力",
      "兩側均承受同方向、等大的拉力，形成純彎矩",
      "只由樓板中線的一支弦桿提供單一軸力，就能形成所需力偶"
    ],
    "answer": 0,
    "solution": "把樓板視為水平放置的深梁時，平面內彎曲可由有效深度兩側的弦桿承受拉力與壓力，各自的作用線有間距，能形成抵抗彎矩的力偶。這不是樓板承受垂直重力時的出平面彎曲。",
    "explanation": "把樓板視為水平放置的深梁時，平面內彎曲可由有效深度兩側的弦桿承受拉力與壓力，各自的作用線有間距，能形成抵抗彎矩的力偶。這不是樓板承受垂直重力時的出平面彎曲。",
    "optionExplanations": [
      "正確：相反方向的拉壓力與彼此間距能構成平面內抵抗彎矩。",
      "忽略弦桿軸力混淆了深梁腹部的剪力與弦桿角色。",
      "同方向的力有非零合力，不是純力偶。",
      "單一軸力沒有一對等大反向力，不能獨自構成所需力偶。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NIST GCR 16-917-42｜現澆混凝土樓板、弦桿與集力構件耐震設計指南",
        "url": "https://doi.org/10.6028/NIST.GCR.16-917-42"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-078",
    "slug": "structure",
    "source": "original",
    "questionNo": 78,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓板傳力",
    "question": "某樓層的平面內剪力分散於較長的樓板範圍，抗側剪力牆卻只在其中一小段。分析已指定一根集力構件把這片樓板的力送入牆，樓板側的接合足夠，但構件末端與牆沒有足以傳遞設計方向內力的接合。何者正確？",
    "options": [
      "牆長較短只影響裝修，集力構件的末端不必檢核",
      "即使集力構件本身強度足夠，仍必須建立由它進入抗側牆的有效接合",
      "集力構件只承受樓板垂直自重，所以與牆的側向受力無關",
      "只要將樓板模型設成剛性樓板，現場缺少的接合就不再影響傳力"
    ],
    "answer": 1,
    "solution": "集力構件將樓板分布於較大範圍的平面內作用力集中並傳給抗側構件。完整傳力要逐段核對樓板到集力構件、構件本身、以及構件與牆的接合；末端傳不了設計方向的力，強度足夠的構件也不能代替缺失的接合。",
    "explanation": "集力構件將樓板分布於較大範圍的平面內作用力集中並傳給抗側構件。完整傳力要逐段核對樓板到集力構件、構件本身、以及構件與牆的接合；末端傳不了設計方向的力，強度足夠的構件也不能代替缺失的接合。",
    "optionExplanations": [
      "牆長有限正是要核對樓板力如何有效傳入牆的原因。",
      "正確：接合是傳力鏈的一段，不能以集力構件本體的強度取代。",
      "題設集力構件傳遞的是樓板平面內作用力，不只處理自重。",
      "剛性樓板是假設，不能創造現場沒有的傳力細部。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NIST GCR 16-917-42｜現澆混凝土樓板、弦桿與集力構件耐震設計指南",
        "url": "https://doi.org/10.6028/NIST.GCR.16-917-42"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-079",
    "slug": "structure",
    "source": "original",
    "questionNo": 79,
    "year": 0,
    "subject": "建築結構",
    "chapter": "風力與傳力",
    "question": "一座輕型雨棚考慮自重抵銷後的設計淨作用力仍向上，屋架、梁及柱間的接合均已確認可連續傳遞拉力；柱腳現況只有重力下的承壓接觸，沒有抗拔錨定。哪個判斷符合傳力原理？",
    "options": [
      "柱腳有承壓接觸便必然能承受向上拔力",
      "屋架連接件加強即可彌補柱腳缺少抗拔錨定",
      "須核對柱腳向基礎的抗拔傳力，以及基礎抵抗相關上拔作用的能力",
      "風力作用在屋面，不需要傳到基礎"
    ],
    "answer": 2,
    "solution": "風吸力可讓雨棚產生淨上拔，應沿屋架、梁、柱追蹤到基礎。只具承壓的接觸在上拔下可能分離，即使上方接合件足夠，也未形成完整抗拔路徑；柱腳至基礎及基礎本身的上拔抵抗都應查核。",
    "explanation": "風吸力可讓雨棚產生淨上拔，應沿屋架、梁、柱追蹤到基礎。只具承壓的接觸在上拔下可能分離，即使上方接合件足夠，也未形成完整抗拔路徑；柱腳至基礎及基礎本身的上拔抵抗都應查核。",
    "optionExplanations": [
      "承壓接觸與抗拔連接對應的力方向不同。",
      "加強已經足夠的上方接合，不能填補下方傳力中斷。",
      "正確：同時確認柱腳連接和基礎的抵抗能力，才能把上拔路徑核對完整。",
      "屋面是起點，並非作用力最後的歸宿。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 PNNL Building America｜屋頂經牆體通往基礎的連續傳力路徑",
        "url": "https://basc.pnnl.gov/resource-guides/continuous-load-path-provided-connections-roof-through-wall-foundation"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-080",
    "slug": "structure",
    "source": "original",
    "questionNo": 80,
    "year": 0,
    "subject": "建築結構",
    "chapter": "拱與傳力",
    "question": "一對稱三鉸拱兩拱腳同高，拱冠鉸高於拱腳。兩腳均為可提供水平及垂直反力的鉸支，只有拱冠作用一個向下集中力，忽略自重。兩腳對拱施加的水平反力方向如何？",
    "options": [
      "左腳向左、右腳向右",
      "兩腳的水平反力均為零",
      "兩腳的水平反力方向相同",
      "左腳向右、右腳向左"
    ],
    "answer": 3,
    "solution": "取整體自由體，沒有外加水平力，故兩腳水平反力必等大反向。再切開拱冠鉸看左半拱：左腳向上的垂直反力對拱冠為順時針，左腳向右的水平反力才可提供逆時針矩使其平衡，右腳方向由對稱可知。",
    "explanation": "取整體自由體，沒有外加水平力，故兩腳水平反力必等大反向。再切開拱冠鉸看左半拱：左腳向上的垂直反力對拱冠為順時針，左腳向右的水平反力才可提供逆時針矩使其平衡，右腳方向由對稱可知。",
    "optionExplanations": [
      "這是拱作用在拱腳的外推方向，不是支承施於拱的反力方向。",
      "若無水平反力，左半拱無法對拱冠滿足力矩平衡。",
      "方向相同會令整體出現不平衡水平合力。",
      "正確：兩腳對拱提供向內的反力，平衡拱腳向外傳出的水平推力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "密西根大學建築系 Architecture 314｜三鉸拱及水平推力",
        "url": "https://structures1.tcaup.umich.edu/lectures/Lec13/314F24_13_3H_Arches.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-081",
    "slug": "structure",
    "source": "original",
    "questionNo": 81,
    "year": 0,
    "subject": "建築結構",
    "chapter": "位移與相容",
    "question": "比較同跨、同一線彈性梁的兩種理想支承：甲為鉸支加水平面滾支，乙為兩端固接且限制端部轉角。無任何外載、自重忽略，左端不動、右端被強制小幅下沉；採小變形分析。何者正確？",
    "options": [
      "兩梁均必須維持水平，因為左端未下沉",
      "甲可近似隨兩支點連線轉動而不生彎矩；乙因端部轉角受拘束會產生附加彎矩",
      "只有甲會產生附加彎矩，因其左端是鉸支",
      "兩梁均不可能產生彎矩，因為沒有施加外力"
    ],
    "answer": 1,
    "solution": "支承沉陷是強制位移，未必等同於外載。甲的兩端允許轉角，梁可在一階小變形下隨兩支點連線整體轉動而不必改變曲率；乙的兩個端截面仍不得轉動，跨內須彎曲以滿足兩端的位移和轉角條件。",
    "explanation": "支承沉陷是強制位移，未必等同於外載。甲的兩端允許轉角，梁可在一階小變形下隨兩支點連線整體轉動而不必改變曲率；乙的兩個端截面仍不得轉動，跨內須彎曲以滿足兩端的位移和轉角條件。",
    "optionExplanations": [
      "左端不動只固定該點位置，不代表梁的兩端仍同高。",
      "正確：正確區分可由剛體轉動相容的情形，以及受拘束而須彎曲的情形。",
      "鉸支不施加端彎矩，也不是這個模型中須使甲彎曲的拘束來源。",
      "沒有外力載入並不排除強制位移造成的支承反力與彎矩。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "普渡大學結構分析｜力法導論：支承沉陷與靜不定",
        "url": "https://web.ics.purdue.edu/~jhunjhu0/Structural%20Analysis/Module%203%20Flexibility%20or%20force%20method/3.01%20Introduction.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-082",
    "slug": "structure",
    "source": "original",
    "questionNo": 82,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼梁穩定",
    "question": "工字形鋼梁在強軸正彎矩下可能發生側向扭轉挫屈。現場只在跨中焊一道橫向腹板加勁板，沒有把該處連到任何可提供側向或扭轉拘束的獨立構件。只就失穩的無側撐長度判斷，何者正確？",
    "options": [
      "加勁板一定把原無側撐長度分為兩段",
      "加勁板使全梁無須檢查側向扭轉挫屈",
      "不能僅憑該加勁板認定新增側撐點，它可能隨整個截面側移及扭轉",
      "只要加勁板材料強度與梁相同，就等同有效側撐"
    ],
    "answer": 2,
    "solution": "側向扭轉挫屈涉及鋼梁的側向位移與截面扭轉。橫向腹板加勁板可能有局部功能，但若沒有可阻止梁在該處側移或扭轉的有效支撐系統，它可隨截面一起變形，不能只靠加勁板存在便縮短無側撐長度。",
    "explanation": "側向扭轉挫屈涉及鋼梁的側向位移與截面扭轉。橫向腹板加勁板可能有局部功能，但若沒有可阻止梁在該處側移或扭轉的有效支撐系統，它可隨截面一起變形，不能只靠加勁板存在便縮短無側撐長度。",
    "optionExplanations": [
      "要能提供有效的側向或扭轉拘束，才有理由把該處當成新增側撐點。",
      "孤立加勁板不能消除受壓翼緣和整梁的側向扭轉失穩機制。",
      "正確：它沒有連到外部有效拘束，不能預設其能限制整梁側移或扭轉。",
      "材料強度相同不代表構造提供了所需拘束。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC 結構規範技術問答｜腹板加勁板與側向扭轉挫屈",
        "url": "https://www.aisc.org/modern-steel/news/top-10-faqs-about-the-manual-2016-specification-part-one/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-083",
    "slug": "structure",
    "source": "original",
    "questionNo": 83,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震設計與結構系統",
    "question": "某平面構架分析結果顯示，首層初始側向勁度顯著低於上一層，但兩層估算的極限側向承載力接近。不引用任何特定規範的數值門檻，只談用語與力學含義，下列何者最適當？",
    "options": [
      "可辨識首層有相對偏軟的特徵，但僅憑勁度差不能說它承載力偏弱",
      "既然極限承載力接近，首層的初始勁度必定與上一層相同",
      "只要側向勁度較低，就能直接判定極限側向承載力較低",
      "軟層和弱層只是不同名稱，皆只比較樓層高度"
    ],
    "answer": 0,
    "solution": "側向勁度描述在一定變形範圍內力與位移的關係，側向強度則是承載能力，兩者不能互相代替。題設首層的勁度偏低，表現出相對偏軟的特徵；若要判定是否屬弱層，還需使用強度資料與適用判準。",
    "explanation": "側向勁度描述在一定變形範圍內力與位移的關係，側向強度則是承載能力，兩者不能互相代替。題設首層的勁度偏低，表現出相對偏軟的特徵；若要判定是否屬弱層，還需使用強度資料與適用判準。",
    "optionExplanations": [
      "正確：勁度與強度分別判讀，符合題設比較。",
      "相近的極限承載力可以對應不同的初始力－位移斜率。",
      "知道初始斜率並不知道整條曲線能達到的最大力。",
      "樓層高度可能影響行為，但不是兩用語唯一或共同的判定項。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FEMA P-749｜建築耐震設計概念：側向勁度及強度不規則",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-749-earthquake-resistant-design-concepts_112022.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-084",
    "slug": "structure",
    "source": "original",
    "questionNo": 84,
    "year": 0,
    "subject": "建築結構",
    "chapter": "傳力與結構韌性",
    "question": "概念性結構韌性檢核中，假設某根重力柱意外失去支承功能。若要判斷樓板及梁能否利用剩餘構件形成替代傳力路徑，下列哪個檢查最具直接關聯？",
    "options": [
      "確認失去功能的柱在完好時有足夠承載力即可",
      "只核對原設計的列柱總數，不必確認剩餘接頭",
      "永久刪除該柱原先分擔的重力載重後檢核其他柱",
      "檢查原重力是否能透過仍連續的構件及接頭重新分配，並核對其承載與變形能力"
    ],
    "answer": 3,
    "solution": "替代傳力的重點是原支承失效後，作用在樓板上的重力仍存在，得轉由其他構件送到有效支承。剩餘路徑須有可傳力的連續細部，沿途構件與接頭也必須能承受重新分配後的內力與變形。",
    "explanation": "替代傳力的重點是原支承失效後，作用在樓板上的重力仍存在，得轉由其他構件送到有效支承。剩餘路徑須有可傳力的連續細部，沿途構件與接頭也必須能承受重新分配後的內力與變形。",
    "optionExplanations": [
      "完好工況中的柱容量，不等於該柱失效後的整體抵抗能力。",
      "構件數量多不一定代表有可靠的連續傳力路徑。",
      "失去柱並不會移除原來的樓板自重和應計重力。",
      "正確：同時核對路徑連續性、承載及變形，才回答能否重新分配重力的問題。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NIST｜降低建築連續倒塌可能性的設計方法",
        "url": "https://www.nist.gov/publications/best-practices-reducing-potential-progressive-collapse-buildings"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-081",
    "slug": "environment",
    "source": "original",
    "questionNo": 81,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築聲學",
    "question": "兩間相鄰會議室的隔間已施工到樓板底，門縫也已查無明顯漏聲，說話聲卻仍容易傳到隔壁。測試時暫時隔離兩室共用的回風路徑，隔壁的語音聲明顯下降。哪項措施最對症？",
    "options": [
      "檢討兩室間回風路徑，採能維持設計通風量的聲學隔離做法",
      "只在說話者背後增加牆面吸音材，不處理回風路徑",
      "只加厚兩室間實牆，保持回風氣路不變",
      "再量一次兩室的照度，依亮度調高送風量"
    ],
    "answer": 0,
    "solution": "隔牆直接透射只是房間間的一條傳音路徑。題設隔離共用回風後聲音下降，指向回風開口或管路的旁通傳音；應針對這條聲路做隔離設計，同時查核修改後仍能維持所需回風量。",
    "explanation": "隔牆直接透射只是房間間的一條傳音路徑。題設隔離共用回風後聲音下降，指向回風開口或管路的旁通傳音；應針對這條聲路做隔離設計，同時查核修改後仍能維持所需回風量。",
    "optionExplanations": [
      "正確：改善實測顯示的主要聲路，並保留設備必要功能。",
      "吸音可降低室內反射聲，但未直接切斷已找到的傳聲氣路。",
      "增加牆厚未必改善聲音繞過隔牆的路徑。",
      "照度無法鑑別這個聲學問題，增加送風量也不是聲路隔離。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 GSA｜建築健康與房間間風管傳音",
        "url": "https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/health/buildings-and-health"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-082",
    "slug": "environment",
    "source": "original",
    "questionNo": 82,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築聲學",
    "question": "樓上住戶步行及拖曳椅子時，樓下清楚聽到撞擊聲；兩戶間的空氣傳聲並非本次重點。若上層地坪正要重做，何者是最直接降低硬面層把撞擊振動傳入樓板的設計？",
    "options": [
      "只把上層牆面做成光滑硬面",
      "使上層面層透過適用彈性墊層與結構樓板分隔，避免邊緣剛性短路",
      "在上層窗簾加厚，不改地坪系統",
      "在上層地坪做更多剛性固定點，把面層直接鎖到樓板"
    ],
    "answer": 1,
    "solution": "腳步或拖椅使地坪直接受撞擊，振動可經樓板與相連構件傳播。適當的彈性墊層能減少傳至結構板的撞擊振動；邊緣、固定件等若形成剛性連接，則可能繞過墊層而削弱改善效果。",
    "explanation": "腳步或拖椅使地坪直接受撞擊，振動可經樓板與相連構件傳播。適當的彈性墊層能減少傳至結構板的撞擊振動；邊緣、固定件等若形成剛性連接，則可能繞過墊層而削弱改善效果。",
    "optionExplanations": [
      "牆面表面處理並未減少撞擊進入樓板。",
      "正確：面層與樓板彈性隔離對準結構振動路徑。",
      "窗簾可改變室內吸音，不能取代地坪抗衝擊傳聲細部。",
      "越多剛性貫通連接，越可能形成繞過彈性層的傳振路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "加拿大國家研究委員會 NRC｜樓板衝擊音、彈性表層與浮式地坪",
        "url": "https://nrc-publications.canada.ca/eng/view/ft/?id=c7cbd4a9-e310-4139-88aa-d2d559eeebf2#page=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-083",
    "slug": "environment",
    "source": "original",
    "questionNo": 83,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與視環境",
    "question": "室內選材室試裝兩種 LED，產品的相關色溫相同，工作面照度也相同，但特定紅色樣板在兩種光源下看起來有明顯差異。哪項判讀合理？",
    "options": [
      "相關色溫相同，兩種光源的光譜一定完全相同",
      "只要工作面照度相同，各種表面的顏色就一定一樣",
      "光源可有近似的白光色調但不同的光譜與顯色表現，應檢查顯色資料並比較實樣",
      "樣板顏色不同表示其中一種光源一定有較高的耗電量"
    ],
    "answer": 2,
    "solution": "相關色溫描述光源白光的冷暖外觀，照度則表示落到表面的光量；兩者都不能完整描述光譜。不同光譜即使有相同相關色溫，仍可能改變物體各顏色的呈現，所以應補看顯色資料及實物效果。",
    "explanation": "相關色溫描述光源白光的冷暖外觀，照度則表示落到表面的光量；兩者都不能完整描述光譜。不同光譜即使有相同相關色溫，仍可能改變物體各顏色的呈現，所以應補看顯色資料及實物效果。",
    "optionExplanations": [
      "不同光譜有可能產生近似白光色調。",
      "照度不包含完整光譜，不能保證物體顯色相同。",
      "正確：用顯色指標和實樣核對，直接對應題設現象。",
      "僅由樣板的顯色差異不能推出用電量高低。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 DOE｜LED 色溫、光譜及顯色特性",
        "url": "https://www.energy.gov/sites/prod/files/2016/08/f33/led-color-characteristics-factsheet.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-084",
    "slug": "environment",
    "source": "original",
    "questionNo": 84,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與視環境",
    "question": "教室的桌面平均照度已符合設計，但坐在後排的人直視前方時，視野內的裸露 LED 發光點仍十分刺眼。題設已排除白板鏡面反射。若需兼顧原工作面照度，最針對此問題的設計動作是什麼？",
    "options": [
      "只提高裸露發光點的亮度，讓平均照度更高",
      "只換成相同亮度但不同色溫的光源，不調整可見發光面",
      "只在後排增加一盞同型裸露燈具",
      "改善燈具遮光或配光，減少坐姿視線方向可見的高亮度，再驗證桌面照度"
    ],
    "answer": 3,
    "solution": "桌面平均照度量的是工作面接收到的光，不代表坐姿視野內沒有過亮光源。題設眩光來自直接看見裸露發光點，應控制視線方向的發光面亮度或遮光，調整後再核對桌面照度與分布。",
    "explanation": "桌面平均照度量的是工作面接收到的光，不代表坐姿視野內沒有過亮光源。題設眩光來自直接看見裸露發光點，應控制視線方向的發光面亮度或遮光，調整後再核對桌面照度與分布。",
    "optionExplanations": [
      "提高發光點亮度未對症，還可能加重直接眩光。",
      "色溫不同不等於降低該觀看方向的亮度。",
      "增加同型裸露光源可能新增視野中的高亮度來源。",
      "正確：針對直接眩光的來源改善配光或遮光，並同步保留工作照明。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 DOE｜學校照明設計指引：直接眩光及照度",
        "url": "https://www.energy.gov/sites/default/files/2024-12/lighting-spec-guidance-school_nov24.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-085",
    "slug": "environment",
    "source": "original",
    "questionNo": 85,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與衛生設備",
    "question": "某清洗水槽的給水軟管末端長期泡在污水中。若上游供水突然降壓，且軟管內水路連通，哪種改造在原理上能切斷這條直接的倒虹吸路徑？",
    "options": [
      "將給水出口固定在最高可能溢流水位之上，保留符合設計的有效空氣間隙",
      "把軟管伸到槽底，避免管口碰到空氣",
      "只增大槽的排水口，但仍讓管口淹沒",
      "把管子外面包覆保溫材，維持既有管口位置"
    ],
    "answer": 0,
    "solution": "給水管口沒入污水時，形成供水與污染液體直接相通的水路；供水降壓可能把污染液倒吸進去。保持給水口與受水容器溢流水位間的有效空氣間隙，可切斷連續液體路徑；實際尺寸按適用規定設計。",
    "explanation": "給水管口沒入污水時，形成供水與污染液體直接相通的水路；供水降壓可能把污染液倒吸進去。保持給水口與受水容器溢流水位間的有效空氣間隙，可切斷連續液體路徑；實際尺寸按適用規定設計。",
    "optionExplanations": [
      "正確：維持給水口與污染液之間的空氣間隙，直接中斷虹吸水路。",
      "將管口放更深會保留甚至加重浸沒情況。",
      "排水能力增加並不保證任何工況都維持供水口不浸沒。",
      "外包保溫不會消除給水口與污水的直接連通。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA｜給水交叉連接控制手冊：倒流防止與空氣間隙",
        "url": "https://www.epa.gov/sites/default/files/2015-09/documents/epa816r03002_0.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-086",
    "slug": "environment",
    "source": "original",
    "questionNo": 86,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與衛生設備",
    "question": "浴室平時沒有臭味，但同支排水系統的大流量器具一排水，地排存水彎便冒出吸氣聲且水封隨即明顯降低。已排除乾涸及管件漏水，實測該處排水管出現短暫負壓。應優先複查哪一系統？",
    "options": [
      "衛生器具的給水加壓設備",
      "排水通氣路徑是否通暢、配置是否能緩和存水彎附近的負壓",
      "屋頂雨水回收槽的容量",
      "排水管外包保溫材的導熱係數"
    ],
    "answer": 1,
    "solution": "存水彎靠積留的一段水阻隔管內氣體。當同一排水系統流動造成短暫負壓，水封可能被吸走；通氣路徑能補入空氣並緩和壓力變動，應優先查核通氣管是否受阻與配置是否適當。",
    "explanation": "存水彎靠積留的一段水阻隔管內氣體。當同一排水系統流動造成短暫負壓，水封可能被吸走；通氣路徑能補入空氣並緩和壓力變動，應優先查核通氣管是否受阻與配置是否適當。",
    "optionExplanations": [
      "增減給水壓力並不是修復排水管通氣路徑。",
      "正確：症狀及負壓量測都指向通氣不足或受阻，應直接核對。",
      "雨水槽容量不能解釋題設同支衛生排水管的壓力變動。",
      "管外保溫性能不會填補負壓所需的補氣路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "內政部國土管理署｜建築物給水排水設備設計技術規範",
        "url": "https://www.nlma.gov.tw/ch/legislation/law%26regusw/1487"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-087",
    "slug": "environment",
    "source": "original",
    "questionNo": 87,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "換氣與室內空氣",
    "question": "某有異味的清掃間與走廊有門縫相通。門關閉，其他擾動可忽略；設計希望空氣由走廊進清掃間後，再由清掃間獨立排往室外。以兩空間的靜壓關係判斷，何者符合這個方向？",
    "options": [
      "保持清掃間對走廊正壓，使異味更容易被留在房內",
      "只提高房內循環風扇轉速，不論兩側壓差",
      "保持清掃間壓力低於走廊，使門縫平均氣流流入清掃間",
      "不論壓差方向，只要門縫存在就能保證氣流進清掃間"
    ],
    "answer": 2,
    "solution": "在題設其他擾動可忽略時，門縫的氣流受兩側靜壓差驅動，從高壓側流向低壓側。使清掃間對走廊維持負壓，門縫平均氣流會由走廊進房，再由設計的獨立排風路徑帶走。",
    "explanation": "在題設其他擾動可忽略時，門縫的氣流受兩側靜壓差驅動，從高壓側流向低壓側。使清掃間對走廊維持負壓，門縫平均氣流會由走廊進房，再由設計的獨立排風路徑帶走。",
    "optionExplanations": [
      "清掃間對走廊正壓，反而會經縫隙向走廊送氣。",
      "房內循環並不直接確立相鄰空間的壓差及進氣方向。",
      "正確：此壓差建立題設所要的門縫流向。",
      "門縫是流路，壓差的符號才影響平均流向。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 CDC｜建築通風：空間壓差與氣流方向",
        "url": "https://www.cdc.gov/infection-control/hcp/environmental-control/air.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-088",
    "slug": "environment",
    "source": "original",
    "questionNo": 88,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "通風與燃燒安全",
    "question": "氣密住宅內有依靠自然抽力排煙的燃氣設備。廚房強力排油煙機開啟時，量得室內相對室外更負壓，且原本正常的排煙出現倒灌。假設設備本身沒有故障，哪項判斷最符合現象？",
    "options": [
      "室內負壓會加強自然抽力，因此不可能造成倒灌",
      "加大廚房排風量通常能直接消除由負壓引起的倒灌",
      "這與補風無關，只須改變室內溫控設定",
      "排風缺乏補風可使室內過度負壓，抵消自然排煙驅動力；應停用有倒灌的設備並由合格人員檢查補風與排煙"
    ],
    "answer": 3,
    "solution": "大流量機械排風若沒有足夠補風，室內可能比室外明顯負壓。對依靠自然抽力的排煙設備，此壓差可削弱預期排煙方向，甚至使煙氣倒流室內；不可把正常運轉的證據只建立在排油煙機關閉時。",
    "explanation": "大流量機械排風若沒有足夠補風，室內可能比室外明顯負壓。對依靠自然抽力的排煙設備，此壓差可削弱預期排煙方向，甚至使煙氣倒流室內；不可把正常運轉的證據只建立在排油煙機關閉時。",
    "optionExplanations": [
      "負壓的作用方向可能和自然排煙所需方向相反。",
      "補風不變時加大排風，可能使室內負壓更明顯。",
      "室溫設定不是排風與補風不平衡的直接修正手段。",
      "正確：機制和處置均吻合，且不能在倒灌未排除時繼續使用不安全設備。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 PNNL Building America｜廚房排風、補風與燃燒煙氣倒灌",
        "url": "https://basc.pnnl.gov/resource-guides/kitchen-exhaust-retrofit-duct-guide"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-069",
    "slug": "construction",
    "source": "original",
    "questionNo": 69,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土地坪施工",
    "question": "新澆混凝土地坪表面看似開始變乾，但試作剖面顯示下層仍在泌水。施工班此時用鏝刀反覆硬鏝收光，使表面很早緻密化。哪項最能解釋之後可能出現的淺層剝離？",
    "options": [
      "表層過早封閉，使仍往上移動的水與空氣滯留於表層下方而形成薄弱面",
      "地坪收光後自然把鋼筋拉到表面",
      "泌水停滯必然造成整片地坪底部土壤流失",
      "鏝刀令表層水泥完全停止水化，與下層是否仍在泌水無關"
    ],
    "answer": 0,
    "solution": "硬鏝使近表層提早密實時，下層尚在上升的泌水和空氣可能被困於薄表層之下，埋下分離弱面。判斷收光時機不能只看表面因蒸發而暫時顯乾，也要依試作、施工條件和材料狀況確認。",
    "explanation": "硬鏝使近表層提早密實時，下層尚在上升的泌水和空氣可能被困於薄表層之下，埋下分離弱面。判斷收光時機不能只看表面因蒸發而暫時顯乾，也要依試作、施工條件和材料狀況確認。",
    "optionExplanations": [
      "正確：說明表面封閉與下層尚在泌水為何共同增加剝離風險。",
      "題設是表層下方的泌水問題，沒有鋼筋被鏝刀牽引的機制。",
      "表層泌水受阻不能推出施工面以下土壤遭沖失。",
      "問題是水和空氣受困及界面薄弱，不是水化完全停止。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NRMCA CIP 20｜鏝光混凝土表層剝離",
        "url": "https://www.nrmca.org/wp-content/uploads/2021/01/20pr.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-070",
    "slug": "construction",
    "source": "original",
    "questionNo": 70,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土地坪施工",
    "question": "室外現澆混凝土鋪面依設計設置鋸切收縮縫。承包商擔心太早鋸切會使切口邊緣崩散，但延後又可能使其他位置先出現裂縫。以下對切縫時機的判斷何者正確？",
    "options": [
      "一定等到混凝土達設計齡期才鋸，才能同時避免兩種情況",
      "應在混凝土已有足夠強度避免過度崩邊、但尚未因拘束形成非計畫裂縫的時段切縫",
      "越早越好，即使鋸切明顯拉掉骨材也不須調整",
      "收縮縫只供美觀，只要切口位置準確，早晚不影響控制裂縫"
    ],
    "answer": 1,
    "solution": "鋸切收縮縫藉著預先形成較弱截面，引導收縮裂縫在指定位置發展。太早時混凝土尚不能承受切削，容易沿切口崩散；太晚時板已可能在其他位置先裂。可施工時段須依用料、環境及切割工法判斷。",
    "explanation": "鋸切收縮縫藉著預先形成較弱截面，引導收縮裂縫在指定位置發展。太早時混凝土尚不能承受切削，容易沿切口崩散；太晚時板已可能在其他位置先裂。可施工時段須依用料、環境及切割工法判斷。",
    "optionExplanations": [
      "若一直等到設計齡期，混凝土可能早已在預定縫外開裂。",
      "正確：兼顧切口品質與引導裂縫的兩個時間界線。",
      "過度崩邊是應查核切削時機或設備的訊號，不宜忽略。",
      "切縫時機會影響預設薄弱面能否先於隨機裂縫形成。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜混凝土鋪面接縫與鋸切時機技術指南",
        "url": "https://www.fhwa.dot.gov/pavement/ta504030.pdf#page=32"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-071",
    "slug": "construction",
    "source": "original",
    "questionNo": 71,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼柱底板施工",
    "question": "一根鋼柱按圖以底板下的灌漿層傳遞壓力至混凝土墩。柱位與標高都合格，但灌漿後查見底板中間有明顯未填滿的空腔。就題設的承壓傳力，最合理的判斷是什麼？",
    "options": [
      "標高合格即代表底板全幅承壓符合設計",
      "底板厚度不變，空腔就不影響有效承壓",
      "空腔可能減少有效承壓面，使壓力集中於有支承處，應按核准程序查明與處置",
      "直接再緊上部全部螺帽，即能證明底板以下灌漿完整"
    ],
    "answer": 2,
    "solution": "柱底承壓路徑由底板經灌漿層進入混凝土墩。柱位、標高合格與底部承壓接觸完整是不同查驗事項；若中央有明顯空腔，原假設的承壓面可能未形成，應核對缺陷範圍及對設計的影響。",
    "explanation": "柱底承壓路徑由底板經灌漿層進入混凝土墩。柱位、標高合格與底部承壓接觸完整是不同查驗事項；若中央有明顯空腔，原假設的承壓面可能未形成，應核對缺陷範圍及對設計的影響。",
    "optionExplanations": [
      "幾何位置查驗不能證明底板下方已灌實。",
      "板厚不會消除下方缺少接觸的情形。",
      "正確：直接對應有效承壓面及局部傳力風險。",
      "螺帽鎖緊不能驗證灌漿填充，更不能直接代替核准修補。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜鋼柱底板、錨桿及灌漿細部技術問答",
        "url": "https://www.aisc.org/aisc/solutions-center/engineering-faqs/7-anchor-rods-base-plates-and-embedded-plates/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-072",
    "slug": "construction",
    "source": "original",
    "questionNo": 72,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "後置錨栓施工",
    "question": "混凝土上的後置黏著式錨栓，其核准安裝方式要求鑽孔後依產品程序清孔。查驗見孔口周圍乾淨，但孔內仍有可見鑽粉，尚未注膠。應如何處理？",
    "options": [
      "只擦乾淨孔口，孔內鑽粉可幫助填滿間隙",
      "增加注膠量就能取代清孔",
      "改用較短錨栓以避免碰到粉塵，不需重新審查",
      "暫不注膠，依該產品及核准鑽孔工法的程序清除孔內粉塵並複查"
    ],
    "answer": 3,
    "solution": "黏著錨栓須在符合認可條件的孔壁上建立黏結，孔內粉塵可能介入黏著劑與混凝土的界面。清孔方法須與實際產品及鑽孔工法相符，不能把孔口整潔或增加膠量當成孔內處理完成的證據。",
    "explanation": "黏著錨栓須在符合認可條件的孔壁上建立黏結，孔內粉塵可能介入黏著劑與混凝土的界面。清孔方法須與實際產品及鑽孔工法相符，不能把孔口整潔或增加膠量當成孔內處理完成的證據。",
    "optionExplanations": [
      "孔口外觀無法證明孔壁與孔底沒有殘粉。",
      "多注膠不等於清除黏結界面的粉塵。",
      "縮短錨栓變更埋設條件，而且仍未修正孔內清潔。",
      "正確：在可修正階段按核准方式清孔，才符合題設條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Simpson Strong-Tie｜黏著式錨栓原廠安裝與清孔指引",
        "url": "https://www.strongtie.com/products/anchoring-systems/technical-notes/anchoring-adhesives/installation-instructions"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-073",
    "slug": "construction",
    "source": "original",
    "questionNo": 73,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防火區劃施工",
    "question": "一支塑膠排水管穿過防火區劃樓板。核准的貫穿防火填塞系統對管材、開孔環形間隙及填塞構成有適用範圍；現場間隙超過該範圍。若不直接推定任何補法等效，最適當的作法是什麼？",
    "options": [
      "停止封閉該處，由設計與查驗流程確認有適用的受測系統或經核准處理，再按細部施工",
      "只把同品牌的密封膠加厚，不必再核對核准範圍",
      "填入耐燃的任一種棉材後即可視為樓板原耐火性能已恢復",
      "沿用原系統，只要管徑相同便可忽略開孔間隙"
    ],
    "answer": 0,
    "solution": "防火填塞是貫穿物、基材、環形間隙、填塞材料及施工細部共同作用的受測系統，不是只看表面膠材。實際開孔超出適用範圍，不能自動沿用原性能結論，應先比對有適用的細部或依專案核准處理。",
    "explanation": "防火填塞是貫穿物、基材、環形間隙、填塞材料及施工細部共同作用的受測系統，不是只看表面膠材。實際開孔超出適用範圍，不能自動沿用原性能結論，應先比對有適用的細部或依專案核准處理。",
    "optionExplanations": [
      "正確：先查適用範圍，再按核准方式施工，避免把偏差遮蔽。",
      "同品牌與更厚用量都不能單獨證明已超出範圍的構造有相同性能。",
      "材料的耐燃特性不等於整個樓板貫穿構造通過耐火試驗。",
      "管徑相同只滿足一個條件，並未消除間隙超限。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UL Solutions｜貫穿防火填塞與系統適用範圍",
        "url": "https://www.ul.com/thecodeauthority/knowledgecenter/beyond-installation-challenges-passive-fire-protection-compliance"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-074",
    "slug": "construction",
    "source": "original",
    "questionNo": 74,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工架查驗",
    "question": "外牆施工架架腳下方局部填土經雨水軟化，部分底板已有不均勻下陷，作業平台仍未投入使用。只就架腳支承安全，哪一項最適當？",
    "options": [
      "先調整上部踏板高低，把沉陷視為行走問題",
      "維持停用，請合格人員重新查核地基、墊材與架體穩定，處理並查驗合格後再用",
      "將施工材料集中堆在下陷側，把腳座壓到穩定位置",
      "只確認架體鋼材有合格證明，就可忽略場地支承"
    ],
    "answer": 1,
    "solution": "支承式施工架須把載重可靠地傳給平整、穩定而不易沉陷的地基。已發生不均勻下陷時，即使架體材料完好，整體也可能傾斜或受力重新分配；應維持停用，按安全程序處理地基及支承並重新查驗。",
    "explanation": "支承式施工架須把載重可靠地傳給平整、穩定而不易沉陷的地基。已發生不均勻下陷時，即使架體材料完好，整體也可能傾斜或受力重新分配；應維持停用，按安全程序處理地基及支承並重新查驗。",
    "optionExplanations": [
      "調踏板只改表面高低，沒有解決架腳的支承異常。",
      "正確：對準地基、墊材及架體三者，並把查驗放在使用前。",
      "堆載可能加劇軟地沉陷，不能作為穩定驗證。",
      "鋼材合格並不能保證下部地基可承載。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA｜施工架腳座及基礎支承解釋",
        "url": "https://www.osha.gov/laws-regs/standardinterpretations/2000-08-01-1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-075",
    "slug": "construction",
    "source": "original",
    "questionNo": 75,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "機電施工查驗",
    "question": "送風管轉接段將被保溫及天花遮蔽。合約要求複驗風管漏氣，規定試段所有不受測開口須封妥並於指定壓力取值；首次試驗未通過，已查到兩處接縫漏氣。下道工序應如何安排？",
    "options": [
      "用較厚保溫棉完整包住，作為接縫密封的替代",
      "以設備啟動測試取代漏氣複驗，風機能轉即可",
      "先依核准材料修補可見漏點，再在規定試驗條件下複測，合格才遮蔽",
      "先完成天花，之後用目視檢查風口外觀代替漏氣數據"
    ],
    "answer": 2,
    "solution": "風管接縫密封與外側保溫功能不同；風機運轉也不能證明試段在指定壓力下的漏氣量。既已定位漏點，應趁接縫可接近時修補，並保持相同試驗邊界及指定壓力確認結果，再做後續遮蔽。",
    "explanation": "風管接縫密封與外側保溫功能不同；風機運轉也不能證明試段在指定壓力下的漏氣量。既已定位漏點，應趁接縫可接近時修補，並保持相同試驗邊界及指定壓力確認結果，再做後續遮蔽。",
    "optionExplanations": [
      "保溫層不是題設已核准的風管接縫密封工法。",
      "風機可啟動不能提供規定壓力下試段的漏氣量。",
      "正確：把修補和在可接近狀態下的客觀複驗置於遮蔽前。",
      "風口外觀不能量測天花內風管接縫漏氣。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 DOE｜Building America 風管密封與粗裝階段測漏",
        "url": "https://www.energy.gov/sites/prod/files/2013/11/f5/cold_climate_guide_40percent.pdf#page=116"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-076",
    "slug": "construction",
    "source": "original",
    "questionNo": 76,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "玻璃工程",
    "question": "一樘固定式玻璃帷幕採機械槽口支承，核准細部指定底邊靠承重墊塊坐落在框上。施工人員打算省去墊塊，讓玻璃底緣直接落在鋁槽。何者最能說明為何不能這樣替代？",
    "options": [
      "承重墊塊的唯一用途是遮蔽接縫顏色",
      "玻璃越貼緊鋁槽就越能包容框體變形",
      "只要是強化玻璃，玻璃邊緣就不需要避免硬接觸",
      "墊塊讓玻璃自重由指定位置傳給框體並保留間隙，直接硬接觸會增加邊緣局部受力風險"
    ],
    "answer": 3,
    "solution": "此機械槽口系統的承重墊塊按核准位置支承玻璃自重，並讓玻璃與框體保持必要間隙。玻璃若直接坐在鋁槽，安裝公差或框體變形可造成邊緣局部接觸受力，不能視為等效支承。",
    "explanation": "此機械槽口系統的承重墊塊按核准位置支承玻璃自重，並讓玻璃與框體保持必要間隙。玻璃若直接坐在鋁槽，安裝公差或框體變形可造成邊緣局部接觸受力，不能視為等效支承。",
    "optionExplanations": [
      "墊塊是承重及維持間隙的構件，不是裝飾材料。",
      "減少間隙可能使框體變形時更易發生邊緣碰觸。",
      "強化不代表玻璃邊緣可忽略硬接觸與支承規定。",
      "正確：指出指定的自重路徑與防止局部接觸應力兩項目的。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NGA｜GANA 玻璃安裝手冊：承重墊塊、邊緣與間隙",
        "url": "https://www.glass.org/sites/default/files/2023-01/GANA_Glazing_Manual_2022_pw.pdf#page=99"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-085",
    "slug": "structure",
    "source": "original",
    "questionNo": 85,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土剪力",
    "question": "一根鋼筋混凝土梁已出現典型斜向剪力裂縫。若採簡化桁架模型，並假設垂直箍筋穿過裂縫且兩端有效錨定，哪項最能描述箍筋的角色？",
    "options": [
      "以受拉跨接斜裂縫，與混凝土斜向壓力路徑共同傳遞剪力",
      "作為唯一的斜向受壓構件，以此完全取代混凝土",
      "只作用於梁跨中的彎曲受拉區，與斜裂縫無關",
      "箍筋只在澆置前定位主筋，梁硬化後不再受力"
    ],
    "answer": 0,
    "solution": "斜向裂縫出現後，穿越裂縫且錨定有效的箍筋可藉拉力連接裂縫兩側。在簡化桁架模型中，箍筋是受拉腹桿，混凝土提供斜向壓桿，兩者配合其他構件維持剪力的傳遞。",
    "explanation": "斜向裂縫出現後，穿越裂縫且錨定有效的箍筋可藉拉力連接裂縫兩側。在簡化桁架模型中，箍筋是受拉腹桿，混凝土提供斜向壓桿，兩者配合其他構件維持剪力的傳遞。",
    "optionExplanations": [
      "正確：正確對應跨越裂縫的箍筋拉力和混凝土斜壓路徑。",
      "模型中的斜壓桿由混凝土提供，不能由垂直箍筋完全取代。",
      "箍筋主要的剪力工作與斜裂縫直接有關，不只視作跨中彎曲筋。",
      "定位是施工功能之一，不能抹除硬化構件中的受力用途。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "德州大學 Center for Transportation Research｜混凝土剪力與扭力設計模型研究",
        "url": "https://library.ctr.utexas.edu/digitized/texasarchive/phase1/248-2-ctr.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-086",
    "slug": "structure",
    "source": "original",
    "questionNo": 86,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土錨定",
    "question": "一根梁的直線受拉鋼筋須在某控制斷面發展設計拉力。假設沒有彎鉤、端頭或其他替代錨定，若鋼筋過了該控制斷面後很快截斷，提供的有效黏結長度不足，最直接的疑慮是什麼？",
    "options": [
      "鋼筋截面不變，便必然可在控制斷面發展設計拉力",
      "鋼筋與混凝土之間可能先滑移或發生黏結破壞，使控制斷面無法發揮所需拉力",
      "直線筋截短只會讓重量減少，不影響受力",
      "只要混凝土外觀沒有裂縫，就能證明錨定足夠"
    ],
    "answer": 1,
    "solution": "控制斷面的鋼筋拉力須沿伸入混凝土的有效長度，經黏結逐步傳遞給周圍混凝土。若黏結長度不夠，可能還沒發展所需拉力便先滑移或破壞；這是錨定問題，不能只看鋼筋本身的截面或材料強度。",
    "explanation": "控制斷面的鋼筋拉力須沿伸入混凝土的有效長度，經黏結逐步傳遞給周圍混凝土。若黏結長度不夠，可能還沒發展所需拉力便先滑移或破壞；這是錨定問題，不能只看鋼筋本身的截面或材料強度。",
    "optionExplanations": [
      "鋼筋本身能承擔的拉力，並不等於黏結能傳遞同樣的力。",
      "正確：指出黏結失效可能先於發展設計拉力。",
      "截短有效錨定長度直接影響傳力。",
      "表面外觀不足以證明埋入區的有效錨定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國混凝土學會 ACI CT-25｜混凝土術語：鋼筋伸展長度",
        "url": "https://www.concrete.org/portals/0/files/pdf/ACI_Concrete_Terminology.pdf#page=23"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-087",
    "slug": "structure",
    "source": "original",
    "questionNo": 87,
    "year": 0,
    "subject": "建築結構",
    "chapter": "平板與柱接合",
    "question": "一座鋼筋混凝土無梁平板由柱直接支承，檢核發現內柱周邊出現可能的局部沖切破壞面。只問破壞機制及其位置，下列哪一種判讀最合理？",
    "options": [
      "這是整片樓板只沿跨中單一彎曲截面形成的機制",
      "這是柱身軸力降伏，與柱周樓板無關",
      "這是柱反力集中造成柱周板厚範圍內的雙向剪力破壞",
      "這是張力鋼筋的溫度伸長，均勻發生於全板"
    ],
    "answer": 2,
    "solution": "無梁平板把重力直接送入柱，柱反力集中在柱板接合處，附近樓板須沿包圍柱的周界傳遞剪力。沖切是該處三維的局部剪力破壞，不能用跨中單純彎曲是否合格代替查核。",
    "explanation": "無梁平板把重力直接送入柱，柱反力集中在柱板接合處，附近樓板須沿包圍柱的周界傳遞剪力。沖切是該處三維的局部剪力破壞，不能用跨中單純彎曲是否合格代替查核。",
    "optionExplanations": [
      "跨中彎曲和柱周沖切位置與受力機制不同。",
      "題設破壞面位於柱周樓板，不應視為柱材軸力降伏。",
      "正確：指出集中柱反力及包圍柱的局部雙向剪力機制。",
      "題設與均勻溫度伸長無關。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國混凝土學會 ACI｜雙向樓板柱板接合剪力補強指南",
        "url": "https://www.concrete.org/store/productdetail.aspx?Format=DOWNLOAD&ItemID=421120&Language=English&Units=US_Units"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-088",
    "slug": "structure",
    "source": "original",
    "questionNo": 88,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土扭力",
    "question": "一根鋼筋混凝土邊梁須抵抗由偏置托件引入、不能從整體平衡中省略的扭矩。採開裂後空間桁架類比時，下列哪一組配筋最符合扭力傳遞機理？",
    "options": [
      "只加密梁底中央的縱向鋼筋，其他面完全不設傳力鋼筋",
      "僅配置梁中央的一根縱向鋼筋做為扭轉軸",
      "只加單側開口橫筋，忽略截面其他面的扭力傳遞",
      "設置有效錨定的封閉橫向箍筋，並配合沿截面周邊配置的縱向鋼筋"
    ],
    "answer": 3,
    "solution": "扭轉會在截面周邊形成環繞的剪流。開裂後的空間桁架以周邊縱筋與封閉箍筋承擔拉力分量，以混凝土斜壓路徑承擔壓力分量；單靠某一面或截面中心的鋼筋無法形成同樣的閉合路徑。",
    "explanation": "扭轉會在截面周邊形成環繞的剪流。開裂後的空間桁架以周邊縱筋與封閉箍筋承擔拉力分量，以混凝土斜壓路徑承擔壓力分量；單靠某一面或截面中心的鋼筋無法形成同樣的閉合路徑。",
    "optionExplanations": [
      "梁底局部縱筋不足以承接其他面的扭力分量。",
      "中心縱筋不提供題設模型所需的周邊環繞路徑。",
      "單側開口橫筋不構成此模型所需的封閉橫向傳力。",
      "正確：封閉橫筋與周邊縱筋能與混凝土斜壓路徑共同作用。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "德州大學 Center for Transportation Research｜混凝土剪力與扭力設計模型研究",
        "url": "https://library.ctr.utexas.edu/digitized/texasarchive/phase1/248-2-ctr.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-089",
    "slug": "structure",
    "source": "original",
    "questionNo": 89,
    "year": 0,
    "subject": "建築結構",
    "chapter": "預力混凝土",
    "question": "比較甲廠製先拉式預力構件，與乙以永久端錨施力的後拉式混凝土構件。只比較初始預力如何傳入已達所需強度的混凝土，不討論後續灌漿。哪項正確？",
    "options": [
      "甲放張後以鋼材與混凝土的黏結逐步傳力；乙張拉後主要由永久端錨把預力引入構件",
      "甲和乙均仰賴永久端錨在放張後把力直接傳給構件",
      "甲由端錨傳力；乙只有灌漿硬化後才可能受到預力",
      "甲乙均直到構件發生彎曲裂縫後才開始有預力"
    ],
    "answer": 0,
    "solution": "先拉法先張拉鋼材，再澆置並待混凝土達所需強度；放張後，鋼材沿傳遞長度藉黏結把力送入混凝土。後拉法是在混凝土硬化後張拉鋼材，鎖定時由永久端錨把力導入構件，初始傳力不必等灌漿硬化。",
    "explanation": "先拉法先張拉鋼材，再澆置並待混凝土達所需強度；放張後，鋼材沿傳遞長度藉黏結把力送入混凝土。後拉法是在混凝土硬化後張拉鋼材，鎖定時由永久端錨把力導入構件，初始傳力不必等灌漿硬化。",
    "optionExplanations": [
      "正確：同時正確區分先拉的黏結傳力與後拉的初始端錨傳力。",
      "題設先拉構件不由永久端錨對成品承擔這項傳力。",
      "混淆先拉機制；後拉鎖定時端錨已能引入預力。",
      "預力施加不以外荷載先造成彎曲開裂為前提。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA PDDM 第 10 章｜先拉式與後拉式預力傳遞",
        "url": "https://highways.dot.gov/sites/fhwa.dot.gov/files/Chapter_10_2.pdf#page=43"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-090",
    "slug": "structure",
    "source": "original",
    "questionNo": 90,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震連梁與剪力牆",
    "question": "兩片相鄰的鋼筋混凝土剪力牆在各層以連梁連接。側力作用下，若連梁能傳遞兩牆間的垂直剪力，累積至牆腳後，最可能出現何種共同抵抗傾覆的機制？",
    "options": [
      "兩片牆完全不交換豎向力，仍與互不連接的牆相同",
      "連梁剪力令一側牆有附加壓力、另一側有附加拉力分量，牆距使兩者可形成抵抗傾覆的力偶",
      "兩片牆均因連梁得到同方向等大的附加壓力，形成純力偶",
      "連梁只限制門洞寬度，並不改變兩牆受力"
    ],
    "answer": 1,
    "solution": "側移使連梁端部出現豎向剪力，連梁施於兩側牆體的力方向相反。沿樓層累積後，一牆的附加軸力偏壓，另一牆偏拉；這對附加力與兩牆間距可共同抵抗一部分整體傾覆矩，並不表示任一牆的總軸力必為負。",
    "explanation": "側移使連梁端部出現豎向剪力，連梁施於兩側牆體的力方向相反。沿樓層累積後，一牆的附加軸力偏壓，另一牆偏拉；這對附加力與兩牆間距可共同抵抗一部分整體傾覆矩，並不表示任一牆的總軸力必為負。",
    "optionExplanations": [
      "忽略了連梁傳遞的相反向豎力。",
      "正確：正確描述由連梁剪力累積而來的牆肢力偶。",
      "同方向的兩個壓力有合力，不能構成題設的純力偶。",
      "可傳剪力的連梁已介入兩牆間的結構傳力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NIST NEHRP 技術指南｜現澆混凝土特殊結構牆與連梁",
        "url": "https://www.nist.gov/publications/nehrp-seismic-design-technical-brief-no-6-seismic-design-cast-place-concrete-special"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-091",
    "slug": "structure",
    "source": "original",
    "questionNo": 91,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震柱與填充牆",
    "question": "某鋼筋混凝土框架內的半高砌體填充牆，未留足以避免碰觸的分離空間。地震側移時填充牆限制柱下段的側向變形，只剩窗旁上方短段能明顯變形。哪個判斷最適當？",
    "options": [
      "因整根柱的混凝土高度沒變，柱內力完全不受填充牆影響",
      "填充牆只增加豎向自重，不可能改變柱的側向受力",
      "柱的有效變形段變短，可能形成短柱效應而增大局部剪力需求",
      "裸露段越短，所分配的側向剪力就必然越小"
    ],
    "answer": 2,
    "solution": "未分離的填充牆可能在地震側移時限制柱的一部分，使層間相對位移主要集中在較短的裸露段。短段側向剛性較高，可能吸引較多剪力並提高脆性剪壞風險；重點是實際受拘束的長度，不是全柱幾何高度。",
    "explanation": "未分離的填充牆可能在地震側移時限制柱的一部分，使層間相對位移主要集中在較短的裸露段。短段側向剛性較高，可能吸引較多剪力並提高脆性剪壞風險；重點是實際受拘束的長度，不是全柱幾何高度。",
    "optionExplanations": [
      "整體柱高不變，仍可能因局部拘束改變有效變形長度。",
      "填充牆可接觸柱並改變側向傳力，不只增加重量。",
      "正確：指出局部變形段縮短與剪力需求上升的可疑機制。",
      "同樣側移條件下，不能因裸露段較短就判定剪力必較小。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FEMA E-74｜填充牆與短柱效應",
        "url": "https://www.fema.gov/sites/default/files/2020-07/fema_earthquakes_reducing-the-risks-of-nonstructural-earthquake-damage-a-practical-guide-fema-e-74.pdf#page=20"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-092",
    "slug": "structure",
    "source": "original",
    "questionNo": 92,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震鋼構斜撐",
    "question": "比較一般細長斜撐和挫屈束制斜撐。針對挫屈束制斜撐設計上預期的往復拉壓行為，哪項敘述最適當？",
    "options": [
      "主要由外套承受全部軸力並反覆降伏，鋼芯只用於定位",
      "束制機構的目的在使鋼芯受壓時比一般細長桿更易整體挫屈",
      "鋼芯只在拉向受力，受壓時完全依賴另一根斜撐",
      "鋼芯主要承受往復軸力並可拉壓降伏，束制機構主要限制挫屈以維持穩定耗能"
    ],
    "answer": 3,
    "solution": "挫屈束制斜撐把軸力傳遞與抗挫屈功能分開：鋼芯承受往復軸力並可在拉、壓兩向降伏，束制機構抑制鋼芯的側向挫屈。由此提升往復耗能穩定性，而不是把外套當成主要軸力耗能件。",
    "explanation": "挫屈束制斜撐把軸力傳遞與抗挫屈功能分開：鋼芯承受往復軸力並可在拉、壓兩向降伏，束制機構抑制鋼芯的側向挫屈。由此提升往復耗能穩定性，而不是把外套當成主要軸力耗能件。",
    "optionExplanations": [
      "把外套與核心的主要受力任務顛倒。",
      "束制機構用以限制挫屈，不是促進挫屈。",
      "不能把挫屈束制斜撐當成僅能受拉的拉索。",
      "正確：正確區分核心的軸向耗能及束制機構的穩定功能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC 耐震規範解說｜挫屈束制斜撐軸力、束制及耗能原理",
        "url": "https://www.aisc.org/globalassets/aisc/publications/standards/aisc-341-16_june-2018.pdf#page=350"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-037",
    "slug": "law",
    "source": "original",
    "questionNo": 37,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築師業務與責任",
    "question": "建築師受委託完成一件大樓設計。圖面外觀意象清楚，也沒有發現違反建築法令的內容，但設備與材料說明過於含糊，營造業和設備廠商無法據以正確估價、施工。只依《建築師法》第 17 條，何者正確？",
    "options": [
      "設計書件還須使營造業及其他設備廠商得以正確估價並按照施工，僅符合法令仍不夠",
      "第 17 條只要求外觀意象清楚，細節應全部由施工單位自行補上",
      "取得建造執照後，該條關於設計內容足以估價施工的要求就不再適用",
      "僅在建築師同時受委託監造時，設計文件才需要達到可估價施工的程度"
    ],
    "answer": 0,
    "solution": "第 17 條對受委託設計的圖樣、說明書及其他書件有兩方面要求：除了符合相關建築法令，設計內容也要讓營造業與設備廠商能正確估價並據以施工。題設的書件欠缺第二項功能，不能只以外觀或合法性認定已達要求。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 17 條對受委託設計的圖樣、說明書及其他書件有兩方面要求：除了符合相關建築法令，設計內容也要讓營造業與設備廠商能正確估價並據以施工。題設的書件欠缺第二項功能，不能只以外觀或合法性認定已達要求。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "正確：完整涵蓋法令符合與估價施工兩項要求。",
      "條文對設計內容有明確功能要求，不是只交代外觀。",
      "第 17 條沒有以取得建照為免除書件要求的條件。",
      "此條規範受委託設計，不以兼任監造為前提。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築師法第 17 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築師法第 17 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070112&flno=17",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築師法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070112"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-038",
    "slug": "law",
    "source": "original",
    "questionNo": 38,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築師業務與責任",
    "question": "某五層建築依法屬供公眾使用，當地也有依法登記開業的相關專業技師。承辦建築師認為未超過五層，便可適用《建築師法》第 19 條中有關結構與設備專業工程的例外。何者正確？",
    "options": [
      "只要是五層以下，不論是否供公眾使用均適用例外",
      "題設不符合例外；相關專業工程應交由依法登記開業之專業技師辦理，建築師並負連帶責任",
      "專業技師承辦後，建築師即不再負該條規定的連帶責任",
      "只有六層以上且供公眾使用的建築才可能需交專業技師辦理"
    ],
    "answer": 1,
    "solution": "第 19 條列出的建物例外同時有樓層與用途條件，是五層以下且非供公眾使用，另有當地無專業技師的但書。題設雖為五層卻供公眾使用，且當地有專業技師，故仍適用交由專業技師辦理及建築師連帶責任的規定。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 19 條列出的建物例外同時有樓層與用途條件，是五層以下且非供公眾使用，另有當地無專業技師的但書。題設雖為五層卻供公眾使用，且當地有專業技師，故仍適用交由專業技師辦理及建築師連帶責任的規定。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "把須同時成立的樓層及用途條件拆成只看樓層。",
      "正確：正確排除題設不符合的例外，並保留連帶責任。",
      "專業技師辦理並不使建築師免除條文明定的連帶責任。",
      "把例外的反面誤寫成「六層以上並且供公眾使用」兩項缺一不可。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築師法第 19 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築師法第 19 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070112&flno=19",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築師法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070112"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-039",
    "slug": "law",
    "source": "original",
    "questionNo": 39,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築師業務與責任",
    "question": "業主委託建築師辦理建築物設計，雙方已口頭約定工作範圍及酬金，打算先開始設計，工程中再補簽書面。依《建築師法》第 22 條，哪個作法符合規定？",
    "options": [
      "開始工作後再用發票金額代替工作範圍約定",
      "先以口頭約定開始，書面在完工前補簽即可",
      "於辦理業務前與委託人以書面契約約定工作範圍及應收酬金，雙方共同遵守",
      "只要酬金以書面記載，工作範圍不在該條要求之內"
    ],
    "answer": 2,
    "solution": "第 22 條要求建築師受委託辦理業務時，事先和委託人以書面訂立契約，約定工作範圍及應收酬金並共同遵守。題設只有口頭約定，且打算事後補簽，與條文的書面及事前兩項要求均有落差。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 22 條要求建築師受委託辦理業務時，事先和委託人以書面訂立契約，約定工作範圍及應收酬金並共同遵守。題設只有口頭約定，且打算事後補簽，與條文的書面及事前兩項要求均有落差。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "發票不是事前約定範圍與酬金的書面契約。",
      "事後補簽不是該條要求的事前約定。",
      "正確：同時滿足時間、形式及契約內容要求。",
      "工作範圍與應收酬金兩項均應列入。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築師法第 22 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築師法第 22 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070112&flno=22",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築師法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070112"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-040",
    "slug": "law",
    "source": "original",
    "questionNo": 40,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築師開業",
    "question": "甲已領得建築師開業證書，但尚未加入該管直轄市、縣（市）的建築師公會。只依《建築師法》第 28 條，何者正確？",
    "options": [
      "取得開業證書後即可先執業，加入公會完全自願",
      "已取得開業證書者須等公會邀請，不能自行申請入會",
      "可由委託人出具同意書代替公會入會程序",
      "未加入該管建築師公會前不得執行業務；公會不得拒絕其入會申請"
    ],
    "answer": 3,
    "solution": "第 28 條針對已領開業證書的建築師，規定仍須加入該管公會才得執行業務，同時要求公會不得拒絕入會申請。不能用已持有開業證書、委託人同意或等待邀請，代替法定入會條件。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 28 條針對已領開業證書的建築師，規定仍須加入該管公會才得執行業務，同時要求公會不得拒絕入會申請。不能用已持有開業證書、委託人同意或等待邀請，代替法定入會條件。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "忽略領證之後仍須加入該管公會的條件。",
      "條文允許建築師提出入會申請，並未要求公會先邀請。",
      "委託人的同意不能取代法定入會程序。",
      "正確：同時指出執業前入會條件及公會不得拒絕的規定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築師法第 28 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築師法第 28 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070112&flno=28",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築師法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070112"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-041",
    "slug": "law",
    "source": "original",
    "questionNo": 41,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築期限與施工管理",
    "question": "某案已合法開工，但承造人預估無法在機關核定的建築期限內完工，且尚未使用第 53 條展期。只依《建築法》第 53 條，何者正確？",
    "options": [
      "此建築期限從開工日起算；承造人因故不能依期完工，得申請展期一年，限一次",
      "此建築期限從領照日起算；申請展期三個月且可反覆申請",
      "此案只要已開工就不再受建築期限限制",
      "第 53 條指的是尚未開工的期限，與完工無關"
    ],
    "answer": 0,
    "solution": "第 53 條的建築期限在核發建造或雜項執照時核定，自開工日起算。已開工但因故不能按時完工時，承造人可依該條申請展期一年，以一次為限。不要與第 54 條自領照日計算的開工期限混淆。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 53 條的建築期限在核發建造或雜項執照時核定，自開工日起算。已開工但因故不能按時完工時，承造人可依該條申請展期一年，以一次為限。不要與第 54 條自領照日計算的開工期限混淆。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "正確：正確區分完工期限的起算點、展期長度及次數。",
      "把開工期限概念混入完工期限，且第 53 條展期並非反覆申請。",
      "合法開工是建築期限的起算點，不能使期限消失。",
      "題設已開工，不能把第 53 條誤解為只處理開工前時限。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築法第 53 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第 53 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=53",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-042",
    "slug": "law",
    "source": "original",
    "questionNo": 42,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築期限與施工管理",
    "question": "某工程已領建造執照，起造人於施工期間正式更換監造人，核定工程圖樣未變。只依《建築法》第 55 條，更換監造人如何處理？",
    "options": [
      "工程圖樣無變更，只需調整私契約，不必報機關",
      "起造人應即向該管主管建築機關申報備案",
      "等領使用執照後再向公會告知即可",
      "只有變更承造人而非監造人時，才有該條的申報義務"
    ],
    "answer": 1,
    "solution": "第 55 條列出領照後應即申報備案的情事，變更監造人是其中一款。義務主體是起造人，申報對象是該管主管建築機關；工程圖樣有無改動，並不決定這個人員變更是否需要備案。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 55 條列出領照後應即申報備案的情事，變更監造人是其中一款。義務主體是起造人，申報對象是該管主管建築機關；工程圖樣有無改動，並不決定這個人員變更是否需要備案。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "圖樣未改不排除監造人變更的獨立申報義務。",
      "正確：符合條文的主體、對象及應即申報的要求。",
      "日後通知公會既非正確時點，也非該條所定對象。",
      "條文明列承造人及監造人兩類變更。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築法第 55 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第 55 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=55",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-043",
    "slug": "law",
    "source": "original",
    "questionNo": 43,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築物變更使用",
    "question": "既有建物維持同一核定使用類組，預計調整原核定防火區劃的邊界。題設確定這並非《建築法》第 9 條建造行為，且不適用一定規模以下免辦。依《建築物使用類組及變更使用辦法》第 8 條，何者正確？",
    "options": [
      "因用途類組不變，所以一定不涉及變更使用執照",
      "只有增加樓地板面積，才可能觸發此條",
      "防火區劃範圍調整屬該條列舉事項，不能以使用類組未改為由不辦變更使用執照",
      "取得室內裝修許可即可當成變更使用執照"
    ],
    "answer": 2,
    "solution": "該辦法第 8 條處理第 9 條建造行為以外、與原核定使用不符的特定構造或設施變更，其中包括防火區劃的範圍、構造或設備調整。題設不適用免辦，所以不因使用類組名稱維持不變而解除申請要求。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "該辦法第 8 條處理第 9 條建造行為以外、與原核定使用不符的特定構造或設施變更，其中包括防火區劃的範圍、構造或設備調整。題設不適用免辦，所以不因使用類組名稱維持不變而解除申請要求。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "使用類組不變，也可能因法定設施變更而須辦。",
      "增建面積並非此條列舉防火區劃調整的前提。",
      "正確：直接套用防火區劃列舉規定及題設無免辦前提。",
      "兩種程序的法律作用不同，室內裝修許可不能自動替代。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物使用類組及變更使用辦法第 8 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物使用類組及變更使用辦法第 8 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070141&flno=8",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物使用類組及變更使用辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070141"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-044",
    "slug": "law",
    "source": "original",
    "questionNo": 44,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築物變更使用",
    "question": "某既有建物依規定申請變更使用且必須施工，主管建築機關已完成前段審查並同意按核准圖樣施工。依《建築物使用類組及變更使用辦法》第 9 條，哪個程序順序正確？",
    "options": [
      "前段審查通過即先取得變更使用執照，永久免竣工查驗",
      "收到同意變更文件後，不必遵守核定施工期限",
      "完成施工只需承造人自行查驗，不必向主管建築機關提出竣工查驗",
      "先領同意變更文件及施工期限，於核定期限內完工後申請竣工查驗；查驗與核准圖樣相符再發照或核准文件"
    ],
    "answer": 3,
    "solution": "第 9 條區分免施工與須施工兩種流程。須施工案先取得同意變更文件並核有施工期限；在期限內施工完竣後還要申請竣工查驗，主管建築機關確認與核准設計圖樣相符，才發給變更使用執照或核准變更使用文件。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 9 條區分免施工與須施工兩種流程。須施工案先取得同意變更文件並核有施工期限；在期限內施工完竣後還要申請竣工查驗，主管建築機關確認與核准設計圖樣相符，才發給變更使用執照或核准變更使用文件。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "把只同意施工的階段誤當已核准變更使用。",
      "施工期限是同意變更文件流程的一部分。",
      "題設須施工，應依條文申請主管機關查驗。",
      "正確：正確區分同意施工、完工查驗及發照或核准文件的先後。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物使用類組及變更使用辦法第 9 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物使用類組及變更使用辦法第 9 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070141&flno=9",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物使用類組及變更使用辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070141"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-089",
    "slug": "environment",
    "source": "original",
    "questionNo": 89,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "自然通風與壓差",
    "question": "冬天一棟有連通豎井的高樓，室內比室外暖。忽略風與機械送排風，假設建物只存在一個中性壓力面，且其上、下的外牆皆有可通氣的小縫。哪一個外牆漏風方向最符合冬季煙囪效應？",
    "options": [
      "中性壓力面以下外氣流入，其以上室內空氣流出",
      "中性壓力面以下室內空氣流出，其以上外氣流入",
      "所有高度的縫隙都只向室外排氣",
      "整棟樓室內外都沒有壓差，因為中性壓力面存在"
    ],
    "answer": 0,
    "solution": "室內暖空氣比室外冷空氣密度低，室內與室外壓力隨高度下降的速率不同。在中性壓力面的同一高度，室內外壓力相等；其下通常室內相對負壓、外氣由縫隙進入，其上相反，室內空氣向外逸出。",
    "explanation": "室內暖空氣比室外冷空氣密度低，室內與室外壓力隨高度下降的速率不同。在中性壓力面的同一高度，室內外壓力相等；其下通常室內相對負壓、外氣由縫隙進入，其上相反，室內空氣向外逸出。",
    "optionExplanations": [
      "正確：與題設冬季溫差和中性壓力面上下的壓差符號一致。",
      "將冬季煙囪效應上下的漏風方向對調。",
      "只向外排氣忽略了中性壓力面以下的相對負壓。",
      "沒有壓差的是中性壓力面，不是所有高度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 DOE Building America｜多戶住宅通風與煙囪效應",
        "url": "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/multifamily_vent_retrofit.pdf#page=15"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-090",
    "slug": "environment",
    "source": "original",
    "questionNo": 90,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼熱傳",
    "question": "兩種密閉雙層玻璃的空腔厚度、填充氣體、窗框與氣密條件相同。乙的其中一片玻璃朝空腔的表面加上低放射率鍍膜。只比較夜間無日射時的跨空腔傳熱，鍍膜直接改善哪個機制？",
    "options": [
      "增加玻璃之間的空氣漏流，使熱更快散掉",
      "降低兩片玻璃跨空腔的長波熱輻射交換",
      "降低室外風速，使外部對流停止",
      "直接加厚空腔中的填充氣體層"
    ],
    "answer": 1,
    "solution": "玻璃空腔內仍有透過氣體的傳熱，也有相對表面之間的長波熱輻射交換。低放射率鍍膜直接改變表面參與輻射交換的能力，即使夜間沒有太陽入射、空腔厚度與氣體相同，也可降低該輻射熱傳。",
    "explanation": "玻璃空腔內仍有透過氣體的傳熱，也有相對表面之間的長波熱輻射交換。低放射率鍍膜直接改變表面參與輻射交換的能力，即使夜間沒有太陽入射、空腔厚度與氣體相同，也可降低該輻射熱傳。",
    "optionExplanations": [
      "題設密閉且氣密條件相同，改善不靠增加空氣漏流。",
      "正確：低放射率直接降低玻璃間長波輻射交換。",
      "鍍膜設在空腔表面，不會停止室外風吹及對流。",
      "題設固定空腔厚度，鍍膜不是氣體層增厚。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 DOE｜節能窗性能指南：低放射率鍍膜",
        "url": "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_windows.pdf#page=18"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-091",
    "slug": "environment",
    "source": "original",
    "questionNo": 91,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "昇降設備與運輸",
    "question": "多部電梯服務同一辦公大樓。早上大批乘客由大廳前往不同樓層。若系統在乘客上車前收集目的樓層，並引導乘客搭指定車廂，最直接的調度機制是什麼？",
    "options": [
      "單純把所有車廂速度提高，無須分組",
      "同一尖峰時段讓每部車依序停靠全部樓層",
      "讓前往相同或相近樓層的乘客同車，減少各車不必要停靠",
      "捨棄乘客提供的樓層資訊，改依上車先後隨機派車"
    ],
    "answer": 2,
    "solution": "目的樓層調度的差異是上車前就知道乘客要去哪一樓，可依目的地群組分派車廂。將同樓層或相近樓層的乘客合併搭乘，有助減少每部車的停靠次數；實際改善仍取決於運量及調度條件。",
    "explanation": "目的樓層調度的差異是上車前就知道乘客要去哪一樓，可依目的地群組分派車廂。將同樓層或相近樓層的乘客合併搭乘，有助減少每部車的停靠次數；實際改善仍取決於運量及調度條件。",
    "optionExplanations": [
      "提高車速不是收集目的地資料後的主要分派機制。",
      "每車都停全部樓層，與減少不必要停靠的目的相反。",
      "正確：依目的地分組，直接利用上車前的樓層資訊。",
      "隨機派車並未利用輸入的目的地。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "KONE｜電梯目的樓層分組與派車控制",
        "url": "https://www.kone.com/en-us/advanced-people-flow-solutions/kone-destination.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-092",
    "slug": "environment",
    "source": "original",
    "questionNo": 92,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調散熱設備",
    "question": "濕式冷卻水塔的性能資料同時列出進塔水溫、出塔水溫、進塔空氣乾球及濕球溫度。若審查者要辨認性能表中的逼近溫差（approach），應採哪一組？",
    "options": [
      "進塔水溫減出塔水溫",
      "出塔水溫減進塔空氣乾球溫度",
      "進塔空氣乾球溫度減濕球溫度",
      "出塔水溫減進塔空氣濕球溫度"
    ],
    "answer": 3,
    "solution": "濕式水塔利用水蒸發協助散熱，進塔空氣濕球溫度是理解蒸發冷卻能力的基準。逼近溫差表示出塔水溫距離這個濕球基準多少；進出塔水的水溫差則是另一個指標，常稱降溫幅度。",
    "explanation": "濕式水塔利用水蒸發協助散熱，進塔空氣濕球溫度是理解蒸發冷卻能力的基準。逼近溫差表示出塔水溫距離這個濕球基準多少；進出塔水的水溫差則是另一個指標，常稱降溫幅度。",
    "optionExplanations": [
      "這是循環水進出塔的降溫幅度，不是逼近溫差。",
      "濕式蒸發冷卻所比較的空氣基準是濕球，不是乾球。",
      "這是空氣乾濕球溫差，沒有用到出塔水溫。",
      "正確：使用正確的出塔水溫及進塔空氣濕球溫度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 LBNL｜冰水系統設計指南：水塔降溫幅度與逼近溫差",
        "url": "https://datacenters.lbl.gov/sites/default/files/EDR_DesignGuidelines_CoolToolsChilledWater.pdf#page=46"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-093",
    "slug": "environment",
    "source": "original",
    "questionNo": 93,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調氣流分布",
    "question": "一高挑大廳擬採冷房用熱置換通風，假設散布的設備與人體熱源能形成自然上升氣流。下列何者最能維持這種設計需要的氣流型態？",
    "options": [
      "在低處以低速送入較涼空氣，利用熱源浮力將上升氣流帶至高處回排風",
      "由高處高速向下噴流，刻意讓整個空間快速均勻混合",
      "在低處高速送風並把所有回排風口緊貼送風口，優先形成短路",
      "只提高大廳屋頂保溫，不需要考慮送回風口的位置"
    ],
    "answer": 0,
    "solution": "熱置換通風以低速供氣減少一開始的強混合，讓較涼的供氣分布於下方有人區。人體與設備形成的浮力羽流把較暖空氣向上帶，由高處回排，維持上下分層；刻意全室混合反而破壞此機理。",
    "explanation": "熱置換通風以低速供氣減少一開始的強混合，讓較涼的供氣分布於下方有人區。人體與設備形成的浮力羽流把較暖空氣向上帶，由高處回排，維持上下分層；刻意全室混合反而破壞此機理。",
    "optionExplanations": [
      "正確：以低位低速供氣與高位排出配合自然浮力。",
      "強力混合會削弱原設計所需的溫度分層。",
      "送回風短路不能確保先服務有人區，也不利維持設計氣流。",
      "保溫可影響負荷，卻不能取代送回風位置與流速配置。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook｜室內氣流分布及熱置換通風",
        "url": "https://handbook.ashrae.org/handbooks/A23/SI/A23_Ch58/a23_ch58_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-094",
    "slug": "environment",
    "source": "original",
    "questionNo": 94,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "景觀用水與節水",
    "question": "景觀灌溉原用定時器，每日同時同量。管理者希望在連續陰雨後減少澆灌，並隨季節蒸散需求恢復，不想逐日手動更改。哪個方案最符合目標？",
    "options": [
      "換更大口徑的主管，維持原時段與水量",
      "用能依當地天氣及景觀需求修正用水排程的控制器，並設定各區植物需求",
      "全年把原排程改為同一個較短的固定時間",
      "增加儲水桶，保持每天照原本排程灌溉"
    ],
    "answer": 1,
    "solution": "固定計時器只按給定頻率與時長啟停，不主動估計環境與植栽變化。氣候式灌溉控制利用當地天氣及景觀資料修正供水時程，可對陰雨與季節性需水變化做不同反應。",
    "explanation": "固定計時器只按給定頻率與時長啟停，不主動估計環境與植栽變化。氣候式灌溉控制利用當地天氣及景觀資料修正供水時程，可對陰雨與季節性需水變化做不同反應。",
    "optionExplanations": [
      "管徑不會使控制器知道近期天氣或需水。",
      "正確：透過天氣資料與各區條件調整排程，正對應目標。",
      "單一固定時長雖可能節水，卻不能按天氣和季節增加或減少。",
      "儲水來源改變，未改變何時及灌多少的控制邏輯。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA WaterSense｜氣候式灌溉控制器",
        "url": "https://www.epa.gov/watersense/weather-based-irrigation-controllers"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-095",
    "slug": "environment",
    "source": "original",
    "questionNo": 95,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調熱泵",
    "question": "一台空氣源熱泵在寒冷潮濕天氣提供暖房。室外盤管結霜後，控制器按設計啟動逆循環除霜。只問熱泵本體在除霜期間的主要行為，何者正確？",
    "options": [
      "提高室外風速是逆循環除霜的唯一作用，冷媒方向不改變",
      "讓室外盤管更冷，使霜自然增加以形成保溫層",
      "暫時改變冷媒循環，使熱量送往室外盤管融霜，正常室內供暖會短暫中斷或減弱",
      "持續原暖房循環，只調高房間恆溫器就能直接加熱室外盤管"
    ],
    "answer": 2,
    "solution": "暖房模式的室外盤管從外氣吸熱，表面可能低於冰點而結霜。逆循環除霜暫時切換循環，讓室外盤管取得熱量而融霜；熱泵本體會暫時失去原暖房作用，系統是否有補熱則視機型與設計。",
    "explanation": "暖房模式的室外盤管從外氣吸熱，表面可能低於冰點而結霜。逆循環除霜暫時切換循環，讓室外盤管取得熱量而融霜；熱泵本體會暫時失去原暖房作用，系統是否有補熱則視機型與設計。",
    "optionExplanations": [
      "逆循環的關鍵是切換冷媒流向及循環角色。",
      "讓盤管更冷不是融霜策略，霜也會妨礙換熱。",
      "正確：正確區分暖房與逆循環除霜兩階段。",
      "提高室溫設定不等於啟動逆向循環或把熱送到室外盤管。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "加拿大自然資源部｜熱泵暖房與除霜循環",
        "url": "https://natural-resources.canada.ca/energy-efficiency/energy-star/heating-cooling-heat-pump"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-096",
    "slug": "environment",
    "source": "original",
    "questionNo": 96,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調尖峰負荷管理",
    "question": "某辦公樓加裝儲冰槽，規劃夜間製冰、午後高用電時段融冰供冷。假設同一天交付的冷量一樣，題目並未提供冰機效率或儲存損失資料。何者是最可靠的判斷？",
    "options": [
      "只要有儲冰，每日耗電一定比不儲冰少",
      "製冰改在夜間後，建築午後的實際冷負荷必然變成零",
      "儲冰屬於發電系統，因此可把夜間用電量扣除不計",
      "可把一部分製冷用電移離尖峰，但是否減少總耗電須另比較設備效率與損失"
    ],
    "answer": 3,
    "solution": "儲冰是把製冷與使用冷量的時間分開：離峰製冰，尖峰融冰供冷，減少冰機在尖峰須承擔的製冷量。尖峰需量和全天耗電是不同指標；每日耗電還受製冰條件、設備效率及儲存損失影響。",
    "explanation": "儲冰是把製冷與使用冷量的時間分開：離峰製冰，尖峰融冰供冷，減少冰機在尖峰須承擔的製冷量。尖峰需量和全天耗電是不同指標；每日耗電還受製冰條件、設備效率及儲存損失影響。",
    "optionExplanations": [
      "移峰不等於節電，製冰及存放仍有能耗。",
      "建築在尖峰仍需要冷量，只是部分來源變成儲冰。",
      "儲冰貯存的是供冷能力，不會產生可扣掉的電力。",
      "正確：同時說明可移峰和不能憑題設保證總耗電降低。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 DOE／NREL｜儲冰與冷房尖峰用電轉移",
        "url": "https://www.energy.gov/sites/prod/files/2020/02/f71/bto-IceStorageWebinar-011620.pdf#page=15"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-077",
    "slug": "construction",
    "source": "original",
    "questionNo": 77,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "地下工程防水",
    "question": "地下室底板與外牆的施工縫按圖設置埋入式 PVC 止水帶，並須在轉角連續。第二次澆置前查見轉角兩段止水帶只是靠近，並未以核准工法接合。哪個處置正確？",
    "options": [
      "先恢復轉角止水帶的連續接合，確認固定及包埋條件後再澆置",
      "兩段相距不遠，澆置後混凝土一定會取代止水帶的缺口",
      "直接增加牆面裝飾塗層，不必處理施工縫內的間斷",
      "保留缺口，讓它排掉牆外的地下水"
    ],
    "answer": 0,
    "solution": "埋入式止水帶的用途是阻止水沿施工縫穿過構造，轉角及接頭也必須納入同一條連續止水線。兩段看起來接近並不等於接合完成，應在澆置遮蔽前恢復接頭，並確認止水帶能保持位置且被混凝土完整包埋。",
    "explanation": "埋入式止水帶的用途是阻止水沿施工縫穿過構造，轉角及接頭也必須納入同一條連續止水線。兩段看起來接近並不等於接合完成，應在澆置遮蔽前恢復接頭，並確認止水帶能保持位置且被混凝土完整包埋。",
    "optionExplanations": [
      "正確：對準實際缺陷，並在可接近時核對後續包埋。",
      "施工縫仍可能是水路，不能假定缺口處混凝土可代替設計止水帶。",
      "裝飾塗層不能直接恢復轉角埋置止水構造。",
      "此施工縫並不是設計的地下排水出口。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國陸軍工兵團 USACE EM 1110-2-2102｜混凝土接縫止水帶與拼接",
        "url": "https://www.publications.usace.army.mil/Portals/76/Publications/EngineerManuals/EM_1110-2-2102.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-078",
    "slug": "construction",
    "source": "original",
    "questionNo": 78,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "屋頂與排水",
    "question": "一座平屋頂四周都有高女兒牆，設計有主落水口及可另向室外排放的緊急溢流口。現場裝修把溢流口封住，主落水口在晴天試水排放正常。哪個判斷正確？",
    "options": [
      "主落水口晴天測試正常，證明溢流功能可以取消",
      "應恢復核准的溢流路徑，避免主落水口堵塞時雨水被女兒牆困住、深度持續上升",
      "溢流口只供屋面通氣，封閉後對雨水滯留沒有影響",
      "把主落水口的格柵換成同尺寸新品後，就已恢復獨立備援"
    ],
    "answer": 1,
    "solution": "女兒牆可能將雨水留在屋頂。緊急溢流是主排水堵塞或不能負擔時的另一條出水路徑，可在設計條件下限制積水深度及由此增加的荷載。主排水當下正常，並不能證明備援途徑無需保留。",
    "explanation": "女兒牆可能將雨水留在屋頂。緊急溢流是主排水堵塞或不能負擔時的另一條出水路徑，可在設計條件下限制積水深度及由此增加的荷載。主排水當下正常，並不能證明備援途徑無需保留。",
    "optionExplanations": [
      "只驗證了主排水在未堵塞時的情形。",
      "正確：獨立溢流處理的正是主排水失效時的積水風險。",
      "溢流口是排出超量水的構造，並非只是通氣孔。",
      "更換同一主系統的格柵不能重建第二條出水路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "International Code Council IRC｜屋面主排水及緊急溢流原理",
        "url": "https://codes.iccsafe.org/content/IRC2024P1/chapter-9-roof-assemblies"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-079",
    "slug": "construction",
    "source": "original",
    "questionNo": 79,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "砌體飾面診斷",
    "question": "一面外露砌體雨後乾燥時反覆出現白色粉末。題設已鑑定為可溶鹽沉積，而非塗料粉化或生物污染。哪項對成因與後續查核的敘述最合理？",
    "options": [
      "只在表面出白粉處加厚砂漿，就肯定能阻止鹽繼續析出",
      "白色粉末經確認是鹽，因此可以排除水分參與形成過程",
      "水分可溶解並搬運鹽類，水蒸發後留在表面；反覆發生時應追查進水與移動路徑",
      "只需測量砌體的抗壓強度，無須調查潮濕部位"
    ],
    "answer": 2,
    "solution": "可溶鹽被水溶解後可隨砌體中的水分移動，到達表面並在水蒸發時留下結晶。清除表面白粉不等於停止鹽輸送；若沉積反覆發生，水分來源、遷移路徑及構造細部比單次清潔更值得檢查。",
    "explanation": "可溶鹽被水溶解後可隨砌體中的水分移動，到達表面並在水蒸發時留下結晶。清除表面白粉不等於停止鹽輸送；若沉積反覆發生，水分來源、遷移路徑及構造細部比單次清潔更值得檢查。",
    "optionExplanations": [
      "加厚局部砂漿不能保證切斷水分或鹽分的路徑。",
      "水是鹽分溶解和遷移的媒介，與題設成因有關。",
      "正確：完整說明析鹽經過及應追查的故障路徑。",
      "抗壓試驗不是追蹤含鹽水來源的直接方式。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "混凝土砌體協會 CMHA TEK 08-03A｜砌體析鹽成因與控制",
        "url": "https://www.cmha.org/resource/tek-08-03a/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-080",
    "slug": "construction",
    "source": "original",
    "questionNo": 80,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構防蝕施工",
    "question": "某熱浸鍍鋅欄杆搬運後局部刮傷露出基材。核准規格允許在範圍及條件符合時，使用指定富鋅修補系統。哪項是合理的施工查驗安排？",
    "options": [
      "銀色普通面漆只要顏色相近即可替代指定系統",
      "用砂輪把周圍完好的鍍鋅層全部磨掉，再保持裸面",
      "只拍照留存傷痕，不核對是否屬可修補的損傷",
      "確認損傷範圍、依核准方式處理表面並使用指定修補系統，再查驗修補成果"
    ],
    "answer": 3,
    "solution": "外觀色澤相似不能證明耐蝕保護等效。基材局部外露時應先判斷是否落在核准的現場修補條件內，再按規格作表面處理、施作指定材料並檢查覆蓋及要求的品質，而不是只把刮痕塗成同色。",
    "explanation": "外觀色澤相似不能證明耐蝕保護等效。基材局部外露時應先判斷是否落在核准的現場修補條件內，再按規格作表面處理、施作指定材料並檢查覆蓋及要求的品質，而不是只把刮痕塗成同色。",
    "optionExplanations": [
      "相似顏色不能代替合規的防蝕材料與工序。",
      "無理由移除完好的鍍層並裸露鋼材，會損失保護。",
      "留紀錄有價值，但不能取代損傷判定與修補查驗。",
      "正確：依損傷條件、基面、材料及結果逐步查驗。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國鍍鋅協會 AGA｜熱浸鍍鋅局部缺損修補與查驗",
        "url": "https://galvanizeit.org/designing-for-hot-dip-galvanizing/inspection/touch-up-and-repair"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-081",
    "slug": "construction",
    "source": "original",
    "questionNo": 81,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼筋與澆置查驗",
    "question": "某鋼筋混凝土樓板底筋的尺寸和間距均合圖，但澆置前複查發現部分墊塊移位，底筋直接碰到模板。何者最直接回應這項缺失？",
    "options": [
      "在澆置前復位或更換核准的支撐墊塊並複查保護層，同時確認支撐可在澆置中維持位置",
      "只複量鋼筋間距；既然間距符合，便不必理會貼模",
      "將樓板成品厚度加大但保留底筋貼模，視為已增加底部保護層",
      "澆置後用裝飾油漆覆蓋板底，把油漆厚度當作設計混凝土保護層"
    ],
    "answer": 0,
    "solution": "混凝土保護層是鋼筋外緣至最近混凝土表面之間的厚度。底筋貼底模時，即使間距與鋼筋尺寸合圖，底部保護層仍未形成；應在澆置前讓鋼筋由合適墊塊支撐，並確保後續作業不會再次推移。",
    "explanation": "混凝土保護層是鋼筋外緣至最近混凝土表面之間的厚度。底筋貼底模時，即使間距與鋼筋尺寸合圖，底部保護層仍未形成；應在澆置前讓鋼筋由合適墊塊支撐，並確保後續作業不會再次推移。",
    "optionExplanations": [
      "正確：能恢復並維持鋼筋與底模間的要求距離。",
      "筋間距是平面配置，不能代表至模板的垂直距離。",
      "若底筋仍碰底模，板上方增厚不會改善底部保護層。",
      "裝飾塗層不是設計指定的混凝土保護層。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國混凝土學會 ACI｜樓板施工中鋼筋支撐與保護層",
        "url": "https://www.concrete.org/Portals/0/Files/PDF/3021R_04Ch3.pdf#page=10"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-082",
    "slug": "construction",
    "source": "original",
    "questionNo": 82,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "室內地坪查驗",
    "question": "新澆混凝土地坪表面外觀乾燥、配比強度也合格，預計黏貼低透濕地材。契約已指定基層含濕檢測方式與該地材系統的允許值，但尚未檢測。哪項最適當？",
    "options": [
      "表面摸起來乾就能證明樓板內部及深層條件符合要求",
      "依約定方法先量測基層含濕狀態，符合該地材系統條件再鋪貼",
      "以混凝土抗壓試驗合格值換算成地坪含濕量即可",
      "先以黏著劑全面封住表面，再據有無水痕決定是否驗收"
    ],
    "answer": 1,
    "solution": "混凝土由表面乾燥，不代表板內含濕狀態已符合黏貼系統的要求。低透濕地材鋪貼後可能限制乾燥，使水分影響黏著材料或表面層；應以契約指定方法和適用允值判定，不以手感或抗壓強度取代。",
    "explanation": "混凝土由表面乾燥，不代表板內含濕狀態已符合黏貼系統的要求。低透濕地材鋪貼後可能限制乾燥，使水分影響黏著材料或表面層；應以契約指定方法和適用允值判定，不以手感或抗壓強度取代。",
    "optionExplanations": [
      "外觀或觸感無法代替規定的基層含濕量測。",
      "正確：遵循同一材料系統的檢測方式及允許條件，有助降低黏著失效風險。",
      "抗壓強度是另一項性質，不能直接換算合規的含濕狀態。",
      "先全面封閉會失去事前查驗與改善機會。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NRMCA CIP 28｜混凝土地坪含濕及面材鋪貼",
        "url": "https://www.nrmca.org/wp-content/uploads/2021/01/28pr.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-083",
    "slug": "construction",
    "source": "original",
    "questionNo": 83,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土異常調查",
    "question": "一段新建混凝土牆的標準養護圓柱試驗偏低；已核對試驗與紀錄，設計人員仍需查證疑慮區內已成形混凝土的抗壓強度，專案允許鑽心。哪種調查最直接？",
    "options": [
      "只從其他樓層較易施工的部位取樣，無須辨認批次與位置",
      "用掃描儀找到鋼筋後，即把掃描訊號當成混凝土抗壓強度",
      "按核准方案從疑慮區適當取芯並做抗壓試驗，依取樣位置、試體條件及適用標準判讀",
      "從疑慮區拍攝表面照片，外觀正常就等於強度合格"
    ],
    "answer": 2,
    "solution": "標準養護圓柱與已成形構件不是同一試體；在需要直接調查構件內材料且許可鑽心時，可依核准方案在具代表性的疑慮區取芯。須記錄取樣位置與試體條件，並依規定判讀，而非把任一試驗數字無條件套到全牆。",
    "explanation": "標準養護圓柱與已成形構件不是同一試體；在需要直接調查構件內材料且許可鑽心時，可依核准方案在具代表性的疑慮區取芯。須記錄取樣位置與試體條件，並依規定判讀，而非把任一試驗數字無條件套到全牆。",
    "optionExplanations": [
      "其他樓層的取樣不能自動代表本次異常範圍。",
      "找鋼筋可輔助取樣規劃，但不直接提供混凝土抗壓強度。",
      "正確：切中疑慮區材料強度查證，並保留取樣與判讀限制。",
      "表面外觀不能量化構件的抗壓強度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國混凝土學會 ACI｜低強度試體結果與現場鑽心查證",
        "url": "https://www.concrete.org/frequentlyaskedquestions/faqid/37.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-084",
    "slug": "construction",
    "source": "original",
    "questionNo": 84,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構造接合查驗",
    "question": "某木構剪力牆的結構面板型號及釘距合圖，但許多邊緣釘頭明顯深陷並壓破面板表層，規格要求釘頭與表面齊平。封板前哪項判讀合理？",
    "options": [
      "只要實際釘距不變，釘頭深陷永遠不影響接合",
      "釘頭壓破板面代表釘得更牢，剪力能力必然上升",
      "先用補土蓋平釘孔，便可證明傳力性能已恢復",
      "將其列為可能影響面板與框架傳力的偏差，查核範圍並依核准細部處置"
    ],
    "answer": 3,
    "solution": "結構面板靠緊固件向木框架傳遞剪力，釘頭與面板的接觸狀態也是接合的一部分。多處釘頭深陷可能損及板材局部承載，即使釘距合圖，也應在隱蔽前記錄深度與範圍，依核准評估或修正。",
    "explanation": "結構面板靠緊固件向木框架傳遞剪力，釘頭與面板的接觸狀態也是接合的一部分。多處釘頭深陷可能損及板材局部承載，即使釘距合圖，也應在隱蔽前記錄深度與範圍，依核准評估或修正。",
    "optionExplanations": [
      "釘距合格並不能抵銷緊固件施打過深的偏差。",
      "釘頭越深不一定越牢，壓破表層反而可能削弱接合。",
      "補土可修外觀，不能單獨證明接合傳力恢復。",
      "正確：正確區分外觀缺陷與可能影響結構接合的偏差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "APA Engineered Wood Association TT-012｜緊固件打入過深對剪力能力的影響",
        "url": "https://www.apawood.org/guides-tools-training/technical-document-library/technical-topics/effect-of-overdriven-fasteners-on-shear-capacity/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-093",
    "slug": "structure",
    "source": "original",
    "questionNo": 93,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震鋼構斜撐",
    "question": "某偏心斜撐構架（EBF）的斜撐端部刻意留出一小段梁作連桿，並採容量設計。只問預期在強震下主要先出現的韌性耗能行為，以下何者最適當？",
    "options": [
      "由指定連桿發展剪力或彎曲降伏，其餘構件按容量設計避免過早失效",
      "讓整根柱先挫屈，作為指定的耗能機構",
      "使斜撐接合先脆斷，藉此讓連桿保持彈性",
      "把梁、柱和接合都設成在連桿降伏前任意失效"
    ],
    "answer": 0,
    "solution": "偏心斜撐讓指定梁段成為可控制的韌性耗能部位。在強震下，連桿依長度和截面性質主要以剪力或彎曲降伏耗能；容量設計則讓連桿以外的構件與接合不至於先發生非預期的脆性破壞。",
    "explanation": "偏心斜撐讓指定梁段成為可控制的韌性耗能部位。在強震下，連桿依長度和截面性質主要以剪力或彎曲降伏耗能；容量設計則讓連桿以外的構件與接合不至於先發生非預期的脆性破壞。",
    "optionExplanations": [
      "正確：正確辨識連桿及容量設計控制破壞順序的用途。",
      "柱挫屈可能破壞重力承載路徑，並非題設指定耗能機制。",
      "接合脆斷會切斷傳力，無助連桿發揮穩定耗能。",
      "容量設計正是為了避免非指定部位任意先失效。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NIST｜偏心斜撐構架連桿與韌性耗能",
        "url": "https://www.nist.gov/programs-projects/improved-assessment-criteria-performance-based-seismic-design"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-094",
    "slug": "structure",
    "source": "original",
    "questionNo": 94,
    "year": 0,
    "subject": "建築結構",
    "chapter": "抗彎構架耐震",
    "question": "比較兩個多層鋼筋混凝土抗彎構架的預期降伏次序。甲希望多個樓層的梁端先形成塑鉸；乙卻讓某一層各柱的上、下端都優先形成塑鉸。哪個敘述符合強柱弱梁的設計目的？",
    "options": [
      "應偏好乙，因為變形集中在單層一定更穩定",
      "應偏好甲的降伏分布，以減少單層柱端集中形成側移機構的風險",
      "應偏好乙，因為柱鉸可保證上部荷載不受影響",
      "只要總材料量相同，塑鉸分布不影響整體側移機制"
    ],
    "answer": 1,
    "solution": "強柱弱梁旨在促進較分散的梁端降伏，避免中間某層上下柱端先普遍形成塑鉸而使變形集中為樓層機構。這是控制降伏先後與分布的設計原理，不等於任何構架的柱在任何位置都絕不可能形成塑鉸。",
    "explanation": "強柱弱梁旨在促進較分散的梁端降伏，避免中間某層上下柱端先普遍形成塑鉸而使變形集中為樓層機構。這是控制降伏先後與分布的設計原理，不等於任何構架的柱在任何位置都絕不可能形成塑鉸。",
    "optionExplanations": [
      "單層側移集中會增加變形需求與失穩風險。",
      "正確：梁端降伏較分散，有助避免題設單層柱鉸機制。",
      "柱鉸可能危及側向穩定及重力系統，不能提供此保證。",
      "構架機制由降伏位置和次序決定，不能由材料總量推論。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 NIST｜RC 特殊抗彎構架設計指南：強柱弱梁",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2016/NIST.GCR.16-917-40.pdf#page=27"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-095",
    "slug": "structure",
    "source": "original",
    "questionNo": 95,
    "year": 0,
    "subject": "建築結構",
    "chapter": "隔震與耐震位移",
    "question": "設計把一棟低週期的固定基底建築改採水平較柔的基礎隔震系統。若只比較典型反應趨勢和設計要點，下列哪一組變化最合理？",
    "options": [
      "結構主導週期縮短，因此可取消隔震層位移空間",
      "隔震只能改變重力，不影響結構水平運動",
      "隔震通常使主導週期延長，仍須為隔震層相對位移留足空間並檢核跨界設施",
      "上部變形若減少，即表示隔震層相對位移也必為零"
    ],
    "answer": 2,
    "solution": "隔震層在水平方向較柔，使主導振動週期通常變長，能在適宜的地震頻譜條件下降低上部結構需求；但相對位移可集中在隔震層，因此隔震縫及跨越接口的設施仍須按設計位移查核。",
    "explanation": "隔震層在水平方向較柔，使主導振動週期通常變長，能在適宜的地震頻譜條件下降低上部結構需求；但相對位移可集中在隔震層，因此隔震縫及跨越接口的設施仍須按設計位移查核。",
    "optionExplanations": [
      "加柔的典型趨勢是延長週期，而非縮短並取消位移空間。",
      "水平運動正是柔性隔震支承的主要作用對象。",
      "正確：同時說明週期變化和隔震層須容許相對位移。",
      "上部樓層變形降低不等於基礎隔震接口沒有位移。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FEMA P-749｜耐震設計概念：基礎隔震",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-749-earthquake-resistant-design-concepts_112022.pdf#page=151"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-096",
    "slug": "structure",
    "source": "original",
    "questionNo": 96,
    "year": 0,
    "subject": "建築結構",
    "chapter": "消能構件",
    "question": "某結構配置流體黏滯阻尼器，兩端透過斜撐與構架相接。設計簡化為純黏滯元件，忽略其彈性剛度。兩端位置維持不變、沒有相對運動時，如何理解其作用？",
    "options": [
      "只要兩端原有位移差，就持續提供與位移差成正比的回復力",
      "不論是否有相對運動，均在該構架內穩定分擔一半重力",
      "當相對運動較快時阻尼力必為零，只有靜止時才最大",
      "純黏滯力由相對速度產生，兩端沒有相對運動時不提供持續的彈簧式回復力"
    ],
    "answer": 3,
    "solution": "黏滯阻尼器在活塞相對運動時，藉流體阻力反抗運動並耗能。題設忽略彈性剛度，所以相對速度為零時，不能把既有位移視為持續阻尼力的來源；那種隨位移產生的回復力屬彈性元件的描述。",
    "explanation": "黏滯阻尼器在活塞相對運動時，藉流體阻力反抗運動並耗能。題設忽略彈性剛度，所以相對速度為零時，不能把既有位移視為持續阻尼力的來源；那種隨位移產生的回復力屬彈性元件的描述。",
    "optionExplanations": [
      "將純黏滯元件錯當成彈簧。",
      "題設未分配任何重力給阻尼器，也不能由阻尼模型推出固定比例。",
      "黏滯力與相對速度有關，不會僅在靜止時達最大。",
      "正確：正確區分速度驅動的耗能及位移驅動的彈性力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FEMA P-749｜耐震設計概念：流體黏滯阻尼器",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-749-earthquake-resistant-design-concepts_112022.pdf#page=149"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-097",
    "slug": "structure",
    "source": "original",
    "questionNo": 97,
    "year": 0,
    "subject": "建築結構",
    "chapter": "土壤液化",
    "question": "地震快速反覆剪動一層飽和鬆砂，短時間內排水受限。若總應力近似沒有變動，但正的超額孔隙水壓大幅上升，何者是最直接的影響？",
    "options": [
      "粒間有效應力降低，可使剪力強度下降，嚴重時可能液化",
      "有效應力隨孔隙水壓同步增加，砂土必然更加堅硬",
      "只要砂粒材料沒變，孔隙水壓與土層承載無關",
      "孔隙水壓上升的主要作用是提高砂粒自身的抗壓強度"
    ],
    "answer": 0,
    "solution": "飽和土中，有效應力為總應力扣除孔隙水壓。短時間排水受限且超額孔隙水壓升高時，砂粒接觸可傳遞的應力下降，使土層抗剪與支承能力降低；當有效應力很低，便可能出現液化行為。",
    "explanation": "飽和土中，有效應力為總應力扣除孔隙水壓。短時間排水受限且超額孔隙水壓升高時，砂粒接觸可傳遞的應力下降，使土層抗剪與支承能力降低；當有效應力很低，便可能出現液化行為。",
    "optionExplanations": [
      "正確：指出土骨架有效應力及剪力強度下降的因果。",
      "在總應力近似不變時，孔隙水壓與有效應力變化方向相反。",
      "組成顆粒未改變不代表粒間傳力不變。",
      "關鍵在土骨架接觸應力，不是砂粒材料本身變強。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 USGS｜地震影響：飽和粒狀土液化與孔隙水壓",
        "url": "https://www.usgs.gov/programs/earthquake-hazards/what-are-effects-earthquakes"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-098",
    "slug": "structure",
    "source": "original",
    "questionNo": 98,
    "year": 0,
    "subject": "建築結構",
    "chapter": "擋土牆側壓",
    "question": "同一種乾燥回填砂、相同牆高與上載條件，甲牆由地下樓層固定，側向變形可忽略；乙牆有足夠位移離開回填土，使主動狀態充分動員。只比較位移對土壓模型的選擇，何者正確？",
    "options": [
      "兩牆只要高相同，都一定已充分動員主動土壓",
      "甲較接近靜止土壓，乙才符合題設的主動土壓",
      "甲沒有側移便完全不承受側向土壓",
      "乙向離開回填土的方向位移，所以應以充分被動土壓判斷"
    ],
    "answer": 1,
    "solution": "回填土的側壓狀態不只看土質和牆高，還和牆能否移動有關。甲受拘束而近似不側移，較接近靜止土壓；乙向離開回填土的方向移動，且題設已足以動員主動狀態，才適用主動土壓概念。",
    "explanation": "回填土的側壓狀態不只看土質和牆高，還和牆能否移動有關。甲受拘束而近似不側移，較接近靜止土壓；乙向離開回填土的方向移動，且題設已足以動員主動狀態，才適用主動土壓概念。",
    "optionExplanations": [
      "相同高度和土壤仍可能因變形拘束不同而有不同側壓模式。",
      "正確：分別對應近乎不動及足夠向外移動的條件。",
      "牆不移動仍會承受回填土側壓，不能取零。",
      "被動狀態對應牆向土體推擠，與題設方向不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜擋土構造位移與靜止、主動及被動土壓",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/10077/002.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-099",
    "slug": "structure",
    "source": "original",
    "questionNo": 99,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樁基礎傳力",
    "question": "一根深樁承受軸向壓力，量測顯示樁身的壓縮軸力由樁頭往樁底逐漸減少，但在樁尖仍有非零壓力。題設忽略樁自重與沿途其他外力。對傳力的最佳解讀是什麼？",
    "options": [
      "樁頭荷載全部傳到樁尖，樁側不能提供支承",
      "樁頭荷載全部被樁側承受，樁尖壓力必為零",
      "沿樁身逐步由樁側傳給土層，剩餘的軸力則由樁尖端承傳遞",
      "樁身軸力下降證明樁側只施加向下的負摩擦力"
    ],
    "answer": 2,
    "solution": "取樁身上部的自由體，可把下方截面的軸力減少量解讀為該段已有部分壓力由樁側正摩擦傳給土層。樁尖尚有非零軸力，表示尚未轉出的部分經樁端承載傳入地基。",
    "explanation": "取樁身上部的自由體，可把下方截面的軸力減少量解讀為該段已有部分壓力由樁側正摩擦傳給土層。樁尖尚有非零軸力，表示尚未轉出的部分經樁端承載傳入地基。",
    "optionExplanations": [
      "若全由樁端承擔，忽略自重時不會有題設沿樁的顯著減力。",
      "取樁尖非零壓力與題設明確矛盾。",
      "正確：同時解釋樁身壓力衰減及樁尖仍有負擔。",
      "向下的負摩擦會對樁增添向下作用，不能解釋此區段的壓力衰減。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜樁基礎軸向荷載試驗：樁側摩擦與端承",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/geotechnical/05159/chapter4.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-100",
    "slug": "structure",
    "source": "original",
    "questionNo": 100,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樁基礎沉陷與拖曳",
    "question": "新填土下方為會壓密的軟土，樁基礎則由更深的堅硬地層支承。在某一樁身區段，周圍軟土長期向下沉得比同一深度的樁身更多。土層相對樁的這種運動，最可能對該段樁施加何種作用？",
    "options": [
      "向上的樁側力，必可抵銷全部樁頭壓力",
      "相對沉陷只改變地面高程，不可能產生樁側作用",
      "僅在樁尖形成水平剪力，樁側無作用",
      "向下的負摩擦力，形成拖曳荷載並增加部分樁身軸向壓力"
    ],
    "answer": 3,
    "solution": "樁側摩擦方向取決於同一深度土與樁的相對位移。若土體向下沉得比樁多，土會沿該段樁側向下拖曳樁身；這是附加作用而非一般向上的正側阻，評估時應查核相關軸力及沉陷需求。",
    "explanation": "樁側摩擦方向取決於同一深度土與樁的相對位移。若土體向下沉得比樁多，土會沿該段樁側向下拖曳樁身；這是附加作用而非一般向上的正側阻，評估時應查核相關軸力及沉陷需求。",
    "optionExplanations": [
      "土相對樁往下移，對樁的拖曳方向也是向下。",
      "介面有相對位移時，樁側可動員剪力。",
      "題設是樁側豎向相對運動，不是只作用於樁尖的水平問題。",
      "正確：正確描述負摩擦力方向與對樁軸力的影響。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜樁周土相對沉陷與負摩擦拖曳",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/bridge/17060/index.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-045",
    "slug": "law",
    "source": "original",
    "questionNo": 45,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "防火避難與出入口",
    "question": "某六層辦公建築的直通樓梯於避難層沒有直接開向道路或避難用通路的出口，圖說只規劃一處避難層出入口直接通往道路。未採其他經認可之替代方式。只依《建築技術規則建築設計施工編》第 90 條第一款，何者正確？",
    "options": [
      "應設二處以上不同方向的出入口，其中至少一處應直接通向道路",
      "只要唯一出入口通道路且很寬，便符合第一款",
      "若樓地板面積未超過 500 m²，六層建築一律不用檢討此款",
      "只要增加第二個同方向的出入口，就一定滿足此款"
    ],
    "answer": 0,
    "solution": "第 90 條第一款的適用門檻包含樓層數及指定用途的面積條件，兩者是擇一。題設達六層且無直通樓梯在避難層直接開向道路或避難用通路的例外，須有兩處以上不同方向的出入口，且至少一處直通道路。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 90 條第一款的適用門檻包含樓層數及指定用途的面積條件，兩者是擇一。題設達六層且無直通樓梯在避難層直接開向道路或避難用通路的例外，須有兩處以上不同方向的出入口，且至少一處直通道路。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "正確：同時滿足出入口數量、方向及至少一處直通道路。",
      "單處加寬不能替代規定的不同方向出入口。",
      "達六層已構成一項門檻，不必另等面積門檻。",
      "重點不只是數量，出入口方向也須依條文安排。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 90 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 90 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=90",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-046",
    "slug": "law",
    "source": "original",
    "questionNo": 46,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "防火避難與步行距離",
    "question": "某辦公層的居室與樓梯間之間有隔間及避難走廊，該直通樓梯確為安全梯。依《建築技術規則建築設計施工編》第 93 條，檢討從居室內某點到樓梯口的步行距離時，哪項正確？",
    "options": [
      "以平面直線穿越牆壁量至樓梯中心即可",
      "依隔間後可實際通行的路徑計算，安全梯得以進入樓梯間的防火門為終點",
      "一律計算至安全梯通達地面後的建築基地界線",
      "依走廊可行路徑量測，但任何種類的直通樓梯均只需到最近一扇房門"
    ],
    "answer": 1,
    "solution": "第 93 條檢查的是隔間完成後的可行步行路徑，不是平面穿牆直線。通常以直通樓梯第一階為量測終點；題設採安全梯時，條文容許改以進入該樓梯間的防火門作為終點。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 93 條檢查的是隔間完成後的可行步行路徑，不是平面穿牆直線。通常以直通樓梯第一階為量測終點；題設採安全梯時，條文容許改以進入該樓梯間的防火門作為終點。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "直線穿過隔間不是人員可以使用的避難路徑。",
      "正確：同時掌握可行路徑及安全梯的量測例外。",
      "將樓層內到樓梯口的檢討與通達基地界線混為一談。",
      "最近一扇房門不一定是進入安全梯樓梯間的防火門。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 93 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 93 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=93",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-047",
    "slug": "law",
    "source": "original",
    "questionNo": 47,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "防火避難與直通樓梯",
    "question": "某防火構造建築的地下一層，依本章規定計入檢討的樓地板面積恰為 200 m²。未採另行認可的替代方式。僅依《建築技術規則建築設計施工編》第 95 條的地下層面積門檻，對該層至少應設置的直通樓梯座數，何者正確？",
    "options": [
      "恰好 200 m² 不算，必須大於 200 m² 才有要求",
      "地下層只有達地下二層才需按該條檢討",
      "恰好 200 m² 已達「以上」門檻，應有二座以上直通樓梯通達避難層或地面",
      "可用同一座樓梯的上下兩段作為二座，不必增加另一座"
    ],
    "answer": 2,
    "solution": "第 95 條第一項第一款對題設地下層採二百平方公尺以上的門檻，等於二百已包括在內。達門檻的該層應有二座以上直通樓梯達避難層或地面；這不同於只核對樓梯的梯段或樓層深度。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 95 條第一項第一款對題設地下層採二百平方公尺以上的門檻，等於二百已包括在內。達門檻的該層應有二座以上直通樓梯達避難層或地面；這不同於只核對樓梯的梯段或樓層深度。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "將包含等值的「以上」誤讀成不含等值的「超過」。",
      "條文在這項條件以地下層面積判斷，不限地下二層。",
      "正確：正確適用含等值的門檻，並核對樓梯數及通達位置。",
      "同一座樓梯的兩段不是彼此獨立的二座樓梯。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 95 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 95 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=95",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-048",
    "slug": "law",
    "source": "original",
    "questionNo": 48,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "防火避難與安全梯",
    "question": "某案設置室內安全梯，擬裝在進入梯間出入口的門具有一小時防火時效、半小時阻熱性，寬度也符合規定。但產品未能證明具有遮煙性能，細部另設一道凸起門檻。只依《建築技術規則建築設計施工編》第 97 條第一款第二目，何者正確？",
    "options": [
      "防火時效合格，遮煙性能不需另核對，門檻可保留",
      "只需拆除門檻，現有防火門可直接視為具遮煙性能",
      "只需取得遮煙性能資料，門檻可作為防煙配件保留",
      "應選用具遮煙性能且符合其餘規格的防火門，並不得設置門檻"
    ],
    "answer": 3,
    "solution": "第 97 條該目對室內安全梯進入口同時規定防火時效、阻熱性及遮煙性能，並禁止設門檻。防火時效和阻熱性合格不能推定遮煙性能已達標，同時也不能用門檻改善氣密為由保留不符的細部。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 97 條該目對室內安全梯進入口同時規定防火時效、阻熱性及遮煙性能，並禁止設門檻。防火時效和阻熱性合格不能推定遮煙性能已達標，同時也不能用門檻改善氣密為由保留不符的細部。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "忽略遮煙性能與不得設門檻兩個獨立條件。",
      "拆門檻並不能補上遮煙性能的核對。",
      "補齊遮煙條件後，門檻仍不得設置。",
      "正確：逐項滿足產品性能與構造細部要求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 97 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 97 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=97",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-049",
    "slug": "law",
    "source": "original",
    "questionNo": 49,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙設置範圍",
    "question": "某非公共建築物新建案，基地面積 149 m²，已確認符合第 167 條第一項第三款的基地面積條件，且未取得任何特殊免設核准。只問同條第二項：何者正確？",
    "options": [
      "即使屬第一項例外，地面層原則仍應設置無障礙通路",
      "符合基地面積例外後，地面層一律無須無障礙通路",
      "地面層須等樓上設有無障礙廁所才需要通路",
      "是否設地面層通路只看承造人願不願意"
    ],
    "answer": 0,
    "solution": "第 167 條第一項列出新建、增建物的例外情形，但第二項仍保留這些建築物地面層設置無障礙通路的原則。除非另外符合並經核准的免設條件，不能把面積例外直接擴大為地面層通路免設。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 167 條第一項列出新建、增建物的例外情形，但第二項仍保留這些建築物地面層設置無障礙通路的原則。除非另外符合並經核准的免設條件，不能把面積例外直接擴大為地面層通路免設。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "正確：第一項例外和第二項保留義務須分開判斷。",
      "把一般例外誤認成所有地面層通路的一律豁免。",
      "同條第二項並未以樓上廁所設置為前提。",
      "該項是建築管理規定，不由承造人個人意願決定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 167 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 167 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-050",
    "slug": "law",
    "source": "original",
    "questionNo": 50,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙通路",
    "question": "一座旅館依法須設無障礙客房，客房內的無障礙設施已完成設計；但從電梯到客房，唯一現有走法有一段無替代設施的階梯，不能形成符合規範的無障礙通路。只依《建築技術規則建築設計施工編》第 167 條之 1，何者正確？",
    "options": [
      "只要房內配置符合，即不需檢討到達路徑",
      "無障礙客房仍應有無障礙通路通達，需處理路徑中斷",
      "飯店承諾有服務人員帶位，就等同設置合規通路",
      "無障礙通路只要求通達停車空間，不涵蓋客房"
    ],
    "answer": 1,
    "solution": "第 167 條之 1 要求無障礙通路通達指定空間，具無障礙設施的客房是其中之一。客房內部即使合格，途中若只有無法以無障礙方式通過的階梯，仍須調整設計讓通路完整通達。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 167 條之 1 要求無障礙通路通達指定空間，具無障礙設施的客房是其中之一。客房內部即使合格，途中若只有無法以無障礙方式通過的階梯，仍須調整設計讓通路完整通達。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "目的地室內合規不能代替可達性。",
      "正確：同時對應客房列舉項目與題設通路斷點。",
      "人員帶位不等於已設法定無障礙通路。",
      "該條另列客房等多種應有通路通達的空間。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 167-1 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 167-1 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167-1",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-051",
    "slug": "law",
    "source": "original",
    "questionNo": 51,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙浴室",
    "question": "同一新建基地有兩幢分開的宿舍，題設兩幢皆適用無障礙建築物專章、各自設有共用浴室且均無免設核准。設計只在甲幢安排一處無障礙浴室。依《建築技術規則建築設計施工編》第 167 條之 4，乙幢如何檢討？",
    "options": [
      "全基地已有一處，可直接把甲幢的配置視為乙幢合格",
      "乙幢共用浴室面積比甲幢小，所以必然免設",
      "乙幢同樣至少要有一處無障礙浴室，該條以每幢計算",
      "只要乙幢有一間無障礙廁所，該條的共用浴室要求即可自動免除"
    ],
    "answer": 2,
    "solution": "第 167 條之 4 的條件是建築物設有共用浴室，最低設置要求以每幢建築物計。題設甲、乙是分開的兩幢且都有共用浴室，甲幢已有一處無障礙浴室，並不能抵充乙幢須設的一處。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "第 167 條之 4 的條件是建築物設有共用浴室，最低設置要求以每幢建築物計。題設甲、乙是分開的兩幢且都有共用浴室，甲幢已有一處無障礙浴室，並不能抵充乙幢須設的一處。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "誤把每幢計算改成全基地合併計算。",
      "該條未設以兩幢相對浴室面積大小免除的例外。",
      "正確：按兩幢分別檢核，每幢各須至少一處。",
      "廁所與浴室不是同一項設備要求，不能直接抵充。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 167-4 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 167-4 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167-4",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-052",
    "slug": "law",
    "source": "original",
    "questionNo": 52,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙觀眾席",
    "question": "某劇場的固定座椅席位數量恰為 1,001 個，並已確認不包括另需設置的輪椅觀眾席。只依《建築技術規則建築設計施工編》第 167 條之 5，至少須設多少個輪椅觀眾席？",
    "options": [
      "1 個",
      "9 個",
      "11 個",
      "10 個"
    ],
    "answer": 3,
    "solution": "固定座椅在 851 至 1,000 個時至少有 9 個輪椅觀眾席。超過 1,000 的部分每 150 個再加 1 個，不足 150 個也計一組。題設只超過 1 個，但仍須在原基礎上加 1，因此最低為 10 個。（法規核對：民國 115 年 12 月 8 日。）",
    "explanation": "固定座椅在 851 至 1,000 個時至少有 9 個輪椅觀眾席。超過 1,000 的部分每 150 個再加 1 個，不足 150 個也計一組。題設只超過 1 個，但仍須在原基礎上加 1，因此最低為 10 個。（法規核對：民國 115 年 12 月 8 日。）",
    "optionExplanations": [
      "只算超額部分增加的席位，漏掉原有最低 9 個。",
      "將超出 1 席的不足一組情形誤作不計。",
      "題設超出部分只形成一組，不能加兩個。",
      "正確：9 加上超額未滿 150 個所須增加的 1 個，得 10。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築技術規則建築設計施工編第 167-5 條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築技術規則建築設計施工編第 167-5 條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167-5",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070115"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-097",
    "slug": "environment",
    "source": "original",
    "questionNo": 97,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "基地雨洪與生態滯留",
    "question": "一處接收廣場逕流的下凹植栽設施，原地土壤入滲率低。設計在種植介質下設穿孔排水管，表面另有高位溢流口。若只問正常排水與超量雨水的分工，何者最合理？",
    "options": [
      "下排水管收集滲過介質的水；高位溢流口在超過設計蓄水高程時導出超量水",
      "下排水管的目的在讓地表所有雨水不經介質直接排走",
      "高位溢流口應在任何降雨一開始就接走全部逕流",
      "只要有耐濕植栽，原地低入滲就不必設計任何出水路徑"
    ],
    "answer": 0,
    "solution": "下凹植栽設施先暫存進流水，水可穿過種植介質；下伏土不易入滲時，穿孔下排水管可收集穿過介質的水並送往出水處。高位溢流口則在積水達設計高程時提供備援，兩者不同於從入口直接旁通。",
    "explanation": "下凹植栽設施先暫存進流水，水可穿過種植介質；下伏土不易入滲時，穿孔下排水管可收集穿過介質的水並送往出水處。高位溢流口則在積水達設計高程時提供備援，兩者不同於從入口直接旁通。",
    "optionExplanations": [
      "正確：分別說明濾後水的正常出路及高水位的超量出路。",
      "設在介質下的排水管接收已流經介質的水，並非直接搬走地表所有雨水。",
      "高位溢流口須等水位升至設計高度才發揮溢流功能。",
      "耐濕植栽不能取代出水路徑及容量檢核。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA｜生態滯留設計手冊：介質、下排水及溢流",
        "url": "https://www.epa.gov/system/files/documents/2023-11/bioretentiondesignhandbook_plainnov2023.pdf#page=16"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-098",
    "slug": "environment",
    "source": "original",
    "questionNo": 98,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "透水鋪面與維護",
    "question": "一處透水鋪面剛完工時下雨不易積水，鄰近工程完成後，泥砂大量被帶到表面。現場檢查確認雨水仍可順利流出下方排水管，但表層孔隙被細泥填塞，水從表面進入變慢。何者最直接恢復原功能？",
    "options": [
      "只更換下方管徑較大的排水管",
      "使用符合鋪面系統的清孔或吸除細泥方式，並減少上游泥砂再進入",
      "用不透水塗層把鋪面所有孔隙封住",
      "增加室外環境排風，讓泥砂乾燥後留在原孔隙中"
    ],
    "answer": 1,
    "solution": "透水鋪面若被表層細粒堵塞，會在雨水進入鋪面時就遇到阻力，即使下方排水管仍通暢也會積水。應依材料及維護規劃將沉積物移除，並控制泥砂來源，避免新清出的孔隙再被填回。",
    "explanation": "透水鋪面若被表層細粒堵塞，會在雨水進入鋪面時就遇到阻力，即使下方排水管仍通暢也會積水。應依材料及維護規劃將沉積物移除，並控制泥砂來源，避免新清出的孔隙再被填回。",
    "optionExplanations": [
      "下排水暢通已是題設條件，改管未處理表面堵塞。",
      "正確：清除細泥與控制來源，分別處理既有缺陷與再堵風險。",
      "封孔會取消透水功能，目的相反。",
      "乾泥仍可留在孔隙內，並不等於清通。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA｜綠色基礎設施安裝、運轉及維護：透水鋪面",
        "url": "https://www.epa.gov/green-infrastructure/green-infrastructure-installation-operation-and-maintenance"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-099",
    "slug": "environment",
    "source": "original",
    "questionNo": 99,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "基地再生水利用",
    "question": "一棟宿舍擬將淋浴排水收集後供沖廁，已確認該用途須依適用規定管理。設計提案指出水看起來清澈，所以可比照飲用自來水直接接入，不必確認水質。哪種技術觀念最合理？",
    "options": [
      "來源是淋浴排水，因此保存後自動等同飲用水",
      "設計只須核算每日可收集體積，完全不必顧及再用途",
      "須根據收集水的特性與沖廁用途決定處理及水質要求，並以獨立非飲用水系統供給",
      "一律把屋頂雨水與淋浴排水混在一起，便不需處理或識別水路"
    ],
    "answer": 2,
    "solution": "淋浴排水即使沒有明顯顏色，其原水性質仍不同於飲用水。應先比對來源和沖廁用途所需的水質與處理，再確認非飲用水專用管路及用水安全；只看清澈度或收集量不能代替這些設計判斷。",
    "explanation": "淋浴排水即使沒有明顯顏色，其原水性質仍不同於飲用水。應先比對來源和沖廁用途所需的水質與處理，再確認非飲用水專用管路及用水安全；只看清澈度或收集量不能代替這些設計判斷。",
    "optionExplanations": [
      "外觀清澈不等同飲用水水質。",
      "可收集量只是容量評估，非水質與管路安全的替代。",
      "正確：應依原水與用途決定處理，並將非飲用水供應識別區分。",
      "混水不會自動提升水質，也不能免去專用管路辨識。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA WaterSense｜建築現地替代水源、處理與沖廁回用",
        "url": "https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_8_Alternative_Water.pdf#page=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-100",
    "slug": "environment",
    "source": "original",
    "questionNo": 100,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給水泵浦與氣蝕",
    "question": "某離心式給水泵運轉時出現類似碎石撞擊的聲音。檢查已排除入口吸入外部空氣及軸承故障；題設量測顯示葉輪入口的局部絕對壓力低於該水溫的飽和蒸氣壓。何者最符合氣蝕機制？",
    "options": [
      "水槽水位一定超過泵浦高度，所以泵浦吸入外部空氣",
      "高壓區先生出水蒸氣泡，再於低壓區壓潰",
      "破壞機制是不論管速如何，快關下游閥都會直接刮傷葉輪",
      "低壓處形成蒸氣泡，隨水流進入較高壓區後崩潰，可造成噪音及侵蝕"
    ],
    "answer": 3,
    "solution": "若泵內局部絕對壓力低於液體蒸氣壓，水可能汽化成泡。氣泡移到壓力較高處後崩潰，造成局部衝擊、噪音和可能的葉輪侵蝕；這些泡來自液體汽化，不是外部漏入的空氣。",
    "explanation": "若泵內局部絕對壓力低於液體蒸氣壓，水可能汽化成泡。氣泡移到壓力較高處後崩潰，造成局部衝擊、噪音和可能的葉輪侵蝕；這些泡來自液體汽化，不是外部漏入的空氣。",
    "optionExplanations": [
      "題設已排除吸入外界空氣，水位條件也未由題目給定。",
      "汽化與崩潰的相對壓力方向寫反。",
      "快關閥所產生的壓力突波不是題設所描述的氣蝕機理。",
      "正確：完整指出低壓汽化及較高壓處氣泡崩潰的過程。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 DOE 工程基礎手冊｜離心泵氣蝕與吸入條件",
        "url": "https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1018-93_VOL1.pdf#page=106"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-101",
    "slug": "environment",
    "source": "original",
    "questionNo": 101,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給水管路與水錘",
    "question": "一段長給水管原本有穩定水流，末端快速關閥時出現敲擊聲，壓力記錄也顯示短暫突升，隨後回到較穩定的數值。何者最能解釋這種水錘現象？",
    "options": [
      "閥門使流速突然改變，壓力擾動以波的形式沿管路傳播",
      "關閥後水溫一定迅速增加，使管路永久膨脹",
      "聲音是由樓板混凝土徐變造成，不涉及管內水流",
      "發生壓力尖峰表示管內每一處的穩定靜壓從此永久增加"
    ],
    "answer": 0,
    "solution": "水流有慣性，閥門快速關閉使流速突變，液體與管壁的彈性使此擾動以壓力波傳播，產生短暫突升或其他瞬態變化。這和設備維持新工況後的穩定靜壓不同。",
    "explanation": "水流有慣性，閥門快速關閉使流速突變，液體與管壁的彈性使此擾動以壓力波傳播，產生短暫突升或其他瞬態變化。這和設備維持新工況後的穩定靜壓不同。",
    "optionExplanations": [
      "正確：說明突變流速和瞬態壓力波的直接因果。",
      "題設沒有瞬間升溫的證據，水錘本身也不是靠加熱形成。",
      "題設同時出現管路敲擊和瞬態水壓，應先用流體機理解釋。",
      "壓力尖峰是瞬態，不能視為永久提高整條管路靜壓。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 DOE 工程基礎手冊｜流體流動、水錘及壓力突波",
        "url": "https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1012-92_VOL3.pdf#page=65"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-102",
    "slug": "environment",
    "source": "original",
    "questionNo": 102,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱水供應與循環",
    "question": "多支路生活熱水回水系統已運轉。測得靠近循環泵的一支回水量過大，遠端支路卻流量偏低，久未用水後遠端龍頭要等很久。熱源、保溫與管路皆已查驗，且沒有堵塞。最對症的後續是什麼？",
    "options": [
      "只測總回水量，達總量就代表每個分支都符合設計",
      "查核各循環支路並依核准方式做流量平衡，以讓遠近支路達到各自設計條件",
      "完全關閉遠端回水支路，讓熱水更容易往該支路移動",
      "拆掉管路保溫，藉散熱增加來修正各支路流量差異"
    ],
    "answer": 1,
    "solution": "總循環量不表示每條並聯支路都流量足夠；近端阻力較小時，可能分走較多流量，遠端熱水補給不足。依個別支路量測結果調整平衡裝置，並核對遠端使用表現，才是在處理分配失衡。",
    "explanation": "總循環量不表示每條並聯支路都流量足夠；近端阻力較小時，可能分走較多流量，遠端熱水補給不足。依個別支路量測結果調整平衡裝置，並核對遠端使用表現，才是在處理分配失衡。",
    "optionExplanations": [
      "總量合格仍可能同時存在一支過量、一支不足。",
      "正確：個別量測與平衡直接修正分流問題。",
      "關閉遠端回水會使該段失去循環，不符合改善目的。",
      "拆保溫增加熱損失，不能當成水力平衡措施。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Caleffi 技術手冊 idronics｜多支路生活熱水循環與平衡",
        "url": "https://www.caleffi.com/sites/default/files/media/external-file/Idronics_21_NA_Recirculating%20domestic%20hot%20water%20systems.pdf#page=16"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-103",
    "slug": "environment",
    "source": "original",
    "questionNo": 103,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "設備振動與聲環境",
    "question": "屋頂設備已裝有彈簧隔振器，樓下仍出現與設備運轉同步的低頻振動。查驗發現一段剛性管路把設備本體接到固定於樓板的支架，測試確認振動主要經此路徑傳遞。哪個改善最對症？",
    "options": [
      "僅貼吸音材在樓下牆壁，保留設備至樓板的剛性連接",
      "將隔振底座鎖死，使設備與樓板貼緊",
      "查核管路及支架的振動跨接，按核准方式加入柔性連接及合適支承",
      "只加厚樓下的窗玻璃，不更動設備或管線支承"
    ],
    "answer": 2,
    "solution": "設備底座的隔振器只能削弱經底座傳遞的振動。若設備同時有通往樓板的剛性管路，振動就可能繞過隔振底座；應針對管路及固定點設計柔性連接及適當支承，並核對其不另形成剛性短路。",
    "explanation": "設備底座的隔振器只能削弱經底座傳遞的振動。若設備同時有通往樓板的剛性管路，振動就可能繞過隔振底座；應針對管路及固定點設計柔性連接及適當支承，並核對其不另形成剛性短路。",
    "optionExplanations": [
      "吸音材主要影響室內空氣聲，未處理已確認的結構傳振路徑。",
      "鎖死底座會破壞底座原有的隔振作用。",
      "正確：直接切入實測確認的旁通傳振機制。",
      "玻璃隔聲改善不會解除管路對樓板的振動傳遞。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook｜設備噪音、隔振與柔性連接",
        "url": "https://handbook.ashrae.org/handbooks/A23/SI/a23_ch49/a23_ch49_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-104",
    "slug": "environment",
    "source": "original",
    "questionNo": 104,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "辦公空間聲環境",
    "question": "開放辦公室不增隔間，擬以電子聲遮蔽降低鄰座談話被聽懂的程度。建築構造及發話聲量均不變，也不主張增加隔音性能。何者最符合聲遮蔽的作用？",
    "options": [
      "用喇叭把每句話反向播放，以便在室內所有座位完全消去人聲",
      "只要喇叭一開，隔間的實驗室隔音等級就會提高",
      "刻意將談話者的音量逐句放大，便會提高其他座位的私密性",
      "加入適度、經調整的背景聲，使鄰座談話相對背景較不易辨識"
    ],
    "answer": 3,
    "solution": "聲遮蔽不是增加牆體的隔音量，而是在維持舒適的前提下，提供分布及頻譜合適的低量背景聲。談話到達鄰座時與背景的差異變小，語音較不易辨認；這也不能保證所有位置的談話都完全不可聽見。",
    "explanation": "聲遮蔽不是增加牆體的隔音量，而是在維持舒適的前提下，提供分布及頻譜合適的低量背景聲。談話到達鄰座時與背景的差異變小，語音較不易辨認；這也不能保證所有位置的談話都完全不可聽見。",
    "optionExplanations": [
      "背景聲遮蔽不是逐句反相的全室主動消音。",
      "未改牆體構造，不應宣稱隔間本身實驗室隔音等級提高。",
      "放大談話通常增加可辨識度，與遮蔽目的相反。",
      "正確：描述背景聲降低語音可辨識度的機制。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 GSA Sound Matters｜辦公聲環境與電子聲遮蔽",
        "url": "https://www.gsa.gov/system/files/GSA_Sound_Matters_%28Dec_2011%29_508.pdf#page=39"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-085",
    "slug": "construction",
    "source": "original",
    "questionNo": 85,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "整地與路床查驗",
    "question": "一段廣場鋪面路床，少數抽驗點的密度達到規定，依核准程序做承載試輾時，有一小區反覆冒泥並在輪載下明顯起伏。哪個判讀最適當？",
    "options": [
      "把異常區域標出再調查含水、軟弱層及處置需要，不用離散點密度合格結果直接放行該區",
      "試輾只用於確認完成面色澤，冒泥不是路床查驗訊號",
      "抽驗點合格便能證明整個區域同樣均勻，應立即鋪面覆蓋",
      "用輪胎留下的紋路直接計算該區精確乾密度，不必再試驗"
    ],
    "answer": 0,
    "solution": "承載試輾可在載重行經區域找出局部軟弱、變形或冒泥，但不能精確換算乾密度。抽點密度試驗與覆蓋式觀察查驗的對象不同，前者合格不能抹除後者發現的局部異常，應先定位並調查。",
    "explanation": "承載試輾可在載重行經區域找出局部軟弱、變形或冒泥，但不能精確換算乾密度。抽點密度試驗與覆蓋式觀察查驗的對象不同，前者合格不能抹除後者發現的局部異常，應先定位並調查。",
    "optionExplanations": [
      "正確：保留定位紀錄並追查局部異常原因，不把不同方法的結果相互替代。",
      "冒泥和受載起伏正是試輾可辨識的問題。",
      "離散試點無法證明所有未測位置情況相同。",
      "試輾的可見變形不是精確乾密度量測。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜路床施工查驗：承載試輾與局部軟弱點",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/05037/08.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-086",
    "slug": "construction",
    "source": "original",
    "questionNo": 86,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鑽掘樁施工查驗",
    "question": "某鑽掘樁將由樁底岩層提供重要端承。鑽孔深度符合設計，但澆置前依核准方法查到孔底沉渣厚度超過本案允許值。哪個作法最對症？",
    "options": [
      "只再量鑽孔深度，深度合格便可忽略沉渣",
      "在澆置前依程序清理沉渣並重驗孔底，達標後才做下道工序",
      "改增加樁頂混凝土高度，讓其重量把沉渣壓平",
      "直接加大混凝土澆置量，視為必然能把沉渣清走"
    ],
    "answer": 1,
    "solution": "鑽孔達到設計深度不等於混凝土已能與可靠的端承層良好接觸。鬆散沉渣可能影響樁底端承與沉陷，也可能混入新澆混凝土，因此應在可查驗時清底並重驗，而不是期待澆置自己消除缺陷。",
    "explanation": "鑽孔達到設計深度不等於混凝土已能與可靠的端承層良好接觸。鬆散沉渣可能影響樁底端承與沉陷，也可能混入新澆混凝土，因此應在可查驗時清底並重驗，而不是期待澆置自己消除缺陷。",
    "optionExplanations": [
      "深度及孔底清潔是不同查驗事項。",
      "正確：清底複驗直接回應沉渣超限及題設鄰近澆置工序。",
      "提高樁頂不會清除樁底沉渣，也可能改變設計條件。",
      "增加澆置量不能證明雜物已清除或孔底可承壓。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA GEC10｜鑽掘樁施工及設計：孔底清理與端承",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/nhi18024.pdf#page=665"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-087",
    "slug": "construction",
    "source": "original",
    "questionNo": 87,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土地坪早期裂縫",
    "question": "一片尚未凝結硬化的露天地坪，在乾風下表面出現數條淺裂縫。題設已排除支承沉陷及施工荷載，並確認表面水分蒸發速率一度大於泌水補給。哪項最能說明塑性收縮裂縫？",
    "options": [
      "裂縫一定是硬化數月後的乾縮所致",
      "蒸發速率大於泌水時，表面會累積越來越厚的泌水層",
      "表面在塑性階段先失水收縮，受下方未同等收縮的材料拘束而可能開裂",
      "裂縫表示表面已形成完全硬化的受壓層，不需檢查早期失水"
    ],
    "answer": 2,
    "solution": "新拌混凝土表面失水若超過泌水補給，可能在尚未硬化的階段開始收縮。下方材料沒有同等收縮時，表層變形受到拘束，且這時抗拉能力很低，因而可能出現塑性收縮裂縫。",
    "explanation": "新拌混凝土表面失水若超過泌水補給，可能在尚未硬化的階段開始收縮。下方材料沒有同等收縮時，表層變形受到拘束，且這時抗拉能力很低，因而可能出現塑性收縮裂縫。",
    "optionExplanations": [
      "題設裂縫在尚未硬化時發生，不是數月後才有的現象。",
      "蒸發移除的水比補給多，不能據此推定表面積水增厚。",
      "正確：同時指出塑性時段、表層失水及收縮拘束。",
      "裂縫早於硬化，不能把早期失水排除。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜鋪面混凝土早齡裂縫與塑性收縮",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/04122/03.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-088",
    "slug": "construction",
    "source": "original",
    "questionNo": 88,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "多層混凝土臨時支撐",
    "question": "多層建物準備澆置上一層樓板，下方樓板仍處於早齡期。施工班打算只看上層模板是否平整，不依核准配置核對下方支撐或回撐。哪項最能指出查驗缺口？",
    "options": [
      "新混凝土未硬化不會有自重，故無須確認傳力",
      "支撐如有合格廠牌，即不用知道載重落在哪些樓層",
      "只要完工後可承受使用載重，任何施工階段都不需檢核",
      "須核對當下模板、支撐及回撐如何傳遞施工載重，以及受力樓板在當時的承載條件"
    ],
    "answer": 3,
    "solution": "新澆混凝土、模板及作業載重在施工階段會透過支撐或回撐分配給下方樓板。早齡樓板的實際承載狀況與最終設計工況不一定相同，應依核准方案核對支撐路徑、受力樓層及撤裝時序。",
    "explanation": "新澆混凝土、模板及作業載重在施工階段會透過支撐或回撐分配給下方樓板。早齡樓板的實際承載狀況與最終設計工況不一定相同，應依核准方案核對支撐路徑、受力樓層及撤裝時序。",
    "optionExplanations": [
      "材料未硬化仍有自重，且需要支撐。",
      "個別產品合格不能代替整體載重分配查驗。",
      "完成狀態的承載不能代表養護中各樓層的施工階段承載。",
      "正確：正確關注施載當下的實際傳力及早齡承載。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國混凝土學會 ACI 347.2R｜多層混凝土建築支撐及回撐指南",
        "url": "https://www.concrete.org/Portals/0/Files/PDF/Previews/347.2R-17_preview.pdf#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-089",
    "slug": "construction",
    "source": "original",
    "questionNo": 89,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構吊裝與臨時穩定",
    "question": "一跨鋼構的柱與梁剛吊裝就位，最終設計依靠永久斜撐及其接合抵抗側力。現場永久斜撐已放置但尚未完成核准接合，施工方想先拆除臨時拉撐。何者正確？",
    "options": [
      "不得僅以永久斜撐已放置為依據拆撐，應依核准吊裝順序確認當前穩定及傳力成立後處理",
      "柱梁外觀直立即可視為永久抗側系統已生效",
      "安裝永久斜撐的材料一到場，臨時撐就自動失去作用",
      "拆撐只影響工期，不影響尚未完成的鋼構穩定"
    ],
    "answer": 0,
    "solution": "鋼架吊裝中的構件及接合常與完成狀態不同。永久斜撐要能有效傳力，不能只看它是否吊放到位；臨時拉撐移除前應依已核准的吊裝計畫，證實現階段所需的構件及接合已能提供穩定。",
    "explanation": "鋼架吊裝中的構件及接合常與完成狀態不同。永久斜撐要能有效傳力，不能只看它是否吊放到位；臨時拉撐移除前應依已核准的吊裝計畫，證實現階段所需的構件及接合已能提供穩定。",
    "optionExplanations": [
      "正確：用現階段實際穩定及接合狀態作移除判斷。",
      "外觀直立不能證明側向傳力機制完整。",
      "材料到場與安裝接合生效是不同階段。",
      "沒有完成的永久系統可能仍依賴臨時支撐維持穩定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國鋼構學會 AISC｜低層鋼構吊裝及臨時撐設計指南",
        "url": "https://learning.aisc.org/local/catalog/view/product.php?productid=1514"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-090",
    "slug": "construction",
    "source": "original",
    "questionNo": 90,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防火區劃與變位接縫",
    "question": "兩道防火區劃構件交接處設有會張合的變位縫，並須符合本案防火性能。現場擬用同品牌、同系列、但僅有固定縫性能資料的填塞做法。哪個判斷適當？",
    "options": [
      "同品牌代表固定縫與變位縫的系統能力相同",
      "應確認核准防火接縫系統同時適用本案的變位需求、接縫構造及必要防火性能",
      "只要接縫在完工當天閉合，就可忽略使用期間的位移",
      "將所有變位縫以剛性材料填死，便視為防火及位移合格"
    ],
    "answer": 1,
    "solution": "這類接縫的評估不只關注靜止時能否阻隔火，也要確認接縫在預期張合下仍維持系統性能。固定縫資料不能自動證明適合變位縫，應逐項比對認可系統的適用構造、寬度及移動能力。",
    "explanation": "這類接縫的評估不只關注靜止時能否阻隔火，也要確認接縫在預期張合下仍維持系統性能。固定縫資料不能自動證明適合變位縫，應逐項比對認可系統的適用構造、寬度及移動能力。",
    "optionExplanations": [
      "品牌相同不等於兩種接縫系統的受測條件相同。",
      "正確：兼顧預期變形及防火性能，對應本案兩項功能。",
      "完工瞬間的縫寬不能代替使用期間的變位查核。",
      "硬填可能阻礙位移並開裂，不能據此判定兩項性能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UL Solutions｜防火接縫系統 UL 2079 與移動能力",
        "url": "https://www.ul.com/sites/default/files/2022-10/UL-Joint-Numbering-System.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-091",
    "slug": "construction",
    "source": "original",
    "questionNo": 91,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "屋面系統安裝",
    "question": "機械固定式屋面防水系統的核准施工圖，已因風吸力將角隅、周邊及中區分成不同的固定配置，角隅須加強。施工圖說查驗時，發現承包商在角隅沿用中區的固定配置，材料型號不變。何者正確？",
    "options": [
      "材料一樣就表示所有風區的屋面抗掀能力相同",
      "只補做屋面蓄水試驗，就能證明角隅固定抗風符合",
      "角隅風吸力條件不同，應按核准配置檢核固定件與傳力；不能用中區配置或材料同型取代",
      "提高中區固定件數，即可不經設計檢討地抵銷角隅缺失"
    ],
    "answer": 2,
    "solution": "屋面角隅、周邊及中區可承受不同的局部風吸需求，系統抗掀還取決於固定件配置與基層連接。角隅沿用中區做法可能不符合核准配置；蓄水可驗證特定防水問題，不能替代固定抗風查驗。",
    "explanation": "屋面角隅、周邊及中區可承受不同的局部風吸需求，系統抗掀還取決於固定件配置與基層連接。角隅沿用中區做法可能不符合核准配置；蓄水可驗證特定防水問題，不能替代固定抗風查驗。",
    "optionExplanations": [
      "相同膜材不代表不同固定間距與區域的系統能力相同。",
      "蓄水測漏與風吸引起的抗掀傳力是不同查驗。",
      "正確：按各風區要求檢核固定配置及傳力，才對應題設缺失。",
      "局部角隅需求不能用其他區域多做固定件任意抵銷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG｜建築外殼抗風：屋面角隅、周邊及中區風吸",
        "url": "https://legacy.wbdg.org/resources/wind-safety-building-envelope"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-092",
    "slug": "construction",
    "source": "original",
    "questionNo": 92,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "面磚黏著查驗",
    "question": "大尺寸牆磚薄貼試作，用到本案指定黏著材料，磚面平整且縫線整齊。查驗要確認磚背黏著材的接觸覆蓋及邊角支承，而非只看外觀。哪項最直接？",
    "options": [
      "只拿水平尺量完成面平整度",
      "量填縫線寬後認定磚背砂漿一定分布均勻",
      "等待貼磚全部硬化，以肉眼觀察磚面色澤推斷覆蓋",
      "按核准試作方式於可調整時揭查抽樣磚，觀察黏著材轉移與覆蓋，再視結果改進施工"
    ],
    "answer": 3,
    "solution": "飾面看起來平整不代表磚背黏著材均勻接觸，尤其邊角及砂漿條紋間仍可能有空隙。試作時適當揭磚抽查可直接看到砂漿轉移及覆蓋，並在大量施作前依該材料的核准工法修正。",
    "explanation": "飾面看起來平整不代表磚背黏著材均勻接觸，尤其邊角及砂漿條紋間仍可能有空隙。試作時適當揭磚抽查可直接看到砂漿轉移及覆蓋，並在大量施作前依該材料的核准工法修正。",
    "optionExplanations": [
      "平整度針對外觀幾何，不能直接看到磚背覆蓋。",
      "填縫寬度合格不等於接觸面足夠。",
      "色澤不能直接證明背面砂漿接觸，等全部完工也增加返工。",
      "正確：即時抽查能直接觀察接觸與覆蓋，並提早修正。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MAPEI 原廠技術資料｜大尺寸面磚薄貼、轉移及覆蓋查驗",
        "url": "https://cdnmedia.mapei.com/docs/librariesprovider65/products-documents/1_3000027_large-tile-stone-mortar_en-ca_9982a0d78d0d49cc9d145c86e4c8a357.pdf?sfvrsn=d102bd39_0#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-101",
    "slug": "structure",
    "source": "original",
    "questionNo": 101,
    "year": 0,
    "subject": "建築結構",
    "chapter": "拱與支承反力",
    "question": "一理想對稱三鉸拱的兩拱腳同高，跨度 8 m，跨中拱冠鉸比拱腳高 3 m。只有拱冠施加向下集中力 30 kN，忽略自重。問左拱腳對拱的水平反力大小及方向。",
    "options": [
      "20 kN，向右",
      "20 kN，向左",
      "15 kN，向右",
      "40 kN，向右"
    ],
    "answer": 0,
    "solution": "整拱因對稱，兩腳豎向反力各為 15 kN。沿拱冠鉸拆開取左半拱，拱冠鉸的力和拱冠外力對該鉸皆無力矩。以逆時針為正，拱腳水平反力 H 應滿足 3H－15×4＝0，故 H＝20 kN，向右。",
    "explanation": "整拱因對稱，兩腳豎向反力各為 15 kN。沿拱冠鉸拆開取左半拱，拱冠鉸的力和拱冠外力對該鉸皆無力矩。以逆時針為正，拱腳水平反力 H 應滿足 3H－15×4＝0，故 H＝20 kN，向右。",
    "optionExplanations": [
      "正確：左腳向拱跨內側的反力對拱冠產生所需逆時針矩。",
      "20 kN 的數值正確，但向左是拱對左支承的作用方向。",
      "15 kN 是豎向反力，不能用作水平反力。",
      "此數值相當於用全跨 8 m 代替左腳至拱冠的水平距離 4 m。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "密西根大學建築系 Architecture 314｜三鉸拱靜力及水平反力",
        "url": "https://structures1.tcaup.umich.edu/lectures/Lec13/314F24_13_3H_Arches_Notes.pdf#page=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-102",
    "slug": "structure",
    "source": "original",
    "questionNo": 102,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料力學與扭轉",
    "question": "一均質圓軸長 2.0 m，左右端承受等大反向扭矩 1.2 kN·m。材料剪力模數 G＝80 GPa，截面的極慣性矩 J＝3.0×10⁻⁶ m⁴。忽略端部局部效應，按線彈性圓軸扭轉求兩端相對轉角大小。",
    "options": [
      "0.005 rad",
      "0.010 rad",
      "0.020 rad",
      "0.100 rad"
    ],
    "answer": 1,
    "solution": "全段內扭矩大小為 1.2 kN·m，扭轉率為 T/(GJ)，故相對轉角為 TL/(GJ)。將 1.2 kN·m 換成 1,200 N·m、80 GPa 換成 80×10⁹ Pa，得 1,200×2/(80×10⁹×3.0×10⁻⁶)＝0.010 rad。",
    "explanation": "全段內扭矩大小為 1.2 kN·m，扭轉率為 T/(GJ)，故相對轉角為 TL/(GJ)。將 1.2 kN·m 換成 1,200 N·m、80 GPa 換成 80×10⁹ Pa，得 1,200×2/(80×10⁹×3.0×10⁻⁶)＝0.010 rad。",
    "optionExplanations": [
      "0.005 對應每公尺的扭轉率，未乘 2.0 m 軸長。",
      "正確：用同一單位制代入整段長度，得所求兩端相對轉角。",
      "平衡的一對端扭矩不是相加成兩倍內扭矩。",
      "數值比正確結果大十倍，應再核對 GPa 或 J 的次方。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare｜圓軸線彈性扭轉與變形",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/emech8_04.pdf#page=7"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-103",
    "slug": "structure",
    "source": "original",
    "questionNo": 103,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁的變形",
    "question": "一長 4.0 m 的理想懸臂梁，彎曲剛度 EI＝24,000 kN·m²，全跨均一。只有自由端施加大小 18 kN·m 的力偶；採小變形 Euler–Bernoulli 模型。自由端截面相對於固定端的轉角大小為何？",
    "options": [
      "0.00075 rad",
      "0.0060 rad",
      "0.0030 rad",
      "0.0120 rad"
    ],
    "answer": 2,
    "solution": "末端力偶使全跨內彎矩大小為 18 kN·m；採線彈性小變形梁模型，曲率大小為 18/24,000＝0.00075 m⁻¹。固定端轉角為零，積分全段曲率得到自由端轉角，即 0.00075×4＝0.0030 rad。",
    "explanation": "末端力偶使全跨內彎矩大小為 18 kN·m；採線彈性小變形梁模型，曲率大小為 18/24,000＝0.00075 m⁻¹。固定端轉角為零，積分全段曲率得到自由端轉角，即 0.00075×4＝0.0030 rad。",
    "optionExplanations": [
      "0.00075 是曲率數值，單位 m⁻¹，不是全梁轉角。",
      "0.0060 m 恰為此模型的端點撓度大小，並非轉角。",
      "正確：用全跨曲率求相對轉角，與固定端零轉角相容。",
      "使用 L² 會把曲率乘上面積量綱，不能直接得到轉角。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare｜材料力學：梁彎矩、曲率及剛度",
        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/47d38fd6ffa939a3c349db089066b5cd_lec23.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-104",
    "slug": "structure",
    "source": "original",
    "questionNo": 104,
    "year": 0,
    "subject": "建築結構",
    "chapter": "擋土牆土壓計算",
    "question": "一座高 6 m 的擋土牆，按簡化模型承受乾燥回填土的主動側壓，深度 z 自牆頂向下，側壓 p＝Kaγz。取 Ka＝1/3、γ＝18 kN/m³，不考慮上載、地下水、牆重和其他力量。每公尺牆長的土壓對牆底所致傾覆矩大小為何？",
    "options": [
      "108 kN·m/m",
      "324 kN·m/m",
      "432 kN·m/m",
      "216 kN·m/m"
    ],
    "answer": 3,
    "solution": "牆底側壓為 (1/3)×18×6＝36 kPa；由頂端零壓至牆底最大形成三角形。每公尺牆長的合力為 36×6/2＝108 kN/m，作用線在底部上方 6/3＝2 m，故傾覆矩為 108×2＝216 kN·m/m。",
    "explanation": "牆底側壓為 (1/3)×18×6＝36 kPa；由頂端零壓至牆底最大形成三角形。每公尺牆長的合力為 36×6/2＝108 kN/m，作用線在底部上方 6/3＝2 m，故傾覆矩為 108×2＝216 kN·m/m。",
    "optionExplanations": [
      "108 是合力數值，不是力矩。",
      "324 使用牆高中點 3 m，錯把三角形分布當成均布載重取形心。",
      "432 把形心的距牆頂 4 m 錯當成距牆底的力臂。",
      "正確：三角形合力乘正確的距底部高度 2 m。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜擋土構造靜態土壓與側壓分布",
        "url": "https://www.fhwa.dot.gov/clas/ctip/rockery_design_construction_guidelines/ch_4_recommended.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-105",
    "slug": "structure",
    "source": "original",
    "questionNo": 105,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼梁剪力中心",
    "question": "一根直線等斷面槽鋼在彈性範圍受橫向力，題設截面剪力中心與形心不重合，彎扭以細長梁簡化分析。只問要使這個外力不額外引入繞梁縱軸的扭矩，作用線應如何配置？",
    "options": [
      "通過剪力中心",
      "只要通過形心就一定可以",
      "通過翼板的任何一點都可以",
      "作用線與剪力中心距離越大，越不會產生扭矩"
    ],
    "answer": 0,
    "solution": "剪力中心用於區分橫向力所致的彎曲及扭轉。當力作用線通過剪力中心，對該中心的額外偏心扭矩為零；在不對稱截面上，形心與剪力中心可能不是同一點，不能將兩者互換。",
    "explanation": "剪力中心用於區分橫向力所致的彎曲及扭轉。當力作用線通過剪力中心，對該中心的額外偏心扭矩為零；在不對稱截面上，形心與剪力中心可能不是同一點，不能將兩者互換。",
    "optionExplanations": [
      "正確：剪力中心到橫向力作用線的垂直距離為零，故不產生此偏心矩。",
      "題設兩點不同，通過形心不保證對剪力中心無力臂。",
      "位於翼板不代表其作用線通過剪力中心。",
      "通常須看垂直力臂，距離增加不能避免偏心扭矩。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare Structural Mechanics｜剪力中心與無扭轉條件",
        "url": "https://ocw.mit.edu/courses/16-20-structural-mechanics-fall-2002/pages/calendar/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-106",
    "slug": "structure",
    "source": "original",
    "questionNo": 106,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構局部挫屈",
    "question": "一根工字形鋼梁有可靠側向及扭轉拘束，題設已排除整根梁的側向扭轉挫屈。但受壓翼板很寬且薄，在梁軸未整體側移的情況下出現局部波浪狀面外變形。何者最合理？",
    "options": [
      "整個構件必然已發生歐拉柱整體彎曲挫屈",
      "這可能是受壓翼板的局部挫屈，應與整體失穩分開判讀",
      "梁有側向支撐即排除任何板件挫屈，不必檢查寬厚比",
      "未發生整根梁側移，表示鋼材必已全面張拉斷裂"
    ],
    "answer": 1,
    "solution": "整體側向扭轉挫屈描述整段梁的側移及扭轉；局部挫屈則可先在受壓的薄翼板或薄腹板出現波狀變形，並不要求整根梁先側移。因此整體拘束有效，並不能取代板件幾何與局部穩定檢核。",
    "explanation": "整體側向扭轉挫屈描述整段梁的側移及扭轉；局部挫屈則可先在受壓的薄翼板或薄腹板出現波狀變形，並不要求整根梁先側移。因此整體拘束有效，並不能取代板件幾何與局部穩定檢核。",
    "optionExplanations": [
      "題設問題集中在翼板，不是整支細長受壓柱的整體彎曲模式。",
      "正確：變形位置及型態和板件局部挫屈相符。",
      "整體側向拘束與薄板局部穩定是不同事項。",
      "題設描述的是受壓板件變形，不能據此推論全截面拉斷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC 研究工作小組｜鋼構截面板件局部挫屈與寬厚比",
        "url": "https://www.aisc.org/media/a0jdm5pv/localbuckling-limits-report_aisc_adhoctg.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-107",
    "slug": "structure",
    "source": "original",
    "questionNo": 107,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼與混凝土合成梁",
    "question": "某辦公樓的鋼梁與混凝土樓板設計為合成梁，圖上在上翼板設有帶頭剪力釘，澆置後埋入樓板。只比較合成彎曲時該接合的主要功能，下列何者最適當？",
    "options": [
      "只作樓板澆置前的臨時厚度標記",
      "只負擔樓板與梁間的正常垂直承壓，沿梁方向不必傳力",
      "傳遞梁板交界面的縱向剪力，限制相對滑移並使兩者共同受力",
      "以剪力釘取代鋼梁腹板及樓板全部鋼筋"
    ],
    "answer": 2,
    "solution": "合成梁彎曲時，鋼梁與混凝土板在接面須互相傳遞沿梁長方向的力，否則兩者會依各自變形而相對滑移。剪力釘提供接面剪力傳遞機制，使梁板可按設計共同參與彎曲承載。",
    "explanation": "合成梁彎曲時，鋼梁與混凝土板在接面須互相傳遞沿梁長方向的力，否則兩者會依各自變形而相對滑移。剪力釘提供接面剪力傳遞機制，使梁板可按設計共同參與彎曲承載。",
    "optionExplanations": [
      "剪力釘是永久傳力件，不只是施工標記。",
      "單靠垂直接觸壓力不能證明具備設計所需縱向剪力傳遞。",
      "正確：說明縱向接面剪力及控制相對滑移的合成作用。",
      "剪力釘沒有取代梁腹板或樓板鋼筋的功能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FHWA｜鋼梁與混凝土板合成作用及接面剪力釘",
        "url": "https://www.fhwa.dot.gov/bridge/steel/pubs/nhi16016.pdf#page=141"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-108",
    "slug": "structure",
    "source": "original",
    "questionNo": 108,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓板水平力分配",
    "question": "某長形矩形屋蓋，理想化為充分柔性樓板，面上慣性力分布均勻，直接把側向作用傳給兩條平行牆線。兩條牆線的幾何分擔面積相同，側向剛度卻不同；不考慮其他力線、扭轉或非線性。依柔性樓板的分擔面積法，何者正確？",
    "options": [
      "一定按兩條牆線的側向剛度比例分配，而與面積無關",
      "較柔的牆線承擔整個樓板力，較剛的牆線無反力",
      "慣性力均勻表示每條牆線都要承受全樓板力",
      "按各牆線的分擔面積分配；在題設分擔面積相同時，兩者設計分配力相同"
    ],
    "answer": 3,
    "solution": "理想柔性樓板不強制所有抗側線隨樓板一起作相同平移，題設採分擔面積法，用各牆線對應的面積及均勻面力求其分力。兩個分擔面積相等，設計分配力相同；此結果不表示牆線變形也相同。",
    "explanation": "理想柔性樓板不強制所有抗側線隨樓板一起作相同平移，題設採分擔面積法，用各牆線對應的面積及均勻面力求其分力。兩個分擔面積相等，設計分配力相同；此結果不表示牆線變形也相同。",
    "optionExplanations": [
      "按牆線剛度比例是另一種兼容條件下的方式，不是題設指定方法。",
      "剛度較低不意味著獨自承擔所有面力。",
      "對各牆分配整體總力會重複計算慣性作用。",
      "正確：分配力相同源於面力及分擔面積相同，不要求同樣側移。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 FEMA NEHRP｜柔性與剛性樓板的側力分配",
        "url": "https://www.fema.gov/sites/default/files/2020-07/fema_earthquakes_2015-nehrp-provisions-volume-ii--part-3-resource-papers-p-1050-2.pdf#page=57"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-053",
    "slug": "law",
    "source": "original",
    "questionNo": 53,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈會議權利",
    "question": "三位兄弟共同持有同一戶住宅的專有部分。三人計畫都對該戶各投一票。只依《公寓大廈管理條例》第27條第1項，何者正確？",
    "options": [
      "該專有部分只有一個表決權，由共有人推派一人行使",
      "每人可代表該戶各投一票",
      "按持分把一票拆成三張分別給三人",
      "該戶因共有而沒有表決權"
    ],
    "answer": 0,
    "solution": "第27條第1項以專有部分為表決權計算基礎。同一專有部分有數位共有人時，應推一人行使這個表決權。共有不會增加同一戶的票數，也不會讓該戶失去表決權。",
    "explanation": "第27條第1項以專有部分為表決權計算基礎。同一專有部分有數位共有人時，應推一人行使這個表決權。共有不會增加同一戶的票數，也不會讓該戶失去表決權。",
    "optionExplanations": [
      "正確：同一戶共有人推一人行使該戶表決權。",
      "把共有的人數誤當為該專有部分票數。",
      "本條要求推派一人，不是依持分拆票。",
      "共有並非剝奪表決權的事由。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第27條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第27條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=27",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-054",
    "slug": "law",
    "source": "original",
    "questionNo": 54,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈成立管理組織",
    "question": "新建社區登記的區分所有權人人數及其區分所有權比例均已達半數，尚未成立管委會或推選管理負責人。依《公寓大廈管理條例》第28條第1項，原則上由誰在多久內召集會議？",
    "options": [
      "受聘物業公司於六個月內",
      "起造人於三個月內",
      "最先登記的住戶於三個月內",
      "地方主管機關於一年內代召集"
    ],
    "answer": 1,
    "solution": "第28條第1項同時設定人數及區分所有權比例的兩項半數門檻。兩者都達到時，由起造人在三個月內召集會議，成立管理委員會或推選管理負責人，並依法向地方主管機關報備。",
    "explanation": "第28條第1項同時設定人數及區分所有權比例的兩項半數門檻。兩者都達到時，由起造人在三個月內召集會議，成立管理委員會或推選管理負責人，並依法向地方主管機關報備。",
    "optionExplanations": [
      "物業公司受聘不會取代法定召集義務。",
      "正確：起造人及三個月均正確，且題設兩項門檻都已達。",
      "最先登記不是取得首次召集資格的條件。",
      "地方主管機關為報備機關，並非本項當然的召集人。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第28條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第28條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=28",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-055",
    "slug": "law",
    "source": "original",
    "questionNo": 55,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈會議通知",
    "question": "區分所有權人定期會議通知已依法送達，但沒有列出管理委員選任事項。主席想用臨時動議直接選委員。只依《公寓大廈管理條例》第30條第2項，何者正確？",
    "options": [
      "在場人全體同意即可",
      "會議紀錄載明結果即可追溯補正",
      "管理委員選任應在開會通知載明並公告，不得以臨時動議提出",
      "只要選完再公告，急迫或定期會議均可現場追加"
    ],
    "answer": 2,
    "solution": "第30條第2項對管理委員選任設事前告知要求。事項須列入開會通知並公告，不可在會議中才作臨時動議。事後保留會議紀錄不會讓未出席者獲得原本應有的事前資訊。",
    "explanation": "第30條第2項對管理委員選任設事前告知要求。事項須列入開會通知並公告，不可在會議中才作臨時動議。事後保留會議紀錄不會讓未出席者獲得原本應有的事前資訊。",
    "optionExplanations": [
      "出席者同意不能取代法定事前程序。",
      "事後紀錄和事前通知的用途不同。",
      "正確：載明、公告、不得以臨時動議提出，三項均符合本條。",
      "急迫會議的通知例外不會把公告變成事後補做。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第30條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第30條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=30",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-056",
    "slug": "law",
    "source": "original",
    "questionNo": 56,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈首次議決門檻",
    "question": "某社區共有90名區分所有權人，已按法定方式計算，規約未另訂門檻。首次會議有60人出席，其權利比例合計65%。即使出席者全數贊成，依《公寓大廈管理條例》第31條可否作成決議？",
    "options": [
      "可以，60人已達三分之二，不用核對比例",
      "可以，全數同意能補足比例",
      "不可以，人數與比例都必須超過三分之二，不能剛好相等",
      "不可以，人數達三分之二，但比例65%未達三分之二"
    ],
    "answer": 3,
    "solution": "第31條原則上同時要求出席人數及權利比例各達三分之二。60÷90恰為三分之二，人數符合；65%小於三分之二，權利比例不符合。出席者全數同意不能補足出席要件。",
    "explanation": "第31條原則上同時要求出席人數及權利比例各達三分之二。60÷90恰為三分之二，人數符合；65%小於三分之二，權利比例不符合。出席者全數同意不能補足出席要件。",
    "optionExplanations": [
      "人數達標後仍須核對比例。",
      "全數贊成屬同意門檻，不會增加出席權利比例。",
      "條文採「以上」，人數剛好達標。",
      "正確：兩個門檻分別核對，未達標的是權利比例。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第31條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第31條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=31",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-057",
    "slug": "law",
    "source": "original",
    "questionNo": 57,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈重行召集",
    "question": "社區對同一議案依法重行召集，已達《公寓大廈管理條例》第32條第1項的出席及同意條件。未出席的區分所有權人收到會議紀錄後，應如何依第2項表示反對？",
    "options": [
      "在會議紀錄依法送達後七日內書面反對",
      "未出席者不能表示反對",
      "從開會日開始算七日",
      "向警衛口頭反對即可"
    ],
    "answer": 0,
    "solution": "第32條規範的重行召集有書面反對程序。各區分所有權人可於紀錄依第34條送達後七日內以書面表示反對。某人有權提出反對，與全體反對人數及比例是否達到阻止決議成立的門檻，是兩件事。",
    "explanation": "第32條規範的重行召集有書面反對程序。各區分所有權人可於紀錄依第34條送達後七日內以書面表示反對。某人有權提出反對，與全體反對人數及比例是否達到阻止決議成立的門檻，是兩件事。",
    "optionExplanations": [
      "正確：送達起算、七日、書面均正確。",
      "條文不以出席作為書面反對資格。",
      "應以紀錄送達連結期限，並非開會日。",
      "口頭告知不符合書面程序。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第32條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第32條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=32",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例第34條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=34",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-058",
    "slug": "law",
    "source": "original",
    "questionNo": 58,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈決議特別同意",
    "question": "社區擬在住宅大樓屋頂設廣告物，會議已達一般表決門檻，卻未取得頂層區分所有權人同意。只問《公寓大廈管理條例》第33條第2款的決議效力，何者正確？",
    "options": [
      "一般表決通過即可，不用任何追加同意",
      "須取得頂層區分所有權人同意，否則決議不生效力",
      "只須廣告商同意",
      "物業公司可代替頂層權利人同意"
    ],
    "answer": 1,
    "solution": "第33條第2款對屋頂設置廣告物另設決議生效條件。一般出席及同意門檻都符合，也不能取代頂層區分所有權人的同意。取得同意僅處理決議的此項條件，不代表可略過其他相關許可。",
    "explanation": "第33條第2款對屋頂設置廣告物另設決議生效條件。一般出席及同意門檻都符合，也不能取代頂層區分所有權人的同意。取得同意僅處理決議的此項條件，不代表可略過其他相關許可。",
    "optionExplanations": [
      "一般門檻無法取代特別同意。",
      "正確：屋頂設廣告須另取得頂層區分所有權人同意。",
      "廣告商不是本款指定的同意主體。",
      "物業公司本身並無代替權利人同意的地位。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第33條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第33條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=33",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-059",
    "slug": "law",
    "source": "original",
    "questionNo": 59,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈紀錄送達及保存",
    "question": "區分所有權人會議結束，已有主席簽名且載明開會經過及決議的紀錄。管理員打算會後十五日內只張貼在大廳，不送給各區分所有權人。依《公寓大廈管理條例》第34條，何者正確？",
    "options": [
      "公告可代替送達",
      "逐戶送達可取代公告",
      "會後十五日內須送達各區分所有權人並公告，且與簽名簿及代理委託書併存",
      "主席私人保存即可"
    ],
    "answer": 2,
    "solution": "第34條要求會議紀錄於會後十五日內送達各區分所有權人並公告。兩項程序均須完成，不能只擇其一。紀錄還須和出席人簽名簿及代理出席委託書一併保存，不能只存張貼影本。",
    "explanation": "第34條要求會議紀錄於會後十五日內送達各區分所有權人並公告。兩項程序均須完成，不能只擇其一。紀錄還須和出席人簽名簿及代理出席委託書一併保存，不能只存張貼影本。",
    "optionExplanations": [
      "公告和送達是並列要求。",
      "送達也不能取代公告。",
      "正確：送達、公告期限以及保存項目均符合。",
      "主席簽名不免除送達、公告及保存義務。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第34條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第34條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=34",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-060",
    "slug": "law",
    "source": "original",
    "questionNo": 60,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈財務資料閱覽",
    "question": "一位區分所有權人為確認公設修繕費分攤，以利害關係人身分向管委會請求閱覽有必要的該筆支出會計憑證。只依《公寓大廈管理條例》第35條，何者正確？",
    "options": [
      "不是管理委員一律不可閱覽",
      "只能看公共基金餘額，不能看會計憑證",
      "只有社區沒有修繕案時才能申請",
      "會計憑證屬列舉文件，利害關係人於必要時請求閱覽，管委會不得拒絕"
    ],
    "answer": 3,
    "solution": "第35條允許利害關係人於必要時請求閱覽或影印所列管理資料，會計憑證是其中之一。題設已有利害關係與查核必要，管委會不能以對方不是管委為由拒絕，也不宜把這個權利解成對所有資料一概開放。",
    "explanation": "第35條允許利害關係人於必要時請求閱覽或影印所列管理資料，會計憑證是其中之一。題設已有利害關係與查核必要，管委會不能以對方不是管委為由拒絕，也不宜把這個權利解成對所有資料一概開放。",
    "optionExplanations": [
      "以利害關係及必要性判斷，不以是否為管委為限。",
      "公共基金餘額與會計憑證皆屬列舉範圍。",
      "有修繕案非禁止閱覽的要件。",
      "正確：身分、必要性和文件種類均符合第35條。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：公寓大廈管理條例第35條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：公寓大廈管理條例第35條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=35",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-105",
    "slug": "environment",
    "source": "original",
    "questionNo": 105,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明效率與選型",
    "question": "一具LED燈具在指定工況量得輸出5,400 lm，含驅動器的整機輸入45 W，燈具光效為何？",
    "options": [
      "120 lm/W",
      "45 lm/W",
      "5,400 lm/W",
      "0.0083 lm/W"
    ],
    "answer": 0,
    "solution": "光效是整具燈具輸出的光通量和整機消耗功率之比，須在同一測試工況比較。5,400÷45＝120 lm/W。它既不是工作面照度，也不應扣除驅動器耗能。",
    "explanation": "光效是整具燈具輸出的光通量和整機消耗功率之比，須在同一測試工況比較。5,400÷45＝120 lm/W。它既不是工作面照度，也不應扣除驅動器耗能。",
    "optionExplanations": [
      "正確：同一工況下用整機光輸出除以整機功率。",
      "45是功率，不是光效。",
      "5,400是光通量，仍須除以功率。",
      "0.0083近似倒數，其單位應為W/lm。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：LED燈具光效",
        "url": "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-commercial-and-industrial-led-luminaires"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-106",
    "slug": "environment",
    "source": "original",
    "questionNo": 106,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與反射眩光",
    "question": "靠窗座位桌面照度充足，使用者沒直視窗戶，螢幕卻映出明亮窗影，難以辨識文字。處理這種反射最直接的方法是？",
    "options": [
      "增加窗面亮度",
      "調整螢幕相對窗戶與觀看方向，使窗影避開主要視線",
      "只提高桌面照度",
      "降低天花高度但保留窗影"
    ],
    "answer": 1,
    "solution": "反射眩光可由窗面經螢幕反射入眼，不必直視窗戶才會發生。調整窗戶、螢幕與視線之間的關係可讓窗影離開主要視線；適當遮光也可降低窗面亮度。",
    "explanation": "反射眩光可由窗面經螢幕反射入眼，不必直視窗戶才會發生。調整窗戶、螢幕與視線之間的關係可讓窗影離開主要視線；適當遮光也可降低窗面亮度。",
    "optionExplanations": [
      "更亮的窗面可能使窗影更干擾。",
      "正確：調整反射幾何可把亮像移出主要視線。",
      "工作面照度與螢幕亮斑不是同一指標。",
      "降低天花板不直接改變窗面到螢幕的反射。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國OSHA：螢幕反射眩光",
        "url": "https://www.osha.gov/etools/computer-workstations/workstation-environment"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-107",
    "slug": "environment",
    "source": "original",
    "questionNo": 107,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼與西曬控制",
    "question": "西向玻璃下午遭低角度直射日光。設計者想沿用另一立面用來擋高角度日射的淺水平挑簷。何者最能回應西曬？",
    "options": [
      "只查全年最高太陽高度角",
      "同長挑簷必定有同樣遮陽效果",
      "查問題時段太陽高度角、方位角，檢查能擋低角度直射的外遮陽",
      "只看玻璃U值"
    ],
    "answer": 2,
    "solution": "淺水平挑簷容易遮住特定方向的高角度日射，但低角度光線可能由挑簷下穿入。應按西曬時段實際高度與方位角檢查，對比外部格柵等方案，不直接複製其他朝向。",
    "explanation": "淺水平挑簷容易遮住特定方向的高角度日射，但低角度光線可能由挑簷下穿入。應按西曬時段實際高度與方位角檢查，對比外部格柵等方案，不直接複製其他朝向。",
    "optionExplanations": [
      "最高高度角無法代表問題時段。",
      "方向不同時遮蔽幾何也不同。",
      "正確：按實際方向檢視遮蔽成效。",
      "U值描述溫差傳熱，不等於遮陽性能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：建築外殼、採光與日射控制",
        "url": "https://www.energy.gov/cmei/buildings/zeb-technologies-building-envelope-architectural-considerations"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-108",
    "slug": "environment",
    "source": "original",
    "questionNo": 108,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "戶外聲環境",
    "question": "道路隔音牆連續且牆面透聲可忽略，牆頂已遮掉低樓層接收點至聲源的直視線，為何仍可能聽到道路聲？",
    "options": [
      "遮住視線後任何頻帶聲音應為零",
      "一定有未發現的破洞",
      "聲能只能沿直線傳播",
      "聲可繞射越過牆頂或側邊，遮線不代表無聲"
    ],
    "answer": 3,
    "solution": "隔音牆可阻斷直達路徑，但有限高度及長度的牆緣仍可繞射，聲能可達到幾何陰影區。衰減量取決於頻率、聲源與接收點位置，以及繞行路徑比直接路徑多出的距離等條件。",
    "explanation": "隔音牆可阻斷直達路徑，但有限高度及長度的牆緣仍可繞射，聲能可達到幾何陰影區。衰減量取決於頻率、聲源與接收點位置，以及繞行路徑比直接路徑多出的距離等條件。",
    "optionExplanations": [
      "把切斷直達聲誤當完全隔絕。",
      "即使沒有破洞，也可能有牆緣繞射。",
      "聲波有繞射，不只沿直線傳播。",
      "正確：牆頂及端部可能有繞射聲路。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國FHWA：隔音屏障繞射及聲學設計",
        "url": "https://www.fhwa.dot.gov/ENVIRonment/noise/noise_barriers/design_construction/design/design03.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-109",
    "slug": "environment",
    "source": "original",
    "questionNo": 109,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "地源熱泵",
    "question": "可逆地源熱泵使用封閉地下換熱迴路，夏季用於冷房、冬季用於暖房。忽略長期地側熱平衡，哪項為正確的淨熱流方向？",
    "options": [
      "夏季把熱排入地層，冬季自地層取熱",
      "兩季都只自地層取熱",
      "夏季取地熱、冬季向地下排室內熱",
      "封閉迴路完全不與地層換熱"
    ],
    "answer": 0,
    "solution": "夏季冷房要把室內熱移走，地層為接受熱量端。冬季供暖時熱泵由地下迴路取熱，再提升供熱溫度送往室內。封閉迴路的意思是不直接取用周圍地下水，不是不能交換熱。",
    "explanation": "夏季冷房要把室內熱移走，地層為接受熱量端。冬季供暖時熱泵由地下迴路取熱，再提升供熱溫度送往室內。封閉迴路的意思是不直接取用周圍地下水，不是不能交換熱。",
    "optionExplanations": [
      "正確：換熱方向與冷房、暖房需求皆相符。",
      "冷房要排出室內熱，並非向地層取熱。",
      "夏冬的淨熱流方向被顛倒。",
      "封閉迴路仍能經管壁與地層傳熱。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：地源熱泵冷暖房",
        "url": "https://www.energy.gov/hgeo/geothermal/geothermal-heating-cooling"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-110",
    "slug": "environment",
    "source": "original",
    "questionNo": 110,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "顯熱末端與除濕",
    "question": "辦公樓採無凝結水盤的顯熱冷梁，另由空氣系統處理外氣及室內水氣。雨天室內露點升高，接近冷梁表面。如何避免冷梁結露？",
    "options": [
      "再降水溫，靠冷梁凝出更多水氣",
      "用空氣系統控制除濕，並保持冷梁最冷表面高於室內露點且有裕度",
      "只比較空氣乾球與水溫",
      "停止除濕並提高冷梁水流"
    ],
    "answer": 1,
    "solution": "沒有凝結水盤的顯熱冷梁不負責析出室內水氣。雨天應讓空氣系統處理潛熱，並配合調整冷梁控制，以最冷表面與室內露點之間的溫差保留結露裕度。",
    "explanation": "沒有凝結水盤的顯熱冷梁不負責析出室內水氣。雨天應讓空氣系統處理潛熱，並配合調整冷梁控制，以最冷表面與室內露點之間的溫差保留結露裕度。",
    "optionExplanations": [
      "水溫更低會增加表面結露風險。",
      "正確：同時管控露點與最冷表面，符合系統分工。",
      "判斷結露的環境量是露點，不是乾球。",
      "提高水流並不移除空氣水分。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：冷梁及防結露控制",
        "url": "https://handbook.ashrae.org/handbooks/A23/SI/a23_ch48/a23_ch48_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-111",
    "slug": "environment",
    "source": "original",
    "questionNo": 111,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "冷卻水塔排污與補水",
    "question": "濕式冷卻水塔穩態每日蒸發18 m³，忽略飛散等其他損失，蒸氣不帶走溶解鹽。循環水鹽濃度為補水4倍。每日排污水量為何？",
    "options": [
      "4 m³",
      "4.5 m³",
      "6 m³",
      "24 m³"
    ],
    "answer": 2,
    "solution": "設排污為B，水量平衡下補水量為18＋B。只有補水帶鹽進入，排污帶鹽離開，因此鹽平衡18＋B＝4B，得到B＝6 m³/日。補水另為24 m³/日。",
    "explanation": "設排污為B，水量平衡下補水量為18＋B。只有補水帶鹽進入，排污帶鹽離開，因此鹽平衡18＋B＝4B，得到B＝6 m³/日。補水另為24 m³/日。",
    "optionExplanations": [
      "4是濃縮倍數，不是排水體積。",
      "18÷4漏掉排出的水也須補上。",
      "正確：水量與鹽量同時平衡。",
      "24是補水，包含補回蒸發和排污兩部分。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部FEMP：冷卻水塔管理",
        "url": "https://www.energy.gov/cmei/femp/best-management-practice-10-cooling-tower-management"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-112",
    "slug": "environment",
    "source": "original",
    "questionNo": 112,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "冷卻水塔水質",
    "question": "冷卻水塔增設只去除懸浮固體的旁通機械濾器，沒有膜脫鹽或其他除鹽系統。能否據此關掉原本為控制鹽分設的排污？",
    "options": [
      "可以，顆粒減少代表所有溶解鹽等比例下降",
      "可以，有旁通濾器後不再蒸發濃縮",
      "可以，低濾器壓差即證明鹽濃度下降",
      "不能據此推定；懸浮物過濾與溶解鹽控制不同，仍須以水質驗證及策略管理排污"
    ],
    "answer": 3,
    "solution": "旁通機械過濾可降低懸浮固體，但不等同於去除溶於水中的鹽。蒸發時鹽留在水內，不能因濁度低或濾器壓差小就認定濃縮已受控。排污仍依循環水質及核准設計策略評估。",
    "explanation": "旁通機械過濾可降低懸浮固體，但不等同於去除溶於水中的鹽。蒸發時鹽留在水內，不能因濁度低或濾器壓差小就認定濃縮已受控。排污仍依循環水質及核准設計策略評估。",
    "optionExplanations": [
      "顆粒被過濾不等於溶解鹽被捕捉。",
      "冷卻塔仍靠蒸發散熱。",
      "濾器壓差反映流動阻力，非獨立的鹽量證據。",
      "正確：分清過濾和溶解物控制，並按水質查核。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部FEMP：冷卻水塔旁通過濾",
        "url": "https://www.energy.gov/cmei/femp/water-efficient-technology-opportunity-side-stream-filtration-cooling-towers"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-093",
    "slug": "construction",
    "source": "original",
    "questionNo": 93,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "自充填混凝土查驗",
    "question": "同批自充填混凝土自由坍流符合要求，J環試驗加入模擬鋼筋後擴展顯著變小。何者最適當？",
    "options": [
      "自由坍流合格不保證能通過密集鋼筋，通過性須另查",
      "自由坍流合格就可忽略J環",
      "證明28天抗壓偏低",
      "用J環代替抗壓試驗"
    ],
    "answer": 0,
    "solution": "自由坍流量測沒有障礙時的擴展，J環加入立桿模擬受限通過條件。兩種擴展有明顯落差時，不能以自由流動性推定鋼筋間的通過能力，仍須依個案允收標準分別判讀。",
    "explanation": "自由坍流量測沒有障礙時的擴展，J環加入立桿模擬受限通過條件。兩種擴展有明顯落差時，不能以自由流動性推定鋼筋間的通過能力，仍須依個案允收標準分別判讀。",
    "optionExplanations": [
      "正確：分開兩種施工性。",
      "兩個量測結果不能互相抵充。",
      "差異顯示新拌性質，不是硬化強度。",
      "J環非抗壓試驗。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASTM C1621：自充填混凝土 J 環通過性",
        "url": "https://store.astm.org/c1621_c1621m-17r23.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-094",
    "slug": "construction",
    "source": "original",
    "questionNo": 94,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "低溫混凝土施工",
    "question": "寒流可能使新澆露天混凝土在第一夜受凍。工班認為翌日回暖即可抵消損傷。何者正確？",
    "options": [
      "回暖必定修復損傷",
      "按核准方式防止未具足夠早期強度的混凝土凍結",
      "受凍只改變表面色澤",
      "是否防凍只靠外觀判斷"
    ],
    "answer": 1,
    "solution": "混凝土在強度尚低時，孔隙水凍結可能損傷早齡組織。回暖可使水化繼續，但不能據此推定已生損傷完全消失，應按施工計畫先做好初期的防護。",
    "explanation": "混凝土在強度尚低時，孔隙水凍結可能損傷早齡組織。回暖可使水化繼續，但不能據此推定已生損傷完全消失，應按施工計畫先做好初期的防護。",
    "optionExplanations": [
      "回暖並不保證修復。",
      "正確：先阻止凍結，不以事後回暖替代。",
      "損傷可發生在材料內部。",
      "應核對計畫、環境及養護紀錄。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NRMCA CIP 27：低溫澆置與早期防凍",
        "url": "https://www.nrmca.org/wp-content/uploads/2021/01/27pr.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-095",
    "slug": "construction",
    "source": "original",
    "questionNo": 95,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "開挖保護系統",
    "question": "管線溝槽設有核准遮護箱，施工者說箱外所有土壁等同已支撐。如何判斷？",
    "options": [
      "遮護和支撐都保證土壁絕不崩落",
      "有箱體就能忽略鄰近荷載",
      "遮護箱主要保護其內人員，不能視為已支撐土壁",
      "人員離箱後仍受同等保護"
    ],
    "answer": 2,
    "solution": "遮護箱著重承受可能崩落作用、保護遮護範圍；支撐系統則著重穩定側壁。兩者不一定提供同等的土壁位移控制，不能單憑設箱就判定鄰地或土壁變形安全。",
    "explanation": "遮護箱著重承受可能崩落作用、保護遮護範圍；支撐系統則著重穩定側壁。兩者不一定提供同等的土壁位移控制，不能單憑設箱就判定鄰地或土壁變形安全。",
    "optionExplanations": [
      "保護人和控制壁面崩落不是同一件事。",
      "鄰近荷載仍需評估。",
      "正確：功能分辨正確。",
      "箱外沒有相同實體防護。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國OSHA：溝槽遮護箱與支撐功能",
        "url": "https://www.osha.gov/sites/default/files/2021-04/Excavation%20Hazards%20Trainer%20Binder.pdf#page=149"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-096",
    "slug": "construction",
    "source": "original",
    "questionNo": 96,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "既有預力樓板施工介面",
    "question": "既有後拉預力樓板要增設穿管孔，竣工圖只有鋼腱大致方向。施工前應如何安排？",
    "options": [
      "依示意方向畫線即可保證避開",
      "先試鑽，碰鋼腱也不影響受力",
      "移到跨中就一律免查",
      "停下鑽孔，先由合格人員定位鋼腱及審核開口對結構的影響"
    ],
    "answer": 3,
    "solution": "後拉鋼腱在樓板內的平面位置及高程都可能變化，靠概略方向無法保證不碰到。誤傷已張拉鋼腱有安全及結構風險，應先確認紀錄及現況、經結構審查後，依核准方案施工。",
    "explanation": "後拉鋼腱在樓板內的平面位置及高程都可能變化，靠概略方向無法保證不碰到。誤傷已張拉鋼腱有安全及結構風險，應先確認紀錄及現況、經結構審查後，依核准方案施工。",
    "optionExplanations": [
      "概略方向不等於實際位置。",
      "試鑽也可能遇到鋼腱。",
      "跨中仍可能有鋼腱。",
      "正確：先定位及審查，避免不可逆誤傷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Post-Tensioning Institute：既有預力樓板開孔及鋼腱定位",
        "url": "https://www.post-tensioning.org/Portals/13/Files/PDFs/Publications/Reprints/2006%20July/Krauser%20Reprint.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-097",
    "slug": "construction",
    "source": "original",
    "questionNo": 97,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "屋面熱焊防水查驗",
    "question": "熱塑性屋面搭接縫已熱焊並冷卻。只想查搭接邊有否局部未焊合，不是查整面膜針孔。何者最直接？",
    "options": [
      "按核准方式以適用鈍探具查焊縫邊，標記問題並於修補後重查",
      "只查膜厚",
      "未冷卻時用刀割入焊縫",
      "只看接縫是否筆直"
    ],
    "answer": 0,
    "solution": "接縫表面平順不能證明局部都熔合。依核准工法，在接縫已冷卻時以不傷膜的探具查看搭接邊，來辨認可探入的未合處；修補後應再查同一部位。",
    "explanation": "接縫表面平順不能證明局部都熔合。依核准工法，在接縫已冷卻時以不傷膜的探具查看搭接邊，來辨認可探入的未合處；修補後應再查同一部位。",
    "optionExplanations": [
      "正確：查的是接縫連續性，且有複驗。",
      "厚度不能證明接縫熔合。",
      "尖銳工具或提前探查可造成損傷。",
      "線形不能證明焊合完整。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "GAF：熱塑性屋面接縫探測與修補",
        "url": "https://www.gaf.com/en-us/document-library/documents/manuals/everguard-tpo-pvc-induction-welded-attachment-roofing-system-manual-version-2.0.pdf#page=54"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-098",
    "slug": "construction",
    "source": "original",
    "questionNo": 98,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "地下防水保護層",
    "question": "地下室外牆防水膜覆蓋前查驗合格，圖說指定回填前設相容保護板。施工者說膜已驗收可省略。何者正確？",
    "options": [
      "保護板只作外觀",
      "查驗反映當時膜況，保護板可降低回填時穿刺刮傷風險",
      "一律改薄塗料即可",
      "驗收後不可能出現新缺陷"
    ],
    "answer": 1,
    "solution": "覆蓋前查驗只反映查驗時的狀態；後續搬運、工具與回填碎粒仍可碰撞或刺穿防水膜。保護板提供物理防護，不能以之前的水密或外觀檢測取代。",
    "explanation": "覆蓋前查驗只反映查驗時的狀態；後續搬運、工具與回填碎粒仍可碰撞或刺穿防水膜。保護板提供物理防護，不能以之前的水密或外觀檢測取代。",
    "optionExplanations": [
      "其主要用途非裝飾。",
      "正確：分清查驗時點與後續風險。",
      "塗料不當然等同抗穿刺保護板。",
      "過去合格不能保證後續不受損。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國UFGS：地下片材防水層的保護",
        "url": "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2007%2013%2053.pdf#page=15"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-099",
    "slug": "construction",
    "source": "original",
    "questionNo": 99,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "乾式牆隔音細部",
    "question": "乾式牆指定用彈性槽條隔開面板與立柱，但過長面板螺絲穿過槽條並鎖入立柱。何者最能說明問題？",
    "options": [
      "螺絲越深隔音越佳",
      "只改外觀，與隔音無關",
      "螺絲可構成剛性旁通路徑，使槽條脫耦效果降低",
      "加吸音棉一定能消除螺絲傳振"
    ],
    "answer": 2,
    "solution": "彈性槽條藉降低面板和骨架的機械耦合，減少固體傳振。螺絲直接鎖到立柱可能繞過彈性路徑，形成剛性橋接。空腔吸音材不會主動拆除跨接螺絲，兩者不能互相抵充。",
    "explanation": "彈性槽條藉降低面板和骨架的機械耦合，減少固體傳振。螺絲直接鎖到立柱可能繞過彈性路徑，形成剛性橋接。空腔吸音材不會主動拆除跨接螺絲，兩者不能互相抵充。",
    "optionExplanations": [
      "深鎖可能加強剛性連結。",
      "題設影響的是傳振路徑。",
      "正確：正確描述彈性層的聲橋。",
      "吸音棉和去除硬接點的功能不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USG：彈性槽條系統與聲學脫耦",
        "url": "https://www.usg.com/content/dam/USG/pdpmovedocuments/fire-acoustics-manual-SCP100.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-100",
    "slug": "construction",
    "source": "original",
    "questionNo": 100,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "塗裝拉拔試驗",
    "question": "混凝土地坪塗裝拉拔時，拉頭與塗層間的試驗黏著膠先失效，塗層與混凝土接面未分離。如何判讀？",
    "options": [
      "數字就是欲測介面的真實破壞強度",
      "是混凝土本體破壞",
      "證明塗層完全無黏著力",
      "記錄拉頭膠合處先失效，不能直接當目標介面強度，依規定判讀或重測"
    ],
    "answer": 3,
    "solution": "拉拔的承載鏈包含拉頭、黏著膠、塗層與混凝土；量測值須連同先發生破壞的位置解讀。本次並未測到塗層從混凝土分離，不能把讀值直接報成該介面的真實破壞強度。",
    "explanation": "拉拔的承載鏈包含拉頭、黏著膠、塗層與混凝土；量測值須連同先發生破壞的位置解讀。本次並未測到塗層從混凝土分離，不能把讀值直接報成該介面的真實破壞強度。",
    "optionExplanations": [
      "未量到該介面先破壞。",
      "題設是拉頭黏膠，不是混凝土先失效。",
      "無法推論被測介面沒有黏著力。",
      "正確：應先記錄破壞面，再按試驗規則判讀。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASTM D7234：混凝土塗層拉拔與破壞面",
        "url": "https://store.astm.org/standards/d7234"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-109",
    "slug": "structure",
    "source": "original",
    "questionNo": 109,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁接面剪流",
    "question": "組合梁某接面處剪力 V＝60 kN，該面一側面積對中性軸的一次矩 Q＝150,000 mm³，整體慣性矩 I＝30,000,000 mm⁴。假設每一連接件分擔 80 mm 長接面且這段剪流均一。按 q＝VQ/I，單一連接件分擔的接面剪力為何？",
    "options": [
      "24 kN",
      "3.75 kN",
      "30 kN",
      "300 kN"
    ],
    "answer": 0,
    "solution": "先將60 kN化為60,000 N，得接面剪流 q＝60,000×150,000÷30,000,000＝300 N/mm。剪流是每單位梁長的傳力，乘單一連接件分擔的80 mm得24,000 N，即24 kN。",
    "explanation": "先將60 kN化為60,000 N，得接面剪流 q＝60,000×150,000÷30,000,000＝300 N/mm。剪流是每單位梁長的傳力，乘單一連接件分擔的80 mm得24,000 N，即24 kN。",
    "optionExplanations": [
      "正確：以剪流乘分擔長度，單位化為力。",
      "以剪流除長度不是求該段總力。",
      "不能只按總剪力的一半分給一支。",
      "300是以N/mm表示的剪流，不是kN。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "伊利諾大學：橫剪流",
        "url": "https://mechref.engr.illinois.edu/sol/transverse.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-110",
    "slug": "structure",
    "source": "original",
    "questionNo": 110,
    "year": 0,
    "subject": "建築結構",
    "chapter": "柱重力分擔面積",
    "question": "一根內柱左右的相鄰柱距分別為4 m、6 m，前後分別為5 m、7 m。採各方向柱距中點的簡化分擔面積法，當層均佈面載重為7 kN/m²，忽略梁柱自重及其他樓層，該柱分擔的軸力為何？",
    "options": [
      "140 kN",
      "210 kN",
      "294 kN",
      "840 kN"
    ],
    "answer": 1,
    "solution": "分擔寬度是4/2＋6/2＝5 m，另一向是5/2＋7/2＝6 m，故面積為30 m²。乘上均佈載重7 kN/m²得210 kN。這個值只估算當層受力，不代表該柱的多層累積軸力。",
    "explanation": "分擔寬度是4/2＋6/2＝5 m，另一向是5/2＋7/2＝6 m，故面積為30 m²。乘上均佈載重7 kN/m²得210 kN。這個值只估算當層受力，不代表該柱的多層累積軸力。",
    "optionExplanations": [
      "只取較短的兩跨，漏掉兩側半跨的貢獻。",
      "正確：各取一半跨度後相加，面積正確。",
      "只取較長的兩跨，不是各側半跨。",
      "使用全柱距合計會重複涵蓋鄰柱區域。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "An-Najah National University：分擔面積法",
        "url": "https://staff.najah.edu/en/publications/1464/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-111",
    "slug": "structure",
    "source": "original",
    "questionNo": 111,
    "year": 0,
    "subject": "建築結構",
    "chapter": "地下構造抗浮",
    "question": "地下室底板水平，平面受水面積120 m²，板底上方的地下水靜水頭為3 m。水單位重取10 kN/m³，整體自重2,600 kN。只計靜水上浮力及自重，合力大小及方向為何？",
    "options": [
      "3,600 kN 向上",
      "1,000 kN 向下",
      "1,000 kN 向上",
      "6,200 kN 向上"
    ],
    "answer": 2,
    "solution": "水頭3 m在底板形成均一表壓30 kPa，即30 kN/m²。乘上受水面積120 m²得總上浮力3,600 kN。自重向下，故淨力3,600－2,600＝1,000 kN向上。",
    "explanation": "水頭3 m在底板形成均一表壓30 kPa，即30 kN/m²。乘上受水面積120 m²得總上浮力3,600 kN。自重向下，故淨力3,600－2,600＝1,000 kN向上。",
    "optionExplanations": [
      "只計水壓的合力，未扣自重。",
      "淨值大小正確，方向相反。",
      "正確：按相反方向合成得到正確淨值。",
      "錯把相反方向的分量加總。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USACE：水壓上浮力",
        "url": "https://www.publications.usace.army.mil/portals/76/publications/engineermanuals/em_1110-2-1901.pdf#page=85"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-112",
    "slug": "structure",
    "source": "original",
    "questionNo": 112,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構拉桿淨截面",
    "question": "寬120 mm、厚10 mm的鋼板沿長向受拉。一指定橫斷面通過一個螺栓孔，該孔在橫斷面上的有效扣除寬度為22 mm，不計剪滯。該處的幾何淨斷面積為何？",
    "options": [
      "1,200 mm²",
      "1,178 mm²",
      "760 mm²",
      "980 mm²"
    ],
    "answer": 3,
    "solution": "從板寬扣除22 mm後剩98 mm，再乘以板厚10 mm，得幾何淨面積980 mm²。孔在此橫截面上的扣除面積等於有效孔寬乘板厚，而非從鋼板俯視平面扣一個圓。",
    "explanation": "從板寬扣除22 mm後剩98 mm，再乘以板厚10 mm，得幾何淨面積980 mm²。孔在此橫截面上的扣除面積等於有效孔寬乘板厚，而非從鋼板俯視平面扣一個圓。",
    "optionExplanations": [
      "未扣孔的毛斷面。",
      "直接由面積減寬度，量綱不一致。",
      "等於扣了兩個孔，與題意不符。",
      "正確：有效淨寬乘板厚即題求面積。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC／NSBA：有孔淨截面",
        "url": "https://www.aisc.org/media/xj2jhret/nsba_routinebridgedesignguide.pdf#page=184"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-113",
    "slug": "structure",
    "source": "original",
    "questionNo": 113,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓板重力傳遞",
    "question": "一矩形板只有東、西兩條相對邊受到連續支承，南北兩邊自由。採理想單向板模型且不考慮其他支承。均佈重力主要沿哪一方向傳向支承？",
    "options": [
      "沿東西向，垂直於東、西承重邊",
      "沿南北向，平行於東、西承重邊",
      "由南北兩條自由邊平均承擔",
      "只由長寬比決定，不受支承邊改變影響"
    ],
    "answer": 0,
    "solution": "只有兩條相對邊提供豎向支承時，理想的一向板條在這兩條邊之間跨越。東西側有支承，所以直接跨越方向為東西向；自由的南北邊不提供豎向反力。",
    "explanation": "只有兩條相對邊提供豎向支承時，理想的一向板條在這兩條邊之間跨越。東西側有支承，所以直接跨越方向為東西向；自由的南北邊不提供豎向反力。",
    "optionExplanations": [
      "正確：垂直於支承線，板條跨於東西兩邊之間。",
      "沿支承線並不能跨至另一條支承線。",
      "自由邊未提供直接反力。",
      "邊界條件會改變傳力路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "University of Asia Pacific：單向板及雙向板",
        "url": "https://www.uap-bd.edu/ce/anam/Anam_files/RC%20Design%20II.pdf#page=1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-114",
    "slug": "structure",
    "source": "original",
    "questionNo": 114,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震柱圍束",
    "question": "鋼筋混凝土耐震柱的可能塑鉸區設有妥善錨定的密集橫向圍束筋。往復受力使表層保護混凝土局部剝落後，圍束筋仍能發揮什麼功能？",
    "options": [
      "只能在混凝土硬化前定位",
      "限制核心混凝土膨脹、協助抑制縱筋局部挫屈",
      "完全取代縱筋承受全部軸力",
      "將已脫落的保護層拉回原狀"
    ],
    "answer": 1,
    "solution": "密集且有效錨定的橫向筋圍束核心混凝土，並對縱筋提供側向支撐。即便保護層局部剝落，這些機制仍可協助維持構件變形能力，但不會使已剝落的保護層復原。",
    "explanation": "密集且有效錨定的橫向筋圍束核心混凝土，並對縱筋提供側向支撐。即便保護層局部剝落，這些機制仍可協助維持構件變形能力，但不會使已剝落的保護層復原。",
    "optionExplanations": [
      "硬化後仍有構造功能。",
      "正確：同時指出對核心與縱筋的作用。",
      "橫向筋不能取代縱向主筋。",
      "核心圍束與修復表層是兩件事。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST：RC特殊抗彎構架設計指南",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2016/NIST.GCR.16-917-40.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-115",
    "slug": "structure",
    "source": "original",
    "questionNo": 115,
    "year": 0,
    "subject": "建築結構",
    "chapter": "相鄰建物耐震間距",
    "question": "兩幢相鄰建物結構獨立、樓層高度及側向變形特性不同。若要避免地震時互撞，僅憑兩幢靜止時沒有接觸是否足夠？",
    "options": [
      "足夠，地震不會改變兩幢相對位置",
      "足夠，地基相近，反應必然同相同幅",
      "不足，接近位置須核對地震相對位移所需分隔空間",
      "不足，只需縮窄縫隙以增加接觸面即可"
    ],
    "answer": 2,
    "solution": "不相連的結構可以有不同振動反應。靜止時有縫只證明未受地震時沒有接觸；設計應按適用規定核對可能的相對位移與足夠淨距，降低地震中縫隙閉合與碰撞的風險。",
    "explanation": "不相連的結構可以有不同振動反應。靜止時有縫只證明未受地震時沒有接觸；設計應按適用規定核對可能的相對位移與足夠淨距，降低地震中縫隙閉合與碰撞的風險。",
    "optionExplanations": [
      "靜止的縫不等於運動中的最小距離。",
      "結構特性不同，不能假定反應相同。",
      "正確：要檢核的正是動態相對靠近。",
      "縮小可移動空間並不能防止碰撞。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FEMA P-749：相鄰結構耐震分隔",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-749-earthquake-resistant-design-concepts_112022.pdf#page=67"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-116",
    "slug": "structure",
    "source": "original",
    "questionNo": 116,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震垂直不連續",
    "question": "上部剪力牆在轉換層終止，下層抗側牆位於另一軸線，沒有直通基礎的牆肢。若預定透過轉換層把上部牆所承受的水平剪力送往下層，何者最適當？",
    "options": [
      "牆終止時，分擔的水平力會自動消失",
      "增加上部牆鋼筋，就可直接穿過不存在的下部牆肢",
      "轉換層只需檢查重力，不必看面內作用",
      "核對轉換層樓板、集力與接合，確認從上部牆到下層抗側系統的傳力路徑"
    ],
    "answer": 3,
    "solution": "上部牆所承接的水平作用不能在轉換層消失。若由樓板把水平力送至另一軸線，應檢查樓板面內作用、集力構件及接合，再沿下部抗側系統送往基礎；重力則另外檢查其連續性。",
    "explanation": "上部牆所承接的水平作用不能在轉換層消失。若由樓板把水平力送至另一軸線，應檢查樓板面內作用、集力構件及接合，再沿下部抗側系統送往基礎；重力則另外檢查其連續性。",
    "optionExplanations": [
      "外力仍須傳往地基，不會在構件端消失。",
      "只加強上部牆不能建立缺少的連接。",
      "樓板可能須承受平面內轉傳力。",
      "正確：按整條傳力路徑逐段查核。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST：牆中斷與樓板轉傳",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2017/NIST.GCR.17-917-46v1.pdf#page=59"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-061",
    "slug": "law",
    "source": "original",
    "questionNo": 61,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙室內通路出入口",
    "question": "新建辦公室的一般室內出入口位在無障礙通路上，沒有其他門型特別規定。拉門順平無門檻，門框間92公分，但門扇完全開啟時實測可通行淨寬79公分。只依205.2.3，何者正確？",
    "options": [
      "門框間距達標，拉門開啟後的淨寬不足",
      "門框已有92公分，開啟淨寬不必檢核",
      "不符，因任何拉門開啟淨寬須達90公分",
      "符合，無門檻即可不受淨寬規定"
    ],
    "answer": 0,
    "solution": "205.2.3把90公分的門框距離和橫拉門開啟後80公分的通行淨寬分開檢核。92達門框間距要求，79則比開啟淨寬下限少1公分，門框間距不能替代實際通行尺寸。",
    "explanation": "205.2.3把90公分的門框距離和橫拉門開啟後80公分的通行淨寬分開檢核。92達門框間距要求，79則比開啟淨寬下限少1公分，門框間距不能替代實際通行尺寸。",
    "optionExplanations": [
      "正確：正確區分兩個獨立尺寸。",
      "門框達標不代表開啟淨寬合格。",
      "把門框距離套成開啟後淨寬。",
      "無門檻是額外條件，不能抵免兩個尺寸。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 205.2.3；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 205.2.3",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=17",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-062",
    "slug": "law",
    "source": "original",
    "questionNo": 62,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙坡道平台",
    "question": "新建室內坡道於累積高差75公分處設直線通行的中間平台。平台長145公分，坡度1/60。只依206.3.2檢核長度及坡度，何者正確？",
    "options": [
      "兩者都符合",
      "坡度符合，但長度不足",
      "長度符合，但坡度過陡",
      "長度不足，且坡度過陡"
    ],
    "answer": 1,
    "solution": "206.3.2要求中間平台至少長150公分，坡度不得大於1/50。145公分比下限短5公分；1/60約1.67%，較上限1/50的2%小，坡度符合。",
    "explanation": "206.3.2要求中間平台至少長150公分，坡度不得大於1/50。145公分比下限短5公分；1/60約1.67%，較上限1/50的2%小，坡度符合。",
    "optionExplanations": [
      "平台長度不足。",
      "正確：按坡度與長度各自判斷正確。",
      "坡度較平緩，且長度未達標。",
      "平台坡度沒有超過上限。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 206.3.2；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 206.3.2",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=26",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-063",
    "slug": "law",
    "source": "original",
    "questionNo": 63,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙設施扶手",
    "question": "新建公共室內通路需設無障礙扶手，扶手至鄰牆空隙4公分，上緣淨空47公分。只核對207.3.2的兩個尺寸，何者適當？",
    "options": [
      "兩項均符合",
      "上緣加到60公分，牆面不用改",
      "牆面空隙增至至少5公分，上緣47公分可維持",
      "上緣縮至40公分，用4公分牆面空隙抵換"
    ],
    "answer": 2,
    "solution": "207.3.2要求扶手距壁面至少5公分，上緣保有至少45公分淨空。4公分少1，47公分則比下限多2。兩個方向的間距各有用途，不能把多出的上方空間拿去抵牆側。",
    "explanation": "207.3.2要求扶手距壁面至少5公分，上緣保有至少45公分淨空。4公分少1，47公分則比下限多2。兩個方向的間距各有用途，不能把多出的上方空間拿去抵牆側。",
    "optionExplanations": [
      "牆側4不足。",
      "上緣已合格，改它無法補足牆側。",
      "正確：按兩方向分別查核，結論正確。",
      "改為40會新增上緣不足，牆側也仍不符。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 207.3.2；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 207.3.2",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=29",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-064",
    "slug": "law",
    "source": "original",
    "questionNo": 64,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙昇降機出入口",
    "question": "辦公大樓無障礙昇降機停靠時，梯廳與機廂地板同一標高，門淨寬合格，但兩地板間的水平間隙為3.3公分。只依405.3，何者正確？",
    "options": [
      "同標高就完全符合",
      "淨寬合格可抵免間隙要求",
      "可比照其他出入口高差規定而判定符合",
      "3.3公分已超過水平間隙上限"
    ],
    "answer": 3,
    "solution": "405.3除了要求停靠時梯廳與機廂地板保持平整，也要求水平間隙不大於3.2公分。就水平間隙而言，3.3公分超出0.1公分，不能由無高差或門寬合格抵免。",
    "explanation": "405.3除了要求停靠時梯廳與機廂地板保持平整，也要求水平間隙不大於3.2公分。就水平間隙而言，3.3公分超出0.1公分，不能由無高差或門寬合格抵免。",
    "optionExplanations": [
      "同標高只回應地板平整。",
      "淨寬不改變兩地板的間隙。",
      "本點直接規定水平間隙，不能改用其他高差規定。",
      "正確：3.3超過3.2公分的上限。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 405.3；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 405.3",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=46",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-065",
    "slug": "law",
    "source": "original",
    "questionNo": 65,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙昇降機廂",
    "question": "H-2集合住宅無障礙昇降機門淨寬82公分，機廂深度以不扣扶手占用方式量得124公分。只依406.1核對門寬與深度，何者正確？",
    "options": [
      "門寬合格，深度未達125公分",
      "兩項都合格，門比80公分寬可補深度",
      "兩項都不合格，須一律用90與135公分",
      "門寬不合格，深度已合格"
    ],
    "answer": 0,
    "solution": "406.1的H-2條件是門淨寬至少80公分、機廂深度至少125公分，深度不扣扶手占用。一般90公分與135公分不適用本題。82≥80，但124＜125，兩個數值應分別檢核。",
    "explanation": "406.1的H-2條件是門淨寬至少80公分、機廂深度至少125公分，深度不扣扶手占用。一般90公分與135公分不適用本題。82≥80，但124＜125，兩個數值應分別檢核。",
    "optionExplanations": [
      "正確：正確適用H-2的條件。",
      "門寬不能補深度。",
      "將一般值誤套到H-2例外。",
      "把門寬與深度的合否對調。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 406.1；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 406.1",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=47",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-066",
    "slug": "law",
    "source": "original",
    "questionNo": 66,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙廁所高差與格柵",
    "question": "無障礙廁所入口無高差，但止水截水溝的方形格柵孔在兩個互相垂直的方向均為1.3公分。只依502.3，何者正確？",
    "options": [
      "無高差且等於1.3公分，兩者都符合",
      "無高差符合，格柵兩方向恰好等於1.3公分不符",
      "格柵合格，但入口應增加止水門檻",
      "採截水溝後不須檢查格柵開口"
    ],
    "answer": 1,
    "solution": "502.3允許用截水溝止水，入口仍須無高差。開口要求至少有一方向小於1.3公分，是嚴格小於而非小於或等於。題設兩方向均恰好為1.3，因此只符合無高差一項。",
    "explanation": "502.3允許用截水溝止水，入口仍須無高差。開口要求至少有一方向小於1.3公分，是嚴格小於而非小於或等於。題設兩方向均恰好為1.3，因此只符合無高差一項。",
    "optionExplanations": [
      "把嚴格小於讀成小於或等於。",
      "正確：分別正確檢核高差及開口。",
      "加門檻會破壞無高差的條件。",
      "採截水溝仍需檢核格柵。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 502.3；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 502.3",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=51",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-067",
    "slug": "law",
    "source": "original",
    "questionNo": 67,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙淋浴間求助裝置",
    "question": "新建無障礙浴室設有淋浴間，目前只有一個100公分高的求助按鍵，且無服務台或類似空間。只依606.6.1–2，何者最完整？",
    "options": [
      "只要高位在範圍內，不必設其他設備",
      "把唯一按鍵改到20公分即可",
      "保留高位，再加15至25公分高的低位按鍵，並連到浴室外警示燈或聲響",
      "兩個按鍵都設90至120公分且僅在室內發聲"
    ],
    "answer": 2,
    "solution": "有淋浴間時，兩處按鍵中心分別設在90至120及15至25公分，低位供跌倒時使用。無服務台或類似空間就應把求助訊號接到無障礙浴室外的警示燈或聲響。",
    "explanation": "有淋浴間時，兩處按鍵中心分別設在90至120及15至25公分，低位供跌倒時使用。無服務台或類似空間就應把求助訊號接到無障礙浴室外的警示燈或聲響。",
    "optionExplanations": [
      "高位符合但缺低位及訊號去向。",
      "只移低會少了高位。",
      "正確：兼顧兩種高度及適當的訊號去向。",
      "兩個高位不能替代低位，訊號也不能只留在浴室內。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 606.6.1–2；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 606.6.1–2",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=72",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-068",
    "slug": "law",
    "source": "original",
    "questionNo": 68,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "無障礙廁所門",
    "question": "新建公共建物的獨立無障礙廁所畫成外開平開門，淨寬95公分，且沒有適用替代改善方案。僅依504.2，何者正確？",
    "options": [
      "只要淨寬足夠，平開門可直接採用",
      "把平開方向改成向內就符合",
      "標上無障礙即可不檢查門型",
      "改用橫向拉門，淨寬至少80公分並核對205.4"
    ],
    "answer": 3,
    "solution": "504.2同時要求橫向拉門、出入口淨寬至少80公分，並檢查205.4的門及配件要求。原圖95公分雖大於最低淨寬，仍不能用多出的寬度替代門型或操作條件。",
    "explanation": "504.2同時要求橫向拉門、出入口淨寬至少80公分，並檢查205.4的門及配件要求。原圖95公分雖大於最低淨寬，仍不能用多出的寬度替代門型或操作條件。",
    "optionExplanations": [
      "忽略門型要求。",
      "改開向不會將平開門變成橫向拉門。",
      "標誌不能替代通行與操作條件。",
      "正確：門型、淨寬和205.4是三項要一起核對的條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "國土管理署：建築物無障礙設施設計規範 504.2；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "國土管理署：建築物無障礙設施設計規範 504.2",
        "url": "https://www.nlma.gov.tw/uploads/files/e9abb44ff171074d23a7d1d5ee35b4a4.pdf#page=53",
        "version": "2026-12-08 查核"
      },
      {
        "title": "國土管理署：規範沿革及現行全文",
        "url": "https://www.nlma.gov.tw/ch/legislation/regsearch/927"
      },
      {
        "title": "全國法規資料庫：建築技術規則建築設計施工編第167條（授權訂定規範）",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=167"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-113",
    "slug": "environment",
    "source": "original",
    "questionNo": 113,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築聲學波動",
    "question": "機房量到125 Hz的主要低頻成分。取空氣聲速340 m/s且介質近似均勻，這個頻率在空氣中的波長為何？",
    "options": [
      "2.72 m",
      "0.368 m",
      "0.008 m",
      "42,500 m"
    ],
    "answer": 0,
    "solution": "頻率是每秒週期數，一個週期內波所傳的距離就是波長。用 λ＝v/f，把340 m/s除以125 s⁻¹，得2.72 m；波長與頻率成反比，不是把聲速乘上頻率。",
    "explanation": "頻率是每秒週期數，一個週期內波所傳的距離就是波長。用 λ＝v/f，把340 m/s除以125 s⁻¹，得2.72 m；波長與頻率成反比，不是把聲速乘上頻率。",
    "optionExplanations": [
      "正確：340÷125，化簡後單位為m。",
      "顛倒除法，量綱並非長度。",
      "0.008是週期，以秒表示。",
      "把聲速乘以頻率，量綱不對。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "OpenStax：聲速、頻率與波長",
        "url": "https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-114",
    "slug": "environment",
    "source": "original",
    "questionNo": 114,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築儲熱與顯熱",
    "question": "儲熱水槽內有750 kg水，比熱4.2 kJ/(kg·K)。水由42°C冷卻至34°C，不發生相變，忽略槽體熱量與對外損失。水可交付多少顯熱？",
    "options": [
      "0.875 kWh",
      "7.0 kWh",
      "25.2 kWh",
      "25,200 kWh"
    ],
    "answer": 1,
    "solution": "用 Q＝mcΔT，降溫幅度為8 K，釋放750×4.2×8＝25,200 kJ。1 kWh等於3600 kJ，除以3600得7.0 kWh。這是熱量，不是供熱設備一定會耗用的電量。",
    "explanation": "用 Q＝mcΔT，降溫幅度為8 K，釋放750×4.2×8＝25,200 kJ。1 kWh等於3600 kJ，除以3600得7.0 kWh。這是熱量，不是供熱設備一定會耗用的電量。",
    "optionExplanations": [
      "只計降溫1 K會得到此值，漏乘8。",
      "正確：溫差及熱量單位均正確。",
      "25.2是MJ數值，不能直接當kWh。",
      "25,200是kJ數值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "OpenStax：比熱及顯熱",
        "url": "https://openstax.org/books/physics/pages/11-2-heat-specific-heat-and-heat-transfer"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-115",
    "slug": "environment",
    "source": "original",
    "questionNo": 115,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築再生能源",
    "question": "屋面光電模組面積18 m²，此時模組平面平均輻照度為800 W/m²，光電轉換效率20%。忽略其他損失，模組端的瞬時直流功率為何？",
    "options": [
      "0.16 kW",
      "14.4 kW",
      "2.88 kW",
      "2.88 kWh"
    ],
    "answer": 2,
    "solution": "已知的是模組面輻照度，不必再換算朝向或投影。照到模組的功率為18×800＝14,400 W，乘0.20得2880 W，即2.88 kW；未給時長，不能把瞬時功率視為發電量。",
    "explanation": "已知的是模組面輻照度，不必再換算朝向或投影。照到模組的功率為18×800＝14,400 W，乘0.20得2880 W，即2.88 kW；未給時長，不能把瞬時功率視為發電量。",
    "optionExplanations": [
      "只有每平方公尺的數值，未乘上模組面積。",
      "是入射功率，未乘轉換效率。",
      "正確：正確將入射功率轉為電功率。",
      "kWh是能量，不是功率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NREL：光電模組面日照與功率",
        "url": "https://www.nrel.gov/docs/fy22osti/80881.pdf#page=5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-116",
    "slug": "environment",
    "source": "original",
    "questionNo": 116,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "自然通風與風壓",
    "question": "忽略機械通風與煙囪效應，兩外牆開口的風壓係數為＋0.55、−0.25。取風速5 m/s、空氣密度1.2 kg/m³，以p＝Cp×ρv²/2估算，兩開口外側的風壓差大小為何？",
    "options": [
      "4.5 Pa",
      "7.2 Pa",
      "15 Pa",
      "12 Pa"
    ],
    "answer": 3,
    "solution": "參考速度壓為0.5×1.2×5²＝15 Pa。兩開口的風壓係數一正一負，差值0.55−(−0.25)＝0.80。因此開口外側壓差0.80×15＝12 Pa。壓差不等於已知的實際換氣量。",
    "explanation": "參考速度壓為0.5×1.2×5²＝15 Pa。兩開口的風壓係數一正一負，差值0.55−(−0.25)＝0.80。因此開口外側壓差0.80×15＝12 Pa。壓差不等於已知的實際換氣量。",
    "optionExplanations": [
      "把兩個係數絕對值相減而忽略符號。",
      "沒有用題設計算出的速度壓15 Pa。",
      "這是速度壓，不是兩開口的外側壓差。",
      "正確：係數差乘速度壓所得12 Pa。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE：建築物風壓與風壓係數",
        "url": "https://handbook.ashrae.org/Handbooks/F25/SI/F25_Ch24/F25_Ch24_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-117",
    "slug": "environment",
    "source": "original",
    "questionNo": 117,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "自然採光導光設計",
    "question": "教室有上部採光窗與下部視野窗，並可選明亮的漫反射天花。若希望把部分高窗光投送至較深區域，哪種作法符合採光反射板的原理？",
    "options": [
      "以採光反射板把光導向天花再擴散入室",
      "封閉高窗並以深色吸光材降低反射",
      "把高窗下的光吸收後讓深處自行亮起",
      "不管反射方向，任意定角即可保證後排照度"
    ],
    "answer": 0,
    "solution": "採光反射板可把來自高窗的光導向室內上部，由較亮的天花反射到較深處。實際效果須一起檢查板面角度、窗向、反射率及眩光，並用照度模擬或試做確認。",
    "explanation": "採光反射板可把來自高窗的光導向室內上部，由較亮的天花反射到較深處。實際效果須一起檢查板面角度、窗向、反射率及眩光，並用照度模擬或試做確認。",
    "optionExplanations": [
      "正確：同時利用高窗、反射板和天花。",
      "封掉採光來源且降低反射，無法作此導光。",
      "吸收可見光不會有效把光輸送到深處。",
      "板面方向會改變光路，不能忽略。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：學校採光與反射板",
        "url": "https://www.energy.gov/sites/prod/files/2013/11/f5/nationalbestpracticesmanual31545.pdf#page=96"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-118",
    "slug": "environment",
    "source": "original",
    "questionNo": 118,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "人體熱舒適",
    "question": "同房間甲乙所在位置的空氣溫度、平均輻射溫度、濕度和風速相同。甲穿毛衣坐著工作，乙穿短袖持續搬運。為何兩人的熱感不一定相同？",
    "options": [
      "同房間可以視為所有個人因子完全相同",
      "衣著熱阻與活動代謝可能不同，會改變熱平衡",
      "只有濕度影響熱感，兩人感受必定一致",
      "衣著與代謝只在室外日曬時才影響人體"
    ],
    "answer": 1,
    "solution": "衣著會影響人體對外散熱的阻力，活動強度影響體內產熱。兩人環境相同，但個人因子並不相同；衣著與活動造成的影響方向也可能不同，不能僅憑題述確定誰更熱。",
    "explanation": "衣著會影響人體對外散熱的阻力，活動強度影響體內產熱。兩人環境相同，但個人因子並不相同；衣著與活動造成的影響方向也可能不同，不能僅憑題述確定誰更熱。",
    "optionExplanations": [
      "同房間的環境相同不代表個人條件相同。",
      "正確：兩種個人因子都影響熱平衡。",
      "濕度只是環境因子之一。",
      "室內舒適評估一樣考慮個人條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE 55：熱舒適因子",
        "url": "https://www.ashrae.org/technical-resources/bookstore/standard-55-thermal-environmental-conditions-for-human-occupancy"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-119",
    "slug": "environment",
    "source": "original",
    "questionNo": 119,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內吸音與隔音指標",
    "question": "會議室牆內側加裝高NRC吸音板，室內殘響減少。設計者要判斷隔間的實驗室空氣音隔音等級是否提高，何者合理？",
    "options": [
      "NRC提高會讓隔間STC按同數值增加",
      "殘響變短就能證明隔間隔音性能合格",
      "NRC可衡量吸音，但殘響改善不能取代隔間隔音資料",
      "NRC可直接算出隔間重量，不用查測試構造"
    ],
    "answer": 2,
    "solution": "吸音處理改變音在房內反射後仍剩的能量，隔音處理關注穿透牆、門等構造的能量。NRC是材料吸音表現的指標，室內殘響變短不能證明隔間實驗室隔音等級提高。",
    "explanation": "吸音處理改變音在房內反射後仍剩的能量，隔音處理關注穿透牆、門等構造的能量。NRC是材料吸音表現的指標，室內殘響變短不能證明隔間實驗室隔音等級提高。",
    "optionExplanations": [
      "不同測法不能直接換算。",
      "室內反射與聲穿透是兩個問題。",
      "正確：分別用吸音及隔音的合適資料查核。",
      "NRC不等於面密度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 GSA：吸音與隔音",
        "url": "https://www.gsa.gov/system/files/GSA_Sound_Matters_%28Dec_2011%29_508.pdf#page=39"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-120",
    "slug": "environment",
    "source": "original",
    "questionNo": 120,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空氣流速與人體熱感",
    "question": "室內空氣比人體皮膚冷，環境也非極端高濕。開循環吊扇後短時間內乾球及平均輻射溫度都未改變，使用者卻覺得較涼。何者最合理？",
    "options": [
      "吊扇本身製冷，室溫必定低於原設定",
      "循環空氣即可直接移除室內全部水蒸氣",
      "只要乾球不降，人體散熱便不受風速影響",
      "風速提高可加強對流與汗液蒸發散熱，不必先降低乾球溫度"
    ],
    "answer": 3,
    "solution": "循環扇增加人體周圍的流速；在空氣較冷、又容許蒸發的題設下，可加強對流散熱與汗液蒸發散熱，因此熱感能改善。這不代表吊扇像空調那樣降低室溫或除濕。",
    "explanation": "循環扇增加人體周圍的流速；在空氣較冷、又容許蒸發的題設下，可加強對流散熱與汗液蒸發散熱，因此熱感能改善。這不代表吊扇像空調那樣降低室溫或除濕。",
    "optionExplanations": [
      "題設室溫沒降，吊扇也沒有冷媒製冷。",
      "空氣流動並不等於除濕。",
      "流速仍會影響傳熱與傳質。",
      "正確：正確解釋乾球不變也可能感到較涼。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE：熱舒適與風速",
        "url": "https://handbook.ashrae.org/Handbooks/F25/IP/F25_Ch09/F25_Ch09_ip.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-101",
    "slug": "construction",
    "source": "original",
    "questionNo": 101,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土耐久與品管",
    "question": "某露天混凝土平台在服役期間可能反覆凍融，配比指定引氣。拆模後可看見幾個大蜂窩，承包商說這已證明引氣足夠。何者正確？",
    "options": [
      "細小且分布適當的引氣孔可緩衝壓力，大蜂窩不能代替",
      "孔洞總體積相同，就必定具同樣耐久性",
      "可延長振動直到看不到氣泡，取代引氣品管",
      "只量幾何及標高就能判斷引氣狀態"
    ],
    "answer": 0,
    "solution": "硬化混凝土中的細小引氣孔若分布適當，可在反覆凍融循環提供緩衝空間，降低結冰引起的內部壓力。振實不良所致的大孔洞並不等效，需用指定試驗或查驗項目確認。",
    "explanation": "硬化混凝土中的細小引氣孔若分布適當，可在反覆凍融循環提供緩衝空間，降低結冰引起的內部壓力。振實不良所致的大孔洞並不等效，需用指定試驗或查驗項目確認。",
    "optionExplanations": [
      "正確：孔徑、分布及緩衝作用均重要。",
      "孔隙總量相同也可能分布完全不同。",
      "振實不能替代引氣的材料查驗。",
      "尺寸和標高不是含氣量或氣泡分布測試。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：混凝土引氣與凍融耐久",
        "url": "https://www.fhwa.dot.gov/pavement/pubs/hif17009.pdf#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-102",
    "slug": "construction",
    "source": "original",
    "questionNo": 102,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "預鑄混凝土接合品管",
    "question": "預鑄柱使用灌漿套筒接續主筋，核准工法要求指定出漿口出現規定狀態的回漿。某套筒沒有出漿，但鄰近柱底接縫有溢漿。哪個判斷適當？",
    "options": [
      "接縫溢漿就證明該套筒已滿",
      "遮蔽前針對該套筒查核紀錄與管路，按核准程序確認填充",
      "柱垂直即不需再查出漿位置",
      "把出漿口封平可代替查驗內部"
    ],
    "answer": 1,
    "solution": "接縫溢漿可能來自另一條流路，不能證明指定套筒填充充分。鋼筋接合傳力取決於套筒內的填充及錨定，沒有出現預期回漿時先保存查驗條件，按核准作法確認原因和處置。",
    "explanation": "接縫溢漿可能來自另一條流路，不能證明指定套筒填充充分。鋼筋接合傳力取決於套筒內的填充及錨定，沒有出現預期回漿時先保存查驗條件，按核准作法確認原因和處置。",
    "optionExplanations": [
      "不能由其他流路推定該套筒填滿。",
      "正確：保留查驗時點，且針對異常的實際套筒。",
      "柱的位置和接頭灌漿完整度是不同事項。",
      "表面整平不能證明內部填滿。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：預鑄構件灌漿套筒接合",
        "url": "https://www.fhwa.dot.gov/bridge/prefab/if09010/01.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-103",
    "slug": "construction",
    "source": "original",
    "questionNo": 103,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構銲接工法",
    "question": "低溫現場要銲接高拘束厚鋼板，銲接程序已有預熱及道間溫度要求。有人建議省略預熱，銲後再目視有無裂紋。何者適當？",
    "options": [
      "外觀正常就能回推預熱合格",
      "只處理銲材，不須量母材溫度",
      "依核准程序驗證預熱與道間溫度，不用目視替代缺陷預防",
      "把鋼材加熱到越高越好，不用查道間上限"
    ],
    "answer": 2,
    "solution": "高拘束銲接接頭的氫致裂紋風險會受擴散氫、拘束、冷卻速度與母材影響。溫度控制須依合格銲接程序查驗；銲後目視只能檢查當時可見範圍，不能排除內部或延遲裂紋。",
    "explanation": "高拘束銲接接頭的氫致裂紋風險會受擴散氫、拘束、冷卻速度與母材影響。溫度控制須依合格銲接程序查驗；銲後目視只能檢查當時可見範圍，不能排除內部或延遲裂紋。",
    "optionExplanations": [
      "查的是不同工序，不能回推合格。",
      "銲材管理不能取代母材及接頭的溫度條件。",
      "正確：符合避免缺陷及程序確認的作法。",
      "核准程序可能有溫度上限，不能任意提高。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA／AISC：銲接預熱與氫致裂紋",
        "url": "https://www.aisc.org/contentassets/171d1e284b36403fa785e20e1c161e19/hif19088.pdf#page=121"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-104",
    "slug": "construction",
    "source": "original",
    "questionNo": 104,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構防火被覆查驗",
    "question": "同樓層兩種截面鋼梁的耐火時效目標相同，使用同一膨脹型防火產品，但核准設計指定不同厚度。廠商擬以同色同產品為由改用同一較薄厚度。何者正確？",
    "options": [
      "同產品同顏色就能確保所有梁達同時效",
      "總用漆量相同即可不量厚度",
      "梁腹板中央單點合格就能保證所有查驗位置",
      "依各鋼梁核准系統及查驗位置確認厚度"
    ],
    "answer": 3,
    "solution": "耐火表現由構件截面與被覆系統共同決定。即便材料相同，核准的不同構件設計仍可指定不同厚度，需分別比對設計與實際測點；不能用顏色、品牌或總用量代替。",
    "explanation": "耐火表現由構件截面與被覆系統共同決定。即便材料相同，核准的不同構件設計仍可指定不同厚度，需分別比對設計與實際測點；不能用顏色、品牌或總用量代替。",
    "optionExplanations": [
      "產品相同不表示構造與厚度可互換。",
      "總量看不出局部過薄。",
      "單點不能代表全部指定位置。",
      "正確：依核准構造及實測厚度查驗才相符。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UL Solutions：膨脹型防火被覆的核准厚度",
        "url": "https://www.ul.com/news/mastic-and-intumescent-coatings"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-105",
    "slug": "construction",
    "source": "original",
    "questionNo": 105,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "帷幕外窗水密查驗",
    "question": "新裝外窗的合約要求現場施水並施加壓差。施工方僅以水管在無壓差時沖窗，內側未見漏水。是否可視為完成合約水密查驗？",
    "options": [
      "不可，須按合約所定施水、壓差及判定條件查驗",
      "可以，因壓差不影響進水途徑",
      "可以，未見水就能證明任何風雨皆不漏",
      "可用玻璃厚度證明代替現場查驗"
    ],
    "answer": 0,
    "solution": "壓差可把雨水推過接縫與窗框細部。合約要求的實裝水密試驗須在指定施水量與壓差下評估，無壓差沖水只能反映該次的較簡化條件，不可代替合約測試。",
    "explanation": "壓差可把雨水推過接縫與窗框細部。合約要求的實裝水密試驗須在指定施水量與壓差下評估，無壓差沖水只能反映該次的較簡化條件，不可代替合約測試。",
    "optionExplanations": [
      "正確：同時控制施水和壓差，符合題設。",
      "壓差是進水的一種驅動因素。",
      "不能把一次簡易沖水外推到全部風雨條件。",
      "玻璃厚度不代表實裝接縫水密。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASTM E1105：安裝後外窗水密及壓差試驗",
        "url": "https://store.astm.org/e1105-26.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-106",
    "slug": "construction",
    "source": "original",
    "questionNo": 106,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "戶外防腐木施工",
    "question": "已加壓防腐的戶外木構件在現場切短。核准規格要求依使用環境對加工處補處理，施工方以原材證明已防腐決定不做。何者合理？",
    "options": [
      "檢查長度即可，不須看新切面",
      "依核准規格檢查新切端是否經相容補處理",
      "任一透明漆都能替代補防腐",
      "切割不會改變暴露的木材區域"
    ],
    "answer": 1,
    "solution": "加壓處理後再切割會露出原本不在外表的部分，其藥劑滲入程度可能和原外表不同。原材證明沒涵蓋現場切端施工結果，應依用途核對加工處是否採用規格允許的補防腐方式。",
    "explanation": "加壓處理後再切割會露出原本不在外表的部分，其藥劑滲入程度可能和原外表不同。原材證明沒涵蓋現場切端施工結果，應依用途核對加工處是否採用規格允許的補防腐方式。",
    "optionExplanations": [
      "構件長度不是防腐覆蓋證據。",
      "正確：同時檢查加工後的新端面及保護工法。",
      "外觀透明不代表防腐相容且有效。",
      "切割本來就會暴露新部位。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AWPA：防腐木切端及鑽孔處理",
        "url": "https://awpa.com/info/technical/builders"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-107",
    "slug": "construction",
    "source": "original",
    "questionNo": 107,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工樓板材料堆置",
    "question": "核定某樓板堆置區平均荷載上限10 kPa。材料含托盤共重24 kN，依核准簡化只分布在其均勻接觸的1.5 m²、不分攤至其他區域。堆置是否符合？",
    "options": [
      "符合，平均荷載6.25 kPa",
      "符合，平均荷載9 kPa",
      "不符合，平均荷載16 kPa",
      "符合，可任意採整層樓板平均"
    ],
    "answer": 2,
    "solution": "題設的面積是局部堆置區，不是整層樓地板。24 kN除以1.5 m²得16 kN/m²，等於16 kPa，比10 kPa上限高6 kPa。應依核准配置重新檢查，不能擅自放大分攤面積。",
    "explanation": "題設的面積是局部堆置區，不是整層樓地板。24 kN除以1.5 m²得16 kN/m²，等於16 kPa，比10 kPa上限高6 kPa。應依核准配置重新檢查，不能擅自放大分攤面積。",
    "optionExplanations": [
      "計算未正確使用所給接觸面積。",
      "依數據不是9 kPa。",
      "正確：以實際堆置範圍相除再和上限比較，判定正確。",
      "任意平均到整層會掩蓋局部堆載。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA：施工材料堆置及樓板荷載",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.250"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-108",
    "slug": "construction",
    "source": "original",
    "questionNo": 108,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "石材外牆安裝",
    "question": "高樓石材外牆的核准工法指定以機械掛件承重及抗側固定。試作時工班擬拆掉掛件，改用只指定封縫的膠填滿板縫。何者合理？",
    "options": [
      "膠充填飽滿即可取代承重和抗側固定",
      "只要板縫同寬就可取消掛件",
      "石材重力一定由膠自動向上傳，不必查錨定",
      "不能拿封縫替代機械固定，應沿自重及風力路徑查掛件、錨定及基材"
    ],
    "answer": 3,
    "solution": "機械掛裝要透過核准的掛件與固定，把石材自重和風作用傳給基材。若填縫材僅核准用於封縫，膠縫即便飽滿也不能充當結構接合。查驗應核對隱蔽固定及傳力路徑。",
    "explanation": "機械掛裝要透過核准的掛件與固定，把石材自重和風作用傳給基材。若填縫材僅核准用於封縫，膠縫即便飽滿也不能充當結構接合。查驗應核對隱蔽固定及傳力路徑。",
    "optionExplanations": [
      "封縫外觀不證明承重或抗風性能。",
      "等寬接縫與隱蔽機械連接是兩件事。",
      "重力須經認可的承托與連接，不是靠膠推定。",
      "正確：逐段核對板件、固定和基材的傳力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Natural Stone Institute：石材外牆機械固定",
        "url": "https://pubs.naturalstoneinstitute.org/pubview/2DE67591-E0D4-196E-0566-F134CCA32B13"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-117",
    "slug": "structure",
    "source": "original",
    "questionNo": 117,
    "year": 0,
    "subject": "建築結構",
    "chapter": "多跨梁與內鉸",
    "question": "一理想梁左端 A 固定，距 A 4 m 的 C 為內鉸，距 C 6 m 的右端 D 為滾支。只有 C 右方 2 m 處有 30 kN 向下力，忽略自重，支承面水平。A 端反力矩量值為何？",
    "options": [
      "80 kN·m",
      "40 kN·m",
      "120 kN·m",
      "180 kN·m"
    ],
    "answer": 0,
    "solution": "取 C 右段對 C 取矩，D 反力為 30×2÷6＝10 kN，故 C 對右段向上 20 kN。內鉸力在左段方向相反，於 C 向下作用 20 kN。由 A 到 C 為 4 m，固定端反力矩量值為 20×4＝80 kN·m。",
    "explanation": "取 C 右段對 C 取矩，D 反力為 30×2÷6＝10 kN，故 C 對右段向上 20 kN。內鉸力在左段方向相反，於 C 向下作用 20 kN。由 A 到 C 為 4 m，固定端反力矩量值為 20×4＝80 kN·m。",
    "optionExplanations": [
      "正確：先解右段再將內鉸力反向施於左段。",
      "把 D 的 10 kN 誤當左段內鉸力。",
      "誤將 30 kN 全傳給左段。",
      "漏扣 D 反力對 A 的矩。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW：切割自由體、支承與平衡",
        "url": "https://live.ocw.mit.edu/courses/16-001-unified-engineering-materials-and-structures-fall-2021/mit16_001_f21_lec05.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-118",
    "slug": "structure",
    "source": "original",
    "questionNo": 118,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料力學與主應力",
    "question": "某鋼板測點處於平面應力狀態，拉應力為正，σx＝40 MPa、σy＝0、τxy＝15 MPa。兩個平面內主應力的較大值為何？",
    "options": [
      "25 MPa",
      "45 MPa",
      "55 MPa",
      "5 MPa"
    ],
    "answer": 1,
    "solution": "莫耳圓圓心為兩正應力平均值 20 MPa，半徑為 √(20²＋15²)＝25 MPa。平面內主應力是剪應力為零的兩個橫軸交點，為 20±25，即 45 與 −5 MPa，故較大值為 45 MPa。",
    "explanation": "莫耳圓圓心為兩正應力平均值 20 MPa，半徑為 √(20²＋15²)＝25 MPa。平面內主應力是剪應力為零的兩個橫軸交點，為 20±25，即 45 與 −5 MPa，故較大值為 45 MPa。",
    "optionExplanations": [
      "25 MPa 是半徑。",
      "正確：圓心加半徑得較大主應力。",
      "不可直接加正應力與剪應力。",
      "5 MPa 是較小主應力的絕對值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW：平面應力轉換與主應力",
        "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/ba4437f95df6b0f9b9476ec8b73ff27f_lec16.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-119",
    "slug": "structure",
    "source": "original",
    "questionNo": 119,
    "year": 0,
    "subject": "建築結構",
    "chapter": "柔索與水平張力",
    "question": "一條兩端支點同高的理想柔索，水平跨度 12 m，跨中垂度 2 m。忽略自重，垂直荷載沿水平投影均布為 2 kN/m。索張力的水平分量大小為何？",
    "options": [
      "12 kN",
      "36 kN",
      "18 kN",
      "24 kN"
    ],
    "answer": 2,
    "solution": "對稱給出左豎向反力 2×12÷2＝12 kN。取左半索對跨中取矩，半跨荷載合力為 12 kN，離跨中 3 m。設水平張力為 H，力矩平衡 2H＝12×6−12×3＝36 kN·m，所以 H＝18 kN。",
    "explanation": "對稱給出左豎向反力 2×12÷2＝12 kN。取左半索對跨中取矩，半跨荷載合力為 12 kN，離跨中 3 m。設水平張力為 H，力矩平衡 2H＝12×6−12×3＝36 kN·m，所以 H＝18 kN。",
    "optionExplanations": [
      "這是單側豎向反力。",
      "36 是須由 H×垂度平衡的矩，量綱為 kN·m。",
      "正確：以垂度作力臂，得 18 kN。",
      "24 kN 是全跨垂直荷載。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "University of Colorado：均載柔索與拋物線",
        "url": "https://ceae.colorado.edu/~saouma/files/Saouma-Structural-Analysis-Lecture-Notes.pdf#page=193"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-120",
    "slug": "structure",
    "source": "original",
    "questionNo": 120,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震反應譜與振態組合",
    "question": "一線性反應譜分析只保留兩個振態，基底剪力峰值幅度為 60 kN、80 kN。題設可用 SRSS，且不用另調整設計最小值。組合的基底剪力幅度為何？",
    "options": [
      "140 kN",
      "20 kN",
      "70 kN",
      "100 kN"
    ],
    "answer": 3,
    "solution": "SRSS 將各振態反應幅度平方，相加後開平方。代入 √(60²＋80²)＝√10,000＝100 kN。此組合法沒有假定兩峰值在同一時刻，也不是直接以兩個振態的代數符號相減。",
    "explanation": "SRSS 將各振態反應幅度平方，相加後開平方。代入 √(60²＋80²)＝√10,000＝100 kN。此組合法沒有假定兩峰值在同一時刻，也不是直接以兩個振態的代數符號相減。",
    "optionExplanations": [
      "直接相加不是 SRSS。",
      "相減不是指定方法。",
      "算術平均不等於平方和開根。",
      "正確：平方和開根得 100 kN。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FEMA NEHRP：振態基底剪力 SRSS 組合",
        "url": "https://www.fema.gov/sites/default/files/2020-07/fema_earthquakes_2015-nehrp-provisions-volume-i-part-1-provisions-part-2-commentary-p-1050-1_20150824.pdf#page=133"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-121",
    "slug": "structure",
    "source": "original",
    "questionNo": 121,
    "year": 0,
    "subject": "建築結構",
    "chapter": "移動載重與影響線",
    "question": "小車可在簡支梁上移動。工程師要用影響線研究左支承反力，另一人卻拿全跨固定均載的彎矩圖代替。哪項正確？",
    "options": [
      "固定要觀察的左支承反力，改變單位載重位置以取得反力影響線",
      "固定一組均載，查看各截面彎矩就是左反力影響線",
      "影響線的橫座標須是時間而非荷載位置",
      "同一梁上的反力、剪力及彎矩影響線一定相同"
    ],
    "answer": 0,
    "solution": "影響線固定想觀察的反應量，移動單位荷載，記錄該反應隨荷載位置的變化。一般彎矩圖則固定一組荷載，觀察不同截面的彎矩。題目要的是固定位置、移動載重時的左反力反應。",
    "explanation": "影響線固定想觀察的反應量，移動單位荷載，記錄該反應隨荷載位置的變化。一般彎矩圖則固定一組荷載，觀察不同截面的彎矩。題目要的是固定位置、移動載重時的左反力反應。",
    "optionExplanations": [
      "正確：固定反應量、移動單位荷載是正確方法。",
      "這是固定荷載下的彎矩圖。",
      "橫座標可直接用荷載位置。",
      "不同反應量有不同的影響線。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "University of Asia Pacific：梁的影響線",
        "url": "https://ce.uap-bd.edu/anam/assets/resources/structural-engineering-ii.pdf#page=44"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-122",
    "slug": "structure",
    "source": "original",
    "questionNo": 122,
    "year": 0,
    "subject": "建築結構",
    "chapter": "倒 V 型斜撐構架",
    "question": "兩支倒 V 型鋼斜撐與水平面的夾角相同，在梁中部同點相接。地震時受拉斜撐仍具相當軸力，受壓斜撐挫屈後的殘餘軸力較小。兩斜撐施於交會梁的豎向作用，何者正確？",
    "options": [
      "角度相同即可保證豎向分量永遠抵消",
      "拉壓軸力大小不等，反向豎向分量不能完全抵消",
      "受拉斜撐必然也失效，梁不受豎向作用",
      "斜撐軸力只能有水平分量"
    ],
    "answer": 1,
    "solution": "兩根斜撐在梁上施加反向的豎向分量；夾角相同時，兩個分量仍須有相同大小的桿軸力才可相消。受壓撐挫屈後承載下降，受拉撐尚有較大軸力，所以交會梁會受到淨豎向力。",
    "explanation": "兩根斜撐在梁上施加反向的豎向分量；夾角相同時，兩個分量仍須有相同大小的桿軸力才可相消。受壓撐挫屈後承載下降，受拉撐尚有較大軸力，所以交會梁會受到淨豎向力。",
    "optionExplanations": [
      "同斜率不保證軸力相同。",
      "正確：壓撐力下降後形成豎向不平衡力。",
      "題設受拉桿仍有軸力。",
      "斜向軸力也有豎向分量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST：V 型與倒 V 型斜撐梁不平衡力",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2021/NIST.GCR.21-917-48v3B.pdf#page=287"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-123",
    "slug": "structure",
    "source": "original",
    "questionNo": 123,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構梁柱接頭面板區",
    "question": "鋼抗彎構架的梁端以翼板拉壓力偶傳遞彎矩。上下梁翼板標高間的柱腹板出現顯著剪切變形。何者最能解釋？",
    "options": [
      "此區只有柱自重形成的均勻軸壓",
      "只有梁跨中有剪力，接頭不會剪切",
      "梁翼板力與柱端內力在接頭平衡，可在柱腹板面板區產生剪力及剪切變形",
      "此變形一定是整支柱歐拉挫屈"
    ],
    "answer": 2,
    "solution": "梁端彎矩經上下翼板的拉壓力偶傳入柱。取梁柱接頭面板區自由體，翼板力及柱端內力必須互相平衡，可使兩翼板標高間的柱腹板承受剪力。面板區的局部剪切變形與整根柱的整體挫屈是不同的現象。",
    "explanation": "梁端彎矩經上下翼板的拉壓力偶傳入柱。取梁柱接頭面板區自由體，翼板力及柱端內力必須互相平衡，可使兩翼板標高間的柱腹板承受剪力。面板區的局部剪切變形與整根柱的整體挫屈是不同的現象。",
    "optionExplanations": [
      "忽略接頭的梁端力。",
      "接頭也必須傳遞剪力。",
      "正確：符合接頭自由體的剪力平衡。",
      "不能把局部面板剪切等同整柱失穩。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST：鋼抗彎構架接頭面板區的剪力",
        "url": "https://www.nist.gov/programs-projects/seismic-assessment-and-retrofit-pre-northridge-earthquake-panel-zones-steel-moment"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-124",
    "slug": "structure",
    "source": "original",
    "questionNo": 124,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構合成梁施工階段",
    "question": "樓層最終採鋼梁與混凝土板合成。澆置時無臨時支撐，剪力釘已裝，但混凝土未硬化、尚未形成合成作用。如何檢核新拌混凝土自重？",
    "options": [
      "完工合成斷面承受全部載重，無須分時段",
      "剪力釘已裝，新拌混凝土即可作合成受壓翼板",
      "硬化後可忽略先前載重已造成的鋼梁應力",
      "先按未合成鋼梁檢核澆置，之後依合成條件及載重加入時序檢核"
    ],
    "answer": 3,
    "solution": "硬化前尚未形成合成作用，無臨時支撐的鋼梁須承擔澆置荷載。混凝土達設計條件後，才把後續適用的載重按合成階段處理。完工斷面的剛度不能回頭取代施工當下的剛度與受載歷程。",
    "explanation": "硬化前尚未形成合成作用，無臨時支撐的鋼梁須承擔澆置荷載。混凝土達設計條件後，才把後續適用的載重按合成階段處理。完工斷面的剛度不能回頭取代施工當下的剛度與受載歷程。",
    "optionExplanations": [
      "完工性能不能取代澆置檢核。",
      "有剪力釘不等於未硬化材料已參與合成。",
      "先前已有的應力和變形要依時序評估。",
      "正確：須把荷載與當時有效斷面配對。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：無支撐合成梁的施工階段",
        "url": "https://www.fhwa.dot.gov/bridge/lrfd/us_ds3.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-069",
    "slug": "law",
    "source": "original",
    "questionNo": 69,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "營造統包資格",
    "question": "某綜合營造業擬獨自承攬一案，招標範圍包括規劃、設計及施工。公司尚未結合任何依法具有規劃、設計資格者，認為有營造業登記便足夠。只依《營造業法》第22條，何者正確？",
    "options": [
      "應結合具有法定規劃、設計資格者，才能以統包方式承攬",
      "只要有營造業登記，就可單獨承攬統包",
      "已有工地主任，即視為具備設計資格",
      "可以先承攬，待核發使照時再確認設計資格"
    ],
    "answer": 0,
    "solution": "第22條要求綜合營造業結合具法定規劃、設計資格者，才可用統包方式承攬。營造業登記涵蓋施工業資格，工地主任則負責工地職務，兩者都不能替代規劃與設計所需的資格。",
    "explanation": "第22條要求綜合營造業結合具法定規劃、設計資格者，才可用統包方式承攬。營造業登記涵蓋施工業資格，工地主任則負責工地職務，兩者都不能替代規劃與設計所需的資格。",
    "optionExplanations": [
      "正確：區分施工登記與規劃設計資格。",
      "營造業登記本身不足。",
      "工地主任無法取代適格的規劃設計者。",
      "這是承攬的先決條件，非使照階段補查。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第22條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第22條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=22",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-070",
    "slug": "law",
    "source": "original",
    "questionNo": 70,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "營造業聯合承攬",
    "question": "甲、乙兩家綜合營造業擬聯合承攬同一工程，已談妥分工。甲提出由自己具名簽約，另附未列出出資比率的分工清單即可。只依《營造業法》第24條，何者正確？",
    "options": [
      "乙私下承諾參與即可，不用共同具名",
      "應共同具名並附協議書，載明工作範圍、出資比率與權利義務，共負契約責任",
      "只需註明各公司地址，不必列出資或分工",
      "共同具名後就可省略聯合承攬協議書"
    ],
    "answer": 1,
    "solution": "第24條除了要求聯合承攬的營造業共同具名並共同負契約責任，也要附聯合承攬協議書。分工清單並不完整，協議還須處理工作範圍、出資比率及權利義務。",
    "explanation": "第24條除了要求聯合承攬的營造業共同具名並共同負契約責任，也要附聯合承攬協議書。分工清單並不完整，協議還須處理工作範圍、出資比率及權利義務。",
    "optionExplanations": [
      "私下承諾不能取代共同具名。",
      "正確：符合共同簽約及協議書內容的要求。",
      "地址不是協議書三項實質內容的替代。",
      "附協議書與共同具名都要做。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第24條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第24條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=24",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-071",
    "slug": "law",
    "source": "original",
    "questionNo": 71,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "專業工程轉交",
    "question": "甲綜合營造業承攬一棟建物，依法將基礎工程交給具相應登記項目的乙專業營造業，且與定作人未約定該部分須由甲自行施工。只依《營造業法》第25條第1項，施工責任何者正確？",
    "options": [
      "甲合法轉交後即完全免責",
      "乙只負價金責任，不負轉交部分的施工責任",
      "甲仍負施工責任，乙就轉交部分負連帶責任",
      "乙對整棟建物所有未承攬工程皆負連帶責任"
    ],
    "answer": 2,
    "solution": "第25條第1項允許符合條件的專業工程轉交，但原承攬的甲仍須對施工負責。乙則就自己接受轉交的工程與甲負連帶責任，連帶責任並未擴到其他未轉交的項目。",
    "explanation": "第25條第1項允許符合條件的專業工程轉交，但原承攬的甲仍須對施工負責。乙則就自己接受轉交的工程與甲負連帶責任，連帶責任並未擴到其他未轉交的項目。",
    "optionExplanations": [
      "合法轉交不會消滅甲的施工責任。",
      "乙依法就轉交部分負施工連帶責任。",
      "正確：保留甲的責任，並正確限定乙的連帶範圍。",
      "本項明定的連帶範圍限於轉交部分。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第25條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第25條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=25",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-072",
    "slug": "law",
    "source": "original",
    "questionNo": 72,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "營造施工圖說分工",
    "question": "某建案已有工程設計圖樣及說明書，仍需就施工介面完成現場施工製造圖與施工計畫。只依《營造業法》第26條，哪個分工符合規定？",
    "options": [
      "已有設計圖就可省略施工製造圖與施工計畫",
      "只有工地缺少核准預算時才要製作兩項文件",
      "文件一律由定作人做，營造業不負施工責任",
      "營造業應依工程圖樣及說明書製作所需圖與計畫，並負責施工"
    ],
    "answer": 3,
    "solution": "第26條要求承攬營造業依工程的圖樣及說明書製作現場所需施工製造圖及施工計畫書，並負責施工。設計圖是施工文件的依據，與現場製造細節及計畫的功能不同，不互相取代。",
    "explanation": "第26條要求承攬營造業依工程的圖樣及說明書製作現場所需施工製造圖及施工計畫書，並負責施工。設計圖是施工文件的依據，與現場製造細節及計畫的功能不同，不互相取代。",
    "optionExplanations": [
      "設計圖是後續製作的依據，不是省略理由。",
      "預算是否核准不是本條的要件。",
      "擅將營造業的製作及施工責任改交定作人。",
      "正確：指明正確主體、依據及施工責任。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第26條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第26條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=26",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-073",
    "slug": "law",
    "source": "original",
    "questionNo": 73,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "工地主任與施工日誌",
    "question": "某工程依法須設工地主任，且有人在任。營造公司擬把施工日誌改成每月底回填，理由是每天已有監造巡查紀錄。只依《營造業法》第32條，何者正確？",
    "options": [
      "工地主任須按日填報施工日誌，不能用月末回填及監造紀錄代替",
      "只要已任命工地主任，日誌頻率自由決定",
      "有監造巡查就不需要施工日誌",
      "日誌由定作人編寫，工地主任保管即可"
    ],
    "answer": 0,
    "solution": "按日填報施工日誌是第32條所列工地主任工作。監造巡查紀錄是另一角色的紀錄，不能取代按日填報。只有免依第30條設工地主任的工程，才按第32條所定替代人員辦理；本題不屬該情形。",
    "explanation": "按日填報施工日誌是第32條所列工地主任工作。監造巡查紀錄是另一角色的紀錄，不能取代按日填報。只有免依第30條設工地主任的工程，才按第32條所定替代人員辦理；本題不屬該情形。",
    "optionExplanations": [
      "正確：正確指出按日填報的主體及頻率。",
      "任命不等於已履行按日填報。",
      "監造和承造端的文件不能互相取代。",
      "本條未指定定作人編寫。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第32條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第32條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=32",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-074",
    "slug": "law",
    "source": "original",
    "questionNo": 74,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工圖說疑義通報",
    "question": "開工前，營造業專任工程人員發現圖說所示的施工細部顯有實作困難，現場沒有立即公共危險。只問《營造業法》第37條第1、2項，何者正確？",
    "options": [
      "自行改圖後直接施工，事後再報",
      "即時報告營造業負責人，由其即告知定作人並依改善計畫處理",
      "只告知同班組，不必向上報告",
      "等到竣工驗收時由營造業負責人再告知"
    ],
    "answer": 1,
    "solution": "第37條適用於施工前或中，專任工程人員檢視圖樣與施工說明發現施作顯有困難或有公共危險之虞。法定次序是先即時報告營造業負責人，再由負責人即告知定作人，並按改善計畫處理，並非自行改圖。",
    "explanation": "第37條適用於施工前或中，專任工程人員檢視圖樣與施工說明發現施作顯有困難或有公共危險之虞。法定次序是先即時報告營造業負責人，再由負責人即告知定作人，並按改善計畫處理，並非自行改圖。",
    "optionExplanations": [
      "發現困難不會授權自行變更。",
      "正確：符合第1、2項的通報次序。",
      "班組內轉達不能取代向負責人報告。",
      "告知不得拖到驗收時。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第37條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第37條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=37",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-075",
    "slug": "law",
    "source": "original",
    "questionNo": 75,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "專任工程人員離職",
    "question": "營造業聘任的專任工程人員已離職，公司想等找到新人再報備。僅問《營造業法》第40條第1項，應如何處理？",
    "options": [
      "三個月滿後才報，不用補聘",
      "向鄰近居民公告即可",
      "應即報請中央主管機關備查，並於三個月內依規定另聘",
      "把公司負責人改列為專任工程人員就可免辦"
    ],
    "answer": 2,
    "solution": "第40條第1項把報備與補聘分開：人員離職或不能執行業務時要立即依規定報請中央主管機關備查，並在三個月內依法另聘。不能等找到新人才辦離職備查，也不能把三個月當成備查寬限期。",
    "explanation": "第40條第1項把報備與補聘分開：人員離職或不能執行業務時要立即依規定報請中央主管機關備查，並在三個月內依法另聘。不能等找到新人才辦離職備查，也不能把三個月當成備查寬限期。",
    "optionExplanations": [
      "三個月屬另聘期限，不能拖延報備。",
      "公告不等同備查。",
      "正確：區分即時備查與三個月內補聘。",
      "以公司內部名義替換不能免除法定程序。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第40條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第40條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=40",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-076",
    "slug": "law",
    "source": "original",
    "questionNo": 76,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "營造工程勘驗查驗",
    "question": "某工程已依法設工地主任，主辦機關安排查驗。當天工地主任到場，專任工程人員未到，但事先蓋了章。只依《營造業法》第41條，應如何處理？",
    "options": [
      "有蓋章就應受理查驗",
      "主任與專任工程人員只需一人到場",
      "事後兩人補蓋印章就等於曾到場",
      "應不予查驗；兩人均須在場說明，文件另由專任工程人員簽章"
    ],
    "answer": 3,
    "solution": "規定要求專任工程人員與工地主任提供現場說明；專任工程人員另外還須在勘驗、查驗或驗收文件簽名或蓋章。未到場即使已簽章也不能補足程序，主辦機關對未依規定辦理的工程應不予查驗。",
    "explanation": "規定要求專任工程人員與工地主任提供現場說明；專任工程人員另外還須在勘驗、查驗或驗收文件簽名或蓋章。未到場即使已簽章也不能補足程序，主辦機關對未依規定辦理的工程應不予查驗。",
    "optionExplanations": [
      "簽章與在場是不同要件。",
      "兩個職位的在場義務是並列的。",
      "補印章不能證明當日人員有在場說明。",
      "正確：正確指明現場、簽章及未遵守的處理。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：營造業法第41條（108年6月19日修正，2026-12-08查核）。自編考試練習，非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：營造業法第41條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070110&flno=41",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：營造業法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-121",
    "slug": "environment",
    "source": "original",
    "questionNo": 121,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與節能",
    "question": "一個兩支路並聯的冰水系統在全流量測試時，總流量已為設計值 20 L/s，近端支路量得 14 L/s，遠端為 6 L/s，設計皆為 10 L/s。兩支路未堵塞、末端閥均開，泵可在調整期間維持總量。哪一作法最符合水力平衡的目的？",
    "options": [
      "逐步增加超流近端支路的平衡阻力，並重測兩支路至接近設計流量",
      "先節流已低於設計流量的遠端支路",
      "兩支路同時全關，再讀取總流量",
      "總量已達標，不必檢核支路"
    ],
    "answer": 0,
    "solution": "並聯支路的流量會依水力阻力分配。總量雖等於20 L/s，近支路卻超出4 L/s，遠支路短少4 L/s。在題設泵可維持總量時，調整近端平衡閥以減少其過量，並重測遠端及近端，才能驗證兩支路接近10 L/s。",
    "explanation": "並聯支路的流量會依水力阻力分配。總量雖等於20 L/s，近支路卻超出4 L/s，遠支路短少4 L/s。在題設泵可維持總量時，調整近端平衡閥以減少其過量，並重測遠端及近端，才能驗證兩支路接近10 L/s。",
    "optionExplanations": [
      "正確：處理超流支路並以兩個實測值驗證分配。",
      "遠端已不足，進一步節流不符合需求。",
      "關閉支路無法量到正常全流量分配。",
      "總量合格不表示流量分配正確。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：水系統測試、調整及平衡",
        "url": "https://handbook.ashrae.org/Handbooks/A15/SI/A15_CH38/a15_ch38_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-122",
    "slug": "environment",
    "source": "original",
    "questionNo": 122,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內聲學",
    "question": "機房同測點、相同時長及 A 加權，抽風機開啟的總音級 75 dBA，關閉時背景 70 dBA。背景穩定且與抽風機聲音互不相關。抽風機單獨貢獻約多少？",
    "options": [
      "5.0 dBA",
      "73.3 dBA",
      "72.5 dBA",
      "78.0 dBA"
    ],
    "answer": 1,
    "solution": "不能直接扣分貝。以背景的相對均方聲壓為1，總聲能比例是10^[(75−70)/10]約3.162。扣掉背景後，抽風機部分為2.162；以 70＋10log₁₀(2.162) 換回約73.35 dBA，取選項最接近值。",
    "explanation": "不能直接扣分貝。以背景的相對均方聲壓為1，總聲能比例是10^[(75−70)/10]約3.162。扣掉背景後，抽風機部分為2.162；以 70＋10log₁₀(2.162) 換回約73.35 dBA，取選項最接近值。",
    "optionExplanations": [
      "只是兩筆讀值之差。",
      "正確：先扣均方聲壓再換算，符合指定結果。",
      "兩分貝作算術平均不會扣除背景能量。",
      "在互不相關的條件下，單一來源不高於總值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA：分貝能量計算與倍頻帶",
        "url": "https://www.osha.gov/otm/section-3-health-hazards/chapter-5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-123",
    "slug": "environment",
    "source": "original",
    "questionNo": 123,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "開口部與氣密",
    "question": "兩款同尺寸外窗在同壓差、同標準下測得風量漏氣率。甲較低、乙較高；甲乙整窗 U 值與 SHGC 相同。測試標的是窗產品，不含現場和牆的接口。哪項判斷合理？",
    "options": [
      "因 U 值相同，所以甲乙在同壓差下的漏氣量一定相同",
      "乙的漏氣率較高，表示乙的太陽得熱一定較高",
      "同測試條件下，甲窗產品本體較少漏氣；現場接口氣密仍須另外確認",
      "三個指標可互換，不必另量漏氣率"
    ],
    "answer": 2,
    "solution": "漏氣率描述在指定壓差下穿過窗產品的空氣流量，和傳熱係數 U 值、太陽得熱係數 SHGC 分開評等。甲的產品氣密表現較好，但既然試件沒有含牆窗接縫，就不能由產品試驗保證完工後的整體氣密。",
    "explanation": "漏氣率描述在指定壓差下穿過窗產品的空氣流量，和傳熱係數 U 值、太陽得熱係數 SHGC 分開評等。甲的產品氣密表現較好，但既然試件沒有含牆窗接縫，就不能由產品試驗保證完工後的整體氣密。",
    "optionExplanations": [
      "U 值不代表指定壓差下的漏氣率。",
      "漏氣不等於太陽得熱。",
      "正確：正確區分試驗條件、產品及現場接縫。",
      "三者描述不同的物理量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EPA ENERGY STAR：窗氣密試驗與各項性能指標",
        "url": "https://www.energystar.gov/independently-tested-and-certified-energy-performance"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-124",
    "slug": "environment",
    "source": "original",
    "questionNo": 124,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與用水",
    "question": "某區景觀噴灌時近端噴頭出現水霧與飄散。無風、噴嘴未堵塞，量得運轉壓力高於廠商建議。要針對已確認的成因改善，何者適合？",
    "options": [
      "只縮短澆灌時間",
      "把供水壓力再提高",
      "保持壓力並延長噴灌",
      "調整區域運轉壓力至噴頭建議範圍，檢查灑水分布"
    ],
    "answer": 3,
    "solution": "噴頭在壓力超標時可能霧化並過量出水，容易造成分布不勻。針對成因須使噴頭運轉壓力回到合適範圍，可依系統選用調壓方式，再檢查實際涵蓋是否均勻。調整時長只能變更總供水量，不能解決運轉壓力。",
    "explanation": "噴頭在壓力超標時可能霧化並過量出水，容易造成分布不勻。針對成因須使噴頭運轉壓力回到合適範圍，可依系統選用調壓方式，再檢查實際涵蓋是否均勻。調整時長只能變更總供水量，不能解決運轉壓力。",
    "optionExplanations": [
      "時間短也仍以過高壓力出水。",
      "會加劇而非減少壓力問題。",
      "延長時間不消除霧化。",
      "正確：處理成因並重新驗證覆蓋。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA WaterSense：景觀噴頭的壓力控制",
        "url": "https://www.epa.gov/watersense/spray-sprinkler-bodies"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-125",
    "slug": "environment",
    "source": "original",
    "questionNo": 125,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內空氣品質",
    "question": "樣板房內有建材持續逸散氣態污染物，逸散材料可移除，室外空氣狀況合適。承包商建議只裝 HEPA 濾網並取消換氣。哪項評估合理？",
    "options": [
      "先處理逸散源並維持適當換氣，不把 HEPA 當成除氣設備",
      "HEPA 可等量去除顆粒和任何氣體，故可取消換氣",
      "提高循環風速就必然把污染排到室外",
      "移除逸散材無效，只能等濾網吸附"
    ],
    "answer": 0,
    "solution": "可先移除或降低持續排放的來源，再以適當室外空氣稀釋。HEPA 主要捕集顆粒，不可當成去除氣態成分的通用工具。若需處理特定氣體，須另依該污染物及裝置效率評估氣相過濾。",
    "explanation": "可先移除或降低持續排放的來源，再以適當室外空氣稀釋。HEPA 主要捕集顆粒，不可當成去除氣態成分的通用工具。若需處理特定氣體，須另依該污染物及裝置效率評估氣相過濾。",
    "optionExplanations": [
      "正確：源頭與換氣處理持續的氣體污染。",
      "粒子濾效不能直接轉成氣相去除率。",
      "內循環不是室內外空氣交換。",
      "移除來源可降低污染負荷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA：室內空氣濾清設備指南",
        "url": "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-126",
    "slug": "environment",
    "source": "original",
    "questionNo": 126,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "採光照明",
    "question": "單側採光的辦公室，晴天窗邊工作面已達照度，內區仍不足。兩區任務需求相同，燈光可分路調光。怎樣才兼顧日光利用與內區照度？",
    "options": [
      "全室只依窗邊感測值一起調暗",
      "窗邊及內區分路調光，校正各區代表性工作面照度",
      "兩區都只由同一人感訊號控制全亮或全關",
      "量室外照度，固定兩區燈具輸出相同"
    ],
    "answer": 1,
    "solution": "窗邊及內區的日光得益不相同，需要補足的電照明量也不同。分路後，窗邊可減光，內區仍得到必要輸出；在代表性工作面量測並校正，才能確認各區達到目標，不僅是讀取一顆感測器。",
    "explanation": "窗邊及內區的日光得益不相同，需要補足的電照明量也不同。分路後，窗邊可減光，內區仍得到必要輸出；在代表性工作面量測並校正，才能確認各區達到目標，不僅是讀取一顆感測器。",
    "optionExplanations": [
      "窗邊不代表內區，統一調暗可能造成不足。",
      "正確：讓兩區各取所需的電照明。",
      "人感不辨識兩區的日光差異。",
      "室外量測若搭配相同輸出，仍不能分別補差額。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部：日光調控與照明分區",
        "url": "https://integratedlightingcampaign.energy.gov/sites/default/files/2024-10/LED%20and%20Controls%20Guidance%20for%20GSA_0.pdf#page=52"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-127",
    "slug": "environment",
    "source": "original",
    "questionNo": 127,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與除濕",
    "question": "濕盤管模型把出風視為一部分進風保持原來狀態，另一部分達盤管裝置露點（ADP）狀態，再混合。進風及 ADP 固定時，旁通因子較低意味什麼？",
    "options": [
      "出風更接近進風狀態",
      "盤管必轉為乾盤管",
      "出風更接近飽和的 ADP 狀態",
      "室外新風量必增加"
    ],
    "answer": 2,
    "solution": "旁通因子表示等效模型下未達理想盤管處理狀態的比例。其值較小，未處理成分較少，故出風在焓濕圖的混合線上較接近飽和的裝置露點。這個模型不代表機組內必然存在看得見的旁通漏風點。",
    "explanation": "旁通因子表示等效模型下未達理想盤管處理狀態的比例。其值較小，未處理成分較少，故出風在焓濕圖的混合線上較接近飽和的裝置露點。這個模型不代表機組內必然存在看得見的旁通漏風點。",
    "optionExplanations": [
      "旁通因子提高才會往進風端靠近。",
      "不能單從旁通因子判定盤管乾濕。",
      "正確：出風狀態靠近盤管的 ADP。",
      "這個參數不代表外氣占比。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EnergyPlus Engineering Reference：盤管 ADP 與旁通因子",
        "url": "https://bigladdersoftware.com/epx/docs/23-1/engineering-reference/coils.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-128",
    "slug": "environment",
    "source": "original",
    "questionNo": 128,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內聲學",
    "question": "會議室有空調隆隆聲，但手邊只有全頻 dBA 讀值。設計端要找出突出的頻率範圍，並比對風管消音器在該範圍的性能。應追加什麼量測？",
    "options": [
      "增加全頻讀值的小數位數",
      "只重測兩次全頻 dBA 後取高值",
      "改測照度及溫度",
      "分倍頻帶量測聲壓級，再比對各頻帶插入損失"
    ],
    "answer": 3,
    "solution": "A 加權總音級將頻率資訊彙整成單值，不能從總值反推出哪段聲音最突出。另取倍頻帶聲壓級可顯示主導頻帶，再依候選消音器各頻帶的插入損失比對，並一起檢核氣流相關性能。",
    "explanation": "A 加權總音級將頻率資訊彙整成單值，不能從總值反推出哪段聲音最突出。另取倍頻帶聲壓級可顯示主導頻帶，再依候選消音器各頻帶的插入損失比對，並一起檢核氣流相關性能。",
    "optionExplanations": [
      "小數位增加不會還原頻譜。",
      "多個總值仍無法分辨頻帶。",
      "照度及溫度不是噪音頻譜。",
      "正確：正確取得可與消音器頻帶數據比較的資料。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA：分貝能量計算與倍頻帶",
        "url": "https://www.osha.gov/otm/section-3-health-hazards/chapter-5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-109",
    "slug": "construction",
    "source": "original",
    "questionNo": 109,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "金屬屋面與熱位移",
    "question": "長尺立縫金屬屋面按核准詳圖分為固定點與可滑動扣件。施工班擬在每一個滑動扣件處加一顆穿板螺絲鎖入檁條，理由是屋面會更穩。哪一項判斷最適當？",
    "options": [
      "不能自行把滑動點鎖死，應保留詳圖指定的縱向位移機制。",
      "螺絲只要鎖緊，板材就不再熱脹冷縮。",
      "立縫咬合完成後能吸收所有縱向位移，因此可固定每個扣件。",
      "只要更換較厚屋面板，所有扣件就可以改成固定點。"
    ],
    "answer": 0,
    "solution": "受日照的長尺金屬板會沿長度方向伸縮，固定點負責定位，其餘設計可滑動的位置則釋放相對位移。穿板螺絲若鎖入檁條會將原滑動點變成額外固定點，造成拘束、板面鼓曲或接合損傷。附加固定不得取代依核准系統檢查固定點及滑移構造。",
    "explanation": "受日照的長尺金屬板會沿長度方向伸縮，固定點負責定位，其餘設計可滑動的位置則釋放相對位移。穿板螺絲若鎖入檁條會將原滑動點變成額外固定點，造成拘束、板面鼓曲或接合損傷。附加固定不得取代依核准系統檢查固定點及滑移構造。",
    "optionExplanations": [
      "正確：指定固定點與滑動點的功能不同，不能現場逕改。",
      "螺絲能限制位移，但不會消除材料的自由熱應變。",
      "立縫不是允許任意鎖死扣件的替代滑移機制。",
      "加厚改變剛度，不會取消膨脹需求，也不等同核准接合變更。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DoD UFGS 07 61 14｜Standing Seam Roofing",
        "url": "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2007%2061%2014.pdf#page=26"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-110",
    "slug": "construction",
    "source": "original",
    "questionNo": 110,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工安全與吊裝",
    "question": "移動式起重機準備將外牆板吊上樓，預定支腿位置表面為外觀完好的瀝青。竣工圖卻顯示正下方有舊地下水槽，槽頂承載現況未明。吊裝前如何判斷最合適？",
    "options": [
      "直接架設，無裂紋的鋪面已證明下方實心。",
      "暫停該架設位置，查明地下構造及支承能力，依核准吊裝計畫改位或處理。",
      "只要支腿放在寬大的墊板上，可不確認下方槽頂。",
      "將吊物先抬高一點試做，即可取代地面與地下構造檢查。"
    ],
    "answer": 1,
    "solution": "支腿將起重機及吊重的反力傳向下方支承，平整鋪面不能證明埋藏水槽上蓋可承受反力。須在架設前評估支承條件及地下設施，依設備資料與吊裝計畫決定改位或經核准的支承設計。墊板可分散接觸壓力，但不能自動使未知的槽頂安全。",
    "explanation": "支腿將起重機及吊重的反力傳向下方支承，平整鋪面不能證明埋藏水槽上蓋可承受反力。須在架設前評估支承條件及地下設施，依設備資料與吊裝計畫決定改位或經核准的支承設計。墊板可分散接觸壓力，但不能自動使未知的槽頂安全。",
    "optionExplanations": [
      "表面完好與下方空洞或槽蓋承載足夠沒有必然關係。",
      "正確：先確認完整傳力路徑，避免試吊本身觸發失穩。",
      "墊板不能自行補足構造承載不足，也不能證明反力避開空洞。",
      "試吊已對支腿施力，不能作為未確認支承條件的前提。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA 1926.1402｜Ground conditions（技術參考）",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1402"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-111",
    "slug": "construction",
    "source": "original",
    "questionNo": 111,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構造與施工",
    "question": "木構住宅採工廠製造I型木擱柵。機電班表示根據廠商圖表，某些腹板區可依尺寸開孔，因此想在同支構件下翼緣切缺口讓排水管通過。何者適當？",
    "options": [
      "腹板開孔圖表可直接用於下翼緣，只要缺口面積更小。",
      "缺口位於跨中即可，不必確認產品或受力。",
      "按翼緣與腹板分別查核；腹板合規開孔不等於可切翼緣，應改線或提送專案評估。",
      "在缺口周圍補幾根釘即可沿用原設計載重。"
    ],
    "answer": 2,
    "solution": "I型擱柵的翼緣位在截面遠離中性軸處，對抗彎影響大；腹板則有不同的受力角色，僅可在產品圖表所容許的區域、尺寸與間距開孔。腹板的條件不能移用至翼緣，若機電繞行不可行，須由設計方依實際構件與受力處理。",
    "explanation": "I型擱柵的翼緣位在截面遠離中性軸處，對抗彎影響大；腹板則有不同的受力角色，僅可在產品圖表所容許的區域、尺寸與間距開孔。腹板的條件不能移用至翼緣，若機電繞行不可行，須由設計方依實際構件與受力處理。",
    "optionExplanations": [
      "圖表限制不只開口面積，亦包含材料部位、位置及作用。",
      "跨中常有重要彎矩，翼緣切割並非因遠離支承就安全。",
      "正確：區分兩部位的功能與開孔條件，不能現場自行替代。",
      "沒有經過設計或查核的補釘不能證明原有抗彎能力恢復。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "American Wood Council｜I-Joists",
        "url": "https://awc.org/resources/wood-products/i-joists/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-112",
    "slug": "construction",
    "source": "original",
    "questionNo": 112,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土鋪面與接縫",
    "question": "某室外混凝土鋪面的橫向伸縮縫須同時容許縫張合並傳遞車輪荷載。詳圖指定平行對準的光圓傳力桿，並設端部滑動構造。工班提議改成兩端都與混凝土牢固握裹的竹節鋼筋。何者正確？",
    "options": [
      "竹節鋼筋可讓縫張合更容易，因為表面摩擦較高。",
      "只要橫縫仍可見，兩端握裹就不會影響張合。",
      "只需把鋼筋直徑減半，就能直接替代滑動構造。",
      "改法會拘束原設計要釋放的縫張合，不能視為同等。"
    ],
    "answer": 3,
    "solution": "傳力桿需跨縫傳遞車輪荷載所生的剪力，並以詳圖指定的對準與端部滑動構造，保留板塊伸縮所需的軸向位移。兩端牢固握裹的竹節筋更接近將兩側拉結，雖仍跨縫，卻不保留相同的位移性能。",
    "explanation": "傳力桿需跨縫傳遞車輪荷載所生的剪力，並以詳圖指定的對準與端部滑動構造，保留板塊伸縮所需的軸向位移。兩端牢固握裹的竹節筋更接近將兩側拉結，雖仍跨縫，卻不保留相同的位移性能。",
    "optionExplanations": [
      "較高握裹會阻礙相對滑動，方向與主張相反。",
      "外觀有縫只表示表面分界，不證明埋置鋼筋可相對滑動。",
      "任意降徑同時影響傳力性能，也不能等同指定的釋放軸向位移。",
      "正確：保留垂直荷載傳遞與釋放橫縫張合是兩項不同要求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Load Transfer Systems for Jointed Precast Concrete Pavement",
        "url": "https://www.fhwa.dot.gov/pavement/concrete/pubs/hif16008.pdf#page=5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-113",
    "slug": "construction",
    "source": "original",
    "questionNo": 113,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "外殼氣密與查驗",
    "question": "小型建物外殼風門測試未達指定氣密值，結果只給出受控壓差下的全棟漏氣量。多處牆與天花交界仍可接近，查驗人員下一步要定位漏點。下列方法何者最直接？",
    "options": [
      "維持受控壓差，在可疑交界以適當的示蹤煙觀察氣流。",
      "關掉測試風機後，只看原先的全棟流量數字便可定位。",
      "測量房間相對濕度並把最高的房間當成唯一漏點。",
      "把交界處螺絲全部重鎖，無須觀察漏氣路徑。"
    ],
    "answer": 0,
    "solution": "風門測試提供外殼整體漏氣量，但數字沒有對應至特定牆角的位置。維持受控壓差後沿可疑縫隙移動適用的示蹤煙，氣流會使煙跡在實際漏流路徑附近轉向或逸散；定位及修補後，再按原程序重測，才能確認整體改善。",
    "explanation": "風門測試提供外殼整體漏氣量，但數字沒有對應至特定牆角的位置。維持受控壓差後沿可疑縫隙移動適用的示蹤煙，氣流會使煙跡在實際漏流路徑附近轉向或逸散；定位及修補後，再按原程序重測，才能確認整體改善。",
    "optionExplanations": [
      "正確：利用壓差驅動可觀察的氣流，將總量查驗與漏點定位分開。",
      "單一總量只能說明整體表現，不能反算各處漏點。",
      "濕度還受水氣來源、通風和溫度影響，不能直接代表漏氣位置。",
      "重鎖可能不能修補不連續的氣密膜或填縫，且無法證明原有路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "PNNL｜Enclosure Leakage Test",
        "url": "https://basc.pnnl.gov/resource-guides/enclosure-leakage-test"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-114",
    "slug": "construction",
    "source": "original",
    "questionNo": 114,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "室內裝修與天花",
    "question": "長廊採整面吊掛石膏板天花，核准詳圖指定中段一道天花控制縫，並指定對應的收邊零件。油漆前發現施工方想用玻纖帶與硬化型接縫材，把這道指定的開口當作一般板縫封平。哪個判斷最適當？",
    "options": [
      "表面看不到縫代表控制縫功能更好。",
      "應保留核准的控制縫細部，不得以剛性補縫將活動區橋接。",
      "只要將填縫材批得較厚，照樣會有原設計的位移能力。",
      "控制縫只在板材上，不需依細部查核背後支承或固定方式。"
    ],
    "answer": 1,
    "solution": "一般板縫處理重在將相鄰板邊接合成連續外觀，而指定的控制縫要給天花面層在接點有預留變形能力。用接縫帶和硬化材料跨越控制縫會將兩側橋接，易使局部變形改由不可控的裂縫釋放；應核對板、吊掛系統配合方式及指定收邊。",
    "explanation": "一般板縫處理重在將相鄰板邊接合成連續外觀，而指定的控制縫要給天花面層在接點有預留變形能力。用接縫帶和硬化材料跨越控制縫會將兩側橋接，易使局部變形改由不可控的裂縫釋放；應核對板、吊掛系統配合方式及指定收邊。",
    "optionExplanations": [
      "外觀可藏縫，但消掉開口會破壞題設的位移機制。",
      "正確：控制縫須按核准細部保持其設計的活動功能。",
      "多加剛性材不會讓指定活動區自由變形。",
      "縫後的支承和固定也可能拘束活動，不能只看表面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USG｜Suspended Drywall Ceiling Construction Technical Guide",
        "url": "https://www.usg.com/api/download-center/v1/assets/711070a5-1a06-5ecb-8efa-21dfbb0badb7?country=us&download=true#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-115",
    "slug": "construction",
    "source": "original",
    "questionNo": 115,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "地坪構造與防潮",
    "question": "地坪下核准詳圖同時設置不含細料的大孔隙碎石層與連續低透濕膜。施工者認為只要碎石層乾燥、厚度合格，即可取消低透濕膜。若只比較兩層的水分傳輸功能，何者適當？",
    "options": [
      "碎石有大孔隙，故一定能隔絕水蒸氣擴散。",
      "低透濕膜只用來分散結構荷載，和地坪防潮無關。",
      "碎石可阻斷液態水毛細路徑，但不能因此視為具備低透濕膜的蒸氣控制。",
      "在碎石中增加細砂可讓碎石同時成為最有效的毛細阻斷與蒸氣阻隔。"
    ],
    "answer": 2,
    "solution": "粗碎石的大孔隙不利於液態水形成連續毛細上升通道，但其中的空氣間隙並未隔斷水蒸氣擴散。連續低透濕膜則限制蒸氣由地盤進入板體；兩道構造分開處理不同傳輸機制，碎石當下外觀乾燥也不能證明未來不會有蒸氣通過。",
    "explanation": "粗碎石的大孔隙不利於液態水形成連續毛細上升通道，但其中的空氣間隙並未隔斷水蒸氣擴散。連續低透濕膜則限制蒸氣由地盤進入板體；兩道構造分開處理不同傳輸機制，碎石當下外觀乾燥也不能證明未來不會有蒸氣通過。",
    "optionExplanations": [
      "液態的毛細阻斷不等於蒸氣擴散阻隔。",
      "題設低透濕膜的作用在蒸氣控制，不是承重板。",
      "正確：同時分辨液水毛細傳輸與水蒸氣擴散。",
      "細砂可填入粗料孔隙並使毛細路徑更容易形成，仍非設計指定的低透濕層。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Building Science Corporation｜BSI-003 Concrete Floor Problems",
        "url": "https://buildingscience.com/documents/insights/bsi-003-concrete-floor-problems"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-116",
    "slug": "construction",
    "source": "original",
    "questionNo": 116,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構防蝕塗裝",
    "question": "海邊鋼構噴砂後，表面粗糙度符合規格，且肉眼看不到油污或浮鏽，但可溶鹽抽測超過本案塗裝前限值。若要避免塗膜早期劣化，最適當的下一步為何？",
    "options": [
      "用較厚底漆蓋住污染即可，不再做鹽分檢測。",
      "粗糙度達標已代表可溶鹽必然合格，可立即塗裝。",
      "延後到鋼表面肉眼完全乾燥即可接受，鹽分會自行消失。",
      "依核准程序去除污染，複驗可溶鹽及其餘表面條件後再塗裝。"
    ],
    "answer": 3,
    "solution": "噴砂後的粗糙度描述表面機械形貌，並不等於檢驗化學污染。過量可溶鹽可能留在看似清潔的鋼表面，與水分進入後的起泡及膜下腐蝕相關。既然檢測已超過本案指定限值，就須按相容且核准的表面處理程序去除污染並複驗。",
    "explanation": "噴砂後的粗糙度描述表面機械形貌，並不等於檢驗化學污染。過量可溶鹽可能留在看似清潔的鋼表面，與水分進入後的起泡及膜下腐蝕相關。既然檢測已超過本案指定限值，就須按相容且核准的表面處理程序去除污染並複驗。",
    "optionExplanations": [
      "加厚不是除鹽，也不能證明超標污染的界面可以接受。",
      "粗糙度是物理尺度，不能替代可溶鹽濃度量測。",
      "乾燥可移除水分，但不會使殘留鹽分揮發。",
      "正確：依實測發現矯正污染，且塗前重新確認其餘條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WBDG｜Waterfront and Coastal Structures Corrosion Issues",
        "url": "https://www.wbdg.org/ffc/dod/cpc-source/waterfront-coastal-structures-knowledge-area"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-125",
    "slug": "structure",
    "source": "original",
    "questionNo": 125,
    "year": 0,
    "subject": "建築結構",
    "chapter": "基礎偏心與接觸壓力",
    "question": "一剛性矩形基腳沿偏心方向寬3.0 m，垂直於此方向長2.0 m。600 kN向下合力的作用線距底面中心1.0 m，偏向趾端。採土壤不承拉、受壓區底壓沿偏心方向線性分布的二維模型；最大底壓是多少？",
    "options": [
      "400 kPa",
      "200 kPa",
      "300 kPa",
      "600 kPa"
    ],
    "answer": 0,
    "solution": "作用線距趾端1.5−1.0＝0.5 m，小於全底寬的三分之一，故後側脫離接觸。壓力三角形合力落在距高壓端一個接觸寬的三分之一，因此接觸寬為1.5 m。令三角形壓力積分等於600 kN，得qmax＝2×600/(1.5×2.0)＝400 kPa。",
    "explanation": "作用線距趾端1.5−1.0＝0.5 m，小於全底寬的三分之一，故後側脫離接觸。壓力三角形合力落在距高壓端一個接觸寬的三分之一，因此接觸寬為1.5 m。令三角形壓力積分等於600 kN，得qmax＝2×600/(1.5×2.0)＝400 kPa。",
    "optionExplanations": [
      "正確：三角形同時滿足垂直力及趾端取矩平衡。",
      "這是把600 kN平均分布於有效接觸面積所得，並非峰值。",
      "這是延用全底面線性彈性公式得到的趾端值，但該公式同時產生不允許的負底壓。",
      "600是給定的合力數值，不能省略底壓分布的積分並換成壓力單位。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Eccentricity and triangular bearing pressure",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/bridge/14094/004.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-126",
    "slug": "structure",
    "source": "original",
    "questionNo": 126,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構振動與阻尼",
    "question": "一具線性黏性阻尼的欠阻尼單自由度系統作自由振動。在平衡位置同一側，第一個位移峰值為10 mm，隔了兩完整週期的同側峰值為5 mm。其每一週期的對數遞減率約為何？",
    "options": [
      "0.173",
      "0.347",
      "0.500",
      "0.693"
    ],
    "answer": 1,
    "solution": "線性黏性阻尼自由振動的峰值包絡按指數衰減。相隔N個完整週期時，單週期對數遞減率δ＝ln(x₁/x₂)/N＝ln(10/5)/2＝0.3466。亦可先由兩週期衰減倍數求單週期峰值比√2，再取自然對數。",
    "explanation": "線性黏性阻尼自由振動的峰值包絡按指數衰減。相隔N個完整週期時，單週期對數遞減率δ＝ln(x₁/x₂)/N＝ln(10/5)/2＝0.3466。亦可先由兩週期衰減倍數求單週期峰值比√2，再取自然對數。",
    "optionExplanations": [
      "這是在題示的兩週期間隔外又多除一次2，低估每週期遞減率。",
      "正確：先取兩峰值的自然對數比，再除以實際相隔兩週期。",
      "0.500是末峰除以初峰的原始比值，不是單週期自然對數遞減率。",
      "0.693是兩週期合計的對數遞減，不是單週期值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW｜Engineering Dynamics: Logarithmic Decrement",
        "url": "https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/resources/estimation-of-natural-frequencies-and-damping-ratios-from-measured-response-the-logarithmic-decrement/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-127",
    "slug": "structure",
    "source": "original",
    "questionNo": 127,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料力學與泊松效應",
    "question": "均質等向試片遠離夾頭處承受均勻單軸拉力，軸向應力200 MPa、楊氏模數200,000 MPa、泊松比0.30，初始寬度40 mm。試片橫向無拘束，線彈性下的寬度變化是多少？正號表示變寬。",
    "options": [
      "＋0.012 mm",
      "−0.040 mm",
      "−0.012 mm",
      "＋0.040 mm"
    ],
    "answer": 2,
    "solution": "單軸拉伸產生正軸向應變200/200,000＝0.001。泊松比定義為負的橫向應變除以軸向應變，因此橫向應變＝−0.30×0.001＝−0.0003。乘原寬40 mm得−0.012 mm，即試片變窄。",
    "explanation": "單軸拉伸產生正軸向應變200/200,000＝0.001。泊松比定義為負的橫向應變除以軸向應變，因此橫向應變＝−0.30×0.001＝−0.0003。乘原寬40 mm得−0.012 mm，即試片變窄。",
    "optionExplanations": [
      "大小正確，但忽略泊松關係的負號，把收縮判成膨脹。",
      "此值直接把軸向應變套到橫向，沒有乘泊松比。",
      "正確：軸向伸長時橫向縮短0.012 mm。",
      "用軸向正應變乘初始寬度，應變方向與符號都不適用於橫向。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW｜Mechanics of Materials: Poisson’s Ratio",
        "url": "https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/082fcd712adffa589a670f9f8dfdd49a_MIT3_11F99_pv.pdf#page=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-128",
    "slug": "structure",
    "source": "original",
    "questionNo": 128,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構螺栓接合破壞",
    "question": "一片鋼板末端用螺栓傳入拉力。破壞路徑沿兩列螺栓旁的縱向剪切面延伸，再由末端一條橫向拉裂面把兩者接合，整塊帶孔鋼板被拉出。這是哪一類機制？",
    "options": [
      "螺栓桿單剪破壞",
      "拉桿毛截面降伏",
      "翼板局部挫屈",
      "塊狀剪斷（block shear）"
    ],
    "answer": 3,
    "solution": "題示破壞面由大致平行受力方向的剪切段及大致垂直受力方向的拉裂段組成，形成可由母材分離的小塊，因此是塊狀剪斷。辨認時須追蹤實際破壞路徑，不宜只看螺栓數量或截面總面積。",
    "explanation": "題示破壞面由大致平行受力方向的剪切段及大致垂直受力方向的拉裂段組成，形成可由母材分離的小塊，因此是塊狀剪斷。辨認時須追蹤實際破壞路徑，不宜只看螺栓數量或截面總面積。",
    "optionExplanations": [
      "螺栓單剪的斷面在螺栓桿剪切面，而本題描述的是鋼板母材被拉出。",
      "毛截面降伏主要是整體截面進入塑性，不是沿孔群剪拉組合撕裂。",
      "翼板局部挫屈是受壓板件面外變形，與本題拉接合破壞不同。",
      "正確：縱向剪切與橫向拉裂相接、切出一塊母材。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜Days of Steel: Block Shear",
        "url": "https://www.aisc.org/university-programs/educators/teaching-aids/ta-days-of-steel/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-129",
    "slug": "structure",
    "source": "original",
    "questionNo": 129,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構受拉接合與剪滯",
    "question": "一支單角鋼受拉桿只用一肢螺栓接到節點板，另一肢沒有直接連接。比較接頭附近的受力，已計算扣孔後幾何淨面積；下列何者最能解釋有效抗拉面積仍可能較小？",
    "options": [
      "連到節點板的一肢先受力，未直接接合的一肢靠斷面內部傳力，接頭附近的拉應力不均。",
      "未接合的一肢不論距接頭多遠都恆為零應力。",
      "扣除螺栓孔與剪滯完全相同，計算只需任選其一。",
      "只要截面形狀不變，傳力長度與接合配置就不可能影響剪滯。"
    ],
    "answer": 0,
    "solution": "外力先從螺栓進入有連接的一肢，再逐步傳至其餘截面。接頭附近截面尚未充分建立均勻拉應力，即使未接合肢沒有孔，其抗拉面積仍不能簡單視為均等發揮。孔洞使幾何淨面積減少，剪滯則處理傳力不均，是不同效應。",
    "explanation": "外力先從螺栓進入有連接的一肢，再逐步傳至其餘截面。接頭附近截面尚未充分建立均勻拉應力，即使未接合肢沒有孔，其抗拉面積仍不能簡單視為均等發揮。孔洞使幾何淨面積減少，剪滯則處理傳力不均，是不同效應。",
    "optionExplanations": [
      "正確：接合路徑使部分截面較晚參與受力。",
      "力可經母材傳到另一肢，不應把其從整根構件長度上全部剔除。",
      "扣孔是幾何面積調整；剪滯與力導入方式相關。",
      "接合長度與直接連接部位能影響應力分布，不能由相同截面斷定不變。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜Engineering FAQs: Shear Lag",
        "url": "https://www.aisc.org/aisc/solutions-center/engineering-faqs/5-connections/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-130",
    "slug": "structure",
    "source": "original",
    "questionNo": 130,
    "year": 0,
    "subject": "建築結構",
    "chapter": "預力混凝土與時間效應",
    "question": "先拉式預鑄梁在放張後沒有新增外載，也無端錨滑移。若只比較其後數月的有效預力，下列哪一組是題設下合理的長期預力損失來源？",
    "options": [
      "混凝土彈性瞬縮、外部風吸與板面積水",
      "混凝土潛變、乾燥收縮及預力鋼材鬆弛",
      "只要沒有新增外載，有效預力必完全不變",
      "放張時的瞬間彈性縮短，且此瞬縮每天重新發生一次"
    ],
    "answer": 1,
    "solution": "在初始預力轉移後，持續壓應力可使混凝土潛變，乾燥亦使混凝土收縮，兩者會改變鋼材的相容應變。鋼材在一定伸長條件下也可能發生應力鬆弛。這些作用能隨時間降低有效預力，不應與初次放張時的瞬時彈性縮短混為一談。",
    "explanation": "在初始預力轉移後，持續壓應力可使混凝土潛變，乾燥亦使混凝土收縮，兩者會改變鋼材的相容應變。鋼材在一定伸長條件下也可能發生應力鬆弛。這些作用能隨時間降低有效預力，不應與初次放張時的瞬時彈性縮短混為一談。",
    "optionExplanations": [
      "瞬縮屬初期損失，風吸與積水也不是題設三項材料時間效應。",
      "正確：長期變形與鋼材鬆弛即使沒有新增外載仍可能發生。",
      "外力不變不代表材料不依時間改變應變或應力。",
      "瞬縮與預力轉移事件相關，不是每天反覆施加的獨立損失。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Prestressed Concrete Design Example: Prestress Losses",
        "url": "https://www.fhwa.dot.gov/Bridge/lrfd/pscus054.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-131",
    "slug": "structure",
    "source": "original",
    "questionNo": 131,
    "year": 0,
    "subject": "建築結構",
    "chapter": "深基礎側向反應",
    "question": "分析一根承受水平樁頭力的樁，採用分層土彈簧的p–y簡化模型。在某深度指定使用當地土層的曲線，何者正確描述p與y的意義？",
    "options": [
      "p是樁尖端承力，y是樁頭垂直下沉。",
      "p是樁截面軸力，y是任何兩樁的中心距。",
      "p是每單位樁長的側向土反力，y是該深度樁與參考土體間的相對側向位移。",
      "p是整根樁的彎矩，y是整體建築的扭轉角。"
    ],
    "answer": 2,
    "solution": "p–y曲線將特定深度的局部側向反應表示為單位樁長土反力與相對側向位移的關係，通常依深度和土層條件改變。將各深度反應與樁身彎曲平衡結合後，才得到整體的樁頭位移及樁身內力；曲線本身並不代表單一樁尖端承載。",
    "explanation": "p–y曲線將特定深度的局部側向反應表示為單位樁長土反力與相對側向位移的關係，通常依深度和土層條件改變。將各深度反應與樁身彎曲平衡結合後，才得到整體的樁頭位移及樁身內力；曲線本身並不代表單一樁尖端承載。",
    "optionExplanations": [
      "樁尖軸向端承是另一種受力模式，不是側向分布彈簧。",
      "p不是樁身軸力，y也不是樁間幾何尺寸。",
      "正確：兩者所對應的是同一深度的局部側向互制。",
      "樁彎矩是由分布力與構件變形求得的分析結果，並非p的定義。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Analyses of Lateral Load Tests: p–y Method",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/04043/08.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-132",
    "slug": "structure",
    "source": "original",
    "questionNo": 132,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構耐久與疲勞",
    "question": "室外設備鋼梁的銲接附件承受大量反覆運轉應力，計算的名義最大應力低於降伏。檢查發現裂縫由銲趾附近起始。下列哪種判讀最適當？",
    "options": [
      "應力未達降伏已排除疲勞，裂縫只能是鋼材瞬間拉斷。",
      "疲勞只看平均軸向應力，與每次應力變化幅度無關。",
      "有裂縫仍可只以原毛截面降伏強度證明剩餘疲勞壽命。",
      "仍須評估疲勞，核對銲接細節、應力範圍和循環次數。"
    ],
    "answer": 3,
    "solution": "銲趾附近的幾何不連續可造成應力集中，反覆荷載可能令裂縫起始或擴展，即使名義峰值始終低於靜力降伏。初步技術判讀應核對裂縫與銲接細節、循環的應力範圍及次數，不能以未達降伏替代疲勞評估。",
    "explanation": "銲趾附近的幾何不連續可造成應力集中，反覆荷載可能令裂縫起始或擴展，即使名義峰值始終低於靜力降伏。初步技術判讀應核對裂縫與銲接細節、循環的應力範圍及次數，不能以未達降伏替代疲勞評估。",
    "optionExplanations": [
      "靜力降伏與疲勞裂縫成長是不同機制，前者未觸發不能排除後者。",
      "循環應力範圍是疲勞評估的重要量，不能只取平均值。",
      "原毛截面強度沒有反映既存裂縫與後續循環，不能證明剩餘壽命。",
      "正確：按疲勞細節、應力歷程與裂縫證據釐清問題。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST NEHRP archive｜Steel fatigue: Stress Range and Cycles",
        "url": "https://nehrpsearch.nist.gov/static/files/NIST/PB91184846.pdf#page=187"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-077",
    "slug": "law",
    "source": "original",
    "questionNo": 77,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈外牆與防墜",
    "question": "某公寓大廈有一名剛滿十二歲的兒童住戶，家長欲在陽臺裝設不妨礙逃生且不突出外牆面的防墜設施。只依公寓大廈管理條例第8條第2項，何者正確？",
    "options": [
      "十二歲在法定年齡範圍內，且題設設施符合兩項構造條件。",
      "只有未滿十二歲才適用，滿十二歲當日即不適用。",
      "符合年齡即可突出外牆面，只要對逃生沒有影響。",
      "必須同時有十二歲以下兒童與六十五歲以上老人住戶才可能適用。"
    ],
    "answer": 0,
    "solution": "第8條第2項以十二歲以下兒童或六十五歲以上老人住戶為要件之一，十二歲這個端點包含在內。設施還須同時不妨礙逃生並不突出外牆面，題設二者皆符合。本題只判斷條例所設防墜條件，不推論其他工程程序。",
    "explanation": "第8條第2項以十二歲以下兒童或六十五歲以上老人住戶為要件之一，十二歲這個端點包含在內。設施還須同時不妨礙逃生並不突出外牆面，題設二者皆符合。本題只判斷條例所設防墜條件，不推論其他工程程序。",
    "optionExplanations": [
      "正確：「以下」含端點，且兩項設施限制皆已滿足。",
      "把「十二歲以下」誤讀成「未滿十二歲」。",
      "設施仍不得突出外牆面，年齡條件不能取代構造限制。",
      "兒童與老人兩類是擇一條件，不要求同時居住。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第8條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第8條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=8",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-078",
    "slug": "law",
    "source": "original",
    "questionNo": 78,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈共用修繕費",
    "question": "社區共用加壓馬達因長期使用而故障，屬一般修繕，且查無可歸責於特定所有權人或住戶的事由。區分所有權人會議及規約均未另定費用分擔。只依第10條第2項，何者正確？",
    "options": [
      "由故障當天最先報修的住戶自行負擔。",
      "由管理負責人或管理委員會辦理，費用可由公共基金支付，或按區分所有權人共有應有部分比例分擔。",
      "所有戶無論共有應有部分比例如何，條例一律要求同額分攤。",
      "因設備在最上層附近，原則上屬頂樓所有權人專有設施而由其負擔。"
    ],
    "answer": 1,
    "solution": "第10條第2項將共用部分、約定共用部分的一般修繕交由管理負責人或管理委員會辦理。未有特別費用規定，亦無個人可歸責事由時，依題設可以公共基金支付，或依共有應有部分比例分擔。設備位置與報修者身分不改變其共用性質。",
    "explanation": "第10條第2項將共用部分、約定共用部分的一般修繕交由管理負責人或管理委員會辦理。未有特別費用規定，亦無個人可歸責事由時，依題設可以公共基金支付，或依共有應有部分比例分擔。設備位置與報修者身分不改變其共用性質。",
    "optionExplanations": [
      "報修不等於造成損壞，不能單憑通報順序視為應負責者。",
      "正確：區分辦理主體及此情境下的一般費用規則。",
      "法定預設是依共有應有部分比例，不能逕改成同額。",
      "機具所在樓層不改變題目已給定的共用性質。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第10條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第10條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=10",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-079",
    "slug": "law",
    "source": "original",
    "questionNo": 79,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈重大修繕",
    "question": "社區擬全面改良共用機械停車設施，題設已確認屬共用設施重大改良，不是例行修繕，亦無須緊急處置。管委會已完成報價比較，但尚無區分所有權人會議決議。依第11條第1項，何者正確？",
    "options": [
      "預算在公共基金餘額內，便可不經會議。",
      "改由廠商先墊款，就不必看區分所有權人會議決議。",
      "應依區分所有權人會議決議辦理，管委會可研擬方案供會議審議。",
      "只要管委會公開報價七日且無人異議，即當然取代決議。"
    ],
    "answer": 2,
    "solution": "重大改良涉及共用設施的資產與使用方式，法律將其與一般管理維護區分。第11條第1項將共用部分及相關設施的拆除、重大修繕或改良交由區分所有權人會議決議。已有比較報價或資金安排，不是題示會議程序的替代條件。",
    "explanation": "重大改良涉及共用設施的資產與使用方式，法律將其與一般管理維護區分。第11條第1項將共用部分及相關設施的拆除、重大修繕或改良交由區分所有權人會議決議。已有比較報價或資金安排，不是題示會議程序的替代條件。",
    "optionExplanations": [
      "有足夠基金只解決財務來源，不能代替決策程序。",
      "由誰先付款不改變重大改良的性質。",
      "正確：管委會的方案準備與區分所有權人會議的決策職責不同。",
      "單純公開報價及無異議不等於依法作成會議決議。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第11條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第11條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=11",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-080",
    "slug": "law",
    "source": "original",
    "questionNo": 80,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈住戶裝修限制",
    "question": "一樓住戶裝修店面，計畫把已確定屬建築物主要構造的承重牆開洞。管委會已表示同意，但尚未向主管建築機關申請核准。只依第16條第3項，何者正確？",
    "options": [
      "管委會同意後即可施工，主要構造無須官署審查。",
      "只要承重牆位在專有部分之內，主管建築機關核准可省略。",
      "開洞面積沒有超過一半，即可在完工後補報備。",
      "未經主管建築機關核准，不得先行破壞或變更主要構造。"
    ],
    "answer": 3,
    "solution": "第16條第3項以主要構造是否被破壞或變更為管制核心。住戶裝修涉及題示的承重牆時，要先取得主管建築機關核准；管委會同意、牆所在的位置或洞口比例均不能代替這一前置條件。本題不判斷該改動是否可獲准。",
    "explanation": "第16條第3項以主要構造是否被破壞或變更為管制核心。住戶裝修涉及題示的承重牆時，要先取得主管建築機關核准；管委會同意、牆所在的位置或洞口比例均不能代替這一前置條件。本題不判斷該改動是否可獲准。",
    "optionExplanations": [
      "管委會同意屬社區管理程序，並非主管建築機關核准。",
      "主要構造的認定不因它在專有部分的範圍內就失效。",
      "此項沒有以洞口未達一半作為可先施工的豁免條件。",
      "正確：不能在行政機關核准前先變更主要構造。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第16條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第16條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=16",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-081",
    "slug": "law",
    "source": "original",
    "questionNo": 81,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈財務移交",
    "question": "管委會改組後，舊管委會已把公共基金收支、會計資料及餘額交給新任管委會，但仍扣住該基金印鑑，稱以往公告已完成便不用交。依第20條，何者合理？",
    "options": [
      "定期公告與改組移交是不同義務，印鑑也屬應移交項目。",
      "只交帳面餘額即完成全部法定移交。",
      "只要舊委員曾公告財務資訊，新委員不可請求移交印鑑。",
      "改組時必須由住戶個人逐戶保管印鑑，不應交給新管委會。"
    ],
    "answer": 0,
    "solution": "第20條把平時定期公告與解職、離職或改組時的移交分開。改組後須將基金收支、會計憑證、帳簿、財報、印鑑與餘額移交給新管理方；以往公告完成不會免除印鑑移交。拒絕履行時另有催告與請求處理程序。",
    "explanation": "第20條把平時定期公告與解職、離職或改組時的移交分開。改組後須將基金收支、會計憑證、帳簿、財報、印鑑與餘額移交給新管理方；以往公告完成不會免除印鑑移交。拒絕履行時另有催告與請求處理程序。",
    "optionExplanations": [
      "正確：公告不會代替移交，法條明列印鑑。",
      "餘額只是移交清單之一，不能代替印鑑和文件。",
      "曾揭露收支並不能免去新管委會接手保管與運用的移交責任。",
      "受移交者是新管理負責人或新管委會，不是各住戶。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第20條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第20條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=20",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-082",
    "slug": "law",
    "source": "original",
    "questionNo": 82,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈積欠費用",
    "question": "一名住戶應負擔的合法管理費已積欠三期。管委會已定相當期間催告，期間經過仍未繳，住戶也不爭執費用成立。只依第21條，條例授權管委會採何種方式？",
    "options": [
      "不經法院直接扣取住戶銀行存款。",
      "可訴請法院命其給付應繳金額及遲延利息。",
      "只有欠費金額經另案認定達相當金額且同時逾兩期，才可能請求。",
      "可直接請建築主管機關向住戶開罰，以罰款抵充管理費。"
    ],
    "answer": 1,
    "solution": "第21條的欠費條件是逾兩期或達相當金額，再加上定相當期間催告仍不給付。題設已欠三期並完成催告，所以管委會可循法院程序請求欠款與遲延利息。這不是條例賦予管理方的直接強制扣款權。",
    "explanation": "第21條的欠費條件是逾兩期或達相當金額，再加上定相當期間催告仍不給付。題設已欠三期並完成催告，所以管委會可循法院程序請求欠款與遲延利息。這不是條例賦予管理方的直接強制扣款權。",
    "optionExplanations": [
      "向法院請求給付與自行執行扣款是不同程序。",
      "正確：題設的期數及催告均已滿足。",
      "「或」是擇一，不必同時證明達相當金額。",
      "條文指定的是循法院請求給付，不是以行政罰款替代債務。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第21條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第21條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=21",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-083",
    "slug": "law",
    "source": "original",
    "questionNo": 83,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈權利繼受",
    "question": "買方即將繼受公寓大廈的一戶區分所有權，想先核對規約和區分所有權人會議紀錄。只依第24條第1項關於繼受前的程序，何者正確？",
    "options": [
      "應等到所有權移轉後才能請求閱覽。",
      "只能向原所有權人取得，不得向管理方請求。",
      "應在繼受前向管理負責人或管理委員會請求閱覽或影印第35條所定文件。",
      "只能請求聽取口頭摘要，不包括閱覽或影印。"
    ],
    "answer": 2,
    "solution": "第24條第1項要求繼受人於繼受前向管理負責人或管理委員會請求閱覽或影印第35條文件，使其預先了解規約及會議資料。條文另規範繼受後遵守相應的權利義務；本題只判斷移轉前的查閱程序，不推論特定欠款是否移轉。",
    "explanation": "第24條第1項要求繼受人於繼受前向管理負責人或管理委員會請求閱覽或影印第35條文件，使其預先了解規約及會議資料。條文另規範繼受後遵守相應的權利義務；本題只判斷移轉前的查閱程序，不推論特定欠款是否移轉。",
    "optionExplanations": [
      "條文提前至繼受前，並非只能在移轉後處理。",
      "管理負責人或管委會是此項明定的請求對象。",
      "正確：掌握時點、對象及第35條文件三個要素。",
      "口頭摘要不能取代法定的閱覽或影印方式。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第24條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第24條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=24",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第35條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=35",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-084",
    "slug": "law",
    "source": "original",
    "questionNo": 84,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈竣工點交",
    "question": "住宅大樓管委會剛成立，起造人寄送了使用執照謄本與部分設備資料，但沒有安排水電、消防與管線等現場檢測，稱寄送資料即完成法定移交。只依第57條第1項，何者適當？",
    "options": [
      "有使用執照就無須再辦該條現場檢測。",
      "接到文件後起造人已完成義務，即使設備功能未確認也不影響。",
      "應待全體住戶入住後，才開始計算法定會同檢測期限。",
      "管委會成立後七日內，起造人應會同主管機關及管委會進行法定的現場檢測，確認功能正常後移交。"
    ],
    "answer": 3,
    "solution": "第57條第1項同時要求共用設施和相關圖說資料的點交，以及由起造人在管理組織成立後的法定期間內會同辦理現場功能檢測。寄送使用執照謄本只是相關文件的一部分，不能取代主管機關與管委會參與的現場確認。",
    "explanation": "第57條第1項同時要求共用設施和相關圖說資料的點交，以及由起造人在管理組織成立後的法定期間內會同辦理現場功能檢測。寄送使用執照謄本只是相關文件的一部分，不能取代主管機關與管委會參與的現場確認。",
    "optionExplanations": [
      "使用執照與新管理組織的設備點交是不同程序。",
      "文件送達不能證明設備通過題示的功能檢查。",
      "以管委會成立等法定事由起算，不以全數入住為條件。",
      "正確：包含法定起算點、參與者、現場檢測及正常後移交。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜公寓大廈管理條例第57條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第57條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=57",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：公寓大廈管理條例沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070118"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-129",
    "slug": "environment",
    "source": "original",
    "questionNo": 129,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "環境聲學與量測",
    "question": "同一測點連續監測八分鐘：前六分鐘穩定為60 dBA，後兩分鐘穩定為80 dBA。假設兩段內變動可忽略，這八分鐘的等效連續音級LAeq約為何？",
    "options": [
      "74.1 dBA",
      "65.0 dBA",
      "70.0 dBA",
      "80.0 dBA"
    ],
    "answer": 0,
    "solution": "等效音級先將各段還原為相對均方聲壓，再以持續時間加權。以60 dBA為基準，80 dBA是其能量率100倍，八分鐘平均比例為6/8＋(2/8)×100＝25.75，轉回分貝為60＋10log₁₀(25.75)＝74.1 dBA。",
    "explanation": "等效音級先將各段還原為相對均方聲壓，再以持續時間加權。以60 dBA為基準，80 dBA是其能量率100倍，八分鐘平均比例為6/8＋(2/8)×100＝25.75，轉回分貝為60＋10log₁₀(25.75)＝74.1 dBA。",
    "optionExplanations": [
      "正確：總聲能指標除以整段時長後再轉回分貝。",
      "這是對60和80 dBA做時長加權算術平均，不能代表能量平均。",
      "這是兩個分貝讀值的等權平均，也忽略兩段時長不同。",
      "這是較高一段的音級，不等於整段八分鐘的等效音級。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Noise Measurement Handbook: Equivalent Continuous Sound Level",
        "url": "https://www.fhwa.dot.gov/ENVIRonment/noise/measurement/handbook.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-130",
    "slug": "environment",
    "source": "original",
    "questionNo": 130,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "全年自然採光評估",
    "question": "以sDA300/50%檢查一間200 m²的教室。模擬結果顯示，在年度評估時段內，有130 m²的受評面積達到每個位置至少一半時段的日光照度不低於300 lx；其餘70 m²不符合。此空間的sDA300/50%是多少？",
    "options": [
      "35%",
      "65%",
      "50%",
      "130%"
    ],
    "answer": 1,
    "solution": "300 lx是單點照度門檻，50%是該點年度評估時段的達標比例門檻。通過兩個門檻的面積是130 m²，因此最後報告的空間比例是130÷200＝65%，而不是每年某一時刻的照度或全部點的平均照度。",
    "explanation": "300 lx是單點照度門檻，50%是該點年度評估時段的達標比例門檻。通過兩個門檻的面積是130 m²，因此最後報告的空間比例是130÷200＝65%，而不是每年某一時刻的照度或全部點的平均照度。",
    "optionExplanations": [
      "35%是未達題設門檻的空間比例。",
      "正確：分母是受評區面積，分子是通過時間與照度門檻的面積。",
      "50%是判別單點達標的時間門檻，不是全室空間結果。",
      "130是面積數字，尚需除以200 m²才可換算百分比。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "IES｜ANSI/IES LM-83-23, sDA and ASE",
        "url": "https://www.ies.org/wp-content/uploads/2023/04/LM-83-23.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-131",
    "slug": "environment",
    "source": "original",
    "questionNo": 131,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "屋頂熱環境",
    "question": "兩款不透光的平屋頂面層，隔熱構造與太陽反射率相同。甲面層的長波熱放射率高於乙，且比較時兩面層表面溫度相同。只論相同條件下的表面放射量，哪項正確？",
    "options": [
      "甲吸收的短波太陽能一定比乙多。",
      "甲、乙放射率不同，所以日射反射率必不同。",
      "甲同溫下發出的長波熱輻射較多，且題示兩者的太陽反射比例相同。",
      "乙放射率較低，因此同溫下長波熱輻射較多。"
    ],
    "answer": 2,
    "solution": "太陽反射率描述入射短波日射中被反射的比例；長波熱放射率描述同溫表面相對黑體的長波發射能力。題設面層不透光且太陽反射率一致，不能以長波參數推論短波吸收不同；在指定同溫時，放射率較大的甲發出較多長波輻射。",
    "explanation": "太陽反射率描述入射短波日射中被反射的比例；長波熱放射率描述同溫表面相對黑體的長波發射能力。題設面層不透光且太陽反射率一致，不能以長波參數推論短波吸收不同；在指定同溫時，放射率較大的甲發出較多長波輻射。",
    "optionExplanations": [
      "兩者不透光且短波反射率同，不能依放射率推論甲多吸收短波。",
      "短波反射和長波發射屬不同波段的性能，可各自不同。",
      "正確：以同溫條件比較放射率，同時不混同太陽反射率。",
      "低放射率在同溫下代表較低的長波發射能力，方向相反。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE｜Guidelines for Selecting Cool Roofs",
        "url": "https://www1.eere.energy.gov/buildings/publications/pdfs/corporate/coolroofguide.pdf#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-132",
    "slug": "environment",
    "source": "original",
    "questionNo": 132,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調熱回收控制",
    "question": "空調箱已有板式顯熱回收及旁通風門。過渡季某時段外氣比排風冷且濕度適合，室內需要冷房，系統可用外氣直接供冷至目標，且不需熱回收防凍或限制外氣。此時若外氣仍通過回收器，不利於外氣冷房的主要理由為何？",
    "options": [
      "顯熱回收器一定會把排風直接混入外氣。",
      "顯熱回收器只改變濕度，不可能影響室外冷空氣溫度。",
      "必須關閉室外進氣才能啟用旁通。",
      "較暖排風可能把新風加熱；符合控制條件時可旁通回收段以保留冷量。"
    ],
    "answer": 3,
    "solution": "此工況下排風比新風暖，顯熱交換把原本有利供冷的外氣加熱，削弱可用的免費冷卻。既然濕度與必要通風條件均已符合，可按控制策略讓送入的外氣繞過熱回收段，避免兩個節能功能在此時互相抵銷。",
    "explanation": "此工況下排風比新風暖，顯熱交換把原本有利供冷的外氣加熱，削弱可用的免費冷卻。既然濕度與必要通風條件均已符合，可按控制策略讓送入的外氣繞過熱回收段，避免兩個節能功能在此時互相抵銷。",
    "optionExplanations": [
      "板式回收主要隔板換熱，功能不等同兩股空氣直接混合。",
      "顯熱交換調整的是溫度，而非交換水氣。",
      "旁通是繞過交換段，並不表示停止供給必要外氣。",
      "正確：辨認兩股空氣的換熱方向，避免先加熱可直接供冷的外氣。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EnergyPlus Engineering Reference｜Heat Recovery Bypass",
        "url": "https://bigladdersoftware.com/epx/docs/26-1/engineering-reference/hvac-controllers.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-133",
    "slug": "environment",
    "source": "original",
    "questionNo": 133,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調除濕與再生",
    "question": "固態吸附式除濕轉輪連續運轉，轉輪的一部分通過待處理的潮濕外氣，另一部分通過獨立的加熱再生氣流。為何需要再生氣流？",
    "options": [
      "使轉輪已吸附的水分脫附並由再生氣流帶走，使乾燥能力可延續。",
      "讓轉輪永久儲存水分而不排到任何氣流。",
      "只用來降低處理風機的基頻噪音，與除濕無關。",
      "再生氣流取代處理氣流，必須混回室內才能完成除濕。"
    ],
    "answer": 0,
    "solution": "固態乾燥劑在處理區吸附空氣中的水蒸氣，吸附能力有限。轉輪轉進再生區時，適當的加熱氣流讓材料釋放已吸附的水分，並把水氣帶離，材料才可再回處理區工作。這是再生與捕水交替，而非把水永久積在輪內。",
    "explanation": "固態乾燥劑在處理區吸附空氣中的水蒸氣，吸附能力有限。轉輪轉進再生區時，適當的加熱氣流讓材料釋放已吸附的水分，並把水氣帶離，材料才可再回處理區工作。這是再生與捕水交替，而非把水永久積在輪內。",
    "optionExplanations": [
      "正確：再生恢復吸附能力，讓下一循環仍可除濕。",
      "不移除吸附的水分會使材料漸趨飽和、減弱除濕。",
      "再生目的在移除材料內的水分，不是風機降噪。",
      "排出再生氣流的水氣有助連續除濕，混回處理區會帶回水分。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE｜Thermally Activated Desiccant Technology Characterization",
        "url": "https://www.energy.gov/sites/prod/files/2013/11/f4/thermally_activated_dessicantstatus.pdf#page=13"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-134",
    "slug": "environment",
    "source": "original",
    "questionNo": 134,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "衛生給水與分區壓力",
    "question": "一棟公寓的高區最不利出水點在設計尖峰流量下已接近最低服務壓力。低區卻在夜間無用水時測得超過該區器具允許的靜壓。若要保留高區供水能力並針對低區過壓，何者最合適？",
    "options": [
      "全棟調降泵浦壓力，不需再確認高區壓力。",
      "採低區分區減壓，依器具要求設定並查核尖峰出水及無流量的下游壓力。",
      "只在低區加全開閘閥，利用全開時的沿程損失消除無流量過壓。",
      "只把低區管徑加大，靜壓便必然降低至器具容許值。"
    ],
    "answer": 1,
    "solution": "高低區因高程與運轉條件不同，對供水壓力有不同需求。低區用適用的減壓控制，可讓高區保留所需供水壓力；應驗證無流量的下游靜壓與有流量時的可用壓力，不應把沿程摩擦損失當作穩定的靜壓控制。",
    "explanation": "高低區因高程與運轉條件不同，對供水壓力有不同需求。低區用適用的減壓控制，可讓高區保留所需供水壓力；應驗證無流量的下游靜壓與有流量時的可用壓力，不應把沿程摩擦損失當作穩定的靜壓控制。",
    "optionExplanations": [
      "全面降壓可能使已接近下限的高區出水不足。",
      "正確：分開控制高低區壓力，再檢測靜態和動態工況。",
      "沒有流量時不能靠管件的摩擦壓降控制靜壓。",
      "管徑影響流速和摩擦損失，不會自動對無流量的靜壓減壓。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA WaterSense｜Service Water Pressure",
        "url": "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10180TH.txt"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-135",
    "slug": "environment",
    "source": "original",
    "questionNo": 135,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "被動降溫與熱容量",
    "question": "辦公樓內有較多裸露混凝土。某季節夜間室外比室內及蓄熱體冷，且濕度與空氣品質允許引入外氣。若白天要減少室溫尖峰，夜間通風利用的是哪一機制？",
    "options": [
      "夜間通風永久提高混凝土的材料熱阻。",
      "混凝土在夜間吸飽外氣濕氣，隔日以提高室內濕度維持舒適。",
      "使熱容量大的構材在夜間向較冷的空氣放熱，隔天再吸收部分室內得熱。",
      "夜間先讓混凝土升到室外白天峰溫，隔天便可抑制傳熱。"
    ],
    "answer": 2,
    "solution": "在符合氣候條件時，夜間通風利用較冷室外空氣把建物內部與裸露蓄熱體的熱帶走。蓄熱體溫度下降後，隔天受熱時可以吸收一部分熱量，延緩室溫上升；重點是熱容量與換熱條件，而非改變材料導熱係數。",
    "explanation": "在符合氣候條件時，夜間通風利用較冷室外空氣把建物內部與裸露蓄熱體的熱帶走。蓄熱體溫度下降後，隔天受熱時可以吸收一部分熱量，延緩室溫上升；重點是熱容量與換熱條件，而非改變材料導熱係數。",
    "optionExplanations": [
      "夜間通風可改變構材溫度，不能永久提高材料熱阻。",
      "目的是移除熱，濕度是必須審查的限制，不是此題的蓄熱機制。",
      "正確：夜間放熱使質量體在白天有較多可用的蓄熱能力。",
      "預先加熱會降低質量體白天的吸熱能力，與題示策略方向相反。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE Building Science Education｜Natural Ventilation and Cooling",
        "url": "https://bsesc.energy.gov/energy-basics/natural-ventilation-and-cooling"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-136",
    "slug": "environment",
    "source": "original",
    "questionNo": 136,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調設備容量調節",
    "question": "一台可變速熱泵在溫和午後頻繁停、開。記錄顯示負荷短時間內平穩，感測與控制正常，但機組降到最低轉速時的輸出仍高於建物需求。下列對頻繁啟停的解釋何者合理？",
    "options": [
      "既然能變速，最低輸出一定可降為零，所以不可能由容量過剩造成。",
      "最低容量愈高，反而愈能在小負荷下連續運轉。",
      "只看機組額定最大容量，必能唯一判斷所有部分負荷運轉表現。",
      "最低可調容量仍太大，機組只能以開停降低一段時間內的平均輸出。"
    ],
    "answer": 3,
    "solution": "變速設備的容量可調範圍有上下限。當穩定需求低於可連續運轉最低輸出時，即使降到最低轉速，運轉期間仍輸出過多，達到控制界線就會停機，之後又重新啟動。選型應兼顧設計尖峰和低負載可調範圍，而非只看銘牌最大值。",
    "explanation": "變速設備的容量可調範圍有上下限。當穩定需求低於可連續運轉最低輸出時，即使降到最低轉速，運轉期間仍輸出過多，達到控制界線就會停機，之後又重新啟動。選型應兼顧設計尖峰和低負載可調範圍，而非只看銘牌最大值。",
    "optionExplanations": [
      "變速不等於可從額定值連續調到零，仍存在機組實際下限。",
      "提高最低輸出會擴大它與小負載的差距，反而更難連續配合。",
      "實際最小容量與現場負荷是判斷此工況的必要資訊。",
      "正確：以時間上的開停配合小於可連續輸出下限的負荷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "DOE/NREL｜Decarbonizing Building Thermal Systems: Heat Pump Systems",
        "url": "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/87812.pdf#page=59"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-117",
    "slug": "construction",
    "source": "original",
    "questionNo": 117,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土配比與膠結料",
    "question": "核准試拌每立方公尺膠結料總量為360 kg，其中飛灰按膠結料總質量取代水泥25%，其餘膠結料只有水泥。有效拌和水為162 kg。投料與水膠比的正確組合為何？",
    "options": [
      "水泥270 kg、飛灰90 kg，水膠比0.45",
      "水泥360 kg、飛灰90 kg，水膠比0.36",
      "水泥270 kg、飛灰90 kg，水膠比0.60",
      "水泥288 kg、飛灰72 kg，水膠比0.45"
    ],
    "answer": 0,
    "solution": "題設的百分比以全部膠結料為基準，因此飛灰為360×0.25＝90 kg，水泥為360−90＝270 kg。水膠比的分母包含這兩種核准膠結料，故162÷360＝0.45。飛灰是替代部分水泥，不是外加到原膠結料總量上。",
    "explanation": "題設的百分比以全部膠結料為基準，因此飛灰為360×0.25＝90 kg，水泥為360−90＝270 kg。水膠比的分母包含這兩種核准膠結料，故162÷360＝0.45。飛灰是替代部分水泥，不是外加到原膠結料總量上。",
    "optionExplanations": [
      "正確：飛灰佔總膠結料四分之一，水膠比分母為360 kg。",
      "把替代誤成外加，造成總量達450 kg。",
      "0.60是162除以單獨水泥270，與水膠比定義不合。",
      "72 kg只佔360 kg的20%，不符合指定的25%。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Fly Ash in Portland Cement Concrete",
        "url": "https://www.fhwa.dot.gov/Pavement/recycling/fach03.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-118",
    "slug": "construction",
    "source": "original",
    "questionNo": 118,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "巨積混凝土溫控",
    "question": "一厚筏基的核准溫控計畫規定，中心測點不得高於70°C，且中心與表面同時間的溫差不得超過20°C。某時中心66°C，表面41°C。只評估這筆讀值，何者正確？",
    "options": [
      "兩項均合格，因中心不超過70°C。",
      "中心溫度合格，但中心與表面溫差超限5°C。",
      "中心溫度超限4°C，溫差合格。",
      "兩項均不合格，因二者平均超過20°C。"
    ],
    "answer": 1,
    "solution": "中心66°C距上限70°C尚有4°C，這一項合格。但同時間中心減表面為66−41＝25°C，高於溫差限值20°C達5°C。兩項必須分開核對：最高溫與內外溫差控制處理的風險並不相同；本題上限取自虛構專案。",
    "explanation": "中心66°C距上限70°C尚有4°C，這一項合格。但同時間中心減表面為66−41＝25°C，高於溫差限值20°C達5°C。兩項必須分開核對：最高溫與內外溫差控制處理的風險並不相同；本題上限取自虛構專案。",
    "optionExplanations": [
      "只核對最高溫，遺漏控制熱裂風險的內外溫差。",
      "正確：分開核對讀值上限與溫差上限。",
      "4°C是中心溫度低於上限的差，不是超限。",
      "20°C是中心與表面的差值限制，不是兩者平均的上限。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI｜Temperature Limits for Mass Concrete",
        "url": "https://www.concrete.org/frequentlyaskedquestions/faqid/889.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-119",
    "slug": "construction",
    "source": "original",
    "questionNo": 119,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工污染防治",
    "question": "戶外混凝土澆置完成後，預拌車需清洗溜槽。旁邊有雨水集水口，排放去向為公共雨水系統；現場已有完好的指定洗車廢水收集設施。針對含水泥漿的清洗液及固體，下列何者合理？",
    "options": [
      "通過雨水口格柵即可排放，由格柵去除水泥漿。",
      "倒在碎石回填上，讓清洗水和細料自然進入土層。",
      "在核准的防漏收集設施內清洗，集中保留廢水與固體，再依工程廢棄物程序處理。",
      "用大量自來水稀釋後即可排入雨水系統，無須收集固體。"
    ],
    "answer": 2,
    "solution": "混凝土清洗液可含高鹼性水及細懸浮物，雨水格柵不會降低鹼性或去除細料。將泥水及固體在源頭導入防漏的指定收集設施，可避免滲入地面或透過雨水管輸送到下游。後續按核准措施處理或回收，不能以稀釋代替管制。",
    "explanation": "混凝土清洗液可含高鹼性水及細懸浮物，雨水格柵不會降低鹼性或去除細料。將泥水及固體在源頭導入防漏的指定收集設施，可避免滲入地面或透過雨水管輸送到下游。後續按核准措施處理或回收，不能以稀釋代替管制。",
    "optionExplanations": [
      "格柵只能攔截部分粗物，不能去除強鹼清洗液與細水泥顆粒。",
      "碎石不是廢水容器，易把污染帶向土層。",
      "正確：從源頭集中收集固體和液體並防漏。",
      "稀釋未回收污染物，不能自行推定可以排入雨水系統。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA｜Stormwater BMP: Concrete Washout",
        "url": "https://www.epa.gov/sites/default/files/2015-11/documents/concretewashout.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-120",
    "slug": "construction",
    "source": "original",
    "questionNo": 120,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工衛生與粉塵控制",
    "question": "室內改修用切割機切割含結晶型二氧化矽的混凝土。承包商想改採與設備相容的濕式抑塵工法；試作時，一段切割期間刀口供水中斷。只問粉塵控制，哪個處置最合理？",
    "options": [
      "刀口起初有水就足夠，之後無水仍屬同等濕切。",
      "關閉施工區通風，讓可見粉塵留在室內沉降。",
      "切完立即用壓縮空氣吹乾泥漿，取代粉塵控制。",
      "停止未受控切割，依核准程序恢復刀口持續適量供水，並妥善處理泥漿及其他暴露控制。"
    ],
    "answer": 3,
    "solution": "濕切是在粉塵產生處持續送水抑制揚塵，並非開工前一次灑濕。供水中斷可能使可吸入粉塵重新升高，應先復原控制，再依施工場所要求管理泥漿與其餘防護措施。濕切也不能直接證明任何作業均無暴露。",
    "explanation": "濕切是在粉塵產生處持續送水抑制揚塵，並非開工前一次灑濕。供水中斷可能使可吸入粉塵重新升高，應先復原控制，再依施工場所要求管理泥漿與其餘防護措施。濕切也不能直接證明任何作業均無暴露。",
    "optionExplanations": [
      "已濕過的材料不能補償後續刀口乾切。",
      "切斷通風不能消除粉塵來源，也可能增加室內暴露。",
      "吹氣可使細料再次進入空氣，不能補救切割時的暴露。",
      "正確：恢復源頭抑制，並處理切割中與切割後的風險。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA｜Respirable Crystalline Silica: Wet-Method Controls",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1153"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-121",
    "slug": "construction",
    "source": "original",
    "questionNo": 121,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "模板與澆置前查驗",
    "question": "核准施工規格允許在模板接觸面使用指定脫模劑，但不得沾到鋼筋。施工班於鋼筋綁紮後噴塗，部分鋼筋可見新鮮油膜。澆置前哪項處理符合目的？",
    "options": [
      "先依核准程序去除鋼筋上的污染並複查，再保有模板所需的適當薄膜。",
      "補噴少量脫模劑，把鋼筋全數均勻覆蓋。",
      "鋼筋是帶肋鋼筋，故依靠肋形即可跳過污染查驗。",
      "立即澆置，假設水泥漿一定能洗掉油膜。"
    ],
    "answer": 0,
    "solution": "脫模劑的用途是讓模板與混凝土容易分離，不是為鋼筋表面形成隔離層。規格要求避免接觸鋼筋，已沾污時應採核准方法清除並檢查合格，再進入不可逆的澆置。後續施作也應避免過量或飛濺造成重複污染。",
    "explanation": "脫模劑的用途是讓模板與混凝土容易分離，不是為鋼筋表面形成隔離層。規格要求避免接觸鋼筋，已沾污時應採核准方法清除並檢查合格，再進入不可逆的澆置。後續施作也應避免過量或飛濺造成重複污染。",
    "optionExplanations": [
      "正確：模板面需脫模，鋼筋須保有潔淨的界面，兩處要求不同。",
      "均勻覆油擴大污染，不符合鋼筋不得沾染的要求。",
      "帶肋不代表可忽略界面品質及核准規格。",
      "不能把澆置當成清理工序，事後很難查證已包覆的鋼筋表面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DoD UFGS 03 30 00｜Cast-in-Place Concrete, Form Release Agent",
        "url": "https://stg.wbdg.org/FFC/DOD/UFGS/UFGS%2003%2030%2000.pdf#page=60"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-122",
    "slug": "construction",
    "source": "original",
    "questionNo": 122,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "配筋砌體與材料分工",
    "question": "一面砌塊承重牆按圖在指定直孔中配置鋼筋及專用灌漿料。供貨延誤，工班打算以相同水泥品牌的砌築砂漿原配比取代孔內灌漿，理由是砂漿也能把砌塊黏住。何者最適當？",
    "options": [
      "只要水泥品牌相同，灰縫砂漿可直接取代灌漿，不必審查。",
      "兩者用途及施工性不同，不能把砌築砂漿直接視為能充滿指定孔並包裹鋼筋的核准灌漿料。",
      "只要把砂漿灌到孔口看得到，就可證明孔底與鋼筋周圍填實。",
      "增厚牆面灰縫即可代替孔內的灌漿與鋼筋接合功能。"
    ],
    "answer": 1,
    "solution": "砌築砂漿主要在砌塊之間黏結並形成灰縫。灌漿料必須按選定的方式填實指定孔腔和鋼筋周圍，使鋼筋與砌體形成設計所需的作用。品牌相同或孔口出現材料，不足以證明配比、流動及整段填充符合要求。",
    "explanation": "砌築砂漿主要在砌塊之間黏結並形成灰縫。灌漿料必須按選定的方式填實指定孔腔和鋼筋周圍，使鋼筋與砌體形成設計所需的作用。品牌相同或孔口出現材料，不足以證明配比、流動及整段填充符合要求。",
    "optionExplanations": [
      "同品牌並不等於配比、工作性及用途相同。",
      "正確：先辨認不同功能，再依核准材料及施工工法確認。",
      "孔口出現材料不能證明下方無架橋或未填實區。",
      "外部接縫不能替代配筋孔腔對鋼筋的包覆和傳力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "CMHA｜Concrete Masonry Construction: Mortar and Grout",
        "url": "https://www.cmha.org/resource/tek-03-08a/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-123",
    "slug": "construction",
    "source": "original",
    "questionNo": 123,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "土方回填與含水控制",
    "question": "在試驗已建立核准夯實控制範圍的均質填料區，降雨後該層實測含水率超過本案可施工上限。題設排除其他地盤因素，且下道工程要求夯實合格。此時哪個處理合適？",
    "options": [
      "立即覆蓋下一層，假設下層會自行達到夯實要求。",
      "再均勻噴水，讓已過濕的填料更容易達核准含水範圍。",
      "用核准方式翻鬆曝乾或調整後重測含水，再按規定夯實與確認密度。",
      "改用更重的機具一次通過，便無須檢查含水與密度。"
    ],
    "answer": 2,
    "solution": "特定土料的最佳夯實效果受含水量與夯實能量共同影響。雨後超過核准含水範圍時，應用允許的翻鬆曝乾或其他調濕方法，確認進入控制範圍後按核准程序夯實，最後用現地密度等查驗證明成品達標。",
    "explanation": "特定土料的最佳夯實效果受含水量與夯實能量共同影響。雨後超過核准含水範圍時，應用允許的翻鬆曝乾或其他調濕方法，確認進入控制範圍後按核准程序夯實，最後用現地密度等查驗證明成品達標。",
    "optionExplanations": [
      "覆蓋前未解決超限問題，也讓不合格層難以處理及查驗。",
      "加水適用於過乾情形，已過濕再加水會遠離目標。",
      "正確：先調整土料狀態，再驗證夯實成效。",
      "更重機具不能代替含水控制及規定的密度驗證。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Construction Program Management and Inspection Guide: Earthwork",
        "url": "https://www.fhwa.dot.gov/construction/cpmi04b8.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-124",
    "slug": "construction",
    "source": "original",
    "questionNo": 124,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防火乾式隔牆與組件查驗",
    "question": "管道間的核准防火隔牆組件要求同一側雙層石膏板的內外層接縫錯開。查驗發現板材型號、厚度和螺絲配置均相符，但內外層接縫成一直線重合。何者合理？",
    "options": [
      "相同總厚度即可，接縫位置不屬組件查驗。",
      "把外層接縫批得較平整，便可假定與核准錯縫組件等效。",
      "全部封完再拍外觀照片，即可證明內外層錯縫。",
      "應依核准組件更正接縫配置或提交可證明的核准替代，不可只據板材總厚度判定合格。"
    ],
    "answer": 3,
    "solution": "防火性能對應完整組件及其細部，不是板材單品或厚度總和。本案錯縫使一層的板縫不與另一層形成對齊的局部弱線；接縫重合即與核准構造不符，宜在遮蔽前依組件細部修正並確認，不能逕行宣稱原有性能仍成立。",
    "explanation": "防火性能對應完整組件及其細部，不是板材單品或厚度總和。本案錯縫使一層的板縫不與另一層形成對齊的局部弱線；接縫重合即與核准構造不符，宜在遮蔽前依組件細部修正並確認，不能逕行宣稱原有性能仍成立。",
    "optionExplanations": [
      "整體組件含板縫配置，厚度相同不能取代細部驗證。",
      "表面平整是外觀，不能證明錯縫組件的性能。",
      "外側外觀不能顯示已被遮蔽的底層接縫。",
      "正確：以核准細部或經核准替代作為施工查驗依據。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USG Shaft & Stair Wall Systems Evaluation Report｜Staggered Joints",
        "url": "https://www.usg.com/content/dam/USG_Marketing_Communications/united_states/product_promotional_materials/finished_assets/usg-shaft-and-airwall-system-pei-evaluation-sheet-en-AER09038.pdf#page=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-133",
    "slug": "structure",
    "source": "original",
    "questionNo": 133,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構銲接與有效喉部",
    "question": "一接頭有兩道等腳90°填角銲，每道銲腳尺寸6 mm、有效銲長120 mm。題設以直斜面計算理論有效喉厚，不加計熔深或銲冠。兩道銲的有效喉面積合計約多少？",
    "options": [
      "1,018 mm²",
      "509 mm²",
      "1,440 mm²",
      "720 mm²"
    ],
    "answer": 0,
    "solution": "等腳90°填角銲的理論喉厚是直角根部到斜面的垂距，為6/√2＝4.243 mm，不等於銲腳尺寸。每道有效喉面積等於喉厚與有效長度的乘積，兩道合計2×4.243×120約1,018 mm²。這只是面積，尚未檢查強度。",
    "explanation": "等腳90°填角銲的理論喉厚是直角根部到斜面的垂距，為6/√2＝4.243 mm，不等於銲腳尺寸。每道有效喉面積等於喉厚與有效長度的乘積，兩道合計2×4.243×120約1,018 mm²。這只是面積，尚未檢查強度。",
    "optionExplanations": [
      "正確：按最短喉厚乘兩道有效長度。",
      "只計了一道銲的有效喉面積。",
      "把6 mm銲腳尺寸當喉厚再乘兩道長度。",
      "只計一道，並把銲腳當成喉厚。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜LRFD Steel Superstructures, Fillet Weld Effective Throat",
        "url": "https://www.aisc.org/media/lc4hc5xt/nhi15047.pdf#page=1350"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-134",
    "slug": "structure",
    "source": "original",
    "questionNo": 134,
    "year": 0,
    "subject": "建築結構",
    "chapter": "彈性變形與能量",
    "question": "一支理想線彈性彈簧起初無變形，勁度為600 kN/m。以緩慢單調加載把它拉長30 mm，不考慮其他儲能或耗能。彈簧最後儲存多少彈性應變能？",
    "options": [
      "540 J",
      "270 J",
      "18 J",
      "9 J"
    ],
    "answer": 1,
    "solution": "彈簧拉力從零線性增到600×0.030＝18 kN。外力緩慢施作的功等於力—位移圖下三角形面積，為(1/2)×18×0.030＝0.27 kN·m＝270 J，也等於(1/2)kδ²。",
    "explanation": "彈簧拉力從零線性增到600×0.030＝18 kN。外力緩慢施作的功等於力—位移圖下三角形面積，為(1/2)×18×0.030＝0.27 kN·m＝270 J，也等於(1/2)kδ²。",
    "optionExplanations": [
      "把終點最大力當成全過程固定作用，少了三角形的二分之一。",
      "正確：計入線性加載歷程及正確的能量單位。",
      "18是終點拉力的kN數值，不是功。",
      "9是平均拉力的kN數值，還要乘位移才得到功。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "OpenStax｜University Physics, Work by a Variable Spring Force",
        "url": "https://openstax.org/books/university-physics-volume-1/pages/7-1-work"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-135",
    "slug": "structure",
    "source": "original",
    "questionNo": 135,
    "year": 0,
    "subject": "建築結構",
    "chapter": "接合銷與雙剪",
    "question": "一直徑20 mm的實心圓銷連接對稱夾板與一片中板，中板承受80 kN。理想化為兩道相同的剪切面均分總力，每處均用圓銷完整斷面；忽略彎曲與承壓。單一剪切面的平均剪應力約為何？",
    "options": [
      "63.7 MPa",
      "254.6 MPa",
      "127.3 MPa",
      "40.0 MPa"
    ],
    "answer": 2,
    "solution": "先對中板及兩外側支承作平衡。對稱且題設均分，使每道剪面承受80/2＝40 kN。圓銷每一截面面積為π×20²/4，約314.16 mm²，故40,000÷314.16約127.3 N/mm²，即127.3 MPa。也可用總力除以兩截面總面積。",
    "explanation": "先對中板及兩外側支承作平衡。對稱且題設均分，使每道剪面承受80/2＝40 kN。圓銷每一截面面積為π×20²/4，約314.16 mm²，故40,000÷314.16約127.3 N/mm²，即127.3 MPa。也可用總力除以兩截面總面積。",
    "optionExplanations": [
      "取得40 kN後又把兩剪面面積相加，重複除二。",
      "把80 kN放在一道剪面，忽略對稱雙剪。",
      "正確：以每面的40 kN除以單一圓銷截面積。",
      "40是單面剪力的kN數值，還不是剪應力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC Research Library｜All-Bolted Connections and Shear Planes",
        "url": "https://www.aisc.org/globalassets/aisc/research-library/design-of-all-bolted-extended-double-angle-single-angle-and-tee-shear-connections.pdf#page=40"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-136",
    "slug": "structure",
    "source": "original",
    "questionNo": 136,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼接頭螺栓撬力",
    "question": "一受拉鋼構T形接頭的翼板相當柔，翼板外緣仍與支承板接觸。若翼板受拉彎曲，外緣因接觸形成撬力，螺栓拉力可能與忽略撬力的直接分配有何差異？",
    "options": [
      "外緣只提高螺栓剪力，螺栓軸向拉力必不受影響。",
      "外緣接觸分擔所有外拉力，所以螺栓軸向拉力必為零。",
      "翼板可以彎曲，因此所有外拉力都轉為翼板壓力，不必查螺栓。",
      "外緣的接觸反力可能增加螺栓軸向拉力，須檢查板件變形與撬力。"
    ],
    "answer": 3,
    "solution": "薄翼板彎曲時，螺栓線以外的接觸區可能形成額外反力。對翼板作平衡可見，螺栓須同時平衡外拉力及接觸作用，拉力可能比沒有撬力時更高。須依實際幾何、接觸及板件勁度判斷，並非所有接頭皆有相同增量。",
    "explanation": "薄翼板彎曲時，螺栓線以外的接觸區可能形成額外反力。對翼板作平衡可見，螺栓須同時平衡外拉力及接觸作用，拉力可能比沒有撬力時更高。須依實際幾何、接觸及板件勁度判斷，並非所有接頭皆有相同增量。",
    "optionExplanations": [
      "此處的撬力主要影響螺栓拉力，不能假定只影響剪力。",
      "接觸反力的方向與平衡條件不支持把螺栓拉力設為零。",
      "翼板彎曲反而可能增加螺栓需求，不能省略檢核。",
      "正確：外緣接觸與翼板彎曲可能放大螺栓軸向力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC Engineering Journal｜Prying Action, a General Treatment",
        "url": "https://ej.aisc.org/index.php/engj/article/download/442/441#page=1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-137",
    "slug": "structure",
    "source": "original",
    "questionNo": 137,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震剪力牆牆端構件",
    "question": "一座細長鋼筋混凝土剪力牆在牆腳附近由側力產生明顯彎曲。分析顯示反覆載重使牆端交替出現較大的壓縮應變。局部牆端配置有效圍束的主要理由為何？",
    "options": [
      "改善牆端核心混凝土在高壓應變下的能力，並抑制縱筋挫屈。",
      "主要作用是阻止任何一段牆腹分擔剪力。",
      "只要牆端有圍束，牆腳就不會發生任何轉角。",
      "主要用來把裂縫處的側力完全轉為樓板重力。"
    ],
    "answer": 0,
    "solution": "細長牆在面內彎曲時，端區遠離中性軸，受壓端容易達高應變，反向地震載重則使另一端受壓。妥善錨定的橫向圍束可改善受壓核心的變形能力，並為縱筋提供側向支承。牆腹仍需檢核剪力與分布筋。",
    "explanation": "細長牆在面內彎曲時，端區遠離中性軸，受壓端容易達高應變，反向地震載重則使另一端受壓。妥善錨定的橫向圍束可改善受壓核心的變形能力，並為縱筋提供側向支承。牆腹仍需檢核剪力與分布筋。",
    "optionExplanations": [
      "正確：重點是牆端受壓區的穩定及變形能力。",
      "牆腹仍是傳遞剪力的重要部分。",
      "圍束提高可承受的變形，不是把轉角鎖為零。",
      "端部圍束不會把水平與垂直荷載的傳力路徑互換。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST｜Compressive Behavior of Structural Wall Boundary Elements",
        "url": "https://www.nist.gov/publications/autoregularized-model-compressive-behavior-structural-wall-boundary-elements"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-138",
    "slug": "structure",
    "source": "original",
    "questionNo": 138,
    "year": 0,
    "subject": "建築結構",
    "chapter": "彈性支承與熱位移",
    "question": "一處長跨連通橋使用經設計的積層橡膠支承，允許上部結構在正常溫差下有小量縱向位移。沒有另設滑板，且支承與上下接觸面不滑動。何種變形機制可容許此縱移？",
    "options": [
      "鋼夾層逐片滑出而不再承受壓力。",
      "橡膠層在承壓的同時可產生水平剪切變形。",
      "只有把所有橡膠層壓縮成零厚度才可縱移。",
      "支承對縱移完全剛固，縱移只能靠橋梁產生永久拉裂。"
    ],
    "answer": 1,
    "solution": "積層支承的橡膠層可在傳遞豎向重力時產生剪切變形，使上下表面在無界面滑動時仍能相對移動。鋼夾層限制橡膠受壓時側向鼓出，有助提高承壓勁度；容許的水平變位仍須依設計的剪切能力檢核。",
    "explanation": "積層支承的橡膠層可在傳遞豎向重力時產生剪切變形，使上下表面在無界面滑動時仍能相對移動。鋼夾層限制橡膠受壓時側向鼓出，有助提高承壓勁度；容許的水平變位仍須依設計的剪切能力檢核。",
    "optionExplanations": [
      "正常運作不靠鋼夾層脫離來提供位移。",
      "正確：水平位移來自橡膠剪切，可同時傳遞豎向壓力。",
      "不須把橡膠層厚度壓到零才可產生剪切變形。",
      "題設支承非縱向完全剛固，也不應靠上部結構破壞取得位移。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Elastomeric Bearing Design and Movement",
        "url": "https://www.fhwa.dot.gov/Bridge/lrfd/pscus06.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-139",
    "slug": "structure",
    "source": "original",
    "questionNo": 139,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構接合的孔壁承壓",
    "question": "一個承壓型螺栓鋼板接頭已滑移至螺栓桿與孔壁接觸。荷載繼續增加時，孔沿荷載方向拉長，但螺栓桿本身沒有剪斷，板邊也未撕開。描述中最直接反映哪個局部現象？",
    "options": [
      "螺栓純拉頸縮。",
      "鋼板淨斷面已整體斷裂。",
      "孔壁受螺栓桿擠壓產生局部承壓變形。",
      "梁翼板側向扭轉挫屈。"
    ],
    "answer": 2,
    "solution": "承壓型接頭在孔壁和螺栓桿接觸後，以接觸壓力在板與螺栓間傳力。沿受力方向的孔形伸長直接反映局部承壓變形。孔壁承壓、板端剪出與螺栓剪斷是不同現象，設計仍須各按適用條件檢查。",
    "explanation": "承壓型接頭在孔壁和螺栓桿接觸後，以接觸壓力在板與螺栓間傳力。沿受力方向的孔形伸長直接反映局部承壓變形。孔壁承壓、板端剪出與螺栓剪斷是不同現象，設計仍須各按適用條件檢查。",
    "optionExplanations": [
      "題設變形在鋼板孔壁，並非螺栓在拉力下的截面頸縮。",
      "淨截面斷裂會有穿過淨斷面的裂縫，不能由局部孔伸長判定。",
      "正確：螺栓對孔壁的局部推擠造成承壓變形。",
      "接合孔變形不等於整支梁側移和扭轉。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜Fundamentals of Connection Design: Bolt Limit States",
        "url": "https://learning.aisc.org/local/catalog/view/product.php?productid=2007"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-140",
    "slug": "structure",
    "source": "original",
    "questionNo": 140,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼梁柱接合連續板",
    "question": "一鋼抗彎構架的梁翼板力直接傳進H型柱的柱翼板。分析顯示柱翼板在梁翼板標高的局部彎曲能力不足，但已確認面板區整體剪力容量足夠。哪種細部改善的力學對應最直接？",
    "options": [
      "只加厚遠離接頭處的梁腹板。",
      "只加厚柱面板區，而不查柱翼板與梁翼板力的局部傳遞。",
      "取消梁翼板接合，把原抗彎接頭改成僅靠未重新設計的梁腹板傳力。",
      "依接頭設計在梁翼板標高配置及連接必要的柱連續板，以分配集中翼板力並限制柱翼板局部變形。"
    ],
    "answer": 3,
    "solution": "梁端彎矩透過上下翼板拉壓力進入柱，柱翼板在集中荷載作用處可能局部彎曲。與梁翼板標高相應的柱連續板可配合適當銲接和尺寸分散力並加勁。這是柱翼板局部傳力問題，不宜和柱腹板面板區整體剪力容量混為一談。",
    "explanation": "梁端彎矩透過上下翼板拉壓力進入柱，柱翼板在集中荷載作用處可能局部彎曲。與梁翼板標高相應的柱連續板可配合適當銲接和尺寸分散力並加勁。這是柱翼板局部傳力問題，不宜和柱腹板面板區整體剪力容量混為一談。",
    "optionExplanations": [
      "遠處梁腹板加厚無法補足接頭處的柱翼板局部受力。",
      "不能拿面板區的措施取代柱翼板局部檢核。",
      "移除翼板傳力路徑會改變接頭機制，未解決原設計需求。",
      "正確：在集中力進入處設計加勁與適當連接，對應題示局部失效模式。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC 341-22｜Continuity Plates and Local Column Limit States",
        "url": "https://www.aisc.org/globalassets/aisc/publications/standards/a341-22w.pdf#page=332"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-085",
    "slug": "law",
    "source": "original",
    "questionNo": 85,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修與變更使用併辦",
    "question": "一棟原為非供公眾使用的既有建築欲改為供公眾使用。題設已確認必須辦理變更使用執照，且同一變更工程涉及室內裝修。只依室內裝修管理辦法第22條第2項，室內裝修部分如何送辦？",
    "options": [
      "併同變更使用執照辦理。",
      "應先將室內裝修完全獨立結案，才可提出變更使用。",
      "只需辦理變更使用，室內裝修圖說免納入任何程序。",
      "可待正式營業後，再選擇是否申請室內裝修。"
    ],
    "answer": 0,
    "solution": "第22條第2項處理使用變更與室內裝修重疊的情況。從非供公眾使用改為供公眾使用，若須辦理變更使用執照並涉及室內裝修，裝修部分應與變更使用程序併辦。併辦是整合程序，不是免審。",
    "explanation": "第22條第2項處理使用變更與室內裝修重疊的情況。從非供公眾使用改為供公眾使用，若須辦理變更使用執照並涉及室內裝修，裝修部分應與變更使用程序併辦。併辦是整合程序，不是免審。",
    "optionExplanations": [
      "正確：題設的使用變更及室內裝修同時發生，應併同處理。",
      "條文沒有要求先完成兩件獨立程序中的其中一件。",
      "併辦不能據以略過裝修圖說審查。",
      "條文未授權申請人先營業再決定是否送辦。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第22條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第22條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=22",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-086",
    "slug": "law",
    "source": "original",
    "questionNo": 86,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修申請與現況圖",
    "question": "主管建築機關已查明檔案確無某樓層的前次核准使用執照平面圖及室內裝修平面圖。申請方擬用現況圖替代前次圖件。只依第23條，何者最完整？",
    "options": [
      "現況圖由工班簽名即可，比例尺可用1:300。",
      "得以開業建築師簽證的現況圖替代；圖面至少1:200，並標示防火避難、消防安全設備、防火區劃及主要構造位置。",
      "附樓層照片即可免提出現況圖及前次圖件。",
      "改用現況圖後，可免送其他室內裝修圖說。"
    ],
    "answer": 1,
    "solution": "第23條區分原核准圖件與特殊情況下的替代件。主管機關查明檔案確無相關圖件時，才得用開業建築師簽證且符合規定的現況圖替代；比例不得小於1:200，並標示規定的安全與構造位置。只替代指定文件，不免除其他應備件。",
    "explanation": "第23條區分原核准圖件與特殊情況下的替代件。主管機關查明檔案確無相關圖件時，才得用開業建築師簽證且符合規定的現況圖替代；比例不得小於1:200，並標示規定的安全與構造位置。只替代指定文件，不免除其他應備件。",
    "optionExplanations": [
      "工班簽名不是開業建築師簽證，1:300也比最低要求小。",
      "正確：符合已查明、建築師簽證、比例尺及現況資訊的要求。",
      "照片不是簽證現況圖，不得自行替換。",
      "替代範圍只限相應原核准圖件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第23條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第23條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=23",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-087",
    "slug": "law",
    "source": "original",
    "questionNo": 87,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修送審圖比例",
    "question": "某案裝修平面圖經主管建築機關同意以1:200繪製，並已註明各部用途、尺寸及材料。設計方把裝修剖面圖也改成1:200，另交1:30裝修詳細圖。只檢查第24條的比例尺，何者正確？",
    "options": [
      "三張均合格：平面放寬會自動及於剖面。",
      "三張均不合格：平面和詳細圖一律至少1:100。",
      "平面及詳細圖合格，但剖面圖應不小於1:100。",
      "剖面與詳細圖合格，但即使機關同意，平面圖也絕不可用1:200。"
    ],
    "answer": 2,
    "solution": "第24條允許主管建築機關同意後，裝修平面圖改以1:200；但這項例外不及於裝修剖面圖，剖面至少為1:100。詳細圖最低為1:30，本案已達要求。相同物件以1:200繪製時，圖示長度只有1:100的一半，比例尺較小。",
    "explanation": "第24條允許主管建築機關同意後，裝修平面圖改以1:200；但這項例外不及於裝修剖面圖，剖面至少為1:100。詳細圖最低為1:30，本案已達要求。相同物件以1:200繪製時，圖示長度只有1:100的一半，比例尺較小。",
    "optionExplanations": [
      "平面圖的特別放寬不能推及剖面圖。",
      "題設平面有機關同意；詳細圖則依1:30門檻。",
      "正確：三種圖樣分別套用各自的比例尺要求。",
      "平面已得到同意，反而是1:200剖面不符。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第24條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第24條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=24",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-088",
    "slug": "law",
    "source": "original",
    "questionNo": 88,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修圖說補正程序",
    "question": "審查機構同一輪查出一件室內裝修申請同時有兩處不合規定，打算今天只通知其中一處，要求改正後才告知第二處。只依室內裝修管理辦法第27條，何者正確？",
    "options": [
      "應分兩次通知，因每一封通知依法只可列一項缺失。",
      "第一次查出圖說有缺失必須直接駁回，不得通知補正。",
      "應以電話口頭告知，不得附限期改正通知。",
      "應詳列已發現的不符事項，一次通知限期改正；逾期或復審仍不合規定，才得駁回。"
    ],
    "answer": 3,
    "solution": "第27條要求受理後在規定期間完成審核。若不合格，應將不合規定之處詳列並一次通知起造人、所有權人或使用人限期改正；逾期未改正或復審仍不合規定，才得駁回。題設同一輪已發現兩處，兩處都應列入，不必分批告知。",
    "explanation": "第27條要求受理後在規定期間完成審核。若不合格，應將不合規定之處詳列並一次通知起造人、所有權人或使用人限期改正；逾期未改正或復審仍不合規定，才得駁回。題設同一輪已發現兩處，兩處都應列入，不必分批告知。",
    "optionExplanations": [
      "條文要求列舉並一次通知，不是每封只能寫一項。",
      "初審不合格先通知限期改正，並非一律立即駁回。",
      "口頭逐項通知不能取代明列不符事項及改正期限。",
      "正確：正確區分初審通知與得駁回的後續條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第27條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第27條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=27",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-089",
    "slug": "law",
    "source": "original",
    "questionNo": 89,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修許可與展期",
    "question": "室內裝修已取得許可，但因材料延誤預計無法在原期限完工。本案以一般許可程序辦理，尚在依法可申請展期的期間。只依第29條，何者最適當？",
    "options": [
      "可依地方主管建築機關所定期限辦理展期，並在施工地點明顯處張貼許可。",
      "原期限屆滿由中央一律自動展延，申請人無須提出。",
      "施工及展期期限一律由工班與所有權人以契約另定。",
      "許可文件可只存放公司，直到竣工查驗才需要張貼。"
    ],
    "answer": 0,
    "solution": "第29條要求領到許可後張貼於施工地點明顯位置，按規定期限完工並申請竣工查驗。無法如期完工時得申請展期；施工及展期期限由直轄市、縣市主管建築機關訂定，不能假設全國一律自動延長。",
    "explanation": "第29條要求領到許可後張貼於施工地點明顯位置，按規定期限完工並申請竣工查驗。無法如期完工時得申請展期；施工及展期期限由直轄市、縣市主管建築機關訂定，不能假設全國一律自動延長。",
    "optionExplanations": [
      "正確：現場張貼與依地方期限申請展期是兩件事，都應依規定。",
      "得申請展期不等於逾期自動展延。",
      "業主與工班的契約工期不能改變主管機關的許可期限。",
      "許可應在施工地點明顯處張貼，不是只存檔或竣工才張貼。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第29條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第29條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=29",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-090",
    "slug": "law",
    "source": "original",
    "questionNo": 90,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修施工中變更",
    "question": "某案施工中因供料問題擬改用耐燃等級低於原核定的裝修材料。假設分間牆防火時效不降，防火避難設施及防火區劃均不變。只問第30條的辦理時點，可以用竣工後一次報驗的例外處理嗎？",
    "options": [
      "可以，只要防火避難設施和防火區劃都沒變。",
      "不行；材料耐燃等級降低已不符合例外，仍應申請辦理變更審核。",
      "可以；替代材料採購金額較低即可適用一次報驗。",
      "可以；原本有裝修許可，變更一律不用再送審。"
    ],
    "answer": 1,
    "solution": "第30條以依核定圖施工為原則，施工前或中變更原則上要申請審核。能在竣工一次報驗的例外，要求防火避難設施及區劃不變，也不能降低原使用材料耐燃等級或分間牆構造防火時效。題設已降低材料等級，不屬例外，也不能推定替代材料會獲准。",
    "explanation": "第30條以依核定圖施工為原則，施工前或中變更原則上要申請審核。能在竣工一次報驗的例外，要求防火避難設施及區劃不變，也不能降低原使用材料耐燃等級或分間牆構造防火時效。題設已降低材料等級，不屬例外，也不能推定替代材料會獲准。",
    "optionExplanations": [
      "設施及區劃不變，只符合部分要件。",
      "正確：材料耐燃等級降低就足以排除一次報驗例外。",
      "價格不在例外條件之列。",
      "原許可只對應核定圖說，不能概括免去後續變更程序。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第30條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第30條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=30",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-091",
    "slug": "law",
    "source": "original",
    "questionNo": 91,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "新建案裝修後得使用條件",
    "question": "某新建建物在領得使用執照前已申請室內裝修許可，裝修並未變更建造執照核定圖樣及說明書。之後先領到使用執照，但尚無室內裝修合格證明。只依第32條第2項，能否開始使用？",
    "options": [
      "可以，室內裝修施工許可直接兼具最終合格證明的效力。",
      "可以，只要使用執照比室內裝修許可晚領得。",
      "不可，須同時具有使用執照與室內裝修合格證明後才可使用。",
      "不可，但只要施工從業者先自行簽發室內裝修合格證明即可。"
    ],
    "answer": 2,
    "solution": "第32條第2項規範新建案在使用執照發給前先提室內裝修許可的情況。即使裝修不涉及原建照圖樣變更，仍須在開始使用前具備使用執照及室內裝修合格證明。施工前的裝修許可與完工後的合格證明是不同文件。",
    "explanation": "第32條第2項規範新建案在使用執照發給前先提室內裝修許可的情況。即使裝修不涉及原建照圖樣變更，仍須在開始使用前具備使用執照及室內裝修合格證明。施工前的裝修許可與完工後的合格證明是不同文件。",
    "optionExplanations": [
      "施工許可不等同於完工查驗後的合格證明。",
      "發放順序不取代兩份文件都須具備的要求。",
      "正確：只具備其中一項，不能依本條開始使用。",
      "施工從業者不得自行核發法定合格證明。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第32條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第32條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=32",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-092",
    "slug": "law",
    "source": "original",
    "questionNo": 92,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "室內裝修竣工查驗備件",
    "question": "某辦公室室內裝修已完工，申請人正整理第34條的一般竣工查驗申請附件，題設無另外指定文件。哪一組附件符合要求？",
    "options": [
      "原領裝修審核合格文件與施工日誌，不需申請書。",
      "申請書、前次使用執照平面圖與廠商施工報價單。",
      "申請書、原領裝修審核合格文件與開工前現況圖，無須竣工圖說。",
      "申請書、原領室內裝修審核合格文件、室內裝修竣工圖說。"
    ],
    "answer": 3,
    "solution": "第34條列出申請書、原領室內裝修審核合格文件、室內裝修竣工圖說及其他經內政部指定的文件。題設無其他指定附件，前三項就是完整組合。開工前現況圖可在特定程序使用，但不替代竣工查驗所需的竣工圖說。",
    "explanation": "第34條列出申請書、原領室內裝修審核合格文件、室內裝修竣工圖說及其他經內政部指定的文件。題設無其他指定附件，前三項就是完整組合。開工前現況圖可在特定程序使用，但不替代竣工查驗所需的竣工圖說。",
    "optionExplanations": [
      "缺申請書及竣工圖說，施工日誌不取代二者。",
      "缺原領審核合格文件及竣工圖說，報價也不是所列附件。",
      "現況圖與竣工圖說對應不同時點，不可代換。",
      "正確：三項皆屬無其他指定文件時列明的備件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫｜建築物室內裝修管理辦法第34條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築物室內裝修管理辦法第34條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070148&flno=34",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：建築物室內裝修管理辦法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070148"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-137",
    "slug": "environment",
    "source": "original",
    "questionNo": 137,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "自然通風與開口流量",
    "question": "小型外牆通風口兩側壓差為 9.6 Pa，開口近似單向流動。幾何淨開口面積 0.50 m²、流量係數 0.60，空氣密度 1.20 kg/m³；題設用孔口式 Q＝Cd A√(2ΔP/ρ)。流量約為何？",
    "options": [
      "1.20 m³/s",
      "2.00 m³/s",
      "4.80 m³/s",
      "0.30 m³/s"
    ],
    "answer": 0,
    "solution": "由壓差換算理想流速，√(2×9.6÷1.20)＝4.00 m/s。乘流量係數 0.60 後，開口平均流速約 2.40 m/s；再乘所給截面 0.50 m²，流量為 1.20 m³/s。此簡化估算依題設的壓差均一且單向流動。",
    "explanation": "由壓差換算理想流速，√(2×9.6÷1.20)＝4.00 m/s。乘流量係數 0.60 後，開口平均流速約 2.40 m/s；再乘所給截面 0.50 m²，流量為 1.20 m³/s。此簡化估算依題設的壓差均一且單向流動。",
    "optionExplanations": [
      "正確：壓差先轉速度，再乘係數和面積。",
      "只有理想流速乘面積，少計流量係數。",
      "將根號內的16直接當速度，少開平方。",
      "只把面積乘係數，缺少速度，量綱不是流量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EnergyPlus Engineering Reference：AirflowNetwork Model",
        "url": "https://bigladdersoftware.com/epx/docs/23-2/engineering-reference/airflownetwork-model.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-138",
    "slug": "environment",
    "source": "original",
    "questionNo": 138,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "衛生給水與混合熱平衡",
    "question": "某混合試驗，22°C 冷水每分鐘 6 kg，58°C 熱水每分鐘 4 kg。兩者比熱相同，達穩態且不與外界換熱、無相變。理想出口水溫為何？",
    "options": [
      "32.8°C",
      "36.4°C",
      "40.0°C",
      "43.6°C"
    ],
    "answer": 1,
    "solution": "熱水失熱等於冷水得熱，令出口溫度為 T，則 4(58−T)＝6(T−22)。即 10T＝4×58＋6×22＝364，故 T＝36.4°C。溫度比未加權的中點 40°C 更靠近冷水，因為冷水的質量流率較大。",
    "explanation": "熱水失熱等於冷水得熱，令出口溫度為 T，則 4(58−T)＝6(T−22)。即 10T＝4×58＋6×22＝364，故 T＝36.4°C。溫度比未加權的中點 40°C 更靠近冷水，因為冷水的質量流率較大。",
    "optionExplanations": [
      "對應熱水只佔約三成，不符合題設。",
      "正確：依相同的比熱，將兩個溫度按質量流率加權即可。",
      "兩個溫度的算術平均只適合等質量流率。",
      "將冷、熱的流率 6 與 4 對調，答案會偏暖。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "OpenStax University Physics：Specific Heat and Calorimetry",
        "url": "https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-139",
    "slug": "environment",
    "source": "original",
    "questionNo": 139,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明物理與漫反射",
    "question": "不透光且不自行發光的漫反射牆面，對入射光的反射率為 0.65，均勻照度為 400 lx。反射光在所有方向加總的出射度為何？",
    "options": [
      "140 lm/m²",
      "400 lm/m²",
      "260 lm/m²",
      "615 lm/m²"
    ],
    "answer": 2,
    "solution": "照度 400 lx 等於每平方公尺入射 400 lm。反射率是反射光通量與入射光通量的比例，因此每平方公尺反射的光通量是 400×0.65＝260 lm/m²。這是由單位面積射出的總光量，不是某一方向的亮度。",
    "explanation": "照度 400 lx 等於每平方公尺入射 400 lm。反射率是反射光通量與入射光通量的比例，因此每平方公尺反射的光通量是 400×0.65＝260 lm/m²。這是由單位面積射出的總光量，不是某一方向的亮度。",
    "optionExplanations": [
      "乘 0.35 得到未反射的部分。",
      "400 是入射量，未扣除吸收。",
      "正確：照度乘光反射率，得到每單位面積的反射光通量。",
      "反射率不是除數；不自行發光時反射不會超過入射。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Illuminating Engineering Society：Lambertian units of luminance",
        "url": "https://ies.org/definitions/lambertian-units-of-luminance/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-140",
    "slug": "environment",
    "source": "original",
    "questionNo": 140,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內空氣品質與戶外煙霧",
    "question": "社區活動中心有煙霧應變計畫。戶外突發高粒狀污染且室內無明顯源頭，空調可調外氣及循環過濾，但須維持計畫設定的安全最低外氣與適當壓力。何種策略較合適？",
    "options": [
      "立刻將戶外風門全開，盡可能通風。",
      "永久封住所有外氣風門且不監控。",
      "將室內調成大幅負壓，提高未經過濾的外氣滲入。",
      "按計畫調整外氣至允許的必要量，使用相容的有效過濾並監測，事件後恢復。"
    ],
    "answer": 3,
    "solution": "當主要粒狀污染源在戶外，依應變計畫管理外氣及滲漏途徑，並加強相容設備的粒狀物過濾。在保留必要通風、適當壓力及室內條件下調整，不宜一律全開或全關。室外空氣改善後再依計畫恢復正常運轉。",
    "explanation": "當主要粒狀污染源在戶外，依應變計畫管理外氣及滲漏途徑，並加強相容設備的粒狀物過濾。在保留必要通風、適當壓力及室內條件下調整，不宜一律全開或全關。室外空氣改善後再依計畫恢復正常運轉。",
    "optionExplanations": [
      "外氣全開可能提高室內粒狀污染物。",
      "永久封閉忽略必要通風及室內污染源。",
      "負壓可能使未過濾外氣滲入更多。",
      "正確：兼顧減少進入、濾除、最低通風及監測。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA：Wildland Fire Smoke, Questions for Community Leaders",
        "url": "https://www.epa.gov/wildfires/frequent-questions-about-wildland-fire-smoke-community-leaders"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-141",
    "slug": "environment",
    "source": "original",
    "questionNo": 141,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內照明與時間調變",
    "question": "LED 燈具滿亮時視覺正常，改用指定調光器到低亮度時，有人移動視線會覺得光輸出不穩；同點的平均照度與色溫仍合格。要檢查時間光調變，哪項最直接？",
    "options": [
      "以足夠取樣率記錄低亮的光輸出時間波形，與滿亮工況比較。",
      "只再量平均照度，增加小數位數。",
      "只比較燈具光通量與用電瓦數。",
      "只檢查色溫是否隨亮度改變，不記錄亮暗變化。"
    ],
    "answer": 0,
    "solution": "時間光調變是光輸出隨時間起伏。調光器與驅動器在不同調光點可提供不同的電流波形。因此平均照度合格不表示亮度穩定；記錄低亮度下的時間波形，才可分析起伏、頻率和形狀是否隨調光而改變。",
    "explanation": "時間光調變是光輸出隨時間起伏。調光器與驅動器在不同調光點可提供不同的電流波形。因此平均照度合格不表示亮度穩定；記錄低亮度下的時間波形，才可分析起伏、頻率和形狀是否隨調光而改變。",
    "optionExplanations": [
      "正確：直接記錄低亮工況的時間變量，且設滿亮作對照。",
      "平均值無法還原週期變化，小數位數也無法解決。",
      "光效衡量平均輸出及功率，不呈現時間波形。",
      "色溫反映外觀色調，並非亮暗變化的量測。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE：Flicker Basics，時間光調變",
        "url": "https://www.energy.gov/cmei/ssl/flicker-basics"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-142",
    "slug": "environment",
    "source": "original",
    "questionNo": 142,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "風管聲學與消音器",
    "question": "會議室的風管消音器只以對上游聲音的插入損失選型。題設已排除外牆旁路、機械振動與箱體漏氣，但高速送風時下游仍出現額外噪聲。應優先補查什麼資料？",
    "options": [
      "只有送風溫差，需要把它換算成聲學表現。",
      "設計風速下的消音器氣流自生噪音，並與衰減後的上游噪音一起評估。",
      "只比較零風量時各候選型號的插入損失。",
      "直接將插入損失讀值視為會議室接收音級。"
    ],
    "answer": 1,
    "solution": "插入損失描述傳入聲音因插入元件所受的衰減，不表示元件在有氣流時不生聲。氣流穿過消音器通道時可能形成自生噪音；選型應在設計流速比較各頻帶的衰減和氣流自生聲功率，再評估下游接收值。",
    "explanation": "插入損失描述傳入聲音因插入元件所受的衰減，不表示元件在有氣流時不生聲。氣流穿過消音器通道時可能形成自生噪音；選型應在設計流速比較各頻帶的衰減和氣流自生聲功率，再評估下游接收值。",
    "optionExplanations": [
      "送風溫差不直接反映氣流造成的分頻聲功率。",
      "正確：傳入聲衰減與氣流自生噪音都影響下游結果。",
      "零風量插入損失不能描述高速氣流造成的新聲源。",
      "衰減量不是接收端音級，仍需考慮原聲源及傳遞路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：Noise and Vibration Control，消音器自生噪音",
        "url": "https://handbook.ashrae.org/Handbooks/A23/SI/a23_ch49/a23_ch49_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-143",
    "slug": "environment",
    "source": "original",
    "questionNo": 143,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "生活給水與停滯支管",
    "question": "整修拆除茶水設備後，給水支管仍由活躍幹管分出數公尺，末端封帽且確定不再使用。幹管每日有正常用水。要直接減少這段支管的水滯留，哪個做法較合適？",
    "options": [
      "提高幹管供水壓力，使水穿過已封帽的管段。",
      "增加其他正常器具的用水，視為已替封帽管換水。",
      "由合格人員依核准做法在靠近幹管的分出點移除或斷開廢棄支管，避免長盲端。",
      "加厚封帽管的保溫，讓管內的水定時更換。"
    ],
    "answer": 2,
    "solution": "幹管雖有正常流量，封帽支管沒有出水端，因此水不會沿全長持續通過，可能有較長水齡。若確定支管已廢棄，按核准方式在靠近分出點移除長死管，可直接去除滯留空間；提高壓力或加保溫都不會新增換水路徑。",
    "explanation": "幹管雖有正常流量，封帽支管沒有出水端，因此水不會沿全長持續通過，可能有較長水齡。若確定支管已廢棄，按核准方式在靠近分出點移除長死管，可直接去除滯留空間；提高壓力或加保溫都不會新增換水路徑。",
    "optionExplanations": [
      "壓力升高不會增設出水端。",
      "幹管換水不等於封帽段已完整換水。",
      "正確：在分出點附近取消不用的長盲端。",
      "保溫改變熱傳，不會使封閉端產生貫穿流。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA WaterSense at Work §1.6：Water Quality",
        "url": "https://www.epa.gov/system/files/documents/2025-05/ws-commercial-watersense-at-work_section1.6_water_quality_considerations.pdf#page=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-144",
    "slug": "environment",
    "source": "original",
    "questionNo": 144,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調室內配風",
    "question": "會議室外氣總量與送風總量均達設計值，但示蹤觀察發現，清潔送風由天花風口射出後立即進入鄰近回風口，遠處使用區換氣不足。哪項改善最直接？",
    "options": [
      "只在機房重測總外氣量，維持既有風口配置。",
      "提高鄰近回風量，讓送風更快被同一回風口吸入。",
      "將設在使用區的感測點移到回風口旁，用其結果代替使用區。",
      "調整送回風口配置或射流方向，避免送風短路，再確認使用區成效。"
    ],
    "answer": 3,
    "solution": "有效換氣除了總風量，還取決於清潔空氣是否進入使用區。送風直接進回風屬於氣流短路；應修正風口相對位置或出風方向，再量測總風量並核對使用區的實際氣流。只依總風量儀表判斷會漏掉此類配風問題。",
    "explanation": "有效換氣除了總風量，還取決於清潔空氣是否進入使用區。送風直接進回風屬於氣流短路；應修正風口相對位置或出風方向，再量測總風量並核對使用區的實際氣流。只依總風量儀表判斷會漏掉此類配風問題。",
    "optionExplanations": [
      "總量已達標，不能排除場內分布失衡。",
      "讓回風更快攔截送風可能加劇短路。",
      "挪感測點只會改變量測位置，不能改善原使用區。",
      "正確：調整射流與回風的空間關係，再到使用區驗證。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：Room Air Distribution，避免氣流短路",
        "url": "https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch58/a23_ch58_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-125",
    "slug": "construction",
    "source": "original",
    "questionNo": 125,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "工程數量與土方運輸",
    "question": "基坑開挖量為 384 m³ 原狀土方。鬆方係數定義為鬆方體積÷原狀體積，本案為 1.20。每趟最多載 10 m³ 鬆方，末趟可未滿。假設全數外運且無重量等其他限制，最少幾趟？",
    "options": [
      "47 趟",
      "46 趟",
      "39 趟",
      "32 趟"
    ],
    "answer": 0,
    "solution": "開挖量按原狀土計，但運輸容量按鬆方計，須先換算 384×1.20＝460.8 m³。四十六趟最多運走 460 m³，剩下的 0.8 m³ 要再運一趟，所以至少 47 趟。裝載重量限制已在題設中排除。",
    "explanation": "開挖量按原狀土計，但運輸容量按鬆方計，須先換算 384×1.20＝460.8 m³。四十六趟最多運走 460 m³，剩下的 0.8 m³ 要再運一趟，所以至少 47 趟。裝載重量限制已在題設中排除。",
    "optionExplanations": [
      "正確：先統一為鬆方，再將趟數無條件進位。",
      "46 趟全滿也只運走 460 m³。",
      "用原狀方直接除以卡車鬆方容量，漏算體積增加。",
      "以 384÷1.20 把換算方向顛倒，鬆方應較大。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：Earthwork Design，原狀與鬆方",
        "url": "https://highways.fhwa.dot.gov/federal-lands/pddm/dpg/earthwork-design"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-126",
    "slug": "construction",
    "source": "original",
    "questionNo": 126,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "進度網圖與浮時",
    "question": "第 0 天起做甲，需 4 天，完成後才可做乙，需 3 天。另一平行工項丙從第 0 天起需 11 天。乙和丙都完成才能完工，接續零時距，無其他限制。以最早完工第 11 天為基準，甲的總浮時、自由浮時各為多少？",
    "options": [
      "總 0 天、自由 4 天",
      "總 4 天、自由 0 天",
      "總 4 天、自由 4 天",
      "總 7 天、自由 0 天"
    ],
    "answer": 1,
    "solution": "甲最早第 4 天完成，乙最早也在第 4 天開始。因此甲再晚完成就會影響乙的最早開工，自由浮時為 0。丙控制全案第 11 天完工；倒推乙最遲第 8 天開始，甲最遲第 8 天完成，總浮時為 8−4＝4 天。",
    "explanation": "甲最早第 4 天完成，乙最早也在第 4 天開始。因此甲再晚完成就會影響乙的最早開工，自由浮時為 0。丙控制全案第 11 天完工；倒推乙最遲第 8 天開始，甲最遲第 8 天完成，總浮時為 8−4＝4 天。",
    "optionExplanations": [
      "將後續工項最早開工與專案完工兩種基準對調。",
      "正確：甲會立即影響乙，但整個甲乙支線仍比控制線少四天。",
      "四天可在不延誤全案下使用，卻不能維持乙的最早開工。",
      "七天是甲乙合計施工時間，不是甲可延遲的餘裕。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 GAO：Schedule Assessment Guide，總浮時和自由浮時",
        "url": "https://www.gao.gov/assets/d1689G.pdf#page=110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-127",
    "slug": "construction",
    "source": "original",
    "questionNo": 127,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工成本與實獲值",
    "question": "同一進度截點，工程累計計畫值 PV 為 80 萬元、實獲值 EV 為 72 萬元、實際成本 AC 為 90 萬元。用 CPI＝EV/AC、SPI＝EV/PV 衡量，何者正確？",
    "options": [
      "CPI 1.25、SPI 1.11，成本與進度均優。",
      "CPI 0.90、SPI 0.80，已完成工作比預期價值高。",
      "CPI 0.80、SPI 0.90，成本效率偏低且進度落後。",
      "CPI 0.89、SPI 1.13，支出大於計畫表示進度超前。"
    ],
    "answer": 2,
    "solution": "CPI 比較已完成工作的預算價值與實際成本，72÷90＝0.80。SPI 比較已完成工作的預算價值與計畫應完成價值，72÷80＝0.90。兩者均低於 1，表示該截點已完成工作的成本偏高，完成的價值又較計畫少；SPI 不直接等於落後天數。",
    "explanation": "CPI 比較已完成工作的預算價值與實際成本，72÷90＝0.80。SPI 比較已完成工作的預算價值與計畫應完成價值，72÷80＝0.90。兩者均低於 1，表示該截點已完成工作的成本偏高，完成的價值又較計畫少；SPI 不直接等於落後天數。",
    "optionExplanations": [
      "顛倒分式才會得到大於 1 的數字。",
      "交換了成本與進度的分母，且 EV 明顯低於 PV。",
      "正確：用同一實獲值分別比較實際成本與計畫值，判斷相符。",
      "拿 PV 與 AC 互相比較，忽略實際完成價值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 GAO：Cost Estimating and Assessment Guide，EVM",
        "url": "https://www.gao.gov/assets/gao-20-195g.pdf#page=269"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-128",
    "slug": "construction",
    "source": "original",
    "questionNo": 128,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "新拌混凝土與均質性",
    "question": "自充填混凝土自由坍流達目標，J 環試作也未見阻塞，但試作柱在靜置後，底部粗粒料比例比上部高。要直接量測配比的靜態粒料分離傾向，何者適合？",
    "options": [
      "只重做自由坍流，讀最終擴展直徑。",
      "只重做 J 環，以通過障礙能力代替析離程度。",
      "只測坍流達指定擴展直徑的時間。",
      "依核准柱狀析離試驗取上下分段，量測粗粒料分布差異。"
    ],
    "answer": 3,
    "solution": "自由坍流主要反映充填流動性，J 環著重通過障礙的能力，都不能替代靜置均質性的量測。柱狀靜態析離試驗按程序靜置並分段，藉上、下部分粗粒料含量的差異直接量化沿高度的分離傾向。",
    "explanation": "自由坍流主要反映充填流動性，J 環著重通過障礙的能力，都不能替代靜置均質性的量測。柱狀靜態析離試驗按程序靜置並分段，藉上、下部分粗粒料含量的差異直接量化沿高度的分離傾向。",
    "optionExplanations": [
      "最終擴展直徑不告知粗粒料是否向底部集中。",
      "通過性與靜置前後的粒料分布不同。",
      "擴展速度反映流動特性，但沒量到上下粗粒料含量。",
      "正確：所量物理量是靜置後兩段中粗粒料的相對分布。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASTM C1610/C1610M-24：自充填混凝土柱狀析離試驗",
        "url": "https://store.astm.org/c1610_c1610m-24.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-129",
    "slug": "construction",
    "source": "original",
    "questionNo": 129,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "工地排水與泥砂控制",
    "question": "公園整地的下游排水溝集中接收多條坡面逕流。承包商擬把原核准只用於攔截薄層漫流的地表攔泥布跨設集流溝，當作唯一截砂設施。何者合理？",
    "options": [
      "不要把漫流型攔泥布直接跨設集中流道，改按核准設計採合適的沉砂及排水措施。",
      "集中流量越大，薄層漫流型攔泥布就越有效。",
      "把攔泥布移到更陡的坡面，就可讓集流變成漫流。",
      "攔泥布接上集流溝後，便可免除水理與維護查核。"
    ],
    "answer": 0,
    "solution": "漫流型攔泥布可減慢低能量漫流，使部分粒料沉降；集流溝的流量與速度集中，直接跨設有積水、越流或沖毀風險。宜按設計流況選擇合適的沉砂和排水構造，並考慮巡檢、清淤與安全溢流。",
    "explanation": "漫流型攔泥布可減慢低能量漫流，使部分粒料沉降；集流溝的流量與速度集中，直接跨設有積水、越流或沖毀風險。宜按設計流況選擇合適的沉砂和排水構造，並考慮巡檢、清淤與安全溢流。",
    "optionExplanations": [
      "正確：先依集中流條件判斷措施的適用性。",
      "大流量可能超出設施工作條件，並非必然提高效果。",
      "更陡的坡度不會自動把集流分散成片流。",
      "仍須核對容量、溢流及維護條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA：Construction Effluent Guidance，silt fence",
        "url": "https://www.epa.gov/sites/production/files/2015-06/documents/construction_development_dd_2009_chapters_1-11.pdf#page=133"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-130",
    "slug": "construction",
    "source": "original",
    "questionNo": 130,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構銲道與磁粒檢測",
    "question": "可接近的鐵磁性鋼構銲道須查驗焊趾附近細小表面裂紋，題設確認適用合格的磁粒檢測程序。該方法顯示裂紋的物理原因為何？",
    "options": [
      "裂縫使隨聲波傳遞的磁粒升溫熔化。",
      "磁化後裂紋處可能產生漏磁場，使磁粒聚集形成可見指示。",
      "磁粒先滲入裂縫，再以顯像劑吸出液體。",
      "磁化後量構件整體硬度即可得裂紋長度、深度。"
    ],
    "answer": 1,
    "solution": "鐵磁性構件施加磁場時，磁力線遇到方向合適的不連續處，局部磁通可能逸出表面形成漏磁場。磁粒在該處聚集後形成指示，供合格人員依程序判讀。不是用聲波在內部反射，也不是靠滲透液進出裂縫。",
    "explanation": "鐵磁性構件施加磁場時，磁力線遇到方向合適的不連續處，局部磁通可能逸出表面形成漏磁場。磁粒在該處聚集後形成指示，供合格人員依程序判讀。不是用聲波在內部反射，也不是靠滲透液進出裂縫。",
    "optionExplanations": [
      "磁粒法不用聲波或粒子熔化產生指示。",
      "正確：漏磁場可吸引磁粒聚集並標示不連續處。",
      "較像液體滲透檢測，不是磁粒原理。",
      "磁粒指示不等同於硬度測定，也不直接給精確深度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：Magnetic Particle Testing",
        "url": "https://infotechnology.fhwa.dot.gov/magnetic-particle-testing-mt/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-131",
    "slug": "construction",
    "source": "original",
    "questionNo": 131,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "機電介面與防火風門查驗",
    "question": "防火風門依核准圖安裝在公共走廊的封閉吊頂內，現有人孔仍無法接觸測試及復歸機構，天花將封板。就日後測試維護而言，哪項處置合適？",
    "options": [
      "先封板，故障時再任意切開。",
      "把風門的檢查標籤貼到人孔，不能接觸機構也不調整。",
      "按核准細部及產品要求提供合適檢修路徑，封板前確認能執行所需操作。",
      "用一般風量顯示器取代實體檢修入口。"
    ],
    "answer": 2,
    "solution": "防火風門日後仍須能實地檢查、測試及維護復歸。檢修開口要能實際接近元件，並符合所在組件的防火構造與核准細部。標籤和遠端讀值能提供部分資訊，不能代替原本必須從現場進行的操作。",
    "explanation": "防火風門日後仍須能實地檢查、測試及維護復歸。檢修開口要能實際接近元件，並符合所在組件的防火構造與核准細部。標籤和遠端讀值能提供部分資訊，不能代替原本必須從現場進行的操作。",
    "optionExplanations": [
      "事後任意切割可能影響防火構造，且不能證明可達性。",
      "標籤不能替代檢修機構所需的操作空間與路徑。",
      "正確：先完成合適的檢修介面再封板。",
      "風量讀值不能代替必要的功能檢查與維護。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UL Solutions：Dampers Marking and Application Guide，檢修通達",
        "url": "https://www.ul.com/thecodeauthority/knowledge/duct-fire-dampers-guide"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-132",
    "slug": "construction",
    "source": "original",
    "questionNo": 132,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "地坪基層與養護劑相容性",
    "question": "混凝土地坪以成膜型養護劑養護，之後要貼設靠界面黏結的彈性地材。地坪含濕已合格，但養護劑沒有與膠黏劑相容的證明。哪項處置適合？",
    "options": [
      "含濕合格即可認定養護膜對黏結無影響。",
      "多塗一層黏著劑就能取代核准表面處理。",
      "任用會留不明殘渣的溶劑擦拭後立即鋪設。",
      "依地材系統程序確認相容性；不相容則按適用工法處理，再驗證黏結條件。"
    ],
    "answer": 3,
    "solution": "含濕測試回答的是基層的水分狀況，不能證明膠黏材能黏住殘存的養護膜。養護膜可能形成不同於裸混凝土的接觸界面，因此須依指定系統取得相容依據；不適用時做合適的表面處理，必要時查驗現場黏結效果。",
    "explanation": "含濕測試回答的是基層的水分狀況，不能證明膠黏材能黏住殘存的養護膜。養護膜可能形成不同於裸混凝土的接觸界面，因此須依指定系統取得相容依據；不適用時做合適的表面處理，必要時查驗現場黏結效果。",
    "optionExplanations": [
      "水分合格與材料界面相容是不同條件。",
      "增厚膠層不能證明弱表面已清除或黏結足夠。",
      "未知溶劑或殘渣可能改變基面。",
      "正確：分開查驗基層狀態與黏結相容性。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 UFGS 09 62 38：Resilient Flooring，介面相容與黏結試驗",
        "url": "https://stg.wbdg.org/FFC/DOD/UFGS/UFGS%2009%2062%2038.pdf#page=21"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-141",
    "slug": "structure",
    "source": "original",
    "questionNo": 141,
    "year": 0,
    "subject": "建築結構",
    "chapter": "薄壁閉合截面扭轉",
    "question": "理想單室薄壁箱形梁承受純扭矩 19.2 kN·m，壁厚中線包圍面積 0.24 m²，壁厚均勻 4 mm。用 Bredt 薄壁閉合截面模型，不計局部應力集中。平均壁內剪應力大小為何？",
    "options": [
      "10 MPa",
      "5 MPa",
      "20 MPa",
      "40 MPa"
    ],
    "answer": 0,
    "solution": "薄壁單室閉合截面的總扭矩 T＝2Aₘq，剪流 q＝19.2÷(2×0.24)＝40 kN/m。剪應力為剪流除以壁厚，40 kN/m÷0.004 m＝10,000 kN/m²＝10 MPa。Aₘ 是壁厚中線包圍的面積，不是截面鋼材面積。",
    "explanation": "薄壁單室閉合截面的總扭矩 T＝2Aₘq，剪流 q＝19.2÷(2×0.24)＝40 kN/m。剪應力為剪流除以壁厚，40 kN/m÷0.004 m＝10,000 kN/m²＝10 MPa。Aₘ 是壁厚中線包圍的面積，不是截面鋼材面積。",
    "optionExplanations": [
      "正確：先從扭矩求剪流，再除以壁厚換算剪應力。",
      "相當於多除了一次 2。",
      "漏掉 T＝2Aₘq 的 2，剪流與剪應力都會加倍。",
      "40 是剪流的數值，單位 kN/m，並不是 MPa。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW：Structural Mechanics，薄壁閉合截面與 Bredt 公式",
        "url": "https://ocw.mit.edu/courses/16-20-structural-mechanics-fall-2002/a58ea050460c29f7389ff55e084521ed_ho3.pdf#page=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-142",
    "slug": "structure",
    "source": "original",
    "questionNo": 142,
    "year": 0,
    "subject": "建築結構",
    "chapter": "靜不定梁與變形相容",
    "question": "跨度 4 m 的等 EI 梁，左端固定，右端為可自由轉動且無沉陷的滾支。全跨受 10 kN/m 均布重力載重。採線彈性小撓度梁理論，右支的垂直反力為何？",
    "options": [
      "10 kN 向上",
      "15 kN 向上",
      "20 kN 向上",
      "25 kN 向上"
    ],
    "answer": 1,
    "solution": "解除右滾支，原系統成為懸臂。均載使自由端下撓 wL⁴/(8EI)，加回未知向上反力 R 使端點上撓 RL³/(3EI)。兩項大小相等，原支承點才沒有淨位移。因此 R＝3wL/8＝3×10×4/8＝15 kN。",
    "explanation": "解除右滾支，原系統成為懸臂。均載使自由端下撓 wL⁴/(8EI)，加回未知向上反力 R 使端點上撓 RL³/(3EI)。兩項大小相等，原支承點才沒有淨位移。因此 R＝3wL/8＝3×10×4/8＝15 kN。",
    "optionExplanations": [
      "總荷載四分之一不滿足端點位移相容。",
      "正確：先做力法釋放，再令支承點淨位移為零。",
      "把此梁當成兩端簡支，忽略左端限制轉角。",
      "25 kN 是左端的垂直反力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW：Solid Mechanics，梁的變形相容與支承反力",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/resources/class04_22/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-143",
    "slug": "structure",
    "source": "original",
    "questionNo": 143,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構偏心螺栓群",
    "question": "理想平面鋼板上有兩顆相同螺栓，螺栓中心垂直排列，相距 200 mm。30 kN 向下力的作用線在螺栓群中心右方 200 mm。以彈性螺栓群法，忽略板外變形，單顆螺栓的剪力合成值約為何？",
    "options": [
      "15.0 kN",
      "30.0 kN",
      "33.5 kN",
      "45.0 kN"
    ],
    "answer": 2,
    "solution": "直接剪力大小各為 30÷2＝15 kN，方向垂直。偏心矩為 30×0.20＝6 kN·m；兩栓因轉矩產生的水平剪力大小相同、方向相反，形成力偶，每顆大小為 6÷0.20＝30 kN。兩分量垂直，合成值 √(15²＋30²)≈33.5 kN。",
    "explanation": "直接剪力大小各為 30÷2＝15 kN，方向垂直。偏心矩為 30×0.20＝6 kN·m；兩栓因轉矩產生的水平剪力大小相同、方向相反，形成力偶，每顆大小為 6÷0.20＝30 kN。兩分量垂直，合成值 √(15²＋30²)≈33.5 kN。",
    "optionExplanations": [
      "只算平均直接剪力，未考慮偏心矩。",
      "只計抗偏心矩的水平分量，漏了直接剪力。",
      "正確：將接頭所受作用分解，再作正交向量合成。",
      "將彼此垂直的 15、30 當作同向相加，會高估合成。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC Engineering Journal：偏心螺栓群彈性分析",
        "url": "https://ej.aisc.org/index.php/engj/article/download/493/492#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-144",
    "slug": "structure",
    "source": "original",
    "questionNo": 144,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震斜撐與節點板",
    "question": "特殊同心斜撐框架的斜撐受壓時預期發生面外挫屈，節點板詳圖保留端部轉動區。施工協調擬在此處加焊一塊厚板，限制面外轉動，尚未重新評估。何者合理？",
    "options": [
      "厚板用鋼量較高，故所有耐震性能必然提高。",
      "斜撐斷面不變，接頭轉動條件不會影響挫屈行為。",
      "轉動區只為施工淨空，銲接完成後便應封死。",
      "保留核准的轉動能力，或先重新評估接頭行為再決定能否變更。"
    ],
    "answer": 3,
    "solution": "這類節點詳圖在特定斜撐挫屈模式下，需要局部隨斜撐端部轉動。另行加勁可能改變剛度、轉動位置與受力，讓預期的變形機制不再成立。不能只按用鋼多少決定是否變更，須按結構設計確認替代細節。",
    "explanation": "這類節點詳圖在特定斜撐挫屈模式下，需要局部隨斜撐端部轉動。另行加勁可能改變剛度、轉動位置與受力，讓預期的變形機制不再成立。不能只按用鋼多少決定是否變更，須按結構設計確認替代細節。",
    "optionExplanations": [
      "局部加勁可能犧牲轉動能力，與整體耐震性能不是單調關係。",
      "構件斷面相同，邊界條件仍會改變挫屈與接頭反應。",
      "題設預留區是為了受力下的轉動，不只施工淨空。",
      "正確：保持原設計變形機制，或驗證替代細節能滿足要求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST GCR 13-917-24：特殊同心斜撐與節點板轉動",
        "url": "https://nehrp.nist.gov/pdf/nistgcr13-917-24.pdf#page=21"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-145",
    "slug": "structure",
    "source": "original",
    "questionNo": 145,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼柱腳剪力傳遞",
    "question": "鋼柱腳在某地震組合下向下正向力很小，設計不計底板摩擦或錨桿提供的水平抗力，而在底板下設埋入基礎的剪力鍵。它的主要機制為何？",
    "options": [
      "以剪力鍵與周圍灌漿或混凝土承壓，把水平力傳到基礎。",
      "只增加接觸面的摩擦係數，不需與基礎承壓。",
      "設於底板下主要抵抗所有上拔，不需另驗傳剪。",
      "只定位外觀，不需檢核接合或周圍混凝土。"
    ],
    "answer": 0,
    "solution": "題設不計摩擦及錨桿的水平抗力，水平力由底板接合傳入埋置鋼件，再藉有效承壓面傳入灌漿或基礎混凝土。這條力路仍需檢查鋼件、接合、承壓區和周圍混凝土可能的失效。",
    "explanation": "題設不計摩擦及錨桿的水平抗力，水平力由底板接合傳入埋置鋼件，再藉有效承壓面傳入灌漿或基礎混凝土。這條力路仍需檢查鋼件、接合、承壓區和周圍混凝土可能的失效。",
    "optionExplanations": [
      "正確：剪力鍵與周圍的有效承壓面形成題設要求的水平傳力路徑。",
      "題設不採摩擦；剪力鍵的作用不是提高摩擦係數。",
      "抗拔和傳剪是不同要求，不可把所有上拔交給剪力鍵。",
      "傳力元件的接合與混凝土性能須查核，不只是裝飾或定位。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC Engineering FAQs：柱腳底板、錨桿與埋件",
        "url": "https://www.aisc.org/aisc/solutions-center/engineering-faqs/7-anchor-rods-base-plates-and-embedded-plates/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-146",
    "slug": "structure",
    "source": "original",
    "questionNo": 146,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓梯與樓層位移相容",
    "question": "鋼樓梯跨兩個樓層。設計上不參與主構架抗側，仍須傳遞樓梯重力，且地震時有顯著層間位移。就連接概念，何者合適？",
    "options": [
      "樓梯兩端一律改無滑移剛接，可保證不介入抗側受力。",
      "核准細部保留垂直支承與所需相對位移，並檢查脫座或碰撞。",
      "完全取消兩端支承，靠自重維持穩定。",
      "只驗算踏階靜態撓度，不需考慮相對位移。"
    ],
    "answer": 1,
    "solution": "樓梯需維持日常的重力傳力路徑，也會面臨上下樓板不同的地震位移。若結構分析不把樓梯當成抗側構件，連接應能容許需考慮的相對變位；移動後仍須確認適當的支承長度及碰撞空間。",
    "explanation": "樓梯需維持日常的重力傳力路徑，也會面臨上下樓板不同的地震位移。若結構分析不把樓梯當成抗側構件，連接應能容許需考慮的相對變位；移動後仍須確認適當的支承長度及碰撞空間。",
    "optionExplanations": [
      "兩端剛接可能使樓梯意外成為斜撐。",
      "正確：同時處理重力傳遞、相對位移和脫座風險。",
      "無支承不能建立可靠的重力傳力路徑。",
      "踏階服務性與上下樓層位移相容，是不同查核。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NEHRP / NIST：樓梯耐震與層間位移",
        "url": "https://nehrpsearch.nist.gov/static/files/NSF/PB85197341.pdf#page=168"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-147",
    "slug": "structure",
    "source": "original",
    "questionNo": 147,
    "year": 0,
    "subject": "建築結構",
    "chapter": "預力構件與荷載平衡",
    "question": "簡支預力梁採曲線鋼腱，跨中低於兩端。跨內近似拋物線，預力水平分量近似常值。只問跨內鋼腱施給混凝土的等效橫向荷載方向，何者合理？",
    "options": [
      "鋼腱在跨中較低，因此等效荷載向下。",
      "無論鋼腱直曲都只有軸向力，橫向荷載為零。",
      "跨內等效荷載朝上，可部分平衡重力效應。",
      "此曲線只造成繞梁長軸的扭矩。"
    ],
    "answer": 2,
    "solution": "曲線鋼腱受拉會趨向拉直。取鋼腱跨內一小段，兩端張力的垂直合力朝上；混凝土對它提供向下的約束，因此鋼腱反作用於梁的是向上的等效分布力。題目只問跨內，端部錨碇處作用另計。",
    "explanation": "曲線鋼腱受拉會趨向拉直。取鋼腱跨內一小段，兩端張力的垂直合力朝上；混凝土對它提供向下的約束，因此鋼腱反作用於梁的是向上的等效分布力。題目只問跨內，端部錨碇處作用另計。",
    "optionExplanations": [
      "不是看偏心位置單獨決定方向，而要依曲率及鋼腱張力平衡。",
      "曲線鋼腱沿線的切向張力方向改變，會有橫向交互作用。",
      "正確：跨內朝上的等效荷載可抵銷部分向下重力。",
      "題示平面曲率對應垂直作用，不是純軸扭轉。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI Structural Journal：預力鋼腱與荷載平衡",
        "url": "https://www.concrete.org/publications/internationalconcreteabstractsportal.aspx?id=51664085&m=details"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-148",
    "slug": "structure",
    "source": "original",
    "questionNo": 148,
    "year": 0,
    "subject": "建築結構",
    "chapter": "砌體牆錨定與面外荷載",
    "question": "非承重砌體外牆上下連接鋼構框架，擬以錨件把垂直牆面的風壓傳給框架。框架沿牆面方向也可能變位，何者符合設計目的？",
    "options": [
      "完全取消牆頂錨定，因為牆不承樓板重力。",
      "沿牆面塞緊不留位移，再視面外風力為零。",
      "只用牆面油漆把牆與柱黏住，可免設錨件。",
      "連接應能傳遞面外風力，又能容許設計要求的面內相對移動。"
    ],
    "answer": 3,
    "solution": "非承重只是沒有承擔樓板等上部重力的任務，不代表沒有自重或不承受面外風力。題示錨定既要將面外荷載傳至框架，也要容許所需的面內動作，避免未經評估的面內拘束；兩個方向不宜用一方的性能替代另一方。",
    "explanation": "非承重只是沒有承擔樓板等上部重力的任務，不代表沒有自重或不承受面外風力。題示錨定既要將面外荷載傳至框架，也要容許所需的面內動作，避免未經評估的面內拘束；兩個方向不宜用一方的性能替代另一方。",
    "optionExplanations": [
      "取消牆頂錨定可能失去面外支承，不能僅從非承重推論。",
      "面內塞緊可能造成不必要的拘束，不能消除面外風力。",
      "塗層不是經設計的面外傳力接合。",
      "正確：兩個方向的要求分別處理傳力與變位。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "CMHA：砌體帷幕牆及板牆錨定細節",
        "url": "https://www.cmha.org/resource/tek-05-06a/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-093",
    "slug": "law",
    "source": "original",
    "questionNo": 93,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購招標方式",
    "question": "某公共工程先公告徵求廠商接受資格審查，資格審查完成後才邀合格廠商投標，其他廠商不能直接投標。依《政府採購法》第18條，屬哪一種方式？",
    "options": [
      "選擇性招標",
      "公開招標",
      "限制性招標",
      "複數決標"
    ],
    "answer": 0,
    "solution": "選擇性招標分兩階段，先公告並審查資格，再邀合格者投標。公開招標是以公告邀請不特定廠商投標；限制性招標的法定定義則以不經公告程序的邀請比價或議價為核心。題設符合先審資格再邀標。",
    "explanation": "選擇性招標分兩階段，先公告並審查資格，再邀合格者投標。公開招標是以公告邀請不特定廠商投標；限制性招標的法定定義則以不經公告程序的邀請比價或議價為核心。題設符合先審資格再邀標。",
    "optionExplanations": [
      "正確：公告資格審查，再邀合格廠商投標，符合第18條第3項。",
      "有公告不必然是公開招標；須看公告是徵求直接投標或先辦資格審查。",
      "不能只看到末段的邀請就判為限制性招標，題示已有公開徵求資格的程序。",
      "複數決標不是第18條所列的招標方式。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第18條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第18條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=18",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-094",
    "slug": "law",
    "source": "original",
    "questionNo": 94,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購限制性招標",
    "question": "機關辦理公告金額以上的既有中央監控系統後續維修。技術查證確認因相容或互通性，必須由原供應商提供。只依《政府採購法》第22條第1項第4款，有何法律效果？",
    "options": [
      "仍必須採公開招標，沒有後續維修例外。",
      "具備得採限制性招標的條件。",
      "只要原供應商曾得標，任何後續工程均可直接交給它。",
      "除非另有不可預見的緊急事故，否則不能適用第4款。"
    ],
    "answer": 1,
    "solution": "第22條第1項第4款針對既有採購的後續維修等事項，因相容或互通性確須向原供應商採購時，允許採限制性招標。重點是具體技術需求與原商的必要性，而不只是曾經合作；「得」也不等於可跳過其餘採購程序。",
    "explanation": "第22條第1項第4款針對既有採購的後續維修等事項，因相容或互通性確須向原供應商採購時，允許採限制性招標。重點是具體技術需求與原商的必要性，而不只是曾經合作；「得」也不等於可跳過其餘採購程序。",
    "optionExplanations": [
      "本款正是對特定相容性需求的例外。",
      "正確：題設符合既有採購的後續維修與原商必要性。",
      "曾得標不證明每件新案都有相容性需求或限於原商。",
      "不可預見的緊急事故是另一款規定，不是本款附加要件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第22條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第22條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=22",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-095",
    "slug": "law",
    "source": "original",
    "questionNo": 95,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購技術規格與同等品",
    "question": "市府公告金額以上的室內裝修工程，地材可用明確性能、安全及尺寸要求描述。設計人因偏好甲牌，想於招標文件指定甲牌，另註「或同等品」。依《政府採購法》第26條第3項，何者合理？",
    "options": [
      "加註「或同等品」就一定可以指定品牌。",
      "規定只禁止同時指定兩個牌子。",
      "應用能精確描述的需求訂規格，不能只靠加註字樣援用例外。",
      "只要品牌價格合理，就能限定品牌。"
    ],
    "answer": 2,
    "solution": "第26條第3項限制提及特定商標等。例外須同時有無法精確描述招標要求，且在文件註明「或同等品」等條件。題設已能用性能、安全與尺寸描述，不符合前項條件，不能只加文字便指定偏好的商標。",
    "explanation": "第26條第3項限制提及特定商標等。例外須同時有無法精確描述招標要求，且在文件註明「或同等品」等條件。題設已能用性能、安全與尺寸描述，不符合前項條件，不能只加文字便指定偏好的商標。",
    "optionExplanations": [
      "沒有「無法精確描述」這一前提。",
      "不以指定品牌數區分。",
      "正確：可精確描述，即不能只靠註記使用例外。",
      "價格不是判斷技術規格是否符合例外的條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第26條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第26條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=26",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-096",
    "slug": "law",
    "source": "original",
    "questionNo": 96,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購押標金與保證金",
    "question": "市府委託建物現況調查與規劃，題設依法屬勞務採購。依《政府採購法》第30條第1項第1款，押標金與保證金的原則為何？",
    "options": [
      "不分採購類型，投標廠商一律須繳履約保證金。",
      "勞務以兩項都收為原則。",
      "勞務只免收押標金，保證金一律收取。",
      "勞務以免收兩項為原則，不等於所有情形都禁止收取。"
    ],
    "answer": 3,
    "solution": "第30條第1項先規範機關對投標與履約的擔保，第1款另訂勞務採購原則上不收押標金及保證金。兩項都在原則範圍內；「原則」不是所有案件一律禁止，個案還須核對招標文件和適用規定。",
    "explanation": "第30條第1項先規範機關對投標與履約的擔保，第1款另訂勞務採購原則上不收押標金及保證金。兩項都在原則範圍內；「原則」不是所有案件一律禁止，個案還須核對招標文件和適用規定。",
    "optionExplanations": [
      "將投標階段與得標後的擔保混淆，且忽略勞務採購原則。",
      "把勞務採購法定原則說反。",
      "條文明列押標金、保證金均以免收為原則。",
      "正確：完整指出原則涵蓋兩項，未過度延伸成絕對規定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第30條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第30條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=30",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-097",
    "slug": "law",
    "source": "original",
    "questionNo": 97,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購開標門檻",
    "question": "公共工程第一次公開招標因未滿三家投標而流標，機關要依法辦理第二次招標，且無其他不得開標的情形。依《政府採購法》第48條第2項，何者正確？",
    "options": [
      "第二次等標期間得縮短，也得不受原三家廠商限制。",
      "第二次一定要與第一次等標期間相同，也仍一定要三家。",
      "須直接在原兩家廠商內決標，不用重新招標。",
      "第二次若取消家數門檻，就可以免審投標資格。"
    ],
    "answer": 0,
    "solution": "第48條第2項針對第一次因未滿三家而流標，允許第二次招標縮短等標期間，也可不受前項三家廠商限制。這兩項是可以調整，不是必須縮短，也不會免除對資格、規格等合規性的審查。",
    "explanation": "第48條第2項針對第一次因未滿三家而流標，允許第二次招標縮短等標期間，也可不受前項三家廠商限制。這兩項是可以調整，不是必須縮短，也不會免除對資格、規格等合規性的審查。",
    "optionExplanations": [
      "正確：分別指出兩項法條允許的調整。",
      "未採用第二次依法可調整的例外。",
      "題設仍辦理第二次招標，非逕決標。",
      "投標家數與個別廠商的投標合規是不同問題。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第48條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第48條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=48",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-098",
    "slug": "law",
    "source": "original",
    "questionNo": 98,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購投標文件不實",
    "question": "公共工程已開標、尚未決標。機關查證某投標廠商使用不實文件，且事實已確認。依《政府採購法》第50條第1項，該廠商如何處理？",
    "options": [
      "若報價最低，可先決標再補文件。",
      "不得決標予該廠商。",
      "既已開標，不必處理。",
      "應立刻讓整案廢標，不得分別處理該標。"
    ],
    "answer": 1,
    "solution": "以不實文件投標是第50條第1項第4款的排除事由。開標前發現時，該標不予開標；本案開標後、決標前發現，不得決標給該廠商。個別投標的排除，與全案是否能依法繼續，是不同問題。",
    "explanation": "以不實文件投標是第50條第1項第4款的排除事由。開標前發現時，該標不予開標；本案開標後、決標前發現，不得決標給該廠商。個別投標的排除，與全案是否能依法繼續，是不同問題。",
    "optionExplanations": [
      "最低價不能抵銷不實文件。",
      "正確：題設在開標後發現，適用不得決標予該廠商。",
      "法律也規定開標後發現時的處理。",
      "排除後若無法繼續，才另檢討是否得廢標，不是本項的必然結果。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第50條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第50條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=50",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-099",
    "slug": "law",
    "source": "original",
    "questionNo": 99,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購最低標與底價",
    "question": "某工程招標文件載明按《政府採購法》第52條第1項第1款辦理，底價 950 萬元。甲報 900 萬但不符合招標文件；乙報 945 萬合格；丙報 920 萬合格；丁報 960 萬合格。無偏低、同價或其他例外，誰得標？",
    "options": [
      "甲",
      "乙",
      "丙",
      "丁"
    ],
    "answer": 2,
    "solution": "訂有底價並依題示方式決標，先篩出符合招標文件且在底價以內者，再比較其報價。甲不符招標文件，丁超底價；乙 945 萬和丙 920 萬均符合條件，丙的報價較低。",
    "explanation": "訂有底價並依題示方式決標，先篩出符合招標文件且在底價以內者，再比較其報價。甲不符招標文件，丁超底價；乙 945 萬和丙 920 萬均符合條件，丙的報價較低。",
    "optionExplanations": [
      "全體最低價，但不符合招標文件。",
      "在底價內且合格，但丙的合規價較低。",
      "正確：所有合規且在底價以內的投標中，丙的價格最低。",
      "雖符合文件，但超過題設底價。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第52條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第52條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=52",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-100",
    "slug": "law",
    "source": "original",
    "questionNo": 100,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購驗收分工",
    "question": "市府工程進入驗收，首長擬指派本案原採購單位承辦人主驗，由接管單位會驗。依《政府採購法》第71條第2、3項，何種分工適當？",
    "options": [
      "只要由首長指派，原採購承辦即可主驗。",
      "接管單位有會驗即可免指派主驗。",
      "原採購承辦不能主驗，但可以任本案材料檢驗人。",
      "由權責人員另指派主驗、通知使用或接管單位會驗；原承辦不能主驗或驗樣品、材料。"
    ],
    "answer": 3,
    "solution": "第71條第2項要求機關首長或授權人員指派適當人員主驗，再通知接管或使用單位會驗。第3項另限制本案採購單位承辦者不得擔任主驗或樣品及材料檢驗人。指派權或會驗並不取消這項限制。",
    "explanation": "第71條第2項要求機關首長或授權人員指派適當人員主驗，再通知接管或使用單位會驗。第3項另限制本案採購單位承辦者不得擔任主驗或樣品及材料檢驗人。指派權或會驗並不取消這項限制。",
    "optionExplanations": [
      "指派仍須遵守本案承辦者不得主驗的規定。",
      "會驗與主驗角色不同，不能互相替代。",
      "限制同時及於樣品與材料檢驗。",
      "正確：同時符合主驗指派、通知會驗和承辦角色限制。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：《政府採購法》第71條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：《政府採購法》第71條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=71",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：政府採購法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=A0030057"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-145",
    "slug": "environment",
    "source": "original",
    "questionNo": 145,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調蒸發冷卻",
    "question": "一台直接蒸發冷卻器的進風乾球35°C、濕球23°C，飽和有效度為0.75，假設無風機加熱或其他換熱。採出風乾球降幅等於有效度乘進風乾濕球溫差的模型，出風乾球約為何？",
    "options": [
      "26°C",
      "23°C",
      "29°C",
      "32°C"
    ],
    "answer": 0,
    "solution": "可達的理想乾球降幅為35−23＝12 K，有效度0.75代表實際達到其中9 K。出風乾球為35−9＝26°C，仍高於入口濕球溫度，符合有效度非100%的條件。不應用有效度直接乘一個攝氏溫度讀值。",
    "explanation": "可達的理想乾球降幅為35−23＝12 K，有效度0.75代表實際達到其中9 K。出風乾球為35−9＝26°C，仍高於入口濕球溫度，符合有效度非100%的條件。不應用有效度直接乘一個攝氏溫度讀值。",
    "optionExplanations": [
      "正確：按有效度取入口乾濕球溫差的四分之三。",
      "這是入口濕球溫度，等同假設可達的乾球降幅全部實現。",
      "29°C對應降6 K，即有效度只有0.50。",
      "32°C對應降3 K，即把未達到的0.25當作實際有效度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EnergyPlus Engineering Reference — Direct Evaporative Coolers, wet-bulb effectiveness",
        "url": "https://bigladdersoftware.com/epx/docs/26-2/engineering-reference/evaporative-coolers.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-146",
    "slug": "environment",
    "source": "original",
    "questionNo": 146,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築實測能源使用強度",
    "question": "一棟辦公樓的受評總樓地板面積為1,500 m²，一整年現場購入並使用電力150,000 kWh與燃氣，燃氣已依相同能量單位換算為30,000 kWh。無其他能源流。其現場能源使用強度（site EUI）為何？",
    "options": [
      "100 kWh/(m²·年)",
      "120 kWh/(m²·年)",
      "20 kWh/(m²·年)",
      "180 kWh/(m²·年)"
    ],
    "answer": 1,
    "solution": "現場EUI以評估範圍內一年的現場用能總量除以總樓地板面積。兩種能源已用相同單位，年總量150,000＋30,000＝180,000 kWh，再除以1,500 m²得120 kWh/(m²·年)。題目不要求把能源換算成上游一次能源。",
    "explanation": "現場EUI以評估範圍內一年的現場用能總量除以總樓地板面積。兩種能源已用相同單位，年總量150,000＋30,000＝180,000 kWh，再除以1,500 m²得120 kWh/(m²·年)。題目不要求把能源換算成上游一次能源。",
    "optionExplanations": [
      "只計電力，漏掉同一邊界的燃氣用能。",
      "正確：先以同單位合計兩類能源，再除以總樓地板面積。",
      "只計燃氣，漏掉電力。",
      "若把面積誤取為1,000 m²才會得到180；題設是1,500 m²。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA ENERGY STAR — What Is Energy Use Intensity?",
        "url": "https://www.energystar.gov/buildings/benchmark/understand-metrics/what-eui"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-147",
    "slug": "environment",
    "source": "original",
    "questionNo": 147,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明功率密度",
    "question": "某120 m²辦公區的普通照明有16具面板燈，每具完整電輸入48 W，另有6具補助燈，每具完整輸入28 W。題目中兩組皆納入、無例外扣除。此區的已安裝照明功率密度為何？",
    "options": [
      "6.4 W/m²",
      "4.4 W/m²",
      "7.8 W/m²",
      "936 W/m²"
    ],
    "answer": 2,
    "solution": "照明功率密度以指定範圍的安裝照明總輸入除以樓地板面積。先按各燈種分別加總：16×48＝768 W、6×28＝168 W，合計936 W。再以936÷120＝7.8 W/m²。日照調光造成的運轉用電變化不改變題示安裝功率。",
    "explanation": "照明功率密度以指定範圍的安裝照明總輸入除以樓地板面積。先按各燈種分別加總：16×48＝768 W、6×28＝168 W，合計936 W。再以936÷120＝7.8 W/m²。日照調光造成的運轉用電變化不改變題示安裝功率。",
    "optionExplanations": [
      "等於只計面板燈768 W除以120 m²，漏計補助照明。",
      "以不足的總安裝功率估算，16具面板燈單獨已達6.4 W/m²。",
      "正確：依燈種各自乘數量，加總後除以面積。",
      "936為總安裝瓦數，尚未除以面積。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE Building Energy Codes Program — Lighting Power Limits and LPD",
        "url": "https://www.energycodes.gov/sites/default/files/2019-09/BECP_Resource_Guide_Lighting.pdf#page=32"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-148",
    "slug": "environment",
    "source": "original",
    "questionNo": 148,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "氣流隔離與熱回收",
    "question": "甲側排風管和乙側送風管物理分離，兩側各有一組水盤管，以封閉管路和泵循環換熱液。若只問這種間接熱回收的基本機制，何者合理？",
    "options": [
      "必須把排風先引到送風管混合，才可完成熱回收。",
      "兩側不得相距較遠，因為熱只能沿同一股氣流傳送。",
      "主要把排風水氣直接轉進送風，因此兩股氣流需連通。",
      "由循環液在兩個盤管間搬運熱量，空氣側仍可維持分離。"
    ],
    "answer": 3,
    "solution": "循環盤管系統讓流體在其中一側與空氣換熱，再以封閉管路流到另一側盤管換熱。兩股氣流不必經共享風道或同一轉輪；設計仍需評估泵能、盤管壓損與氣流端口的其他污染路徑，但這種回收不必把排風直接循環送入室內。",
    "explanation": "循環盤管系統讓流體在其中一側與空氣換熱，再以封閉管路流到另一側盤管換熱。兩股氣流不必經共享風道或同一轉輪；設計仍需評估泵能、盤管壓損與氣流端口的其他污染路徑，但這種回收不必把排風直接循環送入室內。",
    "optionExplanations": [
      "直接混合是另一種手段，不是兩盤管封閉循環的必要條件。",
      "可以用適當配管連接相隔的氣流，距離主要影響配置與泵能。",
      "題示只靠封閉流體換熱，不直接將兩風流的水汽互送。",
      "正確：風流隔離與流體載熱可同時成立。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook — Air-to-Air Energy Recovery Equipment, runaround coil loops",
        "url": "https://handbook.ashrae.org/handbooks/S24/IP/S24_Ch26/S24_Ch26_ip.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-149",
    "slug": "environment",
    "source": "original",
    "questionNo": 149,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內聲學與語音清晰度",
    "question": "演講廳擴音系統已裝妥。座席平均聲級符合合約，但有些座位仍聽不清播音內容。驗收人員想用客觀指標檢查「聲音經整個擴音與室內傳遞後的語音清晰度」。何者最直接？",
    "options": [
      "在座席依適用程序量測語音傳輸指標STI。",
      "查閱牆面吸音材料的單一NRC，直接視為座席語音清晰度。",
      "用擴音器最大聲級代替所有語音清晰度的量測。",
      "只量鄰室隔間的實驗室STC，直接作為座席語音清晰度結果。"
    ],
    "answer": 0,
    "solution": "語音清晰度不只由聲音大小決定，也受環境噪聲、反射或傳遞失真影響。STI以測試訊號評估語音調變資訊經傳遞後保存的程度，能比較不同座位的傳遞品質。吸音、隔音與聲級資料可輔助診斷，但都不等同該系統的語音清晰度。",
    "explanation": "語音清晰度不只由聲音大小決定，也受環境噪聲、反射或傳遞失真影響。STI以測試訊號評估語音調變資訊經傳遞後保存的程度，能比較不同座位的傳遞品質。吸音、隔音與聲級資料可輔助診斷，但都不等同該系統的語音清晰度。",
    "optionExplanations": [
      "正確：STI直接評估題設要判斷的語音傳遞成效。",
      "NRC描述材料吸聲特性，未涵蓋擴音設備與座席的聲傳路徑。",
      "更大聲不保證更清楚；噪聲、混響與系統失真仍可能存在。",
      "STC衡量隔間隔音，不是本廳擴音至聽眾的語音清晰度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "IEC 60268-16:2020 — Objective Rating of Speech Intelligibility by STI",
        "url": "https://webstore.iec.ch/en/publication/26771"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-150",
    "slug": "environment",
    "source": "original",
    "questionNo": 150,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "儲熱水槽與溫度分層",
    "question": "兩座同容積的理想熱水槽其全槽平均水溫都為45°C。一槽均勻45°C，另一槽上部60°C、下部較冷，能由頂部安靜取水且目前分層穩定。若某設備短時間需入口至少55°C、無後續加熱及混水，何者合理？",
    "options": [
      "兩槽平均溫度相同，所以頂部供水溫度必相同。",
      "分層槽可先由上部供應達55°C的水，但供應時間還取決於熱層體積與混合情形。",
      "均溫槽一開龍頭即會自己使出口升到55°C。",
      "平均溫度決定一切，所以分層槽即使由上部取水也必然只有45°C。"
    ],
    "answer": 1,
    "solution": "同樣的平均溫度不表示每個高度都有相同溫度。分層槽有溫度較高的上層，頂部可先取到題示60°C水；混合均勻的槽只有45°C。分層槽能維持多長時間還要看熱層剩餘量、補水條件和出水引起的混合。",
    "explanation": "同樣的平均溫度不表示每個高度都有相同溫度。分層槽有溫度較高的上層，頂部可先取到題示60°C水；混合均勻的槽只有45°C。分層槽能維持多長時間還要看熱層剩餘量、補水條件和出水引起的混合。",
    "optionExplanations": [
      "平均值不能替代局部取水高度的溫度。",
      "正確：先判斷上層可用溫度，再保留供應量及時間的限制。",
      "無其他熱源時，45°C的均溫水不能因單純放水就升至55°C。",
      "上下層不同正是分層特徵，45°C不能代表頂部讀值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "EnergyPlus Engineering Reference — Stratified Water Thermal Tanks",
        "url": "https://bigladdersoftware.com/epx/docs/8-3/engineering-reference/water-thermal-tanks.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-151",
    "slug": "environment",
    "source": "original",
    "questionNo": 151,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "地下停車場通風控制",
    "question": "封閉式地下車庫的排風系統依核准設計須因應燃油車廢氣中的一氧化碳，且不得低於計畫要求的最低換氣。規劃者擬用成人人數及二氧化碳感測取代原一氧化碳監測。何者合理？",
    "options": [
      "車庫一氧化碳濃度和人員呼吸產生的二氧化碳必維持固定比例，可直接替換。",
      "以入口人流作為唯一訊號，能保證所有區域的車輛廢氣均受控。",
      "使用經核准的CO感測及通風控制，並保有最低換氣及故障處置；不能把CO₂當成CO的直接讀值。",
      "只按時鐘在尖峰排風，其餘時段一律關風機，不考慮廢氣事件。"
    ],
    "answer": 2,
    "solution": "車輛燃燒廢氣中的CO與用作人數代理指標的CO₂不是同一物質，兩者沒有足可互換的固定比例。若本案目標為偵測CO，應依經核准的控制與感測配置管理，仍須符合最低換氣、其他適用污染源和故障應變要求。本題不指定法定門檻值。",
    "explanation": "車輛燃燒廢氣中的CO與用作人數代理指標的CO₂不是同一物質，兩者沒有足可互換的固定比例。若本案目標為偵測CO，應依經核准的控制與感測配置管理，仍須符合最低換氣、其他適用污染源和故障應變要求。本題不指定法定門檻值。",
    "optionExplanations": [
      "CO與CO₂的來源及變化條件可不同，不能靠固定比例替代。",
      "車輛在車庫的位置、排放與停留情形不一定反映在入口人流。",
      "正確：直接監測設計指定污染物並保留安全控制條件。",
      "非尖峰也可能出現局部排放，且一律關閉違反題示最低換氣。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE — High Performance Schools, Enclosed Parking Garage CO Control",
        "url": "https://www.energy.gov/sites/prod/files/2013/11/f5/nationalbestpracticesmanual31545.pdf#page=309"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-152",
    "slug": "environment",
    "source": "original",
    "questionNo": 152,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼濕氣與空氣傳輸",
    "question": "冷房季外氣高溫潮濕，某外牆局部滲入的潮濕空氣會碰到冷表面。測試發現水氣路徑主要是受壓差驅動的縫隙漏氣，不是雨水或材料內的熱橋。哪項改善最直接控制這條傳輸路徑？",
    "options": [
      "在遠離縫隙的另一面牆增加吸音棉。",
      "只換成更低透濕的面板但保留原未密封縫隙。",
      "提高室內排風使室內更負壓，讓受風面縫隙吸入更多外氣。",
      "按外殼設計修補氣密層接縫及穿孔，確認漏氣路徑已中斷並檢查必要的乾燥條件。"
    ],
    "answer": 3,
    "solution": "壓差促使潮濕空氣穿越未密封縫隙，空氣攜帶的水蒸氣進入較冷位置後可能凝結。針對這種隨氣流的水氣搬運，需恢復氣密層在接縫與穿孔的連續性；面材透濕性是另一個傳輸特性，不能在保留漏縫時當作唯一處理。本題只針對已確認的路徑。",
    "explanation": "壓差促使潮濕空氣穿越未密封縫隙，空氣攜帶的水蒸氣進入較冷位置後可能凝結。針對這種隨氣流的水氣搬運，需恢復氣密層在接縫與穿孔的連續性；面材透濕性是另一個傳輸特性，不能在保留漏縫時當作唯一處理。本題只針對已確認的路徑。",
    "optionExplanations": [
      "吸音措施與該縫隙的空氣漏流無關。",
      "低透濕面材不會自動密封原有縫隙。",
      "負壓增加可能使潮濕空氣由外向內的漏氣更強。",
      "正確：對症阻斷受壓差驅動的漏氣，並保留整體濕氣評估。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "PNNL Building America Solution Center — Moisture Flow, air transport",
        "url": "https://basc.pnnl.gov/information/building-science-introduction-moisture-flow"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-133",
    "slug": "construction",
    "source": "original",
    "questionNo": 133,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼筋下料與搭接數量",
    "question": "一條直線鋼筋自起點到終點須覆蓋9.60 m。核准詳圖以兩支同號直筋搭接一次，重疊長0.60 m，無彎鉤、端部額外伸長或裁切耗損。若有12條相同的鋼筋線，實際應計入材料表的鋼筋總長是多少？",
    "options": [
      "122.4 m",
      "115.2 m",
      "108.0 m",
      "129.6 m"
    ],
    "answer": 0,
    "solution": "重疊區只增加一次線形覆蓋長度，卻有兩支鋼筋同時占據；單條鋼筋線的實際用量為9.60＋0.60＝10.20 m。十二條合計122.40 m。題設搭接長度已核准，本題僅估算實際材料，不反推搭接設計。",
    "explanation": "重疊區只增加一次線形覆蓋長度，卻有兩支鋼筋同時占據；單條鋼筋線的實際用量為9.60＋0.60＝10.20 m。十二條合計122.40 m。題設搭接長度已核准，本題僅估算實際材料，不反推搭接設計。",
    "optionExplanations": [
      "正確：把重疊段第二支鋼筋的長度另計，每條再乘數量。",
      "只計12條的覆蓋長度，漏了重疊的用量。",
      "將搭接從覆蓋長度扣掉，實際材料反而應比覆蓋長度長。",
      "每條加兩次0.60 m，重疊區多算一支。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Concrete Reinforcing Steel Institute — Lap Splices",
        "url": "https://www.crsi.org/reinforcing-basics/reinforcing-steel/splicing-bars/lap-splices/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-134",
    "slug": "construction",
    "source": "original",
    "questionNo": 134,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "塗裝工程材料估算",
    "question": "室內牆面總面積86 m²，其中不塗裝的開口共8 m²，不計洞口側面。面漆須兩道，每道每公升可覆蓋9 m²。無施工耗損，產品每桶4 L且只賣整桶。至少採購多少桶？",
    "options": [
      "3桶",
      "5桶",
      "4桶",
      "6桶"
    ],
    "answer": 1,
    "solution": "先扣除開口，單道面積為78 m²，兩道合計相當於156 m²的覆蓋需求。每桶可完成4×9＝36 m²的單道等效面積，156÷36約4.33桶，所以最少5桶。題目排除側面、底漆及耗損，不另添量。",
    "explanation": "先扣除開口，單道面積為78 m²，兩道合計相當於156 m²的覆蓋需求。每桶可完成4×9＝36 m²的單道等效面積，156÷36約4.33桶，所以最少5桶。題目排除側面、底漆及耗損，不另添量。",
    "optionExplanations": [
      "3桶只能覆蓋108 m²，可能是少算第二道或誤用面積。",
      "正確：兩道覆蓋量除以每桶供應量，再無條件進位。",
      "4桶總共可覆蓋144 m²，仍短少12 m²。",
      "6桶也可滿足，但不符合最少採購桶數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Sherwin-Williams — Painting FAQs, surface area and product coverage",
        "url": "https://www.sherwin-williams.com/en-us/project-center/faqs/paint-faq"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-135",
    "slug": "construction",
    "source": "original",
    "questionNo": 135,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土非破壞檢測",
    "question": "既有混凝土牆兩側的表面養護與含濕狀況不同，一側的回彈錘讀值普遍較高。未建立該牆混凝土的強度相關曲線。只根據這次回彈試驗，下列何者適當？",
    "options": [
      "可直接用回彈值當MPa，判定兩側強度差。",
      "回彈值較高的一面必然代表全牆核心混凝土強度較高。",
      "回彈反映表面特性；先檢查表面差異，若需判定強度則按核准方法建立關聯或補做驗證。",
      "將兩面回彈值平均，即可消除所有表面影響並取得真實抗壓強度。"
    ],
    "answer": 2,
    "solution": "回彈讀值與表面硬度有關，含濕、材質、老化及測試條件都會影響。兩側表面條件不同，且沒有適用的強度相關曲線，因此不能直接等同構件抗壓強度。可以先比較相近條件的讀數；若要估計實體強度則另做適當驗證。",
    "explanation": "回彈讀值與表面硬度有關，含濕、材質、老化及測試條件都會影響。兩側表面條件不同，且沒有適用的強度相關曲線，因此不能直接等同構件抗壓強度。可以先比較相近條件的讀數；若要估計實體強度則另做適當驗證。",
    "optionExplanations": [
      "回彈讀值不是抗壓強度，不能直接當作MPa。",
      "表面較硬不能證明深部或整體一定較強。",
      "正確：量測對象和轉換強度所需的依據不同，都要核對。",
      "平均不能消除表面條件造成的系統性偏差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA — Guide to Nondestructive Testing of Concrete, rebound hammer",
        "url": "https://www.fhwa.dot.gov/pavement/pubs/006641.pdf#page=11"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-136",
    "slug": "construction",
    "source": "original",
    "questionNo": 136,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "玻璃組件面序與施工查驗",
    "question": "某雙層中空玻璃由室外向室內編號，合約核准低放射鍍膜在第2面。工廠已正確標示室外面，現場卻將整片玻璃內外倒裝。依同一編號規則，該鍍膜將處於哪一面？",
    "options": [
      "第1面",
      "仍在第2面",
      "第4面",
      "第3面"
    ],
    "answer": 3,
    "solution": "以室外至室內把四個表面編為1至4。整片倒裝後順序反轉，原第1面成第4面、原第2面成第3面。膜仍在原本玻璃的同一物理面，但相對建物的朝向與面序改變，不能因看似相同就當成符合核准詳圖。",
    "explanation": "以室外至室內把四個表面編為1至4。整片倒裝後順序反轉，原第1面成第4面、原第2面成第3面。膜仍在原本玻璃的同一物理面，但相對建物的朝向與面序改變，不能因看似相同就當成符合核准詳圖。",
    "optionExplanations": [
      "原第2面仍在空腔，不成為外露第1面。",
      "面序從建物室外側重新計數，不保證同一物理面仍是第2面。",
      "倒裝後第4面對應原第1面。",
      "正確：倒裝後面序2對應3，應依核准朝向安裝。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Vitro Architectural Glass — Low-e Coating Placement for Double- and Triple-Glazed IGUs",
        "url": "https://glassed.vitroglazings.com/optimal-low-e-coating-placement-for-double-and-triple-glazed-igus"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-137",
    "slug": "construction",
    "source": "original",
    "questionNo": 137,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "預鑄構件與吊點查驗",
    "question": "預鑄牆板到場後發現一個專用吊件周圍有明顯爆角及裂縫。牆板尚未吊運，起重機及吊索已有合格證明。下一步哪項最適當？",
    "options": [
      "暫停使用該吊點，依核准吊裝程序由專業方評估吊件與周圍混凝土，確認處置後再起吊。",
      "起重機額定載重合格，表示其餘所有傳力處都已確認。",
      "用未納入吊裝設計的外露主筋代為繫掛即可。",
      "先令受損吊件承受完整吊重，無裂紋擴大便算完成正式查驗。"
    ],
    "answer": 0,
    "solution": "吊運荷載由吊索經吊件和錨定區混凝土傳到構件。起重設備合格只驗證其中一段。爆角或裂縫可能削弱局部承載或錨定，應先停止使用異常吊點，再由專業方依核准程序評估及處置，不能採未核准替代吊點。",
    "explanation": "吊運荷載由吊索經吊件和錨定區混凝土傳到構件。起重設備合格只驗證其中一段。爆角或裂縫可能削弱局部承載或錨定，應先停止使用異常吊點，再由專業方依核准程序評估及處置，不能採未核准替代吊點。",
    "optionExplanations": [
      "正確：以完整承載路徑評估異常吊點，先阻止未確認的受載。",
      "起重機額定能力不能代表混凝土及鑄入吊件已合格。",
      "未按吊裝荷載核准的外露主筋不得替代吊點。",
      "加完整吊重可能使未知承載的吊點失效，不能取代專業驗證。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA — Requirements for Precast Concrete, Lifting Inserts",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.704"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-138",
    "slug": "construction",
    "source": "original",
    "questionNo": 138,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "防腐木構接合材料",
    "question": "一座露天平台使用銅系加壓防腐木，且常受雨。核准規格要求使用與這種藥劑及暴露條件相容的五金，供貨商想用同尺寸、未標防蝕等級的普通碳鋼螺絲替代。何者適當？",
    "options": [
      "木料本身已防腐，故未標防蝕螺絲一定不會腐蝕。",
      "核對處理藥劑、暴露環境與五金材質相容性，未確認前不能以同尺寸替代。",
      "只要換成較長的普通螺絲，就能忽略腐蝕的可能。",
      "只檢查木料的含水率，並以木料合格推定螺絲腐蝕耐久合格。"
    ],
    "answer": 1,
    "solution": "木料防腐處理主要保護木材，不能同時保護五金。某些含銅藥劑在潮濕條件可能增加普通鋼件腐蝕風險，因此要依核准文件確認材質、鍍層與曝露環境的相容性；螺絲尺寸相同不代表耐久等同。",
    "explanation": "木料防腐處理主要保護木材，不能同時保護五金。某些含銅藥劑在潮濕條件可能增加普通鋼件腐蝕風險，因此要依核准文件確認材質、鍍層與曝露環境的相容性；螺絲尺寸相同不代表耐久等同。",
    "optionExplanations": [
      "木材防腐和防止金屬腐蝕是不同問題。",
      "正確：按實際藥劑、濕潤曝露及核准五金規格查驗。",
      "增加長度不能證明腐蝕耐久性。",
      "含水率不能代替五金與藥劑的相容性評估。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WoodWorks — Effective Termite Protection for Wood Buildings, hardware with copper-based treatments",
        "url": "https://www.woodworks.org/wp-content/uploads/wood_solution_paper-Effective-Termite-Protection.pdf#page=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-139",
    "slug": "construction",
    "source": "original",
    "questionNo": 139,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "瀝青鋪面溫度與夯壓",
    "question": "一批熱拌瀝青混合料到場溫度合格，但攤鋪後遇冷風，壓路機進入時已低於本案核准的有效壓實溫度範圍。最適當的處理是什麼？",
    "options": [
      "只看卡車到場溫度；壓實階段可直接視為符合。",
      "只增加冷卻後的壓路機趟數，即可證明一定達到密度。",
      "以攤鋪層實際溫度及密度查驗，未符合時依核准程序處理，並調整後續攤鋪與滾壓協調。",
      "往低溫的鋪層大量灑水，就能使混合料恢復原工作性。"
    ],
    "answer": 2,
    "solution": "溫度會影響瀝青黏結材的黏度和粒料能否重新排列。料車到場合格不代表滾壓時仍在有效範圍；離開時間窗口後增加趟數也不能證明密度。應依專案程序評估已攤鋪區段，並查驗成品狀況，而非只憑出貨或到場資料。",
    "explanation": "溫度會影響瀝青黏結材的黏度和粒料能否重新排列。料車到場合格不代表滾壓時仍在有效範圍；離開時間窗口後增加趟數也不能證明密度。應依專案程序評估已攤鋪區段，並查驗成品狀況，而非只憑出貨或到場資料。",
    "optionExplanations": [
      "材料在施工時仍會降溫，到場溫度不等於滾壓工況。",
      "趟數不能取代實際溫度與密度查驗。",
      "正確：核對鋪層狀況與實際成品，並改善後續工序。",
      "灑水沒有提供熱量，不能使已冷混合料回復原工作性。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA — Hot Mix Asphalt Pavement Guidelines, compaction control",
        "url": "https://www.fhwa.dot.gov/construction/reviews/revhma01.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-140",
    "slug": "construction",
    "source": "original",
    "questionNo": 140,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼筋機械接續查驗",
    "question": "工地使用錐形螺紋機械續接器，核准程序要求施加廠商指定扭矩。接頭已手轉組好且外觀整齊，沒有扭矩查驗紀錄，下一道工序將遮蔽。何者最適當？",
    "options": [
      "看不到套筒外露螺紋，就可不做任何指定扭矩檢查。",
      "拿到鋼筋材證後即可視為每個接頭的工地扭矩已確認。",
      "用普通工具任意轉到最緊，無須辨識產品設定值。",
      "依核准產品程序，以適當且可驗證的工具確認安裝扭矩等要求，記錄後再遮蔽。"
    ],
    "answer": 3,
    "solution": "錐形螺紋機械續接器應按核准的產品程序安裝。材料證明、外觀與手轉接合都不能證明已施加指定扭矩；封閉前應查驗及記錄，異常按核准程序處理，不自行超額加扭或推定合格。實際數值取決於指定產品。",
    "explanation": "錐形螺紋機械續接器應按核准的產品程序安裝。材料證明、外觀與手轉接合都不能證明已施加指定扭矩；封閉前應查驗及記錄，異常按核准程序處理，不自行超額加扭或推定合格。實際數值取決於指定產品。",
    "optionExplanations": [
      "外觀可做為查驗的一部分，但不能替代指定扭矩。",
      "材證只能說明材料，不能證明現場組裝符合要求。",
      "任意施力可能不足或超過，不能證明合格。",
      "正確：查驗內容應與指定產品和核准工法一致。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Concrete Reinforcing Steel Institute — Splicing Bars, taper threaded mechanical splices",
        "url": "https://www.crsi.org/reinforcing-basics/reinforcing-steel/splicing-bars/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-149",
    "slug": "structure",
    "source": "original",
    "questionNo": 149,
    "year": 0,
    "subject": "建築結構",
    "chapter": "組合梁與彈性中性軸",
    "question": "一根兩材料梁完全黏結，採線彈性平截面假設，僅受純彎曲、軸力為零。上下兩部分面積同為A，底部材料形心高度y＝0 mm、彈性模數E；頂部材料形心y＝100 mm、彈性模數4E。此彎曲的彈性中性軸高度為何？",
    "options": [
      "80 mm",
      "20 mm",
      "50 mm",
      "100 mm"
    ],
    "answer": 0,
    "solution": "兩部分共同彎曲；為使軸力合計為零，各材料彈性模數乘以對中性軸的截面一次矩再求和，結果也要為零。所以中性軸是按EA加權的形心：［EA×0＋4EA×100］÷（EA＋4EA）＝80 mm，朝較勁的上層移動，不等於幾何形心。",
    "explanation": "兩部分共同彎曲；為使軸力合計為零，各材料彈性模數乘以對中性軸的截面一次矩再求和，結果也要為零。所以中性軸是按EA加權的形心：［EA×0＋4EA×100］÷（EA＋4EA）＝80 mm，朝較勁的上層移動，不等於幾何形心。",
    "optionExplanations": [
      "正確：面積相同但模數不同，須以EA加權。",
      "相當於把較大的模數分配到下層，偏錯方向。",
      "僅等面積平均，忽略材料模數。",
      "下層仍有非零面積與模數，中性軸不等於上層形心。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Missouri S&T｜Composite Beam of Two Materials",
        "url": "https://web.mst.edu/jthomas/classes/2211/lessons/composite/beam_of_two_materials/index.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-150",
    "slug": "structure",
    "source": "original",
    "questionNo": 150,
    "year": 0,
    "subject": "建築結構",
    "chapter": "移動載重與影響線",
    "question": "跨度8 m簡支梁上有一台兩軸車，由右往左移動，前軸30 kN、後軸20 kN，軸距2 m。忽略自重、衝擊及其他載重，只求固定跨中斷面的最大正彎矩。車輪可部分在梁外。最大值為何？",
    "options": [
      "60 kN·m",
      "80 kN·m",
      "70 kN·m",
      "100 kN·m"
    ],
    "answer": 1,
    "solution": "跨中彎矩的單位荷載影響線在兩支承為零，跨中縱距L/4＝2 m，離跨中2 m時縱距1 m。各段線性，候選峰值可在車輪經過跨中或支承時比較。重軸在跨中時為30×2＋20×1＝80 kN·m，輕軸在跨中為70 kN·m；支承進出時另一軸的縱距至多1 m，均較小。",
    "explanation": "跨中彎矩的單位荷載影響線在兩支承為零，跨中縱距L/4＝2 m，離跨中2 m時縱距1 m。各段線性，候選峰值可在車輪經過跨中或支承時比較。重軸在跨中時為30×2＋20×1＝80 kN·m，輕軸在跨中為70 kN·m；支承進出時另一軸的縱距至多1 m，均較小。",
    "optionExplanations": [
      "只計跨中的重軸，漏了梁上的後軸。",
      "正確：重軸位於影響線最高點時，兩軸加總最大。",
      "這是較輕軸在跨中時的候選，並非全程最大。",
      "把兩軸同時放在跨中，違反2 m軸距。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Purdue Engineering｜Influence Lines",
        "url": "https://engineering.purdue.edu/~aprakas/CE474/CE474-Ch3-ForceMethod.pdf#page=17"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-151",
    "slug": "structure",
    "source": "original",
    "questionNo": 151,
    "year": 0,
    "subject": "建築結構",
    "chapter": "圓管截面與抗彎性質",
    "question": "一均質等厚圓管外徑100 mm、內徑80 mm。同心圓截面，求繞通過圓心的一條平面內直徑軸的截面二次矩（用於彎曲，不是極慣性矩），約為何？",
    "options": [
      "5.80×10⁶ mm⁴",
      "4.91×10⁶ mm⁴",
      "2.90×10⁶ mm⁴",
      "2.01×10⁶ mm⁴"
    ],
    "answer": 2,
    "solution": "圓管視為外實心圓扣掉內孔。兩圓同心，不用平行軸修正，平面直徑軸的二次矩I＝π(100⁴−80⁴)/64，約2.90×10⁶ mm⁴。因同心圓對兩個正交直徑軸的I相等，法向的極慣性矩J是這個I的兩倍，不可混用。",
    "explanation": "圓管視為外實心圓扣掉內孔。兩圓同心，不用平行軸修正，平面直徑軸的二次矩I＝π(100⁴−80⁴)/64，約2.90×10⁶ mm⁴。因同心圓對兩個正交直徑軸的I相等，法向的極慣性矩J是這個I的兩倍，不可混用。",
    "optionExplanations": [
      "這約是極慣性矩J，不是指定的單一平面內彎曲軸。",
      "未扣除內孔，算成100 mm實心圓。",
      "正確：同心外圓減內孔所得，對應一條直徑軸。",
      "這只有內孔I，是要扣掉的量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW｜Mechanical Principles: Hollow Circular Section Bending",
        "url": "https://ocw.mit.edu/courses/ec-721-wheelchair-design-in-developing-countries-spring-2009/e2b7b868b2f7a30cdf36747c3edeea0a_MITEC_721S09_read04_mechprinc.pdf#page=20"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-152",
    "slug": "structure",
    "source": "original",
    "questionNo": 152,
    "year": 0,
    "subject": "建築結構",
    "chapter": "深梁與壓拉桿模型",
    "question": "一根短跨深梁承受靠近支座的上緣集中重力。理想化以荷載節點至支座的斜向混凝土桿及下緣鋼筋水平拉桿追蹤力流。何者符合此模型？",
    "options": [
      "斜向混凝土桿主要受拉，水平鋼筋只受壓。",
      "下緣鋼筋只用來控制外觀裂縫，與水平力平衡無關。",
      "集中重力只要正對平面圖支承範圍，就不用查壓拉桿節點與錨定。",
      "斜向混凝土壓桿送力至支承，下緣已錨定鋼筋拉桿平衡相應的水平分力。"
    ],
    "answer": 3,
    "solution": "深梁集中外力和支座附近的應力分布，不符細長梁的一般平截面簡化。壓拉桿模型用混凝土斜向壓縮場把力傳至支座，再以底部拉筋平衡節點的水平力。拉桿必須有適當錨定，節點局部承載也要合格，傳力路徑才能成立。",
    "explanation": "深梁集中外力和支座附近的應力分布，不符細長梁的一般平截面簡化。壓拉桿模型用混凝土斜向壓縮場把力傳至支座，再以底部拉筋平衡節點的水平力。拉桿必須有適當錨定，節點局部承載也要合格，傳力路徑才能成立。",
    "optionExplanations": [
      "把模型中的壓桿與拉桿對調了。",
      "下緣拉筋須承擔力流所需的拉力，不只控制外觀裂縫。",
      "節點與錨定關係到荷載能否傳遞，不可省略。",
      "正確：斜壓桿與底部拉桿分別完成所需的傳力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Strut-and-Tie Modeling for Concrete Structures",
        "url": "https://www.fhwa.dot.gov/bridge/concrete/nhi17071.pdf#page=27"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-153",
    "slug": "structure",
    "source": "original",
    "questionNo": 153,
    "year": 0,
    "subject": "建築結構",
    "chapter": "群樁側向互制",
    "question": "一組群樁受樁帽傳來的水平力而一起側移。已知孤立單樁的p–y資料，但群樁的前後列距離很近。哪項對群樁側向效應的判讀最適當？",
    "options": [
      "鄰樁會改變土體側向反應，應檢討間距及排位，不能直接將相同單樁反應乘樁數。",
      "每根樁材質相同時，土體側向反力曲線必與孤立單樁完全一樣。",
      "群樁修正必然使各樁的側向土反力加倍，與排位無關。",
      "樁帽連成一體代表樁與土沒有相對移動，無須評估土反力。"
    ],
    "answer": 0,
    "solution": "相鄰樁側移會使對周圍土體的影響範圍重疊，不同排位的有效側向反應不一定等於孤立單樁。簡化分析可採適用的p乘數，也可採其他互制模型，應依間距、受力方向和地層選擇，不能只把單樁結果乘樁數。",
    "explanation": "相鄰樁側移會使對周圍土體的影響範圍重疊，不同排位的有效側向反應不一定等於孤立單樁。簡化分析可採適用的p乘數，也可採其他互制模型，應依間距、受力方向和地層選擇，不能只把單樁結果乘樁數。",
    "optionExplanations": [
      "正確：須考慮土體反應重疊及樁列配置。",
      "樁材相同不代表各排周遭土體反應相同。",
      "沒有無條件加倍規則，常須辨認不同排位的反應減弱。",
      "樁帽連接不會消除樁土相對側移及反力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Design and Construction of Driven Pile Foundations",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/gec12/nhi16009_v1.pdf#page=412"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-154",
    "slug": "structure",
    "source": "original",
    "questionNo": 154,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土裂縫與分析勁度",
    "question": "某鋼筋混凝土抗彎構架在使用荷載下已有彎曲裂縫。用相同側向靜力做兩個線彈性簡化分析，其餘條件相同，忽略二階效應。甲全用未裂毛截面勁度；乙採反映開裂的較低有效勁度。哪項合理？",
    "options": [
      "甲側移較大，因為較勁的截面在同樣力下變形較多。",
      "甲可能低估開裂構架的側移；採適當有效勁度可改善變形估計。",
      "側向外力相同，故不論勁度差異，總側移必完全相同。",
      "裂縫只影響構件重量，不會改變彎曲變形的分析。"
    ],
    "answer": 1,
    "solution": "在其他條件相同且指定同一側向外力時，彎曲裂縫使構件有效勁度低於未裂截面。用毛截面勁度可能把構架算得過硬，低估位移。但有效勁度仍須對應構件、受力歷程與分析目的，不應把一種折減值視為通用設定。",
    "explanation": "在其他條件相同且指定同一側向外力時，彎曲裂縫使構件有效勁度低於未裂截面。用毛截面勁度可能把構架算得過硬，低估位移。但有效勁度仍須對應構件、受力歷程與分析目的，不應把一種折減值視為通用設定。",
    "optionExplanations": [
      "同一側向力一般使較勁的構架位移較小。",
      "正確：反映開裂，避免高估構架勁度。",
      "外力相同不保證位移相同，還與勁度有關。",
      "即使重量近似不變，裂縫仍會改變抵抗彎曲變形的能力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST｜Nonlinear Structural Analysis, RC Moment Frames",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2017/NIST.GCR.17-917-46v3.pdf#page=23"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-155",
    "slug": "structure",
    "source": "original",
    "questionNo": 155,
    "year": 0,
    "subject": "建築結構",
    "chapter": "木構接頭與紋理",
    "question": "膠合木梁端因接頭開槽及銷件布置，局部木纖維承受垂直於木紋的拉力。銷件本身的剪力強度尚足。哪個檢討仍有必要？",
    "options": [
      "銷件剪力足夠，木材裂開的可能性就已排除。",
      "垂紋拉力使木材密合，只有垂紋受壓時才會劈裂。",
      "另檢查垂直木紋拉力引起的沿紋劈裂，必要時採經設計的細部調整或補強。",
      "沿紋與垂紋的木材抗拉性質必然相同，無須區分受力方向。"
    ],
    "answer": 2,
    "solution": "木材力學性質具方向性，垂直木紋受拉會使相鄰纖維分開。開槽、接頭或局部載重處存在應力集中，容易沿木紋劈裂；即便鋼銷驗算合格，也不能略過木材本體局部受力和脆性破壞的查核。",
    "explanation": "木材力學性質具方向性，垂直木紋受拉會使相鄰纖維分開。開槽、接頭或局部載重處存在應力集中，容易沿木紋劈裂；即便鋼銷驗算合格，也不能略過木材本體局部受力和脆性破壞的查核。",
    "optionExplanations": [
      "銷件與木件有不同破壞機制。",
      "垂紋拉力不是壓合纖維。",
      "正確：須補查木件的垂紋受拉和沿紋劈裂，不能只看金屬件。",
      "木材非各向同性，沿紋和垂紋的性質不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WoodWorks｜Beam Supported by Knife Plate",
        "url": "https://www.woodworks.org/cad-revit/mass-timber/beam-supported-by-knife-plate/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-156",
    "slug": "structure",
    "source": "original",
    "questionNo": 156,
    "year": 0,
    "subject": "建築結構",
    "chapter": "非結構設備耐震與限位",
    "question": "一台基座已錨固的重型空調設備，以彈簧隔振器隔絕正常運轉振動，並接有水管。地震下須防設備有過大相對行程，又不希望用剛性管路當主要限位。最適當的概念何者？",
    "options": [
      "直接用剛性配管作限位，使管線承接所有設備慣性力。",
      "只加軟管就足以代替設備本體的耐震限位與錨固。",
      "把一般隔振彈簧當成已驗證的地震限位，不用查行程和承載。",
      "配置經設計的耐震限位及錨固，配管接頭則提供適當的變位容量。"
    ],
    "answer": 3,
    "solution": "日常隔振允許設備小幅運動，地震限位及錨固則須提供可靠的傳力與位移控制。水管應依預期相對運動使用適當接法；不能以未設計承受設備慣性力的管線當限位器，也不能把柔性配管當設備錨固。",
    "explanation": "日常隔振允許設備小幅運動，地震限位及錨固則須提供可靠的傳力與位移控制。水管應依預期相對運動使用適當接法；不能以未設計承受設備慣性力的管線當限位器，也不能把柔性配管當設備錨固。",
    "optionExplanations": [
      "會讓管材、接頭或設備接口承受未預期的力。",
      "管路能配合移動，不代表設備已可靠固定或限位。",
      "正常運轉隔振能力不能證明能承受地震位移。",
      "正確：分別處理設備耐震傳力及配管變位相容。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FEMA｜Anchor Equipment Properly",
        "url": "https://www.fema.gov/sites/default/files/2020-07/how2023_anchor_equip.pdf#page=1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-101",
    "slug": "law",
    "source": "original",
    "questionNo": 101,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市計畫主要計畫與期程",
    "question": "某市鎮新擬主要計畫，圖面採1:5,000，每五年為一期，共安排六期。依《都市計畫法》第15條第2項，何者正確？",
    "options": [
      "比例尺合格，但總期程超過上限。",
      "比例尺不合格，但總期程合格。",
      "兩者都合格，只須每一期為五年。",
      "兩者都不合格，圖面必須恰為1:10,000。"
    ],
    "answer": 0,
    "solution": "第15條第2項要求主要計畫圖比例尺不小於1:10,000；1:5,000的圖上表示較大，符合要求。實施進度每期五年以外，整體不得超過25年。六期乘五年等於30年，總期程逾限。",
    "explanation": "第15條第2項要求主要計畫圖比例尺不小於1:10,000；1:5,000的圖上表示較大，符合要求。實施進度每期五年以外，整體不得超過25年。六期乘五年等於30年，總期程逾限。",
    "optionExplanations": [
      "正確：應分開查核比例尺和總期程。",
      "兩項判斷顛倒，比例合格、期程超限。",
      "符合每期長度仍須符合全案上限。",
      "1:10,000是最低比例，並非唯一尺度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第15條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第15條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=15",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-102",
    "slug": "law",
    "source": "original",
    "questionNo": 102,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市計畫與未發布細部計畫地區",
    "question": "某基地的主要計畫發布已超過三年，但細部計畫尚未發布，基地也無法確定建築線，主要公共設施未照主要計畫興建完成。只依《都市計畫法》第17條第2項，何者正確？",
    "options": [
      "滿兩年自動解除建築使用及變更地形限制。",
      "仍適用未發布細部計畫的限制。",
      "地主可自行指定建築線並興建。",
      "主要計畫發布後，是否核照和細部計畫、主要公共設施均無關。"
    ],
    "answer": 1,
    "solution": "未發布細部計畫時，原則上限制建築使用及變更地形。例外須主要計畫發布逾兩年，另能確定建築線或已依主要計畫完成主要公共設施。本題兩種替代條件都不符合，因此僅憑已逾兩年不能適用例外。",
    "explanation": "未發布細部計畫時，原則上限制建築使用及變更地形。例外須主要計畫發布逾兩年，另能確定建築線或已依主要計畫完成主要公共設施。本題兩種替代條件都不符合，因此僅憑已逾兩年不能適用例外。",
    "optionExplanations": [
      "時間經過不是單獨充分條件，也不使限制自動解除。",
      "正確：只有年限條件，不能依本項例外辦理。",
      "指定建築線不是由地主自行替代主管機關。",
      "細部計畫發布與例外要件是本項判斷重點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第17條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第17條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=17",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-103",
    "slug": "law",
    "source": "original",
    "questionNo": 103,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市計畫公開展覽與意見提出",
    "question": "主要計畫仍在30天公開展覽期間。關心交通的團體沒有持有區內土地，擬提出載有團體名稱及地址的書面意見。依《都市計畫法》第19條第1項，何者正確？",
    "options": [
      "僅區內土地所有權人可提出。",
      "須於展覽期滿後直接向內政部提出。",
      "得於展覽期間向該管政府提出，供都委會參考審議。",
      "只要在說明會發言，等同完成本項書面程序。"
    ],
    "answer": 2,
    "solution": "公開展覽期間，任何公民或團體可以書面載明姓名或名稱及地址，向該管政府提出意見。條文未要求持有區內土地。意見由都市計畫委員會參考審議，不代表委員會一定採納其主張。",
    "explanation": "公開展覽期間，任何公民或團體可以書面載明姓名或名稱及地址，向該管政府提出意見。條文未要求持有區內土地。意見由都市計畫委員會參考審議，不代表委員會一定採納其主張。",
    "optionExplanations": [
      "擅自增加土地所有權人的資格限制。",
      "本項時點是展覽期間，且對象為該管政府。",
      "正確：其身分、書面內容、時點及受理機關都符合。",
      "說明會發言與條文所定的書面程序不同。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第19條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第19條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=19",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-104",
    "slug": "law",
    "source": "original",
    "questionNo": 104,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市計畫核定後發布實施",
    "question": "某主要計畫已核定，縣政府數日後收到核定公文，擬只在官網張貼核定書不發布主要計畫圖。依《都市計畫法》第21條第1項，何者正確？",
    "options": [
      "發文日起算30日，圖面可不發布。",
      "中央核定即完成發布，縣政府無須辦理。",
      "只需發布計畫書，發布地點與日期可不周知。",
      "應自收到公文起30日內發布計畫書和圖，並將發布地點及日期刊登新聞紙或新聞電子報。"
    ],
    "answer": 3,
    "solution": "核定或備案並不等於發布實施。當地縣政府收到公文後，須在30日內發布主要計畫書及圖，並依條文規定使民眾知道發布的地點與日期；只將核定書貼上官網，不能取代完整發布事項。",
    "explanation": "核定或備案並不等於發布實施。當地縣政府收到公文後，須在30日內發布主要計畫書及圖，並依條文規定使民眾知道發布的地點與日期；只將核定書貼上官網，不能取代完整發布事項。",
    "optionExplanations": [
      "條文自收到而不是自發文起算，且有發布圖面的義務。",
      "核定與發布是兩個不同程序。",
      "不能省略圖面與發布資訊的法定周知。",
      "正確：起算點、書圖和周知媒介均與第1項相符。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第21條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第21條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=21",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-105",
    "slug": "law",
    "source": "original",
    "questionNo": 105,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市計畫細部計畫圖比例",
    "question": "某地擬用1:1,500製作細部計畫圖。只依《都市計畫法》第22條第2項的比例尺度，哪項判讀正確？",
    "options": [
      "不符合；1:1,000則可符合。",
      "符合；1,500大於1,200所以比例尺較大。",
      "符合；各類都市計畫圖只要不小於1:10,000。",
      "不符合；只能恰用1:1,200。"
    ],
    "answer": 0,
    "solution": "細部計畫圖比例尺不得小於1:1,200。實地30公尺，以1:1,500繪製為20毫米，小於最低尺度的25毫米；以1:1,000繪製為30毫米，則符合。分母愈大，圖上表示愈小。",
    "explanation": "細部計畫圖比例尺不得小於1:1,200。實地30公尺，以1:1,500繪製為20毫米，小於最低尺度的25毫米；以1:1,000繪製為30毫米，則符合。分母愈大，圖上表示愈小。",
    "optionExplanations": [
      "正確：兩個比例的判斷都正確。",
      "比例尺是分數，分母增加反而使比例變小。",
      "1:10,000是另一條文的主要計畫圖門檻。",
      "條文訂最低比例，並非指定唯一尺度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第22條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第22條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=22",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-106",
    "slug": "law",
    "source": "original",
    "questionNo": 106,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "土地權利關係人擬定細部計畫",
    "question": "土地權利關係人擬配合當地分區發展計畫自行提出細部計畫變更。依《都市計畫法》第24條，哪項符合規定？",
    "options": [
      "地主全數簽名即可生效。",
      "得附具事業及財務計畫向當地法定機關申請。",
      "交付地籍謄本即可，不需事業或財務計畫。",
      "土地權利關係人一律只能等待政府提出。"
    ],
    "answer": 1,
    "solution": "第24條提供土地權利關係人自行擬定或變更細部計畫的申請途徑，前提是配合當地分區發展計畫。應同時提出事業及財務計畫，向當地政府或法定公所依規定辦理，並非自行擬稿後直接生效。",
    "explanation": "第24條提供土地權利關係人自行擬定或變更細部計畫的申請途徑，前提是配合當地分區發展計畫。應同時提出事業及財務計畫，向當地政府或法定公所依規定辦理，並非自行擬稿後直接生效。",
    "optionExplanations": [
      "簽名不能代替法定申請、審議及發布程序。",
      "正確：符合可提出申請、須附文件及法定受理途徑。",
      "謄本不能替代明定須附的兩項計畫。",
      "第24條即允許權利關係人自行擬定或申請變更。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第24條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第24條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=24",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-107",
    "slug": "law",
    "source": "original",
    "questionNo": 107,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市計畫通盤檢討與公設用地",
    "question": "定期通盤檢討時，擬定機關確認某處公共設施用地已無保留必要。依《都市計畫法》第26條第1項，下列何者正確？",
    "options": [
      "計畫已發布，所有公共設施用地均不得變更。",
      "可直接由地主單方決定變更為商業區。",
      "非必要的公共設施用地應依法辦理使用變更。",
      "一律立即變更為住宅區。"
    ],
    "answer": 2,
    "solution": "都市計畫發布後不能任意變動，但定期通盤檢討須依發展情況並參考人民建議作必要調整。條文對非必要的公共設施用地明定應變更使用，並未指定新的分區，也未免除變更的法定程序。",
    "explanation": "都市計畫發布後不能任意變動，但定期通盤檢討須依發展情況並參考人民建議作必要調整。條文對非必要的公共設施用地明定應變更使用，並未指定新的分區，也未免除變更的法定程序。",
    "optionExplanations": [
      "條文特別要求處理不再需要的公共設施用地。",
      "沒有授權地主單方面更改分區或跳過程序。",
      "正確：確認已非必要後，應循計畫程序變更使用。",
      "不能從條文推出一定變更為住宅區。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第26條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第26條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=26",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-108",
    "slug": "law",
    "source": "original",
    "questionNo": 108,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市計畫迅行變更與防災",
    "question": "專業調查確認，都市計畫若不儘速調整可能發生重大災害，但事故尚未發生。依《都市計畫法》第27條第1項，何者正確？",
    "options": [
      "必須等重大災害已發生並造成損壞。",
      "須先等下一次定期通盤檢討。",
      "以公益為由可不遵守任何法定變更程序。",
      "預防重大災害是法定事由，應視實際情況迅行變更。"
    ],
    "answer": 3,
    "solution": "第27條第1項把災害造成損壞和預防重大災害分為兩個事由。為避免重大災害而確有變更必要，即使未發生事故，也不需只等待定期檢討；須依實際情形迅行處理，並遵守適用的法定程序。",
    "explanation": "第27條第1項把災害造成損壞和預防重大災害分為兩個事由。為避免重大災害而確有變更必要，即使未發生事故，也不需只等待定期檢討；須依實際情形迅行處理，並遵守適用的法定程序。",
    "optionExplanations": [
      "把災後損壞當作唯一事由，漏了第2款預防規定。",
      "迅行變更不以定期通盤檢討的時間為前提。",
      "加速處理不能推導為免除所有程序。",
      "正確：符合第2款，且仍須依實際情況辦理。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "全國法規資料庫：都市計畫法第27條；依 2026-12-08 核對版本，自編考試練習非個案法律意見。",
    "explanationSources": [
      {
        "title": "全國法規資料庫：都市計畫法第27條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070001&flno=27",
        "version": "2026-12-08 查核"
      },
      {
        "title": "全國法規資料庫：都市計畫法沿革",
        "url": "https://law.moj.gov.tw/LawClass/LawHistory.aspx?pcode=D0070001"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-153",
    "slug": "environment",
    "source": "original",
    "questionNo": 153,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "滯洪與連續方程",
    "question": "一座滯洪池原有12 m³蓄水，接下來10分鐘入流量維持45 L/s、出流量20 L/s。容量足夠且忽略溢流、蒸發及入滲，十分鐘後蓄水多少？",
    "options": [
      "27 m³",
      "15 m³",
      "39 m³",
      "51 m³"
    ],
    "answer": 0,
    "solution": "淨流入為45−20＝25 L/s。10分鐘為600秒，故增加15,000 L＝15 m³。加上初始的12 m³，最後為27 m³。先確認題目所問的是最後總量，不是期間內的淨增量。",
    "explanation": "淨流入為45−20＝25 L/s。10分鐘為600秒，故增加15,000 L＝15 m³。加上初始的12 m³，最後為27 m³。先確認題目所問的是最後總量，不是期間內的淨增量。",
    "optionExplanations": [
      "正確：先計淨增加量，再加原蓄水。",
      "這是淨增加量，漏加12 m³。",
      "原量加上27 m³入流，卻未扣12 m³出流。",
      "把入流27和出流12均當成增加量，再加原量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：蓄水與流量連續方程",
        "url": "https://www.fhwa.dot.gov/engineering/hydraulics/pubs/hif24007.pdf#page=255"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-154",
    "slug": "environment",
    "source": "original",
    "questionNo": 154,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內熱舒適與操作溫度",
    "question": "某座位空氣溫度26°C、平均輻射溫度22°C，題設分別以對流係數3與輻射係數5 W/(m²·K)對兩者加權。此位置的操作溫度約為何？",
    "options": [
      "24.0°C",
      "23.5°C",
      "24.5°C",
      "26.0°C"
    ],
    "answer": 1,
    "solution": "操作溫度以對流與輻射的換熱係數加權：(3×26＋5×22)÷(3＋5)＝188÷8＝23.5°C。輻射權重較大，答案理應較靠近22°C，而不是偏向26°C。",
    "explanation": "操作溫度以對流與輻射的換熱係數加權：(3×26＋5×22)÷(3＋5)＝188÷8＝23.5°C。輻射權重較大，答案理應較靠近22°C，而不是偏向26°C。",
    "optionExplanations": [
      "把係數視為相等才會得到24°C。",
      "正確：分別給空氣及平均輻射溫度3與5的權重。",
      "把兩種換熱係數對調，錯誤偏向較暖空氣。",
      "只用空氣溫度，漏掉人體與環境的輻射換熱。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Standard 55 附錄：操作溫度係數",
        "url": "https://www.ashrae.org/file%20library/technical%20resources/standards%20and%20guidelines/standards%20addenda/55_2010_i_k_l_m_n_r_final_07092013.pdf#page=19"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-155",
    "slug": "environment",
    "source": "original",
    "questionNo": 155,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "風機比功率與現場查驗",
    "question": "一組平衡機械通風設備的送風與排風均為1,500 L/s，兩台風機含驅動器的實測電輸入為1,800 W及900 W。若整組風機比功率定義為兩台電輸入和除以送風量，結果是？",
    "options": [
      "0.6 W/(L/s)",
      "1.2 W/(L/s)",
      "1.8 W/(L/s)",
      "0.9 W/(L/s)"
    ],
    "answer": 2,
    "solution": "指定的系統邊界包含兩台風機，所以電輸入合計2,700 W。除以1,500 L/s得1.8 W/(L/s)。送入與排出是同一平衡通風量的兩端；本題的分母定義沒有要求把它們相加。",
    "explanation": "指定的系統邊界包含兩台風機，所以電輸入合計2,700 W。除以1,500 L/s得1.8 W/(L/s)。送入與排出是同一平衡通風量的兩端；本題的分母定義沒有要求把它們相加。",
    "optionExplanations": [
      "只用900 W，漏掉送風機。",
      "只用1,800 W，漏掉排風機。",
      "正確：使用兩台功率和及指定的送風量。",
      "把送風與排風都計進分母，不符合定義。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UK government：Approved Document L，Specific Fan Power",
        "url": "https://assets.publishing.service.gov.uk/media/6a9a8db2df4246cf45e46934/Approved_Document_L__Volume_2_Buildings_other_than_dwellings.pdf#page=64"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-156",
    "slug": "environment",
    "source": "original",
    "questionNo": 156,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調冷凝水排放",
    "question": "拉風式空調箱的凝結水盤位於風機上游的負壓區。排水管沒有雜物、坡度正常，但未依設備細部配置水封，運轉時排水口吸氣且盤中積水。何者最應查驗？",
    "options": [
      "接上更大的無水封開口。",
      "封死出水管等待蒸發。",
      "只換一台更大的風機。",
      "按工作負壓與設備要求核對水封，驗證運轉中能排水。"
    ],
    "answer": 3,
    "solution": "排水口位於負壓區時，若水封不能抵抗該壓差，空氣可能沿管被吸入，阻礙排水。應依設備要求核對管路與水封尺寸，並實測風機運轉時的排水；停機可排不代表運轉也可排。",
    "explanation": "排水口位於負壓區時，若水封不能抵抗該壓差，空氣可能沿管被吸入，阻礙排水。應依設備要求核對管路與水封尺寸，並實測風機運轉時的排水；停機可排不代表運轉也可排。",
    "optionExplanations": [
      "加大無水封的開口仍可吸氣。",
      "封住出水口就無從正常排水。",
      "功率更大的風機沒有消除水封與壓差問題。",
      "正確：依負壓與水封的壓力條件查驗，正對應現象。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Trane：空調箱負壓凝結水排水細部",
        "url": "https://www.trane.com/getyourliterature/downLoad.aspx?LON=CLCH-SVX03C-EN&OID=1372430&creditjobNbr=W106858#page=50"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-157",
    "slug": "environment",
    "source": "original",
    "questionNo": 157,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調熱回收型變冷媒流量",
    "question": "辦公樓過渡季核心區需冷房、外圍區同時需暖房。選用可同時供冷供暖的熱回收型VRF，且負荷和系統條件可用回收模式。其主要優點是？",
    "options": [
      "把部分冷房區移出的熱經冷媒系統供給暖房區。",
      "全棟同一時間只能供冷或供暖。",
      "先停掉冷房，再開始回收暖房。",
      "直接把冷房區的回風送入暖房區以取代冷媒。"
    ],
    "answer": 0,
    "solution": "具熱回收能力的系統可使不同室內機在適當工況同時供冷、供暖，冷房區移出的部分熱可經冷媒迴路供暖房區使用，減少從戶外取熱或向戶外排熱的需求，但系統仍需耗電。",
    "explanation": "具熱回收能力的系統可使不同室內機在適當工況同時供冷、供暖，冷房區移出的部分熱可經冷媒迴路供暖房區使用，減少從戶外取熱或向戶外排熱的需求，但系統仍需耗電。",
    "optionExplanations": [
      "正確：利用同時發生的兩類負荷移轉熱量。",
      "題設型式可同時執行兩種模式。",
      "停止冷房後無法在題示條件下同時提供回收熱源。",
      "此為冷媒移轉熱，不以兩區空氣直接混合實現。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE / 美國能源部：VRF同時供冷供暖",
        "url": "https://www1.eere.energy.gov/buildings/appliance_standards/pdfs/ashrae_presentation_nopr.pdf#page=32"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-158",
    "slug": "environment",
    "source": "original",
    "questionNo": 158,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內照明與人臉辨識",
    "question": "服務櫃台水平桌面照度合格，但服務人員與訪客面對面時難以辨識表情。要檢查臉部直接受光不足，最適合補測何項？",
    "options": [
      "只測桌面水平照度。",
      "在臉部代表高度依面向方向測垂直照度。",
      "只測整層照明消耗的總瓦數。",
      "只核對燈具相關色溫。"
    ],
    "answer": 1,
    "solution": "照度是相對於受光面描述的。水平桌面並不能代表近似垂直的人臉，所以可依交談位置、代表高度及面向量測垂直照度，再評估配光、陰影與背景。題目沒有假設所有場合都適用同一照度門檻。",
    "explanation": "照度是相對於受光面描述的。水平桌面並不能代表近似垂直的人臉，所以可依交談位置、代表高度及面向量測垂直照度，再評估配光、陰影與背景。題目沒有假設所有場合都適用同一照度門檻。",
    "optionExplanations": [
      "方向不同，水平量測不能代替實際臉部受光。",
      "正確：量測平面與位置符合交談時的人臉受光問題。",
      "耗電不能反推出某位置、某方向接到的光。",
      "色溫反映色調，不反映此處入射光量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "IES：辦公照明與垂直照度",
        "url": "https://ies.org/fires/circadian-lighting-in-offices-feasibility-boundaries-and-design-trade-offs/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-159",
    "slug": "environment",
    "source": "original",
    "questionNo": 159,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內聲學與曲面聚焦",
    "question": "表演廳後方硬質凹曲面使反射聲在觀眾席局部集中，該處座位的反射格外強。要針對聚焦而非提高整室音量，何種改善最合理？",
    "options": [
      "保留原幾何並增加其反射能量，讓反射自然平均。",
      "只提高擴音輸出。",
      "調整問題曲面幾何或散射、吸音，再測受影響座位。",
      "只提高外牆隔音。"
    ],
    "answer": 2,
    "solution": "特定聲源和座位位置下，硬質凹曲面會使反射路徑局部集中。修改幾何或增加有針對性的散射、局部吸收能改變不利的反射；驗證時應量測受影響座位，而不能只看全室平均音量。",
    "explanation": "特定聲源和座位位置下，硬質凹曲面會使反射路徑局部集中。修改幾何或增加有針對性的散射、局部吸收能改變不利的反射；驗證時應量測受影響座位，而不能只看全室平均音量。",
    "optionExplanations": [
      "維持原聚焦幾何及增加反射可能加重問題。",
      "擴音輸出不能取消問題表面造成的路徑。",
      "正確：針對聚焦來源改變反射方向或減少其能量。",
      "室內反射並非鄰室透聲，外牆隔音不直接處理聚焦。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Penn State：McKinnon Theater凹曲面反射實錄",
        "url": "https://www.acs.psu.edu/drussell/Demos/McKinnon/McKinnon.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-160",
    "slug": "environment",
    "source": "original",
    "questionNo": 160,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "室內空氣品質與土壤氣體",
    "question": "既有首層地坪經調查確認，主要氡源為板下土壤氣體。專業方考慮主動式板下減壓，哪項描述最符合其控制原理？",
    "options": [
      "令室內比板下更低壓。",
      "只用一般懸浮粒子濾網便可代替源頭控制。",
      "提高板下壓力，把土壤氣體由裂縫推進室內。",
      "使板下集氣區相對室內為負壓，透過獨立路徑排到適當室外位置。"
    ],
    "answer": 3,
    "solution": "主動板下減壓用低壓集氣區攔截地盤中的土壤氣體，並由專用路徑抽排以減少其經地坪縫隙進入室內。這不是刻意將室內變為更低壓，也不是以粒子濾網除氡；完成後仍要依適用程序驗證效果。",
    "explanation": "主動板下減壓用低壓集氣區攔截地盤中的土壤氣體，並由專用路徑抽排以減少其經地坪縫隙進入室內。這不是刻意將室內變為更低壓，也不是以粒子濾網除氡；完成後仍要依適用程序驗證效果。",
    "optionExplanations": [
      "會增加把土壤氣體吸進室內的風險，壓力方向相反。",
      "一般粒子濾網不能取代對氡氣入口的控制。",
      "較高板下壓力可能推動氣體進入室內。",
      "正確：板下減壓與專用排放路徑，對應源頭控制。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國EPA：主動式板下抽氣與氡氣減量",
        "url": "https://19january2021snapshot.epa.gov/sites/static/files/2016-12/documents/2016_consumers_guide_to_radon_reduction.pdf#page=12"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-141",
    "slug": "construction",
    "source": "original",
    "questionNo": 141,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工放樣與矩形對角",
    "question": "矩形機房兩條相鄰施工控制邊的設計水平長度為9.00 m和12.00 m。兩邊已量定，現要用連接兩遠端點的對角線檢查直角，設計水平長度應為何？",
    "options": [
      "15.00 m",
      "21.00 m",
      "10.50 m",
      "3.00 m"
    ],
    "answer": 0,
    "solution": "矩形兩鄰邊互相垂直，遠端點間形成直角三角形的斜邊。由畢氏定理得√(9²＋12²)＝√225＝15.00 m。現場應採相同的水平基準，並依要求容許差及其他控制點一併檢查。",
    "explanation": "矩形兩鄰邊互相垂直，遠端點間形成直角三角形的斜邊。由畢氏定理得√(9²＋12²)＝√225＝15.00 m。現場應採相同的水平基準，並依要求容許差及其他控制點一併檢查。",
    "optionExplanations": [
      "正確：兩垂直邊長平方和再開根號。",
      "21是兩邊相加的折線路徑。",
      "10.50是算術平均，未反映兩邊夾角。",
      "3是兩邊長差，斜邊不會比任一直角邊短。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國海軍工程訓練教材：放樣及對角校核",
        "url": "https://www.govinfo.gov/content/pkg/GOVPUB-W-03a728f32b526bcf223e31931ff1c3b2/pdf/GOVPUB-W-03a728f32b526bcf223e31931ff1c3b2.pdf#page=127"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-142",
    "slug": "construction",
    "source": "original",
    "questionNo": 142,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "瀝青鋪面黏層估算",
    "question": "已稀釋乳化瀝青噴灑0.48 kg/m²，按質量含75%原乳化瀝青、25%另加水；原乳化瀝青中有60%最後殘留為瀝青。假設水分均蒸發且無飛散，殘留瀝青質量為何？",
    "options": [
      "0.288 kg/m²",
      "0.216 kg/m²",
      "0.360 kg/m²",
      "0.480 kg/m²"
    ],
    "answer": 1,
    "solution": "先扣稀釋另加的水，未稀釋乳化瀝青是0.48×0.75＝0.36 kg/m²。再以原乳化液的殘留比率計算0.36×0.60＝0.216 kg/m²，因此不能將噴灑濕重直接等同有效瀝青量。",
    "explanation": "先扣稀釋另加的水，未稀釋乳化瀝青是0.48×0.75＝0.36 kg/m²。再以原乳化液的殘留比率計算0.36×0.60＝0.216 kg/m²，因此不能將噴灑濕重直接等同有效瀝青量。",
    "optionExplanations": [
      "只算殘留比率，漏扣後加稀釋水。",
      "正確：先扣另加水，再算原乳化液的殘留量。",
      "仍含原乳化瀝青的水分。",
      "是還未扣除任何水分的噴灑量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：黏層殘留瀝青量",
        "url": "https://www.fhwa.dot.gov/pavement/asphalt/pubs/hif16017.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-143",
    "slug": "construction",
    "source": "original",
    "questionNo": 143,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工吊索與角度",
    "question": "理想靜態吊裝時，重60 kN的構件由兩根對稱直吊索吊起，各索和水平線夾30°。忽略吊索重、衝擊及偏心，只求單根張力的力學值，不作為吊具額定承載判定。張力為何？",
    "options": [
      "30 kN",
      "34.6 kN",
      "60 kN",
      "120 kN"
    ],
    "answer": 2,
    "solution": "對稱時各索水平分力互相抵銷，垂直分力各負擔一半重力，即T sin30°＝30 kN。由於角度由水平線量起，T＝30÷0.5＝60 kN。這只是平衡需求，實際設備與吊具應依法及依核准起重計畫另行檢核。",
    "explanation": "對稱時各索水平分力互相抵銷，垂直分力各負擔一半重力，即T sin30°＝30 kN。由於角度由水平線量起，T＝30÷0.5＝60 kN。這只是平衡需求，實際設備與吊具應依法及依核准起重計畫另行檢核。",
    "optionExplanations": [
      "只算單索垂直分力，並非索力。",
      "把30°當成與鉛直線的角度。",
      "正確：兩索各提供30 kN垂直分力，單索60 kN。",
      "將兩根索的張力大小相加，不是單根。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "OSHA：吊索角度與雙索示意",
        "url": "https://www.osha.gov/safe-sling-use/tables-figures"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-144",
    "slug": "construction",
    "source": "original",
    "questionNo": 144,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "新拌混凝土的代表性抽樣",
    "question": "預拌車到場，核准的一般驗收抽樣法要求取得有代表性的複合樣。工班只打算從第一股出料舀一小勺，再分裝多份。何者適當？",
    "options": [
      "同一小勺分裝就等同不同卸料時段的部分樣。",
      "製作試體的數量夠即可，不須考慮樣品代表性。",
      "挑外觀最均勻的一小勺而不用按程序抽樣。",
      "依程序在適用的卸料階段取各部分樣，再合成複合樣。"
    ],
    "answer": 3,
    "solution": "複合樣要讓受測材料能較好反映該批交付混凝土。按核准程序在適用卸料階段取各部分樣後合併，再依規定製作試體。將同一個局部樣本分成多份不能消除原來的取樣偏差。",
    "explanation": "複合樣要讓受測材料能較好反映該批交付混凝土。按核准程序在適用卸料階段取各部分樣後合併，再依規定製作試體。將同一個局部樣本分成多份不能消除原來的取樣偏差。",
    "optionExplanations": [
      "分裝沒有增加取樣時段或材料來源。",
      "增加同一部分樣的試體數不能修正偏差。",
      "按外觀挑選反而引入選樣偏差，且未遵守程序。",
      "正確：先按規定取得有代表性的複合樣，再製備試體。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASTM C172/C172M：新拌混凝土採樣",
        "url": "https://store.astm.org/standards/c172_c172m"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-145",
    "slug": "construction",
    "source": "original",
    "questionNo": 145,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "噴凝土回彈料處置",
    "question": "噴凝土試作時，部分料粒撞到受噴面後落地。工班擬將回彈料混回待噴材料，或填入即將被覆蓋的牆角。對正式構件而言，何者適當？",
    "options": [
      "清除回彈料，不混回或埋入正式構件。",
      "只放到隱蔽角落就不影響品質。",
      "只要地面乾淨，回彈料便完全等同原配比。",
      "把回彈料直接取代任何核准原料。"
    ],
    "answer": 0,
    "solution": "回彈料是在衝擊後未附著的部分材料，其粗粒料與漿體比例可能已不同於原配比，也可能受污染。埋在後續噴層下會形成不均勻區域，應依核准工法移除，不視為等效的噴料。",
    "explanation": "回彈料是在衝擊後未附著的部分材料，其粗粒料與漿體比例可能已不同於原配比，也可能受污染。埋在後續噴層下會形成不均勻區域，應依核准工法移除，不視為等效的噴料。",
    "optionExplanations": [
      "正確：排除回彈料以避免夾層或局部品質降低。",
      "看不見不等於材料符合要求。",
      "回彈本身就可能改變漿體和骨材比例。",
      "即使骨材比例偏多，也不符合任意替代的條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "American Shotcrete Association：回彈料與不可再使用",
        "url": "https://shotcrete.org/wp-content/uploads/2020/03/2016SummerShotcreteEMag.pdf#page=30"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-146",
    "slug": "construction",
    "source": "original",
    "questionNo": 146,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鄰房施工振動紀錄",
    "question": "工程將在既有老屋旁打樁，開工前已發現若干裂縫。哪項可同時留下既有屋況及施工期間的振動查核資料？",
    "options": [
      "只在完工後拍照，依照片推算打樁的瞬時振動。",
      "開工前留下定位現況紀錄，施工中按核准計畫記錄振動並對照作業時段。",
      "只記每天打樁支數，作為鄰房振動值。",
      "只在開工前拍照，不留施工中量測及時間紀錄。"
    ],
    "answer": 1,
    "solution": "開工前的定位、照片及裂縫紀錄建立既有狀態；施工期間的監測讀值與作業時序提供振動實測依據。兩者都需要，且可比對事件在時間上是否相符，但不能單靠時間重合就判定因果。",
    "explanation": "開工前的定位、照片及裂縫紀錄建立既有狀態；施工期間的監測讀值與作業時序提供振動實測依據。兩者都需要，且可比對事件在時間上是否相符，但不能單靠時間重合就判定因果。",
    "optionExplanations": [
      "完工照無法補回施工前基線或實測振動時程。",
      "正確：前測與施工中量測分別對應兩個查核目的。",
      "每日工作量不等於傳到鄰房的實測振動。",
      "只有開工前紀錄，沒有施工期量測。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：打樁施工現況調查及振動監測",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/gec12/nhi16009_v1.pdf#page=109"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-147",
    "slug": "construction",
    "source": "original",
    "questionNo": 147,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "非鐵磁銲道表面檢測",
    "question": "清潔可接近的非鐵磁性鋁合金銲道，需由合格人員依核准程序查找開口至表面的微裂紋，不追查深埋缺陷。哪項方法直接適用？",
    "options": [
      "以磁粒尋找鋁合金裂紋漏磁。",
      "只量鋁材厚度判定裂紋。",
      "液體滲透檢測，利用表面開口內的滲透液顯像。",
      "用油漆乾膜厚度計量測裂紋長度和深度。"
    ],
    "answer": 2,
    "solution": "在清潔且非多孔的表面，滲透液可進入開口缺陷，去除表面多餘液體並顯像後可辨認指示。它不要求材料具鐵磁性，適用題設的鋁合金表面；不能藉此判定深部未開口處沒有缺陷。",
    "explanation": "在清潔且非多孔的表面，滲透液可進入開口缺陷，去除表面多餘液體並顯像後可辨認指示。它不要求材料具鐵磁性，適用題設的鋁合金表面；不能藉此判定深部未開口處沒有缺陷。",
    "optionExplanations": [
      "磁粒需適用的鐵磁材料，不符題設。",
      "厚度量測不能直接顯示表面微裂紋。",
      "正確：方法吻合材料和缺陷種類。",
      "乾膜厚度不是裂紋指示。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：液體滲透表面檢測程序",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/ltbp/16007/038.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-148",
    "slug": "construction",
    "source": "original",
    "questionNo": 148,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "給水壓力管的試驗介質",
    "question": "某PE給水管工程已核准依指定程序做水壓試驗。取水延誤，工班想直接用壓縮空氣做到相同錶壓。就這項施工決策，何者適當？",
    "options": [
      "同錶壓就自動等效，可以直接改用。",
      "縮短充氣時間即可視為等效。",
      "使用普通通風機且不量壓力，更能證明管路耐壓。",
      "不能自行替換，應依管材、適用規範及核准程序評估。"
    ],
    "answer": 3,
    "solution": "水和壓縮氣體的可壓縮性不同。同一錶壓下，失效時釋放能量的風險與試驗判讀條件可不同，不能以取得材料是否方便來決定換介質。應依指定的PE壓力管試驗方法及專業核准程序處理。",
    "explanation": "水和壓縮氣體的可壓縮性不同。同一錶壓下，失效時釋放能量的風險與試驗判讀條件可不同，不能以取得材料是否方便來決定換介質。應依指定的PE壓力管試驗方法及專業核准程序處理。",
    "optionExplanations": [
      "相同錶壓不能證明風險或判讀方式相同。",
      "時間較短並不證明安全或等效。",
      "沒有合規的控制壓力及方法就不能完成指定試驗。",
      "正確：材料、風險與方法需經核對，不能自行改動。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Plastics Pipe Institute：PE壓力管試驗指引",
        "url": "https://www.plasticpipe.org/MunicipalIndustrial/MunicipalAdvisoryBoard/Navigation/Connection-Menu/Pressure-Testing.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-157",
    "slug": "structure",
    "source": "original",
    "questionNo": 157,
    "year": 0,
    "subject": "建築結構",
    "chapter": "梁的溫差與自由曲率",
    "question": "一根均質直梁深0.30 m，頂底面溫度變化差的大小為30 K，沿梁深呈線性分布，沿梁長一致。線膨脹係數12×10⁻⁶/K。題設梁可自由伸縮及彎曲，採小變形平截面假設，忽略其他作用。自由熱曲率大小為何？",
    "options": [
      "0.00120 m⁻¹",
      "0 m⁻¹",
      "0.00036 m⁻¹",
      "0.00060 m⁻¹"
    ],
    "answer": 0,
    "solution": "上下緣要自由變形的軸向應變差為αΔT＝12×10⁻⁶×30＝0.00036。平截面下兩緣應變差為曲率乘全梁深，因此曲率大小為0.00036÷0.30＝0.00120 m⁻¹。均勻的平均溫升另外造成整體伸縮，造成彎曲的是厚度方向梯度。",
    "explanation": "上下緣要自由變形的軸向應變差為αΔT＝12×10⁻⁶×30＝0.00036。平截面下兩緣應變差為曲率乘全梁深，因此曲率大小為0.00036÷0.30＝0.00120 m⁻¹。均勻的平均溫升另外造成整體伸縮，造成彎曲的是厚度方向梯度。",
    "optionExplanations": [
      "正確：正確，以應變差除以上下緣的實際間距。",
      "無外部拘束不表示不能自由彎曲；梯度本身即可造成曲率。",
      "此為上下緣應變差，尚未除以梁深，且應變無量綱。",
      "相當於把兩極緣的30 K差值減半卻仍除以全梁深。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW｜線性溫度梯度下的自由熱曲率",
        "url": "https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/581776107f756980c212f5284766070c_hw2.pdf#page=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-158",
    "slug": "structure",
    "source": "original",
    "questionNo": 158,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼梁初降伏與塑性抗彎",
    "question": "一實心矩形鋼梁，截面寬60 mm、深100 mm，降伏應力250 MPa，採理想彈塑性，在強軸純彎曲下無挫屈且忽略應變硬化。完全塑化的彎矩Mp為多少？",
    "options": [
      "25.0 kN·m",
      "37.5 kN·m",
      "75.0 kN·m",
      "18.75 kN·m"
    ],
    "answer": 1,
    "solution": "對稱實心矩形全部塑化時，上下半截面分別形成均勻壓應力及拉應力，單側力是250×60×50＝750,000 N，其兩個形心距離為50 mm。力偶彎矩為750,000×50＝37,500,000 N·mm＝37.5 kN·m。初降伏則使用彈性截面模數，值較小。",
    "explanation": "對稱實心矩形全部塑化時，上下半截面分別形成均勻壓應力及拉應力，單側力是250×60×50＝750,000 N，其兩個形心距離為50 mm。力偶彎矩為750,000×50＝37,500,000 N·mm＝37.5 kN·m。初降伏則使用彈性截面模數，值較小。",
    "optionExplanations": [
      "25.0是用彈性截面模數求得最外纖維初降伏的彎矩。",
      "正確：正確，使用兩個半截面塑性應力塊形成的內力偶。",
      "把力偶臂誤設為截面全深100 mm。",
      "此值只計一半應力塊對中性軸的力矩，漏了另一半。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Purdue Engineering｜矩形鋼斷面的塑性彎矩",
        "url": "https://web.ics.purdue.edu/~jhunjhu0/Steel%20Design/Lecture%209%20beams%201.pdf#page=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-159",
    "slug": "structure",
    "source": "original",
    "questionNo": 159,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構振動與阻尼比",
    "question": "某理想單自由度線性黏性阻尼模型，質量400 kg、彈簧勁度10,000 N/m、黏滯係數600 N·s/m。採阻尼比為實際黏滯係數除以臨界黏滯係數。阻尼比為何？",
    "options": [
      "0.30",
      "0.60",
      "0.15",
      "1.50"
    ],
    "answer": 2,
    "solution": "臨界黏滯係數c_cr＝2√(km)＝2√(10,000×400)＝4,000 N·s/m。阻尼比ζ＝600÷4,000＝0.15，是無量綱數值，亦即臨界阻尼的15%。這是用實際黏滯係數算阻尼比，與自由振動峰值的對數遞減率不是同一數值。",
    "explanation": "臨界黏滯係數c_cr＝2√(km)＝2√(10,000×400)＝4,000 N·s/m。阻尼比ζ＝600÷4,000＝0.15，是無量綱數值，亦即臨界阻尼的15%。這是用實際黏滯係數算阻尼比，與自由振動峰值的對數遞減率不是同一數值。",
    "optionExplanations": [
      "少用了臨界黏滯係數中的係數2，因而高估一倍。",
      "0.60相當於把600除以1,000，但臨界值由質量和勁度推得為4,000。",
      "正確：正確，實際黏滯係數經臨界值正規化後為15%。",
      "1.50代表150%臨界阻尼，小數點錯了一位。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW｜黏滯阻尼比",
        "url": "https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/eda60f1dbd47e4c1b1786f5c02cf9ee8_MIT2_72s09_lec16.pdf#page=15"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-160",
    "slug": "structure",
    "source": "original",
    "questionNo": 160,
    "year": 0,
    "subject": "建築結構",
    "chapter": "高樓風振與調諧質量阻尼",
    "question": "一高樓在服務風作用下第一側向振態主導樓頂加速度。設計在頂層設被動調諧質量阻尼器，且活動質量與樓板之間可相對移動。何者最符合基本原理？",
    "options": [
      "把副質量與樓板完全鎖住，不需彈性或阻尼，便有相同的調諧行為。",
      "將副質量固有頻率任意設得遠高於主要振態，效益必然不變。",
      "主要靠增加全棟靜力承載強度減少所有振態加速度。",
      "把副系統調在目標振態附近，藉相對運動交換並耗散部分振動能量。"
    ],
    "answer": 3,
    "solution": "調諧質量阻尼器是副質量、彈性與阻尼構成的被動系統。當針對主要振態選擇調諧，副質量可相對主結構移動，使部分振動能量轉入副系統並耗散；效益與頻率接近程度、阻尼、質量及行程有關，不能推論所有振態同幅改善。",
    "explanation": "調諧質量阻尼器是副質量、彈性與阻尼構成的被動系統。當針對主要振態選擇調諧，副質量可相對主結構移動，使部分振動能量轉入副系統並耗散；效益與頻率接近程度、阻尼、質量及行程有關，不能推論所有振態同幅改善。",
    "optionExplanations": [
      "鎖住相對變形便失去題示的調諧元件工作機制。",
      "調諧偏離主要振態，不能保證有原本的改善。",
      "它主要改變振動反應，並非以增加全棟靜力強度作為耗能原理。",
      "正確：正確，以目標振態為中心調整副系統並藉相對運動耗能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST NEHRP｜建築調諧質量阻尼器",
        "url": "https://nehrpsearch.nist.gov/static/files/NIST/PB97132054.pdf#page=51"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-161",
    "slug": "structure",
    "source": "original",
    "questionNo": 161,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土彎曲破壞順序",
    "question": "兩根鋼筋混凝土梁都已排除剪力、錨定與其他先行破壞。單調增加正彎矩時，甲梁先出現受拉鋼筋降伏，再隨變形增大至受壓混凝土壓碎；乙梁受壓混凝土壓碎時，受拉鋼筋尚未達降伏。何者合理？",
    "options": [
      "甲一般較有彎曲變形能力，乙的壓碎先行通常較不利於韌性。",
      "乙較具韌性，原因是受拉鋼筋未降伏便沒有任何破壞風險。",
      "只要最後有混凝土壓碎，兩梁的變形能力與破壞歷程完全相同。",
      "甲有受拉鋼筋降伏，所以在題設下必然是剪力破壞。"
    ],
    "answer": 0,
    "solution": "比較彎曲控制的梁，受拉鋼筋先降伏，通常可在混凝土壓碎前多發展一段曲率與位移；若混凝土先壓碎且拉筋尚未降伏，塑性變形發展較受限。這是依題設比較受彎歷程，不可直接外推為任何配置的整體耐震性能。",
    "explanation": "比較彎曲控制的梁，受拉鋼筋先降伏，通常可在混凝土壓碎前多發展一段曲率與位移；若混凝土先壓碎且拉筋尚未降伏，塑性變形發展較受限。這是依題設比較受彎歷程，不可直接外推為任何配置的整體耐震性能。",
    "optionExplanations": [
      "正確：正確，利用降伏和壓碎的先後判別相對的變形能力。",
      "混凝土壓碎本身便是重要失效，拉筋不降伏不是安全保證。",
      "即使最後都壓碎，之前是否已有拉筋塑性變形仍影響韌性。",
      "拉筋降伏屬彎曲歷程，題設也已排除剪力先行破壞。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI｜混凝土梁拉應變與韌性",
        "url": "https://www.concrete.org/Portals/0/Files/PDF/Previews/sp1711v1.pdf#page=13"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-162",
    "slug": "structure",
    "source": "original",
    "questionNo": 162,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼結構螺栓接頭與滑移",
    "question": "對某承受服務循環荷載的搭接鋼板，設計明確要求指定服務荷載下不得發生板間滑移。某人提議只檢查螺栓桿剪力與孔壁承壓，且允許先滑移到孔壁貼合再傳力。何者合理？",
    "options": [
      "只要孔壁承壓能力足夠，就等於服務荷載下無滑移。",
      "須檢查指定條件下的抗滑性能；不能用容許先貼孔的承壓機制證明不滑移。",
      "板間抗滑只取決於鋼板抗拉強度，與接觸面或螺栓夾力無關。",
      "先發生明顯相對滑移是驗證符合不滑移要求的必要步驟。"
    ],
    "answer": 1,
    "solution": "承壓型傳力主要靠螺栓剪力和孔壁接觸，可能先消耗孔隙而產生板間相對滑移。題目另訂服務荷載下不滑移，就要按實際接觸面與螺栓夾緊力等檢查抗滑；承壓或其他強度極限狀態仍不能因抗滑查核而忽略。",
    "explanation": "承壓型傳力主要靠螺栓剪力和孔壁接觸，可能先消耗孔隙而產生板間相對滑移。題目另訂服務荷載下不滑移，就要按實際接觸面與螺栓夾緊力等檢查抗滑；承壓或其他強度極限狀態仍不能因抗滑查核而忽略。",
    "optionExplanations": [
      "承壓能力是另一個極限狀態，不能證明到達承壓前沒有位移。",
      "正確：正確，區分服務抗滑需求與接觸後的強度傳力。",
      "接觸面的抗滑特性與接頭夾緊力直接影響抗滑。",
      "明顯相對滑移與服務不滑移目標相反，不能當作達標條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜抗滑移與承壓型接合",
        "url": "https://www.aisc.org/modern-steel/news/top-10-faqs-about-the-manual-2016-specification-part-one/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-163",
    "slug": "structure",
    "source": "original",
    "questionNo": 163,
    "year": 0,
    "subject": "建築結構",
    "chapter": "連續鋼梁負彎矩區的側向穩定",
    "question": "一連續工字鋼梁中間支承附近承受負彎矩。設計僅確認上翼板與樓板的連接，尚未證實該組合能提供下翼板所需拘束或截面扭轉拘束。只就側向扭轉挫屈，何者合理？",
    "options": [
      "負彎矩區一定是上翼板受壓，直接沿用跨中正彎矩區判讀即可。",
      "只要上翼板有接觸樓板，無論連接如何必然沒有側向扭轉挫屈。",
      "負彎矩區下翼板受壓，須依有效的側向或扭轉拘束檢核其穩定，不能只確認上翼板就結案。",
      "若改用更高降伏強度的鋼材，就可以不看任何側向支承。"
    ],
    "answer": 2,
    "solution": "在常用正負彎矩約定下，負彎矩使下翼板受壓、上翼板受拉。側向扭轉挫屈涉及受壓側移與截面轉動；上翼板連接有時可能提供有利拘束，但必須證明其有效程度，並反映在負彎矩區的穩定檢核。本題未把上翼板連接自動定義為完整拘束。",
    "explanation": "在常用正負彎矩約定下，負彎矩使下翼板受壓、上翼板受拉。側向扭轉挫屈涉及受壓側移與截面轉動；上翼板連接有時可能提供有利拘束，但必須證明其有效程度，並反映在負彎矩區的穩定檢核。本題未把上翼板連接自動定義為完整拘束。",
    "optionExplanations": [
      "將中間支點負彎矩區的壓側與正彎矩區對調。",
      "單靠接觸或未證實的連接性質，不能保證壓翼板穩定。",
      "正確：正確，先找壓翼板，再確認模型允許採用何種穩定拘束。",
      "提高材料強度不會自動解除構件穩定問題。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜負彎矩區下翼板受壓",
        "url": "https://www.aisc.org/media/kzzhsbus/b913_sbdh_chapter13.pdf#page=22"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-164",
    "slug": "structure",
    "source": "original",
    "questionNo": 164,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震分析與偶然扭轉",
    "question": "某樓層模型的質心與剛心在水平面上重合，模型無固有偏心。審查仍要求按適用規範檢核偶然偏心。本題不問規範規定的偏心百分比。要求的力學理由何者合理？",
    "options": [
      "只要質心與剛心重合，所有地震下便必然完全沒有扭轉。",
      "偶然偏心等同已知實測偏心，只有量到確定誤差才可分析。",
      "偶然扭轉是重力梁的固定端彎矩，和樓層水平力無關。",
      "可用假設的偏心情況反映質量、勁度等不確定性，無名義偏心仍可能需要此檢核。"
    ],
    "answer": 3,
    "solution": "固有扭轉由模型中已知的質量或勁度偏心等引致，偶然扭轉則以規定的分析擾動反映未精確掌握的分布、空間反應等。即使名義上兩中心重合，也不表示這些不確定性消失；實際規範的位移或荷載處理方式仍另按適用條件檢核。",
    "explanation": "固有扭轉由模型中已知的質量或勁度偏心等引致，偶然扭轉則以規定的分析擾動反映未精確掌握的分布、空間反應等。即使名義上兩中心重合，也不表示這些不確定性消失；實際規範的位移或荷載處理方式仍另按適用條件檢核。",
    "optionExplanations": [
      "重合只能說名義模型的此項固有偏心為零，不能排除實體反應。",
      "偶然偏心不是只能套入可量測的單一實際偏差。",
      "樓板平面內水平地震作用與假設偏心才是本題相關因素。",
      "正確：正確，辨別已知固有偏心與對不確定性的偶然檢核。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST｜固有與偶然扭轉",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2017/NIST.GCR.17-917-46v1.pdf#page=66"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-109",
    "slug": "law",
    "source": "original",
    "questionNo": 109,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市更新單元與更新地區",
    "question": "某已依法劃定的更新地區包含多個街廓。實施者只擬就其中可單獨實施都市更新事業的範圍擬定事業計畫。依《都市更新條例》第3條，該可單獨實施的範圍在題設中稱為什麼？",
    "options": [
      "更新單元",
      "更新地區",
      "都市更新計畫",
      "實施者"
    ],
    "answer": 0,
    "solution": "第3條把依法劃定可進行都市更新的範圍稱為更新地區，並把可單獨實施都市更新事業的範圍稱為更新單元。本題只問實施的空間單元，而非劃定程序或事業計畫是否已核定。單元並不因位於更大範圍之內而失去單獨實施的意義。",
    "explanation": "第3條把依法劃定可進行都市更新的範圍稱為更新地區，並把可單獨實施都市更新事業的範圍稱為更新單元。本題只問實施的空間單元，而非劃定程序或事業計畫是否已核定。單元並不因位於更大範圍之內而失去單獨實施的意義。",
    "optionExplanations": [
      "正確：正確，題目描述的是地區內得單獨實施一個事業的範圍。",
      "更新地區是題設已依法劃定的更大範圍，不能與其中一個更新單元直接畫等號。",
      "都市更新計畫屬計畫工具，不是這塊可單獨實施的空間單元名稱。",
      "實施者是實施事業的主體，不是都市更新範圍。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第3條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-law-110",
    "slug": "law",
    "source": "original",
    "questionNo": 110,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市更新地區優先劃定",
    "question": "一處城市街區有具歷史及文化價值的建築，經評估亟須保存維護，但目前沒有地震受損，也未認定有重大災害迫近。只依《都市更新條例》第6條第5款，地方主管機關何者可為？",
    "options": [
      "歷史文化價值不是都市更新劃定考量，只能以老舊危險為由。",
      "得優先劃定或變更為更新地區，並依法訂定或變更都市更新計畫。",
      "只要有文化價值就應立即拆除重建，不用評估保存維護。",
      "只有已因災害遭受損壞時，才可處理該款情形。"
    ],
    "answer": 1,
    "solution": "第6條第5款列入具有歷史、文化、藝術或紀念價值且亟須保存維護的情形，因此地方主管機關具有優先劃定或變更更新地區及處理都市更新計畫的權限。條文用語是「得」，不能推論成一律強制劃定，也不表示只能重建。",
    "explanation": "第6條第5款列入具有歷史、文化、藝術或紀念價值且亟須保存維護的情形，因此地方主管機關具有優先劃定或變更更新地區及處理都市更新計畫的權限。條文用語是「得」，不能推論成一律強制劃定，也不表示只能重建。",
    "optionExplanations": [
      "忽略第5款已把價值保存維護列為考量。",
      "正確：正確，地方主管機關可走優先劃定或變更程序。",
      "保存維護的規範動機不等於要求拆除，更不是程序豁免。",
      "災害損壞另屬其他事由，並非本款附加要件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第6條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-law-111",
    "slug": "law",
    "source": "original",
    "questionNo": 111,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市更新事業概要同意門檻",
    "question": "某已劃定應實施更新的地區依法申請事業概要。依題設已正確計算：私有土地同意所有權人數比率60%、私有合法建築物同意所有權人數比率50%、同意者土地面積比率62%、同意者合法建築物總樓地板面積比率70%。只問《都市更新條例》第22條第2項前段門檻，何者正確？",
    "options": [
      "四個比率只要平均超過二分之一即合格。",
      "合法建築物所有權人恰半數即可，其餘三項超過即可通過。",
      "不合格，合法建築物同意人數恰為二分之一，未達「超過二分之一」。",
      "合格，因為兩項面積均超過半數，可以補足任一人數條件。"
    ],
    "answer": 2,
    "solution": "第22條第2項前段要分開核對兩類所有權人的人數比率，以及土地面積與合法建築物總樓地板面積兩類比率，各項均須超過二分之一。合法建築物同意所有權人恰半數不是超過；其他數字再高也不能補足此項。本題不檢查免擬事業概要的其他程序。",
    "explanation": "第22條第2項前段要分開核對兩類所有權人的人數比率，以及土地面積與合法建築物總樓地板面積兩類比率，各項均須超過二分之一。合法建築物同意所有權人恰半數不是超過；其他數字再高也不能補足此項。本題不檢查免擬事業概要的其他程序。",
    "optionExplanations": [
      "法定的是逐項門檻，不採四項平均。",
      "恰為一半不符合條文的「超過」，不能拿其他項取代。",
      "正確：正確，目前少了合法建築物同意所有權人的過半門檻。",
      "人數與面積是分別適用的條件，不得互相折抵。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第22條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=22"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-law-112",
    "slug": "law",
    "source": "original",
    "questionNo": 112,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市更新事業計畫公開展覽",
    "question": "某更新單元採重建，且不屬依《都市更新條例》第7條劃定或變更的更新地區，也無其他免辦規定。實施者已取得單元內全體私有土地與私有合法建築物所有權人同意。只問第32條第3項的公開展覽，何者正確？",
    "options": [
      "取得題設同意後，一律應免公開展覽與公聽會。",
      "全體同意只影響事業概要，公開展覽不得少於六十日。",
      "即使符合全體私有權利人同意的要件，公開展覽仍絕對不能縮短。",
      "送審前的公開展覽得從三十日縮短為十五日，不等同依第5項免辦。"
    ],
    "answer": 3,
    "solution": "第32條第3項原則要求送審前公開展覽三十日並舉辦公聽會，實施者取得更新單元內全體私有土地及私有合法建築物所有權人同意時，得把展期縮為十五日。另有第5項的免辦規定，但題設排除了其適用類型，不能把縮短誤作免除。",
    "explanation": "第32條第3項原則要求送審前公開展覽三十日並舉辦公聽會，實施者取得更新單元內全體私有土地及私有合法建築物所有權人同意時，得把展期縮為十五日。另有第5項的免辦規定，但題設排除了其適用類型，不能把縮短誤作免除。",
    "optionExplanations": [
      "全體私有權利人同意與特定類型須搭配判斷，不能在本情境一律免辦。",
      "六十日不是第3項的公開展覽標準，且此處所問非事業概要。",
      "已滿足第3項允許縮為十五日的條件。",
      "正確：正確，明確區分得縮短展期與得免辦程序。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第32條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=32"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-law-113",
    "slug": "law",
    "source": "original",
    "questionNo": 113,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市更新核定前聽證",
    "question": "某都市更新事業計畫仍有爭議，且確認不符《都市更新條例》第33條第1項所列任何免舉行聽證的情形。實施者曾完成公開展覽及公聽會，機關擬就此直接核定發布。何者正確？",
    "options": [
      "機關核定發布前仍應舉行聽證，並斟酌聽證紀錄、說明採納或不採納的理由。",
      "曾開過公聽會就當然可以取代聽證。",
      "聽證只會在核定發布後辦理，核定前不得舉辦。",
      "聽證完成後不必記錄，也不必說明是否採納。"
    ],
    "answer": 0,
    "solution": "第33條將核定發布前的聽證另列為程序，除具法定例外，不因先前已辦公聽會而免除。機關應斟酌聽證紀錄並說明採否理由作成核定；題設仍有爭議且不符所列各款，故應先完成聽證。",
    "explanation": "第33條將核定發布前的聽證另列為程序，除具法定例外，不因先前已辦公聽會而免除。機關應斟酌聽證紀錄並說明採否理由作成核定；題設仍有爭議且不符所列各款，故應先完成聽證。",
    "optionExplanations": [
      "正確：正確，兼顧聽證的時間與作成核定應參考、說明的義務。",
      "公聽會和聽證雖均涉及參與，但不是同一法定程序。",
      "第33條要求原則在核定發布前完成，而不是事後補辦。",
      "條文明定應斟酌聽證紀錄並說明採否理由。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第33條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=33"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-law-114",
    "slug": "law",
    "source": "original",
    "questionNo": 114,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "都市更新重建區段實施方式",
    "question": "私人實施者辦理某都市更新事業計畫範圍的重建區段。題設非由主管機關或其他機關辦理、其他法律無另定，且未取得全體土地與合法建築物所有權人同意改採其他方式。暫不問事業計畫的同意比例，本題只依第43條第1項，該區段土地以哪種方式實施？",
    "options": [
      "協議合建",
      "權利變換",
      "區段徵收",
      "市地重劃"
    ],
    "answer": 1,
    "solution": "第43條第1項以權利變換為重建區段土地的原則。機關辦理者可有徵收、區段徵收或市地重劃等例外；其他法律另定或取得全體土地及合法建築物所有權人同意時，可另採協議合建等。題設排除例外，只問原則，並非判定其他核定條件已具備。",
    "explanation": "第43條第1項以權利變換為重建區段土地的原則。機關辦理者可有徵收、區段徵收或市地重劃等例外；其他法律另定或取得全體土地及合法建築物所有權人同意時，可另採協議合建等。題設排除例外，只問原則，並非判定其他核定條件已具備。",
    "optionExplanations": [
      "題設已排除其他法律另定與全體同意的例外。",
      "正確：正確，符合重建區段土地的法定原則。",
      "該款但書的機關辦理情境，並非此私人實施者的題設。",
      "市地重劃也屬題設已排除的機關辦理例外。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第43條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=43"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-law-115",
    "slug": "law",
    "source": "original",
    "questionNo": 115,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "權利變換專業估價者選任",
    "question": "都市更新權利變換案須委任三家專業估價者。實施者與土地所有權人無法共同指定估價者。只依《都市更新條例》第50條第2項，下列選任方式何者正確？",
    "options": [
      "三家均由實施者私下依偏好指定，不需要名單。",
      "三家一律由土地所有權人單方決定，不需共同指派或抽選。",
      "實施者指定一家，另兩家由實施者從主管機關建議名單以公開、隨機方式選任。",
      "只要找一家估價者做三份報告，就滿足三家門檻。"
    ],
    "answer": 2,
    "solution": "第50條原則上由實施者與土地所有權人共同指定，無法共同指定時，條文明定實施者指定一家，其餘兩家依主管機關建議名單公開、隨機選任。這是對選任來源及透明程序的規定，不能用同一家出三份文件代替。",
    "explanation": "第50條原則上由實施者與土地所有權人共同指定，無法共同指定時，條文明定實施者指定一家，其餘兩家依主管機關建議名單公開、隨機選任。這是對選任來源及透明程序的規定，不能用同一家出三份文件代替。",
    "optionExplanations": [
      "其餘兩家須按名單與公開隨機程序，並非實施者任意指定。",
      "共同指定不成，不會改成由土地所有權人單方指定。",
      "正確：正確，依序區分一家指定與另兩家公開隨機選任。",
      "三家指專業估價者的數量，不是報告份數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第50條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=50"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-law-116",
    "slug": "law",
    "source": "original",
    "questionNo": 116,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "權利變換實配面積與差額價金",
    "question": "某土地所有權人參與權利變換分配，依法應分配的土地及建築物面積已確定，最後核定實配面積比應分配面積多。只問《都市更新條例》第52條第2項，有何法律效果？",
    "options": [
      "因實配較多，實施者應發給所有權人差額價金。",
      "實配和應配有差異，兩者一律不必結算。",
      "凡有面積差異，所有權人一律改成完全不參與分配。",
      "實配面積多於應配面積者，應繳納差額價金。"
    ],
    "answer": 3,
    "solution": "第52條第2項以實配相對於應配的面積多寡決定結算方向，多於應配者應繳納差額價金，少於應配者應發給。本題所有權人仍參與分配，僅發生實配多於應配，不是在第1項討論不願參與分配或無法分配的現金補償。",
    "explanation": "第52條第2項以實配相對於應配的面積多寡決定結算方向，多於應配者應繳納差額價金，少於應配者應發給。本題所有權人仍參與分配，僅發生實配多於應配，不是在第1項討論不願參與分配或無法分配的現金補償。",
    "optionExplanations": [
      "發給是實配少於應配的方向，與本題相反。",
      "第2項明定多配與少配的結算效果。",
      "有面積差異不當然排除參與，差額價金即是處理方式。",
      "正確：正確，實配較多時適用應繳納差額價金。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文情境出題，民國115年12月8日查核；實際個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜都市更新條例第52條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070008&flno=52"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列的法規連結確認條文。"
  },
  {
    "id": "original-environment-161",
    "slug": "environment",
    "source": "original",
    "questionNo": 161,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "外殼氣密與風門試驗",
    "question": "某棟住宅的風門測試在室內外壓差50 Pa時，維持該壓差所需風量為1,620 m³/h，測試邊界內的空氣體積360 m³。依題設以該風量正規化，ACH50及其物理含義何者正確？",
    "options": [
      "4.5次/h；是在50 Pa測試條件下的外殼漏風指標。",
      "4.5次/h；可直接視為住宅日常自然換氣率。",
      "0.22次/h；是在50 Pa測試條件下的漏風指標。",
      "1,620次/h；在50 Pa時不用再以室內體積換算。"
    ],
    "answer": 0,
    "solution": "ACH50以風門測試的50 Pa風量除以測試邊界內體積，1,620÷360＝4.5 h⁻¹。它描述特定壓差下外殼漏風程度；自然狀態的換氣受風、溫差、開口及機械系統影響，不能把同一數值直接當成日常新風量。",
    "explanation": "ACH50以風門測試的50 Pa風量除以測試邊界內體積，1,620÷360＝4.5 h⁻¹。它描述特定壓差下外殼漏風程度；自然狀態的換氣受風、溫差、開口及機械系統影響，不能把同一數值直接當成日常新風量。",
    "optionExplanations": [
      "正確：正確，先以體積正規化測試漏風量，再標明測試壓差。",
      "數值雖對，日常居住不等於維持50 Pa的測試工況。",
      "將分子和分母顛倒，所得不是本題定義的換氣次數。",
      "1,620是體積流量而非每小時換氣次數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "PNNL｜風門外殼氣密試驗與 ACH50",
        "url": "https://basc.pnnl.gov/resource-guides/enclosure-leakage-test"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-162",
    "slug": "environment",
    "source": "original",
    "questionNo": 162,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "資料中心能源使用效率",
    "question": "一座機房同年度的完整設施用電為840 MWh，其中資訊設備用電600 MWh，無其他能源。題設採PUE為總設施年用電與資訊設備年用電的比值。下列哪組正確？",
    "options": [
      "PUE 0.40，且它就是機房總用電與資訊設備用電之比。",
      "PUE 1.40，非資訊設備用電合計240 MWh。",
      "PUE 0.71，因要用資訊設備用電除以設施總用電。",
      "PUE 2.40，非資訊設備用電合計840 MWh。"
    ],
    "answer": 1,
    "solution": "PUE以包含資訊設備本身的設施總用電為分子，除以同一期間的資訊設備用電，故840÷600＝1.40。兩者差值840−600＝240 MWh，是題設邊界內的非資訊設備用電。這個比值不表示資訊設備本身能執行多少運算。",
    "explanation": "PUE以包含資訊設備本身的設施總用電為分子，除以同一期間的資訊設備用電，故840÷600＝1.40。兩者差值840−600＝240 MWh，是題設邊界內的非資訊設備用電。這個比值不表示資訊設備本身能執行多少運算。",
    "optionExplanations": [
      "0.40是非資訊負荷除以資訊負荷，漏掉分子中也包含資訊用電。",
      "正確：正確，同時符合PUE定義和用電量差額。",
      "方向顛倒；約0.71描述資訊用電占總量比例。",
      "840包含全部設備用電，不能全部算作非資訊設備用電。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部｜資料中心用電效率 PUE",
        "url": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf#page=38"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-163",
    "slug": "environment",
    "source": "original",
    "questionNo": 163,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築熱平衡與暖房負荷",
    "question": "建築室內維持24°C，含外殼及通風的簡化總散熱係數0.30 kW/K。固定可用的照明、人員與設備得熱合計2.1 kW；忽略日射、蓄熱、其他熱源。當得熱恰抵銷散熱而不需暖房時，室外平衡點溫度是多少？",
    "options": [
      "31°C",
      "24°C",
      "17°C",
      "7°C"
    ],
    "answer": 2,
    "solution": "熱平衡時室內向外散熱等於內部得熱。所需室內外溫差為2.1÷0.30＝7 K，因此室外溫度為24−7＝17°C。在本題假設不變時，室外低於17°C才會使散熱超過得熱；平衡點不是室內暖房設定值。",
    "explanation": "熱平衡時室內向外散熱等於內部得熱。所需室內外溫差為2.1÷0.30＝7 K，因此室外溫度為24−7＝17°C。在本題假設不變時，室外低於17°C才會使散熱超過得熱；平衡點不是室內暖房設定值。",
    "optionExplanations": [
      "符號顛倒，室外31°C時題設不會由24°C室內向外散去這筆得熱。",
      "忽略內部得熱；若內外同溫，題示散熱為零。",
      "正確：正確，在17°C時7 K溫差恰產生2.1 kW散熱。",
      "7是所需溫差，不是室外平衡點溫度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部｜建築暖房平衡點溫度",
        "url": "https://bsesc.energy.gov/sites/default/files/2022-08/Lec%2017%20%26%2018%20-%20Energy%20Estimating.pdf#page=14"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-164",
    "slug": "environment",
    "source": "original",
    "questionNo": 164,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "暖房供水溫度重設",
    "question": "一棟建物採熱水盤管暖房，較溫和天氣時各區暖房需求下降。題設已確認依核准控制邏輯，較低的供水溫仍能滿足目前的盤管出力與設備要求。何種室外溫度補償控制符合暖房供水重設概念？",
    "options": [
      "室外愈暖就強制提高供水溫度，無須核對暖房負荷。",
      "不論天氣或負荷，一律保持設計最冷日的最高供水溫度即可。",
      "直接降低各區室溫設定值，而保持原供水溫度，即等同供水重設。",
      "在滿足熱需求及設備限制時，室外較暖令供水設定值適度下降。"
    ],
    "answer": 3,
    "solution": "熱水重設會依室外溫度或負荷調整暖房供水設定，減輕部分負載時維持過高水溫的需要。當室外變暖且盤管仍能提供所需熱量，依既定曲線降低水溫；極冷日再回到較高需求。該動作調的是設備水溫，不是任意降低使用者的室溫目標。",
    "explanation": "熱水重設會依室外溫度或負荷調整暖房供水設定，減輕部分負載時維持過高水溫的需要。當室外變暖且盤管仍能提供所需熱量，依既定曲線降低水溫；極冷日再回到較高需求。該動作調的是設備水溫，不是任意降低使用者的室溫目標。",
    "optionExplanations": [
      "室外變暖時題示需要較低出力，反而提高水溫偏離控制目的。",
      "固定在峰值需求工況不是隨負荷重設。",
      "改室溫是另一種措施，不是更動暖房供水設定。",
      "正確：正確，兼顧熱供應、設備限制與適度降低供水設定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部 FEMP｜鍋爐供水溫度重設",
        "url": "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-boilers"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-165",
    "slug": "environment",
    "source": "original",
    "questionNo": 165,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "衛生給水分表與異常基流",
    "question": "一棟辦公樓凌晨無正常使用者，已確認灌溉、冷卻補水及定時沖洗均停用，主水表仍持續顯示用水。多個樓層有分水表。哪種下一步最有效區分可能的異常支路？",
    "options": [
      "同步讀取主表及各分表的同時段流量，定位異常區域，再查該區器具與管路。",
      "供水管仍有正常壓力就可排除漏水，不用看分表。",
      "只計算全棟去年用水平均，便能知道當晚是哪一樓層。",
      "直接依樓層人數推測，不比較實測，也不分查主表與分表間的管段。"
    ],
    "answer": 0,
    "solution": "關閉已知定時負載後，持續的基流是異常用水的線索，但主表不能指出區位。同步比較分表可縮小支路範圍，再檢查器具或管路；若分表合計解釋不了主表增量，還可查共用幹管或未分表的位置。",
    "explanation": "關閉已知定時負載後，持續的基流是異常用水的線索，但主表不能指出區位。同步比較分表可縮小支路範圍，再檢查器具或管路；若分表合計解釋不了主表增量，還可查共用幹管或未分表的位置。",
    "optionExplanations": [
      "正確：正確，同時段分表資料有利於鎖定來源，再以現場檢查確認。",
      "有供水壓力不代表密閉無漏，漏水時供水仍可維持壓力。",
      "長期平均能看趨勢，不能定位單一時段哪條支路仍流動。",
      "人數和夜間洩漏不是同一量，還可能漏掉共用管段。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 EPA WaterSense｜建築漏水偵測與修復",
        "url": "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1018SPV.TXT"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-166",
    "slug": "environment",
    "source": "original",
    "questionNo": 166,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "戶外照明與溢散光",
    "question": "住宅旁的人行步道要保留夜間通行照明，但已確認多餘光線直射住家窗戶並有明顯向上溢光，主要來源是燈具出光方向。哪種配置最能針對成因？",
    "options": [
      "擴大配光範圍並提高輸出，讓鄰宅窗戶也達相同照度。",
      "選用適當遮光及配光、朝步道所需方向瞄準，覆核步道照度與窗面溢光。",
      "僅改為較暖色溫，保持原有出光方向，就能保證溢光消失。",
      "把燈具向上轉，利用天空反射提供所有步道照明。"
    ],
    "answer": 1,
    "solution": "戶外照明的目的是把足夠而適量的光投到需要的範圍。題設的過度照射源於配光與瞄準，應先用遮光或合適配光控制出射方向，再量測步道實際照度和窗面溢光。變更色溫可能影響光譜，卻不會自動改變傳播方向。",
    "explanation": "戶外照明的目的是把足夠而適量的光投到需要的範圍。題設的過度照射源於配光與瞄準，應先用遮光或合適配光控制出射方向，再量測步道實際照度和窗面溢光。變更色溫可能影響光譜，卻不會自動改變傳播方向。",
    "optionExplanations": [
      "擴散並提高輸出可能增強向窗戶及天空的非必要照射。",
      "正確：正確，保留應照範圍並直接控制不需要方向的光。",
      "改光色不是改配光，不能保證窗戶不再被照到。",
      "向上照射會增加這題要削減的溢光，也不能保證步道照明效果。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "DarkSky 與 IES｜戶外照明的配光與遮光原則",
        "url": "https://darksky.org/resources/guides-and-how-tos/lighting-principles/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-167",
    "slug": "environment",
    "source": "original",
    "questionNo": 167,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "全熱交換與水氣傳遞",
    "question": "夏季外氣含濕量較高，室內排風較乾。設備採能傳遞水氣的全熱轉輪；題設兩股氣流沒有直接漏混，忽略其他水氣來源。在所述工況下，轉輪對新風含濕量的典型影響是什麼？",
    "options": [
      "兩股空氣不相混合，所以所有形式的水氣傳遞都不可能。",
      "轉輪只會使新風升溫，含濕量必定不受影響。",
      "透過轉輪介質，新風中的部分水氣移往較乾排風，新風離開轉輪後含濕量可降低。",
      "新風一定降到零含濕量，排風也維持原含濕量。"
    ],
    "answer": 2,
    "solution": "全熱轉輪的介質能在一股氣流吸附水蒸氣，再轉至另一股氣流脫附。潮濕外氣與較乾排風接觸同一轉輪的不同區域時，部分水氣可以經介質由外氣側轉至排風側，不必假設兩股空氣直接混合。效果有限且隨條件及設備性能而變。",
    "explanation": "全熱轉輪的介質能在一股氣流吸附水蒸氣，再轉至另一股氣流脫附。潮濕外氣與較乾排風接觸同一轉輪的不同區域時，部分水氣可以經介質由外氣側轉至排風側，不必假設兩股空氣直接混合。效果有限且隨條件及設備性能而變。",
    "optionExplanations": [
      "介質能做水氣交換，與氣流是否直接漏混是不同機制。",
      "全熱型除可交換顯熱，亦能在適當條件交換水氣。",
      "正確：正確，在指定夏季濕度梯度下，新風水氣負荷可下降。",
      "全熱轉輪並非完全乾燥器，且水氣移轉會改變另一側狀態。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE 手冊｜全熱交換設備與轉輪潛熱回收",
        "url": "https://handbook.ashrae.org/Handbooks/S24/IP/S24_Ch26/S24_Ch26_ip.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-168",
    "slug": "environment",
    "source": "original",
    "questionNo": 168,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "氣冷冰水主機散熱與配置",
    "question": "兩台氣冷式冰水主機設於屋頂。盛夏時其中一台冷凝器入口量得的溫度遠高於同高度的背景空氣，示蹤亦確認旁邊機組排出的熱空氣回到其冷凝器入口；盤管潔淨，且未發現異常冷媒充填。最直接的改善方向為何？",
    "options": [
      "把入口與出口再拉近，讓熱排風更容易進入入口。",
      "只調低室內冷房設定，不需改變屋頂散熱空氣路徑。",
      "加裝密閉圍板，將所有冷凝器進排風口包進更小的共同空間。",
      "按設備安裝條件改善進排風的間距或配置，減少熱排風短路再吸入。"
    ],
    "answer": 3,
    "solution": "氣冷冷凝器須把熱量排到室外。若熱排風再被鄰機吸回，冷凝器實際入口溫度高於背景天氣，會增加排熱難度、可能降低效率與容量。應針對屋頂氣流短路修正配置，依核准淨距、風路和實際量測驗證，而非只查看遠處氣象站溫度。",
    "explanation": "氣冷冷凝器須把熱量排到室外。若熱排風再被鄰機吸回，冷凝器實際入口溫度高於背景天氣，會增加排熱難度、可能降低效率與容量。應針對屋頂氣流短路修正配置，依核准淨距、風路和實際量測驗證，而非只查看遠處氣象站溫度。",
    "optionExplanations": [
      "拉近會增強已觀察到的熱排風再吸入。",
      "室內設定改變負荷，未消除冷凝器的高溫吸入來源。",
      "密閉圍板可能使風量不足或加劇熱氣循環。",
      "正確：正確，從進排風分離與配置處理已證實的短路。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Trane｜氣冷冰水主機熱排氣再循環",
        "url": "https://www.trane.com/content/dam/Trane/Commercial/global/products-systems/equipment/chillers/air-cooled/ascend/AC-PRC002F-EN_12032022.pdf#page=12"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-149",
    "slug": "construction",
    "source": "original",
    "questionNo": 149,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "土方估算與平均端面法",
    "question": "一段直線排水溝開挖，兩測站相距18 m，兩處開挖橫斷面積分別2.4及3.6 m²。題設用平均端面法，僅計兩站之間原狀土體積，不計鬆方、超挖或回填。結果為何？",
    "options": [
      "54.0 m³",
      "43.2 m³",
      "64.8 m³",
      "108.0 m³"
    ],
    "answer": 0,
    "solution": "平均端面法將兩端的面積平均值視為該段等效截面。平均為(2.4＋3.6)÷2＝3.0 m²，乘測站間距18 m得54.0 m³。這是題定方法所得原狀幾何量，不是車上鬆方量；若面積變化複雜，實務可加密斷面。",
    "explanation": "平均端面法將兩端的面積平均值視為該段等效截面。平均為(2.4＋3.6)÷2＝3.0 m²，乘測站間距18 m得54.0 m³。這是題定方法所得原狀幾何量，不是車上鬆方量；若面積變化複雜，實務可加密斷面。",
    "optionExplanations": [
      "正確：正確，兩端面積先平均，再乘測站間距。",
      "全段只以較小端的2.4 m²計算，未納入另一端。",
      "全段只以較大端的3.6 m²計算，未取平均。",
      "把兩端面積相加直接乘長度，少除以2。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜平均端面法土方體積估算",
        "url": "https://highways.fhwa.dot.gov/federal-lands/pddm/dpg/earthwork-design"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-150",
    "slug": "construction",
    "source": "original",
    "questionNo": 150,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "預鑄構件的現場承座查驗",
    "question": "現場預鑄梁端量得幾何搭座長108 mm。按核准細部，支承前緣的11 mm倒角及內側8 mm未落在承壓墊上的區段都不得算入，兩段互不重疊。專案要求有效承座至少95 mm。何者正確？",
    "options": [
      "有效承座108 mm，已符合。",
      "有效承座89 mm，短少6 mm，應按核准程序處理。",
      "有效承座97 mm，已符合，因為只需扣倒角。",
      "有效承座100 mm，已符合，因為只需扣未落墊部分。"
    ],
    "answer": 1,
    "solution": "有效承座是設計允許形成壓力傳遞的接觸長度，不是測到的整段幾何搭接。題設兩段皆應扣且不重疊，故108−11−8＝89 mm，小於95 mm下限6 mm。應按核准程序評估或修正，不能按外觀已有搭座逕行放行。",
    "explanation": "有效承座是設計允許形成壓力傳遞的接觸長度，不是測到的整段幾何搭接。題設兩段皆應扣且不重疊，故108−11−8＝89 mm，小於95 mm下限6 mm。應按核准程序評估或修正，不能按外觀已有搭座逕行放行。",
    "optionExplanations": [
      "漏扣兩段不納入有效承壓的區域。",
      "正確：正確，兩段同時扣除後有效承座不足6 mm。",
      "97 mm漏扣了內側未落在承壓墊上的8 mm。",
      "100 mm漏扣了前緣的11 mm倒角。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "PCI｜預鑄構件支承與容許差",
        "url": "https://www.pci.org/PCIMS/PCI/Design_Resources/Guides_and_Manuals/Tolerances.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-151",
    "slug": "construction",
    "source": "original",
    "questionNo": 151,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "外牆接縫寬度與變位容量",
    "question": "某外牆密封膠允許相對於固化時原縫寬伸長或壓縮25%。設計要求該縫由安裝位置最多張開5 mm、最多閉合3 mm。題設只核算變位能力，忽略施作公差及其他最小縫寬限制，原縫寬至少為何？",
    "options": [
      "12 mm",
      "16 mm",
      "20 mm",
      "32 mm"
    ],
    "answer": 2,
    "solution": "許可變位是原縫寬的25%，應分別檢查張開5 mm與閉合3 mm，取較嚴格的張開需求。最小原縫寬為5÷0.25＝20 mm，此時容許伸壓各5 mm，亦足以容納閉合3 mm。兩方向以同一安裝位置為起點，不能把位移幅度相加再除以25%。",
    "explanation": "許可變位是原縫寬的25%，應分別檢查張開5 mm與閉合3 mm，取較嚴格的張開需求。最小原縫寬為5÷0.25＝20 mm，此時容許伸壓各5 mm，亦足以容納閉合3 mm。兩方向以同一安裝位置為起點，不能把位移幅度相加再除以25%。",
    "optionExplanations": [
      "此寬只提供3 mm容許變位，僅滿足閉合。",
      "此寬容許4 mm變位，仍小於需張開的5 mm。",
      "正確：正確，採兩個方向較大的單側變位需求。",
      "將張開與閉合合成8 mm全行程後仍使用單側25%限制，過度增加需求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Sika｜外殼密封膠變位能力與縫寬",
        "url": "https://can.sika.com/dms/getdocument.get/cff18608-c29d-3e52-917d-f9e92701df11/Sealant%20Solutions%20for%20the%20Building%20Envelope.pdf#page=32"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-152",
    "slug": "construction",
    "source": "original",
    "questionNo": 152,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構結構板的安裝縫",
    "question": "屋頂使用OSB結構面板。核准作法要求在板邊與端部依產品說明預留間隙，工班打算將每片板頂緊，以消除可見縫。若之後施工濕氣使板材膨脹，哪項風險最直接？",
    "options": [
      "板材膨脹後縫隙會變得更寬，因此需要把板頂緊。",
      "板縫一旦頂緊，板材吸濕變形即由材料自己消除。",
      "只要面板仍可釘在樑上，板邊就不會有局部變形。",
      "鄰板間缺少膨脹空間，可能形成壓應力與局部隆起；應依核准產品細部保留間隙。"
    ],
    "answer": 3,
    "solution": "木質結構板含水率增加時會有面內尺寸增加的趨勢。相鄰板若緊密頂住且同時膨脹，接縫可能受擠壓，造成板邊面外隆起或鋪面不平。留縫是給濕度變形預留容量，適用尺寸要看指定產品及施工詳圖。",
    "explanation": "木質結構板含水率增加時會有面內尺寸增加的趨勢。相鄰板若緊密頂住且同時膨脹，接縫可能受擠壓，造成板邊面外隆起或鋪面不平。留縫是給濕度變形預留容量，適用尺寸要看指定產品及施工詳圖。",
    "optionExplanations": [
      "膨脹通常會縮小留縫，而非使它變寬。",
      "頂緊只改變變形拘束，不消除材料對含濕的反應。",
      "固定於骨架不保證板面無局部挫曲，拘束有時反而增加壓應力。",
      "正確：正確，辨別封閉留縫後的擠壓及板面變形風險。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "APA｜避免木質結構板隆起",
        "url": "https://www.apawood.org/guides-tools-training/technical-document-library/technical-notes/minimizing-buckling-of-wood-structural-panels/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-153",
    "slug": "construction",
    "source": "original",
    "questionNo": 153,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "外牆施工架拉結變更",
    "question": "鋼管施工架已有核准拉結配置。外牆工班因拉結阻礙飾面，想在架體仍使用時先拆該跨數處拉結，待完工再裝回；現場未有經核准的替代支撐。何者較合理？",
    "options": [
      "不得直接拆除；先依核准的變更方案建立替代穩定措施，經查驗後再調整施工安排。",
      "只要架腳無沉陷，任何高度的拉結均可先拆。",
      "拉結只影響方便性，與受到側風的整體穩定無關。",
      "同一跨先拆多處再裝回，不會改變拆除期間的受力狀態。"
    ],
    "answer": 0,
    "solution": "拉結是施工架的臨時側向拘束，與底座承壓及作業平台各有不同功能。拆除可能切斷風力、偏心載重等作用的側向傳遞路徑，須在改動前由合格人員評估並實施核准替代，且不能將日後裝回視作拆除期間的支持。",
    "explanation": "拉結是施工架的臨時側向拘束，與底座承壓及作業平台各有不同功能。拆除可能切斷風力、偏心載重等作用的側向傳遞路徑，須在改動前由合格人員評估並實施核准替代，且不能將日後裝回視作拆除期間的支持。",
    "optionExplanations": [
      "正確：正確，先保持或重建已核准的穩定路徑，才能調整原拉結。",
      "基腳穩固只能說明部分垂直支承，不能代替高處側向拘束。",
      "拉結可抑制側移或傾覆，並非只是作業便利。",
      "拆除至復設之間是一個獨立且可能不穩的施工階段。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA｜施工架側向拘束技術參考",
        "url": "https://www.osha.gov/etools/scaffolding/general-requirements"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-154",
    "slug": "construction",
    "source": "original",
    "questionNo": 154,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構銲接順序與角變形",
    "question": "一件雙側銲的鋼件試做，工班先在同一側完成所有長銲道、冷卻後才銲另一側，量測出明顯角變形。對下一件相同鋼件，在核准銲接程序及夾持條件下，哪項原理較能針對問題？",
    "options": [
      "繼續先完成單側全部銲道，單側集中收縮一定比平衡施銲小。",
      "規劃兩側相對平衡的分段銲接順序，減少熱量及收縮集中在同一側，再量測確認。",
      "把成品變形視為無關，因只要銲道外觀平順就不必檢查尺寸。",
      "任意取消其中一側原要求的銲道，即可視為維持原設計性能。"
    ],
    "answer": 1,
    "solution": "銲接熱循環令銲件近區膨脹、冷卻時收縮。長銲道集中於同一側易使收縮不對稱而產生角變形；依適用工法平衡兩側施銲與拘束，可降低此風險。實際調整須遵守銲接程序及品質要求，並以尺寸查驗確認結果。",
    "explanation": "銲接熱循環令銲件近區膨脹、冷卻時收縮。長銲道集中於同一側易使收縮不對稱而產生角變形；依適用工法平衡兩側施銲與拘束，可降低此風險。實際調整須遵守銲接程序及品質要求，並以尺寸查驗確認結果。",
    "optionExplanations": [
      "單側集中熱量及收縮會使不對稱變形更值得注意。",
      "正確：正確，從銲接熱輸入與順序對症處理角變形。",
      "外觀合格不能取代成品幾何公差查驗。",
      "減少核准銲道可能影響承載與細部性能，不能逕行取消。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AASHTO/NSBA｜施銲順序與變形控制",
        "url": "https://www.aisc.org/globalassets/nsba/aashto-nsba-collab-docs/g14.2-2023-field-repairs-and-retrofits-of-steel-bridges.pdf#page=34"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-155",
    "slug": "construction",
    "source": "original",
    "questionNo": 155,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "工地臨時用電與破損延長線",
    "question": "半戶外工區剛淋雨，一條給手持電動工具用的臨時延長線外皮破裂，接頭周圍也潮濕。工班擬用布包住後繼續使用。何者適當？",
    "options": [
      "用布包住即可阻止漏電，雨停就不必更換。",
      "只把工具功率調低，破損電線就不需要移除。",
      "停止使用並由合格人員隔離、更換不合格線材；確認接地故障保護與適用的防潮措施後再用。",
      "不處理損傷，改用容量較大的斷路器即可。"
    ],
    "answer": 2,
    "solution": "破損外皮與潮濕接頭可能形成觸電或漏電路徑，包布不具合格絕緣或防水功能。應先停用並依安全程序處理，以合格線材和適用濕區設備復工，另確認臨時迴路有規定的接地故障保護。保護裝置不能替代破損設備的更換。",
    "explanation": "破損外皮與潮濕接頭可能形成觸電或漏電路徑，包布不具合格絕緣或防水功能。應先停用並依安全程序處理，以合格線材和適用濕區設備復工，另確認臨時迴路有規定的接地故障保護。保護裝置不能替代破損設備的更換。",
    "optionExplanations": [
      "布不是有額定絕緣與防潮性能的修理材料。",
      "功率降低仍可能發生漏電，與破皮的絕緣缺陷不同。",
      "正確：正確，先移除危害，再核對線材、防潮與保護措施。",
      "提高過電流保護額定值不會修復絕緣，反而可能降低保護。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國 OSHA｜工地可撓式電線安全技術參考",
        "url": "https://www.osha.gov/etools/construction/electrical-incidents/flexible-cords"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-156",
    "slug": "construction",
    "source": "original",
    "questionNo": 156,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "冰水配管保溫與阻濕接縫",
    "question": "冰水配管包覆的保溫厚度經查符合設計，運轉後卻在吊架和外包覆搭接處反覆出現凝水。排除管線本體、接頭漏水後，發現要求連續的阻濕層在這些位置未封嚴。何者適當？",
    "options": [
      "只增加遠離漏縫的直管段厚度，不修補吊架處。",
      "在凝水處打更多孔洞，保證外界濕氣不會進入。",
      "外包覆只影響外觀，厚度合規即可不檢查接縫。",
      "按核准配管保溫系統修復吊架及搭接處的阻濕連續性，再在相同使用工況複查。"
    ],
    "answer": 3,
    "solution": "冰水管低於周圍空氣溫度，潮濕空氣或水蒸氣可經阻濕層的中斷接近冷面，冷卻時可能凝結。保溫厚度與阻濕層連續性是不同查驗項目；既已定位不連續處，須依產品密封和吊架收邊細部修復，並按使用條件驗證。",
    "explanation": "冰水管低於周圍空氣溫度，潮濕空氣或水蒸氣可經阻濕層的中斷接近冷面，冷卻時可能凝結。保溫厚度與阻濕層連續性是不同查驗項目；既已定位不連續處，須依產品密封和吊架收邊細部修復，並按使用條件驗證。",
    "optionExplanations": [
      "遠處加厚不能阻止水蒸氣從吊架或搭接縫進入。",
      "新增孔洞破壞阻濕連續性，與控制方向相反。",
      "指定的封合層是功能性構造，不能只看厚度及外觀。",
      "正確：正確，直接修復水氣通道並核對修復後表現。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE 手冊｜設備與配管保溫、阻濕層",
        "url": "https://handbook.ashrae.org/Handbooks/F21/SI/f21_ch23/F21_Ch23_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-165",
    "slug": "structure",
    "source": "original",
    "questionNo": 165,
    "year": 0,
    "subject": "建築結構",
    "chapter": "等向彈性材料常數",
    "question": "室內小型鋼構件以均質等向的線彈性模型分析，已知楊氏模數200 GPa與泊松比0.25。依三維等向彈性常數關係，剪力模數G為多少？",
    "options": [
      "80 GPa",
      "100 GPa",
      "160 GPa",
      "250 GPa"
    ],
    "answer": 0,
    "solution": "在均質等向線彈性條件下，楊氏模數E、剪力模數G及泊松比ν不是互相獨立，滿足E＝2G(1＋ν)。代入G＝200÷［2×(1＋0.25)］＝80 GPa。此關係不應直接套用至沿不同方向性質不同的正交等向木材。",
    "explanation": "在均質等向線彈性條件下，楊氏模數E、剪力模數G及泊松比ν不是互相獨立，滿足E＝2G(1＋ν)。代入G＝200÷［2×(1＋0.25)］＝80 GPa。此關係不應直接套用至沿不同方向性質不同的正交等向木材。",
    "optionExplanations": [
      "正確：正確，分母包括係數2及1加泊松比。",
      "這只將200除以2，未計泊松比不是零。",
      "只除以1＋ν，漏掉因子2。",
      "把E乘1＋ν，並不是剪力模數換算公式。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW｜等向材料的彈性常數",
        "url": "https://ocw.mit.edu/courses/res-6-003-electromechanical-dynamics-spring-2009/emd_part3.pdf#page=36"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-166",
    "slug": "structure",
    "source": "original",
    "questionNo": 166,
    "year": 0,
    "subject": "建築結構",
    "chapter": "疲勞循環與應力範圍",
    "question": "某銲接鋼梁細部的應力，在每次重複運轉中於−25 MPa至＋45 MPa間變化，拉應力取正。若只計單次循環的名義應力範圍，而非振幅或平均，結果為何？",
    "options": [
      "35 MPa",
      "70 MPa",
      "20 MPa",
      "10 MPa"
    ],
    "answer": 1,
    "solution": "應力範圍是循環最大值減最小值。本題穿越零點，範圍為45−(−25)＝70 MPa。由峰谷計的振幅是35 MPa，平均為10 MPa；這幾個量各自有不同用途，不能互換。",
    "explanation": "應力範圍是循環最大值減最小值。本題穿越零點，範圍為45−(−25)＝70 MPa。由峰谷計的振幅是35 MPa，平均為10 MPa；這幾個量各自有不同用途，不能互換。",
    "optionExplanations": [
      "是範圍的一半，即相對平均應力的振幅，而不是題求範圍。",
      "正確：正確，保留壓應力的負號後相減。",
      "若先對兩值取絕對值再相減，只得到差20 MPa，漏掉穿越零點的總變化。",
      "10 MPa是循環的平均應力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AASHTO/NSBA｜疲勞應力範圍定義",
        "url": "https://www.aisc.org/media/knmd0ig5/g141-2021-addressing-fatigue-cracking-and-fracture.pdf#page=32"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-167",
    "slug": "structure",
    "source": "original",
    "questionNo": 167,
    "year": 0,
    "subject": "建築結構",
    "chapter": "樓板弦桿與內力平衡",
    "question": "將一段樓板當作平面內深梁。某截面由A、B兩條平行弦桿承擔全部軸力與彎矩，兩者距8.0 m，對所選取矩軸等距。題設該截面同時承受60 kN軸向拉力和360 kN·m面內彎矩，且單獨施加該彎矩時A受拉。兩條弦桿軸力為何？",
    "options": [
      "A拉45 kN、B壓45 kN",
      "A拉60 kN、B為零",
      "A拉75 kN、B壓15 kN",
      "A壓15 kN、B拉75 kN"
    ],
    "answer": 2,
    "solution": "對稱的兩條弦桿以軸力和彎矩作平衡：純拉分量各30 kN，純彎力偶需360÷8＝45 kN，A受拉、B受壓。兩分量疊加後，A＝30＋45＝75 kN拉，B＝30−45＝−15 kN即壓。回算合力為60 kN拉，且取矩符合360 kN·m。",
    "explanation": "對稱的兩條弦桿以軸力和彎矩作平衡：純拉分量各30 kN，純彎力偶需360÷8＝45 kN，A受拉、B受壓。兩分量疊加後，A＝30＋45＝75 kN拉，B＝30−45＝−15 kN即壓。回算合力為60 kN拉，且取矩符合360 kN·m。",
    "optionExplanations": [
      "只反映純彎矩，沒有重現60 kN的截面軸力。",
      "雖軸力和為60 kN，但對中軸的力矩只有240 kN·m。",
      "正確：正確，力與力矩平衡均成立，且符合A是指定彎曲受拉側。",
      "大小似對但交換了弦桿，造成彎矩方向相反。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST｜RC 樓板水平隔板的弦桿力",
        "url": "https://nvlpubs.nist.gov/nistpubs/gcr/2016/NIST.GCR.16-917-42.pdf#page=20"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-168",
    "slug": "structure",
    "source": "original",
    "questionNo": 168,
    "year": 0,
    "subject": "建築結構",
    "chapter": "消能與搖擺構件復位",
    "question": "某耐震剪力牆採經設計的可開合搖擺底部接頭，無黏結預力筋事先施力，且設計震動下仍在彈性範圍。水平地震作用減弱後，何者可使牆趨向回到初始位置？",
    "options": [
      "一旦接頭張開，任何施加過的預力都必永久消失。",
      "因為牆底開合，只有塑性耗能才能自行產生全部復位力。",
      "將牆底視為完全固定，既不允許張開也就等同題設的復位行為。",
      "彈性預力筋的恢復拉力及適當的重力作用，可提供使開口閉合的恢復力矩。"
    ],
    "answer": 3,
    "solution": "牆底在搖擺時可於一側開口，仍處彈性的預力筋可隨變形產生恢復拉力，並與適當的重力作用一起形成使牆底回合的力矩。復位與耗能是不同性能；實際殘餘變形仍受搖擺行程、連接及其他構件影響，不能由這項機制保證為零。",
    "explanation": "牆底在搖擺時可於一側開口，仍處彈性的預力筋可隨變形產生恢復拉力，並與適當的重力作用一起形成使牆底回合的力矩。復位與耗能是不同性能；實際殘餘變形仍受搖擺行程、連接及其他構件影響，不能由這項機制保證為零。",
    "optionExplanations": [
      "題設筋材仍在線彈性範圍，接頭開合不必然使預力消失。",
      "耗能可降低振動，但不能自動提供所需方向的恢復力。",
      "完全固定省略了題示允許的開合與復位機制。",
      "正確：正確，辨認提供回復的彈性與重力成分。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST｜耐震性能與預力搖擺系統",
        "url": "https://www.nist.gov/programs-projects/building-level-seismic-performance-assessment"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-169",
    "slug": "structure",
    "source": "original",
    "questionNo": 169,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼柱殘餘應力與穩定",
    "question": "兩根名義幾何與鋼材降伏強度相同的中等細長焊接鋼柱。一根簡化分析忽略殘餘應力，另一根考慮製造後的自平衡殘餘應力。同樣施加軸心壓力時，何者最符合殘餘應力影響？",
    "options": [
      "局部已處殘餘壓應力的區域可能較早降伏，使中等細長柱的有效勁度與挫屈行為受影響。",
      "殘餘應力合力為零，所以所有區域都沒有初始應力，分析一定相同。",
      "只要計入殘餘應力，就必須把鋼材 E 設為零。",
      "殘餘應力只影響梁的重量，不會影響受壓柱穩定。"
    ],
    "answer": 0,
    "solution": "殘餘應力截面合力可為零，但截面不同部位仍有初始拉、壓分布，疊加外壓後，部分壓應力區可能較早進入非彈性。這可降低該時點的有效截面勁度，改變挫屈反應；仍須共同檢查初始幾何缺陷及邊界條件。",
    "explanation": "殘餘應力截面合力可為零，但截面不同部位仍有初始拉、壓分布，疊加外壓後，部分壓應力區可能較早進入非彈性。這可降低該時點的有效截面勁度，改變挫屈反應；仍須共同檢查初始幾何缺陷及邊界條件。",
    "optionExplanations": [
      "正確：正確，自平衡並不等於每一局部應力為零。",
      "把零合力錯解為處處零應力，忽略局部提早降伏。",
      "材料彈性模數並未因此全體歸零，改變的是部分區域的切線反應。",
      "重量大致不變，但初始應力分布會影響降伏和穩定分析。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜柱殘餘應力與結構穩定教具",
        "url": "https://www.aisc.org/university-programs/educators/teaching-aids/ta-stability-using-computer-software-as-a-virtual-lab-for-learning-structural-stability/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-170",
    "slug": "structure",
    "source": "original",
    "questionNo": 170,
    "year": 0,
    "subject": "建築結構",
    "chapter": "平板柱周沖切剪力鋼筋",
    "question": "無梁鋼筋混凝土平板的柱周按核准設計配置帶機械錨頭的垂直剪力釘列。這裡不考慮鋼梁與混凝土板的合成。就此細部的主要功能，何者合理？",
    "options": [
      "使樓板上層與鋼梁上翼板間的縱向滑移阻力增加。",
      "釘桿經適當位置及錨定能跨越可能的斜向沖切裂縫，參與樓板對柱的局部剪力傳遞。",
      "釘頭只用來固定模板，混凝土硬化後應移除全部剪力釘。",
      "只要有垂直剪力釘，不必再檢查任何柱周控制斷面。"
    ],
    "answer": 1,
    "solution": "平板柱接合的沖切承載可由設計配置的垂直剪力鋼筋補強。剪力釘釘桿跨越潛在斜裂縫，兩端靠適當錨定使其受拉並提供抗剪分量。仍須依適用規則檢查配置、錨定及各應檢核控制斷面，不宜混作合成梁剪力接頭的功能。",
    "explanation": "平板柱接合的沖切承載可由設計配置的垂直剪力鋼筋補強。剪力釘釘桿跨越潛在斜裂縫，兩端靠適當錨定使其受拉並提供抗剪分量。仍須依適用規則檢查配置、錨定及各應檢核控制斷面，不宜混作合成梁剪力接頭的功能。",
    "optionExplanations": [
      "這是鋼梁合成接合剪力釘所處理的界面滑移，不是題示柱周沖切。",
      "正確：正確，配置目標是抵抗柱周局部沖切作用。",
      "機械錨頭是受力錨定的一部分，並非施工後移除的模板件。",
      "設置鋼筋不能取代加強區內外相關控制斷面的檢核。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI Structural Journal｜樓板沖切剪力釘",
        "url": "https://www.concrete.org/publications/internationalconcreteabstractsportal/m/details/id/3123"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-171",
    "slug": "structure",
    "source": "original",
    "questionNo": 171,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼梁腹板與集中支承反力",
    "question": "一根薄腹板鋼工字梁直接坐在短承座上，無承壓加勁。整根梁已有側向拘束且整體彎矩、剪力強度均合格，但腹板在支點上方出現局部扭皺或壓陷。哪項檢查最直接？",
    "options": [
      "只複查跨中全斷面塑性彎矩，不必看支點反力。",
      "排除任何腹板問題，因為梁有側向拘束就不會局部失效。",
      "檢查集中反力引起的腹板局部降伏或壓皺，依需要核對有效承座與支點加勁。",
      "只提高遠端翼板鋼材抗拉強度即可證明支點腹板安全。"
    ],
    "answer": 2,
    "solution": "短承座使支承反力經較局部的接觸範圍輸入翼板及腹板。腹板在受集中力區可出現局部降伏、壓皺等失效，即使整根梁的側向穩定與截面彎剪計算已合格也須另外檢查。有效承座與承壓加勁可影響局部傳力。",
    "explanation": "短承座使支承反力經較局部的接觸範圍輸入翼板及腹板。腹板在受集中力區可出現局部降伏、壓皺等失效，即使整根梁的側向穩定與截面彎剪計算已合格也須另外檢查。有效承座與承壓加勁可影響局部傳力。",
    "optionExplanations": [
      "跨中塑性強度是另一個位置及失效模式，不能證明支承區安全。",
      "限制整體側向移動不會消除腹板承受集中壓力的局部效應。",
      "正確：正確，支點觀察應先連結到集中力的局部傳力與穩定。",
      "遠處翼板抗拉不能直接解決承座上的腹板壓陷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜集中荷重與腹板壓皺",
        "url": "https://www.fhwa.dot.gov/bridge/pubs/nhi15044.pdf#page=305"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-172",
    "slug": "structure",
    "source": "original",
    "questionNo": 172,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構樓板人行振動",
    "question": "大跨鋼構辦公樓板通過靜力強度與靜態撓度檢核。啟用後，走路或重複踩踏使座位明顯感到振動，但經查未見損傷。下一步哪種檢討最能回答使用者的不舒適？",
    "options": [
      "靜力強度合格即可斷定動態舒適，也無需量測。",
      "只把使用者體重換算成靜態均布載重，再查一次鋼材是否降伏。",
      "只量房間空氣音分貝，必然可以代替樓板結構加速度。",
      "依該用途評估人行激振下的樓板動態反應，核對振態、頻率、阻尼與加速度等舒適指標。"
    ],
    "answer": 3,
    "solution": "樓板靜力合格不一定代表對週期性行走激振無可感振動。使用舒適度可受自然頻率、有效質量、阻尼與人行激振特性影響，應以適用的量測或分析得到加速度等動態反應，再依空間用途判斷，而不是把使用性問題當作已發生強度破壞。",
    "explanation": "樓板靜力合格不一定代表對週期性行走激振無可感振動。使用舒適度可受自然頻率、有效質量、阻尼與人行激振特性影響，應以適用的量測或分析得到加速度等動態反應，再依空間用途判斷，而不是把使用性問題當作已發生強度破壞。",
    "optionExplanations": [
      "靜力檢核與動態使用性回答不同問題。",
      "靜態均布力遺漏行走的頻率成分與樓板對週期外力的反應。",
      "空氣音與樓板運動是不同量，不可一概替代。",
      "正確：正確，對應人行激振、構件響應及使用者舒適度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜人行振動與鋼構樓板使用性",
        "url": "https://www.aisc.org/globalassets/aisc/publications/facts-for-steel-buildings-5-vibrations.pdf#page=11"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-117",
    "slug": "law",
    "source": "original",
    "questionNo": 117,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建照申請書與簽章資料",
    "question": "甲公司是某建造執照的起造人，委由建築師乙設計。申請書已載建築地址等其他應備事項。僅依《建築法》第31條第1、2款，應如何填列這兩方資料？",
    "options": [
      "起造人列公司名稱與事務所；設計人列姓名、住址、所領證書字號及簽章。",
      "起造人一律只列負責人姓名和年齡；設計人不必列證書字號。",
      "公司只列工程基地地址即可；設計人可用公司的統一編號代替其簽章。",
      "公司列名稱與事務所後，就能完全省略設計人的資料。"
    ],
    "answer": 0,
    "solution": "第31條第1款區分自然人與法人起造人；法人填其名稱及事務所。第2款另外要求設計人姓名、住址、所領證書字號與簽章。兩組資料識別對象不同，填好法人身分不能代替設計人的專業身分與責任簽章。",
    "explanation": "第31條第1款區分自然人與法人起造人；法人填其名稱及事務所。第2款另外要求設計人姓名、住址、所領證書字號與簽章。兩組資料識別對象不同，填好法人身分不能代替設計人的專業身分與責任簽章。",
    "optionExplanations": [
      "正確：正確，分別適用法人起造人與設計人應載事項。",
      "自然人起造人的資料規則不能代替法人應載事項，也遺漏設計人證書字號。",
      "基地地址是另外的欄目，公司的統一編號不能替代設計人簽章。",
      "設計人資料屬另一款應載事項，不能因起造人為法人而省略。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第31條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=31"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-law-118",
    "slug": "law",
    "source": "original",
    "questionNo": 118,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建照特殊結構審查費",
    "question": "一棟具有特殊結構的建案申請建照，當地主管建築機關依《建築法》第34條第1項委託具有專業經驗的機構鑑定。僅就該項委託鑑定費用，依此條應由誰負擔？",
    "options": [
      "受委託的鑑定機構自行吸收。",
      "起造人。",
      "設計建築師個人必須負擔，因所有簽證費均由其支付。",
      "主管建築機關必須全額支出，不得由起造人負擔。"
    ],
    "answer": 1,
    "solution": "第34條區分主管機關審查的項目和由專業人員簽證負責的項目；特殊結構或設備必要時得委託或指定具有學識與經驗者審查或鑑定。這類委託或指定的費用由起造人負擔，不能以委託的發動者判定費用人。",
    "explanation": "第34條區分主管機關審查的項目和由專業人員簽證負責的項目；特殊結構或設備必要時得委託或指定具有學識與經驗者審查或鑑定。這類委託或指定的費用由起造人負擔，不能以委託的發動者判定費用人。",
    "optionExplanations": [
      "受託辦理並不等於依法負擔鑑定成本。",
      "正確：正確，條文明定起造人負擔此類審查或鑑定費。",
      "簽證責任與鑑定費的法定負擔主體不同。",
      "機關可以發動委託，但不是法定費用負擔者。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第34條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=34"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-law-119",
    "slug": "law",
    "source": "original",
    "questionNo": 119,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "依公告未拓寬道路退讓",
    "question": "某基地面向依法已公布的計畫道路，現有路面只有部分寬度，尚未完成拓寬。主管建築機關已在該基地一側指定建築線。只依《建築法》第49條，起造人如何設計？",
    "options": [
      "可先按照現有柏油路邊蓋到最外，再等拓寬才改。",
      "只要地主同意日後拆除，不必遵循已指定建築線。",
      "應依主管建築機關指定之建築線退讓，即使道路尚未實際拓寬。",
      "應以房屋中心改由申請人自行指定的線為準，不用理會道路公告。"
    ],
    "answer": 2,
    "solution": "第49條特別處理依法公布但尚未闢築或拓寬的道路線兩旁建築。此時雖然現況路緣未達計畫寬度，建築仍須依主管機關指定的建築線退讓。實際鋪面及私人承諾都不取代題設已依法指定的線位。",
    "explanation": "第49條特別處理依法公布但尚未闢築或拓寬的道路線兩旁建築。此時雖然現況路緣未達計畫寬度，建築仍須依主管機關指定的建築線退讓。實際鋪面及私人承諾都不取代題設已依法指定的線位。",
    "optionExplanations": [
      "尚未拓寬正是本條適用情況，不能因此以現況柏油邊取代。",
      "事後拆除的承諾不是條文允許的當前例外。",
      "正確：正確，按已指定的建築線退讓。",
      "建築線由主管機關指定，不能以申請人自行定位替代。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第49條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=49"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-law-120",
    "slug": "law",
    "source": "original",
    "questionNo": 120,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "建築執照與都市計畫變更",
    "question": "某建築已領有建造執照並正在施工，之後公布的都市計畫變更使依原圖續建會妨礙變更後計畫。起造人依《建築法》第59條處理，確須拆除一部分已建構造。何者正確？",
    "options": [
      "已領建照即一律不受後續都市計畫變更影響，機關無權令停工。",
      "機關得令停工，但依法一律以拆除部分的原料殘值計算補償。",
      "只要計畫變更，所有持照案件即自動停工，不必判斷是否妨礙。",
      "機關得令停工並依規定變更設計；因而必須拆除的部分，由該管政府按市價補償。"
    ],
    "answer": 3,
    "solution": "第59條適用於已領照尚未開工或正在施工的建物，且須有妨礙變更後都市計畫或區域計畫的情況，機關得令停工再依法變更設計。若起造人因此必須拆除建物的一部或全部，該管政府對拆除部分應按市價補償。",
    "explanation": "第59條適用於已領照尚未開工或正在施工的建物，且須有妨礙變更後都市計畫或區域計畫的情況，機關得令停工再依法變更設計。若起造人因此必須拆除建物的一部或全部，該管政府對拆除部分應按市價補償。",
    "optionExplanations": [
      "第59條正是已領照後仍可能受計畫變更影響的規範。",
      "法定基準是拆除部分市價，不是材料殘值。",
      "必須判斷是否妨礙變更後的計畫，且條文用語是得令。",
      "正確：正確，區分停工變更設計與拆除補償兩項效果。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第59條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=59"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-law-121",
    "slug": "law",
    "source": "original",
    "questionNo": 121,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工不符圖說之連帶責任",
    "question": "承造人未按核准圖說施工，監造人卻判定合格。主管建築機關勘驗認定不合規定，必須補強，已造成起造人損失。只依《建築法》第60條第2款，誰負賠償及連帶責任？",
    "options": [
      "承造人負賠償責任，承造人的專任工程人員及監造人負連帶責任。",
      "只有監造人負賠償責任，因其曾判定合格。",
      "只有承造人負責，監造人一旦判定合格就免責。",
      "主管建築機關因查到缺失，應代替承造人負損害賠償責任。"
    ],
    "answer": 0,
    "solution": "第60條第2款處理未按圖說施工卻經監造判定合格，且主管機關勘驗認定須修改、拆除、重建或補強的情形。承造人負賠償責任，專任工程人員與監造人負連帶責任，不能以一方勘驗或簽認排除其他法定責任。",
    "explanation": "第60條第2款處理未按圖說施工卻經監造判定合格，且主管機關勘驗認定須修改、拆除、重建或補強的情形。承造人負賠償責任，專任工程人員與監造人負連帶責任，不能以一方勘驗或簽認排除其他法定責任。",
    "optionExplanations": [
      "正確：正確，列明負賠償者與兩個連帶責任身分。",
      "監造有連帶責任，但條文沒有免除承造人的賠償。",
      "題設符合第2款，監造的判定不會當然免責。",
      "機關查驗是否合規不使其成為本條的代償人。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第60條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=60"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-law-122",
    "slug": "law",
    "source": "original",
    "questionNo": 122,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "工地施工機械及必要裝置",
    "question": "建築工地擬啟用一部未裝備有效掣動裝置、亦無操作所必要信號裝置的施工機械。承造人主張機械自身穩定，所以可以先使用。只依《建築法》第65條第2款，何者正確？",
    "options": [
      "只要機械自身穩定，即免備掣動及信號裝置。",
      "應備有掣動裝置及操作上所必要的信號裝置，不能以機械自身穩定為由省略。",
      "裝有信號裝置後，即使煞止功能故障仍可符合此款。",
      "只有超出機械性能範圍施工時，才須備妥信號裝置。"
    ],
    "answer": 1,
    "solution": "第65條把機械的使用目的及性能範圍、掣動與必要信號裝置，以及不能自身穩定時的支撐措施分為不同規定。機械本身穩定與否不改變第2款對掣動裝置和必要信號裝置的要求，不能以此替代施工前查驗。",
    "explanation": "第65條把機械的使用目的及性能範圍、掣動與必要信號裝置，以及不能自身穩定時的支撐措施分為不同規定。機械本身穩定與否不改變第2款對掣動裝置和必要信號裝置的要求，不能以此替代施工前查驗。",
    "optionExplanations": [
      "自身穩定涉及第3款，不是第2款的裝置豁免。",
      "正確：正確，應同時具備掣動與操作所必要的信號裝置。",
      "信號與掣動各有作用，不能擇一抵充。",
      "施工本不得超過性能範圍，必要信號裝置也不是超限時才要有。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第65條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=65"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-law-123",
    "slug": "law",
    "source": "original",
    "questionNo": 123,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工噪音、震動與作業限制",
    "question": "某合法持照建案採用的施工設備造成激烈震動及灰塵散播，經確認妨礙鄰近安寧或安全。只依《建築法》第67條，主管建築機關可採何種措施？",
    "options": [
      "只要建照有效，就不得管理施工方法或作業時間。",
      "只能在已造成鄰房永久損壞後介入，不得預防。",
      "得令採必要措施或限制其作業時間。",
      "主管建築機關依此條一律應撤銷建照，不得先採必要措施。"
    ],
    "answer": 2,
    "solution": "第67條針對施工方法或設備發生激烈震動、噪音或灰塵散播等影響，發現有妨礙附近安全或安寧時，允許主管建築機關命採取必要措施或限制作業時間。權限不因已有建照消失，也不以造成永久損壞為法定前提。",
    "explanation": "第67條針對施工方法或設備發生激烈震動、噪音或灰塵散播等影響，發現有妨礙附近安全或安寧時，允許主管建築機關命採取必要措施或限制作業時間。權限不因已有建照消失，也不以造成永久損壞為法定前提。",
    "optionExplanations": [
      "建照有效與施工影響管制可以並存。",
      "附近安全或安寧受到妨礙就是條文所關注，不限於永久損壞。",
      "正確：正確，兩種措施都在第67條中列出。",
      "此條明列必要措施或工時限制，不是一律撤照。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第67條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=67"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-law-124",
    "slug": "law",
    "source": "original",
    "questionNo": 124,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "施工與公共設施保護",
    "question": "某建案埋管施工經評估必須暫時拆開公共排水溝的一段，原建造執照已核發。只依《建築法》第68條，承造人開始這部分工程前應如何辦理？",
    "options": [
      "僅通知附近住戶，公共設施原因消失後便不需修復。",
      "先拆開公共溝渠，工程完竣後再補報，原建照已足以替代。",
      "只向設計建築師口頭說明，修復期限由工班完工後決定。",
      "先申報各該主管機關核准並確認施工期間維護及事後修復的責任、期限等條件，始可施工；原因消失後即予修復。"
    ],
    "answer": 3,
    "solution": "第68條以施工不得損及道路、溝渠等公共設施為原則。確須損壞時，應先經各該主管機關核准並規定施工中的維護標準和責任、事後修復責任與期限，再進行該部分工程；造成損壞的原因消失後應即修復。",
    "explanation": "第68條以施工不得損及道路、溝渠等公共設施為原則。確須損壞時，應先經各該主管機關核准並規定施工中的維護標準和責任、事後修復責任與期限，再進行該部分工程；造成損壞的原因消失後應即修復。",
    "optionExplanations": [
      "對住戶告知不能代替主管機關核准，事後也有修復義務。",
      "順序與條文相反，建照不取代此項事前核准。",
      "口頭告知設計方不符事前核准程序，修復責任與期限也不能自行延後敲定。",
      "正確：正確，涵蓋事前核准、施工中維護及事後修復。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "依附列的中央法規條文出題（民國115年12月9日查核）；個案另核適用版本及地方規定。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜建築法第68條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070109&flno=68"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請依附列法規來源確認條文。"
  },
  {
    "id": "original-environment-169",
    "slug": "environment",
    "source": "original",
    "questionNo": 169,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築能源與節能",
    "question": "某建物本月計費需量取每15分鐘平均功率的最高值，單價每月每kW 220元，無契約最低需量、季節加價或其他調整。原最高與次高分別是180與120 kW，其餘皆不高於120 kW。控制後，原最高時段降為160 kW，移轉負荷僅使原次高時段升為170 kW，當月用電度數不變。單計需量費，本月少付多少？",
    "options": [
      "2,200元",
      "4,400元",
      "5,500元",
      "0元"
    ],
    "answer": 0,
    "solution": "調整後必須重排各時段，而不能只看原尖峰。最大值從180降到170 kW，後者出現在原次高時段。需量費少10×220＝2,200元。用電度數不變只表示就此簡化條件沒有度數差，不代表需量費也不變。",
    "explanation": "調整後必須重排各時段，而不能只看原尖峰。最大值從180降到170 kW，後者出現在原次高時段。需量費少10×220＝2,200元。用電度數不變只表示就此簡化條件沒有度數差，不代表需量費也不變。",
    "optionExplanations": [
      "正確：重找最高時段後，計費需量確實少10 kW。",
      "把原尖峰降幅20 kW當成全月尖峰降幅，忽略移轉後170 kW的時段。",
      "25 kW不是前後兩次最高計費需量之差。",
      "以kWh不變推論kW不變，誤把兩個計費基礎混為一談。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE FEMP：Evaluating Your Utility Rate Options",
        "url": "https://www.energy.gov/cmei/femp/evaluating-your-utility-rate-options"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-170",
    "slug": "environment",
    "source": "original",
    "questionNo": 170,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築給排水",
    "question": "有一座開放式景觀補水槽，設計要求飲用水管與槽水採物理空氣間隙隔開，且無需保留出水後的管內壓力。若有機會加設旁通軟管，哪種配置仍符合這種隔離原理？",
    "options": [
      "把補水口浸在槽內，再提高管內常用壓力",
      "讓補水末端固定懸在槽的溢流邊緣上方並保留規定的淨垂直空距，不設跨過間隙的旁通",
      "接軟管插入槽內，再把進水流量調小",
      "讓出水口高於日常水位即可，不用檢查溢流邊緣"
    ],
    "answer": 1,
    "solution": "空氣間隙是供水端和受水容器之間的物理中斷。應由出水端與溢流邊緣核對淨垂直距離，依適用要求決定尺寸；軟管等跨過間隙會使原本隔開的兩側重新相連，不能把日常水位當為最高可能水位。",
    "explanation": "空氣間隙是供水端和受水容器之間的物理中斷。應由出水端與溢流邊緣核對淨垂直距離，依適用要求決定尺寸；軟管等跨過間隙會使原本隔開的兩側重新相連，不能把日常水位當為最高可能水位。",
    "optionExplanations": [
      "正常正壓不是實體隔離，上游失壓時仍有逆虹吸風險。",
      "正確：此細部阻止槽水與供水出口建立連續液路；間隙尺寸另依適用規範。",
      "流量調小並未中斷浸水軟管造成的交叉連接。",
      "日常水位會變，堵塞或異常蓄水時可能淹沒供水出口。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA：Cross-Connection Control Manual（Air Gap）",
        "url": "https://www.epa.gov/sites/default/files/2015-09/documents/epa816r03002_0.pdf#page=22"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-171",
    "slug": "environment",
    "source": "original",
    "questionNo": 171,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築音環境",
    "question": "同樓層兩間諮詢室的隔牆已封實到樓板，門縫也符合專案要求。測試發現聲音主要從甲室回風口進入共用風管，再由乙室回風口傳出；量測證實封住甲側風口暫測時傳聲明顯下降。何者最對症？",
    "options": [
      "更換甲室桌椅吸音布料，回風不改",
      "增加共同外牆玻璃厚度",
      "重新細化兩室回風路徑，設計具所需頻帶衰減的串音抑制細部，並驗證風量與壓損",
      "只提高隔牆的實驗室隔音等級，原風路不改"
    ],
    "answer": 2,
    "solution": "兩個風口及共用風路形成繞過隔牆的空氣音路徑。對症做法是在支管配置與衰減細部上處理串音，例如改變共用路徑或設計合適的消音段；工程不能把測試用的封口永久保留，須維持應有回風，並核對壓損是否可接受。",
    "explanation": "兩個風口及共用風路形成繞過隔牆的空氣音路徑。對症做法是在支管配置與衰減細部上處理串音，例如改變共用路徑或設計合適的消音段；工程不能把測試用的封口永久保留，須維持應有回風，並核對壓損是否可接受。",
    "optionExplanations": [
      "軟家具可能減少室內反射，但未對已證實的管路路徑提供可驗證的衰減。",
      "題示沒有把聲音定位在外窗。",
      "正確：降低的是兩室之間的管路傳聲，且驗證避免以犧牲通風為代價。",
      "隔牆性能不會自動切斷繞走風管的旁通路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：Sound and Vibration（Ductborne Crosstalk）",
        "url": "https://handbook.ashrae.org/handbooks/F25/IP/F25_Ch08/F25_Ch08_ip.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-172",
    "slug": "environment",
    "source": "original",
    "questionNo": 172,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與通風",
    "question": "某乾燥地區外氣設備有彼此隔離的主送風與二次氣流。水只在二次側蒸發，二次側與主流間僅經不透水氣的熱交換面傳熱，二次氣流直接排出；題設主流側不凝結也無漏混。啟用這一段後，主送風的乾球與含濕比如何變化？",
    "options": [
      "乾球降低，含濕比提高",
      "乾球不變，含濕比降低",
      "乾球升高，含濕比提高",
      "乾球降低，含濕比不變"
    ],
    "answer": 3,
    "solution": "蒸發把二次側可利用的溫度拉低，主側隔著熱交換面把顯熱傳給二次側。在主流沒有水氣傳遞、漏混或凝結的假設下，單位乾空氣攜帶的水量不變；主流降溫後相對濕度仍可能升高，不能把相對濕度與含濕比混為一談。",
    "explanation": "蒸發把二次側可利用的溫度拉低，主側隔著熱交換面把顯熱傳給二次側。在主流沒有水氣傳遞、漏混或凝結的假設下，單位乾空氣攜帶的水量不變；主流降溫後相對濕度仍可能升高，不能把相對濕度與含濕比混為一談。",
    "optionExplanations": [
      "這是把送風直接接觸蒸發水時常見的變化套到間接裝置。",
      "題設沒有主側除濕機制，而主流確有顯熱交換。",
      "主流不是受熱加濕，也未接觸水或濕排氣。",
      "正確：兩側隔離，主流只被顯熱冷卻，含濕比不因另一股氣流蒸發而增加。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE：The Building Architectural Design（Direct/Indirect Evaporative Cooling）",
        "url": "https://www.energy.gov/sites/prod/files/2013/12/f5/sustainable_guide_ch4.pdf#page=25"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-173",
    "slug": "environment",
    "source": "original",
    "questionNo": 173,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "光環境與照明",
    "question": "靠窗的小會議室，白天有時不需開普通照明。業主要求有人進門時不自動開燈，但最後一人離開一段時間後，先前開著的普通照明應自動熄滅；緊急照明獨立且不在本題範圍。哪種控制序列最符合要求？",
    "options": [
      "手動開啟，無人延時自動關閉",
      "偵測到人自動開啟，無人仍維持開啟",
      "依時鐘早上開燈、晚上關燈，不處理室內是否有人",
      "僅以窗邊日光感測器調光，不設無人關閉程序"
    ],
    "answer": 0,
    "solution": "這是手動開、自動關的離席控制。入室者可依實際光線決定是否開燈；若燈已開，系統在偵測無人達設定時間後關閉。題目判斷的是普通照明兩個事件的控制序列，而不是單單選一種感測器名稱。",
    "explanation": "這是手動開、自動關的離席控制。入室者可依實際光線決定是否開燈；若燈已開，系統在偵測無人達設定時間後關閉。題目判斷的是普通照明兩個事件的控制序列，而不是單單選一種感測器名稱。",
    "optionExplanations": [
      "正確：進門不自動點亮，離室後又不依賴使用者記得關。",
      "進門自動開和離室不關，兩項都與要求相反。",
      "時鐘不能根據不固定的最後離席時點判斷。",
      "照度感測器知道光量，單獨並不能可靠判斷人是否離開。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE FEMP：Wireless Occupancy Sensors for Lighting Controls",
        "url": "https://www.energy.gov/sites/prod/files/2019/12/f70/wireless_occupancy_sensor_guide.pdf#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-174",
    "slug": "environment",
    "source": "original",
    "questionNo": 174,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "熱環境與外殼",
    "question": "通風雨屏外牆的背後有排水與通風空腔，空腔內側緊鄰低密度纖維保溫層。測試確認冷天外風吹過板縫、局部流經保溫層外側與縫隙，但未流入室內，該區熱損失仍增加。哪項處理最針對所述現象並保留雨屏功能？",
    "options": [
      "加強室內除濕，讓外側氣流自行停止",
      "依組件設計補作能阻止風吹入保溫層的連續防風細部，處理邊緣與接縫，同時保留外側排水與通風",
      "封死外側所有排水開口，只調整室內風機轉速",
      "增加室內玻璃透光率以抵銷熱損失"
    ],
    "answer": 1,
    "solution": "這是風洗：戶外氣流進入或流經透氣保溫材及其縫隙，增加對流換熱，所以即使沒有室內穿堂風，保溫性能仍會下降。應阻止風流經保溫層，而不是毫無區分地拿掉雨屏空腔的排水通風功能。",
    "explanation": "這是風洗：戶外氣流進入或流經透氣保溫材及其縫隙，增加對流換熱，所以即使沒有室內穿堂風，保溫性能仍會下降。應阻止風流經保溫層，而不是毫無區分地拿掉雨屏空腔的排水通風功能。",
    "optionExplanations": [
      "室內除濕不會關閉已找到的外側氣流路徑。",
      "正確：連續防風層和邊緣處理針對氣流，且保留本來需要的室外空腔。",
      "封死排水帶來水分風險，且室內風速不是此題已定位的驅動。",
      "日射得熱改變並未修復保溫層遭風洗的問題。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Building Science Corporation：BSD-014 Air Flow Control in Buildings（Wind Washing）",
        "url": "https://buildingscience.com/documents/digests/bsd-014-air-flow-control-in-buildings"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-175",
    "slug": "environment",
    "source": "original",
    "questionNo": 175,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "戶外環境與雨水",
    "question": "一處庭園滴灌仍用預排時間啟動，但要求細雨後即使天氣轉晴，只要根區仍夠濕就略過當日澆灌。打算使用允許或禁止既定澆灌行程的土壤含水控制器，不改成由控制器自行產生時程。哪種設定直接符合目標？",
    "options": [
      "只讀屋頂風速，風小便執行既定澆灌",
      "以屋頂表面是否潮濕當作根區含水量",
      "將感測器放在代表性根區，當在排程時點讀值達已設定的足夠濕度就跳過該次",
      "感測器只接顯示螢幕，控制閥永遠照排程啟動"
    ],
    "answer": 2,
    "solution": "這種控制器判斷的是既定時點能否澆灌，而非用來預報天氣或自行啟動未預排的時程。根區代表位置能提供所需的土壤含水資訊；若到時土仍足夠濕，就由控制器攔截原本會啟動的澆灌。",
    "explanation": "這種控制器判斷的是既定時點能否澆灌，而非用來預報天氣或自行啟動未預排的時程。根區代表位置能提供所需的土壤含水資訊；若到時土仍足夠濕，就由控制器攔截原本會啟動的澆灌。",
    "optionExplanations": [
      "風速無法直接顯示根區是否還夠濕。",
      "屋面乾濕與根區含水受不同材料、排水及曝曬支配，不能等同。",
      "正確：將代表性讀值與門檻比較，直接決定這次既定行程是否略過。",
      "量測跟閥門沒有連動，不能阻止不必要的澆灌。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA WaterSense：Soil Moisture-Based Irrigation Controllers",
        "url": "https://www.epa.gov/watersense/soil-moisture-based-irrigation-controllers"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-176",
    "slug": "environment",
    "source": "original",
    "questionNo": 176,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "光環境與照明",
    "question": "藝廊比較兩款燈，色溫及展示面照度均相同，TM-30的平均色彩保真指數 Rf 也相近。但策展人關心其中一款是否特別讓藍色過飽和，而不只是想知道所有顏色的平均飽和趨勢。應加看哪項資料？",
    "options": [
      "整體照明功率密度",
      "展示桌面的水平照度重測",
      "只看TM-30整體色域指數Rg，無須看色相分布",
      "查藍色所在色相分區的局部彩度偏移，並看色彩向量圖"
    ],
    "answer": 3,
    "solution": "Rf是整體保真摘要，Rg則概括整體色域；不同色相可能一部分擴張、另一部分收縮，整體相近也不能推知藍色的表現。色相分區的局部彩度偏移與色彩向量圖可追到藍色色相在參考光源下的比較變化。",
    "explanation": "Rf是整體保真摘要，Rg則概括整體色域；不同色相可能一部分擴張、另一部分收縮，整體相近也不能推知藍色的表現。色相分區的局部彩度偏移與色彩向量圖可追到藍色色相在參考光源下的比較變化。",
    "optionExplanations": [
      "功率密度說明用電配置，沒有特定色相的再現資訊。",
      "照度測量描述受光量，不會測出參考與測試光源的藍色彩度差。",
      "Rg為整體摘要，可以掩蓋各色相方向與大小的差異。",
      "正確：特定色相分區可判斷該色相平均彩度的增減，向量圖也能呈現方向差異。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE：TM-30, Color Preference, and More（Gamut Shape）",
        "url": "https://www.energy.gov/sites/prod/files/2016/04/f30/royer-tm30-color-lightfair2016.pdf#page=17"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-157",
    "slug": "construction",
    "source": "original",
    "questionNo": 157,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工放樣與查驗",
    "question": "鋪面試作的同一橫斷面上，完成面高點至排水側低點的水平投影距離為2.40 m。核准設計指定單一橫坡1.75%，由高點降向低點。若高點完工標高為EL 100.000 m，低點該放多少？",
    "options": [
      "EL 99.958 m",
      "EL 99.9825 m",
      "EL 100.042 m",
      "EL 99.580 m"
    ],
    "answer": 0,
    "solution": "橫坡百分數以高程變化量除以水平距離。將1.75%寫成0.0175，乘2.40 m得落差0.042 m。排水側是低點，從100.000扣掉0.042，得到99.958 m；現場同時應核對坡向，不能只看數值大小。",
    "explanation": "橫坡百分數以高程變化量除以水平距離。將1.75%寫成0.0175，乘2.40 m得落差0.042 m。排水側是低點，從100.000扣掉0.042，得到99.958 m；現場同時應核對坡向，不能只看數值大小。",
    "optionExplanations": [
      "正確：低42 mm且方向正確，代回高差除以水平距離得1.75%。",
      "只把0.0175當成落差公尺數，沒有乘2.40 m。",
      "42 mm的量值正確，但加到高點上反轉坡向。",
      "落差420 mm對應本段17.5%，百分數小數點用錯。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：Bridge Geometry Manual（Cross Slope）",
        "url": "https://www.fhwa.dot.gov/bridge/pubs/hif22034.pdf#page=53"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-158",
    "slug": "construction",
    "source": "original",
    "questionNo": 158,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "排水工程與管線",
    "question": "一段回填後可進行檢測的柔性重力排水管，專案以基準內徑300 mm的95%作為最小有效通過尺寸，須以等尺寸剛性通規查驗。已排除異物與接頭錯口，通規在一處疑似橢圓段停下，不得強拉。下列何者合理？",
    "options": [
      "應改用300 mm通規，原停點仍可直接驗收",
      "應用285 mm通規；不通過應標記調查，不能用水密合格替代",
      "應用315 mm通規，因許可變形要加回基準值",
      "應改用284 mm通規，只要它過就視為原標準合格"
    ],
    "answer": 1,
    "solution": "專案最小限值是300×0.95＝285 mm。通規檢查的是指定尺寸是否可通過，不是測漏；到停點應記錄範圍並依核准程序複查管形與支承。不能把通規硬拉過去或換小通規，否則無法證明達到原門檻。",
    "explanation": "專案最小限值是300×0.95＝285 mm。通規檢查的是指定尺寸是否可通過，不是測漏；到停點應記錄範圍並依核准程序複查管形與支承。不能把通規硬拉過去或換小通規，否則無法證明達到原門檻。",
    "optionExplanations": [
      "300 mm是基準而非題設限值，且卡點不能未經調查直接接受。",
      "正確：285 mm對應要求，卡點應按幾何查驗目的另查。",
      "乘上1.05將通規變成比基準管徑還大，與允許縮減的語意相反。",
      "284 mm僅為基準的94.67%左右，過了也不能證明285 mm可通過。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Plastics Pipe Institute：Drainage Handbook Chapter 10, Inspection, Maintenance and Repair",
        "url": "https://www.plasticpipe.org/common/Uploaded%20files/1-PPI/Manuals-Design%20Guides/Drainage%20Handbook/1st%20Edition/Chapter%2010%20-%20InspMaintRpr_Final.pdf#page=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-159",
    "slug": "construction",
    "source": "original",
    "questionNo": 159,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "土方與路面工程",
    "question": "施工道路的粒料底層放在潮濕、細料多的路床上。核准圖指定相容的分隔用地工織物；樣段在缺布處經車輛反覆通行後，細泥進入原本潔淨的粒料層。針對此問題，哪項查驗最有效？",
    "options": [
      "只補足粒料的顏色與標稱粒徑，不處理缺布",
      "在表面塗防水漆，把所有水都留在路面",
      "覆蓋前核對分隔織物完整與搭接做法，修復破損及缺口，再依核准工法覆蓋",
      "只提升施工車輛輪壓，使粒料更快沉入路床"
    ],
    "answer": 2,
    "solution": "此處分隔層的主要任務是防止路床細料上移及粗粒下陷造成兩層混雜。覆蓋前要確認容易失去分隔功能的邊緣、搭接及破損位置。織物仍須符合專案對透水、保土及施工耐損的要求，不是任意薄膜即可替代。",
    "explanation": "此處分隔層的主要任務是防止路床細料上移及粗粒下陷造成兩層混雜。覆蓋前要確認容易失去分隔功能的邊緣、搭接及破損位置。織物仍須符合專案對透水、保土及施工耐損的要求，不是任意薄膜即可替代。",
    "optionExplanations": [
      "粒料與規格一致無法補上一條仍開放的混雜路徑。",
      "表面塗層沒有恢復兩層中間的分隔功能，也未核對整體排水。",
      "正確：修復在界面上會讓細料穿入的缺口，目標與已觀察到的機制相符。",
      "輪壓提高不能替代分隔，還可能加重擾動。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：Geotechnical Aspects of Pavements（Geotextile Separation）",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/05037/07d.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-160",
    "slug": "construction",
    "source": "original",
    "questionNo": 160,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工安全與臨時工程",
    "question": "室內整修要在金屬隔牆的一側熱作，另一側是堆有可燃物且從熱作位置看不到的房間。牆上另有可讓火花通過的不封閉孔。何項是開工前最適當的決策？",
    "options": [
      "只在火花可見的作業面擺一具滅火器，就算另一側已受控制",
      "從隔牆正面摸到不燙，免查另一側",
      "熱作完成才派人進另一側檢查，作業中不處理",
      "先依現場熱作計畫查核並移除或保護兩側可燃物、控制孔隙火花，依風險配置監火及作業後巡查；不能控制就不開工"
    ],
    "answer": 3,
    "solution": "熱作的火花可穿過孔隙，金屬也可能把熱傳至視線外。在開工前將牆兩側納入風險控制、必要時安排監火及工後巡查，才能處理真正的暴露區；本題不訂各地適用時數或許可規定。",
    "explanation": "熱作的火花可穿過孔隙，金屬也可能把熱傳至視線外。在開工前將牆兩側納入風險控制、必要時安排監火及工後巡查，才能處理真正的暴露區；本題不訂各地適用時數或許可規定。",
    "optionExplanations": [
      "正面有滅火器不會移除背側可燃物，也不能觀察背側火星。",
      "單次觸摸無法預測升溫或火花穿孔，不應據此開工。",
      "延後查看讓熱作過程中已可能發生的引燃無人處理。",
      "正確：在施工開始前控制兩側風險並維持必要監測，符合熱作防火原理。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA：Construction Welding Fire Prevention §§1926.352(e)–(f)",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.352"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-161",
    "slug": "construction",
    "source": "original",
    "questionNo": 161,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "預鑄與組裝工程",
    "question": "工地現澆後翻豎的一片大型混凝土牆板，目前已校到垂直並設有核准的臨時斜撐。固定牆板側向穩定的永久連接尚未完工。工班想先拆斜撐讓外部鋪面施工。何者適當？",
    "options": [
      "保留核准臨時支撐，直到永久連接具備所要求的承載及整體穩定並經核准解除；如需改工序，先核定替代支撐",
      "垂直度合格代表牆板能獨自承受施工期側力",
      "只要起重吊具已拆，斜撐也能同時拆",
      "以加重牆腳附近的未固定材料堆代替核准斜撐"
    ],
    "answer": 0,
    "solution": "放樣校正證明牆板的位置符合要求，不能證明現階段已建立抗側力路徑。臨時斜撐須維持到永久連接確已具備承載與穩定能力；拆除時點依計畫確認，涉及工序改變也應先有替代措施核准。",
    "explanation": "放樣校正證明牆板的位置符合要求，不能證明現階段已建立抗側力路徑。臨時斜撐須維持到永久連接確已具備承載與穩定能力；拆除時點依計畫確認，涉及工序改變也應先有替代措施核准。",
    "optionExplanations": [
      "正確：辨明兩種工況的抗側力路徑，未完成移交前不自行拆除。",
      "幾何垂直不等同於能抵抗風、施工碰撞等側力。",
      "能鬆吊鉤只證明核准的安裝狀態，並非永久穩定。",
      "材料堆不是可靠或經核准的正向支撐，且可能造成新荷載。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI：Design Guide for Tilt-Up Concrete Panels，Chapter 12",
        "url": "https://www.concrete.org/Portals/0/Files/PDF/Previews/551_2R-15_PREVIEW.pdf#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-162",
    "slug": "construction",
    "source": "original",
    "questionNo": 162,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工機具與搬運",
    "question": "標有額定荷重及特定荷重中心的堆高機，要搬運質量低於銘牌荷重、但重心比銘牌載重中心更遠的長設備。目前沒有該伸距與提升高度的核准能力資料。何者適當？",
    "options": [
      "重量低於銘牌，任何重心位置都可搬運",
      "先不搬運，依實際荷重中心、提升高度及附件確認該機核准能力或改用合適裝備",
      "先升到最高測試尾輪會不會離地，沒離地才算合格",
      "加人站在車體後端當配重即可使用銘牌能力"
    ],
    "answer": 1,
    "solution": "額定載重只對相應荷重中心與規定配置成立。重心前移使荷重力矩增加，可能在重量未超銘牌時先逼近穩定或設備限制；應按實際吊載配置查合格資料與程序，不能把簡單力矩估算或實際試翻當作核准額定值。",
    "explanation": "額定載重只對相應荷重中心與規定配置成立。重心前移使荷重力矩增加，可能在重量未超銘牌時先逼近穩定或設備限制；應按實際吊載配置查合格資料與程序，不能把簡單力矩估算或實際試翻當作核准額定值。",
    "optionExplanations": [
      "同一重量，重心越遠對前傾的力矩越大。",
      "正確：以核准載重資料查證當前配置，缺資料先停工。",
      "接近翻覆的現場試驗不是安全的額定查證方法。",
      "以人當臨時配重危險，且改變機具配置，未經核准不可行。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA：Powered Industrial Trucks, Load Handling",
        "url": "https://www.osha.gov/etools/powered-industrial-trucks/operating-forklift/load-handling"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-163",
    "slug": "construction",
    "source": "original",
    "questionNo": 163,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "基礎工程與試驗",
    "question": "鑽掘樁已按核准方案預埋通暢的聲測管。監造要確認不同兩管之間的樁體混凝土是否有可疑深度區段，並不要求此試驗直接提供軸向承載力。哪一項最符合本次查驗目標？",
    "options": [
      "做樁頂靜力載重試驗，載重曲線即可直接標出各管對間異常深度",
      "只測澆置時的坍度，據此判斷硬化後的每一深度",
      "用跨孔聲波檢測對不同管對量測波傳遞，標出異常深度供工程評估",
      "只查預拌出貨時間，用它取代成樁完整性查驗"
    ],
    "answer": 2,
    "solution": "跨孔聲波法在一管放發射探頭、另一管放接收探頭，沿深度比較到達時間與訊號變化，定位該管對所採樣區域的可疑位置。結果不直接給出軸向承載力，也不能保證查遍聲測管包圍範圍以外的所有混凝土，異常應另行判釋。",
    "explanation": "跨孔聲波法在一管放發射探頭、另一管放接收探頭，沿深度比較到達時間與訊號變化，定位該管對所採樣區域的可疑位置。結果不直接給出軸向承載力，也不能保證查遍聲測管包圍範圍以外的所有混凝土，異常應另行判釋。",
    "optionExplanations": [
      "載重試驗主要提供樁與土整體的荷重位移反應，不等於管對間深度掃描。",
      "坍度屬新拌混凝土工作性，不量出硬化樁內局部狀況。",
      "正確：量測方向與深度正對應本次完整性查驗目的，異常可後續調查。",
      "出貨紀錄有助溯源，不能量到兩管間的波傳或既成異常。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：Design and Construction of Continuous Flight Auger Piles, §7.5.3",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/gec8/gec8.pdf#page=209"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-164",
    "slug": "construction",
    "source": "original",
    "questionNo": 164,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "飾面與磁磚工程",
    "question": "大尺寸地磚的樣段剛貼完，仍在核准可調整時間內。表面看來平整，但尚未查驗黏結砂漿是否接觸磚背各區，特別是邊和角。哪一作法最直接檢查實際覆蓋？",
    "options": [
      "量面磚平整度，合格即把覆蓋率視為合格",
      "只按用掉的砂漿袋數除以面積，不必看分布",
      "先把磚縫填滿，靠縫隙外觀判斷磚底空隙",
      "依核准抽查方式趁新鮮掀取代表磚，觀察磚背與基底的實際砂漿接觸、邊角及梳紋塌合情形，再按程序復裝"
    ],
    "answer": 3,
    "solution": "覆蓋率描述磚背與砂漿實際接觸的分布。面層平齊仍可能有大面空隙或邊角不受支承，因此樣段應趁砂漿尚可處理時依核准程序掀片查看，以本案條件核對是否需調整工法，再恢復抽查位置。",
    "explanation": "覆蓋率描述磚背與砂漿實際接觸的分布。面層平齊仍可能有大面空隙或邊角不受支承，因此樣段應趁砂漿尚可處理時依核准程序掀片查看，以本案條件核對是否需調整工法，再恢復抽查位置。",
    "optionExplanations": [
      "平整度描述外露面的高程與高低差，不能證明背面黏結。",
      "總用量相同仍可能局部有厚料與大空洞。",
      "填縫不代表砂漿已充實磚背，還會妨礙調整。",
      "正確：新鮮掀片提供被遮蔽界面的直接證據，並可立即修正工法。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MAPEI：Ultralite Mortar Technical Data Sheet, Product Application",
        "url": "https://cdnmedia.mapei.com/docs/librariesprovider10/products-documents/1_3000138_mapei-ultralite-mortar-_en-us_4e2161111a37475ea5ded5a7c87eb678.pdf?sfvrsn=6f646d5_0#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-173",
    "slug": "structure",
    "source": "original",
    "questionNo": 173,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料力學與組合梁",
    "question": "一組合梁的上部翼板以兩列相同緊固件接到腹部，兩列對稱且在相同縱向位置各一支。指定區段的剪力V為80 kN，整梁對中性軸的I為60×10⁶ mm⁴，上翼板對該軸的面積一次矩Q為120×10³ mm³。縱向間距150 mm，理想均分且q＝VQ/I在該段不變。單支緊固件傳遞的縱向剪力為何？",
    "options": [
      "12 kN",
      "24 kN",
      "0.16 kN",
      "48 kN"
    ],
    "answer": 0,
    "solution": "將80 kN換成80,000 N，介面總剪力流q＝80,000×120,000÷60,000,000＝160 N/mm。每一排距長度需傳24,000 N；同一位置有兩支共同分擔，各12,000 N。反驗兩支合力除以150 mm確為160 N/mm。",
    "explanation": "將80 kN換成80,000 N，介面總剪力流q＝80,000×120,000÷60,000,000＝160 N/mm。每一排距長度需傳24,000 N；同一位置有兩支共同分擔，各12,000 N。反驗兩支合力除以150 mm確為160 N/mm。",
    "optionExplanations": [
      "正確：將單位長度的介面力乘排距、再在兩支之間均分。",
      "24 kN是該排兩支的總和，不是每支。",
      "0.16是以kN/mm表示的剪力流數值，未乘排距或分配。",
      "將整排需求又乘以兩列，重複計入緊固件數目。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "University of Illinois：Mechanics Reference – Transverse Shear Flow",
        "url": "https://mechref.engr.illinois.edu/sol/transverse.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-174",
    "slug": "structure",
    "source": "original",
    "questionNo": 174,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼結構與接合",
    "question": "一受拉平鋼板寬180 mm、厚10 mm。只比較兩條指定的幾何淨斷面路徑：直線穿過1個孔、鋸齒線穿過2個孔且僅有1段交錯。每孔有效扣除寬已取22 mm，兩孔沿拉力方向錯距s為40 mm、垂直拉力方向的橫距g為50 mm，以s²/(4g)加回交錯路徑寬度。忽略剪滯和其他破壞，哪條路徑控制且面積多少？",
    "options": [
      "直線，1,580 mm²",
      "鋸齒線，1,440 mm²",
      "鋸齒線，1,360 mm²",
      "鋸齒線，1,520 mm²"
    ],
    "answer": 1,
    "solution": "直線淨寬為180−22＝158 mm。鋸齒線淨寬為180−44＋40²/(4×50)＝144 mm；加回僅8 mm，尚不足抵銷第二孔22 mm的扣除。比較兩路徑，較小的144 mm乘10 mm得1,440 mm²。",
    "explanation": "直線淨寬為180−22＝158 mm。鋸齒線淨寬為180−44＋40²/(4×50)＝144 mm；加回僅8 mm，尚不足抵銷第二孔22 mm的扣除。比較兩路徑，較小的144 mm乘10 mm得1,440 mm²。",
    "optionExplanations": [
      "算出直線面積，但它較大，不是幾何控制面。",
      "正確：同時適用交錯修正與最小淨面判定。",
      "兩孔都扣了，但漏掉8 mm交錯加回。",
      "交錯只有一段，重複加回8 mm才會得到此值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC/NSBA：Steel Bridge Design Handbook（Staggered Hole Net Area）",
        "url": "https://www.aisc.org/globalassets/nsba/design-resources/steel-bridge-design-handbook/b904_sbdh_chapter4.pdf#page=71"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-175",
    "slug": "structure",
    "source": "original",
    "questionNo": 175,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構力學與變位",
    "question": "一彈性梁A至B區段EI固定為30,000 kN·m²。該段的M圖由互不重疊的兩個三角形組成：第一段底長2 m、正峰值120 kN·m；第二段底長1 m、負峰值−60 kN·m。採曲率與轉角微分同號的慣例，求θB−θA。",
    "options": [
      "＋0.0050 rad",
      "−0.0030 rad",
      "＋0.0030 rad",
      "＋0.0060 rad"
    ],
    "answer": 2,
    "solution": "第一力矩面積定理以M/EI圖的有號面積求兩點轉角差。正三角形面積120 kN·m²，負三角形−30 kN·m²；淨值90 kN·m²。除以EI得＋0.0030 rad。也可分別得到＋0.0040與−0.0010 rad再相加。",
    "explanation": "第一力矩面積定理以M/EI圖的有號面積求兩點轉角差。正三角形面積120 kN·m²，負三角形−30 kN·m²；淨值90 kN·m²。除以EI得＋0.0030 rad。也可分別得到＋0.0040與−0.0010 rad再相加。",
    "optionExplanations": [
      "把兩三角形都當正面積，錯將120與30相加。",
      "積分確有正負，但本題正區影響較大，結果應為正。",
      "正確：使用有號面積並除以固定EI，所得是指定方向的轉角差。",
      "把兩段三角形都當同峰值矩形，面積失去1/2係數。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Purdue CE 474：Introductory Review – Moment-Area Theorems",
        "url": "https://engineering.purdue.edu/~aprakas/CE474/CE474-Ch1-IntroReview.pdf#page=21"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-176",
    "slug": "structure",
    "source": "original",
    "questionNo": 176,
    "year": 0,
    "subject": "建築結構",
    "chapter": "土壤力學與耐震",
    "question": "一飽和砂層測點在短時間內的垂直總應力可視為130 kPa不變。震動前孔隙水壓40 kPa，循環作用期間升到115 kPa。用垂直有效應力＝垂直總應力−孔隙水壓。哪一項同時正確計算震前、震中兩值，並指出物理意義？",
    "options": [
      "90、245 kPa；水壓越大顆粒承壓越高",
      "130、130 kPa；只要總應力不變就沒有土骨架應力改變",
      "90、55 kPa；應從總應力只扣震動所增的水壓",
      "90、15 kPa；顆粒骨架承受的垂直有效應力降低"
    ],
    "answer": 3,
    "solution": "震前骨架有效應力是130−40＝90 kPa；震中是130−115＝15 kPa。孔隙水壓增75 kPa，有效應力在總應力不變時恰減75 kPa。這解釋飽和砂在震時可能弱化，但僅憑兩個數值不能做完整液化判定。",
    "explanation": "震前骨架有效應力是130−40＝90 kPa；震中是130−115＝15 kPa。孔隙水壓增75 kPa，有效應力在總應力不變時恰減75 kPa。這解釋飽和砂在震時可能弱化，但僅憑兩個數值不能做完整液化判定。",
    "optionExplanations": [
      "245 kPa把震中水壓加到總應力，與有效應力關係相反。",
      "總應力固定仍會在孔隙水與土骨架之間重新分配。",
      "130減水壓增量75不是震中有效值，漏掉既有40 kPa水壓。",
      "正確：正確扣除兩個時點各自水壓，結果顯示骨架承壓降低。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USGS：What Are the Effects of Earthquakes? — Liquefaction",
        "url": "https://www.usgs.gov/programs/earthquake-hazards/what-are-effects-earthquakes"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-177",
    "slug": "structure",
    "source": "original",
    "questionNo": 177,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震系統與載重路徑",
    "question": "某輕構造樓層的樓板原在平面內傳遞水平地震力。增設大樓梯開口後，開口切斷原直達剪力牆的傳力帶，剩餘板帶狹窄。題設不問規範免檢門檻。何者最接近必要的結構檢核？",
    "options": [
      "重建開口周圍的平面內傳力路徑，驗算剩餘板帶、必要的弦桿與集力構件、以及接合到抗側構件的連續性",
      "只要新增樓梯能承受人員重量，即自動恢復原本面內路徑",
      "只檢查開口兩側梁的垂直彎矩，樓層面內力不需更新",
      "只核對樓板總面積減少比例，比例較小便能忽略位置"
    ],
    "answer": 0,
    "solution": "樓板隔板把地震慣性力送進牆或構架。開口切到原路徑後，力須從邊緣及剩餘板帶繞行，可能改變板帶剪力、弦桿軸力與集力接合需求；須用可連接到抗側系統的模型追蹤力流，不能僅檢核垂直承載。",
    "explanation": "樓板隔板把地震慣性力送進牆或構架。開口切到原路徑後，力須從邊緣及剩餘板帶繞行，可能改變板帶剪力、弦桿軸力與集力接合需求；須用可連接到抗側系統的模型追蹤力流，不能僅檢核垂直承載。",
    "optionExplanations": [
      "正確：同時處理繞行路徑、構件承載和接合連續性。",
      "樓梯的重力承重功能不保證能傳遞隔板設計內力。",
      "垂直彎矩驗算不能代表水平隔板剪力或弦桿拉壓。",
      "同大小開口位於不同傳力帶的效果不同，面積比不足以判斷。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FEMA P-232：Homebuilders’ Guide to Earthquake-Resistant Design and Construction，Floor Openings",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-232_september2024.pdf#page=99"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-178",
    "slug": "structure",
    "source": "original",
    "questionNo": 178,
    "year": 0,
    "subject": "建築結構",
    "chapter": "木構造與耐震",
    "question": "一木構架覆板剪力牆受水平力，牆底沿長度的錨栓已足以抵抗平移滑動，但靠某端的上拔力超出該端可依專案計入的重力穩定作用。只問未補足的主要傳力需求，何者正確？",
    "options": [
      "只增大跨中底板錨栓的抗剪能力",
      "在受拉端建立經設計的抗拔拉結，將端柱拉力傳到下方承重構件或基礎",
      "把受壓端的承壓墊取消，讓牆底靠摩擦承受上拔",
      "將面板換成更厚但不補端柱到下層的接合"
    ],
    "answer": 1,
    "solution": "水平力除了引起牆底滑移，也形成傾覆矩，後者常由兩端的一拉一壓形成力偶。題示滑移錨栓足夠但重力不足補足端部拉力，因此受拉端到下方結構需要連續抗拔路徑。實際反向荷載亦須按設計檢視另一端。",
    "explanation": "水平力除了引起牆底滑移，也形成傾覆矩，後者常由兩端的一拉一壓形成力偶。題示滑移錨栓足夠但重力不足補足端部拉力，因此受拉端到下方結構需要連續抗拔路徑。實際反向荷載亦須按設計檢視另一端。",
    "optionExplanations": [
      "增加底部抗剪不能直接解決端部拉力傳到下層的需求。",
      "正確：拉結對應端部抗拔，需同時驗算相關下游接合。",
      "摩擦不能傳遞端部抬升造成的拉力。",
      "提高面板本體能力不會補上端柱至下部結構的傳力缺口。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WoodWorks：Using Dead Loads to Resist Shear Wall Overturning",
        "url": "https://www.woodworks.org/resources/using-dead-loads-to-resist-shear-wall-overturning/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-179",
    "slug": "structure",
    "source": "original",
    "questionNo": 179,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土與時間效應",
    "question": "一條混凝土試件在乾燥過程中的軸向縮短受到剛性夾具拘束。另一比較模型的自由收縮歷程、材料初始彈性與拘束相同，實際模型另允許拉伸徐變。只比較相同時點、尚未開裂的拘束拉應力，何者合理？",
    "options": [
      "兩模型的拉應力永遠相同，因為自由收縮曲線相同",
      "允許徐變就完全不會累積拉應力",
      "拉伸徐變可容納部分機械拉應變，因此可使拘束拉應力比無徐變的彈性預測低",
      "拘束收縮一定形成純壓力，徐變只會讓壓力增加"
    ],
    "answer": 2,
    "solution": "試件本來要縮短，外部拘束卻維持長度，因而產生抵消自由收縮的機械拉應變。無徐變模型須以即時彈性拉應變補足；可徐變模型則能隨時間以部分拉伸徐變分擔，故拉應力會相對鬆弛，仍可能大到造成開裂。",
    "explanation": "試件本來要縮短，外部拘束卻維持長度，因而產生抵消自由收縮的機械拉應變。無徐變模型須以即時彈性拉應變補足；可徐變模型則能隨時間以部分拉伸徐變分擔，故拉應力會相對鬆弛，仍可能大到造成開裂。",
    "optionExplanations": [
      "自由收縮相同，不表示維持長度所需的應力歷程相同。",
      "有鬆弛不等於沒有應力，也不能據此保證不開裂。",
      "正確：固定拘束下，時間依賴的拉伸變形使應力相對降低。",
      "抵抗自然縮短需要把試件拉回原長，軸向反力為拉。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI 224R：Control of Cracking in Concrete Structures，Restrained Shrinkage",
        "url": "https://www.concrete.org/Portals/0/Files/PDF/224R_01Ch3.pdf?ver=Tnl1b2T-OS95d_JUQKCNtg%3D%3D#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-180",
    "slug": "structure",
    "source": "original",
    "questionNo": 180,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼結構與接合",
    "question": "厚軋製鋼板組成高拘束T形接頭。無服役荷載時已有板內階梯狀裂面，大致沿軋製面分布；調查指出銲道冷卻收縮對母板厚度方向造成很大應變。應優先檢討哪種現象及其風險因子？",
    "options": [
      "梁翼板側扭挫屈，僅因未支撐長度過長",
      "螺栓孔壁承壓，於孔壁碰到螺桿後才會出現",
      "鋼板疲勞，須先累積多年車輛循環荷載才符合題意",
      "母板的層狀撕裂，應分析厚度方向延性與銲縮拘束"
    ],
    "answer": 3,
    "solution": "層狀撕裂可能在高拘束厚板接合的製作期，由銲道冷卻收縮引發厚度方向應變；裂面與軋鋼方向性及母材厚度方向延性相關。應由合格者檢討細部與材料；現場徵象不是免除檢測即可確認缺陷的依據。",
    "explanation": "層狀撕裂可能在高拘束厚板接合的製作期，由銲道冷卻收縮引發厚度方向應變；裂面與軋鋼方向性及母材厚度方向延性相關。應由合格者檢討細部與材料；現場徵象不是免除檢測即可確認缺陷的依據。",
    "optionExplanations": [
      "側扭挫屈是受彎構材的整體不穩定，不解釋製作時母板階梯裂面。",
      "題目未出現承壓螺栓或孔壁變形，且裂面在母板內。",
      "疲勞需反覆應力，題目給的是製作收縮與拘束的線索。",
      "正確：與厚度向銲縮應變、母板方向性及製作階段均相符。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-08",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC：Connections FAQ，Lamellar Tearing",
        "url": "https://www.aisc.org/aisc/solutions-center/engineering-faqs/5-connections/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-125",
    "slug": "law",
    "source": "original",
    "questionNo": 125,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "市立圖書館以選擇性招標辦理展示工程，資格審查公告誤載收件地點。依《政府採購法》第27條第1項，修正公告應如何公開？",
    "options": [
      "刊登於政府採購公報並公開於資訊網路",
      "只張貼於圖書館與機關內網",
      "只通知已詢問的廠商",
      "只刊登政府採購公報"
    ],
    "answer": 0,
    "solution": "公開招標或選擇性招標的公告，都應刊登政府採購公報並公開於資訊網路。既有公告內容修正也適用；收件地址會影響尚未領標的人，不能只向已接觸機關的廠商說明。",
    "explanation": "公開招標或選擇性招標的公告，都應刊登政府採購公報並公開於資訊網路。既有公告內容修正也適用；收件地址會影響尚未領標的人，不能只向已接觸機關的廠商說明。",
    "optionExplanations": [
      "正確：兩個法定公開管道都具備。",
      "館內及內部網站無法代替法定公開方式。",
      "已詢問者不是所有可能參與的廠商。",
      "漏了資訊網路，並不是兩種管道任選。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第27條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=27"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-law-126",
    "slug": "law",
    "source": "original",
    "questionNo": 126,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "校舍修繕公開招標。承辦發售紙本招標文件，想登記領標廠商名稱供內部分析。只依《政府採購法》第29條第1項，應如何處理？",
    "options": [
      "只供內部使用即可登記",
      "發售時不得登記領標廠商名稱",
      "廠商簽同意書就可以登記",
      "只有免費發給不得登記"
    ],
    "answer": 1,
    "solution": "第29條第1項把公開發給、發售及郵遞納入規範，不得登記領標廠商名稱。領取招標文件與正式投標是不同階段，不能把取得文件本身當成正式送件或用來建立參與廠商名單。",
    "explanation": "第29條第1項把公開發給、發售及郵遞納入規範，不得登記領標廠商名稱。領取招標文件與正式投標是不同階段，不能把取得文件本身當成正式送件或用來建立參與廠商名單。",
    "optionExplanations": [
      "未對外公開不能解除登記限制。",
      "正確：發售屬於條文涵蓋的方式。",
      "條文沒有廠商同意就可登記的例外。",
      "發售和發給都受規範。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第29條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=29"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-law-127",
    "slug": "law",
    "source": "original",
    "questionNo": 127,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "工程價格標已開但尚未決標，機關也未在招標文件公告底價。只依《政府採購法》第34條第3項，廠商可要求立即公開底價嗎？",
    "options": [
      "開標後應立即對各投標人公開",
      "開標後可先公開給出價最低者",
      "決標前仍保密，決標後除特殊情形外應公開",
      "未在招標文件公告，決標後也永遠不得公開"
    ],
    "answer": 2,
    "solution": "底價在開標後、決標前原則仍須保密，決標後才原則公開。機關可視實際需要事先在招標文件中公告，但本題已排除該情況；投標價格開出不表示機關底價也已解密。",
    "explanation": "底價在開標後、決標前原則仍須保密，決標後才原則公開。機關可視實際需要事先在招標文件中公告，但本題已排除該情況；投標價格開出不表示機關底價也已解密。",
    "optionExplanations": [
      "混淆開標與決標的時點。",
      "最低出價不會使保密義務解除。",
      "正確：區分正確的公開時點與例外。",
      "決標後原則公開，不是永遠保密。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第34條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=34"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-law-128",
    "slug": "law",
    "source": "original",
    "questionNo": 128,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "校舍外牆工程招標文件依《政府採購法》第35條允許提出替代工法。某方案能縮短工期，但降低原要求的防火功能。何者正確？",
    "options": [
      "能縮短工期即可降低防火功能",
      "只要投標前提出，功能可按廠商慣例降低",
      "工法不屬於可替代範圍",
      "工法是可替代的類型，但須維持原有功能"
    ],
    "answer": 3,
    "solution": "第35條的兩個要件要分開看：文件允許，且原有功能不得降低。工法可以提替代，縮短工期也可能是效益，但不能抵銷防火功能下降；功能相當也仍需要依招標程序審查。",
    "explanation": "第35條的兩個要件要分開看：文件允許，且原有功能不得降低。工法可以提替代，縮短工期也可能是效益，但不能抵銷防火功能下降；功能相當也仍需要依招標程序審查。",
    "optionExplanations": [
      "工期效益無法豁免維持功能。",
      "提出得早不會取得降規權。",
      "法條明列工法。",
      "正確：同時辨認替代範圍與功能限制。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第35條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=35"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-law-129",
    "slug": "law",
    "source": "original",
    "questionNo": 129,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "公共活動中心更換一般照明設備，機關擬要求廠商在該區設立滿十年。題設確認與本案履約所需能力無關。依《政府採購法》第37條第1項如何處理？",
    "options": [
      "移除與履約無關的限制，資格應以必要能力為限且不得不當限制競爭",
      "門檻對所有廠商一致就可以保留",
      "改列業績資格就可以保留",
      "為行政便利可保留區域與年資門檻"
    ],
    "answer": 0,
    "solution": "第37條要求資格可用來確認履行契約所必需的能力，且不得不當限制競爭。題設已排除地區及年資與必要能力的關聯，不能僅以門檻文字表面一致、列入資格文件或行政便利作為保留理由。",
    "explanation": "第37條要求資格可用來確認履行契約所必需的能力，且不得不當限制競爭。題設已排除地區及年資與必要能力的關聯，不能僅以門檻文字表面一致、列入資格文件或行政便利作為保留理由。",
    "optionExplanations": [
      "正確：同時滿足履約必要性與競爭要求。",
      "文字一致仍可能實質排除合格廠商。",
      "名目不會改變門檻的實質。",
      "方便行政不等於具履約必要性。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第37條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=37"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-law-130",
    "slug": "law",
    "source": "original",
    "questionNo": 130,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "車站整修公開招標，廠商依期限書面詢問圖面門型矛盾；機關決定修改門的規格與計價數量，確認屬於招標文件變更。依採購法第41條第2項如何處理？",
    "options": [
      "口頭答覆提問者即可",
      "按期書面答覆，另公告變更並視需要延長等標期",
      "只書面答覆提問者即可",
      "只延長等標期，不必公告變更"
    ],
    "answer": 1,
    "solution": "依期限提出的書面釋疑應按期書面答覆。涉及公開招標文件的變更，還應公告變更並視需要延長等標期；特定選擇性招標階段或限制性招標的個別書面通知安排不適用本案。",
    "explanation": "依期限提出的書面釋疑應按期書面答覆。涉及公開招標文件的變更，還應公告變更並視需要延長等標期；特定選擇性招標階段或限制性招標的個別書面通知安排不適用本案。",
    "optionExplanations": [
      "不能用口頭答覆取代應有書面回覆。",
      "正確：兼顧正式答覆、公告及視需要延長。",
      "其他投標者仍必須能取得相同變更資訊。",
      "給更多時間不等於已公告變更。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第41條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=41"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-law-131",
    "slug": "law",
    "source": "original",
    "questionNo": 131,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "最低標決標的公共工程，最低標總價並未顯著偏低，但單項必要測試費顯不合理，機關判斷會有降低品質之虞。只依《政府採購法》第58條，得如何處理？",
    "options": [
      "必須決標最低標，因為總價未偏低",
      "直接跳過最低標，不給說明或擔保期限",
      "限期要求說明或擔保；期限內無合理說明或擔保時，得不予決標並以次低標作為最低標續辦",
      "一律改採最有利標"
    ],
    "answer": 2,
    "solution": "適用第58條時，可審視全部或部分標價是否顯不合理並符合品質或履約風險等要件。機關可給期限讓廠商提出合理說明或擔保；不予決標時改以次低標為最低標處理，不等於不必審核就決標。",
    "explanation": "適用第58條時，可審視全部或部分標價是否顯不合理並符合品質或履約風險等要件。機關可給期限讓廠商提出合理說明或擔保；不予決標時改以次低標為最低標處理，不等於不必審核就決標。",
    "optionExplanations": [
      "部分標價亦可成為審查對象。",
      "法定路徑包含限期說明或擔保的機會。",
      "正確：依序符合給機會、不決標與改以次低標處理。",
      "標價疑義不會令原決標原則自動變更。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第58條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=58"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-law-132",
    "slug": "law",
    "source": "original",
    "questionNo": 132,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "政府採購法",
    "question": "達查核金額的公共工程驗收發現局部與圖說不合。機關確認不妨害安全、使用或通常及契約預定效用，拆換確有困難且確需減價收受。依《政府採購法》第72條第2項，由誰核准？",
    "options": [
      "廠商專案經理",
      "主驗、會驗人員簽認即可",
      "機關首長或授權人員即可",
      "事先報上級機關核准"
    ],
    "answer": 3,
    "solution": "驗收發現差異時，先審查能否依法減價收受，再按查核金額區分核准層級。達查核金額者要先報上級機關核准；未達者才由機關首長或授權人員核准，不能把驗收紀錄的簽認當成核准。",
    "explanation": "驗收發現差異時，先審查能否依法減價收受，再按查核金額區分核准層級。達查核金額者要先報上級機關核准；未達者才由機關首長或授權人員核准，不能把驗收紀錄的簽認當成核准。",
    "optionExplanations": [
      "廠商不能自行核定機關是否收受。",
      "簽認驗收紀錄並不具有本項核准效力。",
      "這是未達查核金額時的核准層級。",
      "正確：本案已達金額門檻，符合第72條第2項。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "民國115年12月9日核對現行政府採購法；實際案件應另檢視適用時點與招標文件。",
    "explanationSources": [
      {
        "title": "政府採購法第72條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=A0030057&flno=72"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。附官方條文供核對。"
  },
  {
    "id": "original-environment-177",
    "slug": "environment",
    "source": "original",
    "questionNo": 177,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "冰水系統與配管",
    "question": "某冰水末端質量流率12 kg/s、供回水溫差5 K。若冷量相同、水比熱不變，但實際溫差只有3 K，需要多少流率？只考慮能量平衡。",
    "options": [
      "20 kg/s",
      "7.2 kg/s",
      "12 kg/s",
      "60 kg/s"
    ],
    "answer": 0,
    "solution": "水側熱傳率等於質量流率乘比熱及溫差。冷量和比熱不變時，流率和溫差成反比。新流率×3＝12×5＝60，得20 kg/s。若既有泵與配管無法提供此流率，就不能在該工況維持同樣冷量。",
    "explanation": "水側熱傳率等於質量流率乘比熱及溫差。冷量和比熱不變時，流率和溫差成反比。新流率×3＝12×5＝60，得20 kg/s。若既有泵與配管無法提供此流率，就不能在該工況維持同樣冷量。",
    "optionExplanations": [
      "正確：20×3和12×5相同，維持原冷量。",
      "將比例方向顛倒，反而再降低冷量。",
      "維持原流率、溫差卻變小，冷量會降低。",
      "60是流率與溫差的乘積，並非流率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook 2024：Hydronic Heating and Cooling",
        "url": "https://handbook.ashrae.org/Handbooks/S24/SI/s24_ch13/s24_ch13_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-178",
    "slug": "environment",
    "source": "original",
    "questionNo": 178,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調蓄能",
    "question": "冰蓄冷槽有1,800 kg的0°C冰，完全融成0°C的水。熔化潛熱334 kJ/kg，忽略各項損失，理論可吸收多少kWh熱量？",
    "options": [
      "16.7 kWh",
      "167 kWh",
      "334 kWh",
      "601,200 kWh"
    ],
    "answer": 1,
    "solution": "冰的溫度在融化時不變，但固態轉成液態仍吸收潛熱。總能量1,800×334＝601,200 kJ；1 kWh＝3,600 kJ，所以是167 kWh熱量。這不是製冰用電，算耗電需另知機組與系統效率。",
    "explanation": "冰的溫度在融化時不變，但固態轉成液態仍吸收潛熱。總能量1,800×334＝601,200 kJ；1 kWh＝3,600 kJ，所以是167 kWh熱量。這不是製冰用電，算耗電需另知機組與系統效率。",
    "optionExplanations": [
      "16.7 kWh少了一個10倍。",
      "正確：167×3,600與原總熱量一致。",
      "把單位質量潛熱當成全槽的kWh。",
      "601,200是kJ數值，不是kWh。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "美國能源部：冰蓄冷與熱能儲存",
        "url": "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Thermal_Energy_Storage_Fact_Sheet_0.pdf#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-179",
    "slug": "environment",
    "source": "original",
    "questionNo": 179,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調與除濕",
    "question": "除濕箱的同一股空氣依次通過熱管上游段、會凝水的冷卻盤管、熱管下游段。熱管兩段都只移轉顯熱且不凝水。哪項最符合此配置的作用？",
    "options": [
      "把熱從後段的冷空氣移到前段，先預熱後除濕",
      "將排風水氣移入送風",
      "把盤管前部分熱量送到盤管後，先預冷、後再熱，冷凝除水仍在盤管",
      "把凝水在送風段蒸發以降低露點"
    ],
    "answer": 2,
    "solution": "盤管前較暖的空氣讓出部分顯熱，這部分熱量被盤管後較冷的氣流吸收。熱管兩端無凝結時，各段不改變含濕比；真正排走水的是濕盤管。再熱提高冷卻後的乾球溫度，並不把已排出的水送回。",
    "explanation": "盤管前較暖的空氣讓出部分顯熱，這部分熱量被盤管後較冷的氣流吸收。熱管兩端無凝結時，各段不改變含濕比；真正排走水的是濕盤管。再熱提高冷卻後的乾球溫度，並不把已排出的水送回。",
    "optionExplanations": [
      "正常被動傳熱方向並非由低溫流向高溫。",
      "題中是同一風路，沒有獨立排風和透濕轉移。",
      "正確：兼顧前預冷、後再熱與盤管除水三件事。",
      "凝水蒸發會增加含濕比，不會降低露點。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：Mechanical Dehumidifiers，Wraparound Heat Exchangers",
        "url": "https://handbook.ashrae.org/Handbooks/S20/SI/s20_ch25/s20_ch25_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-180",
    "slug": "environment",
    "source": "original",
    "questionNo": 180,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築音環境",
    "question": "距講堂點音源2 m處，直達聲比漫射殘響高8 dB。移至同方向4 m處，直達聲壓按距離反比，殘響不變。此時兩分量相差多少？",
    "options": [
      "直達聲低4 dB",
      "直達聲高8 dB",
      "直達聲低2 dB",
      "直達聲高2 dB"
    ],
    "answer": 3,
    "solution": "距離加倍，直達聲壓降為一半，20log₁₀(1/2)≈−6.02 dB。殘響保持不變，原本正8 dB的差變成約正1.98 dB，直達聲仍稍大。本題求兩分量的音級差，並非將聲能合成。",
    "explanation": "距離加倍，直達聲壓降為一半，20log₁₀(1/2)≈−6.02 dB。殘響保持不變，原本正8 dB的差變成約正1.98 dB，直達聲仍稍大。本題求兩分量的音級差，並非將聲能合成。",
    "optionExplanations": [
      "把衰減多計或把差值方向弄反。",
      "兩分量並未同量改變，所以差不維持8 dB。",
      "約6 dB的衰減未抵銷原先8 dB優勢。",
      "正確：差值為正且接近2 dB。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "Purdue ECE：Sound Reinforcement，直達與殘響",
        "url": "https://engineering.purdue.edu/ece40020/References/ssnotes.pdf#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-181",
    "slug": "environment",
    "source": "original",
    "questionNo": 181,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築音環境",
    "question": "測試雙葉輕隔間時已排除側傳、漏孔與剛性連接，低頻某窄帶的隔音量仍顯著下降，頻率接近兩板質量與空腔彈性形成的固有頻率。可能成因？",
    "options": [
      "質量－空氣－質量共振",
      "兩板不相連就完全不會耦合",
      "單層質量定律代表各頻率的隔音一樣",
      "只能由孔洞漏聲造成"
    ],
    "answer": 0,
    "solution": "兩葉板可視為兩個質量，空腔的空氣在壓縮與膨脹時像彈簧，能在共振附近讓板間耦合增強，使傳聲損失出現低谷。機械解耦可減少聲橋，未消除空氣彈簧，仍應查看整牆實測頻帶。",
    "explanation": "兩葉板可視為兩個質量，空腔的空氣在壓縮與膨脹時像彈簧，能在共振附近讓板間耦合增強，使傳聲損失出現低谷。機械解耦可減少聲橋，未消除空氣彈簧，仍應查看整牆實測頻帶。",
    "optionExplanations": [
      "正確：符合題給共振頻率及隔音低谷。",
      "剛性連接排除後，仍存在空腔耦合。",
      "質量定律也隨頻率改變。",
      "題設已排除孔洞，空腔共振則仍可能發生。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：雙葉隔間聲學",
        "url": "https://handbook.ashrae.org/Handbooks/F17/SI/f17_ch08/f17_ch08_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-182",
    "slug": "environment",
    "source": "original",
    "questionNo": 182,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "窗面與日光控制",
    "question": "西向辦公室有多段電致變色窗，染深可降低透光及太陽得熱，陰雨天又希望引入日光，人工照明可調光。該怎麼運用？",
    "options": [
      "無論天氣均固定最深色",
      "依眩光、日射及日光條件調整窗色並協調照明",
      "晴天固定最透明，只關室內燈降低窗外眩光",
      "只依換氣量調窗色，不用檢查透光"
    ],
    "answer": 1,
    "solution": "電致變色窗會改變整窗光熱性質。加深染色可減少日射與直射眩光，但通常也少了日光；低日照時可不用一路加深。把窗色和人工照明一起控制，才能依不同時間的需求維持工作面照明與視覺舒適。",
    "explanation": "電致變色窗會改變整窗光熱性質。加深染色可減少日射與直射眩光，但通常也少了日光；低日照時可不用一路加深。把窗色和人工照明一起控制，才能依不同時間的需求維持工作面照明與視覺舒適。",
    "optionExplanations": [
      "始終最深色會犧牲低日照時仍可用的日光。",
      "正確：兼顧窗面眩光、熱工、日光以及電照明。",
      "關室內燈不會直接減少由窗入眼的亮光。",
      "窗色不是外氣交換量，評估仍需透光資料。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "美國能源部：電致變色窗",
        "url": "https://www.energy.gov/sites/default/files/2023-12/bto-electrochromic-window-report-121123.pdf#page=10"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-183",
    "slug": "environment",
    "source": "original",
    "questionNo": 183,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "光環境與照明",
    "question": "兩間無窗辦公室桌面照度、色溫及背景亮度相近。甲的高亮小燈具位於主要視線正前，乙將光源遮在離開主要視線的位置。怎麼比較燈具造成的不舒適眩光？",
    "options": [
      "桌面照度相同就無差別",
      "只比較燈具功率密度",
      "在適用條件下，依代表性視線與觀察位置評估UGR",
      "用色彩保真度Rf判定"
    ],
    "answer": 2,
    "solution": "照度衡量工作面收到的光，不描述眼睛所見的亮度分布。不舒適眩光要考慮光源亮度、立體角、相對視線位置及背景亮度。在適用條件下可用代表性觀察點的UGR比較；超出其適用範圍則要換其他方法。",
    "explanation": "照度衡量工作面收到的光，不描述眼睛所見的亮度分布。不舒適眩光要考慮光源亮度、立體角、相對視線位置及背景亮度。在適用條件下可用代表性觀察點的UGR比較；超出其適用範圍則要換其他方法。",
    "optionExplanations": [
      "桌面照亮不表示眼前沒有高亮區。",
      "耗電密度不會決定光源亮度及相對位置。",
      "正確：把視野中構成眩光的因素配合代表性視點納入。",
      "Rf是色彩保真指標，不能替代眩光評估。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "Illuminating Engineering Society：Unified Glare Rating",
        "url": "https://ies.org/definitions/unified-glare-rating-ugr/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-184",
    "slug": "environment",
    "source": "original",
    "questionNo": 184,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "冰水系統與配管",
    "question": "閉式冰水系統新充水後，一條繞梁的倒U形支路流量偏低。泵、閥與測點已確認正常，其他支路正常，最高彎管已確認困住一大團空氣。優先處理什麼？",
    "options": [
      "只降低冰水溫",
      "長期關閉其他支路",
      "只在最低點排水",
      "按核准程序排除局部氣囊，再量測支路流量"
    ],
    "answer": 3,
    "solution": "倒U形頂端是局部高點，不必是整棟樓最高處才會困氣。氣囊會占用流通截面，嚴重時形成氣塞。應依既有核准程序排氣，檢查高點能否維護式排氣，再驗證流量是否恢復，而不是先更動原本正常的支路。",
    "explanation": "倒U形頂端是局部高點，不必是整棟樓最高處才會困氣。氣囊會占用流通截面，嚴重時形成氣塞。應依既有核准程序排氣，檢查高點能否維護式排氣，再驗證流量是否恢復，而不是先更動原本正常的支路。",
    "optionExplanations": [
      "降溫不能直接排掉卡在高點的氣體。",
      "改變正常支路不會持久移除氣囊。",
      "低處排水無法確保高點困氣離開，反可能影響充水。",
      "正確：直接針對已定位的困氣，且複查流量以確認。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的環境控制原理與計算，非通用工程設計數值。",
    "explanationSources": [
      {
        "title": "Caleffi idronics：水系統排氣與局部高點",
        "url": "https://www.caleffi.com/sites/default/files/media/external-file/Idronics_2_NA_Air%20%26%20dirt%20elimination%20in%20hydronic%20systems.pdf#page=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-165",
    "slug": "construction",
    "source": "original",
    "questionNo": 165,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "模板與混凝土施工",
    "question": "3.0 m高的直立自充填混凝土牆模，題設採全靜水側壓，單位重24 kN/m³。頂面通大氣，忽略超壓。取沿牆長1 m寬，只算側力合力，大小及離底高度為何？",
    "options": [
      "108 kN，1.00 m",
      "108 kN，1.50 m",
      "216 kN，1.50 m",
      "72 kN，1.00 m"
    ],
    "answer": 0,
    "solution": "頂端壓力為零，底部24×3＝72 kPa，沿高為三角形分布。1 m寬的模板帶受力等於三角形面積36×3×1＝108 kN，作用點距高壓端為高度的三分之一，離底1.00 m。這不是拉桿的容許載重。",
    "explanation": "頂端壓力為零，底部24×3＝72 kPa，沿高為三角形分布。1 m寬的模板帶受力等於三角形面積36×3×1＝108 kN，作用點距高壓端為高度的三分之一，離底1.00 m。這不是拉桿的容許載重。",
    "optionExplanations": [
      "正確：合力及形心皆依三角形計算。",
      "均勻荷載作用點才在中間。",
      "把最大壓力用於全高，面積算成矩形。",
      "72是底部局部壓力，不是全高合力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI 347R：澆置模板側壓",
        "url": "https://www.concrete.org/Portals/0/Files/PDF/CEU-347R-14.pdf#page=8"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-166",
    "slug": "construction",
    "source": "original",
    "questionNo": 166,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "瀝青材料與路面施工",
    "question": "瀝青鋪面芯樣毛體積比重Gmb＝2.352，混合料最大理論比重Gmm＝2.450。題設以Va＝100×(1−Gmb/Gmm)算空隙率，結果為何？",
    "options": [
      "96.0%",
      "4.0%",
      "0.098%",
      "4.17%"
    ],
    "answer": 1,
    "solution": "以無氣隙的理論混合料為基準，芯樣的相對密實比例是2.352÷2.450＝0.96，剩餘比例1−0.96為0.04，即空隙率4.0%。可乘回理論比重反算；本題不判定現場合格門檻。",
    "explanation": "以無氣隙的理論混合料為基準，芯樣的相對密實比例是2.352÷2.450＝0.96，剩餘比例1−0.96為0.04，即空隙率4.0%。可乘回理論比重反算；本題不判定現場合格門檻。",
    "optionExplanations": [
      "96%是比重之比，不是空隙率。",
      "正確：為密實比例的補數，且百分數正確。",
      "是比重差數值，未按理論比重縮放。",
      "把差量除以錯誤的分母2.352。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：瀝青路面試驗與空隙率",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/ltpp/06066/chapt2.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-167",
    "slug": "construction",
    "source": "original",
    "questionNo": 167,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構塗裝與查驗",
    "question": "用第一型機械式磁力測厚計量測噴砂鋼板乾膜。按核准程序，裸鋼代表區基材讀值24 μm，塗裝區原始讀值178 μm。單點修正膜厚是多少？",
    "options": [
      "202 μm",
      "178 μm",
      "154 μm",
      "24 μm"
    ],
    "answer": 2,
    "solution": "粗糙裸鋼即使無塗膜，也會因量測面狀況產生表觀厚度。題設採指定基材讀值修正：178−24＝154 μm，才是這筆修正值。單點結果與批次接受或塗層最小厚度判定不同。",
    "explanation": "粗糙裸鋼即使無塗膜，也會因量測面狀況產生表觀厚度。題設採指定基材讀值修正：178−24＝154 μm，才是這筆修正值。單點結果與批次接受或塗層最小厚度判定不同。",
    "optionExplanations": [
      "應扣除而不是加上裸材表觀偏移。",
      "含有已辨識的基材影響，還沒修正。",
      "正確：扣除24 μm後所得的厚度。",
      "只有基材讀值，不是塗膜厚度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "DeFelsko：乾膜測厚儀基材讀值",
        "url": "https://www.defelsko.com/resources/calibration-terms-coating-thickness-gages"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-168",
    "slug": "construction",
    "source": "original",
    "questionNo": 168,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "後拉預力與施工查驗",
    "question": "後拉鋼腱的核准預計伸長為120 mm，允許±7%。千斤頂荷重達指示值，實測伸長108 mm，單位已核對且鋼腱尾端未切除。如何處理較合理？",
    "options": [
      "誤差小於5%，直接切除多餘鋼腱",
      "只需看荷重，不必保留伸長資料",
      "自行加壓直至伸長120 mm",
      "差10%已超限，先暫停不可逆工序，按核准程序查因"
    ],
    "answer": 3,
    "solution": "實測少12 mm，12÷120＝10%；本案範圍為111.6至128.4 mm。荷重與伸長是不同查驗資訊，不能擇一忽略。保留未切尾的查驗狀態，依核准程序核對量測基準、設備及傳力條件，不自行超載。",
    "explanation": "實測少12 mm，12÷120＝10%；本案範圍為111.6至128.4 mm。荷重與伸長是不同查驗資訊，不能擇一忽略。保留未切尾的查驗狀態，依核准程序核對量測基準、設備及傳力條件，不自行超載。",
    "optionExplanations": [
      "按120 mm計算為10%，不是小於5%。",
      "表讀荷重不保證整束鋼腱伸長符合。",
      "自行超過核准荷重可能危及人員與構材。",
      "正確：算對差額，亦保留後續查明的條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：後拉預力鋼腱施工與伸長量",
        "url": "https://www.fhwa.dot.gov/bridge/construction/pubs/hif13026.pdf#page=116"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-169",
    "slug": "construction",
    "source": "original",
    "questionNo": 169,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "木構與施工查驗",
    "question": "CLT板緣接合有核准螺釘最小邊距。施工遇五金干涉，擬將螺釘移近外緣使邊距低於核准值，支數不變。何者較合理？",
    "options": [
      "暫停該處施作，請設計權責人員核對替代位置、板層方向與承載",
      "支數沒減少就可忽略邊距",
      "將螺釘鎖得更深，即不受邊距限制",
      "改用粗一級螺釘，可免檢討"
    ],
    "answer": 0,
    "solution": "CLT木紋方向分層交替。螺釘入釘方向、所穿板層及距外緣的位置會影響接合力流和木材局部劈裂。支數不變並不表示接合仍有原承載能力；遇干涉應先核對及核准替代細部。",
    "explanation": "CLT木紋方向分層交替。螺釘入釘方向、所穿板層及距外緣的位置會影響接合力流和木材局部劈裂。支數不變並不表示接合仍有原承載能力；遇干涉應先核對及核准替代細部。",
    "optionExplanations": [
      "正確：核對受改動影響的主要條件，再採核准替代方案。",
      "支數與邊距是不同設計限制。",
      "增加埋入深度不是補足邊距。",
      "改粗也可能改變間距、金屬件與木板要求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "WoodWorks：質量木構接合索引中的CLT板緣",
        "url": "https://www.woodworks.org/wp-content/uploads/woodworks-mass-timber-connection-indices.pdf#page=5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-170",
    "slug": "construction",
    "source": "original",
    "questionNo": 170,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "水泥混凝土鋪面",
    "question": "可張合鋪面縫使用光圓傳力桿及核准滑動構造。未澆置前，量測見多支桿水平偏斜且軸向不一致，超出本案允差。即使材質與桿徑合格，哪項評估合理？",
    "options": [
      "有滑動構造就不必檢查方向",
      "可能限制板塊順設計方向相對滑移，按核准圖在澆置前修正",
      "不同方向會增加板塊可動自由度",
      "只要縫線畫在桿中央即可"
    ],
    "answer": 1,
    "solution": "傳力桿跨縫分擔輪載，也要讓板塊伸縮。多根桿的方向不一致時，一塊板無法同時沿不同軸線滑動，會形成拘束，可能引起邊角裂損。材質、位置、方向是各自必須查驗的項目。",
    "explanation": "傳力桿跨縫分擔輪載，也要讓板塊伸縮。多根桿的方向不一致時，一塊板無法同時沿不同軸線滑動，會形成拘束，可能引起邊角裂損。材質、位置、方向是各自必須查驗的項目。",
    "optionExplanations": [
      "滑動細部無法自行把偏斜桿對齊。",
      "正確：辨識鎖縫風險並在還可修正的階段處理。",
      "板塊無法同時朝多個不一致的方向自由滑移。",
      "縫線居中無法校正桿的方向偏差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：混凝土鋪面傳力桿對位量測",
        "url": "https://www.fhwa.dot.gov/pavement/pub_details.cfm?id=352"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-171",
    "slug": "construction",
    "source": "original",
    "questionNo": 171,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "砌體工程與材料試驗",
    "question": "灌漿混凝土砌塊牆依專案要求做砌體稜柱試驗。廠商提出同批單粒砌塊的抗壓報告，能否當作完成稜柱驗證？",
    "options": [
      "單粒強度高於目標即等同組合體",
      "把三種材料強度相加即得組合強度",
      "須依核准方法驗證代表性砌塊、砂漿與灌漿構成的稜柱",
      "改用一般混凝土圓柱試驗即可"
    ],
    "answer": 2,
    "solution": "稜柱在本案用來查驗砌塊、砂漿與指定灌漿料組合後的抗壓行為，試體製作與養護需依核准方法。單粒報告只有一種組件；就算某些工作另允許按單元強度判定，也不能自行取代本案定下的試驗。",
    "explanation": "稜柱在本案用來查驗砌塊、砂漿與指定灌漿料組合後的抗壓行為，試體製作與養護需依核准方法。單粒報告只有一種組件；就算某些工作另允許按單元強度判定，也不能自行取代本案定下的試驗。",
    "optionExplanations": [
      "單塊材料的抗壓不是砌築組成後的表現。",
      "界面及拘束影響抗壓行為，不可簡單加總。",
      "正確：查驗材料及試驗方法符合契約要求。",
      "圓柱不含砌築組合的砂漿界面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "CMHA TEK 18-01D：砌體抗壓強度稜柱試驗",
        "url": "https://www.masonryandhardscapes.org/?create-tek-pdf=1&filename=TEK+18-01D&post_id=520938#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-172",
    "slug": "construction",
    "source": "original",
    "questionNo": 172,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "地坪工程與品質查驗",
    "question": "低透濕地材鋪貼前須按契約做板內相對濕度檢查。上週A區合格，但昨日B區被雨水浸入後擦乾，尚未測B區。如何處理？",
    "options": [
      "A區合格代表本樓板每個位置都合格",
      "確認B區表面乾，沿用A區數值",
      "改用本樓層任一過去讀值",
      "依核准程序取得受影響區的檢測結果，未確認前不以舊值作覆蓋依據"
    ],
    "answer": 3,
    "solution": "板內相對濕度只代表實際量測位置與時間的狀態。B區新進水可能讓板內濕度不同於A區，即使表面沒有水也不能推知深處。按核准程序查驗受影響區，需要時延後覆蓋，不將A區舊值挪作B區的證明。",
    "explanation": "板內相對濕度只代表實際量測位置與時間的狀態。B區新進水可能讓板內濕度不同於A區，即使表面沒有水也不能推知深處。按核准程序查驗受影響區，需要時延後覆蓋，不將A區舊值挪作B區的證明。",
    "optionExplanations": [
      "連續構件不代表各區有相同進水歷史。",
      "表面乾燥不等同板內相對濕度合格。",
      "重受水後，其他時間和區域的結果不能直接套用。",
      "正確：查驗位置及時間符合已辨認的受影響範圍。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASTM F2170：板內相對濕度量測之用途",
        "url": "https://store.astm.org/standards/f2170"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-181",
    "slug": "structure",
    "source": "original",
    "questionNo": 181,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構力學與支承位移",
    "question": "一根跨長6.0 m、EI＝18,000 kN·m²的線彈性等截面梁，兩端均限制轉角。右端相對左端向下沉陷12 mm，無荷載且無顯著軸向效應。按小撓度斜率變位法，單一梁端因沉陷誘發的彎矩絕對值為何？",
    "options": [
      "36 kN·m",
      "0 kN·m",
      "12 kN·m",
      "72 kN·m"
    ],
    "answer": 0,
    "solution": "兩端轉角雖為零，端點變位卻不同，故仍有被拘束的梁弦轉角。代入沉陷端矩大小6EIΔ/L²，即6×18,000×0.012÷36＝36 kN·m。也可用兩端零斜率的三次撓曲線，兩端曲率絕對值皆6Δ/L²，乘EI得到相同端矩。",
    "explanation": "兩端轉角雖為零，端點變位卻不同，故仍有被拘束的梁弦轉角。代入沉陷端矩大小6EIΔ/L²，即6×18,000×0.012÷36＝36 kN·m。也可用兩端零斜率的三次撓曲線，兩端曲率絕對值皆6Δ/L²，乘EI得到相同端矩。",
    "optionExplanations": [
      "正確：用相對沉陷並換算毫米，得到每一端的端矩大小。",
      "端部轉角為零不代表端矩為零，仍有相對沉陷這一項。",
      "12對應本題端剪力的kN值，並不是彎矩。",
      "72是兩端支承反力矩絕對值的總和，不是單一端值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "University of Maryland｜Slope-Deflection Equations – Settlement",
        "url": "https://user.eng.umd.edu/~austin/ence353.d/lecture-material2016/SlopeDeflectionEquations.pdf#page=46"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-182",
    "slug": "structure",
    "source": "original",
    "questionNo": 182,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構動力與振態",
    "question": "某對稱雙翼構架用兩個水平自由度表示，兩翼質量相等，基底同方向等量平移。對一個反對稱振型，兩翼相對位移分量為＋1與−1，且無其他自由度參與。哪個結論符合線性模態分析？",
    "options": [
      "此模態必為結構週期最長的振態",
      "此振型可存在，但兩個等值反向分量使均勻基底平移的模態輸入相消",
      "此模態不存在，因兩翼在任一振型都必同向",
      "以同方向基底輸入時，兩翼振型分量的絕對值相加決定模態作用"
    ],
    "answer": 1,
    "solution": "對同方向均勻基底加速度，某振型的廣義輸入與其振型向量和質量加權輸入的內積有關。兩個質量相同，所以＋m與−m相加為零，此理想激振方向不直接激發該模態；不能由此推論偏心或非均勻荷載下也必為零。",
    "explanation": "對同方向均勻基底加速度，某振型的廣義輸入與其振型向量和質量加權輸入的內積有關。兩個質量相同，所以＋m與−m相加為零，此理想激振方向不直接激發該模態；不能由此推論偏心或非均勻荷載下也必為零。",
    "optionExplanations": [
      "參與程度由質量及振型投影判斷，不直接排序週期。",
      "正確：正負加權量抵銷，所以存在模態不等於這種輸入會激發它。",
      "對稱系統可以有反對稱模態，題目已指定該模態。",
      "取絕對值會抹掉方向資訊，把應抵銷的項誤加。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Dassault Systèmes Abaqus｜Base Motions in Modal-Based Procedures",
        "url": "https://docs.software.vt.edu/abaqusv2026/English/SIMACAETHERefMap/simathe-c-basemotions.htm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-183",
    "slug": "structure",
    "source": "original",
    "questionNo": 183,
    "year": 0,
    "subject": "建築結構",
    "chapter": "基礎與樁土作用",
    "question": "一根受樁頂壓力的直樁，其周圍正在壓密。檢討者已找到一個中性面：其上土體相對樁往下移、樁身受向下摩擦；其下樁相對土往下、樁身受向上摩擦。題設忽略樁自重，且只有這兩區的連續側摩擦與樁底反力。沿樁深的最大壓縮軸力最可能在哪裡？",
    "options": [
      "樁頂，因側摩擦大小不會改變軸力",
      "樁底，因兩區側摩擦均會一直加到樁頂壓力上",
      "中性面附近，因上方負摩擦逐段累加、下方正摩擦向上分擔",
      "中性面軸力一定等於零，最大值只能在另外兩端"
    ],
    "answer": 2,
    "solution": "從樁頂往下取上段自由體，上部向下側摩擦逐段加入原有壓力，使軸力增大。越過中性面後，下段新增的是向上側摩擦，開始扣減通過更深截面的壓力，因此峰值在符號轉換附近。中性面說的是土與樁的相對位移，不表示軸力為零。",
    "explanation": "從樁頂往下取上段自由體，上部向下側摩擦逐段加入原有壓力，使軸力增大。越過中性面後，下段新增的是向上側摩擦，開始扣減通過更深截面的壓力，因此峰值在符號轉換附近。中性面說的是土與樁的相對位移，不表示軸力為零。",
    "optionExplanations": [
      "上部側摩擦是額外向下外力，通過下部截面的壓力會增加。",
      "下部向上摩擦不會繼續增加深處軸力。",
      "正確：符合兩區摩擦方向與力平衡，最大值在轉換附近。",
      "相對位移中性與樁截面軸力為零是兩種不同條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Liquefaction-Induced Downdrag on Continuous Flight Auger Piles – Neutral Plane",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/structures/bridge/17060/17060.pdf#page=1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-184",
    "slug": "structure",
    "source": "original",
    "questionNo": 184,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震設計與相撞",
    "question": "兩棟相鄰結構在某同一地震時刻、同一高程的邊緣位移分別為左棟＋24 mm與右棟−18 mm，座標均以向右為正。未變形時該處縫寬40 mm。先以彼此未接觸的模型看這一刻的自由位移，哪個判讀合理？",
    "options": [
      "自由位移顯示縫寬由40增加到82 mm",
      "兩棟只相對接近6 mm，不可能在這一刻碰觸",
      "只看左棟24 mm；右棟屬不同系統，無須納入縫寬",
      "兩邊緣自由位移合計相向42 mm，超過40 mm，須考慮接觸而不能信任自由重疊量"
    ],
    "answer": 3,
    "solution": "新縫寬＝原縫寬＋右邊位移−左邊位移＝40−18−24＝−2 mm。負值並非兩棟真的互相穿入，而是未含接觸的模型預測相向位移超過淨空，表示此位置須考慮碰撞；只比較同一時刻，不另作規範間隙公式的判定。",
    "explanation": "新縫寬＝原縫寬＋右邊位移−左邊位移＝40−18−24＝−2 mm。負值並非兩棟真的互相穿入，而是未含接觸的模型預測相向位移超過淨空，表示此位置須考慮碰撞；只比較同一時刻，不另作規範間隙公式的判定。",
    "optionExplanations": [
      "兩棟朝向對方，應扣閉合量而不是加。",
      "忽略共同座標下兩位移符號相反，把兩個量值誤相減。",
      "淨空由兩個邊緣共同決定，不可只看一側位移。",
      "正確：42 mm大於40 mm，解讀為接觸風險而非實體穿越。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FEMA P-749｜Earthquake-Resistant Design Concepts – Separation from Adjacent Structures",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-749-earthquake-resistant-design-concepts_112022.pdf#page=67"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-185",
    "slug": "structure",
    "source": "original",
    "questionNo": 185,
    "year": 0,
    "subject": "建築結構",
    "chapter": "風力與屋頂荷載",
    "question": "一平屋頂的同一片20 m²區域，某瞬間外側風吸力使屋頂面受向上1.0 kPa；迎風開口使室內正壓另從下方對屋頂施加向上0.30 kPa。兩值在該區可視為均勻，忽略自重與其他作用。該片屋頂的淨風力為何？",
    "options": [
      "向上26 kN",
      "向上14 kN",
      "向下26 kN",
      "向上1.30 kN"
    ],
    "answer": 0,
    "solution": "外側吸力相對於屋頂向外上拉，內側正壓由下方同樣上推；兩個對屋頂面的作用方向都向上。合計1.30 kN/m²，乘20 m²得26 kN。這是該均勻區的簡化風合力，不代表所有屋面分區都承受相同風壓。",
    "explanation": "外側吸力相對於屋頂向外上拉，內側正壓由下方同樣上推；兩個對屋頂面的作用方向都向上。合計1.30 kN/m²，乘20 m²得26 kN。這是該均勻區的簡化風合力，不代表所有屋面分區都承受相同風壓。",
    "optionExplanations": [
      "正確：壓力同向疊加，且乘所作用面積。",
      "將同向作用誤當成反向相抵。",
      "量值相同，但與題設明示的兩個向上方向相反。",
      "1.30是壓力kPa數值，未積分成力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FEMA P-762｜Local Officials Guide – Roof Suction and Positive Internal Pressure",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-762-local-officials-guide-coastal-construction_0.pdf#page=48"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-186",
    "slug": "structure",
    "source": "original",
    "questionNo": 186,
    "year": 0,
    "subject": "建築結構",
    "chapter": "預力混凝土與局部受力",
    "question": "後拉預力梁用小面積端錨把很大的壓力傳入混凝土。錨板局部平均承壓已檢核，但設計仍配置跨越錨後預期裂面的橫向爆裂鋼筋。哪項解釋符合這類鋼筋的力學角色？",
    "options": [
      "端錨給的是壓力，任何方向都不可能出現拉應力",
      "集中壓力向梁身較大截面擴散時會伴生橫向拉力，鋼筋用來跨裂面傳遞這種拉力",
      "中跨抗彎筋只要增量，就會自動取代端區爆裂配筋",
      "橫向鋼筋的主要用途是抵銷鋼腱與套管間摩擦損失"
    ],
    "answer": 1,
    "solution": "錨板承壓合格僅代表狹小位置的局部接觸應力已檢查。壓力要向較寬的梁截面擴散，傾斜的壓力流伴有橫向拉力需求；在適當位置配置且能錨定的橫向筋可跨越爆裂裂面。兩個驗算的對象不同，不能互代。",
    "explanation": "錨板承壓合格僅代表狹小位置的局部接觸應力已檢查。壓力要向較寬的梁截面擴散，傾斜的壓力流伴有橫向拉力需求；在適當位置配置且能錨定的橫向筋可跨越爆裂裂面。兩個驗算的對象不同，不能互代。",
    "optionExplanations": [
      "集中壓力不代表所有應力分量都為壓應力。",
      "正確：說明端區內力擴散與橫向拉結，與配筋位置一致。",
      "中跨抗彎和錨後局部橫拉不在同一力路或位置。",
      "鋼腱摩擦是預力傳遞的一項損失，非此鋼筋的主要角色。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI｜Anchorage Zones Reinforced with Discrete Reinforcing Bars and Continuous Meshes",
        "url": "https://www.concrete.org/publications/internationalconcreteabstractsportal.aspx?id=51749305&m=details"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-187",
    "slug": "structure",
    "source": "original",
    "questionNo": 187,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構接合與載重路徑",
    "question": "某鋼柱的樓層拼接在重力組合中主要靠加工吻合的端面直接承壓。另一設計組合會使接面完全張開且須傳遞軸向拉力。若不計接觸面黏著，哪項檢核不可省？",
    "options": [
      "維持端面平整便能可靠地把拉力跨過張開接面",
      "照抄壓力組合的承壓面積計算，即可作為拉力強度",
      "確認有螺栓接合板、銲接或其他經設計的連續拉力路徑跨過張開處",
      "加大兩柱重力下的承壓面，就會讓張開接面抵銷拉力"
    ],
    "answer": 2,
    "solution": "直接接觸在接面壓緊時能傳壓，一旦張開且不計黏著，接面無法自身傳拉。因此拉力組合必須另外沿接合元件、母材及另一段柱追蹤足夠的連續拉力路徑；不能把單向受力能力用另一符號硬套。",
    "explanation": "直接接觸在接面壓緊時能傳壓，一旦張開且不計黏著，接面無法自身傳拉。因此拉力組合必須另外沿接合元件、母材及另一段柱追蹤足夠的連續拉力路徑；不能把單向受力能力用另一符號硬套。",
    "optionExplanations": [
      "平整只改善接觸承壓，不能跨越已張開的不連續面。",
      "承壓驗算不包含接合元件的拉力傳遞與破壞模式。",
      "正確：提供不依賴面接觸的連續拉結，正對應題設載重反向。",
      "壓力分布面積加大不會在接面開口時提供拉力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜Design of Structural Connections – Column Splices",
        "url": "https://www.aisc.org/media/4sblfyaa/connections-vi.pdf#page=431"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-188",
    "slug": "structure",
    "source": "original",
    "questionNo": 188,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料力學與變形模型",
    "question": "兩個線彈性梁模型的EI、跨距、端部邊界與載重相同。一模型忽略橫向剪應變；另一模型納入有限橫向剪切勁度。此處以一端固接的短深梁承受端部橫向力作比較，遠離局部支承效應，哪個判斷合理？",
    "options": [
      "納入有限剪切勁度一定提高彎曲EI",
      "同樣EI保證兩個模型在任何剪力下自由端撓度相同",
      "只要納入剪應變，端部集中力便不會造成彎曲",
      "納入橫向剪切變形時會增加自由端撓度；不能只因EI相同就視變位相同"
    ],
    "answer": 3,
    "solution": "本題兩模型的彎曲撓度成分相同，且懸臂剪力在跨內不為零。容許橫向剪應變的梁模型另計一項與剪力和有效剪切勁度有關的位移；低剪切勁度或短深梁下，這一項相對彎曲撓度更顯著，並不需要調低彎曲EI來解釋差異。",
    "explanation": "本題兩模型的彎曲撓度成分相同，且懸臂剪力在跨內不為零。容許橫向剪應變的梁模型另計一項與剪力和有效剪切勁度有關的位移；低剪切勁度或短深梁下，這一項相對彎曲撓度更顯著，並不需要調低彎曲EI來解釋差異。",
    "optionExplanations": [
      "是否考慮剪應變與設定的彎曲勁度是分開的。",
      "有限剪切勁度會使非零剪力引起額外變形。",
      "剪力與彎矩均存在，加入一種變形不會抹除另一種。",
      "正確：正確區分彎曲和剪切變形，對題設懸臂可預期額外撓度。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Dassault Systèmes Abaqus｜Choosing a Beam Element – Transverse Shear Deformation",
        "url": "https://ceae-server.colorado.edu/v2016/books/usb/pt06ch29s03alm08.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-133",
    "slug": "law",
    "source": "original",
    "questionNo": 133,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "一座倉庫已指定為縣定古蹟，建造物所有人認為新發現的文獻證明它具有全國重要性，想申請審查是否升為國定古蹟。只依《文化資產保存法》第17條第3項，何者符合所定程序？",
    "options": [
      "中央主管機關得接受申請，審查指定為國定古蹟後辦理公告",
      "縣主管機關自行把公告中的級別改成國定即生效",
      "既有縣定古蹟依法永遠不能成為國定古蹟",
      "所有人提出申請書後，未待審查與公告即升格"
    ],
    "answer": 0,
    "solution": "中央主管機關得處理已指定的地方古蹟案件，包括受理建造物所有人申請；仍須審查、指定並公告。新文獻可能成為審查資料，但提出申請不等於已通過，地方原有指定也不會因申請動作自動改變。",
    "explanation": "中央主管機關得處理已指定的地方古蹟案件，包括受理建造物所有人申請；仍須審查、指定並公告。新文獻可能成為審查資料，但提出申請不等於已通過，地方原有指定也不會因申請動作自動改變。",
    "optionExplanations": [
      "正確：中央受理且保留審查、指定、公告的程序。",
      "地方機關不能僅改公告便作成國定指定。",
      "本條容許既有地方古蹟經中央審查成為國定。",
      "提出申請並不取代主管機關的審查與公告。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第17條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=17"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-134",
    "slug": "law",
    "source": "original",
    "questionNo": 134,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "某縣一處老街建築群尚未登錄，居住在其中的居民甲不是房地所有權人，想就整處建築群申請登錄為聚落建築群。只問《文化資產保存法》第19條第2項，何者正確？",
    "options": [
      "沒有所有權證明，居民依法一概不能申請",
      "所在地居民可以向縣主管機關申請，該機關受理後依法定程序審查",
      "須由中央主管機關先登錄為重要聚落建築群，居民才得申請",
      "因甲是居民，送件當日即視為已登錄"
    ],
    "answer": 1,
    "solution": "第19條第2項賦予所在地居民或團體申請聚落建築群登錄的資格，受理對象是當地直轄市或縣市主管機關。題目問的是申請資格及管道，不是是否具文化資產價值，實體條件仍須經審查。",
    "explanation": "第19條第2項賦予所在地居民或團體申請聚落建築群登錄的資格，受理對象是當地直轄市或縣市主管機關。題目問的是申請資格及管道，不是是否具文化資產價值，實體條件仍須經審查。",
    "optionExplanations": [
      "條文允許所在地居民或團體申請，不另限所有權人。",
      "正確：甲的居民身分符合題設；縣主管機關依法定程序處理。",
      "一般登錄與中央審查為重要聚落建築群是不同事項。",
      "申請是程序開始，不是完成登錄。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第19條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=19"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-135",
    "slug": "law",
    "source": "original",
    "questionNo": 135,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "一棟老戲院尚未進入古蹟等法定審議程序，因有即刻遭拆除的緊急情況。主管機關已勘查並評估具文化資產價值。只依《文化資產保存法》第20條第2項，哪一項是主管機關在此階段得採的作為？",
    "options": [
      "只有先完成正式古蹟指定才能採任何暫時措施",
      "可由施工單位自行發布無期限的暫定古蹟公告",
      "得逕列為暫定古蹟，並通知所有人、使用人或管理人",
      "應以口頭指示文化團體接管，無須發出通知"
    ],
    "answer": 2,
    "solution": "第20條第2項是尚未進入審議程序時的緊急途徑。主管機關得逕列為暫定古蹟並通知法定相關人。暫定與正式指定有別，也不是永久狀態；審議期間及效力另受第3項限制。此題未要求判斷其他停工法源。",
    "explanation": "第20條第2項是尚未進入審議程序時的緊急途徑。主管機關得逕列為暫定古蹟並通知法定相關人。暫定與正式指定有別，也不是永久狀態；審議期間及效力另受第3項限制。此題未要求判斷其他停工法源。",
    "optionExplanations": [
      "把暫時保護與正式指定混為一談，排除了法律明設的緊急手段。",
      "施工單位不是作成處分的主管機關，也不能自定期限。",
      "正確：緊急且尚未進入審議，符合題示用途與程序。",
      "口頭交辦團體接管不能代替暫定列管與通知。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第20條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=20"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-136",
    "slug": "law",
    "source": "original",
    "questionNo": 136,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "一處私有紀念建築有正常管理人，近日需討論管理維護責任。管理人認為紀念建築既已登錄，地方主管機關就必須獨自接管並支付所有維護。假設未啟動其他代行或特殊處置，依《文化資產保存法》第21條第1項，何者合理？",
    "options": [
      "登錄當日維護全數移轉給中央主管機關",
      "私有權利人無需管理，地方主管機關一定要收購",
      "所在地機關只可代付款，不能提供專業諮詢",
      "由法定的所有人、使用人或管理人管理維護；地方主管機關應提供專業諮詢，必要時得輔助"
    ],
    "answer": 3,
    "solution": "第21條第1項把直接管理維護與公部門的支援分開。所有人、使用人或管理人負責管理維護；所在地主管機關應提供專業諮詢，必要時得輔助。登錄本身不會將管理與費用全部移交地方政府。",
    "explanation": "第21條第1項把直接管理維護與公部門的支援分開。所有人、使用人或管理人負責管理維護；所在地主管機關應提供專業諮詢，必要時得輔助。登錄本身不會將管理與費用全部移交地方政府。",
    "optionExplanations": [
      "本項未因登錄將管理自動移轉中央。",
      "私有資格不免除法定維護，條文也無必須收購要求。",
      "專業諮詢是所在地主管機關的法定支援。",
      "正確：區分了管理維護者與地方的諮詢及必要輔助。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第21條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=21"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-137",
    "slug": "law",
    "source": "original",
    "questionNo": 137,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "某古蹟展開包含整體修復及後續再利用的計畫。執行團隊只打算在最後完工時辦一場成果展，過程不公開相關資訊，也不通知住在附近的居民。只依《文化資產保存法》第24條第5項，何者正確？",
    "options": [
      "應在過程中分階段舉辦說明會、公聽會，公開相關資訊並通知當地居民參與",
      "整體修復只需主辦單位內部會議，地方居民可一律排除",
      "資訊應在完工後才可公開，避免居民過早參與",
      "只要設計圖由專業者簽章，即可代替法定公眾參與"
    ],
    "answer": 0,
    "solution": "該項專門規定古蹟在整體性修復和再利用過程的公開參與。活動不是留到完工一次辦完，資訊也不是只給內部人員，須按階段辦理說明會及公聽會並通知當地居民。專業簽章和公眾參與各自處理不同問題。",
    "explanation": "該項專門規定古蹟在整體性修復和再利用過程的公開參與。活動不是留到完工一次辦完，資訊也不是只給內部人員，須按階段辦理說明會及公聽會並通知當地居民。專業簽章和公眾參與各自處理不同問題。",
    "optionExplanations": [
      "正確：分階段辦理、說明和公聽、資訊公開、居民通知都須落實。",
      "內部審查不能代替居民的參與。",
      "完工才公開不符合過程中的資訊及參與要求。",
      "簽章不是居民通知或公聽會的替代工具。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第24條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=24"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-138",
    "slug": "law",
    "source": "original",
    "questionNo": 138,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "一座已登錄的歷史建築擬修復再利用。設計團隊發現一般建築管理及消防做法有部分項目與原貌保存衝突。只依《文化資產保存法》第26條，何種理解正確？",
    "options": [
      "只要有文化資產身分，設計者就可自行不做任何消防與查驗措施",
      "本條提供特別調整空間，但仍應依中央主管機關會同內政部所定的審核程序、查驗標準及應備條件辦理",
      "歷史建築不能適用第26條，只有國定古蹟可以",
      "位置不在國家公園的案件，一律不得適用本條"
    ],
    "answer": 1,
    "solution": "第26條為特定文化資產的修復及再利用預留調整途徑。可能不適用一般建築管理、土地使用或消防相關規定的全部或一部，但審核、查驗與應備條件由授權辦法規範，業者不能自行決定一概免除。",
    "explanation": "第26條為特定文化資產的修復及再利用預留調整途徑。可能不適用一般建築管理、土地使用或消防相關規定的全部或一部，但審核、查驗與應備條件由授權辦法規範，業者不能自行決定一概免除。",
    "optionExplanations": [
      "有制度上的調整空間不等於得自行免除消防與查驗程序。",
      "正確：保留條文授權的審核、查驗與條件。",
      "歷史建築在條文明列的適用類別中。",
      "條文不以位於國家公園作為通用門檻。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第26條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=26"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-139",
    "slug": "law",
    "source": "original",
    "questionNo": 139,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "私人所有的一座歷史建築連同其定著土地，擬用通常買賣移轉，不是繼承。只問《文化資產保存法》第32條，移轉前的通知與購買權如何處理？",
    "options": [
      "過戶後才通知即可，因主管機關不得優先購買",
      "未經買方同意，主管機關不得收到事先通知",
      "應事先通知主管機關；主管機關可依同樣條件優先購買",
      "只需對外發布廣告，主管機關可要求依低於買賣約定的條件優先購買"
    ],
    "answer": 2,
    "solution": "第32條要求古蹟、歷史建築或紀念建築及其定著土地在所有權移轉前通知主管機關。私有且不是繼承的情形，主管機關有依同樣條件優先購買的權利。題設已排除繼承；同樣條件不表示可以另定較低價格。",
    "explanation": "第32條要求古蹟、歷史建築或紀念建築及其定著土地在所有權移轉前通知主管機關。私有且不是繼承的情形，主管機關有依同樣條件優先購買的權利。題設已排除繼承；同樣條件不表示可以另定較低價格。",
    "optionExplanations": [
      "沒有符合事前通知要求，也否認本案的優先購買權。",
      "通知義務不以買方同意為條件。",
      "正確：事前通知、私有非繼承及同樣條件均吻合。",
      "廣告不是通知主管機關，優先購買也不是強迫減價。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第32條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=32"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-140",
    "slug": "law",
    "source": "original",
    "questionNo": 140,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "文化資產保存法",
    "question": "某工程的施工基地和登錄紀念建築不在同一地號。機關已確認新工程配置有阻塞紀念建築觀覽通道之虞，目前尚未開工。只依《文化資產保存法》第34條，何者正確？",
    "options": [
      "因不同地號，不必處理觀覽通道問題",
      "先開工，到封路時再請機關備查",
      "只要所有人同意，即可代替法定審議",
      "工程進行前，應經主管機關召開相關文化資產審議會審議通過始得為之"
    ],
    "answer": 3,
    "solution": "第34條保護的不只有文化資產本體，也包含外貌與觀覽通道。有條文所列情形之虞時，第2項要求工程或開發行為在進行前先經主管機關所召審議會審議通過。同不同地號或獲得私人同意，都不能取代這一程序。",
    "explanation": "第34條保護的不只有文化資產本體，也包含外貌與觀覽通道。有條文所列情形之虞時，第2項要求工程或開發行為在進行前先經主管機關所召審議會審議通過。同不同地號或獲得私人同意，都不能取代這一程序。",
    "optionExplanations": [
      "本條不以工程與文化資產必須同一地號為條件。",
      "開工後備查不能取代事前審議通過。",
      "所有人同意與法定審議會審議是不同程序。",
      "正確：抓到阻塞之虞這個觸發條件，且時點在開工前。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依題示條文及條件作答；個案仍應確認適用版本。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜文化資產保存法第34條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0170001&flno=34"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-185",
    "slug": "environment",
    "source": "original",
    "questionNo": 185,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與熱回收",
    "question": "一具不儲水的淋浴排水熱回收器，在淋浴時以隔壁換熱預熱自來水，兩股水不相混。穩定排水溫度36°C、冷水入口14°C。題設冷水側溫升有效度為0.65，定義為實際冷水升溫除以兩股入口溫差。冷水離開熱回收器的溫度為何？",
    "options": [
      "28.3°C",
      "22.0°C",
      "14.3°C",
      "36.0°C"
    ],
    "answer": 0,
    "solution": "兩股水的入口溫差為36−14＝22 K，實際冷水升溫為0.65×22＝14.3 K，因此冷水出口為14＋14.3＝28.3°C。回收的是排水熱量而非回用排水；題設沒有儲熱，結果只對兩股水同時穩定流動的淋浴工況成立。",
    "explanation": "兩股水的入口溫差為36−14＝22 K，實際冷水升溫為0.65×22＝14.3 K，因此冷水出口為14＋14.3＝28.3°C。回收的是排水熱量而非回用排水；題設沒有儲熱，結果只對兩股水同時穩定流動的淋浴工況成立。",
    "optionExplanations": [
      "正確：把實際升溫加到14°C入口，符合題設有效度定義。",
      "22是兩入口的溫差大小，並非冷水出口。",
      "14.3 K是溫升，不是出口溫度。",
      "等於排水入口需要完全達到最大可用溫差，不合0.65條件。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Natural Resources Canada｜Drain Water Heat Recovery",
        "url": "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/drain-water-heat-recovery.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-186",
    "slug": "environment",
    "source": "original",
    "questionNo": 186,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "照明與維護",
    "question": "某無窗展示室使用同一燈具與同一調光設定，關閉其他光源。清潔燈具光學罩之前工作面代表點是357 lx，立即清潔後為510 lx。排除光源在這段短時間內衰減及量測設定差異，照度以清潔前除以清潔後表示，結果為何？",
    "options": [
      "0.30",
      "0.70",
      "1.43",
      "0.153"
    ],
    "answer": 1,
    "solution": "題目取受積塵影響的讀值與潔淨條件讀值之比，即357÷510＝0.70。相對於清潔後，此點在清潔前少了30%的照度；這是當下及該點的觀察值，不能直接代表整棟或長期的照明維護因子。",
    "explanation": "題目取受積塵影響的讀值與潔淨條件讀值之比，即357÷510＝0.70。相對於清潔後，此點在清潔前少了30%的照度；這是當下及該點的觀察值，不能直接代表整棟或長期的照明維護因子。",
    "optionExplanations": [
      "0.30是相對光損比例，不是仍保有的比值。",
      "正確：結果可反算510×0.70＝357，符合指定的比較基準。",
      "1.43接近清潔後除以清潔前，是顛倒比值。",
      "153 lx是兩讀值差，不是無量綱的比例。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "IES Lighting Library｜Luminaire Dirt Depreciation",
        "url": "https://ies.org/definitions/luminaire-dirt-depreciation-ldd/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-187",
    "slug": "environment",
    "source": "original",
    "questionNo": 187,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築能源與光電",
    "question": "屋頂光電陣列由多個模組串聯。一個設備外罩在固定時刻只遮住其中一片模組的部分電池，模組內有跨接電池組的旁通二極體。不算確切發電量時，為何不能直接說全串損失等於被遮面積占總面積的比例？",
    "options": [
      "旁通二極體能讓全部被遮電池維持原功率，所以遮蔭無影響",
      "遮蔭只降低照度，不可能影響串聯電流或電壓",
      "串聯電流受局部遮蔭影響，旁通導通時可能犧牲該電池組的電壓；須依模組分組與電路評估",
      "只須用屋頂平面投影面積估算，串法與旁通都不影響"
    ],
    "answer": 2,
    "solution": "串接的元件在同一電流路徑上，局部遮蔭可能使一組電池成為限制。旁通二極體若導通，可讓其他串聯部分繼續傳遞電流，但被旁通電池組不再正常提供原有電壓。功率結果取決於電氣配置與工作點，不應只按幾何面積線性外推。",
    "explanation": "串接的元件在同一電流路徑上，局部遮蔭可能使一組電池成為限制。旁通二極體若導通，可讓其他串聯部分繼續傳遞電流，但被旁通電池組不再正常提供原有電壓。功率結果取決於電氣配置與工作點，不應只按幾何面積線性外推。",
    "optionExplanations": [
      "旁通是跨過受影響電池組，不是補發該組電力。",
      "輻照改變會影響光電電流，並可引起串上電壓變化。",
      "正確：說明電流關係及旁通的代價，解釋非面積比例的原因。",
      "投影面積不會揭露哪個串聯群組被遮，或二極體是否導通。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NREL｜Partial Shade Evaluation of Distributed Power Electronics for Photovoltaic Systems",
        "url": "https://www.nrel.gov/docs/fy09osti/46001.pdf#page=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-188",
    "slug": "environment",
    "source": "original",
    "questionNo": 188,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "敷地熱環境",
    "question": "兩段人行步道午後同一時刻的遮蔽式空氣溫度計都顯示32°C，但一段有連續樹冠，另一段暴露在直射日光且鋪面明顯較熱。行人感到樹蔭較不曬；即使兩處空氣溫度相近，哪一項仍能解釋體感差異？",
    "options": [
      "只要空氣溫度相同，人體的輻射得熱量一定一樣",
      "樹冠唯一作用是增加路面的導熱係數",
      "樹蔭必須先讓氣溫降低，才能影響任何來自太陽的熱",
      "樹冠遮住部分直射短波並使地表少受日照，可改變行人的輻射熱負荷"
    ],
    "answer": 3,
    "solution": "遮蔽式氣溫讀值描述空氣本身，不能代表人體接收的太陽短波或來自周圍表面的熱輻射。樹冠會遮住直射日光，也可減少鋪面受日照加熱。蒸散可能另外影響局地環境，但本題即使不量到氣溫差，仍可由輻射暴露解釋體感。",
    "explanation": "遮蔽式氣溫讀值描述空氣本身，不能代表人體接收的太陽短波或來自周圍表面的熱輻射。樹冠會遮住直射日光，也可減少鋪面受日照加熱。蒸散可能另外影響局地環境，但本題即使不量到氣溫差，仍可由輻射暴露解釋體感。",
    "optionExplanations": [
      "乾球溫度相同，不代表日照暴露及周圍表面溫度相同。",
      "遮蔭並非靠改變原鋪面的材料導熱係數。",
      "遮擋日照可直接減少人體受照，不需先量到氣溫降低。",
      "正確：分開辨識空氣溫度與行人的輻射暴露差異。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國環保署｜Guide to Reducing Heat Islands",
        "url": "https://www.epa.gov/heatislands/guide-reducing-heat-islands"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-189",
    "slug": "environment",
    "source": "original",
    "questionNo": 189,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "雨水管理與敷地",
    "question": "一處舊工業地轉作公共廣場，環境調查已確認有不宜使地表雨水入滲的污染風險，且核准策略要求阻隔雨水與污染土接觸。仍希望在現地用植栽介質過濾部分逕流、暫存後排入已核准的雨水系統，不把地下補注作為目標。哪項較符合？",
    "options": [
      "設有連續防滲襯層與可控出流的植栽過濾設施，與下方污染土隔開",
      "以不設襯層的入滲井將雨水深送至污染地層",
      "直接擴大透水面積，並取消所有受控排水",
      "只種樹，不須驗證根區與污染土之間的串流"
    ],
    "answer": 0,
    "solution": "雨水過濾與地下補注不必綁在一起。此處要求不讓雨水進入污染土，仍可用襯層隔離並安排收排水路徑，讓雨水經介質處理、暫存、受控出流。細部須按核准的污染防治及排水方案驗證。",
    "explanation": "雨水過濾與地下補注不必綁在一起。此處要求不讓雨水進入污染土，仍可用襯層隔離並安排收排水路徑，讓雨水經介質處理、暫存、受控出流。細部須按核准的污染防治及排水方案驗證。",
    "optionExplanations": [
      "正確：隔開污染土的同時，允許介質過濾及可控出流。",
      "將水送往應隔離的地層，違反題設限制。",
      "增加透水且不控制出口，不能確保與污染土隔開。",
      "有植栽不等於已完成水力隔離，仍要核對實際水路。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國環保署｜Green Infrastructure and Groundwater Protection",
        "url": "https://www.epa.gov/green-infrastructure/green-infrastructure-and-groundwater-protection"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-190",
    "slug": "environment",
    "source": "original",
    "questionNo": 190,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與熱泵",
    "question": "一台一體式空氣源熱泵熱水器放在冬季需暖房的室內儲藏室；蒸發器吸入及排出的空氣都留在此室，沒有對外風管。它只以熱泵模式製熱水，短時忽略水槽向環境散熱。評估房間熱平衡時，哪項最合理？",
    "options": [
      "製熱水所需的熱全來自電輸入，房間不影響",
      "熱水器會從室內空氣取熱，可能增加該區冬季暖房需求，需與熱水效率分開核算",
      "室內空氣一定變暖，因為給水箱的熱會同量釋回室內",
      "裝置不接戶外風管就不會與室內空氣交換熱量"
    ],
    "answer": 1,
    "solution": "熱泵製熱水同時使用壓縮機電力與蒸發器吸收的環境熱。題設空氣側都在同一房間，故房間會被取走熱量。即使熱水機本身的製熱效率高，若房間要維持室溫，也要檢查多出的暖房負荷，不能只看熱水機效率就推論整棟節能。",
    "explanation": "熱泵製熱水同時使用壓縮機電力與蒸發器吸收的環境熱。題設空氣側都在同一房間，故房間會被取走熱量。即使熱水機本身的製熱效率高，若房間要維持室溫，也要檢查多出的暖房負荷，不能只看熱水機效率就推論整棟節能。",
    "optionExplanations": [
      "忽略將空氣側熱量移入水槽的作用。",
      "正確：確認熱源在室內，因此須檢查室內暖房的額外負荷。",
      "題設排除了水槽散熱，運轉對房間的主要作用是取熱。",
      "沒有對外風管不表示蒸發器不和室內空氣換熱。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國能源部｜Heat Pump Water Heaters",
        "url": "https://bsesc.energy.gov/energy-basics/water-heaters-heat-pumps"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-191",
    "slug": "environment",
    "source": "original",
    "questionNo": 191,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "戶外音環境",
    "question": "道路噪音的接收點與聲源位置不變。只有一段觀察出現明顯從道路吹往接收點的風，且沿聲音傳播方向的風速分量隨離地高度增加。題設溫度剖面近似不變，排除濕路面、車流變化及麥克風風噪。相對於近靜風，一個合理的傳播機制為何？",
    "options": [
      "順風使發聲源的聲功率必然加倍",
      "只可能是牆面吸音係數變化，風況不會改變戶外傳播",
      "下風側的有效聲速高度梯度可使聲路向地面彎曲，近地接收點音級可能提高",
      "順風必讓聲波向上折射，任何距離都會比靜風安靜"
    ],
    "answer": 2,
    "solution": "不同高度的沿程風速使有效傳播速度隨高度改變。在題設的下風方向，較高處沿程風較強，聲線可能向速度較慢的近地面彎曲，提高近地接收點音級。這是傳播路徑變了，不是車流或量測條件變了；做比較時宜記錄風況。",
    "explanation": "不同高度的沿程風速使有效傳播速度隨高度改變。在題設的下風方向，較高處沿程風較強，聲線可能向速度較慢的近地面彎曲，提高近地接收點音級。這是傳播路徑變了，不是車流或量測條件變了；做比較時宜記錄風況。",
    "optionExplanations": [
      "順風不表示聲源功率改變，更無翻倍的必然性。",
      "風速梯度可改變聲線，不必假設牆面性質改變。",
      "正確：方向符合題設風速梯度，且音級提高只是一種可能。",
      "把本工況可能的折射方向說反，還推論所有測點都更安靜。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Acoustical Considerations：Atmospheric Refraction",
        "url": "https://www.fhwa.dot.gov/ENVIRonment/noise/noise_barriers/design_construction/design/design03.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-192",
    "slug": "environment",
    "source": "original",
    "questionNo": 192,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "光環境與照明",
    "question": "白天車輛由日照下的道路進入有頂蓋的長車道。駕駛還在洞口外就覺得入口內像黑洞，很難看見近入口的低對比物體；車道深處照明經查正常。若只問視覺適應與視認性，哪項改善最直接？",
    "options": [
      "只提高車道最深處的亮度，入口維持原狀",
      "入口與深處全部降到同一低亮度，以免不同區差異",
      "只提高路口外的廣告牌亮度，加速駕駛適應",
      "依白天外部景觀亮度評估入口段所需路面亮度，並向內分段過渡至內部照明"
    ],
    "answer": 3,
    "solution": "駕駛從明亮外部接近洞口時，眼睛仍適應於外部亮度。入口若突然變暗，低對比物體可能難以察覺。可依外部亮度和視認條件設計入口段與過渡段，使駕駛逐步適應內部亮度，而不是把整條車道無差別加亮。",
    "explanation": "駕駛從明亮外部接近洞口時，眼睛仍適應於外部亮度。入口若突然變暗，低對比物體可能難以察覺。可依外部亮度和視認條件設計入口段與過渡段，使駕駛逐步適應內部亮度，而不是把整條車道無差別加亮。",
    "optionExplanations": [
      "深處加亮不直接改善駕駛在洞口外對入口的視認。",
      "入口仍過暗，內部均一不能解決與外部的亮度落差。",
      "更亮的外部視野可能使適應落差更大。",
      "正確：針對入口與過渡段改善，且亮度依實際外部環境設定。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "IES｜Recommended Practice：Tunnel and Threshold Lighting",
        "url": "https://store.ies.org/product/recommended-practice-lighting-roadway-and-parking-facilities/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-173",
    "slug": "construction",
    "source": "original",
    "questionNo": 173,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "開挖與施工安全",
    "question": "道路旁將開挖狹長管溝，核准計畫要求控制溝壁側移，以保護緊鄰的既有管線。工班擬改用只保護盒內作業者的溝槽護箱，不另外支撐溝壁。就已指定的位移控制目標，何者正確？",
    "options": [
      "一般護箱不能替代控制溝壁與鄰管位移的支撐，變更須另經工程評估及核准",
      "護箱只要比溝窄，就能保證溝壁不動",
      "作業者不在盒內，護箱即可保證溝邊管線零沉陷",
      "只要鋼板夠厚，就不必核對系統功能與受力"
    ],
    "answer": 0,
    "solution": "護箱的主要任務是在發生崩土時保護箱內作業者；擋土支撐則約束開挖壁，限制周圍土體及鄰管位移。題設要求後一種功能，不能因為兩者都與開挖安全有關便視為等同。變更須由計畫權責者核定。",
    "explanation": "護箱的主要任務是在發生崩土時保護箱內作業者；擋土支撐則約束開挖壁，限制周圍土體及鄰管位移。題設要求後一種功能，不能因為兩者都與開挖安全有關便視為等同。變更須由計畫權責者核定。",
    "optionExplanations": [
      "正確：把人員防護與土體位移控制分開，且維持核准程序。",
      "箱體比溝窄不會自動形成溝壁支承。",
      "作業者位置不改變土壓與管線位移條件。",
      "鋼板厚度只是一項參數，不能代替功能及受力證明。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA：Technical Manual – Excavations and Trenching",
        "url": "https://www.osha.gov/otm/section-5-construction-operations/chapter-2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-174",
    "slug": "construction",
    "source": "original",
    "questionNo": 174,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "玻璃加工與安裝",
    "question": "玻璃門片已完成全強化熱處理，五金定位複核才發現少了一個螺栓孔。圖面要求保留同種安全玻璃及核准五金。何者適當？",
    "options": [
      "現場用水冷鑽孔即可恢復熱處理前的可加工性",
      "暫停安裝、複核孔位，重新製作並在熱處理前完成孔及必要邊部加工",
      "局部退火即可保證原安全玻璃性能不變",
      "把玻璃邊緣深磨成缺口代替圓孔"
    ],
    "answer": 1,
    "solution": "全強化玻璃靠熱處理形成表面與內部的應力分布。完成後再鑽孔或深磨，可能破壞應力平衡使玻璃破裂，也不能證明原性能。應先複核玻璃及五金加工圖，改由重製流程在強化前完成必要加工。",
    "explanation": "全強化玻璃靠熱處理形成表面與內部的應力分布。完成後再鑽孔或深磨，可能破壞應力平衡使玻璃破裂，也不能證明原性能。應先複核玻璃及五金加工圖，改由重製流程在強化前完成必要加工。",
    "optionExplanations": [
      "冷卻鑽頭不能消除玻璃本身的強化應力。",
      "正確：按正確次序重製，仍符合原核准玻璃及五金細部。",
      "局部受熱會牽涉應力及性能變化，不能保證不變。",
      "切缺口仍是強化後加工，也擅改五金固定形狀。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "National Glass Association：Fabrication Prior to Heat-Treatment",
        "url": "https://members.glass.org/cvweb/cgi-bin/msascartdll.dll/ProductInfo?productcd=IMPORTANCEFABRICATIO"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-175",
    "slug": "construction",
    "source": "original",
    "questionNo": 175,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土材料與試驗",
    "question": "一車新拌混凝土採多孔輕質粒料，合約要求用核准標準驗證含氣量。有人想套用一般密實粒料的壓力法。何者最合理？",
    "options": [
      "直接把坍度當含氣量",
      "由日後的抗壓試體破壞荷重反推",
      "採用適用輕質粒料的容積法，避免一般壓力法受到粒料孔隙干擾",
      "把壓力法的加壓值翻倍，即可扣除粒料含氣"
    ],
    "answer": 2,
    "solution": "壓力法利用空氣受壓時的反應估計含氣量；多孔輕質粒料的孔隙也可能參與這個反應，所以不能直接當成密實粒料混凝土判讀。容積法適用於題設材料，仍須取代表性試樣並遵循核准程序。",
    "explanation": "壓力法利用空氣受壓時的反應估計含氣量；多孔輕質粒料的孔隙也可能參與這個反應，所以不能直接當成密實粒料混凝土判讀。容積法適用於題設材料，仍須取代表性試樣並遵循核准程序。",
    "optionExplanations": [
      "坍度是工作性指標，不會唯一對應某一含氣量。",
      "強度還受配比、養護等多項因素影響，不能直接反推。",
      "正確：所選方法符合多孔輕質粒料的試驗適用性。",
      "任意調高試驗壓力不能分離粒料孔隙影響。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI：Air Content Methods for Lightweight Aggregates",
        "url": "https://www.concrete.org/frequentlyaskedquestions.aspx?faqid=823"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-176",
    "slug": "construction",
    "source": "original",
    "questionNo": 176,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工交通與臨時通路",
    "question": "一段原有路緣坡道的人行道施工暫封，核准交維計畫要求有等效無障礙通路。臨時繞道圖只有告示，接回原人行道處另有高差。何者最適當？",
    "options": [
      "只用警示燈提醒行人自行越過高差",
      "用警示帶分隔，請輪椅使用者遇高差時改走車道",
      "只驗證通路中間最寬處，無須檢查接回原路的位置",
      "封閉前驗證整條替代動線，處理接回處高差並用清楚的連續界線隔開工區"
    ],
    "answer": 3,
    "solution": "無障礙通路須從起點到接回路網全程可用。任何最窄點、接續高差或不能辨識的工區邊界，都可能使整段動線失效。告示有導引作用但不能移除實體障礙；本題依核准計畫的功能判斷，不將國外範例當成本地尺寸規定。",
    "explanation": "無障礙通路須從起點到接回路網全程可用。任何最窄點、接續高差或不能辨識的工區邊界，都可能使整段動線失效。告示有導引作用但不能移除實體障礙；本題依核准計畫的功能判斷，不將國外範例當成本地尺寸規定。",
    "optionExplanations": [
      "提示高差不等於解決輪椅通過需求。",
      "鬆散警示帶不能替代連續分隔，也不能以進入車道解決。",
      "中段夠寬不代表入口與出口連通。",
      "正確：同時驗證全程可達、高差接續及工區分隔。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA MUTCD Part 6：Temporary Pedestrian Facilities",
        "url": "https://mutcd.fhwa.dot.gov/pdfs/11th_edition/part6.pdf#page=150"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-177",
    "slug": "construction",
    "source": "original",
    "questionNo": 177,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "基礎工程與品質查驗",
    "question": "某螺旋樁核准條件是同時達到最小樁尖埋置深度及最小有效安裝扭矩，且不超過允許扭矩。還差 1.0 m 即已達到最小扭矩，可能遇到局部硬夾層。何者合理？",
    "options": [
      "記錄深度、扭矩與異常，遵循限值並依核准程序評估，不單憑扭矩結案",
      "達到最小扭矩後，最小深度自動失效",
      "無須核對設備限值，直接將扭矩加倍鑽進",
      "在紀錄上將實測樁尖深度改為設計深度"
    ],
    "answer": 0,
    "solution": "安裝扭矩是施工證據之一，但題設明訂兩項驗收條件要同時滿足。提前取得高扭矩可能與土層變化有關，也須核查樁材與設備限制。保留可追溯實測並由權責者依核准流程判讀，比將單項證據當作整體驗收更可靠。",
    "explanation": "安裝扭矩是施工證據之一，但題設明訂兩項驗收條件要同時滿足。提前取得高扭矩可能與土層變化有關，也須核查樁材與設備限制。保留可追溯實測並由權責者依核准流程判讀，比將單項證據當作整體驗收更可靠。",
    "optionExplanations": [
      "正確：維持兩項門檻及最大操作限制，並記實交由權責者評估。",
      "題設沒有以扭矩替代深度的條件。",
      "無視限值可能造成設備或樁損傷，也不等於辨識地層。",
      "改寫實測會破壞驗收可追溯性。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Hubbell CHANCE：Helical Pile Inspection",
        "url": "https://blog.hubbell.com/en/chancefoundationsolutions/helical-pile-inspection-supervisor-responsibilities-on-the-construction-site"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-178",
    "slug": "construction",
    "source": "original",
    "questionNo": 178,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構銲接與品質查驗",
    "question": "同批已清潔鋼板採外加保護氣體的銲接程序試作，移到屋頂後，陣風時的銲道氣孔增加。已確認供氣通暢且未改銲材。何者合理？",
    "options": [
      "風只會改變作業舒適度",
      "陣風可能吹散熔池周圍的保護氣體，應按核准程序驗證遮風及重試結果",
      "是風吹走已冷卻的固體銲道，磨平表面即可",
      "自行把流量開到最大，就不必遵循核准程序"
    ],
    "answer": 1,
    "solution": "保護氣體的作用是隔離熔池與周圍空氣。氣管暢通不表示熔池附近的氣罩在陣風下仍完整。可按核准程序確認遮風、作業環境及重試結果，將風列為可能成因；不能只憑現象認定所有氣孔都由風造成。",
    "explanation": "保護氣體的作用是隔離熔池與周圍空氣。氣管暢通不表示熔池附近的氣罩在陣風下仍完整。可按核准程序確認遮風、作業環境及重試結果，將風列為可能成因；不能只憑現象認定所有氣孔都由風造成。",
    "optionExplanations": [
      "氣罩本身能受外界氣流干擾。",
      "正確：兼顧可能成因及按核准條件驗證的流程。",
      "氣孔可在凝固過程形成，磨平表面不能確認內部品質。",
      "任意增流量不能保證氣罩有效，也可能偏離核准程序。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Lincoln Electric：GMAW vs. FCAW-S – External Shielding and Wind",
        "url": "https://qacd10.lincolnelectric.com/en/Welding-and-Cutting-Resource-Center/Process-and-Theory/GMAW-vs-FCAWS-Process"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-179",
    "slug": "construction",
    "source": "original",
    "questionNo": 179,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "設備基座與二次灌漿",
    "question": "設備底板下使用核准的流動型水泥質材料灌漿，施工說明要求從單側連續進漿、對側排氣。工班擬從四周同時灌入並封透氣口。哪項最符合原做法的目的？",
    "options": [
      "四周同時進漿必不會困住中央空氣",
      "先封透氣口能加速排氣",
      "讓單一漿面前進，把空氣推往對側出口以降低空洞風險",
      "只要材料具流動性，排氣通道就無關"
    ],
    "answer": 2,
    "solution": "底板下方是非敞開空間。單側灌入讓漿體前緣連續推進，被置換的空氣則經對側出口離開；多股漿面相遇時反而可能把空氣包住，封口更會截斷排氣路。材料流動性合格不能取代適當進漿及排氣路徑。",
    "explanation": "底板下方是非敞開空間。單側灌入讓漿體前緣連續推進，被置換的空氣則經對側出口離開；多股漿面相遇時反而可能把空氣包住，封口更會截斷排氣路。材料流動性合格不能取代適當進漿及排氣路徑。",
    "optionExplanations": [
      "四面漿體會合可能封住中央氣體。",
      "封口減少排氣機會，而非加速。",
      "正確：正確說明進漿方向和排氣路徑的共同目的。",
      "流動性和排氣是不同控制項，不能互相取代。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Sika：Guide to Cementitious Grouting",
        "url": "https://usa.sika.com/dam/dms/us01/v/guide-to-cementitious-grouting-tech-bulletin.pdf#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-180",
    "slug": "construction",
    "source": "original",
    "questionNo": 180,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "排水管線與竣工查驗",
    "question": "增建案圖說顯示洗手槽接入污水，雨水另管。驗收懷疑有隱蔽錯接。兩個核准觀察點均可安全查驗，測試用水及無毒示蹤劑已獲准。哪項可直接追查實際排往何處？",
    "options": [
      "僅核對洗手槽面板型號",
      "分別作水密試驗，未漏水便證明沒有錯接",
      "只量兩個觀察點的標高",
      "按核准方案從洗手槽單點加入示蹤介質，分別在污水及雨水觀察點核對出現的位置和時點"
    ],
    "answer": 3,
    "solution": "水密試驗回答的是水是否漏出管路，示蹤則追查水沿著實際接管排向何處；接錯的管子也可能完全水密。從已知上游單點開始，比對兩個候選下游位置，能檢查實際路徑。若沒有可靠觀察到介質，不應直接認定接法正確。",
    "explanation": "水密試驗回答的是水是否漏出管路，示蹤則追查水沿著實際接管排向何處；接錯的管子也可能完全水密。從已知上游單點開始，比對兩個候選下游位置，能檢查實際路徑。若沒有可靠觀察到介質，不應直接認定接法正確。",
    "optionExplanations": [
      "器具型號不能證明管路接點。",
      "不漏水和接對系統是兩件事。",
      "高程可協助推測流向，不能確認隱藏接點。",
      "正確：示蹤可直接檢查兩個候選系統中的實際排水路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. EPA：Illicit Discharge Detection and Elimination Guidance Manual",
        "url": "https://www.epa.gov/sites/default/files/2015-11/documents/idde_manualwithappendices.pdf#page=174"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-189",
    "slug": "structure",
    "source": "original",
    "questionNo": 189,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構力學與內力圖",
    "question": "一簡支梁跨長 6 m，僅受由左端 0 線性增至右端 12 kN/m 的向下三角載重，忽略自重。最大正彎矩位於距左支承何處？",
    "options": [
      "3.46 m",
      "3.00 m",
      "4.00 m",
      "2.00 m"
    ],
    "answer": 0,
    "solution": "全跨載重 36 kN，合力距左 4 m，故右反力 24、左反力 12 kN。取自左端長 x 的一段，其分布載重面積為 x² kN，剪力是 12−x²。剪力由正轉負、通過零的位置 x＝√12≈3.46 m 即為峰值；合力位置只用於外部平衡。",
    "explanation": "全跨載重 36 kN，合力距左 4 m，故右反力 24、左反力 12 kN。取自左端長 x 的一段，其分布載重面積為 x² kN，剪力是 12−x²。剪力由正轉負、通過零的位置 x＝√12≈3.46 m 即為峰值；合力位置只用於外部平衡。",
    "optionExplanations": [
      "正確：累計載重剛好抵銷左反力，剪力變號。",
      "本題載重非對稱，不能採均布載重的跨中結果。",
      "4 m 是全跨合力位置，不是零剪力點。",
      "從三角形錯的一端量合力位置也不能定位彎矩峰值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT：Statics – Distributed Loads, Shear and Moment",
        "url": "https://www.mit.edu/course/3/3.11/www/modules/statics.pdf#page=5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-190",
    "slug": "structure",
    "source": "original",
    "questionNo": 190,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構力學與虛功",
    "question": "理想對稱人字形桿系由兩根 5 m 斜桿接至同一頂部鉸點，下端位置固定且可轉動。每桿垂直方向餘弦為 0.80，EA 分別為 100,000 與 200,000 kN。頂點只受 80 kN 向下力，僅計線彈性軸向變形。頂點向下位移約為何？",
    "options": [
      "1.875 mm",
      "2.344 mm",
      "3.750 mm",
      "4.688 mm"
    ],
    "answer": 1,
    "solution": "頂點水平平衡使兩桿同受 50 kN 壓力；向下加虛擬單位力，兩桿虛擬軸力與單位力的比皆為 −0.625。虛功和為 0.625×50×5×(1/100000＋1/200000)＝0.00234375 m。此桿系靜定，EA 不同不改變平衡所得內力，但頂點可能另外橫移。",
    "explanation": "頂點水平平衡使兩桿同受 50 kN 壓力；向下加虛擬單位力，兩桿虛擬軸力與單位力的比皆為 −0.625。虛功和為 0.625×50×5×(1/100000＋1/200000)＝0.00234375 m。此桿系靜定，EA 不同不改變平衡所得內力，但頂點可能另外橫移。",
    "optionExplanations": [
      "未把兩桿實際軸向勁度正確合入虛功和。",
      "正確：兩個虛功項皆為正，合計約 2.344 mm 向下。",
      "這是兩桿自身的軸向短縮直接相加，並非頂點的垂直位移。",
      "兩桿 EA 不同，不可將正確加權結果再倍增。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Missouri S&T：Structural Analysis – Virtual Work",
        "url": "https://web.mst.edu/jthomas/classes/3201/09.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-191",
    "slug": "structure",
    "source": "original",
    "questionNo": 191,
    "year": 0,
    "subject": "建築結構",
    "chapter": "非線性結構與勁度",
    "question": "一層構架的推覆曲線經過原點，側移 30 mm 時力為 150 kN。附近 25 至 35 mm 的曲線恰為直線，兩端力分別為 135 及 165 kN。問 30 mm 處對原點的割線勁度及沿曲線的切線勁度。",
    "options": [
      "割線 3、切線 5 kN/mm",
      "兩者皆 5 kN/mm",
      "割線 5、切線 3 kN/mm",
      "兩者皆 3 kN/mm"
    ],
    "answer": 2,
    "solution": "割線由原點連到評估點，斜率為 150÷30＝5 kN/mm。切線看該位置的局部斜率；該段已知為直線，可用 (165−135)÷(35−25)＝3 kN/mm。不能把整體平均變化速度當成該點的變化速度。",
    "explanation": "割線由原點連到評估點，斜率為 150÷30＝5 kN/mm。切線看該位置的局部斜率；該段已知為直線，可用 (165−135)÷(35−25)＝3 kN/mm。不能把整體平均變化速度當成該點的變化速度。",
    "optionExplanations": [
      "數值都出現，但兩種定義顛倒。",
      "5 只描述原點至評估點的斜率。",
      "正確：分別用整體比值與局部斜率，得到正確組合。",
      "3 僅代表局部的切線斜率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST NEHRP 資料庫：推覆曲線中割線與切線勁度（Fig. 2）",
        "url": "https://nehrpsearch.nist.gov/static/files/NSF/PB95138749.pdf#page=136"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-192",
    "slug": "structure",
    "source": "original",
    "questionNo": 192,
    "year": 0,
    "subject": "建築結構",
    "chapter": "風工程與結構振動",
    "question": "一支戶外圓形細柱的某橫風自振頻率為 3 Hz，直徑 0.25 m。以簡化渦脫落關係 f_s＝St×U/D，取 St＝0.15，忽略鎖定區寬與其他氣動效應。兩頻率相等時，近似風速為何？",
    "options": [
      "0.0125 m/s",
      "2.0 m/s",
      "20 m/s",
      "5.0 m/s"
    ],
    "answer": 3,
    "solution": "交替脫落的渦可能造成橫風週期力。令渦脫落頻率等於此自振頻率，移項得 U＝3×0.25÷0.15＝5.0 m/s。反代可得 3 Hz。頻率接近只是值得檢查的風速條件，不能單靠它推定振幅及安全。",
    "explanation": "交替脫落的渦可能造成橫風週期力。令渦脫落頻率等於此自振頻率，移項得 U＝3×0.25÷0.15＝5.0 m/s。反代可得 3 Hz。頻率接近只是值得檢查的風速條件，不能單靠它推定振幅及安全。",
    "optionExplanations": [
      "以單位或反代即可看出量值與題設不符。",
      "代回關係式得 1.2 Hz。",
      "此風速反代得 12 Hz。",
      "正確：以 5.0 m/s 反代恰得 3 Hz。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA HRT-05-083：Wind-Induced Cable Vibrations – Strouhal Relation",
        "url": "https://www.fhwa.dot.gov/publications/research/infrastructure/bridge/05083/appendc.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-193",
    "slug": "structure",
    "source": "original",
    "questionNo": 193,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震分析與振態組合",
    "question": "某不規則建物的線性反應譜分析中，對同一樓層剪力有顯著貢獻的兩個振態頻率十分接近。計畫允許視適用條件採 SRSS 或含相關係數的 CQC。哪個判讀合理？",
    "options": [
      "先檢視振態相關及阻尼，近頻振態可採適用的 CQC，不宜無條件假設峰值互不相關",
      "保留較大峰值即可，近頻的另一振態必然無效",
      "把有號峰值代數相加就能還原同時刻反應",
      "SRSS 保留交互項，CQC 才沒有交互項"
    ],
    "answer": 0,
    "solution": "反應譜通常只提供各振態的峰值，並不保存各峰發生時點。SRSS 忽略振態之間的相關；顯著振態若頻率接近，CQC 可透過頻率比與阻尼設定交互係數。是否適用仍須對照工程規範和計畫，也不保證選某法的結果必較大。",
    "explanation": "反應譜通常只提供各振態的峰值，並不保存各峰發生時點。SRSS 忽略振態之間的相關；顯著振態若頻率接近，CQC 可透過頻率比與阻尼設定交互係數。是否適用仍須對照工程規範和計畫，也不保證選某法的結果必較大。",
    "optionExplanations": [
      "正確：先檢視同一反應量的振態相關，再判斷組合方法。",
      "兩振態均有貢獻，頻率近不表示其中一個無效。",
      "不同振態峰值未必同時發生。",
      "將方法是否包含振態間相關的差異顛倒。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Computers and Structures, Inc.：ETABS Response Spectrum Modal Combination",
        "url": "https://docs.csiamerica.com/help-files/etabs/Menus/Define/Load_Cases/Response_Spectrum.htm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-194",
    "slug": "structure",
    "source": "original",
    "questionNo": 194,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構分析與接合",
    "question": "鋼梁柱接合的驗證資料表明，在指定側移範圍可傳遞非零彎矩，但梁端與柱面有不可忽略的相對轉角。已有可用的力矩－轉角模型。如何反映其轉動行為最合理？",
    "options": [
      "可轉動就當成完全不傳彎矩的鉸",
      "用適用的轉動彈簧或其他部分拘束模型表達力矩－轉角關係",
      "能傳彎矩就當成相對轉角必為零的剛接",
      "只增加梁斷面積，不改接頭模型即可還原接頭反應"
    ],
    "answer": 1,
    "solution": "理想鉸自由轉動且不傳彎矩；完全剛接則把相對轉角限制為零。題設有可度量的非零彎矩以及不可忽略的相對轉角，兩端點不能直接代表驗證結果。應用有依據的接頭關係表達其轉動行為，另檢查接頭強度和轉角需求。",
    "explanation": "理想鉸自由轉動且不傳彎矩；完全剛接則把相對轉角限制為零。題設有可度量的非零彎矩以及不可忽略的相對轉角，兩端點不能直接代表驗證結果。應用有依據的接頭關係表達其轉動行為，另檢查接頭強度和轉角需求。",
    "optionExplanations": [
      "將實測的傳矩行為排除。",
      "正確：同時反映傳矩及相對轉動兩項證據。",
      "可傳矩並不代表接合轉角為零。",
      "增加梁面積無法直接表示接合的轉動關係。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC：Partially Restrained and Flexible Moment Connections",
        "url": "https://learning.aisc.org/local/catalog/view/product.php?productid=203"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-195",
    "slug": "structure",
    "source": "original",
    "questionNo": 195,
    "year": 0,
    "subject": "建築結構",
    "chapter": "土壤力學與壓密",
    "question": "兩層理想黏土各厚 8 m，壓密係數相同。甲上可排水、下不透水；乙上下均可排水。同一平均壓密度下，時間正比於最大排水路徑的平方。甲需 160 天，乙約需多久？",
    "options": [
      "80 天",
      "160 天",
      "40 天",
      "320 天"
    ],
    "answer": 2,
    "solution": "甲最遠點要排到頂部，路徑 8 m；乙可上下排水，最遠點在中間，最大路徑 4 m。壓密係數及要求的壓密度相同，故時間比例 (4/8)²＝1/4，得 40 天。題目問速度，沒有要求或假定雙面排水會減少最終沉陷。",
    "explanation": "甲最遠點要排到頂部，路徑 8 m；乙可上下排水，最遠點在中間，最大路徑 4 m。壓密係數及要求的壓密度相同，故時間比例 (4/8)²＝1/4，得 40 天。題目問速度，沒有要求或假定雙面排水會減少最終沉陷。",
    "optionExplanations": [
      "少了平方，只將時間減半。",
      "土層厚度相同不表示最大排水路徑相同。",
      "正確：路徑減半，達同壓密度時間變成四分之一。",
      "雙面排水會縮短而非增加最長排水路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA NHI-06-088：Soils and Foundations Vol. I – Consolidation Drainage Paths",
        "url": "https://www.fhwa.dot.gov/engineering/geotech/pubs/nhi06088.pdf#page=446"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-196",
    "slug": "structure",
    "source": "original",
    "questionNo": 196,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土與柱板接合",
    "question": "無梁樓板邊柱在設計荷載組合下同時有柱周剪力及顯著不平衡彎矩。規劃者因已核對合剪力，只想檢查平均剪應力。還應評估哪項沖切影響？",
    "options": [
      "合剪力固定代表柱周各點剪應力亦均勻",
      "邊柱接合完全不需傳遞彎矩",
      "直接把彎矩和合剪力數值相加，不需看幾何",
      "檢查不平衡彎矩傳遞對臨界周邊剪應力分布和峰值的影響"
    ],
    "answer": 3,
    "solution": "平均剪應力僅描述合剪力分攤到周邊有效面積的結果，不表示各位置局部應力。當柱板接合傳遞不平衡彎矩，經偏心剪力傳遞的部分可提高一側應力，且邊柱臨界周邊往往不對稱。須按適用模型檢核較不利的位置和其他傳力分量。",
    "explanation": "平均剪應力僅描述合剪力分攤到周邊有效面積的結果，不表示各位置局部應力。當柱板接合傳遞不平衡彎矩，經偏心剪力傳遞的部分可提高一側應力，且邊柱臨界周邊往往不對稱。須按適用模型檢核較不利的位置和其他傳力分量。",
    "optionExplanations": [
      "剪力合力相同，應力分布仍可能因接頭傳矩而變。",
      "邊柱位置不能取消題設的彎矩。",
      "力與力矩量綱不同，不能直接相加。",
      "正確：點出均值漏看的偏心剪力分布和局部峰值。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI Concrete International：Shear and Moment Transfer at an Edge Column",
        "url": "https://www.concrete.org/publications/internationalconcreteabstractsportal.aspx?id=14628&m=details"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-141",
    "slug": "law",
    "source": "original",
    "questionNo": 141,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與設備管理",
    "question": "某展覽館構造特殊，擬採不同於一般設置標準的消防技術，並有同等以上效能的具體資料。依《消防法》第6條第3項，什麼情形才可不適用標準的指定部分？",
    "options": [
      "檢附具體證明並經中央主管機關核准，依核定範圍不適用",
      "設計團隊收存報告即可不適用全部標準",
      "由設備商簽保固書，以同價設備替代即可",
      "通知建築物管理人即視為核准"
    ],
    "answer": 0,
    "solution": "用途、構造特殊，或引用同等以上效能的技術、工法或設備，可依第6條第3項提出申請。仍須檢具具體證明、取得中央主管機關核准，並限於核定範圍。證明是審查依據，不能代替行政核准。",
    "explanation": "用途、構造特殊，或引用同等以上效能的技術、工法或設備，可依第6條第3項提出申請。仍須檢具具體證明、取得中央主管機關核准，並限於核定範圍。證明是審查依據，不能代替行政核准。",
    "optionExplanations": [
      "正確：提出證明、取得核准與核定範圍均相符。",
      "內部資料不能構成核准，也不能自行擴張至全部標準。",
      "保固與價錢不證明消防效能及申請結果。",
      "管理人不是此項核准機關。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第6條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=6"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-law-142",
    "slug": "law",
    "source": "original",
    "questionNo": 142,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與專業分工",
    "question": "某事務所規劃辦公區所需的標示設備及非系統式緊急照明燈。本題僅問《消防法》第7條第3項的專業例外，開業建築師可否執行題設設備的設計及監造？",
    "options": [
      "僅能設計，不能監造",
      "可以：身分與設備均屬第3項所列例外",
      "可以，且由此可設計及監造所有系統式消防設備",
      "不行：非系統式設備沒有任何資格例外"
    ],
    "answer": 1,
    "solution": "第7條第1項先區分一般消防設備的業務資格；第3項特別允許開業建築師及電機技師執行所列非系統式設備的設計、監造等。題設人員與設備都符合，但限定例外不能推廣到所有系統式設備。",
    "explanation": "第7條第1項先區分一般消防設備的業務資格；第3項特別允許開業建築師及電機技師執行所列非系統式設備的設計、監造等。題設人員與設備都符合，但限定例外不能推廣到所有系統式設備。",
    "optionExplanations": [
      "此項不只列設計，也列監造。",
      "正確：開業建築師及題設設備均符合指定例外。",
      "非系統式的例外不能當作系統式的一般許可。",
      "條文明定指定身分與設備的例外。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第7條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=7"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-law-143",
    "slug": "law",
    "source": "original",
    "questionNo": 143,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與設備檢修",
    "question": "商場的一層餐廳停業，但其他樓層仍營業。餐廳為《消防法》第6條第1項場所，管理權人認為停業就能自行停辦定期設備檢修及申報。依第9條第1項，何者正確？",
    "options": [
      "任何單一場所停業就自動免除",
      "只要餐廳停止供餐，即可免除",
      "整棟已無使用並經所在地主管機關審核同意，才可能適用例外",
      "整棟無使用法律也沒有任何例外"
    ],
    "answer": 2,
    "solution": "歇業或停業的各類場所仍在定期檢修及申報的原則範圍。例外要該建築物整棟已無使用，且經管理權人報請場所所在地主管機關審核同意，效果只到恢復使用前。題設其他樓層仍營運，因此不能靠餐廳本身停業主張例外。",
    "explanation": "歇業或停業的各類場所仍在定期檢修及申報的原則範圍。例外要該建築物整棟已無使用，且經管理權人報請場所所在地主管機關審核同意，效果只到恢復使用前。題設其他樓層仍營運，因此不能靠餐廳本身停業主張例外。",
    "optionExplanations": [
      "單處停業原則上仍須檢修與申報。",
      "停止供餐不會使整棟成為無使用。",
      "正確：同時保留整棟無使用及所在地機關同意的要件。",
      "第1項但書明明另有條件式例外。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第9條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=9"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-law-144",
    "slug": "law",
    "source": "original",
    "questionNo": 144,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與圖說審查",
    "question": "一棟非供公眾使用建物擬變更為供公眾使用。依《消防法》第10條第3項，消防安全設備圖說應如何審查？",
    "options": [
      "由原所有人和管理人共同審查",
      "由消防設備供應商單獨審查",
      "建築主管機關獨自審查即可",
      "主管建築機關會同消防機關審查"
    ],
    "answer": 3,
    "solution": "非供公眾使用變為供公眾使用，或原公眾用途變為另一種公眾用途，都屬第10條第3項的使用變動程序，主管建築機關應會同消防機關審查消防設備圖說。這是圖說審查分工，不能當成工程已驗收或使用執照已核發。",
    "explanation": "非供公眾使用變為供公眾使用，或原公眾用途變為另一種公眾用途，都屬第10條第3項的使用變動程序，主管建築機關應會同消防機關審查消防設備圖說。這是圖說審查分工，不能當成工程已驗收或使用執照已核發。",
    "optionExplanations": [
      "私人的自行審查不能代替法定程序。",
      "設備商不是法定審查機關。",
      "建築主管機關須會同消防機關，不是單辦。",
      "正確：機關及會同程序與第3項一致。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第10條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=10"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-law-145",
    "slug": "law",
    "source": "original",
    "questionNo": 145,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與防焰物品",
    "question": "某大樓依法恰為地面十一層。管理權人更換布窗簾，型錄稱防焰，但窗簾沒有防焰標示。《消防法》第11條第1項有何要求？",
    "options": [
      "十一層已達門檻，須使用附防焰標示的窗簾",
      "須滿十二層才開始適用",
      "型錄寫著防焰，就可取代物品的標示",
      "建物若設撒水設備，依法即免查窗簾標示"
    ],
    "answer": 0,
    "solution": "地面樓層達十一層以上是第11條第1項規定的情形之一，十一層本身即達門檻。窗簾也是明列須使用附防焰標示的物品。型錄說明和物品是否具有法定標示是兩件事，不能相互替代。",
    "explanation": "地面樓層達十一層以上是第11條第1項規定的情形之一，十一層本身即達門檻。窗簾也是明列須使用附防焰標示的物品。型錄說明和物品是否具有法定標示是兩件事，不能相互替代。",
    "optionExplanations": [
      "正確：門檻含十一層，窗簾也是列舉的項目。",
      "把「以上」誤解成嚴格大於。",
      "廣告說明不等於產品附有法定標示。",
      "此項沒有題述的撒水設備豁免。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第11條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=11"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-law-146",
    "slug": "law",
    "source": "original",
    "questionNo": 146,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與設備認可",
    "question": "一批消防器材依法已公告應實施認可。尚未由所定登錄機構認可，也沒有認可標示；廠商想先裝進建物使用。依《消防法》第12條第1項，何者正確？",
    "options": [
      "只禁止銷售，可先裝來用",
      "不得先設置使用；須取得所定機構認可並附加認可標示",
      "雙方約定日後可換貨即可先用",
      "其他同型器材的外觀照片可替代認可"
    ],
    "answer": 1,
    "solution": "第12條第1項針對的是中央主管機關已公告應認可的品項，不是一律適用於所有設備。公告品項須經所定登錄機構認可且附有標示，否則禁止的範圍也包含設置使用，不只陳列和銷售。題設品項已確認屬公告範圍。",
    "explanation": "第12條第1項針對的是中央主管機關已公告應認可的品項，不是一律適用於所有設備。公告品項須經所定登錄機構認可且附有標示，否則禁止的範圍也包含設置使用，不只陳列和銷售。題設品項已確認屬公告範圍。",
    "optionExplanations": [
      "忽略本項也限制設置使用。",
      "正確：同時包含認可與標示，符合本項使用前的要求。",
      "私下的換貨安排不能替代法定要求。",
      "照片不能證明當批器材經認可且附標。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第12條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=12"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-law-147",
    "slug": "law",
    "source": "original",
    "questionNo": 147,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與施工中防火",
    "question": "達一定規模的建築已有平時消防防護計畫，室內裝修施工將影響既有系統式消防設備功能。依《消防法》第13條第3、4項，如何處理施工期間的計畫？",
    "options": [
      "承包商寫入施工日誌即可",
      "已有平時計畫，不必另定",
      "管理權人責由防火管理人另定施工中計畫，報建物所在地主管機關備查並執行",
      "等施工完且設備恢復後再補報"
    ],
    "answer": 2,
    "solution": "第13條針對達一定規模的建築，若裝修等施工影響既有系統式消防安全設備功能，管理權人應責由防火管理人另定施工中消防防護計畫。管理權人仍須報請所在地主管機關備查，施工中也須按計畫履行相應措施，不能單以平時計畫取代。",
    "explanation": "第13條針對達一定規模的建築，若裝修等施工影響既有系統式消防安全設備功能，管理權人應責由防火管理人另定施工中消防防護計畫。管理權人仍須報請所在地主管機關備查，施工中也須按計畫履行相應措施，不能單以平時計畫取代。",
    "optionExplanations": [
      "施工日誌沒有取代另定計畫與備查義務的效果。",
      "平時計畫不免除題設的施工中另定要件。",
      "正確：製作、備查、執行的分工與時點符合題意。",
      "完工後補報無法處理施工期間的防火管理。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第13條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=13"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-law-148",
    "slug": "law",
    "source": "original",
    "questionNo": 148,
    "year": 0,
    "subject": "建築法規",
    "chapter": "消防法與防災中心",
    "question": "高層建築物防災中心新遴用的服勤人員已完成必要訓練並持合格證書。只問《消防法》第13條之1第4項的遴用備查，何者正確？",
    "options": [
      "有證書即不用備查",
      "首次須備查、往後異動不用",
      "由新進人員本人於年度結束時向中央主管機關備查",
      "管理權人於遴用次日起十五日內報建物所在地主管機關備查，異動時亦同"
    ],
    "answer": 3,
    "solution": "訓練合格證明處理的是可否擔任服勤人員，與遴用之後的管理程序不同。依第13條之1第4項，管理權人自遴用次日起十五日內向建築物所在地主管機關備查，異動也須同樣辦理。本題不延伸討論個別期間計算問題。",
    "explanation": "訓練合格證明處理的是可否擔任服勤人員，與遴用之後的管理程序不同。依第13條之1第4項，管理權人自遴用次日起十五日內向建築物所在地主管機關備查，異動也須同樣辦理。本題不延伸討論個別期間計算問題。",
    "optionExplanations": [
      "證書不能取代管理權人的報備程序。",
      "異動也須按同一程序備查。",
      "報備主體、機關、期限皆不符。",
      "正確：正確列出期限起算點、管理權人、受報機關和異動。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依《消防法》條文核對（民國115年12月9日）；原創練習，實案仍須查適用版本及相關子法。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜消防法第13-1條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0120001&flno=13-1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。法規來源為全國法規資料庫。"
  },
  {
    "id": "original-environment-193",
    "slug": "environment",
    "source": "original",
    "questionNo": 193,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築能源與光電",
    "question": "屋頂光電陣列在當下可送入 12.4 kW 直流，按題設轉成交流的效率為 97%。逆變器交流輸出上限為 10.0 kW，忽略其他限值。交流輸出及相對沒有上限時的削減量各為何？",
    "options": [
      "10.0 kW，削減 2.03 kW",
      "12.03 kW，不削減",
      "9.70 kW，削減 2.33 kW",
      "10.0 kW，削減 2.40 kW"
    ],
    "answer": 0,
    "solution": "先把直流換成未受上限限制的交流功率，12.4×0.97＝12.028 kW；上限本身已在交流側，故輸出為 10.0 kW。兩個交流功率相減得削減約 2.03 kW。這是同一瞬間的功率差，不是累加一日的電量。",
    "explanation": "先把直流換成未受上限限制的交流功率，12.4×0.97＝12.028 kW；上限本身已在交流側，故輸出為 10.0 kW。兩個交流功率相減得削減約 2.03 kW。這是同一瞬間的功率差，不是累加一日的電量。",
    "optionExplanations": [
      "正確：依序使用換算效率、輸出上限，再在同側比較。",
      "12.03 kW 忽略交流輸出上限。",
      "把已用交流表示的 10.0 kW 又乘效率。",
      "12.4 kW 是直流，不能直接減交流上限。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NLR System Advisor Model｜PVWatts 交流容量上限",
        "url": "https://samrepo.nlr.gov/help/pvwatts_system_design.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-194",
    "slug": "environment",
    "source": "original",
    "questionNo": 194,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築能源與太陽熱",
    "question": "某太陽熱水系統以集熱板和蓄熱槽下部的溫差控制採熱循環。入夜後量得集熱板 25°C、蓄熱槽下部 38°C。無防凍、保護或強制循環指令。此刻應如何控制？",
    "options": [
      "繼續循環，槽水較熱表示正在採熱",
      "停止採熱循環，待集熱側相對槽底重新達啟動溫差再開啟",
      "增大泵速，使較冷的集熱板更快加熱槽水",
      "只由室內氣溫判斷，不需集熱板與槽底資料"
    ],
    "answer": 1,
    "solution": "採熱要讓集熱器向蓄熱槽供熱。集熱器比槽底冷時，若仍循環可能把已儲存的熱帶回較冷的一端。在題設排除保護例外後，應依雙測點溫差停止採熱；之後也應在達設定溫差時才啟動，而非單憑是否有日光。",
    "explanation": "採熱要讓集熱器向蓄熱槽供熱。集熱器比槽底冷時，若仍循環可能把已儲存的熱帶回較冷的一端。在題設排除保護例外後，應依雙測點溫差停止採熱；之後也應在達設定溫差時才啟動，而非單憑是否有日光。",
    "optionExplanations": [
      "槽內較熱表示有向較冷的集熱器逆向放熱的可能。",
      "正確：符合溫差採熱控制目的。",
      "泵速改變流量，不會把較冷端變成熱源。",
      "室溫不是題設兩個換熱端的溫差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE Building America：Solar Thermal & Photovoltaic Systems",
        "url": "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/41085.pdf#page=33"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-195",
    "slug": "environment",
    "source": "original",
    "questionNo": 195,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築熱環境與查驗",
    "question": "外牆接合處有深色漆面和亮面金屬。以同一發射率設定拍熱像時，金屬顯示溫度隨觀察角度改變。要判斷是否真有表面溫差，何者最直接？",
    "options": [
      "把熱像每個像素當室內空氣溫度",
      "依可見顏色認定反射可忽略，直接判為熱橋",
      "依材質修正發射率及反射影響，並用接觸式測溫或適當高發射率參考面複核",
      "只調整熱像圖色階"
    ],
    "answer": 2,
    "solution": "熱像儀以接收的紅外線輻射推算表面溫度。亮面金屬常有較大反射，轉換視角可能讓背景輻射改變，未必是表面真實溫度變動。修正測量設定並用獨立方法複核，確認溫差後，才進一步推斷是否為熱橋。",
    "explanation": "熱像儀以接收的紅外線輻射推算表面溫度。亮面金屬常有較大反射，轉換視角可能讓背景輻射改變，未必是表面真實溫度變動。修正測量設定並用獨立方法複核，確認溫差後，才進一步推斷是否為熱橋。",
    "optionExplanations": [
      "一般熱像不是逐點量測空氣溫度。",
      "可見顏色不能代表紅外線發射與反射特性。",
      "正確：處理材質及背景反射並交叉核對。",
      "色階只改顯示，沒有排除量測誤差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Teledyne FLIR：How Does Emissivity Affect Thermal Imaging?",
        "url": "https://www.flir.com/en-gb/discover/professional-tools/how-does-emissivity-affect-thermal-imaging/"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-196",
    "slug": "environment",
    "source": "original",
    "questionNo": 196,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "戶外音環境",
    "question": "長直道路車流可近似為均勻的不相干線聲源，距道路中心 20 m 測得 74 dBA。忽略屏障、地面額外吸收與有限長度，採每倍距離約降 3 dB 的幾何擴散。距中心 80 m 約為多少？",
    "options": [
      "62 dBA",
      "65 dBA",
      "71 dBA",
      "68 dBA"
    ],
    "answer": 3,
    "solution": "20 到 40，再到 80 m，距離共加倍兩次；線聲源的簡化幾何擴散每次減約 3 dB，所以由 74 dBA 減 6 dB。也可用 10log₁₀(80/20) 約 6.02 dB 反驗，不能拿點聲源每加倍降約 6 dB 代算。",
    "explanation": "20 到 40，再到 80 m，距離共加倍兩次；線聲源的簡化幾何擴散每次減約 3 dB，所以由 74 dBA 減 6 dB。也可用 10log₁₀(80/20) 約 6.02 dB 反驗，不能拿點聲源每加倍降約 6 dB 代算。",
    "optionExplanations": [
      "用的是點聲源每加倍降約 6 dB。",
      "比題設多算一次倍距。",
      "只降一次，將四倍距離錯當兩倍。",
      "正確：扣 6 dB 後為 68 dBA。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA：Acoustical Considerations – Geometrical Spreading",
        "url": "https://www.fhwa.dot.gov/Environment/noise/noise_barriers/design_construction/design/design03.cfm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-197",
    "slug": "environment",
    "source": "original",
    "questionNo": 197,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調風機與系統曲線",
    "question": "兩台相同風機並聯、同速，支管接共用進出箱，忽略支管額外壓損。單台在原風管系統的工作點為 Q₁，而風管需求壓差隨總流量上升。何者是合理的工作點判讀？",
    "options": [
      "在相同壓差下加總風量形成並聯曲線，再與系統曲線求交，不保證等於 2Q₁",
      "在相同風量下把壓升相加，故流量必不變",
      "無條件以兩倍 Q₁ 作工作點",
      "開第二台一定使壓差變成原來一半"
    ],
    "answer": 0,
    "solution": "並聯共用進出口的風機承受同一壓差，因此在同一壓差加總兩台各自風量。接上風管後，流量變動也會改變風管所需的壓差；由合成風機曲線與系統曲線交點得到工作點，並檢查是否落在穩定操作範圍。",
    "explanation": "並聯共用進出口的風機承受同一壓差，因此在同一壓差加總兩台各自風量。接上風管後，流量變動也會改變風管所需的壓差；由合成風機曲線與系統曲線交點得到工作點，並檢查是否落在穩定操作範圍。",
    "optionExplanations": [
      "正確：同壓差合成，再檢查風管需求，而非直接倍增原交點。",
      "同流量相加壓升主要是理想串聯關係。",
      "流量改變會使風管壓差改變。",
      "不能由並聯台數直接推出固定壓差比。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AMCA 201-23：Fans and Systems – Parallel Fan Operation",
        "url": "https://www.amca.org/assets/resources/public/Standards%20for%20Member%20Download/amca-201-23.pdf#page=97"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-198",
    "slug": "environment",
    "source": "original",
    "questionNo": 198,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築給排水",
    "question": "一套儲水式熱水器設有正常的核准防倒流裝置。出水栓全部關閉時形成閉式容積；已排除外來供水超壓，紀錄顯示只有加熱時壓力逐漸上升。哪項是合理的工程方向？",
    "options": [
      "以阻塞安全洩壓閥維持供水壓力",
      "維持防倒流及原安全保護，請專業方檢核膨脹容積或適用裝置",
      "撤除止回裝置，讓水回到供水幹管",
      "升高熱水設定，因為加熱會使水縮小"
    ],
    "answer": 1,
    "solution": "水升溫時膨脹，但閉式體積既無出水也不能退至上游，因而可能推高壓力。應調查是否需要符合飲用水系統的膨脹容積，並保留防倒流和安全洩壓功能。這是加熱過程的緩升，與快速關閥造成的水錘不同。",
    "explanation": "水升溫時膨脹，但閉式體積既無出水也不能退至上游，因而可能推高壓力。應調查是否需要符合飲用水系統的膨脹容積，並保留防倒流和安全洩壓功能。這是加熱過程的緩升，與快速關閥造成的水錘不同。",
    "optionExplanations": [
      "安全閥不能堵塞，這不是合法有效的控制。",
      "正確：同時處理膨脹成因，並維持原安全措施。",
      "破壞防倒流，不能自行用作常態釋壓。",
      "一般熱水使用範圍的升溫會膨脹，不是收縮。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Watts：Control Thermal Expansion in Hot Water Supply Systems",
        "url": "https://www.watts.com/dfsmedia/0533dbba17714b1ab581ab07a4cbb521/18042-source/638340083920000000/pg-thermexpansion.pdf#page=7"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-199",
    "slug": "environment",
    "source": "original",
    "questionNo": 199,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調系統與噪聲",
    "question": "會議室的封閉風管已排除風口直達聲、漏氣及吊架傳振。量測顯示某管壁局部振動，聲音主要由外表面向吊頂空間輻射。何者較符合這個傳聲路徑？",
    "options": [
      "只檢查另一間房的風口串音",
      "只核對消音器出口風速",
      "優先檢視風管壁透出聲與致振來源，依問題頻帶比較管壁或聲學隔離細部",
      "只歸因於機房窗漏風"
    ],
    "answer": 2,
    "solution": "管內聲壓或其他擾動可使風管壁振動，再向外輻射，稱為風管壁透出聲。這和聲音沿著風路走到出風口，或經吊架把振動傳給結構是不同路徑。先確認頻帶與致振來源，再為該傳聲路徑選擇細部。",
    "explanation": "管內聲壓或其他擾動可使風管壁振動，再向外輻射，稱為風管壁透出聲。這和聲音沿著風路走到出風口，或經吊架把振動傳給結構是不同路徑。先確認頻帶與致振來源，再為該傳聲路徑選擇細部。",
    "optionExplanations": [
      "題設已排除風口路徑，不應改動無關的回風。",
      "消音器自噪是另一成因，不能取代查驗管壁。",
      "正確：對準已量到的管壁振動與輻射聲。",
      "機房窗漏風不符合既有量測的主要路徑。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook：Noise and Vibration Control – Duct Breakout",
        "url": "https://handbook.ashrae.org/Handbooks/A23/SI/a23_ch49/a23_ch49_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-environment-200",
    "slug": "environment",
    "source": "original",
    "questionNo": 200,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築節能與冷卻水塔",
    "question": "同一水冷冰水主機在等冷房負荷與等外氣濕球條件測得：甲的主機 95 kW、冷卻塔風機 22 kW；乙降低冷卻水供水設定，主機 89 kW、塔風機 32 kW。泵浦相同，只比較主機及塔風機，何者較省且差多少？",
    "options": [
      "乙低 6 kW",
      "甲低 10 kW",
      "泵浦相同，所以總用電相同",
      "甲低 4 kW"
    ],
    "answer": 3,
    "solution": "甲為 95＋22＝117 kW；乙為 89＋32＝121 kW。乙節省主機功率 6 kW，卻多花塔風機 10 kW，淨增加 4 kW。相同的泵浦功率不影響差值；單一工作點的結果也不能推論所有天候都應採相同設定。",
    "explanation": "甲為 95＋22＝117 kW；乙為 89＋32＝121 kW。乙節省主機功率 6 kW，卻多花塔風機 10 kW，淨增加 4 kW。相同的泵浦功率不影響差值；單一工作點的結果也不能推論所有天候都應採相同設定。",
    "optionExplanations": [
      "只看主機端，沒有計入塔風機。",
      "10 kW 是塔的差額，不是兩項合計。",
      "泵浦差值為零不代表其他項目差值為零。",
      "正確：比較 117 與 121 kW，甲少 4 kW。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. DOE：Operations and Maintenance Best Practices Guide – Condenser Water Reset",
        "url": "https://www.energy.gov/sites/default/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf#page=180"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-181",
    "slug": "construction",
    "source": "original",
    "questionNo": 181,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土拌合與品質控制",
    "question": "一批混凝土以飽和面乾（SSD）粒料為配比基準，需要有效拌合水 180 kg。配比中的砂為烘乾等值質量 600 kg；砂吸水率為 1.0%、現場總含水率 5.0%，均以烘乾質量為基準。忽略其他水分來源，現場要秤多少濕砂、另加多少水？",
    "options": [
      "濕砂 630 kg，另加水 156 kg",
      "濕砂 606 kg，另加水 156 kg",
      "濕砂 630 kg，另加水 150 kg",
      "濕砂 600 kg，另加水 180 kg"
    ],
    "answer": 0,
    "solution": "現場砂的總水分為 600×5%＝30 kg，所以需秤 630 kg 濕砂。配比以 SSD 為基準，砂內已吸收的 600×1%＝6 kg 不從有效拌合水扣除。超出 SSD 的表面自由水 24 kg 算入拌合水，因此另加 180−24＝156 kg。",
    "explanation": "現場砂的總水分為 600×5%＝30 kg，所以需秤 630 kg 濕砂。配比以 SSD 為基準，砂內已吸收的 600×1%＝6 kg 不從有效拌合水扣除。超出 SSD 的表面自由水 24 kg 算入拌合水，因此另加 180−24＝156 kg。",
    "optionExplanations": [
      "正確：先把乾質量換成濕砂秤重，再扣真正帶入的自由水。",
      "606 kg 是同量砂的 SSD 質量，不是含水率 5% 的現場秤重。",
      "把所有 30 kg 水都扣除，漏了 SSD 基準原已包含的 6 kg。",
      "同時漏算濕砂額外質量與混合水修正。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI｜Correction for Absorbed and Surface Water in Aggregates",
        "url": "https://www.concrete.org/frequentlyaskedquestions.aspx?faqid=757"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-182",
    "slug": "construction",
    "source": "original",
    "questionNo": 182,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工計畫與資源排程",
    "question": "改修工程的甲、乙可從第 0 天開始，分別需 4、3 天，兩者全程獨占同一工班，不能重疊或分段。甲完成才可做丙 5 天；乙完成才可做丁 1 天。丙、丁各用其他工班，可重疊。兩支線都結束才可完工。如何最早完成？",
    "options": [
      "先乙後甲，第 8 天完工",
      "先甲後乙，第 9 天完工",
      "甲乙同時開始，第 9 天完工",
      "先甲後乙，第 13 天完工"
    ],
    "answer": 1,
    "solution": "先甲時，甲在第 4 天結束、乙在第 7 天結束；丙可在第 9 天完成、丁在第 8 天完成，最晚為第 9 天。先乙時，甲要到第 7 天才做完，丙接續至第 12 天。工班不能重疊的情況只有這兩種先後順序，插入閒置時間也無法提前後續作業。",
    "explanation": "先甲時，甲在第 4 天結束、乙在第 7 天結束；丙可在第 9 天完成、丁在第 8 天完成，最晚為第 9 天。先乙時，甲要到第 7 天才做完，丙接續至第 12 天。工班不能重疊的情況只有這兩種先後順序，插入閒置時間也無法提前後續作業。",
    "optionExplanations": [
      "先乙會使丙要到第 12 天完成。",
      "正確：逐一比較兩條支線，且符合資源限制。",
      "甲乙共用同一班組，不能同時執行。",
      "丙丁可用別的工班重疊進行，不需要全部串聯。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. GAO｜Schedule Assessment Guide，Resource Leveling",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf#page=74"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-183",
    "slug": "construction",
    "source": "original",
    "questionNo": 183,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工安全與天候",
    "question": "屋面工班即將開始一項無法迅速中止的長作業。預警已達核准雷雨應變計畫的停工條件，指定避難處與路線均可用。何種決定合理？",
    "options": [
      "等工區下第一滴雨才停",
      "繼續作業，改站在屋面金屬設備旁",
      "不開始長作業，按預案前往指定防雷避難處，確認解除條件後才復工",
      "用附近開敞風雨棚取代指定避難處"
    ],
    "answer": 2,
    "solution": "戶外雷擊威脅可能早於工區降雨；高處作業要考量離開工區及抵達避難空間所需時間。停工門檻既已達到，不應開始難以即時中止的作業。撤至已核准避難處，依應變計畫確認復工條件，不以主觀看起來還沒下雨來代替預警。",
    "explanation": "戶外雷擊威脅可能早於工區降雨；高處作業要考量離開工區及抵達避難空間所需時間。停工門檻既已達到，不應開始難以即時中止的作業。撤至已核准避難處，依應變計畫確認復工條件，不以主觀看起來還沒下雨來代替預警。",
    "optionExplanations": [
      "降雨不是遭遇雷擊的前提，不能等下雨才撤。",
      "屋面金屬設備不是可靠防雷庇護。",
      "正確：把停工、避難與核准復工程序都納入。",
      "開敞棚不是已指定適合防雷的場所。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA / NOAA｜Lightning Safety When Working Outdoors",
        "url": "https://www.osha.gov/sites/default/files/publications/OSHA3863.pdf#page=1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-184",
    "slug": "construction",
    "source": "original",
    "questionNo": 184,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工品質與首件查驗",
    "question": "一面機械固定的外牆板將重複施工四十跨。材料已送審、完成工法交底，但第一跨的接縫與固定配置不符核准詳圖。依首件品管原則，下一步何者適當？",
    "options": [
      "材料已核可，後續實際安裝自然合格",
      "交底已完成，不必處理第一跨的差異",
      "先記下差異，繼續同樣施作",
      "暫停複製同一缺失，按核准文件修正並核對首件，再抽查後續"
    ],
    "answer": 3,
    "solution": "材料核可與交底只是準備階段的證據，首件是對實際工法、固定和完成品質的檢驗。發現不合格，應先處理並複核，再依同一標準持續查驗，避免錯誤在大量重複及封閉之後才被查出，不能只在完工文件紀錄差異。",
    "explanation": "材料核可與交底只是準備階段的證據，首件是對實際工法、固定和完成品質的檢驗。發現不合格，應先處理並複核，再依同一標準持續查驗，避免錯誤在大量重複及封閉之後才被查出，不能只在完工文件紀錄差異。",
    "optionExplanations": [
      "材料符合不代表固定位置與施作品質符合。",
      "交底說明規則，首件差異仍是要處理的事實。",
      "續作會讓同一缺失擴大且變得難以查驗。",
      "正確：先修正與複核首件，再驗證後續是否維持相同標準。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "UFGS 01 45 00｜施工品質管制：初次及後續查驗",
        "url": "https://www.wbdg.org/FFC/DOD/UFGS/01%2045%2000.pdf#page=39"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-185",
    "slug": "construction",
    "source": "original",
    "questionNo": 185,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "拆除與施工安全",
    "question": "使用中的老建物擬局部拆除樓板旁的一面牆，原圖不足以認定其是否承重，並有管線跨過拆除區。未做既有構架及管線調查。哪項開工決策合理？",
    "options": [
      "由有能力的專業人員先判明承載、穩定與管線狀態，確認保護及順序後再開始",
      "牆不厚，可按非承重處理且不查管線",
      "先拆一段看樓板是否移動，再決定要不要調查",
      "切斷電源即可，既有結構與其他管線不用查"
    ],
    "answer": 0,
    "solution": "局部拆除可能改變重力或側向傳力，也可能傷及仍在使用的管線。當資料不足時，應在拆除前確認牆與相鄰構件的功能和未計畫倒塌的風險，再根據調查結果決定必要的管線隔離、保護與施工順序，而不是用拆除作試驗。",
    "explanation": "局部拆除可能改變重力或側向傳力，也可能傷及仍在使用的管線。當資料不足時，應在拆除前確認牆與相鄰構件的功能和未計畫倒塌的風險，再根據調查結果決定必要的管線隔離、保護與施工順序，而不是用拆除作試驗。",
    "optionExplanations": [
      "正確：在動到構件前處理未知承載及管線問題。",
      "厚度不能證明承重角色或管線安全。",
      "在可見變形前就可能有危險，不能先拆再查。",
      "停電只處理一部分公用設施風險。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA｜Demolition Preparatory Operations",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.850"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-186",
    "slug": "construction",
    "source": "original",
    "questionNo": 186,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構製造與防蝕",
    "question": "中空鋼欄杆內有隔片及封板，製作後要整體熱浸鍍鋅。為了表面好看，加工者想在送鍍前焊死圖定的排氣排液孔。何者適當？",
    "options": [
      "封死孔可確保熔鋅接觸每一面",
      "送鍍前按製造細部與廠方要求核對各隔間的排氣及排液路徑，不自行封孔",
      "外表磨光即可忽略內腔是否封閉",
      "封閉構件先入槽，完成鍍鋅後再補開孔"
    ],
    "answer": 1,
    "solution": "熱浸製程中空構件須讓空氣排出，也須讓前處理液與熔鋅依預定路徑進出。隔片可能讓原本看似相通的管件形成封閉腔室，密閉既影響內面鍍層，又可能造成製程安全問題。孔位變更須由專業方及鍍鋅廠確認，而非為外觀任意封孔。",
    "explanation": "熱浸製程中空構件須讓空氣排出，也須讓前處理液與熔鋅依預定路徑進出。隔片可能讓原本看似相通的管件形成封閉腔室，密閉既影響內面鍍層，又可能造成製程安全問題。孔位變更須由專業方及鍍鋅廠確認，而非為外觀任意封孔。",
    "optionExplanations": [
      "封閉會使液體無法接觸應鍍的內面。",
      "正確：事前檢核符合製程安全及覆蓋需求。",
      "磨光外表不能移除內腔困留的空氣與液體。",
      "浸鍍時就有風險，事後開孔不能補救。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "American Galvanizers Association｜Venting & Drainage",
        "url": "https://galvanizeit.org/design-and-fabrication/design-considerations/venting-and-drainage"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-187",
    "slug": "construction",
    "source": "original",
    "questionNo": 187,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工安全與熱負荷",
    "question": "新進工人尚未適應高溫，需在曝曬屋頂穿著防護裝備搬運材料。核准熱危害計畫要求按現場環境、工作負荷與熱適應管理。何種安排合理？",
    "options": [
      "只記錄附近測站的乾球溫度",
      "第一天按資深員工的全量工作",
      "按現場熱負荷調整工時與強度，給新進者漸進適應、遮蔭休息及飲水",
      "發水後不改工作安排，也不用留意是否已適應"
    ],
    "answer": 2,
    "solution": "現場的熱負荷包括氣溫、日照熱輻射、作業強度和防護裝備，不能只憑遠處測站的氣溫。新進人員需依計畫逐步調整曝曬與負荷，安排遮蔭、休息、補水與觀察。此處問工地管理，不是個別勞工的診斷。",
    "explanation": "現場的熱負荷包括氣溫、日照熱輻射、作業強度和防護裝備，不能只憑遠處測站的氣溫。新進人員需依計畫逐步調整曝曬與負荷，安排遮蔭、休息、補水與觀察。此處問工地管理，不是個別勞工的診斷。",
    "optionExplanations": [
      "單一遠端氣溫不能代表屋頂人員的實際熱負荷。",
      "首日滿量不符合漸進適應。",
      "正確：同時降低熱暴露，保留工作負荷與人員適應的管理。",
      "飲水有幫助，但不能取代休息、曝曬控制與觀察。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "U.S. OSHA｜Heat Exposure：Protecting New Workers",
        "url": "https://www.osha.gov/heat-exposure/protecting-new-workers"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-188",
    "slug": "construction",
    "source": "original",
    "questionNo": 188,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "管線施工與埋設",
    "question": "柔性埋設 PE 管做初期回填。圖說要求管身兩側分層對稱回填且填實管下腋角，但工班單側已堆到管頂，另一側下方留空。何者適當？",
    "options": [
      "上層夯實合格就不必管腋角",
      "從管頂重夯，讓管線自行移入空隙",
      "柔性管只靠本身環剛度，不須回填土支撐",
      "依核准細部修正腋角填料及對稱回填，再確認管位及其他施工條件"
    ],
    "answer": 3,
    "solution": "柔性管承重時會與周圍回填土共同工作，管身下側及兩旁的支承均重要。留空或單邊回填過高會使支承不均，也可能在夯實時推動管位。上層壓實的合格紀錄並不能證明管周已施作妥當，應先修正隱蔽部位再覆土。",
    "explanation": "柔性管承重時會與周圍回填土共同工作，管身下側及兩旁的支承均重要。留空或單邊回填過高會使支承不均，也可能在夯實時推動管位。上層壓實的合格紀錄並不能證明管周已施作妥當，應先修正隱蔽部位再覆土。",
    "optionExplanations": [
      "表層密度無法證明看不見的腋角已填實。",
      "重夯可能導致管線移動或管形變化，不是修正支承的方法。",
      "柔性管的系統行為仰賴適當側填，不能任意取消。",
      "正確：先恢復管周支承與對稱作法，再查驗管位。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Plastics Pipe Institute｜Underground Installation of PE Piping",
        "url": "https://conduitcalc.plasticpipe.org/pdf/chapter07.pdf#page=15"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-197",
    "slug": "structure",
    "source": "original",
    "questionNo": 197,
    "year": 0,
    "subject": "建築結構",
    "chapter": "超靜定結構與力矩分配",
    "question": "剛節點 J 連兩根線彈性等斷面梁 JA、JB。A、B 遠端固定，節點無平移，也沒有支承沉陷。鎖住 J 時，J 的端矩代數合計為＋40 kN·m，且沒有外加節點力矩。兩梁在 J 的轉動勁度比為 20:30。釋放 J 時，JA 在 J 端的修正與向 A 端的傳遞量各為何？",
    "options": [
      "−16、−8 kN·m",
      "＋16、＋8 kN·m",
      "−24、−12 kN·m",
      "−16、0 kN·m"
    ],
    "answer": 0,
    "solution": "原有不平衡矩是＋40 kN·m，因此要分配 −40 kN·m。JA 按近端轉動勁度取得 20/(20＋30)＝0.4，近端修正為 −16 kN·m。等斷面桿且遠端 A 固定，傳遞係數為＋1/2，故 A 端再加 −8 kN·m。這兩個值是修正量，並未加上原端矩。",
    "explanation": "原有不平衡矩是＋40 kN·m，因此要分配 −40 kN·m。JA 按近端轉動勁度取得 20/(20＋30)＝0.4，近端修正為 −16 kN·m。等斷面桿且遠端 A 固定，傳遞係數為＋1/2，故 A 端再加 −8 kN·m。這兩個值是修正量，並未加上原端矩。",
    "optionExplanations": [
      "正確：近端反向平衡原不平衡量，並以 1/2 傳向固定遠端。",
      "正向修正會加重原有的正不平衡矩。",
      "−24 是另一根梁 JB 的近端修正。",
      "遠端 A 固定，不是端矩無法傳遞的理想鉸支承。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Felix Udoeyo，《Structural Analysis》｜力矩分配及固定遠端傳遞",
        "url": "https://temple.manifoldapp.org/read/structural-analysis/section/978a8c3e-7795-4a58-b1b1-eab500f34ed5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-198",
    "slug": "structure",
    "source": "original",
    "questionNo": 198,
    "year": 0,
    "subject": "建築結構",
    "chapter": "擋土結構與側壓",
    "question": "一座高 4 m 的擋土牆後回填可動員主動土壓，取 Ka＝0.30。表面加上大範圍均布上載 25 kPa。只算這項增量，按題設模型，附加側壓全高均為 Ka×25。每公尺牆長對牆底增加的傾覆矩為何？",
    "options": [
      "30 kN·m",
      "60 kN·m",
      "40 kN·m",
      "120 kN·m"
    ],
    "answer": 1,
    "solution": "均布上載造成 7.5 kPa 的矩形附加側壓，不是因土自重形成的三角形壓力。每公尺牆長合力為 7.5×4＝30 kN，作用於矩形形心，距牆底 2 m，故對牆底增加 60 kN·m。再依設計規定處理其他各項荷載的組合。",
    "explanation": "均布上載造成 7.5 kPa 的矩形附加側壓，不是因土自重形成的三角形壓力。每公尺牆長合力為 7.5×4＝30 kN，作用於矩形形心，距牆底 2 m，故對牆底增加 60 kN·m。再依設計規定處理其他各項荷載的組合。",
    "optionExplanations": [
      "30 是合力的 kN 數，不是已乘力臂的彎矩。",
      "正確：矩形側壓與半高力臂都計入。",
      "使用了三角形自重土壓的 H/3 力臂。",
      "把合力作用在全高，而非矩形的半高。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Rockery Design and Construction：Uniform Surcharge",
        "url": "https://www.fhwa.dot.gov/clas/ctip/rockery_design_construction_guidelines/ch_4_recommended.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-199",
    "slug": "structure",
    "source": "original",
    "questionNo": 199,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構屋面與穩定",
    "question": "低坡輕鋼屋面先積少量雨水，使梁跨中下撓，形成比未變形時深的局部水盆。排水口位置固定，且短時間仍有水流入。哪項描述最符合要檢核的積水失穩效應？",
    "options": [
      "下撓後積水必變少",
      "用未變形的水深作固定荷重就一定足夠",
      "下撓可增加蓄水深度及水重，造成正回饋，須檢視變形後水深及結構勁度",
      "鋼材未降伏時必然沒有積水回饋"
    ],
    "answer": 2,
    "solution": "水深可受屋面變形形狀影響；若下撓使局部能積更多水，新增水重又可能使構件進一步下撓。此耦合關係不能一律用與位移無關的固定面載重代表。須另外核驗排水條件、變形後水荷重及勁度，強度合格不等同於穩定性已證明。",
    "explanation": "水深可受屋面變形形狀影響；若下撓使局部能積更多水，新增水重又可能使構件進一步下撓。此耦合關係不能一律用與位移無關的固定面載重代表。須另外核驗排水條件、變形後水荷重及勁度，強度合格不等同於穩定性已證明。",
    "optionExplanations": [
      "是否積水須看變形後的幾何與排水，並非必然減少。",
      "忽略水深和結構變形互相影響。",
      "正確：辨認水重與下撓互相增大的機制。",
      "回饋屬系統變形及荷重問題，不必等到鋼材降伏才出現。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "AISC｜屋面積水與勁度互制研究",
        "url": "https://www.aisc.org/media/lnyhtvy4/grondin_2007.pdf#page=45"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-200",
    "slug": "structure",
    "source": "original",
    "questionNo": 200,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼梁開孔與局部受力",
    "question": "辦公室鋼梁利用經設計的腹板開孔穿管。較長的孔洞處整體正彎矩有餘裕，但仍有顯著剪力，且上下弦段沿孔長不能視為無變形。哪個局部效應仍須辨認？",
    "options": [
      "只算整梁扭轉，不需查孔口力路",
      "整體彎矩低便一定沒有局部彎矩",
      "孔緣磨光可以代替受力驗算",
      "剪力繞孔引起上下弦段局部維倫迪爾彎曲，須核對與其他內力的合併作用"
    ],
    "answer": 3,
    "solution": "腹板有大孔時，該處不能再靠完整腹板直接傳剪；剪力須改走剩餘截面，可將上下弦段與孔端想成無斜撐的小構架。這會引起局部維倫迪爾彎曲，還需與截面其他內力組合。整梁彎矩裕度不代表孔區局部受力安全。",
    "explanation": "腹板有大孔時，該處不能再靠完整腹板直接傳剪；剪力須改走剩餘截面，可將上下弦段與孔端想成無斜撐的小構架。這會引起局部維倫迪爾彎曲，還需與截面其他內力組合。整梁彎矩裕度不代表孔區局部受力安全。",
    "optionExplanations": [
      "扭轉不是題目所問傳剪繞孔的局部機制。",
      "整體低彎矩不能排除由剪力引起的孔周局部作用。",
      "孔緣加工不能代替剩餘斷面的強度及穩定檢核。",
      "正確：同時辨認剪力力路及上下弦局部內力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Chung 等｜鋼梁腹板開孔與維倫迪爾機制",
        "url": "https://www.sciencedirect.com/science/article/pii/S0143974X00000353"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-201",
    "slug": "structure",
    "source": "original",
    "questionNo": 201,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構動力與穩態反應",
    "question": "某線性黏滯阻尼單自由度樓板等效系統的阻尼比為 0.05。機械的簡諧力頻率恰等於無阻尼自振頻率。題給同幅力之穩態位移對靜位移的放大率在頻率比為 1 時等於 1/(2ζ)。放大率為何？",
    "options": [
      "10",
      "20",
      "1",
      "0.10"
    ],
    "answer": 0,
    "solution": "當頻率比等於一，位移放大公式中與剛度、慣性差值相關的項抵銷，分母只剩兩倍阻尼比。2ζ＝2×0.05＝0.10，因此穩態位移放大率為 10。題目比較同一力幅下的兩種位移，不要求最大峰頻，也不是在問暫態峰值。",
    "explanation": "當頻率比等於一，位移放大公式中與剛度、慣性差值相關的項抵銷，分母只剩兩倍阻尼比。2ζ＝2×0.05＝0.10，因此穩態位移放大率為 10。題目比較同一力幅下的兩種位移，不要求最大峰頻，也不是在問暫態峰值。",
    "optionExplanations": [
      "正確：以兩倍阻尼比為分母，正確得到 10。",
      "只倒除阻尼比，漏掉係數 2。",
      "1 表示沒有位移放大，與題設近共振小阻尼不符。",
      "0.10 是分母，不是放大率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OpenCourseWare｜簡諧激振的放大因數",
        "url": "https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-fall-2007/2cdba03827d012dc69402e8bb8828815_system_behavior.pdf#page=9"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-202",
    "slug": "structure",
    "source": "original",
    "questionNo": 202,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼構疲勞與累計損傷",
    "question": "某鋼構附件的同一疲勞細節採簡化 Miner 線性累積法。第一應力幅區有 250,000 次，該區參考循環數為 1,000,000；第二區有 300,000 次、參考數為 500,000。各區使用量為實際次數除以該區參考次數。求總指標 D。",
    "options": [
      "0.55",
      "0.85",
      "1.20",
      "85.0"
    ],
    "answer": 1,
    "solution": "第一區的無量綱使用量為 250,000/1,000,000＝0.25；第二區為 300,000/500,000＝0.60。簡化 Miner 法把兩區各自使用量相加，D＝0.85。不同應力幅對應不同參考壽命，不可先相加次數再用單一分母；這個估算也不能單獨保證現場剩餘壽命。",
    "explanation": "第一區的無量綱使用量為 250,000/1,000,000＝0.25；第二區為 300,000/500,000＝0.60。簡化 Miner 法把兩區各自使用量相加，D＝0.85。不同應力幅對應不同參考壽命，不可先相加次數再用單一分母；這個估算也不能單獨保證現場剩餘壽命。",
    "optionExplanations": [
      "把兩區都除以 100 萬次，漏了第二區的參考值。",
      "正確：按各區分別正規化再相加。",
      "不等於 0.25 加 0.60。",
      "85% 等同無量綱的 0.85，不是 85.0。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FHWA｜Bridge Fatigue：Miner’s Linear Damage Rule",
        "url": "https://ops-dr.fhwa.dot.gov/freight/sw/map21tswstudy/technical_rpts/bscanalysis/05bridge_fatigue.htm"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-203",
    "slug": "structure",
    "source": "original",
    "questionNo": 203,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構力學與活載配置",
    "question": "某三跨連續梁的線彈性結果顯示，同強度均布活載分別只載第一、二、三跨時，目標斷面的彎矩增量依序為＋32、−18、＋6 kN·m。三跨活載可獨立選擇，固定載重不變。哪種配置使該斷面正彎矩增量最大？",
    "options": [
      "三跨皆載，＋20 kN·m",
      "只載第一跨，＋32 kN·m",
      "載第一及第三跨，＋38 kN·m",
      "只載第二及第三跨，−12 kN·m"
    ],
    "answer": 2,
    "solution": "採線性疊加時，目標斷面要最大正效應，就保留產生正增量的第一與第三跨，排除產生負增量的第二跨，合計＋38 kN·m。全跨滿載反而有 −18 kN·m 抵銷，只剩＋20。固定載重在所有配置中相同，不改變這種比較。",
    "explanation": "採線性疊加時，目標斷面要最大正效應，就保留產生正增量的第一與第三跨，排除產生負增量的第二跨，合計＋38 kN·m。全跨滿載反而有 −18 kN·m 抵銷，只剩＋20。固定載重在所有配置中相同，不改變這種比較。",
    "optionExplanations": [
      "全載包含第二跨負效應，總載量大不等於目標正矩最大。",
      "漏了第三跨可提供的額外＋6。",
      "正確：同時納入兩項正效應，並排除負項。",
      "此次配置的淨效應甚至為負。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Felix Udoeyo，《Structural Analysis》｜超靜定構架影響線",
        "url": "https://eng.libretexts.org/Bookshelves/Civil_Engineering/Structural_Analysis_%28Udoeyo%29/01%3A_Chapters/1.13%3A_Influence_Lines_for_Statically_Indeterminate_Structures"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-204",
    "slug": "structure",
    "source": "original",
    "questionNo": 204,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料力學與非對稱彎曲",
    "question": "均質鋼梁有不對稱截面。以通過形心的水平、垂直軸表示，兩軸的面積慣性積不為零。在沒有軸向力時，施加只沿原水平軸的純彎矩。就線彈性平截面理論，下列何者正確？",
    "options": [
      "一個外加彎矩分量足以保證原水平軸是中性軸",
      "所有形心軸都是主軸，無須看慣性積",
      "純彎曲中性軸必過剪力中心卻不過形心",
      "先找主軸並分解彎矩，再疊加應力；原水平形心軸不必然為中性軸"
    ],
    "answer": 3,
    "solution": "軸通過形心，只保證以形心為基準的一階矩關係，不保證這組形心軸上的慣性積為零。當施力軸不是主軸，彎矩在主軸上可能有兩個分量，應分開求線彈性應力並疊加，得到可能傾斜於原水平軸的中性軸。",
    "explanation": "軸通過形心，只保證以形心為基準的一階矩關係，不保證這組形心軸上的慣性積為零。當施力軸不是主軸，彎矩在主軸上可能有兩個分量，應分開求線彈性應力並疊加，得到可能傾斜於原水平軸的中性軸。",
    "optionExplanations": [
      "外加彎矩只有一個原座標分量，不代表耦合項為零。",
      "主軸需是慣性積為零的特定形心軸。",
      "剪力中心用於剪力引起扭轉；無軸力的均質截面純彎中性軸仍經形心。",
      "正確：主軸分解與應力疊加適用題設非對稱截面。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "University of Washington｜Bending of Beams with Unsymmetrical Sections",
        "url": "https://courses.washington.edu/me354a/Unsym.pdf#page=3"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-law-149",
    "slug": "law",
    "source": "original",
    "questionNo": 149,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "住戶反覆把社區的共用晾曬平台當作長期堆置家具的地方，題設已確定違反平台設置目的與通常使用方法，且無另行約定。依《公寓大廈管理條例》第9條第2、4項，管理委員會應怎麼處理？",
    "options": [
      "應予制止，並得依性質請求各該主管機關或訴請法院作必要處置；有損害時也得請求賠償",
      "有應有部分即可任意使用，管理方不得制止",
      "只能由住戶自行協商，管理方無處理角色",
      "管理方可直接沒收家具並自行裁罰"
    ],
    "answer": 0,
    "solution": "第9條第2項要求共用部分依設置目的及通常方法使用，合法約定另依約定。違反時，第4項要求管理負責人或管委會制止，也允許視性質求主管機關或法院作必要處置；有損害另可求償。本條沒有授權管委會自行沒收或作行政裁罰。",
    "explanation": "第9條第2項要求共用部分依設置目的及通常方法使用，合法約定另依約定。違反時，第4項要求管理負責人或管委會制止，也允許視性質求主管機關或法院作必要處置；有損害另可求償。本條沒有授權管委會自行沒收或作行政裁罰。",
    "optionExplanations": [
      "正確：制止是義務，請求處置或有損求償是可採途徑。",
      "有共用權不代表可違反通常使用方法。",
      "第4項明列管理方的處理角色。",
      "沒收及行政裁罰並非本項授權的處置。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第9條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=9"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-law-150",
    "slug": "law",
    "source": "original",
    "questionNo": 150,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "一處公寓大廈嚴重毀損，題設已確認屬第13條第2款有危害公共安全之虞，且已由區分所有權人會議依法決議重建。一名所有權人不同意又不出讓。只依第14條第1項，管委會可如何處理？",
    "options": [
      "自行把房地過戶給管委會",
      "訴請法院命其出讓區分所有權及基地所有權應有部分",
      "向地政機關備查即可將持分變成公有",
      "只能請求出讓房屋，不能包括基地持分"
    ],
    "answer": 1,
    "solution": "第14條第1項適用第13條第2或第3款的特定重建情形，且已有合法決議，並有反對不出讓或同意後不履行的情形。管理負責人或管委會可起訴，請求法院命其出讓區分所有權及基地應有部分，不能自行辦移轉。",
    "explanation": "第14條第1項適用第13條第2或第3款的特定重建情形，且已有合法決議，並有反對不出讓或同意後不履行的情形。管理負責人或管委會可起訴，請求法院命其出讓區分所有權及基地應有部分，不能自行辦移轉。",
    "optionExplanations": [
      "沒有權限自行過戶。",
      "正確：符合題設原因、程序及出讓標的。",
      "地政備查不能強制私人財產變成公有。",
      "基地所有權應有部分也在條文之列。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第14條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=14"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-law-151",
    "slug": "law",
    "source": "original",
    "questionNo": 151,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "住戶擅自將專有部分改為與使用執照不符的用途。管理委員會已制止，住戶仍不遵從。依第15條第2項，管理委員會的後續作法是什麼？",
    "options": [
      "管委會同意即可取代使用執照或規約",
      "只需在大廳重貼公告",
      "報請直轄市、縣市主管機關處理，並要求回復原狀",
      "管委會自行換鎖使住戶離開"
    ],
    "answer": 2,
    "solution": "第15條第1項將使用執照用途及規約作為專有、約定專用部分的使用依據；第2項要求管理方先制止。題設已制止而住戶不遵從，接著應報請直轄市、縣市主管機關處理並要求回復原狀，而非用內部同意使變更合法。",
    "explanation": "第15條第1項將使用執照用途及規約作為專有、約定專用部分的使用依據；第2項要求管理方先制止。題設已制止而住戶不遵從，接著應報請直轄市、縣市主管機關處理並要求回復原狀，而非用內部同意使變更合法。",
    "optionExplanations": [
      "內部同意不替代法定用途或變更程序。",
      "制止未果有法定後續程序。",
      "正確：報請對象和回復原狀要求都正確。",
      "本條不授權管委會自行換鎖。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第15條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=15"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-law-152",
    "slug": "law",
    "source": "original",
    "questionNo": 152,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "某社區一樓住戶依法經營餐飲，屬第17條第1項應投保公共意外責任保險的情形。管委會催告後七日內仍未辦理。第17條第2項規定如何處理？",
    "options": [
      "由全體住戶提高房貸保險額度代替",
      "管委會只能再勸說，不能代辦",
      "管委會可代辦，但保費由全體住戶平均負擔",
      "管理負責人或管委會應代為投保，保費及依法應負擔的相關費用由該戶負擔"
    ],
    "answer": 3,
    "solution": "第17條第2項規定，有投保義務的住戶經催告七日仍不辦理時，管理負責人或管委會應代為投保；保險費、差額補償費與其他費用由該住戶負擔。本題不計算保額，重點是依限投保、逾期代辦和費用歸屬。",
    "explanation": "第17條第2項規定，有投保義務的住戶經催告七日仍不辦理時，管理負責人或管委會應代為投保；保險費、差額補償費與其他費用由該住戶負擔。本題不計算保額，重點是依限投保、逾期代辦和費用歸屬。",
    "optionExplanations": [
      "房貸保險不是所需的公共意外責任保險。",
      "逾期不辦時是應代為投保。",
      "不是全社區分攤。",
      "正確：同時符合代保義務及該戶費用負擔。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第17條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=17"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-law-153",
    "slug": "law",
    "source": "original",
    "questionNo": 153,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "某社區承租住戶有題設已確認屬第22條第1項第3款的重大違反規約行為。管委會促請改善後已逾三個月仍未改善，並取得合法的區分所有權人會議決議。只問強制遷離途徑，何者正確？",
    "options": [
      "管委會得依會議決議訴請法院強制住戶遷離",
      "決議後管委會可自行斷水、換鎖",
      "承租人不是本條所稱住戶",
      "主管機關備查等同法院遷離判決"
    ],
    "answer": 0,
    "solution": "第22條第1項的路徑是具備特定事由、促請改善三個月仍不改善，再經區分所有權人會議決議後向法院起訴。題設已明示要件，管理方可請法院命遷離，但決議本身不是判決。第2項另處理區分所有權人出讓，不要與租戶遷離混同。",
    "explanation": "第22條第1項的路徑是具備特定事由、促請改善三個月仍不改善，再經區分所有權人會議決議後向法院起訴。題設已明示要件，管理方可請法院命遷離，但決議本身不是判決。第2項另處理區分所有權人出讓，不要與租戶遷離混同。",
    "optionExplanations": [
      "正確：按題設條件走條文要求的法院程序。",
      "會議決議不授權自行強制遷離。",
      "第1項對象為住戶，不一概排除承租人。",
      "行政備查不能取代法院裁判。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第22條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=22"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-law-154",
    "slug": "law",
    "source": "original",
    "questionNo": 154,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "區分所有權人會議已合法決議某共用設備只能依方案甲改良，規約也未授權另改。後來管委會全體出席且一致決議改採牴觸甲的方案乙。僅從第37條判斷，何者正確？",
    "options": [
      "管委會全票即可推翻大會決議",
      "管委會決議內容不得違反條例、規約或大會決議，全票仍不能排除牴觸",
      "管委會決議較晚，依法當然優先",
      "屬管委會職務就不受大會決議限制"
    ],
    "answer": 1,
    "solution": "第37條約束管委會決議的內容，不只在意表決是否達門檻。題設乙方案明確牴觸合法的大會決議，管委會全體出席及贊成也不能消除牴觸。若確有改案必要，應回到適當的決策程序，而非用另一個決議直接取代。",
    "explanation": "第37條約束管委會決議的內容，不只在意表決是否達門檻。題設乙方案明確牴觸合法的大會決議，管委會全體出席及贊成也不能消除牴觸。若確有改案必要，應回到適當的決策程序，而非用另一個決議直接取代。",
    "optionExplanations": [
      "全票不能排除法定限制。",
      "正確：區分表決程序與內容限制。",
      "時間先後不是第37條的取代要件。",
      "有執行職務不等於能改寫大會決議。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第37條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=37"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-law-155",
    "slug": "law",
    "source": "original",
    "questionNo": 155,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "社區聘有合格的公寓大廈管理維護公司。公司主張只要自己有證，就可用無認可證者全面替代依法派任的管理服務人員。依第43條第1、2款，何者正確？",
    "options": [
      "公司資格由每個員工共享",
      "住戶同意即可免除個人派任條件",
      "公司須依規定聘僱一定人數的具認可證繼續性從業人員，指派該等人員並負監督考核之責",
      "只須聘用具證人員，不必派員辦管理維護"
    ],
    "answer": 2,
    "solution": "第43條把公司資格與執行人員條件分開。第1款要求依規定類別聘僱具認可證的管理服務人員並監督考核，第2款要求指派前款人員辦理管理維護。公司合格不能免除人員的聘僱、派任和監督條件。",
    "explanation": "第43條把公司資格與執行人員條件分開。第1款要求依規定類別聘僱具認可證的管理服務人員並監督考核，第2款要求指派前款人員辦理管理維護。公司合格不能免除人員的聘僱、派任和監督條件。",
    "optionExplanations": [
      "公司資格不會變成個人的認可證。",
      "住戶同意不是本條的豁免。",
      "正確：同時包括資格、聘僱、派任及監督。",
      "忽略第2款指派義務。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第43條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=43"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-law-156",
    "slug": "law",
    "source": "original",
    "questionNo": 156,
    "year": 0,
    "subject": "營建法規與實務",
    "chapter": "公寓大廈管理條例",
    "question": "兩方住戶就公寓大廈管理事項起爭議，想知道地方政府能否設專責調處委員會。依《公寓大廈管理條例》第59條之1，何者正確？",
    "options": [
      "僅法院可組設",
      "雙方自行成立即可，且不能有專業人員",
      "各縣市一律強制設置，而且只能由管委會主委組成",
      "直轄市、縣市政府得依條文聘任專業者及指定相關主管人員組設"
    ],
    "answer": 3,
    "solution": "第59條之1是地方政府組設公寓大廈爭議事件調處委員會的依據，條文採得設置，不是每地一律強制。成員可包括資深專家、學者、建築師、律師與指定的管理主管人員，具體組織由內政部另定；它也不是兩造自行組成的法院。",
    "explanation": "第59條之1是地方政府組設公寓大廈爭議事件調處委員會的依據，條文採得設置，不是每地一律強制。成員可包括資深專家、學者、建築師、律師與指定的管理主管人員，具體組織由內政部另定；它也不是兩造自行組成的法院。",
    "optionExplanations": [
      "條文指定地方政府得組設。",
      "當事人自行組成並非本條程序。",
      "不是應設，也不只限社區主委。",
      "正確：機關、選擇性設立及專業組成皆正確。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依民國115年12月9日核對之公寓大廈管理條例，限題設情境。",
    "explanationSources": [
      {
        "title": "全國法規資料庫｜公寓大廈管理條例第59-1條",
        "url": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070118&flno=59-1"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。請以所附官方條文及其適用版本為準。"
  },
  {
    "id": "original-environment-201",
    "slug": "environment",
    "source": "original",
    "questionNo": 201,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築音環境",
    "question": "兩款警示揚聲器的總聲功率相同。在可視為自由場的同一距離及評估方向，甲指向因子Q＝1，乙為4，兩者近似點聲源。只問該點直達聲，題設聲壓平方與Q成正比。乙較甲的音壓級改變多少？",
    "options": [
      "約增加6 dB",
      "約增加12 dB",
      "不變",
      "約降低6 dB"
    ],
    "answer": 0,
    "solution": "兩款的聲功率和距離相同，差異只來自該方向的Q。聲壓平方比為4，所以音壓級差為10log₁₀(4)≈6.02 dB。也可先求聲壓幅值比√4＝2，再用20log₁₀(2)得到同樣結果；乙的總聲功率並未因此增加。",
    "explanation": "兩款的聲功率和距離相同，差異只來自該方向的Q。聲壓平方比為4，所以音壓級差為10log₁₀(4)≈6.02 dB。也可先求聲壓幅值比√4＝2，再用20log₁₀(2)得到同樣結果；乙的總聲功率並未因此增加。",
    "optionExplanations": [
      "正確：把指向因子比當聲壓平方比，換算正確。",
      "把4誤當聲壓幅值比才會得到約12 dB。",
      "總聲功率相同但分布可不同。",
      "乙在該方向音級較大，不是負差。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "ASHRAE Handbook｜聲源的指向因子與聲壓",
        "url": "https://handbook.ashrae.org/handbooks/F17/SI/F17_Ch08/f17_ch08_si.aspx"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-environment-202",
    "slug": "environment",
    "source": "original",
    "questionNo": 202,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與泵浦系統",
    "question": "給水泵把水送至另一開口水槽，兩水面高差固定15 m。原流量下，沿程與局部摩擦合為8 m水頭。現將流量減半，管網摩擦損失與流量的平方成正比。新流量下系統需要的總揚程是多少？",
    "options": [
      "5.75 m",
      "17 m",
      "19 m",
      "23 m"
    ],
    "answer": 1,
    "solution": "固定水位高差形成靜揚程15 m，不因流量減少而縮小。會隨流量變的是8 m摩擦損失，流量減半後為8×(1/2)²＝2 m，新總揚程為17 m。這是系統需求，實際工作點仍須與泵在該轉速的性能曲線對照。",
    "explanation": "固定水位高差形成靜揚程15 m，不因流量減少而縮小。會隨流量變的是8 m摩擦損失，流量減半後為8×(1/2)²＝2 m，新總揚程為17 m。這是系統需求，實際工作點仍須與泵在該轉速的性能曲線對照。",
    "optionExplanations": [
      "不應把含靜揚程的23 m全部乘1/4。",
      "正確：15 m靜揚程加2 m新摩擦水頭。",
      "把流量減半誤當摩擦水頭只減半。",
      "23 m是原流量的系統總水頭。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "美國能源部｜泵浦系統靜水頭與動水頭",
        "url": "https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf#page=110"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-environment-203",
    "slug": "environment",
    "source": "original",
    "questionNo": 203,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "給排水與節水估算",
    "question": "校園洗手槽更新起泡器前的流量是5.0 L/min，更新後為3.5 L/min。每日使用240次、每次出水20秒，使用次數與時間不變。每學期125個使用日，不計其他用水，估計一學期省下多少水？",
    "options": [
      "1.50 m³",
      "60.0 m³",
      "15.0 m³",
      "35.0 m³"
    ],
    "answer": 2,
    "solution": "流量差為1.5 L/min。每次20秒是1/3分鐘，每次少0.50 L；每天240次省120 L，125天共15,000 L即15.0 m³。這種估算依賴兩種情境的出水時間與頻率相同，若使用者是用水裝滿固定容器，就不能照此計。",
    "explanation": "流量差為1.5 L/min。每次20秒是1/3分鐘，每次少0.50 L；每天240次省120 L，125天共15,000 L即15.0 m³。這種估算依賴兩種情境的出水時間與頻率相同，若使用者是用水裝滿固定容器，就不能照此計。",
    "optionExplanations": [
      "15,000 L等於15 m³，而非1.50 m³。",
      "沒有按20秒換算出正確的單次差量。",
      "正確：單次水量按每日及學期放大，單位一致。",
      "35 m³是改裝後的用量，不是節水量。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "美國環保署 WaterSense｜洗手槽節水估算",
        "url": "https://www.epa.gov/system/files/documents/2023-06/ws-commercial-watersense-at-work_Section_3.3_Faucets.pdf#page=11"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-environment-204",
    "slug": "environment",
    "source": "original",
    "questionNo": 204,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築音環境",
    "question": "小型演奏廳某座位的脈衝響應以直達聲抵達為零時刻。指定頻帶的0–80 ms積分聲能為8單位，80 ms後為4單位。若音樂清晰度C80＝10log₁₀(早期能量/晚期能量)，結果是多少？",
    "options": [
      "−3.0 dB",
      "＋6.0 dB",
      "＋0.67 dB",
      "＋3.0 dB"
    ],
    "answer": 3,
    "solution": "早期聲能與晚期聲能的比為8:4＝2:1，所以C80＝10log₁₀(2)約為＋3.01 dB。正值表示該測點、該頻帶的早期能量較強，不是以總能量作分母的比例，也不能直接當成語音可懂度。",
    "explanation": "早期聲能與晚期聲能的比為8:4＝2:1，所以C80＝10log₁₀(2)約為＋3.01 dB。正值表示該測點、該頻帶的早期能量較強，不是以總能量作分母的比例，也不能直接當成語音可懂度。",
    "optionExplanations": [
      "分子分母顛倒，符號相反。",
      "把能量比2誤用20倍對數。",
      "0.67是早期佔總量的比例，不是本題的分貝。",
      "正確：早晚能量比為2，代入得到約＋3 dB。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "Stettner 與 Greenberg｜早晚聲能與 C80 評估",
        "url": "https://www.cs.princeton.edu/courses/archive/spring01/cs598b/papers/stettner89.pdf#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-environment-205",
    "slug": "environment",
    "source": "original",
    "questionNo": 205,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "雨水管理與綠屋頂",
    "question": "同一處薄層綠屋頂遇到兩場雨量相近的小雨。案例甲之前連晴，介質含水低；案例乙之前剛下過雨，介質接近飽和。排水構造正常，若只比較新增雨水的可用儲存空間，何者合理？",
    "options": [
      "乙通常較少，不能沿用甲的滯留量預測",
      "乙接近飽和，所以可儲水空間更多",
      "雨量總量相同，事件出流量必完全相同",
      "面積不變，新增儲水不受降雨前狀態影響"
    ],
    "answer": 0,
    "solution": "同一構造的最大含水能力近似不變，但降雨前已經佔用的部分不同。較乾的介質能先儲留一部分雨量，接近飽和時可再容納的空間較少，更多水可能轉為排水。尖峰延滯時間和整場水量滯留是不同量，不能只用一個固定比例概括。",
    "explanation": "同一構造的最大含水能力近似不變，但降雨前已經佔用的部分不同。較乾的介質能先儲留一部分雨量，接近飽和時可再容納的空間較少，更多水可能轉為排水。尖峰延滯時間和整場水量滯留是不同量，不能只用一個固定比例概括。",
    "optionExplanations": [
      "正確：按降雨前含水狀態判斷可新增容量。",
      "接近飽和通常剩餘儲存更少。",
      "初始儲水不同，即使雨量相同也可能有不同出流。",
      "還要看介質及初始含水率。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "美國環保署｜綠屋頂降雨前乾燥時段與保水",
        "url": "https://www.epa.gov/sites/default/files/2018-09/documents/greenroofs_casestudy_kansascity.pdf#page=5"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-environment-206",
    "slug": "environment",
    "source": "original",
    "questionNo": 206,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "建築外殼與濕氣控制",
    "question": "外牆組件在冷季需要降低室內水蒸氣往較冷的層間擴散，某些暖濕時段牆內又可能暫存水分，需要保有向室內乾燥的能力。排雨層和氣密層已獨立驗證。若評估室內側的可變透濕膜，何者正確？",
    "options": [
      "膜材可主動逆壓差抽水",
      "某些類型低濕時較抑制擴散、高濕時可增加透濕，但仍須按整體組件和氣候驗算",
      "可變透濕表示不得設連續氣密層",
      "無論氣候或放置位置，裝此材料即不再結露"
    ],
    "answer": 1,
    "solution": "可變透濕膜改變水蒸氣通過的難易，不會主動抽水。某些類型的低濕環境透濕度較低，高濕時提高，可能提供乾燥路徑；乾燥仍取決於水蒸氣壓差及整體構造。膜材不能代替阻雨、排水或氣密層的構造功能。",
    "explanation": "可變透濕膜改變水蒸氣通過的難易，不會主動抽水。某些類型的低濕環境透濕度較低，高濕時提高，可能提供乾燥路徑；乾燥仍取決於水蒸氣壓差及整體構造。膜材不能代替阻雨、排水或氣密層的構造功能。",
    "optionExplanations": [
      "膜只調節擴散阻力，沒有逆壓差抽水功能。",
      "正確：兼顧材料特性與實際牆體條件。",
      "透濕與漏風是不同機制。",
      "其他材料、層序和氣候仍可影響結露。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "Building Science Corporation｜牆體水蒸氣控制及可變透濕",
        "url": "https://buildingscience.com/documents/building-science-insights-newsletters/bsi-120-understanding-walls"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-environment-207",
    "slug": "environment",
    "source": "original",
    "questionNo": 207,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "日光與屋頂開口",
    "question": "北半球的大跨工作室擬採鋸齒屋頂。分析顯示重點使用季節北向垂直面幾乎無直射，西向則有強烈午後直射。希望取得較均勻天光並抑制眩光，何者應優先試算？",
    "options": [
      "以西向面取得更多午後直射，必能使採光更均勻",
      "無須檢討朝向，增加開口就能控制眩光",
      "採北向垂直採光面，並檢查反射面、遮陽及照度分布",
      "只提高透明材料的導熱率，便能減少直射眩光"
    ],
    "answer": 2,
    "solution": "題設已比較兩個朝向的太陽路徑。北向面較可能讓天空光成為主要來源，減少西向午後直射造成的亮斑。採光面朝北仍不等於全年無直射，須用實際緯度、季節、外部遮蔽、室內反射和視線確認效果。",
    "explanation": "題設已比較兩個朝向的太陽路徑。北向面較可能讓天空光成為主要來源，減少西向午後直射造成的亮斑。採光面朝北仍不等於全年無直射，須用實際緯度、季節、外部遮蔽、室內反射和視線確認效果。",
    "optionExplanations": [
      "午後集中直射提高亮斑風險，不能保證均勻。",
      "尺寸不能代替朝向與眩光評估。",
      "正確：依太陽路徑減少直射，並保留室內驗證。",
      "導熱率不決定直射方向或亮源位置。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "美國能源部｜高效能學校設計手冊：鋸齒採光",
        "url": "https://www.energy.gov/sites/prod/files/2013/11/f5/nationalbestpracticesmanual31545.pdf#page=108"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-environment-208",
    "slug": "environment",
    "source": "original",
    "questionNo": 208,
    "year": 0,
    "subject": "建築環境控制",
    "chapter": "空調水資源與再利用",
    "question": "一間辦公樓夏季有空調箱冷凝水，水冷主機同期需要冷卻塔補水。團隊打算在獨立於飲用水管的前提下，評估收集再利用。何者最合理？",
    "options": [
      "冷凝水必然可以直接飲用",
      "有冷凝水後即可永久停止冷卻塔排污",
      "冷凝水只在暖房旺季多，與夏季冷卻需求無法重疊",
      "核對供需時段、管路與水質管理後，作為部分冷卻塔補水來源"
    ],
    "answer": 3,
    "solution": "空氣在盤管達到足以凝結的溫度時會產生冷凝水，冷房季與需補水時段可能重合。冷凝水能作替代補水候選，但品質受盤管、集水、管路及儲存影響。先驗證水量、適用性、隔離及持續的水質控制，不能假設全天候取代所有補水。",
    "explanation": "空氣在盤管達到足以凝結的溫度時會產生冷凝水，冷房季與需補水時段可能重合。冷凝水能作替代補水候選，但品質受盤管、集水、管路及儲存影響。先驗證水量、適用性、隔離及持續的水質控制，不能假設全天候取代所有補水。",
    "optionExplanations": [
      "冷凝水並非當然可飲用。",
      "補水來源變動不能代替衛生及濃度管理。",
      "冷房除濕亦會產生冷凝水。",
      "正確：評估需求和水質並維持系統分隔。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "依題設採用的環境控制原理，非工程規範或法定值。",
    "explanationSources": [
      {
        "title": "美國環保署 WaterSense｜冷卻塔替代補水來源",
        "url": "https://www.epa.gov/sites/default/files/2017-12/documents/ws-commercialbuildings-waterscore-mechanical-systems-guide.pdf#page=15"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念參考。"
  },
  {
    "id": "original-construction-189",
    "slug": "construction",
    "source": "original",
    "questionNo": 189,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土施工",
    "question": "暴露混凝土使用核准的引氣配比，查驗計畫規定在運輸車卸料端及泵管出口取樣。穩定輸送期間，卸料端含氣量反覆合格，出口卻偏低，且管路有一段長而陡的下行段。何者為有針對性的下一步？",
    "options": [
      "核對兩端取樣與儀器，檢查下行管路流況，依核准做法改善後複測",
      "只看卸料端，將出口偏低一律判定為故障",
      "每車不分情況加倍引氣劑",
      "只提高坍度至順暢，出口含氣量免再驗"
    ],
    "answer": 0,
    "solution": "同批混凝土兩端的代表樣反覆有落差，先排除取樣、時間和儀器差異，再追查輸送過程。陡降段可能使料流不連續、壓力變動，後續輸送或撞擊可能使空氣逸失。按核准程序改善流況並複測兩端，可判斷損失是否改善，不能僅靠一次讀值擅改配比。",
    "explanation": "同批混凝土兩端的代表樣反覆有落差，先排除取樣、時間和儀器差異，再追查輸送過程。陡降段可能使料流不連續、壓力變動，後續輸送或撞擊可能使空氣逸失。按核准程序改善流況並複測兩端，可判斷損失是否改善，不能僅靠一次讀值擅改配比。",
    "optionExplanations": [
      "正確：成對複測可驗證落差是否與輸送有關。",
      "卸料合格不能證明出口也合格。",
      "加倍會擅改整車配比，不能回應不同路況。",
      "坍度和含氣量是不同指標。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NRMCA CIP 21｜泵送混凝土含氣量損失",
        "url": "https://www.nrmca.org/wp-content/uploads/2021/01/21pr.pdf"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-190",
    "slug": "construction",
    "source": "original",
    "questionNo": 190,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "道路與鋪面",
    "question": "瀝青加鋪的黏層核准殘留瀝青用量為0.24 L/m²。噴灑材料為未稀釋乳化瀝青，每噴1 L最終留下0.60 L殘留瀝青。面積2,400 m²，忽略損耗，應噴灑多少乳化瀝青？",
    "options": [
      "345.6 L",
      "960 L",
      "576 L",
      "1,440 L"
    ],
    "answer": 1,
    "solution": "每平方米實際噴量q只會留下60%作殘留量，所以0.60q＝0.24，噴量是0.40 L/m²。乘2,400 m²得960 L。反算960×0.60＝576 L，恰等於0.24×2,400的目標。題設給的是體積殘留比例，不須再假定材料密度。",
    "explanation": "每平方米實際噴量q只會留下60%作殘留量，所以0.60q＝0.24，噴量是0.40 L/m²。乘2,400 m²得960 L。反算960×0.60＝576 L，恰等於0.24×2,400的目標。題設給的是體積殘留比例，不須再假定材料密度。",
    "optionExplanations": [
      "把殘留量乘0.60是倒算方向用錯。",
      "正確：噴960 L後剛好留下576 L。",
      "576 L是殘留量，不是噴量。",
      "1,440 L將剩864 L，即0.36 L/m²。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國聯邦公路總署｜瀝青黏層與殘留用量",
        "url": "https://www.fhwa.dot.gov/pavement/asphalt/pubs/hif16017.pdf#page=2"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-191",
    "slug": "construction",
    "source": "original",
    "questionNo": 191,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "混凝土修補",
    "question": "落鎚式設備去除劣化混凝土後，肉眼見基面粗糙乾淨；但代表性拉拔斷面出現在原混凝土淺層，界面未剝開，且同深度可見連續微裂。下一步何者最合理？",
    "options": [
      "直接提高補材強度並覆蓋",
      "記成新舊界面剝離，不再查基底",
      "將淺層受損視為疑因，依核准工法清除弱層並重新查驗",
      "將拉拔結果改列成補材抗壓強度"
    ],
    "answer": 2,
    "solution": "拉拔荷重由補材、界面傳入既有基底；斷裂在原混凝土淺層，不是新舊界面破壞。高衝擊清除可能在外觀乾淨的基面下留下微裂弱層，補材即使黏著良好，也會把弱層拉起。依核准修補工法處理至健全部位，再重查基面及試作。",
    "explanation": "拉拔荷重由補材、界面傳入既有基底；斷裂在原混凝土淺層，不是新舊界面破壞。高衝擊清除可能在外觀乾淨的基面下留下微裂弱層，補材即使黏著良好，也會把弱層拉起。依核准修補工法處理至健全部位，再重查基面及試作。",
    "optionExplanations": [
      "提高補材強度不能修復舊基底微裂。",
      "破面仍在舊混凝土，不能記成界面剝離。",
      "正確：兼顧破面與微裂證據，且保留重驗。",
      "拉拔施加張力，並非抗壓試驗。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國混凝土學會 ACI 364.7T｜修補前微裂弱層的評估",
        "url": "https://www.concrete.org/store/productdetail.aspx?Format=PROTECTED_PDF&ItemID=364721&Language=English&Units=US_AND_METRIC"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-192",
    "slug": "construction",
    "source": "original",
    "questionNo": 192,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "室內裝修",
    "question": "會議廳石膏板牆要做半光漆，靠窗有斜射光。專案核准Level 5傳統工法，未批准可替代的專用厚膜底漆。接縫與釘頭已妥善整理，接下來應如何施工？",
    "options": [
      "把接縫磨到低於紙面",
      "只逐點補釘頭，再刷普通底漆",
      "先做半光面漆，再局部薄批可見接縫",
      "在整片表面薄批，再依核准系統做底漆與面漆"
    ],
    "answer": 3,
    "solution": "斜射光容易凸顯細微表面差異，半光漆也容易暴露接縫。板面紙與接縫材的紋理及吸收性不同；傳統Level 5在接縫處理後做全幅薄批，再依系統上底漆及面漆。題設未核准專用替代品，不能用額外普通底漆取代薄批。",
    "explanation": "斜射光容易凸顯細微表面差異，半光漆也容易暴露接縫。板面紙與接縫材的紋理及吸收性不同；傳統Level 5在接縫處理後做全幅薄批，再依系統上底漆及面漆。題設未核准專用替代品，不能用額外普通底漆取代薄批。",
    "optionExplanations": [
      "過度磨低接縫會加劇不平整。",
      "只補釘頭未處理板面整體差異。",
      "後補破壞工序，局部薄批也不是全幅。",
      "正確：全幅薄批能降低紋理及吸收差異。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USG｜石膏板Level 5與斜射光",
        "url": "https://assemblies-tools.usg.com/content/usgcom/en/products/walls/drywall/primers/sheetrock-tuff-hide-primer-surfacer.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-193",
    "slug": "construction",
    "source": "original",
    "questionNo": 193,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工管理",
    "question": "立面工程第0天開工，甲為外牆骨架，工期10天。乙為面板安裝，工期6天，必須等甲開工至少3天，且第一區查驗合格才可開工。第一區第5天合格，其後無其他工作面限制。乙最早何時開工，整體最早何時完工？",
    "options": [
      "乙第5天、整體第11天",
      "乙第3天、整體第10天",
      "乙第5天、整體第10天",
      "乙第10天、整體第16天"
    ],
    "answer": 0,
    "solution": "以經過天數計，甲的開始關係給出第3天，查驗則直到第5天才滿足，乙要取兩者較晚值，從第5天起算，6天後是第11天。甲第10天完成，兩者都完成才算整體完工，因此是第11天而不是只看甲的完工。",
    "explanation": "以經過天數計，甲的開始關係給出第3天，查驗則直到第5天才滿足，乙要取兩者較晚值，從第5天起算，6天後是第11天。甲第10天完成，兩者都完成才算整體完工，因此是第11天而不是只看甲的完工。",
    "optionExplanations": [
      "正確：正確取兩項開工條件及兩項完成時間中的較晚者。",
      "漏掉第5天查驗條件。",
      "到第10天乙只經過5天。",
      "把分區查驗誤解成須等甲全完工。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國政府問責署｜排程活動關係與工期評估",
        "url": "https://www.gao.gov/assets/gao-16-89g.pdf#page=47"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-194",
    "slug": "construction",
    "source": "original",
    "questionNo": 194,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "施工安全與衛生",
    "question": "室內混凝土濕式切割後地面留下含矽粉漿渣，部分已乾。核准的防護計畫允許濕式收集及適用該粉塵的HEPA吸塵。為減少再揚塵，何者適當？",
    "options": [
      "讓地面乾透後用掃帚乾掃",
      "及時濕式收集，已乾處依計畫用適用的HEPA等抑塵方式清理",
      "用壓縮空氣吹到室外再收集",
      "把乾粉掃到低處、先用紙板覆蓋"
    ],
    "answer": 1,
    "solution": "切割時供水可以抑塵，但不會消除漿渣中的結晶型二氧化矽。乾掉後用掃把或氣流擾動仍會讓細粒重新進入空氣。依核准計畫採濕式收集或適用的HEPA方式，並按規定收集、清理及處置；國外資料在此只作防護原理參考。",
    "explanation": "切割時供水可以抑塵，但不會消除漿渣中的結晶型二氧化矽。乾掉後用掃把或氣流擾動仍會讓細粒重新進入空氣。依核准計畫採濕式收集或適用的HEPA方式，並按規定收集、清理及處置；國外資料在此只作防護原理參考。",
    "optionExplanations": [
      "乾掃會使沉積的粉塵再次揚起。",
      "正確：兼顧未乾漿渣及已乾粉塵，不把污染吹散。",
      "往外吹不是有效捕集。",
      "乾掃與日後移動覆蓋物仍有揚塵可能。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國OSHA 1926.1153(f)｜施工粉塵清理原則",
        "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1153"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-195",
    "slug": "construction",
    "source": "original",
    "questionNo": 195,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "鋼構與防火",
    "question": "一批鋼柱的核准防火系統包含指定底漆、膨脹型塗層及面漆。現場發現鋼柱已用另一種環氧底漆，缺少相容與核准文件。膨脹型塗層還沒施工，何者適當？",
    "options": [
      "同為環氧底漆即可施工",
      "提高面漆厚度補足底漆差異",
      "暫停該批，查證相容與核准範圍，必要時依核准工法整治或取得核准替代",
      "只要防火塗層乾膜厚度合格即可忽略底漆"
    ],
    "answer": 2,
    "solution": "膨脹型防火塗裝依核准的多層系統工作；底漆是鋼材與防火塗層的界面，通用樹脂相同不保證黏結及適用條件一致。施工前應查核已核准設計及製造商允許範圍，不符合便按核准程序改善，不能用增加面漆或單一厚度數據補證。",
    "explanation": "膨脹型防火塗裝依核准的多層系統工作；底漆是鋼材與防火塗層的界面，通用樹脂相同不保證黏結及適用條件一致。施工前應查核已核准設計及製造商允許範圍，不符合便按核准程序改善，不能用增加面漆或單一厚度數據補證。",
    "optionExplanations": [
      "樹脂名稱不能取代系統核准條件。",
      "面漆加厚無法修正底層相容性。",
      "正確：能在覆蓋前排除文件及相容性缺口。",
      "乾膜厚度不驗證多層材料相容。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "Sherwin-Williams FIRETEX｜膨脹型防火塗裝之相容底漆",
        "url": "https://industrial.sherwin-williams.com/na/us/en/protective-marine/media-center/articles/what-is-intumescent-coating.html"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-construction-196",
    "slug": "construction",
    "source": "original",
    "questionNo": 196,
    "year": 0,
    "subject": "建築構造與施工",
    "chapter": "修繕與污染防護",
    "question": "有人居住的舊公寓一處室內已驗出含鉛漆，改修會擾動漆膜。核准計畫要求遮隔、收集粉屑與清潔查驗，住戶廊道不是工區。怎麼安排較能避免污染帶到廊道？",
    "options": [
      "先將粉屑掃到廊道一處，再封施工門",
      "只有工人戴防護具即可，工具可直接帶出",
      "拆完就開放通行，隔天才清潔查驗",
      "擾動前設好遮隔和進出控制，收集、清潔並按規定查驗後再移交"
    ],
    "answer": 3,
    "solution": "漆屑和粉塵可附著在鞋底、工具或廢料上移出工區。只保護作業者的呼吸不會保護鄰區住戶免於接觸落塵。先把污染範圍隔開，再控制出入及帶出物，並在交還場所前完成收集、清理和查驗，才不會單憑肉眼無漆塊便認為安全。",
    "explanation": "漆屑和粉塵可附著在鞋底、工具或廢料上移出工區。只保護作業者的呼吸不會保護鄰區住戶免於接觸落塵。先把污染範圍隔開，再控制出入及帶出物，並在交還場所前完成收集、清理和查驗，才不會單憑肉眼無漆塊便認為安全。",
    "optionExplanations": [
      "掃到非工區已經讓污染越界。",
      "個人防護不會阻止鞋、工具與廢料帶出粉塵。",
      "查驗前開放有接觸和帶出污染風險。",
      "正確：事前、作業中及交付前均維持控制。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "基礎",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "美國環保署｜含鉛塗料改修施工防護",
        "url": "https://www.epa.gov/lead/renovation-repair-and-painting-program-work-practices"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-205",
    "slug": "structure",
    "source": "original",
    "questionNo": 205,
    "year": 0,
    "subject": "建築結構",
    "chapter": "材料力學",
    "question": "鋼板試驗在同一位置貼矩形應變花，三片沿 x 向、由 x 向逆時針 45°、沿 y 向，讀值依序為 500、400、−100 με。求最大面內主應變約為何？",
    "options": [
      "561 με",
      "500 με",
      "361 με",
      "761 με"
    ],
    "answer": 0,
    "solution": "平均正應變為〔500＋(−100)〕/2＝200 με。45° 的應變等於平均值加工程剪應變一半，因此工程剪應變為 2×(400−200)＝400 με。應變莫耳圓半徑為 √〔300²＋200²〕≈360.6 με，最大面內主應變為 200＋360.6≈561 με。本題只依幾何轉換，不需要彈性模數或泊松比。",
    "explanation": "平均正應變為〔500＋(−100)〕/2＝200 με。45° 的應變等於平均值加工程剪應變一半，因此工程剪應變為 2×(400−200)＝400 με。應變莫耳圓半徑為 √〔300²＋200²〕≈360.6 με，最大面內主應變為 200＋360.6≈561 με。本題只依幾何轉換，不需要彈性模數或泊松比。",
    "optionExplanations": [
      "正確：同時納入平均正應變及正確的剪應變圓半徑。",
      "500 是 x 向測值；工程剪應變不為零，x 並非主方向。",
      "約 361 只有圓半徑，少了圓心的 200。",
      "把 45° 量得的 400 當成莫耳圓圓心再加半徑；正確圓心是 200。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "MIT OCW 3.11：Mechanics of Materials, Experimental Solutions（strain rosette）",
        "url": "https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/9cb0de418008f7516c08a7df6b91bb5c_MIT3_11F99_expt.pdf#page=4"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-206",
    "slug": "structure",
    "source": "original",
    "questionNo": 206,
    "year": 0,
    "subject": "建築結構",
    "chapter": "土壤力學與基礎",
    "question": "開挖底下有均質飽和砂，估算局部向上滲流的水頭差為 1.20 m，沿鉛直滲流長度為 1.50 m。取飽和砂單位重 19.8 kN/m³、水單位重 9.8 kN/m³。不計覆載及額外抗力，以同一局部一維模型算「臨界梯度除以實際梯度」，約為何？",
    "options": [
      "0.78",
      "1.28",
      "1.02",
      "2.53"
    ],
    "answer": 1,
    "solution": "實際梯度 i＝1.20/1.50＝0.80。砂的浮單位重為 19.8−9.8＝10.0 kN/m³。臨界時向上滲流力每單位體積 iγw 抵銷浮重量，故 ic＝10.0/9.8≈1.02。依題定指標 ic/i≈1.28；也可算 10.0/(0.80×9.8)。這是局部簡化比較，不是實際開挖整體穩定的合格結論。",
    "explanation": "實際梯度 i＝1.20/1.50＝0.80。砂的浮單位重為 19.8−9.8＝10.0 kN/m³。臨界時向上滲流力每單位體積 iγw 抵銷浮重量，故 ic＝10.0/9.8≈1.02。依題定指標 ic/i≈1.28；也可算 10.0/(0.80×9.8)。這是局部簡化比較，不是實際開挖整體穩定的合格結論。",
    "optionExplanations": [
      "是 i/ic 的近似值，把題目指定的比值倒過來。",
      "正確：以浮重量除以實際向上滲流力密度，與 ic/i 相同。",
      "只是臨界梯度，尚未除以實際梯度。",
      "用飽和單位重代替浮單位重，沒有扣除靜水浮力。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "USACE EM 1110-2-2502：Flood Walls and Other Hydraulic Retaining Walls，Exit Gradient",
        "url": "https://www.publications.usace.army.mil/Portals/76/Users/182/86/2486/EM%201110-2-2502.pdf#page=183"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-207",
    "slug": "structure",
    "source": "original",
    "questionNo": 207,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼結構",
    "question": "一細長鋼柱中點接到一支可延伸的水平側撐。試算已確認側撐桿件及其接頭的強度足夠，但承接側撐的主支承相當柔軟，連接點會隨側撐受力產生位移。若原挫屈模型將柱中點當成不動側支點，哪項判讀合理？",
    "options": [
      "強度足夠就可直接認定中點不動",
      "只要畫上側撐符號，所有方向無支撐長度都減半",
      "應核對從柱到主支承整條路徑的側向勁度，不能先把中點當完全拘束",
      "主支承越柔，通常越能阻止柱中點側移"
    ],
    "answer": 2,
    "solution": "有效側撐須能把柱的側向約束力傳到穩定支承，同時限制位移。桿件與接頭不破壞只是強度條件；若承接側撐的構架柔軟，約束點仍會明顯移動，理想不動支點模型就可能高估挫屈能力。應在相關方向檢討側撐本身、接頭與依附結構的完整勁度。",
    "explanation": "有效側撐須能把柱的側向約束力傳到穩定支承，同時限制位移。桿件與接頭不破壞只是強度條件；若承接側撐的構架柔軟，約束點仍會明顯移動，理想不動支點模型就可能高估挫屈能力。應在相關方向檢討側撐本身、接頭與依附結構的完整勁度。",
    "optionExplanations": [
      "不破壞並不等於位移很小，缺了勁度檢核。",
      "單向側撐不自動約束正交方向，且尚未證明任何方向完全不動。",
      "正確：評估全部構件和支承的有效勁度，才能判斷原模型的邊界條件是否合適。",
      "相同作用下主支承越柔越易位移，不能提高對柱的約束。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ANSI/AISC 360-16 Appendix 6，Column Bracing",
        "url": "https://www.aisc.org/globalassets/aisc/publications/standards/a360-16-spec-and-commentary_june-2019_linked.pdf#page=296"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-208",
    "slug": "structure",
    "source": "original",
    "questionNo": 208,
    "year": 0,
    "subject": "建築結構",
    "chapter": "既有建築補強",
    "question": "既有混凝土梁以外貼 CFRP 板加強正彎矩。一道彎剪裂縫附近出現板材連著一層薄混凝土逐步剝離，板材的纖維仍完整。就主要傳力失效機制，何者最合理？",
    "options": [
      "已證明 CFRP 纖維達到其極限拉應變",
      "是梁支座承壓破壞，與貼板拉力無關",
      "只要 CFRP 完整，設計拉力仍能無損傳入混凝土",
      "可能發生中間裂縫誘發的脫黏，限制板材可發展的有效拉力"
    ],
    "answer": 3,
    "solution": "外貼補強借助黏結和近表層混凝土，把板材的拉力逐段傳進原構件。彎剪裂縫附近的局部變形不連續可集中界面應力，脫黏有可能從中間裂縫向外發展，且剝離面可穿入淺層混凝土。板材本體還未拉斷，並不代表它仍能發展設計取用的拉力；應把脫黏與纖維破裂分開辨認。",
    "explanation": "外貼補強借助黏結和近表層混凝土，把板材的拉力逐段傳進原構件。彎剪裂縫附近的局部變形不連續可集中界面應力，脫黏有可能從中間裂縫向外發展，且剝離面可穿入淺層混凝土。板材本體還未拉斷，並不代表它仍能發展設計取用的拉力；應把脫黏與纖維破裂分開辨認。",
    "optionExplanations": [
      "題目說纖維完整，不能把觀察到的失效直接判成纖維達極限拉應變。",
      "破面與來源裂縫在貼板區，並無支座混凝土受壓壓碎的資訊。",
      "脫黏會中斷已剝離區的有效黏結傳力，即使纖維完整也有影響。",
      "正確：符合裂縫位置、淺層剝離及纖維未斷等三項觀察。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI：Experimental Study of Intermediate Crack Debonding in Fiber-Reinforced Polymer Strengthened Beams",
        "url": "https://www.concrete.org/publications/internationalconcreteabstractsportal.aspx?ID=19067&m=details"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-209",
    "slug": "structure",
    "source": "original",
    "questionNo": 209,
    "year": 0,
    "subject": "建築結構",
    "chapter": "耐震設計",
    "question": "一棟隔震建築的上部構架檢算顯示樓層變形小；但同一根設備管線從固定於地面的外部管溝跨入會隨隔震層移動的上部結構。隔離間隙足夠，未做這段管線的位移驗算。何者合理？",
    "options": [
      "依隔震介面兩側的設計相對位移，校核管線、接頭及支架的位移吸收能力",
      "直接使用上部構架任一層的層間位移作為管線唯一需求",
      "間隙足夠即表示所有跨越管線都能自由變形",
      "在介面兩側增設完全剛性錨固，使管線不用承受相對位移"
    ],
    "answer": 0,
    "solution": "固定於地面的管溝與隔震上部結構取的是不同的運動基準。即使上部各樓層近似一起平移、層間變形很小，介面兩側仍可能發生顯著位移差。跨越管線的柔性接頭、可變形路徑和支承安排都要依此驗證；隔震間隙只證明空間條件，並未證明跨接物可以相容變形。",
    "explanation": "固定於地面的管溝與隔震上部結構取的是不同的運動基準。即使上部各樓層近似一起平移、層間變形很小，介面兩側仍可能發生顯著位移差。跨越管線的柔性接頭、可變形路徑和支承安排都要依此驗證；隔震間隙只證明空間條件，並未證明跨接物可以相容變形。",
    "optionExplanations": [
      "正確：直接對應管線兩端夾點的不同運動與跨介面的需求。",
      "上部同一結構內的層間位移不等於相對地面的隔震位移。",
      "間隙足夠只涉及淨空，管線仍可能被拉伸、彎曲或卡住。",
      "兩端剛性錨住不能消除原有位移差，只可能把需求強迫施加給管段與接頭。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "FEMA P-749：Earthquake-Resistant Design Concepts，Seismic Isolation",
        "url": "https://www.fema.gov/sites/default/files/documents/fema_p-749-earthquake-resistant-design-concepts_112022.pdf#page=150"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-210",
    "slug": "structure",
    "source": "original",
    "questionNo": 210,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼結構",
    "question": "某薄鋼板剪力牆用邊界柱梁錨住板帶。試驗在側力尚能繼續增加時，已看見板面先出現面外波形；應變資料顯示之後沿一條斜向有顯著拉應變。哪項機制最能解釋板面仍能傳遞剪力？",
    "options": [
      "板面須維持各方向都不挫屈，觀察到波形代表抗剪一定已歸零",
      "薄板可在剪切挫屈後形成受邊界錨住的斜向張力場",
      "薄板轉為純斜向壓桿，斜向拉應變可忽略",
      "邊界構件只承重力，因而不能與板之抗剪互相作用"
    ],
    "answer": 1,
    "solution": "薄板在剪切作用下有斜向主壓與主拉。較薄的板可能先因主壓出現面外挫屈，但若邊界構材能將板帶錨住，面內斜向拉力仍能發展成張力場，持續傳遞部分側力。這種挫屈後承載依賴板及邊界的互制，不可只看面外波形就判定抗剪歸零，也不可忽略邊界需求。",
    "explanation": "薄板在剪切作用下有斜向主壓與主拉。較薄的板可能先因主壓出現面外挫屈，但若邊界構材能將板帶錨住，面內斜向拉力仍能發展成張力場，持續傳遞部分側力。這種挫屈後承載依賴板及邊界的互制，不可只看面外波形就判定抗剪歸零，也不可忽略邊界需求。",
    "optionExplanations": [
      "把彈性挫屈起始誤當作所有後挫屈承載立即消失。",
      "正確：與斜向拉應變及可錨定的邊界條件相符。",
      "斜壓較易因薄板挫屈失去等同的傳力能力，不能解釋量到的顯著拉應變。",
      "張力場需由邊界錨定並與邊界平衡，會對邊界產生結構需求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ANSI/AISC 341-22 Commentary，Special Plate Shear Walls",
        "url": "https://www.aisc.org/globalassets/aisc/publications/standards/a341-22w.pdf#page=407"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-211",
    "slug": "structure",
    "source": "original",
    "questionNo": 211,
    "year": 0,
    "subject": "建築結構",
    "chapter": "結構系統",
    "question": "在建築健全性分析的假設案例中，移除中間支承後，鄰跨梁可大幅下垂，原有抗彎機制逐漸衰減。設計者想認列梁帶於大變形階段的懸鏈拉力作用。哪項是必要的力學條件？",
    "options": [
      "端部軸向位移完全自由，不應傳回任何水平力",
      "只確認梁的純彎承載力，不須檢查接頭轉角或軸力",
      "須有能承受拉力及相容轉角的連續路徑，且兩端有可把水平拉力傳回穩定結構的約束",
      "只要梁有自重，無論接頭是否斷開仍能靠懸鏈作用承載"
    ],
    "answer": 2,
    "solution": "梁帶下垂後，若能維持軸向拉力，兩側斜向張力的垂直分量可支撐重力；其水平分量則要由端部及鄰接構架平衡。要把這種大變形承載列入分析，須驗證梁帶與接頭的拉力路徑、轉動能力及端部約束，不能從未受拉的純彎性能或用單一構件的極限強度直接推定。",
    "explanation": "梁帶下垂後，若能維持軸向拉力，兩側斜向張力的垂直分量可支撐重力；其水平分量則要由端部及鄰接構架平衡。要把這種大變形承載列入分析，須驗證梁帶與接頭的拉力路徑、轉動能力及端部約束，不能從未受拉的純彎性能或用單一構件的極限強度直接推定。",
    "optionExplanations": [
      "端部軸向完全自由便缺乏供水平拉力平衡的約束。",
      "大轉動及拉力可能控制接頭，純彎容量不足以證成懸鏈行為。",
      "正確：同時符合內部拉力連續、相容的大變形與兩端水平力平衡。",
      "斷開的接頭會破壞拉力路徑，自重只增加重力需求。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "進階",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "NIST：Performance of Steel Moment Connections under a Column Removal Scenario. I: Experiments",
        "url": "https://www.nist.gov/publications/performance-steel-moment-connections-under-column-removal-scenario-i-experiments"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  },
  {
    "id": "original-structure-212",
    "slug": "structure",
    "source": "original",
    "questionNo": 212,
    "year": 0,
    "subject": "建築結構",
    "chapter": "鋼筋混凝土",
    "question": "一座室內鋼筋混凝土樓板與下凸梁整體澆置。在跨中正彎矩區，準備以 T 形截面理想化。有人欲將同一樓層整片板寬都按梁腹板上方的峰值壓應力計入。何者是使用有效翼板寬的合理力學說明？",
    "options": [
      "因正彎矩時板上緣一定全受拉，翼板只能計入下緣混凝土",
      "同一樓層連成一體，沿橫向板寬的縱向壓應力就必然處處相同",
      "有效寬只取決於混凝土強度，覆板幾何與梁跨度無關",
      "有效寬用等效的有限寬度代表實際橫向不均的縱向壓應力分布"
    ],
    "answer": 3,
    "solution": "跨中正彎區的整體澆置板可作為梁上方的受壓翼，但梁腹與寬翼之間要沿翼板傳遞剪力，離腹板較遠處的縱向應力未必與近腹板處相同。有效翼板寬用較有限的等效區域代表這種非均勻參與，避免把整片板都用同一峰值計入；實際設計值仍依採用規範與構造條件判定。",
    "explanation": "跨中正彎區的整體澆置板可作為梁上方的受壓翼，但梁腹與寬翼之間要沿翼板傳遞剪力，離腹板較遠處的縱向應力未必與近腹板處相同。有效翼板寬用較有限的等效區域代表這種非均勻參與，避免把整片板都用同一峰值計入；實際設計值仍依採用規範與構造條件判定。",
    "optionExplanations": [
      "正彎矩的典型梁上緣受壓，不是題敘的全受拉。",
      "整體澆置提供連接，並不能使寬翼橫向每點的軸向應力完全相同。",
      "有效寬方法會考慮截面或跨距等幾何，不能只看材料強度。",
      "正確：正確解釋均勻等效寬與實際不均勻壓應力分布的關係。"
    ],
    "explanationStatus": "draft",
    "reviewStatus": "unreviewed",
    "difficulty": "中等",
    "createdAt": "2026-12-09",
    "regulation": "題設下的基本原理與計算；非現行法規或工程施工指示。",
    "explanationSources": [
      {
        "title": "ACI：Effective Flange Width Formulas for T-Beams",
        "url": "https://www.concrete.org/publications/internationalconcreteabstractsportal.aspx?id=1734&m=details"
      }
    ],
    "sourceNote": "自編原創草稿、非官方考題，待專家覆核。延伸來源供概念與量測單位參考。"
  }
];
