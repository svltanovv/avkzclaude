export type RoomZone = 'living' | 'bedroom' | 'wet' | 'utility' | 'terrace' | 'mezzanine'

export interface BlueprintRoom {
  id: string
  nameRu: string
  nameKz: string
  area: string
  zone: RoomZone
  x: number
  y: number
  w: number
  h: number
  dashed?: boolean
}

export interface FloorplanVariant {
  id: string
  tabRu: string
  tabKz: string
  titleRu: string
  titleKz: string
  badgeRu: string
  badgeKz: string
  summaryRu: string
  summaryKz: string
  totalAreaLabel: string
  bedroomsRu: string
  bedroomsKz: string
  bathroomsRu: string
  bathroomsKz: string
  highlightsRu: string[]
  highlightsKz: string[]
  rooms: BlueprintRoom[]
}

/**
 * 4 real Apple Village architectural layout options extracted from client design projects.
 * All layouts fit inside the standard Apple Village cottage footprint (169 m² total / ~153–161 m² net interior + 32 m² covered terrace, ceilings up to 5.0 m).
 */
export const FLOORPLAN_VARIANTS: FloorplanVariant[] = [
  {
    id: 'hammam-office',
    tabRu: 'С хамамом и кабинетом',
    tabKz: 'Хамам және кабинетпен',
    titleRu: '3 спальни, кухня-студия 59.5 м², кабинет и личный хамам',
    titleKz: '3 жатын бөлме, 59.5 м² ас үй-студия, кабинет және жеке хамам',
    badgeRu: 'Реальный проект · 154.7 м² + терраса 32 м²',
    badgeKz: 'Нақты жоба · 154.7 м² + терраса 32 м²',
    summaryRu:
      'Максимально открытая кухня-гостиная с электрокамином, три полноценные спальни, отдельный тихий кабинет для работы и собственный хамам.',
    summaryKz:
      'Электрокамині бар кең ас үй-қонақ бөлме, үш толық жатын бөлме, жұмысқа арналған бөлек кабинет және жеке хамам.',
    totalAreaLabel: '154.7 м²',
    bedroomsRu: '3 спальни + кабинет',
    bedroomsKz: '3 жатын бөлме + кабинет',
    bathroomsRu: '2 с/у + хамам',
    bathroomsKz: '2 жуынатын бөлме + хамам',
    highlightsRu: [
      'Кухня-студия 59.5 м² с потолками до 5 м и выходом на террасу',
      'Личный хамам 2.7 м² рядом с основным санузлом 8.9 м²',
      'Отдельный кабинет 10.7 м² и встроенные ниши под шкафы',
    ],
    highlightsKz: [
      'Төбесі 5 м-ге дейінгі 59.5 м² ас үй-студия және террасаға шығу',
      '8.9 м² негізгі жуынатын бөлменің жанында 2.7 м² жеке хамам',
      '10.7 м² бөлек кабинет және кіріктірілген шкаф орындары',
    ],
    rooms: [
      { id: 'sp1', nameRu: 'Спальня №1', nameKz: 'Жатын бөлме №1', area: '22.6 м²', zone: 'bedroom', x: 24, y: 20, w: 170, h: 120 },
      { id: 'kitchen', nameRu: 'Кухня-студия', nameKz: 'Ас үй-студия', area: '59.5 м²', zone: 'living', x: 194, y: 20, w: 268, h: 196 },
      { id: 'terrace', nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', x: 462, y: 20, w: 154, h: 196, dashed: true },
      { id: 'hammam', nameRu: 'Хамам', nameKz: 'Хамам', area: '2.7 м²', zone: 'wet', x: 24, y: 140, w: 66, h: 76 },
      { id: 'bath2', nameRu: 'Санузел №2', nameKz: 'Жуынатын бөлме №2', area: '8.9 м²', zone: 'wet', x: 90, y: 140, w: 104, h: 76 },
      { id: 'office', nameRu: 'Кабинет', nameKz: 'Кабинет', area: '10.7 м²', zone: 'bedroom', x: 24, y: 216, w: 112, h: 102 },
      { id: 'bath1', nameRu: 'Санузел №1', nameKz: 'Жуынатын бөлме №1', area: '4.0 м²', zone: 'wet', x: 136, y: 216, w: 58, h: 102 },
      { id: 'boiler', nameRu: 'Котельная', nameKz: 'Қазандық', area: '4.1 м²', zone: 'utility', x: 24, y: 318, w: 112, h: 74 },
      { id: 'entry', nameRu: 'Прихожая', nameKz: 'Кіреберіс', area: '4.5 м²', zone: 'utility', x: 194, y: 216, w: 82, h: 116 },
      { id: 'teen', nameRu: 'Комната подростка', nameKz: 'Жасөспірім бөлмесі', area: '19.4 м²', zone: 'bedroom', x: 276, y: 216, w: 170, h: 176 },
      { id: 'sp2', nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', area: '18.3 м²', zone: 'bedroom', x: 446, y: 216, w: 170, h: 176 },
    ],
  },
  {
    id: 'family-laundry',
    tabRu: '3 спальни + постирочная',
    tabKz: '3 жатын бөлме + кір жуатын',
    titleRu: 'Семейная классика: кухня с островом, 3 санузла, гардероб и постирочная',
    titleKz: 'Отбасылық классика: аралы бар ас үй, 3 санузел, киім бөлмесі және кір жуатын бөлме',
    badgeRu: 'Реальный проект · 161.1 м² + терраса 32 м²',
    badgeKz: 'Нақты жоба · 161.1 м² + терраса 32 м²',
    summaryRu:
      'Идеальная эргономика для большой семьи: разделённые кухня 24 м² и гостиная 21.9 м², мастер-спальня с гардеробной, вторая спальня со своей душевой и отдельная постирочная.',
    summaryKz:
      'Үлкен отбасы үшін мінсіз эргономика: бөлінген 24 м² ас үй мен 21.9 м² қонақ бөлме, киім бөлмесі бар мастер-жатын бөлме, жеке душы бар спальня және бөлек кір жуатын бөлме.',
    totalAreaLabel: '161.1 м²',
    bedroomsRu: '3 спальни + гардероб',
    bedroomsKz: '3 жатын бөлме + гардероб',
    bathroomsRu: '3 санузла + постирочная',
    bathroomsKz: '3 санузел + кір жуатын',
    highlightsRu: [
      'Кухня 24.0 м² с островом + просторный холл-столовая 33.1 м²',
      'Три санузла: ванная 6.9 м², душевая 5.2 м² при спальне и гостевой с/у 3.6 м²',
      'Гардеробная 6.7 м² при мастер-спальне и отдельная постирочная 4.0 м²',
    ],
    highlightsKz: [
      'Аралы бар 24.0 м² ас үй + кең 33.1 м² холл-асхана',
      'Үш санузел: 6.9 м² ванна, жатын бөлме жанындағы 5.2 м² душ және 3.6 м² қонақ с/у',
      'Мастер-жатын бөлмедегі 6.7 м² киім бөлмесі және 4.0 м² бөлек кір жуатын бөлме',
    ],
    rooms: [
      { id: 'wardrobe', nameRu: 'Гардеробная', nameKz: 'Киім бөлмесі', area: '6.7 м²', zone: 'utility', x: 24, y: 20, w: 66, h: 120 },
      { id: 'room2', nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', area: '17.7 м²', zone: 'bedroom', x: 90, y: 20, w: 120, h: 120 },
      { id: 'kitchen', nameRu: 'Кухня с островом', nameKz: 'Ас үй (аралмен)', area: '24.0 м²', zone: 'living', x: 210, y: 20, w: 252, h: 108 },
      { id: 'hall', nameRu: 'Холл-столовая', nameKz: 'Холл-асхана', area: '33.1 м²', zone: 'living', x: 210, y: 128, w: 252, h: 102 },
      { id: 'terrace', nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', x: 462, y: 20, w: 154, h: 210, dashed: true },
      { id: 'bath', nameRu: 'Ванная', nameKz: 'Ванна', area: '6.9 м²', zone: 'wet', x: 24, y: 140, w: 106, h: 78 },
      { id: 'wc', nameRu: 'Малый с/у', nameKz: 'Кіші с/у', area: '3.6 м²', zone: 'wet', x: 130, y: 140, w: 80, h: 78 },
      { id: 'room1', nameRu: 'Комната №1', nameKz: 'Бөлме №1', area: '11.9 м²', zone: 'bedroom', x: 24, y: 218, w: 106, h: 106 },
      { id: 'laundry', nameRu: 'Постирочная', nameKz: 'Кір жуатын', area: '4.0 м²', zone: 'utility', x: 130, y: 218, w: 80, h: 106 },
      { id: 'boiler', nameRu: 'Котельная', nameKz: 'Қазандық', area: '4.5 м²', zone: 'utility', x: 24, y: 324, w: 106, h: 68 },
      { id: 'entry', nameRu: 'Прихожая', nameKz: 'Кіреберіс', area: '5.6 м²', zone: 'utility', x: 210, y: 230, w: 72, h: 102 },
      { id: 'living', nameRu: 'Гостиная', nameKz: 'Қонақ бөлме', area: '21.9 м²', zone: 'living', x: 282, y: 230, w: 154, h: 162 },
      { id: 'room3', nameRu: 'Спальня №3', nameKz: 'Жатын бөлме №3', area: '15.9 м²', zone: 'bedroom', x: 436, y: 230, w: 112, h: 162 },
      { id: 'shower', nameRu: 'Душевая', nameKz: 'Душ бөлмесі', area: '5.2 м²', zone: 'wet', x: 548, y: 230, w: 68, h: 162 },
    ],
  },
  {
    id: 'master-suite',
    tabRu: 'Мастер-блок 35.6 м²',
    tabKz: 'Мастер-блок 35.6 м²',
    titleRu: '4-комнатный дом с просторным мастер-блоком и отдельной гостиной',
    titleKz: 'Кең мастер-блок және бөлек қонақ бөлмесі бар 4 бөлмелі үй',
    badgeRu: 'Реальный проект · 152.9 м² + терраса 32 м²',
    badgeKz: 'Нақты жоба · 152.9 м² + терраса 32 м²',
    summaryRu:
      'Приватный родительский блок 35.6 м² (спальня + гардероб + ванная), отдельная парадная гостиная 34.5 м², кухня-столовая 22.5 м² и две большие спальни по 19 м².',
    summaryKz:
      '35.6 м² жеке ата-аналар блогы (жатын бөлме + киім бөлмесі + ванна), 34.5 м² бөлек қонақ бөлме, 22.5 м² ас үй-асхана және 19 м² екі үлкен жатын бөлме.',
    totalAreaLabel: '152.9 м²',
    bedroomsRu: '3 большие спальни',
    bedroomsKz: '3 үлкен жатын бөлме',
    bathroomsRu: 'Ванная + с/у-прачка 13.4 м²',
    bathroomsKz: 'Ванна + с/у-кір жуатын 13.4 м²',
    highlightsRu: [
      'Мастер-спальня 25.6 м² со своей ванной 5.9 м² и гардеробом 4.1 м²',
      'Парадная гостиная 34.5 м² и обособленная кухня-столовая 22.5 м²',
      'Увеличенная детская 19.2 м² (на двоих детей) + спальня 18.8 м²',
    ],
    highlightsKz: [
      '5.9 м² ваннасы мен 4.1 м² гардеробы бар 25.6 м² мастер-жатын бөлме',
      '34.5 м² сәнді қонақ бөлме және 22.5 м² бөлек ас үй-асхана',
      'Екі балаға арналған 19.2 м² кең балалар бөлмесі + 18.8 м² жатын бөлме',
    ],
    rooms: [
      { id: 'master', nameRu: 'Мастер-спальня', nameKz: 'Мастер-жатын бөлме', area: '25.6 м²', zone: 'bedroom', x: 24, y: 20, w: 186, h: 122 },
      { id: 'kitchen', nameRu: 'Кухня-столовая', nameKz: 'Ас үй-асхана', area: '22.5 м²', zone: 'living', x: 210, y: 20, w: 252, h: 112 },
      { id: 'living', nameRu: 'Гостиная', nameKz: 'Қонақ бөлме', area: '34.5 м²', zone: 'living', x: 210, y: 132, w: 252, h: 116 },
      { id: 'terrace', nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', x: 462, y: 20, w: 154, h: 228, dashed: true },
      { id: 'bath', nameRu: 'Ванная', nameKz: 'Ванна', area: '5.9 м²', zone: 'wet', x: 24, y: 142, w: 96, h: 74 },
      { id: 'wardrobe', nameRu: 'Гардероб', nameKz: 'Гардероб', area: '4.1 м²', zone: 'utility', x: 120, y: 142, w: 90, h: 74 },
      { id: 'laundry', nameRu: 'С/у и прачечная', nameKz: 'С/у және кір жуатын', area: '13.4 м²', zone: 'wet', x: 24, y: 216, w: 116, h: 108 },
      { id: 'tambur', nameRu: 'Тамбур', nameKz: 'Тамбур', area: '8.0 м²', zone: 'utility', x: 140, y: 216, w: 70, h: 108 },
      { id: 'boiler', nameRu: 'Тех. зона', nameKz: 'Тех. аймақ', area: '4.0 м²', zone: 'utility', x: 24, y: 324, w: 116, h: 68 },
      { id: 'kids', nameRu: 'Детская', nameKz: 'Балалар бөлмесі', area: '19.2 м²', zone: 'bedroom', x: 274, y: 248, w: 170, h: 144 },
      { id: 'bedroom2', nameRu: 'Спальня', nameKz: 'Жатын бөлме', area: '18.8 м²', zone: 'bedroom', x: 444, y: 248, w: 172, h: 144 },
    ],
  },
  {
    id: 'mezzanine-loft',
    tabRu: 'С антресолью (2-й ярус)',
    tabKz: 'Антресольмен (2-деңгей)',
    titleRu: '3 спальни + второй ярус (мансарда) под коньком 5 м',
    titleKz: '3 жатын бөлме + 5 м шатыр астындағы екінші деңгей (мансарда)',
    badgeRu: 'Реальный проект · 153 м² + антресоль + терраса 32 м²',
    badgeKz: 'Нақты жоба · 153 м² + антресоль + терраса 32 м²',
    summaryRu:
      'Уникальная возможность конструктива Apple Village: высота потолков до 5 метров позволяет возвести второй антресольный уровень (игровую, кабинет или гостевую зону) с лестницей.',
    summaryKz:
      'Apple Village конструктивінің ерекше артықшылығы: 5 метрге дейінгі төбе биіктігі ойын бөлмесіне, кабинетке немесе демалыс аймағына арналған екінші антресоль деңгейін жасауға мүмкіндік береді.',
    totalAreaLabel: '153 м² + ярус',
    bedroomsRu: '3 спальни + антресоль',
    bedroomsKz: '3 жатын бөлме + антресоль',
    bathroomsRu: '2 санузла + 2 гардероба',
    bathroomsKz: '2 санузел + 2 гардероб',
    highlightsRu: [
      'Дополнительный антресольный уровень (высота потолка в коньке до 5 м)',
      'Просторные холл-столовая 36.6 м², кухня 22.0 м² и гостиная 17.5 м²',
      'Три отдельные спальни: 19.6 м² (с гардеробом 5.5 м²), детская 15.6 м² и гостевая 12.8 м²',
    ],
    highlightsKz: [
      'Қосымша антресоль деңгейі (шатыр астындағы биіктік 5 м-ге дейін)',
      'Кең 36.6 м² холл-асхана, 22.0 м² ас үй және 17.5 м² қонақ бөлме',
      'Үш бөлек жатын бөлме: 19.6 м² (5.5 м² гардеробпен), 15.6 м² балалар және 12.8 м² қонақ бөлмесі',
    ],
    rooms: [
      { id: 'wardrobe1', nameRu: 'Гардероб', nameKz: 'Гардероб', area: '5.5 м²', zone: 'utility', x: 24, y: 20, w: 62, h: 118 },
      { id: 'sp1', nameRu: 'Спальня', nameKz: 'Жатын бөлме', area: '19.6 м²', zone: 'bedroom', x: 86, y: 20, w: 124, h: 118 },
      { id: 'kitchen', nameRu: 'Кухня', nameKz: 'Ас үй', area: '22.0 м²', zone: 'living', x: 210, y: 20, w: 252, h: 110 },
      { id: 'hall', nameRu: 'Холл-столовая', nameKz: 'Холл-асхана', area: '36.6 м²', zone: 'living', x: 210, y: 130, w: 252, h: 98 },
      { id: 'terrace', nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', x: 462, y: 20, w: 154, h: 208, dashed: true },
      { id: 'mezz', nameRu: '2-й ярус (антресоль)', nameKz: '2-деңгей (антресоль)', area: '+18 м²', zone: 'mezzanine', x: 24, y: 138, w: 186, h: 72, dashed: true },
      { id: 'guest', nameRu: 'Гостевая спальня', nameKz: 'Қонақ жатын бөлмесі', area: '12.8 м²', zone: 'bedroom', x: 24, y: 210, w: 114, h: 112 },
      { id: 'wardrobe2', nameRu: 'Гардероб', nameKz: 'Гардероб', area: '3.3 м²', zone: 'utility', x: 138, y: 210, w: 72, h: 112 },
      { id: 'tech', nameRu: 'Техпомещение', nameKz: 'Тех. бөлме', area: '4.5 м²', zone: 'utility', x: 24, y: 322, w: 114, h: 70 },
      { id: 'entry', nameRu: 'Прихожая', nameKz: 'Кіреберіс', area: '5.0 м²', zone: 'utility', x: 210, y: 228, w: 70, h: 96 },
      { id: 'living', nameRu: 'Гостиная', nameKz: 'Қонақ бөлме', area: '17.5 м²', zone: 'living', x: 280, y: 228, w: 146, h: 164 },
      { id: 'kids', nameRu: 'Детская', nameKz: 'Балалар бөлмесі', area: '15.6 м²', zone: 'bedroom', x: 426, y: 228, w: 122, h: 164 },
      { id: 'bath2', nameRu: 'С/у №2', nameKz: 'С/у №2', area: '5.0 м²', zone: 'wet', x: 548, y: 228, w: 68, h: 164 },
    ],
  },
]
