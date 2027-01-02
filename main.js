// ============================================================
// 상태 및 번역 데이터
// ============================================================
let state = {
  subscribed: false,
  lang: 'ko'
};

const i18n = {
  ko: {
    subscribe: '구독',
    subscribed: '구독 중',
    report: '제보하기',
    lang: 'English',
    all: '전체',
    trend: '시장동향',
    policy: '정책',
    sale: '분양·청약',
    rebuild: '재개발·재건축',
    invest: '투자분석',
    overseas: '해외부동산',
    column: '칼럼',
    search: '기사 검색',
    ranking: '가장 많이 본 기사',
    newsletter_title: '매일 아침 부동산 브리핑',
    newsletter_desc: '주요 시황과 정책을 한 통의 메일로 받아보세요.',
    newsletter_placeholder: '이메일 주소',
    newsletter_btn: '구독 신청',
    newsletter_done: '구독 신청이 완료되었습니다.',
    report_title: '부동산 인사이트 제보하기',
    report_desc: '여러분의 소중한 제보가 더 정확한 뉴스를 만듭니다.',
    report_lbl_title: '제보 제목',
    report_lbl_content: '제보 내용',
    report_lbl_email: '연락처 (이메일)',
    report_placeholder_title: '예: 구역 내 재개발 추진 현황 제보',
    report_placeholder_content: '구체적인 내용을 적어주세요. 기사화 시 개별 연락드립니다.',
    report_btn: '제보 완료',
    report_success: '제보가 성공적으로 접수되었습니다.',
    notice: '<span class="badge">[중요]</span> 2026년 하반기 수도권 공공분양 사전청약 일정이 공고되었습니다. (비구독자 전용 공지)',
    empty: '검색 결과가 없습니다.',
    nl_cta_title: '매일 아침, 부동산 시장을 한눈에',
    nl_cta_desc: '부동산인사이트가 엄선한 핵심 뉴스와 시장 분석을 매일 아침 이메일로 받아보세요. 무료 구독.',
    nl_cta_placeholder: '이메일 주소를 입력하세요',
    nl_cta_btn: '무료 구독',
    nl_cta_done: '구독 신청이 완료되었습니다. 감사합니다!'
  },
  en: {
    subscribe: 'Subscribe',
    subscribed: 'Subscribed',
    report: 'Report',
    lang: '한국어',
    all: 'All',
    trend: 'Trends',
    policy: 'Policy',
    sale: 'Presale',
    rebuild: 'Redevelopment',
    invest: 'Analysis',
    overseas: 'Global',
    column: 'Column',
    search: 'Search Articles',
    ranking: 'Most Read',
    newsletter_title: 'Daily Briefing',
    newsletter_desc: 'Get key market updates in your inbox.',
    newsletter_placeholder: 'Email address',
    newsletter_btn: 'Sign Up',
    newsletter_done: 'Subscription complete.',
    report_title: 'Report to RE Insight',
    report_desc: 'Your tips help us create more accurate news.',
    report_lbl_title: 'Report Title',
    report_lbl_content: 'Content',
    report_lbl_email: 'Contact (Email)',
    report_placeholder_title: 'e.g., Report on local redevelopment status',
    report_placeholder_content: 'Please provide details. We will contact you for follow-ups.',
    report_btn: 'Submit',
    report_success: 'Your report has been received.',
    notice: '<span class="badge">[URGENT]</span> 2H 2026 Public Presale schedule announced. (Non-subscribers only)',
    empty: 'No results found.',
    nl_cta_title: 'Your morning real estate briefing',
    nl_cta_desc: 'Get curated news and market analysis from RE Insight delivered to your inbox every morning. Free.',
    nl_cta_placeholder: 'Enter your email address',
    nl_cta_btn: 'Subscribe Free',
    nl_cta_done: 'Subscription complete. Thank you!'
  }
};

const articles = [
  {
    id: 539,
    url: 'article_20270102_1_dubai-purchase-cost_v2.html',
    category: '해외',
    title: '두바이 매입 비용 — DLD 등록비 4%와 중개수수료·신탁사무소 수수료 구분',
    summary: '두바이에서 집을 살 때 내는 돈은 집값만이 아니다. 두바이토지국(DLD) 등록비 4%, 중개수수료 2%와 부가세, 신탁사무소 수수료, 분양 단계의 Oqood 등록까지 항목별 부담 주체와 계산 예를 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2027-01-02',
    title_en: 'Dubai Home Purchase Costs: 4% DLD Registration Fee, Agent Commission and Trustee Office Fees',
    summary_en: 'Buying in Dubai costs more than the price. This explains the 4% Dubai Land Department fee, 2% agent commission plus VAT, trustee office fees and off-plan Oqood registration, with worked examples.'
  },
  {
    id: 538,
    url: 'article_20270101_1_auction-price-reduction_v2.html',
    category: '투자',
    title: '유찰 저감률 뜻 — 20%·30% 차이와 유찰 횟수별 최저매각가 변화',
    summary: '경매에서 유찰이 나면 최저매각가격이 20% 또는 30% 낮아진 채 새 매각기일이 잡힌다. 누적 저감 계산, 법원별 차이 확인법, 입찰보증금과 낮아진 가격에 숨은 권리 위험을 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2027-01-01',
    title_en: 'Auction Price Reduction Rate: 20% vs 30% and Minimum Bid by Failed Round',
    summary_en: 'After a failed auction round, the minimum sale price drops by 20% or 30% and a new date is set. Covers cumulative reduction math, court differences, bid deposits and hidden rights risk.'
  },
  {
    id: 537,
    url: 'article_20261231_1_transfer-notice_v2.html',
    category: '재개발',
    title: '이전고시 뜻 — 소유권 취득 시점과 청산금 정산, 등기 촉탁 전 제한',
    summary: '이전고시는 정비사업 준공인가와 공사완료 고시 뒤 새 대지·건축물의 소유권을 조합원에게 넘기는 절차다. 소유권 취득 시점, 등기 촉탁, 청산금 징수·교부와 소멸시효, 입주와의 차이를 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-31',
    title_en: 'Transfer Notice (Ijeon Gosi) in Korean Redevelopment — Ownership Timing and Settlement Payments',
    summary_en: 'Explains when ownership of new lots and buildings passes to association members after completion approval, how title registration and settlement payments work, and how this differs from move-in.'
  },
  {
    id: 536,
    url: 'article_20261230_1_late-presale_v2.html',
    category: '분양',
    title: '후분양 뜻 — 공정률 80% 시점과 선분양 대금 납부 구분',
    summary: '후분양은 공사가 상당히 진행된 뒤 입주자를 모집하는 방식이다. 보도되는 공정률 80%(공공 60%) 구분, 분양보증과의 관계, 선분양과 다른 대금 납부 구조, 입주자모집공고에서 확인할 항목을 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-30',
    title_en: 'Post-Construction Presale: The 80% Completion Point and How Payments Differ from Off-Plan Sales',
    summary_en: 'Explains how late presale differs from off-plan sales, the reported 80% completion threshold (60% for public housing), the role of presale guarantees and what to check in the sales notice.'
  },
  {
    id: 535,
    url: 'article_20261229_1_mutual-benefit-landlord_v2.html',
    category: '정책',
    title: '상생임대인 특례 자격 — 거주요건 면제와 직전 계약 대비 5% 증액 범위',
    summary: '직전 임대 1년 6개월·상생 임대 2년 이상, 임대료 5% 이내 증액이면 1세대 1주택 비과세의 실거주 2년 요건을 면제하는 상생임대인 특례. 2026년 12월 31일 계약 체결 기한과 신설 양도기한, 5% 계산 예시를 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-29',
    title_en: 'Good Landlord Tax Exemption: Waiving the Residency Requirement with a 5% Rent Cap',
    summary_en: 'Landlords who keep rent increases within 5% and lease for the required periods can skip the two-year residency test for one-home capital gains tax exemption. Covers the Dec 31, 2026 contract deadline, the new sale deadline and a 5% calculation example.'
  },
  {
    id: 534,
    url: 'article_20261228_1_housing-price-csi_v2.html',
    category: '시장동향',
    title: '주택가격전망 CSI 뜻 — 기준값 100과 12월 106 해석, 매매수급지수와 비교',
    summary: '주택가격전망 CSI는 한국은행이 소비자에게 1년 후 집값을 물어 만든 기대 지수로, 장기평균 100을 넘으면 상승 전망이 우세하다는 뜻이다. 2026년 12월 106, 전월 대비 12포인트 하락의 의미와 매매수급지수와의 구분을 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-28',
    title_en: 'Housing Price Outlook CSI Explained — Baseline 100, the December 106 Reading, and the Supply-Demand Index',
    summary_en: 'The Bank of Korea housing price outlook CSI measures consumer expectations for prices one year ahead. A reading above 100 means more households expect increases; December 2026 fell 12 points to 106.'
  },
  {
    id: 533,
    url: 'article_20261227_1_management-fee-items_v2.html',
    category: '칼럼',
    title: '관리비 항목 얼마씩 — 공용관리비·개별사용료 구분과 세입자 부담분',
    summary: '관리비 고지서는 세대가 사용량대로 내는 개별사용료와 단지 전체 비용을 나눠 내는 공용관리비로 나뉜다. 시행령 비목 구분, 장기수선충당금의 별도 징수, 임대차에서 세입자가 부담하는 범위를 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-27',
    title_en: 'Apartment Maintenance Fee Items — Common vs. Individual Charges and the Tenant Share',
    summary_en: 'A maintenance fee bill splits into common charges shared across the complex and individual usage fees. This explains the statutory fee categories, the separately collected long-term repair reserve, and what tenants typically pay.'
  },
  {
    id: 532,
    url: 'article_20261226_1_japan-acquisition-tax_v2.html',
    category: '해외',
    title: '고정자산세 평가액 뜻 — 취득세·등록면허세 계산에 쓰는 과세표준',
    summary: '일본 부동산취득세와 등록면허세는 실거래가가 아니라 고정자산세 평가액에 세율을 곱해 계산한다. 평가액 확인 위치, 취득세 3%와 등록면허세 1.5~2% 구조, 인지세·건물 소비세, 3,000만 엔 가정 사례를 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-26',
    title_en: 'Fixed Asset Tax Assessed Value Meaning — The Tax Base for Japan Acquisition Tax and Registration License Tax',
    summary_en: 'Explains how Japan real estate acquisition tax and registration license tax are calculated on the fixed asset tax assessed value rather than the sale price, with the 3 percent and 1.5 to 2 percent rates, stamp duty, consumption tax on buildings and a 30 million yen worked example.'
  },

  {
    id: 531,
    url: 'article_20261225_1_dividend-claim-deadline_v2.html',
    category: '투자',
    title: '배당요구종기 뜻 — 신청 필요 채권자 구분과 임차인 유지 요건',
    summary: '배당요구종기는 경매 배당에 참여하려는 채권자가 배당요구를 마쳐야 하는 마감일이다. 종기 결정 시점, 배당요구가 필요한 채권자와 필요 없는 채권자의 구분, 임차인이 유지해야 할 요건과 놓쳤을 때의 결과를 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-25',
    title_en: 'Dividend Claim Deadline in Korean Auctions: Who Must Apply and What Tenants Must Maintain',
    summary_en: 'The dividend claim deadline is the cutoff for creditors to apply for a share of auction proceeds. This guide explains how the deadline is set, which creditors must apply, and what tenants must keep in place.'
  },
  {
    id: 530,
    url: 'article_20261223_1_recruit-notice-reading_v2.html',
    category: '분양',
    title: '입주자모집공고 뜻 — 승인 5일·공고 10일 전과 공고문 읽는 순서',
    summary: '입주자모집공고는 지자체 승인을 받아 최초 접수일 10일 전까지 내는 분양 공식 문서다. 승인 기한, 공고 시점, 단지 주요정보·자격·공급금액 읽는 순서와 정정공고 확인법을 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-23',
    title_en: 'Korean Recruitment Notice for Presale Housing: Approval Timeline and How to Read It',
    summary_en: 'Explains the official presale recruitment notice in Korea: local approval within 5 days, publication 10 days before applications open, the reading order of key info, eligibility and price tables, and corrected notices.'
  },
  {
    id: 529,
    url: 'article_20261222_1_transaction-report-deadline_v2.html',
    category: '정책',
    title: '매매 거래신고 기한 뜻 — 계약일 30일 산정과 해제 신고·과태료 구분',
    summary: '매매계약 신고는 계약 체결일부터 30일 이내이며, 해제 신고를 빠뜨리거나 늦게 신고하면 과태료 대상이다. 기산일, 공동신고, 해제 신고, 과태료 구조를 법령 기준으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-22',
    title_en: 'Real Estate Sale Transaction Report Deadline in Korea: 30 Days from Contract, Cancellation Reports and Fines',
    summary_en: 'Explains the 30-day deadline from the contract date for reporting a Korean property sale, who files, the cancellation report, and how fines are structured under the Real Estate Transaction Reporting Act.'
  },
  {
    id: 528,
    url: 'article_20261221_1_expected-move-in-volume_v2.html',
    category: '시장동향',
    title: '입주예정물량 뜻 — 2년 추정 방식과 인허가·착공·준공 통계 구분',
    summary: '입주예정물량은 30세대 이상 공동주택의 향후 2년 입주량을 추정한 값이고, 인허가·착공·준공은 이미 확정된 행정 실적이다. 집계 대상과 시차, 숫자를 읽을 때 확인할 점을 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-21',
    title_en: 'Expected Move-in Volume in Korea: How the 2-Year Estimate Differs from Permit, Start and Completion Data',
    summary_en: 'Explains expected move-in volume, a two-year estimate for multi-unit housing of 30 or more units, and how it differs from confirmed permit, construction start and completion statistics, including lags and scope.'
  },
  {
    id: 527,
    url: 'article_20261220_1_joint-vs-sole-ownership_v2.html',
    category: '칼럼',
    title: '공동명의 단독명의 비교 — 지분 비율별 세금 계산과 유불리 분기점',
    summary: '부부 공동명의와 단독명의는 양도소득 기본공제 250만 원 두 번 적용, 2026년분 종부세 인당 9억 공제와 1주택 특례 12억, 건강보험 피부양자 재산 요건에서 갈린다. 비과세 12억 한도와 증여 비용까지 현행 구조로 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-20',
    title_en: 'Joint vs Sole Home Ownership in Korea: How Taxes Differ by Ownership Share',
    summary_en: 'Compares joint and sole ownership of a Korean home: capital gains basic deduction applied twice, 2026 comprehensive real estate tax deductions of 9 billion won each versus the 12 billion won single-home election, health insurance dependent asset tests, and gift costs of changing title.'
  },
  {
    id: 526,
    url: 'article_20261218_1_sale-item-statement_v2.html',
    category: '투자',
    title: '매각물건명세서 뜻 — 기재사항 4가지와 입찰 전 읽는 순서',
    summary: '매각물건명세서는 경매 법원이 민사집행법 제105조에 따라 작성하는 문서로 부동산 표시, 점유자 진술, 인수되는 권리, 지상권 개요를 담고 매각기일 1주 전까지 법원에 비치된다. 임차인 대항력 대조와 하자 시 매각불허가 사유까지 읽는 순서로 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-18',
    title_en: 'Sale Item Statement in Korean Court Auctions: Four Required Entries and How to Read Them Before Bidding',
    summary_en: 'Explains the court-prepared sale item statement under Article 105 of the Civil Execution Act: the four required entries, the one-week-before-sale filing rule, how to compare tenant move-in dates with the senior lien date, and when defects can lead to refusal of the sale.'
  },
  {
    id: 525,
    url: 'article_20261217_1_sale-application-period_v2.html',
    category: '재개발',
    title: '분양신청 기간 뜻 — 통지 후 30~60일·연장 20일과 미신청 시 현금청산 순서',
    summary: '재개발·재건축 분양신청은 사업시행계획인가 고시 후 120일 이내 통지·공고로 시작해 30일 이상 60일 이내 기간 동안 받는다. 20일 연장, 미신청 시 90일 협의와 60일 재결 신청, 재신청 가능 범위를 도시정비법 제72·73조 중심으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-17',
    title_en: 'Redevelopment Sale Application Period: 30-60 Days After Notice, 20-Day Extension and the Cash Settlement Sequence',
    summary_en: 'Explains the sale application window under Articles 72-73 of the Urban Redevelopment Act: notice within 120 days of project approval, a 30-60 day period, one 20-day extension, and the 90-day negotiation that follows for owners who do not apply.'
  },
  {
    id: 524,
    url: 'article_20261216_1_wolse_v2.html',
    category: '투자',
    title: '월세가 전세를 처음 앞질렀다…전환율 4.33%, 서울 세입자 연 370만 원 더 낸다',
    summary: 'KB부동산 기준 서울 아파트 전월세전환율이 4.33%로 2017년 9월 이후 최고를 기록하고, 1~9월 월세 비중이 51.0%로 전세를 처음 추월했다. 전환율과 임대수익률의 차이, 투자자가 점검할 포인트를 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-16',
    title_en: 'Monthly Rent Overtakes Jeonse for the First Time: Conversion Rate at 4.33%, Seoul Tenants Pay About 3.7 Million Won More a Year',
    summary_en: 'Seoul apartment jeonse-to-monthly-rent conversion rate hit 4.33% per KB, the highest since September 2017, while monthly rent reached 51.0% of leases in January-September, surpassing jeonse for the first time. We analyze why conversion rates differ from rental yields.'
  },
  {
    id: 523,
    url: 'article_20261216_2_us2027_v2.html',
    category: '해외',
    title: '美 모기지 7%대 고착…2027년 주택 거래 1995년 이후 최저 전망, 한국인 미국 투자 괜찮을까',
    summary: 'Realtor.com은 2027년 미국 기존주택 판매를 389만 채로 1995년 이후 최저로 전망했다. 모기지 금리는 6.9%(Realtor.com)와 7% 초과(MBA)로 엇갈리며, 환율과 보유비용을 감안한 한국인 투자자의 점검 포인트를 짚는다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-16',
    title_en: 'US Mortgage Rates Stuck Above 7%: 2027 Home Sales Seen at Lowest Since 1995 - Is It Time for Korean Investors?',
    summary_en: 'Realtor.com forecasts 3.89 million US existing-home sales in 2027, the lowest since 1995, while rate forecasts diverge between 6.9% (Realtor.com) and above 7% (MBA). We review what Korean investors should check, including FX and holding costs.'
  },
  {
    id: 522,
    url: 'article_20261215_1_subscription_v2.html',
    category: '분양',
    title: '12월 2만3천 가구 분양 예고, 11월엔 계획의 56%만 나왔다: 청약 일정 믿어도 될까',
    summary: '직방 집계 12월 전국 분양 예정은 2만3,223가구지만 11월 실제 분양은 계획의 56%에 그쳤다. 서울 일반분양의 69%가 몰린 디에이치 반포124는 분양가 재심의 변수까지 안고 있다. 금리 인상 속 청약 전략을 짚었다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-15',
    title_en: 'December Presale Plan Hits 23,000 Units, But Only 56% of November Plans Materialized',
    summary_en: 'Zigbang counts 23,223 apartments planned for December, yet only 56% of November plans actually launched. Nearly 70% of Seoul general sales hinge on one Banpo complex awaiting a price review, while the base rate hike clouds subscription demand.'
  },
  {
    id: 521,
    url: 'article_20261215_2_redevelopment_v2.html',
    category: '재개발',
    title: '대통령 "재개발 반쯤 강제로 공공이"…서울 이주 17.9만 가구 전월세 폭탄 막을 수 있나',
    summary: '이재명 대통령이 재건축·재개발의 시기 쏠림과 공공 주도 방식을 언급했다. 서울은 5년간 207곳 17만9천 가구가 이주하는데, 전월세 매물은 16.5% 줄고 2028년 입주는 31.4% 급감할 전망이다. 시기 분산의 조건을 분석했다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-15',
    title_en: 'President Urges Public-Led Redevelopment as 179,000 Seoul Households Face Relocation',
    summary_en: 'The president warned that clustered redevelopment can destabilize rental and housing prices. Seoul expects 179,310 households to relocate across 207 districts through 2030, while rental listings are down 16.5% and 2028 move-ins may fall 31.4%.'
  },
  {
    id: 520,
    url: 'article_20261214_1_demolished-housing_v2.html',
    category: '시장동향',
    title: '멸실 뜻 — 철거 신고·건축물대장 말소 순서와 재고 순증',
    summary: '멸실은 주택 용도 건축물이 철거 또는 소실돼 건축물대장에서 말소되는 것입니다. 철거와 멸실의 구분, 신고·말소·멸실등기 순서, 준공에서 멸실을 빼는 주택 재고 순증의 구조를 해설합니다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-14',
    title_en: 'What Demolition Registration Means: Reporting, Register Cancellation and Net Housing Stock',
    summary_en: 'Explains how demolished homes are removed from the building register, the report-to-deregistration sequence, and how completions minus demolitions give net housing stock.'
  },
  {
    id: 519,
    url: 'article_20261213_1_standard-value-acq-tax_v2.html',
    category: '칼럼',
    title: '시가표준액 뜻 — 취득세 과세표준과 공시가격 구분',
    summary: '시가표준액은 지방세법이 정한 지방세 계산용 가액이다. 토지·주택은 공시가격, 건축물은 지자체 산정액을 쓰며, 취득세는 매매·증여·상속에 따라 과세표준이 갈린다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-13',
    title_en: 'What Is Standard Value (Sipyo)? Acquisition Tax Base vs Official Price',
    summary_en: 'Standard value is the property value set by the Local Tax Act for local taxes. Land and housing use the official price, buildings use a locally computed value, and the acquisition tax base differs for purchase, gift and inheritance.'
  },
  {
    id: 518,
    url: 'article_20261212_1_us-estate-tax-nonresident_v2.html',
    category: '해외',
    title: 'Form 706-NA 신고 대상 — 비거주자 상속세 계산과 세액공제 1만 3천',
    summary: '미국 시민도 거주자도 아닌 사람이 미국 부동산을 보유한 채 사망하면 미국 내 자산 6만 달러 초과분에 연방 상속세가 신고 대상이 된다. 18~40% 누진세율, 13,000달러 공제, 채무 비례 공제와 한국 외국납부세액공제까지 예시 계산으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-12',
    title_en: 'Form 706-NA Filing: US Estate Tax for Nonresident Aliens Owning US Property',
    summary_en: 'Nonresident non-citizens owning US real estate face federal estate tax on US-situs assets above a $60,000 filing threshold, with a $13,000 credit and 18-40% graduated rates. Covers worked examples, debt apportionment and Korean foreign tax credit. General explanation only.'
  },
  {
    id: 517,
    url: 'article_20261211_1_voluntary-vs-compulsory-auction_v2.html',
    category: '투자',
    title: '임의경매 강제경매 뜻 — 신청 근거·집행권원과 낙찰자 소유권 효력',
    summary: '임의경매는 근저당권 같은 담보권 실행, 강제경매는 확정판결 등 집행권원에 기초한다. 신청 서류와 채무자의 다툼 수단, 담보권이 없었을 때 낙찰자 소유권의 안정성 차이를 해설하고 입찰 전 확인 순서를 제시한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-11',
    title_en: 'Voluntary vs Compulsory Auction in Korea: Filing Basis, Enforceable Title and Effect on the Buyer\'s Ownership',
    summary_en: 'Voluntary auctions enforce a security interest such as a mortgage, while compulsory auctions rest on an enforceable title such as a final judgment. Covers filing documents, debtor remedies and how ownership of the winning bidder is affected. General explanation only.'
  },
  {
    id: 516,
    url: 'article_20261210_1_street-housing-requirements_v2.html',
    category: '재개발',
    title: '가로주택정비사업 요건 뜻 — 면적 1만㎡·노후 3분의 2와 동의율 75% 구분',
    summary: '가로주택정비사업의 가로구역 면적 1만㎡ 미만, 노후·불량건축물 3분의 2, 기존 주택 수 요건과 2026년 2월 27일 시행 개정 조합설립 동의율 75%·토지면적 3분의 2를 순서대로 해설한다. 수치는 시·도 조례 확인이 필요하다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-10',
    title_en: 'Street Housing Redevelopment Requirements: 10,000 sq m Area, Two-Thirds Deterioration and 75% Consent',
    summary_en: 'Explains the area limit, deterioration ratio and housing-count tests for small-scale street housing redevelopment, and the association consent rate of 75% plus two-thirds of land area under the amendment effective Feb 27, 2026. Check local ordinances for exact figures.'
  },
  {
    id: 515,
    url: 'article_20261209_1_auction_v2.html',
    category: '투자',
    title: '낙찰가율 94.4%, 21개월 만의 최저…서울 경매장 ‘25억 이상’ 응찰자는 7.7명에서 1.7명으로 증발',
    summary: '지지옥션 11월 경매동향에서 서울 아파트 낙찰가율이 94.4%로 전월보다 5.7%p 떨어지고 응찰자는 4.0명으로 4년 만에 최소였다. 25억 원 이상 구간에서 경쟁이 사라진 반면 15억 원 이하는 100%를 지켰다. 정책 환경과 투자 시사점을 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-09',
    title_en: 'Auction Winning-Bid Ratio Hits 94.4%, a 21-Month Low: Bidders for Seoul Homes Above 2.5 Billion Won Plunge From 7.7 to 1.7',
    summary_en: 'Seoul apartment auction winning-bid ratios fell 5.7 points to 94.4% in November, with bidders averaging 4.0, the fewest in four years. Competition vanished above 2.5 billion won while homes under 1.5 billion held at 100%. We assess the policy backdrop and investment implications.'
  },
  {
    id: 514,
    url: 'article_20261209_2_mortgage2027_v2.html',
    category: '해외',
    title: '모기지 7.21%에 연준 인상 앞둔 미국 주택시장…2027년 전망은 7%대 대 6%대로 갈렸다',
    summary: '프레디맥 30년 모기지 금리는 7.21%이고 12월 FOMC 인상 확률은 92.6%로 반영됐다. 2027년 금리 전망은 패니메이·MBA·레드핀의 7%대와 골드만삭스의 6.4%로 엇갈린다. 한국 투자자가 금리·환율·세금을 함께 따져야 하는 이유를 짚는다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-09',
    title_en: 'U.S. Mortgage Rates at 7.21% Ahead of a Fed Hike: 2027 Forecasts Split Between 7% and 6%',
    summary_en: 'The 30-year mortgage rate is 7.21% and markets price a 92.6% chance of a December Fed hike. 2027 forecasts split between 7%+ (Fannie Mae, MBA, Redfin) and 6.4% (Goldman Sachs). We explain why Korean investors must weigh rates, currency and taxes together.'
  },
  {
    id: 513,
    url: 'article_20261208_1_residency-requirement_v2.html',
    category: '정책',
    title: '비과세 거주요건 뜻 — 조정대상지역 취득 2년 거주와 잔금일 취득일 판단',
    summary: '1세대 1주택 양도세 비과세에서 취득 당시 조정대상지역이면 보유기간 중 2년 거주가 필요하다. 취득일은 잔금일과 등기일 중 빠른 날이며, 공고일 이전 계약 예외와 12억 원 초과분 과세 구조를 함께 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-08',
    title_en: 'Capital Gains Tax Exemption: The 2-Year Residency Requirement in Regulated Areas',
    summary_en: 'For a one-home household to be exempt from capital gains tax, a home acquired in a designated adjustment area needs two years of residency. The acquisition date is the earlier of balance payment or registration; we also cover the pre-announcement contract exception and the 1.2 billion won threshold.'
  },
  {
    id: 512,
    url: 'article_20261207_1_hangangsplit_v2.html',
    category: '시장동향',
    title: '서울 -0.01%, 8곳은 내리고 15곳은 올랐다…한강 남북으로 갈린 ‘하락 전환’의 실체',
    summary: '11월 5주 서울 아파트값은 -0.01%로 돌아섰지만 하락 8곳·보합 2곳·상승 15곳, 한강 이남 -0.12% 대 이북 +0.12%로 시장이 갈렸다. 평균 뒤에 가려진 분포와 전세 신호, 과거 하락 구간과의 비교를 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-07',
    title_en: 'Seoul -0.01%: 8 Districts Fell, 15 Rose — The Real Story Behind the Han River Divide',
    summary_en: 'Seoul apartment prices turned -0.01% in the last week of November, but 8 districts fell, 2 were flat and 15 rose, with south of the Han River at -0.12% and north at +0.12%. We analyze the distribution behind the average, jeonse signals and past downturns.'
  },
  {
    id: 511,
    url: 'article_20261207_2_taxreform_v2.html',
    category: '정책',
    title: '‘오래 가진 집’에서 ‘오래 산 집’으로…국회 통과 세제개편, 종부세 14억·장특공제 개편의 승자와 패자',
    summary: '12월 2일 국회를 통과한 것으로 보도된 세제개편은 종부세 1주택 공제를 14억 원으로 올리고 장기보유특별공제를 거주 중심으로 바꾼다. 다주택 중과 한시 완화와 금융 규제의 엇박자 가능성까지 평가한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-07',
    title_en: 'From Holding Long to Living Long: Winners and Losers of the Tax Reform Passed by the National Assembly',
    summary_en: 'The tax reform reported to have passed the National Assembly on Dec 2 raises the single-home comprehensive property tax deduction to 14 billion won and shifts long-term holding deductions toward residency. We assess the temporary relief for multi-home owners and possible conflicts with financial rules.'
  },
  {
    id: 510,
    url: 'article_20261207_1_cofix-types_v2.html',
    category: '시장동향',
    title: '코픽스 뜻 — 신규취급액·잔액·신잔액 차이와 변동금리 반영 언제부터',
    summary: '코픽스는 8개 은행의 자금조달 비용을 평균한 지표로 신규취급액·잔액·신잔액 세 가지로 나뉜다. 2026년 10월분 3.62%·3.26%·2.93%와 매월 15일 공시, 신규·기존 대출 반영 시점을 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-07',
    title_en: 'What Is COFIX — New-Funding, Balance and New-Balance Types and When Floating Loan Rates Reset',
    summary_en: 'COFIX averages eight banks\' funding costs in three variants. October 2026 readings were 3.62%, 3.26% and 2.93%; the post explains the monthly release and when new and existing floating-rate loans reprice.'
  },
  {
    id: 509,
    url: 'article_20261206_1_ushousing_v2.html',
    category: '해외',
    title: '미국 주택 거래 32년 만에 ‘최저’인데 집값은 버틴다?…모기지 7% 시대, 한국인의 ‘미국 집 사기’ 타이밍',
    summary: '리얼터닷컴은 2027년 미국 기존주택 거래가 389만 채로 1995년 이후 최저일 것으로 전망했다. 금리 7% 안팎에도 가격이 버티는 락인 효과와 월 상환 부담, 보험료·환율 등 한국 투자자가 따질 변수를 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-06',
    title_en: 'US Home Sales Hit a 32-Year Low, Yet Prices Hold: Is Now the Time for Korean Buyers at 7% Mortgages?',
    summary_en: 'Realtor.com projects 2027 existing-home sales of 3.89 million, the lowest since 1995. We examine the lock-in effect holding prices up, monthly payment burdens, and the insurance and FX variables Korean buyers must weigh.'
  },
  {
    id: 508,
    url: 'article_20261206_2_seoulturn_v2.html',
    category: '칼럼',
    title: '서울 아파트값 140주 만의 ‘-0.01%’…강남이 먼저 꺾였다, 변곡점인가 숨 고르기인가',
    summary: '한국부동산원 주간 통계에서 서울 아파트 매매가격이 2024년 3월 이후 140주 만에 0.01% 하락했다. 강남3구 약세와 중저가 지역 상승이 엇갈린 이번 숫자의 의미와 정책 영향, 전세 불안을 칼럼으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-06',
    title_en: 'Seoul Apartment Prices Slip 0.01% After 140 Weeks: Turning Point or Breather?',
    summary_en: 'Seoul apartment prices fell 0.01% weekly for the first time in 140 weeks. This column explains the Gangnam-led weakness, the split with lower-priced districts, and policy and jeonse implications.'
  },
  {
    id: 507,
    url: 'article_20261205_1_japan-fixed-asset-tax_v2.html',
    category: '해외',
    title: '고정자산세 뜻 — 1월 1일 소유자 과세와 도시계획세 합산, 납세관리인 지정 시기',
    summary: '일본 부동산 보유세인 고정자산세는 표준세율 1.4%에 도시계획세 최대 0.3%가 더해지고, 매년 1월 1일 소유자에게 부과된다. 소규모 주택용지 특례와 신축 감액, 연 4회 납기, 해외 거주 소유자의 납세관리인 신고를 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-05',
    title_en: 'Japan Fixed Asset Tax Explained: January 1 Owner Rule, City Planning Tax and Tax Agent for Non-Residents',
    summary_en: 'Japan fixed asset tax has a 1.4% standard rate plus up to 0.3% city planning tax, charged to the owner on January 1. Residential land relief, new-build reductions, four instalments and the tax agent for overseas owners are explained.'
  },
  {
    id: 506,
    url: 'article_20261204_1_capital-gains-expense_v2.html',
    category: '투자',
    title: '양도소득세 필요경비 얼마까지 — 자본적 지출 인정 범위와 증빙 종류',
    summary: '양도차익에서 빼는 필요경비는 취득가액·자본적 지출·양도비로 나뉜다. 샷시·확장 같은 개량은 인정되지만 도배·장판 같은 수선은 빠지고, 환산취득가액을 쓰면 기준시가 3% 개산공제만 남는다. 세금계산서·계좌이체 등 증빙 조건을 함께 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-04',
    title_en: 'Capital Gains Tax Deductible Expenses in Korea: Capital vs Revenue Expenditure and Proof Rules',
    summary_en: 'Deductible expenses cover acquisition cost, capital expenditure and transfer costs. Extensions and equipment qualify, wallpapering and flooring do not, and the estimated-cost method leaves only a 3% standard deduction. Documentation requirements are explained.'
  },
  {
    id: 505,
    url: 'article_20261203_1_relocation-allowance_v2.html',
    category: '재개발',
    title: '주거이전비 뜻 — 세입자 4개월분 산정과 지급 대상, 이사비 별도 지급 여부',
    summary: '정비구역 세입자의 주거이전비는 가구원수별 월평균 가계지출비의 4개월분이며, 소유자는 2개월분이다. 3개월 이상 거주 요건을 따지는 시점, 무허가건축물 세입자 1년 요건, 동산이전비·보증금과의 구분을 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-03',
    title_en: 'Relocation Allowance for Redevelopment Tenants: Four Months\' Pay, Eligibility and Moving Costs',
    summary_en: 'Tenants in a redevelopment zone receive four months of the urban-worker household average monthly expenditure as a relocation allowance; owner-occupants get two. We explain the three-month residence test and its reference date, the one-year rule for unauthorized buildings, and how moving costs and deposits differ.'
  },
  {
    id: 504,
    url: 'article_20261202_1_investment_v2.html',
    category: '투자',
    title: '경매 낙찰가율 100%인데 10건 중 8건 유찰…‘15억 이하’만 살아남은 서울 투자 지도',
    summary: '10월 서울 아파트 낙찰률은 21.8%로 2014년 4월 이후 최저인 반면 낙찰가율은 100.1%를 지켰다. 15억 이하(103.6%)와 25억 초과(97.1%)로 갈린 가격대별 온도차와 투자자 체크포인트를 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-02',
    title_en: 'Auction Win-Price Ratio Holds at 100%, Yet 8 in 10 Fail: Seoul\'s Investment Map Splits at KRW 1.5 Billion',
    summary_en: 'Seoul apartment auction success rate fell to 21.8% in October, the lowest since April 2014, while the win-price ratio held at 100.1%. We break down the gap between homes under KRW 1.5B (103.6%) and over KRW 2.5B (97.1%) and what investors should check.'
  },
  {
    id: 503,
    url: 'article_20261202_2_tokyo_v2.html',
    category: '해외',
    title: '도쿄 23구 신축 평균 1.79억엔…월세 50만엔에 2억엔 맨션, 한국인은 ‘역마진’을 사고 있나',
    summary: '도쿄 23구 신축 맨션 평균가가 1억7925만엔으로 전년 대비 34.7% 올랐다. 2억엔 맨션의 표면수익률은 3%에 그치고 월 상환액이 월세를 웃돌 수 있으며, 일본의 외국인 취득 규제 논의도 변수다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-02',
    title_en: 'Tokyo Condos Hit 179M Yen on Average: Are Korean Buyers Paying for Negative Carry?',
    summary_en: 'The average new-condo price in Tokyo\'s 23 wards reached 179.25 million yen, up 34.7% year on year. A 200M-yen unit renting at 500,000 yen yields about 3% gross, and mortgage payments can exceed rent, while Japan weighs tighter rules for foreign buyers.'
  },
  {
    id: 502,
    url: 'article_20261201_1_newborn-special-loan_v2.html',
    category: '정책',
    title: '신생아 특례대출 자격 — 출산 2년 이내와 소득 1.3억·순자산 5.11억 상한',
    summary: '신생아 특례대출(디딤돌·버팀목)은 대출 신청일 기준 2년 이내 출산, 부부합산 소득 1.3억 원(맞벌이 2억 원), 순자산 5.11억 원, 주택가격 9억 원·전용 85㎡ 이하 순으로 자격을 따진다. 네 관문의 확인 방법과 주의점을 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-12-01',
    title_en: 'Newborn Special Loan Eligibility: Birth Within 2 Years, Income and Net Asset Limits',
    summary_en: 'Eligibility for the Newborn Special Loan is checked in four steps: a birth within two years of applying, household income (KRW 130M, or 200M for dual earners), net assets of KRW 511M, and a home priced at KRW 900M or less and 85 sq m or smaller.'
  },
  {
    id: 501,
    url: 'article_20261130_1_market_v2.html',
    category: '시장동향',
    title: '서울 집값 1년 10개월 만의 ‘보합’ 신호…94주 연속 상승, 마침표 찍히나? 한강벨트까지 번진 하락',
    summary: '11월 4주 서울 아파트값 상승률이 0.01%까지 내려오고 하락 자치구는 9곳으로 늘었다. 강남·강북 양극화 속에서 94주 연속 상승의 향방과 세 가지 시나리오를 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-30',
    title_en: 'Seoul Home Prices Near Flat for First Time in 22 Months: Will the 94-Week Rise End as Declines Spread Along the Han River?',
    summary_en: 'Seoul apartment prices rose just 0.01% in the fourth week of November, and nine districts posted declines. We analyze the Gangnam-Gangbuk divide and three scenarios for the 94-week streak.'
  },
  {
    id: 500,
    url: 'article_20261130_2_policy_v2.html',
    category: '정책',
    title: '공시가 현실화율 5년째 동결의 ‘착시’…보유세는 오히려 뛴다, 반포 84㎡ 단순계산 +621만원',
    summary: '2027년 공동주택 현실화율이 69%로 5년 연속 동결됐지만 공정시장가액비율 인상 거론과 시세 상승으로 보유세 부담은 늘 수 있다. 양도세 중과 완화와 맞물린 정책 패키지를 평가한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-30',
    title_en: 'Official Price Ratio Frozen for a Fifth Year Is an Illusion: Holding Taxes May Still Rise',
    summary_en: 'Korea froze the 2027 apartment price realization ratio at 69%, but higher market prices and a possible rise in the fair market value ratio could lift holding taxes. We assess the policy package.'
  },
  {
    id: 499,
    url: 'article_20261130_1_trade-volume-stat-gap_v2.html',
    category: '시장동향',
    title: '거래량 통계 뜻 — 신고일·계약일 집계 범위와 해제 거래 반영 여부',
    summary: '국토교통부·한국부동산원 거래량은 신고일, 서울시 부동산정보광장은 계약일 기준으로 집계한다. 신고 기한 30일 때문에 월 경계에서 최대 한 달 시차가 생기고, 신고일 기준 통계는 해제된 계약이 남을 수 있다. 거래량 수치를 읽는 순서를 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-30',
    title_en: 'What Housing Transaction Volume Statistics Mean: Report-Date vs Contract-Date Counts and Cancelled Deals',
    summary_en: 'MOLIT and the Korea Real Estate Board count transactions by report date, while Seoul City counts by contract date. The 30-day reporting window shifts deals across months by up to a month, and cancelled contracts can remain in report-date figures. We explain how to read volume data.'
  },
  {
    id: 498,
    url: 'article_20261129_1_usmortgage_v2.html',
    category: '해외',
    title: '모기지 7.5% 쇼크, 美 주택거래 16년 만에 최저…집이 안 팔리는 미국이 한국에 보내는 경고',
    summary: '미국 10월 기존주택 판매가 연율 375만 채로 2010년 이후 최저를 기록했다. 30년 모기지 금리가 7%대로 오르며 재고는 5.1개월분까지 쌓였다. 거래 절벽이 한국 투자자와 국내 금리에 주는 시사점을 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-29',
    title_en: 'Mortgage Rates Near 7.5% Push US Home Sales to a 16-Year Low: What It Means for Korea',
    summary_en: 'US existing-home sales fell to an annualized 3.75 million in October, the lowest since 2010, as 30-year mortgage rates climbed above 7%. Inventory has reached 5.1 months of supply. We analyze the implications for Korean investors and domestic rates.'
  },
  {
    id: 497,
    url: 'article_20261129_2_splitmarket_v2.html',
    category: '칼럼',
    title: '서울 집값 91주째 상승인데 강남은 13주째 하락…‘양극화 장세’가 말하는 진짜 신호',
    summary: '서울 아파트값은 91주 연속 올랐지만 상승폭은 3주째 둔화됐고 강남·서초는 13주째 하락했다. 건산연의 2027년 전망과 함께 풍선 효과와 전세 방어력, 공급계획 이행 문제를 짚는다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-29',
    title_en: 'Seoul Prices Up 91 Weeks Straight While Gangnam Falls for 13: Reading the Polarized Market',
    summary_en: 'Seoul apartment prices rose for a 91st straight week, but gains slowed for three weeks and Gangnam and Seocho fell for 13. With the CERIK 2027 outlook, we examine spillover demand, jeonse support and supply delivery.'
  },
  {
    id: 496,
    url: 'article_20261129_1_far-bcr-difference_v2.html',
    category: '칼럼',
    title: '건폐율 용적률 얼마까지 가능한가 — 용도지역별 상한과 연면적에서 빠지는 면적',
    summary: '건폐율은 건축면적, 용적률은 연면적을 대지면적으로 나눈 비율이다. 건축법 시행령상 용적률 산정에서 빠지는 지하층·부속 주차장 면적, 국토계획법 시행령의 용도지역별 상한, 서울 조례 수치(1종 150%·2종 200%·3종 250%)와 계산 순서를 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-29',
    title_en: 'Building Coverage vs. Floor Area Ratio in Korea: Zoning Limits and Areas Excluded from Gross Floor Area',
    summary_en: 'Building coverage divides footprint by site area; floor area ratio divides total floor area by site area. We explain excluded basement and accessory parking areas, zoning limits under the national decree, and Seoul ordinance figures with a worked calculation.'
  },
  {
    id: 495,
    url: 'article_20261128_1_redevelopment_v2.html',
    category: '재개발',
    title: '강남·서초 재건축 15주 연속 하락…‘재건축 프리미엄’이 꺼지는 순간',
    summary: '11월 3주 한국부동산원 통계에서 서울은 +0.03%로 보합에 근접했지만 서초·강남은 15주, 송파는 11주 연속 하락했다. 용산·동작까지 하락 전환하고 매물이 8만 건을 넘은 지금, 재건축 시장은 폭락이 아닌 ‘재가격 책정’ 국면에 들어섰다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-28',
    title_en: 'Gangnam and Seocho Redevelopment Prices Fall for 15 Straight Weeks: When the Redevelopment Premium Fades',
    summary_en: 'Seoul apartment prices rose just 0.03% in the third week of November, near flat, while Seocho and Gangnam fell for a 15th straight week and Songpa for an 11th. With Yongsan and Dongjak turning negative and listings above 80,000, the redevelopment market is in a re-pricing phase rather than a crash.'
  },
  {
    id: 494,
    url: 'article_20261128_2_investment_v2.html',
    category: '투자',
    title: '서울 경매 낙찰률 21.8%, 12년 만에 최저…낙찰가율 100%의 착시',
    summary: '10월 서울 아파트 경매 낙찰가율은 100.1%로 올랐지만 낙찰률은 21.8%로 2014년 4월 이후 최저였다. 외곽·중저가는 강세, 25억 원 이상 고가는 낙찰률 13.6%에 그친 양극화와 가압류 증가, 전세의 방어력을 투자 관점에서 분석했다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-28',
    title_en: 'Seoul Auction Success Rate Hits 21.8%, a 12-Year Low: The Illusion Behind a 100% Winning-Bid Ratio',
    summary_en: 'Seoul apartment auction winning-bid ratio rose to 100.1% in October, yet the success rate fell to 21.8%, the lowest since April 2014. We analyze the split between resilient outer-district and mid-priced units and weak 2.5bn-won-plus deals (13.6%), rising liens and the cushion from jeonse.'
  },
  {
    id: 493,
    url: 'article_20261128_1_uk-sdlt-foreign-buyer_v2.html',
    category: '해외',
    title: '영국 SDLT 비거주자 세율 — 183일 체류와 추가주택 5% 가산 시기',
    summary: '영국 주택 구입 시 내는 인지세(SDLT)는 2025년 4월 이후 표준 구간 세율에 비거주자 2%, 추가주택 5%가 더해진다. 취득일 직전 12개월 183일 체류 판정과 50만 파운드 사례별 세금, 신고·납부 기한을 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-28',
    title_en: 'UK SDLT for Non-Residents: 183-Day Test, 2% Surcharge and the 5% Higher Rate on Additional Homes',
    summary_en: 'UK Stamp Duty Land Tax stacks banded standard rates, a 2% non-resident surcharge and a 5% higher rate for additional dwellings. We explain the 183-day residence test, a 500,000 pound worked comparison and the filing deadline.'
  },
  {
    id: 492,
    url: 'article_20261127_1_lien-right-auction_v2.html',
    category: '투자',
    title: '유치권 뜻 — 낙찰자 인수 여부와 성립 요건, 점유 언제부터 대항되나',
    summary: '유치권은 등기부에 나타나지 않지만 성립하면 낙찰자가 변제 책임을 질 수 있는 권리다. 민법 제320조의 성립 요건 세 가지, 압류 이후 점유 취득 시 매수인에게 대항하기 어렵다는 판례, 입찰 전 현장 확인 순서를 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-27',
    title_en: 'Lien Rights (Yuchigwon) in Korean Auctions: Requirements, Winning-Bidder Liability and Possession Timing',
    summary_en: 'A lien right does not appear in the property register, yet a winning bidder may have to pay the claim. We explain the three requirements under Civil Act Article 320, the precedent denying effect against buyers when possession began after seizure, and a pre-bid checking order.'
  },
  {
    id: 491,
    url: 'article_20261125_1_unranked-supply-vs-cancelled-resale_v2.html',
    category: '분양',
    title: '무순위 사후접수와 계약취소주택 재공급 자격 — 무주택·거주지·재당첨 제한 판정',
    summary: '무순위 사후접수와 계약취소주택 재공급은 둘 다 줍줍으로 불리지만 신청 자격과 당첨 뒤 불이익이 다르다. 공급 유형 확인, 세대 전원 무주택 판정(입주자모집공고일 현재), 지자체장이 정하는 거주지 조건, 규제지역 재당첨 제한 10년·7년을 판정 순서대로 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-25',
    title_en: 'Unranked Supply vs. Cancelled-Contract Resale in Korea: Eligibility, Residency and Re-winning Bans',
    summary_en: 'Unranked post-application supply and cancelled-contract resale are both called leftover-unit lotteries, but eligibility and penalties differ. We walk through supply type, household-wide non-ownership as of the announcement date, local residency rules and the 10-year and 7-year re-winning bans in regulated areas.'
  },
  {
    id: 490,
    url: 'article_20261124_1_subscription_v2.html',
    category: '분양',
    title: '두 단지에 청약 15만건 폭발! 연말 수도권 청약 대박과 전국 양극화의 민낯',
    summary: '2026년 11월 연말 분양시장이 수도권 양극화 현상을 극명하게 보여주고 있다. 두 단지에만 청약 15만건이 몰렸지만 전국 3곳 중 2곳은 미달이라는 충격적인 통계가 나왔다. 청약 시장도 이제 \'선택과 집중\'이 필요한 성숙 단계에 들어섰다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-24',
    title_en: '150,000 Applications Flood Into Two Complexes! Seoul Subscription Frenzy vs. Nationwide Market Collapse',
    summary_en: 'The year-end subscription market reveals extreme polarization: two complexes attracted 150,000 applications while two out of three nationwide projects went unfilled.'
  },
  {
    id: 489,
    url: 'article_20261124_2_redevelopment_v2.html',
    category: '재개발',
    title: '재건축 53곳 부담금 4.4조 폭탄…서울시 인허가 대개편과 절세 급매의 충돌',
    summary: '서울 재건축 단지 53곳이 총 4.4조원의 재건축 초과이익환수 부담금을 통보받으면서 절세 급매가 쏟아지고 있다. 동시에 서울시가 231곳의 인허가권을 구청장에게 이양하는 역대급 규제 완화를 추진한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-24',
    title_en: '4.4 Trillion Won Reconstruction Tax Bomb Hits 53 Seoul Complexes — Tax Bargain Sales Flood the Market',
    summary_en: '53 Seoul reconstruction complexes face 4.4 trillion won in tax surcharges while Seoul City pursues historic deregulation by delegating permit authority to district mayors.'
  },
  {
    id: 488,
    url: 'article_20261124_1_funding-plan-submission_v2.html',
    category: '정책',
    title: '자금조달계획서 제출 대상 — 규제지역·6억 판정과 증빙서류 종류',
    summary: '자금조달계획서는 조정대상지역·투기과열지구 주택은 금액과 관계없이, 비규제지역은 거래가격 6억 원 이상, 법인 매수는 지역·금액과 관계없이 계약일부터 30일 안에 낸다. 투기과열지구와 2026년 2월 10일 이후 계약한 토지거래허가구역 주택은 항목별 증빙서류까지 첨부해야 하며, 판정 순서와 서류 종류, 미제출 사유서, 과태료를 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-24',
    title_en: 'Who Must Submit a Home Funding Plan in Korea — Regulated Areas, the KRW 600 Million Threshold and Required Documents',
    summary_en: 'A home funding plan must be filed within 30 days of contract for any home in a regulated area regardless of price, for homes of KRW 600 million or more elsewhere, and for all corporate buyers. Homes in speculation-overheated districts and, from February 10, 2026, land transaction permit zones also require supporting documents; we explain the decision steps, document types, deferral statements and fines.'
  },
  {
    id: 487,
    url: 'article_20261123_1_market_v2.html',
    category: '시장동향',
    title: '강남이 무너지고 강북이 뜬다? 서울 아파트 시장 양극화의 진짜 의미',
    summary: '2026년 11월, 동남권 6주 연속 하락에 성동·강동까지 한강벨트 약세가 확산되는 가운데 강북권은 상승세를 유지하고 있다. 서울 아파트 시장의 양극화 심화 원인과 실수요자·투자자 대응 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-23',
    title_en: 'Gangnam Falls While Gangbuk Rises? The True Meaning Behind Seoul Apartment Market Polarization',
    summary_en: 'In November 2026, Seoul real estate enters stark polarization: southeast districts see 6 consecutive weeks of decline while northern Seoul holds its upward trend. We analyze the causes and strategic implications for buyers and investors.'
  },
  {
    id: 486,
    url: 'article_20261123_2_policy_v2.html',
    category: '정책',
    title: '대출 조이면서 2금융권 폭증? 가계부채 딜레마에 빠진 정부 정책',
    summary: 'LTV·DSR 규제 엄격 유지에도 2금융권 가계대출이 11월 한 달에만 4조1천억 원 급증했다. 풍선효과로 대표되는 대출 규제의 한계와 2027년 대선을 앞둔 정책 변화 전망을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-23',
    title_en: 'Tightening Bank Loans While Secondary Finance Surges: The Government\'s Household Debt Policy Dilemma',
    summary_en: 'Despite strict LTV/DSR regulations, secondary financial institutions saw 4.1 trillion won in new household loans in November alone. We analyze the balloon effect, structural flaws, and outlook for housing finance policy ahead of the 2027 election.'
  },
  {
    id: 485,
    url: 'article_20261123_1_housing-affordability-index_v2.html',
    category: '시장동향',
    title: '주택구입부담지수 뜻 — K-HAI 산식과 지수 100 해석, 소득 25.7% 상환 가정',
    summary: '주택구입부담지수(K-HAI)는 중위소득 가구가 중위가격 주택을 LTV 47.9%·DTI 25.7%·20년 원리금균등 표준대출로 샀을 때의 원리금 부담을 한국주택금융공사가 분기마다 지수로 낸 것이다. 지수 100은 소득의 25.7%를 원리금으로 내는 수준이며, 지수에 0.257을 곱하면 소득 대비 상환비율이 된다. 2026년 1분기 서울 179.3(약 46.1%)까지의 흐름과 PIR·KB 주택구매력지수와의 차이를 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-23',
    title_en: 'Korea Housing Affordability Index (K-HAI): Formula, What 100 Means, and the 25.7% Repayment Assumption',
    summary_en: 'Explains the K-HAI published quarterly by the Korea Housing Finance Corporation, which measures the mortgage burden of a median-income household buying a median-priced home with a standard loan (LTV 47.9%, DTI 25.7%, 20-year amortization). An index of 100 means 25.7% of income goes to repayments; multiplying by 0.257 converts any reading. Covers the trend up to Seoul 179.3 in Q1 2026 and how it differs from PIR and the KB affordability index.'
  },
  {
    id: 484,
    url: 'article_20261122_1_earnest-money-double-refund_v2.html',
    category: '칼럼',
    title: '계약금 배액배상 뜻 — 가계약금 반환 판정과 중도금 지급 후 해제 가능 시점',
    summary: '계약금 배액배상은 민법 제565조의 해약금 해제로, 매수인은 계약금을 포기하고 매도인은 받은 돈의 두 배를 돌려주면 이행 착수 전까지 계약을 풀 수 있다. 계약금 일부만 건너간 경우의 약정 계약금 잣대(대법원 2014다231378), 가계약금 반환을 가르는 세 단계 판정(대법원 2022다247187), 위약금과의 차이와 기타소득 과세까지 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-22',
    title_en: 'Double Refund of Earnest Money in Korea: Provisional Deposits and the Deadline for Walking Away',
    summary_en: 'Explains rescission by earnest money under Article 565 of the Korean Civil Code: the buyer forfeits the deposit, the seller returns double, and the right ends once either side begins performance. Covers the agreed-deposit yardstick when only part was paid, the three-step test for refunding a provisional deposit, the difference from liquidated damages, and tax on the amount received.'
  },
  {
    id: 483,
    url: 'article_20261121_1_1031-exchange_v2.html',
    category: '해외',
    title: '1031 익스체인지 뜻 — 45일 지정·180일 취득 시한과 부트 과세 범위',
    summary: '1031 익스체인지는 미국 투자·사업용 부동산을 같은 종류의 부동산으로 갈아탈 때 양도차익 과세를 뒤로 미루는 제도다. 매각 후 45일 안에 대체 부동산을 서면 지정하고 180일 안에 취득해야 하며, 받은 현금과 줄어든 채무는 부트로 과세된다. 외국인 매도인의 FIRPTA 원천징수와 한국 거주자가 한국에서 따로 내는 양도소득세까지 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-21',
    title_en: '1031 Exchange Explained: 45-Day Identification, 180-Day Closing and Taxable Boot',
    summary_en: 'A 1031 exchange defers U.S. capital gains tax when investment real estate is swapped for like-kind property. This guide covers the 45-day and 180-day deadlines, qualified intermediaries, taxable boot, FIRPTA withholding for foreign sellers, and why Korean residents still owe Korean capital gains tax.'
  },
  {
    id: 482,
    url: 'article_20261120_1_policy_v2.html',
    category: '정책',
    title: '이재명 정부 부동산 정책의 기로: 규제 강화냐 완화냐, 11월의 선택이 2027년을 가른다',
    summary: '2026년 11월, 대출 규제 강화와 완화 논쟁이 뜨거운 가운데 이재명 정부의 부동산 정책이 중요한 분기점에 서 있다. 규제 일변도 정책의 한계와 공급 확대의 필요성을 심층 분석하며 실수요자와 투자자를 위한 대응 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-20',
    title_en: 'Korea Real Estate Policy at a Crossroads: Will the Lee Government Tighten or Ease Rules?',
    summary_en: 'In November 2026, Korea real estate policy debate intensifies over loan regulations. This analysis examines structural limitations of regulation-focused policies and provides strategies for homebuyers and investors navigating uncertainty.'
  },
  {
    id: 481,
    url: 'article_20261120_2_subscription_v2.html',
    category: '분양',
    title: '연말 청약 파티, 될 곳만 살아남는다: 11월 분양가상한제 5200가구의 진실',
    summary: '11월 분양가상한제 아파트 5205가구 공급으로 연말 청약 시장이 과열과 냉각이 공존하는 양극화를 보인다. 분상제 단지와 일반 단지 경쟁률 3배 차이, 59㎡ 소형의 폭발적 인기 등 11월 청약 시장의 실상과 현명한 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-20',
    title_en: 'Year-End Subscription Rally: Only Prime Locations Survive — The Truth Behind 5200 Price-Capped Units',
    summary_en: 'November 2026 sees 5205 price-capped apartment units hitting the market, revealing extreme polarization in subscriptions. Competition ratios differ 3x between capped and uncapped units, while 59sqm types dominate at 5.8x higher competition than 84sqm units.'
  },
  {
    id: 480,
    url: 'article_20261120_1_statutory-superficies_v2.html',
    category: '투자',
    title: '법정지상권 뜻 — 성립 조건과 지료 산정, 건물만 낙찰받을 때 판정 순서',
    summary: '법정지상권은 같은 사람 소유이던 토지와 건물이 경매·매매로 갈라질 때 건물 소유자에게 법이 인정하는 토지 사용권이다. 민법 제366조와 관습법상 성립 조건, 성립하지 않는 유형, 견고한 건물 30년의 존속기간, 법원의 지료 결정과 2년분 연체 소멸청구, 입찰 전 판정 순서를 현행 민법과 대법원 판례로 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-20',
    title_en: 'What is a statutory superficies? Conditions, ground rent, and how to assess a building-only or land-only auction',
    summary_en: 'A statutory superficies is the right to keep using the land that Korean law grants a building owner when land and building owned by one person end up with different owners through auction or sale. This explainer covers the conditions under Civil Act Article 366 and customary law, the cases where it does not arise, the 30-year term for solid buildings, court-set ground rent, termination after two years of arrears, and a pre-bid checklist order.'
  },
  {
    id: 479,
    url: "article_20261119_1_column_v2.html",
    category: "칼럼",
    title: "주담대 5% 시대의 역설: 고금리 속에서도 아파트를 사는 사람들의 진짜 이유",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
    date: "2026-11-19",
    author: "부동산인사이트 편집팀"
  },
  {
    id: 478,
    url: "article_20261119_2_market_v2.html",
    category: "시장동향",
    title: "서울 아파트 93주 연속 상승의 균열 — 강남 매물 적체 vs 강북 매수 열기의 충돌",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    date: "2026-11-19",
    author: "부동산인사이트 편집팀"
  },
  {
    id: 477,
    url: 'article_20261119_1_management-disposition_v2.html',
    category: '재개발',
    title: '관리처분계획인가 뜻 — 사업시행인가 다음 단계와 이주·철거는 언제',
    summary: '관리처분계획인가는 분양신청 결과를 바탕으로 조합원별 배정·종전자산 가격·분담금·일반분양 물량을 확정하는 계획을 시장·군수등이 승인하는 처분이다. 공람 30일·인가 통보 30일(타당성 검증 시 60일), 고시 후 사용·수익 정지와 현금청산 90일, 이주·철거로 이어지는 순서와 입주권 전환 시점을 도시정비법으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-19',
    title_en: 'What is management and disposition plan approval? The step after project implementation approval, and when relocation and demolition begin',
    summary_en: 'Management and disposition plan approval is the administrative decision that fixes each union member\'s unit allocation, prior-asset valuation, contribution and general-sale volume based on the sale applications. This explainer covers the 30-day public inspection, the 30-day (60 with verification) approval deadline, the suspension of use and 90-day cash-settlement window after notice, and when membership rights arise and relocation begins.'
  },
  {
    id: 476,
    url: 'article_20261117_1_subscription_v2.html',
    category: '분양',
    title: '서울 청약자 4년 만에 최저인데… 왜 59㎡만 불티나게 팔릴까?',
    summary: '서울 아파트 1순위 청약자가 4년 만에 최저치를 기록했지만 59㎡ 소형은 84㎡ 대비 5.8배 경쟁률을 기록 중이다. 분양가 상한제·대출 규제·MZ세대 선호 변화가 맞물린 분양 시장의 구조적 양극화를 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-17',
    title_en: 'Seoul apartment applicants hit 4-year low, but why is 59㎡ selling like hotcakes?',
    summary_en: 'While Seoul\'s first-priority apartment applicants hit a 4-year low, 59㎡ units are recording 5.8x the competition ratio of 84㎡ units. This analysis examines the structural polarization of the subscription market driven by price caps, loan regulations, and MZ generation preferences.'
  },
  {
    id: 475,
    url: 'article_20261117_2_redevelopment_v2.html',
    category: '재개발',
    title: '1기 신도시 재건축, 분당은 달리는데 일산·중동은 제자리… 어디에 투자해야 하나?',
    summary: '1기 신도시 선도지구 3.6만호 선정 이후 분당·산본은 속도를 내는 반면 일산·중동은 사업성 문제로 고전 중이다. 2026년 11월 현재 각 신도시의 진행 현황과 투자 판단 기준을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-17',
    title_en: '1st-gen new town redevelopment: Bundang sprints ahead while Ilsan and Jungdong stall — where should you invest?',
    summary_en: 'After 36,000 units were designated as pilot districts in 1st-generation new towns, Bundang and Sanbon are accelerating while Ilsan and Jungdong struggle with feasibility issues. This in-depth analysis covers the current status and investment criteria as of November 2026.'
  },
  {
    id: 474,
    url: 'article_20261116_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 매물 8만 건 돌파… \'대출 한파\'에 무너지는 강남 불패 신화',
    summary: '서울 아파트 매물이 역대 최고치인 8만 건을 돌파하며 강남 3구마저 6주 연속 하락세를 기록 중이다. 대출 규제로 인한 거래 절벽과 함께 서울 부동산 시장의 패러다임 전환이 본격화되고 있다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-16',
    title_en: 'Seoul apartment listings surpass 80,000 units — loan freeze shatters Gangnam invincibility myth',
    summary_en: 'Seoul apartment listings hit a record 80,000 units as Gangnam posts a 6-week consecutive decline. A transaction freeze signals a paradigm shift in Seoul real estate.'
  },
  {
    id: 473,
    url: 'article_20261116_2_policy_v2.html',
    category: '정책',
    title: '스트레스 DSR 완화냐 강화냐… 2026년 하반기 부동산 대출 규제의 명암',
    summary: '지방 주담대 스트레스 DSR이 또다시 연장되는 가운데 수도권과 지방의 대출 규제 양극화가 심화되고 있다. 2026년 하반기 부동산 대출 정책 전면 분석과 실수요자 대응 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-16',
    title_en: 'Stress DSR eased or tightened? The light and shadow of H2 2026 mortgage regulations',
    summary_en: 'As regional stress-DSR rules are extended again, the gap between metropolitan and provincial loan limits deepens. A comprehensive analysis of H2 2026 mortgage policy.'
  },
  {
    id: 472,
    url: 'article_20261116_1_supply-demand-index_v2.html',
    category: '시장동향',
    title: '매매수급지수 뜻 — 부동산원 산출식과 KB 매수우위지수 해석',
    summary: '한국부동산원 매매수급지수는 협력 공인중개사 설문으로 집계하는 0~200 범위 지표로, 100을 넘으면 사려는 수요가 팔려는 공급보다 많다는 뜻이다. KB 매수우위지수는 100 + 매수자 많음 비중 − 매도자 많음 비중으로 계산하며 서울도 평상시 50~80에 머물러 100과 비교하면 안 된다. 국토연구원 소비심리지수의 95·115 국면 구간, 2026년 11월 KB 서울 54.9·국토연 서울 129.6 수치로 세 지표를 읽는 순서를 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-16',
    title_en: 'What the Housing Supply-Demand Index Means: REB Formula vs. KB Buyer-Superiority Index',
    summary_en: 'The Korea Real Estate Board supply-demand index is a 0-200 broker survey where readings above 100 mean more buyers than sellers. KB\'s buyer-superiority index (100 + buyers-more share - sellers-more share) rarely exceeds 100 even in Seoul, so levels must not be compared across agencies. We explain the KRIHS sentiment index phases (95/115) and how to read the November 2026 readings of 54.9 (KB Seoul) and 129.6 (KRIHS Seoul).'
  },
  {
    id: 471,
    url: 'article_20261115_1_overseas_v2.html',
    category: '해외',
    title: '트럼프 관세 충격에 외국인 미국 부동산 투자 19% 급감… 지금 한국인은 어디에 베팅해야 하나?',
    summary: '2026년 외국인 미국 부동산 투자가 19% 급감하며 17년래 최저치에 근접했다. 트럼프 관세와 반이민 정책, 달러 강세가 복합적으로 작용한 결과다. 한국인 투자자들은 직접 투자보다 리츠 및 선별적 동남아 접근이 유효하다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-15',
    title_en: 'Trump Tariff Shock: Foreign US Real Estate Investment Plunges 19% — Where Should Korean Investors Bet Now?',
    summary_en: 'Foreign investment in US real estate has fallen 19% in 2026, nearing a 17-year low due to Trump tariffs, anti-immigration policies, and a strong dollar. Korean investors should pivot to REITs and selective Southeast Asia exposure.'
  },
  {
    id: 470,
    url: 'article_20261115_2_column_v2.html',
    category: '칼럼',
    title: '주식 폭등 없으면 강북 집값도 멈춘다…전문가들이 말하는 2027년 부동산의 갈림길',
    summary: '서울 아파트 91주 연속 상승세 속에서 강남이 6주 연속 하락하는 양극화가 진행 중이다. 전문가들은 주식시장 유동성 고갈과 대선 불확실성이 맞물리는 2027년을 중요한 변곡점으로 지목한다. 선별과 준비가 핵심 전략이다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-15',
    title_en: 'No Stock Surge, No Gangbuk Rally — Experts Name 2027 as the Key Turning Point for Korean Real Estate',
    summary_en: 'Seoul apartments have risen for 91 consecutive weeks, yet Gangnam has been declining for 6 weeks. Experts warn that 2027 is a critical inflection point as stock market liquidity fades and presidential election uncertainty looms.'
  },
  {
    id: 469,
    url: 'article_20261115_1_rent-tax-credit_v2.html',
    category: '칼럼',
    title: '월세 세액공제 자격과 신청 — 총급여 8천만 원·공제율 17% 구간, 무주택 판정 시기와 전입신고 확인',
    summary: '총급여 8천만 원 이하 무주택 세대주가 한 해 낸 월세(연 1,000만 원 한도)의 15% 또는 17%를 세액에서 빼 주는 월세 세액공제를 해설한다. 소득·무주택·주택·계약자·전입신고 다섯 요건과 12월 31일 무주택 판정, 집주인 동의가 필요 없는 서류 제출, 2026년 배우자 추가공제와 2027년 한도 1,200만 원 개편안, 5년 경정청구까지 다룬다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-15',
    title_en: 'Monthly Rent Tax Credit: Eligibility, 15%/17% Rates, Year-End Homeownership Test and Address Registration',
    summary_en: 'Explains the Korean monthly rent tax credit under Article 95-2 of the Restriction of Special Taxation Act: 15% or 17% of annual rent up to 10 million won for tenants earning 80 million won or less, the five eligibility conditions, the December 31 homeownership test, document filing without landlord consent, the 2026 spouse add-on, the proposed 2027 expansion and five-year amended claims.'
  },
  {
    id: 468,
    url: 'article_20261114_1_reconstruction_v2.html',
    category: '재개발',
    title: '목동·압구정 재건축 대격전: 50조 수주전의 승자는 누구인가',
    summary: '압구정·목동 등 \'압여목성\' 재건축이 동시에 본궤도에 오르며 50조 원 규모의 수주 전쟁이 개막됐다. 선도지구 정책 현황, 조합원 리스크, 투자 체크리스트를 집중 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-14',
    title_en: 'Seoul Reconstruction War: Who Will Win the 50 Trillion Won Contract Battle?',
    summary_en: 'Reconstruction projects in Apgujeong, Mokdong and other major areas are simultaneously underway, launching a 50 trillion won construction contract war. This article analyzes the policy landscape, investor risks, and key checklist for homeowners.'
  },
  {
    id: 467,
    url: 'article_20261114_2_investment_v2.html',
    category: '투자',
    title: '서울 아파트 경매 시장의 반전: 감정가 초과 낙찰이 사라지고 있다',
    summary: '2026년 초 107.8%에 달했던 서울 아파트 경매 낙찰가율이 하반기 들어 뚜렷한 하락세를 보이고 있다. 고가·중저가 양극화 심화, 단기 시세차익 모델 퇴조, 2026년 4분기 경매 투자 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-14',
    title_en: 'Seoul Apartment Auction Market Reversal: Over-Appraisal Bids Are Disappearing',
    summary_en: 'Seoul apartment auction bid rates, which reached 107.8% in early 2026, are clearly declining in the second half. This article analyzes the polarization between high-end and mid-range districts, the retreat of short-term profit strategies, and Q4 2026 auction investment tactics.'
  },
  {
    id: 466,
    url: 'article_20261114_1_canada-foreign-buyer-ban_v2.html',
    category: '해외',
    title: '캐나다 외국인 집 구매 금지 언제까지 — 연장안 시한과 신축·유학생·워크퍼밋 예외 대상',
    summary: '캐나다 외국인 주거용 부동산 구매 금지법은 현행 법으로 2027년 1월 1일 만료되고, 2026년 11월 5일 연방 예산안은 2029년 1월 1일까지 연장하되 신축은 예외로 두는 안을 내놓았다. 비캐나다인 판정, 대도시권 3세대 이하 주거용 재산, 워크퍼밋 183일·유학생 244일과 50만 달러 요건, 1만 달러 벌금과 매각 명령, 온타리오 25%·BC 20% 외국인 취득세를 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-14',
    title_en: 'How Long Does Canada Ban Foreign Home Buyers — Proposed Extension and New-Build, Student, Work-Permit Exemptions',
    summary_en: 'Canada bans non-Canadians from buying homes until January 1, 2027 under current law, and Budget 2026 (November 5, 2026) proposes extending the ban on existing homes to January 1, 2029 while exempting new builds. This explainer covers who counts as non-Canadian, the three-unit CMA/CA scope, the 183-day work-permit and 244-day/C$500,000 student exemptions, the C$10,000 fine and court-ordered sale, and the separate 25% Ontario and 20% BC foreign-buyer taxes.'
  },
  {
    id: 465,
    url: 'article_20261113_1_policy_v2.html',
    category: '정책',
    title: '다주택자 압박·대출한도 축소… 2026 가계부채 관리방안, 부동산 시장을 얼리다',
    summary: '금융당국이 \'부동산과 금융의 분리\'를 선언하며 2026 가계부채 관리방안을 발표했다. LTV·DSR 규제 유지와 다주택자 압박 강화로 수요 억제 기조가 뚜렷해지고 있다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-13',
    title_en: '2026 Household Debt Management Plan: Korea\'s Clampdown on Real Estate Loans',
    summary_en: 'Financial authorities announced the 2026 household debt management plan, declaring separation of real estate from finance. Stricter lending limits and multi-homeowner restrictions signal a continued demand-suppression policy.'
  },
  {
    id: 464,
    url: 'article_20261113_2_subscription_v2.html',
    category: '분양',
    title: '광교 184대 1 vs 9곳 미달… 11월 청약시장, 양극화의 민낯',
    summary: '11월 전국 5만 6천 가구 분양이 쏟아지는 가운데 수도권 프리미엄 단지와 지방 단지 간 청약 경쟁률 격차가 극단적으로 벌어졌다. 분양가상한제 적용 단지만 초경쟁, 비적용 단지는 외면받는 양극화가 심화되고 있다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-13',
    title_en: '184:1 vs Mass Rejections: Korea\'s November 2026 Subscription Market Polarization',
    summary_en: 'As 56,000 units flood the November market, the gap between premium Seoul-area developments and regional projects has widened dramatically. With over half of recent sites undersubscribed, the apartment lottery system is increasingly a winner-takes-all contest.'
  },
  {
    id: 463,
    url: 'article_20261113_1_onbid-public-auction_v2.html',
    category: '투자',
    title: '공매 뜻 — 온비드 입찰 순서와 보증금·명도 소송·배분 비교',
    summary: '공매는 세금 체납자의 압류재산을 국세징수법에 따라 세무서장이 팔고 한국자산관리공사가 온비드에서 대행하는 매각이다. 주 1회 전자입찰 순서, 공매예정가격 10% 이상인 공매보증, 유찰 때마다 최초 가격의 10%포인트씩 50%까지 내려가는 예정가격, 매각결정 뒤 7일·30일 잔금, 인도명령이 없어 명도 소송으로 가는 구조, 배분요구 종기와 2024년 7월 도입된 임차인 차액납부를 법원 매각과 나란히 놓고 조문으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-13',
    title_en: 'Korean Public Auction (Gongmae) Explained: Onbid Bidding Sequence, Deposit, Eviction Litigation and Distribution Compared with Court Auctions',
    summary_en: 'How tax-seizure public auctions run on KAMCO\'s Onbid platform: the weekly electronic bidding cycle, the 10% bid bond, the 10-point weekly price cuts down to 50% of the first reserve, the 7-day and 30-day payment deadlines after the sale decision, why there is no court eviction order and buyers must sue for possession, and how distribution claims and the 2024 set-off payment rule work.'
  },
  {
    id: 462,
    url: 'article_20261112_1_deterioration-ratio_v2.html',
    category: '재개발',
    title: '정비구역 노후도 뜻 — 지정 요건 60%·3분의 2 산정과 준공 30년 판정 시기',
    summary: '정비구역 노후도는 구역 안 전체 건축물 동수 가운데 노후·불량건축물이 차지하는 비율이다. 시행령 하한이 2024년 3월 3분의 2에서 5분의 3으로 낮아진 경위, 서울 조례와 신속통합기획 후보지 기준의 동수 60% 필수·연면적 60% 선택 구조, 철근콘크리트 30년·그 밖의 구조 20년이라는 준공 연수와 증·개축·멸실·무허가 건물의 판정 시점을 법령 기준으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-12',
    title_en: 'Building Deterioration Ratio for Redevelopment Zones: The 60% Threshold, Count vs Floor-Area Methods and the 30-Year Rule',
    summary_en: 'How Korea measures the share of old and substandard buildings that unlocks a redevelopment zone designation: the 2024 cut from two-thirds to three-fifths, Seoul\'s 60% building-count rule with a 60% floor-area option, the 30-year concrete and 20-year other-structure thresholds, and how rebuilt, demolished and unpermitted buildings are counted.'
  },
  {
    id: 461,
    url: 'article_20261111_1_subscription-point-table_v2.html',
    category: '분양',
    title: '가점 배점표 — 무주택기간·부양가족·가입기간 점수와 만 30세 기산 시기',
    summary: '민영주택 가점제 84점 만점의 배점표를 항목별로 풀고, 무주택기간이 만 30세와 혼인신고일 중 언제부터 세어지는지, 부양가족과 통장 가입기간이 어떤 요건으로 인정되는지를 주택공급에 관한 규칙 기준으로 해설한다. 2024년 배우자 통장 합산과 2026년 부양가족 요건 변경도 함께 짚는다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-11',
    title_en: 'Housing Subscription Point Table: Homeless Period, Dependents, Account Tenure and the Age-30 Start Date',
    summary_en: 'A guide to the 84-point scoring table for private housing subscriptions in Korea: how the homeless period is counted from age 30 or the marriage registration date, who qualifies as a dependent, and how account tenure and spouse tenure are credited.'
  },
  {
    id: 460,
    url: 'article_20261110_1_subscription_nov_v2.html',
    category: '분양',
    title: '11월 분양 대전(大戰): 4만 4천 가구 쏟아진다—당신의 청약 전략은 준비됐나?',
    summary: '2026년 11월 전국 4만4,358가구 분양 대전. 분양가 상한제 단지 경쟁률 3배↑, 서울·수도권 택지 쏠림 심화. 가점별 맞춤 청약 전략을 완벽 정리했다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-10',
    title_en: 'November Subscription Battle: 44,000 Units Hit the Market—Is Your Strategy Ready?',
    summary_en: 'A record 44,358 units are set for subscription in November 2026. Regulated-price units show 3x higher competition rates, with demand concentrated in Seoul and metropolitan areas.'
  },
  {
    id: 459,
    url: 'article_20261110_2_reconstruction_wave_v2.html',
    category: '재개발',
    title: '서울 정비사업 1,200곳 동시다발: 재개발·재건축 속도전의 명암과 투자자 생존법',
    summary: '서울 재개발·재건축 1,200곳 동시 진행. 조합 설립 10년 미착공 49곳의 경고 속에 선도지구·정비구역이 가속화. 투자자를 위한 단계별 리스크와 체크리스트를 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-10',
    title_en: '1,200 Simultaneous Seoul Redevelopment Projects: The Reality Behind the Rush',
    summary_en: 'Over 1,200 redevelopment and reconstruction projects are simultaneously underway in Seoul. With 49 stalled projects as a warning, we analyze the risks and opportunities for investors.'
  },
  {
    id: 458,
    url: 'article_20261110_1_housing-pension-eligibility_v2.html',
    category: '정책',
    title: '주택연금 가입 연령 — 부부 중 만 55세 요건과 공시가격 12억 이하 판정',
    summary: '주택연금은 소유자 또는 배우자 중 1인이 만 55세 이상이고 부부 기준 공시가격 등이 12억 원 이하일 때 가입할 수 있다. 시세가 아닌 공시가격 판정, 실거주 전입 요건, 월지급금을 정하는 연소자 연령·주택 가격·지급 방식을 한국주택금융공사 안내에 따라 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-10',
    title_en: 'Korea Housing Pension Eligibility: Age 55 Rule and the KRW 1.2 Billion Official-Price Limit',
    summary_en: 'Explains who can join the HF housing pension: age 55 for an owner or spouse, official price up to KRW 1.2 billion, residence rules, and what sets the monthly payout.'
  },
  {
    id: 457,
    url: 'article_20261109_1_housing-supply-stats_v2.html',
    category: '시장동향',
    title: '주택 착공 준공 뜻 — 사용승인 집계 단계와 입주 시차',
    summary: '인허가·착공·분양·준공이 각각 어느 단계의 호수를 세는지, 국토교통부가 언제 공표하는지, 입주까지 몇 해가 걸리는지 풀어 설명한다. 월간 잠정치와 연간 확정치, 2025년 10월 준공 집계 방식 변경도 함께 짚는다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-09',
    title_en: 'Housing Starts vs Completions in Korea: What Each Stage Counts and the Lag to Move-in',
    summary_en: 'Explains what permits, construction starts, sales approvals and completions each count, when MOLIT publishes them, and how long it takes to reach move-in.'
  },
  {
    id: 456,
    url: 'article_20261108_1_overseas_v2.html',
    category: '해외',
    title: '환율 1,350원 시대 — 지금 도쿄·뉴욕·방콕 집 사는 게 답인가? 2026 해외부동산 완전 분석',
    summary: '2026년 하반기 미국 금리 안정화와 엔화 약세 속에서 한국인 해외부동산 투자가 역대 최고치를 경신하고 있다. 도쿄, 뉴욕, 방콕 세 시장의 현주소와 반드시 알아야 할 세금·규제 체크리스트를 심층 분석했다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-08',
    title_en: 'Era of KRW 1,350 — Should You Buy in Tokyo, New York, or Bangkok Now? 2026 Overseas Real Estate Complete Analysis',
    summary_en: 'In the second half of 2026, with US rate stabilization and yen weakness, Korean overseas real estate acquisitions have hit a record high. We deeply analyze Tokyo, New York, and Bangkok markets along with essential tax and regulatory checklists.'
  },
  {
    id: 455,
    url: 'article_20261108_2_column_v2.html',
    category: '칼럼',
    title: '서울만 뛰고 지방은 무너진다 — 2026년 부동산 양극화 쇼크, 당신의 집은 어느 편인가?',
    summary: '2026년 한국 부동산 수도권·지방 가격 격차가 역대 최고인 3.1배를 기록했다. 금리, 정책, 공급 삼각축을 중심으로 초양극화 시대의 구조적 원인을 분석하고 투자자를 위한 생존 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-08',
    title_en: 'Only Seoul Rises, Regions Collapse — 2026 Real Estate Polarization Shock: Which Side Is Your Property On?',
    summary_en: 'In 2026, the price gap between the Seoul metropolitan area and regional cities hit a record 3.1 times. We analyze the structural causes of extreme polarization through the lens of interest rates, policy, and supply, and present survival strategies for investors.'
  },
  {
    id: 454,
    url: 'article_20261107_1_firpta-withholding_v2.html',
    category: '해외',
    title: 'FIRPTA 뜻 — 원천징수 세율 구간과 8288-B 감액·환급 순서',
    summary: '미국 부동산을 팔 때 매각대금 전체에 붙는 FIRPTA 원천징수의 15%·10%·0% 구간, 8288-B 감액 증명서, ITIN과 1040-NR 환급 순서, 한국 신고 연결 지점을 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-07',
    title_en: 'FIRPTA Meaning — Withholding Rate Tiers and Form 8288-B Reduction and Refund Steps',
    summary_en: 'Explains FIRPTA withholding on US property sales: 15%, 10% and 0% tiers, the 8288-B reduced withholding certificate, ITIN and Form 1040-NR refund steps, and links to Korean tax filing.'
  },
  {
    id: 453,
    url: 'article_20261106_1_policy_v2.html',
    category: '정책',
    title: '🚨 부동산 대출 규제 허위 지라시 사태 — 금융위 수사 의뢰, 그 이면에 감춰진 진실',
    summary: '2026년 11월 6일, 주담대 추가 축소·규제지역 확대 허위 지라시에 금융위원장이 직접 수사 의뢰를 선언했다. 반복되는 정책 불안과 소통 부재의 구조적 문제를 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-06',
    title_en: 'Real Estate Loan Regulation Fake News Crisis — Behind the Financial Commission Investigation Order',
    summary_en: 'On November 6, 2026, the FSC chairman announced a criminal investigation against fake mortgage restriction and regulated zone news. A structural problem of policy uncertainty and communication failure.'
  },
  {
    id: 452,
    url: 'article_20261106_2_subscription_v2.html',
    category: '분양',
    title: '🏘️ 11월 역대급 분양 폭탄 4.4만 가구 — 경기권 집중·분상제 단지 청약 전략 완전 가이드',
    summary: '11월 전국 4만4358가구 분양 예정, 작년 대비 58% 급증. 분양가 상한제 단지 경쟁률 3배 초과, 경기도 평택·수원·시흥 집중. 실수요자를 위한 7가지 청약 체크리스트 완전 공개.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-06',
    title_en: 'November Record 44,000 Unit Subscription Rush — Gyeonggi-Focused Complete Strategy Guide',
    summary_en: 'November nationwide pre-sales reach 44,358 units, up 58% year-over-year. Price-capped units show 3x higher competition rates, concentrated in Pyeongtaek, Suwon, and Siheung. A complete 7-point checklist.'
  },
  {
    id: 451,
    url: 'article_20261105_1_column_v2.html',
    category: '칼럼',
    title: '91주 상승의 역설: 거래는 사라지고 가격만 남았다 — 지금 서울 집값에 무슨 일이 벌어지고 있나',
    summary: '서울 아파트 91주 연속 상승의 이면을 해부한다. 거래량 급감·강남3구 하락 전환 속에서 가격만 오르는 기형적 시장의 본질과 투자자들이 놓치고 있는 진짜 신호를 분석한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-05',
    title_en: 'The Paradox of 91-Week Rise: Transactions Vanish, Only Prices Remain',
    summary_en: 'Dissecting the hidden reality behind Seoul\'s 91-week consecutive apartment price rise. Analyzing the distorted market where prices keep rising amid plummeting transactions and the reversal of Gangnam three districts.'
  },
  {
    id: 450,
    url: 'article_20261105_2_market_v2.html',
    category: '시장동향',
    title: '강남은 꺾이고 경기 남부는 치솟는다 — 11월 첫째 주 아파트 시장 완전 해부',
    summary: '한국부동산원 11월 1주 통계 완전 분석. 전국 0.07% 상승 속 강남3구 동반 하락, 경기 남부 반도체 벨트 0.20% 급등, 시장 양극화 심화 — 지역별 데이터와 투자 시사점까지 총망라.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-05',
    title_en: 'Gangnam Falls, Southern Gyeonggi Surges: Full Dissection of Week 1 November Apartment Market',
    summary_en: 'Complete analysis of Korea Real Estate Board\'s November week 1 statistics. National +0.07% rise with Gangnam 3 districts declining together, Southern Gyeonggi semiconductor belt surging +0.20%, deepening market polarization with regional data and investment implications.'
  },
  {
    id: 449,
    url: 'article_20261106_1_malso-standard-right_v2.html',
    category: '투자',
    title: '말소기준권리 뜻 — 낙찰 후 소멸하는 권리와 인수하는 권리 판정 순서',
    summary: '경매 권리분석의 출발점인 말소기준권리의 뜻과 후보 권리 4가지를 해설한다. 민사집행법 제91조의 소멸·인수 원칙에 따라 선순위 임차인, 전세권, 유치권을 가려내는 순서를 정리한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-06',
    title_en: 'What Is the Extinguishing Base Right? How to Tell Which Rights Survive an Auction',
    summary_en: 'Explains the base right in Korean court auctions, its four candidate rights, and how Civil Execution Act Article 91 decides which rights are extinguished and which the buyer assumes.'
  },
  {
    id: 448,
    url: 'article_20261104_1_investment_v2.html',
    category: '투자',
    title: '경매 역대 최대 쏟아진다…낙찰가율 107% 시대, 살아남는 투자법은?',
    summary: '2026년 경매 물량이 사상 최다를 기록하는 가운데 서울 아파트 낙찰가율은 107.8%를 돌파했다. 과열과 냉각이 공존하는 경매 시장에서 옥석을 가리는 실전 투자 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-04',
    title_en: 'Record-High Auction Volume in 2026: Survival Strategies in a 107% Bid-to-Assessment Market',
    summary_en: 'As auction volumes hit an all-time high in 2026, Seoul apartment bid-to-assessment ratios surpassed 107.8%. This analysis explores practical investment strategies to identify winners in a market of simultaneous overheating and cooling.'
  },
  {
    id: 447,
    url: 'article_20261104_2_overseas_v2.html',
    category: '해외',
    title: '도쿄 집값 21% 폭등에 일본이 \'한국 토허제\' 따라가는 이유',
    summary: '일본 도쿄 아파트값이 1년 새 21% 급등하면서 일본 정부가 한국의 토지거래허가제를 벤치마킹한 외국인 실거주 의무 도입을 검토 중이다. 과열된 도쿄 부동산 시장과 한국인 투자자들에게 미치는 영향을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-04',
    title_en: 'Why Japan Is Following Korea\'s Land Transaction Permit System After Tokyo\'s 21% Price Surge',
    summary_en: 'With Tokyo apartment prices surging 21% in one year, Japan is considering adopting a foreign-buyer residency requirement modeled on Korea\'s land transaction permit system. This analysis examines the implications for Korean investors in Japanese real estate.'
  },
  {
    id: 446,
    url: 'article_20261104_1_move-in-period_v2.html',
    category: '분양',
    title: '입주지정기간 뜻 — 잔금 연체이자 발생 시점과 계약해제 요건',
    summary: '분양 잔금을 내야 하는 입주지정기간의 의미와 통상 45~60일 길이, 연체이자 산식(금액×일수÷365×이율), 구간별 이율 소급 적용 불가 판례, 시행사 귀책 지연 시 지체상금과 최고·해제 흐름을 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-04',
    title_en: 'Move-in Period Explained: When Balance Payment Interest Starts and When a Presale Contract Can Be Cancelled',
    summary_en: 'Explains the move-in designation period for newly built presale homes, the late-interest formula, the court ruling against retroactive tiered rates, developer delay compensation and the reminder-then-cancellation sequence.'
  },
  {
    id: 445,
    url: 'article_20261103_1_jeonse-return-guarantee_v2.html',
    category: '정책',
    title: '전세보증금반환보증 보증료율 언제까지 신청 — HUG 가입 시한과 보증 거절 사유 종류',
    summary: 'HUG 전세보증금반환보증의 대상 보증금 상한, 보증한도 산식(주택가격×90%−선순위채권), 보증료 산식과 신청 시한(계약기간 1/2 전)을 예시와 함께 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-03',
    title_en: 'Jeonse Deposit Return Guarantee: HUG Fee Rates, Application Deadline and Rejection Reasons',
    summary_en: 'Explains HUG deposit return guarantee: eligible deposit caps, coverage limit formula, fee calculation and the application deadline of half the lease term.'
  },
  {
    id: 444,
    url: 'article_20261102_1_market_v2.html',
    category: '시장동향',
    title: '매물 폭증에도 집값 버티는 서울 아파트… 수도권 부동산 \'기이한 엇박자\' 3가지 진단',
    summary: '서울 아파트 매물이 1년 새 30% 급증했지만 집값은 소폭 상승을 유지 중이다. 거래 반토막·매물 폭증·가격 상승의 삼중 모순을 분석하고 향후 시장 분기점을 짚는다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-02',
    title_en: 'Seoul Apartment Listings Surge 30% But Prices Hold: Diagnosing Korea\'s Bizarre Real Estate Paradox',
    summary_en: 'Seoul apartment listings have surged over 30% year-on-year while prices continue to inch upward. We analyze the triple contradiction of halved trading volume, spiking listings, and persistent price gains.'
  },
  {
    id: 443,
    url: 'article_20261102_2_policy_v2.html',
    category: '정책',
    title: '가계대출 3% 확대·10.27 대책 3주째… 부동산 정책 \'완화 vs 관리\' 최후의 줄다리기',
    summary: '정부가 가계대출 총량 목표를 두 배로 올린 가운데 10.27 안정화 대책 3주 후 시장은 오히려 호가가 반등했다. 완화와 규제 사이에서 표류하는 부동산 정책의 실효성을 냉정히 평가한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-02',
    title_en: 'Household Loan Cap Doubled, 3 Weeks After Oct. 27 Measures: Korea\'s Real Estate Policy Tug-of-War',
    summary_en: 'Despite the government doubling its household loan growth target and issuing market stabilization measures, prices in Seoul\'s core areas have rebounded. We assess the effectiveness of Korea\'s contradictory property policy.'
  },
  {
    id: 442,
    url: 'article_20261102_1_trade-report-deadline_v2.html',
    category: '시장동향',
    title: '매매 거래신고 시기 — 계약일 30일과 지연신고 과태료 구간',
    summary: '매매계약 체결일부터 30일 이내 하는 거래신고의 의무자, 해제 신고, 지연·미신고·거짓 신고 과태료 구조를 해설한다. 금액은 시행령 별표 3 확인이 필요하다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-02',
    title_en: 'Property Sale Reporting Deadline: 30 Days From Contract and Late-Filing Fine Tiers',
    summary_en: 'Who must report a property sale within 30 days of the contract, how cancellation reports work, and how fines for late, missing and false reports are structured.'
  },
  {
    id: 441,
    url: 'article_20261101_1_conversion-rate_v2.html',
    category: '칼럼',
    title: '전월세 전환율 뜻 — 법정 상한 산식과 보증금·월세 환산 예시',
    summary: '전세 보증금을 월세로 바꿀 때 쓰는 전월세 전환율의 뜻과 법정 상한(기준금리+2%와 연 10% 중 낮은 값), 보증금별 월세 환산 방법을 예시로 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-11-01',
    title_en: 'Jeonse-to-Monthly Rent Conversion Rate: Legal Cap Formula and Worked Examples',
    summary_en: 'What the jeonse-to-wolse conversion rate means, how the legal cap (base rate + 2%p, or 10%, whichever is lower) works, and how to convert deposits into monthly rent.'
  },
  {
    id: 440,
    url: 'article_20261031_1_reconstruction_v2.html',
    category: '재개발',
    title: '한강변 재건축 규제 대전환 임박: 15층 족쇄 풀리면 어떤 단지가 날아오를까?',
    summary: '서울시 한강변 아파트 15층 고도제한 완화 논의가 재점화됐다. 오세훈 시장의 재건축 규제 개혁이 정비사업 판도를 어떻게 바꿀지, 수혜 단지와 리스크를 냉정하게 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-31',
    title_en: 'Seoul Riverside Reconstruction Revolution: What Changes When the 15-Floor Height Limit Falls?',
    summary_en: 'Debate over relaxing the 15-floor height restriction on Han River-side apartments has reignited. We analyze which projects stand to benefit and what risks lie ahead.'
  },
  {
    id: 439,
    url: 'article_20261031_2_investment_v2.html',
    category: '투자',
    title: '서울 아파트 경매 낙찰가율 94%대 하락… 이게 진짜 매수 기회일까, 함정일까?',
    summary: '서울 아파트 경매 낙찰가율이 1년 7개월 만에 최저인 94.7%로 하락했다. 과열이 빠진 시장 속에서 진짜 투자 기회를 어떻게 포착할지 데이터로 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-31',
    title_en: 'Seoul Apartment Auction Rate Drops to 94%: Real Buying Opportunity or Trap?',
    summary_en: 'Seoul apartment auction bid ratios have fallen to a 19-month low of 94.7%. We break down the data to find genuine investment opportunities in a cooling market.'
  },
  {
    id: 438,
    url: 'article_20261031_1_thailand-condo-foreign_v2.html',
    category: '해외',
    title: '태국 콘도 외국인 쿼터 뜻 — 49% 산정과 송금 증빙 FET 발급 시점',
    summary: '외국인이 태국 콘도를 자기 명의로 등기할 때 적용되는 건물별 연면적 49% 쿼터의 산정 방식, 외화 송금 증빙(FET) 발급 요건, 토지청 이전 수수료 2%와 매도인 세금 구조를 2026년 10월 기준으로 해설했다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-31',
    title_en: 'Thailand Condo Foreign Quota Explained - 49% Calculation and FET Remittance Proof',
    summary_en: 'How the 49% foreign ownership quota is calculated for Thai condominiums, when the FET remittance proof is issued, and what transfer fees and seller taxes apply, as of October 2026.'
  },
  {
    id: 437,
    url: 'article_20261030_1_policy_v2.html',
    category: '정책',
    title: '10·15 대책 1년, 집값은 더 올랐다: 이재명 정부 부동산 정책 성적표 — 48.9점',
    summary: '이재명 정부의 10·15 부동산 안정화 대책이 시행 1주년을 맞았다. 시장 참여자들의 종합 평점은 48.9점, 서울 아파트값은 오히려 6.8% 올랐다. 수요 억제 일변도 정책의 한계가 수면 위로 드러났다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-30',
    title_en: 'One Year After the Oct.15 Policy: Home Prices Rose Further',
    summary_en: 'South Korea\'s Oct. 15 real estate stabilization package received a market score of just 48.9 out of 100 after one year, while Seoul apartment prices rose 6.8%. Demand-side controls alone proved insufficient.'
  },
  {
    id: 436,
    url: 'article_20261030_2_subscription_v2.html',
    category: '분양',
    title: '\'청약 포기\'가 늘고 있다: 경쟁률 반토막, 분양시장의 대이변',
    summary: '2026년 전국 아파트 1순위 청약경쟁률이 5.6대 1로 1년 새 절반으로 떨어졌다. 분양가 급등과 공급 확대가 겹치며 수요자들이 선별적으로 청약 통장을 사용하는 새로운 시대가 열리고 있다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-30',
    title_en: 'Subscription Applications Halved: Korea\'s New Apartment Market Dilemma',
    summary_en: 'South Korea\'s nationwide apartment subscription competition rate dropped to 5.6:1 in 2026, half of last year\'s figure. Surging sales prices and increased supply are forcing buyers to become more selective.'
  },
  {
    id: 435,
    url: 'article_20261030_1_auction-loan-limit_v2.html',
    category: '투자',
    title: '경락잔금 LTV 뜻 — 낙찰가 대비 담보가치 적용과 잔금 납부 기한',
    summary: '경락잔금대출은 낙찰 뒤 잔금을 치르기 위한 담보대출이다. 규제지역 LTV 40%, 비규제 70%, 은행권 DSR 40% 가운데 가장 낮은 값이 한도가 되는 구조와 입찰 전 확인 사항을 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-30',
    title_en: 'Auction Balance Loan LTV Explained: Collateral Value and Payment Deadline',
    summary_en: 'An auction balance loan funds the remaining payment after winning a court auction. This explains how LTV 40 and 70 percent, the 40 percent bank DSR and price caps combine to set the limit, and what to confirm before bidding.'
  },
  {
    id: 434,
    url: 'article_20261029_1_column_v2.html',
    category: '칼럼',
    title: '거래 절벽·강남 하락·미분양 급증... 2026년 10월, 한국 부동산 \'3중 위기\'의 진단',
    summary: '서울 아파트 거래량 19.2% 급감, 강남·서초 동반 하락, 악성 미분양 15개월 연속 증가. 세 가지 악재가 동시에 가시화된 2026년 10월 부동산 시장의 구조적 전환점을 전문가 시각으로 진단한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-29',
    title_en: 'Korea Real Estate \'3-Way Crisis\' Diagnosis: October 2026 Market Analysis',
    summary_en: 'Seoul apartment transactions dropped 19.2%, Gangnam-Seocho prices fell simultaneously, and unsold inventory rose for 15 consecutive months. A deep expert analysis of the structural turning point in Korea\'s real estate market.'
  },
  {
    id: 433,
    url: 'article_20261029_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 거래량 19.2% 뚝, 강남·서초도 하락세...지금 사면 안 되는 이유 5가지',
    summary: '2026년 10월 서울 아파트 매매 거래량이 전월 대비 19.2% 급감했다. 강남·서초 동반 하락, 악성 미분양 15개월 연속 증가로 시장 전환점이 명확해졌다. 데이터로 읽는 수도권 시장 동향 심층 분석.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-29',
    title_en: 'Seoul Apartment Transactions Drop 19.2%, Gangnam-Seocho Also Declining: 5 Reasons Not to Buy Now',
    summary_en: 'Seoul apartment transaction volume fell 19.2% in October 2026. With Gangnam and Seocho both turning negative and unsold inventory rising for 15 months, data-driven analysis of the turning point in Seoul\'s real estate market.'
  },
  {
    id: 432,
    url: 'article_20261029_1_reconstruction-diagnosis_v2.html',
    category: '재개발',
    title: '재건축진단 뜻 — 30년 경과 단지 면제 조건과 진행 절차',
    summary: '2025년 6월 시행된 개정 도시정비법에서 안전진단이 재건축진단으로 바뀌었다. 통과 시한이 사업시행계획인가 전으로 이동했고, 준공 30년 경과 단지는 주민이 원하면 진단을 면제받을 수 있다. 평가항목 가중치 변화와 진행 절차를 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-29',
    title_en: 'Reconstruction Diagnosis Explained - Exemption for 30-Year-Old Complexes and the Process',
    summary_en: 'Since June 2025 the safety inspection for redevelopment has become a reconstruction diagnosis, due before project implementation approval. Complexes completed 30+ years ago can skip it if owners wish.'
  },
  {
    id: 431,
    url: 'article_20261028_1_investment-auction_v2.html',
    category: '투자',
    title: '서울 경매 시장에 찬바람…낙찰가율 94.7%, 지금이 진짜 매수 기회인가?',
    summary: '서울 아파트 경매 낙찰가율이 1년 7개월 만에 최저치인 94.7%로 떨어졌다. 역대 최다 경매 물건이 쏟아지는 이 시점, 투자자들은 냉각된 시장을 위기로 볼 것인가 기회로 볼 것인가.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-28',
    title_en: 'Seoul Auction Market Cools Down - Is a 94.7% Success Rate a Buying Opportunity?',
    summary_en: 'Seoul apartment auction success rates hit a 19-month low of 94.7%. With a record number of properties hitting the auction market, investors must decide: is this a crisis or an opportunity?'
  },
  {
    id: 430,
    url: 'article_20261028_2_overseas-us-restriction_v2.html',
    category: '해외',
    title: '미국 36개 주가 외국인 땅 막는다…한국인 투자자, 이제 어디로 가야 하나?',
    summary: '미국 내 외국인 부동산 소유 제한법이 36개 주로 확산되고 2026년 외국인 매수는 19% 급감했다. 이 거대한 패러다임 전환 앞에 한국인 투자자들이 취할 수 있는 새로운 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-28',
    title_en: '36 US States Now Restrict Foreign Property Ownership - Where Should Korean Investors Go?',
    summary_en: 'Foreign property ownership restrictions have spread to 36 US states, with foreign purchases falling 19% in 2026. This analysis examines the strategic options for Korean investors facing this paradigm shift.'
  },
  {
    id: 429,
    url: 'article_20261028_1_presale-transfer-tax_v2.html',
    category: '분양',
    title: '분양권 양도소득세 세율 — 보유기간별 70%·60% 차이와 지방소득세 포함 실효세율',
    summary: '분양권 양도세율은 보유 1년 미만 70%, 1년 이상 60%로 갈리고 2년이 넘어도 누진세율로 내려가지 않는다. 지방소득세 10%를 더한 실효세율, 양도차익 산정, 주택 수 영향, 양도월 말일부터 2개월 이내 신고 시기를 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-28',
    title_en: 'Presale Right Capital Gains Tax Rates: 70% vs 60% by Holding Period and Effective Rate with Local Tax',
    summary_en: 'Capital gains on a presale right are taxed at 70% if held under one year and 60% afterward, with no step-down to progressive rates. This guide covers the 10% local income tax, gain calculation, house-count effects and the two-month filing deadline.'
  },
  {
    id: 428,
    url: 'article_20261027_1_subscription_v2.html',
    category: '분양',
    title: '청약 경쟁률 39개월 최저치 추락…분양가 폭등이 부른 \'수요 절벽\'의 실체',
    summary: '전국 1순위 청약 경쟁률이 39개월 만에 최저치인 5.6대 1을 기록했다. 분양가 고공행진, 고금리, 공급 물량 증가가 맞물리며 지방은 첫 미달 사태가 발생했고, 수도권-지방 청약 양극화가 심화되고 있다. 실수요자는 입지 우선 원칙과 분양가 시세 비교를 통한 전략적 청약이 필요하다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-27',
    title_en: 'Subscription Rate Hits 39-Month Low: The Reality of \'Demand Cliff\' Caused by Soaring Pre-sale Prices',
    summary_en: 'South Korea\'s first-priority apartment subscription competition rate hit a 39-month low of 5.6:1. Rising pre-sale prices, high interest rates, and increased supply have led to first-ever misses in Busan, deepening the urban-rural divide. Strategic approaches prioritizing location and fair pricing are essential.'
  },
  {
    id: 427,
    url: 'article_20261027_2_redevelopment_v2.html',
    category: '재개발',
    title: '서울 재건축 5만 가구 이주 주의보…\'정비사업 30일 룰\'이 바꾸는 전월세 시장의 판도',
    summary: '사업시행인가를 넘은 서울 재건축 5만 가구의 이주가 본격화될 전망이다. 서울시는 10월 26일 정비사업 시행자 지정 30일 룰을 시행하며 재개발·재건축 속도를 높이고 있다. 이주 수요로 인한 전월세 상승과 창신 9·10구역 논란 등 현안을 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-27',
    title_en: 'Warning: 50,000 Seoul Reconstruction Households Set to Relocate — How the \'30-Day Rule\' Will Reshape the Rental Market',
    summary_en: 'Seoul\'s reconstruction projects are accelerating under the new 30-day operator designation rule (effective Oct 26, 2026). With 50,000 households facing relocation, rental market pressure is mounting. We analyze the Changsin 9/10 zone petition controversy and what it means for tenants.'
  },
  {
    id: 426,
    url: 'article_20261027_1_acq-tax-surcharge_v2.html',
    category: '정책',
    title: '취득세 12% 언제부터 — 주택 수 산정에 분양권·입주권·오피스텔 들어가는 시점',
    summary: '조정대상지역 2주택 8%, 3주택 이상 12%로 갈리는 취득세 중과 구조를 해설한다. 세대 단위 주택 수 판정, 분양권·입주권·주거용 오피스텔이 포함되는 취득 시기, 일시적 2주택 3년 예외와 법인·증여 중과를 설명한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-27',
    title_en: 'Acquisition Tax 8% and 12% — When Presale Rights and Officetels Count as Homes',
    summary_en: 'How Korea\'s multi-home acquisition tax surcharge works: 8% for a second home and 12% for a third in adjustment zones, household-based home counts, which assets are included, and the three-year temporary two-home exception.'
  },
  {
    id: 425,
    url: 'article_20261026_1_pir-meaning_v2.html',
    category: '시장동향',
    title: 'PIR 뜻 — 소득 대비 주택가격 계산과 KB·국토부 수치 비교',
    summary: 'PIR은 주택가격을 가구 연소득으로 나눈 값이다. KB부동산의 분위별 25개 조합과 국토교통부 주거실태조사 수치가 다른 이유, 주택구입부담지수와의 구분, 해석할 때의 한계를 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-26',
    title_en: 'What Is PIR — Price-to-Income Calculation and KB vs MOLIT Figures',
    summary_en: 'PIR divides home price by annual household income. This guide explains why KB Real Estate\'s 25 quintile combinations and the MOLIT housing survey give different figures, how PIR differs from the K-HAI affordability index, and its limits.'
  },
  {
    id: 424,
    url: 'article_20261025_1_tenancy-registration-order_v2.html',
    category: '칼럼',
    title: '임차권등기명령 신청 절차 — 이사 전 대항력 유지 조건과 비용 종류',
    summary: '보증금을 돌려받지 못한 채 이사해야 할 때 쓰는 임차권등기명령의 신청 요건, 관할 법원, 필요 서류, 비용 구성과 등기 후 대항력·우선변제권 유지 효과 및 한계를 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-25',
    title_en: 'Tenancy Registration Order Procedure - Keeping Tenant Rights Before Moving Out',
    summary_en: 'Explains who can apply for a tenancy registration order, the court, documents, cost items, and how it preserves opposing force and priority repayment rights after moving out, including its limits.'
  },
  {
    id: 423,
    url: 'article_20261024_1_reconstruction_v2.html',
    category: '재개발',
    title: '재건축 이주 5만 가구 쓰나미 온다… 전월세 시장 \'초긴장\' 발령',
    summary: '사업시행인가를 넘어선 재건축·재개발 5만 가구가 이주 단계에 진입하면서 서울 전월세 시장에 역대급 수급 충격이 예고됐다. 신통기획 가속과 추가분담금 불안이 겹친 복합 리스크를 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-24',
    title_en: '5 Billion Housing Reconstruction Tsunami Incoming - Seoul Rental Market on High Alert',
    summary_en: '50,000 units passing project implementation approval are entering the relocation phase, threatening a massive supply shock in Seoul\'s rental market. Analysis of complex risks including accelerated urban renewal and surcharges.'
  },
  {
    id: 422,
    url: 'article_20261024_2_investment_v2.html',
    category: '투자',
    title: '서울 경매 낙찰가율 94.7% 최저… \'불장 끝났나\' vs \'저가 매수 기회 왔다\'',
    summary: '9월 서울 아파트 경매 낙찰가율이 1년 7개월 만에 최저치를 기록하며 경매 시장 냉각 신호가 감지되고 있다. 강남 고가와 외곽 중저가의 극명한 온도차 속에서 투자 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-24',
    title_en: 'Seoul Auction Award Rate Hits 94.7% Low - End of Bull Market or Buying Opportunity?',
    summary_en: 'Seoul apartment auction award rates hit a 19-month low in September, signaling market cooling. Analysis of the stark gap between upscale Gangnam units and mid-range outer districts offers strategic investment insights.'
  },
  {
    id: 421,
    url: 'article_20261024_1_us-property-tax_v2.html',
    category: '해외',
    title: '캘리포니아 텍사스 재산세 납부 언제 — 11월·1월 납기와 연체 가산금',
    summary: '미국 재산세는 카운티가 부과해 같은 가격의 집도 주별 실효세율이 크게 다르다. 전국 평균 약 0.9%, 캘리포니아 Proposition 13의 연 2% 상한, 텍사스·플로리다 납기와 연체 가산금, 외국인 소유자 유의점을 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-24',
    title_en: 'California and Texas Property Tax Due Dates: November and January Deadlines and Late Penalties',
    summary_en: 'US property tax is levied by counties, so effective rates vary widely by state. Covers the roughly 0.9% national average, California Prop 13, Texas and Florida due dates, late penalties and points for foreign owners.'
  },
  {
    id: 420,
    url: 'article_20261023_1_policy_v2.html',
    category: '정책',
    title: '집값 잡겠다던 10·15 대책 1년, 규제는 강화됐는데 집값은 왜 안 잡히나?',
    summary: '10·15 부동산 대책 시행 1년, 강력한 대출·토허구 규제에도 서울 집값 상승 압력이 지속되는 구조적 원인 4가지와 실수요자를 위한 체크포인트를 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-23',
    title_en: 'One Year After the Oct.15 Real Estate Measures: Why Haven\'t Home Prices Come Down Despite Tighter Regulations?',
    summary_en: 'One year after Korea\'s sweeping Oct. 15 housing regulation package, Seoul apartment prices remain stubbornly high. We analyze four structural reasons why demand-side restrictions alone cannot solve the supply crisis.'
  },
  {
    id: 419,
    url: 'article_20261023_2_subscription_v2.html',
    category: '분양',
    title: '청약 경쟁률 39개월 만에 최저… 서울 빼고 지방 미분양 폭탄 터지나?',
    summary: '전국 1순위 청약 경쟁률이 6개월 연속 하락해 39개월 최저치를 기록했다. 서울 과열과 지방 미달의 극심한 양극화, 지방 미분양 리스크와 실전 청약 전략을 총정리한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-23',
    title_en: 'Subscription Competition Hits 39-Month Low: Is a Regional Unsold Housing Bomb About to Explode Outside Seoul?',
    summary_en: 'National apartment subscription competition rates have fallen for six consecutive months to a 39-month low, masking extreme divergence: Seoul surges while provincial cities pile up unsold units. We break down the risks and strategy.'
  },
  {
    id: 418,
    url: 'article_20261023_1_auction-eviction-order_v2.html',
    category: '투자',
    title: '인도명령 신청 언제까지 — 낙찰 대금 납부 후 6개월과 집행 절차',
    summary: '경매 낙찰자가 점유자를 내보내는 인도명령은 대금 납부 후 6개월 안에 신청해야 한다. 민사집행법 제136조 기준으로 대상 점유자, 대항력 있는 임차인 제외, 즉시항고, 명도소송과의 차이를 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-23',
    title_en: 'Auction Eviction Order Deadline: 6 Months After Payment and Enforcement Steps',
    summary_en: 'A winning auction bidder must apply for a delivery order within six months of paying the price. This explains Civil Execution Act Article 136, who can be evicted, appeals, and how it differs from an eviction lawsuit.'
  },
  {
    id: 417,
    url: 'article_20261021_1_investment_v2.html',
    category: '투자',
    title: '서울 아파트 경매 낙찰가율 94.7% 1년 7개월 만에 최저…지금이 저점 매수 황금 기회인가?',
    summary: '서울 아파트 경매 낙찰가율이 94.7%로 1년 7개월 만에 최저를 기록했다. 고가 아파트 약세와 중저가 실수요 쏠림이 동시에 나타나는 이중 구조 속에서 투자자가 주목해야 할 경매 시장 신호를 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-21',
    title_en: 'Seoul Apartment Auction Rate Hits 19-Month Low at 94.7%... Is Now the Golden Opportunity for Bottom Fishing?',
    summary_en: 'Seoul apartment auction rates dropped to 94.7%, the lowest in 19 months. While high-priced apartments weaken, mid-to-low price segments remain competitive. We analyze what this dual market structure means for investors.'
  },
  {
    id: 416,
    url: 'article_20261021_2_overseas_v2.html',
    category: '해외',
    title: '미국 모기지 금리 7.5% 돌파·주택 매매 계약 25년 만에 최저…한국인 해외 부동산 투자자, 지금 어떻게 해야 하나?',
    summary: '미국 30년 모기지 금리가 7.49%까지 치솟으며 주택 시장이 14년 만에 최악의 국면에 접어들었다. 미국을 포함해 일본, 동남아 주요 부동산 시장을 점검하고 한국인 투자자들의 대응 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-21',
    title_en: 'US Mortgage Rate Surpasses 7.5% & Home Sales Hit 25-Year Low... What Should Korean Overseas Property Investors Do Now?',
    summary_en: 'US 30-year mortgage rates surged to 7.49%, pushing the housing market to its worst in 14 years. We examine the US, Japan, and Southeast Asian property markets and provide strategies for Korean investors.'
  },
  {
    id: 415,
    url: 'article_20261020_1_subscription_v2.html',
    category: '분양',
    title: '10월 4.6만 가구 분양 폭발, 왜 청약 미달이 속출하나?',
    summary: '2026년 10월 전국에서 약 4.6만 가구가 쏟아지는 분양 대전이 펼쳐졌다. 집값은 오르는데 청약은 미달되는 엇박자 현상의 구조적 원인을 파헤치고, 실수요자를 위한 옥석 가리기 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-20',
    title_en: 'October Surge: 46,000 Units Listed, Yet Subscription Misses Pile Up?',
    summary_en: 'Korea\'s October housing market floods with 46,000 new units, yet many projects go under-subscribed. We dissect the structural reasons behind this paradox and guide real buyers to the right choices.'
  },
  {
    id: 414,
    url: 'article_20261020_2_reconstruction_v2.html',
    category: '재개발',
    title: '공사비 폭등에 단지 쪼개기까지 — 재건축 속도전의 민낯',
    summary: '재건축·재개발 현장에서 공사비 급등과 조합 갈등이 심화되며 단지 쪼개기라는 극단적 해법이 등장했다. 이주비 한도 확대와 인허가 지원 강화 정책의 실효성과 한계를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-20',
    title_en: 'Rising Construction Costs Trigger Block Splitting Tactics in Korea\'s Redevelopment Race',
    summary_en: 'As construction costs soar and association conflicts deepen, Korean redevelopment projects are resorting to zone-splitting strategies. We assess the government\'s policy responses and their real-world limits.'
  },
  {
    id: 413,
    url: 'article_20261020_1_gift_tax_deduction_v2.html',
    category: '정책',
    title: '증여재산공제 10년 합산 뜻 — 관계별 금액과 혼인·출산 1억 추가공제 시기',
    summary: '증여재산공제는 배우자 6억 원, 성년 자녀 5천만 원, 미성년 자녀 2천만 원으로 관계에 따라 다르고 10년 단위로 합산된다. 혼인·출산 추가공제 1억 원의 시기 요건, 세율 10~50%, 신고 기한 3개월을 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-20',
    title_en: 'Gift Tax Deduction in Korea: 10-Year Aggregation, Amounts by Relationship, and the 100 Million Won Marriage and Birth Allowance',
    summary_en: 'Explains Korean gift tax deductions (spouse 600 million won, adult child 50 million won, minor 20 million won), the 10-year aggregation rule, the marriage and birth allowance, tax rates and the three-month filing deadline.'
  },
  {
    id: 412,
    url: 'article_20261019_1_unsold_v2.html',
    category: '시장동향',
    title: '준공 후 미분양 뜻 — 일반 미분양과의 차이와 통계 공표 시점',
    summary: '미분양은 분양했지만 계약되지 않은 주택이다. 공사 중 물량인 일반 미분양과 공사 완료 후 재고인 준공 후 미분양의 차이, 국토교통부 통계의 월간 공표 구조와 읽는 요령을 해설한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-19',
    title_en: 'Unsold Homes After Completion: Meaning, Difference From General Unsold Units, and Statistics Release Timing',
    summary_en: 'Explains unsold housing in Korea, the difference between general unsold units and unsold units after completion, and how the Ministry of Land monthly statistics are compiled and published.'
  },
  {
    id: 411,
    url: 'article_20261018_1_overseas_v2.html',
    category: '해외',
    title: '규제 피해 해외로 탈출하는 한국 자금, 올해만 3,200억 송금… 미국·일본·동남아 어디가 답인가?',
    summary: '2026년 상반기 해외 부동산 송금액이 3,200억을 돌파했다. 미국 선벨트, 일본 도심, 동남아 콘도 — 어디가 진짜 기회의 땅인지 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-18',
    title_en: 'Korean Capital Fleeing Regulations: 320 Billion Won Sent Overseas for Real Estate — US, Japan, or Southeast Asia?',
    summary_en: 'Overseas real estate remittances from Korea surpassed 320 billion won in H1 2026. We analyze the US Sunbelt, Japanese city centers, and Southeast Asian condos.'
  },
  {
    id: 410,
    url: 'article_20261018_2_column_v2.html',
    category: '칼럼',
    title: '집값은 오르는데 왜 불안한가 — 2026년 하반기 한국 부동산의 구조적 딜레마',
    summary: '서울 집값이 소폭 회복세를 보이지만 시장 참여자들의 불안감은 더 커지고 있다. 금리·공급·정책 세 변수로 2026년 하반기 부동산 구조적 딜레마를 해부한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-18',
    title_en: 'Prices Rising, But Why the Anxiety? The Structural Dilemma of Korea\'s Real Estate in H2 2026',
    summary_en: 'Seoul apartment prices are recovering slightly, yet market anxiety is growing. We dissect the structural dilemma through three lenses: interest rates, supply, and policy.'
  },
  {
    id: 409,
    url: 'article_20261017_1_reconstruction_v2.html',
    category: '재개발',
    title: '서울 8.5만 가구 재건축 착공 초읽기…내 아파트 단지는 명단에 있나?',
    summary: '서울시가 재개발·재건축 8만 5천 호 신속 착공 계획을 발표했다. 85개 구역이 2026~2028년 착공 예정으로, 재건축 투자의 기회와 리스크를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-17',
    title_en: 'Seoul\'s 85,000-Unit Reconstruction Countdown — Is Your Apartment Complex on the List?',
    summary_en: 'Seoul announced a rapid construction plan for 85,000 redevelopment units. 85 zones are scheduled for 2026-2028 construction. In-depth analysis of reconstruction investment opportunities and risks.'
  },
  {
    id: 408,
    url: 'article_20261017_2_investment_v2.html',
    category: '투자',
    title: '서울은 꺾이고 경기는 뜨겁다: 낙찰가율 115% 경매 시장이 보내는 투자 신호',
    summary: '9월 서울 아파트 경매 낙찰가율이 1년 7개월 만에 최저치를 기록한 반면 경기 남부는 115%를 넘어섰다. 수도권 경매 시장의 역전이 주는 투자 교훈과 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-17',
    title_en: 'Seoul Cools, Gyeonggi Heats Up: Investment Signals from the 115% Auction Market',
    summary_en: 'Seoul\'s apartment auction bid rate hit a 17-month low in September, while Gyeonggi South surpassed 115%. Analysis of the metropolitan area auction market reversal and investment strategy.'
  },
  {
    id: 407,
    url: 'article_20261017_1_japan_acquisition_tax_v2.html',
    category: '해외',
    title: '오사카 맨션 취득세 종류 — 등록면허세·인지세·고정자산세 세율과 납부 시기',
    summary: '일본에서 부동산을 살 때 내는 부동산취득세 3%, 등록면허세 1.5~2.0%, 인지세와 매년 내는 고정자산세 1.4%를 취득·보유 단계별로 계산한다. 감면 특례의 기한(2027년 3월 말)과 임대·양도 원천징수까지 짚는다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-17',
    title_en: 'Japan Property Acquisition Tax for Korean Buyers: Registration, Stamp and Fixed Asset Tax Rates',
    summary_en: 'A step-by-step look at the taxes on buying Japanese property: 3% acquisition tax, 1.5-2.0% registration license tax, stamp duty and the 1.4% annual fixed asset tax, with special-rate deadlines.'
  },
  {
    id: 406,
    url: 'article_20261016_1_policy_v2.html',
    category: '정책',
    title: '10·15 대책 1년, 서울 아파트값 6.8% 올랐다 — 규제의 역설, 누가 책임지나?',
    summary: '이재명 정부의 10·15 부동산 대책 1년, 서울 아파트값은 오히려 6.8% 상승했다. 대출 규제 강화의 역설과 공급 엇박자 정책의 구조적 한계를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-16',
    title_en: '1 Year Since the 10·15 Housing Policy: Seoul Apartment Prices Up 6.8%',
    summary_en: 'One year after the 10·15 real estate policy, Seoul apartment prices rose 6.8%. We analyze the structural contradictions of tightened lending rules versus stalled supply.'
  },
  {
    id: 405,
    url: 'article_20261016_2_subscription_v2.html',
    category: '분양',
    title: '10월 청약 대전 개막! 인천·충청 6734가구 쏟아진다 — 지금 신청 안 하면 후회한다',
    summary: '2026년 10월 전국 13곳 6,734가구 청약이 시작됐다. 인천·충청 대단지를 중심으로 한 경쟁률 전망, 특별공급 전략을 완전 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-16',
    title_en: 'October Subscription Season: 6,734 Units in Incheon & Chungcheong — Complete Strategy Guide',
    summary_en: 'Subscriptions open for 6,734 units across 13 sites in October 2026, with large complexes in Incheon and Chungcheong. We analyze competition rates and winning strategies.'
  },
  {
    id: 404,
    url: 'article_20261016_1_reit-dividend-tax_v2.html',
    category: '투자',
    title: '공모리츠 분리과세 신청 — 증권사 약정 절차와 배당소득세 9.9% 적용',
    summary: '리츠 배당소득은 기본 15.4%가 원천징수되지만 공모리츠는 투자액 5천만 원 한도, 3년 보유 조건으로 9.9% 분리과세를 받을 수 있다. 증권사 약정 절차와 금융소득종합과세 판정, 중도 매도 시 불이익을 사례 계산과 함께 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-16',
    title_en: 'Public REIT Dividend Tax Election: Brokerage Enrollment and the 9.9% Separate Tax Rate',
    summary_en: 'REIT dividends are withheld at 15.4% by default, but public REITs can qualify for a 9.9% separate tax up to KRW 50 million invested with a three-year holding period. We explain enrollment, the KRW 20 million financial income test and early-sale penalties.'
  },
  {
    id: 403,
    url: 'article_20261015_1_column_anniversary_v2.html',
    category: '칼럼',
    title: '10·15 대책 1년, 규제의 역설: 집값은 오르고 시장은 얼어붙었다 🏚️',
    summary: '정부가 투기 수요를 잡겠다며 10·15 대책을 발표한 지 1년, 서울 집값은 오히려 11% 상승하고 거래량은 40% 급감했다. 규제의 역설이 낳은 이중 시장의 실체와 향후 정책 전환 방향을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-15',
    title_en: 'One Year of the October 15 Real Estate Policy: Prices Rise as Market Freezes',
    summary_en: 'One year after South Korea\'s October 15 real estate regulations, Seoul apartment prices rose 11% while transaction volume plummeted 40%. We analyze the paradox of regulation and what policy changes are needed.'
  },
  {
    id: 402,
    url: 'article_20261015_2_market_88weeks_v2.html',
    category: '시장동향',
    title: '서울 아파트값 88주 연속 상승의 역설: 거래는 얼고 집값만 타오른다 🔥',
    summary: '서울 아파트값이 88주 연속 오르는 동안 거래량은 40% 급감했다. 의왕·군포·용산까지 들썩이는 외곽 상승세의 실체와 \'거래 없는 상승\'이 안고 있는 위험성을 상세히 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-15',
    title_en: '88 Consecutive Weeks of Seoul Apartment Price Increases: Transactions Frozen, Prices Burning',
    summary_en: 'Seoul apartment prices rose for 88 consecutive weeks while transaction volume dropped 40%. We examine the reality behind the price surge in outer districts and the risks of this low-transaction, high-price market.'
  },
  {
    id: 401,
    url: 'article_20261015_1_union-consent-rate_v2.html',
    category: '재개발',
    title: '조합설립 동의율 산정 — 동별 과반·전체 70%·토지면적 계산과 동의서 효력',
    summary: '재건축은 동별 과반수와 전체 70%, 재개발은 토지등소유자 4분의 3과 토지면적 2분의 1로 동의율을 센다. 2025년 5월 개정 내용과 산정 시점, 동의서 하자를 도시정비법 제35조 기준으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-15',
    title_en: 'Association Consent Rate Calculation: Per-Building Majority, 70% Overall and Land Area Rules',
    summary_en: 'Reconstruction needs a majority in each building plus 70% overall, while redevelopment needs three quarters of owners and half of the land area. We explain the 2025 amendment, timing and consent form defects.'
  },
  {
    id: 400,
    url: 'article_20261014_1_investment_auction_v2.html',
    category: '투자',
    title: '경매시장의 경고등: 서울 낙찰가율 1년 7개월 만에 최저…지금 어디에 투자해야 하나?',
    summary: '서울 아파트 경매 낙찰가율이 94.7%로 1년 7개월 만에 최저치를 기록했다. 경기 남부는 115%를 넘으며 뜨거운 수요를 이어가는 양극화 시장에서 투자 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-14',
    title_en: 'Auction Market Warning Lights: Seoul Acceptance Rate Hits 19-Month Low—Where to Invest Now?',
    summary_en: 'Seoul apartment auction rate dropped to 94.7%, a 19-month low, while Gyeonggi South exceeds 115%. We analyze investment strategies in this polarized market.'
  },
  {
    id: 399,
    url: 'article_20261014_2_overseas_global_v2.html',
    category: '해외',
    title: '외국인은 미국 부동산을 떠나고, 외국 자본은 한국으로 온다—2026 해외투자 완전 리포트',
    summary: '2026년 외국인의 미국 부동산 매수가 19% 급감했다. 역설적으로 외국 자본이 한국으로 유입 중이다. 일본·동남아·미국 시장 변화와 한국인 투자 전략을 점검한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-14',
    title_en: 'Foreigners Leave US Real Estate While Foreign Capital Flows into Korea—2026 Overseas Investment Report',
    summary_en: 'Foreign purchases of US real estate plunged 19% in 2026 while foreign capital flows into Korea. We examine global markets and strategies for Korean investors.'
  },
  {
    id: 398,
    url: 'article_20261014_1_resale_restriction_v2.html',
    category: '분양',
    title: '분양권 전매제한 기간 언제까지 — 지역별 3년·1년·6개월과 기산일',
    summary: '분양권 전매제한은 공공택지·규제지역 최대 3년, 과밀억제권역 1년, 그 밖의 수도권 6개월로 갈린다. 기산일은 당첨자 발표일이며, 예외 사유와 위반 시 제재, 실거주 의무와의 차이를 주택법 시행령 기준으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-14',
    title_en: 'How Long Is the Presale Rights Resale Restriction? Regional Periods and Start Date',
    summary_en: 'The resale restriction on presale rights runs up to 3 years in public-land and regulated areas of the capital region, 1 year in overcrowding-control zones and 6 months elsewhere. The clock starts at the winner announcement date; exceptions and penalties are explained.'
  },
  {
    id: 397,
    url: 'article_20261013_1_subscription_v2.html',
    category: '분양',
    title: '분양가 오르기 전 마지막 찬스?…상한제 단지에 청약자 2만 명 몰린 까닭',
    summary: '분양가 상한제 폐지 논의가 가시화되며 막차 청약 심리가 폭발하고 있다. 상한제 단지의 구조와 리스크, 2026년 10월 청약 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-13',
    title_en: 'Last Chance Before Price Hike? Why 20,000 Buyers Rushed to Price-Capped Apartments',
    summary_en: 'As discussion of abolishing the housing price cap grows, buyers are rushing to price-capped apartments. This article analyzes the structure, risks, and subscription strategy for October 2026.'
  },
  {
    id: 396,
    url: 'article_20261013_2_reconstruction_v2.html',
    category: '재개발',
    title: '서울 재건축 선도지구, 지금 살아야 할까? 사업성·리스크 완벽 분석',
    summary: '서울 재건축 선도지구 추진이 가속화되지만 조합 갈등·사업비 급등·이주비 리스크가 도사린다. 선도지구 투자의 명과 암을 철저히 해부한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-13',
    title_en: 'Should You Buy Into Seoul\'s Pilot Reconstruction Zones Now? A Full Risk Analysis',
    summary_en: 'Seoul\'s reconstruction pilot zones are moving faster, but hidden risks of conflicts, surging costs, and relocation financing loom large. A complete investment analysis.'
  },
  {
    id: 395,
    url: 'article_20261013_1_one_home_capital_gains_v2.html',
    category: '정책',
    title: '고가주택 장기보유특별공제율 얼마 — 보유·거주 최대 80%와 12억 초과분 과세',
    summary: '1세대 1주택 비과세의 기본 요건과 양도가액 12억 원 초과분 과세 비율, 보유 40%·거주 40% 합산 최대 80%의 장기보유특별공제 구조를 숫자 예시로 풀어 설명합니다. 취득일·양도일 판정과 조정대상지역 거주 요건 체크 포인트도 담았습니다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-13',
    title_en: 'High-Value Home Long-Term Holding Deduction: Up to 80% and Tax on the Portion Above KRW 1.2 Billion',
    summary_en: 'Explains one-household one-home capital gains tax exemption requirements, how the portion above KRW 1.2 billion is taxed, and how holding and residence periods combine for up to an 80% deduction, with a worked example.'
  },
  {
    id: 394,
    url: 'article_20261012_1_market_v2.html',
    category: '시장동향',
    title: '거래 실종·가격 혼조…서울 아파트 시장, 10월의 갈림길에 서다',
    summary: '입주물량 급감과 금리 부담이 교차하는 가운데, 서울 아파트 시장은 거래 위축과 가격 혼조 현상이 동시에 나타나고 있습니다. 강남권 선호도는 여전하나 중저가 지역을 중심으로 관망세가 짙어지며, 10월은 하반기 방향성을 결정짓는 중요한 분기점이 될 전망입니다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-12',
    title_en: 'Seoul Apartment Market at a Crossroads in October: Vanishing Transactions, Mixed Prices',
    summary_en: 'With supply shortages and interest rate pressures intersecting, Seoul\'s apartment market shows simultaneous transaction contraction and mixed price movements. While Gangnam demand remains firm, cautious sentiment deepens in mid-to-low price zones, making October a critical inflection point for H2.'
  },
  {
    id: 393,
    url: 'article_20261012_2_policy_v2.html',
    category: '정책',
    title: '한국 부동산 정책의 역설: 규제로 막고 공급으로 풀어야 할 \'죄수의 딜레마\'',
    summary: '2026년 하반기, 한국 정부의 부동산 정책은 공급 확대와 금융 규제 사이의 모순적 균형을 요구받고 있습니다. LTV·DSR 규제는 실수요자 진입 장벽을 높이고, 전문가들은 세제 완화와 도심 공급 가속화를 출구전략으로 제시하고 있습니다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-12',
    title_en: 'The Paradox of Korea\'s Real Estate Policy: A \'Prisoner\'s Dilemma\' Between Regulation and Supply',
    summary_en: 'In H2 2026, Korea\'s real estate policy faces a paradoxical balance between supply expansion and financial regulation. LTV/DSR rules suppress demand while raising barriers for genuine buyers, as experts propose tax relief and accelerated urban supply as exit strategies.'
  },
  {
    id: 392,
    url: 'article_20261012_1_lease-report_v2.html',
    category: '시장동향',
    title: '임대차 계약 신고 대상 — 보증금 6천만 원·월세 30만 원 초과 조건과 과태료 얼마',
    summary: '보증금 6천만 원 또는 월세 30만 원을 넘는 주택 임대차는 계약서 작성일부터 30일 안에 신고해야 한다. 신고 대상 조건, 미신고 과태료 구간, 확정일자 자동 부여와 변경·해제 신고를 풀어 쓴다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-12',
    title_en: 'Korea Lease Contract Reporting: Which Rentals Must Be Reported and What the Fine Is',
    summary_en: 'Residential leases with a deposit above 60 million won or monthly rent above 300,000 won must be reported within 30 days of signing. This explains the scope, the fine range and the automatic fixed-date confirmation.'
  },
  {
    id: 391,
    url: 'article_20261011_1_implied-renewal_v2.html',
    category: '칼럼',
    title: '묵시적 갱신 뜻 — 자동 연장 조건과 임차인 해지 통보 3개월 효력',
    summary: '만료 6~2개월 전 통지가 없으면 임대차는 같은 조건으로 2년 연장된다. 묵시적 갱신의 성립 조건, 증액 한도, 임차인 해지 3개월 효력을 주택임대차보호법 조문으로 풀어 쓴다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-11',
    title_en: 'Implied Renewal of Korean Leases: Conditions and the 3-Month Tenant Termination Rule',
    summary_en: 'If no notice is given 6 to 2 months before expiry, a Korean residential lease renews on the same terms for two years. This explains the conditions, the 5% rent cap and when a tenant termination notice takes effect.'
  },
  {
    id: 390,
    url: 'article_20261010_1_redevelopment_v2.html',
    category: '재개발',
    title: '1기 신도시 재건축, 지금 사야 하나? 분당·일산 선도지구 최신 현황과 투자 포인트 완전 분석 #재건축투자 #선도지구',
    summary: '분당·일산 선도지구가 시공사 선정 단계에 진입했다. 분담금 현실과 사업 속도를 냉정하게 분석해 지금 진입 여부를 점검한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-10',
    title_en: 'Should You Buy Now? Complete Analysis of 1st New Town Reconstruction Progress and Investment Points',
    summary_en: 'Bundang and Ilsan lead districts are entering contractor selection. We analyze realistic assessment costs and project schedules for informed investment decisions.'
  },
  {
    id: 389,
    url: 'article_20261010_2_investment_v2.html',
    category: '투자',
    title: '지금 부동산 고수들이 주목하는 3가지 시장 신호 — 2026년 4분기 투자 전략 완전 해설 #부동산투자 #옥석가리기',
    summary: '경매 낙찰가율 89.4%, 전세가율 62% 회복, 거래량 18% 반등 — 시장이 보내는 3가지 신호와 4분기 실전 투자 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-10',
    title_en: '3 Market Signals Real Estate Experts Are Watching Now — Q4 2026 Investment Strategy Complete Guide',
    summary_en: 'Auction rates at 89.4%, jeonse ratio recovering to 62%, transactions up 18%. We decode 3 key signals and present Q4 real estate investment strategies.'
  },
  {
    id: 388,
    url: 'article_20261010_1_overseas-rental-income_v2.html',
    category: '해외',
    title: '국외 월세 종합소득세 신고 시기 — 외국납부세액공제 한도와 이월 순서',
    summary: '해외에서 받는 월세도 한국 거주자는 다음 해 5월 종합소득세로 신고한다. 현지 납부세액을 세액공제 또는 필요경비로 처리하는 방식, 공제한도와 10년 이월, 명세서 제출 점검 순서를 설명한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-10',
    title_en: 'Reporting Overseas Rental Income in Korea: Foreign Tax Credit Limits and Carryover',
    summary_en: 'Korean residents report overseas rent in the May income tax return. This explains the foreign tax credit versus expense option, the credit limit, 10-year carryover, and the statement filing check.'
  },
  {
    id: 387,
    url: 'article_20261009_1_policy_v2.html',
    category: '정책',
    title: 'DSR 3단계 강화·가계부채 총량제 충돌 — 대출 규제 전쟁, 실수요자가 최대 피해자다',
    summary: '2026년 하반기 DSR 3단계 강화와 가계부채 총량제가 동시에 작동하면서 실수요자 대출 창구가 사실상 봉쇄됐다. 정책 의도와 시장 현실의 간극을 전문가 시각으로 냉정하게 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-09',
    title_en: 'DSR Phase 3 and Household Debt Cap Clash: Real Buyers Are the Biggest Victims',
    summary_en: 'With DSR Phase 3 tightening and bank household-debt quotas both active in H2 2026, mortgage access for genuine buyers has been virtually shut. This analysis examines the gap between policy intent and market reality.'
  },
  {
    id: 386,
    url: 'article_20261009_2_subscription_v2.html',
    category: '분양',
    title: '10월 전국 3만 가구 쏟아진다 — 청약 양극화 시대, 살아남는 단지 vs 미달 단지 구분법',
    summary: '2026년 10월 전국 3만 가구 이상이 분양에 나선다. 청약 양극화가 극심한 지금, 어떤 단지를 노려야 하고 어떤 단지는 피해야 하는지 전략적으로 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-09',
    title_en: '30,000 Units Launch Nationwide in October: How to Pick Winners in a Polarized Market',
    summary_en: 'Over 30,000 apartment units hit the market across South Korea in October 2026. With subscription polarization at its peak, this guide shows which projects to target and which to avoid.'
  },
  {
    id: 385,
    url: 'article_20261009_1_auction-deposit_v2.html',
    category: '투자',
    title: '입찰보증금 얼마 — 최저매각가격 10% 규정과 재매각 시 보증 비율',
    summary: '법원 입찰보증금은 최저매각가격의 10분의 1이 원칙이다. 납부 형태, 패찰·낙찰 시 반환 시점, 대금 미납 시 몰수와 재매각 때 달라지는 보증 비율을 법령 순서대로 설명한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-09',
    title_en: 'Auction Bid Deposit in Korea: The 10% Rule and Higher Deposits on Re-sale',
    summary_en: 'Korean court auction bid deposits are normally one tenth of the minimum sale price. This explains payment forms, refund timing, forfeiture on non-payment, and deposits at re-sale.'
  },
  {
    id: 384,
    url: 'article_20261008_1_membership-transfer_v2.html',
    category: '재개발',
    title: '조합원 지위양도 예외 사유 — 투기과열지구 10년 보유·5년 거주와 확인 절차',
    summary: '투기과열지구에서는 재건축 조합설립인가 후, 재개발 관리처분계획인가 후 매수한 사람이 조합원이 될 수 없다. 법이 인정하는 양도 예외 사유와 매수 전 확인 순서를 해설한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-08',
    title_en: 'Exceptions to the Union Membership Transfer Ban in Speculation Overheated Zones',
    summary_en: 'In speculation-overheated zones, buyers after union establishment approval (reconstruction) or management disposition approval (redevelopment) cannot become members. This explains the legal exceptions and a pre-purchase checklist.'
  },
  {
    id: 383,
    url: 'article_20261007_1_investment_v2.html',
    category: '투자',
    title: '서울 경매 낙찰가율 100% 4개월 연속 — 지금 뛰어들어야 하나, 기다려야 하나?',
    summary: '서울 아파트 경매 낙찰가율이 4개월 연속 100%를 웃돌고 있다. 소형 아파트는 113%까지 치솟은 과열 시장에서 진짜 투자 기회와 함정을 냉정하게 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-07',
    title_en: 'Seoul Apartment Auction Bid Rate Exceeds 100% for 4 Months Straight — Buy Now or Wait?',
    summary_en: 'Seoul apartment auction bid rates have exceeded 100% for four consecutive months. This article coldly analyzes real investment opportunities and traps in an overheated market.'
  },
  {
    id: 382,
    url: 'article_20261007_2_overseas_v2.html',
    category: '해외',
    title: '"도쿄 아파트, 우리도 사볼까?" — 엔화 강세 이후에도 한국인 투자 열기가 식지 않는 이유',
    summary: '도쿄 아파트 시세가 버블 이전 최고가를 갱신한 지금도 한국인 투자자들의 관심이 식지 않는다. 환율 리스크와 세금 구조, 오사카·후쿠오카 대안까지 종합 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-07',
    title_en: '"Should We Buy a Tokyo Apartment?" — Why Korean Investor Interest in Japan Persists Even After Yen Appreciation',
    summary_en: 'Tokyo apartment prices have surpassed pre-bubble highs, yet Korean investors continue to show strong interest in Japan. This analysis covers exchange rate risks, tax structures, and alternatives like Osaka and Fukuoka.'
  },
  {
    id: 381,
    url: 'article_20261007_1_interim_loan_v2.html',
    category: '분양',
    title: '중도금대출 얼마까지 — HUG 보증 12억 조건과 잔금대출 전환 절차',
    summary: '분양 계약 후 받는 중도금대출은 통상 분양가의 60% 이내에서 실행되며, HUG 보증은 분양가 12억 원 이하만 가능하다. DSR 예외 여부와 잔금대출 전환 시 6억 원 한도 적용 조건을 2026년 10월 기준으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-07',
    title_en: 'Interim Payment Loans in Korea: HUG Guarantee Cap of KRW 1.2B and Conversion to Final Payment Loans',
    summary_en: 'Interim payment loans typically cover up to 60% of the sale price, HUG guarantees apply only to prices up to KRW 1.2 billion, and the final payment loan stage faces tighter limits depending on the notice date.'
  },
  {
    id: 380,
    url: 'article_20261006_1_subscription_v2.html',
    category: '분양',
    title: '분양가 폭등 시대, 분양가 상한제 단지에 청약자 몰린다 — 2026년 10월 핵심 분양 일정 완전 분석',
    summary: '2026년 10월 분양가 상한제 단지에 청약자가 집중되고 있다. 시세 대비 31% 저렴한 분상제, 평균 142:1의 경쟁률, 10월 1만 5천 가구 분양 예정 물량까지 핵심 청약 전략과 가점 활용법을 완전 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-06',
    title_en: 'In the Era of Soaring Prices, Buyers Flock to Price-Controlled Apartments',
    summary_en: 'In October 2026, apartment subscription demand concentrates on price-capped units. With 31% below market price and average competition of 142:1, complete analysis of subscription strategies for 15,000 planned units.'
  },
  {
    id: 379,
    url: 'article_20261006_2_reconstruction_v2.html',
    category: '재개발',
    title: '서울 재건축 골든타임 진입 — 은마·개포·압구정, 2026년 관리처분 인가 줄줄이 예정',
    summary: '서울 강남권 재건축 단지들이 관리처분인가 단계에 일제히 도달하고 있다. 은마아파트, 개포주공 6·7단지, 압구정 현대 핵심 사업 현황과 분담금 리스크를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-06',
    title_en: 'Seoul Reconstruction Enters Golden Hour — Eunma, Gaepodong, Apgujeong Management Approvals Lined Up',
    summary_en: 'Major Gangnam reconstruction projects reach the pivotal management disposition approval stage. In-depth analysis of Eunma, Gaepo Public Housing 6&7, and Apgujeong Hyundai timelines and financial risks.'
  },
  {
    id: 378,
    url: 'article_20261006_1_didimdol_income_v2.html',
    category: '정책',
    title: '디딤돌대출 소득 얼마까지 — 연소득 구간과 순자산 판정',
    summary: '내집마련 디딤돌대출의 부부합산 연소득 구간, 주택가격·면적 상한, 순자산 한도, 대출 한도와 신청 시점을 제도 구조 중심으로 해설합니다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-06',
    title_en: 'Didimdol Loan Income Limits — Income Bands and Net Asset Test',
    summary_en: 'How Korea\'s Didimdol home-purchase loan screens applicants: household income bands, price and size caps, net asset limit, loan ceiling and application window.'
  },
  {
    id: 377,
    url: 'article_20261005_1_market_v2.html',
    category: '시장동향',
    title: '86주 연속 상승의 끝인가?…서울 아파트 시장, 강남·용산 하락에 \'흔들\'',
    summary: '서울 아파트값이 역대 최장 86주 연속 상승을 기록했지만, 강남 3구와 용산까지 하락 전환되며 안정화 조짐. 매물 증가와 고가 주택 조정이 시작된 지금, 시장 전환점의 신호를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-05',
    title_en: 'Is the 86-Week Rise Over? Seoul Apartment Market Shaken as Gangnam and Yongsan Turn Negative',
    summary_en: 'Seoul apartment prices hit a record 86 consecutive weeks of gains, but Gangnam and Yongsan have now reversed. As listings pile up and premium properties cool, analysts say the market has reached a pivotal turning point.'
  },
  {
    id: 376,
    url: 'article_20261005_2_policy_v2.html',
    category: '정책',
    title: '25억 초과 주택 대출 2억 한도…주담대 규제 폭탄, 실수요자는 어디로?',
    summary: '금융위원회가 서울·경기 12개 지역 25억 원 초과 고가주택에 주담대를 2억 원으로 제한하는 초강력 규제를 시행했다. 스트레스 DSR 3단계와 맞물려 부동산 시장 전반에 미치는 충격을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-05',
    title_en: 'Mortgage Cap of 200M KRW on Homes Over 2.5B: Where Do Real Buyers Go Now?',
    summary_en: 'South Korea\'s Financial Services Commission has capped mortgage loans at 200 million KRW for homes worth over 2.5 billion in 12 Seoul and Gyeonggi districts. Combined with Stress-DSR Phase 3, the new rules fundamentally reshape access to high-end real estate.'
  },
  {
    id: 375,
    url: 'article_20261005_1_price_index_difference_v2.html',
    category: '시장동향',
    title: '한국부동산원 KB 주택가격지수 차이 — 조사 방식과 표본 규모 비교',
    summary: '같은 주에 한국부동산원과 KB부동산이 다른 집값 변동률을 내는 이유를 해설한다. 조사자 직접 조사와 중개업소 입력 시세의 차이, 제본스·칼리 등 지수 산식, 신고 시차가 있는 실거래가격지수까지 세 통계를 읽는 법을 짚는다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-05',
    title_en: 'Korea Real Estate Board vs KB Price Index: Survey Method and Sample Size',
    summary_en: 'Why the Korea Real Estate Board and KB report different home price changes in the same week: surveyor-based pricing versus broker-submitted quotes, index formulas, and the reporting lag of the transaction-based index.'
  },
  {
    id: 374,
    url: 'article_20261004_1_long_term_repair_fund_v2.html',
    category: '칼럼',
    title: '장기수선충당금 뜻 — 세입자 반환 조건과 월 부과액 얼마',
    summary: '장기수선충당금은 소유자가 부담하는 대규모 수선 적립금이지만 관리비에 합산되어 세입자가 먼저 내는 경우가 많다. 공동주택관리법 시행령의 산정식과 월 부과액 예시, 퇴거 시 반환 청구 조건을 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-04',
    title_en: 'Long-Term Repair Reserve Fund Explained – Tenant Refund Conditions and Monthly Charge',
    summary_en: 'The long-term repair reserve is legally the owner\'s cost but is often paid by tenants through maintenance bills. This column explains the statutory formula, a worked monthly example, and how tenants claim a refund at move-out.'
  },
  {
    id: 373,
    url: 'article_20261003_1_redevelopment_v2.html',
    category: '재개발',
    title: '분당 선도지구 재건축 본격화! 지금 선도지구 사야 하나, 후속 단지를 선점해야 하나',
    summary: '분당 4개 선도지구의 재건축이 사업시행자 지정과 설계 공모를 마치고 본격화 단계에 접어들었다. 선도지구 프리미엄이 이미 반영된 지금, 투자자는 선도지구를 매수할지 아니면 후속 정비단지를 선점할지 전략적 판단이 필요한 시점이다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-03',
    title_en: 'Bundang Pilot District Redevelopment Accelerates – Is Now the Real Opportunity? Investment Strategy for Pilot Districts vs Follow-on Projects',
    summary_en: 'Bundang\'s four pilot districts have entered full swing after business executor designations and design competitions. With pilot district premiums already priced in, investors must strategically decide whether to buy into pilot districts or get ahead of follow-on projects.'
  },
  {
    id: 372,
    url: 'article_20261003_2_auction-investment_v2.html',
    category: '투자',
    title: '규제 피해 경매로 몰리는 사람들, 비아파트 매각가율 5년 최저…진짜 기회인가 함정인가?',
    summary: '정부의 아파트 대출 규제를 피하려는 수요가 경매와 비아파트 시장으로 몰리고 있지만, 정작 비아파트 경매 매각가율은 5년 만에 최저치를 기록하고 있다. 무조건적인 규제 회피 투자보다는 옥석 가리기가 필요한 시점이다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-03',
    title_en: 'Crowds Flee to Auctions to Dodge Regulations, But Non-Apartment Auction Sale Rates Hit 5-Year Low – Real Opportunity or Trap?',
    summary_en: 'Demand fleeing apartment lending regulations is flooding into auctions and non-apartment markets, yet non-apartment auction sale ratios have hit a five-year low. Rather than blindly avoiding regulations, investors need to separate winners from losers.'
  },
  {
    id: 371,
    url: 'article_20261003_1_australia_firb_v2.html',
    category: '해외',
    title: '호주 외국인 주택 구매 조건 — FIRB 승인 절차와 신규주택 제한',
    summary: '호주에서 외국인이 주택을 사려면 FIRB 승인이 필요하며, 2025년 4월부터 중고주택 취득은 원칙적으로 금지됐다. 신규주택 신청 절차와 수수료, 주별 외국인 추가 인지세를 공식 자료 기준으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-03',
    title_en: 'Buying Property in Australia as a Foreigner — FIRB Approval Process and New Dwelling Restrictions',
    summary_en: 'Foreigners need FIRB approval to buy Australian residential property, and purchases of established dwellings have been generally banned since April 2025. We explain the application process, fees and state foreign-buyer stamp duty surcharges.'
  },
  {
    id: 370,
    url: 'article_20261002_1_policy_v2.html',
    category: '정책',
    title: '스트레스 DSR 3단계·25억 초과 주담대 2억 한도 — 2026년 하반기 대출규제 완전해부',
    summary: '스트레스 DSR 3단계 시행으로 대출한도가 줄고, 25억 초과 주택 주담대가 2억 원으로 제한됐다. 실수요자와 투자자 각각의 대응 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-02',
    title_en: 'Complete Analysis of 2026 H2 Mortgage Regulations — Stress DSR Phase 3 & 200M Cap on High-End Homes',
    summary_en: 'With Stress DSR Phase 3 in effect and mortgage caps on homes over 2.5B won, buyers face stricter limits. We analyze strategies for both end-users and investors.'
  },
  {
    id: 369,
    url: 'article_20261002_2_subscription_v2.html',
    category: '분양',
    title: '10월 4.6만 가구 쏟아진다! 고덕강일3단지·경희궁에피트·3기신도시 — 2026 가을 청약 대전',
    summary: '2026년 10월 전국 4만5691가구 분양 물량이 쏟아진다. 고덕강일3단지 3억대 토지임대부, 경희궁에피트, 3기 신도시 물량별 청약 전략을 총정리했다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-02',
    title_en: '46,000 Units Hit the Market in October — Godeok Gangil, Gyeonghuigung Epeat & 3rd New City Subscription Guide',
    summary_en: 'A record 45,691 units flood the market in October 2026. From the 300M-won land-lease Godeok Gangil to 3rd New City projects, we break down the best subscription strategies.'
  },
  {
    id: 368,
    url: 'article_20261002_1_priority-repayment_v2.html',
    category: '투자',
    title: '소액임차인 최우선변제금 얼마 — 지역별 한도와 배당 순서',
    summary: '서울 1억 6,500만 원 이하 보증금에 5,500만 원까지 최우선변제되는 소액임차인 제도를 지역별 한도, 주택가액 1/2 제한 계산, 배당 순서로 해설한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-02',
    title_en: 'Small Tenant Priority Repayment in Korea — Regional Limits and Distribution Order',
    summary_en: 'Explains the small-tenant priority repayment: Seoul deposits up to 165M KRW qualify for up to 55M KRW, the one-half-of-property-value cap, and the auction distribution order.'
  },
  {
    id: 367,
    url: 'article_20261001_1_column_v2.html',
    category: '칼럼',
    title: '공급 절벽 시대의 역설: "집이 없어서 오르나, 돈이 많아서 오르나"',
    summary: '수도권 집값 19개월 연속 상승의 이면을 해부한다. 공급 절벽론과 유동성 과잉론의 두 진단을 비교하고 실수요자와 투자자를 위한 현실적 시사점을 제시한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-01',
    title_en: 'The Paradox of a Supply Cliff: Do Prices Rise Because of Shortage, or Excess Liquidity?',
    summary_en: 'Analyzing the two competing theories behind 19 consecutive months of price increases in the Seoul metro area, with practical implications for buyers and investors.'
  },
  {
    id: 366,
    url: 'article_20261001_2_market_v2.html',
    category: '시장동향',
    title: '19개월 연속 상승에도 거래는 줄었다 — 수도권 집값의 \'이상한 계절\'',
    summary: '집은 안 팔리는데 가격은 오른다. 10월 서울 최대 입주 물량, 10억 이하 거래 급증, 지방 침체 양극화까지 2026년 4분기 부동산 시장의 핵심 지표를 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-01',
    title_en: '19 Consecutive Months of Gains Despite Falling Transactions — Seoul Real Estate\'s \'Strange Season\'',
    summary_en: 'Prices rise while volumes drop. Analyzing October\'s record supply, the 1 billion KRW price segment surge, and regional polarization in Q4 2026.'
  },
  {
    id: 365,
    url: 'article_20261001_1_cash-settlement_v2.html',
    category: '재개발',
    title: '현금청산 대상 조건 — 청산 절차 순서와 지연이자 얼마',
    summary: '재개발·재건축에서 현금청산 대상이 되는 네 가지 조건과 협의 90일·재결 신청 60일 절차, 5·10·15% 지연이자 구간을 도시정비법 제72·73조 중심으로 해설한다. 청산금 평가 시점과 실수요자 체크 항목도 함께 짚는다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-10-01',
    title_en: 'Cash Settlement Eligibility in Korean Redevelopment — Procedure and Late-Payment Interest',
    summary_en: 'Explains the four conditions that make an owner a cash-settlement subject under the Urban Redevelopment Act, the 90-day negotiation and 60-day expropriation or lawsuit deadlines, and the 5/10/15% late-interest tiers.'
  },
  {
    id: 364,
    url: 'article_20260930_1_investment_v2.html',
    category: '투자',
    title: '서울 아파트 경매 낙찰가율 90% 붕괴…"지금이 역발상 투자 타이밍인가?"',
    summary: '서울 아파트 경매 낙찰가율이 89.3%로 90%를 하회하며 시장에 냉각 신호를 보내고 있다. 고가·대형 평수 아파트는 유찰이 속출하는 반면, 15억 미만 중저가는 여전히 경쟁이 치열하다. 역발상 투자의 기회와 권리분석 리스크를 함께 짚어본다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-30',
    title_en: 'Seoul Apartment Auction Clearance Rate Drops Below 90%—Is Now the Time for Contrarian Investment?',
    summary_en: 'Seoul\'s apartment auction clearance rate has fallen to 89.3%, signaling market cooling. While high-end units see frequent failures, mid-low priced apartments remain competitive. This article examines contrarian investment opportunities and title deed risks.'
  },
  {
    id: 363,
    url: 'article_20260930_2_overseas_v2.html',
    category: '해외',
    title: '일본 부동산, 상승의 끝인가 새로운 시작인가…한국인 투자자가 주목해야 할 3가지 변화',
    summary: '2026년 일본은행의 금리 인상과 엔화 강세 전환으로 일본 부동산 시장이 전환점을 맞이했다. 도심 고점 논란 속에 후쿠오카 등 지방 도시와 빈집(아키야) 투자가 새로운 대안으로 부상하고 있다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-30',
    title_en: 'Japan Real Estate: End of the Rise or New Beginning? 3 Key Changes Korean Investors Must Watch',
    summary_en: 'Japan\'s BOJ rate hike and yen strengthening have brought Japanese real estate to an inflection point. Regional cities like Fukuoka and vacant house (akiya) investments are emerging as alternatives for Korean investors.'
  },
  {
    id: 362,
    url: 'article_20260930_1_price-cap-residency_v2.html',
    category: '분양',
    title: '분양가상한제 거주의무 기간 \u2014 분양가 비율별 조건과 위반 시 조치',
    summary: '분양가상한제 적용 주택의 거주의무 기간이 택지 종류와 분양가·인근 시세 비율에 따라 어떻게 정해지는지, 2024년 개정으로 생긴 최대 3년 유예와 위반 시 조치를 주택법 기준으로 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-30',
    title_en: 'Price-Cap Housing Residency Obligation Period \u2014 Tiers by Price Ratio and Penalties',
    summary_en: 'How the residency obligation for price-capped new apartments is set by land type and sale-price-to-market ratio, what the 2024 amendment changed, and what happens on violation.'
  },
  {
    id: 361,
    url: 'article_20260929_1_subscription_v2.html',
    category: '분양',
    title: '가을 분양 3.4만 가구 쏟아지는데…"서울 청약은 현금 30억 있어야" 극심한 양극화 경고',
    summary: '2026년 9월 분양 성수기에 전국 3만4천여 가구가 쏟아지지만, 서울과 지방의 청약 양극화가 극에 달하고 있다. 수도권 로또 청약 vs 지방 미분양 이중 구도의 실체를 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-29',
    title_en: 'Fall New Housing Supply Hits 34,000 Units, But Seoul Requires 300M KRW Cash: Severe Regional Polarization Warning',
    summary_en: 'As South Korea\'s fall housing supply season arrives with 34,000 units in September 2026, the gap between Seoul and provincial markets has reached alarming levels. The polarization between metropolitan lottery-style subscriptions and regional unsold inventory is intensifying.'
  },
  {
    id: 360,
    url: 'article_20260929_2_redevelopment_v2.html',
    category: '재개발',
    title: '서울 정비사업 80조 시장 \'각축전\'…9월 시공사 선정 러시, 누가 웃을까?',
    summary: '서울 재개발·재건축 시장이 80조원 규모의 정비사업 수주전으로 뜨겁게 달아오르고 있다. 9월을 전후해 주요 구역에서 시공사 선정 일정이 집중되는 가운데, 통합재건축 지연과 조합 갈등 이슈도 주목된다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-29',
    title_en: 'Seoul\'s 80 Trillion KRW Redevelopment Market Heats Up: September Construction Company Selection Rush',
    summary_en: 'Seoul\'s redevelopment and reconstruction market is embroiled in fierce competition for a massive 80 trillion KRW project pipeline. As multiple districts schedule contractor selection in September, integrated reconstruction delays and internal disputes remain key variables.'
  },
  {
    id: 359,
    url: 'article_20260929_1_renewal_right_v2.html',
    category: '정책',
    title: '계약갱신청구권 행사 시기와 거절 사유 \u2014 증액 상한 5% 계산',
    summary: '계약갱신청구권은 만료 6개월 전부터 2개월 전까지 한 번, 2년 단위로 행사한다. 집주인이 거절할 수 있는 9가지 사유, 보증금·월세 5% 증액 상한의 계산 예시, 실거주 거절 후 손해배상과 묵시적 갱신의 차이를 주택임대차보호법 조문 순서로 해설했다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-29',
    title_en: 'Contract Renewal Right in Korea: Timing, Refusal Grounds and the 5% Rent Cap',
    summary_en: 'How Korea\'s tenant renewal right works: the 6-to-2-month window, nine landlord refusal grounds, 5% cap calculations, and damages when a landlord refuses for owner-occupancy.'
  },
  {
    id: 358,
    url: 'article_20260928_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 85주 연속 상승, 역대 최장 기록과 동률… 지금 사야 할까, 기다려야 할까?',
    summary: '서울 아파트 매매가격이 85주 연속 상승하며 역대 최장 기록과 동률을 기록했다. 강남권 약세 속에도 중저가 노도강 지역 상승세가 지속되며 \'10억 이하\' 실수요 거래가 활발하다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-28',
    title_en: 'Seoul Apartment Prices Hit 85-Week Streak: Buy Now or Wait?',
    summary_en: 'Seoul apartment prices rose for 85 consecutive weeks, matching the all-time record. Mid-price zones in Nowon and Dobong lead gains as sub-10 billion won real demand stays active.'
  },
  {
    id: 357,
    url: 'article_20260928_2_policy_v2.html',
    category: '정책',
    title: '주담대 4억·DSR 35% 초과하면 위험가중치 상향… 은행이 막는 \'내 집 마련 대출\'의 현실',
    summary: '금융당국이 주담대 4억 원 초과·DSR 35% 초과 대출에 은행 위험가중치 상향을 추진한다. 스트레스 DSR 2단계까지 시행되며 실수요자의 대출 한도가 20~25% 줄어드는 현실을 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-28',
    title_en: 'Mortgage Over 400M Won or DSR 35%+ to Face Higher Risk Weights',
    summary_en: 'Financial authorities plan to raise bank risk weights for mortgages exceeding 400 million won or DSR over 35%. With stress-DSR Phase 2 now in effect, loan limits shrink by 20-25%, tightening home buying access.'
  },
  {
    id: 355,
    url: 'article_20260927_1_japan_overseas_v2.html',
    category: '해외',
    title: '도쿄 빌딩 vs 오사카 원룸 — 엔저 막차가 끝나가는 지금, 한국인 일본 투자 공식이 바뀐다',
    summary: '2026년 9월, 일본 부동산 시장이 상승세에서 전환기로 접어드는 가운데 한국인 투자자들의 전략이 이원화되고 있다. 도쿄는 수익형 빌딩, 오사카는 소형 원룸으로 자금 규모별 투자 공식이 달라진 배경과 핵심 리스크를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-27',
    title_en: 'Tokyo Buildings vs Osaka Studios — As the Weak Yen Advantage Fades, Korean Investment Strategies in Japan Are Shifting',
    summary_en: 'As Japan\'s real estate market enters a transition phase in September 2026, Korean investor strategies are bifurcating: high-capital buyers target Tokyo income-producing buildings while mid-range investors focus on Osaka compact studios.'
  },
  {
    id: 354,
    url: 'article_20260927_2_column_market_v2.html',
    category: '칼럼',
    title: '"앞으로 2년 더 오른다"는 낙관론 — 전문가 9할의 동의가 오히려 위험 신호인 이유',
    summary: '2026년 9월 KB 주택시장 리뷰와 전문가 서베이에서 90%가 서울·수도권 상승을 예측했다. 이 압도적 낙관론의 근거와 그 이면에 숨은 리스크를 냉정하게 해부한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-27',
    title_en: '\'Rising for 2 More Years\' — Why 90% Expert Consensus Can Be a Warning Signal',
    summary_en: 'The September 2026 KB Housing Market Review shows 9 out of 10 experts forecasting continued price increases in Seoul. This column dissects the bullish thesis and the structural risks hidden beneath the surface-level optimism.'
  },
  {
    id: 356,
    url: 'article_20260926_1_singapore_absd_v2.html',
    category: '해외',
    title: '싱가포르 외국인 주택 취득세 얼마 — ABSD 세율과 계산 사례',
    summary: '싱가포르 주택을 매입하는 외국인은 매입가의 60%에 달하는 추가매입인지세(ABSD)를 부담해야 한다. IRAS 공시 세율표를 기준으로 BSD 누진세율과 ABSD가 합산되는 구조를 실제 매입가 예시로 계산해본다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-26',
    title_en: 'How Much Is Singapore\'s Property Purchase Tax for Foreigners — ABSD Rates and Calculation Examples',
    summary_en: 'Foreigners buying residential property in Singapore face an Additional Buyer\'s Stamp Duty (ABSD) of 60% of the purchase price. Based on IRAS\'s published rate tables, we calculate how the progressive BSD and flat ABSD combine using real purchase price examples.'
  },
  {
    id: 353,
    url: 'article_20260925_1_policy_v2.html',
    category: '정책',
    title: '스트레스 DSR 3단계 강화, 내 집 마련 꿈이 흔들린다 — 대출 한도 최대 20% 축소, 실수요자 타격 현실화',
    summary: '2026년 스트레스 DSR 3단계 전면 시행으로 주택담보대출 한도가 최대 20% 줄어들었다. 전 금융권으로 확대된 규제의 내용과 실수요자 영향을 심층 분석하고 대응 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-25',
    title_en: 'Stress DSR Phase 3 Tightened: Home Loan Limits Cut by Up to 20%',
    summary_en: 'Korea\'s Stress DSR Phase 3 rollout has reduced mortgage loan limits by up to 20%. We analyze the expanded regulation across all financial sectors and its real impact on homebuyers.'
  },
  {
    id: 352,
    url: 'article_20260925_2_subscription_v2.html',
    category: '분양',
    title: '추석 끝나자 쏟아지는 4만9000가구 — 2026 가을 분양 대목, 청약 승패 가르는 5가지 포인트',
    summary: '추석 연휴 이후 10월 분양 물량이 4만9000가구에 달하며 가을 대목이 열렸다. 청약 성적 양극화가 심화되는 시장에서 알짜 단지를 골라내는 5가지 핵심 체크포인트를 제시한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-25',
    title_en: '49,000 Units Flood the Market After Chuseok — 5 Key Points for Korea\'s Autumn Subscription Season',
    summary_en: 'Korea\'s autumn pre-sale season kicks off with 49,000 units scheduled for October. With growing polarization in subscription results, we outline five key criteria to identify the best opportunities.'
  },
  {
    id: 351,
    url: 'article_20260924_1_column_v2.html',
    category: '칼럼',
    title: '거래량 반토막에도 집값은 오른다 — 2026년 가을 부동산 시장의 역설',
    summary: '서울 아파트 거래량이 46% 급감했음에도 가격은 1년새 14.56% 상승했다. 공급 진공, 세제개편 잠김효과, 집단 심리가 만들어낸 역설을 전문가 시각으로 해부한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-24',
    title_en: 'Transaction Volume Halved, Yet Prices Keep Rising — The Paradox of Korea\\\'s 2026 Fall Real Estate Market',
    summary_en: 'Seoul apartment transactions dropped 46% yet prices surged 14.56% year-on-year. This column dissects the paradox created by supply vacuum, tax policy lock-in, and collective market psychology.'
  },
  {
    id: 350,
    url: 'article_20260924_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 1년새 14.56% 올랐는데 거래는 뚝… 세제개편이 만든 이상한 시장',
    summary: '2026년 9월 서울 아파트 실거래가격이 1년 전보다 14.56% 급등했지만 8월 거래량은 3,046건으로 추락했다. 세제 개편안이 만든 관망 시장의 실체를 지역별 데이터와 함께 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-24',
    title_en: 'Seoul Apartments Up 14.56% Year-On-Year, But Transactions Plunge',
    summary_en: 'Seoul apartment prices surged 14.56% over the past year while August transactions fell to just 3,046 units. We analyze the data-driven reality of a market frozen by tax reform uncertainty.'
  },
  {
    id: 349,
    url: 'article_20260923_1_investment_v2.html',
    category: '투자',
    title: '서울 아파트 경매·갭투자의 황혼인가 여명인가 — 낙찰가율 97% 시대의 생존 전략',
    summary: '낙찰가율 97%로 꺾인 서울 아파트 경매시장과 갭투자의 현주소를 짚고, 2026년 하반기 부동산 투자 옥석 가리기 전략을 심층 분석합니다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-23',
    title_en: 'Is Seoul Apartment Auction and Gap Investment at Twilight or Dawn? — Survival Strategy in the Era of 97% Bid Price Ratio',
    summary_en: 'We analyze the current state of Seoul apartment auctions with a falling bid ratio of 97% and gap investments amid regulations, offering an in-depth survival strategy for H2 2026 real estate investment.'
  },
  {
    id: 348,
    url: 'article_20260923_2_overseas_v2.html',
    category: '해외',
    title: '도쿄엔 건물, 오사카엔 원룸 — 한국인이 몰려드는 일본 부동산의 진짜 수익률 공식',
    summary: '엔저 환경 속 한국인 일본 부동산 투자 열풍의 이면을 파헤친다. 도쿄 vs 오사카 자금별 전략과 2026년 해외 부동산 핵심 체크리스트를 제시합니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-23',
    title_en: 'Buildings in Tokyo, Studios in Osaka — The Real Yield Formula Behind Korean Investors Flocking to Japanese Real Estate',
    summary_en: 'We uncover the reality behind Korean investors\' fever for Japanese real estate amid yen weakness, offering capital-based strategies for Tokyo vs Osaka and key overseas investment checklists for 2026.'
  },
  {
    id: 347,
    url: 'article_20260922_1_subscription_v2.html',
    category: '분양',
    title: '더샵 분당하이스트, 국평 30억 코앞… \'분당 리모델링 청약, 왜 열기가 식었나?\'',
    summary: '더샵 분당하이스트가 경쟁률 2.91:1로 마감됐다. 이전 단지 대비 5분의 1 수준의 청약 열기가 식은 배경과 분당 리모델링 고분양가 논란, 실수요자 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-22',
    title_en: 'The Sharp Bundang Highest: 3 Billion Won National Flat on the Horizon — Why Is Bundang Pre-Sale Fever Cooling?',
    summary_en: 'The Sharp Bundang Highest closed with a competition ratio of 2.91:1 — one-fifth of previous Bundang remodeling projects. We analyze the high asking price controversy and what buyers should do next.'
  },
  {
    id: 346,
    url: 'article_20260922_2_redevelopment_v2.html',
    category: '재개발',
    title: '분당·일산·평촌·산본 동시 출발… 1기 신도시 재건축 시계가 한꺼번에 빠르게 돌아간다',
    summary: '2026년 하반기 수도권 1기 신도시 재건축이 사업시행 단계에 진입했다. 분당 선도지구 4곳 2만 가구 재건축 현황, 특별정비구역 경쟁 5.5배 과열, 조합원 분담금 전망을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-22',
    title_en: 'Bundang, Ilsan, Pyeongchon, Sanbon All Launch at Once — The 1st-Generation New Town Reconstruction Clock Is Spinning Fast',
    summary_en: 'In the second half of 2026, reconstruction of the first-generation satellite cities around Seoul has entered the implementation phase. We analyze the 20,000-unit Bundang pilot zone and surging competition for designation slots.'
  },
  {
    id: 345,
    url: 'article_20260922_1_reconstruction-levy_v2.html',
    category: '정책',
    title: '재건축초과이익환수제 부담금 계산 — 초과이익 산정과 감면 조건',
    summary: '재건축초과이익환수제는 조합원 1인당 평균 초과이익이 8,000만원을 넘으면 부담금을 부과한다. 초과이익 산정식, 2024년 개정으로 완화된 면제금액·부과구간, 장기보유 1주택자 감면과 고령자 납부유예 조건을 정리했다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-22',
    title_en: 'Reconstruction Excess Profit Levy: How the Charge Is Calculated and Who Gets Relief',
    summary_en: 'South Korea\'s reconstruction excess profit levy applies once the average excess profit per union member exceeds 80 million won. This explainer covers the calculation formula, the 2024 amendment that eased the exemption threshold and brackets, and the long-term-holder and elderly deferral relief.'
  },
  {
    id: 344,
    url: 'article_20260921_1_market_v2.html',
    category: '시장동향',
    title: '9월 서울 아파트 거래 500건 \'붕괴\'…가격은 여전히 오른다는 시장의 역설',
    summary: '9월 서울 아파트 매매거래량이 500건 이하로 급감한 가운데 가격은 1년간 14.56% 상승세를 유지하고 있다. 거래절벽과 가격 상승이 공존하는 역설의 배경과 향후 전망을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-21',
    title_en: 'Seoul Apartment Transactions Collapse to 500 in September: Why Prices Still Rise',
    summary_en: 'Seoul apartment transactions plunged below 500 units in September while prices remain 14.56% higher year-over-year. We analyze the paradox of a transaction freeze coexisting with rising prices.'
  },
  {
    id: 343,
    url: 'article_20260921_2_policy_v2.html',
    category: '정책',
    title: '종부세·양도세 대개혁 2026: \'실거주\' vs \'투기보유\' 세금 운명이 갈린다',
    summary: '2026년 8월 발표된 세제개편안은 보유에서 실거주 중심으로 세금 체계를 근본 전환한다. 종부세와 양도세 변화, 2027~2029년 단계별 일정, 유형별 대응 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-21',
    title_en: '2026 Tax Reform: Owner-Occupancy vs. Investment Holding — The Great Property Tax Divide',
    summary_en: 'Korea\'s August 2026 property tax reform fundamentally shifts the system from ownership-count to actual residency. This analysis covers changes to comprehensive real estate tax and capital gains tax, the 2027-2029 phased schedule, and strategies by property type.'
  },
  {
    id: 342,
    url: 'article_20260920_1_overseas_v2.html',
    category: '해외',
    title: '미국·일본·베트남, 지금 사야 하나? 2026 한국인 해외 부동산 투자 완전 가이드',
    summary: '미국 모기지 금리 하락, 엔저 지속, 베트남 외국인 취득 완화... 2026년 하반기 해외 부동산 투자 기회와 리스크를 국가별로 완전 해부합니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-20',
    title_en: 'Should You Buy Now? The Complete 2026 Guide for Korean Investors in Overseas Real Estate',
    summary_en: 'US mortgage rates falling, yen weakening, Vietnam easing foreign ownership rules — a full breakdown of overseas real estate opportunities and risks for Korean investors in H2 2026.'
  },
  {
    id: 341,
    url: 'article_20260920_2_column_v2.html',
    category: '칼럼',
    title: '서울 아파트 86주 연속 상승의 끝? 거품론 vs 구조적 상승론 완전 해부',
    summary: '서울 아파트가 86주 연속 상승이라는 역사적 기록을 세웠다. 이게 진짜 거품인가, 아니면 공급 부족이 만든 구조적 상승인가? 두 시각을 냉정하게 검증한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-20',
    title_en: 'End of Seoul\'s 86-Week Rally? Bubble Theory vs Structural Rise, Fully Dissected',
    summary_en: 'Seoul apartments have set a historic 86-week consecutive gain record. Is this a genuine bubble or a structural rise driven by supply shortage? We examine both sides rigorously.'
  },
  {
    id: 340,
    url: 'article_20260919_1_reconstruction_v2.html',
    category: '재개발',
    title: '압구정·여의도 80조 정비사업 대격변 — 지금 올라타야 하나, 기다려야 하나?',
    summary: '2026년 하반기 서울 압구정·여의도 정비사업이 80조 규모 수주 전쟁으로 달아오르고 있다. 한국부동산원 갈등 조정 참여, 자치구 권한 이양 등 제도 변화와 함께 투자 판단 기준을 총정리한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-19',
    title_en: 'Apgujeong & Yeouido Redevelopment Mega-Shift: Should You Jump In or Wait?',
    summary_en: 'Seoul\'s Apgujeong and Yeouido redevelopment projects are heating up with an 80 trillion won contractor war. We analyze institutional changes and investment criteria for this historic market shift.'
  },
  {
    id: 339,
    url: 'article_20260919_2_investment_v2.html',
    category: '투자',
    title: '경매 낙찰가율 90% 붕괴! 지금이 저가 매수 찬스인가, 함정인가?',
    summary: '서울 아파트 경매 낙찰가율이 3주 연속 90%를 하회했다. 갭투자 수익률 분석, 전세가율 리스크, 지역별 시장 분화 트렌드를 통해 2026년 하반기 실전 투자 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-19',
    title_en: 'Auction Rate Drops Below 90%! Bargain Opportunity or Trap?',
    summary_en: 'Seoul apartment auction bid rates have fallen below 90% for three consecutive weeks. We analyze gap investment returns, jeonse risk, and regional market divergence for actionable 2H 2026 strategies.'
  },
  {
    id: 338,
    url: 'article_20260918_1_policy_v2.html',
    category: '정책',
    title: '대출 틀어막고 감독원까지… 이재명 정부 부동산 규제 총정리, 실수요자는 어떻게 살아남나?',
    summary: 'LTV 40%, DSR 40%, 스트레스 DSR 3단계에 부동산감독원 설립까지. 이재명 정부의 부동산 규제 정책을 총망라하고 실수요자가 취해야 할 전략적 선택지를 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-18',
    title_en: 'The Reality of Lee Jae-myung Government\'s Real Estate Regulations and Options for End-Users',
    summary_en: 'With LTV 40%, DSR 40%, Stress DSR Phase 3, and plans for a Real Estate Supervision Agency, this article analyzes the full scope of housing regulations and strategic options for actual home buyers.'
  },
  {
    id: 337,
    url: 'article_20260918_2_subscription_v2.html',
    category: '분양',
    title: '추석 앞 1000가구 대단지 봇물, 근데 분양시장은 왜 꽁꽁? — 9월 청약 생존 전략 완전 가이드',
    summary: '9월 분양전망지수 86.3 급락, 수도권 3개월 연속 기준선 하회. 대출 규제·고금리·미분양 삼중고 속 1000가구 대단지들이 청약을 쏟아내는 이 시장에서 청약 통장을 쥔 실수요자의 생존 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-18',
    title_en: '1,000-Unit Complexes Flood Market Before Chuseok, But Why Is the Pre-Sale Market So Frozen?',
    summary_en: 'The September housing supply forecast index plunged to 86.3, marking three consecutive months below baseline in the metro area. This complete guide covers survival strategies for actual buyers amid loan restrictions, high rates, and mounting unsold inventory.'
  },
  {
    id: 336,
    url: 'article_20260917_1_column_v2.html',
    category: '칼럼',
    title: '\'강남은 빠지고 외곽은 오른다\' — 부동산 양극화의 구조적 신호를 읽어라',
    summary: '강남3구 약세와 외곽 강세의 역전 현상이 심화되고 있다. 세제·금융·수급이 맞물려 만들어낸 구조적 재편을 심층 분석하고, 실수요자와 투자자가 지금 취해야 할 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-17',
    title_en: 'Gangnam Falls, Suburbs Rise — Reading the Structural Signals Behind Korea\'s Real Estate Polarization',
    summary_en: 'As Gangnam weakens and outer Seoul surges, this column analyzes the structural forces behind Korea\'s real estate divide — tax, lending caps, and shifting demand — offering strategic guidance for homebuyers and investors.'
  },
  {
    id: 335,
    url: 'article_20260917_2_market_v2.html',
    category: '시장동향',
    title: '86주 연속 상승이 흔들린다 — 9월 서울 아파트 시장 긴급 진단',
    summary: '서울 아파트값 86주 연속 상승에 균열이 생겼다. 강남3구 하락 전환, 전국 주택사업경기 전망지수 하락, 비수도권 준공 후 미분양 급증까지 이번 주 부동산 시장 전체를 종합 진단한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-17',
    title_en: 'Seoul\'s 86-Week Rally Shows Cracks — An Urgent September Real Estate Market Diagnosis',
    summary_en: 'Seoul\'s record 86-week apartment rally shows its first cracks as Gangnam drops while national housing confidence falls 8.7 points. This report covers regional divergence, unsold inventory data, and what buyers should watch now.'
  },
  {
    id: 334,
    url: 'article_20260909_1_investment_v2.html',
    category: '투자',
    title: '2026 하반기 부동산 경매 완전 공략: 낙찰가율 164% vs 95%의 비밀, 지금 어디에 베팅할 것인가?',
    summary: '서울 중저가 아파트 경매 낙찰가율이 164%를 돌파하는 사이 고가 아파트는 95.4%로 내려앉았다. 극단적 양극화 속 진짜 기회를 파헤친다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-09',
    title_en: '2026 H2 Real Estate Auction Strategy: The Secret Behind 164% vs 95% Bid Rates',
    summary_en: 'Mid-price Seoul apartment auctions hit 164% bid rate while luxury properties fall to 95.4%. We analyze where the real opportunity lies in this extreme polarization.'
  },
  {
    id: 333,
    url: 'article_20260909_2_overseas_v2.html',
    category: '해외',
    title: '달러 자산 시대의 해외 부동산 투자법: 미국·일본·동남아, 한국인이 지금 당장 주목해야 할 시장은?',
    summary: '해외 부동산 투자 한도 300만 달러 확대 시대, 미국 금리 인하·일본 엔저·동남아 급성장의 교차점에서 한국인 투자자의 최적 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-09',
    title_en: 'Overseas Real Estate in the Dollar Asset Era: Which Market Should Korean Investors Target Now?',
    summary_en: 'With overseas investment limits expanded to $3M per person, we analyze optimal strategies across US rate cuts, Japanese yen weakness, and Southeast Asian growth.'
  },
  {
    id: 332,
    url: 'article_20260908_1_subscription_v2.html',
    category: '분양',
    title: '분양 성수기 9월, 서울은 텅 비었다: 전국 3만3천 가구에 서울은 고작 244가구',
    summary: '수도권 청약전망지수 3개월 연속 하락 속 분양가만 치솟는 역설의 시장. 9월 서울 분양 가뭄의 구조적 원인과 청약자가 취해야 할 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-08',
    title_en: 'September Presale Season: Seoul Has Almost Nothing — Only 244 Units Nationwide',
    summary_en: 'With subscription sentiment declining for three consecutive months yet prices rising, we analyze the structural causes of Seoul\'s presale drought and the strategy buyers should take.'
  },
  {
    id: 331,
    url: 'article_20260908_2_redevelopment_v2.html',
    category: '재개발',
    title: '분당·성수·목동 동시 폭발! 2026 재개발·재건축 전쟁 시작됐다',
    summary: '분당 선도지구 4곳 사업시행자 확정, 성수전략정비구역 현장설명회 폭주, 서울시 3년 내 8.5만호 신속 착공 계획으로 정비사업 대격변의 서막이 올랐다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-08',
    title_en: 'Bundang, Seongsu, Mokdong All Ignite: The 2026 Redevelopment War Has Begun',
    summary_en: 'With four Bundang pilot districts finalizing project operators, a surge of site briefings, and Seoul\'s plan for 85,000 fast-tracked units in three years, the redevelopment mega-shift is underway.'
  },
  {
    id: 330,
    url: 'article_20260907_1_market_v2.html',
    category: '시장동향',
    title: '강남은 꺾였다, 이 지역이 뜬다! 2026년 9월 서울 아파트 양극화의 진실',
    summary: '강남구 거래량 28.6% 급감, 반면 화성 동탄은 115% 폭증. 세제개편이 촉발한 수도권 부동산 지형의 대변화를 분석합니다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-07',
    title_en: 'Gangnam Has Peaked — This Region Is Rising Now! The Truth Behind Seoul Apartment Market Polarization in September 2026',
    summary_en: 'Gangnam-gu transactions dropped 28.6% while Hwaseong Dongtan surged 115%. We analyze the major shift in metropolitan real estate landscape triggered by the tax reform.'
  },
  {
    id: 329,
    url: 'article_20260907_2_policy_v2.html',
    category: '정책',
    title: '종부세 대변혁! 집에 살면 세금 줄고, 놔두면 두 배 — 2026 부동산 세제개편 완벽 해부',
    summary: '2026년 8월 발표된 세제개편안으로 종부세·양도세가 실거주 여부 기준으로 대전환됩니다. 2027년 종부세, 2028년 양도세 개편의 모든 것을 해부합니다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-07',
    title_en: 'Comprehensive Property Tax Overhaul! Live in It: Less Tax. Leave It Empty: Double — Full Analysis of 2026 Real Estate Tax Reform',
    summary_en: 'The 2026 tax reform announced in August transforms property holding taxes and capital gains taxes based on actual residence status. We break down everything about the 2027 property tax and 2028 transfer tax changes.'
  },
  {
    id: 328,
    url: 'article_20260907_1_housing-supply-ratio_v2.html',
    category: '시장동향',
    title: '주택보급률 뜻 — 자가보유율·자가점유율과의 차이와 산정식',
    summary: '주택보급률은 주택 수를 일반가구 수로 나눈 값으로, 분자에 빈집이 포함되고 분모는 인구가 아닌 가구 수입니다. 전국 102.5%와 서울 93.6%의 간극, 그리고 자가보유율(61.4%)·자가점유율(58.4%)이 각각 무엇을 세는 지표인지 산정식으로 구분해 설명합니다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-07',
    title_en: 'What Is the Housing Supply Ratio? Formula and How It Differs from Homeownership and Owner-Occupancy Rates',
    summary_en: 'The housing supply ratio divides housing stock by ordinary households, counting vacant homes in the numerator and households rather than people in the denominator. Explains the gap between the national 102.5% and Seoul 93.6%, and how homeownership (61.4%) and owner-occupancy (58.4%) rates measure different things.'
  },
  {
    id: 327,
    url: 'article_20260906_1_overseas_v2.html',
    category: '해외',
    title: '달러 자산으로 눈 돌리는 한국 투자자들: 2026 하반기 미국 부동산 4대 구조 변화와 선별 투자 전략',
    summary: '2026년 하반기 미국 부동산 시장의 4가지 구조 변화를 분석하고, 달러 자산 분산을 노리는 한국 투자자들을 위한 선별적 투자 전략을 제시합니다. 금리 인하 기대와 현실의 간극, 선벨트 인구 이동, 락인 효과, 환헤지 전략이 핵심 키워드입니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-06',
    title_en: 'Korean Investors Turn to Dollar Assets: 4 Structural Changes in US Real Estate for 2H 2026',
    summary_en: 'Analyzes 4 structural changes in the US real estate market for 2H 2026, providing selective investment strategies for Korean investors seeking dollar asset diversification.'
  },
  {
    id: 326,
    url: 'article_20260906_2_column_v2.html',
    category: '칼럼',
    title: '공급 절벽이 온다: 서울 입주 물량 반토막, 전세난과 집값 상방 압력의 불편한 진실',
    summary: '2026년 서울 아파트 입주 물량이 역대 평균의 61% 수준으로 급감하는 공급 절벽이 현실화되고 있습니다. 전세 매물 감소와 매매가 상방 압력의 구조적 원인을 분석하고, 실수요자와 투자자가 취해야 할 합리적 행동 지침을 제시합니다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-06',
    title_en: 'The Supply Cliff Arrives: Seoul Apartment Supply Halved, The Uncomfortable Truth of Jeonse Crisis and Price Pressure',
    summary_en: 'Seoul\'s new apartment supply is dropping to 61% of historical average, making the supply cliff a reality. Analyzes structural causes of declining jeonse availability and upward price pressure.'
  },
  {
    id: 325,
    url: 'article_20260906_1_confirmed-date_v2.html',
    category: '칼럼',
    title: '확정일자 전입신고 차이 \u2014 대항력과 우선변제권 발생 시점',
    summary: '전입신고는 대항력을, 확정일자는 우선변제권을 만든다. 두 권리가 각각 무엇을 보호하는지, 왜 요건을 갖춘 다음 날 오전 0시부터 효력이 생기는지를 주택임대차보호법 조문으로 짚었다. 잔금 당일 근저당이 임차인보다 앞서는 하루의 공백과 그 대응법, 지역별 최우선변제 금액까지 정리했다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-06',
    title_en: 'Fixed Date vs Move-in Report: When Tenant Opposing Power and Priority Repayment Rights Begin',
    summary_en: 'A move-in report creates opposing power; a fixed date creates priority repayment rights. This piece explains what each protects, why both take effect at midnight the following day under Korea Housing Lease Protection Act, the one-day gap that lets a same-day mortgage outrank a tenant, and the regional minimum priority repayment amounts.'
  },
  {
    id: 324,
    url: 'article_20260905_1_redevelopment_v2.html',
    category: '재개발',
    title: '정부, 재건축·재개발 착공까지 손 뻗는다 — 47조 금융지원·동의율 완화의 진짜 속내',
    summary: '정부가 재개발·재건축 관리 범위를 착공까지 확대하고 금융지원을 47조8000억원으로 두 배 늘렸다. 동의율 완화와 2030년 23만4000호 착공 목표까지 — 정책의 실효성과 한계를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-05',
    title_en: 'Government Extends Oversight to Construction Start — Real Intent Behind 47 Trillion Won Support',
    summary_en: 'The government expanded oversight of redevelopment projects to the construction phase, doubling financial support to 47.8 trillion won. Analysis of policy effectiveness and limitations.'
  },
  {
    id: 323,
    url: 'article_20260905_2_investment_v2.html',
    category: '투자',
    title: '경매 낙찰가율 109% vs 95% — 2026년 부동산 \'초양극화\' 시대, 어디에 투자해야 하나',
    summary: '동탄은 감정가의 123%에 낙찰되고 강남 고가 아파트는 95.4%로 조정받는다. 극단적 양극화 시대의 경매 투자 전략과 NPL 시장 기회를 냉정하게 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-05',
    title_en: 'Auction Rate 109% vs 95% — Where to Invest in Korea\'s Ultra-Polarized Real Estate Market 2026',
    summary_en: 'Dongtan apartments close at 123% of assessed value while luxury Seoul properties settle at 95.4%. A cold analysis of auction strategies and NPL opportunities in the polarized market.'
  },
  {
    id: 322,
    url: 'article_20260905_1_vietnam-ownership_v2.html',
    category: '해외',
    title: '베트남 외국인 주택 구매 조건 — 소유권 기간과 취득 지분 제한',
    summary: '베트남 주택법(제27/2023/QH15호) 기준 외국인의 주택 취득 조건을 정리했습니다. 소유권 50년과 1회 연장, 아파트 1개 동 30%·행정단위당 250채 총량 한도, 매입 부대비용 3~6%, 양도 시 2% 총액 과세와 한국 거주자의 외국환·국세청 신고 의무까지 단계별로 해설합니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-05',
    title_en: 'Foreign Ownership of Housing in Vietnam: Term Limits and Quota Caps',
    summary_en: 'How foreigners can buy homes in Vietnam under the Law on Housing 2023: the 50-year ownership term with one renewal, the 30% cap per apartment building and 250-house cap per ward, purchase costs, the 2% transfer tax, and the reporting duties Korean residents owe at home.'
  },
  {
    id: 321,
    url: 'article_20260904_1_policy_v2.html',
    category: '정책',
    title: '서울 전역 토지거래허가구역·투기과열지구 지정…대출 한도 반토막, 2026 부동산 규제 총정리',
    summary: '2026년 부동산 규제의 핵심 변화를 심층 분석합니다. 토지거래허가구역 서울 전역 확대, 주담대 한도 축소, 자금조달 강화까지 실수요자와 투자자가 반드시 알아야 할 정책 변화를 정리했습니다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-04',
    title_en: 'Seoul-wide Land Transaction Permission Zone Designated...Complete Guide to 2026 Real Estate Regulations',
    summary_en: 'An in-depth analysis of 2026 real estate regulation changes including Seoul-wide land transaction permission zones, reduced mortgage limits, and stricter fund sourcing requirements.'
  },
  {
    id: 320,
    url: 'article_20260904_2_subscription_v2.html',
    category: '분양',
    title: '9월 전국 3만3268가구 쏟아지는데 서울은 단 85가구…이 상황에서 청약 당첨 전략은?',
    summary: '2026년 9월 전국 분양 물량 3만3268가구, 그러나 서울은 단 85가구. 극단적인 수급 불균형 속 청약 전략과 수도권 유망 단지를 심층 분석합니다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-04',
    title_en: '33,268 Units Released Nationwide in September but Only 85 in Seoul...What Is the Winning Application Strategy?',
    summary_en: 'With 33,268 apartments released nationwide in September 2026 but only 85 in Seoul, we analyze subscription strategies and promising metropolitan area projects amid extreme supply imbalances.'
  },
  {
    id: 319,
    url: 'article_20260904_1_key-money_v2.html',
    category: '투자',
    title: '상가 권리금 뜻 — 바닥·영업·시설 권리금 차이와 산정 방법',
    summary: '상가 권리금의 법적 정의와 바닥·영업·시설 권리금의 차이를 정리했습니다. 감정평가 실무기준상 유형재산 원가법·무형재산 수익환원법 산정 구조, 임대인의 회수기회 방해 4가지 행위와 3년의 손해배상 청구 기한, 기타소득 8.8% 원천징수까지 해설합니다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-04',
    title_en: 'What Is Key Money in Korean Commercial Leases? Location, Goodwill and Fixture Premiums Explained',
    summary_en: 'A guide to key money (gwolligeum) under Korea\'s Commercial Building Lease Protection Act: the three premium types, how appraisers value tangible and intangible assets, the four landlord acts that obstruct recovery, the three-year damages window, and the 8.8% withholding tax.'
  },
  {
    id: 318,
    url: 'article_20260903_1_column_v2.html',
    category: '칼럼',
    title: '거래는 얼어붙는데 집값은 왜 오르나? 2026년 부동산 시장의 역설을 해부하다',
    summary: '거래 절벽 속에서도 신고가를 경신하는 2026년 한국 부동산 시장. 공급 부족, 대출 규제, 선택적 매수세가 만들어낸 역설의 구조를 전문가 시각으로 해부합니다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-03',
    title_en: 'Why Are Home Prices Rising Despite a Transaction Freeze? Dissecting the 2026 Real Estate Paradox',
    summary_en: 'Despite a severe transaction freeze, Seoul apartment prices continue hitting record highs. We examine the structural paradox created by supply shortages, tightened lending rules, and selective buying demand.'
  },
  {
    id: 317,
    url: 'article_20260903_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 평균 10억 돌파! 수도권-지방 격차 역대 최대… 지금 어디가 진짜 기회인가',
    summary: '2026년 8월 서울 아파트 평균 매매가 10억 3,264만원 돌파. 수도권과 지방의 격차가 사상 최대 수준으로 벌어지는 가운데 지역별 시장 흐름을 심층 분석합니다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-03',
    title_en: 'Seoul Apartment Average Surpasses 1 Billion Won! Metropolitan-Regional Gap Hits Record High',
    summary_en: 'Seoul\'s average apartment price broke 1.03 billion won in August 2026, as the gap between the capital and regional markets widens to historic levels. We analyze where the real opportunities lie.'
  },
  {
    id: 316,
    url: 'article_20260903_1_proportional-rate_v2.html',
    category: '재개발',
    title: '비례율 계산 방법 — 분담금 산정 공식과 무상지분율 차이',
    summary: '정비사업 사업성을 재는 비례율은 (종후자산 − 총사업비) ÷ 종전자산 × 100으로 구한다. 권리가액과 분담금이 도출되는 순서, 무상지분율과의 차이, 비례율 100%의 함정과 타당성 검증 기준까지 정리했다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-03',
    title_en: 'How to Calculate the Proportional Rate in Korean Redevelopment Projects',
    summary_en: 'The proportional rate equals post-project asset value minus total project cost, divided by pre-project asset value. This guide walks through how it converts into each member\'s entitlement value and contribution payment, how it differs from the free-share ratio, and why a figure near 100% can be misleading.'
  },
  {
    id: 315,
    url: 'article_20260902_1_investment_v2.html',
    category: '투자',
    title: '공급 절벽 앞에 선 투자자들 — 지금 당장 담아야 할 단지 vs. 손대면 안 되는 단지 완전 해부',
    summary: '2026년 하반기 수도권 입주물량 역대급 절벽 속, 금리 인하 기대와 정책 규제가 얽힌 시장에서 데이터로 옥석을 가린다. 재건축·역세권 소형 vs. 지방 외곽의 극단적 수익률 분화를 심층 해부한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-02',
    title_en: 'Real Estate Investors at the Supply Cliff — Which Units to Buy vs. Avoid in H2 2026',
    summary_en: 'With record-low new supply in the Seoul metro area, we analyze where to invest and what to avoid as interest rate cuts and policy risks create extreme divergence in returns.'
  },
  {
    id: 314,
    url: 'article_20260902_2_overseas_v2.html',
    category: '해외',
    title: '한국인이 몰리는 미국·일본 부동산의 진짜 속사정 — 환차익까지 잡는 해외투자 완벽 가이드',
    summary: '미국 주택 판매량 14% 증가 전망과 역대급 엔저가 만든 일본 부동산 기회. 세금·환율·법적 규제까지 한국인 투자자를 위한 해외 부동산 실전 전략을 낱낱이 파헤친다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-02',
    title_en: 'The Real Story Behind US and Japan Real Estate — A Complete Overseas Investment Guide for Koreans',
    summary_en: 'With US home sales forecast to rise 14% and Japan property accessible at historically low yen exchange rates, we break down the full overseas investment strategy including taxes, currency risk, and legal hurdles.'
  },
  {
    id: 313,
    url: 'article_20260902_1_no-house-period_v2.html',
    category: '분양',
    title: '무주택기간 산정 방법 \u2014 만 30세 기준일과 세대원 주택 보유 판정',
    summary: '청약 가점 84점 중 32점이 걸린 무주택기간은 만 30세가 되는 날부터 기산하며, 만 30세 이전 혼인 시에는 혼인신고일부터 센다. 판정 단위는 개인이 아니라 무주택세대구성원 전원이며, 소형·저가주택과 60세 이상 직계존속 소유 주택 등 예외 규정도 함께 정리했다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-02',
    title_en: 'How to Calculate the Homeless Period for Korean Housing Subscription Points',
    summary_en: 'The homeless (non-homeowning) period is worth 32 of the 84 total subscription points. It starts on the applicant\'s 30th birthday, or on the marriage registration date if married before 30, and is judged across all household members, with exceptions for small low-priced homes and homes owned by direct ascendants aged 60 or older.'
  },
  {
    id: 312,
    url: 'article_20260901_1_subscription_v2.html',
    category: '분양',
    title: '9월 분양 대전쟁…서울은 29가구, 경기는 8,449가구 쏟아진다',
    summary: '9월 전국 2만2704가구 분양 예정, 서울 일반분양은 단 29가구. 금리 부담 속 브랜드 역세권 단지 쏠림 현상 심화. 가점·자금별 청약 옥석 가리기 전략 총정리.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-01',
    title_en: 'September Subscription War: Seoul Offers Only 29 Units While Gyeonggi Floods with 8,449',
    summary_en: '22,704 units are set to be offered nationwide in September 2026, but Seoul\'s general supply is only 29 units. Analysis of subscription strategies amid high interest rate burdens and brand apartment demand concentration.'
  },
  {
    id: 311,
    url: 'article_20260901_2_redevelopment_v2.html',
    category: '재개발',
    title: '이주비 LTV 70%·처리 10일로…정부 \'속도전\' 재건축 판을 바꾼다',
    summary: '국토부 8·13 대책 후속 정비사업 설명회 개최, 이주비 LTV 40%→70% 확대 건의. 은마·잠실주공5단지 사업시행인가 획득. 재건축 시장 구조적 전환점 심층 분석.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-01',
    title_en: 'LTV 70% for Relocation Loans, 10-Day Processing: Government\'s Redevelopment Speed Battle Changes the Game',
    summary_en: 'Following the 8.13 Housing Supply Policy, the government proposes raising relocation loan LTV from 40% to 70%. Eunma Apartments and Jamsil Jugong 5 receive project implementation approval. In-depth analysis of Korea\'s redevelopment market turning point.'
  },
  {
    id: 310,
    url: 'article_20260901_1_longterm-holding-deduction_v2.html',
    category: '정책',
    title: '장기보유특별공제 계산법 — 보유·거주기간별 공제율과 적용 요건',
    summary: '장기보유특별공제는 양도차익에서 보유기간에 비례한 금액을 빼 주는 제도다. 3년 이상 보유 요건과 표1(최대 30%)·표2(보유 40%+거주 40%, 최대 80%) 공제율, 12억원 초과 고가주택 안분 계산 순서를 정리했다. 2026년 8월 발표된 세제개편안은 2028년 보유 공제를 연 2%로 줄이고 2029년 폐지해 거주 중심으로 전환하겠다고 예고했다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-09-01',
    title_en: 'How to Calculate Korea\'s Long-Term Holding Deduction \u2014 Rates by Holding and Residence Period',
    summary_en: 'The long-term holding special deduction reduces taxable capital gains in proportion to how long a property was held. This piece covers the three-year threshold, Table 1 (up to 30%) and Table 2 (40% holding plus 40% residence, up to 80%), and the apportionment rule for homes above 1.2 billion won. The August 2026 tax reform proposal would cut the holding-based rate to 2% in 2028 and abolish it in 2029, shifting the deduction toward actual residence.'
  },
  {
    id: 309,
    url: 'article_20260831_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 평균가 16억 돌파, 강북 중위가 10억 육박 — \'두 갈래 시장\'의 민낯',
    summary: '세제개편 여파로 강남 매물이 쌓이는 사이 강북은 역대 최고가를 갈아치우며 두 갈래 시장이 선명해지고 있다. 서울 아파트 평균 매매가 16억원 돌파의 의미와 수요자별 대응 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-31',
    title_en: 'Seoul Apartment Average Price Breaks 16 Billion Won — The Reality of a Divided Market',
    summary_en: 'While listings pile up in Gangnam amid tax reform, Gangbuk is hitting record highs, revealing a sharply divided market. We analyze the implications of Seoul\'s average apartment price surpassing 1.6 billion won and strategies for buyers.'
  },
  {
    id: 308,
    url: 'article_20260831_2_policy_v2.html',
    category: '정책',
    title: '세제개편·LTV 강화·스트레스DSR — 2026년 8월 부동산 규제 3중주의 실체',
    summary: '정부가 동시다발적으로 쏟아낸 세제개편·LTV 강화·스트레스DSR 3개 규제의 설계 의도와 시장 반응을 해부한다. 규제가 집값을 잡을 수 있는지, 실수요자는 어떻게 대응해야 하는지 전문가 시각으로 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-31',
    title_en: 'Tax Reform, LTV Tightening, Stress-DSR — The Reality of Korea\'s August 2026 Triple Real Estate Regulation',
    summary_en: 'We dissect the design intent and market reactions to three simultaneous regulations: tax reform, LTV tightening, and stress-DSR. Analysis of whether regulations can contain prices, and how real buyers should respond.'
  },
  {
    id: 307,
    url: 'article_20260831_1_jeonse-ratio_v2.html',
    category: '시장동향',
    title: '전세가율 뜻 — 계산법과 깡통전세 판단 방법',
    summary: '전세가율은 매매가격 대비 전세보증금의 비율이다. 분모에 호가가 아닌 실거래가를 넣고 분자에 선순위 채권최고액을 더해야 실질 위험이 드러난다. HUG 전세보증금반환보증의 담보인정비율 90%와 공시가격 140% 산정에서 나오는 126% 기준, 조회처와 구간별 대응까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-31',
    title_en: 'Jeonse-to-Price Ratio Explained: How to Calculate It and Spot a Risky Lease',
    summary_en: 'The jeonse-to-price ratio divides the deposit by the sale price. Use actual transaction prices, add senior liens, and check HUG guarantee limits: 90 percent of appraised value, or 126 percent of the official assessed price when the 140 percent conversion applies. Updated August 2026.'
  },
  {
    id: 306,
    url: 'article_20260830_1_japan_v2.html',
    category: '해외',
    title: '엔화 약세 끝물인가, 아직 기회인가? 2026년 일본 부동산 한국인 투자 완전 분석',
    summary: '엔저 시대의 막바지 혹은 지속? 도쿄·오사카 중심으로 급증하는 한국인 일본 부동산 투자를 데이터와 현지 시장 분석으로 심층 해부합니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-30',
    title_en: 'Is the Weak Yen Over, or Still an Opportunity? Complete Analysis of Korean Investment in Japanese Real Estate in 2026',
    summary_en: 'The twilight or continuation of the weak yen era? We deeply analyze the surge of Korean investment in Japanese real estate centered on Tokyo and Osaka.'
  },
  {
    id: 305,
    url: 'article_20260830_2_column_v2.html',
    category: '칼럼',
    title: '2026년 하반기 부동산 시장의 민낯 — 양극화·매물잠김·금리 삼중고의 해법',
    summary: '서울 핵심지 vs 지방 격차, 매물잠김 심화, 금리 인상 압박. 2026년 하반기 한국 부동산 시장의 세 가지 핵심 변수를 전문가 관점으로 심층 해부합니다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-30',
    title_en: 'The Raw Truth of the 2026 H2 Real Estate Market — Triple Woes of Polarization, Inventory Lock, and Rate Hikes',
    summary_en: 'Seoul core vs. regional gap, deepening inventory lock, rate hike pressure. Three key variables of Korea\'s H2 2026 real estate market analyzed from an expert perspective.'
  },
  {
    id: 304,
    url: 'article_20260830_1_property-tax_v2.html',
    category: '칼럼',
    title: '재산세 부과기준 — 과세표준 계산법과 납부시기 정리',
    summary: '재산세는 6월 1일 소유자에게 그해 전액이 부과된다. 공시가격에 공정시장가액비율(1세대 1주택 43~45%, 그 밖 60%)을 곱해 과세표준을 만들고 0.1~0.4% 표준세율 또는 공시가격 9억원 이하 1세대 1주택 특례세율 0.05~0.35%를 적용한다. 도시지역분 0.14%와 지방교육세 20%, 7월·9월 납기와 분할납부 기준까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-30',
    title_en: 'Korean Property Tax Basics: How the Tax Base Is Calculated and When to Pay',
    summary_en: 'Property tax in Korea falls on whoever owns the property on June 1. The base is the published price times a fair market ratio (43-45% for single-home households, 60% otherwise), taxed at 0.1-0.4% or a reduced 0.05-0.35% for single-home households under 900 million won, plus a 0.14% urban levy and a 20% local education tax, billed in July and September.'
  },
  {
    id: 303,
    url: 'article_20260829_1_redevelopment_v2.html',
    category: '재개발',
    title: '서울 재건축의 대역전극: 은마·잠실5단지 사업 가속화, 강남권 정비사업 \'판도 바뀐다\'',
    summary: '2026년 서울 강남권 재건축이 속도를 내고 있다. 은마아파트와 잠실주공5단지가 사업시행계획 인가를 받으며 2028년 착공을 향해 달리는 가운데, 압구정·목동 등 서울 주요 정비사업장이 오세훈표 신속 처리 시스템 아래 잇달아 인허가 문턱을 넘고 있다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-29',
    title_en: 'Seoul Redevelopment Reversal: Eunma and Jamsil 5 Accelerate, Gangnam Projects Game-Changing',
    summary_en: 'Seoul Gangnam redevelopment is gaining momentum in 2026. Eunma Apartments and Jamsil Jugong 5 have received project approvals targeting 2028 groundbreaking, while Apgujeong and Mokdong projects clear approval hurdles under the fast-track system.'
  },
  {
    id: 302,
    url: 'article_20260829_2_investment_v2.html',
    category: '투자',
    title: '대출 벽 앞에서 살아남기: 스트레스 DSR 3단계 시대, 부동산 투자자의 새로운 생존법',
    summary: '스트레스 DSR 3단계 시행으로 수도권 대출 한도가 대폭 줄어든 2026년 하반기, 갭투자는 더욱 어려워졌고 투자자들의 전략도 달라지고 있다. 부동산 시장에서 살아남으려면 현금 흐름 관리와 실수요 기반 접근이 핵심이다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-29',
    title_en: 'Surviving the Loan Wall: New Survival Strategies for Real Estate Investors in the Stress DSR Phase 3 Era',
    summary_en: 'With Stress DSR Phase 3 slashing loan limits in Seoul metro in H2 2026, gap investing has become increasingly difficult. Cash flow management and owner-occupier approaches are now key to surviving the real estate market.'
  },
  {
    id: 301,
    url: 'article_20260829_1_overseas-capital-gains-tax_v2.html',
    category: '해외',
    title: '해외부동산 양도소득세 계산법 — 세율·기본공제와 신고기한 정리',
    summary: '국외 부동산을 팔면 국내 부동산 세금 상식이 대부분 통하지 않는다. 소득세법 제118조의2의 5년 거주 요건, 장기보유특별공제와 1세대 1주택 비과세 배제, 기본세율 6~45% 적용, 연 250만원 양도소득기본공제를 정리했다. 취득·양도 시점에 각각 다른 기준환율이 적용되는 구조와 외국납부세액공제 두 가지 방식, 예정신고 없이 이듬해 5월에 하는 확정신고 기한까지 2026년 8월 기준으로 담았다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-29',
    title_en: 'Korean Capital Gains Tax on Overseas Property: Rates, Deductions and Filing Deadline',
    summary_en: 'Selling property abroad follows a different formula from domestic real estate in Korea. This guide covers the five-year residency requirement under Income Tax Act Article 118-2, the exclusion of the long-term holding deduction and the one-house exemption, the 6-45 percent basic tax rates, the annual KRW 2.5 million basic deduction, how separate exchange rates apply at acquisition and disposal, the two foreign tax credit methods, and the May final filing deadline with no interim return.'
  },
  {
    id: 300,
    url: 'article_20260828_1_policy_v2.html',
    category: '정책',
    title: '수도권 주담대 한도 \'반토막\'·스트레스 DSR 3단계 시대… 지금 대출받으면 얼마나 줄어드나?',
    summary: '2026년 8월 스트레스 DSR 3단계 시행으로 수도권 주담대 한도가 대폭 축소됐다. 25억 초과 주택은 최대 2억 원만 대출 가능하며, 가계부채/GDP 80% 목표를 향한 정부의 고강도 규제 기조가 지속된다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-28',
    title_en: 'Seoul Mortgage Limits Slashed — Stress DSR Phase 3 Era: How Much Less Can You Borrow Now?',
    summary_en: 'Stress DSR Phase 3 took effect in July 2026, drastically cutting mortgage limits in the capital region. Properties above 2.5 billion won are now capped at 200 million won in loans as the government pursues its household debt reduction target.'
  },
  {
    id: 299,
    url: 'article_20260828_2_subscription_v2.html',
    category: '분양',
    title: '비수기에도 4만 가구 쏟아진다… 서울 분양가 44% 급등 시대, 청약 \'옥석 가리기\' 완전 가이드',
    summary: '2026년 8월 전국 4만 가구 분양 물량이 쏟아지는 가운데, 서울 3.3㎡당 분양가는 2년 새 44% 급등했다. 수도권에 물량이 집중되고 청약 양극화가 심화되는 시장에서 옥석을 가리는 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-28',
    title_en: 'Nearly 40,000 Units Hit the Market Even in Off-Season — Complete Guide to Picking Winners as Seoul Prices Surge 44%',
    summary_en: 'Nearly 40,000 apartment units are set for launch in August 2026 despite the off-season, while Seoul per-unit construction price has surged 44% in two years. We provide a strategic guide for navigating the polarized subscription market.'
  },
  {
    id: 298,
    url: 'article_20260828_1_registry-certificate_v2.html',
    category: '투자',
    title: '등기부등본 보는법 — 갑구·을구 차이와 근저당 채권최고액 계산',
    summary: '등기사항전부증명서는 표제부·갑구·을구 세 칸이 각각 다른 질문에 답한다. 부동산등기규칙 제13조가 정한 기재 항목과 갑구의 압류·가압류·가처분을 읽는 순서를 정리했다. 민법 제357조 근저당의 채권최고액에서 실제 대출 잔액을 역산하는 방법과 인터넷등기소 열람 700원·발급 1,000원 수수료 기준을 2026년 8월 기준으로 짚었다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-28',
    title_en: 'How to Read a Korean Property Register: Gap-gu vs Eul-gu and Calculating the Maximum Claim Amount',
    summary_en: 'A Korean property register (deunggi certificate) is split into three sections that each answer a different question. This guide explains what Registry Rule Art. 13 requires in each section, how to spot seizures and injunctions in Gap-gu, how to back out the actual loan balance from the maximum claim amount under Civil Act Art. 357, and the current viewing and issuance fees as of August 2026.'
  },

  {
    id: 297,
    url: 'article_20260827_1_column_v2.html',
    category: '칼럼',
    title: '강남은 빠지는데 강북은 오른다 — 2026년 8월 서울 부동산 역설의 해부',
    summary: '2026년 8월 서울 아파트 시장은 강남·서초 하락과 강북 외곽 상승이 동시에 나타나는 역설적 구조를 보이고 있다. 토지거래허가구역 확대와 대출 규제 강화가 고가 지역 수요를 억누르면서, 실수요자들이 저렴한 외곽으로 이동하는 풍선효과가 뚜렷하다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-27',
    title_en: 'Gangnam Falls, Gangbuk Rises — Dissecting the August 2026 Seoul Real Estate Paradox',
    summary_en: 'Seoul\'s August 2026 apartment market shows a paradoxical structure where Gangnam falls while Gangbuk rises. As land transaction permit zones expand and loan regulations tighten, real buyers are moving to affordable outer areas creating a clear balloon effect.'
  },
  {
    id: 296,
    url: 'article_20260827_2_market_v2.html',
    category: '시장동향',
    title: 'KB도 인정한 서울 1.14% 상승 — 2026년 8월 수도권 아파트 시장 완전 해부',
    summary: '2026년 8월 서울 아파트 가격이 KB 기준 1.14% 상승하며 경기 남부도 강세를 보이고 있다. 수도권 분양전망지수는 14p 하락해 공급 절벽 우려가 고조되는 가운데, 전세가 상승과 입주물량 감소가 맞물려 중장기 가격 지지력을 높이고 있다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-27',
    title_en: 'Seoul Up 1.14% — Full Anatomy of the August 2026 Seoul Metropolitan Apartment Market',
    summary_en: 'Seoul apartment prices rose 1.14% in August per KB data with southern Gyeonggi maintaining strong momentum. The metropolitan sales outlook index dropped 14 points, but rising rents and falling new supply are strengthening mid-to-long-term price support.'
  },
  {
    id: 295,
    url: 'article_20260827_1_right-calculation-date_v2.html',
    category: '재개발',
    title: '권리산정기준일 뜻 \u2014 지분 쪼개기 유형과 분양자격 판단 시점',
    summary: '권리산정기준일은 정비사업에서 새 아파트를 분양받을 자격을 판정하는 날짜다. 도시정비법 제77조가 정한 네 가지 소유자 증가 행위와, 기준일 이후 매매는 자격이 승계되지만 기준일 이후 신축은 제한된다는 차이, 서울 신속통합기획 일괄 지정 사례를 정리했다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-27',
    title_en: 'What the Rights Assessment Date Means: Share-Splitting Types and When Sale Eligibility Is Judged',
    summary_en: 'In Korean redevelopment, the rights assessment date decides who qualifies for a new apartment unit. This guide covers the four ownership-increasing acts listed in Article 77, why buying an existing unit after the date still transfers eligibility while newly built units do not, and Seoul fast-track designation cases.'
  },
  {
    id: 294,
    url: 'article_20260826_1_investment_v2.html',
    category: '투자',
    title: '공급절벽·금리인하 기대 속 투자 생존법…2026년 하반기 부동산 옥석 가리기 전략',
    summary: '2026년 하반기 부동산 시장은 공급 절벽과 금리 인하 기대가 맞물리며 양극화가 심화되고 있다. 수도권 핵심지와 지방의 격차가 벌어지는 지금, 개별 매물 분석과 세제 리스크 관리를 통해 옥석을 가려야 한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-26',
    title_en: 'Survival Guide for Real Estate Investment in H2 2026: Identifying Quality Assets Amid Supply Shortage and Rate Cut Expectations',
    summary_en: 'Korea\'s H2 2026 real estate market is polarizing sharply as supply shortages and rate cut expectations collide. Investors must screen individual properties and manage tax risks to find genuine opportunities.'
  },
  {
    id: 293,
    url: 'article_20260826_2_overseas_v2.html',
    category: '해외',
    title: '엔화 159엔 시대, 도쿄 vs 동남아…한국인 해외부동산 투자 최적 전략',
    summary: '엔화 약세와 일본은행 정책 정상화 가능성이 교차하는 2026년, 도쿄 부동산과 동남아 신흥국 투자 중 어떤 선택이 한국인에게 유리한가. 수익률·환율·법적 리스크를 종합 분석한 해외부동산 가이드.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-26',
    title_en: 'Yen at 159: Tokyo vs Southeast Asia — The Optimal Overseas Real Estate Strategy for Korean Investors',
    summary_en: 'As yen weakness and potential BOJ policy normalization intersect in 2026, this guide analyzes Tokyo vs Southeast Asian property markets, comparing yields, currency risks, and legal constraints for Korean investors.'
  },
  {
    id: 292,
    url: 'article_20260826_1_subscription-deposit_v2.html',
    category: '분양',
    title: '청약통장 예치금 얼마 \u2014 지역별\u00b7면적별 금액과 1순위 인정 시점',
    summary: '민영주택 청약예치기준금액을 지역\u00b7면적별로 정리했다. 서울\u00b7부산 85\u33a1 이하 300만원부터 모든 면적 1,500만원까지, 예치금이 인정되는 시점과 거주지 판단 기준, 국민주택과의 차이를 함께 짚는다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-26',
    title_en: 'How Much Must Be in Your Housing Subscription Account: Deposit Standards by Region and Unit Size',
    summary_en: 'A breakdown of Korea\u2019s statutory deposit requirements for private housing subscriptions, from 3 million KRW for units under 85 square meters in Seoul and Busan to 15 million KRW for unrestricted size, plus how residency and timing are judged.'
  },
  {
    id: 291,
    url: 'article_20260825_1_subscription_v2.html',
    category: '분양',
    title: '8월 전국 2.8만 가구 쏟아진다... 수도권 80% 집중, 지금 청약 넣어도 될까?',
    summary: '8월 전국 2만8015가구 분양 예정, 수도권이 80%를 차지한다. 특별공급 경쟁 양극화와 DSR 규제 속에서 청약 전략을 어떻게 세워야 할지 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-25',
    title_en: '28,000 Units Hit the Market in August... 80% in Metro Area, Is Now the Time to Apply?',
    summary_en: '28,015 housing units are set for subscription in August 2026, with 80% concentrated in the Seoul metropolitan area. This analysis covers optimal subscription strategies amid fierce competition and lending restrictions.'
  },
  {
    id: 290,
    url: 'article_20260825_2_redevelopment_v2.html',
    category: '재개발',
    title: '서울 85개 구역 8만5천 호 \'신속착공\'... 조합설립 245일 빨라진다, 지금 매수 타이밍인가',
    summary: '서울시가 3년간 85개 구역 8만5000가구 신속착공을 선언하고, 조합설립 기간을 245일 단축하는 제도 개편을 단행했다. 정비사업 투자 기회와 리스크를 단계별로 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-25',
    title_en: 'Seoul\'s 85 Districts to Fast-Track 85,000 Units — Cooperative Formation Now 245 Days Faster',
    summary_en: 'Seoul has announced rapid construction for 85,000 housing units across 85 districts over three years, cutting cooperative formation time by 245 days. We analyze investment opportunities and risks by project stage.'
  },
  {
    id: 289,
    url: 'article_20260825_1_temporary-two-house_v2.html',
    category: '정책',
    title: '일시적 2주택 비과세 요건 — 종전주택 처분기한과 취득 시점 정리',
    summary: '이사 과정에서 잠시 두 채가 되는 구간을 세법은 다주택으로 보지 않는다. 소득세법 시행령 제155조 제1항이 요구하는 세 가지 요건과 3년 처분기한의 기산일, 2023년 1월 12일 일원화 경위, 취득세·종합부동산세가 별도로 판단되는 이유를 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-25',
    title_en: 'Temporary Two-Home CGT Exemption Requirements — Disposal Deadline and Acquisition Timing Explained',
    summary_en: 'Korean tax law does not treat the brief overlap during a move as multi-home ownership. This guide explains the three requirements under Enforcement Decree of the Income Tax Act Article 155(1), how the three-year disposal deadline is counted, the January 12, 2023 unification, and why acquisition tax and comprehensive real estate tax are judged separately.'
  },
  {
    id: 288,
    url: 'article_20260824_1_market_v2.html',
    category: '시장동향',
    title: '"지금 안 사면 못 산다"…서울 아파트 평균가 첫 16억 돌파, 강북 중위가도 10억 넘었다 — 중산층 주거 위기 현실화',
    summary: '2026년 8월 서울 아파트 평균 매매가격이 사상 처음으로 16억원을 돌파했다. 강북 14개구 중위가격도 10억원을 넘기며 서울 전 지역의 고가화가 가속되고 있다. 무주택 중산층의 서울 내 자가 진입 기회는 사실상 사라지고 있다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-24',
    title_en: 'Seoul Apartment Average Price Breaks 16 Billion Won for First Time — Middle-Class Housing Crisis Becomes Reality',
    summary_en: 'In August 2026, the average Seoul apartment price surpassed 1.6 billion won for the first time. Gangbuk median also broke 1 billion won. Opportunities for middle-class homebuyers to enter Seoul are virtually disappearing.'
  },
  {
    id: 287,
    url: 'article_20260824_2_policy_v2.html',
    category: '정책',
    title: '스트레스 DSR 3단계·LTV 고강도 규제 임박…"대출 절벽" 앞에서 진짜 무주택자가 더 힘들다',
    summary: '2026년 하반기 스트레스 DSR 3단계 시행과 고가주택 LTV 한도 축소가 맞물리며 대출 환경이 급변한다. 정부의 가계부채 관리 의도와 달리 실수요 무주택자가 시장 진입에서 더 큰 타격을 받는 정책 역설이 심화되고 있다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-24',
    title_en: 'Stress DSR Phase 3 & Strict LTV Regulations Imminent — True Homebuyers Hit Hardest by Loan Cliff',
    summary_en: 'As Stress DSR Phase 3 implementation and tighter LTV caps on high-value homes converge, Korea\'s loan market faces structural disruption. The policy paradox deepens as genuine homebuyers bear the greatest burden.'
  },
  {
    id: 286,
    url: 'article_20260824_1_exclusive-area_v2.html',
    category: '시장동향',
    title: '전용면적 공급면적 차이 \u2014 계약면적\u00b7실평수 계산법과 전용률 뜻',
    summary: '같은 집을 두고 84\u33a1, 112\u33a1, 34평이라는 세 숫자가 동시에 쓰인다. 전용면적\u00b7주거공용면적\u00b7공급면적\u00b7계약면적\u00b7서비스면적이 각각 무엇을 세는지, 전용률은 어떻게 계산하는지, 발코니가 왜 면적에서 빠지는지, 85\u33a1라는 선이 세금과 청약에서 무엇을 바꾸는지를 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-24',
    title_en: 'Exclusive vs Supply Area in Korean Housing: Contract Area, Pyeong Conversion and Exclusive Ratio',
    summary_en: 'One apartment is described as 84 sqm, 112 sqm and 34 pyeong at the same time. This guide explains exclusive area, common area, supply area, contract area and service area, how to compute the exclusive ratio, why balconies are excluded up to 1.5m, and what the 85 sqm line changes for tax and housing subscription, as of August 2026.'
  },
  {
    id: 285,
    url: 'article_20260823_1_overseas_v2.html',
    category: '해외',
    title: '엔저의 끝은 어디인가? 일본·미국 부동산 투자, 지금 사도 되는가',
    summary: '2026년 해외 부동산 투자의 핵심 쟁점 — 엔저 수혜가 끝나가는 일본 시장과 트럼프 관세로 흔들리는 미국 주택시장을 동시에 점검한다. 임대 수익률 중심의 전략 전환과 숨은 비용을 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-23',
    title_en: 'Where Does Yen Weakness End? Should You Buy Japanese or US Real Estate Now?',
    summary_en: 'A comprehensive look at the key issues for overseas real estate investment in 2026 — examining the Japanese market as yen-weakness benefits fade and the US housing market rattled by Trump tariffs.'
  },
  {
    id: 284,
    url: 'article_20260823_2_column_v2.html',
    category: '칼럼',
    title: '\'강남은 오르고 지방은 죽는다\' — 부동산 양극화, 이제 구조적 문제다',
    summary: '2026년 부동산 양극화는 사이클이 아닌 구조다. 수도권 +1.79% vs 지방 +0.20%의 9배 격차, 인구·산업·인프라 삼중 집중이 만든 구조적 양극화를 심층 해부한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-23',
    title_en: '\'Gangnam Rises While the Provinces Die\' — Korea\'s Real Estate Polarization is Now Structural',
    summary_en: 'Korea\'s 2026 real estate polarization is no longer a cycle — it is a structural problem. A 9-fold gap between Seoul (+1.79%) and provinces (+0.20%) driven by triple concentration of population, industry, and infrastructure.'
  },
  {
    id: 283,
    url: 'article_20260823_1_brokerage-fee_v2.html',
    category: '칼럼',
    title: '중개보수 요율표 \u2014 매매\u00b7임대차 구간별 상한과 계산 방법',
    summary: '중개보수는 정가가 아니라 상한요율 안에서 협의하는 금액이다. 주택 매매\u00b7임대차 구간별 상한요율과 한도액, 월세 환산식, 분양권 거래금액 산정, 오피스텔 요건, 부가가치세와 실비, 한도 초과분 반환 근거까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-23',
    title_en: 'Korean Real Estate Brokerage Fee Rate Table: Caps and Calculation by Price Bracket',
    summary_en: 'Brokerage fees in Korea are capped, not fixed. This guide covers the statutory ceiling rates for sales and leases by price bracket, monthly-rent conversion, officetel requirements, VAT, and how to recover overpaid fees, as of August 2026.'
  },
  {
    id: 282,
    url: 'article_20260822_1_redevelopment_v2.html',
    category: '재개발',
    title: '1기 신도시 재건축 \'속도전\' 돌입… 노후계획도시정비법 개정이 바꾸는 판',
    summary: '노후계획도시정비법 개정안이 2026년 8월 4일 시행되며 1기 신도시 재건축이 본격 가속화됐다. 예비사업시행자 확대, 동의서 간소화, 분당 선도지구 4곳 동시 진행… 제도는 열렸다, 선택은 냉정하게 해야 할 때다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-22',
    title_en: '1st-Gen New Town Reconstruction Accelerates: How the Revised Urban Improvement Act Changes the Game',
    summary_en: 'The revised Aged Planned Urban Improvement Act, effective August 4, 2026, accelerates 1st-generation new town reconstruction. With pre-developer system expansion and consent simplification, the gate is open — but smart selection is key.'
  },
  {
    id: 281,
    url: 'article_20260822_2_investment_v2.html',
    category: '투자',
    title: '갭투자의 달콤한 유혹 vs. 냉각된 경매 시장… 2026년 하반기 부동산 투자 생존법',
    summary: '경매 낙찰가율 하락, 갭투자 리스크 확대, 보유세 현실화… 2026년 하반기 부동산 투자 환경이 달라졌다. 과거의 공식은 통하지 않는다. 3R 전략으로 살아남는 투자자의 방정식을 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-22',
    title_en: 'Gap Investment vs. Cooling Auction Market: How to Survive Korea\'s Real Estate in H2 2026',
    summary_en: 'With auction yields falling and gap investment risks rising, the old playbook is obsolete. We analyze the 3R survival strategy — Reduce, Relocate, Rebuild — for Korean real estate investors in the second half of 2026.'
  },
  {
    id: 280,
    url: 'article_20260822_1_foreign-tax-credit_v2.html',
    category: '해외',
    title: '외국납부세액공제 한도 계산 방법 — 임대소득 이중과세 조정과 이월 기간',
    summary: '국외 주택의 월세와 매각 차익은 현지에서 한 번, 한국에서 또 한 번 과세된다. 공제 한도 계산식(산출세액 × 국외소득 비율)과 국가별 구분 계산, 10년 이월공제, 신청서·증빙과 해외부동산 명세서 제출 의무를 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-22',
    title_en: 'Foreign Tax Credit Limit: How Korea Offsets Double Taxation on Overseas Rental Income',
    summary_en: 'Rental income and capital gains from property abroad are taxed twice — once locally, once in Korea. This guide explains the credit limit formula, per-country calculation, the 10-year carryforward, and the filing and reporting duties that come with it.'
  },
  {
    id: 279,
    url: 'article_20260821_1_policy_v2.html',
    category: '정책',
    title: '초고가주택 종부세 최대 2배… \'보유세 혁명\'이 불러올 부동산 지각변동',
    summary: '2026년 세제개편안으로 시가 40억 원 초과 주택의 종부세율이 2028년까지 최대 2배 인상된다. 보유공제의 거주공제 전환이라는 패러다임 변화가 강남 부동산 시장에 어떤 파장을 일으킬지 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-21',
    title_en: 'Property Tax Revolution: Up to 2x Hike on Ultra-Premium Homes and What It Means for Korean Real Estate',
    summary_en: 'The 2026 tax reform raises comprehensive real estate holding taxes by up to 2x for homes valued above 4 billion KRW by 2028. The shift from ownership deductions to residency deductions marks a paradigm change for the Korean property market.'
  },
  {
    id: 278,
    url: 'article_20260821_2_subscription_v2.html',
    category: '분양',
    title: '8월 수도권 2.8만 가구 쏟아진다… 반포디에이치클래스트 1,832가구 \'역대급 로또청약\' 어떻게 준비하나',
    summary: '2026년 8월 수도권에만 2만2천 가구 분양 예정, 강남 재건축 역대 최대 단지 반포디에이치클래스트의 일반분양 1,832가구까지 쏟아진다. 청약 전략부터 가점 기준, 경기·인천 틈새 단지까지 완전 가이드.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-21',
    title_en: '28,000 Units Hit Seoul Metro in August: How to Win the \'Lottery Subscription\' at Banpo DH Classtre',
    summary_en: 'August 2026 sees a record 28,000 apartment units listed in the Seoul metro area. The article provides a complete guide on the Banpo DH Classtre mega-subscription and alternative strategies for buyers with lower priority scores.'
  },
  {
    id: 277,
    url: 'article_20260821_1_rental-business-registration_v2.html',
    category: '투자',
    title: '임대사업자 등록 조건 — 의무임대기간과 세제 혜택 기준 정리',
    summary: '임대사업자 등록은 6년 단기와 10년 장기 두 갈래로 나뉜다. 등록 요건과 신청 순서, 취득세·재산세·종합부동산세·임대소득세·양도소득세 감면의 면적·가액 기준, 임대료 5% 증액 제한과 과태료까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-21',
    title_en: 'Registering as a Rental Housing Business in Korea: Requirements, Mandatory Lease Periods, and Tax Benefits',
    summary_en: 'Korea\'s rental housing registration splits into a 6-year short-term and a 10-year long-term track. This guide covers eligibility, the two-step filing process, and the size and value thresholds behind acquisition, property, comprehensive real estate, rental income and capital gains tax relief, as of August 2026.'
  },
  {
    id: 276,
    url: 'article_20260820_1_column_v2.html',
    category: '칼럼',
    title: '2026년 하반기, 집값은 \'양극화\'로 간다 — 세제·금리·공급이 만드는 세 갈래 시장',
    summary: '세제 개편·공급 절벽·금리 변동이 맞물리며 강남 관망·강북 실수요·지방 차별화라는 세 갈래 시장이 형성되고 있다. 지금 시장의 구조를 해부하고 합리적인 판단 기준을 제시한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-20',
    title_en: 'H2 2026: The Housing Market Splits Three Ways — Tax Reform, Supply Cliff, and Interest Rates',
    summary_en: 'As tax reform, supply shortages, and rate changes converge, South Korea\'s real estate market is splitting into three distinct tracks. This column analyzes the structural divide and offers guidance for buyers and investors.'
  },
  {
    id: 275,
    url: 'article_20260820_2_market_v2.html',
    category: '시장동향',
    title: '강남은 주춤, 강북은 불 붙었다 — 8월 서울 아파트 시장 온도차 리포트',
    summary: '8월 서울 아파트 주간 0.21% 상승 속, 강북 14개 구는 0.36% 강세인 반면 강남구는 0.01%에 그쳤다. 세제 개편이 촉발한 강남 관망·강북 실수요 시장 분화의 실체를 데이터로 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-20',
    title_en: 'Gangnam Cools, Gangbuk Heats Up — August Seoul Apartment Market Temperature Gap Report',
    summary_en: 'Seoul apartments rose 0.21% weekly in August, but Gangbuk surged 0.36% while Gangnam barely moved at 0.01%. This report analyzes the structural market split driven by tax reform.'
  },
  {
    id: 274,
    url: 'article_20260820_1_proportion-rate_v2.html',
    category: '재개발',
    title: '비례율 계산법 — 권리가액·분담금 산정 공식과 100% 기준',
    summary: '비례율은 (종후자산평가액 − 총사업비) ÷ 종전자산평가액으로 구한다. 세 항목이 각각 무엇을 뜻하는지, 권리가액과 분담금이 어떤 순서로 이어지는지, 100%라는 기준선이 실제로 무엇을 의미하고 무엇을 의미하지 않는지를 숫자 예시로 정리했다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-20',
    title_en: 'How to Calculate the Proportion Rate — The Formula Behind Entitlement Value and Owner Contributions',
    summary_en: 'Korea\'s redevelopment proportion rate is (post-project asset value minus total project cost) divided by pre-project asset value. This guide breaks down each of the three terms, walks the arithmetic through to entitlement value and the owner contribution, and explains what the 100% benchmark does and does not mean.'
  },
  {
    id: 273,
    url: 'article_20260819_1_resubscription-restriction_v2.html',
    category: '분양',
    title: '재당첨 제한 기간 — 규제지역 여부와 공급유형별 적용 기준',
    summary: '한 번 당첨되면 세대 전원이 최대 10년간 다시 당첨될 수 없다. 주택공급에 관한 규칙 제54조를 기준으로 당첨된 주택의 구분별 제한 기간과 규제지역 여부에 따른 차이, 1순위 제한·부적격 제한과의 구분, 혼인 전 이력 특례를 정리했다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-19',
    title_en: 'Re-Winning Restriction Periods — How Regulated-Area Status and Housing Type Set the Ban',
    summary_en: 'One subscription win can bar an entire household from winning again for up to 10 years. Under Article 54 of the Housing Supply Rules, this guide sorts out the ban periods by housing type, how regulated-area designation changes them, how they differ from the 5-year first-priority ban and disqualification penalties, and the pre-marriage exemption.'
  },
  {
    id: 272,
    url: 'article_20260818_1_subscription_v2.html',
    category: '분양',
    title: '당첨되면 수십억 차익? 8월 분양 대전 — 반디클·수도권 2.8만 가구, 청약 전략 완전 해부',
    summary: '2026년 8월 전국 2만8015가구 분양, 수도권 80% 집중. 반포 디에이치 클래스트(반디클) 청약 전략과 특공 옥석 가리기를 심층 해부합니다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-18',
    title_en: 'Tens of Billions in Profit? August Subscription Showdown — 28,000 Units in Seoul Metro, Full Strategy Guide',
    summary_en: '28,015 housing units set for subscription across Korea in August 2026, with 80% concentrated in the Seoul metro area. A deep dive into the DiEH Classtre (Bandikl) strategy and special-supply opportunities.'
  },
  {
    id: 271,
    url: 'article_20260818_2_reconstruction_v2.html',
    category: '재개발',
    title: '8·13 공급대책 해부 — 재건축 85,000가구 조기 착공 선언, 규제 완화의 실체와 한계',
    summary: '정부 8·13 대책으로 재건축 조합설립 동의율 완화·착공 단축·취득세 감면이 패키지로 제공됐지만, 용적률 상향이 빠져 사업성 개선은 미흡하다는 평가가 나옵니다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-18',
    title_en: 'Dissecting the 8·13 Supply Plan — 85,000 Early Construction Pledge: Substance and Limits of Deregulation',
    summary_en: 'The government\'s Aug 13 real-estate supply plan eases union-establishment consent thresholds and offers tax breaks for reconstruction projects, but critics say the omission of FAR increases leaves the core profitability problem unsolved.'
  },
  {
    id: 270,
    url: 'article_20260818_1_land-transaction-permit_v2.html',
    category: '정책',
    title: '토지거래허가구역 매매 절차 — 허가 대상 기준과 실거주 의무 조건 정리',
    summary: '허가구역 안에서는 계약 전에 관청의 허가를 먼저 받아야 하고, 허가 없이 맺은 계약은 효력이 없다. 허가 대상이 되는 기준면적과 공동 신청 절차, 처리기간 15일, 허가 후 4개월 이내 입주·2년 거주 의무와 2026년 유예 확대 내용, 위반 시 이행강제금 기준을 법 조문과 지정 현황으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-18',
    title_en: 'Land Transaction Permit Zones: Purchase Procedure, Eligibility Criteria and Residency Obligations',
    summary_en: 'Inside a designated permit zone, a sale contract requires prior approval from the local authority and is void without it. This guide covers the area thresholds that trigger the requirement, the joint application procedure and its 15-day statutory processing period, the four-month move-in and two-year residency obligations, the 2026 deferral expansion, and the enforcement fines for breaching the stated purpose.'
  },
  {
    id: 269,
    url: 'article_20260817_1_market_v2.html',
    category: '시장동향',
    title: '세제개편 쇼크, 강남·서초 3개월만에 하락전환…중랑·성북은 연일 신고가 [서울 아파트 양극화 리포트]',
    summary: '2026년 8월 세제개편안 발표 이후 강남·서초구가 3개월만에 하락 전환한 반면, 중랑·성북구 등 서울 외곽은 급등하며 양극화가 심화되고 있다. 분양전망지수도 수도권 기준 14포인트 급락해 공급 심리 위축이 우려된다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-17',
    title_en: 'Tax Reform Shock: Gangnam/Seocho Turns Negative for First Time in 3 Months as Seoul Apartment Market Bifurcates',
    summary_en: 'Following Korea\'s 2026 tax reform, Gangnam and Seocho districts dropped for the first time in 3 months while outer Seoul surged. Housing subscription outlook index plunged 14 points in the metro area.'
  },
  {
    id: 268,
    url: 'article_20260817_2_policy_v2.html',
    category: '정책',
    title: '종부세 면제·양도세 전면 개편…2026 세제개편안 완벽 해부, 내 아파트는 혜택인가 폭탄인가?',
    summary: '2026년 8월 3일 발표된 세제개편안은 종부세 실거주 이원화(시가 20억 이하 면제)와 장기보유특별공제를 2029년부터 거주기간 기준으로 전환한다. 수혜자와 피해자를 유형별로 명확히 분석했다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-17',
    title_en: '2026 Korea Real Estate Tax Overhaul: From Property Count to Owner-Occupancy — Who Benefits and Who Gets Hit?',
    summary_en: 'Korea\'s 2026 tax reform shifts comprehensive real estate tax and capital gains tax from property count to actual residency. Analysis covers who benefits (owner-occupiers under 2B KRW) and who gets hit (non-resident investors, high-value holdings).'
  },
  {
    id: 267,
    url: 'article_20260817_1_official-price_v2.html',
    category: '시장동향',
    title: '공시가격 산정 기준 — 현실화율 계산법과 열람·이의신청 기간 정리',
    summary: '공시가격은 매년 1월 1일을 기준으로 한국부동산원 조사와 중앙부동산가격공시위원회 심의를 거쳐 결정된다. 현실화율 계산 공식과 2026년 확정 변동률, 열람·의견제출·이의신청 기간을 정리했다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-17',
    title_en: 'How Korea Sets Official Property Prices: Realization Rate Formula and Appeal Deadlines',
    summary_en: 'Korea\'s official property price is set each year as of January 1 by KREB survey and central committee review. This guide explains the realization-rate formula, the confirmed 2026 change rate, and the public-review and appeal windows.'
  },
  {
    id: 266,
    url: 'article_20260816_1_overseas_v2.html',
    category: '해외',
    title: '엔저·달러 강세 시대, 일본 vs 미국 부동산 — 한국인 투자자의 최적 선택은?',
    summary: '2026년 엔화 약세와 미국 금리 안정화가 맞물리면서 한국인 해외 부동산 투자의 최적 타이밍이 도래했다. 도쿄 소형 아파트 vs 미국 선벨트 도시, 수익률·리스크·환차익을 완전 비교 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-16',
    title_en: 'Japan vs US Real Estate in an Era of Weak Yen and Strong Dollar — What\'s the Best Choice for Korean Investors?',
    summary_en: 'With the weak yen and stabilizing US interest rates in 2026, the optimal timing for Korean investors to enter overseas real estate markets has arrived. A complete comparative analysis of Tokyo small apartments vs US Sun Belt cities.'
  },
  {
    id: 265,
    url: 'article_20260816_2_column_v2.html',
    category: '칼럼',
    title: '공급 쇼크·금리 동결의 역설 — 서울 부동산, 지금 어디쯤 왔나',
    summary: '서울 아파트 입주 물량이 전년 대비 31% 급감하는 공급 쇼크 속에서도 기준금리 2.50% 동결과 DSR 규제가 병존한다. 전문가들이 내다보는 2026년 하반기 부동산의 진짜 방향을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-16',
    title_en: 'The Paradox of Supply Shock and Rate Freeze — Where Is Seoul Real Estate Now?',
    summary_en: 'Despite a 31% plunge in Seoul apartment supply, a frozen base rate of 2.50%, and DSR regulations remain in place. Experts weigh in on the real direction of the real estate market in the second half of 2026.'
  },
  {
    id: 264,
    url: 'article_20260816_1_jeonse-right-vs-fixed-date_v2.html',
    category: '칼럼',
    title: '전세권 설정과 확정일자 차이 — 효력·비용·우선변제 순위 기준',
    summary: '보증금을 지키는 두 장치인 전세권 설정등기와 확정일자는 근거 법률부터 다르다. 효력이 생기는 시각, 등록면허세 0.2%와 수수료 600원의 비용 격차, 경매에서 갈리는 우선변제 순위, 그리고 전세권만으로는 받을 수 없는 소액임차인 최우선변제까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-16',
    title_en: 'Jeonse Right Registration vs. Fixed Date Stamp — Effect, Cost and Priority of Repayment',
    summary_en: 'Korea\'s two main tools for protecting a rental deposit rest on different statutes. We compare when each takes effect, the cost gap between a 0.2% registration tax and a 600-won fee, how repayment priority is decided at auction, and why a registered jeonse right alone does not qualify for small-tenant minimum protection, as of August 2026.'
  },
  {
    id: 263,
    url: 'article_20260815_1_redevelopment_v2.html',
    category: '재개발',
    title: '노후계획도시정비법 전면 개정 시행 — 1기 신도시 재건축의 운명이 바뀐다',
    summary: '2026년 8월 4일 노후계획도시정비법 개정안이 시행되면서 1기 신도시 재건축의 판도가 바뀌고 있다. 분당과 일산의 속도 격차, 서울 85,000가구 착공 계획, 그리고 추가분담금·시공사 수급 문제까지 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-15',
    title_en: 'Revised Aging City Act Takes Effect — The Future of 1st-Gen New Town Reconstruction Changes',
    summary_en: 'With the Aging Planned City Act fully revised on August 4, 2026, the trajectory of 1st-generation new town redevelopment in South Korea shifts dramatically. We analyze the Bundang vs. Ilsan speed gap, Seoul\'s 85,000-unit plan, and the key risks around contribution fees and contractor availability.'
  },
  {
    id: 262,
    url: 'article_20260815_2_investment_v2.html',
    category: '투자',
    title: '2026 하반기 부동산 투자 전략 — 경매 낙찰가율 정점 후 \'옥석 가리기\' 시대 본격화',
    summary: '2026년 1월 107.8%를 기록한 경매 낙찰가율이 냉각 국면에 접어들었다. 갭투자 3중 규제 속에서 재개발 비아파트가 유일한 투자 채널로 부상하고, 비서울로의 자금 이동이 가속화되고 있다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-15',
    title_en: 'H2 2026 Real Estate Investment Strategy — The \'Smart Selection\' Era After Auction Price Peak',
    summary_en: 'With Seoul apartment auction yields peaking at 107.8% in January 2026 and now cooling, the gap investment route has been nearly closed by triple-layered regulations. We map out where capital is flowing and which strategies remain viable for the second half of 2026.'
  },
  {
    id: 261,
    url: 'article_20260815_1_overseas-property-report_v2.html',
    category: '해외',
    title: '해외부동산 취득 신고 대상과 절차 — 보고서 제출 기한·과태료 기준 정리',
    summary: '거주자가 국외 주택·상가를 취득하면 외국환거래법상 신고와 국세청 명세서 제출이라는 두 갈래 의무가 동시에 발생한다. 신고 창구 구분, 취득·수시·처분 보고서의 제출 기한, 취득가액 2억 원 기준과 과태료 산정 방식을 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-15',
    title_en: 'Reporting Requirements for Overseas Property Purchases: Filing Steps, Deadlines and Penalties',
    summary_en: 'Korean residents buying property abroad face two parallel obligations: foreign exchange filings with a designated bank and annual disclosure statements to the tax authority. This guide breaks down which office handles what, the three-month and two-year reporting deadlines, the KRW 200 million threshold, and how penalties are calculated as of August 2026.'
  },
  {
    id: 260,
    url: 'article_20260814_1_policy_v2.html',
    category: '정책',
    title: '종부세 대수술 단행 — \'공동명의 절세\' 시대 끝났다, 2026 세제개편 완전 해부',
    summary: '2026년 세제개편안이 종합부동산세 전면 개편을 단행, 공동명의 1주택자의 세제혜택 구조가 근본적으로 바뀐다. 초고가·비거주 주택에 세금이 집중되는 반면, 실거주 1주택자에게는 완화 기조가 유지된다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-14',
    title_en: 'Comprehensive Property Tax Overhaul: The Era of Joint-Ownership Tax Cuts Is Over',
    summary_en: 'The 2026 tax reform plan completely overhauls the comprehensive real estate tax, fundamentally changing the tax benefit structure for jointly-owned single-family homes. Taxes increase on ultra-high-value properties while easing continues for actual residents.'
  },
  {
    id: 259,
    url: 'article_20260814_2_subscription_v2.html',
    category: '분양',
    title: '8월 분양 대전: 수도권 2만2천 가구 쏟아진다 — 비수기는 없다, 옥석 가리기 전략',
    summary: '8월 전국 2만8천여 가구가 분양에 나서며 수도권이 80%를 차지하는 가운데, 분양전망지수는 하락세를 보이고 있다. 특공 양극화와 입지 선별이 핵심 전략이 될 전망이다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-14',
    title_en: 'August Pre-sale Battle: 22,000 Units Flood the Seoul Metro — No Off-Season, Key Strategy to Find Winners',
    summary_en: 'Over 28,000 units nationwide are set for pre-sale in August, with the Seoul metropolitan area accounting for 80%. As the pre-sale outlook index falls, strategic selection of location and special supply categories becomes critical.'
  },
  {
    id: 258,
    url: 'article_20260814_1_rental-yield_v2.html',
    category: '투자',
    title: '임대수익률 계산법 — 표면수익률·실질수익률 차이와 상가·오피스텔 기준',
    summary: '같은 물건도 계산법에 따라 수익률이 4.42%에서 3.18%까지 갈린다. 표면수익률과 실질수익률의 계산 순서, 취득세 4.6%를 포함한 부대비용 처리, 차입금리와 실질수익률을 비교해 판단하는 자기자본수익률까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-14',
    title_en: 'How to Calculate Rental Yield — Gross vs. Net Yield for Retail Units and Officetels',
    summary_en: 'The same property can show 4.42% or 3.18% depending on the formula. A step-by-step guide to gross yield, net yield after the 4.6% acquisition tax and other costs, and the leverage threshold where borrowing starts to hurt returns.'
  },
  {
    id: 257,
    url: 'article_20260813_1_column_v2.html',
    category: '칼럼',
    title: '강남이 식을 때 외곽이 뜨거워진다 — 서울 집값 \'탈동조화\' 현상의 진짜 의미',
    summary: '강남권 아파트 오름폭이 14주 만에 최저를 기록하는 동안 중랑·성북·노원 등 서울 외곽은 0.4~0.5%대 급등을 이어가고 있다. 이 탈동조화 현상은 단순한 순환매가 아닌 구조적 전환의 신호일 수 있다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-13',
    title_en: 'When Gangnam Cools, the Outskirts Heat Up — The True Meaning of Seoul\'s Housing Market Decoupling',
    summary_en: 'While Gangnam apartment prices hit a 14-week low, outer Seoul districts like Jungnang, Seongbuk, and Nowon surged 0.4-0.5% weekly. This decoupling may signal a structural shift, not just a rotation.'
  },
  {
    id: 256,
    url: 'article_20260813_2_market_v2.html',
    category: '시장동향',
    title: '분양 폭탄 속 흔들리는 입주심리 — 8월 수도권 부동산 시장의 이중주',
    summary: '8월 수도권 아파트 분양물량이 전년 대비 58% 급증했지만 동시에 입주전망지수는 급락하고 있다. 공급과 심리가 엇갈리는 8월 수도권 부동산 시장의 현주소를 진단한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-13',
    title_en: 'Supply Surge, Sentiment Slump — The Contradictory August Metropolitan Seoul Real Estate Market',
    summary_en: 'August apartment supply in the Seoul metro area surged 58% year-over-year, yet the housing outlook index fell sharply. We analyze the conflicting signals in this month\'s real estate market.'
  },
  {
    id: 255,
    url: 'article_20260813_1_membership-rights_v2.html',
    category: '재개발',
    title: '조합원 입주권과 분양권 차이 — 취득세·전매제한·주택수 산정 기준',
    summary: '입주권과 분양권은 둘 다 새 집에 들어갈 권리지만 근거 법률부터 다르다. 권리가 생기는 시점, 준공 시 원시취득 2.8%와 잔금 시 주택 취득세의 차이, 세목별로 갈리는 주택 수 산입 기준일, 전매제한 기간과 조합원 지위 양도 제한, 양도세율까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-13',
    title_en: 'Membership Rights vs. Presale Rights in Korea: Acquisition Tax, Resale Limits and Housing Count',
    summary_en: 'Redevelopment membership rights and presale rights both lead to a new home, but they arise under different laws. This guide compares when each right is created, the 2.8% original acquisition tax versus standard housing acquisition tax, the differing cut-off dates for counting them as housing, resale restrictions, and capital gains tax rates as of August 2026.'
  },
  {
    id: 254,
    url: 'article_20260812_1_invest_v2.html',
    category: '투자',
    title: '지금 사면 손해? 스트레스 DSR 3단계 시대, 2026 하반기 부동산 투자 생존 전략',
    summary: '경매 낙찰가율 냉각, 대출 한도 15% 축소, 갭투자 리스크 재점화. 스트레스 DSR 3단계 전면 시행 이후 이 시장에서 살아남는 투자자가 갖춰야 할 전략을 분석합니다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-12',
    title_en: 'Should You Buy Now? Survival Strategies for Real Estate Investment in H2 2026',
    summary_en: 'With stress DSR Phase 3 in full effect and auction rates cooling, we analyze what it takes to survive the Korean real estate investment market in the second half of 2026.'
  },
  {
    id: 253,
    url: 'article_20260812_2_japan_v2.html',
    category: '해외',
    title: '엔저의 끝이 보인다…2026 한국인 해외 부동산 투자 일본·미국·동남아 옥석 가리기',
    summary: '국내 부동산 규제 강화 속 해외로 눈을 돌리는 투자자가 늘고 있습니다. 엔저 기회가 좁아지는 일본, 달러 분산의 미국, 법적 리스크의 동남아 — 각 시장의 기회와 함정을 냉정하게 짚습니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-12',
    title_en: 'End of Yen Weakness: 2026 Guide for Korean Investors in Japan, US, and Southeast Asian Real Estate',
    summary_en: 'As domestic regulations tighten, more Korean investors are looking overseas. We analyze the real opportunities and risks in Japan, the US, and Southeast Asia\'s property markets.'
  },
  {
    id: 252,
    url: 'article_20260812_1_special-supply_v2.html',
    category: '분양',
    title: '특별공급 자격 조건 — 신혼부부·생애최초 소득 기준과 유형별 차이',
    summary: '특별공급은 유형마다 자격과 소득 기준이 다르다. 신혼부부·생애최초·다자녀·노부모부양·신생아 특별공급의 공급 비율, 도시근로자 월평균소득 기준 계산법, 우선·일반·추첨 3단 구조, 2026년 6월 신설된 민영주택 신생아 특별공급까지 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-12',
    title_en: 'Special Housing Supply Eligibility — Income Limits for Newlyweds and First-Time Buyers by Category',
    summary_en: 'Korea\'s special housing supply program applies different eligibility and income rules to each category. This guide covers allocation ratios for newlywed, first-time buyer, multi-child, elderly-parent and newborn categories, how the urban worker average income threshold is calculated, the three-tier priority/general/lottery structure, and the newborn special supply for private housing introduced in June 2026.'
  },
  {
    id: 251,
    url: 'article_20260811_1_subscription_v2.html',
    category: '분양',
    title: '서울 국민평형 분양가 19억 돌파…\'내 집 마련\' 꿈은 사치가 됐나?',
    summary: '서울 아파트 전용 84㎡ 분양가가 19억원을 돌파했다. 8월 전국 2만8천여 가구가 공급되는 속에서도 실수요자의 내 집 마련 꿈이 왜 더 멀어지는지, 고분양가의 구조적 원인과 청약 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-11',
    title_en: 'Seoul National Average Apartment Price Tops 1.9 Billion Won — Is Homeownership Now a Luxury?',
    summary_en: 'The average sale price of Seoul\'s 84㎡ apartments has surpassed 1.9 billion won. Despite a surge in new housing supply this August, why is homeownership increasingly out of reach for end-users?'
  },
  {
    id: 250,
    url: 'article_20260811_2_redevelopment_v2.html',
    category: '재개발',
    title: '서울시 8만5천호 신속착공 선언…당신의 동네는 해당될까? 재건축 총정리',
    summary: '서울시가 2026~2028년 재개발·재건축 8만5천호 신속착공 계획을 발표했다. 85개 구역 선정 기준, 6종 지원 패키지의 실효성, 조합원·투자자가 반드시 알아야 할 리스크를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-11',
    title_en: 'Seoul Declares 85,000 Fast-Track Housing Units — Will Your Neighborhood Make the Cut?',
    summary_en: 'Seoul has announced a plan to fast-track construction of 85,000 housing units through redevelopment by 2028. We break down the 85 designated zones, the 6-point support package, and the risks investors must know.'
  },
  {
    id: 249,
    url: 'article_20260811_1_acquisition-tax_v2.html',
    category: '정책',
    title: '주택 취득세율 계산 방법 — 세율표와 생애최초 감면 조건 정리',
    summary: '주택 유상취득 취득세는 6억원 이하 1%, 9억원 초과 3%이며 그 사이 구간은 산식으로 산출한다. 지방교육세·농어촌특별세를 더한 실부담률, 주택 수에 따른 8%·12% 중과, 생애최초·출산 감면 조건과 60일 신고 기한을 2026년 8월 기준으로 정리했다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-11',
    title_en: 'How to Calculate Korea Property Acquisition Tax: Rate Table and First-Home Exemption Rules',
    summary_en: 'Korean acquisition tax on homes runs 1% under 600M KRW and 3% above 900M, with a sliding formula in between. We break down the effective burden with local education and rural special taxes, the 8% and 12% multi-home surcharges, and the first-home and childbirth exemption conditions as of August 2026.'
  },
  {
    id: 248,
    url: 'article_20260810_1_market_v2.html',
    category: '시장동향',
    title: '강북이 서울 집값 이끈다: 8월 부동산 지형 변화와 투자 전략의 대전환',
    summary: '2026년 8월 서울 아파트 시장은 강북 14개구가 0.36% 급등하며 강남(0.17%)을 압도했다. 8·3 세제개편 발표 후 강남 관망세가 짙어진 반면, 중구·중랑구 등 강북 중저가 단지에 실수요가 집중되는 구조적 지형 변화를 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-10',
    title_en: 'Gangbuk Leads Seoul Home Prices: August Market Shift and New Investment Strategy',
    summary_en: 'In August 2026, northern Seoul districts surged 0.36% weekly, doubling the 0.17% rise in Gangnam amid post-tax reform caution. We analyze the structural shift driving mid-price demand in Junggu and Jungnang.'
  },
  {
    id: 247,
    url: 'article_20260810_2_policy_v2.html',
    category: '정책',
    title: '8·3 세제개편의 충격파: 종부세·양도세 대전환, 부동산 시장은 어디로 가나',
    summary: '2026년 8월 3일 발표된 세제개편안은 종합부동산세·양도세 과세 기준을 주택 수에서 주택 가액과 실거주 여부로 전환하는 27년 만의 대개편이다. 종부세·양도세 내용을 심층 분석하고 실수요자·투자자 대응 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-10',
    title_en: 'Shockwaves of the Aug 3 Tax Reform: Comprehensive Property & Capital Gains Tax Overhaul',
    summary_en: 'Korea\'s landmark August 3, 2026 tax reform shifts property tax basis from number of homes owned to asset value and actual residency, the most sweeping change in 27 years. We break down the impact on comprehensive property tax and capital gains tax, with action strategies.'
  },
  {
    id: 246,
    url: 'article_20260809_1_overseas_v2.html',
    category: '해외',
    title: '달러·엔·동남아 삼각 투자전… 한국인 해외 부동산 \'글로벌 분산\' 시대 열린다',
    summary: '2026년 하반기 한국인들의 해외 부동산 투자가 미국·일본·동남아 삼각 구도로 다변화되고 있다. 엔저 지속으로 일본 소형 부동산 진입 문턱이 낮아진 한편, 미국 금리 동결과 베트남·태국의 적극적 유치 공세가 맞물려 한국인 해외 투자 수요가 역대 최고 수준을 향해 달려가고 있다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-09',
    title_en: 'Dollar, Yen & Southeast Asia Triangle: Korean Real Estate Investors Enter Global Diversification Era',
    summary_en: 'In the second half of 2026, Korean real estate investors are diversifying into the US, Japan, and Southeast Asia. The continued yen weakness lowers the barrier for Japanese small properties, while the US rate freeze and active outreach from Vietnam and Thailand are driving Korean overseas investment demand to record levels.'
  },
  {
    id: 246,
    url: 'article_20260810_1_actual_price_v2.html',
    category: '시장동향',
    title: '실거래가 조회 방법 — 국토부 공개시스템 이용법과 호가와의 차이',
    summary: '국토교통부 실거래가 공개시스템(rt.molit.go.kr)에서 아파트 거래 내역을 확인하는 절차를 단계별로 정리했다. 매매계약 체결일부터 30일 이내 신고 의무가 만든 시차, 층은 공개되지만 동·호수는 공개되지 않는 범위, 해제 신고와 직거래가 섞여 숫자를 오독하게 만드는 지점까지 함께 짚는다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-10',
    title_en: 'How to Check Actual Transaction Prices in Korea: Using the MOLIT Open System',
    summary_en: 'A step-by-step guide to checking apartment transaction records on Korea\'s Ministry of Land open data system (rt.molit.go.kr), including the 30-day reporting lag, why floor numbers are disclosed but unit numbers are not, and how cancelled contracts and direct transactions can distort the figures.'
  },
  {
    id: 245,
    url: 'article_20260809_2_column_v2.html',
    category: '칼럼',
    title: '수도권 vs 지방, 이제는 다른 나라 이야기… 2026 하반기 부동산 양극화 완전 해부',
    summary: '2026년 하반기 한국 부동산 시장은 수도권 상승과 지방 침체라는 극단적 양극화 구조를 고착화하고 있다. 전문가들은 공급 부족, 전세 월세화, 금리 환경의 세 가지 변수가 수도권 집값을 떠받치는 한편 지방 시장의 추가 하락 압력을 가중시킬 것으로 분석한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-09',
    title_en: 'Seoul vs Provinces: A Tale of Two Real Estate Markets in H2 2026',
    summary_en: 'Korea\'s real estate market in the second half of 2026 is cementing an extreme polarization between the metropolitan area and regional cities. Experts analyze that supply shortages, the acceleration of lease-to-rent conversion, and the interest rate environment are simultaneously propping up Seoul prices while deepening downward pressure on regional markets.'
  },
  {
    id: 244,
    url: 'article_20260808_1_redevelopment_v2.html',
    category: '재개발',
    title: '서울시 \'8만5천호 신속착공\' 선언…재건축·재개발, 지금 들어가도 괜찮은가?',
    summary: '서울시가 2026~2028년 3년간 85개 정비구역에서 8만5천호를 신속착공하겠다는 대규모 계획을 발표했다. 용산·은평·노원·서초 등 착공 명단이 공개된 상황에서 재건축·재개발의 실제 기회와 리스크를 냉정하게 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-08',
    title_en: 'Seoul Announces 85,000 Unit Fast-Track Construction - Is Now the Right Time to Invest in Redevelopment?',
    summary_en: 'Seoul City announced a large-scale plan to fast-track construction of 85,000 units across 85 redevelopment zones from 2026 to 2028. With construction lists unveiled for Yongsan, Eunpyeong, Nowon and Seocho districts, we analyze the real opportunities and risks.'
  },
  {
    id: 243,
    url: 'article_20260808_2_auction_v2.html',
    category: '투자',
    title: '서울 경매 4개월 연속 100% 돌파, 지방은 70%대 빙하기…극단적 양극화 속 투자 기회는?',
    summary: '2026년 7월 전국 아파트 경매 낙찰가율이 85.4%로 하락한 가운데 서울은 101.0%로 4개월 연속 감정가를 초과했다. 울산·부산이 78%대로 급락하는 극단적 양극화 속에서 경매 데이터로 투자 기회와 위험지대를 해부한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-08',
    title_en: 'Seoul Auction Rates Top 100% for 4th Straight Month While Provinces Enter Ice Age - Where Are the Opportunities Amid Extreme Polarization?',
    summary_en: 'While the national apartment auction bid rate hit a 16-month low of 85.4% in July 2026, Seoul maintained 101.0% for the fourth consecutive month. With Ulsan and Busan plunging to the 78% range, we use auction data to identify investment opportunities and danger zones.'
  },
  {
    id: 242,
    url: 'article_20260807_1_policy_v2.html',
    category: '정책',
    title: '이재명 정부 부동산 종합대책 D-데이: DSR 세분화·금융규제 개편, 시장은 무엇을 기다리나',
    summary: '이재명 정부가 2차 부동산 대토론회를 마치고 8월 종합대책 발표를 앞두고 있다. DSR 지방 세분화와 실수요자 대출 완화가 핵심 쟁점으로 떠오른 가운데, 정책 방향이 시장에 미칠 파장을 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-07',
    title_en: 'Lee Government Real Estate Package D-Day: DSR Segmentation and Financial Regulation Reform',
    summary_en: 'The Lee administration is set to announce a real estate package after two national forums. DSR regional differentiation and easing loans for genuine buyers are key issues analyzed here.'
  },
  {
    id: 241,
    url: 'article_20260807_2_subscription_v2.html',
    category: '분양',
    title: '8월 수도권 분양 대전, 반포 \'30억 로또\' 예고…청약 전략 어떻게 세울까',
    summary: '2026년 8월 전국 2만8천 가구 분양이 쏟아지는 가운데 수도권이 80%를 차지한다. 반포 디에이치 클래스트 등 대어급 단지를 중심으로 청약 전략과 옥석 가리기 기준을 짚어본다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-07',
    title_en: 'August Seoul Metro Subscription Battle: Banpo 3 Billion Lottery Incoming — How to Set Your Strategy',
    summary_en: '28,000 units are set for subscription in August 2026, with 80% in the greater Seoul area. We analyze key units including Banpo DHI Classtre and provide a subscription strategy guide.'
  },
  {
    id: 240,
    url: 'article_20260806_1_column_v2.html',
    category: '칼럼',
    title: '세제개편의 그늘에서 부동산 시장을 읽다: 2026년 하반기, 투자자가 놓친 것들',
    summary: '2026 세제개편안 발표 이후 부동산 시장은 강남 관망과 강북 강세라는 이분법적 구도로 재편되고 있다. 초고가·비거주 종부세 인상이 가져올 구조적 변화와 하반기 시장 시나리오를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-06',
    title_en: 'Reading the Real Estate Market in the Shadow of Tax Reform: What Investors are Missing in H2 2026',
    summary_en: 'Following the 2026 tax reform, South Korea\'s real estate market is splitting into Gangnam hesitation and Gangbuk momentum. This column analyzes structural changes and H2 market scenarios.'
  },
  {
    id: 239,
    url: 'article_20260806_2_market_v2.html',
    category: '시장동향',
    title: '강북이 강남을 앞질렀다: 77주 연속 상승의 이면에 숨은 서울 아파트 시장의 균열',
    summary: '8월 첫째 주 서울 아파트값이 0.26% 상승하며 77주 연속 오름세를 이어갔다. 강북 14개 구 평균 상승률(0.36%)이 강남(0.17%)의 두 배를 넘어서면서 서울 주택시장의 지각 변동이 본격화되고 있다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-06',
    title_en: 'Gangbuk Outpacing Gangnam: The Fractures Hidden Behind Seoul Apartment Market\'s 77-Week Rally',
    summary_en: 'Seoul apartments rose 0.26% in the first week of August, extending a 77-week rally. With Gangbuk\'s 0.36% gains doubling Gangnam\'s 0.17%, a structural shift is underway in Seoul\'s housing market.'
  },
  {
    id: 238,
    url: 'article_20260805_1_investment_v2.html',
    category: '투자',
    title: '대출 죄고 금리 올리는데…그래도 투자할 부동산은 있다',
    summary: '3.5%대 기준금리와 은행권 대출 한도 축소 이중 악재 속에서도 핵심 입지 중심의 선별적 투자 기회는 살아있다. 레버리지를 줄이고 현금흐름 중심으로 전략을 재편할 때다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-05',
    title_en: 'Interest Rates Rise, Loans Tighten—But There\'s Still Real Estate Worth Buying',
    summary_en: 'Despite dual headwinds of a 3.5% base rate and tightened loan limits, selective opportunities remain in prime locations. It\'s time to reduce leverage and shift to cash-flow-centered strategies.'
  },
  {
    id: 237,
    url: 'article_20260805_2_overseas_v2.html',
    category: '해외',
    title: '달러·엔화 양날의 검…미국·일본 부동산에서 기회를 찾아라',
    summary: '미국 모기지금리 6.5% 횡보, 일본은 엔화 반등 신호. 한국인 투자자들에게 해외 부동산은 여전히 유효한 자산 다변화 수단이지만, 지역·통화·금리 리스크를 꼼꼼히 따져야 할 시점이다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-05',
    title_en: 'Dollar or Yen? Finding Opportunities in US and Japanese Real Estate',
    summary_en: 'US mortgage rates hover at 6.5% while the yen shows signs of recovery. Overseas real estate remains a valid diversification tool for Korean investors, but regional, currency, and rate risks demand careful analysis.'
  },
  {
    id: 236,
    url: 'article_20260804_1_subscription_v2.html',
    category: '분양',
    title: '역대급 \'반포 디에이치 클래스트\' 청약 개막…8월 2.8만 가구 쏟아진다, 당신의 청약 전략은?',
    summary: '서울 서초구 반포동에서 강남권 단일 재건축 역대 최대 규모인 반포디에이치클래스트(1,832가구 일반분양)가 청약에 나서는 2026년 8월, 전국 분양 물량은 2.8만 가구를 웃돌며 수도권에 집중됐다. 분양가 전용 84㎡ 기준 30억 원대 중후반 예상, 청약 전략과 자금 조달 현실을 짚어본다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-04',
    title_en: 'Massive \'Banpo DH Classtre\' Subscription Opens — 28,000 Units Flood Market in August: What\'s Your Strategy?',
    summary_en: 'The Banpo DH Classtre in Seocho-gu offers 1,832 general sale units — the largest single redevelopment lottery in Gangnam history. With 28,000 units flooding the Seoul metro market in August and prices expected around KRW 3 billion, we analyze subscription strategies and financing realities.'
  },
  {
    id: 235,
    url: 'article_20260804_2_redevelopment_v2.html',
    category: '재개발',
    title: '1기 신도시 재건축, 오늘부터 달라진다…노후계획도시법 개정 시행의 빛과 그림자',
    summary: '2026년 8월 4일 노후계획도시정비법 개정안이 시행되며 1기 신도시 재건축에 패스트트랙이 전면 확대됐다. 분당·인천 등 선도지구가 속도를 내는 가운데, 사업 간소화의 실질적 효과와 투자자·실수요자가 챙겨야 할 핵심 포인트를 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-04',
    title_en: '1st-Gen New Town Redevelopment Changes Today — Light and Shadow of the Revised Urban Renewal Law',
    summary_en: 'The revised Aging Planned City Act takes full effect on August 4, 2026, expanding fast-track redevelopment to all 1st-generation new towns. As Bundang and Incheon lead the charge, we assess what this means for investors and actual home buyers navigating contribution fees and project risks.'
  },
  {
    id: 234,
    url: 'article_20260803_1_market_v2.html',
    category: '시장동향',
    title: '77주 연속 상승인데 거래는 \'뚝\'… 강남은 숨죽이고 강북이 달린다',
    summary: '2026년 8월 서울 아파트 가격이 77주 연속 오르는 가운데 세제개편 발표를 앞두고 강남권은 관망세에 들어갔다. 거래량은 연중 최저 수준이지만 강북 역세권은 실수요 매수세가 살아 상승 폭을 키우고 있다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-03',
    title_en: '77 Consecutive Weeks of Gains, Yet Transactions Plummet — Gangnam Holds Breath While Gangbuk Surges',
    summary_en: 'Seoul apartment prices continue their 77-week streak of gains, but trading volume has hit its lowest point this year as buyers await the upcoming property tax reform announcement. While Gangnam enters a wait-and-see mode, transit-hub apartments in Gangbuk are seeing strong end-user demand.'
  },
  {
    id: 233,
    url: 'article_20260803_2_tax_v2.html',
    category: '정책',
    title: '8·3 세제개편 발표 — \'거주가 답\'이 됐다, 시가 30억부터 세금 폭탄',
    summary: '정부가 2026년 8월 3일 부동산 세제개편안을 확정 발표했다. 거주 1주택 기본공제는 14억 원으로 상향하고 비거주 1주택은 9억 원으로 낮춰 실거주 여부가 세금의 핵심 기준이 됐다. 시가 40억 원 이상 초고가 주택 종부세는 최대 2배로 인상된다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-03',
    title_en: 'August 3 Tax Reform Unveiled — \'Living There is the Answer\': Heavy Tax Burden from 3 Billion Won Homes',
    summary_en: 'The government finalized its 2026 property tax reform on August 3, raising the exemption for resident homeowners to 1.4 billion won while cutting it to 900 million won for non-residents, making actual occupancy the key tax criterion. Comprehensive real estate tax on ultra-high-value homes over 4 billion won will nearly double.'
  },
  {
    id: 232,
    url: 'article_20260802_1_overseas-japan_v2.html',
    category: '해외',
    title: '엔화 약세 장기화, 지금이 일본 부동산 진입 적기인가 — 한국인 투자자 완전 가이드',
    summary: '엔화 약세로 일본 부동산의 원화 환산 가격이 크게 낮아진 지금, 한국인 투자자들의 관심이 도쿄·오사카를 중심으로 급증하고 있다. 그러나 금리 인상 리스크와 환율 변동성을 냉정하게 따져봐야 할 시점이다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-02',
    title_en: 'Yen Weakness Continues — Is Now the Right Time to Enter the Japanese Real Estate Market?',
    summary_en: 'As the yen\'s depreciation lowers the cost of Japanese real estate in Korean won, interest from Korean investors in Tokyo and Osaka has surged. Yet rising interest rate risks and currency volatility demand sober analysis.'
  },
  {
    id: 231,
    url: 'article_20260802_2_column-supply-shock_v2.html',
    category: '칼럼',
    title: '\'15억 시대\' 서울 아파트의 역설 — 공급 쇼크가 만든 가격 왜곡과 실수요자의 선택',
    summary: '서울 아파트값이 19년 만에 최대 상승 폭을 기록하며 \'15억 시대\'를 열었다. 공급 절벽과 전세의 월세화, 수도권 집중화가 교차하는 2026년 하반기, 실수요자와 투자자는 각자의 전략을 다시 짜야 한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-02',
    title_en: 'The Paradox of Seoul Apartments at 1.5 Billion Won — Price Distortion from Supply Shock and the Choices Facing Real Buyers',
    summary_en: 'Seoul apartment prices have hit a 19-year high, ushering in an era of 1.5 billion won averages. As supply cliffs, rising monthly rents, and capital region concentration collide in H2 2026, both buyers and investors must reassess their strategies.'
  },
  {
    id: 230,
    url: 'article_20260801_1_redevelopment_v2.html',
    category: '재개발',
    title: '서울시 \'10대 규제 완화\' 건의 — LTV 70%·동의율 하향, 정말 판도를 바꿀 수 있을까?',
    summary: '서울시가 국토부에 정비사업 10대 법령 개정안을 건의했다. 이주비 LTV 40→70% 확대와 조합설립 동의율 하향이 핵심이다. 규제 완화 기대감이 선반영되기 시작한 지금, 실수요자와 투자자가 알아야 할 것들을 짚는다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-01',
    title_en: 'Seoul\'s \'10 Regulatory Reforms\' Petition — Can LTV 70% and Lower Consent Rates Really Change the Game?',
    summary_en: 'Seoul city has petitioned the Ministry of Land for 10 regulatory reforms in urban renewal projects. The key points are expanding relocation loan LTV from 40% to 70% and lowering association formation consent rates.'
  },
  {
    id: 229,
    url: 'article_20260801_2_investment_v2.html',
    category: '투자',
    title: '공급 절벽·금리 피벗·양극화의 3중주 — 2026년 하반기 부동산 투자, 지금 들어가도 될까?',
    summary: '수도권 신규 입주 물량이 예년 절반으로 급감했고, 금리는 내리고 있다. 그러나 경매 낙찰가율이 보여주는 양극화의 실체는 단순한 매수 신호를 허락하지 않는다. 2026년 하반기 투자 전략의 핵심을 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-08-01',
    title_en: 'Supply Cliff, Rate Pivot, and Polarization — Should You Enter Real Estate in H2 2026?',
    summary_en: 'New apartment supply in the Seoul metro area has halved compared to the annual average, and interest rates are falling. But the polarization revealed in auction bid rates tells a more complex story for 2026 H2 investors.'
  },
  {
    id: 228,
    url: 'article_20260731_1_policy_v2.html',
    category: '정책',
    title: '수도권 주담대 6억 한도 상한제, 진짜 집값 잡을 수 있나?',
    summary: '정부가 수도권 주택담보대출 한도를 6억원으로 제한하며 가계부채 억제에 나섰다. 스트레스 DSR 3단계까지 맞물린 이번 규제 패키지는 실수요자에게 직격탄이 될 수 있다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-31',
    title_en: 'Will Seoul\'s New 600M KRW Mortgage Cap Actually Tame Housing Prices?',
    summary_en: 'South Korea\'s government has capped mortgage loans in the greater Seoul area at 600 million won, combined with Stress DSR Phase 3. This tightened lending environment may hit genuine homebuyers the hardest.'
  },
  {
    id: 227,
    url: 'article_20260731_2_subscription_v2.html',
    category: '분양',
    title: '3기 신도시 청약 대전쟁 시작: 고양창릉·인천계양, 지금 지원해야 할까?',
    summary: '2026년 하반기 3기 신도시 본청약이 본격화되면서 수도권 공공분양 시장에 관심이 집중되고 있다. 분양가 대비 시세 차익과 청약 전략을 꼼꼼히 따져봐야 할 시점이다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-31',
    title_en: 'The 3rd New Town Subscription War Begins: Should You Apply for Goyang Changneung or Incheon Gyeyang?',
    summary_en: 'The main subscription phase for South Korea\'s 3rd new towns is entering full swing in the second half of 2026, drawing intense public interest. A careful analysis of price gaps and subscription strategy is essential before applying.'
  },
  {
    id: 226,
    url: 'article_20260730_1_column_v2.html',
    category: '칼럼',
    title: '집값은 왜 계속 오르는가? — 2026년 하반기, 구조의 함정에서 벗어나는 법',
    summary: '공급 착시, 세제 왜곡, 심리적 쏠림… 서울 아파트 평균 15.9억 시대, 집값 상승의 구조적 원인을 해부하고 실수요자가 취할 수 있는 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-30',
    title_en: 'Why Do Housing Prices Keep Rising? Escaping the Structural Trap in the Second Half of 2026',
    summary_en: 'Supply illusions, tax distortions, and psychological herding — a structural dissection of why Seoul apartment prices surpass 1.59 billion won and what strategies real demand buyers can take.'
  },
  {
    id: 225,
    url: 'article_20260730_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 평균 15.9억 돌파… \'규제 3종 세트\'에도 꺾이지 않는 집값의 진실',
    summary: '동탄·기흥·구리 3중 규제에도 서울 집값 상승세가 멈추지 않는다. 주간 상승폭이 오히려 확대된 이유와 전세 7억 돌파의 의미, 하반기 시장 분기점을 총정리한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-30',
    title_en: 'Seoul Apartments Break 1.59 Billion Average — The Truth Behind Prices Unbowed by Triple Regulation',
    summary_en: 'Despite triple-layer regulations in Dongtan, Giheung, and Guri, Seoul apartment prices continue to rise. An analysis of expanding weekly gains, record-high jeonse prices, and the key inflection points for the second half of 2026.'
  },
  {
    id: 224,
    url: 'article_20260729_1_auction_v2.html',
    category: '투자',
    title: '감정가 6억 더 써도 줄 선다 vs 반값 유찰 반복… 2026년 경매 시장, 어디가 진짜 돈인가',
    summary: '서울 아파트 경매 낙찰가율이 117%를 돌파하는 한편, 경기 외곽은 3회 유찰 후 감정가 50% 낙찰이 속출한다. 수도권 경매 시장의 극단적 양극화를 데이터로 해부하고 선별 투자 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-29',
    title_en: 'Seoul Commands Premium, Outskirts Sell for Half: The 2026 Korean Real Estate Auction Divide',
    summary_en: 'Seoul apartment auction rates exceed 117% of appraisal value while Gyeonggi outskirts see repeated failures at 50% discounts. An in-depth analysis of the selective investment phenomenon dominating Korea auction market in July 2026.'
  },
  {
    id: 223,
    url: 'article_20260729_2_overseas_v2.html',
    category: '해외',
    title: '엔화 약세·동남아 규제 완화… 지금이 해외 부동산 황금 타이밍인가',
    summary: '엔화 약세로 일본 도쿄·오사카 소형 아파트가 2~3억 원대 매입 가능, 태국 외국인 소유 한도 75%로 확대 추진 중이다. 국내 규제를 피해 해외로 눈 돌리는 한국 투자자들의 지역별 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-29',
    title_en: 'Weak Yen, Relaxed Regulations: Is Now the Golden Moment to Invest in Overseas Real Estate?',
    summary_en: 'The weak yen makes Tokyo and Osaka apartments available from 200 million won, while Thailand pushes to expand foreign ownership limits to 75%. We analyze regional strategies of Korean investors shifting overseas amid domestic restrictions.'
  },
  {
    id: 222,
    url: 'article_20260729_1_auction_investment_v2.html',
    category: '투자',
    title: '토지거래허가 피해가는 \'경매의 역습\' — 2026 하반기 부동산 경매 완전 공략법',
    summary: '토지거래허가구역 규제가 강화되면서 법원경매로 투자 수요가 몰리고 있다. 낙찰가율 93%대 진입의 의미, NPL 신규 물량, 전세사기 특수 물건까지 — 데이터로 읽는 2026년 하반기 경매 투자 전략.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-29',
    title_en: 'The Comeback of Real Estate Auctions: Evading Land Trade Permit Zones in 2H 2026',
    summary_en: 'As land trade permit zone regulations tighten, investment demand is flowing into court auctions. We analyze the 93% bid-price ratio, NPL supply, and lease fraud special assets with data-driven insights for 2H 2026.'
  },
  {
    id: 221,
    url: 'article_20260729_2_overseas_realestate_v2.html',
    category: '해외',
    title: '엔고(円高)의 덫인가, 기회인가 — 2026 하반기 일본·베트남 부동산 투자 완전 해설',
    summary: '엔화 강세로 일본 부동산 원화 기준 매입 비용이 급등했다. 도쿄 미나토구 평당 1억 1천만원 시대에도 투자해야 하는가? 베트남 하반기 선별 투자 전략과 세금·법률 이슈를 총망라한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-29',
    title_en: 'Yen Strength: Trap or Opportunity? — Complete Guide to Japan & Vietnam Real Estate Investment in 2H 2026',
    summary_en: 'The cost of buying Japanese real estate in Korean won has surged due to yen appreciation. Is Tokyo\'s Minato-gu still worth investing at 110 million won per pyeong? We cover Vietnam\'s selective investment strategy and tax/legal issues.'
  },
  {
    id: 220,
    url: 'article_20260727_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 75주째 상승, 동탄은 6%대 \'질주\'…집값 판도가 달라졌다',
    summary: '서울 아파트 매매가격이 75주 연속 상승세를 이어가면서도 오름폭은 소폭 둔화됐다. 반면 경기 화성 동탄구는 6.25% 급등으로 전국 최고 상승률을 기록하며 수도권 집값 판도가 재편되고 있다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-27',
    title_en: 'Seoul Apartments Rise for 75th Week as Dongtan Surges 6%',
    summary_en: 'Seoul apartment prices maintained their 75-week rising streak with a slight slowdown, while Dongtan in Hwaseong surged 6.25% — the highest in the nation — signaling a major shift in the capital region\'s real estate landscape.'
  },
  {
    id: 219,
    url: 'article_20260727_2_policy_v2.html',
    category: '정책',
    title: '보유세 3배·종부세 강화…이재명 대토론회가 쏘아올린 부동산 세제 대전환',
    summary: '이재명 대통령이 7월 23일 부동산 국민 대토론회를 직접 주재하며 보유세 3배 인상을 시사했다. 스트레스 DSR 도입과 LTV 강화까지 맞물려 실수요자와 다주택자 모두 즉각적인 대비가 필요하다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-27',
    title_en: 'Property Tax to Triple: Lee\'s Real Estate Forum Signals Major Tax Overhaul',
    summary_en: 'President Lee Jae-myung personally chaired a national real estate forum on July 23, signaling a tripling of property holding taxes. Combined with Stress DSR and tightened LTV rules, both homebuyers and multi-home owners face urgent decisions.'
  },
  {
    id: 218,
    url: 'article_20260726_1_overseas_v2.html',
    category: '해외',
    title: '엔저·달러 약세의 역설: 2026년 해외부동산 투자, 어디가 진짜 기회인가',
    summary: '2026년 미국·일본·동남아 해외부동산 시장이 한국인 투자자에게 새로운 기회를 열고 있습니다. 환율 변동성과 각국의 부동산 정책을 심층 분석해 옥석을 가려드립니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-26',
    title_en: 'The Paradox of Yen and Dollar Weakness: Where Is the Real Overseas Real Estate Opportunity in 2026?',
    summary_en: 'The US, Japan, and Southeast Asian real estate markets are opening new opportunities for Korean investors in 2026. We conduct an in-depth analysis of currency volatility and each country\'s real estate policies to identify the best investments.'
  },
  {
    id: 217,
    url: 'article_20260726_2_column_v2.html',
    category: '칼럼',
    title: '서울 아파트 75주 연속 상승의 불편한 진실: 규제가 오히려 집값을 올렸다',
    summary: '새 정부의 부동산 규제가 서울 집값을 잡기는커녕 오히려 상승을 부추겼다는 역설이 현실로 드러났습니다. 이 구조적 딜레마를 해결할 출구는 어디에 있는가?',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-26',
    title_en: 'The Uncomfortable Truth Behind Seoul\'s 75-Week Consecutive Housing Price Rise: Did Regulations Backfire?',
    summary_en: 'The new government\'s real estate regulations, rather than cooling Seoul\'s housing market, appear to have inadvertently fueled further price increases. Where is the exit from this structural dilemma?'
  },
  {
    id: 216,
    url: 'article_20260725_1_redevelopment_v2.html',
    category: '재개발',
    title: '이주비 대출 족쇄, 풀리나? — 서울 정비사업 3만 가구의 운명이 달렸다',
    summary: '서울 정비사업 43곳 중 91%가 이주비 조달 차질로 멈춰 섰다. 정부의 LTV 완화 카드가 주택 공급 위기의 돌파구가 될 수 있을지 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-25',
    title_en: 'Will the Relocation Loan Shackles Be Removed? The Fate of 30,000 Seoul Redevelopment Units',
    summary_en: '91% of Seoul 43 redevelopment zones are stalled due to relocation loan constraints. We analyze whether the government LTV relaxation can break the housing supply deadlock.'
  },
  {
    id: 215,
    url: 'article_20260725_2_investment_v2.html',
    category: '투자',
    title: '소형 아파트 경매 낙찰가율 171%의 진실 — 지금 따라 들어가면 안 되는 이유',
    summary: '마포구 소형 아파트 경매 낙찰가율 171.5%로 과열 국면 진입. 추격 매수가 위험한 이유와 냉정한 선별 투자 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-25',
    title_en: 'The Truth Behind 171% Small Apartment Auction Rates — Why You Shouldn\'t Follow the Crowd',
    summary_en: 'Small apartment auction rates in Mapo-gu hit 171.5%, signaling overheating. We explain why chasing these prices is risky and outline a smart selective investment strategy.'
  },
  {
    id: 214,
    url: 'article_20260724_1_policy_v2.html',
    category: '정책',
    title: '규제 폭탄 vs 시장 과열 — 동탄·기흥·구리 토허구역 지정의 실효성을 묻는다',
    summary: '2026년 7월 동탄·기흥·구리가 규제지역 및 토지거래허가구역으로 지정됐다. LTV 70%→40% 강화, DSR 스트레스 금리 상향 등 고강도 대출 규제의 실효성과 시장에 미치는 파장을 냉정하게 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-24',
    title_en: 'Regulation Bomb vs Market Overheating — Questioning the Effectiveness of Designated Land Transaction Permit Zones in Dongtan, Giheung, and Guri',
    summary_en: 'Dongtan, Giheung, and Guri have been designated as regulated zones and land transaction permit areas in July 2026. This article analyzes the effectiveness of high-intensity loan regulations including LTV reduction from 70% to 40% and higher DSR stress rates.'
  },
  {
    id: 213,
    url: 'article_20260724_2_subscription_v2.html',
    category: '분양',
    title: '청약 경쟁률 35개월 만에 최저, 그런데 물량은 54% 폭증 — 7월 분양 시장의 역설',
    summary: '2026년 7월 전국 일반분양 물량이 3만1천 가구로 전년비 54% 급증했지만 1순위 청약 경쟁률은 5.9대1로 35개월 만에 최저를 기록했다. 고분양가 피로감과 규제 강화가 만든 역설적 분양 시장의 구조를 해부한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-24',
    title_en: 'Subscription Rate Hits 35-Month Low While Supply Surges 54% — The Paradox of July\'s New Apartment Market',
    summary_en: 'July 2026 sees nationwide general supply jumping 54% year-on-year to 31,311 units, yet the first-priority subscription rate plunged to 5.9:1, the lowest in 35 months. We dissect the paradoxical market driven by high-price fatigue and tightening regulations.'
  },
  {
    id: 212,
    url: 'article_20260723_1_column_v2.html',
    category: '칼럼',
    title: '7.23 부동산 대토론회가 남긴 것: 190분의 마라톤이 말해주는 진짜 신호',
    summary: '이재명 대통령이 7월 23일 140명과 190분간 부동산 대토론회를 열었다. 세제 개편·공급대책·전월세 쟁점이 모두 테이블에 올랐다. 이 토론회가 시장에 던지는 진짜 신호를 해설한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-23',
    title_en: 'What the 7.23 Real Estate Grand Debate Left Behind: What 190 Minutes of Marathon Talks Really Signal',
    summary_en: 'President Lee Jae-myung hosted a 190-minute public real estate debate with 140 participants on July 23. Tax reform, supply policy, and rent issues were all on the table. We analyze what signals this sends to the market.'
  },
  {
    id: 211,
    url: 'article_20260723_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 74주 연속 상승 — 문 정부 최장 기록 \'11주\' 남았다',
    summary: '서울 아파트값이 74주 연속 상승하며 문재인 정부의 85주 최장 기록에 빠르게 접근하고 있다. 지역별 온도차, 전셋값 동반 상승, 규제 역설까지 2026년 7월 부동산 시장 전체를 해부한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-23',
    title_en: 'Seoul Apartments Rise 74 Consecutive Weeks — Just 11 Weeks From Moon Administration\'s All-Time Record',
    summary_en: 'Seoul apartment prices have risen for 74 straight weeks, rapidly approaching the record 85-week streak set during the Moon administration. We break down regional temperature gaps, co-rising jeonse prices, and the paradox of tougher regulations.'
  },
  {
    id: 210,
    url: 'article_20260722_1_investment_v2.html',
    category: '투자',
    title: '서울 아파트, 지금 사면 남는 장사? 2026 하반기 투자 수익률 완전 분석',
    summary: '경매 낙찰가율 하락과 공급 부족이 공존하는 2026년 하반기 서울 아파트 투자 수익률을 분석하고, 세금과 금융비용을 감안한 실질 수익률 계산법과 지역별 투자 전략을 제시합니다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-22',
    title_en: 'Is Buying Seoul Apartments Now a Good Deal? Full Investment Return Analysis for H2 2026',
    summary_en: 'We analyze Seoul apartment investment returns in H2 2026 amid falling auction rates and supply shortage, providing real return calculations after taxes and financial costs along with regional investment strategies.'
  },
  {
    id: 209,
    url: 'article_20260722_2_overseas_v2.html',
    category: '해외',
    title: '엔화 강세 전환 신호, 일본 부동산 지금 들어가도 될까? 한국인 투자 완전 가이드',
    summary: '한국 금융사의 미국 오피스 빌딩 투자 대참사와 엔화 강세 전환 신호 속에서, 일본·미국 해외 부동산 투자 현황과 2026년 하반기 한국인 투자자를 위한 전략을 분석합니다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-22',
    title_en: 'Yen Strengthening Signal: Is It Still Safe to Invest in Japanese Real Estate? Complete Guide for Korean Investors',
    summary_en: 'Amid the collapse of Korean institutional investments in US office buildings and signs of yen appreciation, we analyze the current state of Japanese and US overseas real estate markets and strategies for Korean investors in H2 2026.'
  },
  {
    id: 208,
    url: 'article_20260721_1_subscription_v2.html',
    category: '분양',
    title: '브랜드만 살아남는다: 2026 하반기 청약시장 양극화의 본질과 생존 전략',
    summary: '하이엔드 브랜드 경쟁률 20.31대 1, 비브랜드 2.17대 1. 2026년 하반기 청약시장은 브랜드·입지·시공 안정성을 기준으로 극단적 쏠림이 현실화됐다. 분양가 상한제의 역설과 진짜 청약 생존 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-21',
    title_en: 'Only Brands Survive: The True Nature of 2026 H2 Subscription Market Polarization',
    summary_en: 'With premium brand competition at 20.31:1 vs non-brand at 2.17:1, the 2026 second-half subscription market has seen extreme polarization based on brand, location, and construction stability.'
  },
  {
    id: 207,
    url: 'article_20260721_2_reconstruction_v2.html',
    category: '재개발',
    title: '23년 만에 깨어난 강남 재건축의 신호탄: 은마·잠실5단지 인가가 가져올 시장 대변혁',
    summary: '은마아파트와 잠실주공5단지가 7월 나란히 사업시행계획인가를 받으며 강남 재건축 시대가 열렸다. 1만2천 가구 재편이 몰고 올 이주 충격·공급 변화·투자 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-21',
    title_en: 'Gangnam Redevelopment Awakens After 23 Years: The Market Upheaval From Eunma and Jamsil5 Approval',
    summary_en: 'Eunma Apartments and Jamsil Jugong Complex 5 received project implementation approvals in July, marking the dawn of Gangnam\'s reconstruction era after 23 years of delays.'
  },
  {
    id: 206,
    url: 'article_20260720_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 75주 연속 상승…강북·역세권 중심 \'불꽃 상승\', 언제까지 가나?',
    summary: '서울 아파트 매매가격이 75주 연속 상승세를 이어가며 역대 최장 기록을 향해 달리고 있다. 강북권이 강남권 상승률을 앞지르는 이례적 역전 현상과 대단지·역세권 중심 매수세를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-20',
    title_en: 'Seoul Apartments Rise for 75 Consecutive Weeks — Will Gangbuk\'s Surge Ever Stop?',
    summary_en: 'Seoul apartment prices have extended their streak to 75 consecutive weeks of gains, closing in on the all-time record. An unprecedented reversal sees northern Seoul outpacing Gangnam, driven by transit-adjacent large-complex demand.'
  },
  {
    id: 205,
    url: 'article_20260720_2_policy_v2.html',
    category: '정책',
    title: '집값은 그대로, 빚만 못 냈다 — 6.27대책·스트레스DSR 3단계 1년, 냉정한 성적표',
    summary: '이재명 정부의 6.27 부동산 대책과 스트레스 DSR 3단계 시행 1년을 냉정하게 평가한다. 대출 한도는 줄었지만 집값은 75주째 오르고 있는 역설과 공급 없는 수요 억제 정책의 한계를 짚는다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-20',
    title_en: 'Debt Blocked, Prices Unchanged — A One-Year Report Card on Korea\'s 6.27 Policy and Stress DSR Stage 3',
    summary_en: 'A critical review of the Lee Jae-myung government\'s landmark 6.27 real estate measures and Stress DSR Stage 3 one year on. Loan limits shrank but home prices kept rising for 75 weeks — exposing the limits of demand suppression without supply expansion.'
  },
  {
    id: 204,
    url: 'article_20260719_1_overseas_v2.html',
    category: '해외',
    title: '엔화의 역설: 일본·미국 부동산에 올인하는 한국 투자자들, 기회인가 함정인가?',
    summary: '엔화 약세와 미국 금리 하락으로 해외 부동산에 눈을 돌리는 한국 투자자가 급증하고 있다. 도쿄·오사카·미국 선벨트의 투자 매력과 환율·법적 리스크를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-19',
    title_en: 'The Yen Paradox: Are Korean Investors Betting Everything on Japanese and US Real Estate?',
    summary_en: 'Korean investors are flocking to overseas real estate amid yen weakness and US rate cuts. This analysis covers Tokyo, Osaka, and US markets alongside key currency and legal risks.'
  },
  {
    id: 203,
    url: 'article_20260719_2_column_v2.html',
    category: '칼럼',
    title: '공급절벽·전세난·실수요... 서울 집값이 멈추지 않는 3가지 이유',
    summary: '2026년 하반기 서울 부동산은 공급 절벽, 전세난 심화, 실수요자 매수 유입이라는 삼중 구조가 집값을 지탱한다. 전문가 10인이 입을 모은 구조적 원인과 실수요자 대응 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-19',
    title_en: 'Three Reasons Seoul Home Prices Won\'t Stop Rising: Supply Cliff, Rent Crisis, Real Demand',
    summary_en: 'Seoul\'s H2 2026 apartment market is propped up by a triple structure: supply shortage, worsening rent crisis, and end-user demand. Ten experts explain the structural causes and buyer strategies.'
  },
  {
    id: 202,
    url: 'article_20260718_1_redevelopment_v2.html',
    category: '재개발',
    title: '23년의 기다림이 끝났다: 은마 인가부터 1기 신도시 2차 경쟁까지, 재건축 지형이 바뀐다',
    summary: '은마아파트가 23년 만에 사업시행계획 인가를 받아 2028년 착공 가시권에 들어왔다. 동시에 1기 신도시 분당 2차 선도지구 경쟁이 본격화되며 정비사업 지형이 크게 바뀌고 있다. 이주 수요와 분담금이 핵심 변수다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-18',
    title_en: '23 Years of Waiting Ends: From Eunma Apartment Approval to 1st-Generation New Town Redevelopment Battles',
    summary_en: 'Eunma Apartment received its construction permit after 23 years, with 2028 groundbreaking now in sight. The 2nd-round new town redevelopment competition is also heating up. Migration demand and contribution fees are the key variables.'
  },
  {
    id: 201,
    url: 'article_20260718_2_investment_v2.html',
    category: '투자',
    title: '감정가보다 13% 더 썼다: 서울 소형 아파트 경매 과열, 지금 사도 되는가',
    summary: '서울 소형 아파트 경매 낙찰가율이 112.8%를 돌파했다. 감정가 대비 13% 초과 지불은 할인 매수 매력 소진을 의미한다. 2026년 하반기 서울 부동산 투자 전략을 옥석 가리기 관점에서 분석한다.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-18',
    title_en: 'Paying 13% Above Appraisal: Is Seoul Small Apartment Auction Market Overheated?',
    summary_en: 'Seoul\'s small apartment auction price ratio hit 112.8%. Overpaying 13% above appraisal signals the end of auction bargains. We analyze 2H 2026 investment strategy from a selective filtering perspective.'
  },
  {
    id: 200,
    url: 'article_20260717_2_subscription_v2.html',
    category: '분양',
    title: '하반기 분양 \'큰 장\'이 온다 — 방배·흑석·3기 신도시, 내 청약 전략은?',
    summary: '2026 하반기 수도권 분양 8.8만 가구 — 물량은 줄었지만 \'옥석\'은 더 선명해졌다. 방배·흑석 정비사업, 3기 신도시 본청약, 분양가 상한제 단지까지 — 하반기 청약 시장 완전 해부.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-17',
    title_en: 'H2 2026 Big Launch Season — Bangbae, Heukseok & 3rd New Towns: Your Subscription Strategy',
    summary_en: 'Metropolitan Seoul sees 88,000 new units in H2 2026 — fewer in volume but clearer in quality. A full breakdown of the Bangbae·Heukseok redevelopment launches, 3rd new-town main subscriptions, and price-capped developments to watch.'
  },
  {
    id: 199,
    url: 'article_20260717_1_policy_v2.html',
    category: '정책',
    title: '규제 폭탄 1개월 후 — 동탄·기흥·구리, 집값은 잡혔나 잡히지 않았나',
    summary: '3중 규제로 묶은 경기 핵심 지역, 시장의 반응은 정부 기대와 달랐다. 동탄·기흥·구리의 실거래 데이터로 규제 효과를 검증하고, 하반기 추가 규제 가능성을 진단한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-17',
    title_en: 'One Month After the Regulation Blitz — Did Prices Cool in Dongtan, Giheung & Guri?',
    summary_en: 'Triple-regulated Gyeonggi hot spots responded differently than the government expected. Verified using actual transaction data from Dongtan, Giheung and Guri — with a diagnosis of potential additional restrictions in H2.'
  },
  {
    id: 198,
    url: 'article_20260716_2_market_v2.html',
    category: '시장동향',
    title: '규제를 비웃는 서울 집값 — 74주 연속 상승, 지금 어디까지 왔나',
    summary: '서울 아파트 74주 연속 상승, 성북(0.51%)·구로(0.50%)가 강남을 앞지르는 상승 확산이 진행 중이다. 수도권 신축 분양가 1년 새 27% 급등, 상승거래 비중 47.3% — 데이터로 해부하는 2026년 7월 부동산 시장 현황.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-16',
    title_en: 'Seoul Home Prices Defy Regulations — Dissecting 74 Consecutive Weeks of Gains',
    summary_en: 'Seoul apartments rise for 74 consecutive weeks, with Seongbuk (0.51%) and Guro (0.50%) outpacing Gangnam in a spreading rally. Metropolitan new apartment prices surge 27% year-on-year, and 47.3% of deals are at rising prices — a data-driven dissection of Korea\'s real estate market in July 2026.'
  },
  {
    id: 197,
    url: 'article_20260716_1_column_v2.html',
    category: '칼럼',
    title: '공급 절벽과 세제 개편의 교차로에서 — 2026년 하반기 부동산 시장의 딜레마',
    summary: '공급 절벽과 세제 개편이 교차하는 2026년 하반기, 서울 아파트는 74주 연속 상승 중이다. 규제가 오히려 매수를 자극하는 역설, 전세의 매매 전환 압력, 세제 불확실성이 맞물린 세 가지 구조적 딜레마를 해부한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-16',
    title_en: 'At the Crossroads of Supply Cliff and Tax Reform — The H2 2026 Real Estate Market Dilemma',
    summary_en: 'In the second half of 2026, with a supply cliff and tax reform converging, Seoul apartments have risen for 74 consecutive weeks. Dissecting three structural dilemmas: regulations that paradoxically stimulate buying, pressure to convert jeonse to ownership, and mounting tax uncertainty.'
  },
  {
    id: 196,
    url: 'article_20260715_2_overseas_v2.html',
    category: '해외',
    title: '도쿄 집값 1년 새 21% 폭등…일본이 한국 외국인 토허제를 배우는 이유',
    summary: '도쿄 아파트 평균가가 1년 새 21% 급등했다. 엔저와 외국인 매수세에 놀란 일본 정부가 한국의 외국인 토지거래허가제를 벤치마킹하고 있다. 해외 부동산 투자에 시사하는 바를 분석한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-15',
    title_en: 'Tokyo Home Prices Surge 21% in a Year — Why Japan Is Benchmarking Korea\'s Foreign Land Transaction Permit System',
    summary_en: 'Tokyo apartment prices jumped 21% in one year. Alarmed by yen weakness and a surge in foreign buying, Japan is studying Korea\'s foreign land transaction permit system. An analysis of the implications for overseas real estate investors.'
  },
  {
    id: 195,
    url: 'article_20260715_1_investment_v2.html',
    category: '투자분석',
    title: '경매 낙찰가율 101.7% 돌파…스트레스 DSR 3단계 시대, 진짜 투자 기회는 어디에 있나',
    summary: '서울 아파트 경매 낙찰가율이 3개월 연속 100%를 넘어섰다. 스트레스 DSR 3단계가 시행된 현실에서 부동산 투자의 옥석을 가리는 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-15',
    title_en: 'Auction Closing Rate Breaks 101.7% — Where Are the Real Investment Opportunities in the Stress DSR Phase 3 Era?',
    summary_en: 'Seoul apartment auction closing rates have exceeded 100% for three consecutive months. With Stress DSR Phase 3 now in effect, an in-depth analysis of strategies to separate winners from losers in today\'s real estate investment landscape.'
  },
  {
    id: 194,
    url: 'article_20260714_2_재개발재건축_v2.html',
    category: '재개발',
    title: '은마아파트 23년 만의 재건축 인가 — 서울 정비사업 속도전이 바꿀 강남의 미래',
    summary: '서울시가 부시장급 공정 컨트롤타워를 세우고 31만 호 착공에 나섰다. 은마·잠실5단지 인가를 기폭제로 압구정까지 이어지는 강남 재건축 도미노를 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-14',
    title_en: 'Eunma Apartments Gets Reconstruction Approval After 23 Years — How Seoul\'s Redevelopment Race Will Reshape Gangnam',
    summary_en: 'Seoul City established a vice-mayor-level project management control tower and launched 310,000 units for construction. Analyzing the Gangnam reconstruction domino effect from Eunma and Jamsil 5-danji approvals toward Apgujeong.'
  },
  {
    id: 193,
    url: 'article_20260714_1_분양청약_v2.html',
    category: '분양',
    title: '서울 아파트 분양가 3.3㎡당 6,355만원 시대 — 지금 청약해야 하나, 버텨야 하나',
    summary: '2026년 7월 서울 신규 분양가가 역대 최고치를 돌파했다. 3년 만에 66% 폭등한 분양가 속에서 실수요자가 선택해야 할 청약 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-14',
    title_en: 'Seoul Apartment Presale Price Hits 63.55 Million Won per 3.3㎡ — Subscribe Now or Wait It Out?',
    summary_en: 'Seoul\'s new apartment presale price broke an all-time high in July 2026. A deep analysis of subscription strategies for end-users amid a 66% price surge in just three years.'
  },
  {
    id: 192,
    url: 'article_20260713_2_policy_v2.html',
    category: '정책',
    title: '동탄·기흥·구리 \'3중 규제\' 해부 — 갭투자 차단인가, 시장 왜곡인가?',
    summary: '동탄·기흥·구리에 투기과열지구·조정대상지역·토지거래허가구역이 동시 발효됐다. 이재명 정부 출범 이후 가장 강력한 규제 패키지, 그 실효성을 냉정하게 해부한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 정책분석팀',
    date: '2026-07-13',
    title_en: 'Dissecting Dongtan·Giheung·Guri\'s Triple Regulation — Gap Investment Crackdown or Market Distortion?',
    summary_en: 'Speculative overheating zone, adjustment-target area, and land transaction permit zone all took effect simultaneously. A cold-eyed assessment of the Lee Jae-myung government\'s strongest regulation package to date.'
  },
  {
    id: 191,
    url: 'article_20260713_1_market_v2.html',
    category: '시장동향',
    title: '강남을 넘어선 성북·구로의 반란 — 서울 아파트 상승축이 바뀌고 있다',
    summary: '서울 아파트 7월 1주 0.30% 상승 속, 성북구(0.51%)·구로구(0.50%)가 강남을 앞질렀다. 강남 중심의 공식이 무너지고 비강남권이 새로운 상승축으로 부상하는 구조적 변화를 짚는다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-13',
    title_en: 'Seongbuk and Guro Overtake Gangnam — Seoul\'s Apartment Rally Axis Is Shifting',
    summary_en: 'Seoul apartments rose 0.30% in the first week of July. Seongbuk-gu (0.51%) and Guro-gu (0.50%) led the way, overtaking Gangnam. A structural analysis of non-Gangnam districts emerging as Seoul\'s new growth axis.'
  },
  {
    id: 190,
    url: 'article_20260712_2_column_v2.html',
    category: '칼럼',
    title: '집값 오른다는데 나는 왜 못 사나 — 2026년 7월, 실수요자의 진짜 딜레마',
    summary: '서울 아파트가 0.30% 또 올랐다. \'지금 사야 하나, 기다려야 하나.\' 매번 반복되는 이 질문에 전문가들은 어떤 답을 내놓는가. 2026년 하반기 시장 본질을 해부한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-12',
    title_en: 'Why Can\'t I Buy Despite Rising Home Prices — The Real Dilemma for End-Users in July 2026',
    summary_en: 'Seoul apartments rose another 0.30%. \'Should I buy now or wait?\' This question repeats endlessly. What answers do experts offer? A deep dive into the true nature of the H2 2026 market.'
  },
  {
    id: 189,
    url: 'article_20260712_1_overseas_v2.html',
    category: '해외',
    title: '엔화 약세의 끝이 보인다 — 지금이 일본 부동산 \'마지막 기회\'인가',
    summary: '엔화 약세와 오사카 IR 개발 호재가 겹친 2026년, 한국인 투자자들이 일본 부동산에 몰리고 있다. 진짜 기회인지, 아니면 위험한 착각인지 냉정하게 따져본다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-12',
    title_en: 'The End of Yen Weakness Is in Sight — Is This the \'Last Chance\' for Japanese Real Estate?',
    summary_en: 'With yen weakness overlapping Osaka IR development tailwinds in 2026, Korean investors are flocking to Japanese real estate. Is it a real opportunity, or a dangerous illusion? A cold-eyed assessment.'
  },
  {
    id: 188,
    url: 'article_20260710_2_subscription_v2.html',
    category: '분양',
    title: '7월 수도권 3.2만 가구 쏟아진다…\'반세권\' 단지 로또 vs 지방 미달의 대격차',
    summary: '2026년 7월 전국 3.7만 가구가 분양된다. 수도권은 반도체 클러스터 인근 \'반세권\' 단지가 청약 시장을 달구는 반면, 지방은 미달이 현실화되고 있다. 지금 어디에 청약해야 하는가.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-10',
    title_en: '32,000 Units Flood Seoul Metro in July… \'Semiconductor Belt\' Lottery vs. Provincial Shortfall: The Great Divide',
    summary_en: 'A total of 37,000 units go on presale nationwide in July 2026. While \'semiconductor belt\' apartments near chip clusters are heating up metro subscription markets, provincial shortfalls are becoming reality. Where should you apply now?'
  },
  {
    id: 187,
    url: 'article_20260710_1_policy_v2.html',
    category: '정책',
    title: '동탄·기흥·구리 3중 규제 폭탄, 그리고 7월 말 세제개편안의 충격 예고',
    summary: '동탄·기흥·구리가 투기과열지구·조정대상지역으로 지정된 데 이어 7월 말 보유세·거래세 동시 개편안이 예고됐다. 반도체머니가 만들어낸 집값 버블, 정부의 칼날은 어디까지 닿을 것인가.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-10',
    title_en: 'Dongtan·Giheung·Guri Triple Regulation Bomb, and the Coming Shock of Late-July Tax Reform',
    summary_en: 'Following the designation of Dongtan, Giheung, and Guri as speculative overheating and adjustment-target zones, a simultaneous overhaul of property and transaction taxes has been announced for late July. How far will the government\'s blade reach into the housing bubble inflated by semiconductor money?'
  },
  {
    id: 186,
    url: 'article_20260709_2_market_v2.html',
    category: '시장동향',
    title: '매매가 전세 추월·주간 0.30% 상승… 7월에도 식지 않는 서울 아파트 열기',
    summary: '5월 서울 아파트 매매 거래가 4년 만에 전세를 앞질렀다. 규제에도 불구하고 수도권 전역으로 번지는 오름세와 양극화 심화의 현장을 지역별로 짚는다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-09',
    title_en: 'Sale Price Overtakes Jeonse, Weekly +0.30%… Seoul Apartment Heat Refuses to Cool in July',
    summary_en: 'Seoul apartment sales transactions surpassed jeonse deals for the first time in four years in May. A region-by-region analysis of the rising tide spreading across the Seoul metro area and deepening polarization despite regulations.'
  },
  {
    id: 185,
    url: 'article_20260709_1_column_v2.html',
    category: '칼럼',
    title: '규제가 집값을 올린다? — 동탄·구리·기흥 사태가 드러낸 한국 부동산의 역설',
    summary: '7월 1일 규제지역 지정 이후에도 동탄 아파트는 주간 1.29% 올랐다. 정부 규제가 오히려 시장을 자극하는 구조적 아이러니를 해부한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-09',
    title_en: 'Do Regulations Drive Up Home Prices? The Paradox Revealed by the Dongtan, Guri, and Giheung Situations',
    summary_en: 'Dongtan apartments rose 1.29% week-on-week even after being designated a regulated zone on July 1. An anatomy of the structural irony where government regulations actually stimulate the market.'
  },
  {
    id: 184,
    url: 'article_20260708_2_overseas_v2.html',
    category: '해외',
    title: '국내 규제 피해 어디로? 2026 한국인 해외 부동산 투자 완전 가이드 — 일본·동남아·미국, 지금 사도 될까',
    summary: '한국인 일본 부동산 투자 3년 만에 3배 급증, 동남아 러브콜 봇물 — 국내 규제 탈출구의 실체와 함정을 해부한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-08',
    title_en: 'Where to Go to Escape Domestic Regulations? Complete Guide to Korean Overseas Real Estate Investment in 2026 — Japan, Southeast Asia, U.S.',
    summary_en: 'Korean investment in Japanese real estate tripled in three years, Southeast Asian markets beckoning — a deep dive into the reality and pitfalls of overseas escape routes from domestic regulations.'
  },
  {
    id: 183,
    url: 'article_20260708_1_investment_v2.html',
    category: '투자분석',
    title: '규제의 벽 앞에서 살아남는 법: 2026 하반기 부동산 투자 생존 전략 완전 해부',
    summary: '경매 낙찰가율 100% 돌파, 갭투자 전면 금지 이후 새 국면에 진입한 한국 부동산 투자 지형도를 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-08',
    title_en: 'How to Survive the Regulatory Wall: A Complete Breakdown of H2 2026 Real Estate Investment Survival Strategies',
    summary_en: 'Auction closing rate surpasses 100%, gap investing fully banned — analyzing Korea\'s real estate investment landscape after entering a new phase.'
  },
  {
    id: 182,
    url: 'article_20260706_2_policy_v2.html',
    category: '정책',
    title: '스트레스 DSR 3단계 + 보유세 강화 — 이재명 정부의 부동산 이중 처방, 시장을 잡을 수 있는가',
    summary: '스트레스 DSR 3단계 전면 시행으로 연소득 1억 기준 대출한도 1억원 이상 축소, 규제지역 LTV 40% + 가액별 한도까지 더해진 이중 처방. 이재명 정부는 OECD 권고를 따라 보유세 강화 세제개편도 준비 중이지만 서울 6월 매매가는 0.57% 상승하며 규제 효과가 제한적임을 보여주고 있다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-06',
    title_en: 'Stress DSR Phase 3 + Property Tax Hike — Can the Lee Jae-myung Government\'s Real Estate Double Prescription Tame the Market?',
    summary_en: 'Stress DSR Phase 3 slashes loan limits by over 100 million won for those earning 100M annually, compounded by LTV caps and amount-based ceilings in regulated zones. Despite preparations for property tax reform following OECD recommendations, Seoul\'s June apartment prices still rose 0.57%, revealing the limits of demand-side suppression.'
  },
  {
    id: 181,
    url: 'article_20260706_1_market_v2.html',
    category: '시장동향',
    title: '재건축 분양가 27억 시대 — 서울 아파트 7월 상승 가속의 진짜 원인',
    summary: '7월 1주 서울 매매가 +0.21%, 수도권 +0.22% 상승 지속. 6월 월간 전국 변동률 0.57%로 4·5·6월 연속 오름폭 확대. 서울 올해 입주물량 7,000가구로 10년 만에 최저치, 노량진 뉴타운 84㎡ 최고 분양가 27억원, 매매수급지수 108.3 — 구조적 상승 압력 3중 분석.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-06',
    title_en: 'The Era of 2.7 Billion Won Presale Prices — The Real Reasons Behind Seoul\'s Accelerating July Rally',
    summary_en: 'Seoul apartment prices rose 0.21% in the first week of July, with the metro area up 0.22%. Monthly nationwide change hit 0.57% in June, expanding for three straight months. Seoul\'s 2026 move-in supply hits a 10-year low at 7,000 units, Noryangjin New Town 84㎡ tops 2.7 billion won, and the supply-demand index reaches 108.3 — a three-pronged structural analysis.'
  },
  {
    id: 180,
    url: 'article_20260705_2_column_v2.html',
    category: '칼럼',
    title: '집값 양극화, 이제는 \'구조\'다 — 수도권과 지방이 다른 나라가 된 이유',
    summary: '서울 강남은 신고가, 지방은 역전세 공포. 2025년 서울 집값 11.26% 상승, 지방 12개 광역시도 하락이라는 숫자가 보여주는 현실은 단순하다. 한국 부동산은 더 이상 전국 단일 시장이 아니다. 이 양극화가 정책 실패가 아닌 구조적 전환임을 직시해야 한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-05',
    title_en: 'Home Price Polarization Is Now \'Structural\' — Why the Metro and Regions Have Become Different Countries',
    summary_en: 'Gangnam hits record highs while regional markets face reverse-jeonse panic. Seoul\'s 11.26% rise in 2025 against declines in 12 out of 17 regions tells a simple story: Korean real estate is no longer one national market. This polarization is not a policy failure — it is a structural shift that demands clear-eyed recognition.'
  },
  {
    id: 179,
    url: 'article_20260705_1_overseas_v2.html',
    category: '해외',
    title: '엔화 약세 마지막 기회? 2026년 일본 부동산 투자 완전 해부',
    summary: '100엔당 150원대 중반, 여전히 열려 있는 엔저의 창. BOJ 금리 인상 기조 속 2026년이 엔화 약세를 활용한 해외 부동산 투자의 \'마지막 창\'이 될 수 있다는 분석이 힘을 얻고 있다. 도쿄 수익률·환율 리스크·세금 문제를 한 번에 해부한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-05',
    title_en: 'The Last Window of Yen Weakness? A Complete Breakdown of Japan Real Estate Investment in 2026',
    summary_en: 'At 150-something won per 100 yen, the weak-yen window remains open — but not for long. With the BOJ on a gradual rate-hike path, analysts say 2026 may be the last chance to leverage yen weakness for overseas real estate. Tokyo yields, currency risk, and tax traps — all dissected in one place.'
  },
  {
    id: 178,
    url: 'article_20260704_2_investment_v2.html',
    category: '투자분석',
    title: '분양가 역대 최고인데 왜 사람들은 청약 포기 안 할까 — 2026년 하반기 부동산 투자 생존전략',
    summary: '서울 민간아파트 평균 분양가 3.3㎡당 5,838만원 역대 최고치, 경매 낙찰가율 상승, GTX 다핵 구조 전환. 2026년 하반기 부동산 시장은 양극화가 심화되는 가운데서도 선택적 상승장이 펼쳐진다. 전략적 투자 인사이트를 정리한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 투자분석팀',
    date: '2026-07-04',
    title_en: 'Record-High Presale Prices — Yet Why Won\'t People Give Up on Subscriptions? 2026 H2 Real Estate Investment Survival Strategy',
    summary_en: 'Seoul private apartment average presale price hits a record 5,838 won per 3.3㎡, auction bid rates rise, and GTX reshapes the metro into a multi-core structure. The H2 2026 real estate market sees deepening polarization alongside a selective rally — strategic investment insights compiled.'
  },
  {
    id: 177,
    url: 'article_20260704_1_redevelopment_v2.html',
    category: '재개발',
    title: '분당 선도지구 사업시행자 확정! 재건축 도미노 시작됐다 — 당신 단지는 몇 번째?',
    summary: '분당 신도시 선도지구 3개 결합구역 사업시행자 지정 고시 완료. 재건축진단 규제 완화부터 2차 선도지구 12,000세대 경쟁까지, 2026년 7월 정비사업 핵심 이슈를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    author: '부동산인사이트 재개발·재건축 분석팀',
    date: '2026-07-04',
    title_en: 'Bundang Pioneer District Developer Confirmed! The Redevelopment Domino Has Started — Which Complex Is Next?',
    summary_en: 'Seongnam City completes designation of project implementers for three combined zones in the Bundang pilot district. From relaxed redevelopment diagnostic regulations to competition for 12,000 units in the second pioneer district — a deep dive into the July 2026 urban renewal landscape.'
  },
  {
    id: 176,
    url: 'article_20260703_2_subscription_v2.html',
    category: '분양',
    title: '7월 청약 대전(大戰): 수도권 3만 가구 쏟아지는데, \'반세권\'에 올인해도 될까?',
    summary: '2026년 7월 수도권 분양 물량이 3만2000가구를 넘어섰다. 반도체 산업단지 배후 \'반세권\'이 핵심으로 떠올랐지만, 10대 건설사 브랜드 쏠림과 비수기 거래 절벽이라는 복병도 공존한다. 청약 전략을 총정리한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-03',
    title_en: 'July Subscription War: With 30,000 Units Flooding the Metro Area, Should You Go All-In on \'Semiconductor Belt\' Apartments?',
    summary_en: 'Metro-area presale supply for July 2026 has topped 32,000 units. The \'semiconductor belt\' has emerged as the key theme — but brand concentration among top-10 builders and a summer transaction freeze lurk as risks. A complete breakdown of subscription strategies.'
  },
  {
    id: 175,
    url: 'article_20260703_1_policy_v2.html',
    category: '정책',
    title: '6.30 부동산 대책 완전 해부: 동탄·기흥·구리 3중 규제, 시장은 어디로 가나',
    summary: '6월 30일 정부가 전격 발표한 동탄·기흥·구리 투기과열지구 지정의 배경과 실제 효과를 냉정하게 분석한다. 갭투자 차단과 대출 축소, 토지거래허가구역 3중 규제의 실질적 의미를 짚는다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-03',
    title_en: 'Full Anatomy of the 6.30 Real Estate Measures: Triple Regulation in Dongtan, Giheung & Guri — Where Does the Market Go From Here?',
    summary_en: 'A cold-eyed analysis of the government\'s surprise June 30 designation of Dongtan, Giheung, and Guri as speculative overheating districts — the background, real effects, gap-investment crackdown, loan cuts, and what the triple layer of land-transaction restrictions actually means.'
  },
  {
    id: 174,
    url: 'article_20260702_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 72주 연속 상승 — \'이 상승\'의 끝은 어디인가?',
    summary: '6월 마지막 주 서울 매매가격지수 0.27% 상승, 전세 12년 8개월 만 최고 상승폭 — 동탄 규제지역 재지정·전세 최고 상승·공급절벽 3중고 속 시장 흐름을 총정리한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-07-02',
    title_en: 'Seoul Apartments Rise for 72 Consecutive Weeks — Where Does This Rally End?',
    summary_en: 'Seoul\'s apartment price index rose 0.27% in the final week of June, with jeonse hitting its highest gain in 12 years and 8 months. A comprehensive market roundup amid the triple headwinds of Dongtan\'s re-regulated zone status, surging jeonse, and a supply cliff.'
  },
  {
    id: 173,
    url: 'article_20260702_1_column_v2.html',
    category: '칼럼',
    title: '72주의 침묵 — 멈추지 않는 집값, 이제 우리는 무엇을 직시해야 하나',
    summary: '숫자에 마비가 온다. 서울 아파트값 72주 연속 상승이 이제는 뉴스가 아닌 배경이 되어버렸다. 공급 절벽·동탄 규제 재지정·정책 실패의 타임라인 — 이 시장은 정상인가, 아니면 우리가 \'정상\'에 익숙해진 것인가.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집위원',
    date: '2026-07-02',
    title_en: '72 Weeks of Silence — Unrelenting Home Prices: What Must We Now Confront?',
    summary_en: 'Seoul apartment prices have risen for 72 consecutive weeks — once a headline, now wallpaper. A supply cliff, Dongtan\'s re-designation as a regulated zone, and a policy timeline of failure — is this market normal, or have we simply grown accustomed to what is not?'
  },
  {
    id: 172,
    url: 'article_20260701_2_overseas_v2.html',
    category: '해외',
    title: '엔저 끝물인가 황금기인가 — 2026 한국인의 일본·미국 부동산 진출 완전 해부',
    summary: '엔화 약세와 미국 모기지 금리 하락이 겹치는 2026년, 도쿄 원룸 5% 수익률 vs. 미국 선별적 회복 — 어디에 베팅할 것인가. 한국인의 해외 부동산 투자 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-01',
    title_en: 'Is the Weak Yen Fading or a Golden Age? — A Complete Breakdown of Korean Investment in Japan and U.S. Real Estate in 2026',
    summary_en: 'With yen weakness and falling U.S. mortgage rates converging in 2026, Tokyo studio yields hit 5% while the U.S. shows selective recovery — where should you bet? An in-depth analysis of overseas real estate investment strategies for Korean investors.'
  },
  {
    id: 171,
    url: 'article_20260701_1_investment_v2.html',
    category: '투자분석',
    title: '서울 경매 낙찰가율 100% 재돌파… 2026 하반기 부동산 투자, 지금이 기회인가 함정인가',
    summary: '2026년 5월 서울 아파트 경매 낙찰가율이 100%를 재돌파했다. 경매 시장 과열 신호 속 옥석 가리기 전략 완전 해부 — 진짜 수익률은 어디서 나오나.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-07-01',
    title_en: 'Seoul Auction Win-Rate Retops 100% — Is H2 2026 Real Estate Investment an Opportunity or a Trap?',
    summary_en: 'Seoul apartment auction winning-bid rates pierced 100% again in May 2026. A full breakdown of how to separate winners from losers amid overheating auction signals — where does real yield actually come from?'
  },
  {
    id: 170,
    url: 'article_20260629_2_policy_v2.html',
    category: '정책',
    title: '규제로는 집값 못 잡는다… 이재명 정부 부동산 정책 1년의 민낯',
    summary: '보유세 강화 본격화, 공급 절벽, 대출 규제의 삼각 딜레마 — 정책은 어디로 가고 있는가. 이재명 정부 출범 1년, 규제 일변도 부동산 정책의 성과와 한계를 냉정하게 해부한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-29',
    title_en: 'Regulations Can\'t Tame Home Prices — The Naked Truth of the Lee Government\'s One Year of Real Estate Policy',
    summary_en: 'The triple dilemma of accelerating property-tax hikes, a supply cliff, and lending restrictions — where is policy headed? A cold-eyed dissection of the successes and limits of the Lee Jae-myung administration\'s regulation-first approach after one year.'
  },
  {
    id: 169,
    url: 'article_20260629_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트값 1년 만에 15% 폭등… 강남을 넘어 강북·외곽까지 불길 번진다',
    summary: '규제에도 꺾이지 않는 상승세, 소형 아파트 쏠림 현상과 지역 확산이 말해주는 진짜 시장의 속내. 강남을 넘어 강북·외곽까지 번지는 상승 불길의 구조적 원인을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-06-29',
    title_en: 'Seoul Apartment Prices Explode 15% in a Year — The Fire Spreads from Gangnam to Gangbuk and the Outskirts',
    summary_en: 'An unstoppable rally despite regulations, a rush into small units, and geographic spread — what the market is really saying. Analyzing the structural causes behind price gains that are now spreading beyond Gangnam to Gangbuk and the city\'s outskirts.'
  },
  {
    id: 168,
    url: 'article_20260628_1_해외부동산_v2.html',
    category: '해외',
    title: '도쿄 vs 미국, 2026년 한국인의 최적 해외 부동산 투자지는 어디인가?',
    summary: '엔저 기회와 달러 자산의 안정성 사이에서 선택의 기로에 선 한국인 투자자들. 도쿄 소형 임대 수익형과 미국 멀티패밀리 자산의 핵심 변수를 정면 비교하고, 환율 리스크·수익률·투자자 유형별 최적 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-28',
    title_en: 'Tokyo vs. the U.S.: Where Should Koreans Invest in Overseas Real Estate in 2026?',
    summary_en: 'Korean investors stand at a crossroads between weak-yen opportunities and the stability of dollar assets. A head-to-head comparison of Tokyo small-unit rental yields and U.S. multifamily assets — currency risk, returns, and the optimal strategy by investor type.'
  },
  {
    id: 167,
    url: 'article_20260628_2_칼럼_v2.html',
    category: '칼럼',
    title: '지방선거 끝났다, 이재명 정부의 부동산 강공이 이제 시작된다',
    summary: '6·3 지방선거 완승 이후 이재명 정부가 "불로소득 공화국 탈출"을 선언했다. 2028년 총선까지 2년, 보유세 강화·세제 개편·투기 차단 패키지의 실체와 68주 연속 상승 중인 서울 집값에 미칠 충격을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집위원',
    date: '2026-06-28',
    title_en: 'Local Elections Are Over — The Lee Government\'s Real Estate Crackdown Is Now Beginning',
    summary_en: 'After a landslide win in the June 3 local elections, the Lee Jae-myung government declared its mission to escape the "unearned-income republic." With two years until the 2028 general election, an analysis of the coming tax-hike, zoning, and anti-speculation package — and the shock it will deliver to Seoul\'s 68-week price rally.'
  },
  {
    id: 166,
    url: 'article_20260627_2_investment_v2.html',
    category: '투자분석',
    title: '금리 인하 시대의 부동산 투자, 지금 \'영끌\'해도 될까? 2026 하반기 옥석 가리기 전략',
    summary: '2026년 하반기 금리 인하 기대감이 부동산 투자 심리를 자극하고 있다. 다주택자 세제 변화, 경매 시장 양극화, 입지별 수익률 격차 — 지금 어디에 투자해야 하는가.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-27',
    title_en: 'Real Estate Investment in the Rate-Cut Era — Should You Go All-In Now? H2 2026 Separating the Wheat from the Chaff',
    summary_en: 'Rate-cut expectations in H2 2026 are stimulating real estate investment sentiment. Multi-home tax changes, auction market polarization, and location-based yield gaps — where should you invest right now?'
  },
  {
    id: 165,
    url: 'article_20260627_1_renewal_v2.html',
    category: '재개발',
    title: '서울 정비사업 8만5천호 착공 선언… 통합재건축이 게임 체인저가 될 수 있을까?',
    summary: '서울시 85개 구역 신속착공 발표와 통합재건축 부상 — 공사비 폭등·사업성 악화로 멈춰 선 정비사업, 이제 어떻게 돌파할 것인가.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-27',
    title_en: 'Seoul Declares 85,000-Unit Fast-Track Construction — Can Integrated Reconstruction Be the Game Changer?',
    summary_en: 'Seoul announces fast-track starts for 85 redevelopment zones as integrated reconstruction rises — how will stalled projects break through amid soaring construction costs and worsening feasibility?'
  },
  {
    id: 164,
    url: 'article_20260626_1_policy_v2.html',
    category: '정책',
    title: '이재명 정부 부동산 규제 완전 해부 — 대출 6-4-2 원칙, 토허제 확대, 양도세 중과… 지금 집 사도 되는가?',
    summary: '이재명 정부가 내놓은 6·27 대출 규제, 토지거래허가구역 확대, 양도세 중과 부활까지. 2026년 6월 기준 부동산 규제 전면 해부와 실수요자 대응 전략.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-26',
    title_en: 'Full Anatomy of the Lee Government\'s Real Estate Regulations — The 6-4-2 Loan Rule, Expanded Transaction Permits, and Reinstated Capital-Gains Tax: Should You Buy Now?',
    summary_en: 'From the 6·27 loan restrictions and expanded land-transaction permit zones to the reinstatement of capital-gains surcharges — a complete dissection of Korea\'s real estate regulations as of June 2026 and practical response strategies for end-users.'
  },
  {
    id: 163,
    url: 'article_20260626_2_subscription_v2.html',
    category: '분양',
    title: '3기 신도시 6월 청약 폭탄 — 고양창릉·남양주왕숙 5,600가구, 당첨만 되면 3억 번다?',
    summary: '2026년 6월 고양창릉·남양주왕숙 공공분양 5,600가구 청약 일정·자격·전략 완전 정리. 분양가 시세 차익 얼마나 될까? 당첨 확률 높이는 실전 전략.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-26',
    title_en: 'June Subscription Bomb in the 3rd-Generation New Towns — 5,600 Units in Goyang Changneung & Namyangju Wangsuk: Win and Pocket ₩300M?',
    summary_en: 'A complete guide to the June 2026 public pre-sale of 5,600 units across Goyang Changneung and Namyangju Wangsuk: schedule, eligibility, and strategy. How large is the price-to-market-value gap, and what are the real tactics to boost your odds?'
  },
  {
    id: 162,
    url: 'article_20260625_1_column_v2.html',
    category: '칼럼',
    title: '7월 세제 폭탄이 온다 — 이재명 정부의 \'불로소득 공화국\' 탈출 선언, 진짜인가?',
    summary: '이재명 정부가 7월 세제 개편을 통해 종합부동산세 강화와 양도세 장특공제 축소를 예고했다. 실거주 중심 패러다임 전환의 의미와 시장 충격을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집위원',
    date: '2026-06-25',
    title_en: 'The July Tax Bomb Is Coming — Is the Lee Government\'s Declaration to Escape the \'Unearned Income Republic\' for Real?',
    summary_en: 'The Lee Jae-myung government has signaled a July tax overhaul tightening the comprehensive real estate tax and cutting the long-term holding deduction. An in-depth analysis of the shift toward a residency-first paradigm and the market shock to follow.'
  },
  {
    id: 161,
    url: 'article_20260625_2_market_v2.html',
    category: '시장동향',
    title: '강남은 오르고, 지방은 가라앉는다 — 2026 상반기 서울·수도권 부동산 시장 총결산',
    summary: '개포동 40억 신고가, 목동·여의도 재건축 기대 폭등, 전월세의 월세 전환 가속… 2026년 상반기 한국 부동산 시장의 선별적 강세와 양극화의 실체를 파헤친다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 시장팀',
    date: '2026-06-25',
    title_en: 'Gangnam Rises, Provinces Sink — A Full Recap of the Seoul and Metro Area Real Estate Market in H1 2026',
    summary_en: 'Gaepo-dong hits a record KRW 4 billion, Mokdong and Yeouido surge on reconstruction expectations, and jeonse-to-monthly rent conversion accelerates. Uncovering the reality of selective strength and polarization in Korea\'s H1 2026 real estate market.'
  },
  {
    id: 160,
    url: 'article_20260624_2_overseas_v2.html',
    category: '해외',
    title: '엔화 약세 끝물인가, 기회의 마지막 창인가 — 한국인의 도쿄 부동산 투자 실전 분석 2026',
    summary: '엔화 약세와 외국인 수요 급증으로 도쿄 주택 가격이 8~10% 상승하며 임대 수익률 2~7%를 기록 중이다. 엔화가 반등하기 전 마지막 매수 기회인지, 아니면 뒤늦은 진입인지 — 2026년 현재 도쿄 부동산의 냉정한 실전 분석.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-24',
    title_en: 'Is the Weak Yen Fading or Is This the Last Window of Opportunity? — A Practical 2026 Analysis of Tokyo Real Estate for Korean Investors',
    summary_en: 'Tokyo home prices have risen 8–10% on yen weakness and surging foreign demand, with rental yields hitting 2–7%. Is this the last buying window before the yen rebounds, or a belated entry? A clear-eyed 2026 field analysis of Tokyo real estate.'
  },
  {
    id: 159,
    url: 'article_20260624_1_investment_v2.html',
    category: '투자분석',
    title: '토허제 사각지대, 경매가 뚫었다 — 낙찰가율 110% 시대의 부동산 투자 생존 전략',
    summary: '서울 15억 이하 아파트 낙찰가율이 104~112%로 고착화되며 경매 시장이 토허제 사각지대로 떠올랐다. 갭투자 수요가 몰리는 이 시장의 구조적 원인과 실전 투자 생존 전략을 해부한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-24',
    title_en: 'Auctions Pierce the Blind Spot of Transaction Restrictions — Survival Strategies for the 110% Winning-Bid-Rate Era',
    summary_en: 'Seoul apartments under KRW 1.5B are seeing winning bid rates locked in at 104–112%, making auctions a blind spot for transaction restrictions. Dissecting the structural causes behind this gap-investment rush and the real survival strategies for today\'s market.'
  },
  {
    id: 158,
    url: 'article_20260623_2_재건축안전진단_v2.html',
    category: '재개발',
    title: '30년 아파트, 이제 안전진단 없이 재건축 착수 가능…판도가 바뀐다',
    summary: '1994년 도입 이후 30년간 \'재건축의 문지기\'였던 안전진단이 전면 개편됐다. 착수 요건에서 사업 인가 전 요건으로 위치가 바뀌면서 전국 수십만 세대의 노후 아파트에 새 바람이 불어오고 있다. 기회인가, 함정인가.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-23',
    title_en: '30-Year-Old Apartments Can Now Begin Reconstruction Without Safety Inspection — The Rules Have Changed',
    summary_en: 'The safety inspection system that served as the \'gatekeeper of reconstruction\' for 30 years since 1994 has been overhauled. As it shifts from a startup requirement to a pre-approval condition, a new wave of opportunity is sweeping hundreds of thousands of aging apartments nationwide. Opportunity or trap?'
  },
  {
    id: 157,
    url: 'article_20260623_1_청약양극화_v2.html',
    category: '분양',
    title: '서울 153:1 vs 지방 줄미달…청약 시장의 \'두 얼굴\'이 말하는 것',
    summary: '분양가 상한제라는 단 하나의 변수가 만들어낸 극단적 양극화. 서울은 청약 전쟁터가 됐고 지방은 미달의 늪에 빠졌다. 이 구조는 왜 생겼고, 실수요자는 어떻게 대응해야 하는가.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-23',
    title_en: 'Seoul 153:1 vs Provincial Shortfalls — What the \'Two Faces\' of the Subscription Market Are Telling Us',
    summary_en: 'A single variable — the presale price cap — has created extreme polarization. Seoul has become a subscription battleground while the provinces sink into a pool of undersubscription. Why did this structure emerge, and how should end-users respond?'
  },
  {
    id: 156,
    url: 'article_20260622_2_policy_v2.html',
    category: '정책',
    title: '"보유세가 낮다" 이재명 대통령의 선전포고 — 7월 부동산 세제 개편, 집주인이 알아야 할 모든 것',
    summary: '이재명 정부가 7월 종합부동산세 인상과 양도세 장특공제 축소를 예고했다. 역대 가장 강도 높은 부동산 세제 개편이 될 수 있다는 이 대책, 구체적으로 무엇이 어떻게 바뀌고 시장에 어떤 파장을 일으킬까.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-22',
    title_en: '"Holding Taxes Are Too Low" — President Lee\'s Declaration of War: Everything Homeowners Must Know About the July Real Estate Tax Overhaul',
    summary_en: 'The Lee Jae-myung government has signaled a July hike to comprehensive real estate tax and a cut to the long-term holding deduction. What exactly changes and what market shockwaves will follow from what could be the most aggressive property-tax reform in history?'
  },
  {
    id: 155,
    url: 'article_20260622_1_market_v2.html',
    category: '시장동향',
    title: '강남 하락 vs 강북 질주 — 서울 아파트 시장, 두 개의 속도로 달린다',
    summary: '2026년 6월, 서울 아파트 시장은 강남 3구와 강북 외곽 사이에서 전례 없는 양극화 신호를 보내고 있다. 전세가율, 매매 변동률, 거래량 데이터로 시장의 이중 구조를 해부한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-22',
    title_en: 'Gangnam Falls, Gangbuk Surges — Seoul\'s Apartment Market Runs at Two Speeds',
    summary_en: 'In June 2026, Seoul\'s apartment market is sending unprecedented polarization signals between the Gangnam 3 districts and the outer Gangbuk areas. Dissecting the market\'s dual structure through jeonse ratios, price-change rates, and transaction volume data.'
  },
  {
    id: 154,
    url: 'article_20260621_2_column_v2.html',
    category: '칼럼',
    title: '상반기를 모르면 하반기가 안 보인다 — 양도세 폭탄·공급 절벽·전세난의 교차점',
    summary: '2026년 상반기 한국 부동산 시장을 뒤흔든 핵심 5대 이슈를 해부하고, 하반기 시장을 좌우할 세제·전세·금리 변수를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-21',
    title_en: 'Blind to H1, Blind to H2 — At the Crossroads of Capital-Gains Bombs, Supply Cliffs, and a Jeonse Crisis',
    summary_en: 'A dissection of the five key issues that shook Korea\'s real estate market in the first half of 2026, with an in-depth analysis of the tax, jeonse, and interest-rate variables that will define the second half.'
  },
  {
    id: 153,
    url: 'article_20260621_1_overseas_v2.html',
    category: '해외',
    title: '달러·엔·동(VND)의 삼각 전쟁 — 2026년 한국인 해외 부동산 투자 지도를 다시 그린다',
    summary: '미국 모기지 금리 하락, 엔저 지속, 베트남 토지법 개정이 맞물린 2026년. 한국인 해외 부동산 투자자가 반드시 알아야 할 3개국 시장 분석과 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-21',
    title_en: 'The Dollar-Yen-Dong Triangle War — Redrawing the 2026 Map of Korean Overseas Real Estate Investment',
    summary_en: 'US mortgage rate cuts, a third year of yen weakness, and a sweeping revision of Vietnam\'s land law — 2026 is a pivotal year. A three-country market analysis and strategy guide every Korean overseas investor must read.'
  },
  {
    id: 152,
    url: 'article_20260620_2_투자분석_v2.html',
    category: '투자분석',
    title: '지방선거 후 부동산 지도 뒤집힌다? 지금 \'경매\'로 돈 버는 사람들의 진짜 전략',
    summary: '낙찰가율 100% 돌파 후 냉각, 토허제 완화 기대, 다주택자 양도세 유예 연장 논란까지 — 2026년 하반기 부동산 투자의 핵심 변수를 해부한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-20',
    title_en: 'Property Map Flips After Local Elections? The Real Strategy Behind Those Making Money in Auctions Right Now',
    summary_en: 'After auction win-rates topped 100% and then cooled, with hopes for eased transaction permits and controversy over multi-home capital-gains tax deferral extension — dissecting the key variables for second-half 2026 real estate investment.'
  },
  {
    id: 151,
    url: 'article_20260620_1_재건축_v2.html',
    category: '재개발',
    title: '안전진단 사실상 폐지, 목동·은마·잠실까지 뒤흔들다 — 2026 재건축 대격변의 진짜 의미',
    summary: '재건축진단 제도 전면 개편·선도지구 확대·통합심의 도입… 30년 묵은 규제의 벽이 허물어지고 있다. 기대와 현실 사이, 어디에 기회가 있는가?',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-20',
    title_en: 'Safety Diagnosis Effectively Abolished — Shaking Up Mokdong, Eunma, Jamsil and Beyond: The Real Meaning of the 2026 Reconstruction Upheaval',
    summary_en: 'A sweeping overhaul of the reconstruction-diagnosis system, expanded pilot districts, and integrated review introduced — the 30-year wall of regulation is crumbling. Where does the opportunity lie between expectation and reality?'
  },
  {
    id: 150,
    url: 'article_20260619_2_subscription_v2.html',
    category: '분양',
    title: '서울 153대1 vs 지방 줄줄이 미달 — 청약 양극화의 민낯, 2026 하반기 분양 지도',
    summary: '지난달 서울 1순위 경쟁률이 전국 평균의 24배를 넘어선 반면, 비수도권 8개 단지는 모두 1순위 마감에 실패했다. \'청약 로또\'가 서울만의 특권이 된 분양시장의 냉전 구조를 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-19',
    title_en: 'Seoul 153-to-1 vs Provincial Undersubscription — The Bare Face of Subscription Polarization and the H2 2026 Pre-Sale Map',
    summary_en: 'Last month Seoul\'s first-priority competition ratio topped 24 times the national average, while all eight non-capital-region complexes failed to fill first-priority quotas. An analysis of a pre-sale market where the \'subscription lottery\' has become a Seoul-only privilege.'
  },
  {
    id: 149,
    url: 'article_20260619_1_policy_v2.html',
    category: '정책',
    title: '종부세 인상·DSR 3단계·다주택 대출 봉쇄 — 7월 세제 개편이 쏘아 올린 부동산 판도 변화',
    summary: '취임 1년 만에 "보유세가 너무 낮다"고 선언한 이재명 정부. 7월 종합부동산세 인상과 스트레스 DSR 전국 확대가 동시에 닥치며 다주택자와 갭투자자는 더 이상 물러설 곳이 없다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-19',
    title_en: 'Higher Property Tax, Stress DSR Phase 3, and a Multi-Home Loan Lockdown — How July\'s Tax Overhaul Reshapes the Property Landscape',
    summary_en: 'A year into its term, the Lee Jae-myung administration declared that "holding taxes are too low." With July\'s comprehensive property-tax hike and a nationwide expansion of Stress DSR landing at once, multi-home owners and gap investors have nowhere left to retreat.'
  },
  {
    id: 148,
    url: 'article_20260618_2_market_v2.html',
    category: '시장동향',
    title: '"될 곳만 된다" — 2026년 6월 서울 아파트 선별적 상승장의 해부',
    summary: '매매·전세 동반 상승 속에서도 강남·재건축 기대 지역 중심으로 양극화가 심화됐다. 지역별 데이터로 \'선별 상승장\'의 실체를 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-18',
    title_en: '"Only the Chosen Rise" — Dissecting Seoul\'s Selective Apartment Rally of June 2026',
    summary_en: 'Even as both sale and jeonse prices climbed, polarization deepened around Gangnam and reconstruction-expectant districts. A data-driven look at the reality of a selective rally.'
  },
  {
    id: 147,
    url: 'article_20260618_1_column_v2.html',
    category: '칼럼',
    title: '금리 내려도 대출은 막힌다 — 스트레스 DSR 3단계의 역설',
    summary: '2026년 7월 스트레스 DSR 3단계 시행을 앞두고, 금리 인하 기대와 대출규제 강화가 충돌하는 시장의 실상을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-18',
    title_en: 'Rates Fall, Yet Loans Stay Shut — The Paradox of Stress DSR Phase 3',
    summary_en: 'Ahead of the July 2026 rollout of Stress DSR Phase 3, an in-depth analysis of a market where hopes for rate cuts collide with tightening lending rules.'
  },
  {
    id: 146,
    url: 'article_20260617_2_overseas_v2.html',
    category: '해외',
    title: '57조 원의 교훈 — 한국인 해외 부동산 투자, 미국·일본·베트남에서 살아남는 법',
    summary: '국내 금융권 해외 부동산 대체투자 잔액 57조 원, 일부에서 기한이익상실(EOD) 발생. 글로벌 시장의 기회와 함정을 냉철하게 해부한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-17',
    title_en: 'A 57-Trillion-Won Lesson — How Koreans Can Survive Overseas Property Investment in the US, Japan and Vietnam',
    summary_en: 'With domestic financial firms holding 57 trillion won in overseas real estate, and some facing events of default, a cool-headed dissection of global market opportunities and traps.'
  },
  {
    id: 145,
    url: 'article_20260617_1_investment_v2.html',
    category: '투자분석',
    title: '갭투자의 황혼, 그리고 새로운 투자 공식 — 2026년 부동산 투자 생존 전략',
    summary: '경매 낙찰가율 108% 피크 후 냉각, 토허제 강화, 증빙 의무화… 규제의 파도 속에서 살아남는 투자 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-17',
    title_en: 'The Twilight of Gap Investing and a New Formula — A 2026 Real Estate Investment Survival Strategy',
    summary_en: 'After auction win-rates peaked at 108% before cooling, with tighter permit zones and mandatory documentation, an analysis of strategies to survive the wave of regulation.'
  },
  {
    id: 144,
    url: 'article_20260616_2_재건축_v2.html',
    category: '재개발',
    title: '목동 재건축은 \'지금\'이 골든타임 — 10년 기다림이 가속 페달 밟은 이유',
    summary: '14개 단지 전원 정비구역 지정 완료, 절반 이상 신탁 방식 전환, 이주 시점은 2027~2029년. 서울 서남권 최대 정비사업의 속도가 달라졌다.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-16',
    title_en: 'Mokdong Reconstruction Is in Its Golden Hour \'Now\' — Why a Decade-Long Wait Has Hit the Accelerator',
    summary_en: 'All 14 complexes designated as redevelopment zones, more than half converted to the trust method, and relocation set for 2027–2029. The pace of southwestern Seoul\'s largest redevelopment project has changed.'
  },
  {
    id: 143,
    url: 'article_20260616_1_청약_v2.html',
    category: '분양',
    title: '3기 신도시 로또청약의 민낯 — 당신은 정말 당첨될 수 있나?',
    summary: '고양 창릉 S2·S3·S4블록 3,387가구 본청약 임박. 분양가상한제가 만들어낸 \'반값 아파트\'의 기회와 함정을 전면 해부한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-16',
    title_en: 'The Naked Truth of the Third-Phase New Town \'Lottery\' Subscription — Can You Really Win?',
    summary_en: 'With the main subscription for 3,387 units in Goyang Changneung blocks S2, S3 and S4 imminent, a full dissection of the opportunities and traps of the \'half-price apartments\' created by the price-cap system.'
  },
  {
    id: 142,
    url: 'article_20260614_2_column_v2.html',
    category: '칼럼',
    title: '"집이 없으면 더 비싸게 사야 한다" — 서울 공급절벽이 만든 15억 시대의 역설',
    summary: '수요를 억눌러도 공급이 없으면 가격은 버틴다. 공급절벽이 만든 15억 시대의 역설을 짚으며, 2026년 하반기 서울 부동산 시장이 보내는 신호를 냉정하게 해석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-14',
    title_en: '"No Home Means Paying Even More" — The Paradox of the 1.5-Billion-Won Era Born of Seoul\'s Supply Cliff',
    summary_en: 'Suppress demand all you like — without supply, prices hold. Reading the paradox of the 1.5-billion-won era created by the supply cliff, a clear-eyed interpretation of the signals Seoul\'s housing market is sending in the second half of 2026.'
  },
  {
    id: 141,
    url: 'article_20260614_1_overseas_v2.html',
    category: '해외',
    title: '달러·엔화 자산으로 분산하라 — 2026년 미·일 부동산 투자, 지금이 마지막 기회인가?',
    summary: '금리 인하 사이클 진입과 엔화 반등 신호 사이에서, 한국인 투자자가 놓쳐서는 안 될 미국·일본 부동산 시장의 핵심 변수를 해부한다. 달러·엔화 자산 분산 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-14',
    title_en: 'Diversify into Dollar and Yen Assets — Is Now the Last Chance for 2026 U.S. and Japan Real Estate?',
    summary_en: 'Between the start of a rate-cutting cycle and signs of a yen rebound, a dissection of the key variables in the U.S. and Japanese property markets that Korean investors cannot afford to miss — with a strategy for diversifying into dollar- and yen-denominated assets.'
  },
  {
    id: 140,
    url: 'article_20260613_2_investment_v2.html',
    category: '투자분석',
    title: '경매 냉각·양도세 일몰 이후 — 2026 하반기 부동산 투자 생존 전략',
    summary: '1월 정점을 찍은 서울 경매 낙찰가율이 하락세로 전환됐다. 양도세 중과 배제 일몰 충격이 더해지는 지금, 어떤 자산을 사고 어떤 자산을 팔아야 하는가. 하반기 옥석 가리기 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-13',
    title_en: 'After the Auction Chill and the Capital-Gains Tax Sunset — A 2026 Second-Half Real Estate Investment Survival Strategy',
    summary_en: 'Seoul\'s auction winning-bid ratio, which peaked in January, has turned downward. With the sunset of the heavy capital-gains tax exemption adding to the shock, which assets should you buy and which should you sell? A strategy for separating the wheat from the chaff in the second half.'
  },
  {
    id: 139,
    url: 'article_20260613_1_redevelopment_v2.html',
    category: '재개발',
    title: '"지금이 진입 타이밍?" — 77조 정비사업 시대, 속도전의 명과 암을 해부한다',
    summary: '이재명 정부 출범 후 첫 지방선거가 강남·강북을 가릴 것 없이 \'정비사업 속도\'를 1호 공약으로 만들었다. 그러나 공공·민간의 방향이 어긋난 채 달리는 지금, 어디서 기회를 찾아야 하는가.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-13',
    title_en: 'Is Now the Time to Get In? Dissecting the Light and Shadow of the Speed War in the 77-Trillion-Won Redevelopment Era',
    summary_en: 'The first local elections after the Lee Jae-myung administration took office made "redevelopment speed" the No. 1 pledge across both Gangnam and Gangbuk. But with public and private sectors racing in misaligned directions, where should one look for opportunity?'
  },
  {
    id: 138,
    url: 'article_20260611_2_시장동향_v2.html',
    category: '시장동향',
    title: '서울만 오른다: 2026년 6월 부동산 양극화 쇼크 완전분석',
    summary: '2026년 6월 서울 아파트 시세·거래량 최신 동향과 수도권-지방 양극화 심화의 구조적 원인을 짚는다. 거래는 줄었는데 서울 호가는 왜 안 내려오는지, 실수요자 대응 전략까지 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-11',
    title_en: 'Only Seoul Rises: A Complete Analysis of the June 2026 Real Estate Polarization Shock',
    summary_en: 'The latest June 2026 trends in Seoul apartment prices and transaction volumes, and the structural causes of deepening capital-region versus provincial polarization. Why Seoul asking prices stay high even as deals dry up — plus strategies for real demand buyers.'
  },
  {
    id: 137,
    url: 'article_20260611_1_칼럼_v2.html',
    category: '칼럼',
    title: '규제의 역설: 10·15 대책 8개월, 집값은 왜 안 잡히나',
    summary: '10·15 부동산 대책 시행 8개월을 맞아 토지거래허가구역과 스트레스 DSR 3단계가 만들어낸 시장 왜곡의 실체를 심층 분석한다. 규제 3종 세트가 오히려 양극화를 키운 역설의 메커니즘을 해부한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-11',
    title_en: 'The Paradox of Regulation: Eight Months After the Oct. 15 Measures, Why Won\'t Prices Cool?',
    summary_en: 'Eight months into the Oct. 15 property measures, an in-depth look at the market distortions created by land-transaction permit zones and the third phase of stress DSR — dissecting the paradox by which a trio of regulations widened polarization instead.'
  },
  {
    id: 136,
    url: 'article_20260610_2_overseas_v2.html',
    category: '해외',
    title: '미국·일본·동남아 중 어디가 진짜 기회인가—2026년 한국인 해외 부동산 투자 완전 가이드',
    summary: '국내 규제 강화로 해외로 눈 돌리는 한국인 투자자들이 늘고 있다. 미국 모기지 금리 하락, 일본 엔화 약세 지속, 동남아 신흥 시장 급성장… 지금 어디를 봐야 하는지 지역별 냉정한 분석을 제시한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-10',
    title_en: 'Where Is the Real Opportunity — the U.S., Japan, or Southeast Asia? The Complete 2026 Guide to Overseas Real Estate for Korean Investors',
    summary_en: 'As tighter domestic regulation pushes more Korean investors abroad, falling U.S. mortgage rates, a persistently weak yen, and surging Southeast Asian emerging markets all beckon. A clear-eyed, region-by-region analysis of where to look now.'
  },
  {
    id: 135,
    url: 'article_20260610_1_investment_v2.html',
    category: '투자분석',
    title: '갭투자 막혔다, 이제 진짜 고수들은 여기에 몰린다—2026년 부동산 투자 생존 전략 완전 해부',
    summary: '서울 전역 토지거래허가구역 지정, 대출 규제 강화, 경매 낙찰가율 하락… 판이 완전히 바뀌었다. 규제의 파고 속에서 합리적 수익을 추구하는 2026년 부동산 투자 전략을 낱낱이 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-10',
    title_en: 'Gap Investing Is Dead — Here\'s Where the Real Pros Are Moving: A Full Breakdown of 2026 Real Estate Survival Strategy',
    summary_en: 'Citywide land transaction permit zones, tighter lending rules, falling auction winning-bid ratios — the game has completely changed. A thorough analysis of 2026 real estate strategies for pursuing rational returns amid the regulatory storm.'
  },
  {
    id: 134,
    url: 'article_20260609_2_재개발재건축_v2.html',
    category: '재개발',
    title: '80조 정비사업 시장, 이주비 대출 규제에 \'올스톱\' 위기—공급 절벽의 뇌관이 터진다',
    summary: '2026년 서울 정비사업 80조원 시장이 이주비 대출 규제로 91%가 이주 차질. 재건축·재개발 올스톱 위기의 원인과 파장, 정책 해법을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-09',
    title_en: 'An 80-Trillion-Won Redevelopment Market on the Brink as Relocation Loan Curbs Bite — The Supply-Cliff Detonator',
    summary_en: 'Relocation loan restrictions have stalled 91% of Seoul\'s 80-trillion-won redevelopment market. An in-depth analysis of the causes and fallout of the reconstruction shutdown crisis and the policy fixes on the table.'
  },
  {
    id: 133,
    url: 'article_20260609_1_분양청약_v2.html',
    category: '분양',
    title: '서울 전용 84㎡ 평균 분양가 21억 돌파—\'20억 청약 시대\', 당신은 준비됐나?',
    summary: '2026년 6월 분양전망지수 69.4로 급락, 서울 전용84㎡ 평균 분양가 21억 돌파. 공공분양 2.9만호 확대와 고분양가의 충돌 속 실수요자 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-09',
    title_en: 'Seoul\'s Average 84㎡ Presale Price Tops 2.1 Billion Won — Are You Ready for the "2-Billion-Won Subscription Era"?',
    summary_en: 'June 2026\'s presale outlook index plunged to 69.4 as Seoul\'s average 84㎡ presale price topped 2.1 billion won. An analysis of end-user strategy amid the clash between a 29,000-unit public presale expansion and soaring prices.'
  },
  {
    id: 132,
    url: 'article_20260608_2_policy_v2.html',
    category: '정책',
    title: '7월 스트레스DSR 3단계 폭탄 시작…"내 대출 한도 수천만 원 사라진다"',
    summary: '2026년 7월 1일, 전 금융권 가계대출에 스트레스 금리 100% 적용이 시작된다. 연봉 1억 원 차주도 최대 4,800만 원이 줄어드는 이 규제, 집 살 계획이 있다면 지금 당장 대출 전략을 재점검해야 한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 정책팀',
    date: '2026-06-08',
    title_en: 'July\'s Stress DSR Phase 3 Bomb Begins — "Tens of Millions Wiped From My Loan Limit"',
    summary_en: 'On July 1, 2026, a full 100% stress rate kicks in on household lending across all financial sectors. Even a borrower earning 100 million won loses up to 48 million won in capacity — if you plan to buy a home, reassess your loan strategy now.'
  },
  {
    id: 131,
    url: 'article_20260608_1_market_v2.html',
    category: '시장동향',
    title: '거래절벽 속 69주 연속 상승…서울 집값의 역설, 언제까지 계속되나',
    summary: '다주택자 양도세 중과 부활로 거래량이 57% 폭락했지만, 오히려 집값은 상승세를 이어가고 있다. 공급 부족과 매물 잠김이 만들어낸 이 기이한 역설의 실체를 파헤친다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-08',
    title_en: 'A Transaction Cliff Yet 69 Straight Weeks of Gains — How Long Can Seoul\'s Housing Paradox Last?',
    summary_en: 'The return of the multi-home capital gains tax surcharge sent transaction volume plunging 57%, yet home prices keep climbing. A deep dive into the strange paradox created by supply shortages and listing lock-up.'
  },
  {
    id: 130,
    url: 'article_20260607_2_column_v2.html',
    category: '칼럼',
    title: '양도세 중과 부활 이후 시장은 어디로 가나—매물 잠김 vs. 급매 쏟아짐, 둘 중 하나가 틀렸다',
    summary: '2026년 5월 다주택자 양도세 중과 유예 종료 이후 한국 부동산 시장의 구조적 변화를 심층 해설한다. 매물 잠김과 급매 출회라는 상반된 전망 중 어느 쪽이 현실이 될지 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-07',
    title_en: 'Where Does the Market Go After the Capital Gains Tax Surcharge Returns? — Lock-up vs. Fire Sale, One of Them Is Wrong',
    summary_en: 'An in-depth analysis of the structural shift in Korea\'s real estate market after the multi-home capital gains tax surcharge grace period ended in May 2026 — examining which of the two opposing scenarios, listing lock-up or a wave of distressed sales, will become reality.'
  },
  {
    id: 129,
    url: 'article_20260607_1_overseas_v2.html',
    category: '해외',
    title: '엔저의 끝? 아직 늦지 않았다—2026년 한국인 해외 부동산 투자, 지금이 마지막 기회인 이유',
    summary: '2026년 하반기, 미국·일본·동남아 부동산 시장 최신 동향과 한국인 투자자를 위한 실전 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-07',
    title_en: 'The End of the Weak Yen? Not Too Late Yet — Why 2026 Is the Last Chance for Koreans Investing in Overseas Real Estate',
    summary_en: 'An in-depth analysis of the latest trends in the U.S., Japanese, and Southeast Asian real estate markets in H2 2026, with practical strategies for Korean investors.'
  },
  {
    id: 128,
    url: 'article_20260606_2_투자전략_v2.html',
    category: '투자분석',
    title: '3중 규제의 덫, 어디서 살아남나—2026 하반기 부동산 투자 생존 전략',
    summary: '양도세 중과 재시행·LTV 상한 붕괴·토지거래허가구역 확대. 이재명 정부 3중 규제 속에서 실수요자와 투자자가 살아남는 방법을 구체적으로 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-06',
    title_en: 'The Trap of Triple Regulation — A 2026 H2 Real Estate Investment Survival Strategy',
    summary_en: 'Capital gains tax surcharge reinstatement, LTV cap collapse, land transaction permit zone expansion. A concrete analysis of how end-users and investors can survive the Lee Jae-myung administration\'s triple regulation.'
  },
  {
    id: 127,
    url: 'article_20260606_1_재건축이주비_v2.html',
    category: '재개발',
    title: '이주비 대출 \'제로\' 폭탄—서울 재건축 39곳·3만1천 가구 사업 올스톱 위기',
    summary: '이재명 정부의 이주비 대출 규제로 서울 정비사업 90%가 사업 지연 위기에 빠졌다. 다주택자 LTV 0% 룰이 공약 이행과 공급 확대를 동시에 좌초시키는 역설을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-06',
    title_en: 'Relocation Loan "Zero" Bomb — 39 Seoul Reconstruction Sites, 31,000 Households Face Shutdown',
    summary_en: 'The Lee Jae-myung administration\'s relocation loan restrictions push 90% of Seoul redevelopment projects toward delay. An in-depth analysis of the paradox where the multi-home LTV 0% rule derails both pledge fulfillment and supply expansion.'
  },
  {
    id: 126,
    url: 'article_20260604_2_market_v2.html',
    category: '시장동향',
    title: '강남은 식고 강북은 뜬다—서울 아파트 \'두 개의 시장\' 완전 분석',
    summary: '주간 0.25% 상승, 동대문·성동·강북이 견인… 공시가 폭탄 맞은 강남 3구는 숨 고르기. 수도권 양극화가 심화되는 이 순간, 어디에 기회가 있나.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-04',
    title_en: 'Gangnam Cools, Gangbuk Rises — A Complete Analysis of Seoul Apartments\' Two Markets',
    summary_en: 'Weekly 0.25% rise led by Dongdaemun, Seongdong, and Gangbuk. Gangnam 3 districts pause under assessed value shock. Where are the opportunities as metropolitan polarization deepens?'
  },
  {
    id: 125,
    url: 'article_20260604_1_column_v2.html',
    category: '칼럼',
    title: '입주 반토막, 전세 대란 카운트다운—공급 절벽이 부른 재앙, 지금 당장 피난처를 찾아라',
    summary: '서울 입주물량 48% 급감, 전세매물 26% 증발… 규제는 쏟아지는데 집은 없다. 공급 절벽의 구조적 원인과 실수요자가 취해야 할 선택을 짚는다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-04',
    title_en: 'Move-ins Halved, Jeonse Crisis Countdown — The Catastrophe of Supply Cliff, Find Shelter Now',
    summary_en: 'Seoul move-in supply plunges 48%, jeonse listings vanish by 26%. Regulations pile up but homes are gone. Analyzing the structural causes of supply cliff and the choices end-users must make.'
  },
  {
    id: 124,
    url: 'article_20260603_2_overseas_v2.html',
    category: '해외',
    title: '엔저와 신법령이 열어준 창 — 지금 일본·베트남 부동산에 투자해야 하는 진짜 이유',
    summary: '도쿄 8~10% 상승률, 엔화 약세, 베트남 토지법 개정… 한국 부동산 규제 피로가 낳은 해외 투자 분산의 논리와 리스크를 분석한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-03',
    title_en: 'The Window Opened by Weak Yen and New Laws — The Real Reasons to Invest in Japan and Vietnam Real Estate Now',
    summary_en: 'Tokyo 8-10% price gains, yen weakness, Vietnam land law reform — analyzing the logic and risks of overseas investment diversification driven by Korean regulatory fatigue.'
  },
  {
    id: 123,
    url: 'article_20260603_1_investment_v2.html',
    category: '투자분석',
    title: '경매 법정이 뜨겁다 — 토지거래허가제가 만든 역설, 투자자들은 왜 법원으로 향하는가',
    summary: '규제의 빈틈에서 피어난 경매 열풍, 낙찰가율 107%의 의미와 지금 이 시점 투자자가 알아야 할 진실을 분석한다.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-03',
    title_en: 'Auction Courts Are Heating Up — The Paradox Created by Land Transaction Permits, Why Investors Head to Court',
    summary_en: 'The auction boom born from regulatory gaps — analyzing the meaning of 107% winning bid rates and what investors need to know right now.'
  },
  {
    id: 122,
    url: 'article_20260602_2_재개발재건축_v2.html',
    category: '재개발',
    title: '6.3 지방선거 후 재건축·재개발은 어디로 가나 — 세 후보 공약 해부',
    summary: '서울시장 선거 이후 정비사업 판도가 바뀐다. 정원오·오세훈·김정철 세 후보의 재건축·재개발 공약을 해부하고, 조합원과 실수요자가 알아야 할 시사점을 분석한다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-02',
    title_en: 'Where Will Redevelopment Go After the June 3 Local Elections — Dissecting Three Candidates\' Pledges',
    summary_en: 'The redevelopment landscape shifts after the Seoul mayoral election. Analyzing the reconstruction and redevelopment pledges of three candidates and their implications for union members and end-users.'
  },
  {
    id: 121,
    url: 'article_20260602_1_분양청약_v2.html',
    category: '분양',
    title: '로또청약의 민낯: 분양가 상한제가 만든 기회와 불평등',
    summary: '2026년 서울 핵심지 분양 열풍의 이면을 짚는다. 135대 1, 360대 1을 기록한 청약 경쟁의 구조적 원인과 실수요자의 현실적 대응 전략.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-02',
    title_en: 'The True Face of Lottery Subscriptions: Opportunity and Inequality Created by Price Cap Policy',
    summary_en: 'Examining the flip side of the 2026 Seoul presale frenzy. Analyzing the structural causes behind 135:1 and 360:1 competition ratios and realistic strategies for end-users.'
  },
  {
    id: 120,
    url: 'article_20260601_2_policy_v2.html',
    category: '정책',
    title: '대출 한도 또 줄었다…스트레스 DSR 3단계 완전 해부, 내 집 마련 전략은?',
    summary: '스트레스 DSR 3단계 시행으로 대출 한도가 약 1억 2,000만 원 줄었다. 연소득 1억 원 기준 주담대 한도 변화, 전세대출 DSR 포함, 지역별 차등 적용 등 규제의 실체를 해부하고 실수요자·투자자를 위한 대응 전략을 제시한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-01',
    title_en: 'Loan Limits Shrink Again — Full Breakdown of Stress DSR Phase 3 and Home-Buying Strategies',
    summary_en: 'Stress DSR Phase 3 cuts mortgage limits by approximately 120 million won. Analyzing the real impact on loan caps, jeonse loan inclusion, regional differentiation, and presenting response strategies for end-users and investors.'
  },
  {
    id: 119,
    url: 'article_20260601_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 19년 만에 최대 폭 상승 후 급반전…이 침묵이 더 무섭다',
    summary: '5월 2주 서울 아파트 0.28% 상승, 성북·종로 역대 최고 기록 후 넷째 주 0.25%로 둔화. 전세 거래량 10년 만에 최저인 6,000건대로 추락. 매물 실종과 지역별 양극화 속 하반기 시장 전망을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-06-01',
    title_en: 'Seoul Apartments Surge Most in 19 Years Then Reverse — This Silence Is More Frightening',
    summary_en: 'Seoul apartments rose 0.28% in May week 2, with Seongbuk and Jongno hitting all-time highs, before slowing to 0.25%. Jeonse transactions plunge to 6,000-level, lowest in a decade. Analyzing market outlook amid vanishing listings and regional polarization.'
  },
  {
    id: 118,
    url: 'article_20260531_2_column_v2.html',
    category: '칼럼',
    title: '다주택자 \'버티기\' 선언 이후, 서울 집값은 이제 어디로 가는가',
    summary: '양도세 중과 재적용·공급 절벽·전세 급등... 5월 시장의 불편한 진실을 해부한다. 다주택자 매도 회피와 전세 전환 확산 속에서 서울 부동산 시장의 구조적 리스크를 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-31',
    title_en: 'After Multi-Home Owners Declare "Hold" — Where Do Seoul Home Prices Go Now?',
    summary_en: 'Capital gains tax surcharge reinstatement, supply cliff, jeonse surge — dissecting the uncomfortable truths of the May market. Analyzing structural risks in Seoul real estate amid multi-home owner sell avoidance and jeonse conversion spread.'
  },
  {
    id: 117,
    url: 'article_20260531_1_overseas_v2.html',
    category: '해외',
    title: '엔저·달러·동화... 한국인 해외 부동산 투자, 2026년 지금 어느 나라가 정답인가?',
    summary: '미국·일본·베트남 3국 비교 분석 — 환율·수익률·리스크, 숫자로 따져본다. 엔저 시대의 일본, 금리 인하 기대의 미국, 성장세의 베트남 중 최적의 투자처를 데이터로 분석한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-31',
    title_en: 'Weak Yen, Dollar, Dong... Korean Overseas Real Estate Investment — Which Country Is the Answer in 2026?',
    summary_en: 'Comparative analysis of USA, Japan, and Vietnam — examining exchange rates, yields, and risks by the numbers. Data-driven analysis of optimal investment destinations among weak-yen Japan, rate-cut-expected USA, and growing Vietnam.'
  },
  {
    id: 116,
    url: 'article_20260530_2_투자분석_v2.html',
    category: '투자분석',
    title: '양도세 중과 유예 종료의 충격파: 지금 집 팔면 얼마나 손해인가?',
    summary: '2년간 유지됐던 다주택자 양도세 중과 유예가 종료되며 2주택 이상 보유자에게 20~30%p 중과세율이 적용되기 시작했다. 세금 폭탄 시나리오가 현실이 된 지금, 매도 타이밍과 절세 전략을 데이터 기반으로 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 분석팀',
    date: '2026-05-30',
    title_en: 'Shockwave of Capital Gains Tax Surcharge Reinstatement: How Much Do You Lose Selling Now?',
    summary_en: 'The 2-year multi-home capital gains tax surcharge deferral has ended, applying 20-30%p surcharges on multi-home sellers in regulated areas. With the tax bomb scenario now reality, we analyze optimal selling timing and tax-saving strategies with data.'
  },
  {
    id: 115,
    url: 'article_20260530_1_재개발재건축_v2.html',
    category: '재개발',
    title: '80조 정비사업 전쟁 시작: 1기 신도시 선도지구, 당신이 모르는 숨겨진 리스크',
    summary: '2026년 정비사업 시장 규모가 80조 원을 넘볼 전망이다. 1기 신도시 선도지구 사업이 실행 단계에 돌입했으나, 공사비 폭등·재개발-재건축 형평성 문제·사업 지연 리스크 등 숨겨진 위험 요인을 데이터와 정책 분석으로 해부한다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-30',
    title_en: '80 Trillion KRW Redevelopment War Begins: Hidden Risks of 1st-Gen New Town Pilot Districts',
    summary_en: 'The 2026 redevelopment market is projected to exceed 80 trillion KRW. While 1st-generation new town pilot districts enter execution phase, we dissect hidden risks including soaring construction costs, redevelopment equity issues, and project delay risks.'
  },
  {
    id: 114,
    url: 'article_20260529_2_apt_sale_v2.html',
    category: '분양',
    title: '"당첨되면 5억 차익"…3기 신도시 본청약 폭발, 2026 로또 청약 전쟁 총정리',
    summary: '3기 신도시 본청약 열기가 최고조에 달한 2026년, 고양창릉 410:1·남양주왕숙 109:1 경쟁률에 이어 서울 강남권 로또 분양이 줄줄이 대기 중입니다. 청약 전략과 시장 구조를 분석합니다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-29',
    title_en: '"5 Billion KRW Profit If You Win" — 3rd New Town Main Subscription Explodes, 2026 Lottery Subscription War Summary',
    summary_en: 'In 2026, the 3rd new town main subscription frenzy peaks with Goyang Changneung at 410:1 and Namyangju Wangsuk at 109:1 competition ratios, while Gangnam-area lottery presales line up. Analyzing subscription strategies and market structure.'
  },
  {
    id: 113,
    url: 'article_20260529_1_policy_v2.html',
    category: '정책',
    title: '토허제 실거주 유예 전면 확대, 오늘부터 시행…"세입자 낀 집, 이제 살 수 있다"',
    summary: '2026년 5월 29일부터 토지거래허가구역 실거주 의무 유예 대상이 세입자 있는 주택 전체로 확대됩니다. 규제의 실효성과 시장 영향, 실수요자 전략을 분석합니다.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-29',
    title_en: 'Land Transaction Permit Zone Residency Deferral Fully Expanded, Effective Today — "Now You Can Buy Homes With Tenants"',
    summary_en: 'Starting May 29, 2026, the residency obligation deferral in land transaction permit zones expands to all homes with existing tenants. Analyzing regulatory effectiveness, market impact, and strategies for end-users.'
  },
  {
    id: 112,
    url: 'article_20260528_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 66주 연속 상승·전세 10년 6개월 만에 최고… 이 상승장, 언제까지 이어지나',
    summary: '서울 아파트 매매가격이 66주 연속 상승하고, 전세 주간 상승률이 10년 6개월 만에 최고치를 기록했다. 매매·전세 수급지수 모두 2021년 이후 5년 최고, 강남3구 반등과 25개 자치구 동반 상승 속에서 상승장의 지속 가능성을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-28',
    title_en: 'Seoul Apartments Rise 66 Consecutive Weeks, Jeonse Hits 10.5-Year High — How Long Will This Rally Last?',
    summary_en: 'Seoul apartment prices mark 66 consecutive weeks of gains while weekly jeonse growth hits its highest in 10.5 years. With supply-demand indices at 5-year highs and all 25 districts rising together, we analyze the sustainability of this rally.'
  },
  {
    id: 111,
    url: 'article_20260528_1_column_v2.html',
    category: '칼럼',
    title: '다주택자 양도세 중과 부활, 시장은 응답했는가 — 이재명 정부 2년 차 부동산 정책 냉정 진단',
    summary: '2026년 5월 다주택자 양도세 중과 유예가 종료됐다. 서울 집값 66주 연속 상승과 전문가 74%의 추가 상승 전망 속에서, 세금 강화만으로 공급 부족을 해소할 수 있는지 냉정하게 진단한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-28',
    title_en: 'Multi-Home Capital Gains Tax Surcharge Returns — Has the Market Responded? A Cold Diagnosis of Year-2 Real Estate Policy',
    summary_en: 'The multi-home capital gains tax surcharge deferral ended in May 2026. With Seoul prices rising 66 consecutive weeks and 74% of experts forecasting further gains, we critically assess whether tax tightening alone can solve the supply shortage.'
  },
  {
    id: 110,
    url: 'article_20260527_2_해외부동산_v2.html',
    category: '해외',
    title: '엔저 끝물인가 황금기인가 — 2026 일본 부동산 투자 완전 분석',
    summary: '엔화 약세가 이어지는 2026년, 한국인의 일본 부동산 투자가 급증하고 있다. 도쿄·오사카 수익률 분석부터 환율 리스크, 세금 구조까지 한국인이 꼭 알아야 할 핵심 정보를 정리했다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-27',
    title_en: 'End of Weak Yen or Golden Era? — Complete Analysis of 2026 Japan Real Estate Investment',
    summary_en: 'As yen weakness continues in 2026, Korean investment in Japanese real estate is surging. From Tokyo and Osaka yield analysis to currency risk and tax structures — essential information for Korean investors.'
  },
  {
    id: 109,
    url: 'article_20260527_1_투자분석_v2.html',
    category: '투자분석',
    title: '갭투자 막히자 경매로 몰린다 — 2026 부동산 투자 생존 전략',
    summary: '토지거래허가구역 전면 확대로 갭투자가 봉쇄된 2026년, 경매 낙찰가율 반등과 수익형 부동산으로 투자 전략이 재편되고 있다. 실전 투자자를 위한 심층 분석.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-27',
    title_en: 'Gap Investment Blocked, Investors Flock to Auctions — 2026 Real Estate Investment Survival Strategy',
    summary_en: 'With gap investment blocked by expanded land transaction permit zones in 2026, investment strategies are shifting toward auction bid rate rebounds and income-generating properties. An in-depth analysis for practical investors.'
  },
  {
    id: 108,
    url: 'article_20260526_2_재개발재건축_v2.html',
    category: '재개발',
    title: '공사비 10조 압구정 대격전… \'자금력\'이 브랜드 넘어선 재건축 新패러다임',
    summary: '압구정 재건축 3·4·5구역 시공사 선정 총회가 잇달아 열린다. 삼성물산·현대건설·GS건설 등 대형 3사 중심의 재건축 수주 구도 변화와 입찰보증금 2000억 요구의 의미를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-26',
    title_en: 'Apgujeong\'s 10 Trillion KRW Construction Battle — The New Reconstruction Paradigm Where Capital Trumps Brand',
    summary_en: 'Apgujeong reconstruction zones 3, 4, and 5 hold successive contractor selection meetings. Analyzing the shifting dynamics among Samsung C&T, Hyundai E&C, and GS E&C, and what the 200 billion KRW bid deposit demand means.'
  },
  {
    id: 107,
    url: 'article_20260526_1_분양청약_v2.html',
    category: '분양',
    title: '5월 수도권 1.4만 가구 쏟아진다… 분양가상한제 활용한 \'전략 청약\'이 답',
    summary: '2026년 5월 수도권 분양 물량이 1만4330가구로 급증했다. 분양가상한제 단지·무순위 청약·추첨제 전략으로 가점 낮은 실수요자도 당첨 기회를 잡는 방법을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-26',
    title_en: '14,000 Units Flood Seoul Metro in May — Strategic Subscription Using Price Cap System Is the Answer',
    summary_en: 'Seoul metropolitan presale volume surges to 14,330 units in May 2026. An in-depth analysis of how low-score end-users can win through price-capped complexes, non-ranked subscriptions, and lottery strategies.'
  },
  {
    id: 106,
    url: 'article_20260525_2_policy_v2.html',
    category: '정책',
    title: '토허제 유예·DSR 3%·주담대 한도 축소… 2026년 5월 부동산 정책 3대 충돌',
    summary: '시장 안정과 실수요자 보호 사이에서 갈팡질팡하는 정부 — 토허제 유예 확대, 스트레스 DSR 3% 강화, 고가 주택 대출 한도 축소를 동시에 시행한 정책의 의도와 시장 영향을 해부한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-25',
    title_en: 'Land Transaction Permit Deferral, DSR 3%, Mortgage Limit Cut — Three Policy Collisions in May 2026',
    summary_en: 'Dissecting the government\'s simultaneous easing and tightening — expanded land transaction permit deferral, strengthened stress DSR at 3%, and slashed high-value mortgage limits.'
  },
  {
    id: 105,
    url: 'article_20260525_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 전 자치구 동반 상승… \'선별장\'에서 \'전면전\'으로 전환됐나',
    summary: '3개월 만의 최대 주간 상승폭 0.31%, 성북·종로는 역대 최고 기록. 25개 구 전부 플러스를 기록한 시장의 구조적 전환 신호를 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-25',
    title_en: 'All 25 Seoul Districts Rise Together — Has the Market Shifted from Selective to All-Out?',
    summary_en: 'Largest weekly gain in 3 months at 0.31%, with Seongbuk and Jongno posting all-time highs. Analyzing the structural shift signal as all 25 districts turn positive.'
  },
  {
    id: 104,
    url: 'article_20260524_2_column_v2.html',
    category: '칼럼',
    title: '집값이 다시 오르는데 왜 아무것도 못 사나? — 2026년 한국 부동산 시장의 세 가지 딜레마',
    summary: '규제·공급·세금이 얽힌 구조적 모순 — 정책의 의도와 시장의 반응 사이에서 무엇을 읽어야 하는가',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-24',
    title_en: 'Why Can\'t Anyone Buy Even as Prices Rise Again? — Three Dilemmas of Korea\'s 2026 Real Estate Market',
    summary_en: 'Structural contradictions entangling regulation, supply, and taxes — what to read between policy intent and market response.'
  },
  {
    id: 103,
    url: 'article_20260524_1_overseas_v2.html',
    category: '해외',
    title: '엔저 일본 vs 금리 인하 미국 vs 성장하는 동남아 — 2026년 해외 부동산 투자의 황금 삼각지대',
    summary: '한국 투자자들이 눈을 돌리는 세 가지 시장 — 진입 전 반드시 알아야 할 리스크와 기회',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-24',
    title_en: 'Weak-Yen Japan vs Rate-Cut USA vs Growing Southeast Asia — The Golden Triangle of 2026 Overseas Real Estate Investment',
    summary_en: 'Three markets Korean investors are turning to — risks and opportunities you must know before entry.'
  },
  {
    id: 102,
    url: 'article_20260523_2_투자분석_v2.html',
    category: '투자분석',
    title: '공급 절벽 + 경매 낙찰가율 반등 — 지금 서울 아파트, 사야 할까 더 기다려야 할까',
    summary: '2026년 수도권 입주물량 30% 급감, 서울 경매 낙찰가율 100% 재돌파. 금리 인하 기대와 대출 규제의 벽이 팽팽히 맞서는 지금, 냉철한 숫자로 투자 타이밍을 짚는다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-23',
    title_en: 'Supply Cliff + Auction Bid Rate Rebound — Should You Buy Seoul Apartments Now or Wait?',
    summary_en: '2026 metropolitan area move-in volume drops 30%, Seoul auction winning bid rate breaks 100% again. Analyzing investment timing with cold numbers amid the tug-of-war between rate cut expectations and loan regulation barriers.'
  },
  {
    id: 101,
    url: 'article_20260523_1_재개발재건축_v2.html',
    category: '재개발',
    title: '압구정·한남·신반포 동시다발 착공 — 서울 정비사업 역대급 \'빅뱅\'의 서막이 열렸다',
    summary: '5월 한 달 공사비 합산 10조 원 넘는 사업들이 시공사 선정 총회를 줄줄이 개최. 20년 표류 끝에 본궤도에 오른 서울 핵심 정비사업의 현주소와 투자자가 반드시 알아야 할 리스크를 짚는다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-23',
    title_en: 'Apgujeong, Hannam, Sinbanpo Simultaneous Groundbreaking — The Curtain Rises on Seoul\'s Biggest-Ever Redevelopment Big Bang',
    summary_en: 'Projects totaling over 10 trillion KRW in construction costs hold contractor selection meetings throughout May. Examining the current state of Seoul\'s core redevelopment projects back on track after 20 years and the risks investors must know.'
  },
  {
    id: 100,
    url: 'article_20260522_2_분양청약_v2.html',
    category: '분양',
    title: '5월 수도권 1.4만 가구 쏟아진다 — 써밋더힐 27억, 장위 1913세대 분양가의 진실',
    summary: '2026년 5월 수도권 분양 예정 가구 수 14,330가구, 전년 동기 대비 76% 증가. 써밋더힐·장위푸르지오 등 핵심 단지 분양가와 청약 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-22',
    title_en: '14,000 Units Flood the Seoul Metro in May — The Truth Behind Summit The Hill\'s 2.7B KRW and Jangwi\'s 1,913-Unit Presale Prices',
    summary_en: '14,330 units scheduled for presale in the Seoul metropolitan area in May 2026, a 76% increase year-over-year. Analyzing presale prices and subscription strategies for key complexes including Summit The Hill and Jangwi Prugio.'
  },
  {
    id: 99,
    url: 'article_20260522_1_정책_v2.html',
    category: '정책',
    title: '양도세 폭탄 터지고, 갭투자 문 살짝 열렸다 — 2026년 5월 부동산 정책의 두 얼굴',
    summary: '다주택자 양도세 중과 유예 종료와 토지거래허가 실거주의무 유예가 동시에 시행되며 시장에 이중 충격을 주고 있다. DSR 규제 강화 속 정책의 모순과 시사점을 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-22',
    title_en: 'Capital Gains Tax Bomb Drops While Gap Investment Door Cracks Open — The Two Faces of May 2026 Real Estate Policy',
    summary_en: 'The end of capital gains tax reprieve for multi-homeowners and the suspension of land transaction permit residency requirements hit the market simultaneously. Analyzing the contradictions and implications of policy amid tightened DSR regulations.'
  },
  {
    id: 98,
    url: 'article_20260521_2_market_v2.html',
    category: '시장동향',
    title: '"지금 사야 하나?" — 2026년 5월 서울·수도권 아파트 시세 완전 분석',
    summary: '서울 아파트 매매가 주간 0.28% 급등, 성북·서대문 역대 최고 상승. 지금 시장을 움직이는 4가지 힘과 하반기 전망을 데이터로 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 시장동향 분석 팀',
    date: '2026-05-21',
    title_en: '"Should I Buy Now?" — A Complete Analysis of May 2026 Seoul & Metropolitan Apartment Market Prices',
    summary_en: 'Seoul apartment prices surge 0.28% weekly, with Seongbuk and Seodaemun posting record gains. A data-driven analysis of the four forces driving the market and the outlook for the second half.'
  },
  {
    id: 97,
    url: 'article_20260521_1_column_v2.html',
    category: '칼럼',
    title: '공급이 틀렸다 — 정책의 실패가 만든 2026년 집값 역설',
    summary: '2026년 5월, 서울 집값이 다시 뛰고 있다. 공급 절벽과 정책 공백이 어떻게 지금의 시장을 만들었는지 심층 해설한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 칼럼 팀',
    date: '2026-05-21',
    title_en: 'The Supply Was Wrong — The 2026 Housing Price Paradox Created by Policy Failure',
    summary_en: 'In May 2026, Seoul home prices are rising again. An in-depth analysis of how the supply cliff and policy vacuum created today\'s market.'
  },
  {
    id: 96,
    url: 'article_20260520_2_overseas_v2.html',
    category: '해외',
    title: '미국·일본·베트남, 어디서 살아야 돈이 되나? — 2026 한국인 해외부동산 투자 완전 분석',
    summary: '달러 자산, 엔화 메리트, 동남아 성장 기대감까지. 2026년 한국인 해외부동산 투자 3대 시장을 전략적으로 비교 분석한다.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&q=80',
    author: '부동산인사이트 해외부동산 분석 팀',
    date: '2026-05-20',
    title_en: 'USA, Japan, Vietnam — Where Should You Buy to Make Money? A Complete 2026 Analysis of Korean Overseas Real Estate Investment',
    summary_en: 'Dollar assets, yen advantages, and Southeast Asian growth potential. A strategic comparative analysis of the three major markets for Korean overseas real estate investment in 2026.'
  },
  {
    id: 95,
    url: 'article_20260520_1_investment_v2.html',
    category: '투자분석',
    title: '경매 낙찰가율 108% 돌파, 지금이 진짜 기회인가? — 2026 부동산 투자 옥석 가리기',
    summary: '서울 아파트 경매 낙찰가율이 4년 만에 최고치를 기록하며 투자 수요가 급증하고 있다. DSR 규제와 갭투자 제한 속에서 살아남는 투자 전략을 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 투자분석 팀',
    date: '2026-05-20',
    title_en: 'Auction Winning Bid Rate Breaks 108% — Is This the Real Opportunity? Separating Wheat from Chaff in 2026 Real Estate Investment',
    summary_en: 'Seoul apartment auction winning bid rates hit a 4-year high as investment demand surges. An in-depth analysis of survival strategies amid DSR regulations and gap investment restrictions.'
  },
  {
    id: 94,
    url: 'article_20260519_2_재개발재건축_v2.html',
    category: '재개발',
    title: '재건축 패스트트랙 시대 — 안전진단 벽 허물자 서울이 들썩인다',
    summary: '30년 노후 아파트, 이제 안전진단 없이 재건축 착수 가능. 서울시 85개 구역 착공 로드맵 공개와 500억 이주비 융자 지원의 의미, 투자자·실수요자 시사점을 분석한다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 재개발·재건축 분석 팀',
    date: '2026-05-19',
    title_en: 'The Reconstruction Fast-Track Era — Seoul Stirs as Safety Inspection Barriers Fall',
    summary_en: 'Apartments over 30 years old can now start reconstruction without safety inspections. Analyzing the implications of Seoul\'s 85-district construction roadmap and 50 billion KRW relocation loan support for investors and end-users.'
  },
  {
    id: 93,
    url: 'article_20260519_1_분양청약_v2.html',
    category: '분양',
    title: '"국평 30억 시대" 개막 — 분양가 폭주, 실수요자는 어디로 가야 하나',
    summary: '서울 비분상제 단지 84㎡가 30억 코앞까지 치솟았다. 분양가 폭등의 배경, 분상제 vs 비분상제 양극화, 그리고 실수요자의 냉정한 청약 전략을 짚는다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 분양·청약 분석 팀',
    date: '2026-05-19',
    title_en: 'The "3 Billion KRW National Standard" Era Begins — Where Should End-Users Go Amid Soaring Presale Prices?',
    summary_en: 'Seoul non-price-capped 84㎡ units are nearing 3 billion KRW. Analyzing the background of presale price surges, the polarization between price-capped and non-capped complexes, and rational subscription strategies for end-users.'
  },
  {
    id: 92,
    url: 'article_20260518_2_policy_v2.html',
    category: '정책',
    title: '다주택자 양도세 중과 유예 종료 — 집값을 잡을까, 되레 불을 지를까',
    summary: '4년간 지속된 양도소득세 중과 유예가 5월 9일 종료됐다. 정부는 시장 안정을 기대하지만, 현장에서는 오히려 매물 잠김과 가격 상승이 나타나고 있다. 정책의 설계와 현실의 간극을 날카롭게 짚는다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 정책팀',
    date: '2026-05-18',
    title_en: 'End of Capital Gains Tax Reprieve for Multi-Homeowners — Will It Tame Prices or Fan the Flames?',
    summary_en: 'The four-year capital gains tax reprieve for multi-homeowners ended on May 9. While the government expects market stabilization, the reality shows locked listings and rising prices. A sharp analysis of the gap between policy design and market reality.'
  },
  {
    id: 91,
    url: 'article_20260518_1_market_v2.html',
    category: '시장동향',
    title: '서울 아파트값, 15주 만에 최대 상승폭 — "공급 쇼크 + 매물 잠김 + 매수 심리 반등" 삼중 충격',
    summary: '양도세 중과 유예 종료 직후 급매물이 빠르게 소화된 뒤 서울 집값이 다시 가파르게 달리기 시작했다. 25개 자치구 전체가 동반 상승하는 이례적 신호와 그 구조적 원인을 해부한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-05-18',
    title_en: 'Seoul Apartment Prices Post Largest Weekly Gain in 15 Weeks — Triple Shock of Supply Crisis, Locked Listings, and Buyer Sentiment Rebound',
    summary_en: 'After the end of the capital gains tax reprieve, fire-sale listings were quickly absorbed and Seoul home prices resumed steep climbs. Analyzing the unprecedented signal of all 25 districts rising simultaneously and its structural causes.'
  },
  {
    id: 90,
    url: 'article_20260517_2_column_v2.html',
    category: '칼럼',
    title: '양도세 폭탄 터진 날, 서울 집값은 왜 올랐나 — 매물 잠김 시대의 역설',
    summary: '다주택자 양도세 중과 부활 직후 서울 아파트 매물이 6.8% 급감하며 오히려 집값이 상승했다. 세금 정책의 역설과 매물 잠김 시대의 투자 시사점을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-17',
    title_en: 'The Day the Capital Gains Tax Bomb Dropped, Why Did Seoul Home Prices Rise — The Paradox of the Locked-Listing Era',
    summary_en: 'After the reinstatement of heavy capital gains tax on multi-homeowners, Seoul apartment listings dropped 6.8% and prices paradoxically rose. Analyzing the tax policy paradox and investment implications of the locked-listing era.'
  },
  {
    id: 89,
    url: 'article_20260517_1_overseas_v2.html',
    category: '해외',
    title: '엔저 황금기가 저문다 — 2026년 해외 부동산 투자, 지금이 마지막 기회인가',
    summary: '일본 BOJ 금리 인상으로 엔저 수혜가 마무리 국면에 접어든다. 일본·미국·베트남 3대 시장의 기회와 리스크를 비교 분석하며, 한국 투자자를 위한 글로벌 투자 판단 기준을 제시한다.',
    image: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-17',
    title_en: 'The Weak-Yen Golden Age Fades — Is 2026 the Last Chance for Overseas Real Estate Investment?',
    summary_en: 'With BOJ rate hikes ending the weak-yen advantage, we compare opportunities and risks across Japan, US, and Vietnam markets, presenting a global investment framework for Korean investors.'
  },
  {
    id: 88,
    url: 'article_20260516_2_투자분석_v2.html',
    category: '투자분석',
    title: '감정가 9억이 16억에 낙찰… 경매가 \'규제 우회로\'가 된 2026년, 지금 뛰어들어도 되는가',
    summary: '2026년 서울 아파트 경매 낙찰가율이 107%를 넘었다가 3월에 100% 아래로 꺾였다. 경매 갭투자 열풍과 옥석 가리기 심화의 교차점에서 투자 전략을 점검한다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-16',
    title_en: 'Appraised at 900M KRW, Sold at 1.6B — Auctions Became a \'Regulatory Bypass\' in 2026, Is It Safe to Jump In Now?',
    summary_en: 'Seoul apartment auction sale-to-appraisal ratios exceeded 107% before dropping below 100% in March 2026. Examining investment strategies at the crossroads of auction gap-investment fever and intensifying quality screening.'
  },
  {
    id: 87,
    url: 'article_20260516_1_재개발재건축_v2.html',
    category: '재개발',
    title: '서울 재건축·재개발 \'8만 5천호 신속착공\' 선언 — 정비사업 80조 시대가 열린다',
    summary: '서울시가 85개 구역, 8만 5천호 신속착공 계획을 공식 선언했다. 6종 패키지 제도와 함께 80조원 규모의 정비사업 시장이 본격화된다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-16',
    title_en: 'Seoul Declares \'85,000-Unit Fast-Track Construction\' for Reconstruction & Redevelopment — The 80 Trillion KRW Redevelopment Era Begins',
    summary_en: 'Seoul officially announced a fast-track construction plan for 85 districts and 85,000 units. The 80 trillion KRW redevelopment market is set to take off with a six-type package system.'
  },
  {
    id: 86,
    url: 'article_20260515_2_분양청약_v2.html',
    category: '분양',
    title: '5월 수도권 1만4330가구 분양 대전쟁 — 장위·흑석·검단, 어디를 잡아야 하나',
    summary: '5월 수도권 분양 1만4330가구, 전년 동월 대비 58% 증가. 서울 장위·흑석 재개발과 인천 검단 대단지까지, 고분양가 vs. 실수요 단지의 전략 분리가 필요한 분양 대전의 현장을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-15',
    title_en: 'May Capital Region 14,330-Unit Presale Battle — Jangwi, Heukseok, Geomdan: Where Should You Aim?',
    summary_en: 'May capital region presale reaches 14,330 units, up 58% year-over-year. From Seoul\'s Jangwi and Heukseok redevelopment to Incheon Geomdan mega-complex — analyzing the presale battlefield where high-price vs. end-user strategy separation is essential.'
  },
  {
    id: 85,
    url: 'article_20260515_1_정책_v2.html',
    category: '정책',
    title: '토허제 실거주 유예 확대, 시장 활성화인가 규제 후퇴인가 — 이재명 정부 부동산 정책 해부',
    summary: '토허구역 실거주 유예 대상이 \'세입자 있는 모든 주택\'으로 확대됐다. 매물 출회 기대와 강남권 가격 자극 리스크가 공존하는 이번 조치의 실효성과 한계를 정밀 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-15',
    title_en: 'Transaction Permit Zone Residency Deferral Expansion — Market Activation or Regulatory Retreat? Dissecting the Lee Administration\'s Real Estate Policy',
    summary_en: 'The residency deferral for transaction permit zones has been expanded to all homes with tenants. A precise analysis of the effectiveness and limitations of this measure where expectations of increased listings and Gangnam price stimulation risks coexist.'
  },
  {
    id: 84,
    url: 'article_20260514_2_market_v2.html',
    category: '시장동향',
    title: '서울 아파트 매물 \'썰물\'… 양도세 중과 쇼크가 만든 이중시장의 민낯',
    summary: '양도세 중과 재개 나흘, 서울 아파트 매물 5,000건 증발. 강동·성북·강서 중심 매물 회수 본격화. 지역별 수급 불균형과 거래 동결이 동시에 진행 중인 서울 주택시장의 현주소를 데이터로 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-14',
    title_en: 'Seoul Apartment Listings Drain Away — The Bare Face of the Dual Market Created by Capital Gains Tax Surcharge Shock',
    summary_en: 'Four days after the capital gains tax surcharge reinstatement, 5,000 Seoul apartment listings vanished. Analyzing the current state of Seoul\'s housing market where regional supply-demand imbalance and transaction freezes are happening simultaneously.'
  },
  {
    id: 83,
    url: 'article_20260514_1_column_v2.html',
    category: '칼럼',
    title: '세금으로 집값 못 잡는다 — 양도세 중과 부활이 드러낸 한국 부동산의 구조적 딜레마',
    summary: '다주택자 양도세 중과가 재개된 지 불과 나흘 만에 서울 아파트 매물 5,000건이 사라졌다. 정부의 세금 정책이 시장을 통제하기보다 오히려 \'이중 잠금\' 구조를 고착화하고 있다는 분석을 심층 해설한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-14',
    title_en: 'Taxes Can\'t Tame Housing Prices — The Structural Dilemma of Korean Real Estate Revealed by Capital Gains Tax Surcharge Revival',
    summary_en: 'Just four days after the multi-home owner capital gains tax surcharge was reinstated, 5,000 Seoul apartment listings disappeared. An in-depth analysis of how the government\'s tax policy is solidifying a \'double lock\' structure rather than controlling the market.'
  },
  {
    id: 82,
    url: 'article_20260513_2_해외부동산_v2.html',
    category: '해외',
    title: '강남 아파트 1채로 도쿄 3채 산다? — 엔저·미국금리가 바꾼 해외 부동산 판도',
    summary: '국내 규제와 세금 부담에 지친 한국인 투자자들이 일본·미국·동남아로 눈을 돌리고 있다. 2026년 해외 부동산 투자, 기회는 어디에 있고 함정은 무엇인가?',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-13',
    title_en: 'Buy 3 Tokyo Apartments with 1 Gangnam Apartment? — How the Weak Yen and US Interest Rates Reshaped Global Real Estate',
    summary_en: 'Korean investors weary of domestic regulations and tax burdens are turning to Japan, the US, and Southeast Asia. Where are the opportunities and pitfalls in 2026 overseas real estate investment?'
  },
  {
    id: 81,
    url: 'article_20260513_1_투자분석_v2.html',
    category: '투자분석',
    title: '경매로 몰리는 \'스마트 머니\'… 갭투자 규제 뚫은 새 투자법의 명암',
    summary: '양도세 중과 유예 종료, 토허제 겹규제 속에서도 서울 경매 낙찰률 5개월 만에 반등. 규제의 빈틈을 파고드는 경매 투자, 지금 들어가도 안전한가?',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-13',
    title_en: 'Smart Money Flocking to Auctions — The Light and Shadow of New Investment Methods Bypassing Gap Investment Regulations',
    summary_en: 'Seoul auction success rates rebound after 5 months despite capital gains tax surcharge reinstatement and overlapping regulations. Is it safe to enter auction investing now?'
  },
  {
    id: 80,
    url: 'article_20260512_2_redevelopment_v2.html',
    category: '재개발',
    title: '1기 신도시 재건축 \'폭풍 전야\' — 분당·평촌의 기회와 당신이 모르는 함정',
    summary: '분당·평촌 선도지구 구역지정 승인, 세운4구역 높이 규제 논란, 양도세 유예 종료. 2026년 정비사업 판도를 뒤흔드는 세 가지 변수를 해부한다.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-12',
    title_en: 'First-Gen New Town Reconstruction \'Calm Before the Storm\' — Opportunities in Bundang & Pyeongchon and the Pitfalls You Don\'t Know',
    summary_en: 'Bundang and Pyeongchon pilot district zoning approved, Sewoon 4 district height regulation controversy, capital gains tax exemption ends. Dissecting three variables shaking the 2026 redevelopment landscape.'
  },
  {
    id: 79,
    url: 'article_20260512_1_chungyak_v2.html',
    category: '분양',
    title: '"시세보다 2억 싸다"는데 왜 당첨이 안 될까 — 청약 양극화의 민낯과 생존 전략',
    summary: 'LH 공공분양 263대 1, 추첨제 아파트 6,710대 1. 청약 시장은 지금 두 개의 세계로 쪼개지고 있다.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-12',
    title_en: '"2 Billion KRW Cheaper Than Market" But Why Can\'t You Win? — The Bare Face of Subscription Polarization and Survival Strategies',
    summary_en: 'LH public housing 263:1, lottery apartments 6,710:1. The subscription market is now splitting into two worlds.'
  },
  {
    id: 78,
    url: 'article_20260511_2_policy_v2.html',
    category: '정책',
    title: '스트레스 DSR 3단계 전면 도입 — 당신의 대출 한도, 지금 당장 얼마나 줄었나?',
    summary: '다주택자 양도세 중과 재개·스트레스 DSR 3단계·조정대상지역 규제 삼중 압박 속 내 집 마련 전략을 정밀 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-05-11',
    title_en: 'Stress DSR Phase 3 Fully Implemented — How Much Has Your Loan Limit Actually Shrunk?',
    summary_en: 'A precise analysis of home-buying strategies amid the triple squeeze of capital gains tax surcharge reinstatement, Stress DSR Phase 3, and speculation-cooling zone regulations.'
  },
  {
    id: 77,
    url: 'article_20260511_1_market_v2.html',
    category: '시장동향',
    title: '막차 탄 다주택자, 급매물이 쏟아진다 — 양도세 중과 유예 종료 후 서울 부동산 대격변',
    summary: '5월 9일 다주택자 양도세 중과 유예가 끝났다. 급매물 출회, 강남권 가격 방어, 하반기 매물 잠김 시나리오까지 — 서울 부동산 시장의 대전환을 분석한다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-05-11',
    title_en: 'Multi-Home Owners Rush to Sell as Fire Sales Pour In — Seoul Real Estate Upheaval After Capital Gains Tax Surcharge Exemption Ends',
    summary_en: 'The multi-home owner capital gains tax surcharge exemption ended on May 9. Analyzing the great transformation of Seoul\'s real estate market — from fire sale listings to Gangnam price defense to the second-half supply freeze scenario.'
  },
  {
    id: 76,
    url: 'article_20260510_2_column_v2.html',
    category: '칼럼',
    title: '전세 6.8억 시대, 공급 절벽이 낳은 서울 부동산의 역설 — 지금 사야 하는가, 기다려야 하는가',
    summary: '2026년 5월, 서울 전셋값 역대 최고 경신… \'집이 없어서 오르는\' 시장에서 실수요자의 생존 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=1200&q=80',
    author: '부동산인사이트 편집장 칼럼',
    date: '2026-05-10',
    title_en: 'The Jeonse 680M KRW Era: The Paradox of Seoul Real Estate Born from the Supply Cliff — Buy Now or Wait?',
    summary_en: 'In May 2026, Seoul jeonse prices hit all-time highs. Analyzing survival strategies for end-users in a market that rises because there are no homes.'
  },
  {
    id: 75,
    url: 'article_20260510_1_overseas_v2.html',
    category: '해외',
    title: '미국은 조정, 일본은 금리 인상… 2026년 한국인의 해외 부동산 투자지도 완전 해부',
    summary: '6%대 모기지 금리와 플로리다 폭락, 도쿄 초강세… 지금 어디에 돈을 넣어야 하는가? 미국·일본·동남아 3대 시장을 완전 해부한다.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 해외투자팀',
    date: '2026-05-10',
    title_en: 'The US Corrects, Japan Raises Rates… A Complete Dissection of Korean Overseas Real Estate Investment Map in 2026',
    summary_en: 'With 6% mortgage rates and Florida\'s crash alongside Tokyo\'s super-strength — where should you invest now? A complete dissection of the US, Japan, and Southeast Asian markets.'
  },
  {
    id: 74,
    url: 'article_20260509_2_투자분석_v2.html',
    category: '투자분석',
    title: '양도세 중과 D-Day… 지금 부동산 경매에 뛰어들어야 할까?',
    summary: '2026년 5월 9일 양도세 중과 유예가 종료됐다. 낙찰가율이 꺾이고 갭투자가 사라진 지금, 경매 시장의 판도가 바뀌고 있다. 실수요자에게는 기회일까, 함정일까.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-05-09',
    title_en: 'Capital Gains Tax Surcharge D-Day… Should You Jump Into Real Estate Auctions Now?',
    summary_en: 'The capital gains tax surcharge exemption ended on May 9, 2026. With successful bid rates declining and gap investments disappearing, the auction market landscape is shifting. Is this an opportunity or a trap for end-users?'
  },
  {
    id: 73,
    url: 'article_20260509_1_재개발재건축_v2.html',
    category: '재개발',
    title: '서울 8만5천 호 재건축 착공 선언… 정비사업 대전(大戰)의 서막인가',
    summary: '서울시가 3년간 85개 구역, 8만5천 호 재건축·재개발 조기 착공을 공식 선언했다. 양도세 중과 유예 종료와 맞물린 이 시점, 정비사업 시장의 판도가 바뀌고 있다.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-05-09',
    title_en: 'Seoul Declares 85,000-Unit Reconstruction Groundbreaking… Is This the Prelude to a Redevelopment War?',
    summary_en: 'Seoul officially declared early groundbreaking for 85 zones and 85,000 reconstruction and redevelopment units over 3 years. At this juncture coinciding with the end of the capital gains tax surcharge exemption, the redevelopment market landscape is changing.'
  },
  {
    id: 72,
    url: 'article_20260508_2_분양청약_v2.html',
    category: '분양',
    title: '5월 수도권 1만4천 가구 쏟아진다…용산 로또 줍줍까지, 지금이 청약 황금기인가',
    summary: '5월 수도권 분양 1만4,330가구가 쏟아진다. 용산 호반써밋 에이디션 84㎡ 최고 524:1 경쟁률을 기록하며 청약 열기가 뜨겁다. 고분양가 시대, 실수요자와 투자자 모두에게 필요한 청약 전략을 완전 분석한다.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-05-08',
    title_en: '14,000 Units Flood the Metropolitan Area in May — From Yongsan Lotto Picks to the Golden Age of Subscriptions',
    summary_en: '14,330 presale units hit the metropolitan area in May. With Yongsan Hoban Summit Edition 84㎡ recording a 524:1 competition ratio, subscription fever runs high. A complete analysis of subscription strategies for both end-users and investors in the era of high presale prices.'
  },
  {
    id: 71,
    url: 'article_20260508_1_정책_v2.html',
    category: '정책',
    title: '양도세 중과 유예 D-1: 다주택자의 마지막 탈출구가 닫힌다',
    summary: '2026년 5월 9일 양도세 중과 유예가 공식 종료된다. 2주택 +20%p, 3주택 +30%p 중과가 재가동되면서 다주택자의 세금 부담이 급격히 늘어난다. 마지막 탈출구가 닫히기 전, 시장의 변화와 대응 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-05-08',
    title_en: 'Capital Gains Tax Surcharge Exemption D-1: The Last Exit for Multi-Home Owners Is Closing',
    summary_en: 'The capital gains tax surcharge exemption officially ends on May 9, 2026. With surcharges of +20%p for 2 homes and +30%p for 3+ homes reactivating, tax burdens for multi-home owners surge dramatically. Analyzing market changes and response strategies before the last exit closes.'
  },
  {
    id: 70,
    url: 'article_20260507_2_시장동향_v2.html',
    category: '시장동향',
    title: '서울 전세 6.8억 돌파, 25개 자치구 전역 상승 — 공급 절벽이 불 지핀 전세 대란의 실체',
    summary: '2026년 5월 서울 아파트 평균 전세값이 역대 최고치를 돌파했다. 강남·강북 구분 없이 전 자치구에서 동반 상승하는 배경과 수도권 매매 시장의 흐름을 데이터로 분석한다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-07',
    title_en: 'Seoul Jeonse Breaks 680M KRW, All 25 Districts Rising — The Reality of the Supply Cliff-Fueled Jeonse Crisis',
    summary_en: 'In May 2026, average Seoul apartment jeonse prices hit an all-time high. With simultaneous rises across all districts regardless of Gangnam or Gangbuk, we analyze the background and metropolitan housing market trends with data.'
  },
  {
    id: 69,
    url: 'article_20260507_1_칼럼_v2.html',
    category: '칼럼',
    title: '공급 절벽이 바꾸는 부동산 판 — 2026년 5월, 지금 시장에서 무엇을 읽어야 하는가',
    summary: '공급은 3분의 1 줄고, 전세값은 역대 최고, 금리는 되레 올랐다. 이 세 가지 악재가 동시에 맞물린 지금, 시장의 속살을 해부한다.',
    image: 'https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-07',
    title_en: 'The Supply Cliff Is Changing the Real Estate Game — May 2026, What to Read in the Market Now',
    summary_en: 'Supply cut by a third, jeonse prices at all-time highs, and interest rates rising instead. With these three headwinds converging, we dissect the market\'s inner workings.'
  },
  {
    id: 68,
    url: 'article_20260506_2_overseas_v2.html',
    category: '해외',
    title: '미국도 일본도 다 오른다…한국인이 해외 부동산에 눈 돌리는 진짜 이유',
    summary: '국내 규제와 세제 부담이 한계에 달하면서 해외 부동산으로 눈을 돌리는 한국 투자자들이 늘고 있다. 미국·일본·동남아 시장의 현황과 진짜 기회, 그리고 반드시 알아야 할 리스크까지 낱낱이 살펴본다.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-06',
    title_en: 'The US, Japan — Everything\'s Rising… The Real Reason Koreans Are Turning to Overseas Real Estate',
    summary_en: 'As domestic regulations and tax burdens reach their limits, more Korean investors are turning to overseas real estate. A thorough look at the US, Japan, and Southeast Asian markets — real opportunities and risks you must know.'
  },
  {
    id: 67,
    url: 'article_20260506_1_investment_v2.html',
    category: '투자분석',
    title: '갭투자는 죽었나? 2026년 부동산 투자 생존 전략의 모든 것',
    summary: '고강도 규제와 금리 불확실성이 공존하는 지금, 부동산 시장의 \'옥석 가리기\'는 더욱 치열해졌다. 수익률 지형이 바뀐 2026년, 살아남는 투자자의 전략은 무엇이 다른가.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-05-06',
    title_en: 'Is Gap Investment Dead? Everything About Surviving Real Estate Investment Strategies in 2026',
    summary_en: 'With intense regulations and interest rate uncertainty coexisting, the real estate market\'s separation of wheat from chaff has intensified. What makes surviving investors\' strategies different in 2026\'s changed yield landscape?'
  },
  {
    id: 66,
    url: 'article_20260505_2_redevelop_v2.html',
    category: '재개발',
    title: '압여목성 시대의 서막 — 토허구역 연장과 시공사 선정, 서울 재건축의 뜨거운 봄',
    summary: '압구정·여의도·목동·성수 4대 재건축 선도지구의 시공사 선정, 토지거래허가구역 연장, 80조 정비사업 시장의 실체를 분석합니다.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80',
    author: '부동산인사이트 정비사업 취재팀',
    date: '2026-05-05',
    title_en: 'Dawn of the AYMS Era — Land Transaction Zone Extensions and Constructor Selection in Seoul\'s Hot Reconstruction Spring',
    summary_en: 'Analyzing constructor selection for the four major reconstruction pilot districts — Apgujeong, Yeouido, Mokdong, and Seongsu — along with land transaction permit zone extensions and the reality of the 80 trillion KRW redevelopment market.'
  },
  {
    id: 65,
    url: 'article_20260505_1_cheongak_v2.html',
    category: '분양',
    title: '고분양가도 못 막는다 — 5월 수도권 분양 빅매치 완전 해부',
    summary: '써밋 더힐·장위 푸르지오 마크원·공공분양까지, 5월 수도권 분양 시장을 완전 분석합니다. 고분양가 시대 청약 전략과 실수요자 시사점까지.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
    author: '부동산인사이트 분양·청약 취재팀',
    date: '2026-05-05',
    title_en: 'High Presale Prices Can\'t Stop Them — Complete Dissection of May\'s Metropolitan Area Presale Big Match',
    summary_en: 'From Summit The Hill to Jangwi Prugio Mark One to public presale, a complete analysis of May\'s metropolitan presale market. Subscription strategies and implications for real-demand buyers in the era of high presale prices.'
  },
  {
    id: 64,
    url: 'article_20260501_2_subscription_v2.html',
    category: '분양',
    title: '5월 청약 대전 개막! 1.1만 가구 쏟아지는데…서울 입주 절벽 \'57% 급감\'의 진짜 의미',
    summary: '2분기 수도권 공공분양 1만 1,514가구 쏟아진다. 5월 성남 낙생·고덕국제·화성동탄2 등 알짜 단지 줄줄이 등장. 서울 입주물량은 57% 급감. 청약자에게 가장 중요한 건 무엇인가.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
    author: '부동산인사이트 분양·청약 취재팀',
    date: '2026-05-01',
    title_en: 'May Subscription Battle Begins! 11,000 Units Flooding In While Seoul Move-in Supply Plunges 57%',
    summary_en: 'Over 11,514 public presale units hit the metropolitan area in Q2. Prime complexes including Seongnam Naksaeng, Godeok International, and Hwaseong Dongtan 2 line up in May. Seoul move-in supply drops 57%. What matters most for applicants.'
  },
  {
    id: 63,
    url: 'article_20260501_1_taxregulation_v2.html',
    category: '정책',
    title: 'D-9 양도세 중과 부활 카운트다운…25억 주담대 2억 시대, 다주택자 매물폭탄 터지나?',
    summary: '2026년 5월 9일 다주택자 양도세 중과배제 종료, 25억 초과 주택 주담대 2억 한도, 1주택자 전세대출 DSR 산입까지. 정책 규제 3종 세트가 시장을 어떻게 흔들고 있는지 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 정책 취재팀',
    date: '2026-05-01',
    title_en: 'D-9 Capital Gains Tax Surcharge Countdown — With 2.5B KRW Mortgage Cap at 200M, Will Multi-Home Owners Trigger a Listing Bomb?',
    summary_en: 'The multi-home owner capital gains tax surcharge exemption ends May 9, 2026. Combined with the 200M mortgage cap for homes over 2.5B KRW and jeonse loan DSR inclusion for single-home owners, this triple regulatory package is shaking the market.'
  },
  {
    id: 62,
    url: 'article_20260430_2_market_v2.html',
    category: '시장동향',
    title: '강남은 신고가, 강북은 거래절벽... 4월 서울 아파트 시장의 \'두 개의 그래프\'',
    summary: '강남·용산·성동 핵심 지역은 분기 누적 상승률 2%를 넘기며 신고가가 쏟아지는 반면, 강북 외곽과 노원·도봉에서는 거래량이 절반으로 꺾였다. 같은 서울이지만 두 개의 시장이 동시에 진행되는 4월 시장을 데이터로 해부한다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 시장동향 취재팀',
    date: '2026-04-30',
    title_en: 'Gangnam Hits Record Highs While Gangbuk Faces Transaction Cliff — Seoul\'s April Apartment Market in Two Graphs',
    summary_en: 'Core areas like Gangnam, Yongsan, and Seongdong exceed 2% quarterly cumulative gains with record-high transactions, while Gangbuk outskirts and Nowon-Dobong see volumes halved. A data-driven dissection of two simultaneous markets within Seoul.'
  },
  {
    id: 61,
    url: 'article_20260430_1_column_v2.html',
    category: '칼럼',
    title: '금리·세금·공급 삼중 압박... 2026년 봄, 부동산 시장은 정말 위기인가',
    summary: '주담대 금리 상단 7% 돌파, 5월 9일 양도세 중과 유예 종료, 입주물량 28% 급감. 세 변수가 동시에 시장을 시험하지만, 단순히 \'위기\'로 묶기엔 시장의 결이 지나치게 갈라져 있다. 구조적 재편의 통과의례인가.',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1200&q=80',
    author: '부동산인사이트 논설위원',
    date: '2026-04-30',
    title_en: 'Interest Rates, Taxes, Supply — Triple Pressure: Is Korea\'s Spring 2026 Real Estate Market Truly in Crisis?',
    summary_en: 'Mortgage rates breach 7%, the capital gains tax surcharge exemption expires May 9, and move-in supply drops 28%. Three variables test the market simultaneously, but the fractures run too deep for a simple crisis label. Is this a structural transition rite of passage?'
  },
  {
    id: 60,
    url: 'article_20260429_2_overseas_v2.html',
    category: '해외',
    title: '"강남 한 채 팔면 도쿄 두 채" 엔저·달러강세에 한국 자본이 떠나기 시작했다',
    summary: '2026년 도쿄 도심 5구 주거자산은 외국인 수요로 견조한 상승, 하노이는 회복기 진입. 다주택 규제로 출구 막힌 한국 투자자들의 해외 부동산 러시를 분석합니다.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 해외부동산 데스크',
    date: '2026-04-29',
    title_en: '"Sell One Gangnam Apartment, Buy Two in Tokyo" — Korean Capital Begins to Flee Amid Weak Yen and Strong Dollar',
    summary_en: 'Tokyo\'s central 5-ward residential assets rise steadily on foreign demand, while Hanoi enters recovery. Analyzing the overseas real estate rush by Korean investors blocked by multi-home regulations.'
  },
  {
    id: 59,
    url: 'article_20260429_1_investment_v2.html',
    category: '투자분석',
    title: '"이젠 진짜 도망갈 길이 없다" 4·17 만기연장 금지가 강남 경매를 무너뜨렸다',
    summary: '2026년 4월 17일 다주택자 주담대 만기연장 금지 시행 이후 강남 낙찰가율 6.1%p 급락. 갭투자 시대의 종언과 실수요 중심 경매 시장 재편을 분석합니다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 투자분석 데스크',
    date: '2026-04-29',
    title_en: '"No Way Out Now" — The 4.17 Mortgage Extension Ban Crushed Gangnam Auctions',
    summary_en: 'After the multi-home owner mortgage extension ban took effect on April 17, 2026, Gangnam auction winning rates plunged 6.1%p. Analyzing the end of the gap investment era and the market\'s shift to real-demand-driven auctions.'
  },
  {
    id: 58,
    url: 'article_20260428_2_redevelopment_v2.html',
    category: '재개발',
    title: '분당 양지마을 첫 깃발…1기 신도시 80조 재건축 시장 \'대격돌\' 시작됐다',
    summary: '분당이 1기 신도시 첫 특별정비구역을 잡으며 질주하고, 일산은 일정이 1년 밀리면서 격차가 벌어진다. 12조 미래도시펀드와 80조 정비사업 시장을 둘러싼 시공사 수주전, 그리고 분담금이 만들 진짜 승자의 조건을 분석했다.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80',
    author: '부동산인사이트 정비사업 데스크',
    date: '2026-04-28',
    title_en: 'Bundang Yangji Village Raises the First Flag — The 80 Trillion KRW 1st Gen New City Reconstruction \'Clash\' Begins',
    summary_en: 'Bundang races ahead as the first special redevelopment zone in 1st gen new cities, while Ilsan\'s schedule slips by a year. Analyzing the contractor bidding wars around the 12 trillion Future City Fund and 80 trillion redevelopment market, and the real conditions for winners determined by contribution assessments.'
  },
  {
    id: 57,
    url: 'article_20260428_1_subscription_v2.html',
    category: '분양',
    title: '4월 분양 폭탄 4만7천 가구…아크로 드 서초 6,710대 1, \'청약 광풍\'의 진실',
    summary: '물량은 3월 대비 1.8배 폭증, 그러나 가점 100만 명이 동시에 몰리는 \'추첨제 광풍\'은 강남에 집중된다. 6월 지방선거 전 행정 일정을 노린 4·7월 공급 집중과 분양가 양극화의 구조를 데이터로 풀었다.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    author: '부동산인사이트 분양·청약 데스크',
    date: '2026-04-28',
    title_en: 'April Presale Bomb: 47,000 Units — Acro de Seocho 6,710:1, The Truth Behind the \'Subscription Frenzy\'',
    summary_en: 'Supply surges 1.8x vs March, but the lottery frenzy concentrating on Gangnam. Data-driven analysis of the April-July supply concentration timed before the June local elections and the polarization of presale prices.'
  },
  {
    id: 56,
    url: 'article_20260427_2_policy_v2.html',
    category: '정책',
    title: 'D-12, 다주택자 \'매도 시계\' 째깍째깍…양도세 중과 유예 5월 9일 종료, 무엇이 달라지나',
    summary: '5월 9일 다주택자 양도세 중과 유예가 종료된다. 4월 17일자 만기연장 금지까지 겹쳐 매물 압력이 임계점에 도달했다. 2주택 +20%p, 3주택 +30%p 중과 부활이 시장에 던지는 3가지 질문.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-27',
    title_en: 'D-12: Multi-Home Owner Countdown — Capital Gains Tax Surcharge Returns May 9, What Changes?',
    summary_en: 'The multi-home owner capital gains tax exemption expires May 9. Combined with the April 17 mortgage extension ban, selling pressure reaches a tipping point. Three questions the +20~30%p surcharge revival poses to the market.'
  },
  {
    id: 55,
    url: 'article_20260427_1_market_v2.html',
    category: '시장동향',
    title: '송파 9주 만에 \'V자\' 반등…강북 외곽까지 번진 갭 매우기, 시장은 진짜 돌아선 걸까',
    summary: '4월 3주 서울 아파트 0.15% 상승, 9주 연속 하락하던 송파가 반등하고 강서·관악·성북 외곽이 0.3% 가까이 뛰었다. 갭 매우기인가, 추세 전환인가. 데이터로 풀어본 시장 체온의 진짜 의미.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-27',
    title_en: 'Songpa\'s V-Shaped Rebound After 9 Weeks — Gap Filling Spreads to Northern Seoul, Is the Market Really Turning?',
    summary_en: 'Seoul apartments rise 0.15% in the third week of April. Songpa rebounds after 9 weeks of decline, outer districts like Gangseo and Gwanak jump nearly 0.3%. Gap filling or trend reversal? A data-driven analysis.'
  },
  {
    id: 54,
    url: 'article_20260426_2_column_v2.html',
    category: '칼럼',
    title: '서울 입주물량 \'반토막\' 시대, 누가 살아남나 — 2026 부동산 옥석가리기',
    summary: '2026년 서울 입주물량 1.6만 가구, 한 해 전 대비 -48%. 6개 자치구는 신규 입주가 단 한 채도 없다. 입주 가뭄이 만든 \'한정판 시장\'에서 강남 3구·한강벨트는 다시 뛰는데, 지방은 60%가 하락을 점친다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 칼럼 데스크',
    date: '2026-04-26',
    title_en: 'Seoul Move-in Supply Cut in Half — Who Survives in the 2026 Real Estate Sorting',
    summary_en: 'Seoul move-in supply at 16,000 units in 2026, down 48% YoY. Six districts have zero new move-ins. In the limited market created by supply drought, Gangnam 3 and Han River belt surge while 60% of regional markets face decline.'
  },
  {
    id: 53,
    url: 'article_20260426_1_overseas_v2.html',
    category: '해외',
    title: '美 모기지 6%대 안착, 한국 자산가 \'미국 직구\' 골든타임 왔나 — 2026 해외부동산 양극화 시대',
    summary: '3년 반 만에 5%대를 두드린 미국 모기지 금리, \'바이어 마켓\'으로 돌아선 美 주택시장. 마이애미·피닉스에서는 1년 새 17% 폭락 사례가 속출. 한국 자산가에게 지금 미국 부동산은 기회의 창인가, 뒤늦은 폭탄돌리기인가.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=80',
    author: '부동산인사이트 해외부동산 데스크',
    date: '2026-04-26',
    title_en: 'US Mortgage Settles at 6% — Golden Time for Korean Investors to Buy American Real Estate?',
    summary_en: 'US mortgage rates hitting 5% range for the first time in 3.5 years as the housing market shifts to a buyer\'s market. Miami and Phoenix see 17% crashes. Is US real estate a window of opportunity or a late-stage hot potato for Korean investors?'
  },
  {
    id: 52,
    url: 'article_20260425_2_investment_v2.html',
    category: '투자분석',
    title: '경매 낙찰가율 90.2%, 갭투자는 사라졌다…4월 17일 이후 시장이 보여준 진짜 신호',
    summary: '다주택자 만기연장 금지가 시작된 4월 17일 이후, 수도권 경매 낙찰가율은 90.2%로 떨어지고 인천은 80.2%까지 무너졌다. 경매·갭투자 시장의 진짜 변화와 옥석 가리기 전략을 분석한다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-25',
    title_en: 'Auction Winning Rate at 90.2%, Gap Investment Is Dead — The Real Signal the Market Showed After April 17',
    summary_en: 'After the multi-home owner mortgage extension ban took effect on April 17, the Seoul metro auction winning rate dropped to 90.2% and Incheon collapsed to 80.2%. Analyzing the real changes in the auction and gap investment market and strategies for separating wheat from chaff.'
  },
  {
    id: 51,
    url: 'article_20260425_1_redevelopment_v2.html',
    category: '재개발',
    title: '1기 신도시 재건축, 4월 21일부터 가속 페달…분담금 산정도 문턱 낮춰진다',
    summary: '노후계획도시 특별법 시행령 개정으로 분당·일산·평촌·산본·중동 1기 신도시 재정비 속도가 빨라진다. 분담금 산정 절차 간소화와 재건축진단 규제 완화의 의미를 짚는다.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-25',
    title_en: '1st Gen New City Reconstruction Hits the Gas from April 21 — Contribution Assessments Get Easier Too',
    summary_en: 'Amendments to the Aging Planned City Special Act enforcement decree accelerate redevelopment in Bundang, Ilsan, Pyeongchon, Sanbon, and Jungdong. Examining the significance of simplified contribution assessments and relaxed reconstruction diagnostic regulations.'
  },
  {
    id: 50,
    url: 'article_20260424_2_subscription_v2.html',
    category: '분양',
    title: '아크로드서초 6,710대 1의 이면 — 4월 4만 7천 가구 쏟아진 분양 대란, 청약의 공식이 바뀌었다',
    summary: '4월 한 달 전국 47,062가구 공급, 서울은 재개발·재건축 중심 3천 가구, 추첨제 경쟁률은 최고 6,710대 1. 공급 폭주 속 \'상급지 집중 수요\'가 만든 새로운 청약 방정식.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-24',
    title_en: 'Behind Acro de Seocho\'s 6,710:1 — 47,000 Units Flood April\'s Presale Market, Rewriting the Subscription Formula',
    summary_en: '47,062 units supplied nationwide in April, with Seoul focused on 3,000 redevelopment units and lottery competition peaking at 6,710:1. The new subscription equation created by demand concentration in premium areas amid supply overflow.'
  },
  {
    id: 49,
    url: 'article_20260424_1_policy_v2.html',
    category: '정책',
    title: '4·17 만기연장 금지 시행 — 다주택자 1만 2,000가구, \'매물 폭탄의 서곡\'인가 \'역풍의 시작\'인가',
    summary: '4월 17일부터 수도권·규제지역 2주택 이상 보유자와 임대사업자의 주담대 만기연장이 원칙 금지된다. 총 4.1조 원, 1만 7천 가구 규모의 \'만기 절벽\'이 시장에 던진 세 가지 질문.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-24',
    title_en: '4.17 Mortgage Extension Ban Takes Effect — 12,000 Multi-Home Owner Units: Prelude to a Listing Bomb or Start of Blowback?',
    summary_en: 'Starting April 17, mortgage extensions are banned for owners of 2+ homes in the Seoul metro and regulated areas. Three questions posed by the 4.1 trillion KRW, 17,000-unit "maturity cliff."'
  },
  {
    id: 48,
    url: 'article_20260423_2_market_v2.html',
    category: '시장동향',
    title: '입주전망지수 69.3, 15개월 만의 최저치 — \'공급 절벽\' 경고등이 켜졌다',
    summary: '2026년 4월 전국 아파트 입주전망지수가 69.3으로 떨어지며 15개월 만에 70선이 붕괴됐다. 전월 대비 25.1p 급락, 입주 예정 물량은 전년 대비 28% 감소. 공급 절벽이 시장에 남길 흔적을 데이터로 해부한다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 데이터팀',
    date: '2026-04-23',
    title_en: 'Housing Supply Outlook Index Hits 69.3, Lowest in 15 Months — The Supply Cliff Warning Light Is On',
    summary_en: 'The nationwide apartment move-in outlook index plunged to 69.3 in April 2026, breaking below 70 for the first time in 15 months. A 25.1-point drop from the previous month, with scheduled supply down 28% YoY. Dissecting the supply cliff\'s impact with data.'
  },
  {
    id: 47,
    url: 'article_20260423_1_column_v2.html',
    category: '칼럼',
    title: '강남은 멈추고 강북은 뛴다, 서울 \'두 개의 시장\' 시대가 던지는 6가지 질문',
    summary: '2026년 4월, 강남권은 숨 고르기에 들어가고 강북·외곽은 가파르게 상승하는 \'두 개의 시장\' 현상이 고착화되고 있다. 단순한 풍선효과를 넘어 공시가격·대출규제·공급 구조가 만들어낸 구조적 분절의 의미를 해부한다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-23',
    title_en: 'Gangnam Stalls, Gangbuk Surges — 6 Questions Posed by Seoul\'s "Two Markets" Era',
    summary_en: 'In April 2026, Gangnam cools while Gangbuk and outer areas surge. Beyond simple balloon effects, dissecting the structural fragmentation created by assessed values, lending rules, and supply dynamics.'
  },
  {
    id: 46,
    url: 'article_20260422_2_overseas_v2.html',
    category: '해외',
    title: '도쿄 신축 아파트 40%가 외국인 손에…엔저 끝물 속 한국인의 도쿄 쇼핑은 언제까지 유효한가',
    summary: '도쿄 평균 주거 가격 9,140만 엔, 전년 대비 10.7% 급등. 2025년 일본 매매의 27%가 외국인 매수. BOJ가 금리를 올리고 엔이 되돌림을 시작한 지금, 한국인의 \'도쿄 쇼핑\'은 아직 기회일까, 이미 정점일까.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-22',
    title_en: 'Tokyo New Apartments: 40% Go to Foreigners — How Long Will Korean Shopping in Tokyo Remain Valid as the Weak Yen Fades?',
    summary_en: 'Tokyo average residential price hits 91.4M yen, up 10.7% YoY. 27% of 2025 Japanese transactions were foreign buyers. With BOJ raising rates and the yen rebounding, is Korean "Tokyo shopping" still opportunity or already the peak?'
  },
  {
    id: 45,
    url: 'article_20260422_1_investment_v2.html',
    category: '투자분석',
    title: '갭투자 시대 사망 선고? 4·17 만기 연장 금지로 뒤흔들린 수도권 경매판…현금흐름 없는 투자는 살 수 없다',
    summary: '수도권 아파트 경매 낙찰률 38.1%까지 주저앉았다. 4월 17일 다주택자 주담대 만기 연장 금지가 불러올 강제 매도 파동. 옥석이 아니라 생존을 가리는 시장이 열렸다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-22',
    title_en: 'Death Sentence for Gap Investment? The 4.17 Loan Extension Ban Shakes Up the Seoul Metro Auction Market — No Cash Flow, No Survival',
    summary_en: 'Seoul metro apartment auction winning rate drops to 38.1%. The multi-home owner mortgage extension ban starting April 17 triggers a forced-sale wave. This market now tests survival, not selection.'
  },
  {
    id: 44,
    url: 'article_20260421_2_pilotdistrict_v2.html',
    category: '재개발',
    title: '80조 시장 문 열렸다…1기 신도시 \'선도지구\' 시공사 쟁탈전, 누가 웃고 누가 우나',
    summary: '분당·일산·평촌·산본·중동 3만5,897호. 2026년 시공사 선정이 본격화되며 도시정비사업 시장은 80조 규모로 팽창했다. 그러나 같은 타이틀 아래, 분당은 질주하고 일산은 정체한다. 양극화를 가른 변수는 브랜드가 아니라 사업성이다.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-21',
    title_en: 'The 80 Trillion KRW Market Opens — 1st Gen New City Pilot District Contractor Battle: Who Wins, Who Loses?',
    summary_en: 'Bundang, Ilsan, Pyeongchon, Sanbon, Jungdong — 35,897 units. As contractor selection ramps up in 2026, the urban redevelopment market has ballooned to 80 trillion KRW. But under the same title, Bundang races ahead while Ilsan stalls.'
  },
  {
    id: 43,
    url: 'article_20260421_1_acrodeseocho_v2.html',
    category: '분양',
    title: '17억 로또 \'아크로 드 서초\' 1099대1 폭발…상한제의 역설이 만든 서울 청약 新역사',
    summary: '30가구에 3만3천명. 생애최초 특공 1897대1. 서울 민간분양 역대 최고 경쟁률을 갈아치운 아크로 드 서초는 단일 단지의 이벤트가 아니다. 분양가 상한제가 \'로또 청약\'을 제도화한 구조, 그리고 상급지로 수요가 몰리는 수급 왜곡의 결정판이다.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-21',
    title_en: '1.7B KRW Lottery: Acro de Seocho Explodes at 1099:1 — The Paradox of Price Caps Rewrites Seoul Subscription History',
    summary_en: '33,000 applicants for 30 units. First-time buyer special at 1897:1. Acro de Seocho shattered Seoul\'s all-time private presale record. This is not a single-complex event — it is the culmination of price cap policy institutionalizing "lottery subscriptions."'
  },
  {
    id: 42,
    url: 'article_20260420_2_policy_v2.html',
    category: '정책',
    title: '10.15 대책 6개월, 집값은 잡혔나…주담대 가중치·DSR 3단계 \'초강수\'의 성적표',
    summary: '서울 전역 토지거래허가구역, 2년 실거주 의무, 스트레스 금리 3%로 두 배 상향, 주담대 위험가중치 20% 조기 시행까지 — 2026년 4월 현재, 정부 \'3차 대책\'의 실효는 어디까지 왔나. 숫자와 현장을 교차 검증한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-20',
    title_en: 'Six Months After the 10.15 Measures: Have Home Prices Been Tamed? The Scorecard of Mortgage Weight Hikes and DSR Stage 3',
    summary_en: 'Seoul-wide land transaction permits, 2-year residency mandates, stress rate doubled to 3%, and early mortgage risk weight hikes — as of April 2026, how far have the government\'s third-round measures actually worked?'
  },
  {
    id: 41,
    url: 'article_20260420_1_market_v2.html',
    category: '시장동향',
    title: '거래는 60% 뚝 끊겼는데 신고가는 터진다…2026년 봄 서울 부동산의 기막힌 역설',
    summary: '강남 국평 26억 시대, 마용성 신고가 행진 vs 노도강 \'비명\'. 4주 연속 오름폭은 둔화, 그러나 핵심지는 폭주 — \'거래 절벽 속 가격 급등\'이 만들어낸 2026년 4월 서울의 두 얼굴을 정밀 해부한다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-20',
    title_en: 'Transactions Down 60% Yet Record Highs Keep Coming — The Stunning Paradox of Seoul Real Estate in Spring 2026',
    summary_en: 'Gangnam national-size flats hit 2.6B KRW, Mayongseong sets new highs while Nodogang cries out. Four straight weeks of slowing gains, yet core areas are surging — dissecting the two faces of Seoul in April 2026.'
  },
  {
    id: 40,
    url: 'article_20260419_2_column_v2.html',
    category: '칼럼',
    title: '"서울만 오른다"는 말의 진짜 의미 — 2026 공급 절벽과 \'신축 20억 vs 구축 14억\'의 비대칭 시장',
    summary: '2026년 서울 아파트 입주물량은 1만 6,412가구, 10년 만에 최저. 전문가 10인 전원이 "서울은 오른다"고 답했다. 그 문장에는 이미 구축과 외곽이 지워져 있었다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-19',
    title_en: 'What "Only Seoul Goes Up" Really Means — The 2026 Supply Cliff and the Asymmetric Market of New 2B vs Old 1.4B KRW',
    summary_en: 'Seoul apartment supply in 2026 hits a 10-year low at 16,412 units. All 10 experts surveyed said "Seoul will rise." But that sentence had already erased old stock and the outskirts.'
  },
  {
    id: 39,
    url: 'article_20260419_1_overseas_v2.html',
    category: '해외',
    title: '"강남 한 채 팔아 도쿄 세 채"…한국 큰손 일본 부동산 쇼핑이 멈추지 않는 이유',
    summary: '엔저·금리차·외국인 무규제 3박자… 도쿄 23구 거래의 30% 이상이 외국인. 그러나 일본은행이 금리 인상에 시동을 거는 2026년, "지금이 막차냐 함정이냐"의 분수령에 섰다.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-19',
    title_en: '"Sell One Gangnam Apartment, Buy Three in Tokyo": Why Korean Big Money Won\'t Stop Shopping for Japanese Real Estate',
    summary_en: 'Weak yen, rate gap, and zero foreign restrictions — over 30% of Tokyo 23-ward transactions are by foreigners. But as the BOJ signals rate hikes in 2026, the question is: last chance or trap?'
  },
  {
    id: 38,
    url: 'article_20260418_2_investment.html',
    category: '투자분석',
    title: '4월 17일, 갭투자의 시대가 조용히 끝났다 – 낙찰가율 92%의 역설과 \'옥석 가리기\'가 시작되는 경매장',
    summary: '다주택자 수도권 주담대 만기 연장 금지. 한 문장으로 요약된 이 정책이 경매장·갭투자·세컨드하우스 시장의 판을 바꾸고 있다. 낙찰가율은 이미 1월 125%에서 3월 92%로 고꾸라졌고, 투자자들은 "수익률"이 아니라 "잔금 마련"을 먼저 묻기 시작했다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-18',
    title_en: 'April 17: The Era of Gap Investment Quietly Ended — The Paradox of 92% Winning Bid Rate and the Start of Separating Wheat from Chaff',
    summary_en: 'The ban on mortgage extension for multi-home owners in the Seoul metro area. This single policy is reshaping the auction, gap investment, and second home markets. Winning bid rates have already plunged from 125% in January to 92% in March.'
  },
  {
    id: 37,
    url: 'article_20260418_1_redevelopment.html',
    category: '재개발',
    title: '"80조 수주 전쟁"의 서막 – 강남·여의도·분당, 2026년 정비사업 지도를 뒤흔드는 자는 누구인가',
    summary: '압구정 6개 구역·여의도 대교·삼부·시범·진주, 그리고 분당 선도지구 2차전. 대형 건설사는 지금 숨을 죽이고 있지만, 조합의 칼자루는 그 어느 때보다 날카롭다.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-18',
    title_en: 'Prelude to the "80 Trillion KRW Contract War" — Who Will Reshape the 2026 Redevelopment Map of Gangnam, Yeouido, and Bundang?',
    summary_en: 'Six Apgujeong zones, Yeouido\'s Daegyo, Sambu, Sibeom, and Jinju, plus Bundang\'s second-round lead district battle. Major builders hold their breath as unions wield sharper negotiating power than ever.'
  },
  {
    id: 36,
    url: 'article_20260417_2_presale.html',
    category: '분양',
    title: '"서초보다 비싼 노량진"…4월 4.7만가구 폭발, 2030 청약 대혼란의 서막',
    summary: '평당 8,000만 원 시대, 분상제 역설이 만든 기이한 청약 지도 — 장위·흑석·노량진 3개 대단지를 동시에 열어보다. 2030세대 실수요자가 반드시 물어야 할 세 가지 질문.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-17',
    title_en: '"Noryangjin More Expensive Than Seocho": 47,000 Units Flood April, Prelude to 2030 Subscription Chaos',
    summary_en: 'The era of 80M KRW per pyeong — the paradox of the price cap system creates a bizarre subscription map. A simultaneous deep-dive into three landmark complexes in Jangwi, Heukseok, and Noryangjin.'
  },
  {
    id: 35,
    url: 'article_20260417_1_policy.html',
    category: '정책',
    title: '오늘부터 수도권 다주택자 \'대출 시한폭탄\' 터진다…2.7조원 매물 시장에 쏟아지나',
    summary: '4월 17일 시행 \'주담대 만기연장 원칙 금지\'의 실체와 파급력 — 이재명 정부 부동산 규제의 분기점을 읽는다. 2조 7,000억 원 만기 도래 물량의 행방은.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집국',
    date: '2026-04-17',
    title_en: 'Multi-Home Owner "Loan Time Bomb" Detonates Today: Will 2.7 Trillion KRW in Properties Flood the Market?',
    summary_en: 'The reality and ripple effects of the mortgage extension ban effective April 17 — reading the inflection point of the Lee Jae-myung administration\'s real estate regulations.'
  },
  {
    id: 34,
    url: 'article_20260416_1_column.html',
    category: '칼럼',
    title: '입주 28% 감소·양도세 데드라인·금리 불안… 세 개의 시한폭탄이 동시에 터진다',
    summary: '2026년 봄, 한국 부동산 시장은 공급 절벽·양도세 중과 유예 종료·금리 불안이라는 세 개의 시한폭탄이 동시에 째깍거리는 교차로에 서 있다. 단순 상승·하락이 아닌 시장 구조와 양극화의 가속을 정밀 해부한다.',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-16',
    title_en: "Three Time Bombs Tick Together: Supply Cliff, Capital Gains Tax Deadline, and Rate Uncertainty",
    summary_en: "In the spring of 2026, Korean real estate stands at a crossroads where a supply cliff, the expiry of the multi-home capital gains tax exemption, and lingering rate uncertainty all detonate at once. A structural read beyond simple up-or-down narratives."
  },
  {
    id: 33,
    url: 'article_20260416_2_market.html',
    category: '시장동향',
    title: '강남도 무너졌다 — 양도세 폭탄 피하려는 다주택자 급매, 서울 집값 7개월 만에 하락 전환',
    summary: '5월 9일 양도세 중과 유예 데드라인이 다가오자 강남 3구마저 약세로 돌아섰다. 서울 실거래가격지수 전월 대비 −0.59%, 강남구 −0.39%. 급매 출회의 진짜 의미와 이 흐름이 언제까지 이어질지 숫자 뒤 시장 구조를 해부한다.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-16',
    title_en: "Even Gangnam Cracks: Multi-Home Owner Fire Sales Push Seoul Prices Down for the First Time in Seven Months",
    summary_en: "As the May 9 capital gains tax deadline nears, even the Gangnam Three Districts have turned weak. Seoul's actual transaction price index fell 0.59% MoM and Gangnam-gu 0.39% — a structural look at what the fire-sale wave really means and how long it will last."
  },
  {
    id: 32,
    url: 'article_20260415_4_overseas.html',
    category: '해외',
    title: '엔저 끝물·미국 금리 6%·동남아 급부상…2026년 해외 부동산 투자의 新지도를 그려라',
    summary: '일본은 금리 인상 카드를 꺼내들었고, 미국은 여전히 6%대 모기지 금리가 시장을 짓누른다. 그러나 동남아는 새로운 기회의 땅으로 부상하고 있다. 국내 부동산 규제가 강화될수록 해외 자산 분산 수요는 커진다. 2026년 지금, 어느 나라의 어떤 자산에 주목해야 하는가.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-15',
    title_en: 'End of Weak Yen, US Rates at 6%, SE Asia Rising: Draw the New 2026 Overseas Real Estate Investment Map',
    summary_en: "Japan plays the rate hike card while 6% mortgages still weigh on the US market. Meanwhile, Southeast Asia emerges as a new land of opportunity. As domestic regulations tighten, the demand for global diversification grows."
  },
  {
    id: 31,
    url: 'article_20260415_3_investment.html',
    category: '투자분석',
    title: "경매 낙찰률 38% 추락·다주택자 대출 막힌다…지금이 부동산 경매 '옥석가리기' 진입 타이밍인가?",
    summary: '수도권 아파트 경매 낙찰률이 2주 연속 하락하며 38.1%까지 떨어졌다. 4월 17일 다주택자 주담대 만기 연장 금지가 시행되면 경매 물량은 더 늘어날 전망이다. 규제와 물량 증가가 교차하는 이 시점에서, 투자자는 어떤 전략을 취해야 하는가.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-15',
    title_en: "Auction Sale Rate Plunges to 38% & Multi-Home Owner Loans Blocked: Is Now the Time to Enter the Real Estate Auction Market?",
    summary_en: "Seoul metro apartment auction winning rate falls for two consecutive weeks to 38.1%. With the multi-home owner mortgage extension ban starting April 17, auction volume is expected to increase further."
  },
  {
    id: 30,
    url: 'article_20260415_1_investment.html',
    category: '투자분석',
    title: '경매 낙찰가율 38% 폭락, 지금이 진짜 매수 타이밍인가?',
    summary: '수도권 아파트 경매 낙찰률 38.1%, 낙찰가율 90% 붕괴. 4월 17일 다주택자 주담대 만기연장 금지 시행을 앞두고 진공 상태에 빠진 시장에서 옥석을 가리는 냉정한 투자 분석.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-15',
    title_en: 'Auction Sale Rate Plunges 38% — Is Now the Real Buying Moment?',
    summary_en: "Seoul metro apartment auction winning rate falls to 38.1% and sale price ratio breaks below 90%. With the multi-home owner mortgage extension ban starting April 17, a sober investment analysis for separating opportunity from risk."
  },
  {
    id: 29,
    url: 'article_20260415_2_overseas.html',
    category: '해외',
    title: '관세 전쟁이 뒤흔드는 글로벌 부동산 지형도 — 한국인 투자자의 선택은?',
    summary: '트럼프 고율 관세가 키우는 글로벌 불확실성 속, 미국 주택 재고 급증·일본 엔저 기회·베트남·태국 외국인 규제 변화까지. 2026년 해외 부동산 투자의 새 지형도를 나라별로 냉정히 분석한다.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 해외투자팀',
    date: '2026-04-15',
    title_en: 'Tariff Wars Reshape the Global Real Estate Map — What Should Korean Investors Choose?',
    summary_en: "Trump's steep tariffs ratchet up global uncertainty while US housing inventory surges, Japan's weak yen opens a window, and Vietnam and Thailand tighten foreign rules. A country-by-country look at the new 2026 overseas investment landscape."
  },
  {
    id: 28,
    url: 'article_20260414_5_redevelopment.html',
    category: '재개발',
    title: "압구정5구역 '도촬 파문' 충격 — 80조 서울 정비사업 수주전 대혼돈",
    summary: "DL이앤씨 볼펜형 카메라 입찰 도촬 의혹, 현대건설 고소장 제출. 목동6단지 유찰·반포 시공사 전쟁까지, 80조 원 서울 정비사업 수주전이 격랑 속으로 빠져들고 있다.",
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-04-14',
    title_en: "Apgujeong District 5 'Hidden Camera' Scandal — 80 Trillion KRW Seoul Redevelopment War in Chaos",
    summary_en: "DL E&C accused of using a pen camera to photograph sealed bids, Hyundai E&C files a criminal complaint. From Mokdong 6 failing to attract bids to the Banpo contractor wars, Seoul's 80-trillion-won redevelopment market has entered turmoil."
  },
  {
    id: 27,
    url: 'article_20260414_1_cheongnyak.html',
    category: '분양',
    title: '봄 성수기 분양 대폭발 — 오티에르 반포 710대1, 4월 물량 3월의 7배',
    summary: '4월 전국 4.7만 가구 쏟아지며 3월 대비 7.3배. 오티에르 반포 청약 경쟁률 평균 710대1, 최고 1,180대1 기록. 강남 과열과 지방 미분양이 교차하는 양극화 시장을 진단한다.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    author: '부동산인사이트 편집팀',
    date: '2026-04-14',
    title_en: 'Spring Presale Explosion — Hautere Banpo 710:1, April Supply Seven Times March',
    summary_en: 'April brings 47,000 units nationwide — 7.3× March. Hautere Banpo sees an average 710:1 subscription rate, peaking at 1,180:1. A diagnosis of the polarized market where Gangnam overheats while regional unsold stock piles up.'
  },
  {
    id: 26,
    url: 'article_20260414_4_column.html',
    category: '칼럼',
    title: '우리는 왜 부동산 앞에서 이성을 잃는가',
    summary: '공포와 탐욕 사이에서 반복되는 한국 부동산 심리의 해부. 공급 절벽과 양극화가 교차하는 2026년, 개인의 판단이 얼마나 군중심리에 휩쓸리는지 냉정하게 짚는다.',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1200&q=80',
    author: '부동산인사이트 편집장 칼럼',
    date: '2026-04-14',
    title_en: 'Why We Lose Reason in Front of Real Estate',
    summary_en: 'Dissecting the Korean housing psyche that swings between fear and greed. In a 2026 defined by a supply cliff and polarization, how much of your judgment is truly your own?'
  },
  {
    id: 25,
    url: 'article_20260414_3_overseas.html',
    category: '해외',
    title: '관세 전쟁과 엔저의 교차로 — 한국인 해외 부동산 투자의 지금',
    summary: '트럼프 2기 관세가 미국 건설 원가를 끌어올리고, 엔화 약세가 일본 투자 창을 연다. 6.3% 모기지와 도쿄 5구 매력도를 대비해 두 시장의 기회와 리스크를 냉정히 분석한다.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 해외투자팀',
    date: '2026-04-14',
    title_en: 'At the Crossroads of Tariff Wars and a Weak Yen — Korean Overseas Real Estate Investment Today',
    summary_en: 'Trump\'s second-term tariffs lift US construction costs while a weak yen opens a window into Japan. A sober comparison of opportunities and risks in both markets, from 6.3% mortgages to central Tokyo.'
  },
  {
    id: 24,
    url: 'article_20260414_2_redevelopment.html',
    category: '재개발',
    title: '신통기획과 강남 재건축의 두 얼굴 — 속도와 갈등의 딜레마',
    summary: '올림픽훼밀리타운 6,787가구 확정, 반포·압구정 시공사 전쟁까지. 신통기획 확산과 강남권 초대형 수주전이 동시에 드러내는 서울 정비사업의 현재와 미래를 진단한다.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-14',
    title_en: 'Two Faces of Shintonggihwek and Gangnam Reconstruction — The Dilemma of Speed and Conflict',
    summary_en: 'Olympic Family Town confirmed at 6,787 units, and contractor wars in Banpo and Apgujeong. Diagnosing the present and future of Seoul redevelopment through the simultaneous spread of the Shintonggihwek program and mega-scale Gangnam bidding battles.'
  },
  {
    id: 23,
    url: 'article_20260414_1_subscription.html',
    category: '분양',
    title: '3기 신도시 본청약의 역설 — 기회인가, 신기루인가',
    summary: '고양창릉 A4 410:1 경쟁률, 남양주왕숙2·인천계양 대규모 공급 개시. 분양가 상한제 20% 할인 효과와 본청약 흥행 이면의 실수요자 리스크를 냉정하게 분석한다.',
    image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-14',
    title_en: 'The Paradox of 3rd-Gen New City Main Subscriptions — Opportunity or Mirage?',
    summary_en: 'Goyang Changneung A4 draws a 410:1 competition rate as Namyangju Wangsuk 2 and Incheon Gyeyang open large-scale supplies. A sober analysis of the 20% price cap discount and the real-buyer risks behind the subscription frenzy.'
  },
  {
    id: 22,
    url: 'article_20260413_4b_policy.html',
    category: '정책',
    title: '스트레스 DSR 3단계 전면 시행, 대출 한도 충격과 부동산 시장 재편',
    summary: '2026년 4월 스트레스 DSR 3단계 전면 시행으로 대출 한도 10~15% 감소. 25억 초과 주택 주담대 2억 원 제한, 실수요자 배제 우려와 비은행권 풍선 효과를 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 정책팀',
    date: '2026-04-13',
    title_en: 'Stress DSR Stage 3 Full Implementation: Loan Limit Shock and Market Restructuring',
    summary_en: 'With Stress DSR Stage 3 fully implemented in April 2026, loan limits drop 10-15%. Analysis of the 200M KRW cap on 2.5B+ homes and concerns over real buyer exclusion.'
  },
  {
    id: 21,
    url: 'article_20260413_3b_market.html',
    category: '시장동향',
    title: '서울 아파트 하락 재개, 공급 쇼크와 양극화의 교차점에 서다',
    summary: '4월 둘째 주 서울 아파트 매매가 0.03% 하락, 전세는 0.09% 상승. 공급 확대·금융 규제·관망 심리의 삼중 압박 속 매매-전세 역행 구조를 진단한다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-13',
    title_en: 'Seoul Apartment Decline Resumes: At the Crossroads of Supply Shock and Polarization',
    summary_en: 'Seoul apartment prices fall 0.03% in the second week of April while jeonse rises 0.09%. Diagnosing the triple pressure of supply expansion, financial regulation, and wait-and-see sentiment.'
  },
  {
    id: 20,
    url: 'article_20260413_4_policy.html',
    category: '정책',
    title: '스트레스 DSR 3단계 전면 시행 — 대출 규제의 완성인가, 과도한 억압인가',
    summary: '2026년 4월, 수도권 주담대 스트레스 금리 3% 적용·다주택자 만기 연장 금지 동시 시행. 한도 최대 15% 감소, 시장에 실질적으로 어떤 충격을 주는가.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-13',
    title_en: 'Stress DSR Stage 3 Full Implementation — Completion or Overreach of Lending Regulations?',
    summary_en: 'April 2026: 3% stress rate on Seoul metro mortgages and multi-home owner extension ban take effect simultaneously. What real impact does this have on the market?'
  },
  {
    id: 19,
    url: 'article_20260413_3_market.html',
    category: '시장동향',
    title: '서울 아파트, 강남발 하락세가 수도권 전역으로 번지고 있다',
    summary: '4월 둘째 주 서울 –0.03% 하락 전환, 강남 3구 고가 단지 매수세 실종. 반면 전세는 연속 상승세 지속, 매매·전세 디커플링이 심화되고 있다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-13',
    title_en: 'Seoul Apartments: Gangnam-Led Decline Spreading Across the Metro Area',
    summary_en: 'Seoul turns negative at -0.03% in the second week of April as Gangnam high-end demand evaporates. Meanwhile, jeonse keeps rising — the buy-rent decoupling deepens.'
  },
  {
    id: 18,
    url: 'article_20260413_2_policy.html',
    category: '정책',
    title: '4월 17일, 다주택자 대출 만기연장 불허 시행 — 2026년 봄 대출 규제의 전모',
    summary: '수도권·규제지역 다주택자의 아파트 담보대출 만기연장이 원칙적으로 금지된다. DSR 스트레스 금리 3% 적용까지, 2026년 봄 대출 규제의 전모를 분석한다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-13',
    title_en: 'Multi-Home Owners Loan Extension Ban Takes Effect April 17',
    summary_en: 'Mortgage extension for multi-home owners in regulated areas is effectively banned. A full analysis of the spring 2026 lending regulations including DSR stress rate of 3%.'
  },
  {
    id: 17,
    url: 'article_20260413_1_market.html',
    category: '시장동향',
    title: '비규제지역 거래 폭증, 풍선효과의 귀환 — 10.15 대책이 만든 양극화 시장',
    summary: '규제지역 거래가 35% 급감하는 동안, 비규제지역은 20% 이상 증가했다. 수도권 내 이중 시장의 현실과 실수요자가 읽어야 할 신호.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-13',
    title_en: 'Unregulated Area Transactions Surge: The Return of the Balloon Effect',
    summary_en: 'While regulated area transactions dropped 35%, unregulated areas saw a 20%+ increase. The reality of the dual market in the Seoul metro area.'
  },
  {
    id: 16,
    url: 'article_20260412_2_column.html',
    category: '칼럼',
    title: '안개 속의 봄, 2026년 부동산 시장의 거대한 체질 변화를 직시하라',
    summary: '상승론과 하락론의 대립을 넘어 — 공급 절벽, 양극화 고착, 정책 불확실성이라는 구조적 변곡점에 선 한국 주택 시장의 냉정한 진단.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-12',
    title_en: 'Spring in the Fog: Facing the Structural Shift of Korea\'s 2026 Housing Market',
    summary_en: 'Beyond the bull-bear debate — a sober diagnosis of Korea\'s housing market at a structural inflection point of supply cliff, polarization, and policy uncertainty.'
  },
  {
    id: 15,
    url: 'article_20260412_1_overseas.html',
    category: '해외',
    title: '트럼프 관세 폭풍 속 미·일 부동산, 한국인 투자자의 선택은?',
    summary: '엔화 약세와 모기지 금리 하락이 만든 기회 — 그러나 리스크는 여전히 진행형. 2026년 미국과 일본 부동산 시장의 구조적 변화를 심층 분석한다.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-12',
    title_en: 'US & Japan Real Estate Amid Trump Tariff Storm: What Should Korean Investors Choose?',
    summary_en: 'Opportunities from weak yen and falling mortgage rates — but risks remain. An in-depth analysis of structural changes in the US and Japan real estate markets in 2026.'
  },
  {
    id: 14,
    url: 'article5_pf_risk.html',
    category: '투자분석',
    title: '수도권 미분양 3만 세대 시대, PF 리스크의 연쇄 반응',
    summary: '미분양이 쌓이고, 시행사는 숨을 죽이고, 대출을 내준 금융기관은 긴장한다. 부동산 PF(프로젝트 파이낸싱) 위기의 도미노를 분석한다.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    author: '부동산인사이트 투자분석팀',
    date: '2026-04-12',
    title_en: 'Seoul Metro Unsold Units Hit 30k: PF Risk Chain Reaction',
    summary_en: 'Unsold units are piling up, and developers are holding their breath. We analyze the domino effect of the Real Estate PF crisis.'
  },
  {
    id: 13,
    url: 'article4_public_presale.html',
    category: '분양',
    title: '[단독] 2026년 하반기 수도권 공공분양 사전청약 확정… 3기 신도시 물량 집중',
    summary: '국토교통부가 2026년 하반기 공공분양 사전청약 일정을 전격 공고했습니다. 남양주 왕숙, 하남 교산 등 3기 신도시 선호 지역의 대규모 물량이 포함됩니다.',
    image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-12',
    title_en: '2H 2026 Public Presale Confirmed: Focus on 3rd Gen New Cities',
    summary_en: 'MOLIT has announced the Public Presale schedule for late 2026. Massive supply in preferred areas like Namyangju Wangsuk and Hanam Gyosan is expected.'
  },
  {
    id: 10,
    url: 'article1_stress_dsr.html',
    category: '정책',
    title: '스트레스 DSR 3단계, 대출 시장의 지각변동이 시작된다',
    summary: '가계부채 총량 관리의 마지막 카드가 전면 시행됐다. 스트레스 DSR 3단계는 단순한 대출 규제가 아니다 — 수요 구조 자체를 바꾸는 부동산 시장의 패러다임 전환점이다.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-12',
    title_en: 'Stress DSR Stage 3: A Paradigm Shift in Lending',
    summary_en: 'The final move for household debt management has been fully implemented. Stage 3 of Stress DSR is more than a regulation.'
  },
  {
    id: 11,
    url: 'article2_gangnam_rebuild.html',
    category: '재개발',
    title: '압구정·대치 재건축, 규제 속에서도 상승 동력은 남아 있나',
    summary: '한국 부동산 시장의 심장부, 강남구 압구정동과 대치동. 수십 년간 묵혀온 재건축 이슈가 다시 수면 위로 올라왔다. 규제와 기대 사이, 이 지역의 진짜 가치를 분석한다.',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80',
    author: '부동산인사이트 시장분석팀',
    date: '2026-04-12',
    title_en: 'Apgujeong & Daechi: Rebuilding Momentum Under Regulation',
    summary_en: 'Apgujeong and Daechi, the heart of the Korean real estate market. Decades-old rebuilding issues have resurfaced.'
  },
  {
    id: 12,
    url: 'article3_1st_newtown.html',
    category: '투자분석',
    title: '1기 신도시 선도지구 선정 이후: 분당과 일산의 엇갈린 운명',
    summary: '30년이 넘은 노후 신도시의 대규모 재정비가 시작됐다. 선도지구 선정을 계기로 분당과 일산은 각자의 길을 걷기 시작했다.',
    image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&q=80',
    author: '부동산인사이트 편집부',
    date: '2026-04-12',
    title_en: '1st Gen New Cities: Differing Fates for Bundang and Ilsan',
    summary_en: 'Massive refurbishment of 30-year-old new cities has begun. Bundang and Ilsan are taking different paths following the selection of lead districts.'
  },
  {
    id: 1,
    url: 'article1_stress_dsr.html',
    category: '시장동향',
    title: '서울 아파트값 6주 연속 상승…강남·송파 주도',
    summary: '한국부동산원 조사 결과 서울 아파트 매매가격이 6주 연속 오르며 회복세를 이어가고 있다. 강남구와 송파구가 상승세를 주도했다.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    author: '김지훈 기자',
    date: '2026-04-11',
    title_en: 'Seoul Apartment Prices Rise for 6th Week Led by Gangnam',
    summary_en: 'According to REB data, Seoul apartment prices have risen for six consecutive weeks, with Gangnam and Songpa leading the recovery trend.'
  }
];

// ============================================================
// Firebase 초기화 (본인의 Firebase Config로 교체하세요)
// ============================================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Firebase 초기화 (설정이 유효한 경우에만)
let db = null;
if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
}

// ============================================================
// 유틸리티 및 렌더링
// ============================================================
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const formatDate = (iso) => {
  const d = new Date(iso);
  const lang = state.lang === 'ko';
  return lang 
    ? `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

let activeCategory = 'all';
let searchQuery = '';

function filteredArticles() {
  return articles.filter(a => {
    const matchCategory = activeCategory === 'all' || a.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const title = state.lang === 'ko' ? a.title : (a.title_en || a.title);
    const summary = state.lang === 'ko' ? a.summary : (a.summary_en || a.summary);
    const matchSearch = !q
      || title.toLowerCase().includes(q)
      || summary.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });
}

function updateUI() {
  const t = i18n[state.lang];
  
  // Header
  $('#topbar-subscribe-email').placeholder = t.newsletter_placeholder;
  $('#topbar-subscribe-btn').textContent = t.subscribe;
  $('#link-report').textContent = t.report;
  $('#link-lang').textContent = t.lang;
  $('#important-notice .container').innerHTML = t.notice;
  
  if (state.subscribed) document.body.classList.add('subscribed');
  else document.body.classList.remove('subscribed');

  // Nav
  const navBtns = $$('#category-nav button');
  const catKeys = ['all', 'trend', 'policy', 'sale', 'rebuild', 'invest', 'overseas', 'column'];
  navBtns.forEach((btn, i) => {
    if (catKeys[i]) btn.textContent = t[catKeys[i]];
  });
  
  $('#search-input').placeholder = t.search;

  // Newsletter CTA
  $('#nl-cta-title').textContent = t.nl_cta_title;
  $('#nl-cta-desc').textContent = t.nl_cta_desc;
  $('#nl-cta-email').placeholder = t.nl_cta_placeholder;
  $('#nl-cta-btn').textContent = t.nl_cta_btn;
  $('#nl-cta-note').textContent = t.nl_cta_done;

  // Sidebar
  $('.ranking h3').textContent = t.ranking;
  $('.newsletter h3').textContent = t.newsletter_title;
  $('.newsletter p').textContent = t.newsletter_desc;
  $('.newsletter input').placeholder = t.newsletter_placeholder;
  $('.newsletter button').textContent = t.newsletter_btn;
  $('#newsletter-note').textContent = t.newsletter_done;
  
  // Report Modal
  $('#report-modal-title').textContent = t.report_title;
  $('#report-modal-desc').textContent = t.report_desc;
  $('#lbl-report-title').textContent = t.report_lbl_title;
  $('#lbl-report-content').textContent = t.report_lbl_content;
  $('#lbl-report-email').textContent = t.report_lbl_email;
  $('#report-title').placeholder = t.report_placeholder_title;
  $('#report-content').placeholder = t.report_placeholder_content;
  $('#report-email').placeholder = t.newsletter_placeholder;
  $('#btn-report-submit').textContent = t.report_btn;
  
  $('#empty-state').textContent = t.empty;

  renderHero();
  renderGrid();
  renderRanking();
  updateDate();
}

function renderHero() {
  const list = filteredArticles();
  const hero = $('#hero');
  if (list.length === 0) { hero.innerHTML = ''; return; }
  const [main, ...rest] = list;
  const sideArticles = rest.slice(0, 3);
  
  const getT = (a) => state.lang === 'ko' ? a.title : (a.title_en || a.title);
  const getS = (a) => state.lang === 'ko' ? a.summary : (a.summary_en || a.summary);

  hero.innerHTML = `
    <article class="hero-main" data-id="${main.id}">
      <div class="thumb"><img src="${main.image}" alt="${getT(main)}" loading="lazy" /></div>
      <p class="category">${state.lang === 'ko' ? main.category : main.category}</p>
      <h2>${getT(main)}</h2>
      <p>${getS(main)}</p>
      <p class="meta">${main.author} · ${formatDate(main.date)}</p>
    </article>
    <div class="hero-side">
      ${sideArticles.map(a => `
        <article data-id="${a.id}">
          <p class="category">${a.category}</p>
          <h3>${getT(a)}</h3>
          <p class="meta">${a.author} · ${formatDate(a.date)}</p>
        </article>
      `).join('')}
    </div>
  `;

  hero.querySelectorAll('[data-id]').forEach(el => {
    el.addEventListener('click', () => {
      const a = articles.find(x => x.id === Number(el.dataset.id));
      if (a && a.url) window.location.href = a.url;
    });
  });
}

function renderGrid() {
  const list = filteredArticles().slice(4);
  const grid = $('#news-grid');
  const empty = $('#empty-state');

  if (filteredArticles().length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  const getT = (a) => state.lang === 'ko' ? a.title : (a.title_en || a.title);
  const getS = (a) => state.lang === 'ko' ? a.summary : (a.summary_en || a.summary);

  grid.innerHTML = list.map(a => `
    <article class="news-card" data-id="${a.id}">
      <div class="thumb"><img src="${a.image}" alt="${getT(a)}" loading="lazy" /></div>
      <p class="category">${a.category}</p>
      <h3>${getT(a)}</h3>
      <p class="summary">${getS(a)}</p>
      <p class="meta">${a.author} · ${formatDate(a.date)}</p>
    </article>
  `).join('');

  grid.querySelectorAll('.news-card').forEach(el => {
    el.addEventListener('click', () => {
      const a = articles.find(x => x.id === Number(el.dataset.id));
      if (a && a.url) window.location.href = a.url;
    });
  });
}

function renderRanking() {
  const top = [...articles].slice(0, 5);
  const getT = (a) => state.lang === 'ko' ? a.title : (a.title_en || a.title);
  $('#ranking-list').innerHTML = top.map(a => `
    <li data-id="${a.id}"><span class="rank-title">${getT(a)}</span></li>
  `).join('');
  $$('#ranking-list li').forEach(el => {
    el.addEventListener('click', () => {
      const a = articles.find(x => x.id === Number(el.dataset.id));
      if (a && a.url) window.location.href = a.url;
    });
  });
}

// ============================================================
// 이벤트 핸들러
// ============================================================
const SUBSCRIBE_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeCzoyfzDvustiDdaqUIKnPdtS_2kajmRkadPogcUdOylkUWQ/viewform?usp=publish-editor';

$('#topbar-subscribe-form').addEventListener('submit', (e) => {
  e.preventDefault();
  window.open(SUBSCRIBE_URL, '_blank');
});

$('#link-lang').addEventListener('click', (e) => {
  e.preventDefault();
  state.lang = state.lang === 'ko' ? 'en' : 'ko';
  updateUI();
});

$('#link-report').addEventListener('click', (e) => {
  e.preventDefault();
  $('#report-modal').showModal();
});

$('#report-modal-close').addEventListener('click', () => $('#report-modal').close());

$('#report-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const reportData = {
    title: $('#report-title').value,
    content: $('#report-content').value,
    email: $('#report-email').value,
    timestamp: new Date()
  };

  if (db) {
    try {
      await db.collection('reports').add(reportData);
    } catch (error) {
      console.error("Error adding report: ", error);
    }
  }

  alert(i18n[state.lang].report_success);
  $('#report-form').reset();
  $('#report-modal').close();
});

$$('#category-nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#category-nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderHero();
    renderGrid();
  });
});

$('#search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  searchQuery = $('#search-input').value;
  renderHero();
  renderGrid();
});

$('#newsletter-form').addEventListener('submit', (e) => {
  e.preventDefault();
  window.open(SUBSCRIBE_URL, '_blank');
});

$('#nl-cta-form').addEventListener('submit', (e) => {
  e.preventDefault();
  window.open(SUBSCRIBE_URL, '_blank');
});

// 현재 날짜
const updateDate = () => {
  const d = new Date();
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const enDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  $('#current-date').textContent = state.lang === 'ko'
    ? `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 ${days[d.getDay()]}요일`
    : `${enDays[d.getDay()]}, ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;
};

// 초기화
updateUI();
