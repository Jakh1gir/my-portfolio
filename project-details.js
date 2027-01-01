/* JAKHON — verified public project dossiers, 2026-12-22. Private source links omitted. */
(() => {
"use strict";
const L=(ru,en,uz)=>({ru,en,uz});
const S=(stage,ru,en,uz)=>({stage,label:L(ru,en,uz)});
const D=(title,area,status,summary,why,features,steps,stack,release=null,url=null)=>({title,area,status,summary,why,features,steps,stack,release,url});
const projects={
secretly:D("Secretly","TELEGRAM","live",
L("Telegram-бот и мини-приложение: анонимные сообщения, тесты о дружбе и игры с друзьями. Запущен 20.12.2026.","A Telegram bot and mini app with anonymous messages, friendship quizzes and games with friends. Launched on 20.12.2026.","Telegram bot va mini ilova: anonim xabarlar, do‘stlik testlari va do‘stlar bilan o‘yinlar. 20.12.2026 da ishga tushgan."),
L("Узнать, что о вас думают друзья, и поиграть вместе, не выходя из Telegram.","Find out what friends think of you and play together without leaving Telegram.","Do‘stlaringiz siz haqingizda nima o‘ylashini bilish va Telegram’dan chiqmay birga o‘ynash."),
[L("Анонимные сообщения по личной ссылке и опросы","Anonymous messages through a personal link, and polls","Shaxsiy havola orqali anonim xabarlar va so‘rovnomalar"),
L("Готовые и свои тесты о дружбе","Ready-made and custom friendship quizzes","Tayyor va o‘zingiz tuzgan do‘stlik testlari"),
L("Игры на двоих: шахматы, шашки, морской бой, домино","Games for two: chess, checkers, battleship, dominoes","Ikki kishilik o‘yinlar: shaxmat, shashka, dengiz jangi, domino"),
L("«Мафия» и «Бункер» для компании, 8 языков","Mafia and Bunker for groups, 8 languages","Guruh uchun «Mafiya» va «Bunker», 8 til"),L("Пять игр с компьютером","Five games against the computer","Kompyuterga qarshi beshta o‘yin"),L("Новые обложки игр, портреты ролей и доски","New game covers, role portraits and boards","Yangi o‘yin muqovalari, rol portretlari va doskalar")],
[S("now","Бот открыт для всех: @OnlySecretlyBot","The bot is open to everyone: @OnlySecretlyBot","Bot hamma uchun ochiq: @OnlySecretlyBot")],
["Python","FastAPI","Telegram Mini App"]),
iestest:D("IES test","TELEGRAM / SAFETY","live",
L("Бот и мини-приложение для проверки знаний работников электростанций: техника безопасности, эксплуатация и пожарная безопасность.","A bot and mini app that tests power station staff on safety, operation and fire rules.","Elektr stansiyasi xodimlari bilimini tekshirish uchun bot va mini ilova: texnika xavfsizligi, ekspluatatsiya va yong‘in xavfsizligi."),
L("Проверять знания правил удобно и по желанию, а не только на экзамене.","Check knowledge of the rules easily and voluntarily, not only at an exam.","Qoidalarni bilishni faqat imtihonda emas, qulay va ixtiyoriy tekshirish."),
[L("Тест на 20 вопросов без ограничения времени","A 20-question test with no time limit","Vaqt cheklanmagan 20 savollik test"),
L("Блиц: 15 вопросов по 30 секунд","Blitz: 15 questions, 30 seconds each","Blits: har biriga 30 soniyadan 15 savol"),
L("Разбор ответов со ссылкой на норматив","Answer review with a reference to the regulation","Javoblar tahlili va me’yoriy hujjatga havola"),
L("Рейтинги, турниры, русский и узбекский языки","Rankings, tournaments, Russian and Uzbek","Reytinglar, turnirlar, rus va o‘zbek tillari"),L("Анализ навыков и повторение ошибок","Skill analysis and review of mistakes","Ko‘nikmalar tahlili va xatolarni takrorlash"),L("Новый вид бота и сообщения с картинками","New bot look and messages with pictures","Botning yangi ko‘rinishi va rasmli xabarlar")],
[S("now","Бот работает: @IEStestapp","The bot is live: @IEStestapp","Bot ishlayapti: @IEStestapp"),
S("next","Пополнение базы вопросов","Adding more questions","Savollar bazasini to‘ldirish")],
["Telegram Bot","Telegram Mini App"]),
iesteam:D("IES team","AI VIDEO / SAFETY","live",
L("Учебный мультсериал для работников Ташкентской ТЭС и бот, где собраны все серии. Вышло 7 серий по 3–4 минуты.","A training cartoon series for Tashkent TPP staff and a bot with every episode. Seven episodes of 3–4 minutes are out.","Toshkent IES xodimlari uchun o‘quv multserial va barcha qismlar jamlangan bot. 3–4 daqiqalik 7 qism chiqqan."),
L("Объяснять правила безопасности через знакомых героев, а не плакаты.","Explain safety rules through familiar characters instead of posters.","Xavfsizlik qoidalarini plakatlar emas, tanish qahramonlar orqali tushuntirish."),
[L("Постоянные герои: инспектор, мастер, сварщик, стажёр и другие","Regular characters: inspector, foreman, welder, trainee and others","Doimiy qahramonlar: inspektor, usta, payvandchi, stajyor va boshqalar"),
L("Озвучка на узбекском языке","Voice-over in Uzbek","O‘zbek tilidagi ovoz"),
L("Бот и мини-приложение со всеми сериями","A bot and mini app with all episodes","Barcha qismlar bilan bot va mini ilova")],
[S("now","Выходят новые серии","New episodes are coming out","Yangi qismlar chiqmoqda"),
S("next","Новые темы по охране труда","New topics on workplace safety","Mehnat muhofazasi bo‘yicha yangi mavzular"),
S("target","Ролики о том, как работает станция","Videos about how the station works","Stansiya qanday ishlashi haqida roliklar")],
["AI video","Telegram Bot","Telegram Mini App"]),
mejdunami:D("MejduNami","TELEGRAM / COUPLES","development",
L("Telegram-приложение для пар: общий план, викторина и закрытый чат. Сейчас это ранняя сборка 0.11.3 для закрытой проверки.","A Telegram app for couples: a shared plan, a quiz and a private chat. Currently early build 0.11.3 for closed testing.","Juftliklar uchun Telegram ilova: umumiy reja, viktorina va yopiq chat. Hozir yopiq sinov uchun 0.11.3 dastlabki versiya."),
L("Помочь двоим договариваться о планах и лучше узнавать друг друга.","Help two people agree on plans and get to know each other better.","Ikki kishiga rejalarni kelishish va bir-birini yaxshiroq bilishga yordam berish."),
[L("Приглашение партнёра с подтверждением","Partner invitation with confirmation","Tasdiqlash bilan juftni taklif qilish"),
L("Предложения на вечер и общий план","Evening ideas and a shared plan","Kechki takliflar va umumiy reja"),
L("Викторина и шифрованный чат, 9 языков","Quiz and encrypted chat, 9 languages","Viktorina va shifrlangan chat, 9 til")],
[S("now","Ранняя сборка 0.11.3","Early build 0.11.3","Dastlabki versiya 0.11.3"),
S("next","Завершить защиту и приёмку","Finish security work and acceptance","Himoya va qabul sinovini yakunlash"),
S("target","Открыть бота для всех; дата не объявлена","Open the bot to everyone, no date announced","Botni hammaga ochish, sana e’lon qilinmagan")],
["JavaScript","SQLite","Telegram Mini App"]),
localai:D("LOCALAI","ENGINEERING / LOCAL DATA / AI / VISION","prototype",
L("LOCALAI — единый инженерный продукт вместо Local_DB, Core и Visual. В пилотном ПО объединены реестры ККС и П/Н, документы, Excel, OCR, локальный ИИ, права доступа и резервные копии. Полная Windows-приёмка ещё продолжается.",
"LOCALAI is one engineering platform replacing the former Local_DB, Core and Visual modules. Its pilot combines KKS and part-number registries, documents, Excel, OCR, local AI, role-based access and backups. Full Windows acceptance remains ongoing.",
"LOCALAI — avvalgi Local_DB, Core va Visual modullarini birlashtirgan muhandislik tizimi. Pilotda KKS va P/N reyestrlari, hujjatlar, Excel, OCR, lokal AI, huquqlar va zaxira nusxalar mavjud. Windows sinovlari davom etmoqda."),
L("Хранить инженерные сведения в одной локальной системе и отвечать на вопросы по проверяемым источникам без обязательного облака.","Keep engineering data in one local system and support verifiable source-based answers without mandatory cloud infrastructure.","Muhandislik ma’lumotlarini bitta lokal tizimda saqlash va manbali javoblarni bulutsiz taqdim etish."),
[
L("Динамические реестры, ККС/П/Н, импорт и экспорт Excel, журнал и роли","Dynamic registries, KKS/P-N, Excel import/export, audit and roles","Dinamik reyestrlar, KKS/P-N, Excel import/eksport, audit va rollar"),
L("Документы и схемы: поиск, OCR PDF/изображений и обработка DXF","Documents and diagrams: search, PDF/image OCR and DXF processing","Hujjat va sxemalar: qidiruv, PDF/rasm OCR va DXF"),
L("Локальный AI-помощник, ответы с источниками, инженерные инструменты","Local AI assistant, evidence-backed answers and engineering tools","Lokal AI yordamchi, manbali javoblar va muhandislik vositalari"),
L("HTTPS и сетевые устройства, зашифрованные резервные копии, автономная работа","HTTPS/LAN clients, encrypted backups and offline workflows","HTTPS/LAN qurilmalar, shifrlangan nusxalar va oflayn ish")
],
[S("now","Пилот LOCALAI 1.0 на станции, активная разработка","LOCALAI 1.0 station pilot and active development","LOCALAI 1.0 stansiyada pilot va faol ishlab chiqish"),
S("next","Сквозная Windows-приёмка, обновления, восстановление и миграция","Windows end-to-end acceptance, update, restore and migration checks","Windows sinovlari, yangilash, tiklash va migratsiya"),
S("target","Релиз после проверки владельцем; дата не утверждена","Release after owner acceptance; no committed date","Egasi qabul qilganidan keyin reliz; sana belgilanmagan")],
["Python","SQLite","Svelte","OCR","Local AI"],L("Пилот · LOCALAI 1.0","Pilot · LOCALAI 1.0","Pilot · LOCALAI 1.0")),
j1calc:D("J1Calc","ANDROID / OFFLINE ENGINEERING","beta",
L("Ветка main: J1Calc 0.8.9-beta.2 с 67 инженерными инструментами, локальным архивом, диагностикой промышленных протоколов и 11 языками. Ветка 1.0 готовится для Google Play; публикация стабильного выпуска отдельно не подтверждена.",
"J1Calc main has source 0.8.9-beta.2 with 67 engineering tools, local archive, industrial protocol diagnostics and 11 languages. The 1.0 Google Play branch is in preparation; a public stable release is not independently confirmed.",
"J1Calc main manba kodi 0.8.9-beta.2: 67 muhandislik vositasi, lokal arxiv, protokol diagnostikasi va 11 til. Google Play uchun 1.0 tayyorlanmoqda; ommaviy reliz tasdiqlanmagan."),
L("Помогать инженеру рассчитывать, сохранять протоколы и проводить пользовательскую диагностику связи прямо на телефоне.","Help engineers calculate, archive reports and perform user-initiated link diagnostics on a phone.","Muhandislarga hisoblash, hisobotlarni saqlash va telefonda aloqa diagnostikasini bajarish."),
[
L("67 инструментов: электротехника, КИП, приводы, гидравлика и ВЧ-связь","67 tools for electrical, I&C, motors, hydraulics and HF links","Elektr, KIP, motor, gidravlika va HF aloqasi uchun 67 vosita"),
L("Локальный архив протоколов и справочник: 19 статей, 25 схем","Local report archive and reference: 19 articles, 25 diagrams","Lokal arxiv va qo‘llanma: 19 maqola, 25 sxema"),
L("Диагностика промышленных протоколов Ethernet и USB по запросу пользователя","User-initiated Ethernet and USB industrial protocol diagnostics","Foydalanuvchi boshlaydigan Ethernet va USB protokol diagnostikasi"),
L("11 языков, работа офлайн; политика конфиденциальности отдельно для 1.0","11 languages, offline use; separate 1.0 privacy policy","11 til, oflayn foydalanish; 1.0 uchun alohida maxfiylik siyosati")
,L("В новой версии: точнее расчёты, крупный текст и высокий контраст","In the new version: more accurate results, large text and high contrast","Yangi versiyada: aniqroq hisoblar, yirik matn va yuqori kontrast"),L("Пробная версия для телефона","Trial phone build","Telefon uchun sinov versiyasi")],
[S("now","Ветка main 0.8.9-beta.2; ветка 1.0 готовится к Play","Main 0.8.9-beta.2; 1.0 branch prepared for Play","Main 0.8.9-beta.2; 1.0 Play uchun tayyorlanmoqda"),
S("next","Подписанный AAB, UMP/AdMob и проверки Google Play","Signed AAB, UMP/AdMob and Google Play validation","Imzolangan AAB, UMP/AdMob va Google Play sinovi"),
S("target","Публичный выпуск после проверки; дата не подтверждена","Public release after verification, date not confirmed","Tekshiruvdan so‘ng ommaviy reliz, sana belgilanmagan")],
["Kotlin","Android","Offline","11 locales"],L("Код · 0.8.9-beta.2","Source · 0.8.9-beta.2","Kod · 0.8.9-beta.2")),
kipshop:D("KIPSHOP.UZ","INDUSTRIAL B2B / WEB","prototype",
L("Веб-MVP площадки промышленного оборудования: каталог КИПиА и АСУ ТП, техническое сравнение, спецификации и локальные RFQ-черновики. Реальных продаж и полной серверной обработки заказов пока нет.",
"Web MVP for an industrial equipment marketplace: instrumentation catalog, product comparison, specification drafts and local RFQ workflow. Real sales and complete server-side order handling are not live.",
"Sanoat uskunalari platformasining veb MVP versiyasi: KIPiA katalogi, taqqoslash, spetsifikatsiya va lokal RFQ. Haqiqiy savdo va server buyurtmalari hali ishga tushmagan."),
L("Соединить инженерный подбор оборудования и подготовку запроса коммерческого предложения.","Connect technical equipment selection with quote requests.","Uskuna tanlash va tijorat taklifini so‘rashni birlashtirish."),
[
L("6 направлений, 29 категорий, 213 типов — структура, а не складские остатки","6 divisions, 29 categories, 213 types — taxonomy, not inventory","6 yo‘nalish, 29 toifa, 213 tur — tasnif, ombor qoldig‘i emas"),
L("Поиск, сравнение товаров и RFQ с импортом CSV/Excel","Search, product comparison and RFQ with CSV/Excel import","Qidiruv, taqqoslash va CSV/Excel RFQ"),
L("Лаборатория учебных моделей PID, клапана и привода","Educational PID, valve and drive simulations","O‘quv PID, klapan va yuritma simulyatsiyasi"),
L("Серверные контуры подготовлены, требуются развёртывание и проверка","Backend groundwork prepared, deployment and validation remain","Server qismi tayyorlangan, ishga tushirish va tekshiruv kerak")
],
[S("now","Frontend MVP и временный демонстрационный адрес","Frontend MVP and temporary demo URL","Frontend MVP va vaqtinchalik demo manzil"),
S("next","Валидация авторизации, БД и реальных RFQ","Validate authentication, database and actual RFQs","Autentifikatsiya, baza va RFQ tekshiruvi"),
S("target","Коммерческий запуск после приёмки; дата не объявлена","Commercial launch after acceptance, no confirmed date","Qabul sinovidan so‘ng ishga tushirish, sana yo‘q")],
["HTML","CSS","JavaScript","RFQ","Supabase"],L("Frontend MVP","Frontend MVP","Frontend MVP")),
mediapilot:D("MediaPilot AI","AI / MEDIA WORKFLOW","design",
L("Проект AI-редакции Telegram-каналов. По ТЗ 2.0 планируются поиск событий, фактчекинг, версии публикаций под аудиторию, согласование, расписание и учёт расходов. Пока спецификация.",
"Telegram AI editorial concept. Specification 2.0 covers event discovery, fact-checking, audience variants, approvals, scheduling and cost monitoring. Currently a specification only.",
"Telegram AI tahririyati konsepsiyasi. TZ 2.0: hodisalarni qidirish, faktlarni tekshirish, auditoriya uchun variantlar, tasdiqlash, jadval va xarajatlar. Hozir texnik topshiriq."),
L("Сделать воспроизводимый и управляемый процесс публикаций.","Build a reproducible, controlled publishing workflow.","Nazorat qilinadigan nashr jarayonini yaratish."),
[
L("Сбор событий и проверка нескольких источников","Event discovery and multi-source fact-checking","Hodisa qidirish va bir necha manbani tekshirish"),
L("Подготовка текста и графики под аудиторию","Audience-specific copy and visuals","Auditoriya uchun matn va grafika"),
L("Ручное согласование, публикация и аналитика — в плане","Approval, posting and analytics are planned","Tasdiqlash, nashr va analitika rejada")
],
[S("now","Утверждено техническое задание 2.0 и критерии проверки","Specification 2.0 and acceptance criteria drafted","TZ 2.0 va qabul mezonlari tayyor"),
S("next","Сквозной демонстрационный сценарий для одной новости","End-to-end demo for one news story","Bitta yangilik uchun umumiy demo"),
S("target","Публичный бот после разработки и приёмки","Public bot after development and acceptance","Ishlab chiqish va sinovdan so‘ng bot")],
["AI","Telegram","Editorial"],L("Концепция · ТЗ 2.0","Concept · Spec 2.0","Konsept · TZ 2.0")),
cryptointel:D("J1 Crypto Intelligence","MARKET DATA / RESEARCH","design",
L("Исследовательская концепция локальной аналитики крипторынка по ТЗ 2.0: наблюдение за активами, публичными ончейн-данными, новостями и отраслевыми трендами. Работающий сервис и проверенные прогнозы не заявлены.",
"Local crypto market research concept under specification 2.0: assets, public on-chain metrics, news and sector trends. No live product or validated forecasts are claimed.",
"TZ 2.0 asosidagi kripto bozor tadqiqoti: aktivlar, ochiq onchain ma’lumotlar, yangiliklar va soha trendlari. Ishlaydigan servis yoki tasdiqlangan prognozlar yo‘q."),
L("Исследовать рыночные данные с контролем источников и редакционной проверкой.","Research market data with source tracking and editorial review.","Manbalarni tekshirib bozor ma’lumotlarini tadqiq qilish."),
[
L("Мониторинг рынка и общедоступных BTC/ETH-метрик — запланирован","Market and public BTC/ETH metrics monitoring planned","Bozor va ochiq BTC/ETH ko‘rsatkichlari rejada"),
L("Новости, секторные тренды и оценка исходов прогнозов — в ТЗ","News, sector trends and forecast outcome checks specified","Yangilik, trend va prognoz natijasini tekshirish TZda"),
L("Контроль публикаций через приватного Telegram-бота — план","Private Telegram approval bot planned","Telegram orqali shaxsiy tasdiqlash rejalashtirilgan")
],
[S("now","Техническое задание и аудит от 02.12.2026","Specification and audit dated Dec 2, 2026","2026-12-02 texnik topshiriq va audit"),
S("next","Прототип сквозной аналитической проверки на фиксированных данных","End-to-end analytic prototype with fixed data","Belgilangan ma’lumotlarda umumiy tahlil prototipi"),
S("target","Без обещаний доходности и даты публичного выпуска","No performance claims or public launch date","Daromad yoki ishga tushirish sanasi va’da qilinmaydi")],
["Data","On-chain","AI"],L("Концепция · ТЗ 2.0","Concept · Spec 2.0","Konsept · TZ 2.0")),
siemens:D("SiemensDoc","ENGINEERING / PLC","development",
L("Открывает бэкапы контроллеров и показывает логику в понятных схемах. Работает на своём компьютере и никуда данные не отправляет.","Opens controller backups and shows the logic as clear diagrams. It runs on your own computer and sends no data anywhere.","Kontroller zaxira nusxalarini ochib, mantiqni tushunarli sxemalarda ko‘rsatadi. O‘z kompyuteringizda ishlaydi, ma’lumotni hech qayerga yubormaydi."),
L("Быстро понять чужую программу контроллера и увидеть, что в ней изменилось.","Understand an unfamiliar controller program quickly and see what has changed.","Notanish kontroller dasturini tez tushunish va nima o‘zgarganini ko‘rish."),
[L("STEP 7, S5, S7-200 и выгрузки из TIA Portal","STEP 7, S5, S7-200 and TIA Portal exports","STEP 7, S5, S7-200 va TIA Portal eksportlari"),L("Сравнение двух бэкапов: «Было» и «Стало»","Comparing two backups: before and after","Ikki nusxani solishtirish: «Oldin» va «Keyin»"),L("Чтение S7-300/400 по сети без записи","Read-only access to S7-300/400 over the network","S7-300/400 ni tarmoq orqali faqat o‘qish"),L("Описание программы в Word","Program description in Word","Dastur tavsifi Word’da")],
[S("now","В разработке","In development","Ishlab chiqilmoqda"),S("next","Проверка на настоящем проекте","Testing on a real project","Haqiqiy loyihada tekshirish"),S("next","Проверка на настоящем контроллере","Testing on a real controller","Haqiqiy kontrollerda sinash"),S("next","Устройства из проектов TIA Portal","Devices from TIA Portal projects","TIA Portal loyihalaridagi qurilmalar")],
["C#",".NET","STEP 7"]),
nihol:D("Nihol","WEB / HEALTH","development",
L("Календарь цикла, беременность по неделям и колыбельные. Работает без интернета, записи остаются на устройстве.","A cycle calendar, pregnancy week by week and lullabies. It works offline and entries stay on the device.","Sikl kalendari, haftama-hafta homiladorlik va allalar. Internetsiz ishlaydi, yozuvlar qurilmada qoladi."),
L("Вести календарь и записи в одном месте, без отправки данных в интернет.","Keep a calendar and notes in one place without sending data online.","Kalendar va yozuvlarni internetga yubormasdan bir joyda yuritish."),
[L("Цикл, планирование и беременность","Cycle, planning and pregnancy","Sikl, rejalashtirish va homiladorlik"),L("Колыбельные с ночником","Lullabies with a night light","Tungi chiroqli allalar"),L("Восемь языков","Eight languages","Sakkiz til"),L("Приложение для Android","Android app","Android ilovasi"),L("Новые иллюстрации","New illustrations","Yangi rasmlar"),L("Пакет для Google Play","Google Play package","Google Play uchun paket")],
[S("now","В разработке","In development","Ishlab chiqilmoqda"),S("next","Режим «Малыш»: кормления и сон","Baby mode: feeding and sleep","«Chaqaloq» rejimi: ovqatlantirish va uyqu"),S("next","Проверка текстов врачом","Review of the texts by a doctor","Matnlarni shifokor tekshirishi")],
["TypeScript", "Web App"]),
zavod:D("«Заводь»","GAMES","development",
L("Стройте конвейеры на островах, соединяйте станки и решайте задачки с правилами.","Build conveyors on islands, connect machines and solve puzzles with rules.","Orollarda konveyerlar quring, dastgohlarni ulang va qoidali masalalarni yeching."),
L("Учиться логике через игру, строя свой завод.","Learn logic through play by building your own factory.","O‘z zavodini qurib, o‘yin orqali mantiqni o‘rganish."),
[L("Остров с заводом и задачки на логику","A factory island and logic puzzles","Zavodli orol va mantiqiy masalalar"),L("Подсказки, звёзды и озвучка","Hints, stars and voice prompts","Maslahatlar, yulduzlar va ovoz"),L("Первая сборка для Android","First Android build","Android uchun ilk versiya"),L("Новая графика и друзья за пройденные темы","New graphics and friends for finished topics","Yangi grafika va tugatilgan mavzular uchun do‘stlar")],
[S("now","Версия 0.11","Version 0.11","0.11 versiya"),S("next","Подготовка к Google Play","Preparing for Google Play","Google Play’ga tayyorlash"),S("next","Проверка на телефонах","Testing on phones","Telefonlarda tekshirish")],
["Godot 4.8","GDScript"]),
smena:D("«J1 Смена»","GAMES","development",
L("Распределяйте людей по вызовам, ведите расследования и проводите штурмы по клеткам.","Send your people to calls, run investigations and lead grid-based raids.","Odamlarni chaqiruvlarga taqsimlang, tergov olib boring va katakli hujumlarni boshqaring."),
L("Сюжетная игра об управлении отделом, в которой важны люди и решения.","A story-driven management game where people and decisions matter.","Odamlar va qarorlar muhim bo‘lgan, bo‘limni boshqarish haqidagi syujetli o‘yin."),
[L("Смена на карте города и расследования","Shifts on a city map and investigations","Shahar xaritasidagi smena va tergovlar"),L("Бой по клеткам, экипировка и навыки","Grid combat, gear and skills","Katakli jang, jihozlar va ko‘nikmalar"),L("История на 21 игровой день","A story lasting 21 in-game days","O‘yindagi 21 kunlik hikoya"),L("Сохранение даже посреди штурма","Saving even in the middle of a raid","Hujum o‘rtasida ham saqlash"),L("Голоса 15 персонажей и музыка","15 character voices and music","15 personaj ovozi va musiqa"),L("Экипировка видна на людях в штурме","Gear is visible on people during raids","Hujumda jihozlar odamlarda ko‘rinadi"),L("Сборка для Google Play","Google Play build","Google Play uchun versiya")],
[S("now","Версия 2.5","Version 2.5","2.5 versiya"),S("next","Английская версия с озвучкой","English version with voice-over","Ovozli inglizcha versiya"),S("next","Проверка на телефонах","Testing on phones","Telefonlarda tekshirish")],
["Godot","GDScript"]),
gorst:D("«Горсть планет»","GAMES","development",
L("Соединяйте маленькие планеты в большие и собирайте цепочки, пока хватает места на орбите.","Merge small planets into bigger ones and build chains while there is room in orbit.","Kichik sayyoralarni birlashtirib kattasini yarating va orbitada joy bor ekan, zanjir tuzing."),
L("Короткая игра на несколько свободных минут.","A short game for a few spare minutes.","Bir necha bo‘sh daqiqa uchun qisqa o‘yin."),
[L("Задание дня и звёзды","Daily challenge and stars","Kun topshirig‘i va yulduzlar"),L("Наборы планет и пауза","Planet sets and a pause","Sayyora to‘plamlari va pauza"),L("Первая сборка для Android","First Android build","Android uchun ilk versiya"),L("Три мелодии и три сохранения","Three tunes and three save slots","Uchta kuy va uchta saqlash joyi"),L("Ежедневный подарок и бесконечные цели","Daily gift and endless goals","Kunlik sovg‘a va cheksiz maqsadlar")],
[S("now","Версия 0.7","Version 0.7","0.7 versiya"),S("next","Проверка звука","Sound check","Ovozni tekshirish"),S("next","Проверка на телефонах","Testing on phones","Telefonlarda tekshirish")],
["Godot", "GDScript"]),
vecherka:D("«Вечёрка»","GAMES / WEB","development",
L("Друзья заходят в комнату по ссылке и играют вместе. Не хватает людей? Место займут боты.","Friends join a room by link and play together. Short of people? Bots take the empty seats.","Do‘stlar havola orqali xonaga kirib, birga o‘ynaydi. Odam yetmasa, o‘rnini botlar egallaydi."),
L("Собрать друзей за одной игрой, даже если все в разных местах.","Bring friends into one game, even when everyone is in a different place.","Hamma turli joyda bo‘lsa ham, do‘stlarni bitta o‘yinga yig‘ish."),
[L("«Последняя колония» с подсказками и 1380 картами","The Last Colony with hints and 1,380 cards","Maslahatlar va 1380 kartali «So‘nggi koloniya»"),L("«Кто соврал?»","Who Lied?","«Kim yolg‘on gapirdi?»"),L("Общий чат с голосовыми сообщениями","Group chat with voice messages","Ovozli xabarlar bilan umumiy chat"),L("Первая сборка для Android","First Android build","Android uchun ilk versiya"),L("Космос, остров и подлодка для выживания","Space, island and submarine survival worlds","Omon qolish uchun koinot, orol va suvosti kemasi"),L("Боты с характерами","Bots with personalities","Fe’l-atvorli botlar"),L("Новая графика: 28 картинок","New graphics: 28 pictures","Yangi grafika: 28 ta rasm")],
[S("now","Версия 0.7","Version 0.7","0.7 versiya"),S("next","Партии по 15 минут для 10–12 человек","15-minute matches for 10–12 players","10–12 kishi uchun 15 daqiqalik o‘yinlar"),S("next","Настройка сложности на живых игроках","Tuning difficulty with real players","Qiyinlikni haqiqiy o‘yinchilar bilan sozlash")],
["Node.js", "JavaScript"])
};
const metadata={
secretly:{botUrl:"https://t.me/OnlySecretlyBot"},
iestest:{botUrl:"https://t.me/IEStestapp"},
iesteam:{botUrl:"https://t.me/IESteam_app",channelUrl:"https://t.me/IESteam"},
mejdunami:{lastCommit:"2026-12-06"},
localai:{lastCommit:"2026-12-21",detailUrl:"projects/localai.html",manualUrl:"documents/LOCALAI-instrukciya.pdf"},
j1calc:{lastCommit:"2026-11-14",detailUrl:"projects/j1calc.html"},
kipshop:{lastCommit:"2026-11-04",detailUrl:"projects/kipshop.html",previewUrl:"https://kipshop.vercel.app/"},
mediapilot:{lastCommit:"2026-12-02",detailUrl:"projects/mediapilot-ai.html"},
cryptointel:{lastCommit:"2026-12-02",detailUrl:"projects/j1-crypto-intelligence.html"}
};
for(const [id,data] of Object.entries(metadata))Object.assign(projects[id],data);

const statusLabels={
live:L("Уже работает","Live","Ishlayapti"),
beta:L("Работает в бета-режиме","Working beta","Ishlaydigan beta"),
design:L("Проектирование","Design stage","Loyihalash"),
prototype:L("Программный прототип","Software prototype","Dasturiy prototip"),
development:L("В разработке","In development","Ishlab chiqilmoqda"),
planned:L("Идея / план","Concept / planned","G'oya / reja"),
active:L("Доступна услуга","Service available","Xizmat mavjud")
};
const ui={
why:L("Зачем нужен","Purpose","Maqsadi"),
what:L("Возможности","Features","Imkoniyatlar"),
road:L("План развития","Development roadmap","Rivojlanish xaritasi"),
stack:L("Технологии","Technology","Texnologiyalar"),
state:L("Состояние проекта","Project status","Loyiha holati"),
release:L("Ориентир по срокам","Schedule","Muddat"),
stageNow:L("Текущий этап","Current stage","Joriy bosqich"),
stageNext:L("Следующий этап","Next stage","Keyingi bosqich"),
stageTarget:L("План / цель","Plan / target","Reja / maqsad"),
notice:L("Пункты дорожной карты — направления работ, а не подтверждённый процент готовности. Плановые даты могут меняться.","Roadmap steps describe plans, not verified completion percentages. Target dates may change.","Bosqichlar reja bo'lib, tasdiqlangan tayyorlik foizlari emas. Sana o'zgarishi mumkin."),
contact:L("Обсудить проект","Discuss this project","Loyihani muhokama qilish"),
studio:L("Открыть страницу сервиса","Open service page","Xizmat sahifasini ochish"),
close:L("Закрыть подробности","Close details","Tafsilotlarni yopish"),
intro:L("Подробное описание проекта","Project details","Loyiha haqida batafsil"),
expand:L("Подробнее","Details","Batafsil"),
lastCommit:L("Последний коммит:","Last commit:","So‘nggi commit:"),
preview:L("Временный сайт KIPSHOP ","Temporary KIPSHOP preview ","KIPSHOP vaqtinchalik sayti "),
manual:L("Инструкция LOCALAI · PDF ","LOCALAI user guide · PDF ","LOCALAI qo‘llanmasi · PDF "),
bot:L("Открыть бота","Open the bot","Botni ochish"),
channel:L("Канал с сериями","Episode channel","Qismlar kanali"),
details:L("Страница проекта ","Project page ","Loyiha sahifasi ")
};
const dlg=document.getElementById("project-detail-dialog");
if(!dlg)return;
const content=document.getElementById("pd-content");
const closeButton=dlg.querySelector(".pd-close");
const locale=()=>["ru","en","uz"].includes(window.JakhonI18n?.current)?window.JakhonI18n.current:"ru";
const local=(value,lang=locale())=>typeof value==="string"?value:value?.[lang]||value?.ru||"";
const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
let currentId=null,openingTrigger=null;
function row(title,element,cls=""){
 const section=node("section","pd-section "+cls);section.append(node("h3","pd-section-title",title),element);return section;
}
function render(id){
 const item=projects[id];if(!item)return;
 const lang=locale();content.replaceChildren();dlg.dataset.status=item.status;
 const top=node("div","pd-heading");
 const eyebrow=node("div","pd-overline",item.area);
 const title=node("h2","pd-name",item.title);title.id="pd-title";
 const status=node("span","pd-status",local(statusLabels[item.status],lang));
 const release=item.release?node("span","pd-release",local(item.release,lang)):null;
 const stats=node("div","pd-badges");stats.append(status);if(release)stats.append(release);
  if(item.lastCommit){const stamp=node("time","pd-release",local(ui.lastCommit,lang)+" "+item.lastCommit.split("-").reverse().join("."));stamp.dateTime=item.lastCommit;stats.append(stamp);}
 top.append(eyebrow,title,stats);
 const summary=node("p","pd-intro",local(item.summary,lang));summary.id="pd-intro";
 content.append(top,summary);
 const overview=node("div","pd-columns");
 overview.append(row(local(ui.why,lang),node("p","pd-body-text",local(item.why,lang))));
 const list=node("ul","pd-features");
 item.features.forEach(x=>list.append(node("li","",local(x,lang))));
 overview.append(row(local(ui.what,lang),list));content.append(overview);
 const timeline=node("ol","pd-steps");
 item.steps.forEach((s,i)=>{
  const li=node("li","pd-step "+s.stage);
  const mark=node("span","pd-step-index",String(i+1).padStart(2,"0"));
  const copy=node("div","pd-step-copy");copy.append(node("small","pd-step-kind",local(ui["stage"+s.stage[0].toUpperCase()+s.stage.slice(1)]||ui.stageNext,lang)),node("span","pd-step-title",local(s.label,lang)));
  li.append(mark,copy);timeline.append(li);
 });
 content.append(row(local(ui.road,lang),timeline,"pd-roadmap"));
 const tech=node("div","pd-tags");item.stack.forEach(x=>tech.append(node("span","",x)));content.append(row(local(ui.stack,lang),tech));
 content.append(node("p","pd-notice",local(ui.notice,lang)));
 const actions=node("div","pd-actions");
  for(const [key,url] of [["bot",item.botUrl],["channel",item.channelUrl]])if(url){const link=node("a","pd-service",local(ui[key],lang));link.href=url;link.target="_blank";link.rel="noopener noreferrer";actions.append(link);}
 const contact=node("a","pd-contact",local(ui.contact,lang));contact.href="https://t.me/JakhonUZ";contact.target="_blank";contact.rel="noopener noreferrer";actions.append(contact);
 if(item.url){const more=node("a","pd-service",local(ui.studio,lang));more.href=item.url;actions.append(more);}
  if(item.detailUrl){const page=node("a","pd-service",local(ui.details,lang));page.href=item.detailUrl;actions.append(page);}
  if(item.manualUrl){const manual=node("a","pd-service",local(ui.manual,lang));manual.href=item.manualUrl;manual.target="_blank";manual.rel="noopener noreferrer";actions.append(manual);}
  if(item.previewUrl){const preview=node("a","pd-service",local(ui.preview,lang));preview.href=item.previewUrl;preview.target="_blank";preview.rel="noopener noreferrer";actions.append(preview);}
 content.append(actions);
 closeButton.setAttribute("aria-label",local(ui.close,lang));
 dlg.scrollTop=0;content.scrollTop=0;
}
function open(id,trigger){
 if(!Object.prototype.hasOwnProperty.call(projects,id))return;
 openingTrigger=trigger||document.activeElement;currentId=id;render(id);
 if(!dlg.open){if(typeof dlg.showModal==="function")dlg.showModal();else dlg.setAttribute("open","");}
 closeButton.focus();
}
function close(){if(typeof dlg.close==="function"&&dlg.open)dlg.close();else dlg.removeAttribute("open");if(openingTrigger?.isConnected)openingTrigger.focus();}
closeButton.addEventListener("click",close);
dlg.addEventListener("click",e=>{if(e.target===dlg)close();});
dlg.addEventListener("close",()=>{if(openingTrigger?.isConnected)openingTrigger.focus();});
document.addEventListener("jakhon:languagechange",()=>{if(dlg.open&&currentId)render(currentId);});
const all=[...document.querySelectorAll(".project-card[data-project],.upcoming-card[data-project]")];
for(const card of all){
 const id=card.dataset.project;if(!projects[id])continue;
 const title=card.querySelector("h3,h4")?.textContent?.trim()||projects[id].title;
 const button=node("button","pd-open",local(ui.expand));button.type="button";button.setAttribute("aria-label",local(ui.expand)+" — "+title);
 card.append(button);
 const activate=e=>{if(e){e.preventDefault();e.stopPropagation();}open(id,button);};
 button.addEventListener("click",activate);
 card.addEventListener("click",event=>{if(event.target.closest("a[data-seo-link],.case-live"))return;if(event.target.closest("a,button")&&event.target!==button){event.preventDefault();event.stopPropagation();open(id,button);return;} if(event.target!==button)open(id,button);});
 card.addEventListener("keydown",event=>{if(event.target!==card)return;if(event.key==="Enter"||event.key===" "){event.preventDefault();open(id,card);}});
 card.tabIndex=0;
 card.setAttribute("aria-label",title+" — "+local(ui.expand));
}
document.addEventListener("jakhon:languagechange",()=>{
 for(const card of all){const b=card.querySelector(".pd-open");if(!b)continue;b.textContent=local(ui.expand);b.setAttribute("aria-label",local(ui.expand)+" — "+(card.querySelector("h3,h4")?.textContent?.trim()||""));}
});

const masterworks=document.querySelector?.("[data-masterworks]");
const masterworkButton=masterworks?.querySelector(".mw-detail");
if(masterworkButton){
 const changeCaption=()=>{masterworkButton.textContent=local(ui.expand)+" ";};
 changeCaption();
 masterworkButton.addEventListener("click",()=>{
  const active=masterworks.querySelector(".masterworks-item.is-selected");
  const map={calc:"j1calc",database:"localai"};
  if(active&&map[active.dataset.work])open(map[active.dataset.work],masterworkButton);
 });
 document.addEventListener("jakhon:languagechange",changeCaption);
}
window.JakhonProjectDetails=Object.freeze({open:(id)=>open(id,document.activeElement),ids:Object.keys(projects)});
})();