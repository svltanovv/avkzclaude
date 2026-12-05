import planHammamImg from '../assets/floorplans/plan-hammam.jpg'
import planSecondFloorImg from '../assets/floorplans/plan-second-floor.jpg'
import planGrandDiningImg from '../assets/floorplans/plan-grand-dining.jpg'
import planFourBedroomsImg from '../assets/floorplans/plan-four-bedrooms.jpg'

export type RoomZone = 'living' | 'bedroom' | 'wet' | 'utility' | 'terrace' | 'mezzanine'

export interface FloorplanRoom {
  id: string
  num: number
  nameRu: string
  nameKz: string
  zone: RoomZone
  /** Pin position in % (0-100) over the 2.5D cutaway render */
  px: number
  py: number
}

export interface FloorplanVariant {
  id: string
  image: string
  tabRu: string
  tabKz: string
  badgeRu: string
  badgeKz: string
  titleRu: string
  titleKz: string
  summaryRu: string
  summaryKz: string
  terraceLabelRu: string
  terraceLabelKz: string
  bedroomsRu: string
  bedroomsKz: string
  bathroomsRu: string
  bathroomsKz: string
  highlightsRu: string[]
  highlightsKz: string[]
  rooms: FloorplanRoom[]
  /** Interactive 3D model built from the working drawings */
  model3d?: 'house11'
}

export const FLOORPLAN_VARIANTS: FloorplanVariant[] = [
  {
    id: 'hammam-3bed',
    image: planHammamImg,
    tabRu: 'С хамамом · 3 спальни',
    tabKz: 'Хамаммен · 3 жатын бөлме',
    badgeRu: 'Собственный SPA-блок',
    badgeKz: 'Жеке SPA-блок',
    titleRu: '3 спальни, кабинет и собственный хамам',
    titleKz: '3 жатын бөлме, кабинет және жеке хамам',
    summaryRu: 'Просторный сценарий с огромной кухней-студией, отдельным кабинетом и полноценной SPA-зоной с турецким хамамом прямо в доме. Выход на крытую террасу через панорамное остекление.',
    summaryKz: 'Кең ас үй-студиясы, бөлек кабинеті және үйдің ішінде түрік хамамы бар толық SPA-аймағы бар жоба. Панорамалық әйнек арқылы жабық террасаға шығу.',
    terraceLabelRu: '+32 м² терраса',
    terraceLabelKz: '+32 м² терраса',
    bedroomsRu: '3 спальни + кабинет',
    bedroomsKz: '3 жатын + кабинет',
    bathroomsRu: '2 с/у + хамам',
    bathroomsKz: '2 с/у + хамам',
    highlightsRu: [
      'Кухня-студия с обеденной зоной, камином и выходом на террасу',
      'Турецкий хамам в связке с большой ванной комнатой',
      'Три изолированные спальни + рабочий кабинет',
    ],
    highlightsKz: [
      'Ас ішу аймағы, камині және террасаға шығатын кең ас үй-студия',
      'Үлкен жуынатын бөлмемен байланысқан түрік хамамы',
      'Үш бөлек жатын бөлме + жұмыс кабинеті',
    ],
    rooms: [
      { id: 'h-studio', num: 1, nameRu: 'Кухня-студия', nameKz: 'Ас үй-студия', zone: 'living', px: 54, py: 36 },
      { id: 'h-bed1', num: 2, nameRu: 'Спальня №1', nameKz: 'Жатын бөлме №1', zone: 'bedroom', px: 20, py: 20 },
      { id: 'h-bed3', num: 3, nameRu: 'Спальня №3', nameKz: 'Жатын бөлме №3', zone: 'bedroom', px: 59, py: 79 },
      { id: 'h-bed2', num: 4, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', zone: 'bedroom', px: 81, py: 79 },
      { id: 'h-office', num: 5, nameRu: 'Кабинет', nameKz: 'Кабинет', zone: 'bedroom', px: 15, py: 67 },
      { id: 'h-bath2', num: 6, nameRu: 'Санузел №2', nameKz: 'Санузел №2', zone: 'wet', px: 26, py: 44 },
      { id: 'h-hammam', num: 7, nameRu: 'Хамам', nameKz: 'Хамам', zone: 'wet', px: 13, py: 44 },
      { id: 'h-entry', num: 8, nameRu: 'Прихожая', nameKz: 'Кіреберіс', zone: 'utility', px: 45, py: 78 },
      { id: 'h-boiler', num: 9, nameRu: 'Котельная', nameKz: 'Қазандық', zone: 'utility', px: 14, py: 87 },
      { id: 'h-bath1', num: 10, nameRu: 'Санузел №1', nameKz: 'Санузел №1', zone: 'wet', px: 28, py: 71 },
      { id: 'h-terrace', num: 11, nameRu: 'Терраса', nameKz: 'Терраса', zone: 'terrace', px: 83, py: 36 },
    ],
  },
  {
    id: 'second-floor-3bed',
    model3d: 'house11',
    image: planSecondFloorImg,
    tabRu: 'Со 2-м этажом · 3 спальни',
    tabKz: '2-қабатпен · 3 жатын бөлме',
    badgeRu: 'Потолки до 5 м · 2-й ярус',
    badgeKz: 'Төбесі 5 м-ге дейін · 2-қабат',
    titleRu: '3 спальни, кабинет и лестница на 2-й этаж',
    titleKz: '3 жатын бөлме, кабинет және 2-қабатқа баспалдақ',
    summaryRu:
      'Высота кровли в коньке 5 метров позволяет организовать полноценный 2-й этаж (антресоль) с прямой удобной лестницей — под лаунж-зону, игровую или библиотеку. На первом уровне — 3 спальни, мастер-блок и 3 санузла.',
    summaryKz:
      'Шатыр биіктігі 5 метр болғандықтан, тік ыңғайлы баспалдақпен 2-қабат (антресоль) — демалыс аймағы, балалар ойын бөлмесі немесе кітапхана жасауға болады. Бірінші деңгейде — 3 жатын бөлме, мастер-блок және 3 санузел.',
    terraceLabelRu: '+ 2-й ярус · терраса 32 м²',
    terraceLabelKz: '+ 2-қабат · терраса 32 м²',
    bedroomsRu: '3 спальни + 2-й этаж',
    bedroomsKz: '3 жатын + 2-қабат',
    bathroomsRu: '3 санузла',
    bathroomsKz: '3 санузел',
    highlightsRu: [
      'Прямая лестница на 2-й ярус под 5-метровым коньком',
      'Мастер-спальня со своей гардеробной и отдельным санузлом',
      'Кухня и светлая гостиная-столовая с выходом на террасу',
    ],
    highlightsKz: [
      '5 метрлік шатыр астындағы 2-қабатқа тік баспалдақ',
      'Жеке гардеробы және жуынатын бөлмесі бар мастер-жатын бөлме',
      'Ас үй және террасаға шығатын жарық қонақ-ас бөлме',
    ],
    rooms: [
      { id: 'sf-living', num: 1, nameRu: 'Гостиная-столовая', nameKz: 'Қонақ-ас бөлме', zone: 'living', px: 56, py: 51 },
      { id: 'sf-kitchen', num: 2, nameRu: 'Кухня с островом', nameKz: 'Аралшалы ас үй', zone: 'living', px: 56, py: 22 },
      { id: 'sf-stairs', num: 3, nameRu: 'Лестница · 2-й этаж', nameKz: 'Баспалдақ · 2-қабат', zone: 'mezzanine', px: 34, py: 44 },
      { id: 'sf-bed3', num: 4, nameRu: 'Спальня №3', nameKz: 'Жатын бөлме №3', zone: 'bedroom', px: 83, py: 80 },
      { id: 'sf-bed2', num: 5, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', zone: 'bedroom', px: 61, py: 80 },
      { id: 'sf-master', num: 6, nameRu: 'Мастер-спальня', nameKz: 'Мастер-жатын', zone: 'bedroom', px: 34, py: 21 },
      { id: 'sf-study', num: 7, nameRu: 'Кабинет / гостевая', nameKz: 'Кабинет / қонақ', zone: 'bedroom', px: 17, py: 50 },
      { id: 'sf-entry', num: 8, nameRu: 'Прихожая и кладовая', nameKz: 'Кіреберіс және қойма', zone: 'utility', px: 42, py: 78 },
      { id: 'sf-bath1', num: 9, nameRu: 'Санузел №1', nameKz: 'Санузел №1', zone: 'wet', px: 24, py: 74 },
      { id: 'sf-wardrobe', num: 10, nameRu: 'Гардеробная', nameKz: 'Гардероб', zone: 'utility', px: 15, py: 27 },
      { id: 'sf-bath3', num: 11, nameRu: 'Санузел №3', nameKz: 'Санузел №3', zone: 'wet', px: 15, py: 13 },
      { id: 'sf-bath2', num: 12, nameRu: 'Санузел №2', nameKz: 'Санузел №2', zone: 'wet', px: 13, py: 74 },
      { id: 'sf-boiler', num: 13, nameRu: 'Котельная', nameKz: 'Қазандық', zone: 'utility', px: 15, py: 88 },
      { id: 'sf-terrace', num: 14, nameRu: 'Терраса', nameKz: 'Терраса', zone: 'terrace', px: 83, py: 35 },
    ],
  },
  {
    id: 'grand-dining-2bed',
    image: planGrandDiningImg,
    tabRu: 'Большая столовая · 2 спальни (уч. 38)',
    tabKz: 'Үлкен асхана · 2 жатын (уч. 38)',
    badgeRu: 'Парадный формат · Проект 11 BURO',
    badgeKz: 'Салтанатты формат · 11 BURO жобасы',
    titleRu: 'Парадная гостиная, большая столовая и 2 мастер-спальни',
    titleKz: 'Салтанатты қонақ бөлме, үлкен асхана және 2 мастер-жатын бөлме',
    summaryRu: 'Представительская планировка для тех, кто любит принимать гостей: парадная гостиная с камином, отдельная банкетная столовая со смежной изолированной кухней, прачечная и 2 спальни со своими ванными.',
    summaryKz: 'Қонақ қабылдауды ұнататындарға арналған салтанатты жоспарлау: камині бар үлкен қонақ бөлме, бөлек асхана және оқшауланған ас үй, кір жуатын бөлме және жеке жуынатын бөлмелері бар 2 жатын бөлме.',
    terraceLabelRu: '+32 м² терраса · уч. 38',
    terraceLabelKz: '+32 м² терраса · уч. 38',
    bedroomsRu: '2 мастер-спальни',
    bedroomsKz: '2 мастер-жатын',
    bathroomsRu: '3 санузла + прачечная',
    bathroomsKz: '3 с/у + кір жуу',
    highlightsRu: [
      'Огромная гостиная с камином и прямым выходом на террасу',
      'Парадная столовая на 8–10 гостей + отдельная кухня (без запахов в зале)',
      'Две приватные спальни со своими ванными, гардеробом и прачечной',
    ],
    highlightsKz: [
      'Камині және террасаға тікелей шығатын кең қонақ бөлме',
      '8–10 қонаққа арналған салтанатты асхана + бөлек ас үй',
      'Жеке жуынатын бөлмелері, гардеробы мен кір жуатын бөлмесі бар 2 жатын бөлме',
    ],
    rooms: [
      { id: 'gd-living', num: 1, nameRu: 'Большая гостиная', nameKz: 'Үлкен қонақ бөлме', zone: 'living', px: 56, py: 36 },
      { id: 'gd-dining', num: 2, nameRu: 'Большая столовая', nameKz: 'Үлкен асхана', zone: 'living', px: 64, py: 79 },
      { id: 'gd-bed1', num: 3, nameRu: 'Спальня №1', nameKz: 'Жатын бөлме №1', zone: 'bedroom', px: 20, py: 49 },
      { id: 'gd-bed2', num: 4, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', zone: 'bedroom', px: 34, py: 20 },
      { id: 'gd-kitchen', num: 5, nameRu: 'Отдельная кухня', nameKz: 'Бөлек ас үй', zone: 'living', px: 85, py: 79 },
      { id: 'gd-entry', num: 6, nameRu: 'Прихожая', nameKz: 'Кіреберіс', zone: 'utility', px: 40, py: 72 },
      { id: 'gd-bath2', num: 7, nameRu: 'Санузел №2', nameKz: 'Санузел №2', zone: 'wet', px: 15, py: 26 },
      { id: 'gd-bath1', num: 8, nameRu: 'Санузел №1', nameKz: 'Санузел №1', zone: 'wet', px: 14, py: 73 },
      { id: 'gd-wardrobe', num: 9, nameRu: 'Гардероб', nameKz: 'Гардероб', zone: 'utility', px: 15, py: 12 },
      { id: 'gd-boiler', num: 10, nameRu: 'Топка', nameKz: 'Қазандық', zone: 'utility', px: 14, py: 88 },
      { id: 'gd-laundry', num: 11, nameRu: 'Прачечная', nameKz: 'Кір жуу бөлмесі', zone: 'utility', px: 44, py: 87 },
      { id: 'gd-wc', num: 12, nameRu: 'Гостевой с/у', nameKz: 'Қонақ с/у', zone: 'wet', px: 25, py: 73 },
      { id: 'gd-terrace', num: 13, nameRu: 'Терраса', nameKz: 'Терраса', zone: 'terrace', px: 83, py: 34 },
    ],
  },
  {
    id: 'four-bedrooms',
    image: planFourBedroomsImg,
    tabRu: '4 спальни',
    tabKz: '4 жатын бөлме',
    badgeRu: 'Для большой семьи',
    badgeKz: 'Үлкен отбасыға',
    titleRu: 'Максимум комнат: 4 изолированные спальни на одном уровне',
    titleKz: 'Максималды бөлмелер: бір деңгейдегі 4 бөлек жатын бөлме',
    summaryRu: 'Рациональный семейный вариант без лестниц: четыре полноценные спальни с окнами, просторная кухня-гостиная с островом и обеденной зоной, большая семейная ванная и второй санузел при спальне.',
    summaryKz: 'Баспалдақсыз тиімді отбасылық нұсқа: терезесі бар 4 толық жатын бөлме, аралшасы мен ас аймағы бар кең ас үй-қонақ бөлме, үлкен отбасылық жуынатын бөлме және жатын бөлме жанындағы екінші санузел.',
    terraceLabelRu: '+32 м² терраса',
    terraceLabelKz: '+32 м² терраса',
    bedroomsRu: '4 изолированные спальни',
    bedroomsKz: '4 бөлек жатын бөлме',
    bathroomsRu: '2 санузла',
    bathroomsKz: '2 санузел',
    highlightsRu: [
      'Четыре полноценные спальни — комфортно даже большой семье',
      'Кухня-гостиная с островом, обеденным столом и панорамным выходом на террасу',
      'Два санузла: семейный (ванна + душ) и приватный при спальне №4',
    ],
    highlightsKz: [
      'Төрт толық жатын бөлме — үлкен отбасыға өте қолайлы',
      'Аралшасы, үлкен үстелі және террасаға панорамалық шығуы бар ас үй-қонақ бөлме',
      'Екі санузел: отбасылық (ванна + душ) және №4 жатын бөлме жанындағы жеке санузел',
    ],
    rooms: [
      { id: 'fb-living', num: 1, nameRu: 'Кухня-гостиная', nameKz: 'Ас үй-қонақ бөлме', zone: 'living', px: 54, py: 38 },
      { id: 'fb-bed1', num: 2, nameRu: 'Спальня №1', nameKz: 'Жатын бөлме №1', zone: 'bedroom', px: 21, py: 20 },
      { id: 'fb-bed3', num: 3, nameRu: 'Спальня №3', nameKz: 'Жатын бөлме №3', zone: 'bedroom', px: 57, py: 79 },
      { id: 'fb-bed2', num: 4, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', zone: 'bedroom', px: 20, py: 67 },
      { id: 'fb-bed4', num: 5, nameRu: 'Спальня №4', nameKz: 'Жатын бөлме №4', zone: 'bedroom', px: 77, py: 79 },
      { id: 'fb-entry', num: 6, nameRu: 'Прихожая и холл', nameKz: 'Кіреберіс және холл', zone: 'utility', px: 37, py: 70 },
      { id: 'fb-bath1', num: 7, nameRu: 'Санузел №1', nameKz: 'Санузел №1', zone: 'wet', px: 20, py: 45 },
      { id: 'fb-bath2', num: 8, nameRu: 'Санузел №2', nameKz: 'Санузел №2', zone: 'wet', px: 89, py: 79 },
      { id: 'fb-boiler', num: 9, nameRu: 'Котельная', nameKz: 'Қазандық', zone: 'utility', px: 15, py: 88 },
      { id: 'fb-terrace', num: 10, nameRu: 'Терраса', nameKz: 'Терраса', zone: 'terrace', px: 83, py: 36 },
    ],
  },
]
