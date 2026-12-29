/* ==========================================================================
   M2A WORKSHOP ARCHITECTS — main.js (v3 · real-asset edition)
   Vanilla JS · zero dependencies · zero backend
   ========================================================================== */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'hwkim@m2aworkshop.com';

  /* ---------------------------------------------------------------- DATA */

  var CASES = [];
  try {
    var dataEl = document.getElementById('casesData');
    if (dataEl) CASES = JSON.parse(dataEl.textContent);
  } catch (e) { CASES = []; }

  /* 0~9 pipeline stages — concept & flow only (no formulas, prompts or client data) */
  var PIPE = [
    {
      num: '0', ko: '입찰·기준 분석', en: 'Bid & Criteria Analysis', kick: 'RFP · Criteria · Scope', icon: 'doc',
      desc: { ko: '입찰안내서와 설계기준, 발주처 요구를 먼저 읽고 설계의 전제와 검토 항목을 정리합니다.',
              en: 'We read the bid documents, design criteria and client requirements first, setting the premises and checklist for the design.' },
      deliver: { ko: ['입찰·기준 요약', '설계 전제·검토 항목', '초기 리스크 목록'],
                 en: ['Bid & criteria summary', 'Design premises & checklist', 'Early risk list'] },
      metric: { ko: 'Read before design', en: 'Read before design' }
    },
    {
      num: '1', ko: '규모·동선', en: 'Program & Circulation', kick: 'Program · Flow · Area', icon: 'bubble',
      desc: { ko: '수요와 요구 면적을 바탕으로 규모와 기능, 보행·환승 동선의 골격을 잡습니다.',
              en: 'From demand and required areas we set the scale, program and the skeleton of walking and transfer circulation.' },
      deliver: { ko: ['규모·면적 계획', '기능·동선 체계', '설계 전제 정리'],
                 en: ['Scale & area plan', 'Program & circulation system', 'Design premises'] },
      metric: { ko: 'Flow first', en: 'Flow first' }
    },
    {
      num: '2', ko: '개략공사비', en: 'Order-of-Magnitude Cost', kick: 'Quantity · Cost · Options', icon: 'bars',
      desc: { ko: '초기 매스와 구조 방식을 개략 공사비로 비교해, 대안을 숫자로 검토합니다.',
              en: 'Early masses and structural options are compared with order-of-magnitude costs, so alternatives are weighed in numbers.' },
      deliver: { ko: ['개략 물량·공사비', '대안 비교표', '비용 리스크 정리'],
                 en: ['Order-of-magnitude quantities & cost', 'Option comparison', 'Cost risk notes'] },
      metric: { ko: 'Options in numbers', en: 'Options in numbers' }
    },
    {
      num: '3', ko: '3D·종횡단면', en: '3D Massing & Sections', kick: 'Mass · Section · Gate', icon: 'iso',
      desc: { ko: '종·횡단면과 3D 매스를 함께 만들며 대안을 비교하고, 다음 단계로 갈지 판단하는 게이트를 둡니다.',
              en: 'Longitudinal and cross sections are built with the 3D mass to compare options and to gate the move to the next stage.' },
      deliver: { ko: ['3D 매스·단면', '종횡단면 검토', '대안 게이트 판정'],
                 en: ['3D mass & sections', 'Section review', 'Option gate decision'] },
      metric: { ko: 'Decide at the gate', en: 'Decide at the gate' }
    },
    {
      num: '4', ko: '3D 피난·보행', en: '3D Egress & Walking', kick: 'Egress · Walk · Verify', icon: 'egress',
      desc: { ko: '피난과 보행 동선을 3D 공간에서 확인하고, 이동 거리와 시간을 검증합니다.',
              en: 'Egress and walking routes are checked in three dimensions, verifying travel distances and times.' },
      deliver: { ko: ['피난·보행 시뮬레이션', '동선 검증', '위험 구간 표시'],
                 en: ['Egress & walking simulation', 'Route verification', 'Risk points flagged'] },
      metric: { ko: 'Walk the model', en: 'Walk the model' }
    },
    {
      num: '5', ko: '기본설계 도면집', en: 'Schematic Design Set', kick: 'Plans · Sections · Set', icon: 'sheet',
      desc: { ko: '평면·단면·입면 등 기본설계 도면집을 하나의 기하에서 일관되게 산출합니다.',
              en: 'Plans, sections and elevations of the schematic design set are issued consistently from one geometry.' },
      deliver: { ko: ['기본설계 도면집', '도면 정합성 점검', '표제·도곽 정리'],
                 en: ['Schematic design drawing set', 'Consistency check', 'Title block & sheet frame'] },
      metric: { ko: 'One geometry, every sheet', en: 'One geometry, every sheet' }
    },
    {
      num: '6', ko: '실사 렌더', en: 'Visualization', kick: 'Camera · Light · Render', icon: 'camera',
      desc: { ko: '같은 모델에서 실사에 가까운 렌더와 투시도를 만듭니다.',
              en: 'From the same model we produce photo-real renderings and perspectives.' },
      deliver: { ko: ['실사 렌더', '조감·투시도', '발표용 이미지'],
                 en: ['Photo-real renders', 'Aerial & perspectives', 'Presentation images'] },
      metric: { ko: 'Same model, same story', en: 'Same model, same story' }
    },
    {
      num: '7', ko: 'Revit 샘플 BIM', en: 'Revit BIM Model', kick: 'Model · Data · Check', icon: 'wire',
      desc: { ko: 'Revit 모델과 데이터를 구축하고 도면·수량·객체 정보를 하나로 연결합니다.',
              en: 'A Revit model and its data are built, linking drawings, quantities and object information as one.' },
      deliver: { ko: ['Revit BIM 모델', '객체 데이터·일람표', '모델 정합성 검증'],
                 en: ['Revit BIM model', 'Object data & schedules', 'Model consistency check'] },
      metric: { ko: 'Single source of truth', en: 'Single source of truth' }
    },
    {
      num: '8', ko: '공정·시공성', en: 'Schedule & Constructability', kick: 'Sequence · Buildability', icon: 'gantt',
      desc: { ko: '물량과 공정, 시공 순서를 검토해 설계의 실현 가능성을 확인합니다.',
              en: 'Quantities, schedule and construction sequence are reviewed to confirm the design can be built.' },
      deliver: { ko: ['물량·공정표', '시공성 검토', '개선 항목 정리'],
                 en: ['Quantities & schedule', 'Constructability review', 'Improvements list'] },
      metric: { ko: 'Designed to be built', en: 'Designed to be built' }
    },
    {
      num: '9', ko: '동선 영상', en: 'Circulation Film', kick: 'Walkthrough · Delivery', icon: 'film',
      desc: { ko: '모델 위에서 공간과 동선을 영상으로 정리해 발표·검토 자료로 납품합니다.',
              en: 'Space and circulation are assembled into a film on the model and delivered as presentation and review material.' },
      deliver: { ko: ['동선 영상', '발표 패키지', '최종 납품 세트'],
                 en: ['Circulation film', 'Presentation package', 'Final delivery set'] },
      metric: { ko: 'One flow, every output', en: 'One flow, every output' }
    }
  ];

  /* Simple line-art concept diagrams for the pipeline panel (no raster images) */
  var PIPEARTS = {
    doc: '<rect x="210" y="44" width="220" height="312" rx="2"/><path d="M240 100h90M240 136h160M240 172h160M240 208h120M240 244h150M240 280h90"/><circle cx="444" cy="308" r="30"/><path d="M430 308l11 11 18-20"/><path d="M120 60v280M98 60h44M98 340h44" opacity=".55"/>',
    bubble: '<circle cx="168" cy="150" r="60"/><circle cx="430" cy="118" r="46"/><circle cx="360" cy="288" r="68"/><path d="M232 138h144M286 280l72-118M214 198l104 62" /><path d="M360 132l16-14M360 132l-2-20M362 214l22 4M362 214l-4 22" opacity=".8"/>',
    bars: '<path d="M120 330h420" opacity=".6"/><path d="M140 330V80" opacity=".6"/><rect x="180" y="220" width="64" height="110"/><rect x="274" y="160" width="64" height="170"/><rect x="368" y="118" width="64" height="212"/><rect x="462" y="250" width="64" height="80"/><path d="M150 190h390" stroke-dasharray="8 8" opacity=".65"/><path d="M170 318l40-22 30 10 28-36 30 6 26-30" opacity=".8"/>',
    iso: '<path d="M320 70l150 70-150 70-150-70z"/><path d="M170 140v150l150 70 150-70V140"/><path d="M320 210v150"/><path d="M214 200l106 50 106-50" opacity=".55"/><path d="M466 70v310M486 70h-40M486 380h-40" opacity=".55"/>',
    egress: '<rect x="150" y="70" width="340" height="250"/><path d="M150 196h120M270 70v126M340 196h150M410 196v124" opacity=".6"/><path d="M186 120h70v48h96v58h100v52h72" stroke-dasharray="10 8"/><path d="M524 278l-18-10M524 278l-18 10"/><circle cx="466" cy="196" r="8" opacity=".8"/>',
    sheet: '<rect x="110" y="52" width="420" height="296"/><path d="M224 52v296M408 52v296M224 196h184" opacity=".65"/><rect x="424" y="300" width="94" height="40"/><path d="M440 314h62M440 326h40" opacity=".6"/><rect x="128" y="76" width="78" height="58" opacity=".7"/><rect x="240" y="76" width="78" height="58" opacity=".7"/><rect x="126" y="214" width="84" height="110" opacity=".7"/>',
    camera: '<path d="M120 80h60M120 80v60M520 80h-60M520 80v60M120 320h60M120 320v-60M520 320h-60M520 320v-60" opacity=".7"/><path d="M320 168l-140 122M320 168l140 122M320 168v156" opacity=".5"/><circle cx="320" cy="168" r="14"/><rect x="232" y="236" width="176" height="86"/>',
    wire: '<path d="M180 110h280v190H180z"/><path d="M180 110l60-46h280l-60 46M460 110l60-46v190l-60 46" opacity=".65"/><path d="M240 160v140M320 160v140M400 160v140M180 210h280" opacity=".7"/><path d="M140 330h360" opacity=".5"/><circle cx="180" cy="110" r="6"/><circle cx="460" cy="110" r="6"/><circle cx="240" cy="160" r="6"/><circle cx="400" cy="160" r="6"/>',
    gantt: '<path d="M120 110h420M120 170h420M120 230h420M120 290h420" opacity=".45"/><rect x="140" y="96" width="130" height="26"/><rect x="240" y="156" width="150" height="26"/><rect x="330" y="216" width="130" height="26"/><rect x="410" y="276" width="110" height="26"/><path d="M120 84v240" opacity=".6"/><path d="M470 96v210" stroke-dasharray="8 8" opacity=".65"/>',
    film: '<circle cx="320" cy="196" r="104"/><path d="M292 150v92l78-46z"/><path d="M120 332h400" opacity=".6"/><path d="M136 316v16M216 316v16M320 316v16M424 316v16M504 316v16" opacity=".8"/><circle cx="320" cy="324" r="8"/>'
  };

  var RECORD = {
    use: [
      { ko: '단독주택', en: 'Detached house', n: 6, p: 31.6, c: '#1F4E79' },
      { ko: '제2종근린생활시설', en: 'Neighborhood living facility (Type 2)', n: 4, p: 21.1, c: '#3A6A94' },
      { ko: '다가구주택', en: 'Multi-household housing', n: 3, p: 15.8, c: '#5B87AC' },
      { ko: '공장', en: 'Factory', n: 2, p: 10.5, c: '#86A6C0' },
      { ko: '상가주택', en: 'Shop-house', n: 2, p: 10.5, c: '#A9BFD2' },
      { ko: '위험물저장및처리시설', en: 'Hazardous materials facility', n: 1, p: 5.3, c: '#B7AE9D' },
      { ko: '제1종근린생활시설', en: 'Neighborhood living facility (Type 1)', n: 1, p: 5.3, c: '#D2CCC0' }
    ],
    structure: [
      { ko: '철근콘크리트구조', en: 'Reinforced concrete', n: 12, p: 63.2, c: '#1F4E79' },
      { ko: '일반철골구조', en: 'Structural steel frame', n: 5, p: 26.3, c: '#5B87AC' },
      { ko: '경량철골구조', en: 'Light-gauge steel frame', n: 2, p: 10.5, c: '#B7AE9D' }
    ],
    permit: [
      { ko: '신축', en: 'New construction', n: 18, p: 94.7, c: '#1F4E79' },
      { ko: '증축', en: 'Extension', n: 1, p: 5.3, c: '#B7AE9D' }
    ]
  };
  var RECORD_LABEL = {
    use: { ko: '용도별', en: 'By Use' },
    structure: { ko: '구조별', en: 'By Structure' },
    permit: { ko: '허가구분', en: 'By Permit' }
  };

  var UI = {
    ko: {
      title: '엠투에이워크샵건축사사무소 — M2A Workshop Architects',
      metaDesc: '엠투에이워크샵건축사사무소(M2A Workshop Architects) — 철도역사 계획·실시설계·개량, 서울지하철 9호선 BIM, 0~9단계 AI×BIM 파이프라인. 일반건축·공공 실적은 실제 완공 실사·투시도·공모 패널로 공개합니다.',
      principle: 'Studio principle',
      deliverables: 'Key deliverables',
      overview: '개요',
      approach: '설계 접근',
      outcome: '결과',
      caseNote: '공개 기록과 스튜디오 자료를 바탕으로 정리했습니다. 공개 승인 전 도면·사진은 타이포그래픽 기록 카드로 표시합니다.',
      photoLabel: 'REAL WORK · 실물 자료',
      showing: function (v, t) { return 'SHOWING ' + pad(v) + ' / ' + pad(t); },
      copied: '이메일 주소가 복사되었습니다 — ' + EMAIL,
      copyFail: '복사하지 못했습니다. ' + EMAIL + ' 을 직접 복사해 주세요.',
      mailOpened: '메일 앱을 열었습니다. 내용을 확인한 뒤 보내 주세요.',
      inqErr: '문의 내용을 적어 주세요.',
      qjEmpty: '일치하는 항목이 없습니다.',
      galPrev: '이전 사진', galNext: '다음 사진',
      galOf: ' / '
    },
    en: {
      title: 'M2A Workshop Architects — 엠투에이워크샵건축사사무소',
      metaDesc: 'M2A Workshop Architects — rail station planning, detailed design and renovation, Seoul Subway Line 9 BIM, and a 0–9 step AI×BIM pipeline. General and public architecture is shown through real photographs, renderings and competition panels.',
      principle: 'Studio principle',
      deliverables: 'Key deliverables',
      overview: 'Overview',
      approach: 'Approach',
      outcome: 'Outcome',
      caseNote: 'Compiled from public records and studio archives. Drawings or photos that await approval are shown as typographic record cards.',
      photoLabel: 'REAL WORK',
      showing: function (v, t) { return 'SHOWING ' + pad(v) + ' / ' + pad(t); },
      copied: 'Email address copied — ' + EMAIL,
      copyFail: 'Copy failed. Please copy ' + EMAIL + ' manually.',
      mailOpened: 'Mail app opened. Review the message before sending.',
      inqErr: 'Please write a short message.',
      qjEmpty: 'No matching items.',
      galPrev: 'Previous image', galNext: 'Next image',
      galOf: ' / '
    }
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------------------------------------------------------------- STATE */

  var state = {
    lang: 'ko',
    stage: 0,
    recordTab: 'use',
    filter: 'all',
    view: 'gallery',
    gal: 0
  };
  var caseIndex = -1;
  var caseTrigger = null;
  var inqTrigger = null;
  var mnavTrigger = null;
  var lockCount = 0;
  var stickyHot = -1;

  /* ---------------------------------------------------------------- DOM */

  var headerEl = document.getElementById('siteHeader');
  var progressEl = document.getElementById('scrollProgress');
  var heroEl = document.getElementById('top');
  var heroImg = heroEl ? heroEl.querySelector('.hero-media img') : null;
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav .nav-link'));
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));

  var gridEl = document.getElementById('worksGrid');
  var railGridEl = document.getElementById('railGrid');
  var cards = gridEl ? Array.prototype.slice.call(gridEl.querySelectorAll('.work-card')) : [];
  var heroNodes = Array.prototype.slice.call(document.querySelectorAll('.hp-node'));
  var heroStageName = document.getElementById('heroStageName');
  var heroStageKick = document.getElementById('heroStageKick');
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var worksCountEl = document.getElementById('worksCount');
  var viewBtns = Array.prototype.slice.call(document.querySelectorAll('.view-btn'));
  var worksIndex = document.getElementById('worksIndex');
  var ixRows = document.getElementById('ixRows');
  var ixFloat = document.getElementById('ixFloat');
  var ixFloatImg = document.getElementById('ixFloatImg');
  var ixFloatCap = document.getElementById('ixFloatCap');

  var recordEl = document.getElementById('record');
  var recordTabs = Array.prototype.slice.call(document.querySelectorAll('.record-tab'));
  var recordBar = document.getElementById('recordBar');
  var recordLegend = document.getElementById('recordLegend');

  var pipeTabs = Array.prototype.slice.call(document.querySelectorAll('.pipe-step'));
  var pipePanel = document.getElementById('pipePanel');
  var pipeDetail = document.getElementById('pipeDetail');
  var pipeArt = document.getElementById('pipeArt');
  var pipeFigNum = document.getElementById('pipeFigNum');

  var caseRoot = document.getElementById('caseRoot');
  var caseDrawer = document.getElementById('caseDrawer');
  var caseScroll = document.getElementById('caseScroll');
  var caseCount = document.getElementById('caseCount');
  var caseCat = document.getElementById('caseCat');
  var casePrev = document.getElementById('casePrev');
  var caseNext = document.getElementById('caseNext');
  var casePrevTitle = document.getElementById('casePrevTitle');
  var caseNextTitle = document.getElementById('caseNextTitle');

  var inquiryRoot = document.getElementById('inquiryRoot');
  var inquiryDialog = inquiryRoot ? inquiryRoot.querySelector('.inquiry-dialog') : null;
  var inquiryForm = document.getElementById('inquiryForm');
  var inqMessage = document.getElementById('inqMessage');
  var inqName = document.getElementById('inqName');
  var inqContact = document.getElementById('inqContact');
  var inqError = document.getElementById('inquiryError');
  var inqChips = Array.prototype.slice.call(document.querySelectorAll('.inq-chip'));
  var inqType = inqChips.length ? inqChips[0].getAttribute('data-inq-type') : '설계 문의';

  var mnav = document.getElementById('mobileNav');
  var navToggle = document.getElementById('navToggle');
  var mnavPanel = mnav ? mnav.querySelector('.mnav-panel') : null;

  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var toastTimer = null;

  var quickRoot = document.getElementById('quickRoot');
  var quickDialog = document.getElementById('quickDialog');
  var quickJumpBtn = document.getElementById('quickJumpBtn');
  var qjInput = document.getElementById('qjInput');
  var qjList = document.getElementById('qjList');
  var qjTrigger = null;
  var qjOpen = false;
  var qjItems = [];
  var qjActive = 0;

  /* ---------------------------------------------------------------- I18N */

  var i18nText = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  var i18nHtml = Array.prototype.slice.call(document.querySelectorAll('[data-en-html]'));
  var i18nPh = Array.prototype.slice.call(document.querySelectorAll('[data-en-placeholder]'));
  var i18nAria = Array.prototype.slice.call(document.querySelectorAll('[data-en-aria]'));
  var i18nAlt = Array.prototype.slice.call(document.querySelectorAll('[data-en-alt]'));

  i18nText.forEach(function (el) { el.dataset.ko = el.textContent; });
  i18nHtml.forEach(function (el) { el.dataset.koHtml = el.innerHTML; });
  i18nPh.forEach(function (el) { el.dataset.koPlaceholder = el.getAttribute('placeholder') || ''; });
  i18nAria.forEach(function (el) { el.dataset.koAria = el.getAttribute('aria-label') || ''; });
  i18nAlt.forEach(function (el) { el.dataset.koAlt = el.getAttribute('alt') || ''; });

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'ko';
    var L = state.lang;
    doc.lang = L === 'en' ? 'en' : 'ko';

    i18nText.forEach(function (el) { el.textContent = L === 'en' ? el.dataset.en : el.dataset.ko; });
    i18nHtml.forEach(function (el) { el.innerHTML = L === 'en' ? el.dataset.enHtml : el.dataset.koHtml; });
    i18nPh.forEach(function (el) { el.setAttribute('placeholder', L === 'en' ? el.dataset.enPlaceholder : el.dataset.koPlaceholder); });
    i18nAria.forEach(function (el) { el.setAttribute('aria-label', L === 'en' ? el.dataset.enAria : el.dataset.koAria); });
    i18nAlt.forEach(function (el) { el.setAttribute('alt', L === 'en' ? el.dataset.enAlt : el.dataset.koAlt); });

    langBtns.forEach(function (b) {
      var on = b.getAttribute('data-lang') === L;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    document.title = UI[L].title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', UI[L].metaDesc);

    paintPipe(state.stage);
    paintHeroStage(heroStage);
    renderRecord(state.recordTab, true);
    renderIndexRows();
    applyFilter(state.filter, false);
    if (qjOpen) renderQuick();
    if (caseIndex >= 0) paintCase(caseIndex, false);

    try { localStorage.setItem('m2a-lang', L); } catch (e) { /* file:// or private mode */ }
  }

  langBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var target = b.getAttribute('data-lang');
      if (target !== state.lang) setLang(target);
    });
  });

  /* ---------------------------------------------------------------- SCROLL LOCK */

  function lockScroll() {
    if (lockCount === 0) {
      var sbw = window.innerWidth - doc.clientWidth;
      doc.style.setProperty('--sbw', sbw > 0 ? sbw + 'px' : '0px');
      doc.classList.add('modal-open');
    }
    lockCount++;
  }
  function unlockScroll() {
    if (lockCount > 0) lockCount--;
    if (lockCount === 0) {
      doc.classList.remove('modal-open');
      doc.style.setProperty('--sbw', '0px');
    }
  }

  /* ---------------------------------------------------------------- TOAST */

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 3000);
  }

  /* ---------------------------------------------------------------- COPY EMAIL */

  function copyEmailText() {
    var ok = false;
    var done = function (success) {
      showToast(success ? UI[state.lang].copied : UI[state.lang].copyFail);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, function () { done(legacyCopy()); });
    } else {
      done(legacyCopy());
    }
    function legacyCopy() {
      var ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var success = false;
      try { success = document.execCommand('copy'); } catch (e) { success = false; }
      document.body.removeChild(ta);
      return success;
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-email]'), function (btn) {
    btn.addEventListener('click', copyEmailText);
  });

  /* ---------------------------------------------------------------- WORKS FILTER */

  function countFor(cat) {
    if (cat === 'all') return cards.length;
    return cards.filter(function (c) { return c.getAttribute('data-cat') === cat; }).length;
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-count-for]'), function (el) {
    el.textContent = pad(countFor(el.getAttribute('data-count-for')));
  });

  function applyFilter(filter, animate) {
    state.filter = filter;
    gridEl.setAttribute('data-filter', filter);

    filterBtns.forEach(function (b) {
      var on = b.getAttribute('data-filter') === filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    var shown = 0, visibleIndex = 0;
    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-cat') === filter;
      if (match) {
        card.classList.remove('is-hidden');
        if (animate) {
          card.classList.remove('is-entering');
          card.style.setProperty('--enter-d', Math.min(visibleIndex * 55, 330) + 'ms');
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
        visibleIndex++;
        shown++;
      } else {
        card.classList.add('is-hidden');
        card.classList.remove('is-entering');
        card.style.removeProperty('--enter-d');
      }
    });

    gridEl.setAttribute('data-count', String(shown));
    if (worksCountEl) worksCountEl.textContent = UI[state.lang].showing(shown, cards.length);
    applyIndexFilter(filter);
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      if (f !== state.filter) applyFilter(f, true);
    });
  });

  /* ---------------------------------------------------------------- WORKS VIEW MODE */

  function caseById(id) {
    for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i];
    return null;
  }

  /* v3.1: rail cases live in section 01, architecture cases in section 02.
     Drawer counts and prev/next stay inside one group. */
  function groupCases(group) {
    return CASES.filter(function (c) { return c.group === group; });
  }

  function renderIndexRows() {
    if (!ixRows) return;
    var L = state.lang;
    var html = '';
    groupCases('arch').forEach(function (c) {
      var ix = c.index;
      html +=
        '<li role="listitem">' +
          '<button type="button" class="ix-row" data-case="' + c.id + '" data-cat="' + c.cat + '">' +
            '<span class="ix-num">' + esc(c.no) + '</span>' +
            '<span class="ix-year">' + esc(ix.year[L]) + '</span>' +
            '<span class="ix-proj"><span class="ix-proj-title">' + esc(c.title[L]) + '</span><span class="ix-arrow" aria-hidden="true">↗</span></span>' +
            '<span class="ix-cat">' + esc(c.catLabel[L]) + '</span>' +
            '<span class="ix-loc">' + esc(ix.loc[L]) + '</span>' +
            '<span class="ix-struct">' + esc(ix.struct[L]) + '</span>' +
            '<span class="ix-area">' + esc(ix.area[L]) + '</span>' +
          '</button>' +
        '</li>';
    });
    ixRows.innerHTML = html;
    applyIndexFilter(state.filter);
  }

  function applyIndexFilter(filter) {
    if (!ixRows) return;
    Array.prototype.forEach.call(ixRows.querySelectorAll('.ix-row'), function (row) {
      var hide = filter !== 'all' && row.getAttribute('data-cat') !== filter;
      row.parentNode.hidden = hide;
    });
    hideIxFloat();
  }

  function hideIxFloat() {
    if (ixFloat) ixFloat.classList.remove('is-on');
  }

  function showIxFloat(c, x, y) {
    if (!ixFloat || !ixFloatImg || !c) return;
    var src = c.images[0].thumb || c.images[0].src;
    if (ixFloatImg.getAttribute('data-case') !== c.id) {
      ixFloatImg.setAttribute('src', src);
      ixFloatImg.setAttribute('data-case', c.id);
    }
    ixFloatCap.textContent = pad(c.n) + ' · ' + c.title[state.lang];
    ixFloat.classList.add('is-on');
    var w = ixFloat.offsetWidth || 280, h = ixFloat.offsetHeight || 300;
    var px = x + 28;
    if (px + w > window.innerWidth - 12) px = x - w - 28;
    if (px < 12) px = 12;
    var py = Math.max(12, Math.min(window.innerHeight - h - 12, y - h / 2));
    ixFloat.style.transform = 'translate3d(' + Math.round(px) + 'px,' + Math.round(py) + 'px,0)';
  }

  function setView(view) {
    state.view = view === 'index' ? 'index' : 'gallery';
    viewBtns.forEach(function (b) {
      var on = b.getAttribute('data-view') === state.view;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (gridEl) gridEl.hidden = state.view !== 'gallery';
    if (worksIndex) worksIndex.hidden = state.view !== 'index';
    hideIxFloat();
    if (state.view === 'index') {
      renderIndexRows();
      requestScroll();
    }
  }

  viewBtns.forEach(function (b) {
    b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
  });

  if (ixRows) {
    ixRows.addEventListener('click', function (e) {
      var row = e.target.closest ? e.target.closest('.ix-row') : null;
      if (row) openCase(row.getAttribute('data-case'), row);
    });
    ixRows.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var row = e.target.closest ? e.target.closest('.ix-row') : null;
      if (!row) { hideIxFloat(); return; }
      showIxFloat(caseById(row.getAttribute('data-case')), e.clientX, e.clientY);
    });
    ixRows.addEventListener('pointerleave', hideIxFloat);
  }
  window.addEventListener('scroll', hideIxFloat, { passive: true });

  /* ---------------------------------------------------------------- CASE DRAWER (v3 · gallery) */

  function galleryMarkup(c, L, idx) {
    var imgs = c.images || [];
    var im = imgs[state.gal] || imgs[0];
    if (!im) return '';
    var multi = imgs.length > 1;
    var t = UI[L];
    var out =
      '<div class="dg" id="caseGallery">' +
        '<figure class="dg-stage">' +
          '<img id="dgImg" src="' + esc(im.src) + '" alt="' + esc(im.alt[L]) + '" width="' + im.w + '" height="' + im.h + '">' +
          (multi ?
            '<button type="button" class="dg-btn dg-prev" data-gal="-1" aria-label="' + esc(t.galPrev) + '"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 2.5L4.5 8 10 13.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
            '<button type="button" class="dg-btn dg-next" data-gal="1" aria-label="' + esc(t.galNext) + '"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M6 2.5L11.5 8 6 13.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
            '<span class="dg-count" id="dgCount">' + pad(state.gal + 1) + ' / ' + pad(imgs.length) + '</span>' : '') +
          '<figcaption class="dg-cap" id="dgCap">' + esc(im.cap[L]) + '</figcaption>' +
        '</figure>' +
        (multi ?
          '<div class="dg-thumbs" id="dgThumbs" role="group" aria-label="' + (L === 'en' ? 'Project images' : '프로젝트 사진') + '">' +
            imgs.map(function (it, i) {
              return '<button type="button" class="dg-thumb' + (i === state.gal ? ' is-active' : '') + '" data-gi="' + i + '" aria-pressed="' + (i === state.gal ? 'true' : 'false') + '">' +
                '<img src="' + esc(it.thumb) + '" alt="" loading="lazy" width="160" height="120"></button>';
            }).join('') +
          '</div>' : '') +
      '</div>';
    return out;
  }

  function paintCase(idx, resetScroll) {
    var c = CASES[idx];
    if (!c) return;
    var L = state.lang;
    var t = UI[L];

    var gc = groupCases(c.group);
    var gi = gc.indexOf(c);
    caseCount.textContent = c.no + ' / ' + pad(gc.length);
    caseCat.textContent = c.catLabel[L];

    var facts = c.facts[L].map(function (f) {
      return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
    }).join('');

    caseScroll.innerHTML =
      galleryMarkup(c, L, idx) +
      '<div class="drawer-body">' +
        '<div class="drawer-kicker-row">' +
          '<span class="drawer-kicker">' + esc(c.catLabel[L]) + ' · ' + esc(c.no) + '</span>' +
          '<span class="drawer-badge is-' + c.kind + '">' + esc(c.badge[L]) + '</span>' +
        '</div>' +
        '<h2 id="caseTitle">' + esc(c.title[L]) + '</h2>' +
        '<p class="drawer-meta">' + esc(c.meta[L]) + '</p>' +
        '<p class="drawer-lead">' + esc(c.lead[L]) + '</p>' +
        '<dl class="drawer-facts">' + facts + '</dl>' +
        '<section class="drawer-section"><h3>' + esc(t.overview) + '</h3><p>' + esc(c.overview[L]) + '</p></section>' +
        '<section class="drawer-section"><h3>' + esc(t.approach) + '</h3><p>' + esc(c.approach[L]) + '</p></section>' +
        '<section class="drawer-section"><h3>' + esc(t.outcome) + '</h3><p>' + esc(c.outcome[L]) + '</p></section>' +
        (c.note ? '<p class="drawer-notebox">' + esc(c.note[L]) + '</p>' : '') +
        '<p class="drawer-note">' + esc(t.caseNote) + '</p>' +
      '</div>';

    if (resetScroll) {
      caseScroll.scrollTop = 0;
      caseScroll.classList.remove('swap-in');
      void caseScroll.offsetWidth;
      caseScroll.classList.add('swap-in');
    }

    var prev = gc[(gi - 1 + gc.length) % gc.length];
    var next = gc[(gi + 1) % gc.length];
    casePrevTitle.textContent = prev.title[L];
    caseNextTitle.textContent = next.title[L];
  }

  function setGallery(i) {
    var c = CASES[caseIndex];
    if (!c) return;
    var imgs = c.images;
    var n = imgs.length;
    if (!n) return;
    state.gal = ((i % n) + n) % n;
    var L = state.lang;
    var im = imgs[state.gal];
    var img = document.getElementById('dgImg');
    if (img) { img.src = im.src; img.alt = im.alt[L]; }
    var cap = document.getElementById('dgCap');
    if (cap) cap.textContent = im.cap[L];
    var cnt = document.getElementById('dgCount');
    if (cnt) cnt.textContent = pad(state.gal + 1) + ' / ' + pad(n);
    var thumbs = caseScroll.querySelectorAll('.dg-thumb');
    Array.prototype.forEach.call(thumbs, function (b, bi) {
      var on = bi === state.gal;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function stepGallery(dir) {
    var c = CASES[caseIndex];
    if (!c || c.images.length < 2) return;
    setGallery(state.gal + dir);
  }

  if (caseScroll) {
    caseScroll.addEventListener('click', function (e) {
      var nav = e.target.closest ? e.target.closest('[data-gal]') : null;
      if (nav) { stepGallery(Number(nav.getAttribute('data-gal'))); return; }
      var th = e.target.closest ? e.target.closest('.dg-thumb') : null;
      if (th) { setGallery(Number(th.getAttribute('data-gi'))); }
    });
  }

  function openCase(id, trigger) {
    var idx = -1;
    for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) { idx = i; break; }
    if (idx < 0) return;
    if (caseIndex < 0) { caseTrigger = trigger || document.activeElement; lockScroll(); }
    caseIndex = idx;
    state.gal = 0;
    paintCase(idx, true);
    caseRoot.classList.add('is-open');
    caseRoot.setAttribute('aria-hidden', 'false');
    setTimeout(function () { caseDrawer.focus({ preventScroll: true }); }, 70);
  }

  function closeCase() {
    if (caseIndex < 0) return;
    caseIndex = -1;
    caseRoot.classList.remove('is-open');
    caseRoot.setAttribute('aria-hidden', 'true');
    unlockScroll();
    if (caseTrigger && document.contains(caseTrigger)) caseTrigger.focus({ preventScroll: true });
    caseTrigger = null;
  }

  function stepCase(dir) {
    if (caseIndex < 0) return;
    var cur = CASES[caseIndex];
    var list = groupCases(cur.group);
    var ci = list.indexOf(cur);
    var target = list[(ci + dir + list.length) % list.length];
    caseIndex = CASES.indexOf(target);
    state.gal = 0;
    paintCase(caseIndex, true);
    caseScroll.scrollTop = 0;
  }

  [gridEl, railGridEl].forEach(function (host) {
    if (!host) return;
    host.addEventListener('click', function (e) {
      var card = e.target.closest ? e.target.closest('.work-card') : null;
      if (card) openCase(card.getAttribute('data-case'), card);
    });
    host.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest ? e.target.closest('.work-card') : null;
      if (card) { e.preventDefault(); openCase(card.getAttribute('data-case'), card); }
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-case-close]'), function (el) {
    el.addEventListener('click', closeCase);
  });
  if (casePrev) casePrev.addEventListener('click', function () { stepCase(-1); });
  if (caseNext) caseNext.addEventListener('click', function () { stepCase(1); });

  /* ---------------------------------------------------------------- PUBLIC RECORD */

  var recordObserverStarted = false;

  function animateRecordBar() {
    if (!recordBar) return;
    var segs = Array.prototype.slice.call(recordBar.querySelectorAll('.seg'));
    segs.forEach(function (s) { s.style.width = '0%'; });
    void recordBar.offsetWidth;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        segs.forEach(function (s) { s.style.width = s.getAttribute('data-w'); });
      });
    });
  }

  function clearRecordFocus() {
    recordBar.classList.remove('has-focus');
    Array.prototype.forEach.call(recordBar.querySelectorAll('.seg'), function (s) { s.classList.remove('is-hot'); });
    Array.prototype.forEach.call(recordLegend.querySelectorAll('.leg'), function (l) { l.classList.remove('is-hot'); });
  }

  function focusRecordItem(i) {
    recordBar.classList.add('has-focus');
    Array.prototype.forEach.call(recordBar.querySelectorAll('.seg'), function (s) {
      s.classList.toggle('is-hot', s.getAttribute('data-i') === String(i));
    });
    Array.prototype.forEach.call(recordLegend.querySelectorAll('.leg'), function (l) {
      l.classList.toggle('is-hot', l.getAttribute('data-i') === String(i));
    });
  }

  function renderRecord(tab, instant) {
    if (!recordBar || !recordLegend) return;
    state.recordTab = tab;
    stickyHot = -1;
    var items = RECORD[tab] || RECORD.use;
    var L = state.lang;

    recordTabs.forEach(function (b) {
      var on = b.getAttribute('data-record') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    recordBar.innerHTML = '';
    recordLegend.innerHTML = '';
    recordLegend.classList.toggle('is-compact', items.length <= 3);
    recordBar.classList.remove('has-focus');

    var total = items.reduce(function (a, b) { return a + b.n; }, 0);
    var labels = [];

    items.forEach(function (it, i) {
      var w = 'calc(' + (it.n / total * 100).toFixed(2) + '% - 2px)';
      var seg = document.createElement('span');
      seg.className = 'seg';
      seg.setAttribute('data-i', i);
      seg.setAttribute('data-w', w);
      seg.style.background = it.c;
      seg.style.width = instant ? w : '0%';
      recordBar.appendChild(seg);

      var li = document.createElement('li');
      li.className = 'leg';
      li.setAttribute('data-i', i);
      li.style.setProperty('--d', (i * 35) + 'ms');
      li.innerHTML =
        '<span class="leg-swatch" style="background:' + it.c + '"></span>' +
        '<span class="leg-name">' + esc(it[L]) + '</span>' +
        '<span class="leg-count">' + it.n + '</span>' +
        '<span class="leg-pct">' + it.p.toFixed(1) + '%</span>';
      recordLegend.appendChild(li);

      labels.push(it[L] + ' ' + it.n);
    });

    recordBar.setAttribute('aria-label', RECORD_LABEL[tab][L] + ' — ' + labels.join(', '));

    recordLegend.classList.remove('is-refresh');
    void recordLegend.offsetWidth;
    recordLegend.classList.add('is-refresh');

    if (!instant) {
      var segs = Array.prototype.slice.call(recordBar.querySelectorAll('.seg'));
      segs.forEach(function (s) { s.style.width = '0%'; });
      void recordBar.offsetWidth;
      requestAnimationFrame(function () {
        segs.forEach(function (s) { s.style.width = s.getAttribute('data-w'); });
      });
    }
  }

  recordTabs.forEach(function (b) {
    b.addEventListener('click', function () {
      var tab = b.getAttribute('data-record');
      if (tab !== state.recordTab) renderRecord(tab, false);
    });
  });

  if (recordLegend) {
    recordLegend.addEventListener('mouseover', function (e) {
      var li = e.target.closest ? e.target.closest('.leg') : null;
      if (li) focusRecordItem(li.getAttribute('data-i'));
    });
    recordLegend.addEventListener('mouseleave', function () {
      if (stickyHot < 0) clearRecordFocus();
    });
    recordLegend.addEventListener('click', function (e) {
      var li = e.target.closest ? e.target.closest('.leg') : null;
      if (!li) return;
      var i = li.getAttribute('data-i');
      if (stickyHot === Number(i)) { stickyHot = -1; clearRecordFocus(); }
      else { stickyHot = Number(i); focusRecordItem(i); }
    });
  }

  /* ---------------------------------------------------------------- 0~9 PIPELINE EXPLORER */

  var pipeTimer = null;

  function paintPipe(i) {
    state.stage = i;
    var s = PIPE[i];
    if (!s) return;
    var L = state.lang;
    var t = UI[L];

    pipeTabs.forEach(function (tab, idx) {
      var on = idx === i;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    if (pipePanel) pipePanel.setAttribute('aria-labelledby', 'pipeTab' + i);
    if (pipeFigNum) pipeFigNum.textContent = s.num;
    if (pipeArt) {
      pipeArt.innerHTML = '<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><g fill="none" stroke="#6FA8DC" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + (PIPEARTS[s.icon] || '') + '</g></svg>';
    }

    pipeDetail.innerHTML =
      '<div class="pd-top">' +
        '<div>' +
          '<span class="mono-tag">' + esc(s.num) + ' — ' + esc(s.kick) + '</span>' +
          '<h3 class="pd-title">' + esc(s[L]) + '</h3>' +
          '<p class="pd-desc">' + esc(s.desc[L]) + '</p>' +
        '</div>' +
        '<div class="pd-metric">' +
          '<span class="mono-tag">' + esc(t.principle) + '</span>' +
          '<strong>' + esc(s.metric[L]) + '</strong>' +
        '</div>' +
      '</div>' +
      '<div class="pd-deliver">' +
        '<span class="mono-tag">' + esc(t.deliverables) + '</span>' +
        '<ul>' + s.deliver[L].map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
      '</div>';
  }

  function setStage(i, animate) {
    if (i < 0 || i >= PIPE.length) return;
    if (!animate || reduceMotion) { paintPipe(i); return; }
    if (i === state.stage) return;
    clearTimeout(pipeTimer);
    state.stage = i;
    if (pipeDetail) pipeDetail.classList.add('is-switching');
    if (pipePanel) pipePanel.classList.add('is-switching');
    pipeTimer = setTimeout(function () {
      paintPipe(i);
      if (pipeDetail) pipeDetail.classList.remove('is-switching');
      if (pipePanel) pipePanel.classList.remove('is-switching');
    }, 180);
  }

  pipeTabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { setStage(idx, true); });
    tab.addEventListener('keydown', function (e) {
      var next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % PIPE.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + PIPE.length) % PIPE.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = PIPE.length - 1;
      if (next >= 0) {
        e.preventDefault();
        setStage(next, true);
        pipeTabs[next].focus();
      }
    });
  });

  /* ---------------------------------------------------------------- HERO 0→9 NODE RAIL (v3.1) */

  var heroStage = 0;
  function paintHeroStage(i) {
    var s = PIPE[i];
    if (!s) return;
    heroStage = i;
    heroNodes.forEach(function (b, idx) {
      var on = idx === i;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (heroStageName) heroStageName.textContent = s.num + ' · ' + s[state.lang];
    if (heroStageKick) heroStageKick.textContent = s.kick;
  }
  heroNodes.forEach(function (b, idx) {
    b.addEventListener('mouseenter', function () { paintHeroStage(idx); });
    b.addEventListener('focus', function () { paintHeroStage(idx); });
    b.addEventListener('click', function () {
      paintHeroStage(idx);
      var tab = document.getElementById('pipeTab' + idx);
      if (tab) tab.click();
      var bim = document.getElementById('bim');
      if (bim) bim.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---------------------------------------------------------------- INQUIRY MODAL */

  function openInquiry(trigger) {
    if (!inquiryRoot) return;
    inqTrigger = trigger || document.activeElement;
    inquiryRoot.classList.add('is-open');
    inquiryRoot.setAttribute('aria-hidden', 'false');
    lockScroll();
    if (inqError) inqError.hidden = true;
    setTimeout(function () { inquiryDialog.focus({ preventScroll: true }); }, 70);
  }
  function closeInquiry() {
    if (!inquiryRoot || !inquiryRoot.classList.contains('is-open')) return;
    inquiryRoot.classList.remove('is-open');
    inquiryRoot.setAttribute('aria-hidden', 'true');
    unlockScroll();
    if (inqTrigger && document.contains(inqTrigger)) inqTrigger.focus({ preventScroll: true });
    inqTrigger = null;
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-inquiry]'), function (b) {
    b.addEventListener('click', function () { openInquiry(b); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-inquiry-close]'), function (b) {
    b.addEventListener('click', closeInquiry);
  });

  inqChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      inqChips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      inqType = chip.getAttribute('data-inq-type');
    });
  });

  if (inqMessage) {
    inqMessage.addEventListener('input', function () {
      inqMessage.classList.remove('is-invalid');
      if (inqError) inqError.hidden = true;
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = inqMessage.value.trim();
      if (!msg) {
        inqMessage.classList.add('is-invalid');
        inqError.textContent = UI[state.lang].inqErr;
        inqError.hidden = false;
        inqMessage.focus();
        return;
      }
      var name = inqName.value.trim();
      var contact = inqContact.value.trim();
      var subject = '[M2A 문의] ' + inqType + (name ? ' — ' + name : '');
      var body = msg + '\n\n—\n문의 유형: ' + inqType +
        (name ? '\n성함·소속: ' + name : '') +
        (contact ? '\n연락처: ' + contact : '') +
        '\n(m2aworkshop.com 홈페이지 문의 양식)';
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      closeInquiry();
      showToast(UI[state.lang].mailOpened);
    });
  }

  /* ---------------------------------------------------------------- MOBILE NAV */

  function openMnav() {
    if (!mnav) return;
    mnavTrigger = document.activeElement;
    mnav.classList.add('is-open');
    mnav.setAttribute('aria-hidden', 'false');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    lockScroll();
    setTimeout(function () {
      var first = mnav.querySelector('.mnav-links a');
      if (first) first.focus({ preventScroll: true });
    }, 90);
  }
  function closeMnav(restoreFocus) {
    if (!mnav || !mnav.classList.contains('is-open')) return;
    mnav.classList.remove('is-open');
    mnav.setAttribute('aria-hidden', 'true');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    unlockScroll();
    if (restoreFocus && mnavTrigger && document.contains(mnavTrigger)) mnavTrigger.focus({ preventScroll: true });
    mnavTrigger = null;
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (mnav.classList.contains('is-open')) closeMnav(true); else openMnav();
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-mnav-close]'), function (el) {
    el.addEventListener('click', function () { closeMnav(true); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-mnav-link]'), function (a) {
    a.addEventListener('click', function () { closeMnav(false); });
  });

  /* ---------------------------------------------------------------- QUICK JUMP (⌘K / /) */

  var QJ_SECTIONS = [
    { id: 'rail', num: '01', ko: '철도 · AI×BIM', en: 'Rail · AI×BIM' },
    { id: 'works', num: '02', ko: '일반건축 · 공공 실적', en: 'Architecture Works' },
    { id: 'media', num: '03', ko: '공개 기록', en: 'Public Record' },
    { id: 'contact', num: '04', ko: '연락처', en: 'Contact' }
  ];

  function quickData() {
    var L = state.lang;
    var out = [];
    QJ_SECTIONS.forEach(function (s) {
      out.push({ group: 'sections', kind: 'section', id: s.id, k: s.num, label: s[L], sub: L === 'en' ? 'SECTION' : '섹션', hay: (s.ko + ' ' + s.en + ' ' + s.id).toLowerCase() });
    });
    CASES.forEach(function (c) {
      out.push({ group: 'works', kind: 'case', id: c.id, k: c.no, label: c.title[L], sub: c.catLabel[L],
        hay: (c.title.ko + ' ' + c.title.en + ' ' + c.meta.ko + ' ' + c.meta.en + ' ' + c.catLabel.ko + ' ' + c.catLabel.en + ' ' + c.badge.ko + ' ' + c.badge.en).toLowerCase() });
    });
    out.push({ group: 'actions', kind: 'lang', k: 'A', label: L === 'en' ? '한국어로 보기' : 'View in English', sub: L === 'en' ? 'KR' : 'EN', hay: 'language lang english korean 한국어 english 전환' });
    out.push({ group: 'actions', kind: 'print', k: 'B', label: L === 'en' ? 'Print portfolio summary' : '포트폴리오 요약 인쇄', sub: 'PRINT', hay: 'print pdf 인쇄 포트폴리오' });
    out.push({ group: 'actions', kind: 'top', k: 'C', label: L === 'en' ? 'Back to top' : '맨 위로', sub: 'TOP', hay: 'top 위로 scroll' });
    return out;
  }

  function paintQuickActive() {
    if (!qjList) return;
    Array.prototype.forEach.call(qjList.querySelectorAll('.qj-item'), function (el) {
      var on = Number(el.getAttribute('data-i')) === qjActive;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (qjInput) {
      if (qjItems.length) qjInput.setAttribute('aria-activedescendant', 'qj-opt-' + qjActive);
      else qjInput.removeAttribute('aria-activedescendant');
    }
    var act = qjList.querySelector('.qj-item.is-active');
    if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
  }

  function renderQuick() {
    if (!qjList) return;
    var L = state.lang;
    var q = qjInput ? qjInput.value.trim().toLowerCase() : '';
    qjItems = quickData().filter(function (it) { return !q || it.hay.indexOf(q) !== -1; });
    if (qjActive >= qjItems.length) qjActive = Math.max(0, qjItems.length - 1);
    var out = '';
    var lastGroup = '';
    var groupLabels = L === 'en'
      ? { sections: 'SECTIONS', works: 'WORKS', actions: 'ACTIONS' }
      : { sections: '섹션 · SECTIONS', works: '실적 · WORKS', actions: '작업 · ACTIONS' };
    qjItems.forEach(function (it, i) {
      if (it.group !== lastGroup) {
        out += '<div class="qj-group" role="presentation">' + esc(groupLabels[it.group]) + '</div>';
        lastGroup = it.group;
      }
      out += '<button type="button" class="qj-item' + (i === qjActive ? ' is-active' : '') + '" role="option" id="qj-opt-' + i + '" aria-selected="' + (i === qjActive ? 'true' : 'false') + '" data-i="' + i + '">' +
        '<span class="qj-k">' + esc(it.k) + '</span><span class="qj-label">' + esc(it.label) + '</span><span class="qj-sub">' + esc(it.sub) + '</span></button>';
    });
    if (!qjItems.length) out = '<p class="qj-empty">' + esc(UI[L].qjEmpty) + '</p>';
    qjList.innerHTML = out;
    paintQuickActive();
  }

  function openQuick(trigger) {
    if (!quickRoot) return;
    qjTrigger = trigger || document.activeElement;
    qjOpen = true;
    qjActive = 0;
    if (qjInput) qjInput.value = '';
    renderQuick();
    quickRoot.classList.add('is-open');
    quickRoot.setAttribute('aria-hidden', 'false');
    lockScroll();
    setTimeout(function () { if (qjInput) qjInput.focus({ preventScroll: true }); }, 60);
  }

  function closeQuick(restore) {
    if (!quickRoot || !qjOpen) return;
    qjOpen = false;
    quickRoot.classList.remove('is-open');
    quickRoot.setAttribute('aria-hidden', 'true');
    unlockScroll();
    if (restore && qjTrigger && document.contains(qjTrigger)) qjTrigger.focus({ preventScroll: true });
    qjTrigger = null;
  }

  function runQuickItem(it) {
    if (!it) return;
    var trig = qjTrigger;
    if (it.kind === 'section') {
      closeQuick(false);
      var el = document.getElementById(it.id);
      if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    } else if (it.kind === 'case') {
      closeQuick(false);
      openCase(it.id, trig);
    } else if (it.kind === 'lang') {
      closeQuick(true);
      setLang(state.lang === 'en' ? 'ko' : 'en');
    } else if (it.kind === 'print') {
      closeQuick(false);
      setTimeout(function () { window.print(); }, 60);
    } else if (it.kind === 'top') {
      closeQuick(false);
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function moveQuick(delta) {
    if (!qjItems.length) return;
    qjActive = (qjActive + delta + qjItems.length) % qjItems.length;
    paintQuickActive();
  }

  if (qjInput) {
    qjInput.addEventListener('input', function () { qjActive = 0; renderQuick(); });
    qjInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveQuick(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveQuick(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); runQuickItem(qjItems[qjActive]); }
      else if (e.key === 'Escape') { e.preventDefault(); closeQuick(true); }
    });
  }
  if (qjList) {
    qjList.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.qj-item') : null;
      if (b) runQuickItem(qjItems[Number(b.getAttribute('data-i'))]);
    });
    qjList.addEventListener('mousemove', function (e) {
      var b = e.target.closest ? e.target.closest('.qj-item') : null;
      if (!b) return;
      var i = Number(b.getAttribute('data-i'));
      if (i !== qjActive) { qjActive = i; paintQuickActive(); }
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-qj-close]'), function (el) {
    el.addEventListener('click', function () { closeQuick(true); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-quick]'), function (el) {
    el.addEventListener('click', function () { openQuick(el); });
  });
  if (quickJumpBtn) quickJumpBtn.addEventListener('click', function () { openQuick(quickJumpBtn); });

  Array.prototype.forEach.call(document.querySelectorAll('[data-print]'), function (b) {
    b.addEventListener('click', function () { window.print(); });
  });

  /* print: make sure the count-up figures are printed at their final values */
  window.addEventListener('beforeprint', function () {
    Array.prototype.forEach.call(document.querySelectorAll('.stat [data-count]'), function (el) {
      el.textContent = el.getAttribute('data-count');
    });
  });

  /* ---------------------------------------------------------------- FOCUS TRAP & KEYBOARD */

  function isFormField(el) {
    if (!el) return false;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function trapTab(e, container) {
    var nodes = container.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])');
    var list = Array.prototype.filter.call(nodes, function (el) { return el.getClientRects().length > 0; });
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    var active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || active === container || !container.contains(active)) {
        e.preventDefault(); last.focus();
      }
    } else if (active === last) {
      e.preventDefault(); first.focus();
    }
  }

  document.addEventListener('keydown', function (e) {
    if (qjOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeQuick(true); }
      else if (e.key === 'Tab') { trapTab(e, quickDialog); }
      return;
    }
    var layerOpen = (caseRoot && caseRoot.classList.contains('is-open')) ||
      (inquiryRoot && inquiryRoot.classList.contains('is-open')) ||
      (mnav && mnav.classList.contains('is-open'));
    if (!layerOpen) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); openQuick(document.activeElement); return; }
      if (e.key === '/' && !isFormField(e.target) && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openQuick(document.activeElement); return; }
    }
    if (caseRoot.classList.contains('is-open')) {
      if (e.key === 'Escape') { e.preventDefault(); closeCase(); }
      else if (e.key === 'ArrowRight' && !isFormField(e.target)) {
        e.preventDefault();
        var cr = CASES[caseIndex];
        if (e.shiftKey || !cr || cr.images.length < 2) stepCase(1); else stepGallery(1);
      }
      else if (e.key === 'ArrowLeft' && !isFormField(e.target)) {
        e.preventDefault();
        var cl = CASES[caseIndex];
        if (e.shiftKey || !cl || cl.images.length < 2) stepCase(-1); else stepGallery(-1);
      }
      else if (e.key === 'Tab') { trapTab(e, caseDrawer); }
      return;
    }
    if (inquiryRoot && inquiryRoot.classList.contains('is-open')) {
      if (e.key === 'Escape') { e.preventDefault(); closeInquiry(); }
      else if (e.key === 'Tab') { trapTab(e, inquiryDialog); }
      return;
    }
    if (mnav && mnav.classList.contains('is-open')) {
      if (e.key === 'Escape') { e.preventDefault(); closeMnav(true); }
      else if (e.key === 'Tab') { trapTab(e, mnavPanel); }
    }
  });

  /* ---------------------------------------------------------------- REVEAL & COUNT-UP */

  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function startCountUp() {
    if (reduceMotion) return;
    var nums = Array.prototype.slice.call(document.querySelectorAll('.stat [data-count]'));
    nums.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (isNaN(target)) return;
      var t0 = null;
      var dur = 1400;
      function tick(now) {
        if (t0 === null) t0 = now;
        var p = Math.min((now - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = String(target);
      }
      el.textContent = '0';
      requestAnimationFrame(tick);
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          revealObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObs.observe(el); });

    var statsEl = document.querySelector('.stats');
    if (statsEl) {
      var statsObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { startCountUp(); statsObs.disconnect(); }
        });
      }, { threshold: 0.35 });
      statsObs.observe(statsEl);
    }

    if (recordEl) {
      var recObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !recordObserverStarted) {
            recordObserverStarted = true;
            animateRecordBar();
            recObs.disconnect();
          }
        });
      }, { threshold: 0.3 });
      recObs.observe(recordEl);
    }
  }

  /* ---------------------------------------------------------------- SCROLL (progress · header · nav · parallax) */

  var sectionIds = ['rail', 'works', 'media', 'contact'];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || doc.scrollTop || 0;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    if (progressEl) progressEl.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';

    if (headerEl) headerEl.classList.toggle('is-scrolled', y > 28);

    if (heroImg) {
      if (!reduceMotion && window.innerWidth > 760) {
        var h = heroEl ? heroEl.offsetHeight : window.innerHeight;
        var shift = Math.min(y, h) * 0.16;
        heroImg.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0) scale(1.06)';
      } else {
        heroImg.style.transform = '';
      }
    }

    var probe = y + window.innerHeight * 0.34 + 40;
    var cur = '';
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= probe) cur = sections[i].id;
    }
    if (max - y < 4) cur = 'contact';
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === cur);
    });

    ticking = false;
  }
  function requestScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', function () {
    requestScroll();
    if (window.innerWidth > 980 && mnav && mnav.classList.contains('is-open')) closeMnav(false);
  });

  /* ---------------------------------------------------------------- INIT */

  var initialLang = 'ko';
  try { if (localStorage.getItem('m2a-lang') === 'en') initialLang = 'en'; } catch (e) { /* ignore */ }

  renderRecord('use', true);
  paintPipe(0);
  paintHeroStage(0);
  renderIndexRows();

  if (initialLang === 'en') setLang('en');
  else applyFilter('all', false);

  requestScroll();
  window.addEventListener('load', requestScroll);
  setTimeout(requestScroll, 400);

})();
