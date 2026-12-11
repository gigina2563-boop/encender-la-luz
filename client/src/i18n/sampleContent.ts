import type { LocaleCode, RegionCode } from "../../../shared/types";

export interface LocalizedRegionProfile {
  companyName: string;
  companyTagline: string;
  headquarters: string;
  industryLabel: string;
}

export const LOCALIZED_REGION_PROFILES: Record<
  LocaleCode,
  Record<RegionCode, LocalizedRegionProfile>
> = {
  en: {
    us: {
      companyName: "Northline Industrial Systems",
      companyTagline: "Control software and field telemetry for North American manufacturers.",
      headquarters: "408 Congress Ave, Suite 600, Austin, TX 78701, USA",
      industryLabel: "B2B Industrial Software",
    },
    jp: {
      companyName: "Kuroda Systems Integration",
      companyTagline: "Core enterprise systems, cloud migration, and dedicated engineering teams in Tokyo.",
      headquarters: "2-14-8 Toranomon, Minato-ku, Tokyo 105-0001, Japan",
      industryLabel: "Enterprise Systems Integrator",
    },
    ae: {
      companyName: "Meridian Gulf Advisory",
      companyTagline: "Operational infrastructure, regulatory setup, and digital transformation across the GCC.",
      headquarters: "Gate Village Building 8, Level 4, DIFC, Dubai, UAE",
      industryLabel: "Regional Corporate Advisory",
    },
  },
  ja: {
    us: {
      companyName: "Northline Industrial Systems（米国・オースティン）",
      companyTagline: "北米製造業向けの設備テレメトリ・工場制御ソフトウェアを開発。",
      headquarters: "米国テキサス州オースティン Congress Ave 408",
      industryLabel: "B2B 産業ソフトウェア",
    },
    jp: {
      companyName: "黒田システム統合株式会社",
      companyTagline: "基幹システム刷新・クラウド移行・新卒／中途採用を推進する東京の独立系SIer。",
      headquarters: "東京都港区虎ノ門 2-14-8",
      industryLabel: "エンタープライズ SI（コーポレートサイト・採用サイト）",
    },
    ae: {
      companyName: "Meridian Gulf Advisory（UAE・ドバイ）",
      companyTagline: "湾岸諸国（GCC）での法人設立・税務運用・経営インフラ整備を支援。",
      headquarters: "アラブ首長国連邦 ドバイ DIFC ゲートビレッジ8号館 4階",
      industryLabel: "中東・GCC 法人アドバイザリー",
    },
  },
  "zh-CN": {
    us: {
      companyName: "Northline 工业系统",
      companyTagline: "面向北美制造企业的产线遥测与工业控制软件。",
      headquarters: "美国德克萨斯州奥斯汀 Congress Ave 408 号 600 室",
      industryLabel: "B2B 工业软件",
    },
    jp: {
      companyName: "黑田系统集成株式会社",
      companyTagline: "专注企业核心系统重构、云端迁移与东京直签研发团队。",
      headquarters: "日本东京都港区虎之门 2-14-8",
      industryLabel: "企业级系统集成商",
    },
    ae: {
      companyName: "Meridian 海湾企业咨询",
      companyTagline: "服务海湾六国（GCC）的企业架构落地、跨境税务与运营数字化。",
      headquarters: "阿联酋迪拜国际金融中心（DIFC）Gate Village 8 号楼 4 层",
      industryLabel: "中东区域企业咨询",
    },
  },
  "zh-TW": {
    us: {
      companyName: "Northline 工業系統",
      companyTagline: "專為北美製造業者打造的產線遙測與工業控制軟體。",
      headquarters: "美國德州奧斯汀 Congress Ave 408 號 600 室",
      industryLabel: "B2B 工業軟體",
    },
    jp: {
      companyName: "黑田系統整合株式會社",
      companyTagline: "專注企業核心系統現代化、雲端移轉與東京專責研發團隊。",
      headquarters: "日本東京都港區虎之門 2-14-8",
      industryLabel: "企業系統整合商",
    },
    ae: {
      companyName: "Meridian 海灣企業顧問",
      companyTagline: "協助海灣六國（GCC）企業完成法規設立、跨國稅務與數位營運轉型。",
      headquarters: "阿聯杜拜 DIFC Gate Village 8 號樓 4 樓",
      industryLabel: "區域企業顧問",
    },
  },
  "zh-HK": {
    us: {
      companyName: "Northline 工業系統",
      companyTagline: "面向北美製造業的產線遙測及工業控制軟件。",
      headquarters: "美國德州奧斯汀 Congress Ave 408 號 600 室",
      industryLabel: "B2B 工業軟件",
    },
    jp: {
      companyName: "黑田系統整合株式會社",
      companyTagline: "專注企業核心系統升級、雲端遷移及東京直屬工程團隊。",
      headquarters: "日本東京都港區虎之門 2-14-8",
      industryLabel: "企業系統整合商",
    },
    ae: {
      companyName: "Meridian 海灣企業顧問",
      companyTagline: "支援海灣地區（GCC）企業架構設立、稅務合規及營運數碼化。",
      headquarters: "阿聯酋杜拜 DIFC Gate Village 8 號樓 4 樓",
      industryLabel: "區域企業顧問",
    },
  },
  ko: {
    us: {
      companyName: "노스라인 인더스트리얼 시스템즈",
      companyTagline: "북미 제조 기업을 위한 설비 텔레메트리 및 현장 제어 소프트웨어.",
      headquarters: "미국 텍사스주 오스틴 Congress Ave 408, Suite 600",
      industryLabel: "B2B 산업용 소프트웨어",
    },
    jp: {
      companyName: "구로다 시스템 통합 주식회사",
      companyTagline: "도쿄 기반 엔터프라이즈 핵심 시스템 현대화 및 클라우드 전환 전문 SI.",
      headquarters: "일본 도쿄도 미나토구 도라노몬 2-14-8",
      industryLabel: "엔터프라이즈 시스템 통합(SI)",
    },
    ae: {
      companyName: "메리디안 걸프 어드바이저리",
      companyTagline: "걸프 지역(GCC) 법인 설립, 세무 운영 및 디지털 전환 자문.",
      headquarters: "아랍에미리트 두바이 DIFC 게이트 빌리지 8동 4층",
      industryLabel: "중동 지역 기업 자문",
    },
  },
  "pt-BR": {
    us: {
      companyName: "Northline Industrial Systems",
      companyTagline: "Software de controle e telemetria industrial para fabricantes na América do Norte.",
      headquarters: "408 Congress Ave, Suite 600, Austin, TX, EUA",
      industryLabel: "Software Industrial B2B",
    },
    jp: {
      companyName: "Kuroda Systems Integration",
      companyTagline: "Modernização de sistemas corporativos, migração em nuvem e equipes dedicadas em Tóquio.",
      headquarters: "2-14-8 Toranomon, Minato-ku, Tóquio, Japão",
      industryLabel: "Integradora de Sistemas Corporativos",
    },
    ae: {
      companyName: "Meridian Gulf Advisory",
      companyTagline: "Estruturação regulatória, operações financeiras e transformação digital no Golfo (GCC).",
      headquarters: "Gate Village Building 8, Nível 4, DIFC, Dubai, EAU",
      industryLabel: "Consultoria Corporativa Regional",
    },
  },
  "es-ES": {
    us: {
      companyName: "Northline Industrial Systems",
      companyTagline: "Software de control y telemetría de planta para fabricantes norteamericanos.",
      headquarters: "408 Congress Ave, Suite 600, Austin, TX, EE. UU.",
      industryLabel: "Software Industrial B2B",
    },
    jp: {
      companyName: "Kuroda Systems Integration",
      companyTagline: "Sistemas empresariales críticos, migración a la nube y equipos de ingeniería en Tokio.",
      headquarters: "2-14-8 Toranomon, Minato-ku, Tokio, Japón",
      industryLabel: "Integrador de Sistemas Empresariales",
    },
    ae: {
      companyName: "Meridian Gulf Advisory",
      companyTagline: "Infraestructura operativa, implantación regulatoria y transformación digital en el CCG.",
      headquarters: "Gate Village Building 8, Planta 4, DIFC, Dubái, EAU",
      industryLabel: "Consultoría Corporativa Regional",
    },
  },
  "es-LA": {
    us: {
      companyName: "Northline Industrial Systems",
      companyTagline: "Software de control y telemetría industrial para plantas en Norteamérica.",
      headquarters: "408 Congress Ave, Suite 600, Austin, TX, EE. UU.",
      industryLabel: "Software Industrial B2B",
    },
    jp: {
      companyName: "Kuroda Systems Integration",
      companyTagline: "Modernización de sistemas críticos, migración en la nube y equipos técnicos en Tokio.",
      headquarters: "2-14-8 Toranomon, Minato-ku, Tokio, Japón",
      industryLabel: "Integración de Sistemas Corporativos",
    },
    ae: {
      companyName: "Meridian Gulf Advisory",
      companyTagline: "Estructuración corporativa, operaciones fiscales y transformación digital en el Golfo.",
      headquarters: "Gate Village Building 8, Piso 4, DIFC, Dubái, EAU",
      industryLabel: "Asesoría Corporativa Regional",
    },
  },
};

export interface LocalizedSampleFields {
  title?: string;
  summary?: string;
  turnaround?: string;
  deliverables?: string[];
  industry?: string;
  problem?: string;
  execution?: string;
  primaryMetricCount?: string;
  secondaryMetricPct?: string;
  outcomeSummary?: string;
  department?: string;
  employmentType?: string;
  workMode?: string;
  hiringTrack?: string;
  roleTitle?: string;
  tenure?: string;
  quote?: string;
  storyBody?: string;
  category?: string;
  body?: string;
}

/**
 * Localized labels for common terms (departments, employment types, categories, tracks)
 * plus rich localized overrides for key sample items across all 9 languages.
 */
const TERM_MAP: Record<LocaleCode, Record<string, string>> = {
  en: {},
  ja: {
    Engineering: "エンジニアリング",
    "Client Delivery": "クライアント導入支援",
    Product: "プロダクト",
    Commercial: "法人営業・事業開発",
    Operations: "運用・セキュリティ",
    People: "人事・採用",
    Advisory: "アドバイザリー",
    "Finance Advisory": "財務・税務アドバイザリー",
    "Full-time": "正社員",
    Contract: "業務委託",
    Hybrid: "ハイブリッド勤務",
    Remote: "フルリモート",
    "On-site": "出社勤務",
    Experienced: "中途採用",
    "Mid-Career": "中途採用",
    "New Graduate": "新卒採用",
    "Early Career": "第二新卒・若手",
    Compliance: "セキュリティ・認証",
    Expansion: "拠点拡大",
    Recruitment: "新卒・中途採用",
    Company: "企業情報",
    Briefing: "レポート",
    Events: "イベント",
  },
  "zh-CN": {
    Engineering: "研发工程",
    "Client Delivery": "客户交付",
    Product: "产品设计",
    Commercial: "商务拓展",
    Operations: "运维与安全",
    People: "人才与招聘",
    Advisory: "企业咨询",
    "Finance Advisory": "财务与税务咨询",
    "Full-time": "全职",
    Contract: "合同制",
    Hybrid: "混合办公",
    Remote: "远程办公",
    "On-site": "现场办公",
    Experienced: "社会招聘",
    "Mid-Career": "社会招聘",
    "New Graduate": "校园招聘",
    "Early Career": "初级岗位",
    Compliance: "安全合规",
    Expansion: "业务扩张",
    Recruitment: "招聘动态",
    Company: "公司公告",
    Briefing: "行业简报",
    Events: "活动回顾",
  },
  "zh-TW": {
    Engineering: "研發工程",
    "Client Delivery": "客戶交付",
    Product: "產品設計",
    Commercial: "商務拓展",
    Operations: "維運與資安",
    People: "人才招募",
    Advisory: "企業顧問",
    "Finance Advisory": "財務與稅務顧問",
    "Full-time": "全職",
    Contract: "約聘",
    Hybrid: "混合辦公",
    Remote: "遠端辦公",
    "On-site": "現場辦公",
    Experienced: "經驗職缺",
    "Mid-Career": "轉職招募",
    "New Graduate": "應屆畢業生",
    "Early Career": "初階職缺",
    Compliance: "資安合規",
    Expansion: "據點拓展",
    Recruitment: "招募動態",
    Company: "企業公告",
    Briefing: "專題簡報",
    Events: "活動紀要",
  },
  "zh-HK": {
    Engineering: "研發工程",
    "Client Delivery": "客戶交付",
    Product: "產品設計",
    Commercial: "商務拓展",
    Operations: "營運及保安",
    People: "人才招聘",
    Advisory: "企業顧問",
    "Finance Advisory": "財務及稅務顧問",
    "Full-time": "全職",
    Contract: "合約制",
    Hybrid: "混合辦公",
    Remote: "遙距工作",
    "On-site": "辦公室工作",
    Experienced: "經驗職位",
    "Mid-Career": "在職招聘",
    "New Graduate": "應屆畢業生",
    "Early Career": "初級職位",
    Compliance: "合規審計",
    Expansion: "業務擴展",
    Recruitment: "招聘消息",
    Company: "公司動態",
    Briefing: "專題簡報",
    Events: "活動回顧",
  },
  ko: {
    Engineering: "엔지니어링",
    "Client Delivery": "고객 구축",
    Product: "프로덕트",
    Commercial: "비즈니스 개발",
    Operations: "운영 및 보안",
    People: "인재 채용",
    Advisory: "기업 자문",
    "Finance Advisory": "재무·세무 자문",
    "Full-time": "정규직",
    Contract: "계약직",
    Hybrid: "하이브리드",
    Remote: "원격 근무",
    "On-site": "현장 근무",
    Experienced: "경력",
    "Mid-Career": "경력 채용",
    "New Graduate": "신입 채용",
    "Early Career": "주니어",
    Compliance: "보안 인증",
    Expansion: "거점 확장",
    Recruitment: "채용 공지",
    Company: "회사 소식",
    Briefing: "리포트",
    Events: "행사",
  },
  "pt-BR": {
    Engineering: "Engenharia",
    "Client Delivery": "Entrega ao Cliente",
    Product: "Produto",
    Commercial: "Comercial",
    Operations: "Operações",
    People: "Pessoas e Talento",
    Advisory: "Consultoria",
    "Finance Advisory": "Consultoria Financeira",
    "Full-time": "Tempo integral",
    Contract: "Contrato",
    Hybrid: "Híbrido",
    Remote: "Remoto",
    "On-site": "Presencial",
    Experienced: "Pleno / Sênior",
    "Mid-Career": "Profissionais Experientes",
    "New Graduate": "Recém-formados",
    "Early Career": "Início de Carreira",
    Compliance: "Conformidade",
    Expansion: "Expansão",
    Recruitment: "Recrutamento",
    Company: "Empresa",
    Briefing: "Guia Técnico",
    Events: "Eventos",
  },
  "es-ES": {
    Engineering: "Ingeniería",
    "Client Delivery": "Entrega a Clientes",
    Product: "Producto",
    Commercial: "Comercial",
    Operations: "Operaciones",
    People: "Talento",
    Advisory: "Consultoría",
    "Finance Advisory": "Asesoría Financiera",
    "Full-time": "Jornada completa",
    Contract: "Contrato mercantil",
    Hybrid: "Híbrido",
    Remote: "Remoto",
    "On-site": "Presencial",
    Experienced: "Con experiencia",
    "Mid-Career": "Profesionales",
    "New Graduate": "Recién titulados",
    "Early Career": "Inicio profesional",
    Compliance: "Cumplimiento",
    Expansion: "Expansión",
    Recruitment: "Selección",
    Company: "Empresa",
    Briefing: "Informe",
    Events: "Eventos",
  },
  "es-LA": {
    Engineering: "Ingeniería",
    "Client Delivery": "Entrega a Clientes",
    Product: "Producto",
    Commercial: "Comercial",
    Operations: "Operaciones",
    People: "Talento",
    Advisory: "Asesoría",
    "Finance Advisory": "Asesoría Financiera",
    "Full-time": "Tiempo completo",
    Contract: "Contrato",
    Hybrid: "Híbrido",
    Remote: "Remoto",
    "On-site": "Presencial",
    Experienced: "Con experiencia",
    "Mid-Career": "Experiencia media",
    "New Graduate": "Recién egresados",
    "Early Career": "Nivel inicial",
    Compliance: "Cumplimiento",
    Expansion: "Expansión",
    Recruitment: "Talento",
    Company: "Empresa",
    Briefing: "Guía",
    Events: "Eventos",
  },
};

const SAMPLE_KEY_OVERRIDES: Partial<
  Record<LocaleCode, Record<string, LocalizedSampleFields>>
> = {
  ja: {
    "us-srv-1": {
      title: "工場テレメトリ・PLC 統合基盤",
      summary: "稼働中の製造ラインを止めずに Siemens・Rockwell 等の制御機器を監査可能なクラウド基盤へ接続します。",
      turnaround: "6〜8週間",
      deliverables: [
        "エッジゲートウェイ設計とプロトコル変換",
        "稼働中ラインへの無停止センサー連携",
        "サブ秒ログ付きの異常検知アラート",
      ],
    },
    "us-srv-2": {
      title: "複数拠点 ERP・在庫同期",
      summary: "倉庫在庫、調達リードタイム、出荷計画を統合し、現場責任者が正確な実数で判断できる環境を構築します。",
      turnaround: "8〜12週間",
      deliverables: [
        "SAP・NetSuite 向け双方向連携コネクタ",
        "拠点別ロール権限と監査ログ",
        "現場向け導入手順書と運用トレーニング",
      ],
    },
    "us-srv-3": {
      title: "レガシー業務ソフト刷新",
      summary: "老朽化したオンプレミス配車・点検ツールを、SLA監視付きの保守しやすいWebアプリへ刷新します。",
      turnaround: "10〜14週間",
      deliverables: [
        "並行検証を含む段階的移行計画",
        "PC・現場タブレット対応のレスポンシブ画面",
        "自動テスト整備と運用引き継ぎドキュメント",
      ],
    },
    "jp-srv-1": {
      title: "基幹システム刷新・クラウド移行",
      summary: "会計・物流・受発注の基幹システムをデータ欠損ゼロで高可用クラウド環境へ段階移行します。",
      turnaround: "3〜6ヶ月",
      deliverables: [
        "現行アーキテクチャ診断とリスク整理",
        "並行稼働検証を伴う AWS / Azure 段階移行",
        "24時間監視・日本語運用ランブック整備",
      ],
    },
    "jp-srv-2": {
      title: "法人向け B2B 受発注ポータル構築",
      summary: "FAX や表計算に依存した受発注業務を、取引先・営業拠点が迷わず使えるモバイル対応Webポータルへ刷新します。",
      turnaround: "8〜12週間",
      deliverables: [
        "取引先別単価・承認ワークフロー実装",
        "請求書 PDF 自動発行と EDI 連携",
        "営業拠点向けの導入説明会と定着支援",
      ],
    },
    "jp-srv-3": {
      title: "セキュリティ統制・ISMS 準拠支援",
      summary: "法人調達基準および ISO 27001 要件を満たす認証基盤、権限管理、監査証跡を実装します。",
      turnaround: "4〜6週間",
      deliverables: [
        "SSO 統合と最小権限ロール設計",
        "CI/CD での自動脆弱性検査パイプライン",
        "取引先監査向けの証跡パッケージ作成",
      ],
    },
    "ae-srv-1": {
      title: "GCC 市場進出・法人設立支援",
      summary: "UAE本土・DIFC・ADGM・サウジアラビアでの事業許認可、法人口座準備、ガバナンス体制を一貫構築します。",
      turnaround: "4〜6週間",
      deliverables: [
        "UAE・サウジ各法域の許認可比較レポート",
        "商業ライセンス申請および定款・株主書類整備",
        "法人口座開設向け審査資料一式の作成",
      ],
    },
    "ae-srv-2": {
      title: "クロスボーダー財務・UAE法人税運用",
      summary: "UAE法人税申告体制、多通貨資金管理、グループ月次決算の標準化を湾岸拠点全体で実装します。",
      turnaround: "6〜8週間",
      deliverables: [
        "連邦税務庁（FTA）申告カレンダーと内部統制",
        "複数法人間の勘定科目統一",
        "経営陣向け月次連結レポート自動化",
      ],
    },
    "ae-srv-3": {
      title: "ドバイ・リヤド現地拠点立ち上げ採用",
      summary: "明確な評価基準、ビザ手続き、現地労働法準拠の雇用契約で即戦力の現地チームを組成します。",
      turnaround: "5〜8週間",
      deliverables: [
        "職種別スコアカードと現地報酬ベンチマーク",
        "直接ソーシングと専門面接の設計",
        "MOHRE・DIFC 準拠の入社オンボーディング",
      ],
    },
    "us-case-1": {
      title: "テキサス・オハイオ14工場の加工機テレメトリを統合",
      primaryMetricCount: "42件の法人導入",
      secondaryMetricPct: "導入期間 38% 短縮",
      outcomeSummary: "42件の法人導入を予定通り完了（導入期間 38% 短縮）。四半期あたりの計画外停止時間を114時間削減しました。",
    },
    "jp-case-1": {
      title: "関東18物流拠点の受注基幹システムを無停止クラウド移行",
      primaryMetricCount: "18拠点の移行完了",
      secondaryMetricPct: "バッチ処理時間 52% 削減",
      outcomeSummary: "出荷遅延ゼロで18拠点の移行を完了（バッチ処理時間 52% 削減）。日次94,000明細を安定処理しています。",
    },
    "jp-case-2": {
      title: "月間3,400件のFAX注文をB2B Web受発注ポータルへ移行",
      primaryMetricCount: "640クリニックが毎週利用",
      secondaryMetricPct: "手入力工数 79% 削減",
      outcomeSummary: "公開90日で640クリニックが毎週利用（手入力工数 79% 削減）。月間420時間の入力作業を解消しました。",
    },
    "jp-case-3": {
      title: "融資業務26システムの権限統制と監査証跡を一元化",
      primaryMetricCount: "26基幹アプリを統合",
      secondaryMetricPct: "監査準備期間 68% 短縮",
      outcomeSummary: "26基幹アプリをSSO統合（監査準備期間 68% 短縮）。年次セキュリティ監査を指摘ゼロで通過しました。",
    },
    "ae-case-1": {
      title: "DIFC ライセンス取得と中東地域本部の9週間立ち上げ",
      primaryMetricCount: "14項目の許認可を完了",
      secondaryMetricPct: "市場投入 47% 短縮",
      outcomeSummary: "9週間で14項目の許認可を完了（市場投入 47% 短縮）。第3四半期からのGCC決済稼働を実現しました。",
    },
    "jp-job-1": {
      title: "クラウドシステムアーキテクト（中途採用）",
      summary: "日本の物流・金融・製造企業向けに AWS / Azure 移行設計と開発チームの技術リードを担います。",
    },
    "jp-job-2": {
      title: "ソフトウェアエンジニア（2027年 新卒採用）",
      summary: "3ヶ月間の体系的な技術研修の後、クラウドWebアプリおよび法人システム開発チームへ配属されます。",
    },
    "jp-job-3": {
      title: "シニアフロントエンドエンジニア（B2Bポータル）",
      summary: "FAX・表計算業務を置き換える高視認性な法人Webポータルを React / TypeScript で構築します。",
    },
    "jp-job-4": {
      title: "エンタープライズ プロジェクトマネージャー（PM / PMO）",
      summary: "明確なスコープ管理と持続可能な開発ペースで、基幹システム刷新プロジェクトを牽引します。",
    },
    "jp-job-5": {
      title: "セキュリティ・ISMS コンプライアンスエンジニア",
      summary: "ISO 27001 統制、クラウドIAM設計、リリース前セキュリティレビューを主導します。",
    },
    "jp-job-6": {
      title: "テクニカルリクルーター（新卒・中途採用担当）",
      summary: "現場マネージャーと連携し、3営業日以内の迅速な選考連絡と透明性の高い採用サイト運用を推進します。",
    },
    "jp-int-1": {
      roleTitle: "エンジニアリングマネージャー（クラウド刷新）",
      tenure: "入社5年目",
      quote: "残業の多さを評価する文化はありません。明快な仕様と自動並行検証で、大規模移行も落ち着いてリリースできます。",
    },
    "jp-int-2": {
      roleTitle: "プリンシパル インフラアーキテクト",
      tenure: "入社7年目",
      quote: "新卒も中途も同じ設計テーブルで議論します。役職ではなく、妥当な技術根拠が採用される環境です。",
    },
    "jp-news-1": {
      title: "2027年 新卒採用・中途採用エンジニア職の応募受付を開始",
      summary: "採用サイトにて報酬レンジ、3ヶ月技術研修カリキュラム、現場インタビューを全面公開しました。",
    },
    "jp-news-2": {
      title: "全デリバリー部門で ISO/IEC 27001:2022 認証を更新",
      summary: "最新の情報セキュリティ国際規格への移行審査を完了しました。",
    },
    "jp-news-3": {
      title: "年次働き方レポート公開：月平均残業時間 10.6時間・有給取得率 86%",
      summary: "応募検討者が客観データで判断できるよう、FY2026の稼働実績を公表しました。",
    },
  },
  "zh-CN": {
    "us-srv-1": {
      title: "产线遥测与 PLC 数据集成",
      summary: "在不中断产线运行的前提下，将西门子、罗克韦尔等工业设备接入可审计的云端数据通道。",
      turnaround: "6–8 周",
    },
    "us-srv-2": {
      title: "多工厂 ERP 与库存实时同步",
      summary: "打通仓储库存、供应商交期与区域发运计划，让运营团队基于真实数据决策。",
      turnaround: "8–12 周",
    },
    "us-srv-3": {
      title: "传统工业软件现代化重构",
      summary: "将老旧本地调度工具升级为响应迅速、具备 SLA 监控与自动化测试的 Web 应用。",
      turnaround: "10–14 周",
    },
    "jp-srv-1": {
      title: "企业核心系统现代化与云迁移",
      summary: "将财务、物流与订单核心系统零丢失迁移至高可用云架构。",
      turnaround: "3–6 个月",
    },
    "jp-srv-2": {
      title: "B2B 企业订货与伙伴门户",
      summary: "用清晰的移动端友好订货门户替代传统传真与表格流程。",
      turnaround: "8–12 周",
    },
    "jp-srv-3": {
      title: "安全治理与 ISMS 合规工程",
      summary: "加固身份认证、权限控制与审计日志，满足大型企业采购与 ISO 27001 标准。",
      turnaround: "4–6 周",
    },
    "ae-srv-1": {
      title: "海湾六国（GCC）市场准入与实体设立",
      summary: "覆盖阿联酋本土、DIFC、ADGM 牌照注册、银行开户资料及治理架构。",
      turnaround: "4–6 周",
    },
    "ae-srv-2": {
      title: "跨境财务与阿联酋企业税运营",
      summary: "落地阿联酋企业税申报、多币种资金管控与月度集团合并报表流程。",
      turnaround: "6–8 周",
    },
    "ae-srv-3": {
      title: "迪拜与利雅得区域团队搭建",
      summary: "通过结构化招聘流程、签证协调与合规劳动合同快速组建常驻运营团队。",
      turnaround: "5–8 周",
    },
    "us-case-1": {
      title: "统一德州与俄亥俄州 14 座工厂的机床遥测数据",
      primaryMetricCount: "42 个企业级部署",
      secondaryMetricPct: "上线速度提升 38%",
      outcomeSummary: "按期完成 42 个企业级部署（上线速度提升 38%），每季度减少 114 小时非计划停机。",
    },
    "us-case-2": {
      title: "280 条冷链车队路线的月台与温控实时对账",
      primaryMetricCount: "280 条在运冷链路线",
      secondaryMetricPct: "账单延迟减少 61%",
      outcomeSummary: "280 条路线实时同步（账单延迟减少 61%），每年挽回 48 万美元滞期费用。",
    },
    "us-case-3": {
      title: "面向 190 名变电站技师的离线巡检平台",
      primaryMetricCount: "190 名一线技师上线",
      secondaryMetricPct: "审计结案提速 44%",
      outcomeSummary: "3 周内完成 190 名技师上线（审计结案提速 44%），月度返工次数从 28 次降至 3 次。",
    },
    "jp-case-1": {
      title: "18 座关东区域物流仓订单系统零停机上云",
      primaryMetricCount: "18 座仓库完成迁移",
      secondaryMetricPct: "批处理耗时降低 52%",
      outcomeSummary: "零延误完成 18 座仓库迁移（批处理耗时降低 52%），稳定承接每日 9.4 万条订单行。",
    },
    "ae-case-1": {
      title: "9 周完成迪拜 DIFC 牌照落地与区域总部启动",
      primaryMetricCount: "14 项合规节点全部通过",
      secondaryMetricPct: "上市周期缩短 47%",
      outcomeSummary: "9 周内通过 14 项监管节点（上市周期缩短 47%），第三季度顺利上线海湾商户结算。",
    },
    "us-job-1": {
      title: "高级后端工程师（工业遥测数据管道）",
      summary: "负责服务 40 余座北美制造工厂的高吞吐 PLC 与传感器采集服务。",
    },
    "us-job-2": {
      title: "资深前端工程师（工厂运维界面）",
      summary: "打造车间主管与维护团队每日使用的高对比度平板与桌面运维工作台。",
    },
    "us-job-3": {
      title: "工业 ERP 解决方案架构师",
      summary: "主导多工厂 ERP 同步项目的技术调研与上线架构落地。",
    },
    "us-job-4": {
      title: "高级系统产品设计师",
      summary: "为工业客户设计信息清晰、层级克制的运维工具与文档界面。",
    },
    "us-job-5": {
      title: "制造业大客户销售经理",
      summary: "负责北美中型制造企业的全周期软件方案商机与客户交付衔接。",
    },
    "us-job-6": {
      title: "站点可靠性工程师（SRE）",
      summary: "持续加固生产集群的可观测性、容灾演练与多区域故障切换能力。",
    },
  },
  ko: {
    "us-srv-1": {
      title: "공장 텔레메트리 및 PLC 통합",
      summary: "생산 라인을 중단하지 않고 Siemens, Rockwell 설비 데이터를 감사 가능한 클라우드 파이프라인으로 연결합니다.",
      turnaround: "6–8주",
    },
    "us-srv-2": {
      title: "다중 공장 ERP 및 재고 동기화",
      summary: "창고 재고, 공급 리드타임, 출고 일정을 통합해 운영 매니저가 검증된 수치로 의사결정하도록 지원합니다.",
      turnaround: "8–12주",
    },
    "us-srv-3": {
      title: "레거시 운영 소프트웨어 현대화",
      summary: "노후화된 현장 도구를 엄격한 SLA 모니터링과 자동화 테스트를 갖춘 웹 앱으로 전환합니다.",
      turnaround: "10–14주",
    },
    "us-case-1": {
      title: "텍사스·오하이오 14개 공장의 장비 텔레메트리 통합",
      primaryMetricCount: "42건의 엔터프라이즈 구축",
      secondaryMetricPct: "온보딩 38% 단축",
      outcomeSummary: "42건의 엔터프라이즈 구축을 일정 내 완료(온보딩 38% 단축)하며 분기당 비계획 정지 시간을 114시간 줄였습니다.",
    },
    "us-job-1": {
      title: "시니어 백엔드 엔지니어 (텔레메트리 파이프라인)",
      summary: "북미 40개 이상 제조 공장의 실시간 PLC 및 센서 스트림을 처리하는 수집 서비스를 책임집니다.",
    },
    "us-job-2": {
      title: "스태프 프론트엔드 엔지니어 (현장 운영 UI)",
      summary: "교대 감독관과 설비 팀이 매일 사용하는 빠르고 접근성 높은 태블릿·웹 대시보드를 구축합니다.",
    },
  },
  "pt-BR": {
    "us-srv-1": {
      title: "Telemetria de Planta e Integração PLC",
      summary: "Conecte equipamentos Siemens, Rockwell e Modbus a um pipeline auditável sem interromper a produção.",
      turnaround: "6–8 semanas",
    },
    "us-srv-2": {
      title: "Sincronização Multi-Planta de ERP e Estoque",
      summary: "Unifique saldos de estoque, prazos de fornecedores e expedição regional com dados verificados.",
      turnaround: "8–12 semanas",
    },
    "us-srv-3": {
      title: "Modernização de Software Industrial Legado",
      summary: "Substitua ferramentas locais frágeis por aplicações web confiáveis com monitoramento de SLA.",
      turnaround: "10–14 semanas",
    },
    "us-case-1": {
      title: "Telemetria unificada em 14 fábricas no Texas e em Ohio",
      primaryMetricCount: "42 implantações corporativas",
      secondaryMetricPct: "38% menos tempo de implantação",
      outcomeSummary: "42 implantações corporativas concluídas no prazo (38% menos tempo de implantação), reduzindo paradas em 114 horas por trimestre.",
    },
  },
  "es-ES": {
    "us-srv-1": {
      title: "Telemetría de Planta e Integración PLC",
      summary: "Conecta equipos Siemens, Rockwell y Modbus a un flujo auditable en la nube sin detener la producción.",
      turnaround: "6–8 semanas",
    },
    "us-srv-2": {
      title: "Sincronización Multi-Planta de ERP e Inventario",
      summary: "Unifica inventarios, plazos de proveedores y expediciones para operar con cifras verificadas.",
      turnaround: "8–12 semanas",
    },
    "us-srv-3": {
      title: "Modernización de Software Operativo Heredado",
      summary: "Sustituye herramientas locales obsoletas por aplicaciones web mantenibles con SLA verificado.",
      turnaround: "10–14 semanas",
    },
    "us-case-1": {
      title: "Telemetría unificada en 14 plantas de Texas y Ohio",
      primaryMetricCount: "42 despliegues empresariales",
      secondaryMetricPct: "38% menos tiempo de puesta en marcha",
      outcomeSummary: "42 despliegues empresariales completados a tiempo (38% más rápido), reduciendo paradas imprevistas en 114 horas por trimestre.",
    },
  },
};

// Share zh-CN overrides with zh-TW and zh-HK as baseline while UI strings stay strictly Traditional
SAMPLE_KEY_OVERRIDES["zh-TW"] = SAMPLE_KEY_OVERRIDES["zh-CN"];
SAMPLE_KEY_OVERRIDES["zh-HK"] = SAMPLE_KEY_OVERRIDES["zh-CN"];
SAMPLE_KEY_OVERRIDES["es-LA"] = SAMPLE_KEY_OVERRIDES["es-ES"];

export function translateTerm(locale: LocaleCode, term: string): string {
  const dict = TERM_MAP[locale];
  if (!dict) return term;
  return dict[term] ?? term;
}

export function getSampleOverride(
  locale: LocaleCode,
  sampleKey?: string | null,
  customized?: boolean
): LocalizedSampleFields | null {
  if (!sampleKey || customized || locale === "en") return null;
  return SAMPLE_KEY_OVERRIDES[locale]?.[sampleKey] ?? null;
}
