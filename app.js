
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>HANAMI 花見 | Menu & Reservations</title>

  <meta name="description" content="اكتشفي قائمة HANAMI من الحلويات اليابانية والماتشا والمشروبات وصناديق البينتو المخصصة.">
  <meta name="theme-color" content="#e9a1aa">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;600&family=Tajawal:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

  <style>
    /* =====================================================
       HANAMI MENU — UNIFIED STYLESHEET
       HTML + CSS + JAVASCRIPT IN ONE FILE
    ===================================================== */

    :root {
      --pink-primary: #e9a1aa;
      --pink-soft: #f8e8e8;
      --pink-dark: #bd737e;
      --pink-deep: #a96570;
      --cream: #fbf8f5;
      --cream-dark: #f3ece6;
      --white: #ffffff;
      --text: #393333;
      --muted: #897d7b;
      --border: #eadfda;
      --green: #879b7a;
      --shadow: 0 15px 45px rgba(80, 50, 50, .08);
      --radius: 22px;
      --font-ar: "Tajawal", sans-serif;
      --font-en: "Cormorant Garamond", serif;
      --font-jp: "Noto Sans JP", sans-serif;
    }

    body[data-theme="matcha"] {
      --pink-primary: #9aaa83;
      --pink-soft: #e9eee3;
      --pink-dark: #71835d;
      --pink-deep: #526447;
      --cream: #f7f8f1;
      --cream-dark: #edf0e5;
    }

    body[data-theme="midnight"] {
      --pink-primary: #c38caa;
      --pink-soft: #332b3c;
      --pink-dark: #d5a5bf;
      --pink-deep: #e4bfd3;
      --cream: #211d29;
      --cream-dark: #2c2635;
      --white: #302a38;
      --text: #f4eaf0;
      --muted: #c2b2c0;
      --border: #514456;
      --shadow: 0 15px 45px rgba(0,0,0,.2);
    }

    body[data-theme="minimal"] {
      --pink-primary: #c9b6ae;
      --pink-soft: #eee9e5;
      --pink-dark: #9d8278;
      --pink-deep: #80675e;
      --cream: #faf9f7;
      --cream-dark: #f0eeeb;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: 100px;
    }

    body {
      background: var(--cream);
      color: var(--text);
      font-family: var(--font-ar);
      line-height: 1.8;
      transition: background .3s, color .3s;
    }

    body[dir="ltr"] {
      font-family: Arial, sans-serif;
    }

    button, input, textarea, select {
      font: inherit;
    }

    button {
      cursor: pointer;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    img {
      max-width: 100%;
      display: block;
    }

    section {
      padding: 85px 7%;
    }

    .container {
      max-width: 1250px;
      margin: auto;
    }

    .japanese {
      font-family: var(--font-jp);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 25px;
      border: 1px solid var(--pink-primary);
      border-radius: 50px;
      background: var(--pink-primary);
      color: #fff;
      font-weight: 700;
      transition: .3s;
    }

    .btn:hover {
      background: var(--pink-dark);
      transform: translateY(-2px);
    }

    .btn-outline {
      background: transparent;
      color: var(--pink-dark);
    }

    .btn-outline:hover {
      color: white;
    }

    .announcement {
      background: var(--pink-dark);
      color: white;
      text-align: center;
      padding: 8px 15px;
      font-size: 13px;
    }

    /* HEADER */

    .header {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: var(--cream);
      border-bottom: 1px solid var(--border);
      box-shadow: 0 3px 20px rgba(0,0,0,.025);
    }

    .nav-container {
      max-width: 1400px;
      margin: auto;
      padding: 12px 5%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .logo {
      font-family: var(--font-en);
      font-size: 33px;
      font-weight: 700;
      color: var(--pink-dark);
      line-height: 1;
      white-space: nowrap;
    }

    .logo small {
      display: block;
      font-family: var(--font-jp);
      font-size: 10px;
      letter-spacing: 4px;
      text-align: center;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 23px;
      list-style: none;
    }

    .nav-links a {
      font-size: 14px;
      transition: .3s;
    }

    .nav-links a:hover,
    .nav-links a.active {
      color: var(--pink-dark);
    }

    .nav-actions {
      display: flex;
      gap: 8px;
    }

    .icon-btn {
      width: 38px;
      height: 38px;
      border: 1px solid var(--border);
      border-radius: 50%;
      background: transparent;
      color: var(--text);
    }

    .menu-toggle {
      display: none;
    }

    /* PAGE HERO */

    .page-hero {
      min-height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      overflow: hidden;
      background:
        linear-gradient(rgba(40,25,30,.35), rgba(40,25,30,.45)),
        url("https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1800&q=85")
        center/cover;
      color: white;
      padding: 70px 7%;
    }

    .page-hero-content {
      max-width: 750px;
      position: relative;
      z-index: 1;
    }

    .page-hero .eyebrow {
      font-family: var(--font-en);
      font-size: 24px;
      letter-spacing: 4px;
    }

    .page-hero h1 {
      font-size: clamp(40px, 6vw, 65px);
      margin: 12px 0;
    }

    .page-hero p {
      font-size: 17px;
      opacity: .95;
    }

    /* SECTION HEADINGS */

    .section-heading {
      text-align: center;
      margin-bottom: 45px;
    }

    .section-heading .eyebrow {
      color: var(--pink-dark);
      font-family: var(--font-en);
      font-size: 21px;
      letter-spacing: 3px;
    }

    .section-heading h2 {
      font-size: clamp(28px, 4vw, 42px);
      margin: 8px 0;
    }

    .section-heading p {
      color: var(--muted);
      max-width: 620px;
      margin: auto;
    }

    /* CATEGORY NAVIGATION */

    .category-nav {
      position: sticky;
      top: 65px;
      z-index: 50;
      background: var(--cream);
      border-bottom: 1px solid var(--border);
      padding: 15px 5%;
    }

    .category-nav-inner {
      max-width: 1000px;
      margin: auto;
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .category-link {
      padding: 9px 20px;
      border: 1px solid var(--border);
      border-radius: 30px;
      color: var(--muted);
      font-size: 13px;
      transition: .3s;
    }

    .category-link:hover,
    .category-link.active {
      background: var(--pink-primary);
      border-color: var(--pink-primary);
      color: white;
    }

    /* MENU */

    .menu-section {
      padding-top: 70px;
    }

    .menu-category {
      margin-bottom: 80px;
      scroll-margin-top: 150px;
    }

    .category-title {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 28px;
    }

    .category-title h2 {
      font-size: 29px;
    }

    .category-title span {
      font-family: var(--font-en);
      color: var(--pink-dark);
      font-size: 19px;
      letter-spacing: 2px;
    }

    .category-title::after {
      content: "";
      flex: 1;
      height: 1px;
      background: var(--border);
    }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 23px;
    }

    .menu-card {
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      transition: .3s;
    }

    .menu-card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow);
    }

    .menu-card img {
      width: 100%;
      height: 225px;
      object-fit: cover;
    }

    .menu-card-content {
      padding: 20px;
    }

    .menu-card-top {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      align-items: flex-start;
    }

    .menu-card h3 {
      font-size: 20px;
    }

    .menu-card .jp-name {
      display: block;
      color: var(--pink-dark);
      font-family: var(--font-jp);
      font-size: 11px;
      margin-top: 3px;
    }

    .menu-card p {
      color: var(--muted);
      font-size: 13px;
      margin: 10px 0 15px;
      min-height: 48px;
    }

    .menu-price {
      color: var(--pink-dark);
      font-weight: 800;
      font-size: 20px;
      white-space: nowrap;
    }

    .menu-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .add-item {
      border: none;
      border-radius: 30px;
      padding: 8px 17px;
      background: var(--pink-soft);
      color: var(--pink-dark);
      font-size: 12px;
      font-weight: 700;
      transition: .3s;
    }

    .add-item:hover {
      background: var(--pink-primary);
      color: white;
    }

    .tag {
      display: inline-block;
      font-size: 10px;
      padding: 3px 9px;
      border-radius: 20px;
      background: var(--pink-soft);
      color: var(--pink-dark);
      margin-bottom: 8px;
    }

    /* SIGNATURE */

    .signature-section {
      background: var(--cream-dark);
    }

    .signature-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
    }

    .signature-card {
      background: var(--white);
      border-radius: var(--radius);
      overflow: hidden;
      border: 1px solid var(--border);
    }

    .signature-card img {
      width: 100%;
      height: 260px;
      object-fit: cover;
    }

    .signature-content {
      padding: 23px;
    }

    .signature-content h3 {
      font-size: 22px;
    }

    .signature-content p {
      color: var(--muted);
      font-size: 14px;
      margin: 9px 0 15px;
    }

    /* BENTO */

    .bento-section {
      background: linear-gradient(140deg, var(--pink-soft), var(--cream));
    }

    .bento-layout {
      display: grid;
      grid-template-columns: 1fr .85fr;
      gap: 35px;
      align-items: start;
    }

    .bento-form,
    .bento-preview {
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 30px;
      box-shadow: var(--shadow);
    }

    .form-group {
      margin-bottom: 25px;
    }

    .form-group h3 {
      margin-bottom: 13px;
      font-size: 18px;
    }

    .form-group > p {
      color: var(--muted);
      font-size: 12px;
      margin-bottom: 10px;
    }

    .choice-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }

    .choice {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 12px;
      border: 1px solid var(--border);
      border-radius: 12px;
      cursor: pointer;
      font-size: 13px;
      transition: .2s;
    }

    .choice:has(input:checked) {
      border-color: var(--pink-primary);
      background: var(--pink-soft);
      color: var(--pink-deep);
    }

    .choice input {
      accent-color: var(--pink-dark);
    }

    .bento-preview {
      position: sticky;
      top: 120px;
      text-align: center;
    }

    .bento-visual {
      width: 100%;
      max-width: 340px;
      min-height: 250px;
      margin: 20px auto;
      padding: 20px;
      border-radius: 25px;
      background: #f4e5dd;
      border: 8px solid #e1c9b9;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      box-shadow: inset 0 0 0 2px rgba(120,80,70,.1);
    }

    .bento-compartment {
      min-height: 85px;
      border-radius: 15px;
      background: #fffaf5;
      display: grid;
      place-items: center;
      padding: 8px;
      font-size: 12px;
      color: #78605c;
      text-align: center;
    }

    .bento-total {
      font-size: 29px;
      color: var(--pink-dark);
      font-weight: 800;
      margin: 12px 0;
    }

    .bento-summary {
      background: var(--cream);
      border-radius: 12px;
      padding: 14px;
      text-align: right;
      color: var(--muted);
      font-size: 13px;
    }

    /* CART */

    .cart-section {
      background: var(--cream-dark);
    }

    .cart-box {
      max-width: 850px;
      margin: auto;
      background: var(--white);
      padding: 28px;
      border-radius: var(--radius);
      border: 1px solid var(--border);
    }

    .cart-items {
      display: grid;
      gap: 12px;
    }

    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 12px;
    }

    .cart-item button {
      border: none;
      background: transparent;
      color: #bd737e;
      font-size: 18px;
    }

    .cart-total-row {
      display: flex;
      justify-content: space-between;
      margin: 22px 0;
      font-size: 20px;
      font-weight: 800;
    }

    .empty-cart {
      text-align: center;
      padding: 25px;
      color: var(--muted);
    }

    /* RESERVATION */

    .reservation-section {
      background: var(--cream);
    }

    .reservation-layout {
      display: grid;
      grid-template-columns: .8fr 1.2fr;
      gap: 35px;
      align-items: center;
    }

    .reservation-image {
      width: 100%;
      height: 550px;
      object-fit: cover;
      border-radius: 200px 200px 15px 15px;
    }

    .reservation-form {
      background: var(--white);
      padding: 30px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .field-label {
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      font-weight: 700;
    }

    .field {
      width: 100%;
      background: var(--cream);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 12px 14px;
      border-radius: 11px;
      margin-bottom: 15px;
      outline: none;
    }

    .field:focus {
      border-color: var(--pink-primary);
    }

    textarea.field {
      resize: vertical;
      min-height: 110px;
    }

    .form-note {
      color: var(--muted);
      font-size: 12px;
      margin-top: 12px;
    }

    /* CONTACT */

    .contact-section {
      background: var(--pink-soft);
    }

    .contact-box {
      max-width: 850px;
      margin: auto;
      background: var(--white);
      padding: 35px;
      border-radius: var(--radius);
      box-shadow: var(--shadow);
    }

    .contact-methods {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 20px;
    }

    .contact-method {
      background: var(--cream);
      padding: 12px 18px;
      border-radius: 12px;
      font-size: 13px;
    }

    /* NEWSLETTER */

    .newsletter {
      background: var(--cream-dark);
      text-align: center;
    }

    .newsletter-form {
      display: flex;
      gap: 10px;
      max-width: 500px;
      margin: 25px auto 0;
    }

    /* FOOTER */

    .footer {
      background: #302a2b;
      color: #f8eeed;
      padding: 55px 7% 22px;
    }

    .footer-grid {
      max-width: 1200px;
      margin: auto;
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 35px;
    }

    .footer h3 {
      color: #efb7bd;
      margin-bottom: 13px;
    }

    .footer p,
    .footer a {
      color: #d1c4c3;
      font-size: 14px;
    }

    .footer-links {
      list-style: none;
    }

    .footer-links li {
      margin-bottom: 8px;
    }

    .footer-bottom {
      border-top: 1px solid #514647;
      text-align: center;
      padding-top: 20px;
      margin-top: 35px;
      color: #c5b4b3;
      font-size: 12px;
    }

    /* TOAST */

    .toast {
      position: fixed;
      bottom: 25px;
      right: 25px;
      z-index: 2000;
      background: #45383b;
      color: white;
      padding: 13px 22px;
      border-radius: 12px;
      box-shadow: var(--shadow);
      opacity: 0;
      transform: translateY(20px);
      transition: .3s;
      pointer-events: none;
    }

    .toast.show {
      opacity: 1;
      transform: translateY(0);
    }

    .back-top {
      position: fixed;
      bottom: 25px;
      left: 25px;
      z-index: 900;
      width: 45px;
      height: 45px;
      border: none;
      border-radius: 50%;
      background: var(--pink-dark);
      color: white;
      font-size: 20px;
      display: none;
    }

    .back-top.visible {
      display: block;
    }

    .reveal {
      opacity: 0;
      transform: translateY(25px);
      transition: .7s;
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* RESPONSIVE */

    @media(max-width: 1000px) {
      .nav-links {
        gap: 12px;
      }

      .nav-links a {
        font-size: 12px;
      }

      .menu-grid,
      .signature-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media(max-width: 850px) {
      .menu-toggle {
        display: block;
      }

      .nav-links {
        position: absolute;
        top: 100%;
        right: 0;
        left: 0;
        background: var(--cream);
        display: none;
        flex-direction: column;
        align-items: stretch;
        padding: 20px 7%;
        border-bottom: 1px solid var(--border);
        box-shadow: var(--shadow);
      }

      .nav-links.open {
        display: flex;
      }

      .nav-links li {
        padding: 8px 0;
      }

      .bento-layout,
      .reservation-layout {
        grid-template-columns: 1fr;
      }

      .bento-preview {
        position: static;
      }

      .reservation-image {
        height: 350px;
        border-radius: 20px;
      }

      .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media(max-width: 600px) {
      section {
        padding: 65px 5%;
      }

      .menu-grid,
      .signature-grid {
        grid-template-columns: 1fr;
      }

      .menu-card img {
        height: 240px;
      }

      .category-title h2 {
        font-size: 22px;
      }

      .category-nav {
        top: 60px;
      }

      .category-link {
        padding: 7px 13px;
        font-size: 11px;
      }

      .form-row {
        grid-template-columns: 1fr;
        gap: 0;
      }

      .choice-grid {
        grid-template-columns: 1fr;
      }

      .newsletter-form {
        flex-direction: column;
      }

      .footer-grid {
        grid-template-columns: 1fr;
      }

      .cart-box,
      .reservation-form,
      .contact-box {
        padding: 20px;
      }
    }
  </style>
</head>

<body data-theme="sakura">

  <!-- ANNOUNCEMENT -->
  <div class="announcement">
    🎀 عرض اليوم المميز: ساكورا تشيز كيك + آيس ماتشا لاتيه بـ 38 ريال فقط! ✨
  </div>

  <!-- HEADER -->
  <header class="header">
    <nav class="nav-container">

      <a href="index.html" class="logo">
        HANAMI
        <small>花見</small>
      </a>

      <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="القائمة">
        ☰
      </button>

      <ul class="nav-links" id="nav-links">
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="index.html#about">قصتنا</a></li>
        <li><a href="index.html#featured">المميز</a></li>
        <li><a href="menu.html" class="active">قائمة الحلويات</a></li>
        <li><a href="#bento">صندوق البينتو</a></li>
        <li><a href="index.html#tea">حفل الشاي</a></li>
        <li><a href="index.html#wishes">شجرة الأمنيات</a></li>
        <li><a href="index.html#gallery">المعرض</a></li>
        <li><a href="index.html#faq">الأسئلة الشائعة</a></li>
        <li><a href="#reservation">الحجز والتواصل</a></li>
        <li><a href="experiences.html">التجارب التفاعلية</a></li>
      </ul>

      <div class="nav-actions">
        <button class="icon-btn" id="language-toggle" title="Change language">EN</button>
        <button class="icon-btn" id="theme-toggle" title="Change theme">☾</button>
      </div>

    </nav>
  </header>

  <main>

    <!-- PAGE HERO -->
    <section class="page-hero">
      <div class="page-hero-content">
        <span class="eyebrow">THE HANAMI MENU</span>
        <h1>قائمة من عالم آخر</h1>
        <p>
          من حلاوة الموتشي إلى دفء الماتشا،
          اختاري نكهتك المفضلة ودعي التفاصيل تتحدث.
        </p>
        <div style="margin-top:25px">
          <a href="#japanese-sweets" class="btn">استكشفي القائمة ↓</a>
        </div>
      </div>
    </section>

    <!-- CATEGORY NAVIGATION -->
    <div class="category-nav">
      <div class="category-nav-inner">
        <a href="#japanese-sweets" class="category-link active">الحلويات اليابانية</a>
        <a href="#matcha-tea" class="category-link">الماتشا والشاي</a>
        <a href="#signature-desserts" class="category-link">الحلويات الخاصة</a>
        <a href="#bento" class="category-link">صندوق البينتو</a>
        <a href="#cart" class="category-link">طلباتي</a>
      </div>
    </div>

    <!-- MENU -->
    <section class="menu-section">
      <div class="container">

        <!-- JAPANESE SWEETS -->
        <div class="menu-category" id="japanese-sweets">

          <div class="section-heading">
            <span class="eyebrow">JAPANESE SWEETS</span>
            <h2>الحلويات اليابانية</h2>
            <p>نكهات يابانية تقليدية بلمسات HANAMI الخاصة.</p>
          </div>

          <div class="menu-grid">

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=85" alt="Strawberry Mochi">
              <div class="menu-card-content">
                <span class="tag">Popular</span>
                <div class="menu-card-top">
                  <div>
                    <h3>Strawberry Mochi</h3>
                    <span class="jp-name">いちご大福</span>
                  </div>
                  <span class="menu-price">18</span>
                </div>
                <p>موتشي ياباني طري محشو بكريمة الفراولة الطازجة.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Strawberry Mochi" data-price="18">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=85" alt="Dorayaki">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Dorayaki</h3>
                    <span class="jp-name">どら焼き</span>
                  </div>
                  <span class="menu-price">16</span>
                </div>
                <p>بان كيك ياباني محشو بمعجون الفاصوليا الحلوة.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Dorayaki" data-price="16">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85" alt="Japanese Cotton Cheesecake">
              <div class="menu-card-content">
                <span class="tag">Soft & Fluffy</span>
                <div class="menu-card-top">
                  <div>
                    <h3>Cotton Cheesecake</h3>
                    <span class="jp-name">スフレチーズケーキ</span>
                  </div>
                  <span class="menu-price">25</span>
                </div>
                <p>تشيز كيك ياباني خفيف بقوام قطني ناعم.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Cotton Cheesecake" data-price="25">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85" alt="Dango">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Dango</h3>
                    <span class="jp-name">団子</span>
                  </div>
                  <span class="menu-price">14</span>
                </div>
                <p>كرات أرز يابانية طرية تقدم على أعواد مع صوص حلو.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Dango" data-price="14">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=85" alt="Taiyaki">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Taiyaki</h3>
                    <span class="jp-name">たい焼き</span>
                  </div>
                  <span class="menu-price">17</span>
                </div>
                <p>حلوى يابانية بشكل السمكة بحشوة كريمية دافئة.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Taiyaki" data-price="17">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85" alt="Matcha Cake">
              <div class="menu-card-content">
                <span class="tag">Matcha Lovers</span>
                <div class="menu-card-top">
                  <div>
                    <h3>Matcha Cake</h3>
                    <span class="jp-name">抹茶ケーキ</span>
                  </div>
                  <span class="menu-price">24</span>
                </div>
                <p>كيك الماتشا بطعم الشاي الأخضر الياباني الغني.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Matcha Cake" data-price="24">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85" alt="Sakura Cheesecake">
              <div class="menu-card-content">
                <span class="tag">HANAMI Special</span>
                <div class="menu-card-top">
                  <div>
                    <h3>Sakura Cheesecake</h3>
                    <span class="jp-name">桜チーズケーキ</span>
                  </div>
                  <span class="menu-price">28</span>
                </div>
                <p>تشيز كيك مستوحى من أزهار الكرز بلمسة وردية ناعمة.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Sakura Cheesecake" data-price="28">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

          </div>
        </div>

        <!-- MATCHA AND TEA -->
        <div class="menu-category" id="matcha-tea">

          <div class="section-heading">
            <span class="eyebrow">MATCHA & TEA</span>
            <h2>الماتشا والشاي</h2>
            <p>مشروبات مستوحاة من لحظات الهدوء اليابانية.</p>
          </div>

          <div class="menu-grid">

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85" alt="Hot Matcha Latte">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Hot Matcha Latte</h3>
                    <span class="jp-name">抹茶ラテ</span>
                  </div>
                  <span class="menu-price">22</span>
                </div>
                <p>ماتشا يابانية مع الحليب بقوام دافئ وناعم.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Hot Matcha Latte" data-price="22">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85" alt="Iced Matcha Latte">
              <div class="menu-card-content">
                <span class="tag">Best Seller</span>
                <div class="menu-card-top">
                  <div>
                    <h3>Iced Matcha Latte</h3>
                    <span class="jp-name">アイス抹茶ラテ</span>
                  </div>
                  <span class="menu-price">24</span>
                </div>
                <p>ماتشا باردة مع الحليب ومكعبات الثلج.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Iced Matcha Latte" data-price="24">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=85" alt="Sakura Tea">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Sakura Tea</h3>
                    <span class="jp-name">桜茶</span>
                  </div>
                  <span class="menu-price">19</span>
                </div>
                <p>شاي عطري مستوحى من أزهار الكرز.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Sakura Tea" data-price="19">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=85" alt="Jasmine Tea">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Jasmine Tea</h3>
                    <span class="jp-name">ジャスミン茶</span>
                  </div>
                  <span class="menu-price">16</span>
                </div>
                <p>شاي الياسمين برائحة زهرية خفيفة ومنعشة.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Jasmine Tea" data-price="16">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=85" alt="Iced Peach Tea">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Iced Peach Tea</h3>
                    <span class="jp-name">ピーチティー</span>
                  </div>
                  <span class="menu-price">20</span>
                </div>
                <p>شاي الخوخ البارد بطعم فاكهي لطيف.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Iced Peach Tea" data-price="20">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

            <article class="menu-card">
              <img src="https://images.unsplash.com/photo-1542990253-0b8be3c8d6f8?auto=format&fit=crop&w=800&q=85" alt="Pink Hot Chocolate">
              <div class="menu-card-content">
                <div class="menu-card-top">
                  <div>
                    <h3>Pink Hot Chocolate</h3>
                    <span class="jp-name">ピンクチョコレート</span>
                  </div>
                  <span class="menu-price">21</span>
                </div>
                <p>شوكولاتة ساخنة كريمية بلمسة وردية.</p>
                <div class="menu-card-footer">
                  <small>ريال سعودي</small>
                  <button class="add-item" data-name="Pink Hot Chocolate" data-price="21">+ أضيفي للطلب</button>
                </div>
              </div>
            </article>

          </div>
        </div>

      </div>
    </section>

    <!-- SIGNATURE DESSERTS -->
    <section class="signature-section" id="signature-desserts">
      <div class="container">

        <div class="section-heading">
          <span class="eyebrow">HANAMI SIGNATURE</span>
          <h2>حلويات HANAMI الخاصة</h2>
          <p>تشكيلة صممت لتكون جزءًا من تجربتك الوردية.</p>
        </div>

        <div class="signature-grid">

          <article class="signature-card">
            <img src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=85" alt="Sakura Pancake">
            <div class="signature-content">
              <span class="tag">Signature</span>
              <h3>Sakura Pancake</h3>
              <p>بان كيك هش مع كريمة الفراولة وزينة الساكورا.</p>
              <div class="menu-card-footer">
                <span class="menu-price">32 SAR</span>
                <button class="add-item" data-name="Sakura Pancake" data-price="32">+ أضيفي للطلب</button>
              </div>
            </div>
          </article>

          <article class="signature-card">
            <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85" alt="Strawberry Mille Crepe">
            <div class="signature-content">
              <span class="tag">Special</span>
              <h3>Strawberry Mille Crepe</h3>
              <p>طبقات كريب رقيقة مع كريمة الفراولة الطازجة.</p>
              <div class="menu-card-footer">
                <span class="menu-price">30 SAR</span>
                <button class="add-item" data-name="Strawberry Mille Crepe" data-price="30">+ أضيفي للطلب</button>
              </div>
            </div>
          </article>

          <article class="signature-card">
            <img src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85" alt="Sakura Parfait">
            <div class="signature-content">
              <span class="tag">Seasonal</span>
              <h3>Sakura Parfait</h3>
              <p>بارفيه بطبقات الآيس كريم والفواكه والكريمة.</p>
              <div class="menu-card-footer">
                <span class="menu-price">29 SAR</span>
                <button class="add-item" data-name="Sakura Parfait" data-price="29">+ أضيفي للطلب</button>
              </div>
            </div>
          </article>

        </div>

      </div>
    </section>

    <!-- BENTO CUSTOMIZER -->
    <section class="bento-section" id="bento">
      <div class="container">

        <div class="section-heading">
          <span class="eyebrow">CREATE YOUR OWN BENTO</span>
          <h2>صندوق البينتو الخاص بكِ</h2>
          <p>اختاري مكوناتك المفضلة وصممي صندوقًا يشبه ذوقك.</p>
        </div>

        <div class="bento-layout">

          <form class="bento-form" id="bento-form">

            <div class="form-group">
              <h3>01. اختاري الموتشي</h3>
              <p>اختاري نوعًا واحدًا.</p>

              <div class="choice-grid">
                <label class="choice">
                  <input type="radio" name="mochi" value="Strawberry Mochi" data-price="8" checked>
                  🍓 Strawberry Mochi
                </label>

                <label class="choice">
                  <input type="radio" name="mochi" value="Matcha Mochi" data-price="8">
                  🍵 Matcha Mochi
                </label>

                <label class="choice">
                  <input type="radio" name="mochi" value="Vanilla Mochi" data-price="7">
                  🍦 Vanilla Mochi
                </label>

                <label class="choice">
                  <input type="radio" name="mochi" value="Chocolate Mochi" data-price="8">
                  🍫 Chocolate Mochi
                </label>
              </div>
            </div>

            <div class="form-group">
              <h3>02. اختاري الحلوى الرئيسية</h3>
              <p>اختاري حلوى واحدة.</p>

              <div class="choice-grid">
                <label class="choice">
                  <input type="radio" name="main_sweet" value="Dorayaki" data-price="12" checked>
                  🥞 Dorayaki
                </label>

                <label class="choice">
                  <input type="radio" name="main_sweet" value="Mini Cheesecake" data-price="15">
                  🍰 Mini Cheesecake
                </label>

                <label class="choice">
                  <input type="radio" name="main_sweet" value="Taiyaki" data-price="12">
                  🐟 Taiyaki
                </label>

                <label class="choice">
                  <input type="radio" name="main_sweet" value="Dango" data-price="10">
                  🍡 Dango
                </label>
              </div>
            </div>

            <div class="form-group">
              <h3>03. اختاري المشروب</h3>
              <p>اختاري مشروبًا واحدًا.</p>

              <div class="choice-grid">
                <label class="choice">
                  <input type="radio" name="bento_drink" value="Iced Matcha" data-price="14" checked>
                  🍵 Iced Matcha
                </label>

                <label class="choice">
                  <input type="radio" name="bento_drink" value="Sakura Tea" data-price="12">
                  🌸 Sakura Tea
                </label>

                <label class="choice">
                  <input type="radio" name="bento_drink" value="Jasmine Tea" data-price="10">
                  🌿 Jasmine Tea
                </label>

                <label class="choice">
                  <input type="radio" name="bento_drink" value="Peach Tea" data-price="12">
                  🍑 Peach Tea
                </label>
              </div>
            </div>

            <div class="form-group">
              <h3>04. ملاحظات إضافية</h3>
              <textarea class="field" id="bento-notes" maxlength="180" placeholder="هل لديكِ ملاحظات على الطلب؟"></textarea>
            </div>

            <button type="submit" class="btn" style="width:100%">
              أضيفي صندوقي إلى الطلب 🎀
            </button>

          </form>

          <!-- BENTO PREVIEW -->
          <aside class="bento-preview">

            <span class="japanese">私の弁当</span>
            <h3>My HANAMI Bento</h3>

            <div class="bento-visual">
              <div class="bento-compartment" id="preview-mochi">🍓<br>Strawberry Mochi</div>
              <div class="bento-compartment" id="preview-sweet">🥞<br>Dorayaki</div>
              <div class="bento-compartment" id="preview-drink">🍵<br>Iced Matcha</div>
              <div class="bento-compartment">🌸<br>Made with love</div>
            </div>

            <div class="bento-summary" id="bento-summary">
              <p>الموتشي: Strawberry Mochi</p>
              <p>الحلوى: Dorayaki</p>
              <p>المشروب: Iced Matcha</p>
            </div>

            <div class="bento-total">
              <span id="bento-total">34</span>
              <small style="font-size:13px">SAR</small>
            </div>

            <p style="font-size:12px;color:var(--muted)">
              السعر يتغير حسب اختياراتك.
            </p>

          </aside>

        </div>

      </div>
    </section>

    <!-- CART -->
    <section class="cart-section" id="cart">
      <div class="container">

        <div class="section-heading">
          <span class="eyebrow">YOUR LITTLE ORDER</span>
          <h2>طلباتي</h2>
          <p>كل اختياراتك المفضلة في مكان واحد.</p>
        </div>

        <div class="cart-box">

          <div class="cart-items" id="cart-items">
            <div class="empty-cart">
              🌸 لم تضيفي أي منتجات بعد.
              <br>
              اختاري ما يعجبك من القائمة.
            </div>
          </div>

          <div class="cart-total-row">
            <span>الإجمالي</span>
            <span><span id="cart-total">0</span> SAR</span>
          </div>

          <button class="btn" id="checkout-button" style="width:100%">
            متابعة إلى الحجز
          </button>

          <button class="btn btn-outline" id="clear-cart" style="width:100%;margin-top:10px">
            إفراغ الطلب
          </button>

          <p class="form-note">
            هذه قائمة طلب تجريبية داخل المتصفح، ولا تمثل عملية دفع إلكترونية فعلية.
          </p>

        </div>
      </div>
    </section>

    <!-- RESERVATION -->
    <section class="reservation-section" id="reservation">
      <div class="container">

        <div class="section-heading">
          <span class="eyebrow">BOOK YOUR LITTLE MOMENT</span>
          <h2>احجزي لحظتك في HANAMI</h2>
          <p>يسعدنا استقبال زيارتك. أرسلي تفاصيل الحجز من النموذج.</p>
        </div>

        <div class="reservation-layout">

          <div>
            <img
              class="reservation-image"
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=85"
              alt="Cozy cafe interior">
          </div>

          <form class="reservation-form" id="reservation-form">

            <div class="form-row">
              <div>
                <label class="field-label" for="res-name">الاسم الكامل</label>
                <input class="field" type="text" id="res-name" name="name" placeholder="اسمك" required maxlength="80">
              </div>

              <div>
                <label class="field-label" for="res-phone">رقم الجوال</label>
                <input class="field" type="tel" id="res-phone" name="phone" placeholder="05xxxxxxxx" required pattern="[0-9+ ]{8,16}">
              </div>
            </div>

            <div class="form-row">
              <div>
                <label class="field-label" for="res-date">تاريخ الزيارة</label>
                <input class="field" type="date" id="res-date" name="date" required>
              </div>

              <div>
                <label class="field-label" for="res-time">وقت الزيارة</label>
                <select class="field" id="res-time" name="time" required>
                  <option value="">اختاري الوقت</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">01:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                  <option value="18:00">06:00 PM</option>
                  <option value="19:00">07:00 PM</option>
                  <option value="20:00">08:00 PM</option>
                  <option value="21:00">09:00 PM</option>
                  <option value="22:00">10:00 PM</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div>
                <label class="field-label" for="res-guests">عدد الأشخاص</label>
                <select class="field" id="res-guests" name="guests" required>
                  <option value="">اختاري العدد</option>
                  <option value="1">شخص واحد</option>
                  <option value="2">شخصان</option>
                  <option value="3">3 أشخاص</option>
                  <option value="4">4 أشخاص</option>
                  <option value="5">5 أشخاص</option>
                  <option value="6">6 أشخاص</option>
                  <option value="7">7 أشخاص</option>
                  <option value="8">8 أشخاص</option>
                </select>
              </div>

              <div>
                <label class="field-label" for="res-occasion">المناسبة</label>
                <select class="field" id="res-occasion" name="occasion">
                  <option value="زيارة عادية">زيارة عادية</option>
                  <option value="عيد ميلاد">عيد ميلاد</option>
                  <option value="لقاء صديقات">لقاء صديقات</option>
                  <option value="مناسبة خاصة">مناسبة خاصة</option>
                </select>
              </div>
            </div>

            <label class="field-label" for="res-notes">ملاحظات إضافية</label>
            <textarea class="field" id="res-notes" name="notes" placeholder="أخبرينا إذا كانت لديكِ أي طلبات خاصة..." maxlength="500"></textarea>

            <button type="submit" class="btn" style="width:100%">
              إرسال طلب الحجز 🌸
            </button>

            <p class="form-note">
              إرسال النموذج يحفظ طلب الحجز محليًا في هذا المتصفح فقط.
              لا يُعد الحجز مؤكدًا حتى يتم التواصل مع المقهى.
            </p>

          </form>

        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="contact-section" id="contact">
      <div class="container">

        <div class="section-heading">
          <span class="eyebrow">SAY HELLO</span>
          <h2>تواصلي معنا</h2>
          <p>نحب أن نسمع منكِ، سواء كان لديكِ سؤال أو اقتراح.</p>
        </div>

        <div class="contact-box">

          <form id="contact-form">

            <div class="form-row">
              <div>
                <label class="field-label" for="full-name">الاسم الكامل</label>
                <input class="field" type="text" id="full-name" name="name" placeholder="اسمك" required maxlength="80">
              </div>

              <div>
                <label class="field-label" for="email">البريد الإلكتروني</label>
                <input class="field" type="email" id="email" name="email" placeholder="name@example.com" required>
              </div>
            </div>

            <label class="field-label" for="phone">رقم الجوال</label>
            <input class="field" type="tel" id="phone" name="phone" placeholder="رقم الجوال">

            <label class="field-label" for="message">رسالتك</label>
            <textarea class="field" id="message" name="message" placeholder="اكتبي رسالتك هنا..." required maxlength="1000"></textarea>

            <label class="choice" style="margin-bottom:15px">
              <input type="checkbox" id="privacy" required>
              أوافق على سياسة الخصوصية.
            </label>

            <button type="submit" class="btn" style="width:100%">
              إرسال الرسالة
            </button>

          </form>

          <div class="contact-methods">
            <div class="contact-method">📍 المملكة العربية السعودية</div>
            <div class="contact-method">🌸 HANAMI 花見</div>
            <div class="contact-method">💌 يسعدنا تواصلك</div>
          </div>

        </div>

      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter">
      <div class="container">

        <div class="section-heading">
          <span class="eyebrow">STAY IN BLOOM</span>
          <h2>رسائل صغيرة من HANAMI</h2>
          <p>اشتركي لتصلك أخبارنا وعروضنا الجديدة.</p>
        </div>

        <form class="newsletter-form" id="newsletter-form">
          <input class="field" id="newsletter-email" type="email" placeholder="بريدك الإلكتروني" required>
          <button class="btn" type="submit">اشتراك</button>
        </form>

      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer class="footer">

    <div class="footer-grid">

      <div>
        <h2 class="logo" style="color:#efb7bd">HANAMI 花見</h2>
        <p style="margin-top:17px">
          A little taste of Japan, a moment of calm.
          <br>
          عالم صغير مستوحى من جمال اليابان.
        </p>
      </div>

      <div>
        <h3>روابط سريعة</h3>
        <ul class="footer-links">
          <li><a href="index.html">الرئيسية</a></li>
          <li><a href="index.html#about">قصتنا</a></li>
          <li><a href="menu.html">القائمة</a></li>
          <li><a href="experiences.html">التجارب التفاعلية</a></li>
          <li><a href="#reservation">الحجز</a></li>
        </ul>
      </div>

      <div>
        <h3>السياسات</h3>
        <ul class="footer-links">
          <li><a href="experiences.html#privacy">سياسة الخصوصية</a></li>
          <li><a href="experiences.html#terms">الشروط والأحكام</a></li>
          <li><a href="index.html#faq">الأسئلة الشائعة</a></li>
        </ul>
      </div>

    </div>

    <div class="footer-bottom">
      © 2026 HANAMI 花見. All rights reserved.
      <br>
      Made with love and a little sakura 🌸
    </div>

  </footer>

  <button class="back-top" id="back-top" aria-label="العودة للأعلى">↑</button>
  <div class="toast" id="toast" role="status"></div>

  <script>
    /* =====================================================
       HANAMI MENU — COMPLETE JAVASCRIPT
       Vanilla JavaScript | LocalStorage
    ===================================================== */

    (() => {
      "use strict";

      /* CONFIGURATION */

      const STORAGE = {
        theme: "hanami-theme",
        language: "hanami-language",
        cart: "hanami-menu-cart",
        bento: "hanami-bento-order",
        reservations: "hanami-reservations",
        contacts: "hanami-contact-messages",
        newsletter: "hanami-newsletter"
      };

      const $ = (selector, root = document) =>
        root.querySelector(selector);

      const $$ = (selector, root = document) =>
        [...root.querySelectorAll(selector)];

      /* STORAGE HELPERS */

      function readStorage(key, fallback) {
        try {
          const value = localStorage.getItem(key);
          return value === null ? fallback : JSON.parse(value);
        } catch {
          return fallback;
        }
      }

      function writeStorage(key, value) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch {
          showToast("تعذر حفظ البيانات. تحققي من مساحة التخزين.");
          return false;
        }
      }

      /* TOAST */

      let toastTimer;

      function showToast(message) {
        const toast = $("#toast");
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
          toast.classList.remove("show");
        }, 2800);
      }

      /* NAVIGATION */

      const menuToggle = $("#menu-toggle");
      const navLinks = $("#nav-links");

      menuToggle?.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuToggle.textContent = open ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(open));
      });

      $$("#nav-links a").forEach(link => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuToggle.textContent = "☰";
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });

      /* THEME */

      const themes = ["sakura", "matcha", "midnight", "minimal"];

      function applyTheme(theme) {
        if (!themes.includes(theme)) theme = "sakura";

        document.body.dataset.theme = theme;

        try {
          localStorage.setItem(STORAGE.theme, JSON.stringify(theme));
        } catch {}

        const button = $("#theme-toggle");

        if (button) {
          button.textContent = theme === "midnight" ? "☀" : "☾";
        }

        window.dispatchEvent(new CustomEvent("themeChanged", {
          detail: { theme }
        }));
      }

      applyTheme(readStorage(STORAGE.theme, "sakura"));

      $("#theme-toggle")?.addEventListener("click", () => {
        const current = document.body.dataset.theme;
        const next = themes[(themes.indexOf(current) + 1) % themes.length];

        applyTheme(next);
        showToast("تم تغيير المظهر 🌸");
      });

      /* LANGUAGE */

      let currentLanguage = readStorage(STORAGE.language, "ar");

      const translations = {
        "الرئيسية": "Home",
        "قصتنا": "Our Story",
        "المميز": "Featured",
        "قائمة الحلويات": "Menu",
        "صندوق البينتو": "Bento Box",
        "حفل الشاي": "Tea Ceremony",
        "شجرة الأمنيات": "Wishing Tree",
        "المعرض": "Gallery",
        "الأسئلة الشائعة": "FAQ",
        "الحجز والتواصل": "Reservation & Contact",
        "التجارب التفاعلية": "Interactive Experiences",
        "قائمة من عالم آخر": "A Menu From Another World",
        "الحلويات اليابانية": "Japanese Sweets",
        "الماتشا والشاي": "Matcha & Tea",
        "الحلويات الخاصة": "Signature Desserts",
        "صندوق البينتو الخاص بكِ": "Create Your Own Bento",
        "طلباتي": "My Order",
        "احجزي لحظتك في HANAMI": "Book Your HANAMI Moment",
        "تواصلي معنا": "Contact Us"
      };

      function applyLanguage(language) {
        currentLanguage = language === "en" ? "en" : "ar";

        document.documentElement.lang = currentLanguage;
        document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
        document.body.dir = document.documentElement.dir;

        const button = $("#language-toggle");

        if (button) {
          button.textContent = currentLanguage === "ar" ? "EN" : "AR";
        }

        $$("h1, h2, h3, p, a, button, summary, .eyebrow").forEach(element => {
          if (!element.dataset.originalText) {
            element.dataset.originalText = element.textContent;
          }

          const original = element.dataset.originalText.trim();

          if (currentLanguage === "en") {
            if (translations[original]) {
              element.textContent = translations[original];
            }
          } else {
            const match = Object.entries(translations)
              .find(([, english]) => english === original);

            element.textContent = match
              ? match[0]
              : element.dataset.originalText;
          }
        });

        $("#newsletter-email").placeholder =
          currentLanguage === "ar" ? "بريدك الإلكتروني" : "Your email address";

        try {
          localStorage.setItem(STORAGE.language, JSON.stringify(currentLanguage));
        } catch {}

        window.dispatchEvent(new CustomEvent("languageChanged", {
          detail: { language: currentLanguage }
        }));
      }

      applyLanguage(currentLanguage);

      $("#language-toggle")?.addEventListener("click", () => {
        applyLanguage(currentLanguage === "ar" ? "en" : "ar");
      });

      /* MENU CATEGORY ACTIVE STATE */

      const categoryLinks = $$(".category-link");

      const categoryObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          categoryLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      }, {
        rootMargin: "-150px 0px -60% 0px"
      });

      ["japanese-sweets", "matcha-tea", "signature-desserts", "bento"]
        .forEach(id => {
          const element = document.getElementById(id);
          if (element) categoryObserver.observe(element);
        });

      /* CART MANAGER */

      let cart = readStorage(STORAGE.cart, []);

      if (!Array.isArray(cart)) cart = [];

      function saveCart() {
        writeStorage(STORAGE.cart, cart);
      }

      function calculateCartTotal() {
        return cart.reduce((total, item) => {
          return total + (Number(item.price) * Number(item.quantity));
        }, 0);
      }

      function renderCart() {
        const container = $("#cart-items");
        const totalElement = $("#cart-total");

        if (!container || !totalElement) return;

        container.innerHTML = "";

        if (cart.length === 0) {
          const empty = document.createElement("div");
          empty.className = "empty-cart";
          empty.textContent = "🌸 لم تضيفي أي منتجات بعد. اختاري ما يعجبك من القائمة.";
          container.appendChild(empty);
        }

        cart.forEach((item, index) => {
          const row = document.createElement("div");
          row.className = "cart-item";

          const details = document.createElement("div");

          const title = document.createElement("strong");
          title.textContent = item.name;

          const quantity = document.createElement("small");
          quantity.style.display = "block";
          quantity.style.color = "var(--muted)";
          quantity.textContent =
            `${item.quantity} × ${item.price} SAR`;

          details.append(title, quantity);

          const actions = document.createElement("div");
          actions.style.display = "flex";
          actions.style.alignItems = "center";
          actions.style.gap = "12px";

          const subtotal = document.createElement("strong");
          subtotal.textContent =
            `${Number(item.price) * Number(item.quantity)} SAR`;

          const remove = document.createElement("button");
          remove.type = "button";
          remove.textContent = "×";
          remove.setAttribute("aria-label", "حذف المنتج");

          remove.addEventListener("click", () => {
            cart.splice(index, 1);
            saveCart();
            renderCart();
            showToast("تم حذف المنتج.");
          });

          actions.append(subtotal, remove);
          row.append(details, actions);

          container.appendChild(row);
        });

        totalElement.textContent = calculateCartTotal();
      }

      function addToCart(name, price, quantity = 1) {
        const numericPrice = Number(price);

        if (!name || !Number.isFinite(numericPrice) || numericPrice < 0) {
          showToast("تعذر إضافة المنتج.");
          return;
        }

        const existing = cart.find(item => item.name === name);

        if (existing) {
          existing.quantity += quantity;
        } else {
          cart.push({
            name,
            price: numericPrice,
            quantity
          });
        }

        saveCart();
        renderCart();

        showToast(`تمت إضافة ${name} إلى طلباتك 🌸`);
      }

      $$(".add-item").forEach(button => {
        button.addEventListener("click", () => {
          addToCart(
            button.dataset.name,
            button.dataset.price
          );
        });
      });

      $("#clear-cart")?.addEventListener("click", () => {
        if (!cart.length) {
          showToast("قائمتك فارغة بالفعل.");
          return;
        }

        if (!confirm("هل تريدين إفراغ قائمة الطلبات؟")) return;

        cart = [];
        saveCart();
        renderCart();
        showToast("تم إفراغ الطلب.");
      });

      $("#checkout-button")?.addEventListener("click", () => {
        if (!cart.length) {
          showToast("أضيفي منتجات إلى طلبك أولًا.");
          return;
        }

        $("#reservation").scrollIntoView({
          behavior: "smooth"
        });

        showToast("أكملي بيانات الحجز لإرسال طلبك.");
      });

      renderCart();

      /* BENTO BUILDER */

      const bentoForm = $("#bento-form");

      const bentoFields = {
        mochi: "Strawberry Mochi",
        main_sweet: "Dorayaki",
        bento_drink: "Iced Matcha"
      };

      function getBentoSelection() {
        const result = {};

        Object.entries(bentoFields).forEach(([name, fallback]) => {
          const selected = $(`input[name="${name}"]:checked`);

          result[name] = selected
            ? {
                name: selected.value,
                price: Number(selected.dataset.price)
              }
            : {
                name: fallback,
                price: 0
              };
        });

        return result;
      }

      function getBentoTotal(selection) {
        return Object.values(selection).reduce((total, item) => {
          return total + item.price;
        }, 0);
      }

      function updateBentoPreview() {
        const selection = getBentoSelection();
        const total = getBentoTotal(selection);

        $("#preview-mochi").innerHTML =
          `🍓<br>${escapeHTML(selection.mochi.name)}`;

        $("#preview-sweet").innerHTML =
          `🍰<br>${escapeHTML(selection.main_sweet.name)}`;

        $("#preview-drink").innerHTML =
          `🍵<br>${escapeHTML(selection.bento_drink.name)}`;

        $("#bento-summary").innerHTML = `
          <p>الموتشي: ${escapeHTML(selection.mochi.name)}</p>
          <p>الحلوى: ${escapeHTML(selection.main_sweet.name)}</p>
          <p>المشروب: ${escapeHTML(selection.bento_drink.name)}</p>
        `;

        $("#bento-total").textContent = total;
      }

      function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[char]);
      }

      bentoForm?.addEventListener("change", event => {
        if (event.target.matches('input[type="radio"]')) {
          updateBentoPreview();
        }
      });

      bentoForm?.addEventListener("submit", event => {
        event.preventDefault();

        const selection = getBentoSelection();

        const bento = {
          id: Date.now(),
          items: Object.values(selection),
          notes: $("#bento-notes").value.trim(),
          total: getBentoTotal(selection),
          createdAt: new Date().toISOString()
        };

        const bentoHistory = readStorage(STORAGE.bento, []);

        if (!Array.isArray(bentoHistory)) {
          showToast("تعذر قراءة بيانات صندوق البينتو.");
          return;
        }

        if (!writeStorage(STORAGE.bento, [...bentoHistory, bento])) return;

        addToCart(
          `HANAMI Bento (${Object.values(selection).map(item => item.name).join(", ")})`,
          bento.total
        );

        showToast("تم إنشاء صندوق البينتو الخاص بكِ 🎀");

        $("#cart").scrollIntoView({
          behavior: "smooth"
        });
      });

      updateBentoPreview();

      /* RESERVATION */

      const reservationDate = $("#res-date");

      if (reservationDate) {
        const today = new Date();
        const localToday = new Date(
          today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        reservationDate.min = localToday;
      }

      $("#reservation-form")?.addEventListener("submit", event => {
        event.preventDefault();

        const form = event.currentTarget;

        if (!form.reportValidity()) return;

        const reservation = {
          id: Date.now(),
          name: $("#res-name").value.trim(),
          phone: $("#res-phone").value.trim(),
          date: $("#res-date").value,
          time: $("#res-time").value,
          guests: $("#res-guests").value,
          occasion: $("#res-occasion").value,
          notes: $("#res-notes").value.trim(),
          order: cart.map(item => ({ ...item })),
          orderTotal: calculateCartTotal(),
          createdAt: new Date().toISOString(),
          status: "pending"
        };

        const reservations = readStorage(STORAGE.reservations, []);

        if (!Array.isArray(reservations)) {
          showToast("تعذر قراءة سجل الحجوزات.");
          return;
        }

        if (!writeStorage(STORAGE.reservations, [...reservations, reservation])) {
          return;
        }

        form.reset();

        showToast("تم حفظ طلب الحجز محليًا. لم يتم تأكيد الحجز بعد.");

        console.info("HANAMI reservation saved:", reservation);
      });

      /* CONTACT FORM */

      $("#contact-form")?.addEventListener("submit", event => {
        event.preventDefault();

        const form = event.currentTarget;

        if (!form.reportValidity()) return;

        const message = {
          id: Date.now(),
          name: $("#full-name").value.trim(),
          email: $("#email").value.trim(),
          phone: $("#phone").value.trim(),
          message: $("#message").value.trim(),
          privacyAccepted: $("#privacy").checked,
          createdAt: new Date().toISOString()
        };

        const messages = readStorage(STORAGE.contacts, []);

        if (!Array.isArray(messages)) {
          showToast("تعذر قراءة الرسائل.");
          return;
        }

        if (!writeStorage(STORAGE.contacts, [...messages, message])) return;

        form.reset();

        showToast("تم حفظ رسالتك على هذا الجهاز. شكرًا لكِ 💌");
      });

      /* NEWSLETTER */

      $("#newsletter-form")?.addEventListener("submit", event => {
        event.preventDefault();

        const email = $("#newsletter-email").value.trim();

        if (!email) return;

        const emails = readStorage(STORAGE.newsletter, []);

        if (!Array.isArray(emails)) {
          showToast("تعذر قراءة بيانات الاشتراك.");
          return;
        }

        if (emails.includes(email)) {
          showToast("هذا البريد مسجل مسبقًا.");
          return;
        }

        if (!writeStorage(STORAGE.newsletter, [...emails, email])) return;

        event.currentTarget.reset();

        showToast("شكرًا لاشتراكك في HANAMI 💌");
      });

      /* SCROLL REVEAL */

      const revealElements = $$(".menu-card, .signature-card, .section-heading, .bento-form, .reservation-form");

      if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        }, {
          threshold: .1
        });

        revealElements.forEach(element => {
          element.classList.add("reveal");
          revealObserver.observe(element);
        });
      } else {
        revealElements.forEach(element => element.classList.add("visible"));
      }

      /* BACK TO TOP */

      const backTop = $("#back-top");

      window.addEventListener("scroll", () => {
        backTop?.classList.toggle("visible", window.scrollY > 500);
      }, { passive: true });

      backTop?.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });

      /* CROSS-PAGE STORAGE SYNC */

      window.addEventListener("storage", event => {
        if (event.key === STORAGE.theme && event.newValue) {
          try {
            applyTheme(JSON.parse(event.newValue));
          } catch {
            applyTheme("sakura");
          }
        }

        if (event.key === STORAGE.cart && event.newValue) {
          try {
            const updatedCart = JSON.parse(event.newValue);

            if (Array.isArray(updatedCart)) {
              cart = updatedCart;
              renderCart();
            }
          } catch {}
        }
      });

      /* INITIALIZATION */

      console.info("HANAMI Menu initialized successfully 🌸");

    })();
  </script>

</body>
</html>
