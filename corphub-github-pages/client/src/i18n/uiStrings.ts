import type { LocaleCode } from "../../../shared/types";

export interface UiDictionary {
  // Brand & Nav
  siteTitle: string;
  navHome: string;
  navCases: string;
  navCareers: string;
  navNews: string;
  navContact: string;
  navAdmin: string;
  navMcp: string;
  ctaContact: string;
  ctaApply: string;
  ctaExploreRoles: string;
  ctaViewCases: string;

  // Demo & Mode Banner
  demoWorkspaceLabel: string;
  productionWorkspaceLabel: string;
  regionPresetLabel: string;
  regionUsShort: string;
  regionJpShort: string;
  regionAeShort: string;
  startTourBtn: string;
  switchToProdBtn: string;
  restoreDemoBtn: string;
  mediaInspectorBtn: string;
  languageSelectorLabel: string;

  // Missing config banner
  missingConfigTitle: string;
  missingConfigDesc: string;
  missingConfigAction: string;

  // Hero
  heroH1: string;
  heroSubtext: string;
  heroTabClient: string;
  heroTabHiring: string;
  heroRolesCountSuffix: string;
  heroFounded: string;
  heroTeamSize: string;
  heroHq: string;
  heroSla: string;
  heroResponseHours: string;
  heroViewRole: string;
  heroAllRolesLink: string;

  // Section 01: Services
  sec01Heading: string;
  sec01Sub: string;
  deliverablesLabel: string;
  turnaroundLabel: string;
  readRelatedCase: string;

  // Section 02: Case Studies
  sec02Heading: string;
  sec02Sub: string;
  caseProblemLabel: string;
  caseExecutionLabel: string;
  caseOutcomeLabel: string;
  caseReadFull: string;
  caseAllLink: string;

  // Section 03: Hiring Hub
  sec03Heading: string;
  sec03Sub: string;
  filterDepartment: string;
  filterLocation: string;
  filterType: string;
  filterAll: string;
  clearFilters: string;
  openRolesFound: string;
  noRolesMatch: string;
  interviewsHeading: string;
  interviewsSub: string;
  dayScheduleLabel: string;
  hiringTimelineHeading: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;

  // Job Application Modal
  applyModalTitle: string;
  applyRoleLabel: string;
  fieldFullName: string;
  fieldEmail: string;
  fieldLocation: string;
  fieldPortfolio: string;
  fieldCoverNote: string;
  fieldAttachments: string;
  attachmentsHelper: string;
  attachmentsSelectBtn: string;
  attachmentsDedupNotice: string;
  submitApplicationBtn: string;
  submittingBtn: string;
  applicationSuccessTitle: string;
  applicationSuccessDesc: string;
  validationNameRequired: string;
  validationEmailInvalid: string;
  validationNoteShort: string;

  // Section 04: News & Contact
  sec04Heading: string;
  sec04Sub: string;
  allUpdatesLink: string;
  contactHeading: string;
  contactSub: string;
  fieldCompany: string;
  fieldTopic: string;
  fieldMessage: string;
  topicScoping: string;
  topicEnterprise: string;
  topicPress: string;
  topicHiring: string;
  sendInquiryBtn: string;
  inquirySuccessMsg: string;
  slaGuaranteeNote: string;

  // Location Picker
  locationSearchPlaceholder: string;
  locationMapSelectLabel: string;
  locationSelectedCoords: string;

  // Admin Workspace
  adminHeading: string;
  adminSub: string;
  adminTabPipeline: string;
  adminTabJobs: string;
  adminTabCases: string;
  adminTabServices: string;
  adminTabInquiries: string;
  adminTabSettings: string;
  stageNew: string;
  stageScreening: string;
  stageInterview: string;
  stageOffer: string;
  moveToStage: string;
  addRoleBtn: string;
  addCaseBtn: string;
  addServiceBtn: string;
  bulkImportBtn: string;
  bulkImportHelper: string;
  autoDigestTitle: string;
  autoDigestRunning: string;
  autoDigestStopped: string;
  autoDigestStopBtn: string;
  autoDigestResumeBtn: string;
  notifGuideTitle: string;
  notifWebhookLabel: string;
  notifEmailLabel: string;
  saveSettingsBtn: string;
  settingsSavedToast: string;
  dataSourceSampleBadge: string;
  dataSourceLiveBadge: string;
  viewOriginalSource: string;

  // Media Provenance
  mediaInspectorTitle: string;
  mediaInspectorSub: string;
  provenanceAi: string;
  provenanceOriginal: string;
  provenanceReference: string;

  // Onboarding
  tourTitle: string;
  tourStepOf: string;
  tourPrev: string;
  tourNext: string;
  tourFinish: string;
  tourStep1Title: string;
  tourStep1Body: string;
  tourStep1Action: string;
  tourStep2Title: string;
  tourStep2Body: string;
  tourStep2Action: string;
  tourStep3Title: string;
  tourStep3Body: string;
  tourStep3Action: string;
  tourStep4Title: string;
  tourStep4Body: string;
  tourStep4Action: string;
  tourStep5Title: string;
  tourStep5Body: string;
  tourStep5Action: string;

  // Switch to Production Wizard
  prodWizardTitle: string;
  prodWizardSub: string;
  prodStep1Label: string;
  prodStep2Label: string;
  prodStep3Label: string;
  prodStep4Label: string;
  prodClearSampleCheckbox: string;
  prodCompleteBtn: string;
  prodSuccessToast: string;

  // MCP Page
  mcpHeading: string;
  mcpSub: string;
  mcpCopyJsonBtn: string;
  mcpCopiedBtn: string;
  mcpRotateKeyBtn: string;
  mcpGuideHeading: string;
  mcpStep1: string;
  mcpStep2: string;
  mcpStep3: string;
  mcpStep4: string;
  mcpStep5: string;
  mcpToolsHeading: string;
  mcpTestToolBtn: string;

  // Misc & 404
  notFoundHeading: string;
  notFoundDesc: string;
  returnHomeBtn: string;
  backLink: string;
  responsibilitiesHeading: string;
  requirementsHeading: string;
  footerCopyright: string;
}

const en: UiDictionary = {
  siteTitle: "Corporate Website & Hiring Hub",
  navHome: "Overview",
  navCases: "Case Studies",
  navCareers: "Hiring Hub",
  navNews: "Updates",
  navContact: "Contact",
  navAdmin: "Admin",
  navMcp: "Let Manus use it for me",
  ctaContact: "Contact our team",
  ctaApply: "Apply for this role",
  ctaExploreRoles: "View open roles",
  ctaViewCases: "View case studies",

  demoWorkspaceLabel: "Interactive Sample Workspace",
  productionWorkspaceLabel: "Production Workspace",
  regionPresetLabel: "Market Preset",
  regionUsShort: "US · Austin",
  regionJpShort: "Japan · Tokyo",
  regionAeShort: "UAE · Dubai",
  startTourBtn: "Guided tour",
  switchToProdBtn: "Switch to Production",
  restoreDemoBtn: "Return to sample data",
  mediaInspectorBtn: "Media sources",
  languageSelectorLabel: "Select language",

  missingConfigTitle: "Applicant alert channel not configured",
  missingConfigDesc:
    "New job applications are saved in Admin, but external notifications are paused because no webhook URL or recipient email is configured.",
  missingConfigAction: "Open setup guide",

  heroH1: "A company website built to win clients and hire talent.",
  heroSubtext:
    "Present your services, verified client outcomes, and open roles in one fast, mobile-ready workspace.",
  heroTabClient: "Client Overview",
  heroTabHiring: "Open Positions",
  heroRolesCountSuffix: "live roles",
  heroFounded: "Founded",
  heroTeamSize: "Team",
  heroHq: "Headquarters",
  heroSla: "Inquiry response",
  heroResponseHours: "hours max",
  heroViewRole: "View role",
  heroAllRolesLink: "Browse all open positions",

  sec01Heading: "What We Deliver",
  sec01Sub: "Three structured delivery practices with fixed deliverables, clear timelines, and direct client case links.",
  deliverablesLabel: "Key deliverables",
  turnaroundLabel: "Typical timeline",
  readRelatedCase: "Inspect related case study",

  sec02Heading: "Verified Client Work",
  sec02Sub: "Concrete client engagements documented by operational problem, execution scope, and audited results.",
  caseProblemLabel: "Problem",
  caseExecutionLabel: "Execution",
  caseOutcomeLabel: "Measurable Outcome",
  caseReadFull: "Read case details",
  caseAllLink: "View all case studies",

  sec03Heading: "Hiring Hub & Open Roles",
  sec03Sub: "Filter active openings, read candid employee day-in-the-life schedules, and apply with multi-file deduplication.",
  filterDepartment: "Department",
  filterLocation: "Location",
  filterType: "Employment type",
  filterAll: "All",
  clearFilters: "Reset filters",
  openRolesFound: "open positions",
  noRolesMatch: "No open roles match these filters. Clear filters to view all positions.",
  interviewsHeading: "Day-in-the-Life Employee Interviews",
  interviewsSub: "Direct schedules and honest reflections from engineers and leads running daily client work.",
  dayScheduleLabel: "Typical workday",
  hiringTimelineHeading: "Hiring Process Timeline",
  step1Title: "Step 01 · Application Review",
  step1Desc: "Hiring manager evaluates your work samples and experience within 3 business days.",
  step2Title: "Step 02 · Practical Conversation",
  step2Desc: "45-minute technical or domain discussion with a peer on real team problems.",
  step3Title: "Step 03 · Team Collaboration Session",
  step3Desc: "Structured system design or case walkthrough with cross-functional partners.",
  step4Title: "Step 04 · Written Offer & Onboarding Plan",
  step4Desc: "Transparent compensation breakdown, equipment setup, and 30-60-90 day plan.",

  applyModalTitle: "Submit job application",
  applyRoleLabel: "Applying for",
  fieldFullName: "Full name",
  fieldEmail: "Work or personal email",
  fieldLocation: "Current city / location",
  fieldPortfolio: "Portfolio, GitHub, or LinkedIn URL (optional)",
  fieldCoverNote: "Relevant experience summary",
  fieldAttachments: "Resume & work samples (multi-file upload, automatic duplicate removal)",
  attachmentsHelper: "Select up to 10 files (PDF, DOCX, TXT, PNG). Identical files are automatically deduplicated by SHA-256 hash.",
  attachmentsSelectBtn: "Add files",
  attachmentsDedupNotice: "duplicate file(s) skipped automatically",
  submitApplicationBtn: "Submit application",
  submittingBtn: "Submitting...",
  applicationSuccessTitle: "Application recorded",
  applicationSuccessDesc: "Your submission is now in the hiring pipeline. Expect a direct reply within 3 business days.",
  validationNameRequired: "Please enter your full name (at least 2 characters).",
  validationEmailInvalid: "Please enter a valid email address.",
  validationNoteShort: "Please include at least 10 characters summarizing your background.",

  sec04Heading: "Company Updates",
  sec04Sub: "Compliance audits, regional expansions, and annual operational reports.",
  allUpdatesLink: "View all company updates",
  contactHeading: "Contact Our Team",
  contactSub: "Direct routing to delivery and hiring leads with clear response times and zero automated filler.",
  fieldCompany: "Company name",
  fieldTopic: "Inquiry topic",
  fieldMessage: "Project scope or question",
  topicScoping: "Project Scoping",
  topicEnterprise: "Enterprise Partnership",
  topicPress: "Press & Media",
  topicHiring: "Recruiting Inquiry",
  sendInquiryBtn: "Send inquiry",
  inquirySuccessMsg: "Inquiry received. A team lead will reply within the published response window.",
  slaGuaranteeNote: "Response time commitment: within 24 business hours.",

  locationSearchPlaceholder: "Search city or enter address...",
  locationMapSelectLabel: "Select on regional map",
  locationSelectedCoords: "Selected coordinates",

  adminHeading: "Admin Workspace",
  adminSub: "Manage services, case studies, open roles, and review candidates through a structured hiring pipeline.",
  adminTabPipeline: "Applicant Pipeline",
  adminTabJobs: "Open Roles",
  adminTabCases: "Case Studies",
  adminTabServices: "Services",
  adminTabInquiries: "Inquiries",
  adminTabSettings: "Settings & Alerts",
  stageNew: "New",
  stageScreening: "Screening",
  stageInterview: "Interview",
  stageOffer: "Offer",
  moveToStage: "Move to",
  addRoleBtn: "Publish new role",
  addCaseBtn: "Add case study",
  addServiceBtn: "Add service pillar",
  bulkImportBtn: "Batch import roles (JSON/CSV)",
  bulkImportHelper: "Upload multiple JSON or CSV files at once. Duplicate title + location entries are skipped automatically.",
  autoDigestTitle: "Scheduled Daily Applicant Digest",
  autoDigestRunning: "Active — sends summary every morning at 09:00 UTC",
  autoDigestStopped: "Stopped — no automated digest checks will run",
  autoDigestStopBtn: "Stop checking",
  autoDigestResumeBtn: "Resume digest",
  notifGuideTitle: "Notification Setup Guide (Step-by-Step)",
  notifWebhookLabel: "Slack / Webhook Endpoint URL",
  notifEmailLabel: "Hiring Alert Recipient Email",
  saveSettingsBtn: "Save workspace settings",
  settingsSavedToast: "Workspace settings saved.",
  dataSourceSampleBadge: "Sample data",
  dataSourceLiveBadge: "Live record",
  viewOriginalSource: "View public page",

  mediaInspectorTitle: "Visual Asset Provenance Inspector",
  mediaInspectorSub: "Every photograph on this site declares whether it is AI-generated, original photography, or a reference image.",
  provenanceAi: "AI-generated",
  provenanceOriginal: "Original",
  provenanceReference: "Reference",

  tourTitle: "Interactive Workspace Walkthrough",
  tourStepOf: "of",
  tourPrev: "Previous",
  tourNext: "Next step",
  tourFinish: "Finish walkthrough",
  tourStep1Title: "1. Switch regional company profiles",
  tourStep1Body: "Use the market switcher in the top bar to compare US (Austin), Japan (Tokyo 採用サイト), and UAE (Dubai) datasets immediately—no API keys required.",
  tourStep1Action: "Preview Japan (Tokyo) preset",
  tourStep2Title: "2. Inspect responsive layout & media provenance",
  tourStep2Body: "Every section adapts cleanly from desktop to mobile. Open Media sources to inspect whether each image is Original, Reference, or AI-generated.",
  tourStep2Action: "Open media sources",
  tourStep3Title: "3. Test the Hiring Hub & multi-file application",
  tourStep3Body: "Filter live roles, inspect Day-in-the-Life employee schedules, and submit a sample application with multi-file upload and automatic SHA-256 deduplication.",
  tourStep3Action: "Go to Hiring Hub",
  tourStep4Title: "4. Manage candidates in the Admin pipeline",
  tourStep4Body: "Move applicants across New, Screening, Interview, and Offer stages, batch-import up to 50 roles at once, or pause scheduled digest alerts.",
  tourStep4Action: "Open Admin Workspace",
  tourStep5Title: "5. Connect Manus MCP or Switch to Production",
  tourStep5Body: "Copy the ready-to-paste JSON on 'Let Manus use it for me' to automate job posts and applicant summaries, or switch from sample data to your real company.",
  tourStep5Action: "Open Manus MCP setup",

  prodWizardTitle: "Switch to Production Workspace",
  prodWizardSub: "Replace sample presets with your organization's real profile, first open role, and optional alert settings.",
  prodStep1Label: "1. Company Profile",
  prodStep2Label: "2. Sample Data Cleanup",
  prodStep3Label: "3. Initial Role",
  prodStep4Label: "4. Alert Channel (Optional)",
  prodClearSampleCheckbox: "Remove all sample roles, case studies, interviews, and demo applicants",
  prodCompleteBtn: "Activate Production Mode",
  prodSuccessToast: "Production workspace is now active.",

  mcpHeading: "Let Manus use it for me",
  mcpSub: "Connect this Corporate Website & Hiring Hub to Manus via Custom MCP JSON. Permissions follow the workspace Owner/Admin role automatically.",
  mcpCopyJsonBtn: "Copy MCP JSON",
  mcpCopiedBtn: "Copied to clipboard",
  mcpRotateKeyBtn: "Rotate API key",
  mcpGuideHeading: "Connect in 5 Steps",
  mcpStep1: "Open Manus and go to Settings → Connectors.",
  mcpStep2: "Click Add in the Connectors panel.",
  mcpStep3: "Choose Custom (MCP Server) as the connector type.",
  mcpStep4: "Click Paste JSON and paste the configuration copied below.",
  mcpStep5: "Save the connector. Manus can now list/create/update roles, summarize applicants, publish updates, and edit case studies.",
  mcpToolsHeading: "Available Role-Based MCP Tools",
  mcpTestToolBtn: "Run live test",

  notFoundHeading: "Page not found",
  notFoundDesc: "The URL you requested does not match an active page, case study, or open role.",
  returnHomeBtn: "Return to overview",
  backLink: "Back",
  responsibilitiesHeading: "Core Responsibilities",
  requirementsHeading: "What We Look For",
  footerCopyright: "Corporate Website & Hiring Hub Template.",
};

const ja: UiDictionary = {
  siteTitle: "コーポレートサイト・採用サイト統合ハブ",
  navHome: "ホーム",
  navCases: "導入事例",
  navCareers: "採用サイト",
  navNews: "お知らせ",
  navContact: "お問い合わせ",
  navAdmin: "管理画面",
  navMcp: "Manus に操作を任せる",
  ctaContact: "お問い合わせ",
  ctaApply: "この職種に応募する",
  ctaExploreRoles: "募集職種を見る",
  ctaViewCases: "導入事例を見る",

  demoWorkspaceLabel: "サンプル体験モード",
  productionWorkspaceLabel: "本番運用モード",
  regionPresetLabel: "地域プリセット",
  regionUsShort: "米国・オースティン",
  regionJpShort: "日本・東京",
  regionAeShort: "UAE・ドバイ",
  startTourBtn: "使い方ガイド",
  switchToProdBtn: "本番運用へ切替",
  restoreDemoBtn: "サンプルへ戻す",
  mediaInspectorBtn: "画像出典一覧",
  languageSelectorLabel: "言語を選択",

  missingConfigTitle: "応募通知チャネルが未設定です",
  missingConfigDesc:
    "応募データは管理画面に保存されますが、Webhook URL または通知先メールアドレスが未設定のため外部通知は停止中です。",
  missingConfigAction: "設定手順を開く",

  heroH1: "顧客獲得と採用を一つで支えるコーポレートサイト。",
  heroSubtext:
    "事業内容・導入事例・新卒および中途採用の募集要項を、スマートフォン対応の高速なワークスペースで発信します。",
  heroTabClient: "法人・事業概要",
  heroTabHiring: "募集職種（採用サイト）",
  heroRolesCountSuffix: "件の募集",
  heroFounded: "設立",
  heroTeamSize: "従業員数",
  heroHq: "本社所在地",
  heroSla: "一次返信目安",
  heroResponseHours: "時間以内",
  heroViewRole: "募集詳細",
  heroAllRolesLink: "新卒・中途採用の全職種を見る",

  sec01Heading: "提供サービス",
  sec01Sub: "成果物・標準期間・関連する導入事例を明示した3つの専門支援領域。",
  deliverablesLabel: "主な成果物",
  turnaroundLabel: "標準期間",
  readRelatedCase: "関連する導入事例を見る",

  sec02Heading: "導入事例・実績",
  sec02Sub: "課題・実行内容・定量成果の順で整理した法人プロジェクト実績。",
  caseProblemLabel: "課題",
  caseExecutionLabel: "実行内容",
  caseOutcomeLabel: "定量成果",
  caseReadFull: "事例詳細を読む",
  caseAllLink: "すべての導入事例を見る",

  sec03Heading: "採用サイト・募集職種一覧",
  sec03Sub: "部門・勤務地・雇用形態で募集要項を絞り込み、社員の1日インタビューと選考フローを確認できます。",
  filterDepartment: "部門",
  filterLocation: "勤務地",
  filterType: "雇用形態",
  filterAll: "すべて",
  clearFilters: "条件をリセット",
  openRolesFound: "件の募集職種",
  noRolesMatch: "条件に一致する募集職種がありません。条件をリセットしてください。",
  interviewsHeading: "社員インタビュー・1日のスケジュール",
  interviewsSub: "現場のエンジニアとプロジェクト責任者が、日々の業務と働き方を率直に語ります。",
  dayScheduleLabel: "標準的な1日の流れ",
  hiringTimelineHeading: "選考フロー（4ステップ）",
  step1Title: "ステップ 01・書類選考",
  step1Desc: "現場責任者が職務経歴・実績を確認し、3営業日以内に結果をご連絡します。",
  step2Title: "ステップ 02・カジュアル／現場面談",
  step2Desc: "担当チームのメンバーと45分間、実務課題や技術構成について対話します。",
  step3Title: "ステップ 03・最終面接（ケース／設計対話）",
  step3Desc: "部門横断のメンバーと設計方針や協業スタイルをすり合わせます。",
  step4Title: "ステップ 04・条件提示・オンボーディング",
  step4Desc: "報酬レンジ・就業条件・入社後90日計画を書面でご提示します。",

  applyModalTitle: "採用応募フォーム",
  applyRoleLabel: "応募職種",
  fieldFullName: "お名前",
  fieldEmail: "メールアドレス",
  fieldLocation: "現在の居住地",
  fieldPortfolio: "ポートフォリオ・GitHub・LinkedIn URL（任意）",
  fieldCoverNote: "ご経歴・志望動機の概要",
  fieldAttachments: "履歴書・職務経歴書（複数ファイル一括添付・重複自動除外）",
  attachmentsHelper: "最大10ファイル（PDF・DOCX・TXT・PNG）を同時に選択できます。同一ファイルはSHA-256で自動重複除外されます。",
  attachmentsSelectBtn: "ファイルを追加",
  attachmentsDedupNotice: "件の重複ファイルを自動除外しました",
  submitApplicationBtn: "応募を送信する",
  submittingBtn: "送信中...",
  applicationSuccessTitle: "応募を受け付けました",
  applicationSuccessDesc: "応募内容は採用管理パイプラインに記録されました。3営業日以内に担当者よりご連絡いたします。",
  validationNameRequired: "お名前を2文字以上で入力してください。",
  validationEmailInvalid: "有効なメールアドレスを入力してください。",
  validationNoteShort: "ご経歴の概要を10文字以上で入力してください。",

  sec04Heading: "お知らせ・プレスリリース",
  sec04Sub: "セキュリティ認証更新、拠点開設、年次働き方データなどの公式発表。",
  allUpdatesLink: "お知らせ一覧を見る",
  contactHeading: "お問い合わせ",
  contactSub: "案件のご相談や採用に関するご質問を直接担当窓口へお届けします。",
  fieldCompany: "貴社名",
  fieldTopic: "お問い合わせ種別",
  fieldMessage: "ご相談内容",
  topicScoping: "プロジェクト相談・お見積り",
  topicEnterprise: "法人パートナーシップ",
  topicPress: "広報・取材",
  topicHiring: "採用に関するお問い合わせ",
  sendInquiryBtn: "お問い合わせを送信",
  inquirySuccessMsg: "お問い合わせを受け付けました。24営業時間以内に担当者より返信いたします。",
  slaGuaranteeNote: "返信目安：24営業時間以内。",

  locationSearchPlaceholder: "都市名または住所を検索...",
  locationMapSelectLabel: "マップから地点を選択",
  locationSelectedCoords: "選択座標",

  adminHeading: "管理ワークスペース",
  adminSub: "サービス、導入事例、募集要項の編集と、応募者の選考パイプライン管理を行います。",
  adminTabPipeline: "応募者パイプライン",
  adminTabJobs: "募集職種",
  adminTabCases: "導入事例",
  adminTabServices: "サービス",
  adminTabInquiries: "お問い合わせ",
  adminTabSettings: "設定・通知",
  stageNew: "新規応募",
  stageScreening: "書類選考",
  stageInterview: "面接中",
  stageOffer: "内定提示",
  moveToStage: "ステータス移動",
  addRoleBtn: "募集職種を追加",
  addCaseBtn: "導入事例を追加",
  addServiceBtn: "サービスを追加",
  bulkImportBtn: "職種の一括インポート（JSON/CSV）",
  bulkImportHelper: "複数のJSON/CSVファイルをまとめて読み込み、職種名＋勤務地の重複を自動で除外します。",
  autoDigestTitle: "日次応募サマリー自動配信",
  autoDigestRunning: "稼働中 — 毎朝 09:00 UTC に新規応募を集計",
  autoDigestStopped: "停止中 — 自動集計は実行されません",
  autoDigestStopBtn: "自動確認を停止",
  autoDigestResumeBtn: "自動確認を再開",
  notifGuideTitle: "通知チャネル設定手順",
  notifWebhookLabel: "Slack / Webhook エンドポイント URL",
  notifEmailLabel: "通知先メールアドレス",
  saveSettingsBtn: "ワークスペース設定を保存",
  settingsSavedToast: "設定を保存しました。",
  dataSourceSampleBadge: "サンプルデータ",
  dataSourceLiveBadge: "本番データ",
  viewOriginalSource: "公開ページを見る",

  mediaInspectorTitle: "掲載画像の出典・生成ステータス一覧",
  mediaInspectorSub: "サイト内のすべての画像について、オリジナル撮影・参考画像・AI生成の別を明示しています。",
  provenanceAi: "AI生成",
  provenanceOriginal: "オリジナル写真",
  provenanceReference: "参考画像",

  tourTitle: "インタラクティブ機能ガイド",
  tourStepOf: "/",
  tourPrev: "前へ",
  tourNext: "次へ",
  tourFinish: "ガイドを完了",
  tourStep1Title: "1. 地域別の企業プリセットを切替",
  tourStep1Body: "上部バーから米国（オースティン）・日本（東京の採用サイト）・UAE（ドバイ）の3構成をAPIキー不要で即座に切り替えられます。",
  tourStep1Action: "日本（東京）プリセットを表示",
  tourStep2Title: "2. レスポンシブ表示と画像出典を確認",
  tourStep2Body: "デスクトップ・モバイルの両方で視認性を保ちます。「画像出典一覧」から各写真の出典（オリジナル／参考／AI生成）を確認できます。",
  tourStep2Action: "画像出典一覧を開く",
  tourStep3Title: "3. 採用サイトと複数ファイル応募を体験",
  tourStep3Body: "募集職種の絞り込み、社員の1日スケジュール、重複自動除外付きの複数ファイル応募フォームをお試しください。",
  tourStep3Action: "採用サイトへ移動",
  tourStep4Title: "4. 管理画面で応募選考パイプラインを操作",
  tourStep4Body: "新規応募→書類選考→面接中→内定提示のステータス移動、職種の一括インポート、定期集計の停止操作が可能です。",
  tourStep4Action: "管理画面を開く",
  tourStep5Title: "5. Manus MCP 連携または本番運用へ切替",
  tourStep5Body: "「Manus に操作を任せる」から JSON をコピーして連携するか、ワンクリックでサンプルを整理して自社サイトの本番運用を始められます。",
  tourStep5Action: "Manus MCP 連携ページを開く",

  prodWizardTitle: "本番運用へ切り替え",
  prodWizardSub: "サンプルデータを整理し、貴社の企業情報・最初の募集職種・任意の通知設定をステップごとに登録します。",
  prodStep1Label: "1. 企業プロフィール",
  prodStep2Label: "2. サンプルデータ整理",
  prodStep3Label: "3. 最初の募集職種",
  prodStep4Label: "4. 通知設定（任意）",
  prodClearSampleCheckbox: "すべてのサンプル職種・導入事例・社員インタビュー・デモ応募を削除する",
  prodCompleteBtn: "本番運用を開始する",
  prodSuccessToast: "本番運用モードへ切り替えました。",

  mcpHeading: "Manus に操作を任せる",
  mcpSub: "カスタム MCP JSON を使って本サイトを Manus と連携します。権限はワークスペースの管理者ロールに自動で連動します。",
  mcpCopyJsonBtn: "MCP JSON をコピー",
  mcpCopiedBtn: "コピーしました",
  mcpRotateKeyBtn: "API キーを再発行",
  mcpGuideHeading: "5ステップで連携完了",
  mcpStep1: "Manus を開き、「設定」→「コネクタ（Connectors）」へ進みます。",
  mcpStep2: "コネクタ画面で「追加（Add）」をクリックします。",
  mcpStep3: "接続タイプで「カスタム（Custom）」を選択します。",
  mcpStep4: "「JSON を貼り付け（Paste JSON）」を選び、下の設定 JSON を貼り付けます。",
  mcpStep5: "保存すると、Manus が募集職種の作成・更新、新規応募の要約、お知らせ公開、導入事例の更新を実行できます。",
  mcpToolsHeading: "利用可能なロール権限付き MCP ツール",
  mcpTestToolBtn: "動作テストを実行",

  notFoundHeading: "ページが見つかりません",
  notFoundDesc: "指定されたURLに対応するページ、導入事例、または募集職種は存在しません。",
  returnHomeBtn: "ホームへ戻る",
  backLink: "戻る",
  responsibilitiesHeading: "主な業務内容",
  requirementsHeading: "必須・歓迎要件",
  footerCopyright: "コーポレートサイト・採用サイト統合ハブ テンプレート。",
};

const zhCN: UiDictionary = {
  siteTitle: "企业官网与招聘中心",
  navHome: "首页概览",
  navCases: "客户案例",
  navCareers: "招聘中心",
  navNews: "公司动态",
  navContact: "联系我们",
  navAdmin: "管理后台",
  navMcp: "让 Manus 替我使用",
  ctaContact: "联系团队",
  ctaApply: "申请此职位",
  ctaExploreRoles: "查看在招职位",
  ctaViewCases: "查看客户案例",

  demoWorkspaceLabel: "示例演示空间",
  productionWorkspaceLabel: "正式使用空间",
  regionPresetLabel: "区域示例",
  regionUsShort: "美国 · 奥斯汀",
  regionJpShort: "日本 · 东京",
  regionAeShort: "阿联酋 · 迪拜",
  startTourBtn: "功能引导",
  switchToProdBtn: "切换到正式使用",
  restoreDemoBtn: "恢复示例数据",
  mediaInspectorBtn: "图片来源说明",
  languageSelectorLabel: "切换语言",

  missingConfigTitle: "尚未配置应聘通知渠道",
  missingConfigDesc:
    "新简历已保存在管理后台，但由于尚未配置 Webhook 地址或接收邮箱，外部提醒功能当前处于暂停状态。",
  missingConfigAction: "查看配置引导",

  heroH1: "帮助企业赢取客户并招募人才的官网系统。",
  heroSubtext:
    "在一个高速且适配移动端的空间里，清晰呈现核心服务、真实客户成果与在招职位。",
  heroTabClient: "企业服务概览",
  heroTabHiring: "在招职位",
  heroRolesCountSuffix: "个开放职位",
  heroFounded: "成立年份",
  heroTeamSize: "团队规模",
  heroHq: "总部地址",
  heroSla: "回复时效",
  heroResponseHours: "小时内",
  heroViewRole: "查看职位",
  heroAllRolesLink: "浏览全部在招职位",

  sec01Heading: "核心服务交付",
  sec01Sub: "三大明确的服务板块，列明具体交付物、周期预估与对应客户案例。",
  deliverablesLabel: "核心交付物",
  turnaroundLabel: "标准周期",
  readRelatedCase: "查看对应客户案例",

  sec02Heading: "经过验证的客户成果",
  sec02Sub: "按「业务难题 → 执行方案 → 量化成果」结构呈现的真实企业项目。",
  caseProblemLabel: "业务难题",
  caseExecutionLabel: "执行方案",
  caseOutcomeLabel: "量化成果",
  caseReadFull: "查看完整案例",
  caseAllLink: "查看全部客户案例",

  sec03Heading: "招聘中心与在招职位",
  sec03Sub: "按部门、工作地点与雇佣类型筛选职位，阅读员工真实工作日纪实并在线提交多文件申请。",
  filterDepartment: "所属部门",
  filterLocation: "工作地点",
  filterType: "雇佣类型",
  filterAll: "全部",
  clearFilters: "重置筛选",
  openRolesFound: "个在招职位",
  noRolesMatch: "当前筛选条件下暂无在招职位，请重置筛选查看全部岗位。",
  interviewsHeading: "员工真实工作日纪实",
  interviewsSub: "来自一线工程师与项目负责人的真实日程安排与团队工作体验。",
  dayScheduleLabel: "典型工作日安排",
  hiringTimelineHeading: "四步招聘流程",
  step1Title: "第 01 步 · 简历评审",
  step1Desc: "用人部门负责人在 3 个工作日内完成作品集与履历评估并给出回复。",
  step2Title: "第 02 步 · 业务与技术交流",
  step2Desc: "与团队成员进行 45 分钟务实对话，围绕真实项目场景交流。",
  step3Title: "第 03 步 · 跨团队协作评估",
  step3Desc: "通过系统设计或业务案例拆解，确认协作方式与岗位匹配度。",
  step4Title: "第 04 步 · 正式录用与入职计划",
  step4Desc: "提供透明薪酬结构、办公设备清单以及前 90 天成长目标。",

  applyModalTitle: "在线职位申请",
  applyRoleLabel: "申请职位",
  fieldFullName: "姓名",
  fieldEmail: "电子邮箱",
  fieldLocation: "当前所在城市",
  fieldPortfolio: "作品集、GitHub 或 LinkedIn 链接（选填）",
  fieldCoverNote: "个人经历与申请说明",
  fieldAttachments: "简历与作品附件（支持多文件同时上传，自动去重）",
  attachmentsHelper: "一次最多可选择 10 个文件（PDF、DOCX、TXT、PNG），系统将按 SHA-256 哈希自动跳过重复文件。",
  attachmentsSelectBtn: "添加文件",
  attachmentsDedupNotice: "个重复文件已自动去重",
  submitApplicationBtn: "提交申请",
  submittingBtn: "正在提交...",
  applicationSuccessTitle: "申请已提交",
  applicationSuccessDesc: "您的申请已进入招聘评审流程，我们将在 3 个工作日内直接回复。",
  validationNameRequired: "请输入您的姓名（至少 2 个字符）。",
  validationEmailInvalid: "请输入有效的电子邮箱地址。",
  validationNoteShort: "请至少输入 10 个字符简要介绍您的经验。",

  sec04Heading: "公司动态与公告",
  sec04Sub: "安全合规审计、区域扩张进展与年度运营指标发布。",
  allUpdatesLink: "查看全部公司动态",
  contactHeading: "联系我们的团队",
  contactSub: "直接对接项目交付与招聘负责人，明确回复时效，拒绝敷衍回复。",
  fieldCompany: "公司名称",
  fieldTopic: "咨询主题",
  fieldMessage: "需求说明或问题",
  topicScoping: "项目需求评估",
  topicEnterprise: "企业合作",
  topicPress: "媒体与公关",
  topicHiring: "招聘咨询",
  sendInquiryBtn: "发送咨询",
  inquirySuccessMsg: "已收到您的咨询，团队负责人将在承诺时效内回复。",
  slaGuaranteeNote: "回复时效承诺：24 个工作小时内回复。",

  locationSearchPlaceholder: "搜索城市或输入地址...",
  locationMapSelectLabel: "在地图上点选地点",
  locationSelectedCoords: "已选坐标",

  adminHeading: "管理工作台",
  adminSub: "统一维护服务项目、客户案例、在招职位，并通过四阶段看板推进候选人评审。",
  adminTabPipeline: "候选人进度",
  adminTabJobs: "在招职位",
  adminTabCases: "客户案例",
  adminTabServices: "服务项目",
  adminTabInquiries: "客户咨询",
  adminTabSettings: "通知与设置",
  stageNew: "新收到",
  stageScreening: "初筛中",
  stageInterview: "面试中",
  stageOffer: "已发录用",
  moveToStage: "移至阶段",
  addRoleBtn: "发布新职位",
  addCaseBtn: "新增客户案例",
  addServiceBtn: "新增服务板块",
  bulkImportBtn: "批量导入职位（JSON/CSV）",
  bulkImportHelper: "支持一次上传多个 JSON 或 CSV 文件，职位名称与地点相同的记录将自动去重。",
  autoDigestTitle: "每日候选人摘要定时检查",
  autoDigestRunning: "运行中 — 每天 09:00 UTC 自动汇总新增候选人",
  autoDigestStopped: "已停止 — 不再自动执行定时检查",
  autoDigestStopBtn: "不再检查",
  autoDigestResumeBtn: "恢复定时检查",
  notifGuideTitle: "通知渠道配置分步引导",
  notifWebhookLabel: "Slack / Webhook 回调地址",
  notifEmailLabel: "招聘通知接收邮箱",
  saveSettingsBtn: "保存工作台设置",
  settingsSavedToast: "工作台设置已保存。",
  dataSourceSampleBadge: "示例数据",
  dataSourceLiveBadge: "正式数据",
  viewOriginalSource: "查看公开页面",

  mediaInspectorTitle: "图片素材来源说明",
  mediaInspectorSub: "网站内每张图片均明确标注属于原图、参考图还是 AI 生成，方便正式发布前替换。",
  provenanceAi: "AI 生成",
  provenanceOriginal: "原图",
  provenanceReference: "参考图",

  tourTitle: "核心功能分步引导",
  tourStepOf: "/",
  tourPrev: "上一步",
  tourNext: "下一步",
  tourFinish: "完成引导",
  tourStep1Title: "1. 切换三大区域示例企业",
  tourStep1Body: "在顶部栏一键切换美国（奥斯汀）、日本（东京招聘官网）、阿联酋（迪拜）三套完整示例，无需配置任何外部密钥。",
  tourStep1Action: "切换至日本（东京）示例",
  tourStep2Title: "2. 查看响应式布局与图片出处",
  tourStep2Body: "所有页面均针对移动端与桌面端优化。点击「图片来源说明」即可查看每张图片是原图、参考图还是 AI 生成。",
  tourStep2Action: "打开图片来源说明",
  tourStep3Title: "3. 体验招聘中心与多文件去重投递",
  tourStep3Body: "筛选在招职位、查看员工工作日纪实，并尝试同时上传多个附件，体验自动去重提交流程。",
  tourStep3Action: "前往招聘中心",
  tourStep4Title: "4. 在管理后台推进候选人评审",
  tourStep4Body: "在「新收到 → 初筛中 → 面试中 → 已发录用」之间流转候选人，批量导入职位，或随时停止每日自动汇总。",
  tourStep4Action: "打开管理后台",
  tourStep5Title: "5. 连接 Manus MCP 或切换到正式使用",
  tourStep5Body: "打开「让 Manus 替我使用」一键复制 JSON 接入 Manus，或点击「切换到正式使用」清理示例数据并配置贵司信息。",
  tourStep5Action: "打开 Manus MCP 接入页",

  prodWizardTitle: "切换到正式使用",
  prodWizardSub: "按步骤清理示例数据、填写您的企业信息、发布首个正式职位，并按需配置通知渠道。",
  prodStep1Label: "1. 企业信息",
  prodStep2Label: "2. 清理示例数据",
  prodStep3Label: "3. 首个正式职位",
  prodStep4Label: "4. 通知设置（选填）",
  prodClearSampleCheckbox: "清空全部示例职位、示例案例、员工故事及演示候选人",
  prodCompleteBtn: "启用正式使用模式",
  prodSuccessToast: "已成功切换到正式使用模式。",

  mcpHeading: "让 Manus 替我使用",
  mcpSub: "通过自定义 MCP JSON 将企业官网与招聘中心接入 Manus。接口权限自动跟随管理员角色。",
  mcpCopyJsonBtn: "一键复制 MCP JSON",
  mcpCopiedBtn: "已复制到剪贴板",
  mcpRotateKeyBtn: "重置 API 密钥",
  mcpGuideHeading: "五步完成 Manus 接入",
  mcpStep1: "打开 Manus，进入「连接器（Connectors）」。",
  mcpStep2: "点击「添加（Add）」按钮。",
  mcpStep3: "选择「自定义（Custom）」连接器。",
  mcpStep4: "点击「粘贴 JSON（Paste JSON）」，将下方生成的配置完整粘贴进去。",
  mcpStep5: "保存后，即可直接让 Manus 查询/发布/更新职位、总结新候选人、发布公司动态或更新客户案例。",
  mcpToolsHeading: "已内置的角色权限 MCP 工具",
  mcpTestToolBtn: "立即测试调用",

  notFoundHeading: "页面未找到",
  notFoundDesc: "您访问的地址不对应任何有效页面、客户案例或在招职位。",
  returnHomeBtn: "返回首页概览",
  backLink: "返回",
  responsibilitiesHeading: "岗位职责",
  requirementsHeading: "任职要求",
  footerCopyright: "企业官网与招聘中心模板。",
};

const zhTW: UiDictionary = {
  ...zhCN,
  siteTitle: "企業官網與招募中心",
  navHome: "首頁總覽",
  navCases: "客戶案例",
  navCareers: "招募中心",
  navNews: "公司動態",
  navContact: "聯絡我們",
  navAdmin: "管理後台",
  navMcp: "讓 Manus 替我操作",
  ctaContact: "聯絡團隊",
  ctaApply: "應徵此職缺",
  ctaExploreRoles: "查看開放職缺",
  ctaViewCases: "查看客戶案例",
  demoWorkspaceLabel: "範例展示空間",
  productionWorkspaceLabel: "正式營運空間",
  regionPresetLabel: "區域範例",
  regionUsShort: "美國 · 奧斯汀",
  regionJpShort: "日本 · 東京",
  regionAeShort: "阿聯 · 杜拜",
  startTourBtn: "功能導覽",
  switchToProdBtn: "切換至正式使用",
  restoreDemoBtn: "還原範例資料",
  mediaInspectorBtn: "圖片來源標示",
  languageSelectorLabel: "選擇語言",
  missingConfigTitle: "尚未設定應徵通知管道",
  missingConfigDesc:
    "新履歷已儲存於管理後台，但因尚未設定 Webhook 網址或通知信箱，外部提醒目前處於暫停狀態。",
  missingConfigAction: "開啟設定指引",
  heroH1: "協助企業贏得客戶並延攬人才的官網系統。",
  heroSubtext:
    "在高速且支援行動裝置的空間裡，清楚展示服務項目、實證客戶成果與開放職缺。",
  heroTabClient: "企業服務總覽",
  heroTabHiring: "開放職缺",
  heroRolesCountSuffix: "個開放職缺",
  heroFounded: "成立年份",
  heroTeamSize: "團隊人數",
  heroHq: "總部地址",
  heroSla: "回覆時效",
  heroResponseHours: "小時內",
  heroViewRole: "查看職缺",
  heroAllRolesLink: "瀏覽全部開放職缺",
  sec01Heading: "核心服務交付",
  sec01Sub: "三大結構化服務領域，標明具體交付成果、標準時程與對應客戶案例。",
  deliverablesLabel: "核心交付物",
  turnaroundLabel: "標準時程",
  readRelatedCase: "檢視相關客戶案例",
  sec02Heading: "實證客戶成果",
  sec02Sub: "依「營運痛點 → 執行方案 → 量化成果」呈現的真實企業專案。",
  caseProblemLabel: "營運痛點",
  caseExecutionLabel: "執行方案",
  caseOutcomeLabel: "量化成果",
  caseReadFull: "閱讀完整案例",
  caseAllLink: "查看全部客戶案例",
  sec03Heading: "招募中心與開放職缺",
  sec03Sub: "依部門、工作地點與聘僱類型篩選職缺，閱讀員工一日工作紀實並上傳多檔應徵。",
  filterDepartment: "部門",
  filterLocation: "工作地點",
  filterType: "聘僱類型",
  filterAll: "全部",
  clearFilters: "重設篩選",
  openRolesFound: "個開放職缺",
  noRolesMatch: "目前條件下沒有符合的職缺，請重設篩選檢視全部職缺。",
  interviewsHeading: "員工一日工作紀實",
  interviewsSub: "第一線工程師與專案主管分享真實日常排程與團隊協作方式。",
  dayScheduleLabel: "典型工作日行程",
  hiringTimelineHeading: "四階段招募流程",
  step1Title: "第 01 步 · 履歷審閱",
  step1Desc: "用人主管將於 3 個工作天內完成作品集與經歷評估並回覆。",
  step2Title: "第 02 步 · 專業對談",
  step2Desc: "與團隊成員進行 45 分鐘實務對談，討論真實專案情境。",
  step3Title: "第 03 步 · 跨團隊協作評估",
  step3Desc: "透過系統架構或案例演練確認合作節奏與職位契合度。",
  step4Title: "第 04 步 · 正式錄取與報到計畫",
  step4Desc: "提供透明薪酬結構、設備清單與前 90 天入職目標。",
  applyModalTitle: "線上應徵表單",
  applyRoleLabel: "應徵職缺",
  fieldFullName: "姓名",
  fieldEmail: "電子信箱",
  fieldLocation: "目前居住城市",
  fieldPortfolio: "作品集、GitHub 或 LinkedIn 連結（選填）",
  fieldCoverNote: "經歷摘要與應徵說明",
  fieldAttachments: "履歷與作品附件（支援多檔同時上傳並自動去重）",
  attachmentsHelper: "一次最多可選取 10 個檔案（PDF、DOCX、TXT、PNG），相同檔案將依 SHA-256 自動去重。",
  attachmentsSelectBtn: "新增檔案",
  attachmentsDedupNotice: "個重複檔案已自動略過",
  submitApplicationBtn: "送出應徵",
  submittingBtn: "傳送中...",
  applicationSuccessTitle: "已收到您的應徵",
  applicationSuccessDesc: "您的資料已進入招募審閱流程，我們將於 3 個工作天內直接聯繫您。",
  validationNameRequired: "請輸入您的姓名（至少 2 個字元）。",
  validationEmailInvalid: "請輸入有效的電子信箱地址。",
  validationNoteShort: "請至少輸入 10 個字元簡述您的經歷。",
  sec04Heading: "公司動態與公告",
  sec04Sub: "資安稽核報告、區域據點拓展與年度營運數據。",
  allUpdatesLink: "查看全部公司動態",
  contactHeading: "聯絡我們的團隊",
  contactSub: "直接對接交付與招募窗口，明確回覆時效。",
  fieldCompany: "公司名稱",
  fieldTopic: "洽詢主題",
  fieldMessage: "專案需求或問題",
  topicScoping: "專案需求評估",
  topicEnterprise: "企業合作",
  topicPress: "媒體公關",
  topicHiring: "招募洽詢",
  sendInquiryBtn: "送出洽詢",
  inquirySuccessMsg: "已收到您的洽詢，負責人將於 24 個工作小時內回覆。",
  slaGuaranteeNote: "回覆時效承諾：24 個工作小時內回覆。",
  locationSearchPlaceholder: "搜尋城市或輸入地址...",
  locationMapSelectLabel: "於地圖點選地點",
  locationSelectedCoords: "已選座標",
  adminHeading: "管理工作區",
  adminSub: "管理服務項目、客戶案例、開放職缺，並於四階段看板審閱應徵者。",
  adminTabPipeline: "應徵者進度",
  adminTabJobs: "開放職缺",
  adminTabCases: "客戶案例",
  adminTabServices: "服務項目",
  adminTabInquiries: "客戶洽詢",
  adminTabSettings: "通知與設定",
  stageNew: "新收到",
  stageScreening: "履歷初篩",
  stageInterview: "面試中",
  stageOffer: "核發錄取",
  moveToStage: "移至階段",
  addRoleBtn: "發布新職缺",
  addCaseBtn: "新增客戶案例",
  addServiceBtn: "新增服務項目",
  bulkImportBtn: "批次匯入職缺（JSON/CSV）",
  bulkImportHelper: "支援一次上傳多個 JSON 或 CSV 檔案，重複職缺將自動去重。",
  autoDigestTitle: "每日應徵摘要定時彙整",
  autoDigestRunning: "執行中 — 每日 09:00 UTC 自動彙整新應徵者",
  autoDigestStopped: "已停止 — 不再執行定時檢查",
  autoDigestStopBtn: "停止檢查",
  autoDigestResumeBtn: "恢復檢查",
  notifGuideTitle: "通知管道設定步驟",
  notifWebhookLabel: "Slack / Webhook 網址",
  notifEmailLabel: "招募通知收件信箱",
  saveSettingsBtn: "儲存工作區設定",
  settingsSavedToast: "工作區設定已儲存。",
  dataSourceSampleBadge: "範例資料",
  dataSourceLiveBadge: "正式資料",
  viewOriginalSource: "檢視公開頁面",
  mediaInspectorTitle: "視覺素材來源檢視",
  mediaInspectorSub: "網站內每張圖片皆清楚標示原圖、參考圖或 AI 生成。",
  provenanceAi: "AI 生成",
  provenanceOriginal: "原圖",
  provenanceReference: "參考圖",
  tourTitle: "互動功能導覽",
  tourPrev: "上一步",
  tourNext: "下一步",
  tourFinish: "完成導覽",
  tourStep1Title: "1. 切換三大區域企業範例",
  tourStep1Body: "於上方列一鍵切換美國（奧斯汀）、日本（東京招募官網）與阿聯（杜拜）三組完整範例，免設定外部金鑰即可體驗。",
  tourStep1Action: "預覽日本（東京）範例",
  tourStep2Title: "2. 檢視響應式版面與圖片來源",
  tourStep2Body: "所有頁面皆兼顧手機與桌面瀏覽體驗。開啟「圖片來源標示」即可檢視原圖、參考圖或 AI 生成來源。",
  tourStep2Action: "開啟圖片來源標示",
  tourStep3Title: "3. 體驗招募中心與多檔去重應徵",
  tourStep3Body: "篩選職缺、瀏覽員工一日工作紀實，並測試多檔案同時上傳與自動去重。",
  tourStep3Action: "前往招募中心",
  tourStep4Title: "4. 於管理後台推動應徵者進度",
  tourStep4Body: "於四個階段間移動應徵者、批次匯入職缺，或隨時停止定時摘要檢查。",
  tourStep4Action: "開啟管理工作區",
  tourStep5Title: "5. 連接 Manus MCP 或切換正式營運",
  tourStep5Body: "於「讓 Manus 替我操作」複製 JSON 即可串接 Manus，或立即清空範例切換至貴公司正式資料。",
  tourStep5Action: "開啟 Manus MCP 設定",
  prodWizardTitle: "切換至正式營運空間",
  prodWizardSub: "依序清除範例資料、設定公司簡介、建立首個職缺並設定選用通知管道。",
  prodStep1Label: "1. 公司資料",
  prodStep2Label: "2. 清除範例資料",
  prodStep3Label: "3. 首個正式職缺",
  prodStep4Label: "4. 通知管道（選填）",
  prodClearSampleCheckbox: "清除所有範例職缺、案例、員工故事與示範應徵者",
  prodCompleteBtn: "啟用正式營運模式",
  prodSuccessToast: "已切換至正式營運模式。",
  mcpHeading: "讓 Manus 替我操作",
  mcpSub: "透過自訂 MCP JSON 將企業官網與招募中心串接至 Manus，權限自動對應管理員角色。",
  mcpCopyJsonBtn: "一鍵複製 MCP JSON",
  mcpCopiedBtn: "已複製到剪貼簿",
  mcpRotateKeyBtn: "重新產生 API 金鑰",
  mcpGuideHeading: "五步驟完成連接",
  mcpStep1: "開啟 Manus 並前往「連接器（Connectors）」。",
  mcpStep2: "點擊「新增（Add）」。",
  mcpStep3: "選擇「自訂（Custom）」連接器。",
  mcpStep4: "點擊「貼上 JSON（Paste JSON）」並貼上下方設定。",
  mcpStep5: "儲存後即可由 Manus 自動查詢、新增或更新職缺、彙整新應徵者與發布公司動態。",
  mcpToolsHeading: "可用的角色權限 MCP 工具",
  mcpTestToolBtn: "立即測試呼叫",
  notFoundHeading: "找不到頁面",
  notFoundDesc: "您造訪的網址並未對應任何有效頁面、客戶案例或開放職缺。",
  returnHomeBtn: "返回首頁總覽",
  backLink: "返回",
  responsibilitiesHeading: "主要職責",
  requirementsHeading: "條件要求",
  footerCopyright: "企業官網與招募中心範本。",
};

const zhHK: UiDictionary = {
  ...zhTW,
  siteTitle: "企業官網及招聘中心",
  navCareers: "招聘中心",
  ctaApply: "申請此職位",
  ctaExploreRoles: "查看空缺職位",
  demoWorkspaceLabel: "示範體驗空間",
  productionWorkspaceLabel: "正式使用空間",
  regionUsShort: "美國 · 奧斯汀",
  regionJpShort: "日本 · 東京",
  regionAeShort: "阿聯酋 · 杜拜",
  switchToProdBtn: "切換至正式使用",
  heroH1: "助企業贏取客戶與招攬人才的官網系統。",
  heroTabHiring: "空缺職位",
  heroRolesCountSuffix: "個空缺",
  sec03Heading: "招聘中心及空缺職位",
  openRolesFound: "個空缺職位",
  applyModalTitle: "網上職位申請表",
  applyRoleLabel: "申請職位",
  fieldAttachments: "履歷表及作品附件（支援多檔案同時上載並自動去重）",
  attachmentsSelectBtn: "加入檔案",
  submitApplicationBtn: "遞交申請",
  applicationSuccessTitle: "已收到你的申請",
  applicationSuccessDesc: "你的資料已進入招聘評審流程，我們將於 3 個工作天內直接回覆。",
  adminTabPipeline: "應徵者進度",
  adminTabJobs: "空缺職位",
  stageScreening: "初步篩選",
  stageOffer: "發出聘書",
  mcpHeading: "讓 Manus 替我操作",
  mcpStep4: "點擊「貼上 JSON（Paste JSON）」並貼上以下設定。",
  footerCopyright: "企業官網及招聘中心範本。",
};

const ko: UiDictionary = {
  siteTitle: "기업 웹사이트 및 채용 허브",
  navHome: "개요",
  navCases: "고객 사례",
  navCareers: "채용 허브",
  navNews: "회사 소식",
  navContact: "문의하기",
  navAdmin: "관리자",
  navMcp: "Manus에게 맡기기",
  ctaContact: "팀에 문의하기",
  ctaApply: "이 포지션 지원하기",
  ctaExploreRoles: "채용 공고 보기",
  ctaViewCases: "고객 사례 보기",

  demoWorkspaceLabel: "샘플 체험 워크스페이스",
  productionWorkspaceLabel: "운영 워크스페이스",
  regionPresetLabel: "지역 프리셋",
  regionUsShort: "미국 · 오스틴",
  regionJpShort: "일본 · 도쿄",
  regionAeShort: "UAE · 두바이",
  startTourBtn: "기능 가이드",
  switchToProdBtn: "실제 운영으로 전환",
  restoreDemoBtn: "샘플 데이터 복원",
  mediaInspectorBtn: "이미지 출처",
  languageSelectorLabel: "언어 선택",

  missingConfigTitle: "지원 알림 채널이 설정되지 않았습니다",
  missingConfigDesc:
    "신규 지원서는 관리자 화면에 저장되지만 Webhook URL 또는 수신 이메일이 없어 외부 알림이 중지되어 있습니다.",
  missingConfigAction: "설정 가이드 열기",

  heroH1: "고객 확보와 인재 채용을 함께 이끄는 기업 웹사이트.",
  heroSubtext:
    "핵심 서비스, 검증된 고객 성과, 채용 공고를 모바일 친화적인 단일 워크스페이스에서 명확하게 전달하세요.",
  heroTabClient: "기업 서비스 개요",
  heroTabHiring: "채용 중인 포지션",
  heroRolesCountSuffix: "개 진행 중",
  heroFounded: "설립 연도",
  heroTeamSize: "팀 규모",
  heroHq: "본사 위치",
  heroSla: "응답 기준",
  heroResponseHours: "시간 이내",
  heroViewRole: "상세 보기",
  heroAllRolesLink: "전체 채용 공고 보기",

  sec01Heading: "핵심 제공 서비스",
  sec01Sub: "구체적인 산출물, 표준 일정, 관련 고객 사례가 연결된 세 가지 전문 서비스 영역.",
  deliverablesLabel: "주요 산출물",
  turnaroundLabel: "예상 기간",
  readRelatedCase: "관련 고객 사례 확인",

  sec02Heading: "검증된 고객 프로젝트",
  sec02Sub: "운영 과제, 실행 방식, 정량 성과 순으로 정리한 실제 기업 수행 사례입니다.",
  caseProblemLabel: "해결 과제",
  caseExecutionLabel: "실행 내역",
  caseOutcomeLabel: "정량 성과",
  caseReadFull: "사례 자세히 보기",
  caseAllLink: "모든 고객 사례 보기",

  sec03Heading: "채용 허브 및 채용 공고",
  sec03Sub: "부서, 근무지, 고용 형태별로 공고를 필터링하고 구성원의 하루 인터뷰와 4단계 채용 절차를 확인하세요.",
  filterDepartment: "부서",
  filterLocation: "근무지",
  filterType: "고용 형태",
  filterAll: "전체",
  clearFilters: "필터 초기화",
  openRolesFound: "개 채용 포지션",
  noRolesMatch: "선택한 조건에 맞는 포지션이 없습니다. 필터를 초기화해 전체 공고를 확인하세요.",
  interviewsHeading: "구성원 하루 인터뷰",
  interviewsSub: "현업 엔지니어와 프로젝트 리드가 공유하는 실제 일과와 협업 방식입니다.",
  dayScheduleLabel: "일반적인 하루 일과",
  hiringTimelineHeading: "채용 프로세스 (4단계)",
  step1Title: "1단계 · 서류 검토",
  step1Desc: "채용 담당 매니저가 경력과 작업물을 검토하고 3영업일 이내에 회신합니다.",
  step2Title: "2단계 · 실무 인터뷰",
  step2Desc: "현업 동료와 45분간 실제 팀 과제와 기술적 의사결정을 논의합니다.",
  step3Title: "3단계 · 협업 세션",
  step3Desc: "유관 부서 파트너와 아키텍처 또는 케이스 워크스루를 진행합니다.",
  step4Title: "4단계 · 최종 오퍼 및 온보딩",
  step4Desc: "투명한 보상 내역, 장비 지원, 입사 후 90일 계획을 서면으로 전달합니다.",

  applyModalTitle: "온라인 지원서 제출",
  applyRoleLabel: "지원 포지션",
  fieldFullName: "이름",
  fieldEmail: "이메일 주소",
  fieldLocation: "현재 거주 도시",
  fieldPortfolio: "포트폴리오, GitHub 또는 LinkedIn URL (선택)",
  fieldCoverNote: "관련 경력 및 지원 요약",
  fieldAttachments: "이력서 및 참고 자료 (다중 파일 첨부, 중복 자동 제거)",
  attachmentsHelper: "최대 10개 파일(PDF, DOCX, TXT, PNG)을 동시에 첨부할 수 있으며 SHA-256 해시로 중복 파일을 자동 제거합니다.",
  attachmentsSelectBtn: "파일 추가",
  attachmentsDedupNotice: "개의 중복 파일이 자동으로 제외되었습니다",
  submitApplicationBtn: "지원서 제출",
  submittingBtn: "제출 중...",
  applicationSuccessTitle: "지원이 접수되었습니다",
  applicationSuccessDesc: "지원서가 채용 파이프라인에 등록되었습니다. 3영업일 이내에 직접 안내드리겠습니다.",
  validationNameRequired: "이름을 2자 이상 입력해 주세요.",
  validationEmailInvalid: "유효한 이메일 주소를 입력해 주세요.",
  validationNoteShort: "관련 경력을 10자 이상 입력해 주세요.",

  sec04Heading: "회사 소식 및 공지",
  sec04Sub: "보안 인증 갱신, 거점 확장 및 연간 운영 지표 발표.",
  allUpdatesLink: "모든 소식 보기",
  contactHeading: "팀에 문의하기",
  contactSub: "프로젝트 및 채용 담당자에게 직접 전달되며 명확한 응답 시간을 보장합니다.",
  fieldCompany: "회사명",
  fieldTopic: "문의 유형",
  fieldMessage: "프로젝트 범위 또는 문의 내용",
  topicScoping: "프로젝트 범위 상담",
  topicEnterprise: "기업 파트너십",
  topicPress: "언론 및 홍보",
  topicHiring: "채용 문의",
  sendInquiryBtn: "문의 보내기",
  inquirySuccessMsg: "문의가 접수되었습니다. 담당자가 24영업시간 이내에 답변드립니다.",
  slaGuaranteeNote: "응답 기준: 24영업시간 이내 회신.",

  locationSearchPlaceholder: "도시 검색 또는 주소 입력...",
  locationMapSelectLabel: "지도에서 위치 선택",
  locationSelectedCoords: "선택된 좌표",

  adminHeading: "관리자 워크스페이스",
  adminSub: "서비스, 고객 사례, 채용 공고를 관리하고 지원자 파이프라인을 단계별로 검토합니다.",
  adminTabPipeline: "지원자 파이프라인",
  adminTabJobs: "채용 공고",
  adminTabCases: "고객 사례",
  adminTabServices: "서비스",
  adminTabInquiries: "고객 문의",
  adminTabSettings: "설정 및 알림",
  stageNew: "신규 접수",
  stageScreening: "서류 검토",
  stageInterview: "면접 진행",
  stageOffer: "오퍼 발송",
  moveToStage: "단계 이동",
  addRoleBtn: "새 포지션 등록",
  addCaseBtn: "고객 사례 추가",
  addServiceBtn: "서비스 추가",
  bulkImportBtn: "채용 공고 일괄 가져오기 (JSON/CSV)",
  bulkImportHelper: "여러 JSON 또는 CSV 파일을 한 번에 업로드하며 제목+근무지가 동일한 항목은 자동 중복 제거됩니다.",
  autoDigestTitle: "매일 지원자 요약 자동 확인",
  autoDigestRunning: "실행 중 — 매일 09:00 UTC 신규 지원자 요약 발송",
  autoDigestStopped: "중지됨 — 자동 요약 확인이 실행되지 않습니다",
  autoDigestStopBtn: "자동 확인 중지",
  autoDigestResumeBtn: "자동 확인 재개",
  notifGuideTitle: "알림 채널 단계별 설정 가이드",
  notifWebhookLabel: "Slack / Webhook 엔드포인트 URL",
  notifEmailLabel: "채용 알림 수신 이메일",
  saveSettingsBtn: "워크스페이스 설정 저장",
  settingsSavedToast: "설정이 저장되었습니다.",
  dataSourceSampleBadge: "샘플 데이터",
  dataSourceLiveBadge: "운영 데이터",
  viewOriginalSource: "공개 페이지 보기",

  mediaInspectorTitle: "이미지 출처 및 생성 정보",
  mediaInspectorSub: "사이트의 모든 이미지는 원본 사진, 참고 이미지, AI 생성 여부를 명확히 표기합니다.",
  provenanceAi: "AI 생성",
  provenanceOriginal: "원본 사진",
  provenanceReference: "참고 이미지",

  tourTitle: "인터랙티브 기능 안내",
  tourStepOf: "/",
  tourPrev: "이전",
  tourNext: "다음 단계",
  tourFinish: "안내 완료",
  tourStep1Title: "1. 3개 지역 기업 프리셋 전환",
  tourStep1Body: "상단 바에서 미국(오스틴), 일본(도쿄 채용 사이트), UAE(두바이) 샘플 데이터를 외부 API 키 없이 즉시 비교할 수 있습니다.",
  tourStep1Action: "일본(도쿄) 프리셋 보기",
  tourStep2Title: "2. 반응형 레이아웃과 이미지 출처 확인",
  tourStep2Body: "데스크톱과 모바일 모두에 최적화되어 있습니다. 이미지 출처 버튼을 눌러 각 사진의 출처를 확인하세요.",
  tourStep2Action: "이미지 출처 열기",
  tourStep3Title: "3. 채용 허브 및 다중 파일 지원 테스트",
  tourStep3Body: "공고 필터링, 구성원 하루 일정 확인, 중복 자동 제거가 포함된 다중 파일 지원서를 직접 제출해 보세요.",
  tourStep3Action: "채용 허브로 이동",
  tourStep4Title: "4. 관리자 파이프라인에서 지원자 검토",
  tourStep4Body: "신규 접수에서 오퍼 발송까지 지원자 상태를 이동하고, 공고 일괄 가져오기 또는 자동 요약 중지를 테스트할 수 있습니다.",
  tourStep4Action: "관리자 워크스페이스 열기",
  tourStep5Title: "5. Manus MCP 연결 또는 실제 운영 전환",
  tourStep5Body: "'Manus에게 맡기기'에서 JSON을 복사해 연동하거나, 원클릭으로 샘플을 정리하고 실제 회사 운영을 시작하세요.",
  tourStep5Action: "Manus MCP 설정 열기",

  prodWizardTitle: "실제 운영 모드로 전환",
  prodWizardSub: "샘플 데이터를 정리하고 회사 프로필, 첫 채용 공고, 선택 알림 설정을 단계별로 완료하세요.",
  prodStep1Label: "1. 회사 프로필",
  prodStep2Label: "2. 샘플 데이터 정리",
  prodStep3Label: "3. 첫 채용 공고",
  prodStep4Label: "4. 알림 채널 (선택)",
  prodClearSampleCheckbox: "모든 샘플 공고, 고객 사례, 인터뷰, 데모 지원자를 삭제합니다",
  prodCompleteBtn: "운영 모드 시작",
  prodSuccessToast: "실제 운영 모드가 활성화되었습니다.",

  mcpHeading: "Manus에게 맡기기",
  mcpSub: "커스텀 MCP JSON으로 이 기업 웹사이트와 채용 허브를 Manus에 연결하세요. 권한은 관리자 역할과 자동으로 연동됩니다.",
  mcpCopyJsonBtn: "MCP JSON 복사",
  mcpCopiedBtn: "복사 완료",
  mcpRotateKeyBtn: "API 키 재발급",
  mcpGuideHeading: "5단계 연결 방법",
  mcpStep1: "Manus에서 커넥터(Connectors) 메뉴로 이동합니다.",
  mcpStep2: "추가(Add) 버튼을 클릭합니다.",
  mcpStep3: "커넥터 유형에서 커스텀(Custom)을 선택합니다.",
  mcpStep4: "JSON 붙여넣기(Paste JSON)를 선택하고 아래 설정을 붙여넣습니다.",
  mcpStep5: "저장하면 Manus가 채용 공고 관리, 신규 지원자 요약, 회사 소식 게시, 고객 사례 수정을 수행할 수 있습니다.",
  mcpToolsHeading: "제공되는 역할 기반 MCP 도구",
  mcpTestToolBtn: "실시간 테스트",

  notFoundHeading: "페이지를 찾을 수 없습니다",
  notFoundDesc: "요청하신 주소에 해당하는 페이지, 고객 사례 또는 채용 공고가 존재하지 않습니다.",
  returnHomeBtn: "홈으로 돌아가기",
  backLink: "뒤로",
  responsibilitiesHeading: "주요 업무",
  requirementsHeading: "자격 요건",
  footerCopyright: "기업 웹사이트 및 채용 허브 템플릿.",
};

const ptBR: UiDictionary = {
  siteTitle: "Site Corporativo e Central de Vagas",
  navHome: "Visão Geral",
  navCases: "Estudos de Caso",
  navCareers: "Vagas",
  navNews: "Atualizações",
  navContact: "Contato",
  navAdmin: "Painel",
  navMcp: "Deixar o Manus usar por mim",
  ctaContact: "Falar com a equipe",
  ctaApply: "Candidatar-se",
  ctaExploreRoles: "Ver vagas abertas",
  ctaViewCases: "Ver estudos de caso",

  demoWorkspaceLabel: "Ambiente de Demonstração",
  productionWorkspaceLabel: "Ambiente de Produção",
  regionPresetLabel: "Mercado",
  regionUsShort: "EUA · Austin",
  regionJpShort: "Japão · Tóquio",
  regionAeShort: "EAU · Dubai",
  startTourBtn: "Guia interativo",
  switchToProdBtn: "Mudar para Produção",
  restoreDemoBtn: "Voltar aos exemplos",
  mediaInspectorBtn: "Origem das imagens",
  languageSelectorLabel: "Selecionar idioma",

  missingConfigTitle: "Canal de alertas de candidaturas não configurado",
  missingConfigDesc:
    "As novas candidaturas são salvas no Painel, mas alertas externos estão pausados porque nenhum webhook ou e-mail foi configurado.",
  missingConfigAction: "Abrir guia de configuração",

  heroH1: "Um site corporativo feito para conquistar clientes e contratar talentos.",
  heroSubtext:
    "Apresente serviços, resultados auditados e vagas abertas em um único espaço rápido e pronto para celular.",
  heroTabClient: "Visão para Clientes",
  heroTabHiring: "Vagas Abertas",
  heroRolesCountSuffix: "vagas ativas",
  heroFounded: "Fundação",
  heroTeamSize: "Equipe",
  heroHq: "Sede",
  heroSla: "Tempo de resposta",
  heroResponseHours: "horas máx.",
  heroViewRole: "Ver vaga",
  heroAllRolesLink: "Explorar todas as vagas abertas",

  sec01Heading: "O Que Entregamos",
  sec01Sub: "Três frentes estruturadas com entregáveis definidos, prazos claros e estudos de caso vinculados.",
  deliverablesLabel: "Principais entregáveis",
  turnaroundLabel: "Prazo típico",
  readRelatedCase: "Ver estudo de caso relacionado",

  sec02Heading: "Projetos Verificados",
  sec02Sub: "Entregas reais organizadas em Problema, Execução e Resultado Mensurável.",
  caseProblemLabel: "Problema",
  caseExecutionLabel: "Execução",
  caseOutcomeLabel: "Resultado Mensurável",
  caseReadFull: "Ler detalhes do caso",
  caseAllLink: "Ver todos os estudos de caso",

  sec03Heading: "Central de Vagas e Carreiras",
  sec03Sub: "Filtre vagas por área, local e contrato, leia rotinas reais da equipe e envie múltiplos arquivos sem duplicatas.",
  filterDepartment: "Departamento",
  filterLocation: "Localização",
  filterType: "Tipo de contrato",
  filterAll: "Todos",
  clearFilters: "Limpar filtros",
  openRolesFound: "vagas abertas",
  noRolesMatch: "Nenhuma vaga corresponde aos filtros atuais. Limpe os filtros para ver todas.",
  interviewsHeading: "Entrevistas: Um Dia na Rotina",
  interviewsSub: "Agendas reais e relatos diretos de engenheiros e lideranças que conduzem nossos projetos.",
  dayScheduleLabel: "Rotina típica",
  hiringTimelineHeading: "Etapas do Processo Seletivo",
  step1Title: "Etapa 01 · Análise de Perfil",
  step1Desc: "A liderança avalia seu portfólio e experiência em até 3 dias úteis.",
  step2Title: "Etapa 02 · Conversa Técnica",
  step2Desc: "Bate-papo de 45 minutos com um par sobre desafios reais do time.",
  step3Title: "Etapa 03 · Sessão de Colaboração",
  step3Desc: "Exercício estruturado de arquitetura ou estudo de caso com áreas parceiras.",
  step4Title: "Etapa 04 · Proposta e Integração",
  step4Desc: "Detalhamento transparente de remuneração, equipamentos e plano de 90 dias.",

  applyModalTitle: "Enviar candidatura",
  applyRoleLabel: "Candidatando-se para",
  fieldFullName: "Nome completo",
  fieldEmail: "E-mail",
  fieldLocation: "Cidade / localização atual",
  fieldPortfolio: "URL de portfólio, GitHub ou LinkedIn (opcional)",
  fieldCoverNote: "Resumo da experiência relevante",
  fieldAttachments: "Currículo e anexos (múltiplos arquivos com deduplicação automática)",
  attachmentsHelper: "Selecione até 10 arquivos (PDF, DOCX, TXT, PNG). Arquivos idênticos são removidos automaticamente via SHA-256.",
  attachmentsSelectBtn: "Adicionar arquivos",
  attachmentsDedupNotice: "arquivo(s) duplicado(s) ignorado(s) automaticamente",
  submitApplicationBtn: "Enviar candidatura",
  submittingBtn: "Enviando...",
  applicationSuccessTitle: "Candidatura registrada",
  applicationSuccessDesc: "Seu envio já está no funil seletivo. Retornaremos diretamente em até 3 dias úteis.",
  validationNameRequired: "Informe seu nome completo (mínimo de 2 caracteres).",
  validationEmailInvalid: "Informe um endereço de e-mail válido.",
  validationNoteShort: "Inclua pelo menos 10 caracteres resumindo sua experiência.",

  sec04Heading: "Atualizações da Empresa",
  sec04Sub: "Auditorias de conformidade, novos escritórios e relatórios operacionais.",
  allUpdatesLink: "Ver todas as atualizações",
  contactHeading: "Fale com Nossa Equipe",
  contactSub: "Direcionamento imediato para líderes de entrega e recrutamento com prazo claro de resposta.",
  fieldCompany: "Empresa",
  fieldTopic: "Assunto",
  fieldMessage: "Escopo do projeto ou dúvida",
  topicScoping: "Escopo de Projeto",
  topicEnterprise: "Parceria Corporativa",
  topicPress: "Imprensa",
  topicHiring: "Recrutamento",
  sendInquiryBtn: "Enviar mensagem",
  inquirySuccessMsg: "Mensagem recebida. Um líder responderá dentro do prazo publicado.",
  slaGuaranteeNote: "Compromisso de resposta: em até 24 horas úteis.",

  locationSearchPlaceholder: "Buscar cidade ou digitar endereço...",
  locationMapSelectLabel: "Selecionar no mapa regional",
  locationSelectedCoords: "Coordenadas selecionadas",

  adminHeading: "Painel Administrativo",
  adminSub: "Gerencie serviços, estudos de caso, vagas e avalie candidatos em um funil organizado.",
  adminTabPipeline: "Funil de Candidatos",
  adminTabJobs: "Vagas Abertas",
  adminTabCases: "Estudos de Caso",
  adminTabServices: "Serviços",
  adminTabInquiries: "Mensagens",
  adminTabSettings: "Configurações e Alertas",
  stageNew: "Novo",
  stageScreening: "Triagem",
  stageInterview: "Entrevista",
  stageOffer: "Proposta",
  moveToStage: "Mover para",
  addRoleBtn: "Publicar nova vaga",
  addCaseBtn: "Adicionar caso",
  addServiceBtn: "Adicionar serviço",
  bulkImportBtn: "Importar vagas em lote (JSON/CSV)",
  bulkImportHelper: "Envie múltiplos arquivos JSON ou CSV de uma vez. Vagas duplicadas são ignoradas automaticamente.",
  autoDigestTitle: "Resumo Diário Automático de Candidatos",
  autoDigestRunning: "Ativo — envia resumo diário às 09:00 UTC",
  autoDigestStopped: "Pausado — nenhuma verificação automática será executada",
  autoDigestStopBtn: "Parar verificação",
  autoDigestResumeBtn: "Retomar resumo",
  notifGuideTitle: "Guia Passo a Passo de Notificações",
  notifWebhookLabel: "URL do Webhook / Slack",
  notifEmailLabel: "E-mail para alertas de vagas",
  saveSettingsBtn: "Salvar configurações",
  settingsSavedToast: "Configurações salvas.",
  dataSourceSampleBadge: "Dados de exemplo",
  dataSourceLiveBadge: "Registro real",
  viewOriginalSource: "Ver página pública",

  mediaInspectorTitle: "Origem dos Recursos Visuais",
  mediaInspectorSub: "Cada fotografia informa se é gerada por IA, foto original ou imagem de referência.",
  provenanceAi: "Gerada por IA",
  provenanceOriginal: "Original",
  provenanceReference: "Referência",

  tourTitle: "Tour Interativo do Sistema",
  tourStepOf: "de",
  tourPrev: "Anterior",
  tourNext: "Próximo",
  tourFinish: "Concluir guia",
  tourStep1Title: "1. Alterne perfis regionais de exemplo",
  tourStep1Body: "Compare imediatamente os perfis dos EUA (Austin), Japão (Tóquio) e EAU (Dubai) sem precisar de chaves externas.",
  tourStep1Action: "Visualizar perfil Japão (Tóquio)",
  tourStep2Title: "2. Confira responsividade e origem das mídias",
  tourStep2Body: "Todas as seções se adaptam ao celular e ao desktop. Abra Origem das imagens para auditar cada foto.",
  tourStep2Action: "Abrir origem das imagens",
  tourStep3Title: "3. Teste a Central de Vagas com múltiplos anexos",
  tourStep3Body: "Filtre vagas, explore entrevistas de rotina e envie uma candidatura com deduplicação automática.",
  tourStep3Action: "Ir para Vagas",
  tourStep4Title: "4. Gerencie candidatos no Painel",
  tourStep4Body: "Mova candidatos entre Novo, Triagem, Entrevista e Proposta ou pause o resumo automático.",
  tourStep4Action: "Abrir Painel",
  tourStep5Title: "5. Conecte o Manus MCP ou mude para Produção",
  tourStep5Body: "Copie o JSON em 'Deixar o Manus usar por mim' ou ative o modo de produção com os dados da sua empresa.",
  tourStep5Action: "Abrir conexão Manus MCP",

  prodWizardTitle: "Mudar para Ambiente de Produção",
  prodWizardSub: "Substitua os exemplos pelo perfil real da sua organização, sua primeira vaga e alertas opcionais.",
  prodStep1Label: "1. Perfil da Empresa",
  prodStep2Label: "2. Limpeza de Exemplos",
  prodStep3Label: "3. Primeira Vaga",
  prodStep4Label: "4. Alertas (Opcional)",
  prodClearSampleCheckbox: "Remover todas as vagas, casos, entrevistas e candidatos de exemplo",
  prodCompleteBtn: "Ativar Modo de Produção",
  prodSuccessToast: "Modo de produção ativado.",

  mcpHeading: "Deixar o Manus usar por mim",
  mcpSub: "Conecte este site ao Manus via JSON de MCP personalizado. As permissões seguem o perfil de Administrador.",
  mcpCopyJsonBtn: "Copiar JSON do MCP",
  mcpCopiedBtn: "Copiado",
  mcpRotateKeyBtn: "Renovar chave de API",
  mcpGuideHeading: "Conectar em 5 Passos",
  mcpStep1: "Abra o Manus e acesse Conectores (Connectors).",
  mcpStep2: "Clique em Adicionar (Add).",
  mcpStep3: "Escolha Personalizado (Custom).",
  mcpStep4: "Selecione Colar JSON (Paste JSON) e cole a configuração abaixo.",
  mcpStep5: "Salve para permitir que o Manus publique vagas, resuma candidatos e atualize casos.",
  mcpToolsHeading: "Ferramentas MCP Disponíveis",
  mcpTestToolBtn: "Executar teste",

  notFoundHeading: "Página não encontrada",
  notFoundDesc: "O endereço solicitado não corresponde a uma página, caso ou vaga ativa.",
  returnHomeBtn: "Voltar à visão geral",
  backLink: "Voltar",
  responsibilitiesHeading: "Responsabilidades",
  requirementsHeading: "Requisitos",
  footerCopyright: "Modelo de Site Corporativo e Central de Vagas.",
};

const esES: UiDictionary = {
  siteTitle: "Web Corporativa y Portal de Empleo",
  navHome: "Inicio",
  navCases: "Casos de Éxito",
  navCareers: "Empleo",
  navNews: "Noticias",
  navContact: "Contacto",
  navAdmin: "Gestión",
  navMcp: "Dejar que Manus lo use por mí",
  ctaContact: "Contactar con el equipo",
  ctaApply: "Inscribirse en la vacante",
  ctaExploreRoles: "Ver vacantes abiertas",
  ctaViewCases: "Ver casos de éxito",

  demoWorkspaceLabel: "Entorno de Demostración",
  productionWorkspaceLabel: "Entorno de Producción",
  regionPresetLabel: "Mercado",
  regionUsShort: "EE. UU. · Austin",
  regionJpShort: "Japón · Tokio",
  regionAeShort: "EAU · Dubái",
  startTourBtn: "Guía paso a paso",
  switchToProdBtn: "Pasar a Producción",
  restoreDemoBtn: "Restaurar datos de ejemplo",
  mediaInspectorBtn: "Origen de imágenes",
  languageSelectorLabel: "Seleccionar idioma",

  missingConfigTitle: "Canal de avisos de candidaturas sin configurar",
  missingConfigDesc:
    "Las candidaturas se guardan en Gestión, pero los avisos externos están pausados porque no hay webhook ni correo configurado.",
  missingConfigAction: "Abrir guía de configuración",

  heroH1: "Una web corporativa diseñada para captar clientes y contratar talento.",
  heroSubtext:
    "Muestra tus servicios, resultados verificados y vacantes abiertas en un espacio rápido y adaptado a móvil.",
  heroTabClient: "Resumen Corporativo",
  heroTabHiring: "Vacantes Abiertas",
  heroRolesCountSuffix: "puestos activos",
  heroFounded: "Fundación",
  heroTeamSize: "Equipo",
  heroHq: "Sede",
  heroSla: "Tiempo de respuesta",
  heroResponseHours: "horas máx.",
  heroViewRole: "Ver puesto",
  heroAllRolesLink: "Explorar todas las vacantes",

  sec01Heading: "Qué Entregamos",
  sec01Sub: "Tres áreas de entrega con entregables concretos, plazos claros y enlaces a casos verificados.",
  deliverablesLabel: "Entregables clave",
  turnaroundLabel: "Plazo habitual",
  readRelatedCase: "Ver caso de éxito relacionado",

  sec02Heading: "Trabajo Verificado con Clientes",
  sec02Sub: "Proyectos reales estructurados en Problema, Ejecución y Resultado Medible.",
  caseProblemLabel: "Problema",
  caseExecutionLabel: "Ejecución",
  caseOutcomeLabel: "Resultado Medible",
  caseReadFull: "Leer caso completo",
  caseAllLink: "Ver todos los casos",

  sec03Heading: "Portal de Empleo y Vacantes",
  sec03Sub: "Filtra puestos por departamento, ubicación o contrato, lee entrevistas del equipo y adjunta varios archivos sin duplicados.",
  filterDepartment: "Departamento",
  filterLocation: "Ubicación",
  filterType: "Tipo de contrato",
  filterAll: "Todos",
  clearFilters: "Restablecer filtros",
  openRolesFound: "vacantes abiertas",
  noRolesMatch: "No hay vacantes para estos filtros. Restablece los filtros para ver todos los puestos.",
  interviewsHeading: "Entrevistas: Un Día en el Equipo",
  interviewsSub: "Horarios reales y testimonios directos de ingenieros y responsables de entrega.",
  dayScheduleLabel: "Jornada habitual",
  hiringTimelineHeading: "Proceso de Selección",
  step1Title: "Paso 01 · Evaluación de Candidatura",
  step1Desc: "El responsable del equipo revisa tu experiencia y responde en un máximo de 3 días laborables.",
  step2Title: "Paso 02 · Conversación Práctica",
  step2Desc: "Charla de 45 minutos con un compañero sobre retos reales del equipo.",
  step3Title: "Paso 03 · Sesión de Colaboración",
  step3Desc: "Ejercicio estructurado de diseño de sistemas o resolución de caso.",
  step4Title: "Paso 04 · Oferta Escrita e Incorporación",
  step4Desc: "Desglose transparente de retribución, equipo y plan de los primeros 90 días.",

  applyModalTitle: "Enviar candidatura",
  applyRoleLabel: "Puesto seleccionado",
  fieldFullName: "Nombre completo",
  fieldEmail: "Correo electrónico",
  fieldLocation: "Ciudad / ubicación actual",
  fieldPortfolio: "Portfolio, GitHub o LinkedIn (opcional)",
  fieldCoverNote: "Resumen de experiencia relevante",
  fieldAttachments: "Currículum y adjuntos (múltiples archivos con deduplicación automática)",
  attachmentsHelper: "Selecciona hasta 10 archivos (PDF, DOCX, TXT, PNG). Los archivos repetidos se omiten automáticamente mediante SHA-256.",
  attachmentsSelectBtn: "Añadir archivos",
  attachmentsDedupNotice: "archivo(s) duplicado(s) omitido(s) automáticamente",
  submitApplicationBtn: "Enviar candidatura",
  submittingBtn: "Enviando...",
  applicationSuccessTitle: "Candidatura registrada",
  applicationSuccessDesc: "Tu solicitud ya está en el proceso de selección. Recibirás respuesta en un máximo de 3 días laborables.",
  validationNameRequired: "Introduce tu nombre completo (mínimo 2 caracteres).",
  validationEmailInvalid: "Introduce una dirección de correo válida.",
  validationNoteShort: "Incluye al menos 10 caracteres resumiendo tu trayectoria.",

  sec04Heading: "Noticias Corporativas",
  sec04Sub: "Auditorías de cumplimiento, aperturas de oficinas e informes operativos.",
  allUpdatesLink: "Ver todas las noticias",
  contactHeading: "Contacta con Nuestro Equipo",
  contactSub: "Comunicación directa con líderes de proyecto y selección con tiempos de respuesta claros.",
  fieldCompany: "Empresa",
  fieldTopic: "Motivo de consulta",
  fieldMessage: "Alcance del proyecto o pregunta",
  topicScoping: "Evaluación de Proyecto",
  topicEnterprise: "Alianza Corporativa",
  topicPress: "Prensa y Medios",
  topicHiring: "Consulta de Empleo",
  sendInquiryBtn: "Enviar consulta",
  inquirySuccessMsg: "Consulta recibida. Un responsable responderá dentro del plazo indicado.",
  slaGuaranteeNote: "Compromiso de respuesta: en menos de 24 horas laborables.",

  locationSearchPlaceholder: "Buscar ciudad o introducir dirección...",
  locationMapSelectLabel: "Seleccionar en el mapa",
  locationSelectedCoords: "Coordenadas seleccionadas",

  adminHeading: "Panel de Gestión",
  adminSub: "Administra servicios, casos, vacantes y evalúa candidaturas por fases.",
  adminTabPipeline: "Candidaturas",
  adminTabJobs: "Vacantes",
  adminTabCases: "Casos de Éxito",
  adminTabServices: "Servicios",
  adminTabInquiries: "Consultas",
  adminTabSettings: "Ajustes y Avisos",
  stageNew: "Nuevo",
  stageScreening: "Preselección",
  stageInterview: "Entrevista",
  stageOffer: "Oferta",
  moveToStage: "Mover a",
  addRoleBtn: "Publicar vacante",
  addCaseBtn: "Añadir caso",
  addServiceBtn: "Añadir servicio",
  bulkImportBtn: "Importar vacantes en lote (JSON/CSV)",
  bulkImportHelper: "Sube varios archivos JSON o CSV a la vez. Los registros duplicados se omiten automáticamente.",
  autoDigestTitle: "Resumen Diario Automático de Candidaturas",
  autoDigestRunning: "Activo — resume nuevas solicitudes cada día a las 09:00 UTC",
  autoDigestStopped: "Detenido — no se realizarán comprobaciones automáticas",
  autoDigestStopBtn: "Dejar de comprobar",
  autoDigestResumeBtn: "Reanudar resumen",
  notifGuideTitle: "Guía Paso a Paso de Notificaciones",
  notifWebhookLabel: "URL de Webhook / Slack",
  notifEmailLabel: "Correo receptor de avisos",
  saveSettingsBtn: "Guardar ajustes",
  settingsSavedToast: "Ajustes guardados.",
  dataSourceSampleBadge: "Datos de ejemplo",
  dataSourceLiveBadge: "Dato real",
  viewOriginalSource: "Ver página pública",

  mediaInspectorTitle: "Origen de los Recursos Visuales",
  mediaInspectorSub: "Cada fotografía indica si es generada por IA, original o imagen de referencia.",
  provenanceAi: "Generada por IA",
  provenanceOriginal: "Original",
  provenanceReference: "Referencia",

  tourTitle: "Recorrido Interactivo",
  tourStepOf: "de",
  tourPrev: "Anterior",
  tourNext: "Siguiente",
  tourFinish: "Finalizar guía",
  tourStep1Title: "1. Cambia entre perfiles regionales",
  tourStep1Body: "Compara al instante los ejemplos de EE. UU. (Austin), Japón (Tokio) y EAU (Dubái) sin claves externas.",
  tourStep1Action: "Ver perfil Japón (Tokio)",
  tourStep2Title: "2. Revisa el diseño adaptable y origen de imágenes",
  tourStep2Body: "Todas las vistas funcionan en móvil y escritorio. Abre Origen de imágenes para comprobar cada fotografía.",
  tourStep2Action: "Abrir origen de imágenes",
  tourStep3Title: "3. Prueba el portal de empleo y adjuntos múltiples",
  tourStep3Body: "Filtra vacantes, lee entrevistas de equipo y envía una candidatura con deduplicación automática.",
  tourStep3Action: "Ir a Empleo",
  tourStep4Title: "4. Gestiona candidaturas en el Panel",
  tourStep4Body: "Avanza candidatos de Nuevo a Oferta, importa vacantes en lote o detén los resúmenes automáticos.",
  tourStep4Action: "Abrir Gestión",
  tourStep5Title: "5. Conecta Manus MCP o pasa a Producción",
  tourStep5Body: "Copia el JSON en 'Dejar que Manus lo use por mí' o limpia los ejemplos para publicar tu empresa real.",
  tourStep5Action: "Abrir conexión Manus MCP",

  prodWizardTitle: "Pasar a Entorno de Producción",
  prodWizardSub: "Sustituye los datos de ejemplo por los de tu empresa, tu primera vacante y avisos opcionales.",
  prodStep1Label: "1. Perfil de Empresa",
  prodStep2Label: "2. Limpieza de Ejemplos",
  prodStep3Label: "3. Primera Vacante",
  prodStep4Label: "4. Avisos (Opcional)",
  prodClearSampleCheckbox: "Eliminar todas las vacantes, casos, entrevistas y candidatos de ejemplo",
  prodCompleteBtn: "Activar Modo Producción",
  prodSuccessToast: "Entorno de producción activado.",

  mcpHeading: "Dejar que Manus lo use por mí",
  mcpSub: "Conecta esta web corporativa y portal de empleo a Manus mediante JSON MCP personalizado.",
  mcpCopyJsonBtn: "Copiar JSON de MCP",
  mcpCopiedBtn: "Copiado",
  mcpRotateKeyBtn: "Rotar clave API",
  mcpGuideHeading: "Conectar en 5 Pasos",
  mcpStep1: "Abre Manus y entra en Conectores (Connectors).",
  mcpStep2: "Pulsa Añadir (Add).",
  mcpStep3: "Elige Personalizado (Custom).",
  mcpStep4: "Pulsa Pegar JSON (Paste JSON) y pega la configuración de abajo.",
  mcpStep5: "Guarda para que Manus gestione vacantes, resuma candidaturas y publique noticias.",
  mcpToolsHeading: "Herramientas MCP Disponibles",
  mcpTestToolBtn: "Probar herramienta",

  notFoundHeading: "Página no encontrada",
  notFoundDesc: "La dirección solicitada no corresponde a ninguna página, caso o vacante activa.",
  returnHomeBtn: "Volver al inicio",
  backLink: "Volver",
  responsibilitiesHeading: "Responsabilidades",
  requirementsHeading: "Requisitos",
  footerCopyright: "Plantilla de Web Corporativa y Portal de Empleo.",
};

const esLA: UiDictionary = {
  ...esES,
  siteTitle: "Sitio Corporativo y Portal de Talento",
  navCareers: "Carreras",
  navAdmin: "Administración",
  ctaApply: "Postularme al puesto",
  ctaExploreRoles: "Ver vacantes disponibles",
  demoWorkspaceLabel: "Espacio de Muestra",
  productionWorkspaceLabel: "Espacio de Producción",
  switchToProdBtn: "Cambiar a Producción",
  heroH1: "Un sitio corporativo hecho para ganar clientes y contratar talento.",
  heroSubtext:
    "Presenta tus servicios, resultados verificados y vacantes abiertas en un espacio rápido y listo para celular.",
  sec03Heading: "Portal de Talento y Vacantes",
  applyModalTitle: "Enviar postulación",
  submitApplicationBtn: "Enviar postulación",
  applicationSuccessTitle: "Postulación registrada",
  applicationSuccessDesc: "Tu postulación ya está en evaluación. Recibirás una respuesta directa en máximo 3 días hábiles.",
  step1Desc: "El líder del área evalúa tu experiencia y responde en máximo 3 días hábiles.",
  slaGuaranteeNote: "Compromiso de respuesta: en menos de 24 horas hábiles.",
  attachmentsSelectBtn: "Agregar archivos",
  addRoleBtn: "Publicar nueva vacante",
  addCaseBtn: "Agregar caso de éxito",
  addServiceBtn: "Agregar servicio",
  adminHeading: "Panel de Administración",
  mcpStep2: "Haz clic en Agregar (Add).",
  mcpStep4: "Haz clic en Pegar JSON (Paste JSON) y pega la configuración de abajo.",
  footerCopyright: "Plantilla de Sitio Corporativo y Portal de Talento.",
};

export const UI_STRINGS: Record<LocaleCode, UiDictionary> = {
  en,
  ja,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  "zh-HK": zhHK,
  ko,
  "pt-BR": ptBR,
  "es-ES": esES,
  "es-LA": esLA,
};
