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
  area: string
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
  totalAreaLabel: string
  terraceLabelRu: string
  terraceLabelKz: string
  bedroomsRu: string
  bedroomsKz: string
  bathroomsRu: string
  bathroomsKz: string
  highlightsRu: string[]
  highlightsKz: string[]
  rooms: FloorplanRoom[]
}

export const FLOORPLAN_VARIANTS: FloorplanVariant[] = [
  {
    id: 'hammam-3bed',
    image: planHammamImg,
    tabRu: 'С хамамом · 3 спальни',
    tabKz: 'Хамаммен · 3 жатын бөлме',
    badgeRu: 'Собственный SPA-блок · 154.7 м²',
    badgeKz: 'Жеке SPA-блок · 154.7 м²',
    titleRu: '3 спальни, кабинет и собственный хамам',
    titleKz: '3 жатын бөлме, кабинет және жеке хамам',
    summaryRu:
      'Просторный сценарий с огромной кухней-студией 59.5 м², отдельным кабинетом и полноценной SPA-зоной с турецким хамамом прямо в доме. Выход на крытую террасу 32 м² через панорамное остекление.',
    summaryKz:
      '59.5 м² кең ас үй-студиясы, бөлек кабинеті және үйдің ішінде түрік хамамы бар толық SPA-аймағы бар жоба. Панорамалық әйнек арқылы 32 м² жабық террасаға шығу.',
    totalAreaLabel: '154.7 м²',
    terraceLabelRu: '+32 м² терраса',
    terraceLabelKz: '+32 м² терраса',
    bedroomsRu: '3 спальни + кабинет',
    bedroomsKz: '3 жатын + кабинет',
    bathroomsRu: '2 с/у + хамам',
    bathroomsKz: '2 с/у + хамам',
    highlightsRu: [
      'Кухня-студия 59.5 м² с обеденной зоной, камином и выходом на террасу',
      'Турецкий хамам 2.7 м² в связке с большой ванной комнатой 8.9 м²',
      'Три изолированные спальни (22.6 / 19.4 / 18.3 м²) + рабочий кабинет 10.7 м²',
    ],
    highlightsKz: [
      'Ас ішу аймағы, камині және террасаға шығатын 59.5 м² кең ас үй-студия',
      '8.9 м² үлкен жуынатын бөлмемен байланысқан 2.7 м² түрік хамамы',
      'Үш бөлек жатын бөлме (22.6 / 19.4 / 18.3 м²) + 10.7 м² жұмыс кабинеті',
    ],
    rooms: [
      { id: 'h-studio', num: 1, nameRu: 'Кухня-студия', nameKz: 'Ас үй-студия', area: '59.5 м²', zone: 'living', px: 54, py: 36 },
      { id: 'h-bed1', num: 2, nameRu: 'Спальня №1', nameKz: 'Жатын бөлме №1', area: '22.6 м²', zone: 'bedroom', px: 20, py: 20 },
      { id: 'h-bed3', num: 3, nameRu: 'Спальня №3', nameKz: 'Жатын бөлме №3', area: '19.4 м²', zone: 'bedroom', px: 59, py: 79 },
      { id: 'h-bed2', num: 4, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', area: '18.3 м²', zone: 'bedroom', px: 81, py: 79 },
      { id: 'h-office', num: 5, nameRu: 'Кабинет', nameKz: 'Кабинет', area: '10.7 м²', zone: 'bedroom', px: 15, py: 67 },
      { id: 'h-bath2', num: 6, nameRu: 'Санузел №2', nameKz: 'Санузел №2', area: '8.9 м²', zone: 'wet', px: 26, py: 44 },
      { id: 'h-hammam', num: 7, nameRu: 'Хамам', nameKz: 'Хамам', area: '2.7 м²', zone: 'wet', px: 13, py: 44 },
      { id: 'h-entry', num: 8, nameRu: 'Прихожая', nameKz: 'Кіреберіс', area: '4.5 м²', zone: 'utility', px: 45, py: 78 },
      { id: 'h-boiler', num: 9, nameRu: 'Котельная', nameKz: 'Қазандық', area: '4.1 м²', zone: 'utility', px: 14, py: 87 },
      { id: 'h-bath1', num: 10, nameRu: 'Санузел №1', nameKz: 'Санузел №1', area: '4.0 м²', zone: 'wet', px: 28, py: 71 },
      { id: 'h-terrace', num: 11, nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', px: 83, py: 36 },
    ],
  },
  {
    id: 'second-floor-3bed',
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
    totalAreaLabel: '152.4 м²',
    terraceLabelRu: '+2-й этаж ~18 м² · терраса 32 м²',
    terraceLabelKz: '+2-қабат ~18 м² · терраса 32 м²',
    bedroomsRu: '3 спальни + 2-й этаж',
    bedroomsKz: '3 жатын + 2-қабат',
    bathroomsRu: '3 санузла',
    bathroomsKz: '3 санузел',
    highlightsRu: [
      'Прямая лестница на 2-й этаж (~18 м² доп. пространства под 5-метровым коньком)',
      'Мастер-спальня со своей гардеробной 5.5 м² и отдельным санузлом 4.9 м²',
      'Кухня с островом 21.4 м² и светлая гостиная-столовая 32.4 м² у террасы',
    ],
    highlightsKz: [
      '5 метрлік шатыр астындағы 2-қабатқа (~18 м² қосымша кеңістік) тік баспалдақ',
      '5.5 м² гардеробы және 4.9 м² жеке жуынатын бөлмесі бар мастер-жатын бөлме',
      'Аралшасы бар 21.4 м² ас үй және терраса жанындағы 32.4 м² жарық қонақ бөлме',
    ],
    rooms: [
      { id: 'sf-living', num: 1, nameRu: 'Гостиная-столовая', nameKz: 'Қонақ-ас бөлме', area: '32.4 м²', zone: 'living', px: 56, py: 51 },
      { id: 'sf-kitchen', num: 2, nameRu: 'Кухня с островом', nameKz: 'Аралшалы ас үй', area: '21.4 м²', zone: 'living', px: 56, py: 22 },
      { id: 'sf-stairs', num: 3, nameRu: 'Лестница · 2-й этаж', nameKz: 'Баспалдақ · 2-қабат', area: '+18 м²', zone: 'mezzanine', px: 34, py: 44 },
      { id: 'sf-bed3', num: 4, nameRu: 'Спальня №3', nameKz: 'Жатын бөлме №3', area: '18.5 м²', zone: 'bedroom', px: 83, py: 80 },
      { id: 'sf-bed2', num: 5, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', area: '16.5 м²', zone: 'bedroom', px: 61, py: 80 },
      { id: 'sf-master', num: 6, nameRu: 'Мастер-спальня', nameKz: 'Мастер-жатын', area: '14.9 м²', zone: 'bedroom', px: 34, py: 21 },
      { id: 'sf-study', num: 7, nameRu: 'Кабинет / гостевая', nameKz: 'Кабинет / қонақ', area: '14.7 м²', zone: 'bedroom', px: 17, py: 50 },
      { id: 'sf-entry', num: 8, nameRu: 'Прихожая и кладовая', nameKz: 'Кіреберіс және қойма', area: '8.5 м²', zone: 'utility', px: 42, py: 78 },
      { id: 'sf-bath1', num: 9, nameRu: 'Санузел №1', nameKz: 'Санузел №1', area: '6.3 м²', zone: 'wet', px: 24, py: 74 },
      { id: 'sf-wardrobe', num: 10, nameRu: 'Гардеробная', nameKz: 'Гардероб', area: '5.5 м²', zone: 'utility', px: 15, py: 27 },
      { id: 'sf-bath3', num: 11, nameRu: 'Санузел №3', nameKz: 'Санузел №3', area: '4.9 м²', zone: 'wet', px: 15, py: 13 },
      { id: 'sf-bath2', num: 12, nameRu: 'Санузел №2', nameKz: 'Санузел №2', area: '4.4 м²', zone: 'wet', px: 13, py: 74 },
      { id: 'sf-boiler', num: 13, nameRu: 'Котельная', nameKz: 'Қазандық', area: '3.5 м²', zone: 'utility', px: 15, py: 88 },
      { id: 'sf-terrace', num: 14, nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', px: 83, py: 35 },
    ],
  },
  {
    id: 'grand-dining-2bed',
    image: planGrandDiningImg,
    tabRu: 'Большая столовая · 2 спальни (уч. 38)',
    tabKz: 'Үлкен асхана · 2 жатын (уч. 38)',
    badgeRu: 'Парадный формат · Проект 11 BURO',
    badgeKz: 'Салтанатты формат · 11 BURO жобасы',
    titleRu: 'Гостиная 55.3 м², большая столовая 22 м² и 2 мастер-спальни',
    titleKz: '55.3 м² қонақ бөлме, 22 м² үлкен асхана және 2 мастер-жатын бөлме',
    summaryRu:
      'Представительская планировка для тех, кто любит принимать гостей: парадная гостиная 55.3 м² с камином, отдельная банкетная столовая 22 м² со смежной изолированной кухней, прачечная и 2 спальни со своими ванными.',
    summaryKz:
      'Қонақ қабылдауды ұнататындарға арналған салтанатты жоспарлау: камині бар 55.3 м² үлкен қонақ бөлме, бөлек 22 м² асхана және оқшауланған ас үй, кір жуатын бөлме және жеке жуынатын бөлмелері бар 2 спальня.',
    totalAreaLabel: '154.3 м²',
    terraceLabelRu: '+32 м² терраса · уч. 38',
    terraceLabelKz: '+32 м² терраса · уч. 38',
    bedroomsRu: '2 мастер-спальни',
    bedroomsKz: '2 мастер-жатын',
    bathroomsRu: '3 санузла + прачечная',
    bathroomsKz: '3 с/у + кір жуу',
    highlightsRu: [
      'Огромная гостиная 55.3 м² с камином и прямым выходом на террасу 32 м²',
      'Парадная столовая 22.0 м² на 8–10 гостей + отдельная кухня 8.3 м² (без запахов в зале)',
      'Две приватные спальни со своими ванными (7.0 и 6.9 м²), гардеробом и прачечной',
    ],
    highlightsKz: [
      'Камині және 32 м² террасаға тікелей шығатын 55.3 м² кең қонақ бөлме',
      '8–10 қонаққа арналған 22.0 м² салтанатты асхана + 8.3 м² бөлек ас үй',
      'Жеке жуынатын бөлмелері (7.0 және 6.9 м²), гардеробы мен кір жуатын бөлмесі бар 2 жатын бөлме',
    ],
    rooms: [
      { id: 'gd-living', num: 1, nameRu: 'Большая гостиная', nameKz: 'Үлкен қонақ бөлме', area: '55.3 м²', zone: 'living', px: 56, py: 36 },
      { id: 'gd-dining', num: 2, nameRu: 'Большая столовая', nameKz: 'Үлкен асхана', area: '22.0 м²', zone: 'living', px: 64, py: 79 },
      { id: 'gd-bed1', num: 3, nameRu: 'Спальня №1', nameKz: 'Жатын бөлме №1', area: '18.6 м²', zone: 'bedroom', px: 20, py: 49 },
      { id: 'gd-bed2', num: 4, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', area: '13.6 м²', zone: 'bedroom', px: 34, py: 20 },
      { id: 'gd-kitchen', num: 5, nameRu: 'Отдельная кухня', nameKz: 'Бөлек ас үй', area: '8.3 м²', zone: 'living', px: 85, py: 79 },
      { id: 'gd-entry', num: 6, nameRu: 'Прихожая', nameKz: 'Кіреберіс', area: '8.2 м²', zone: 'utility', px: 40, py: 72 },
      { id: 'gd-bath2', num: 7, nameRu: 'Санузел №2', nameKz: 'Санузел №2', area: '7.0 м²', zone: 'wet', px: 15, py: 26 },
      { id: 'gd-bath1', num: 8, nameRu: 'Санузел №1', nameKz: 'Санузел №1', area: '6.9 м²', zone: 'wet', px: 14, py: 73 },
      { id: 'gd-wardrobe', num: 9, nameRu: 'Гардероб', nameKz: 'Гардероб', area: '4.8 м²', zone: 'utility', px: 15, py: 12 },
      { id: 'gd-boiler', num: 10, nameRu: 'Топка', nameKz: 'Қазандық', area: '3.4 м²', zone: 'utility', px: 14, py: 88 },
      { id: 'gd-laundry', num: 11, nameRu: 'Прачечная', nameKz: 'Кір жуу бөлмесі', area: '3.2 м²', zone: 'utility', px: 44, py: 87 },
      { id: 'gd-wc', num: 12, nameRu: 'Гостевой с/у', nameKz: 'Қонақ с/у', area: '3.0 м²', zone: 'wet', px: 25, py: 73 },
      { id: 'gd-terrace', num: 13, nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', px: 83, py: 34 },
    ],
  },
  {
    id: 'four-bedrooms',
    image: planFourBedroomsImg,
    tabRu: '4 спальни',
    tabKz: '4 жатын бөлме',
    badgeRu: 'Для большой семьи · 154.6 м²',
    badgeKz: 'Үлкен отбасыға · 154.6 м²',
    titleRu: 'Максимум комнат: 4 изолированные спальни на одном уровне',
    titleKz: 'Максималды бөлмелер: бір деңгейдегі 4 бөлек жатын бөлме',
    summaryRu:
      'Рациональный семейный вариант без лестниц: четыре полноценные спальни с окнами, просторная кухня-гостиная 54.5 м² с островом и обеденной зоной, большая семейная ванная 11.9 м² и второй санузел при спальне.',
    summaryKz:
      'Баспалдақсыз тиімді отбасылық нұсқа: терезесі бар 4 толық жатын бөлме, аралшасы мен ас аймағы бар 54.5 м² кең ас үй-қонақ бөлме, 11.9 м² үлкен отбасылық жуынатын бөлме және спальня жанындағы екінші санузел.',
    totalAreaLabel: '154.6 м²',
    terraceLabelRu: '+32 м² терраса',
    terraceLabelKz: '+32 м² терраса',
    bedroomsRu: '4 изолированные спальни',
    bedroomsKz: '4 бөлек жатын бөлме',
    bathroomsRu: '2 санузла (11.9 и 5.2 м²)',
    bathroomsKz: '2 санузел (11.9 және 5.2 м²)',
    highlightsRu: [
      'Четыре полноценные спальни (18.8 / 18.5 / 14.2 / 13.5 м²) — комфортно даже большой семье',
      'Кухня-гостиная 54.5 м² с островом, обеденным столом и панорамным выходом на террасу',
      'Два полноценных санузла: семейный 11.9 м² (ванна + душ) и приватный 5.2 м² при спальне №4',
    ],
    highlightsKz: [
      'Төрт толық жатын бөлме (18.8 / 18.5 / 14.2 / 13.5 м²) — үлкен отбасыға өте қолайлы',
      'Аралшасы, үлкен үстелі және террасаға панорамалық шығуы бар 54.5 м² ас үй-қонақ бөлме',
      'Екі толық санузел: 11.9 м² отбасылық (ванна + душ) және №4 жатын бөлме жанындағы 5.2 м² жеке санузел',
    ],
    rooms: [
      { id: 'fb-living', num: 1, nameRu: 'Кухня-гостиная', nameKz: 'Ас үй-қонақ бөлме', area: '54.5 м²', zone: 'living', px: 54, py: 38 },
      { id: 'fb-bed1', num: 2, nameRu: 'Спальня №1', nameKz: 'Жатын бөлме №1', area: '18.8 м²', zone: 'bedroom', px: 21, py: 20 },
      { id: 'fb-bed3', num: 3, nameRu: 'Спальня №3', nameKz: 'Жатын бөлме №3', area: '18.5 м²', zone: 'bedroom', px: 57, py: 79 },
      { id: 'fb-bed2', num: 4, nameRu: 'Спальня №2', nameKz: 'Жатын бөлме №2', area: '14.2 м²', zone: 'bedroom', px: 20, py: 67 },
      { id: 'fb-bed4', num: 5, nameRu: 'Спальня №4', nameKz: 'Жатын бөлме №4', area: '13.5 м²', zone: 'bedroom', px: 77, py: 79 },
      { id: 'fb-entry', num: 6, nameRu: 'Прихожая и холл', nameKz: 'Кіреберіс және холл', area: '13.5 м²', zone: 'utility', px: 37, py: 70 },
      { id: 'fb-bath1', num: 7, nameRu: 'Санузел №1', nameKz: 'Санузел №1', area: '11.9 м²', zone: 'wet', px: 20, py: 45 },
      { id: 'fb-bath2', num: 8, nameRu: 'Санузел №2', nameKz: 'Санузел №2', area: '5.2 м²', zone: 'wet', px: 89, py: 79 },
      { id: 'fb-boiler', num: 9, nameRu: 'Котельная', nameKz: 'Қазандық', area: '4.5 м²', zone: 'utility', px: 15, py: 88 },
      { id: 'fb-terrace', num: 10, nameRu: 'Терраса', nameKz: 'Терраса', area: '32.0 м²', zone: 'terrace', px: 83, py: 36 },
    ],
  },
]
