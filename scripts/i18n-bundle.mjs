export const LANG_OPTIONS_HTML = `<option value="en">EN · English</option>
<option value="zh">简体中文</option>
<option value="zh-TW">繁體中文</option>
<option value="ja">日本語</option>
<option value="ko">한국어</option>
<option value="es">Español</option>
<option value="de">Deutsch</option>
<option value="fr">Français</option>`;

export const I18N_JS_CONTENT = String.raw`(function () {
  const SUPPORTED = ['en', 'zh', 'zh-TW', 'ja', 'ko', 'es', 'de', 'fr'];

  // Key-based translations (used for [data-i18n] and JS dynamic helpers)
  const KEYS = {
    zh: {
      'nav.calc': '成本计算器',
      'nav.radar': '降价雷达',
      'nav.proposal': '免费提案 PDF',
      'nav.compare': '模型对比',
      'nav.workflows': 'Agent 场景',
      'nav.saas': 'SaaS 与支付费率',
      'hero.title': '精准测算 AI Agent API 真实成本与 SaaS 净毛利',
      'hero.lead': '大多数 Token 计算器都忽略了多轮 Agent 循环、精确 Prompt Cache 缓存读价、超长上下文涨价悬崖与支付通道扣点。一键模拟真实月账单、压测 5 倍重度用户亏损，并免费导出无水印客户提案 PDF。',
      'calc.model': '大模型选择（实时 API 定价）',
      'calc.live': '实时同步',
      'calc.users': '付费用户数 / 席位',
      'calc.runs': '单用户月均调用次数',
      'calc.turns': '单次任务 Agent 轮数',
      'calc.price': 'SaaS 月定价 ($/人/月)',
      'calc.inTok': '单轮输入 Tokens',
      'calc.outTok': '单轮输出 Tokens',
      'calc.cache': 'Prompt 缓存命中率',
      'calc.batchTitle': 'Batch 异步批处理模式（约 5 折）',
      'calc.batchSub': '适用于异步 pSEO、批量清洗与离线任务',
      'calc.pay': '支付通道 / Merchant of Record (MoR)',
      'kpi.api': '月度 LLM API 支出',
      'kpi.profit': '月度净毛利',
      'kpi.margin': 'SaaS 净毛利率',
      'kpi.marginSub': '扣除 API 与支付费率后',
      'kpi.power': '5 倍重度用户单客净利',
      'bar.margin': '净毛利',
      'bar.api': 'LLM API 成本',
      'bar.fee': '支付 / MoR 费率',
      'calc.savingsTitle': '智能省钱替代方案（切换年省）',
      'btn.csv': '下载 CSV 预算表（免费）',
      'btn.proposal': '生成免费无水印客户提案 PDF →',
      'nl.tag': '免费降价周报',
      'nl.title': '订阅每周大模型降价与毛利优化提醒',
      'nl.desc': '每周五一封精简邮件：哪些主力模型降价、新增超长上下文悬崖预警，以及高毛利路由搭配，绝无水文。',
      'nl.btn': '免费订阅',
      'aff.title': '推荐的 AI 降本与全球收款工具栈',
      'aff.sub': '高相关度开发者与计费基础设施 — 合作伙伴链接维持本站每日免费同步。',
      'wf.title': 'AI Agent 典型业务场景成本基准',
      'wf.sub': '内置 8 大高频生产级 AI 工作流的多轮单位经济测算模板。',
      'cmp.title': '热门大模型 API 成本一对一对比',
      'cmp.sub': '直观对比输入/输出单价、Prompt 缓存折扣与年度预算差额。',
      'sister.tag': '姐妹工具 · 支付与税费',
      'sister.title': 'MoRSwitch — 全球出海 SaaS 支付与 MoR 费率计算器',
      'sister.btn': '打开 MoRSwitch →',
      'dir.title': '实时大模型 API 定价全目录',
      'dir.search': '搜索模型或厂商（如 deepseek, gpt, qwen, claude）...',
      'dir.allProv': '全部厂商',
      'dir.allTier': '全部价格档位',
      'th.model': '模型',
      'th.in': '输入 / 1M',
      'th.out': '输出 / 1M',
      'th.blend': '综合均价 (3:1)',
      'th.cache': '缓存读价',
      'th.ctx': '上下文窗口',
      'th.tier': '档位',
      'prop.title': '免费白标 AI 成本与 SaaS 毛利客户提案工作台',
      'prop.lead': '一键生成高管级无水印 A4 预算与 5 倍重度用户压测 PDF 提案。100% 免费、无需注册、全程在本地浏览器运行。',
      'prop.s1': '1. 品牌与白标设置',
      'prop.agency': '你的公司 / 工作室名称',
      'prop.client': '甲方 / 客户名称',
      'prop.docTitle': '提案标题',
      'prop.color': '品牌主色',
      'prop.s2': '2. 业务负载参数',
      'prop.s3': '3. 免费导出无水印白标 PDF',
      'prop.print': '打印 / 保存为 A4 PDF（免费）',
      'prop.export': '导出 JSON',
      'prop.import': '导入 JSON',
      'prop.stack': '推荐生产落地工具栈：',
      'footer.terms': '使用条款',
      'footer.privacy': '隐私政策',
      'footer.disclosure': '联盟与广告披露',
      'dyn.newMargin': '切换后 SaaS 毛利率：',
      'dyn.saveYr': '年省 ',
      'dyn.lowestMsg': '当前模型已接近全库最低成本档位。',
      'dyn.showing': '显示',
      'dyn.of': '/',
      'dyn.matching': '个匹配模型',
      'dyn.freeBadge': '100% 免费 · 无水印'
    },
    'zh-TW': {
      'nav.calc': '成本計算器',
      'nav.radar': '降價雷達',
      'nav.proposal': '免費提案 PDF',
      'nav.compare': '模型對比',
      'nav.workflows': 'Agent 場景',
      'nav.saas': 'SaaS 與支付費率',
      'hero.title': '精準試算 AI Agent API 真實成本與 SaaS 淨毛利',
      'hero.lead': '多數 Token 計算器忽略了多輪 Agent 迴圈、精確 Prompt Cache 折扣、超長上下文漲價懸崖與金流扣點。即時模擬真實月支出、壓測 5 倍重度用戶虧損，並免費匯出無浮水印客戶提案 PDF。',
      'calc.model': '大模型選擇（即時 API 定價）',
      'calc.live': '每日同步',
      'calc.users': '付費用戶數 / 席位',
      'calc.runs': '單用戶月均呼叫次數',
      'calc.turns': '單次任務 Agent 輪數',
      'calc.price': 'SaaS 月定價 ($/人/月)',
      'calc.inTok': '單輪輸入 Tokens',
      'calc.outTok': '單輪輸出 Tokens',
      'calc.cache': 'Prompt 快取命中率',
      'calc.batchTitle': 'Batch 非同步批次模式（約 5 折）',
      'calc.batchSub': '適用於非同步 pSEO、批次整理與離線任務',
      'calc.pay': '金流通道 / Merchant of Record (MoR)',
      'kpi.api': '月度 LLM API 支出',
      'kpi.profit': '月度淨毛利',
      'kpi.margin': 'SaaS 淨毛利率',
      'kpi.marginSub': '扣除 API 與金流手續費後',
      'kpi.power': '5 倍重度用戶單客淨利',
      'bar.margin': '淨毛利',
      'bar.api': 'LLM API 成本',
      'bar.fee': '金流 / MoR 費率',
      'calc.savingsTitle': '智慧省錢替代方案（切換年省）',
      'btn.csv': '下載 CSV 預算表（免費）',
      'btn.proposal': '產生免費無浮水印客戶提案 PDF →',
      'nl.tag': '免費降價週報',
      'nl.title': '訂閱每週大模型降價與毛利優化提醒',
      'nl.desc': '每週五一封精簡郵件：追蹤主力模型降價、超長上下文漲價懸崖預警與高毛利路由搭配。',
      'nl.btn': '免費訂閱',
      'aff.title': '推薦的 AI 降本與全球收款工具棧',
      'aff.sub': '高相關度開發者與計費基礎設施 — 合作夥伴連結維持本站每日免費同步。',
      'wf.title': 'AI Agent 典型業務場景成本基準',
      'wf.sub': '內建 8 大高頻生產級 AI 工作流的多輪單位經濟試算模板。',
      'cmp.title': '熱門大模型 API 成本一對一對比',
      'cmp.sub': '直觀比較輸入/輸出單價、快取折扣與年度預算差額。',
      'sister.tag': '姊妹工具 · 支付與稅費',
      'sister.title': 'MoRSwitch — 全球出海 SaaS 支付與 MoR 費率計算器',
      'sister.btn': '開啟 MoRSwitch →',
      'dir.title': '即時大模型 API 定價全目錄',
      'dir.search': '搜尋模型或廠商（如 deepseek, gpt, qwen, claude）...',
      'dir.allProv': '全部廠商',
      'dir.allTier': '全部價格檔位',
      'th.model': '模型',
      'th.in': '輸入 / 1M',
      'th.out': '輸出 / 1M',
      'th.blend': '綜合均價 (3:1)',
      'th.cache': '快取讀價',
      'th.ctx': '上下文視窗',
      'th.tier': '檔位',
      'prop.title': '免費白標 AI 成本與 SaaS 毛利客戶提案工作台',
      'prop.lead': '一鍵產生高管級無浮水印 A4 預算與 5 倍重度用戶壓測 PDF 提案。完全免費、免註冊、本機瀏覽器執行。',
      'prop.s1': '1. 品牌與白標設定',
      'prop.agency': '您的公司 / 工作室名稱',
      'prop.client': '甲方 / 客戶名稱',
      'prop.docTitle': '提案標題',
      'prop.color': '品牌主色',
      'prop.s2': '2. 業務負載參數',
      'prop.s3': '3. 免費匯出無浮水印白標 PDF',
      'prop.print': '列印 / 另存 A4 PDF（免費）',
      'prop.export': '匯出 JSON',
      'prop.import': '匯入 JSON',
      'prop.stack': '推薦生產落地工具棧：',
      'footer.terms': '使用條款',
      'footer.privacy': '隱私權政策',
      'footer.disclosure': '聯盟與廣告揭露',
      'dyn.newMargin': '切換後 SaaS 毛利率：',
      'dyn.saveYr': '年省 ',
      'dyn.lowestMsg': '目前模型已接近全庫最低成本檔位。',
      'dyn.showing': '顯示',
      'dyn.of': '/',
      'dyn.matching': '個符合模型',
      'dyn.freeBadge': '100% 免費 · 無浮水印'
    },
    ja: {
      'nav.calc': 'コスト計算',
      'nav.radar': '値下げレーダー',
      'nav.proposal': '無料提案書 PDF',
      'nav.compare': 'モデル比較',
      'nav.workflows': 'Agent シナリオ',
      'nav.saas': 'SaaS・決済手数料',
      'hero.title': 'AIエージェント API コスト＆SaaS 粗利率シミュレーター',
      'hero.lead': 'マルチターン実行、Prompt Cache 割引、長文コンテキスト課金崖、決済手数料まで精密に試算。月次バーンや 5 倍ヘビーユーザー赤字耐性を検証し、透かしなしの提案書 PDF を無料で出力できます。',
      'calc.model': 'LLM モデル（リアルタイム API 価格）',
      'calc.live': '毎日更新',
      'calc.users': '有料ユーザー数 / シート',
      'calc.runs': '月間実行回数 / ユーザー',
      'calc.turns': '1 タスクあたりターン数',
      'calc.price': 'SaaS 月額料金 ($/月)',
      'calc.inTok': '入力トークン / ターン',
      'calc.outTok': '出力トークン / ターン',
      'calc.cache': 'Prompt キャッシュヒット率',
      'calc.batchTitle': 'Batch API モード（約 50% OFF）',
      'calc.batchSub': '非同期 pSEO・バッチ処理・夜間ジョブ向け',
      'calc.pay': '決済ゲートウェイ / MoR',
      'kpi.api': '月間 LLM API 費用',
      'kpi.profit': '月間粗利益',
      'kpi.margin': 'SaaS 粗利率',
      'kpi.marginSub': 'API・決済手数料控除後',
      'kpi.power': '5倍ヘビーユーザー単価純益',
      'bar.margin': '純粗利',
      'bar.api': 'LLM API 費用',
      'bar.fee': '決済 / MoR 手数料',
      'calc.savingsTitle': '低コスト代替モデル（年間節約額）',
      'btn.csv': 'CSV 予算表をダウンロード（無料）',
      'btn.proposal': '無料ホワイトレーベル提案書 PDF を作成 →',
      'nl.tag': '無料値下げニュースレター',
      'nl.title': '週次 LLM 値下げ＆粗利アラートを受け取る',
      'nl.desc': '毎週金曜に主要モデルの値下げ情報、長文課金崖の注意点、高粗利ルーティング例を簡潔にお届けします。',
      'nl.btn': '無料登録',
      'aff.title': 'おすすめの AI コスト削減＆グローバル決済スタック',
      'aff.sub': '実用性の高い開発・決済インフラ — パートナーリンクにより本サイトを無料運営しています。',
      'wf.title': 'AI エージェント実運用コストベンチマーク',
      'wf.sub': '主要 8 ワークフローのマルチターン単価・粗利テンプレート。',
      'cmp.title': '主要 LLM API コスト 1対1 比較',
      'cmp.sub': '入出力単価、キャッシュ割引、年間予算差を並べて確認。',
      'sister.tag': '姉妹ツール · 決済・税務',
      'sister.title': 'MoRSwitch — SaaS 決済＆MoR 手数料シミュレーター',
      'sister.btn': 'MoRSwitch を開く →',
      'dir.title': 'リアルタイム LLM API 価格一覧',
      'dir.search': 'モデル名・プロバイダーで検索（deepseek, gpt, qwen, claude）...',
      'dir.allProv': 'すべてのプロバイダー',
      'dir.allTier': 'すべての価格帯',
      'th.model': 'モデル',
      'th.in': '入力 / 1M',
      'th.out': '出力 / 1M',
      'th.blend': '加重平均 (3:1)',
      'th.cache': 'キャッシュ読込',
      'th.ctx': 'コンテキスト長',
      'th.tier': '価格帯',
      'prop.title': '無料ホワイトレーベル AI コスト提案書スタジオ',
      'prop.lead': 'クライアント・経営陣向けの透かしなし A4 提案書 PDF を無料生成。登録不要・ブラウザ完結。',
      'prop.s1': '1. ブランディング設定',
      'prop.agency': '自社 / スタジオ名',
      'prop.client': 'クライアント名',
      'prop.docTitle': '提案書タイトル',
      'prop.color': 'アクセントカラー',
      'prop.s2': '2. ワークロード設定',
      'prop.s3': '3. 無料ホワイトレーベル PDF 出力',
      'prop.print': 'A4 PDF として印刷 / 保存（無料）',
      'prop.export': 'JSON 出力',
      'prop.import': 'JSON 読込',
      'prop.stack': 'おすすめ本番スタック：',
      'footer.terms': '利用規約',
      'footer.privacy': 'プライバシー',
      'footer.disclosure': '広告・提携表記',
      'dyn.newMargin': '切替後の粗利率: ',
      'dyn.saveYr': '年間節約 ',
      'dyn.lowestMsg': '選択中のモデルはすでに最安クラスです。',
      'dyn.showing': '表示中',
      'dyn.of': '/',
      'dyn.matching': '件のモデル',
      'dyn.freeBadge': '完全無料 · 透かしなし'
    },
    ko: {
      'nav.calc': '비용 계산기',
      'nav.radar': '가격 인하 레이더',
      'nav.proposal': '무료 제안서 PDF',
      'nav.compare': '모델 비교',
      'nav.workflows': 'Agent 워크플로',
      'nav.saas': 'SaaS·결제 수수료',
      'hero.title': 'AI 에이전트 API 실제 비용 및 SaaS 순마진 계산기',
      'hero.lead': '멀티턴 루프, 프롬프트 캐시 할인, 롱 컨텍스트 가격 급등, 결제 수수료까지 정밀 시뮬레이션하세요. 5배 헤비 유저 적자 리스크를 점검하고 워터마크 없는 고객 제안서 PDF를 무료로 내보낼 수 있습니다.',
      'calc.model': 'LLM 모델 (실시간 API 요금)',
      'calc.live': '실시간 동기화',
      'calc.users': '유료 사용자 수 / 시트',
      'calc.runs': '사용자당 월 실행 횟수',
      'calc.turns': '실행당 에이전트 턴 수',
      'calc.price': 'SaaS 월 구독료 ($/월)',
      'calc.inTok': '턴당 입력 토큰',
      'calc.outTok': '턴당 출력 토큰',
      'calc.cache': '프롬프트 캐시 적중률',
      'calc.batchTitle': 'Batch API 모드 (약 50% 할인)',
      'calc.batchSub': '비동기 pSEO, 대량 처리 및 야간 작업용',
      'calc.pay': '결제 게이트웨이 / MoR',
      'kpi.api': '월간 LLM API 비용',
      'kpi.profit': '월간 순매출총이익',
      'kpi.margin': 'SaaS 매출총이익률',
      'kpi.marginSub': 'API 및 결제 수수료 공제 후',
      'kpi.power': '5배 헤비유저 인당 순이익',
      'bar.margin': '순마진',
      'bar.api': 'LLM API 비용',
      'bar.fee': '결제 / MoR 수수료',
      'calc.savingsTitle': '스마트 절감 대안 (연간 절약액)',
      'btn.csv': 'CSV 예산 다운로드 (무료)',
      'btn.proposal': '무료 화이트라벨 제안서 PDF 생성 →',
      'nl.tag': '무료 주간 가격 레이더',
      'nl.title': '주간 LLM 가격 인하 및 마진 알림 구독',
      'nl.desc': '매주 금요일 주요 모델 인하 소식, 롱 컨텍스트 구간 주의보, 고마진 라우팅 조합을 요약해 드립니다.',
      'nl.btn': '무료 구독',
      'aff.title': '추천 AI 비용 절감 및 글로벌 결제 스택',
      'aff.sub': '개발자 및 결제 인프라 파트너 링크를 통해 본 사이트를 무료로 운영합니다.',
      'wf.title': 'AI 에이전트 워크플로 비용 벤치마크',
      'wf.sub': '실무 빈도가 높은 8가지 AI 워크플로 단위 경제성 프리셋.',
      'cmp.title': '주요 LLM API 비용 1:1 비교',
      'cmp.sub': '입출력 단가, 캐시 할인 및 연간 예산 차이를 한눈에 비교하세요.',
      'sister.tag': '자매 도구 · 결제 및 세무',
      'sister.title': 'MoRSwitch — 글로벌 SaaS 결제·MoR 수수료 계산기',
      'sister.btn': 'MoRSwitch 열기 →',
      'dir.title': '실시간 LLM API 가격 디렉토리',
      'dir.search': '모델 또는 공급사 검색 (deepseek, gpt, qwen, claude)...',
      'dir.allProv': '전체 공급사',
      'dir.allTier': '전체 가격 티어',
      'th.model': '모델',
      'th.in': '입력 / 1M',
      'th.out': '출력 / 1M',
      'th.blend': '혼합 단가 (3:1)',
      'th.cache': '캐시 읽기',
      'th.ctx': '컨텍스트',
      'th.tier': '티어',
      'prop.title': '무료 화이트라벨 AI 비용 제안서 스튜디오',
      'prop.lead': '고객 및 경영진용 워터마크 없는 A4 PDF 예산 제안서를 무료로 만드세요. 회원가입 없이 브라우저에서 바로 실행됩니다.',
      'prop.s1': '1. 브랜딩 및 화이트라벨',
      'prop.agency': '에이전시 / 회사명',
      'prop.client': '고객사 / 수신인',
      'prop.docTitle': '제안서 제목',
      'prop.color': '브랜드 강조 색상',
      'prop.s2': '2. 워크로드 파라미터',
      'prop.s3': '3. 무료 화이트라벨 PDF 내보내기',
      'prop.print': 'A4 PDF 인쇄 / 저장 (무료)',
      'prop.export': 'JSON 내보내기',
      'prop.import': 'JSON 가져오기',
      'prop.stack': '추천 프로덕션 스택:',
      'footer.terms': '이용약관',
      'footer.privacy': '개인정보처리방침',
      'footer.disclosure': '제휴·광고 고지',
      'dyn.newMargin': '전환 시 SaaS 마진: ',
      'dyn.saveYr': '연간 절약 ',
      'dyn.lowestMsg': '현재 모델이 이미 최저가 구간에 가깝습니다.',
      'dyn.showing': '표시 중',
      'dyn.of': '/',
      'dyn.matching': '개 모델',
      'dyn.freeBadge': '100% 무료 · 워터마크 없음'
    },
    es: {
      'nav.calc': 'Calculadora',
      'nav.radar': 'Radar de Precios',
      'nav.proposal': 'Propuesta PDF Gratis',
      'nav.compare': 'Comparativas',
      'nav.workflows': 'Flujos Agent',
      'nav.saas': 'SaaS y MoR',
      'hero.title': 'Calcula el Costo Real de APIs de Agentes IA y Margen SaaS',
      'hero.lead': 'Simula bucles multi-turno, descuentos reales de Prompt Caching, saltos de precio por contexto largo y comisiones de pago. Prueba usuarios intensivos 5x y exporta propuestas PDF sin marca de agua gratis.',
      'calc.model': 'Modelo LLM (Precios API en Vivo)',
      'calc.live': 'En vivo',
      'calc.users': 'Usuarios de Pago',
      'calc.runs': 'Ejecuciones / Usuario / Mes',
      'calc.turns': 'Turnos de Agente / Ejecución',
      'calc.price': 'Precio SaaS ($/usuario/mes)',
      'calc.inTok': 'Tokens de Entrada / Turno',
      'calc.outTok': 'Tokens de Salida / Turno',
      'calc.cache': 'Tasa de Acierto de Caché',
      'calc.batchTitle': 'Modo Batch API (~50% Descuento)',
      'calc.batchSub': 'Para tareas asíncronas, pSEO y trabajos nocturnos',
      'calc.pay': 'Pasarela de Pago / Merchant of Record',
      'kpi.api': 'Gasto Mensual API LLM',
      'kpi.profit': 'Beneficio Bruto Mensual',
      'kpi.margin': 'Margen Bruto SaaS',
      'kpi.marginSub': 'Tras API y comisiones de pago',
      'kpi.power': 'Neto Usuario Intensivo 5x',
      'bar.margin': 'Margen Neto',
      'bar.api': 'Costo API LLM',
      'bar.fee': 'Comisiones Pago / MoR',
      'calc.savingsTitle': 'Alternativas de Ahorro (Ahorro Anual)',
      'btn.csv': 'Descargar Presupuesto CSV (Gratis)',
      'btn.proposal': 'Generar Propuesta PDF Gratis →',
      'nl.tag': 'RADAR SEMANAL GRATIS',
      'nl.title': 'Alertas Semanales de Bajadas de Precio LLM',
      'nl.desc': 'Un correo conciso cada viernes con bajadas de modelos, límites de contexto largo y pares de enrutamiento rentables.',
      'nl.btn': 'Suscribirse Gratis',
      'aff.title': 'Stack Recomendado para Reducir Costos IA y Pagos',
      'aff.sub': 'Infraestructura verificada: los enlaces de socios mantienen gratuitas nuestras tarifas diarias.',
      'wf.title': 'Benchmarks de Costos para Flujos de Agentes IA',
      'wf.sub': 'Plantillas reales de economía unitaria para 8 cargas de producción.',
      'cmp.title': 'Comparativas Directas de Precios API',
      'cmp.sub': 'Compara tarifas de entrada/salida, ahorro en caché y diferencia anual.',
      'sister.tag': 'HERRAMIENTA HERMANA · PAGOS E IMPUESTOS',
      'sister.title': 'MoRSwitch — Calculadora de Comisiones MoR y Pagos SaaS',
      'sister.btn': 'Abrir MoRSwitch →',
      'dir.title': 'Directorio de Precios API LLM en Vivo',
      'dir.search': 'Buscar modelo o proveedor (deepseek, gpt, qwen, claude)...',
      'dir.allProv': 'Todos los Proveedores',
      'dir.allTier': 'Todos los Niveles',
      'th.model': 'Modelo',
      'th.in': 'Entrada / 1M',
      'th.out': 'Salida / 1M',
      'th.blend': 'Mixto (3:1)',
      'th.cache': 'Lectura Caché',
      'th.ctx': 'Contexto',
      'th.tier': 'Nivel',
      'prop.title': 'Estudio Gratuito de Propuestas PDF Marca Blanca',
      'prop.lead': 'Genera propuestas A4 en PDF sin marca de agua para clientes o dirección. 100% gratis, sin registro y 100% local.',
      'prop.s1': '1. Marca Blanca',
      'prop.agency': 'Tu Agencia / Empresa',
      'prop.client': 'Cliente / Destinatario',
      'prop.docTitle': 'Título de la Propuesta',
      'prop.color': 'Color de Marca',
      'prop.s2': '2. Parámetros de Carga',
      'prop.s3': '3. Exportar PDF Marca Blanca Gratis',
      'prop.print': 'Imprimir / Guardar PDF A4 (Gratis)',
      'prop.export': 'Exportar JSON',
      'prop.import': 'Importar JSON',
      'prop.stack': 'Stack de Producción Recomendado:',
      'footer.terms': 'Términos',
      'footer.privacy': 'Privacidad',
      'footer.disclosure': 'Divulgación',
      'dyn.newMargin': 'Nuevo Margen SaaS: ',
      'dyn.saveYr': 'Ahorra ',
      'dyn.lowestMsg': 'Ya estás usando uno de los modelos más económicos.',
      'dyn.showing': 'Mostrando',
      'dyn.of': 'de',
      'dyn.matching': 'modelos',
      'dyn.freeBadge': '100% GRATIS · SIN MARCA DE AGUA'
    },
    de: {
      'nav.calc': 'Rechner',
      'nav.radar': 'Preisradar',
      'nav.proposal': 'Kostenloses PDF',
      'nav.compare': 'Vergleiche',
      'nav.workflows': 'Agent-Budgets',
      'nav.saas': 'SaaS & MoR',
      'hero.title': 'Echte KI-Agent API-Kosten & SaaS-Bruttomargen berechnen',
      'hero.lead': 'Simulieren Sie Multi-Turn-Loops, Prompt-Caching-Rabatte, Langkontext-Preissprünge und Zahlungsgebühren. Testen Sie 5x Power-User und exportieren Sie White-Label-PDF-Angebote kostenlos.',
      'calc.model': 'LLM-Modell (Live-API-Preise)',
      'calc.live': 'Live-Feed',
      'calc.users': 'Zahlende Nutzer / Sitze',
      'calc.runs': 'Läufe / Nutzer / Monat',
      'calc.turns': 'Agent-Turns / Lauf',
      'calc.price': 'SaaS-Preis ($/Nutzer/Mo)',
      'calc.inTok': 'Input-Tokens / Turn',
      'calc.outTok': 'Output-Tokens / Turn',
      'calc.cache': 'Prompt-Cache-Trefferquote',
      'calc.batchTitle': 'Batch-API-Modus (~50% Rabatt)',
      'calc.batchSub': 'Für asynchrone pSEO- und Nacht-Jobs',
      'calc.pay': 'Zahlungsanbieter / Merchant of Record',
      'kpi.api': 'Monatl. LLM-API-Kosten',
      'kpi.profit': 'Monatl. Nettorohertrag',
      'kpi.margin': 'SaaS-Bruttomarge',
      'kpi.marginSub': 'Nach API- & Zahlungsgebühren',
      'kpi.power': '5x Power-User Netto',
      'bar.margin': 'Nettomarge',
      'bar.api': 'LLM-API-Kosten',
      'bar.fee': 'Zahlungs- / MoR-Gebühren',
      'calc.savingsTitle': 'Spar-Alternativen (Jährliche Ersparnis)',
      'btn.csv': 'CSV-Budget herunterladen (Kostenlos)',
      'btn.proposal': 'Kostenloses Kunden-PDF erstellen →',
      'nl.tag': 'KOSTENLOSES WOCHEN-RADAR',
      'nl.title': 'Wöchentliche LLM-Preissenkungs-Alerts',
      'nl.desc': 'Jeden Freitag kompakt: welche Modelle günstiger wurden, Langkontext-Fallen und optimale Routing-Paare.',
      'nl.btn': 'Kostenlos abonnieren',
      'aff.title': 'Empfohlener Stack für KI- & Abrechnungskosten',
      'aff.sub': 'Partner-Links halten unsere täglichen Preis-Feeds kostenlos.',
      'wf.title': 'KI-Agent Workflow-Kosten-Benchmarks',
      'wf.sub': 'Vorkonfigurierte Unit-Economics für 8 typische Produktions-Workloads.',
      'cmp.title': 'Direkte Modell-Kostenvergleiche',
      'cmp.sub': 'Input/Output-Preise, Cache-Rabatte und Jahresdifferenzen im Vergleich.',
      'sister.tag': 'SCHWESTER-TOOL · ZAHLUNG & STEUERN',
      'sister.title': 'MoRSwitch — SaaS-Zahlungs- & MoR-Gebührenrechner',
      'sister.btn': 'MoRSwitch öffnen →',
      'dir.title': 'Live LLM-API-Preisverzeichnis',
      'dir.search': 'Modell oder Anbieter suchen (deepseek, gpt, qwen, claude)...',
      'dir.allProv': 'Alle Anbieter',
      'dir.allTier': 'Alle Preisstufen',
      'th.model': 'Modell',
      'th.in': 'Input / 1M',
      'th.out': 'Output / 1M',
      'th.blend': 'Mischpreis (3:1)',
      'th.cache': 'Cache-Lesen',
      'th.ctx': 'Kontext',
      'th.tier': 'Stufe',
      'prop.title': 'Kostenloses White-Label PDF-Angebotsstudio',
      'prop.lead': 'Erstellen Sie wasserzeichenfreie A4-PDF-Budgets für Kunden oder Management – 100% kostenlos und lokal im Browser.',
      'prop.s1': '1. Branding & White-Label',
      'prop.agency': 'Ihre Agentur / Firma',
      'prop.client': 'Kunde / Empfänger',
      'prop.docTitle': 'Angebotstitel',
      'prop.color': 'Markenfarbe',
      'prop.s2': '2. Workload-Parameter',
      'prop.s3': '3. Kostenloses White-Label PDF',
      'prop.print': 'Als A4-PDF drucken / speichern',
      'prop.export': 'JSON exportieren',
      'prop.import': 'JSON importieren',
      'prop.stack': 'Empfohlener Produktions-Stack:',
      'footer.terms': 'AGB',
      'footer.privacy': 'Datenschutz',
      'footer.disclosure': 'Hinweis',
      'dyn.newMargin': 'Neue SaaS-Marge: ',
      'dyn.saveYr': 'Spare ',
      'dyn.lowestMsg': 'Bereits eines der günstigsten Modelle im Katalog.',
      'dyn.showing': 'Zeige',
      'dyn.of': 'von',
      'dyn.matching': 'Modellen',
      'dyn.freeBadge': '100% KOSTENLOS · OHNE WASSERZEICHEN'
    },
    fr: {
      'nav.calc': 'Calculateur',
      'nav.radar': 'Radar Prix',
      'nav.proposal': 'PDF Gratuit',
      'nav.compare': 'Comparatifs',
      'nav.workflows': 'Budgets Agent',
      'nav.saas': 'SaaS & MoR',
      'hero.title': 'Calculez le Coût Réel des API Agents IA & Marges SaaS',
      'hero.lead': 'Simulez les boucles multi-tours, remises exactes de Prompt Caching, paliers de contexte long et frais de paiement. Testez les utilisateurs intensifs 5x et exportez des propositions PDF sans filigrane gratuitement.',
      'calc.model': 'Modèle LLM (Tarifs API en Direct)',
      'calc.live': 'En direct',
      'calc.users': 'Utilisateurs Payants',
      'calc.runs': 'Exécutions / Utilisateur / Mois',
      'calc.turns': 'Tours d’Agent / Exécution',
      'calc.price': 'Prix SaaS ($/utilisateur/mois)',
      'calc.inTok': 'Tokens Entrée / Tour',
      'calc.outTok': 'Tokens Sortie / Tour',
      'calc.cache': 'Taux de Succès Cache Prompt',
      'calc.batchTitle': 'Mode Batch API (~50% de Remise)',
      'calc.batchSub': 'Pour tâches asynchrones, pSEO et traitements de nuit',
      'calc.pay': 'Passerelle de Paiement / MoR',
      'kpi.api': 'Coût Mensuel API LLM',
      'kpi.profit': 'Marge Brute Mensuelle',
      'kpi.margin': 'Taux de Marge SaaS',
      'kpi.marginSub': 'Après API et frais de paiement',
      'kpi.power': 'Net Utilisateur Intensif 5x',
      'bar.margin': 'Marge Nette',
      'bar.api': 'Coût API LLM',
      'bar.fee': 'Frais Paiement / MoR',
      'calc.savingsTitle': 'Alternatives Économiques (Économie / An)',
      'btn.csv': 'Télécharger le Budget CSV (Gratuit)',
      'btn.proposal': 'Générer une Proposition PDF Gratuite →',
      'nl.tag': 'RADAR HEBDO GRATUIT',
      'nl.title': 'Alertes Hebdomadaires de Baisse de Prix LLM',
      'nl.desc': 'Chaque vendredi : baisses de tarifs, pièges de contexte long et paires de routage rentables.',
      'nl.btn': 'S’abonner Gratuitement',
      'aff.title': 'Stack Recommandé pour Réduire vos Coûts IA & Paiement',
      'aff.sub': 'Les liens partenaires financent la mise à jour quotidienne gratuite.',
      'wf.title': 'Benchmarks de Coûts des Workflows Agent IA',
      'wf.sub': 'Modèles prêts à l’emploi pour 8 scénarios de production.',
      'cmp.title': 'Comparatifs Directs de Coûts API',
      'cmp.sub': 'Comparez tarifs entrée/sortie, remises cache et écarts annuels.',
      'sister.tag': 'OUTIL SŒUR · PAIEMENT & TAXES',
      'sister.title': 'MoRSwitch — Calculateur de Frais Paiement SaaS & MoR',
      'sister.btn': 'Ouvrir MoRSwitch →',
      'dir.title': 'Annuaire des Tarifs API LLM en Direct',
      'dir.search': 'Rechercher modèle ou fournisseur (deepseek, gpt, qwen, claude)...',
      'dir.allProv': 'Tous les Fournisseurs',
      'dir.allTier': 'Tous les Niveaux',
      'th.model': 'Modèle',
      'th.in': 'Entrée / 1M',
      'th.out': 'Sortie / 1M',
      'th.blend': 'Mixte (3:1)',
      'th.cache': 'Lecture Cache',
      'th.ctx': 'Contexte',
      'th.tier': 'Niveau',
      'prop.title': 'Studio Gratuit de Propositions PDF Marque Blanche',
      'prop.lead': 'Créez des propositions PDF A4 sans filigrane pour vos clients. 100% gratuit, sans inscription et exécuté localement.',
      'prop.s1': '1. Marque Blanche',
      'prop.agency': 'Votre Agence / Entreprise',
      'prop.client': 'Client / Destinataire',
      'prop.docTitle': 'Titre de la Proposition',
      'prop.color': 'Couleur de Marque',
      'prop.s2': '2. Paramètres de Charge',
      'prop.s3': '3. Exporter le PDF Marque Blanche Gratuit',
      'prop.print': 'Imprimer / Enregistrer en PDF A4',
      'prop.export': 'Exporter JSON',
      'prop.import': 'Importer JSON',
      'prop.stack': 'Stack de Production Recommandé :',
      'footer.terms': 'Conditions',
      'footer.privacy': 'Confidentialité',
      'footer.disclosure': 'Transparence',
      'dyn.newMargin': 'Nouvelle Marge SaaS : ',
      'dyn.saveYr': 'Économisez ',
      'dyn.lowestMsg': 'Déjà parmi les modèles les moins chers du catalogue.',
      'dyn.showing': 'Affichage',
      'dyn.of': 'sur',
      'dyn.matching': 'modèles',
      'dyn.freeBadge': '100% GRATUIT · SANS FILIGRANE'
    }
  };

  // Exact-phrase translations covering ALL subpages (/price-drops/, /saas-margin/, /models/*, /compare/*, /workflows/*, /proposal/, /legal/)
  const PHRASES = {
    'Home': { zh: '首页', 'zh-TW': '首頁', ja: 'ホーム', ko: '홈', es: 'Inicio', de: 'Start', fr: 'Accueil' },
    'Models': { zh: '模型库', 'zh-TW': '模型庫', ja: 'モデル', ko: '모델', es: 'Modelos', de: 'Modelle', fr: 'Modèles' },
    'Comparisons': { zh: '模型对比', 'zh-TW': '模型對比', ja: '比較', ko: '비교', es: 'Comparativas', de: 'Vergleiche', fr: 'Comparatifs' },
    'Workflows': { zh: 'Agent 场景', 'zh-TW': 'Agent 場景', ja: 'ワークフロー', ko: '워크플로', es: 'Flujos', de: 'Workflows', fr: 'Workflows' },
    'LLM API Price Drop & New Release Radar': {
      zh: '大模型 API 降价与新模型发布雷达',
      'zh-TW': '大模型 API 降價與新模型發佈雷達',
      ja: 'LLM API 値下げ＆新モデルリリースレーダー',
      ko: 'LLM API 가격 인하 및 신규 출시 레이더',
      es: 'Radar de Bajadas de Precio y Nuevos Modelos LLM',
      de: 'LLM-API Preissenkungs- & Neuheiten-Radar',
      fr: 'Radar des Baisses de Prix et Nouveaux Modèles LLM'
    },
    'Track daily token price cuts, newly launched frontier & value models, and median market pricing across all four intelligence tiers. Bookmark or subscribe for Friday margin alerts.': {
      zh: '每日自动追踪 Token 降价动态、最新发布的旗舰与高性价比模型，以及四大智能档位的市场中位价格。建议收藏或订阅每周五毛利预警。',
      'zh-TW': '每日自動追蹤 Token 降價動態、最新發佈的旗艦與高性價比模型，以及四大智慧檔位的市場中位價格。建議收藏或訂閱每週五毛利預警。',
      ja: '毎日のトークン値下げ、最新フロンティア＆高コスパモデル、4価格帯の中央値を自動追跡。ブックマークまたは金曜アラート登録をおすすめします。',
      ko: '매일 토큰 가격 인하, 신규 플래그십·가성비 모델 및 4개 티어의 시장 중앙값을 추적합니다. 북마크하거나 금요일 마진 알림을 구독하세요.',
      es: 'Rastrea bajadas diarias de tokens, nuevos modelos y precios medianos en los cuatro niveles. Guarda esta página o suscríbete a las alertas del viernes.',
      de: 'Verfolgen Sie tägliche Token-Preissenkungen, neue Modelle und Medianpreise über alle vier Stufen. Jetzt speichern oder Freitags-Alerts abonnieren.',
      fr: 'Suivez les baisses quotidiennes de tarifs, les nouveaux modèles et les prix médians sur les quatre niveaux. Abonnez-vous aux alertes du vendredi.'
    },
    'Detected API Price Cuts (Historical Diff)': {
      zh: '已监测到的 API 降价记录（历史快照对比）',
      'zh-TW': '已監測到的 API 降價紀錄（歷史快照對比）',
      ja: '検出された API 値下げ（履歴差分）',
      ko: '감지된 API 가격 인하 (이력 비교)',
      es: 'Bajadas de Precio API Detectadas (Diferencia Histórica)',
      de: 'Erkannte API-Preissenkungen (Historischer Vergleich)',
      fr: 'Baisses de Prix API Détectées (Écart Historique)'
    },
    '15 Newest Paid API Models on the Market': {
      zh: '市场最新上线的 15 款付费 API 模型',
      'zh-TW': '市場最新上線的 15 款付費 API 模型',
      ja: '最新リリース有料 API モデル 15選',
      ko: '최신 출시 유료 API 모델 15선',
      es: 'Los 15 Modelos API de Pago Más Recientes',
      de: '15 Neueste Kostenpflichtige API-Modelle',
      fr: '15 Modèles API Payants les Plus Récents'
    },
    'Fresh endpoints sorted by provider launch timestamp — capture early-mover cost savings before competitors migrate.': {
      zh: '按厂商官方发布时间倒序排列 — 抢在竞争对手迁移前锁定新一代低价模型红利。',
      'zh-TW': '依廠商官方發佈時間倒序排列 — 搶在競爭對手遷移前鎖定新一代低價模型紅利。',
      ja: 'プロバイダーの公開日時順に表示 — 競合より先に最新モデルのコスト優位性を確保できます。',
      ko: '공급사 출시 시각 순으로 정렬 — 경쟁사보다 먼저 최신 저비용 모델의 이점을 확보하세요.',
      es: 'Ordenados por fecha de lanzamiento para aprovechar ahorros antes que tu competencia.',
      de: 'Sortiert nach Veröffentlichungsdatum — sichern Sie sich Kostenvorteile vor der Konkurrenz.',
      fr: 'Triés par date de sortie — profitez des baisses de coûts avant vos concurrents.'
    },
    'Model': { zh: '模型', 'zh-TW': '模型', ja: 'モデル', ko: '모델', es: 'Modelo', de: 'Modell', fr: 'Modèle' },
    'Previous Blended / 1M': { zh: '历史综合均价 / 1M', 'zh-TW': '歷史綜合均價 / 1M', ja: '旧加重平均 / 1M', ko: '이전 혼합가 / 1M', es: 'Mixto Anterior / 1M', de: 'Vorheriger Mischpreis / 1M', fr: 'Mixte Précédent / 1M' },
    'Current Blended / 1M': { zh: '当前综合均价 / 1M', 'zh-TW': '目前綜合均價 / 1M', ja: '現加重平均 / 1M', ko: '현재 혼합가 / 1M', es: 'Mixto Actual / 1M', de: 'Aktueller Mischpreis / 1M', fr: 'Mixte Actuel / 1M' },
    'Price Cut': { zh: '降价幅度', 'zh-TW': '降價幅度', ja: '値下げ率', ko: '인하율', es: 'Descuento', de: 'Preissenkung', fr: 'Baisse' },
    'Baseline Date': { zh: '基线日期', 'zh-TW': '基線日期', ja: '基準日', ko: '기준일', es: 'Fecha Base', de: 'Basisdatum', fr: 'Date de Référence' },
    'Launch Date': { zh: '发布日期', 'zh-TW': '發佈日期', ja: '公開日', ko: '출시일', es: 'Lanzamiento', de: 'Veröffentlichung', fr: 'Date de Sortie' },
    'Input / 1M': { zh: '输入 / 1M', 'zh-TW': '輸入 / 1M', ja: '入力 / 1M', ko: '입력 / 1M', es: 'Entrada / 1M', de: 'Input / 1M', fr: 'Entrée / 1M' },
    'Output / 1M': { zh: '输出 / 1M', 'zh-TW': '輸出 / 1M', ja: '出力 / 1M', ko: '출력 / 1M', es: 'Salida / 1M', de: 'Output / 1M', fr: 'Sortie / 1M' },
    'Blended (3:1)': { zh: '综合均价 (3:1)', 'zh-TW': '綜合均價 (3:1)', ja: '加重平均 (3:1)', ko: '혼합 단가 (3:1)', es: 'Mixto (3:1)', de: 'Mischpreis (3:1)', fr: 'Mixte (3:1)' },
    'Cache Read': { zh: '缓存读价', 'zh-TW': '快取讀價', ja: 'キャッシュ読込', ko: '캐시 읽기', es: 'Lectura Caché', de: 'Cache-Lesen', fr: 'Lecture Cache' },
    'Context': { zh: '上下文', 'zh-TW': '上下文', ja: 'コンテキスト', ko: '컨텍스트', es: 'Contexto', de: 'Kontext', fr: 'Contexte' },
    'Tier': { zh: '档位', 'zh-TW': '檔位', ja: '価格帯', ko: '티어', es: 'Nivel', de: 'Stufe', fr: 'Niveau' },
    'INPUT / 1M TOKENS': { zh: '输入 / 百万 Tokens', 'zh-TW': '輸入 / 百萬 Tokens', ja: '入力 / 100万トークン', ko: '입력 / 100만 토큰', es: 'ENTRADA / 1M TOKENS', de: 'INPUT / 1M TOKENS', fr: 'ENTRÉE / 1M TOKENS' },
    'OUTPUT / 1M TOKENS': { zh: '输出 / 百万 Tokens', 'zh-TW': '輸出 / 百萬 Tokens', ja: '出力 / 100万トークン', ko: '출력 / 100만 토큰', es: 'SALIDA / 1M TOKENS', de: 'OUTPUT / 1M TOKENS', fr: 'SORTIE / 1M TOKENS' },
    'PROMPT CACHE READ': { zh: 'Prompt 缓存读价', 'zh-TW': 'Prompt 快取讀價', ja: 'キャッシュ読込', ko: '캐시 읽기 단가', es: 'LECTURA CACHÉ', de: 'CACHE-LESEPREIS', fr: 'LECTURE CACHE' },
    'BLENDED 3:1 RATE': { zh: '综合 3:1 均价', 'zh-TW': '綜合 3:1 均價', ja: '3:1 加重平均', ko: '3:1 혼합 단가', es: 'TARIFA MIXTA 3:1', de: 'MISCHPREIS 3:1', fr: 'TARIF MIXTE 3:1' },
    'AI SaaS Unit Economics: Payment & Merchant of Record Fee Calculator': {
      zh: 'AI SaaS 单位经济模型：全球支付与 MoR 费率联合计算器',
      'zh-TW': 'AI SaaS 單位經濟模型：全球支付與 MoR 費率聯合計算器',
      ja: 'AI SaaS ユニットエコノミクス：決済＆MoR 手数料シミュレーター',
      ko: 'AI SaaS 단위 경제성: 결제 및 MoR 수수료 통합 계산기',
      es: 'Economía Unitaria AI SaaS: Calculadora de Comisiones MoR',
      de: 'KI-SaaS Unit Economics: Zahlungs- & MoR-Gebührenrechner',
      fr: 'Économie Unitaire AI SaaS : Calculateur de Frais Paiement & MoR'
    },
    'True Per-Transaction Fee Comparison Across SaaS Price Tiers': {
      zh: '各 SaaS 订阅价位单笔真实扣费对比',
      'zh-TW': '各 SaaS 訂閱價位單筆真實扣費對比',
      ja: 'SaaS プラン価格帯別 1取引あたり実質手数料比較',
      ko: 'SaaS 요금제별 건당 실제 결제 수수료 비교',
      es: 'Comparativa Real de Comisiones por Transacción según Precio',
      de: 'Echter Gebührenvergleich pro Transaktion nach Preisstufe',
      fr: 'Comparatif Réel des Frais par Transaction selon le Tarif'
    },
    'Combined LLM Token + Payment Fee Simulator': {
      zh: '大模型 Token 成本 + 支付通道费率联合模拟器',
      'zh-TW': '大模型 Token 成本 + 金流費率聯合模擬器',
      ja: 'LLM トークン＋決済手数料 統合シミュレーター',
      ko: 'LLM 토큰 + 결제 수수료 통합 시뮬레이터',
      es: 'Simulador Combinado de Tokens LLM y Comisiones de Pago',
      de: 'Kombinierter LLM-Token- & Zahlungsgebühren-Simulator',
      fr: 'Simulateur Combiné Tokens LLM + Frais de Paiement'
    },
    'Monthly Plan': { zh: '月度套餐', 'zh-TW': '月度方案', ja: '月額プラン', ko: '월간 플랜', es: 'Plan Mensual', de: 'Monatsplan', fr: 'Forfait Mensuel' },
    'Frequently Asked Questions': { zh: '常见问题解答', 'zh-TW': '常見問題解答', ja: 'よくある質問', ko: '자주 묻는 질문', es: 'Preguntas Frecuentes', de: 'Häufig gestellte Fragen', fr: 'Questions Fréquentes' },
    'Real-World Monthly Cost Across 8 Agent Workloads': { zh: '8 大真实 Agent 业务场景月度成本测算', 'zh-TW': '8 大真實 Agent 業務場景月度成本試算', ja: '8つの実践エージェント運用別 月額コスト', ko: '8가지 실전 에이전트 워크로드별 월 비용', es: 'Costo Mensual Real en 8 Flujos de Agentes', de: 'Reale Monatskosten für 8 Agent-Workloads', fr: 'Coût Mensuel Réel sur 8 Workflows Agent' },
    'Annual Savings Across 8 Real Agent Workflows': { zh: '8 大真实 Agent 场景年度省钱对比', 'zh-TW': '8 大真實 Agent 場景年度省錢對比', ja: '8つのエージェント運用別 年間節約額', ko: '8가지 에이전트 워크로드별 연간 절감액', es: 'Ahorro Anual en 8 Flujos Reales de Agentes', de: 'Jährliche Ersparnis über 8 Agent-Workloads', fr: 'Économies Annuelles sur 8 Workflows Réels' },
    'Recommended 80/20 Hybrid Routing Strategy': { zh: '推荐的 80/20 混合分级路由策略', 'zh-TW': '推薦的 80/20 混合分級路由策略', ja: '推奨 80/20 ハイブリッドルーティング戦略', ko: '권장 80/20 하이브리드 라우팅 전략', es: 'Estrategia Recomendada de Enrutamiento Híbrido 80/20', de: 'Empfohlene 80/20 Hybrid-Routing-Strategie', fr: 'Stratégie Recommandée de Routage Hybride 80/20' },
    'Simulate Custom Traffic for This Pair': { zh: '按你的真实业务流量模拟这组模型对比', 'zh-TW': '依您的真實業務流量模擬這組模型對比', ja: 'カスタムトラフィックでこの2モデルを試算', ko: '내 트래픽으로 이 모델 조합 시뮬레이션', es: 'Simula tu Tráfico Personalizado para este Par', de: 'Eigenen Traffic für dieses Paar simulieren', fr: 'Simulez Votre Trafic pour cette Paire' },
    'Engineering Cost-Optimization Playbook': { zh: '工程级降本增效实操清单', 'zh-TW': '工程級降本增效實操清單', ja: 'エンジニアリング向けコスト最適化プレイブック', ko: '엔지니어링 비용 최적화 플레이북', es: 'Guía de Optimización de Costos de Ingeniería', de: 'Engineering-Leitfaden zur Kostenoptimierung', fr: 'Guide Technique d’Optimisation des Coûts' },
    'Gross Revenue': { zh: '月度总营收', 'zh-TW': '月度總營收', ja: '月間総売上', ko: '월 총매출', es: 'Ingresos Brutos', de: 'Bruttoumsatz', fr: 'Revenu Brut' },
    'LLM API Spend': { zh: 'LLM API 支出', 'zh-TW': 'LLM API 支出', ja: 'LLM API 費用', ko: 'LLM API 지출', es: 'Gasto API LLM', de: 'LLM-API-Kosten', fr: 'Coût API LLM' },
    'Payment Fees': { zh: '支付通道费', 'zh-TW': '金流手續費', ja: '決済手数料', ko: '결제 수수료', es: 'Comisiones Pago', de: 'Zahlungsgebühren', fr: 'Frais Paiement' },
    'Net Margin': { zh: '净毛利率', 'zh-TW': '淨毛利率', ja: '純粗利率', ko: '순마진율', es: 'Margen Neto', de: 'Nettomarge', fr: 'Marge Nette' },
    '1. Cohort Stress-Test (Average vs. Heavy Power Users)': { zh: '1. 用户分群压力测试（普通用户 vs 重度用户）', 'zh-TW': '1. 用戶分群壓力測試（普通用戶 vs 重度用戶）', ja: '1. コホート別ストレステスト（通常 vs ヘビーユーザー）', ko: '1. 코호트 스트레스 테스트 (일반 vs 헤비 유저)', es: '1. Prueba de Estrés por Cohorte (Medio vs Intensivo)', de: '1. Kohorten-Stresstest (Durchschnitt vs. Power-User)', fr: '1. Test de Résistance par Cohorte (Moyen vs Intensif)' },
    '2. Recommended 80/20 Hybrid Routing Cost-Down Options': { zh: '2. 推荐 80/20 混合路由降本方案', 'zh-TW': '2. 推薦 80/20 混合路由降本方案', ja: '2. 推奨 80/20 ハイブリッドルーティング削減案', ko: '2. 권장 80/20 하이브리드 라우팅 절감안', es: '2. Opciones de Reducción con Enrutamiento Híbrido 80/20', de: '2. Empfohlene 80/20 Hybrid-Routing-Sparoptionen', fr: '2. Options de Réduction par Routage Hybride 80/20' },
    'Usage Tier': { zh: '使用强度档位', 'zh-TW': '使用強度檔位', ja: '利用区分', ko: '사용 강도', es: 'Nivel de Uso', de: 'Nutzungsstufe', fr: 'Niveau d’Usage' },
    'API Cost / User': { zh: '单客 API 成本', 'zh-TW': '單客 API 成本', ja: 'API 費用 / 人', ko: '인당 API 비용', es: 'API / Usuario', de: 'API / Nutzer', fr: 'API / Utilisateur' },
    'Pay Fee / User': { zh: '单客支付费', 'zh-TW': '單客金流費', ja: '決済費 / 人', ko: '인당 결제 수수료', es: 'Pago / Usuario', de: 'Gebühr / Nutzer', fr: 'Frais / Utilisateur' },
    'Net Profit / User': { zh: '单客净利', 'zh-TW': '單客淨利', ja: '純利益 / 人', ko: '인당 순이익', es: 'Neto / Usuario', de: 'Netto / Nutzer', fr: 'Net / Utilisateur' },
    'Margin': { zh: '毛利率', 'zh-TW': '毛利率', ja: '粗利率', ko: '마진율', es: 'Margen', de: 'Marge', fr: 'Marge' },
    'Status': { zh: '状态', 'zh-TW': '狀態', ja: '状態', ko: '상태', es: 'Estado', de: 'Status', fr: 'Statut' },
    'Profitable': { zh: '盈利', 'zh-TW': '盈利', ja: '黒字', ko: '수익', es: 'Rentable', de: 'Profitabel', fr: 'Rentable' },
    'Loss-Making': { zh: '亏损', 'zh-TW': '虧損', ja: '赤字', ko: '적자', es: 'Con Pérdidas', de: 'Defizitär', fr: 'Déficitaire' },
    'Terms of Use, Privacy Policy & Affiliate Disclosure': { zh: '使用条款、隐私政策与联盟披露', 'zh-TW': '使用條款、隱私權政策與聯盟揭露', ja: '利用規約・プライバシーポリシー・広告表記', ko: '이용약관, 개인정보처리방침 및 제휴 고지', es: 'Términos de Uso, Privacidad y Divulgación de Afiliados', de: 'Nutzungsbedingungen, Datenschutz & Affiliate-Hinweis', fr: 'Conditions d’Utilisation, Confidentialité et Transparence' },
    '1. Terms of Use': { zh: '1. 使用条款', 'zh-TW': '1. 使用條款', ja: '1. 利用規約', ko: '1. 이용약관', es: '1. Términos de Uso', de: '1. Nutzungsbedingungen', fr: '1. Conditions d’Utilisation' },
    '2. Privacy Policy': { zh: '2. 隐私政策', 'zh-TW': '2. 隱私權政策', ja: '2. プライバシーポリシー', ko: '2. 개인정보처리방침', es: '2. Política de Privacidad', de: '2. Datenschutzerklärung', fr: '2. Politique de Confidentialité' },
    '3. Affiliate & Advertising Disclosure': { zh: '3. 联盟与广告披露', 'zh-TW': '3. 聯盟與廣告揭露', ja: '3. アフィリエイト・広告表記', ko: '3. 제휴 및 광고 고지', es: '3. Divulgación de Afiliados y Publicidad', de: '3. Affiliate- & Werbehinweis', fr: '3. Divulgation d’Affiliation et Publicité' },
    'Terms of Use': { zh: '使用条款', 'zh-TW': '使用條款', ja: '利用規約', ko: '이용약관', es: 'Términos de Uso', de: 'Nutzungsbedingungen', fr: 'Conditions d’Utilisation' },
    'Privacy Policy': { zh: '隐私政策', 'zh-TW': '隱私權政策', ja: 'プライバシーポリシー', ko: '개인정보처리방침', es: 'Política de Privacidad', de: 'Datenschutz', fr: 'Confidentialité' },
    'Affiliate & Ad Disclosure': { zh: '联盟与广告披露', 'zh-TW': '聯盟與廣告揭露', ja: '広告・提携表記', ko: '제휴·광고 고지', es: 'Divulgación', de: 'Affiliate-Hinweis', fr: 'Transparence' },
    'Route Models Cheaper →': { zh: '低价聚合路由 →', 'zh-TW': '低價聚合路由 →', ja: '低コストでルーティング →', ko: '저비용 모델 라우팅 →', es: 'Enrutar más Barato →', de: 'Günstiger routen →', fr: 'Router Moins Cher →' },
    'Monitor Live Token Spend →': { zh: '监控实时 Token 消耗 →', 'zh-TW': '監控即時 Token 消耗 →', ja: 'トークン消費を監視 →', ko: '실시간 토큰 비용 추적 →', es: 'Monitorear Gasto →', de: 'Token-Kosten überwachen →', fr: 'Suivre les Coûts →' },
    'Switch to Lower MoR Fees →': { zh: '切换更低 MoR 费率 →', 'zh-TW': '切換更低 MoR 費率 →', ja: '低手数料 MoR へ切替 →', ko: '저수수료 MoR 전환 →', es: 'Cambiar a Menor MoR →', de: 'Zu günstigerem MoR →', fr: 'Passer à un MoR moins cher →' },
    'Estimate Self-Hosted GPUs →': { zh: '测算自建 GPU 成本 →', 'zh-TW': '試算自建 GPU 成本 →', ja: 'GPU 自前運用を試算 →', ko: '자체 GPU 비용 추정 →', es: 'Estimar GPUs Propios →', de: 'Self-Hosted GPU prüfen →', fr: 'Estimer les GPU Dédiés →' },
    'Sort: Newest First': { zh: '排序：最新发布', 'zh-TW': '排序：最新發佈', ja: '並び替え: 新着順', ko: '정렬: 최신순', es: 'Orden: Más Recientes', de: 'Sortieren: Neueste', fr: 'Trier : Plus Récents' },
    'Sort: Cheapest Blended': { zh: '排序：综合价最低', 'zh-TW': '排序：綜合價最低', ja: '並び替え: 最安順', ko: '정렬: 최저가순', es: 'Orden: Más Baratos', de: 'Sortieren: Günstigste', fr: 'Trier : Moins Chers' },
    'Sort: Most Expensive': { zh: '排序：综合价最高', 'zh-TW': '排序：綜合價最高', ja: '並び替え: 高い順', ko: '정렬: 최고가순', es: 'Orden: Más Caros', de: 'Sortieren: Teuerste', fr: 'Trier : Plus Chers' },
    'Sort: Largest Context': { zh: '排序：上下文最大', 'zh-TW': '排序：上下文最大', ja: '並び替え: コンテキスト長順', ko: '정렬: 컨텍스트 큰순', es: 'Orden: Mayor Contexto', de: 'Sortieren: Größter Kontext', fr: 'Trier : Plus Grand Contexte' },
    'A4 Print-Ready PDF Generator': { zh: 'A4 打印级 PDF 生成器', 'zh-TW': 'A4 列印級 PDF 產生器', ja: 'A4 印刷対応 PDF 生成', ko: 'A4 인쇄용 PDF 생성기', es: 'Generador PDF A4 Listo para Imprimir', de: 'A4-Druckfertiger PDF-Generator', fr: 'Générateur PDF A4 Prêt à Imprimer' },
    'Price Drop & New Releases Radar': { zh: '降价与新模型雷达', 'zh-TW': '降價與新模型雷達', ja: '値下げ＆新着レーダー', ko: '가격 인하·신규 레이더', es: 'Radar de Precios y Lanzamientos', de: 'Preis- & Neuheiten-Radar', fr: 'Radar Prix & Nouveautés' },
    'Client Proposal PDF Studio': { zh: '免费白标提案 PDF 工作台', 'zh-TW': '免費白標提案 PDF 工作台', ja: '無料提案書 PDF スタジオ', ko: '무료 제안서 PDF 스튜디오', es: 'Estudio de Propuestas PDF', de: 'PDF-Angebotsstudio', fr: 'Studio Propositions PDF' },
    'SaaS Margin & MoR Fees': { zh: 'SaaS 毛利与 MoR 费率', 'zh-TW': 'SaaS 毛利與 MoR 費率', ja: 'SaaS 粗利＆MoR 手数料', ko: 'SaaS 마진 및 MoR 수수료', es: 'Margen SaaS y Comisiones MoR', de: 'SaaS-Marge & MoR-Gebühren', fr: 'Marge SaaS & Frais MoR' },
    'Legal & Policies': { zh: '条款与政策', 'zh-TW': '條款與政策', ja: '規約・ポリシー', ko: '약관 및 정책', es: 'Legal y Políticas', de: 'Rechtliches', fr: 'Mentions Légales' },
    '2026 MoR Migration Guide': { zh: '2026 MoR 迁移指南', 'zh-TW': '2026 MoR 遷移指南', ja: '2026年 MoR 移行ガイド', ko: '2026 MoR 이전 가이드', es: 'Guía de Migración MoR 2026', de: 'MoR-Migrationsguide 2026', fr: 'Guide Migration MoR 2026' },
    '100% Free Tool · Partner & Ad Compliance': { zh: '100% 免费工具 · 联盟与广告合规', 'zh-TW': '100% 免費工具 · 聯盟與廣告合規', ja: '完全無料ツール · 提携・広告表記', ko: '100% 무료 도구 · 제휴·광고 준수', es: 'Herramienta 100% Gratis · Cumplimiento', de: '100% Kostenlos · Compliance', fr: 'Outil 100% Gratuit · Conformité' },
    'Includes Stripe\'s stacked international card, Billing, and Tax overhead vs flat-rate and tiered MoRs.': { zh: '包含 Stripe 叠加国际卡、订阅计费与税费模块后的真实扣点，对比一口价与阶梯 MoR 平台。', 'zh-TW': '包含 Stripe 疊加國際卡、訂閱計費與稅費後的真實扣點，對比一口價 MoR。', ja: 'Stripe の海外カード・Billing・Tax 加算込みの実質コストと MoR 各社を比較。', ko: 'Stripe의 해외 카드·Billing·Tax 누적 수수료와 MoR 플랫폼을 직접 비교합니다.', es: 'Incluye recargos acumulados de Stripe frente a MoRs de tarifa plana.', de: 'Inkl. Stripes Auslands-, Billing- & Tax-Gebühren im Vergleich zu MoRs.', fr: 'Inclut les surcharges cumulées de Stripe face aux MoR à tarif fixe.' },
    'Switch the payment provider dropdown inside the calculator to watch real net profit change live.': { zh: '在下方计算器中切换支付通道下拉框，实时查看净毛利变化。', 'zh-TW': '在下方計算器切換金流通道下拉選單，即時查看淨毛利變化。', ja: '計算機内の決済プロバイダーを切り替えて純利益の変化をリアルタイム確認。', ko: '계산기에서 결제 공급사를 변경하며 실제 순이익 변화를 실시간 확인하세요.', es: 'Cambia el proveedor de pago en la calculadora para ver el beneficio neto en vivo.', de: 'Wechseln Sie den Zahlungsanbieter im Rechner, um den Nettogewinn live zu sehen.', fr: 'Changez le prestataire de paiement dans le calculateur pour voir l’impact en direct.' }
  };

  // Pattern-based translators for dynamic pSEO strings across all 93 pages
  const PATTERNS = [
    {
      re: /^Synced ([0-9-]+)$/,
      map: { zh: '同步于 $1', 'zh-TW': '同步於 $1', ja: '同期 $1', ko: '동기화 $1', es: 'Sincronizado $1', de: 'Stand $1', fr: 'Synchro $1' }
    },
    {
      re: /^Tracking (\d+) Models Daily$/,
      map: { zh: '每日追踪 $1 个模型', 'zh-TW': '每日追蹤 $1 個模型', ja: '毎日 $1 モデルを追跡', ko: '매일 $1개 모델 추적', es: 'Rastreando $1 Modelos al Día', de: 'Täglich $1 Modelle erfasst', fr: '$1 Modèles Suivis par Jour' }
    },
    {
      re: /^Archive Since ([0-9-]+) \((\d+)d\)$/,
      map: { zh: '历史归档始于 $1 ($2天)', 'zh-TW': '歷史歸檔始於 $1 ($2天)', ja: 'アーカイブ開始 $1 ($2日)', ko: '아카이브 시작 $1 ($2일)', es: 'Archivo desde $1 ($2d)', de: 'Archiv seit $1 ($2T)', fr: 'Archive depuis $1 ($2j)' }
    },
    {
      re: /^(\d+) Live Paid Models$/,
      map: { zh: '$1 个实时付费模型', 'zh-TW': '$1 個即時付費模型', ja: '$1 有料モデル対応', ko: '$1개 실시간 유료 모델', es: '$1 Modelos de Pago en Vivo', de: '$1 Live-Bezahlmodelle', fr: '$1 Modèles Payants en Direct' }
    },
    {
      re: /^(\d+) Exact Cache Rates$/,
      map: { zh: '$1 个精确缓存读价', 'zh-TW': '$1 個精確快取讀價', ja: '$1 件の正確なキャッシュ価格', ko: '$1개 정확한 캐시 요금', es: '$1 Tarifas Exactas de Caché', de: '$1 Exakte Cache-Preise', fr: '$1 Tarifs Cache Exacts' }
    },
    {
      re: /^(\d+) Long-Context Price Cliffs Tracked$/,
      map: { zh: '已追踪 $1 个超长上下文涨价悬崖', 'zh-TW': '已追蹤 $1 個超長上下文漲價懸崖', ja: '$1 件の長文コンテキスト課金崖を追跡', ko: '$1개 롱 컨텍스트 가격 급등 구간 추적', es: '$1 Límites de Contexto Largo Rastreados', de: '$1 Langkontext-Preissprünge erfasst', fr: '$1 Paliers de Contexte Long Suivis' }
    },
    {
      re: /^ultra-value Tier \((\d+)\)$/i,
      map: { zh: '超值档 ($1)', 'zh-TW': '超值檔 ($1)', ja: '超コスパ帯 ($1)', ko: '초저가 티어 ($1)', es: 'Nivel Ultra-Económico ($1)', de: 'Ultra-Value-Stufe ($1)', fr: 'Niveau Ultra-Éco ($1)' }
    },
    {
      re: /^value Tier \((\d+)\)$/i,
      map: { zh: '性价比档 ($1)', 'zh-TW': '性價比檔 ($1)', ja: 'バリュー帯 ($1)', ko: '가성비 티어 ($1)', es: 'Nivel Económico ($1)', de: 'Value-Stufe ($1)', fr: 'Niveau Valeur ($1)' }
    },
    {
      re: /^balanced Tier \((\d+)\)$/i,
      map: { zh: '均衡主力档 ($1)', 'zh-TW': '均衡主力檔 ($1)', ja: 'バランス帯 ($1)', ko: '밸런스 티어 ($1)', es: 'Nivel Equilibrado ($1)', de: 'Ausgewogene Stufe ($1)', fr: 'Niveau Équilibré ($1)' }
    },
    {
      re: /^frontier Tier \((\d+)\)$/i,
      map: { zh: '旗舰推理档 ($1)', 'zh-TW': '旗艦推理檔 ($1)', ja: 'フロンティア帯 ($1)', ko: '플래그십 티어 ($1)', es: 'Nivel Frontier ($1)', de: 'Frontier-Stufe ($1)', fr: 'Niveau Frontier ($1)' }
    },
    {
      re: /^Median blended \/ 1M · Range (.+)$/,
      map: { zh: '中位综合价 / 1M · 区间 $1', 'zh-TW': '中位綜合價 / 1M · 區間 $1', ja: '中央値 / 1M · 範囲 $1', ko: '중앙 혼합가 / 1M · 범위 $1', es: 'Mediana mixta / 1M · Rango $1', de: 'Median / 1M · Spanne $1', fr: 'Médiane / 1M · Plage $1' }
    },
    {
      re: /^Compared against archive baseline \((.+)\)\.$/,
      map: { zh: '对比历史快照基线（$1）。', 'zh-TW': '對比歷史快照基線（$1）。', ja: 'アーカイブ基準日（$1）との比較。', ko: '아카이브 기준일($1) 대비 비교.', es: 'Comparado con la línea base del archivo ($1).', de: 'Verglichen mit Archiv-Basis ($1).', fr: 'Comparé à la référence d’archive ($1).' }
    },
    {
      re: /^Daily historical archiving started on ([0-9-]+) \((\d+) snapshot day.*recorded so far\)\..*$/,
      map: {
        zh: '每日历史价格归档始于 $1（当前已记录 $2 天快照）。随着每日定时任务在 data/history/ 中持续累积快照，所有降幅 ≥3% 的模型降价都会自动展示于此。',
        'zh-TW': '每日歷史價格歸檔始於 $1（目前已紀錄 $2 天快照）。隨著每日排程持續累積快照，所有降幅 ≥3% 的降價都會自動顯示於此。',
        ja: '日次価格アーカイブは $1 に開始しました（現在 $2 日分記録）。毎日の自動同期で 3% 以上の値下げが自動検出・表示されます。',
        ko: '일간 가격 아카이빙은 $1에 시작되었습니다(현재 $2일 기록). 매일 자동 수집으로 3% 이상 가격 인하 시 여기에 자동 표시됩니다.',
        es: 'El archivo histórico diario comenzó el $1 ($2 día registrado). A medida que se acumulen capturas diarias, toda bajada ≥3% aparecerá aquí automáticamente.',
        de: 'Die tägliche Preisarchivierung startete am $1 ($2 Tag erfasst). Sobald tägliche Snapshots vorliegen, erscheint hier automatisch jede Preissenkung ab 3%.',
        fr: 'L’archivage quotidien a débuté le $1 ($2 jour enregistré). Toute baisse de prix ≥3% apparaîtra ici automatiquement au fil des captures.'
      }
    },
    {
      re: /^Live LLM API Pricing Directory \((\d+) Models\)$/,
      map: { zh: '实时大模型 API 定价全目录（$1 个模型）', 'zh-TW': '即時大模型 API 定價全目錄（$1 個模型）', ja: 'リアルタイム LLM API 価格一覧（$1 モデル）', ko: '실시간 LLM API 가격 디렉토리 ($1개 모델)', es: 'Directorio de Precios API LLM ($1 Modelos)', de: 'Live LLM-API-Preisverzeichnis ($1 Modelle)', fr: 'Annuaire Tarifs API LLM ($1 Modèles)' }
    },
    {
      re: /^(.+) API Pricing & Cost Calculator$/,
      map: { zh: '$1 API 定价与成本计算器', 'zh-TW': '$1 API 定價與成本計算器', ja: '$1 API 価格＆コスト計算機', ko: '$1 API 요금 및 비용 계산기', es: 'Calculadora de Precios API de $1', de: '$1 API-Preis- & Kostenrechner', fr: 'Calculateur de Coût API $1' }
    },
    {
      re: /^(.+) vs (.+): API Cost & Margin Comparison$/,
      map: { zh: '$1 对比 $2：API 成本与毛利拆解', 'zh-TW': '$1 對比 $2：API 成本與毛利拆解', ja: '$1 vs $2：API コスト＆粗利比較', ko: '$1 vs $2: API 비용 및 마진 비교', es: '$1 vs $2: Comparativa de Costos API y Margen', de: '$1 vs. $2: API-Kosten- & Margenvergleich', fr: '$1 vs $2 : Comparatif Coût API et Marge' }
    },
    {
      re: /^Interactive (.+) Monthly Cost & SaaS Margin Simulator$/,
      map: { zh: '$1 月度成本与 SaaS 毛利交互模拟器', 'zh-TW': '$1 月度成本與 SaaS 毛利互動模擬器', ja: '$1 月間コスト＆SaaS 粗利シミュレーター', ko: '$1 월간 비용 및 SaaS 마진 시뮬레이터', es: 'Simulador Interactivo de Costo Mensual de $1', de: 'Interaktiver Monatskosten-Simulator für $1', fr: 'Simulateur Interactif de Coût Mensuel $1' }
    },
    {
      re: /^Compare (.+) Head-to-Head$/,
      map: { zh: '$1 一对一横向对比', 'zh-TW': '$1 一對一橫向對比', ja: '$1 の 1対1 比較', ko: '$1 1:1 비교', es: 'Comparar $1 Frente a Frente', de: '$1 im Direktvergleich', fr: 'Comparer $1 en Face-à-Face' }
    },
    {
      re: /^Lower-Cost Alternatives to (.+)$/,
      map: { zh: '$1 的更低成本替代方案', 'zh-TW': '$1 的更低成本替代方案', ja: '$1 の低コスト代替モデル', ko: '$1 저비용 대안 모델', es: 'Alternativas Más Baratas a $1', de: 'Günstigere Alternativen zu $1', fr: 'Alternatives Moins Chères à $1' }
    },
    {
      re: /^(\d+)x Usage Cohort$/,
      map: { zh: '$1 倍用量用户', 'zh-TW': '$1 倍用量用戶', ja: '$1倍利用コホート', ko: '$1배 사용량 코호트', es: 'Cohorte de Uso $1x', de: '$1x Nutzungskohorte', fr: 'Cohorte d’Usage $1x' }
    },
    {
      re: /^Effective: ([0-9-]+)$/,
      map: { zh: '生效日期：$1', 'zh-TW': '生效日期：$1', ja: '発効日: $1', ko: '시행일: $1', es: 'Vigente: $1', de: 'Gültig ab: $1', fr: 'En vigueur : $1' }
    },
    {
      re: /^Price Drop & New Releases Radar$/,
      map: { zh: '降价与新模型雷达', 'zh-TW': '降價與新模型雷達', ja: '値下げ＆新着レーダー', ko: '가격 인하·신규 레이더', es: 'Radar de Precios y Lanzamientos', de: 'Preis- & Neuheiten-Radar', fr: 'Radar Prix & Nouveautés' }
    },
    {
      re: /^(.+) saves (\$.+\/yr)$/,
      map: { zh: '$1 年省 $2', 'zh-TW': '$1 年省 $2', ja: '$1 で $2 節約', ko: '$1 연간 $2 절약', es: '$1 ahorra $2', de: '$1 spart $2', fr: '$1 économise $2' }
    }
  ];

  function getLang() {
    return window.__TM_LANG__ || 'en';
  }

  function t(key, fallback) {
    const lang = getLang();
    if (lang === 'en') return fallback;
    return (KEYS[lang] && KEYS[lang][key]) || fallback;
  }

  function translateRawText(raw, lang) {
    if (lang === 'en') return raw;
    const trimmed = raw.trim();
    if (!trimmed) return raw;
    if (PHRASES[trimmed] && PHRASES[trimmed][lang]) {
      return raw.replace(trimmed, PHRASES[trimmed][lang]);
    }
    for (let i = 0; i < PATTERNS.length; i++) {
      const p = PATTERNS[i];
      if (p.re.test(trimmed) && p.map[lang]) {
        return raw.replace(trimmed, trimmed.replace(p.re, p.map[lang]));
      }
    }
    return raw;
  }

  function translateBreadcrumb(el, lang) {
    el.childNodes.forEach((node) => {
      if (node.nodeType === 3) {
        if (node.__enOrig === undefined) node.__enOrig = node.nodeValue;
        const orig = node.__enOrig;
        if (lang === 'en') {
          node.nodeValue = orig;
        } else {
          const m = orig.match(/^(\s*\/\s*)(.+?)(\s*)$/);
          if (m) node.nodeValue = m[1] + translateRawText(m[2], lang) + m[3];
        }
      }
    });
  }

  function translateElementFallback(el, lang) {
    if (el.hasAttribute('data-i18n')) return;
    if (el.classList.contains('breadcrumb')) {
      translateBreadcrumb(el, lang);
      return;
    }
    if (el.children.length > 0 && !el.matches('td[colspan]')) return;
    if (el.dataset.enOrig === undefined) {
      el.dataset.enOrig = el.textContent;
    }
    const orig = el.dataset.enOrig;
    const next = lang === 'en' ? orig : translateRawText(orig, lang);
    if (el.textContent !== next) {
      el.textContent = next;
    }
  }

  let applying = false;

  function applyI18n(lang, emitEvent = true) {
    const valid = SUPPORTED.includes(lang) ? lang : 'en';
    applying = true;
    window.__TM_LANG__ = valid;
    try { localStorage.setItem('tm_lang', valid); } catch {}
    document.documentElement.lang = valid === 'zh' ? 'zh-CN' : valid;
    const sel = document.getElementById('lang-switch');
    if (sel && sel.value !== valid) sel.value = valid;

    // 1. Explicit [data-i18n] nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (el.dataset.enText === undefined) el.dataset.enText = el.textContent;
      const key = el.getAttribute('data-i18n');
      const next = valid === 'en' ? el.dataset.enText : (KEYS[valid]?.[key] || el.dataset.enText);
      if (el.textContent !== next) el.textContent = next;
    });

    // 2. Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute('placeholder') || '';
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', valid === 'en' ? el.dataset.enPh : (KEYS[valid]?.[key] || el.dataset.enPh));
    });

    // 3. Whole-page phrase & pattern coverage across all 93 subpages
    document.querySelectorAll('header span, header a, main h1, main h2, main h3, main p, main th, main td, main span, main a, main button, main div, main option, footer a').forEach((el) => {
      if (el.closest('script, style, code')) return;
      translateElementFallback(el, valid);
    });

    applying = false;
    if (emitEvent) {
      window.dispatchEvent(new Event('tm:langchange'));
    }
  }

  function initI18n() {
    const qsLang = new URLSearchParams(window.location.search).get('lang');
    let saved = 'en';
    try { saved = localStorage.getItem('tm_lang') || 'en'; } catch {}
    const initial = SUPPORTED.includes(qsLang) ? qsLang : (SUPPORTED.includes(saved) ? saved : 'en');
    const sel = document.getElementById('lang-switch');
    sel?.addEventListener('change', (e) => applyI18n(e.target.value, true));
    applyI18n(initial, true);

    // Watch dynamic calculator/table DOM updates and keep translated
    let timer = null;
    const obs = new MutationObserver(() => {
      if (applying || getLang() === 'en') return;
      clearTimeout(timer);
      timer = setTimeout(() => applyI18n(getLang(), false), 30);
    });
    const mainEl = document.querySelector('main');
    if (mainEl) obs.observe(mainEl, { childList: true, subtree: true });
  }

  window.__TM_I18N__ = { t, getLang, applyI18n, initI18n };
})();
`;
