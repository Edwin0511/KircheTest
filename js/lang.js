/* ================================================================
   LANG.JS  —  Bilingual translation system (DE / RU)
   ================================================================ */

const T = {
  de: {
    /* Header */
    'logo.primary':    'Orthodoxe Kirche Paderborn',
    'logo.sub':        'Moskauer Patriarchat',
    'nav.about':       'Über uns',
    'nav.services':    'Gottesdienste',
    'nav.gallery':     'Galerie',
    'nav.clergy':      'Geistliche',
    'nav.contact':     'Kontakt',

    /* Hero */
    'hero.eyebrow':    'Berliner Diözese · Moskauer Patriarchat',
    'hero.line1':      'Russisch Orthodoxe',
    'hero.line2':      'Kirche Paderborn',
    'hero.parish':     'Gemeinde zu Ehren der Hl. Gottesmutter-Ikone »Feodorovskaya«',
    'hero.cta1':       'Gottesdienste',
    'hero.cta2':       'Kontakt aufnehmen',
    'hero.scroll':     'Scrollen',

    /* Infobar */
    'info.1.label':    'Gottesdienste',
    'info.1.value':    'Sa & So ab 9:00 Uhr',
    'info.2.label':    'Kirche geöffnet',
    'info.2.value':    'Ab 7:30 Uhr',
    'info.3.label':    'Standort',
    'info.3.value':    'Bad Lippspringe',

    /* About */
    'about.eyebrow':   'Über unsere Gemeinde',
    'about.heading':   'Eine Heimat für orthodoxe Gläubige in Ostwestfalen',
    'about.p1':        'Unsere Gemeinde trägt den Namen »Zu Ehren der Heiligen Gottesmutter-Ikone Feodorovskaya« und gehört zur Berliner Diözese der Russisch Orthodoxen Kirche Moskauer Patriarchat, Region Ostwestfalen-Lippe.',
    'about.p2':        'Wir feiern regelmäßige Gottesdienste an Samstagen und Sonntagen sowie besondere Liturgien zu den großen kirchlichen Festtagen. Darüber hinaus spenden wir alle heiligen Sakramente: Taufe, Trauung, Totenandacht und mehr.',
    'about.p3':        'Unsere Türen stehen allen offen, die den orthodoxen Glauben suchen – unabhängig von Herkunft und Sprache. Willkommen in unserer Gemeinschaft.',
    'about.feat1':     'Russisch Orthodoxe Liturgie',
    'about.feat2':     'Alle heiligen Sakramente',
    'about.feat3':     'Berliner Diözese',
    'about.feat4':     'Kirchenchor & Gemeinschaft',
    'about.badge':     'Moskauer Patriarchat',

    /* Services */
    'services.eyebrow':  'Gottesdienste & Sakramente',
    'services.heading':  'Unser Angebot',
    'svc.1.title':       'Göttliche Liturgie',
    'svc.1.text':        'Die heilige Messe wird jeden Samstag und Sonntag ab 9:00 Uhr in Bad Lippspringe gefeiert.',
    'svc.2.title':       'Taufe (Kreschenie)',
    'svc.2.text':        'Das Sakrament der heiligen Taufe wird nach Voranmeldung gespendet.',
    'svc.3.title':       'Trauung (Wentschanije)',
    'svc.3.text':        'Orthodoxe Hochzeitszeremonien werden nach Terminvereinbarung durchgeführt.',
    'svc.4.title':       'Totenandacht (Panikhida)',
    'svc.4.text':        'Gedenk- und Totengottesdienste werden regelmäßig und auf Anfrage gehalten.',
    'svc.5.title':       'Salbung (Sobórovanie)',
    'svc.5.text':        'Das Sakrament der Krankensalbung wird nach Absprache gespendet.',
    'svc.6.title':       'Kirchliche Feiertage',
    'svc.6.text':        'Zu Ostern, Weihnachten und anderen großen Festtagen finden besondere Festliturgien statt.',
    'sched.head':        'Gottesdienstplan',
    'sched.1.day':       'Samstag',
    'sched.1.time':      'Ab 9:00 Uhr · Kirche ab 7:30 geöffnet',
    'sched.1.note':      'Vesper & Liturgie',
    'sched.2.day':       'Sonntag',
    'sched.2.time':      'Ab 9:00 Uhr · Kirche ab 7:30 geöffnet',
    'sched.2.note':      'Göttliche Liturgie',
    'sched.3.day':       'Kirchenfeste',
    'sched.3.time':      'Gesonderte Ankündigung',
    'sched.3.note':      'Bitte Priester kontaktieren',

    /* Gallery */
    'gallery.eyebrow':   'Unsere Kirche',
    'gallery.heading':   'Einblicke',
    'gallery.lead':      'Bilder aus unserem Kirchenleben und unserem Gotteshaus in Bad Lippspringe.',

    /* Clergy */
    'clergy.eyebrow':    'Unsere Geistlichen',
    'clergy.heading':    'Das Priesterkollegium',
    'cl.1.role':         'Priester',
    'cl.1.sub':          'Gemeindepriester Paderborn',
    'cl.2.role':         'Erzpriester · Kirchenvorsteher',
    'cl.2.sub':          'Leitung Diözese Ostwestfalen-Lippe',
    'cl.3.role':         'Diakon',
    'cl.3.sub':          'Diakon der Gemeinde',
    'cl.contact':        'Kontakt aufnehmen',

    /* Contact */
    'contact.eyebrow':   'Besuchen Sie uns',
    'contact.heading':   'Kontakt & Anfahrt',
    'contact.intro':     'Unsere Kirche befindet sich in Bad Lippspringe, im Herzen von Ostwestfalen-Lippe. Wir freuen uns auf Ihren Besuch.',
    'contact.addr.l':    'Adresse',
    'contact.phone1.l':  'Priester Alexander Ilin',
    'contact.phone2.l':  'Erzpriester Sergej Ilin',
    'contact.time.l':    'Gottesdienstzeiten',
    'contact.time.v':    'Samstag & Sonntag ab 9:00 Uhr',
    'contact.dio.l':     'Diözese',
    'contact.dio.v':     'Berliner Diözese · Moskauer Patriarchat',
    'contact.map.btn':   'In Google Maps öffnen',

    /* Special dates */
    'special.eyebrow':  'Besondere Zeiten',
    'special.heading':  'Feiertage & Sonderzeiten',
    'special.lead':     'Aktuelle Gottesdienstzeiten zu kirchlichen Festen und besonderen Anlässen.',
    'special.note':     'Angaben ohne Gewähr · Bei Fragen bitte Priester kontaktieren',
    'nav.special':      'Termine',

    /* Special events */
    'evt.1.name':       'Heilige Ostern',
    'evt.1.desc':       'Das höchste Fest des orthodoxen Kirchenjahres',
    'evt.1.tag1':       'Sa 23:00 · Nachtliturgie',
    'evt.1.tag2':       'So 9:00 · Festliturgie',
    'evt.2.name':       'Christi Himmelfahrt',
    'evt.2.desc':       '40 Tage nach Ostern',
    'evt.2.tag1':       'Do 9:00 · Festliturgie',
    'evt.3.name':       'Pfingsten',
    'evt.3.desc':       'Fest der Heiligen Dreifaltigkeit',
    'evt.3.tag1':       'So 9:00 · Festliturgie',
    'evt.4.name':       'Weihnachten',
    'evt.4.desc':       'Geburt Jesu Christi nach dem Julianischen Kalender',
    'evt.4.tag1':       'Mi 9:00 · Festliturgie',
    'evt.5.name':       'Taufe des Herrn',
    'evt.5.desc':       'Erscheinung des Herrn · Weihe des Wassers',
    'evt.5.tag1':       'Mo 9:00 · Festliturgie · Wasserweihe',
    'month.apr':        'Apr',
    'month.mai':        'Mai',
    'month.jun':        'Jun',
    'month.jan':        'Jan',

    /* Donations */
    'don.eyebrow':       'Unterstützen Sie uns',
    'don.heading':       'Spende für unsere Kirche',
    'don.intro':         'Ihre Spende hilft uns, die Kirche zu erhalten, Gottesdienste zu gestalten und die Gemeinschaft zu stärken.',
    'don.cite':          '2. Korinther 9:7',
    'don.card.title':    'Bankverbindung',
    'don.purpose.l':     'Verwendungszweck',
    'don.note':          'Klicken Sie auf ein Feld, um den Wert in die Zwischenablage zu kopieren.',

    /* Footer */
    'footer.brand.p':    'Russisch Orthodoxe Kirchengemeinde in Paderborn · Berliner Diözese · Moskauer Patriarchat',
    'footer.nav.h':      'Navigation',
    'footer.com.h':      'Andere Gemeinden',
    'footer.con.h':      'Kontakt',
    'footer.copy':       '© 2025 Russisch Orthodoxe Gemeinde Paderborn',
    'footer.sub':        'Berliner Diözese · Moskauer Patriarchat',
  },

  ru: {
    /* Header */
    'logo.primary':    'Православная Церковь Падерборн',
    'logo.sub':        'Московский Патриархат',
    'nav.about':       'О нас',
    'nav.services':    'Богослужения',
    'nav.gallery':     'Галерея',
    'nav.clergy':      'Духовенство',
    'nav.contact':     'Контакты',

    /* Hero */
    'hero.eyebrow':    'Берлинская Епархия · Московский Патриархат',
    'hero.line1':      'Русская Православная',
    'hero.line2':      'Церковь Падерборн',
    'hero.parish':     'Приход в честь иконы Божией Матери «Феодоровская»',
    'hero.cta1':       'Богослужения',
    'hero.cta2':       'Связаться с нами',
    'hero.scroll':     'Прокрутить',

    /* Infobar */
    'info.1.label':    'Богослужения',
    'info.1.value':    'Сб и Вс с 9:00',
    'info.2.label':    'Церковь открыта',
    'info.2.value':    'С 7:30',
    'info.3.label':    'Местонахождение',
    'info.3.value':    'Бад Липпшпринге',

    /* About */
    'about.eyebrow':   'О нашей общине',
    'about.heading':   'Духовный дом для православных в Восточной Вестфалии',
    'about.p1':        'Наш приход носит имя «В честь иконы Божией Матери Феодоровская» и входит в Берлинскую епархию Русской Православной Церкви Московского Патриархата, регион Восточная Вестфалия-Липпе.',
    'about.p2':        'Мы совершаем регулярные богослужения по субботам и воскресеньям, а также особые литургии в дни великих церковных праздников. Совершаются все святые таинства: крещение, венчание, панихида и другие.',
    'about.p3':        'Наши двери открыты для всех, кто ищет православной веры — независимо от происхождения и языка. Добро пожаловать в нашу общину.',
    'about.feat1':     'Православная Литургия',
    'about.feat2':     'Все святые таинства',
    'about.feat3':     'Берлинская Епархия',
    'about.feat4':     'Хор и братство',
    'about.badge':     'Московский Патриархат',

    /* Services */
    'services.eyebrow':  'Богослужения и Таинства',
    'services.heading':  'Наши Службы',
    'svc.1.title':       'Божественная Литургия',
    'svc.1.text':        'Святая Литургия совершается каждую субботу и воскресенье с 9:00 в Бад Липпшпринге.',
    'svc.2.title':       'Крещение',
    'svc.2.text':        'Таинство святого Крещения совершается по предварительной договорённости.',
    'svc.3.title':       'Венчание',
    'svc.3.text':        'Православные венчания проводятся по предварительной записи.',
    'svc.4.title':       'Панихида',
    'svc.4.text':        'Заупокойные службы совершаются регулярно и по запросу.',
    'svc.5.title':       'Соборование',
    'svc.5.text':        'Таинство Соборования совершается по предварительной договорённости.',
    'svc.6.title':       'Церковные праздники',
    'svc.6.text':        'На Пасху, Рождество и другие великие праздники совершаются торжественные Литургии.',
    'sched.head':        'Расписание богослужений',
    'sched.1.day':       'Суббота',
    'sched.1.time':      'С 9:00 · Церковь открыта с 7:30',
    'sched.1.note':      'Вечерня и Литургия',
    'sched.2.day':       'Воскресенье',
    'sched.2.time':      'С 9:00 · Церковь открыта с 7:30',
    'sched.2.note':      'Божественная Литургия',
    'sched.3.day':       'Праздники',
    'sched.3.time':      'По отдельному объявлению',
    'sched.3.note':      'Пожалуйста, свяжитесь со священником',

    /* Gallery */
    'gallery.eyebrow':   'Наша Церковь',
    'gallery.heading':   'Впечатления',
    'gallery.lead':      'Фотографии из нашей церковной жизни и нашего храма в Бад Липпшпринге.',

    /* Clergy */
    'clergy.eyebrow':    'Наше Духовенство',
    'clergy.heading':    'Священнослужители',
    'cl.1.role':         'Священник',
    'cl.1.sub':          'Приходской священник Падерборна',
    'cl.2.role':         'Протоиерей · Настоятель',
    'cl.2.sub':          'Руководство Восточно-Вестфальской епархии',
    'cl.3.role':         'Диакон',
    'cl.3.sub':          'Диакон общины',
    'cl.contact':        'Связаться',

    /* Contact */
    'contact.eyebrow':   'Посетите нас',
    'contact.heading':   'Контакты и Адрес',
    'contact.intro':     'Наша церковь находится в Бад Липпшпринге, в сердце Восточной Вестфалии-Липпе. Мы рады вашему визиту.',
    'contact.addr.l':    'Адрес',
    'contact.phone1.l':  'Священник Александр Ильин',
    'contact.phone2.l':  'Протоиерей Сергий Ильин',
    'contact.time.l':    'Расписание богослужений',
    'contact.time.v':    'Суббота и Воскресенье с 9:00',
    'contact.dio.l':     'Епархия',
    'contact.dio.v':     'Берлинская Епархия · Московский Патриархат',
    'contact.map.btn':   'Открыть в Google Maps',

    /* Special dates */
    'special.eyebrow':  'Особые Дни',
    'special.heading':  'Праздники и Особые Службы',
    'special.lead':     'Актуальное расписание богослужений в церковные праздники и особые дни.',
    'special.note':     'Информация может быть изменена · По вопросам обращайтесь к священнику',
    'nav.special':      'Праздники',

    /* Special events */
    'evt.1.name':       'Пасха Христова',
    'evt.1.desc':       'Главный праздник православного церковного года',
    'evt.1.tag1':       'Сб 23:00 · Ночная Литургия',
    'evt.1.tag2':       'Вс 9:00 · Праздничная Литургия',
    'evt.2.name':       'Вознесение Господне',
    'evt.2.desc':       '40-й день после Пасхи',
    'evt.2.tag1':       'Чт 9:00 · Праздничная Литургия',
    'evt.3.name':       'Троица (Пятидесятница)',
    'evt.3.desc':       'Праздник Святой Троицы',
    'evt.3.tag1':       'Вс 9:00 · Праздничная Литургия',
    'evt.4.name':       'Рождество Христово',
    'evt.4.desc':       'Рождение Христа по Юлианскому календарю',
    'evt.4.tag1':       'Ср 9:00 · Праздничная Литургия',
    'evt.5.name':       'Крещение Господне (Богоявление)',
    'evt.5.desc':       'Явление Господа · Освящение воды',
    'evt.5.tag1':       'Пн 9:00 · Праздничная Литургия · Освящение воды',
    'month.apr':        'Апр',
    'month.mai':        'Май',
    'month.jun':        'Июн',
    'month.jan':        'Янв',

    /* Donations */
    'don.eyebrow':       'Поддержите нас',
    'don.heading':       'Пожертвование для нашей Церкви',
    'don.intro':         'Ваше пожертвование помогает нам содержать церковь, проводить богослужения и укреплять общину.',
    'don.cite':          '2 Коринфянам 9:7',
    'don.card.title':    'Банковские реквизиты',
    'don.purpose.l':     'Назначение платежа',
    'don.note':          'Нажмите на поле, чтобы скопировать значение в буфер обмена.',

    /* Footer */
    'footer.brand.p':    'Русская Православная Церковная Община в Падерборне · Берлинская Епархия · Московский Патриархат',
    'footer.nav.h':      'Навигация',
    'footer.com.h':      'Другие общины',
    'footer.con.h':      'Контакты',
    'footer.copy':       '© 2025 Русская Православная Община Падерборн',
    'footer.sub':        'Берлинская Епархия · Московский Патриархат',
  }
};

let currentLang = 'de';

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = T[lang][key];
    if (val === undefined) return;
    const attr = el.getAttribute('data-i18n-attr');
    if (attr) {
      el.setAttribute(attr, val);
    } else {
      el.textContent = val;
    }
  });

  document.title = lang === 'ru'
    ? 'Русская Православная Церковь Падерборн'
    : 'Russisch Orthodoxe Kirche Paderborn';

  document.getElementById('lang-de').classList.toggle('active', lang === 'de');
  document.getElementById('lang-ru').classList.toggle('active', lang === 'ru');
}
