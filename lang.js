const TR = [
  ['CareWeb — Care and clarity in every click', 'CareWeb — Hər kliklə qayğı və aydınlıq', 'CareWeb — Забота и ясность в каждом клике'],
  ['CareWeb is a browser extension that helps older adults use government and online banking websites with confidence.', 'CareWeb yaşlı insanlara dövlət və onlayn bank saytlarından əminliklə istifadə etməyə kömək edən brauzer əlavəsidir.', 'CareWeb — расширение для браузера, которое помогает пожилым людям уверенно пользоваться государственными и банковскими сайтами.'],
  ['Skip to content', 'Məzmuna keç', 'Перейти к содержимому'],
  ['Using an Android phone? Get the CareWeb app.', 'Android telefonunuz var? CareWeb tətbiqini yükləyin.', 'У вас телефон на Android? Скачайте приложение CareWeb.'],
  ['Download app', 'Tətbiqi yüklə', 'Скачать приложение'],
  ['CareWeb home', 'CareWeb ana səhifə', 'CareWeb — главная'],
  ['Menu', 'Menyu', 'Меню'],
  ['How it works', 'Necə işləyir', 'Как это работает'],
  ['Features', 'Funksiyalar', 'Возможности'],
  ['Android app', 'Android tətbiqi', 'Приложение для Android'],
  ['Try it', 'Sınayın', 'Попробовать'],
  ['Install', 'Quraşdırma', 'Установка'],
  ['Get CareWeb', 'CareWeb əldə et', 'Получить CareWeb'],
  ['Care and clarity in every click', 'Hər kliklə qayğı və aydınlıq', 'Забота и ясность в каждом клике'],
  ['CareWeb helps older adults use government and online banking websites with confidence. Bigger text, spoken pages and calm step-by-step help, so families can worry less.', 'CareWeb yaşlı insanlara dövlət və onlayn bank saytlarından əminliklə istifadə etməyə kömək edir. Böyük mətn, səsləndirilən səhifələr və sakit addım-addım dəstək sayəsində ailələr daha az narahat olur.', 'CareWeb помогает пожилым людям уверенно пользоваться государственными и банковскими сайтами. Крупный текст, озвучивание страниц и спокойная помощь по шагам — чтобы близким было меньше поводов для тревоги.'],
  ['Care and clarity in every click.', 'Hər kliklə qayğı və aydınlıq.', 'Забота и ясность в каждом клике.'],
  ['Try the live demo', 'Canlı demonu sına', 'Попробовать демо'],
  ['See how it works', 'Necə işlədiyinə bax', 'Посмотреть, как это работает'],
  ['CareWeb assistant preview', 'CareWeb köməkçisinin önbaxışı', 'Предпросмотр помощника CareWeb'],
  ['Benefits services', 'Müavinət xidmətləri', 'Услуги по пособиям'],
  ['Find and request your benefits documents online.', 'Müavinət sənədlərinizi onlayn tapın və sorğu göndərin.', 'Найдите и запросите документы о пособиях онлайн.'],
  ['Request statement', 'Çıxarış sorğusu', 'Запросить выписку'],
  ['CareWeb Assistant', 'CareWeb Köməkçi', 'Помощник CareWeb'],
  ['Increase Text Size', 'Mətn ölçüsünü böyüt', 'Увеличить размер текста'],
  ['Read Aloud', 'Səslə oxu', 'Читать вслух'],
  ['Simple Mode', 'Sadə rejim', 'Простой режим'],
  ['Step-by-Step Guide', 'Addım-addım bələdçi', 'Пошаговая подсказка'],
  ['Emergency Help', 'Təcili yardım', 'Экстренная помощь'],
  ['How CareWeb works in 4 steps', 'CareWeb 4 addımda necə işləyir', 'Как работает CareWeb: 4 шага'],
  ['Screenshot 1', 'Ekran görüntüsü 1', 'Скриншот 1'],
  ['Screenshot 2', 'Ekran görüntüsü 2', 'Скриншот 2'],
  ['Screenshot 3', 'Ekran görüntüsü 3', 'Скриншот 3'],
  ['Screenshot 4', 'Ekran görüntüsü 4', 'Скриншот 4'],
  ['Open Portal', 'Portalı açın', 'Откройте портал'],
  ['Spot CareWeb right in the browser toolbar.', 'CareWeb-i birbaşa brauzer alətlər panelində tapın.', 'Найдите CareWeb прямо на панели инструментов браузера.'],
  ['Open CareWeb for Help', 'Kömək üçün CareWeb-i açın', 'Откройте CareWeb за помощью'],
  ['Launch the assistant with clear controls.', 'Köməkçini aydın düymələrlə işə salın.', 'Запустите помощника с понятными кнопками.'],
  ['Highlight key fields like PIN code inputs with clear tips.', 'PIN kod kimi vacib sahələri aydın məsləhətlərlə vurğulayın.', 'Выделяйте важные поля, например ввод PIN-кода, с понятными подсказками.'],
  ['Safe Confirmation', 'Təhlükəsiz təsdiq', 'Безопасное подтверждение'],
  ['Verify account actions and status with confidence.', 'Hesab əməliyyatlarını və statusu əminliklə yoxlayın.', 'Проверяйте действия со счётом и их статус с уверенностью.'],
  ['Portal with CareWeb icon in the toolbar', 'Alətlər panelində CareWeb işarəsi olan portal', 'Портал со значком CareWeb на панели инструментов'],
  ['CareWeb assistant opened on a login page', 'Giriş səhifəsində açılmış CareWeb köməkçisi', 'Помощник CareWeb открыт на странице входа'],
  ['PIN code field highlighted with a tip', 'Məsləhətlə vurğulanmış PIN kod sahəsi', 'Поле PIN-кода, выделенное подсказкой'],
  ['Confirmation screen with account information', 'Hesab məlumatları olan təsdiq ekranı', 'Экран подтверждения с информацией о счёте'],
  ['Five tools, zero clutter', 'Beş alət, artıq heç nə', 'Пять инструментов, ничего лишнего'],
  ['Make text on any page larger in gentle steps, without breaking the layout.', 'İstənilən səhifədəki mətni səliqəni pozmadan yumşaq addımlarla böyüdün.', 'Увеличивайте текст на любой странице плавными шагами, не ломая вёрстку.'],
  ['Hear selected text or the main part of the page. Stop at any time.', 'Seçilmiş mətni və ya səhifənin əsas hissəsini dinləyin. İstənilən vaxt dayandırın.', 'Слушайте выделенный текст или основную часть страницы. Остановить можно в любой момент.'],
  ['Higher contrast, roomier lines and no moving distractions.', 'Daha yüksək kontrast, genişləndirilmiş sətir aralığı və diqqəti yayındıran hərəkət yoxdur.', 'Выше контраст, больше места между строками и никаких отвлекающих движений.'],
  ['Numbered highlights on forms and key buttons, with a plain tip for each.', 'Formalarda və əsas düymələrdə nömrəli vurğular, hər biri üçün sadə məsləhətlə.', 'Нумерованная подсветка форм и главных кнопок с простой подсказкой для каждой.'],
  ['One orange button with clear advice: stop, protect your PIN, and who to call.', 'Aydın məsləhətlərlə bir narıncı düymə: dayanın, PIN kodunuzu qoruyun və kimə zəng etməli olduğunuzu öyrənin.', 'Одна оранжевая кнопка с понятными советами: остановитесь, защитите PIN-код и узнайте, кому позвонить.'],
  ['CareWeb for Android', 'Android üçün CareWeb', 'CareWeb для Android'],
  ['Take CareWeb with you. The Android app brings text tools, read aloud, AI summary and step-by-step help to your phone.', 'CareWeb-i özünüzlə aparın. Android tətbiqi mətn alətlərini, səslə oxumanı, AI xülasəni və addım-addım köməyi telefonunuza gətirir.', 'Берите CareWeb с собой. Приложение для Android приносит на телефон инструменты текста, озвучивание, ИИ-пересказ и помощь по шагам.'],
  ['Download Android app (.apk)', 'Android tətbiqini yüklə (.apk)', 'Скачать приложение для Android (.apk)'],
  ['Works on Android phones. Open this page on your phone to install it directly.', 'Android telefonlarında işləyir. Birbaşa quraşdırmaq üçün bu səhifəni telefonunuzda açın.', 'Работает на телефонах Android. Откройте эту страницу на телефоне, чтобы установить приложение.'],
  ['Tap the button, then open the downloaded file to install.', 'Düyməyə toxunun, sonra quraşdırmaq üçün yüklənmiş faylı açın.', 'Нажмите кнопку, затем откройте скачанный файл, чтобы установить.'],
  ["The app is for Android phones. It can't be installed on iPhone.", 'Tətbiq Android telefonları üçündür. iPhone-a quraşdırmaq mümkün deyil.', 'Приложение предназначено для телефонов Android. На iPhone его установить нельзя.'],
  ['Tap <b>Download</b> and open the file when it finishes.', '<b>Yüklə</b> düyməsinə toxunun və yükləmə bitəndə faylı açın.', 'Нажмите <b>«Скачать»</b> и откройте файл, когда загрузка закончится.'],
  ['If Android asks, allow installs from this browser (Settings, then Install unknown apps).', 'Android soruşsa, bu brauzerdən quraşdırmağa icazə verin (Ayarlar, sonra Naməlum tətbiqləri quraşdır).', 'Если Android спросит, разрешите установку из этого браузера (Настройки, затем «Установка неизвестных приложений»).'],
  ['Tap <b>Install</b>, then open CareWeb and follow the setup. It may ask for Accessibility and “Display over other apps” permissions.', '<b>Quraşdır</b> düyməsinə toxunun, sonra CareWeb-i açın və qurulum addımlarını izləyin. “Əlçatanlıq” və “Digər tətbiqlərin üzərində göstər” icazələri istənilə bilər.', 'Нажмите <b>«Установить»</b>, затем откройте CareWeb и следуйте настройке. Приложение может запросить разрешения «Специальные возможности» и «Поверх других приложений».'],
  ['Try CareWeb right here', 'CareWeb-i elə burada sınayın', 'Попробуйте CareWeb прямо здесь'],
  ['This mini demo works without installing anything.', 'Bu mini demo heç nə quraşdırmadan işləyir.', 'Это мини-демо работает без установки.'],
  ['Demo controls', 'Demo idarəetməsi', 'Управление демо'],
  ['Smaller text', 'Mətni kiçilt', 'Уменьшить текст'],
  ['Bigger text', 'Mətni böyüt', 'Увеличить текст'],
  ['<b>Stop and breathe.</b> Never share your PIN or password. In danger, call 112. For account problems, call the number on your bank card.', '<b>Dayanın və nəfəs alın.</b> PIN kodunuzu və ya parolunuzu heç vaxt paylaşmayın. Təhlükə olduqda 112-yə zəng edin. Hesab problemlərində bank kartınızdakı nömrəyə zəng edin.', '<b>Остановитесь и вдохните.</b> Никогда не сообщайте PIN-код или пароль. Если вы в опасности, звоните 112. При проблемах со счётом звоните по номеру на банковской карте.'],
  ['Sign in to Public Services', 'Dövlət xidmətlərinə daxil olun', 'Вход в госуслуги'],
  ['Enter your details to view your benefits statement.', 'Müavinət çıxarışınıza baxmaq üçün məlumatlarınızı daxil edin.', 'Введите свои данные, чтобы посмотреть выписку о пособиях.'],
  ['PIN code', 'PIN kod', 'PIN-код'],
  ['Password', 'Parol', 'Пароль'],
  ['Enter your PIN code', 'PIN kodunuzu daxil edin', 'Введите ваш PIN-код'],
  ['Enter your password', 'Parolunuzu daxil edin', 'Введите ваш пароль'],
  ['1. Type the PIN from your ID card.', '1. Şəxsiyyət vəsiqənizdəki PIN kodu yazın.', '1. Введите PIN-код с вашего удостоверения личности.'],
  ['2. Your password stays private. Never share it.', '2. Parolunuz gizli qalır. Onu heç vaxt paylaşmayın.', '2. Ваш пароль остаётся тайной. Никому его не сообщайте.'],
  ['3. Press Log in when both fields are filled.', '3. Hər iki sahə doldurulanda “Daxil ol” düyməsinə basın.', '3. Когда оба поля заполнены, нажмите «Войти».'],
  ['Log in', 'Daxil ol', 'Войти'],
  ['A student project for an entrepreneurship course. Concept only; not affiliated with any government service.', 'Sahibkarlıq kursu üçün tələbə layihəsi. Yalnız konsepsiyadır; heç bir dövlət xidməti ilə əlaqəli deyil.', 'Студенческий проект для курса предпринимательства. Только концепция; не связан ни с одной государственной службой.'],
  ['Install in 4 steps', '4 addımda quraşdırma', 'Установка за 4 шага'],
  ['Download the extension with the button below and unzip it (right-click, Extract All).', 'Aşağıdakı düymə ilə əlavəni yükləyin və arxivi açın (sağ klik, Hamısını çıxar).', 'Скачайте расширение кнопкой ниже и распакуйте архив (правый клик, «Извлечь всё»).'],
  ['Open <code>chrome://extensions</code> (or <code>edge://extensions</code>).', 'Açın: <code>chrome://extensions</code> (və ya <code>edge://extensions</code>).', 'Откройте <code>chrome://extensions</code> (или <code>edge://extensions</code>).'],
  ['Turn on Developer mode, then choose Load unpacked.', 'Developer mode-u (Tərtibatçı rejimi) aktiv edin, sonra Load unpacked seçin.', 'Включите режим разработчика (Developer mode), затем выберите «Загрузить распакованное» (Load unpacked).'],
  ['Select the unzipped folder that directly contains <code>manifest.json</code>, then pin CareWeb to your toolbar.', 'İçində birbaşa <code>manifest.json</code> olan açılmış qovluğu seçin, sonra CareWeb-i alətlər panelinə sancın.', 'Выберите распакованную папку, в которой сразу лежит <code>manifest.json</code>, затем закрепите CareWeb на панели инструментов.'],
  ['Download extension (.zip)', 'Əlavəni yüklə (.zip)', 'Скачать расширение (.zip)'],
  ['Install on your phone', 'Telefonunuza quraşdırın', 'Установка на телефон'],
  ['Tap the button below and open the downloaded file.', 'Aşağıdakı düyməyə toxunun və yüklənmiş faylı açın.', 'Нажмите кнопку ниже и откройте скачанный файл.'],
  ['If asked, allow installs from this browser.', 'Soruşulsa, bu brauzerdən quraşdırmağa icazə verin.', 'Если спросят, разрешите установку из этого браузера.'],
  ['Tap Install, then open CareWeb.', 'Quraşdır düyməsinə toxunun, sonra CareWeb-i açın.', 'Нажмите «Установить», затем откройте CareWeb.'],
  ['The CareWeb app is for Android. On iPhone or iPad, open this page on a computer to install the Chrome or Edge extension.', 'CareWeb tətbiqi Android üçündür. iPhone və ya iPad-də Chrome və ya Edge əlavəsini quraşdırmaq üçün bu səhifəni kompüterdə açın.', 'Приложение CareWeb предназначено для Android. На iPhone или iPad откройте эту страницу на компьютере, чтобы установить расширение для Chrome или Edge.'],
  ['Links', 'Keçidlər', 'Ссылки'],
  ['Live demo', 'Canlı demo', 'Живое демо'],
];

const CODES = ['en', 'az', 'ru'];
const MAP = new Map(TR.map((row) => [row[0], row]));
const orig = new WeakMap();
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const pick = (row, lang) => row[CODES.indexOf(lang)];
const ATTRS = ['alt', 'aria-label', 'placeholder'];

function translatePage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('body *:not(script):not(style):not(svg):not(svg *)').forEach((el) => {
    let o = orig.get(el);
    if (!o) {
      const key = norm(el.innerHTML);
      o = { html: MAP.has(key) ? key : null, attrs: {} };
      ATTRS.forEach((a) => { const v = el.getAttribute(a); if (v !== null && MAP.has(norm(v))) o.attrs[a] = norm(v); });
      orig.set(el, o);
    }
    if (o.html) el.innerHTML = pick(MAP.get(o.html), lang);
    for (const a in o.attrs) el.setAttribute(a, pick(MAP.get(o.attrs[a]), lang));
  });
  const title = 'CareWeb — Care and clarity in every click';
  document.title = pick(MAP.get(title), lang);
  const meta = document.querySelector('meta[name=description]');
  meta.content = pick(MAP.get('CareWeb is a browser extension that helps older adults use government and online banking websites with confidence.'), lang);
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}

function setSiteLang(lang, save) {
  translatePage(lang);
  if (save) { try { localStorage.setItem('cwSiteLang', lang); } catch (e) { /* private mode: ignore */ } }
}
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setSiteLang(b.dataset.lang, true)));

let start = 'en';
try { start = localStorage.getItem('cwSiteLang') || ''; } catch (e) { start = ''; }
if (!CODES.includes(start)) {
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  start = CODES.includes(nav) ? nav : 'en';
}
if (start !== 'en') setSiteLang(start, false);
else document.querySelector('[data-lang=en]').setAttribute('aria-pressed', 'true');