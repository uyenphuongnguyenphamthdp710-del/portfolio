(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 1. Film Metadata & Bilingual Dictionary
  // ------------------------------------------------------------------------
  const FILMS = {
    gold: {
      roll: '01/04',
      brand: 'KODAK',
      label: 'GOLD 200',
      fullName: 'KODAK GOLD 200',
    },
    ultramax: {
      roll: '02/04',
      brand: 'KODAK',
      label: 'ULTRAMAX 400',
      fullName: 'KODAK ULTRAMAX 400',
    },
    colorplus: {
      roll: '03/04',
      brand: 'KODAK',
      label: 'ColorPlus 200',
      fullName: 'KODAK COLORPLUS 200',
    },
    fuji: {
      roll: '04/04',
      brand: 'FUJIFILM',
      label: 'FUJI C400',
      fullName: 'FUJI C400',
    },
  };

  const I18N = {
    vi: {
      hero_eyebrow: 'KINH DOANH SỐ & PHÂN TÍCH DỮ LIỆU',
      hero_subtitle:
        'Sinh viên Kinh doanh số tại Trường Đại học Ngoại thương (GPA 3.82/4.0), lưu giữ từng câu chuyện dữ liệu và chiến lược qua ống kính Olympus mju 35mm pastel.',
      hero_cta_primary: 'Hồ sơ chi tiết',
      hero_cta_secondary: 'Thông tin liên hệ',
      mju_hint: 'Nhấn nắp trượt hoặc nút chụp để trải nghiệm máy ảnh Olympus mju',
      meta_institution: 'TRƯỜNG ĐẠI HỌC',
      meta_ftu: 'Đại học Ngoại thương (2025–2029)',
      meta_focus: 'TRỌNG TÂM',
      meta_focus_val: 'eWOM NLP · Dự báo ML · Chiến lược',
      zoom_hint: '🔍 Phóng to',

      hl_kicker: 'VISUAL HIGHLIGHTS · 35MM ARCHIVE',
      hl_heading: 'Khoảnh khắc & Dấu ấn Nổi bật',
      gallery_quote:
        '“Mỗi khung hình là một lát cắt của dữ liệu, tư duy chiến lược và những dấu ấn tuổi trẻ được lưu giữ cẩn trọng.”',
      hl_sub:
        'Cuộn chuột để lướt ngang qua những khoảnh khắc hoạt động, thành tích và dự án thực tế từ phải sang trái.',
      gallery_cue: 'LĂN CHUỘT ĐỂ TRÔI NGANG →',
      hl_1_cap: 'Hành trình Kinh doanh số & Phân tích dữ liệu tại Đại học Ngoại thương.',
      hl_2_cap: 'Dấu ấn cuộc thi phân tích kinh doanh & giải quyết bài toán dữ liệu thực tế.',
      hl_3_cap: 'Hoạt động đối ngoại và dẫn dắt cộng đồng 50+ thành viên, tiếp cận 1.000+ sinh viên.',
      hl_4_cap: 'Nghiên cứu eWOM với mô hình PhoBERT và dự báo giá thuê căn hộ Mỹ bằng Python.',

      rack_kicker: '4 CUỘN PHIM · 4 CHƯƠNG HỒ SƠ',
      rack_title: 'Chọn 1 cuộn phim và kéo để mở mục',
      rack_sub:
        'Nhấn vào cuộn phim bên dưới để nạp vào máy, sau đó kéo dải phim ra (hoặc nhấn nút kéo) để mở nội dung tương ứng.',
      expand_all: 'Mở cả 4 cuộn phim',
      collapse_single: 'Quay lại chế độ kéo từng cuộn',

      film_gold_title: 'Học vấn & FTU',
      film_ultra_title: 'Nghiên cứu & Thành tích',
      film_cp_title: 'Lãnh đạo & Hoạt động',
      film_fuji_title: 'Kỹ năng & Công cụ',

      pull_hint_open: 'Dải phim đã kéo mở · Kéo sang trái để cuộn lại',
      pull_hint_closed: 'Kéo dải phim sang phải để mở mục này',
      btn_pull_open: 'Kéo dải phim ra',
      btn_pull_close: 'Cuộn phim lại',
      drag_handle: 'KÉO PHIM',

      edu_honor: 'Sinh viên tiêu biểu · Trường Kinh doanh và Sáng tạo Việt - Nhật (VJCBI)',
      edu_school: 'Trường Đại học Ngoại thương (FTU)',
      edu_degree: 'Cử nhân Chương trình Kinh doanh số định hướng nghề nghiệp quốc tế',
      edu_coursework_label: 'MÔN HỌC TIÊU BIỂU',
      cw_1: 'Cơ sở dữ liệu',
      cw_2: 'Phân tích kinh doanh (Business Analytics)',
      cw_3: 'Lập trình cho Phân tích Dữ liệu & Tính toán Khoa học',
      edu_years: 'Niên khóa 2025 – 2029',

      sec_res_hint: 'Nhấn vào khung phim để soi chi tiết',
      inspect_frame: 'Soi khung phim →',
      res1_role: 'Công bố Nghiên cứu | Đồng tác giả',
      res1_title: 'Phân tích cảm xúc eWOM thị trường sách TMĐT Việt Nam',
      res1_b1:
        'Đồng tác giả bài báo nghiên cứu đã công bố về phân tích cảm xúc truyền miệng điện tử (eWOM) trong thị trường sách TMĐT Việt Nam.',
      res1_b2: 'Ứng dụng PhoBERT và các kỹ thuật NLP để phân tích dữ liệu do người tiêu dùng tạo ra.',

      res2_role: 'Dự án Phân tích Dữ liệu | Đồng trưởng nhóm',
      res2_title: 'Dự đoán giá thuê căn hộ tại Hoa Kỳ',
      res2_b1:
        'Đồng dẫn dắt nhóm 4 thành viên thực hiện dự án cho môn Lập trình cho Phân tích Dữ liệu và Tính toán Khoa học.',
      res2_b2:
        'Ứng dụng Python và Machine Learning để tiền xử lý dữ liệu, xác định yếu tố cốt lõi và xây dựng mô hình dự đoán.',

      res3_role: 'Future Business Analyst Mùa 6 | Top 15',
      res3_title: 'Giải quyết tình huống Chứng khoán & Fintech',
      res3_b1: 'Đạt Top 15 sau khi vượt qua đánh giá năng lực về phân tích dữ liệu, tài chính và kinh tế.',
      res3_b2:
        'Hoàn thành case study ngành chứng khoán/fintech, phát triển góc nhìn phân tích và đề xuất giải pháp thực tiễn.',

      lead1_role: 'Thành viên Ban Đối ngoại',
      lead1_desc:
        'Điều phối quan hệ đối tác và truyền thông đối ngoại, củng cố kỹ năng quản lý các bên liên quan và làm việc nhóm.',
      lead2_role: 'Đồng sáng lập (Co-Founder)',
      lead2_desc:
        'Đồng sáng lập và phát triển câu lạc bộ học sinh, điều phối đội ngũ 50 thành viên và tổ chức các sáng kiến thu hút hơn 1,000 người tham gia.',
      lead2_m1: 'Đội ngũ 50 thành viên',
      lead2_m2: '1,000+ người tham gia',

      fuji_tag: 'KỸ NĂNG & CÔNG CỤ',
      skill_biz_title: 'Kinh doanh',
      sk_b1: 'Chiến lược (Strategy)',
      sk_b2: 'Nghiên cứu thị trường',
      sk_b3: 'Thấu hiểu người tiêu dùng',
      skill_tech_title: 'Kỹ thuật & Công cụ',
      skill_lang_title: 'Ngôn ngữ',
      sk_l1: 'Tiếng Anh',
      sk_l2: 'Tiếng Việt',

      contact_kicker: 'LIÊN HỆ · END OF ROLL',
      contact_title: 'Kết nối & đồng hành cùng dự án mới',
      contact_sub:
        'Sẵn sàng cho các cơ hội thực tập và hợp tác trong lĩnh vực Kinh doanh số, Phân tích dữ liệu, Nghiên cứu thị trường và Chiến lược.',
      phone_label: 'ĐIỆN THOẠI',
      copy_action: 'Nhấn để sao chép',
      open_action: 'Mở hồ sơ ↗',
      rewind_roll: 'Tua lại đầu trang',
      toast_copied: 'Đã sao chép vào khay nhớ tạm',
    },

    en: {
      hero_eyebrow: 'DIGITAL BUSINESS & DATA ANALYTICS',
      hero_subtitle:
        'Undergraduate in Digital Business at Foreign Trade University (GPA 3.82/4.0), capturing stories of data and strategy through an Olympus mju pastel 35mm lens.',
      hero_cta_primary: 'Detailed Profile',
      hero_cta_secondary: 'Contact Info',
      mju_hint: 'Click the sliding cover or shutter button to try the Olympus mju',
      meta_institution: 'INSTITUTION',
      meta_ftu: 'Foreign Trade University (2025–2029)',
      meta_focus: 'FOCUS',
      meta_focus_val: 'eWOM NLP · ML Prediction · Strategy',
      zoom_hint: '🔍 Zoom in',

      hl_kicker: 'VISUAL HIGHLIGHTS · 35MM ARCHIVE',
      hl_heading: 'Moments & Notable Milestones',
      gallery_quote:
        '“Every frame captures a slice of data, strategic thinking, and meaningful milestones carefully developed along the way.”',
      hl_sub:
        'Scroll to glide horizontally from right to left across activities, competition highlights, and real-world projects.',
      gallery_cue: 'SCROLL TO GLIDE HORIZONTALLY →',
      hl_1_cap: 'Digital Business & Data Analytics journey at Foreign Trade University.',
      hl_2_cap: 'Top 15 milestone in business analytics & real-world data case solving.',
      hl_3_cap: 'External relations & co-founding a 50+ member student community reaching 1,000+ peers.',
      hl_4_cap: 'eWOM sentiment research with PhoBERT and US apartment rent prediction in Python.',

      rack_kicker: '4 FILM ROLLS · 4 PORTFOLIO CHAPTERS',
      rack_title: 'Pick a film roll & pull to reveal each section',
      rack_sub:
        'Select any 35mm canister below to load it, then drag the film strip outward (or click the pull button) to unroll its section.',
      expand_all: 'Open all 4 rolls',
      collapse_single: 'Back to pull-film mode',

      film_gold_title: 'Education & FTU',
      film_ultra_title: 'Research & Achievements',
      film_cp_title: 'Leadership & Activities',
      film_fuji_title: 'Skills & Toolkit',

      pull_hint_open: 'Film unrolled · Drag left to rewind into cassette',
      pull_hint_closed: 'Drag film handle right to unroll this section',
      btn_pull_open: 'Pull film open',
      btn_pull_close: 'Rewind film',
      drag_handle: 'PULL FILM',

      edu_honor: 'Exemplary Student · Vietnam-Japan College of Business and Innovation (VJCBI)',
      edu_school: 'Foreign Trade University',
      edu_degree: 'Bachelor of Digital Business (International Career-Oriented Program)',
      edu_coursework_label: 'RELEVANT COURSEWORK',
      cw_1: 'Database',
      cw_2: 'Business Analytics',
      cw_3: 'Programming for Data Analysis and Scientific Computing',
      edu_years: 'Class of 2025 – 2029',

      sec_res_hint: 'Click any frame to inspect under the loupe',
      inspect_frame: 'Inspect Frame →',
      res1_role: 'Research Publication | Co-Author',
      res1_title: 'Vietnam’s E-Commerce Book Market eWOM',
      res1_b1: 'Co-authored a published research paper on eWOM sentiment analysis in Vietnam’s e-commerce book market.',
      res1_b2: 'Applied PhoBERT and NLP techniques to analyze consumer-generated data.',

      res2_role: 'Data Analysis Project | Co-Leader',
      res2_title: 'Apartment Rent Price Prediction (US)',
      res2_b1: 'Co-led a 4-member team for the Programming for Data Analysis and Scientific Computing course.',
      res2_b2: 'Applied Python-based data analysis and machine learning techniques to preprocess data, identify key factors, and build a predictive model.',

      res3_role: 'Future Business Analyst Season 6 | Top 15',
      res3_title: 'Securities & Fintech Case Solving',
      res3_b1: 'Advanced to the Top 15 after passing competency assessments covering data analysis, finance, and economics.',
      res3_b2: 'Completed a case-solving project in the securities/fintech sector, developing analytical insights and proposing solutions to real-world business challenges.',

      lead1_role: 'External Relations Member',
      lead1_desc: 'Coordinated external partnerships and communications, strengthening stakeholder management and teamwork skills.',
      lead2_role: 'Co-Founder',
      lead2_desc: 'Co-founded and developed a student-led club, coordinating a 50-member team and organizing initiatives that engaged 1,000+ participants.',
      lead2_m1: '50-member team',
      lead2_m2: '1,000+ participants engaged',

      fuji_tag: 'SKILLS & TOOLKIT',
      skill_biz_title: 'Business',
      sk_b1: 'Strategy',
      sk_b2: 'Market Research',
      sk_b3: 'Consumer Insight',
      skill_tech_title: 'Technical',
      skill_lang_title: 'Languages',
      sk_l1: 'English',
      sk_l2: 'Vietnamese',

      contact_kicker: 'CONTACT · END OF ROLL',
      contact_title: 'Let’s develop the next project together',
      contact_sub:
        'Open to internships and collaborations in Digital Business, Data Analytics, Market Research, and Strategy.',
      phone_label: 'PHONE',
      copy_action: 'Click to copy',
      open_action: 'Open profile ↗',
      rewind_roll: 'Back to top',
      toast_copied: 'Copied to clipboard',
    },
  };

  const LOUPE_DATA = {
    ewom: {
      code: 'ULTRAMAX 400 · FRAME 02A',
      date: '2025 OCT – 2026 MAY',
      vi: {
        role: 'Đồng tác giả · Bài báo nghiên cứu đã công bố',
        title: 'Phân tích cảm xúc eWOM trên thị trường sách TMĐT Việt Nam',
        summary:
          'Nghiên cứu hành vi truyền miệng điện tử (eWOM) trong hệ sinh thái bán lẻ sách trực tuyến tại Việt Nam bằng mô hình ngôn ngữ tiếng Việt.',
        points: [
          'Đồng tác giả bài báo nghiên cứu đã công bố về phân tích cảm xúc eWOM trong thị trường sách thương mại điện tử Việt Nam.',
          'Ứng dụng PhoBERT và các kỹ thuật Xử lý ngôn ngữ tự nhiên (NLP) để phân tích dữ liệu đánh giá từ người tiêu dùng.',
        ],
        tags: ['PhoBERT', 'NLP', 'Sentiment Analysis', 'eWOM', 'Thương mại điện tử'],
      },
      en: {
        role: 'Co-Author · Published Research Paper',
        title: 'eWOM Sentiment Analysis in Vietnam’s E-Commerce Book Market',
        summary:
          'Investigated electronic word-of-mouth (eWOM) patterns across Vietnam’s online book retail ecosystem using Vietnamese transformer-based language modeling.',
        points: [
          'Co-authored a published research paper on eWOM sentiment analysis in Vietnam’s e-commerce book market.',
          'Applied PhoBERT and NLP techniques to process and analyze consumer-generated review data.',
        ],
        tags: ['PhoBERT', 'NLP', 'Sentiment Analysis', 'eWOM', 'E-Commerce'],
      },
    },
    rent: {
      code: 'ULTRAMAX 400 · FRAME 02B',
      date: '2026 JUNE',
      vi: {
        role: 'Đồng trưởng nhóm · Nhóm 4 thành viên',
        title: 'Dự đoán giá thuê căn hộ tại Hoa Kỳ',
        summary:
          'Quy trình phân tích và học máy hoàn chỉnh thuộc học phần Lập trình cho Phân tích Dữ liệu & Tính toán Khoa học.',
        points: [
          'Đồng dẫn dắt nhóm 4 thành viên triển khai dự án Dự đoán giá thuê căn hộ.',
          'Ứng dụng phân tích dữ liệu bằng Python và học máy để tiền xử lý dữ liệu, xác định các yếu tố ảnh hưởng chính và xây dựng mô hình dự đoán.',
        ],
        tags: ['Python', 'Machine Learning', 'Tiền xử lý dữ liệu', 'Phân tích yếu tố'],
      },
      en: {
        role: 'Co-Leader · 4-Member Team',
        title: 'Apartment Rent Price Prediction (United States)',
        summary:
          'End-to-end machine learning workflow built for the Programming for Data Analysis and Scientific Computing course.',
        points: [
          'Co-led a 4-member team in designing and delivering the Apartment Rent Price Prediction project.',
          'Applied Python-based data analysis and machine learning techniques to preprocess data, identify key pricing factors, and build the predictive model.',
        ],
        tags: ['Python', 'Machine Learning', 'Data Preprocessing', 'Feature Insights'],
      },
    },
    fba: {
      code: 'ULTRAMAX 400 · FRAME 02C',
      date: 'SEASON 6 · TOP 15',
      vi: {
        role: 'Top 15 · Future Business Analyst Mùa 6',
        title: 'Dự án giải Case Study lĩnh vực Chứng khoán & Fintech',
        summary:
          'Xuất sắc tiến vào Top 15 sau các vòng kiểm tra năng lực chuyên sâu về dữ liệu, tài chính và kinh tế.',
        points: [
          'Đạt Top 15 sau khi vượt qua các bài đánh giá năng lực về phân tích dữ liệu, tài chính và kinh tế.',
          'Hoàn thành dự án giải tình huống kinh doanh trong ngành chứng khoán/fintech, đưa ra góc nhìn phân tích và giải pháp thực tiễn.',
        ],
        tags: ['Phân tích dữ liệu', 'Tài chính', 'Kinh tế', 'Chứng khoán / Fintech', 'Case Solving'],
      },
      en: {
        role: 'Top 15 Finalist · Future Business Analyst Season 6',
        title: 'Securities & Fintech Case-Solving Project',
        summary:
          'Selected among the Top 15 contestants after rigorous quantitative and business competency screenings.',
        points: [
          'Advanced to the Top 15 after passing competency assessments covering data analysis, finance, and economics.',
          'Completed a case-solving project in the securities/fintech sector, developing analytical insights and proposing solutions to real-world business challenges.',
        ],
        tags: ['Data Analysis', 'Finance', 'Economics', 'Securities / Fintech', 'Case Solving'],
      },
    },
  };

  let currentLang = localStorage.getItem('up_pastel_lang') || 'vi';
  let activeFilm = 'gold';
  let isUnrolled = true;
  let isAllExpanded = false;
  let switchTimer = null;
  let lenis = null;

  function scrollToTarget(target, offset = -78) {
    if (lenis) {
      lenis.scrollTo(target, {
        offset: typeof target === 'number' ? 0 : offset,
        duration: 1.2,
      });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  function refreshScrollTriggers() {
    if (typeof ScrollTrigger !== 'undefined') {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }

  function animateActivePanel(filmKey) {
    if (typeof gsap === 'undefined' || prefersReducedMotion) return;
    const panel = document.querySelector(`.film-panel[data-film-panel="${filmKey}"]`);
    if (!panel) return;
    const headerTargets = panel.querySelectorAll('.kinetic-line, .edu-badge, .edu-degree, .canister-tag, .edu-gpa-meter');
    const cardTargets = panel.querySelectorAll('.negative-card, .slide-row, .gear-card');
    if (headerTargets.length) {
      gsap.fromTo(
        headerTargets,
        { x: 20, y: 14, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.04,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        }
      );
    }
    if (cardTargets.length) {
      gsap.fromTo(
        cardTargets,
        { x: 36, y: 20, rotation: 1.5, scale: 0.96, opacity: 0 },
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: 'expo.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        }
      );
    }
  }

  // ------------------------------------------------------------------------
  // 2. DOM References
  // ------------------------------------------------------------------------
  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const rollCounter = document.getElementById('roll-counter');

  const canisterCards = document.querySelectorAll('.canister-card[data-film]');
  const navFilmBtns = document.querySelectorAll('.nav-film-btn[data-select-film]');
  const jumpFilmBtns = document.querySelectorAll('[data-jump-film]');

  const filmStageSection = document.getElementById('film-stage');
  const unrollStage = document.getElementById('unroll-stage');
  const stripViewport = document.getElementById('strip-viewport');
  const pullHandle = document.getElementById('film-pull-handle');
  const pullToggleBtn = document.getElementById('pull-toggle-btn');
  const pullToggleText = document.getElementById('pull-toggle-text');
  const pullStateLabel = document.getElementById('pull-state-label');

  const activeFilmNameEl = document.getElementById('active-film-name');
  const dockedStripe = document.getElementById('docked-stripe');
  const dockedLabel = document.getElementById('docked-label');
  const dockedSpool = document.getElementById('docked-spool');

  const panels = document.querySelectorAll('.film-panel[data-film-panel]');
  const expandAllBtn = document.getElementById('expand-all-btn');
  const allRollsContainer = document.getElementById('all-rolls-container');
  const stageToolbar = document.querySelector('.stage-toolbar');

  // ------------------------------------------------------------------------
  // 3. Language Switching
  // ------------------------------------------------------------------------
  function updatePullLabels() {
    const dict = I18N[currentLang];
    if (pullToggleText) {
      pullToggleText.textContent = isUnrolled ? dict.btn_pull_close : dict.btn_pull_open;
    }
    if (pullStateLabel) {
      pullStateLabel.textContent = isUnrolled ? dict.pull_hint_open : dict.pull_hint_closed;
    }
    if (expandAllBtn) {
      const span = expandAllBtn.querySelector('span');
      if (span) {
        span.textContent = isAllExpanded ? dict.collapse_single : dict.expand_all;
      }
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    localStorage.setItem('up_pastel_lang', lang);

    if (langLabel) {
      langLabel.textContent = lang === 'vi' ? 'EN' : 'VI';
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    updatePullLabels();
    if (isAllExpanded) renderAllRolls();
    refreshScrollTriggers();
  }

  langBtn?.addEventListener('click', () => {
    applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
  });

  // ------------------------------------------------------------------------
  // 4. Film Selection & Pull-to-Unroll Mechanics
  // ------------------------------------------------------------------------
  function setUnrolledState(open) {
    isUnrolled = open;
    if (!unrollStage) return;

    unrollStage.classList.toggle('is-unrolled', open);
    unrollStage.classList.toggle('is-collapsed', !open);
    if (stripViewport) {
      stripViewport.style.flex = '';
      stripViewport.style.maxWidth = '';
      stripViewport.style.opacity = '';
    }
    if (dockedSpool) {
      dockedSpool.style.setProperty('--spool-shift', open ? '4px' : '0px');
    }
    updatePullLabels();
  }

  function activateFilm(filmKey, { animateUnroll = true, scrollIntoStage = false } = {}) {
    if (!FILMS[filmKey]) return;

    if (isAllExpanded) {
      toggleAllRolls(false);
    }

    const prevFilm = activeFilm;
    activeFilm = filmKey;
    const info = FILMS[filmKey];

    // Update canister cards & nav buttons
    canisterCards.forEach((card) => {
      const match = card.getAttribute('data-film') === filmKey;
      card.classList.toggle('is-selected', match);
      card.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    navFilmBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-select-film') === filmKey);
    });

    if (rollCounter) rollCounter.textContent = info.roll;
    if (activeFilmNameEl) activeFilmNameEl.textContent = info.fullName;
    if (dockedStripe) dockedStripe.textContent = info.brand;
    if (dockedLabel) dockedLabel.textContent = info.label;
    if (filmStageSection) filmStageSection.setAttribute('data-active-film', filmKey);

    clearTimeout(switchTimer);

    const swapPanel = () => {
      panels.forEach((p) => {
        p.classList.toggle('is-active', p.getAttribute('data-film-panel') === filmKey);
      });
    };

    if (animateUnroll && !prefersReducedMotion && prevFilm !== filmKey) {
      // Briefly tuck film into cassette, swap stock, then smoothly pull out!
      setUnrolledState(false);
      switchTimer = setTimeout(() => {
        swapPanel();
        setUnrolledState(true);
        animateActivePanel(filmKey);
        refreshScrollTriggers();
      }, 240);
    } else {
      swapPanel();
      setUnrolledState(true);
      if (prevFilm !== filmKey) animateActivePanel(filmKey);
      refreshScrollTriggers();
    }

    if (scrollIntoStage) {
      const target = document.getElementById('film-stage') || document.getElementById('film-rack');
      if (target) scrollToTarget(target, -78);
    }
  }

  canisterCards.forEach((card) => {
    card.addEventListener('click', () => {
      const filmKey = card.getAttribute('data-film');
      if (filmKey === activeFilm && !isAllExpanded) {
        setUnrolledState(true);
        scrollToTarget('#film-stage', -78);
      } else {
        activateFilm(filmKey, { animateUnroll: true, scrollIntoStage: true });
      }
    });
  });

  navFilmBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filmKey = btn.getAttribute('data-select-film');
      activateFilm(filmKey, { animateUnroll: true, scrollIntoStage: true });
    });
  });

  jumpFilmBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filmKey = btn.getAttribute('data-jump-film');
      activateFilm(filmKey, { animateUnroll: true, scrollIntoStage: true });
    });
  });

  pullToggleBtn?.addEventListener('click', () => {
    setUnrolledState(!isUnrolled);
  });

  // ------------------------------------------------------------------------
  // 5. Physical Pointer Dragging on Film Handle ("Kéo cuộn phim")
  // ------------------------------------------------------------------------
  if (pullHandle && unrollStage && stripViewport) {
    let dragging = false;
    let startX = 0;
    let startWidth = 0;
    let maxStageWidth = 800;
    let moved = false;

    pullHandle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startWidth = stripViewport.getBoundingClientRect().width;
      const stageRect = unrollStage.getBoundingClientRect();
      maxStageWidth = Math.max(stageRect.width - 160, 260);

      unrollStage.classList.add('is-dragging');
      pullHandle.setPointerCapture(e.pointerId);
    });

    pullHandle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) moved = true;

      const nextWidth = Math.max(28, Math.min(maxStageWidth, startWidth + dx));
      const progress = (nextWidth - 28) / (maxStageWidth - 28);

      stripViewport.style.flex = `0 0 ${nextWidth}px`;
      stripViewport.style.maxWidth = `${nextWidth}px`;

      const container = stripViewport.querySelector('.film-panels-container');
      if (container) {
        container.style.opacity = `${Math.max(0, Math.min(1, progress * 1.4))}`;
        container.style.transform = `translateX(${((1 - progress) * -20).toFixed(1)}px)`;
      }
      if (dockedSpool) {
        dockedSpool.style.setProperty('--spool-shift', `${(progress * 6).toFixed(1)}px`);
      }
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      unrollStage.classList.remove('is-dragging');
      if (pullHandle.hasPointerCapture(e.pointerId)) {
        pullHandle.releasePointerCapture(e.pointerId);
      }

      const container = stripViewport.querySelector('.film-panels-container');
      if (container) {
        container.style.opacity = '';
        container.style.transform = '';
      }

      if (!moved) {
        setUnrolledState(!isUnrolled);
        return;
      }

      const finalWidth = stripViewport.getBoundingClientRect().width;
      const ratio = (finalWidth - 28) / Math.max(1, maxStageWidth - 28);
      setUnrolledState(ratio >= 0.32);
    };

    pullHandle.addEventListener('pointerup', endDrag);
    pullHandle.addEventListener('pointercancel', endDrag);
  }

  // ------------------------------------------------------------------------
  // 6. Expand All 4 Rolls View
  // ------------------------------------------------------------------------
  function renderAllRolls() {
    if (!allRollsContainer) return;
    allRollsContainer.innerHTML = '';

    ['gold', 'ultramax', 'colorplus', 'fuji'].forEach((filmKey) => {
      const sourcePanel = document.querySelector(`.film-panel[data-film-panel="${filmKey}"]`);
      if (!sourcePanel) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'film-strip-viewport';
      wrapper.style.borderRadius = '12px';
      wrapper.style.border = '1.5px solid var(--border)';
      wrapper.style.background =
        filmKey === 'gold'
          ? '#f6ead0'
          : filmKey === 'ultramax'
          ? '#e6eff9'
          : filmKey === 'colorplus'
          ? '#fae9df'
          : '#e2f2e7';

      const topSprocket = document.createElement('div');
      topSprocket.className = 'sprocket-row pastel-sprockets';

      const body = document.createElement('div');
      body.className = 'film-panels-container';
      const clone = sourcePanel.cloneNode(true);
      clone.classList.add('is-active');
      body.appendChild(clone);

      const bottomSprocket = document.createElement('div');
      bottomSprocket.className = 'sprocket-row pastel-sprockets';

      wrapper.append(topSprocket, body, bottomSprocket);
      allRollsContainer.appendChild(wrapper);
    });

    bindLoupeCards(allRollsContainer);
    bindCopyButtons(allRollsContainer);
  }

  function toggleAllRolls(forceState) {
    isAllExpanded = typeof forceState === 'boolean' ? forceState : !isAllExpanded;
    if (expandAllBtn) expandAllBtn.classList.toggle('is-active', isAllExpanded);

    if (isAllExpanded) {
      renderAllRolls();
      if (unrollStage) unrollStage.hidden = true;
      if (stageToolbar) stageToolbar.hidden = true;
      if (allRollsContainer) {
        allRollsContainer.hidden = false;
        if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
          gsap.fromTo(
            allRollsContainer.querySelectorAll('.film-strip-viewport'),
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
      }
    } else {
      if (unrollStage) unrollStage.hidden = false;
      if (stageToolbar) stageToolbar.hidden = false;
      if (allRollsContainer) allRollsContainer.hidden = true;
    }

    updatePullLabels();
    refreshScrollTriggers();
  }

  expandAllBtn?.addEventListener('click', () => toggleAllRolls());

  // ------------------------------------------------------------------------
  // 7. Interactive Olympus mju-II Clamshell, Lens, Shutter Flash & 3D Tilt
  // ------------------------------------------------------------------------
  const heroShell = document.querySelector('.viewfinder-shell');
  const mjuCamera = document.getElementById('mju-camera');
  const mjuBarrierHandle = document.getElementById('mju-barrier-handle');
  const mjuShutterTop = document.getElementById('mju-shutter-top');
  const mjuFlashBurst = document.getElementById('mju-flash-burst');
  const mjuFlashWindow = document.getElementById('mju-flash-window');
  const mjuOpticIris = document.getElementById('mju-optic-iris');
  const mjuLcdCount = document.getElementById('mju-lcd-count');
  const printFrameNum = document.getElementById('print-frame-num');
  const exposureShimmer = document.getElementById('exposure-shimmer');

  let mjuOpen = false;
  let mjuFrameCount = 1;
  const slideMount = document.getElementById('slide-mount');

  function setMjuOpen(open) {
    mjuOpen = open;
    if (mjuCamera) {
      mjuCamera.setAttribute('data-open', open ? 'true' : 'false');
    }
  }

  function triggerMjuSnap() {
    if (!mjuOpen) {
      setMjuOpen(true);
      setTimeout(runShutterSequence, 420);
      return;
    }
    runShutterSequence();
  }

  function runShutterSequence() {
    mjuFrameCount = mjuFrameCount >= 36 ? 1 : mjuFrameCount + 1;
    const padded = String(mjuFrameCount).padStart(2, '0');
    if (mjuLcdCount) mjuLcdCount.textContent = padded;
    if (printFrameNum) printFrameNum.textContent = `FRAME ${padded}`;

    // Reveal the portrait inside the print frame upon shutter snap!
    if (slideMount) {
      slideMount.setAttribute('data-captured', 'true');
    }

    mjuShutterTop?.classList.add('is-pressed');
    mjuOpticIris?.classList.add('is-snapping');
    mjuFlashWindow?.classList.add('is-charging');

    if (mjuFlashBurst) {
      mjuFlashBurst.classList.remove('is-firing');
      void mjuFlashBurst.offsetWidth;
      mjuFlashBurst.classList.add('is-firing');
    }

    if (exposureShimmer) {
      exposureShimmer.classList.remove('is-developing');
      void exposureShimmer.offsetWidth;
      exposureShimmer.classList.add('is-developing');
    }

    setTimeout(() => {
      mjuShutterTop?.classList.remove('is-pressed');
      mjuOpticIris?.classList.remove('is-snapping');
      mjuFlashWindow?.classList.remove('is-charging');
    }, 320);
  }

  mjuBarrierHandle?.addEventListener('click', () => setMjuOpen(!mjuOpen));
  mjuShutterTop?.addEventListener('click', triggerMjuSnap);

  // Automatic clamshell slide-open choreography on load
  if (mjuCamera) {
    if (prefersReducedMotion) {
      setMjuOpen(true);
    } else {
      setTimeout(() => setMjuOpen(true), 420);
    }
  }

  // Gentle 3D tilt parallax on the Olympus mju body
  if (heroShell && mjuCamera && !prefersReducedMotion) {
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let tiltRaf = null;

    const tiltTick = () => {
      curRx += (targetRx - curRx) * 0.08;
      curRy += (targetRy - curRy) * 0.08;
      mjuCamera.style.transform = `rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
      if (Math.abs(targetRx - curRx) > 0.04 || Math.abs(targetRy - curRy) > 0.04) {
        tiltRaf = requestAnimationFrame(tiltTick);
      } else {
        tiltRaf = null;
      }
    };

    heroShell.addEventListener('mousemove', (e) => {
      const rect = heroShell.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRy = nx * 11;
      targetRx = -ny * 8;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(tiltTick);
    });

    heroShell.addEventListener('mouseleave', () => {
      targetRx = 0;
      targetRy = 0;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(tiltTick);
    });
  }

  // ------------------------------------------------------------------------
  // 8. Light-Table Loupe Modal
  // ------------------------------------------------------------------------
  const loupeModal = document.getElementById('loupe-modal');
  const loupeClose = document.getElementById('loupe-close');
  const loupeCode = document.getElementById('loupe-code');
  const loupeDate = document.getElementById('loupe-date');
  const loupeRole = document.getElementById('loupe-role');
  const loupeTitle = document.getElementById('loupe-title');
  const loupeSummary = document.getElementById('loupe-summary');
  const loupePoints = document.getElementById('loupe-points');
  const loupeTags = document.getElementById('loupe-tags');

  function openLoupe(key) {
    const entry = LOUPE_DATA[key];
    if (!entry || !loupeModal) return;

    const copy = entry[currentLang] || entry.vi;
    loupeCode.textContent = entry.code;
    loupeDate.textContent = entry.date;
    loupeRole.textContent = copy.role;
    loupeTitle.textContent = copy.title;
    loupeSummary.textContent = copy.summary;

    loupePoints.innerHTML = '';
    copy.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      loupePoints.appendChild(li);
    });

    loupeTags.innerHTML = '';
    copy.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'loupe-tag';
      span.textContent = tag;
      loupeTags.appendChild(span);
    });

    loupeModal.classList.add('is-open');
    loupeModal.setAttribute('aria-hidden', 'false');
    lenis?.stop();
    loupeClose?.focus();
  }

  function closeLoupe() {
    if (!loupeModal) return;
    loupeModal.classList.remove('is-open');
    loupeModal.setAttribute('aria-hidden', 'true');
    lenis?.start();
  }

  function bindLoupeCards(scope = document) {
    scope.querySelectorAll('.negative-card[data-loupe]').forEach((card) => {
      const key = card.getAttribute('data-loupe');
      card.addEventListener('click', () => openLoupe(key));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLoupe(key);
        }
      });
    });
  }

  loupeClose?.addEventListener('click', closeLoupe);
  loupeModal?.addEventListener('click', (e) => {
    if (e.target === loupeModal) closeLoupe();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loupeModal?.classList.contains('is-open')) {
      closeLoupe();
    }
  });

  // ------------------------------------------------------------------------
  // 9. Fixed Portrait Slide (avatar.jpg) & Zoom Lightbox
  // ------------------------------------------------------------------------
  const PORTRAIT_SRC = 'avatar.jpg';
  const portraitImg = document.getElementById('portrait-img');
  const photoZoomModal = document.getElementById('photo-zoom-modal');
  const zoomClose = document.getElementById('zoom-close');
  const zoomImg = document.getElementById('zoom-img');
  const zoomFrameLabel = document.getElementById('zoom-frame-label');

  function openPhotoZoom() {
    if (!photoZoomModal) return;
    if (zoomImg) {
      zoomImg.src = portraitImg?.getAttribute('src') || PORTRAIT_SRC;
    }
    if (zoomFrameLabel && printFrameNum) {
      zoomFrameLabel.textContent = `OLYMPUS μ[mju:]-II · ${printFrameNum.textContent}`;
    }
    photoZoomModal.classList.add('is-open');
    photoZoomModal.setAttribute('aria-hidden', 'false');
    lenis?.stop();
    zoomClose?.focus();
  }

  function closePhotoZoom() {
    if (!photoZoomModal) return;
    photoZoomModal.classList.remove('is-open');
    photoZoomModal.setAttribute('aria-hidden', 'true');
    lenis?.start();
  }

  slideMount?.addEventListener('click', openPhotoZoom);

  slideMount?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openPhotoZoom();
    }
  });

  zoomClose?.addEventListener('click', closePhotoZoom);
  photoZoomModal?.addEventListener('click', (e) => {
    if (e.target === photoZoomModal) closePhotoZoom();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && photoZoomModal?.classList.contains('is-open')) {
      closePhotoZoom();
    }
  });

  // ------------------------------------------------------------------------
  // 10. Copy Toast & Rewind
  // ------------------------------------------------------------------------
  const toastEl = document.getElementById('film-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  function bindCopyButtons(scope = document) {
    scope.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`${I18N[currentLang].toast_copied}: ${value}`);
        } catch {
          showToast(value);
        }
      });
    });
  }

  document.getElementById('rewind-btn')?.addEventListener('click', () => {
    scrollToTarget(0, 0);
  });

  // ------------------------------------------------------------------------
  // 11. Motion System: Lenis Inertia Scroll, GSAP + ScrollTrigger,
  //     Kinetic Typography, Custom Cursor & Magnetic Micro-interactions
  // ------------------------------------------------------------------------
  function initMotionSystem() {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isMobileViewport = window.matchMedia('(max-width: 900px)').matches;
    const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

    // Top-plate subtle frosted elevation on scroll
    const topPlate = document.getElementById('top-plate');
    if (topPlate) {
      const syncTopPlate = () => {
        topPlate.classList.toggle('is-scrolled', window.scrollY > 18);
      };
      syncTopPlate();
      window.addEventListener('scroll', syncTopPlate, { passive: true });
    }

    // 11A. Lenis Smooth Inertia Scroll (Desktop non-reduced-motion)
    if (typeof Lenis !== 'undefined' && !prefersReducedMotion && !isMobileViewport && isFinePointer) {
      lenis = new Lenis({
        duration: 1.32,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.88,
      });

      if (hasGsap) {
        gsap.registerPlugin(ScrollTrigger);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        const rafLoop = (time) => {
          lenis.raf(time);
          requestAnimationFrame(rafLoop);
        };
        requestAnimationFrame(rafLoop);
      }
    }

    // Intercept anchor links (#film-rack, #contact, #hero) for unified smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        scrollToTarget(target, href === '#hero' ? -24 : -78);
      });
    });

    // 11B. GSAP Kinetic Typography, Scroll-Driven Transitions & Parallax
    if (hasGsap && !prefersReducedMotion) {
      document.documentElement.classList.add('has-gsap');
      gsap.registerPlugin(ScrollTrigger);

      // Hero Entrance Choreography (Kinetic Mask + Exposure Line + Camera Showcase)
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      heroTl
        .from('.hero-copy .eyebrow', { y: 18, opacity: 0, duration: 0.7, clearProps: 'transform,opacity' }, 0.05)
        .from(
          '.hero-title .kinetic-line',
          { yPercent: 118, opacity: 0, duration: 1.05, stagger: 0.12, clearProps: 'transform,opacity' },
          0.14
        )
        .from(
          '.title-exposure-line',
          { scaleX: 0, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.36
        )
        .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.85, clearProps: 'transform,opacity' }, 0.42)
        .from(
          '.hero-actions > *',
          { y: 18, opacity: 0, duration: 0.75, stagger: 0.1, clearProps: 'transform,opacity' },
          0.5
        )
        .from(
          '.hero-quick-meta .meta-item',
          { y: 22, opacity: 0, duration: 0.75, stagger: 0.1, clearProps: 'transform,opacity' },
          0.58
        )
        .from(
          ['#mju-camera-wrap', '#slide-mount'],
          { y: 32, opacity: 0, duration: 1.0, stagger: 0.14, clearProps: 'transform,opacity' },
          0.26
        );

      const mm = gsap.matchMedia();

      // Desktop: full parallax depth + kinetic scroll reveals
      mm.add('(min-width: 901px)', () => {
        // Subtle parallax on camera telemetry specs (35MM, ALL-WEATHER, '26 06)
        document.querySelectorAll('.vf-telemetry .mono-chip[data-parallax]').forEach((chip) => {
          const speed = Number(chip.getAttribute('data-parallax')) || 12;
          gsap.to(chip, {
            x: speed,
            y: -Math.abs(speed) * 0.4,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });
        });

        // Hero sunlit meadow backdrop depth parallax (separate from img breathing transform)
        gsap.to('.hero-photo-backdrop', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.35,
          },
        });
        gsap.to('.hero-photo-flare', {
          opacity: 0.45,
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.35,
          },
        });

        // Differential vertical parallax between intro column & Olympus mju showcase
        gsap.to('.hero-copy', {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
        gsap.to('.mju-showcase', {
          y: -44,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        // Soft botanical echo parallax at bottom Contact section
        gsap.fromTo(
          '.contact-bg-echo',
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: '#contact',
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1.4,
            },
          }
        );

        // Bokeh & ambient pastel aura parallax
        gsap.to('.bokeh-orb.b1, .bokeh-orb.b3', {
          y: -40,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.4 },
        });
        gsap.to('.bokeh-orb.b2, .bokeh-orb.b4', {
          y: 34,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.4 },
        });

        gsap.to('.aura-gold', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: 1.8 },
        });
        gsap.to('.aura-sky', {
          yPercent: -22,
          ease: 'none',
          scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: 1.8 },
        });
        gsap.to('.aura-mint', {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: 1.8 },
        });

        // Section kinetic heading mask reveals (outside pinned gallery, which reveals immediately)
        document.querySelectorAll('.kinetic-heading').forEach((heading) => {
          if (heading.closest('#highlights-showcase')) return;
          const lines = heading.querySelectorAll('.kinetic-line');
          if (!lines.length) return;
          gsap.from(lines, {
            yPercent: 118,
            opacity: 0,
            duration: 1.0,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // Staggered Film Roll Reveal (pulls out sequentially with subtle tilt like 35mm strips)
        gsap.from('.canister-card', {
          x: -44,
          y: 42,
          rotation: -3.2,
          opacity: 0,
          scale: 0.92,
          duration: 0.95,
          stagger: 0.1,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.canister-grid',
            start: 'top 86%',
            once: true,
          },
        });
        gsap.from('.canister-card .svg-film-tongue', {
          x: -14,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.canister-grid',
            start: 'top 86%',
            once: true,
          },
        });
        gsap.from('.canister-card .kinetic-line', {
          yPercent: 115,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.canister-grid',
            start: 'top 85%',
            once: true,
          },
        });

        // Horizontal scroll-scrub drift across the film canisters rack & differential canister parallax
        gsap.fromTo(
          '.canister-grid',
          { x: 14 },
          {
            x: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: '#film-rack',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
        document.querySelectorAll('.canister-card .canister-illustration').forEach((illus, idx) => {
          const offset = idx % 2 === 0 ? -9 : 9;
          gsap.fromTo(
            illus,
            { y: -offset },
            {
              y: offset,
              ease: 'none',
              scrollTrigger: {
                trigger: '#film-rack',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
              },
            }
          );
        });

        // Unroll stage smooth reveal + film sprocket horizontal scroll scrub
        gsap.from(['#film-stage .stage-toolbar', '#unroll-stage'], {
          y: 34,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#film-stage',
            start: 'top 86%',
            once: true,
          },
        });
        const initialStageItems = document.querySelectorAll(
          '.film-panel.is-active .edu-main > *, .film-panel.is-active .edu-gpa-meter, .film-panel.is-active .negative-card, .film-panel.is-active .slide-row, .film-panel.is-active .gear-card'
        );
        if (initialStageItems.length) {
          gsap.from(initialStageItems, {
            x: 30,
            y: 20,
            rotation: 1.1,
            scale: 0.96,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '#unroll-stage',
              start: 'top 84%',
              once: true,
            },
          });
        }
        gsap.to('#film-stage .pastel-sprockets', {
          backgroundPositionX: '-152px',
          ease: 'none',
          scrollTrigger: {
            trigger: '#film-stage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
        gsap.fromTo(
          '#film-stage .neg-visual, #film-stage .meter-ring',
          { y: 10 },
          {
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: '#film-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // Contact section envelope & channels reveal
        gsap.from('#contact .contact-envelope', {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 88%',
            once: true,
          },
        });
        gsap.from('#contact .channel-box', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#contact .contact-channels',
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Pinned Horizontal Visual Highlights Showcase (Desktop & Tablet >= 769px)
      mm.add('(min-width: 769px)', () => {
        const gallerySection = document.getElementById('highlights-showcase');
        const viewport = document.getElementById('horizontal-viewport');
        const track = document.getElementById('horizontal-track');
        const progressFill = document.getElementById('gallery-progress-fill');
        const contourBg = gallerySection?.querySelector('.topo-contour-bg');

        if (!gallerySection || !viewport || !track) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: gallerySection,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${Math.max(400, getScrollDistance())}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressFill) {
                progressFill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
            },
          },
        });

        if (contourBg) {
          gsap.to(contourBg, {
            xPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: gallerySection,
              start: 'top top',
              end: () => `+=${Math.max(400, getScrollDistance())}`,
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          });
        }

        // Subtle frame entrance synced with horizontal scroll (opacity-only to preserve CSS stagger)
        document.querySelectorAll('#highlights-deck .highlight-frame').forEach((frame) => {
          gsap.from(frame, {
            opacity: 0.35,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: frame,
              containerAnimation: horizontalTween,
              start: 'left 94%',
              once: true,
            },
          });
        });
      });

      // Mobile (<= 768px): vertical stacked photo highlights with simple fade-up reveal
      mm.add('(max-width: 768px)', () => {
        gsap.from('#highlights-deck .highlight-frame', {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#highlights-deck', start: 'top 90%', once: true },
        });
      });

      // Mobile / Tablet: lightweight clean fade-up reveals without heavy parallax
      mm.add('(max-width: 900px)', () => {
        document.querySelectorAll('.kinetic-heading .kinetic-line').forEach((line) => {
          if (line.closest('#highlights-showcase')) return;
          gsap.from(line, {
            yPercent: 105,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: line, start: 'top 92%', once: true },
          });
        });

        gsap.from('.canister-card', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.canister-grid', start: 'top 90%', once: true },
        });

        gsap.from('#unroll-stage', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#film-stage', start: 'top 90%', once: true },
        });

        gsap.from('#contact .contact-envelope', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#contact', start: 'top 92%', once: true },
        });
      });
    }

    // 11C. Custom Lagging Cursor & Magnetic Buttons (Desktop Fine Pointer)
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    const anyCoarsePointerQuery = window.matchMedia('(any-pointer: coarse)');
    const desktopViewportQuery = window.matchMedia('(min-width: 901px)');
    const hasTouchHardware =
      'ontouchstart' in window ||
      (typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 0);

    const canUseCustomCursor = () =>
      finePointerQuery.matches &&
      !coarsePointerQuery.matches &&
      !anyCoarsePointerQuery.matches &&
      desktopViewportQuery.matches &&
      !prefersReducedMotion &&
      !hasTouchHardware;

    if (canUseCustomCursor()) {
      const cursorWrap = document.getElementById('custom-cursor');
      const cursorDot = document.getElementById('cursor-dot');
      const cursorRing = document.getElementById('cursor-ring');
      const cursorLabel = document.getElementById('cursor-label');

      if (cursorWrap && cursorDot && cursorRing && typeof window.requestAnimationFrame === 'function') {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;
        let lastTime = performance.now();
        let cursorRaf = null;
        let cursorPermanentlyBlocked = false;

        const disableCustomCursor = (permanent = false) => {
          document.documentElement.classList.remove('has-custom-cursor');
          cursorWrap.classList.remove('is-visible', 'is-hovering', 'is-inspect', 'is-pressed');
          if (cursorRaf) {
            cancelAnimationFrame(cursorRaf);
            cursorRaf = null;
          }
          if (permanent) {
            cursorPermanentlyBlocked = true;
          }
        };

        const verifyCursorRendered = () => {
          try {
            if (!canUseCustomCursor() || cursorPermanentlyBlocked) return false;
            if (!cursorWrap.isConnected || !cursorDot.isConnected || !cursorRing.isConnected) return false;
            const wrapStyle = window.getComputedStyle(cursorWrap);
            const dotStyle = window.getComputedStyle(cursorDot);
            if (
              wrapStyle.display === 'none' ||
              wrapStyle.visibility === 'hidden' ||
              wrapStyle.position !== 'fixed' ||
              wrapStyle.pointerEvents !== 'none' ||
              dotStyle.display === 'none'
            ) {
              return false;
            }
            const dotRect = cursorDot.getBoundingClientRect();
            const ringRect = cursorRing.getBoundingClientRect();
            return dotRect.width > 0 && dotRect.height > 0 && ringRect.width > 0 && ringRect.height > 0;
          } catch {
            return false;
          }
        };

        const renderCursor = (now) => {
          try {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;
            // Frame-rate independent snappy follow so the ring feels fluid at normal cursor speed
            const follow = 1 - Math.exp(-24 * dt);

            ringX += (mouseX - ringX) * follow;
            ringY += (mouseY - ringY) * follow;

            cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;

            const settled =
              Math.abs(mouseX - ringX) < 0.2 &&
              Math.abs(mouseY - ringY) < 0.2;

            if (!settled) {
              cursorRaf = requestAnimationFrame(renderCursor);
            } else {
              ringX = mouseX;
              ringY = mouseY;
              cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
              cursorRaf = null;
            }
          } catch {
            disableCustomCursor(true);
          }
        };

        const wakeCursor = () => {
          if (!cursorRaf) {
            lastTime = performance.now();
            cursorRaf = requestAnimationFrame(renderCursor);
          }
        };

        const handleMouseMove = (e) => {
          if (cursorPermanentlyBlocked) return;
          if (e.pointerType && e.pointerType !== 'mouse') {
            disableCustomCursor(true);
            return;
          }
          if (!canUseCustomCursor()) {
            disableCustomCursor(false);
            return;
          }

          mouseX = e.clientX;
          mouseY = e.clientY;
          // Dot tracks 1:1 immediately with zero input lag
          cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

          if (!document.documentElement.classList.contains('has-custom-cursor')) {
            ringX = mouseX;
            ringY = mouseY;
            cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
            if (!verifyCursorRendered()) {
              disableCustomCursor(true);
              return;
            }
            document.documentElement.classList.add('has-custom-cursor');
            cursorWrap.classList.add('is-visible');
          } else if (!cursorWrap.classList.contains('is-visible')) {
            cursorWrap.classList.add('is-visible');
          }

          wakeCursor();
        };

        if (window.PointerEvent) {
          window.addEventListener('pointermove', handleMouseMove, { passive: true });
          window.addEventListener(
            'pointerdown',
            (e) => {
              if (e.pointerType && e.pointerType !== 'mouse') {
                disableCustomCursor(true);
              } else if (document.documentElement.classList.contains('has-custom-cursor')) {
                cursorWrap.classList.add('is-pressed');
              }
            },
            { passive: true }
          );
          window.addEventListener(
            'pointerup',
            () => cursorWrap.classList.remove('is-pressed'),
            { passive: true }
          );
        } else {
          window.addEventListener('mousemove', handleMouseMove, { passive: true });
          window.addEventListener('mousedown', () => {
            if (document.documentElement.classList.contains('has-custom-cursor')) {
              cursorWrap.classList.add('is-pressed');
            }
          });
          window.addEventListener('mouseup', () => cursorWrap.classList.remove('is-pressed'));
        }

        // Immediately restore native OS cursor if any touch input occurs
        window.addEventListener('touchstart', () => disableCustomCursor(true), { passive: true });

        // Restore native OS cursor when leaving window or switching tabs/apps
        document.addEventListener('mouseleave', () => disableCustomCursor(false));
        window.addEventListener('blur', () => disableCustomCursor(false));
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) disableCustomCursor(false);
        });

        // Re-evaluate if viewport or pointer capabilities change dynamically
        const syncCapabilities = () => {
          if (!canUseCustomCursor()) disableCustomCursor(false);
        };
        finePointerQuery.addEventListener?.('change', syncCapabilities);
        coarsePointerQuery.addEventListener?.('change', syncCapabilities);
        anyCoarsePointerQuery.addEventListener?.('change', syncCapabilities);
        desktopViewportQuery.addEventListener?.('change', syncCapabilities);

        const interactiveSelector =
          'a, button, [role="button"], label, .canister-card, .negative-card, .slide-row, .gear-card, .channel-box, .meta-item';

        document.addEventListener('mouseover', (e) => {
          if (!document.documentElement.classList.contains('has-custom-cursor')) return;
          const target = e.target.closest(interactiveSelector);
          if (!target) return;

          if (target.matches('.canister-card')) {
            cursorWrap.classList.add('is-inspect');
            cursorWrap.classList.remove('is-hovering');
            if (cursorLabel) cursorLabel.textContent = currentLang === 'vi' ? 'XEM CUỘN' : 'VIEW ROLL';
          } else if (target.matches('.negative-card')) {
            cursorWrap.classList.add('is-inspect');
            cursorWrap.classList.remove('is-hovering');
            if (cursorLabel) cursorLabel.textContent = currentLang === 'vi' ? 'SOI KHUNG' : 'INSPECT';
          } else if (target.matches('#slide-mount')) {
            cursorWrap.classList.add('is-inspect');
            cursorWrap.classList.remove('is-hovering');
            if (cursorLabel) {
              cursorLabel.textContent = 'ZOOM';
            }
          } else if (target.matches('#mju-shutter-top')) {
            cursorWrap.classList.add('is-inspect');
            cursorWrap.classList.remove('is-hovering');
            if (cursorLabel) cursorLabel.textContent = currentLang === 'vi' ? 'CHỤP' : 'SNAP';
          } else {
            cursorWrap.classList.add('is-hovering');
            cursorWrap.classList.remove('is-inspect');
          }
        });

        document.addEventListener('mouseout', (e) => {
          const from = e.target.closest(interactiveSelector);
          if (!from) return;
          const to = e.relatedTarget?.closest?.(interactiveSelector);
          if (from !== to) {
            cursorWrap.classList.remove('is-hovering', 'is-inspect');
          }
        });
      }

      // Magnetic Buttons ("Hồ sơ chi tiết", "Thông tin liên hệ", and action pills)
      document.querySelectorAll('[data-magnetic]').forEach((el) => {
        const strength = 0.28;
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const relX = (e.clientX - (rect.left + rect.width / 2)) * strength;
          const relY = (e.clientY - (rect.top + rect.height / 2)) * strength;
          if (hasGsap) {
            gsap.to(el, { x: relX, y: relY, duration: 0.32, ease: 'power3.out', overwrite: 'auto' });
          } else {
            el.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`;
          }
        });

        el.addEventListener('mouseleave', () => {
          if (hasGsap) {
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.6,
              ease: 'elastic.out(1, 0.45)',
              clearProps: 'transform',
            });
          } else {
            el.style.transform = '';
          }
        });
      });
    }
  }

  // Init
  bindLoupeCards();
  bindCopyButtons();
  applyLanguage(currentLang);
  activateFilm('gold', { animateUnroll: false });
  initMotionSystem();
})();
