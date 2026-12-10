"""Apply audited transcription fixes and authored explanation drafts reproducibly."""
from pathlib import Path
import json,re,fitz
ROOT=Path(__file__).resolve().parents[1]
FIXES={
 # .91: equations and figure labels verified against the unchanged official diagrams.
 '99-structure-06':{'question':'圖示系統之彈簧勁度為 K＝2EI/L³，則 B 點下陷量為：','options':['wL⁴/(8EI)','wL⁴/(6EI)','wL⁴/(4EI)','wL⁴/(2EI)']},
 '100-structure-03':{'options':['不穩定','靜定','1次靜不定','2次靜不定']},
 '100-structure-27':{'options':['3','4','5','6']},
 '100-structure-31':{'options':['a、c','b、d','a、b','b、c']},
 '101-structure-24':{'question':'圖示系統之固端彎矩 M 為：','options':['3PL/8','3PL/16','3PL/32','3PL/64']},
 '103-structure-28':{'question':'下圖構架各桿件之 EI 相同，若於節點 b 處施加一力矩 M，則 ab 桿件的 b 端彎矩為：','options':['M/9','M/7','M/5','M/3']},
 # These two official items were visually/textually checked; only the automatic math flag was false.
 '114-construction-40':{},
 '114-construction-79':{},
 '97-environment-30':{'options':['音壓級 Lp＝10 log₁₀(P/P₀)，P₀＝2×10⁻⁵ Pa','音強級 LI＝10 log₁₀(I/I₀)，I₀＝10⁻¹² W/m²','音能密度級 LE＝10 log₁₀(E/E₀)，E₀＝2.94×10⁻¹⁵ W·s/m³','音響功率級 Lw＝10 log₁₀(W/W₀)，W₀＝10⁻¹² W/m²']},
 '105-environment-03':{'question':'在臺灣5月份某日正午時，某建築物之南向開窗設計如下，若在相同遮陽深度條件下，請依照遮陽效果按優劣順序排序：','options':['③＞②＞①＞④','①＞③＞②＞④','③＞①＞②＞④','②＞③＞①＞④']},
 '113-environment-21':{'question':'室溫26°C無風房間內，有數塊相同尺寸（30 cm長×30 cm高×5 cm厚）但不同材質的板材，板材表面溫度均為26°C，以手掌碰觸其表面，下列敘述何者正確？','options':['材質比重越高，其表面的手感越熱','材質比熱越高，其表面的手感越冷','材質熱輻射係數越高，其表面的手感越熱','材質熱傳導係數越高，其表面溫度的手感越冷']},
 '98-structure-19':{'question': '下圖所示桿件，自由端 a 點受 2P 力作用，a 點垂直向下伸長量為 δₐᵥ＝KPL/(AE)，試問 K 值為何？', 'options': ['4/3', '1', '2/3', '1/3']},
 '98-structure-39':{'options': ['20', '20√2', '40', '40√2']},
 '98-structure-13':{'question': '一頂端為定向支承之梁，若於頂部產生 Δ＝1 位移所需之底部固端彎矩為 M₁，如圖①所示，當一切條件不變惟梁長度倍增 2L 如圖②所示，則其對應之底部固端彎矩為：', 'options': ['2M₁', '4M₁', 'M₁/2', 'M₁/4']},
 '99-structure-07':{'options': ['Δ', '2Δ', '4Δ', '8Δ']},
 '103-structure-31':{'options': ['9EI_c/H³', '15EI_c/H³', '18EI_c/H³', '24EI_c/H³']},
 '104-structure-22':{'question': '下圖構架中，A 點為固定端，C 點為輥支承（roller），若 B 點無法傳遞軸力（見下圖）時，則 A 點之彎矩為：'},
 '104-structure-31':{'question': '下圖構架中，A 點為固定端，C 點為輥支承（roller），若 B 點構造無法傳遞彎矩，則 C 點之垂直反力為：'},
 '105-structure-29':{'options': ['M_A＝4Pℓ/9（逆針向）、M_D＝16Pℓ/9（逆針向）', 'M_A＝4Pℓ/9（逆針向）、M_D＝16Pℓ/9（順針向）', 'M_A＝2Pℓ/9（順針向）、M_D＝10Pℓ/9（逆針向）', 'M_A＝5Pℓ/9（順針向）、M_D＝16Pℓ/9（逆針向）']},
 '106-structure-21':{'options': ['ac 和 ce', 'ad 和 bd', 'ad 和 be', 'ae 和 ce']},
 '106-structure-29':{'options':['36','12','24','30']},
 '98-structure-10':{'options':['圖示 A','圖示 B','圖示 C','圖示 D']},
 '98-structure-35':{'options':['0','4','4.8','6.4']},
 '99-environment-40':{'options':['此地區經常性的吹北風,而無南風','該處有明顯的海陸風現象','北北西風的出現強風的頻率最高','放射線的粗細程度表示風速的強弱']},
 '114-environment-23':{'options':['市場－油脂截留器','飲食店－油脂截留器','停車場－油水分離器','旅館房間－油水分離器']},

 '104-structure-11':{'question':'下圖所示之鋼製桁架受外力作用，則斜桿 ab 所承受的內力為：'},
 '104-structure-13':{'question':'下列三圖之鋼梁斷面、跨度、材料均相同，受圖中之垂直靜載重作用時，中央點 B 之變形量，由大到小之排列順序為：'},
 '104-structure-21':{'options':['P 向上','P 向下','√2 P 向右上方 45°','√2 P 向左下方 45°']},

 '102-structure-21':{'question':'長柱構件臨界荷重 Pcr＝π²EI／(K·L)²，下圖有效長度係數 K 值為：'},
 '102-structure-24':{'options':['wL/2 向上','3wL/8 向上','wL/3 向上','4wL/9 向上']},
 '102-structure-30':{'question':'附圖所示為一矩形混凝土梁斷面之配筋圖。若剪力鋼筋為垂直肋筋，間距為 s＝12 cm，降伏應力為 fᵧ＝2,800 kgf/cm²。已知 Aᵥ＝2.54 cm²，梁寬 b＝30 cm，梁斷面有效深度為 d＝63 cm，則該斷面剪力鋼筋之剪力計算強度 Vₛ 為多少 kgf？'},

 '104-law-20':{'options':['L1＋L2＋L3＋L4＋L5＋L6＋L7','L2＋L6','L2＋L3＋L4＋L5＋L6','L2＋L4＋L6']},
 '106-construction-26':{'question':'跨距6米長的RC構造梁，梁深60公分，有兩支直徑12公分的管線須穿過此梁，下列何者較恰當（圖中單位為公分）？','options':['圖示 A','圖示 B','圖示 C','圖示 D']},
 '97-structure-04':{'question':'RC結構之混凝土抗壓強度 f′c＝245 kg/cm²，其值轉換成英制單位 psi 時，最接近於何值？','options':['3000 psi','3500 psi','4000 psi','4500 psi']},
 '97-structure-09':{'question':'圓形斷面承受剪力作用時，其最大剪應力 τmax 與平均剪應力 τave 之關係為何？','options':['τmax＝(3/2)τave','τmax＝(4/3)τave','τmax＝(5/4)τave','τmax＝(6/5)τave']},
 '97-structure-15':{'question':'右圖所示，長柱構件上下端皆固定（Fixed），此柱之臨界載重 Pcr＝π²EI/(K·L)²，試問公式中之有效長度係數 K 值為何？','options':['2','1','0.7','0.5']},
 '97-structure-16':{'question':'右圖所示，懸臂梁結構其自由端 a 點受 P 力作用，a 點最大撓度為 δav，若 EI 值不變，將其梁水平長度增加成 2L 時，a 點自由端的撓度變為原有 δav 之多少倍？','options':['2','4','6','8']},
 '97-structure-20':{'question':'下圖之門形構架，當 (EI)beam/(EI)column ≈ ∞ 時，且忽略桿件軸向變形之條件下，B 點產生向右一單位位移時所需施加於 B 點之向右推力為何？','options':['3(EI)column/L³','6(EI)column/L³','12(EI)column/L³','24(EI)column/L³']},
 '97-structure-30':{'question':'若有一支木梁受力分析得知其最大彎矩 Mmax＝4 t·m，而木結構材料之最大容許彎應力 σw＝75 t/m²，在設計木梁斷面時，選用梁寬為50 cm，試問梁之深度至少為何？','options':['50 cm','60 cm','70 cm','80 cm'],'diagrams':[]},
 '97-structure-38':{'question':'有一獨立方型基腳，如右圖所示，當其軸心承受軸向載重45 t，基腳自重12.5 t，而土壤之重為5 t，若基地容許地耐力 qa＝10 t/m²，則方型基腳之尺寸至少應為？','options':['1.5 m × 1.5 m','2.0 m × 2.0 m','2.5 m × 2.5 m','2.2 m × 2.2 m']},
}
FIXES.update({
 '97-structure-18':{'options': ['水平變位為 PL³/(3EI)，向右', '水平變位為零', '水平變位為 P(2L)³/(3EI)，向右', '水平變位為 P(2L)³/(3EI) − PL³/(3EI)，向左']},
 '99-structure-08':{'options': ['0', '1', '2', '3']},
 '105-structure-27':{'question': '已知圖示系統之固端彎矩值分別為 M₁ 及 M₂，若其一端由固端改為鉸支承如下圖示，則新系統之固端彎矩 M 為：', 'options': ['M₁＋M₂', 'M₁/2＋M₂', 'M₁＋M₂/2', 'M₁/2＋M₂/2']},
 '106-structure-37':{'options': ['a 點', 'b 點', 'c 點', 'd 點']},
 '114-structure-19':{'options': ['F_AB＝450 N（拉）', 'F_BC＝1000 N（拉）', 'F_AC＝800 N（壓）', 'A_y＝300 N（向上）']},
 '114-structure-27':{'options': ['Aₓ＝0，Aᵧ＝3 kN 向上；Eₓ＝0，Eᵧ＝3 kN 向上', 'Aₓ＝0，Aᵧ＝18 kN 向上；Eₓ＝0，Eᵧ＝18 kN 向上', 'Aₓ＝9 kN 向右，Aᵧ＝18 kN 向上；Eₓ＝9 kN 向左，Eᵧ＝18 kN 向上', 'Aₓ＝18 kN 向右，Aᵧ＝18 kN 向上；Eₓ＝18 kN 向左，Eᵧ＝18 kN 向上']},
})

FIXES.update({
 '97-structure-07':{'options': ['梁之上側若受彎超過材料容許拉應力會因而產生裂縫', '梁之斷面之中立軸位置承受之彎曲應力為最大值', '梁之斷面中立軸以上部位受到拉應力作用', '梁之斷面中立軸以下部位受到壓應力作用'], 'diagrams': [{'src': 'assets/native-structure/97-07.webp', 'alt': '第7題：梁兩端純彎矩方向、長度與剖面中立軸', 'kind': 'question-supplement'}]},
 '98-structure-01':{'question': '簡支梁變形如圖所示，梁左端承受單位彎矩，右端承受彎矩 M_b，且梁之左右兩端轉角 θ_a、θ_b 大小相等，則轉角 θ_a 應為：', 'options': ['L/EI', 'L/(2EI)', 'L/(4EI)', 'L/(6EI)']},
 '100-structure-22':{'options': ['A 點', 'B 點', 'AB 桿件中點', 'BC 桿件中點']},
 '105-structure-12':{'question': '簡支梁兩端承受力矩作用後變形如下圖所示，若梁左右兩端轉角 θ_a、θ_b 皆為 L/(2EI)，則梁右端力矩 M_b 為：（假定力矩方向順時針為正）'},
 '106-structure-32':{'options': ['1', '3/7', '3', '3/14']},
})

COMBINATION_FIXES=json.loads((ROOT/'data/combination-transcription-fixes.json').read_text())
GRAPHIC_FIXES=json.loads((ROOT/'data/combination-graphic-fixes.json').read_text())
FIXES.update({qid:{k:fix[k] for k in ['question','options'] if k in fix} for qid,fix in {**COMBINATION_FIXES,**GRAPHIC_FIXES}.items()})
# .95: verified against original figures and formula typography.
FIXES.update({'97-structure-14': {'options': ['D 點有垂直向上反力 30 kN', '桁架除了 BC 桿件受力外，其餘桿件均不受力', 'AC 桿為承受拉力之桿件', 'BD 為承受壓力之桿件']}, '97-structure-21': {'options': ['圖示 A', '圖示 B', '圖示 C', '圖示 D']}, '100-structure-26': {'question': '在下列結構載重與彎矩圖之組合中，何者錯誤？（彎矩圖繪於壓力側）', 'options': ['圖示 A', '圖示 B', '圖示 C', '圖示 D'], 'diagrams': [{'src': 'assets/native-structure/100-26.webp', 'alt': '載重與彎矩圖的 A 至 D 四組選項', 'kind': 'question-supplement'}]}, '100-structure-28': {'options': ['圖示 A', '圖示 B', '圖示 C', '圖示 D'], 'diagrams': [{'src': 'assets/native-structure/100-28.webp', 'alt': '支承沉陷的 A 至 D 四個梁支承選項', 'kind': 'question-supplement'}]}, '114-structure-24': {'options': ['PL−qL²/2', 'PL−qL²/4', 'PL＋qL²/4', 'PL＋qL²/6']}})

# .98: original 109 construction Q63 specifies both approximate unit conversions.
FIXES.update({'109-construction-63': {'question': '長 3 m、寬 27 cm、厚 3 cm 的木料 3 塊，總共是多少才？（假定 1 台寸＝3 cm，1 台尺＝30 cm）'}})

# .109: options and circled references visually matched to the unchanged examination originals.
FIXES.update(json.loads((ROOT/'data/transcription-repairs-20261207-109.json').read_text()))
# .124: exact option text checked against official MOEX construction PDF page 7 and law PDF page 2.
FIXES.update(json.loads((ROOT/'data/transcription-repairs-20261207-124.json').read_text()))
# .129: original diagrams confirm each option's circled symbol or figure reference.
FIXES.update(json.loads((ROOT/'data/transcription-repairs-20261207-129.json').read_text()))
FIXES.update(json.loads((ROOT/'data/transcription-repairs-20261207-130.json').read_text()))
FIXES.update(json.loads((ROOT/'data/transcription-repairs-20261207-131.json').read_text()))
FIXES.update(json.loads((ROOT/'data/transcription-repairs-20261207-132.json').read_text()))
FIXES.update(json.loads((ROOT/'data/transcription-repairs-20261207-133.json').read_text()))

curated=json.loads((ROOT/'data/curated-explanations.json').read_text());summary={}
for slug,var in [('structure','officialBank'),('environment','environmentBank'),('law','lawBank'),('construction','constructionBank')]:
 combined=[]
 for year in range(97,115):
  path=ROOT/f'data/{year}-{slug}.json';bank=json.loads(path.read_text())
  for q in bank:
   if q['id'] in FIXES:q.update(FIXES[q['id']]);q['textStatus']='native';q['extractionIssues']=[];q['manualTranscription']=True
   if q['id']=='106-construction-26':
    page=fitz.open(ROOT/q['sourcePdf'])[q['sourcePage']-1]
    page.get_pixmap(matrix=fitz.Matrix(2,2),clip=fitz.Rect(47,125,581,376)).pil_save(ROOT/q['diagrams'][0]['src'],format='WEBP',lossless=True)
    q['diagrams'][0]['alt']='四個管線穿梁選項的結構示意圖與尺寸'
   if q['id']=='106-construction-08':q['options'][3]='鋼筋標示 Fy＝2800 kg/cm² 所指為鋼筋之降伏強度';q['manualTranscription']=True
   for field in ['question']:
    q[field]=re.sub(r'[\ue000-\uf8ff]', '〔原字見附圖〕', q[field])
   q['options']=[re.sub(r'[\ue000-\uf8ff]', '〔原字見附圖〕', text) for text in q['options']]
   if q['id'] in curated:
    item=curated[q['id']];
    if 'answerIndex' in item and item['answerIndex']!=q['answer']:
     raise ValueError(f'Official answer changed, recheck draft: {q["id"]}')
    if item.get('memoryTip'):q['memoryTip']=item['memoryTip']
    # Chapter tags and concise summaries are editorial overlays, never alter scoring.
    for field in ['chapter','chapterDetail','explanationSummary']:
     if item.get(field):q[field]=item[field]
    if item.get('batch'):q['explanationBatch']=item['batch']
    if item.get('regulation'):q['regulation']=item['regulation']
    q['solution']=item['solution'];q['optionExplanations']=item['optionExplanations'];q['explanationStatus']='draft'
    q['explanationSources']=[{'title':f'{year}年{q["subject"]}原題','url':q['sourcePdf'],'page':q['sourcePage'],'version':f'民國{year}年試卷'},{'title':'官方標準答案／更正表','url':q['answerSource'],'version':'使用者上傳答案表'}]+item.get('extraSources',[])
    if q['subject']!='營建法規與實務' and not item.get('regulation'):q['regulation']='本解析為基本觀念或理想力學模型之整理，非官方解答；未引用特定法規條號，工程設計仍須依適用規範核對。'
   combined.append(q)
  path.write_text(json.dumps(bank,ensure_ascii=False,indent=2))
 (ROOT/f'data/{slug}-bank.json').write_text(json.dumps(combined,ensure_ascii=False,indent=2))
 (ROOT/f'data/{slug}-bank.js').write_text('const '+var+' = '+json.dumps(combined,ensure_ascii=False)+';\n')
 (ROOT/f'data/{slug}-text-review.json').write_text(json.dumps([{'id':q['id'],'issues':q.get('extractionIssues',[])} for q in combined if q.get('textStatus')=='needs-review'],ensure_ascii=False,indent=2))
 summary[slug]={'total':len(combined),'native':sum(q.get('textStatus')=='native' for q in combined),'needsReview':sum(q.get('textStatus')=='needs-review' for q in combined),'withSolution':sum(bool(q.get('solution')) for q in combined),'withDiagram':sum(bool(q.get('diagrams')) for q in combined)}
(ROOT/'data/native-conversion-report.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2));print(json.dumps(summary,ensure_ascii=False))
