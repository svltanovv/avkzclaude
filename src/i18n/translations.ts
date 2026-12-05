import type { Lang } from '../utils/whatsapp'
import type { LotFeatureKey, LotStatus } from '../services/lotsService'

export interface Translations {
  nav: {
    about: string
    infrastructure: string
    masterplan: string
    constructive: string
    floorplans: string
    calculator: string
    location: string
    bookViewing: string
  }
  hero: {
    eyebrow: string
    title: string
    titleAccent: string
    subtitle: string
    ctaChoose: string
    ctaViewing: string
    ctaBooklet: string
    bookletMeta: string
    passport: Array<{ value: string; label: string }>
    cardCaption: string
    cardSubcaption: string
  }
  infra: {
    eyebrow: string
    title: string
    subtitle: string
    accessBadge: string
    cards: Array<{
      id: string
      metric: string
      title: string
      desc: string
      imageKey: 'pool' | 'banya' | 'alley' | 'playground' | 'security'
    }>
    videoEyebrow: string
    videoTitle: string
    videoSubtitle: string
    videoHighlights: string[]
    videoCtaViewing: string
    utilitiesEyebrow: string
    utilitiesTitle: string
    utilitiesSubtitle: string
    /** kicker — small label, title — big bold headline, detail — one or two lines */
    utilities: Array<{
      kicker: string
      title: string
      detail: string
    }>
  }
  masterplan: {
    eyebrow: string
    title: string
    subtitle: string
    sourceLocalNote: string
    sourceLiveNote: string
    filters: {
      all: string
      available: string
      reserved: string
      sold: string
    }
    statuses: Record<LotStatus, string>
    features: Record<LotFeatureKey, string>
    map: {
      kuldzhinka: string
      office: string
      guard: string
      guestParking: string
      street: string
      poolSaunas: string
      sportPlayground: string
      parkAlley: string
      plotShort: string
      scrollHint: string
      quickAvailable: string
    }
    detail: {
      lotPrefix: string
      totalArea: string
      livingArea: string
      terrace: string
      landArea: string
      purpose: string
      locationFeature: string
      paymentNote: string
      ctaBookLot: string
      ctaWhatsAppLot: string
      soldNote: string
      reservedNote: string
      selectPrompt: string
    }
  }
  constructive: {
    eyebrow: string
    title: string
    subtitle: string
    tabs: {
      plot: string
      structure: string
      prefinish: string
    }
    plotTitle: string
    plotItems: string[]
    structureTitle: string
    structureItems: string[]
    prefinishTitle: string
    prefinishItems: string[]
  }
  floorplans: {
    eyebrow: string
    title: string
    subtitle: string
    badge: string
    blueprintHint: string
    hidePins: string
    showPins: string
    zoomBtn: string
    legendLiving: string
    legendBedroom: string
    legendWet: string
    legendTerrace: string
    explicationTitle: string
    model3d: string
    model3dLoading: string
    model3dNote: string
    model3dPromo: string
    ctaWhatsApp: string
    ctaViewing: string
    ctaBooklet: string
  }
  calculator: {
    eyebrow: string
    title: string
    subtitle: string
    modeInstallment: string
    modeMortgage: string
    fixedSpecBadge: string
    fixedSpecValue: string
    savingsPrefix: string
    priceLabel: string
    priceHint: string
    downPaymentLabel: string
    dpShort: string
    fullPaymentBadge: string
    fixedTermLabel: string
    frequencyLabel: string
    freqEvery1: string
    freqEvery2: string
    freqEvery3: string
    paymentsUnit: string
    termYearsLabel: string
    rateLabel: string
    yearsUnit: string
    resultTitleFull: string
    resultTitleInstallment: string
    resultTitleMortgage: string
    fullPaymentTitle: string
    fullPaymentNote: string
    monthlyPayment: string
    paymentEvery1: string
    paymentEvery2: string
    paymentEvery3: string
    downPaymentAmount: string
    remainderAmount: string
    overpayment: string
    zeroOverpayment: string
    disclaimer: string
    ctaRequestSchedule: string
    ctaWhatsAppCalc: string
  }
  location: {
    eyebrow: string
    title: string
    subtitle: string
    addressLabel: string
    addressValue: string
    highlights: Array<{ value: string; label: string }>
    open2gis: string
    openYandexMaps: string
    map: {
      title: string
      village: string
      city: string
      mountains: string
      roads: { kuldzha: string; voad: string; toleBi: string; alFarabi: string }
      points: Array<{ time: string; label: string }>
      note: string
    }
    formTitle: string
    formSubtitle: string
    selectedLotLabel: string
    clearLot: string
    nameLabel: string
    namePlaceholder: string
    phoneLabel: string
    phonePlaceholder: string
    commentLabel: string
    commentPlaceholder: string
    submitBtn: string
    submittingBtn: string
    privacyNote: string
    phoneHint: string
    phoneInvalid: string
    offerBadge: string
    offerTitle: string
    offerGift: string
    offerText: string
    offerCta: string
    offerClose: string
    offerSuccess: string
    successTitle: string
    successDesc: string
    errorDesc: string
    whatsappFallback: string
  }
  footer: {
    tagline: string
    salesOffice: string
    downloadPdf: string
    rights: string
    disclaimer: string
  }
  floatingWa: {
    label: string
    aria: string
  }
  stickyBar: {
    status: string
    substatus: string
    call: string
    whatsapp: string
    request: string
    whatsappAria: string
  }
}

export const translations: Record<Lang, Translations> = {
  ru: {
    nav: {
      about: 'О городке',
      infrastructure: 'Инфраструктура',
      masterplan: 'Генплан',
      constructive: 'Конструктив',
      floorplans: 'Планировки',
      calculator: 'Калькулятор',
      location: 'Локация',
      bookViewing: 'Записаться на просмотр',
    },
    hero: {
      eyebrow: 'QZNA Development · с. Туздыбастау · Кульджинский тракт',
      title: 'Клубный коттеджный городок',
      titleAccent: 'Apple Village',
      subtitle:
        'Самый близкий к Алматы закрытый городок на 39 коттеджей. Готовый дом 157 м² с террасой 32 м², благоустроенным участком 6 соток ИЖС и круглогодичной приватной инфраструктурой.',
      ctaChoose: 'Выбрать планировку',
      ctaViewing: 'Записаться на просмотр',
      ctaBooklet: 'Скачать презентацию (PDF)',
      bookletMeta: 'Буклет проекта · PDF',
      passport: [
        { value: '39 домов', label: 'Камерный формат · 3.2 га' },
        { value: '157 м²', label: 'Дом + крытая терраса 32 м²' },
        { value: '6 соток', label: 'ИЖС · отдельный госакт' },
        { value: '0% на 1 год', label: 'Рассрочка от 30% ПВ и ипотека' },
      ],
      cardCaption: 'Приватный доступ только для жителей',
      cardSubcaption: 'Бассейн 200 м² · 2 бани · Парк-аллея 700 м',
    },
    infra: {
      eyebrow: 'Закрытая клубная территория',
      title: 'Инфраструктура курортного уровня за закрытым периметром',
      subtitle:
        'Доступ на территорию и в клубные зоны — строго по ключам резидентов. Забор 2.5 м, два КПП и круглосуточный охранник-консьерж создают тихую и безопасную среду для семьи.',
      accessBadge: 'Только для жителей по ключам · 24/7 охрана',
      cards: [
        {
          id: 'pool',
          metric: '200 м²',
          title: 'Всесезонный отапливаемый бассейн',
          desc: 'Просторная аквазона с подогревом воды, террасой с шезлонгами и панорамным видом на предгорья Заилийского Алатау.',
          imageKey: 'pool',
        },
        {
          id: 'banya',
          metric: '2 бани',
          title: 'Мужская и женская бани',
          desc: 'Раздельные мужская и женская бани с отделкой из натурального дерева и гималайской соли в шаге от дома.',
          imageKey: 'banya',
        },
        {
          id: 'alley',
          metric: '700 м',
          title: 'Прогулочная парк-аллея',
          desc: 'Озеленённая аллея с раздельными вело- и пешеходными дорожками, скамейками и вечерним освещением.',
          imageKey: 'alley',
        },
        {
          id: 'playgrounds',
          metric: 'Безопасный двор',
          title: 'Детская и спортивная площадки',
          desc: 'Игровой комплекс и спортплощадка с травмобезопасным прорезиненным покрытием, плюс 2 отдельные гостевые парковки.',
          imageKey: 'playground',
        },
        {
          id: 'security',
          metric: '2 КПП · 24/7',
          title: 'Многоуровневая безопасность',
          desc: 'Капитальный забор 2.5 м, два КПП (с Кульджинского тракта и на въезде), видеонаблюдение по периметру и консьерж 24/7.',
          imageKey: 'security',
        },
      ],
      videoEyebrow: 'Видеообзор городка',
      videoTitle: 'Посмотрите на Apple Village вживую',
      videoSubtitle:
        'Короткая прогулка по территории готового городка: архитектура коттеджей, озеленённые улицы, зона отдыха с бассейном и атмосфера тихого закрытого квартала у Алматы.',
      videoHighlights: [
        'Готовые дома и благоустроенная территория',
        'Приватный закрытый периметр с 2 КПП',
        'Всесезонный бассейн 200 м², 2 бани и аллея 700 м',
      ],
      videoCtaViewing: 'Записаться на просмотр',
      utilitiesEyebrow: 'Городской комфорт за городом',
      utilitiesTitle: 'Центральные коммуникации уже заведены в каждый дом',
      utilitiesSubtitle:
        'Никаких септиков и перебоев с напряжением — полная инженерная готовность и юридическая чистота ИЖС.',
      utilities: [
        {
          kicker: 'Вода и канализация',
          title: '«Алматы Су»',
          detail: 'Центральный городской водопровод и канализация — без скважин и септиков.',
        },
        {
          kicker: 'Магистральный газ',
          title: 'Котёл Daewoo на 300 м²',
          detail: 'Газ уже заведён в дом («Тауекел Газ»), установлен корейский котёл Daewoo с запасом мощности до 300 м².',
        },
        {
          kicker: 'Электричество 3 фазы',
          title: 'Зарядка электромобиля у дома',
          detail: '10–12 кВт на дом — хватает на домашнюю EV-зарядку. Подстанция 550 кВт и 2 резервных генератора.',
        },
        {
          kicker: 'Оптоволокно',
          title: 'Быстрый интернет в каждом доме',
          detail: 'Прямой оптический ввод: стабильная связь для работы из дома, кино в 4K и умного дома.',
        },
        {
          kicker: 'Земля ИЖС · 6 соток',
          title: 'Отдельный госакт на участок',
          detail: 'Юридически чисто: дом можно оформить в ипотеку или залог и без проблем перепродать.',
        },
      ],
    },
    masterplan: {
      eyebrow: 'Интерактивный генплан · 39 участков',
      title: 'Выберите свой коттедж на плане городка',
      subtitle:
        'Две симметричные линии коттеджей вдоль широкой внутренней аллеи с прямым выходом к бассейну и парковой зоне. Нажмите на участок, чтобы посмотреть детали и запросить цену.',
      sourceLocalNote: 'Актуальность статусов уточняйте в отделе продаж',
      sourceLiveNote: 'Статусы участков обновляются в реальном времени',
      filters: {
        all: 'Все участки',
        available: 'Свободен',
        reserved: 'Бронь',
        sold: 'Продан',
      },
      statuses: {
        available: 'Свободен',
        reserved: 'Бронь',
        sold: 'Продан',
      },
      features: {
        nearEntrance: 'Близко к главному КПП',
        nearPool: 'В 1 минуте от бассейна и бань',
        nearAlley: 'Прямой выход к парк-аллее 700 м',
        quietLine: 'Тихая жилая линия',
        mountainView: 'Открытая перспектива в сторону гор',
        cornerPlot: 'Приватный угловой участок',
      },
      map: {
        kuldzhinka: 'Кульджинский тракт',
        office: 'Офис продаж',
        guard: 'Охрана (КПП)',
        guestParking: 'Гостевой паркинг',
        street: 'Центральная улица городка',
        poolSaunas: 'Бассейн / сауны',
        sportPlayground: 'Спорт / дет. площадка',
        parkAlley: 'Прогулочная Парк-Аллея · 700 м',
        plotShort: 'уч.',
        scrollHint: 'Листайте план по горизонтали, чтобы увидеть все 39 участков',
        quickAvailable: 'Свободные коттеджи:',
      },
      detail: {
        lotPrefix: 'Коттедж №',
        totalArea: 'Площадь дома',
        livingArea: 'Все дома одинаковые',
        terrace: 'Крытая терраса',
        landArea: 'Участок',
        purpose: 'Назначение',
        locationFeature: 'Расположение',
        paymentNote: 'Доступна рассрочка 0% на 12 мес. (от 30% ПВ) и ипотека.',
        ctaBookLot: 'Записаться на просмотр участка',
        ctaWhatsAppLot: 'Узнать цену в WhatsApp',
        soldNote: 'Этот коттедж уже нашёл владельцев. Выберите свободный участок на плане или оставьте заявку на подбор.',
        reservedNote: 'Участок находится на временной брони — уточните статус или запишитесь в лист ожидания.',
        selectPrompt: 'Выберите любой участок на схеме',
      },
    },
    constructive: {
      eyebrow: 'Качество строительства и благоустройство',
      title: 'Готовый участок «под ключ» и продуманный конструктив',
      subtitle:
        'Вы получаете не просто стены, а полностью благоустроенный участок с автополивом и газоном, а предчистовую отделку мы выполняем по вашей индивидуальной планировке. Гарантия на дом — 1 год.',
      tabs: {
        plot: 'Участок «под ключ»',
        structure: 'Конструктив и фасад',
        prefinish: 'Предчистовая отделка',
      },
      plotTitle: 'Благоустроенный участок 6 соток готов к жизни с первого дня',
      plotItems: [
        'Газон, туи, сосны и можжевельник',
        'Автополив и автосвет по таймеру',
        'Крытая терраса 32 м² и зона BBQ',
        'Забор, брусчатка, парковка на 2 авто',
      ],
      structureTitle: 'Сейсмостойкий конструктив и долговечный фасад',
      structureItems: [
        'Монолитная плита и ж/б каркас',
        'Газоблок 20 см + утепление Технониколь',
        'Огнеупорный фасад ДПК — без покраски',
        'Тёплая кровля Knauf 20 см',
        'Гарантия на дом — 1 год',
      ],
      prefinishTitle: 'Предчистовая отделка под вашу планировку',
      prefinishItems: [
        'Котёл Daewoo · гарантия 5 лет',
        'Тёплый пол во всём доме',
        'Перегородки под вашу планировку',
        'Вода, канализация и электрика разведены',
      ],
    },
    floorplans: {
      eyebrow: 'Планировочные решения · 157 м² + терраса 32 м²',
      title: 'Свобода организации пространства под вашу семью',
      subtitle:
        'Перегородки толщиной 10 см возводятся в рамках включённой предчистовой отделки по выбранной вами конфигурации. Ниже — 4 реальные планировки жителей Apple Village: покрутите каждую в 3D.',
      badge: '3D-модели по чертежам · Потолки до 5 м',
      blueprintHint: 'Наведите на номер или нажмите на план для увеличения',
      hidePins: 'Скрыть метки',
      showPins: 'Показать метки',
      zoomBtn: 'Увеличить',
      legendLiving: 'Гостиная / кухня',
      legendBedroom: 'Спальни / кабинет',
      legendWet: 'Санузлы / хамам',
      legendTerrace: 'Терраса / 2-й этаж',
      explicationTitle: 'Экспликация помещений',
      model3d: '3D-модель',
      model3dLoading: 'Загружаем 3D-модель…',
      model3dNote: '3D-модель построена по рабочим чертежам этой планировки. Мебель показана условно.',
      model3dPromo: 'Ваш браузер не поддерживает 3D — показан рендер этой планировки.',
      ctaWhatsApp: 'Обсудить эту планировку в WhatsApp',
      ctaViewing: 'Записаться на просмотр',
      ctaBooklet: 'Скачать презентацию (PDF)',
    },
    calculator: {
      eyebrow: 'Условия приобретения',
      title: 'Калькулятор рассрочки 0% и ипотеки',
      subtitle:
        'Все коттеджи одинаковой площади — фиксированная стоимость зависит только от первоначального взноса: 120 млн ₸ (30%), 115 млн ₸ (50%), 112,5 млн ₸ (70%) и 110 млн ₸ при 100% оплате.',
      modeInstallment: 'Рассрочка 0% от застройщика',
      modeMortgage: 'Ипотека',
      fixedSpecBadge: 'Единый формат всех домов',
      fixedSpecValue: '157 м² жилой площади + 32 м² терраса отдельно · 6 соток ИЖС',
      savingsPrefix: 'Выгода',
      priceLabel: 'Стоимость коттеджа',
      priceHint: 'Фиксированная цена по выбранному первоначальному взносу',
      downPaymentLabel: 'Первоначальный взнос',
      dpShort: 'цена дома',
      fullPaymentBadge: 'полная оплата',
      fixedTermLabel: 'Срок рассрочки фиксирован: 1 год (12 мес.)',
      frequencyLabel: 'Периодичность платежей',
      freqEvery1: 'Каждый месяц',
      freqEvery2: 'Каждые 2 месяца',
      freqEvery3: 'Каждые 3 месяца',
      paymentsUnit: 'платежей',
      termYearsLabel: 'Срок ипотеки',
      rateLabel: 'Ориентировочная ставка',
      yearsUnit: 'лет',
      resultTitleFull: 'Условия 100% оплаты',
      resultTitleInstallment: 'Расчёт беспроцентной рассрочки',
      resultTitleMortgage: 'Ориентировочный расчёт ипотеки',
      fullPaymentTitle: 'Единоразовая оплата 100%',
      fullPaymentNote:
        'При 100% оплате действует минимальная фиксированная цена — 110 млн ₸ (выгода 10 млн ₸ относительно рассрочки с 30% ПВ). Оставьте заявку или напишите в WhatsApp для бронирования коттеджа.',
      monthlyPayment: 'Ежемесячный платёж',
      paymentEvery1: 'Ежемесячный платёж',
      paymentEvery2: 'Платёж каждые 2 месяца',
      paymentEvery3: 'Платёж каждые 3 месяца',
      downPaymentAmount: 'Первоначальный взнос',
      remainderAmount: 'Сумма остатка',
      overpayment: 'Переплата',
      zeroOverpayment: '0 ₸ (0% годовых)',
      disclaimer:
        'Расчёт носит предварительный характер и не является публичной офертой. Итоговые условия и индивидуальный график фиксируются в договоре.',
      ctaRequestSchedule: 'Получить точный расчёт',
      ctaWhatsAppCalc: 'Отправить расчёт в WhatsApp',
    },
    location: {
      eyebrow: 'Локация и показ объекта',
      title: 'Самый близкий коттеджный городок к Алматы',
      subtitle:
        'Удобный заезд с Кульджинского тракта без пробок в узких переулках. Приезжайте на индивидуальную экскурсию — покажем готовые дома, бассейн, бани и свободные участки.',
      addressLabel: 'Адрес городка',
      addressValue: 'Алматинская область, Талгарский р-н, с. Туздыбастау (въезд с Кульджинского тракта)',
      highlights: [
        { value: '5 мин', label: 'до ТРЦ Aport Mall East' },
        { value: 'Кульджинка', label: 'Прямой выезд на тракт через собственное КПП' },
        { value: 'ИЖС', label: 'Чистые документы, отдельный госакт на участок' },
      ],
      open2gis: 'Открыть в 2GIS',
      openYandexMaps: 'Открыть в Яндекс Картах',
      map: {
        title: 'Сколько ехать от Apple Village',
        village: 'Apple Village',
        city: 'Алматы',
        mountains: 'Заилийский Алатау',
        roads: { kuldzha: 'Кульджинский тракт', voad: 'ВОАД', toleBi: 'ул. Толе би', alFarabi: 'пр. Аль-Фараби' },
        points: [
          { time: '5 мин', label: 'ТРЦ Aport Mall East' },
          { time: '10 мин', label: 'Аэропорт Алматы' },
          { time: '10–15 мин', label: 'Восточная объездная (ВОАД)' },
          { time: '15 мин', label: 'ул. Толе би — по ВОАД' },
          { time: '20–25 мин', label: 'пр. Аль-Фараби' },
          { time: 'Рядом', label: 'Школы и детские сады' },
        ],
        note: 'Схема, время в пути — на автомобиле без пробок',
      },
      formTitle: 'Записаться на просмотр',
      formSubtitle: 'Оставьте контакты — менеджер отдела продаж свяжется с вами и согласует удобное время визита.',
      selectedLotLabel: 'Выбранный участок',
      clearLot: 'Убрать',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Арман',
      phoneLabel: 'Телефон или WhatsApp',
      phonePlaceholder: '+7 (777) 000-00-00',
      commentLabel: 'Комментарий или удобное время (необязательно)',
      commentPlaceholder: 'Например: интересует рассрочка 0%, хочу приехать в субботу в 14:00',
      submitBtn: 'Записаться на просмотр',
      submittingBtn: 'Отправляем заявку...',
      privacyNote: 'Нажимая кнопку, вы соглашаетесь на обработку контактных данных для связи отделом продаж QZNA Development.',
      phoneHint: 'Код +7 уже стоит — просто наберите номер, восьмёрка не нужна',
      phoneInvalid: 'Проверьте номер: нужно 10 цифр после +7',
      offerBadge: 'Только при заявке с сайта',
      offerTitle: 'Скидка 10 000 000 ₸',
      offerGift: 'Предчистовая отделка — в подарок',
      offerText: 'Оставьте заявку сейчас: закрепим подарок за вами и пригласим на просмотр.',
      offerCta: 'Получить скидку 10 млн ₸',
      offerClose: 'Закрыть',
      offerSuccess: 'Подарок закреплён за вами. Менеджер скоро позвонит.',
      successTitle: 'Заявка успешно отправлена',
      successDesc: 'Благодарим! Менеджер Apple Village скоро свяжется с вами для подтверждения просмотра.',
      errorDesc: 'Не удалось отправить форму автоматически. Вы можете сразу написать нам в WhatsApp:',
      whatsappFallback: 'Написать в WhatsApp (+7 777 586 2222)',
    },
    footer: {
      tagline: 'Клубный коттеджный городок от застройщика QZNA Development. Алматинская область, с. Туздыбастау.',
      salesOffice: 'Отдел продаж',
      downloadPdf: 'Скачать буклет (PDF)',
      rights: 'QZNA Development · КГ Apple Village',
      disclaimer: 'Информация на сайте носит ознакомительный характер и не является публичной офертой.',
    },
    floatingWa: {
      label: 'WhatsApp',
      aria: 'Написать в WhatsApp по КГ Apple Village',
    },
    stickyBar: {
      status: 'КГ Apple Village · Свободно 8 коттеджей',
      substatus: 'Рассрочка 0% от 30% ПВ · с. Туздыбастау',
      call: 'Позвонить',
      whatsapp: 'WhatsApp',
      request: 'Оставить заявку',
      whatsappAria: 'Написать в WhatsApp по КГ Apple Village',
    },
  },
  kz: {
    nav: {
      about: 'Қалашық туралы',
      infrastructure: 'Инфрақұрылым',
      masterplan: 'Бас жоспар',
      constructive: 'Конструктив',
      floorplans: 'Жоспарлау',
      calculator: 'Калькулятор',
      location: 'Орналасуы',
      bookViewing: 'Көруге жазылу',
    },
    hero: {
      eyebrow: 'QZNA Development · Тұздыбастау а. · Құлжа тас жолы',
      title: 'Клубтық коттедж қалашығы',
      titleAccent: 'Apple Village',
      subtitle:
        'Алматыға ең жақын 39 коттеджден тұратын жабық қалашық. 157 м² дайын үй, 32 м² терраса, 6 сотық ЖТҚ (ИЖС) абаттандырылған учаске және жыл бойы жұмыс істейтін жеке инфрақұрылым.',
      ctaChoose: 'Жоспарды таңдау',
      ctaViewing: 'Көруге жазылу',
      ctaBooklet: 'Таныстырылымды жүктеу (PDF)',
      bookletMeta: 'Жоба буклеті · PDF',
      passport: [
        { value: '39 үй', label: 'Камералық формат · 3.2 га' },
        { value: '157 м²', label: 'Үй + 32 м² жабық терраса' },
        { value: '6 сотық', label: 'ЖТҚ (ИЖС) · жеке мемлекеттік акт' },
        { value: '0% · 1 жыл', label: '30% бастапқы жарна және ипотека' },
      ],
      cardCaption: 'Тек тұрғындарға арналған кілтпен кіру',
      cardSubcaption: '200 м² бассейн · 2 монша · 700 м саябақ аллеясы',
    },
    infra: {
      eyebrow: 'Жабық клубтық аумақ',
      title: 'Жабық аумақтағы курорт деңгейіндегі инфрақұрылым',
      subtitle:
        'Аумаққа және клубтық аймақтарға тек тұрғындардың кілтімен кіру қарастырылған. 2.5 м қоршау, екі БӨП (КПП) және тәулік бойы күзет-консьерж отбасыңызға тыныш әрі қауіпсіз орта сыйлайды.',
      accessBadge: 'Тек тұрғындарға кілтпен · 24/7 күзет',
      cards: [
        {
          id: 'pool',
          metric: '200 м²',
          title: 'Жыл бойы жылытылатын бассейн',
          desc: 'Суы жылытылатын кең бассейн, шезлонгтары бар демалыс аймағы және Іле Алатауына панорамалық көрініс.',
          imageKey: 'pool',
        },
        {
          id: 'banya',
          metric: '2 монша',
          title: 'Ерлер және әйелдер моншасы',
          desc: 'Табиғи ағаш пен гималай тұзымен әрленген бөлек ерлер және әйелдер моншасы үйіңізден бір қадам жерде.',
          imageKey: 'banya',
        },
        {
          id: 'alley',
          metric: '700 м',
          title: 'Серуендеу саябақ-аллеясы',
          desc: 'Велосипед және жаяу жүргіншілер жолағы бөлінген жасыл аллея, орындықтар және кешкі жарықтандыру.',
          imageKey: 'alley',
        },
        {
          id: 'playgrounds',
          metric: 'Қауіпсіз аула',
          title: 'Балалар және спорт алаңдары',
          desc: 'Резеңке жабындысы бар қауіпсіз ойын және спорт алаңдары, сондай-ақ 2 бөлек қонақ автотұрағы.',
          imageKey: 'playground',
        },
        {
          id: 'security',
          metric: '2 БӨП · 24/7',
          title: 'Көпдеңгейлі қауіпсіздік',
          desc: '2.5 м қоршау, екі БӨП (Құлжа жолынан және кіреберісте), периметр бойынша бейнебақылау және 24/7 консьерж.',
          imageKey: 'security',
        },
      ],
      videoEyebrow: 'Қалашыққа бейнешолу',
      videoTitle: 'Apple Village-ді тірідей көріңіз',
      videoSubtitle:
        'Дайын қалашық аумағына қысқаша шолу: коттедждердің сәулеті, көгалдандырылған көшелер, бассейні бар демалыс аймағы және Алматы маңындағы тыныш жабық орта.',
      videoHighlights: [
        'Дайын үйлер және абаттандырылған аумақ',
        '2 БӨП бар жабық қауіпсіз периметр',
        '200 м² жылытылатын бассейн, 2 монша және 700 м аллея',
      ],
      videoCtaViewing: 'Көруге жазылу',
      utilitiesEyebrow: 'Қала сыртындағы қалалық жайлылық',
      utilitiesTitle: 'Орталық коммуникациялар әр үйге кіргізілген',
      utilitiesSubtitle:
        'Септиксіз және электр үзіліссіз — толық инженерлік дайындық және ЖТҚ (ИЖС) құжаттарының заңды тазалығы.',
      utilities: [
        {
          kicker: 'Су және кәріз',
          title: '«Алматы Су»',
          detail: 'Орталық қалалық су құбыры мен кәріз — ұңғымасыз әрі септиксіз.',
        },
        {
          kicker: 'Магистральдық газ',
          title: '300 м²-ге Daewoo қазандығы',
          detail: 'Газ үйге кіргізілген («Тәуекел Газ»), 300 м²-ге дейін қуат қоры бар корейлік Daewoo қазандығы орнатылған.',
        },
        {
          kicker: '3 фазалы электр',
          title: 'Үй жанында электромобиль қуаттау',
          detail: 'Әр үйге 10–12 кВт — үйдегі EV-қуаттағышқа жетеді. 550 кВт қосалқы станция және 2 резервтік генератор.',
        },
        {
          kicker: 'Оптикалық талшық',
          title: 'Әр үйде жылдам интернет',
          detail: 'Үйге тікелей оптикалық желі: үйден жұмыс, 4K кино және ақылды үй үшін тұрақты байланыс.',
        },
        {
          kicker: 'ЖТҚ (ИЖС) жері · 6 сотық',
          title: 'Учаскеге жеке мемлекеттік акт',
          detail: 'Заңды тұрғыдан таза: үйді ипотекаға не кепілге рәсімдеуге және оңай қайта сатуға болады.',
        },
      ],
    },
    masterplan: {
      eyebrow: 'Интерактивті бас жоспар · 39 учаске',
      title: 'Қалашық жоспарынан коттеджіңізді таңдаңыз',
      subtitle:
        'Кең орталық аллея бойымен орналасқан екі симметриялы қатар — бассейн мен саябақ аймағына тікелей шығу мүмкіндігімен. Мәлімет көру және бағасын білу үшін учаскені басыңыз.',
      sourceLocalNote: 'Учаске мәртебесін сату бөлімінен нақтылаңыз',
      sourceLiveNote: 'Учаске мәртебелері нақты уақытта жаңартылады',
      filters: {
        all: 'Барлығы',
        available: 'Бос',
        reserved: 'Бронь',
        sold: 'Сатылды',
      },
      statuses: {
        available: 'Бос',
        reserved: 'Бронь',
        sold: 'Сатылды',
      },
      features: {
        nearEntrance: 'Негізгі БӨП-ке жақын',
        nearPool: 'Бассейн мен моншаға 1 минут',
        nearAlley: '700 м саябақ-аллеясына тікелей шығу',
        quietLine: 'Тыныш тұрғын желі',
        mountainView: 'Тау бағытына ашық көрініс',
        cornerPlot: 'Жеке бұрыштық учаске',
      },
      map: {
        kuldzhinka: 'Құлжа тас жолы',
        office: 'Сату кеңсесі',
        guard: 'Күзет (БӨП)',
        guestParking: 'Қонақ тұрағы',
        street: 'Қалашықтың орталық көшесі',
        poolSaunas: 'Бассейн / монша',
        sportPlayground: 'Спорт / балалар алаңы',
        parkAlley: 'Серуендеу саябақ-аллеясы · 700 м',
        plotShort: 'уч.',
        scrollHint: 'Барлық 39 учаскені көру үшін жоспарды көлденең жылжытыңыз',
        quickAvailable: 'Бос коттедждер:',
      },
      detail: {
        lotPrefix: 'Коттедж №',
        totalArea: 'Үй ауданы',
        livingArea: 'Барлық үйлер бірдей',
        terrace: 'Жабық терраса',
        landArea: 'Учаске',
        purpose: 'Мақсаты',
        locationFeature: 'Орналасуы',
        paymentNote: '12 айға 0% бөліп төлеу (30% бастапқы жарна) және ипотека қолжетімді.',
        ctaBookLot: 'Осы учаскені көруге жазылу',
        ctaWhatsAppLot: 'Бағасын WhatsApp-тан білу',
        soldNote: 'Бұл коттедж сатылып кеткен. Жоспардан бос учаскені таңдаңыз немесе іріктеуге өтінім қалдырыңыз.',
        reservedNote: 'Учаске уақытша броньда — мәртебесін нақтылаңыз немесе күту тізіміне жазылыңыз.',
        selectPrompt: 'Схемадан кез келген учаскені таңдаңыз',
      },
    },
    constructive: {
      eyebrow: 'Құрылыс сапасы және абаттандыру',
      title: '«Кілтке дайын» учаске және ойластырылған конструктив',
      subtitle:
        'Сіз тек қабырға емес, автосуаруы мен көгалы бар толық абаттандырылған учаске аласыз, ал тазалау алдындағы әрлеуді сіздің жоспарлауыңыз бойынша жасаймыз. Үйге кепілдік — 1 жыл.',
      tabs: {
        plot: '«Кілтке дайын» учаске',
        structure: 'Конструктив және қасбет',
        prefinish: 'Тазалау алдындағы әрлеу',
      },
      plotTitle: '6 сотық абаттандырылған учаске алғашқы күннен өмір сүруге дайын',
      plotItems: [
        'Көгал, туя, қарағай және арша',
        'Таймермен автосуару және автожарық',
        '32 м² жабық терраса және BBQ аймағы',
        'Қоршау, брусчатка, 2 көлікке тұрақ',
      ],
      structureTitle: 'Сейсмикалық берік конструктив және төзімді қасбет',
      structureItems: [
        'Монолитті плита және т/б қаңқа',
        '20 см газоблок + Технониколь жылытқышы',
        'Отқа төзімді ДПК қасбет — бояусыз',
        'Knauf 20 см жылы шатыр',
        'Үйге кепілдік — 1 жыл',
      ],
      prefinishTitle: 'Сіздің жоспарлауыңызға сай тазалау алдындағы әрлеу',
      prefinishItems: [
        'Daewoo қазандығы · 5 жыл кепілдік',
        'Бүкіл үйде жылы еден',
        'Жоспарлауыңызға сай қалқалар',
        'Су, кәріз және электр тартылған',
      ],
    },
    floorplans: {
      eyebrow: 'Жоспарлау шешімдері · 157 м² + терраса 32 м²',
      title: 'Отбасыңызға лайық кеңістікті еркін ұйымдастыру',
      subtitle:
        '10 см ішкі қалқалар бағаға кіретін тазалау алдындағы әрлеу аясында сіздің таңдауыңыз бойынша салынады. Төменде Apple Village тұрғындарының 4 нақты жоспары — әрқайсысын 3D-де айналдырып көріңіз.',
      badge: 'Сызбалар бойынша 3D-модельдер · Төбесі 5 м-ге дейін',
      blueprintHint: 'Нөмірге апарыңыз немесе үлкейту үшін басыңыз',
      hidePins: 'Белгілерді жасыру',
      showPins: 'Белгілерді көрсету',
      zoomBtn: 'Үлкейту',
      legendLiving: 'Қонақ бөлме / ас үй',
      legendBedroom: 'Жатын бөлмелер / кабинет',
      legendWet: 'Санузелдер / хамам',
      legendTerrace: 'Терраса / 2-қабат',
      explicationTitle: 'Бөлмелер экспликациясы',
      model3d: '3D-модель',
      model3dLoading: '3D-модель жүктелуде…',
      model3dNote: '3D-модель осы жоспардың жұмыс сызбалары бойынша жасалған. Жиһаз шартты түрде көрсетілген.',
      model3dPromo: 'Браузеріңіз 3D-ны қолдамайды — осы жоспардың рендері көрсетілген.',
      ctaWhatsApp: 'Осы жоспарлауды WhatsApp-та талқылау',
      ctaViewing: 'Көруге жазылу',
      ctaBooklet: 'Таныстырылымды жүктеу (PDF)',
    },
    calculator: {
      eyebrow: 'Сатып алу шарттары',
      title: '0% бөліп төлеу және ипотека калькуляторы',
      subtitle:
        'Барлық коттедждердің ауданы бірдей — бекітілген баға тек бастапқы жарнаға байланысты: 120 млн ₸ (30%), 115 млн ₸ (50%), 112,5 млн ₸ (70%) және 100% төлемде 110 млн ₸.',
      modeInstallment: 'Құрылыс салушыдан 0% бөліп төлеу',
      modeMortgage: 'Ипотека',
      fixedSpecBadge: 'Барлық үйлердің бірыңғай форматы',
      fixedSpecValue: '157 м² тұрғын аудан + бөлек 32 м² терраса · 6 сотық ЖТҚ (ИЖС)',
      savingsPrefix: 'Үнемдеу',
      priceLabel: 'Коттедж құны',
      priceHint: 'Таңдалған бастапқы жарна бойынша бекітілген баға',
      downPaymentLabel: 'Бастапқы жарна',
      dpShort: 'үй бағасы',
      fullPaymentBadge: 'толық төлем',
      fixedTermLabel: 'Бөліп төлеу мерзімі: 1 жыл (12 ай)',
      frequencyLabel: 'Төлем кезеңділігі',
      freqEvery1: 'Ай сайын',
      freqEvery2: 'Әр 2 ай сайын',
      freqEvery3: 'Әр 3 ай сайын',
      paymentsUnit: 'төлем',
      termYearsLabel: 'Ипотека мерзімі',
      rateLabel: 'Шамамен мөлшерлеме',
      yearsUnit: 'жыл',
      resultTitleFull: '100% төлем шарттары',
      resultTitleInstallment: 'Пайызсыз бөліп төлеу есебі',
      resultTitleMortgage: 'Ипотеканың алдын ала есебі',
      fullPaymentTitle: 'Біржолғы 100% төлем',
      fullPaymentNote:
        '100% төлем кезінде ең тиімді бекітілген баға — 110 млн ₸ (30% бөліп төлеумен салыстырғанда 10 млн ₸ үнемдеу). Коттеджді брондау үшін өтінім қалдырыңыз немесе WhatsApp-қа жазыңыз.',
      monthlyPayment: 'Ай сайынғы төлем',
      paymentEvery1: 'Ай сайынғы төлем',
      paymentEvery2: 'Әр 2 ай сайынғы төлем',
      paymentEvery3: 'Әр 3 ай сайынғы төлем',
      downPaymentAmount: 'Бастапқы жарна',
      remainderAmount: 'Қалдық сомасы',
      overpayment: 'Артық төлем',
      zeroOverpayment: '0 ₸ (0% жылдық)',
      disclaimer:
        'Есептеу алдын ала сипатта болады және жария оферта болып табылмайды. Нақты шарттар шартта бекітіледі.',
      ctaRequestSchedule: 'Нақты есеп алу',
      ctaWhatsAppCalc: 'Есепті WhatsApp-қа жіберу',
    },
    location: {
      eyebrow: 'Орналасуы және нысанды көру',
      title: 'Алматыға ең жақын коттедж қалашығы',
      subtitle:
        'Құлжа тас жолынан тікелей әрі ыңғайлы кіру. Жеке экскурсияға келіңіз — дайын үйлерді, бассейнді, моншаларды және бос учаскелерді көрсетеміз.',
      addressLabel: 'Қалашық мекенжайы',
      addressValue: 'Алматы облысы, Талғар ауданы, Тұздыбастау ауылы (Құлжа тас жолынан кіру)',
      highlights: [
        { value: '5 мин', label: 'Aport Mall East сауда орталығына дейін' },
        { value: 'Құлжа жолы', label: 'Өз БӨП арқылы тас жолға тікелей шығу' },
        { value: 'ЖТҚ (ИЖС)', label: 'Таза құжаттар, әр учаскеге жеке мемлекеттік акт' },
      ],
      open2gis: '2GIS-те ашу',
      openYandexMaps: 'Яндекс Карталарда ашу',
      map: {
        title: 'Apple Village-тен жол уақыты',
        village: 'Apple Village',
        city: 'Алматы',
        mountains: 'Іле Алатауы',
        roads: { kuldzha: 'Құлжа тас жолы', voad: 'ВОАД', toleBi: 'Төле би к-сі', alFarabi: 'Әл-Фараби д-лы' },
        points: [
          { time: '5 мин', label: 'Aport Mall East СО' },
          { time: '10 мин', label: 'Алматы әуежайы' },
          { time: '10–15 мин', label: 'Шығыс айналма жолы (ВОАД)' },
          { time: '15 мин', label: 'Төле би к-сі — ВОАД арқылы' },
          { time: '20–25 мин', label: 'Әл-Фараби даңғылы' },
          { time: 'Жақын', label: 'Мектептер мен балабақшалар' },
        ],
        note: 'Сызба, жол уақыты — кептеліссіз көлікпен',
      },
      formTitle: 'Көруге жазылу',
      formSubtitle: 'Байланыс деректеріңізді қалдырыңыз — сату бөлімінің менеджері хабарласып, ыңғайлы уақытты келіседі.',
      selectedLotLabel: 'Таңдалған учаске',
      clearLot: 'Өшіру',
      nameLabel: 'Атыңыз',
      namePlaceholder: 'Мысалы, Арман',
      phoneLabel: 'Телефон немесе WhatsApp',
      phonePlaceholder: '+7 (777) 000-00-00',
      commentLabel: 'Түсініктеме немесе ыңғайлы уақыт (міндетті емес)',
      commentPlaceholder: 'Мысалы: 0% бөліп төлеу қызықтырады, сенбі күні 14:00-де келгім келеді',
      submitBtn: 'Көруге жазылу',
      submittingBtn: 'Өтінім жіберілуде...',
      privacyNote: 'Түймені басу арқылы QZNA Development сату бөлімімен байланыс үшін деректерді өңдеуге келісесіз.',
      phoneHint: '+7 коды тұр — нөмірді тере беріңіз, 8 керек емес',
      phoneInvalid: 'Нөмірді тексеріңіз: +7-ден кейін 10 сан болуы керек',
      offerBadge: 'Тек сайттағы өтінім бойынша',
      offerTitle: '10 000 000 ₸ жеңілдік',
      offerGift: 'Тазалау алдындағы әрлеу — сыйлыққа',
      offerText: 'Өтінімді қазір қалдырыңыз: сыйлықты сізге бекітіп, көруге шақырамыз.',
      offerCta: '10 млн ₸ жеңілдік алу',
      offerClose: 'Жабу',
      offerSuccess: 'Сыйлық сізге бекітілді. Менеджер жақында хабарласады.',
      successTitle: 'Өтінім сәтті жіберілді',
      successDesc: 'Рахмет! Apple Village менеджері жақын арада сізбен хабарласып, көру уақытын нақтылайды.',
      errorDesc: 'Өтінімді автоматты түрде жіберу мүмкін болмады. Бізге бірден WhatsApp арқылы жаза аласыз:',
      whatsappFallback: 'WhatsApp-қа жазу (+7 777 586 2222)',
    },
    footer: {
      tagline: 'QZNA Development құрылыс салушысының клубтық коттедж қалашығы. Алматы облысы, Тұздыбастау а.',
      salesOffice: 'Сату бөлімі',
      downloadPdf: 'Буклетті жүктеу (PDF)',
      rights: 'QZNA Development · КГ Apple Village',
      disclaimer: 'Сайттағы ақпарат таныстыру сипатында берілген және жария оферта болып табылмайды.',
    },
    floatingWa: {
      label: 'WhatsApp',
      aria: 'Apple Village бойынша WhatsApp-қа жазу',
    },
    stickyBar: {
      status: 'Apple Village · 8 бос коттедж бар',
      substatus: '30% ПВ-дан 0% бөліп төлеу · Тұздыбастау а.',
      call: 'Қоңырау шалу',
      whatsapp: 'WhatsApp',
      request: 'Өтінім қалдыру',
      whatsappAria: 'Apple Village бойынша WhatsApp-қа жазу',
    },
  },
}
