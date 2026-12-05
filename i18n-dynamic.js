window.JakhonDictionary = window.JakhonDictionary || {};
for (const line of "Открыть кейс|||View case|||Loyihani ochish\nПоказано:|||Showing:|||Ko'rsatildi:\nТекст скопирован. Вставьте его в сообщение Telegram.|||Copied. Paste the text into your Telegram message.|||Nusxalandi. Matnni Telegram xabariga joylang.\nНе удалось скопировать автоматически. Разрешите доступ к буферу обмена или скопируйте вручную.|||Automatic copying failed. Allow clipboard access or copy the text manually.|||Avtomatik nusxalab bo'lmadi. Buferga ruxsat bering yoki matnni qo'lda nusxalang.\nВведите имя и описание задачи.|||Enter your name and project description.|||Ismingiz va vazifa tavsifini kiriting.\nОткройте t.me/JakhonUZ и отправьте заявку.|||Open t.me/JakhonUZ and send your request.|||t.me/JakhonUZ ni ochib, buyurtmani yuboring.\nОткройте t.me/JakhonUZ и передайте бриф.|||Open t.me/JakhonUZ and send your brief.|||t.me/JakhonUZ ni ochib, topshiriqni yuboring.\nНачало|||Start|||Boshlanish\nГлавный экран · Манифест|||Homepage · Manifesto|||Bosh sahifa · Manifest\nДевять лет в энергетике|||Nine years in energy|||Energetikada to'qqiz yil\nИнтерактивная инженерия|||Interactive engineering|||Interaktiv muhandislik\nАСУ ТП · Данные · Local AI|||Industrial Control · Data · Local AI|||ASU TP · Ma'lumotlar · Mahalliy AI\nКомпетенции и специализации|||Skills and specializations|||Ko'nikmalar va ixtisoslar\nИзбранные системы|||Featured systems|||Tanlangan tizimlar\nJ1Calc · Local_DB · Smart Home Edge|||J1Calc · Local_DB · Smart Home Edge|||J1Calc · Local_DB · Smart Home Edge\n11 проектов, поиск и фильтры|||11 projects, search and filters|||11 loyiha, qidiruv va filtrlar\nПрофессиональный путь|||Career journey|||Kasbiy yo'l\nВЧ-связь → АСУ ТП|||HF communications → Industrial control|||Yuqori chastotali aloqa → ASU TP\nСтоимость услуг|||Service pricing|||Xizmat narxlari\nОриентировочный прайс|||Indicative pricing|||Taxminiy narxlar\nТелефон · Telegram · Instagram|||Phone · Telegram · Instagram|||Telefon · Telegram · Instagram\nRunway · Видеокалькулятор|||Runway · Video calculator|||Runway · Video kalkulyator\nAI · Новости · Интеграции|||AI · News · Integrations|||AI · Yangiliklar · Integratsiya\nОткрыть GitHub|||Open GitHub|||GitHubni ochish\nПубличные репозитории|||Public repositories|||Ochiq repozitoriylar\nНичего не найдено. Попробуйте другой запрос.|||Nothing found. Try another search.|||Hech narsa topilmadi. Boshqa so'rovni kiriting.\nЗаявка на AI-видео — JakhonUZ AI Production|||AI video request — JakhonUZ AI Production|||AI video buyurtmasi — JakhonUZ AI Production\nТариф|||Plan|||Tarif\nДлительность|||Duration|||Davomiylik\nСтавка|||Rate|||Narx\nСтоимость видео|||Video price|||Video narxi\nПредоплата за генерацию|||Generation deposit|||Generatsiya uchun oldindan to'lov\nОстаток|||Balance|||Qoldiq\nДополнительно|||Add-ons|||Qo'shimcha\nне выбрано|||none selected|||tanlanmagan\nстоимость отдельно|||priced separately|||narx alohida\nПрошу уточнить сроки и условия работы.|||Please confirm timing and terms.|||Muddatlar va shartlarni aniqlashtirib bering.\nНовая заявка / JAKHON|||New project request / JAKHON|||Yangi buyurtma / JAKHON\nКонтакт|||Contact|||Aloqa\nОписание задачи|||Project description|||Vazifa tavsifi\nПредварительный расчёт AI-видео|||Preliminary AI video estimate|||AI videoning dastlabki hisobi\nСекунда|||Second|||Soniya\nСекунды|||Seconds|||Soniyalar".trim().split("\n")) {
 const parts = line.split("|||");
 if (parts.length !== 3) continue;
 window.JakhonDictionary[parts[0]]={en:parts[1],uz:parts[2]};
}

for (const line of "Поиск раздела, проекта, направления...|||Search sections, projects, expertise...|||Bo'lim, loyiha yoki yo'nalishni qidirish...\nРезультаты навигации|||Navigation results|||Navigatsiya natijalari\nLanguage / Til / Язык|||Language|||Til".split("\n")) { const parts=line.split("|||"); if(parts.length===3) window.JakhonDictionary[parts[0]]={en:parts[1],uz:parts[2]}; }

/* GitHub-verified portfolio strings, 2026-11-09. */
Object.assign(window.JakhonDictionary, {
  "Данные проектов сверены с GitHub:": {
    "en": "Project information checked against GitHub:",
    "uz": "Loyihalar ma’lumotlari GitHub bilan tekshirildi:"
  },
  ". Версия исходников не означает подтверждённый публичный релиз.": {
    "en": ". A source version does not mean a confirmed public release.",
    "uz": ". Manba kodi versiyasi tasdiqlangan ommaviy reliz degani emas."
  },
  "Версия исходников не означает подтверждённый публичный релиз.": {
    "en": "A source version does not mean a confirmed public release.",
    "uz": "Manba kodi versiyasi tasdiqlangan ommaviy reliz degani emas."
  },
  "Последний коммит:": {
    "en": "Last commit:",
    "uz": "So‘nggi commit:"
  },
  "Бета · v0.8.8": {
    "en": "Beta · v0.8.8",
    "uz": "Beta · v0.8.8"
  },
  "Бета · 1.8.0-beta.1": {
    "en": "Beta · v1.8.0b1",
    "uz": "Beta · v1.8.0b1"
  },
  "Прототип · v0.3.0": {
    "en": "Prototype · v0.3.0",
    "uz": "Prototip · v0.3.0"
  },
  "Core · v0.5.0 beta": {
    "en": "Core · v0.5.0 beta",
    "uz": "Core · v0.5.0 beta"
  },
  "Исходники · v1.3.3": {
    "en": "Source · v1.3.3",
    "uz": "Manba · v1.3.3"
  },
  "Версия исходников:": {
    "en": "Source version:",
    "uz": "Manba kodi versiyasi:"
  },
  "Офлайн-инструментарий Android для инженеров: 57 расчётных сценариев в версии 0.8.8, архив результатов и 11 языков. Бета-развитие продолжается.": {
    "en": "Offline Android engineering toolkit: 57 calculation workflows in v0.8.8, a results archive and 11 languages. Beta development continues.",
    "uz": "Android uchun oflayn muhandislik vositasi: 0.8.8 versiyada 57 ta hisoblash jarayoni, natijalar arxivi va 11 til. Beta rivojlanishi davom etmoqda."
  },
  "Local-first система для инженерных данных: SQLite, LAN API, права доступа, аудит, Excel и реестр оборудования KKS. Код 1.8.0-beta.1; установщик ещё требует приёмки.": {
    "en": "Local-first engineering data platform with SQLite, LAN API, access control, audit, Excel and a KKS equipment register. Version 1.8.0-beta.1 source; installer acceptance is pending.",
    "uz": "SQLite, LAN API, kirish nazorati, audit, Excel va KKS uskunalar reyestriga ega lokal muhandislik ma’lumot tizimi. Kod 1.8.0-beta.1; o‘rnatma hali sinovdan o‘tishi kerak."
  },
  "Программный прототип умного дома 0.3.0: Flutter-приложение, Orange Pi, MQTT и ESP32. Есть деморежим и синхронизация; готовый физический комплект не заявлен.": {
    "en": "Smart-home software prototype 0.3.0 with Flutter, Orange Pi, MQTT and ESP32. Demo and synchronization are available; no finished physical kit is claimed.",
    "uz": "Flutter, Orange Pi, MQTT va ESP32 asosidagi aqlli uy dasturiy prototipi 0.3.0. Demo va sinxronlash mavjud; tayyor apparat majmuasi e’lon qilinmagan."
  },
  "Core 0.5.0-beta.1 обрабатывает инженерные запросы и KKS, связывая Local_DB, Visual Pack и локальные AI-модели. Единая сборка DB AI Core пока не подтверждена.": {
    "en": "Core 0.5.0-beta.1 handles engineering queries and KKS while integrating Local_DB, Visual Pack and local AI models. An accepted all-in-one DB AI Core build is not yet confirmed.",
    "uz": "Core 0.5.0-beta.1 muhandislik so‘rovlari va KKS bilan ishlaydi, Local_DB, Visual Pack hamda mahalliy AI modellarini bog‘laydi. Yagona DB AI Core yig‘ilmasi hali tasdiqlanmagan."
  },
  "Модуль OCR/PDF/DXF и поиска KKS на схемах, код 1.3.3. Установщик Windows — кандидат; сквозная проверка установки ещё не подтверждена.": {
    "en": "OCR/PDF/DXF module for KKS searches on drawings, source version 1.3.3. Windows installer is a candidate; end-to-end validation remains unconfirmed.",
    "uz": "Chizmalardagi KKS qidiruvi uchun OCR/PDF/DXF moduli, kod 1.3.3. Windows o‘rnatmasi nomzod, yakuniy tekshiruv hali tasdiqlanmagan."
  }
});

/* KIPSHOP.UZ localization — project details and temporary preview. */
Object.assign(window.JakhonDictionary, {
  "B2B / Web": {
    "en": "B2B / Web",
    "uz": "B2B / Veb"
  },
  "Frontend MVP · прототип": {
    "en": "Frontend MVP · prototype",
    "uz": "Frontend MVP · prototip"
  },
  "INDUSTRIAL MARKETPLACE": {
    "en": "INDUSTRIAL MARKETPLACE",
    "uz": "SANOAT MARKETPLEYSI"
  },
  "КАТАЛОГ": {
    "en": "CATALOG",
    "uz": "KATALOG"
  },
  "ИНЖЕНЕРИЯ": {
    "en": "ENGINEERING",
    "uz": "MUHANDISLIK"
  },
  "B2B / КИПИА / АСУ ТП": {
    "en": "B2B / I&C / AUTOMATION",
    "uz": "B2B / KIPiA / ASU TP"
  },
  "Промышленный B2B-маркетплейс в разработке: каталог оборудования, сравнение характеристик, локальные черновики RFQ и инженерные симуляции. Продажи и серверные заказы пока не запущены.": {
    "en": "Industrial B2B marketplace in development: equipment catalog, product comparison, local RFQ drafts and engineering simulations. Live sales and server orders are not yet available.",
    "uz": "Ishlab chiqilayotgan sanoat B2B platformasi: uskunalar katalogi, solishtirish, lokal RFQ qoralamalari va muhandislik simulyatsiyalari. Haqiqiy savdo va server buyurtmalari hali ishga tushmagan."
  },
  "Подробнее о проекте KIPSHOP.UZ ↗": {
    "en": "KIPSHOP.UZ project details ↗",
    "uz": "KIPSHOP.UZ loyihasi haqida ↗"
  },
  "Временная ссылка": {
    "en": "Temporary preview",
    "uz": "Vaqtinchalik havola"
  },
  "MVP · ТОРГОВЫЙ ЗАПУСК В ПЛАНЕ": {
    "en": "MVP · COMMERCIAL LAUNCH PLANNED",
    "uz": "MVP · TIJORIY ISHGA TUSHIRISH REJADA"
  },
  "KIPSHOP.UZ — промышленный B2B": {
    "en": "KIPSHOP.UZ — industrial B2B",
    "uz": "KIPSHOP.UZ — sanoat B2B"
  },
  "Frontend MVP каталога КИПиА и АСУ ТП уже разрабатывается. Полноценные заказы, поставщики и серверная обработка RFQ требуют запуска и проверки.": {
    "en": "Frontend MVP for instrumentation and automation catalog is in development. Real orders, suppliers and server-side RFQ handling still require deployment and validation.",
    "uz": "KIPiA va ASU TP katalogining frontend MVP versiyasi ishlab chiqilmoqda. Haqiqiy buyurtmalar, yetkazib beruvchilar va server RFQ jarayoni hali ishga tushirilishi hamda tekshirilishi kerak."
  },
  "Временный просмотр: kipshop.vercel.app ↗": {
    "en": "Temporary preview: kipshop.vercel.app ↗",
    "uz": "Vaqtinchalik ko‘rish: kipshop.vercel.app ↗"
  }
});

/* Featured KIPSHOP.UZ translations — RU/EN/UZ. */
Object.assign(window.JakhonDictionary, {
  "Закреплённый проект KIPSHOP.UZ": {
    "en": "Featured project KIPSHOP.UZ",
    "uz": "Tanlangan loyiha KIPSHOP.UZ"
  },
  "ЗАКРЕПЛЁННЫЙ ПРОЕКТ": {
    "en": "FEATURED PROJECT",
    "uz": "TANLANGAN LOYIHA"
  },
  "В разработке · Frontend MVP": {
    "en": "In development · Frontend MVP",
    "uz": "Ishlab chiqilmoqda · Frontend MVP"
  },
  "Промышленная B2B-платформа для подбора оборудования КИПиА и АСУ ТП. Реализованы прототип каталога, сравнение товаров, локальные RFQ-черновики и учебные инженерные симуляции. Коммерческие заказы и серверные операции ещё проходят подготовку.": {
    "en": "An industrial B2B platform for sourcing instrumentation and automation equipment. The prototype includes a catalog, product comparison, local RFQ drafts and educational engineering simulations. Commercial orders and live backend workflows are still in preparation.",
    "uz": "KIPiA va ASU TP uskunalarini tanlash uchun sanoat B2B platformasi. Prototipda katalog, mahsulotlarni solishtirish, lokal RFQ qoralamalari va o‘quv muhandislik simulyatsiyalari mavjud. Tijoriy buyurtmalar hamda server jarayonlari hali tayyorlanmoqda."
  },
  "Открыть временный сайт ↗": {
    "en": "Open temporary website ↗",
    "uz": "Vaqtinchalik saytni ochish ↗"
  },
  "Описание и статус проекта ↗": {
    "en": "Project details and status ↗",
    "uz": "Loyiha tavsifi va holati ↗"
  },
  "Временный адрес:": {
    "en": "Temporary URL:",
    "uz": "Vaqtinchalik manzil:"
  },
  "НАПРАВЛЕНИЙ": {
    "en": "DIVISIONS",
    "uz": "YO‘NALISH"
  },
  "КАТЕГОРИЙ": {
    "en": "CATEGORIES",
    "uz": "TOIFA"
  },
  "ТИПОВ": {
    "en": "TYPES",
    "uz": "TUR"
  },
  "КЛАССИФИКАТОР, НЕ НАЛИЧИЕ НА СКЛАДЕ": {
    "en": "TAXONOMY, NOT STOCK AVAILABILITY",
    "uz": "TASNIFLAGICH, OMBOR QOLDIG‘I EMAS"
  }
});

/* Curated portfolio localization 2026-12-05 */
Object.assign(window.JakhonDictionary, {
  "Новые идеи": {
    "en": "New ideas",
    "uz": "Yangi g‘oyalar"
  },
  "Главный проект LOCALAI": {
    "en": "Flagship project LOCALAI",
    "uz": "Asosiy loyiha LOCALAI"
  },
  "ГЛАВНЫЙ ИНЖЕНЕРНЫЙ ПРОЕКТ": {
    "en": "FLAGSHIP ENGINEERING PROJECT",
    "uz": "ASOSIY MUHANDISLIK LOYIHASI"
  },
  "Пилот · единый продукт · 05.12.2026": {
    "en": "Pilot · unified product · Dec 5, 2026",
    "uz": "Pilot · yagona mahsulot · 05.12.2026"
  },
  "LOCAL ENGINEERING INTELLIGENCE": {
    "en": "LOCAL ENGINEERING INTELLIGENCE",
    "uz": "LOKAL MUHANDISLIK INTELLEKTI"
  },
  "LOCALAI объединил Local_DB, Core и Visual в одну инженерную систему. Реестры ККС и П/Н, документы и схемы, OCR, Excel, локальный AI-помощник, права доступа, резервное копирование и автономный режим. Пилот работает на станции; полный промышленный выпуск ещё проходит приёмку.": {
    "en": "LOCALAI combines the former Local_DB, Core and Visual into one engineering platform: KKS and part numbers, documents, diagrams, OCR, Excel, local AI, access controls, backups and offline mode. Pilot software is running; full production acceptance is pending.",
    "uz": "LOCALAI avvalgi Local_DB, Core va Visual modullarini yagona muhandislik tizimiga birlashtirdi: KKS va P/N, hujjatlar, sxemalar, OCR, Excel, lokal AI, ruxsatlar, zaxira nusxa va oflayn rejim. Pilot ishlamoqda; sanoat sinovlari davom etmoqda."
  },
  "Открыть проект LOCALAI ↗": {
    "en": "Explore LOCALAI ↗",
    "uz": "LOCALAI loyihasini ochish ↗"
  },
  "Инструкция пользователя · PDF ↗": {
    "en": "User guide · PDF ↗",
    "uz": "Foydalanuvchi qo‘llanmasi · PDF ↗"
  },
  "Последний коммит LOCALAI:": {
    "en": "Last LOCALAI commit:",
    "uz": "LOCALAI so‘nggi commit:"
  },
  "Руководство PDF, 6,5 МБ": {
    "en": "PDF guide, 6.5 MB",
    "uz": "PDF qo‘llanma, 6,5 MB"
  },
  "Исходники не публикуются": {
    "en": "Source code is private",
    "uz": "Manba kodi yopiq"
  },
  "РЕЕСТРЫ": {
    "en": "REGISTRIES",
    "uz": "REYESTRLAR"
  },
  "СХЕМЫ": {
    "en": "DIAGRAMS",
    "uz": "SXEMALAR"
  },
  "ОТВЕТЫ": {
    "en": "ANSWERS",
    "uz": "JAVOBLAR"
  },
  "ПРОГРАММНЫЙ ПИЛОТ · НЕ ПУБЛИЧНЫЙ СЕРВИС": {
    "en": "SOFTWARE PILOT · NOT A PUBLIC SERVICE",
    "uz": "DASTURIY PILOT · OMMAVIY SERVIS EMAS"
  },
  "Продукты и новые концепции показаны с фактическим статусом разработки. Старые Local_DB, Core и Visual объединены в LOCALAI; даты релизов не подменяются датами коммитов.": {
    "en": "Products and new concepts show their verified development stage. Local_DB, Core and Visual are now one LOCALAI product; commit dates are not release dates.",
    "uz": "Mahsulotlar va yangi g‘oyalar haqiqiy rivojlanish holati bilan ko‘rsatilgan. Local_DB, Core va Visual endi bitta LOCALAI mahsulotidir; commit sanasi reliz emas."
  },
  "Пилот · объединённая система": {
    "en": "Pilot · unified system",
    "uz": "Pilot · yagona tizim"
  },
  "Единая инженерная система вместо Local_DB, Core и Visual: реестры ККС и П/Н, Excel, документы, OCR схем, локальный ИИ, доступ по ролям и резервные копии. Пилот на ПК; промышленная приёмка продолжается.": {
    "en": "One engineering system replacing Local_DB, Core and Visual: KKS and part-number registries, Excel, documents, diagram OCR, local AI, role-based access and backups. PC pilot, production acceptance pending.",
    "uz": "Local_DB, Core va Visual o‘rniga yagona muhandislik tizimi: KKS/P-N reyestrlar, Excel, hujjatlar, OCR, lokal AI, rollar va zaxira nusxa. Kompyuterda pilot, sanoat sinovlari davom etmoqda."
  },
  "Подробная страница проекта ↗": {
    "en": "Project details ↗",
    "uz": "Loyiha tafsilotlari ↗"
  },
  "Инструкция LOCALAI · PDF (6,5 МБ) ↗": {
    "en": "LOCALAI guide · PDF (6.5 MB) ↗",
    "uz": "LOCALAI qo‘llanma · PDF (6,5 MB) ↗"
  },
  "Последний коммит main:": {
    "en": "Latest main commit:",
    "uz": "Main so‘nggi commit:"
  },
  "Код · v0.8.9-beta.2": {
    "en": "Source · v0.8.9-beta.2",
    "uz": "Kod · v0.8.9-beta.2"
  },
  "Android-инструментарий для инженерных расчётов и диагностики связи. В main: 0.8.9-beta.2, 67 расчётных инструментов, локальный архив, 11 языков. Версия 1.0 готовится отдельно для Google Play.": {
    "en": "Android engineering calculations and link diagnostics. Main branch: 0.8.9-beta.2 with 67 tools, local archive and 11 languages. Version 1.0 is being prepared for Google Play.",
    "uz": "Muhandislik hisoblari va aloqa diagnostikasi uchun Android vositasi. Main: 0.8.9-beta.2, 67 vosita, lokal arxiv, 11 til. 1.0 Google Play uchun tayyorlanmoqda."
  },
  "Политика конфиденциальности J1Calc 1.0 ↗": {
    "en": "J1Calc 1.0 privacy policy ↗",
    "uz": "J1Calc 1.0 maxfiylik siyosati ↗"
  },
  "B2B-платформа подбора промышленного оборудования: каталог КИПиА и АСУ ТП, сравнение характеристик, RFQ и учебные симуляции. Продажи и реальные серверные заказы пока не запущены.": {
    "en": "Industrial equipment sourcing platform with instrumentation catalog, comparisons, RFQ and educational simulations. Real sales and server orders are not yet live.",
    "uz": "Sanoat uskunalarini tanlash platformasi: KIPiA katalogi, solishtirish, RFQ va o‘quv simulyatsiyalari. Haqiqiy savdo va server buyurtmalari hali yo‘q."
  },
  "Временный сайт:": {
    "en": "Temporary site:",
    "uz": "Vaqtinchalik sayt:"
  },
  "ПО · прототип v0.3.0": {
    "en": "Software · prototype v0.3.0",
    "uz": "Dastur · prototip v0.3.0"
  },
  "Программный прототип локального умного дома: Flutter для Android/iOS, Orange Pi, ESP32, MQTT и синхронизация конфигурации. Испытания полного аппаратного комплекта ещё не подтверждены.": {
    "en": "Local smart-home software prototype with Flutter for Android/iOS, Orange Pi, ESP32, MQTT and configuration sync. Full hardware testing remains unconfirmed.",
    "uz": "Flutter Android/iOS, Orange Pi, ESP32, MQTT va sinxronlash bilan lokal aqlli uy prototipi. To‘liq apparat sinovi hali tasdiqlanmagan."
  },
  "Идея · ТЗ 2.0": {
    "en": "Concept · Spec 2.0",
    "uz": "G‘oya · TZ 2.0"
  },
  "Проектируемая AI-редакция для Telegram: поиск и проверка новостей, версии под разные аудитории, согласование, расписание публикаций и контроль расходов. Сейчас — спецификация, не готовый бот.": {
    "en": "Planned AI Telegram editorial workflow: source discovery, fact-checking, audience-specific drafts, review, scheduling and budgets. Currently a specification, not a live bot.",
    "uz": "Telegram uchun AI tahririyati: yangiliklarni topish va tekshirish, auditoriya uchun variantlar, tasdiqlash, jadval va xarajat. Hozir TZ, bot emas."
  },
  "Концепция локальной аналитики крипторынка: наблюдение за активами, ончейн-данными, новостями и подготовка публикаций с проверкой источников. Прогнозы и публичный сервис пока не подтверждены.": {
    "en": "Local crypto research concept tracking assets, public on-chain data and news, with reviewed publications. No live service or verified forecasts are claimed.",
    "uz": "Kripto bozor tadqiqoti konsepsiyasi: aktivlar, ochiq onchain ma’lumotlar va yangiliklar. Ommaviy servis va tasdiqlangan prognozlar yo‘q."
  },
  "В портфолио — выбранные публичные продукты и подтверждённые концепции. Внутренние рабочие инструменты и личные проекты не публикуются.": {
    "en": "The portfolio presents selected public products and documented concepts. Internal tools and personal projects are not published.",
    "uz": "Portfolioda tanlangan mahsulotlar va hujjatlashtirilgan g‘oyalar bor. Ichki va shaxsiy loyihalar e’lon qilinmaydi."
  },
  "Три инженерных направления: мобильные расчёты J1Calc, объединённая система LOCALAI и локальная автоматика Smart Home Edge.": {
    "en": "Three engineering directions: J1Calc mobile calculations, unified LOCALAI, and Smart Home Edge automation.",
    "uz": "Uch muhandislik yo‘nalishi: J1Calc hisoblari, yagona LOCALAI va Smart Home Edge avtomatikasi."
  },
  "База · документы · OCR · локальный ИИ": {
    "en": "Database · documents · OCR · local AI",
    "uz": "Baza · hujjatlar · OCR · lokal AI"
  },
  "Что развивается.": {
    "en": "In development.",
    "uz": "Rivojlanmoqda."
  },
  "Что задумано.": {
    "en": "In planning.",
    "uz": "Rejada."
  },
  "Вместо неподтверждённых дат релизов — реальные этапы. Пилот, прототип и спецификация не означают публично доступный готовый продукт.": {
    "en": "Real development stages replace unverified release dates. Pilot, prototype and specification do not imply a released product.",
    "uz": "Tasdiqlanmagan reliz sanalari o‘rniga haqiqiy bosqichlar. Pilot, prototip va TZ ommaviy tayyor mahsulot emas."
  },
  "Пилот": {
    "en": "Pilot",
    "uz": "Pilot"
  },
  "LOCALAI — единая инженерная система": {
    "en": "LOCALAI — unified engineering platform",
    "uz": "LOCALAI — yagona muhandislik tizimi"
  },
  "Объединённая система данных, документов, OCR и локального ИИ. Следующие задачи — Windows-приёмка, испытания сети и миграции рабочих данных.": {
    "en": "Unified data, documents, OCR and local AI. Next steps: Windows acceptance, network and migration testing.",
    "uz": "Ma’lumot, hujjat, OCR va lokal AI. Keyingi qadam: Windows, tarmoq va migratsiya sinovlari."
  },
  "Последний коммит:": {
    "en": "Last commit:",
    "uz": "So‘nggi commit:"
  },
  "Статус проекта ↗": {
    "en": "Project status ↗",
    "uz": "Loyiha holati ↗"
  },
  "Подготовка 1.0": {
    "en": "1.0 preparation",
    "uz": "1.0 tayyorlash"
  },
  "67 инженерных инструментов в исходниках 0.8.9-beta.2; выпуск 1.0 и проверка Google Play отделены от бета-разработки.": {
    "en": "67 engineering tools in source 0.8.9-beta.2; the 1.0 release and Google Play acceptance are separate from beta development.",
    "uz": "0.8.9-beta.2 kodida 67 muhandislik vositasi; 1.0 va Google Play sinovi betadan alohida."
  },
  "Подробнее ↗": {
    "en": "Learn more ↗",
    "uz": "Batafsil ↗"
  },
  "Каталог и RFQ-прототип. Впереди проверка серверных функций, авторизации и реальных коммерческих сценариев.": {
    "en": "Catalog and RFQ prototype. Server functions, authentication and actual commercial flows require validation.",
    "uz": "Katalog va RFQ prototipi. Server, autentifikatsiya va haqiqiy tijoriy jarayonlar tekshirilishi kerak."
  },
  "Новые идеи с утверждённым ТЗ": {
    "en": "New ideas with specifications",
    "uz": "Texnik topshiriqli yangi g‘oyalar"
  },
  "Концепции отдельно от готовых продуктов: каждая проходит проектирование и критерии приёмки.": {
    "en": "Concepts are separate from shipped products; each has a design and acceptance process.",
    "uz": "G‘oyalar tayyor mahsulotdan alohida: har biri loyihalash va qabul bosqichida."
  },
  "AI-редакция для Telegram: источники, проверка фактов, два профиля аудитории, согласование публикаций и бюджет. Пока концепция.": {
    "en": "AI Telegram editorial platform: sources, fact-checking, two audiences, approval and budgeting. Concept only.",
    "uz": "Telegram AI tahririyati: manbalar, faktlar, ikki auditoriya, tasdiqlash va budjet. Hozir g‘oya."
  },
  "Описание идеи ↗": {
    "en": "Concept details ↗",
    "uz": "G‘oya tafsilotlari ↗"
  },
  "Исследовательская система аналитики крипторынка, ончейн-метрик и новостей с проверкой выводов. Пока техническая спецификация.": {
    "en": "Crypto market research concept covering on-chain metrics, news and source review. Specification stage.",
    "uz": "Onchain ko‘rsatkichlar, yangiliklar va xulosalarni tekshiruvchi kripto tadqiqoti. Hozir TZ."
  },
  "Локальный умный дом на ESP32, Orange Pi и Flutter. Следующий шаг — испытания аппаратного комплекта и сопряжения устройств.": {
    "en": "Local smart home built with ESP32, Orange Pi and Flutter. Next: full hardware and integration testing.",
    "uz": "ESP32, Orange Pi va Flutter lokal aqlli uy. Keyingi qadam apparat va integratsiya sinovlari."
  },
  "Прототип · v0.3.0": {
    "en": "Prototype · v0.3.0",
    "uz": "Prototip · v0.3.0"
  },
  "Код · 0.8.9-beta.2": {
    "en": "Source · 0.8.9-beta.2",
    "uz": "Kod · 0.8.9-beta.2"
  }
});
