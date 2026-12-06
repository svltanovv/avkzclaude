import planHammamImg from '../assets/floorplans/plan-hammam.webp'
import planSecondFloorImg from '../assets/floorplans/plan-second-floor.webp'
import planGrandDiningImg from '../assets/floorplans/plan-grand-dining.webp'
import planFourBedroomsImg from '../assets/floorplans/plan-four-bedrooms.webp'
import type { PlanId } from './plans3d'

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
  model3d?: PlanId
}

export const FLOORPLAN_VARIANTS: FloorplanVariant[] = [
  {
    id: 'hammam-3bed',
    model3d: 'hammam',
    image: planHammamImg,
    tabRu: 'Хамам',
    tabKz: 'Хамам',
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
    tabRu: 'Разнополые дети',
    tabKz: 'Ұл мен қызға',
    badgeRu: 'Потолки до 5 м · 2-й ярус',
    badgeKz: 'Төбесі 5 м-ге дейін · 2-қабат',
    titleRu: 'Спальня, гостевая и две детские — одна со 2-м ярусом',
    titleKz: 'Жатын бөлме, қонақ бөлмесі және екі балалар бөлмесі — біреуі 2-қабатты',
    summaryRu: 'Планировка для семьи с сыном и дочкой: у каждого ребёнка своя комната, а в детской со вторым светом (потолок до 5 м) — спальный ярус над рабочей зоной. Мастер-спальня с гардеробной и санузлом, гостевая со своей гардеробной, гостиная открыта на кухню и террасу.',
    summaryKz: 'Ұл мен қызы бар отбасыға арналған жоспар: әр балаға жеке бөлме, ал екінші жарығы бар балалар бөлмесінде (төбесі 5 м-ге дейін) жұмыс аймағының үстінде ұйықтайтын қабат бар. Гардеробы мен санузелі бар мастер-жатын бөлме, жеке гардеробы бар қонақ бөлмесі, ас үй мен террасаға ашық қонақ бөлме.',
    terraceLabelRu: '+ 2-й ярус · терраса 32 м²',
    terraceLabelKz: '+ 2-қабат · терраса 32 м²',
    bedroomsRu: '4 комнаты + 2-й ярус',
    bedroomsKz: '4 бөлме + 2-қабат',
    bathroomsRu: '3 санузла',
    bathroomsKz: '3 санузел',
    highlightsRu: [
      'Детская со вторым светом и спальным ярусом над рабочей зоной',
      'Мастер-спальня со своей гардеробной и санузлом',
      'Гостевая комната со своей гардеробной, гостиная открыта на кухню',
    ],
    highlightsKz: [
      'Екінші жарығы және ұйықтайтын қабаты бар балалар бөлмесі',
      'Жеке гардеробы мен санузелі бар мастер-жатын бөлме',
      'Жеке гардеробы бар қонақ бөлмесі, ас үйге ашық қонақ бөлме',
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
    model3d: 'dining',
    image: planGrandDiningImg,
    tabRu: 'Большая столовая',
    tabKz: 'Үлкен асхана',
    badgeRu: 'Парадный формат · Проект 11 BURO',
    badgeKz: 'Салтанатты формат · 11 BURO жобасы',
    titleRu: 'Парадная гостиная, большая столовая и 2 мастер-спальни',
    titleKz: 'Салтанатты қонақ бөлме, үлкен асхана және 2 мастер-жатын бөлме',
    summaryRu: 'Представительская планировка для тех, кто любит принимать гостей: парадная гостиная с камином, отдельная банкетная столовая со смежной изолированной кухней, прачечная и 2 спальни со своими ванными.',
    summaryKz: 'Қонақ қабылдауды ұнататындарға арналған салтанатты жоспарлау: камині бар үлкен қонақ бөлме, бөлек асхана және оқшауланған ас үй, кір жуатын бөлме және жеке жуынатын бөлмелері бар 2 жатын бөлме.',
    terraceLabelRu: '+32 м² терраса',
    terraceLabelKz: '+32 м² терраса',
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
    model3d: 'hall',
    image: planFourBedroomsImg,
    tabRu: 'Большой зал',
    tabKz: 'Үлкен зал',
    badgeRu: 'Для большой семьи',
    badgeKz: 'Үлкен отбасыға',
    titleRu: 'Большой зал, кухня с островом и 3 комнаты',
    titleKz: 'Үлкен зал, аралды ас үй және 3 бөлме',
    summaryRu: 'Открытое пространство: холл-столовая, кухня с островом и гостиная с камином образуют один большой зал с выходом на террасу. Три изолированные комнаты, ванная, малый санузел, душевая при комнате №3 и постирочная.',
    summaryKz: 'Ашық кеңістік: холл-асхана, аралды ас үй және камині бар қонақ аймағы террасаға шығатын бір үлкен зал құрайды. Үш бөлек бөлме, жуынатын бөлме, шағын санузел, №3 бөлмедегі душ және кір жуу бөлмесі.',
    terraceLabelRu: '+32 м² терраса',
    terraceLabelKz: '+32 м² терраса',
    bedroomsRu: '3 комнаты',
    bedroomsKz: '3 бөлме',
    bathroomsRu: '3 санузла + постирочная',
    bathroomsKz: '3 санузел + кір жуу',
    highlightsRu: [
      'Большой зал: холл-столовая, кухня с островом и гостиная — одно пространство',
      'Три изолированные комнаты, у комнаты №3 своя душевая',
      'Постирочная и ниша с пеленальным столиком у малого санузла',
    ],
    highlightsKz: [
      'Үлкен зал: холл-асхана, аралды ас үй және қонақ аймағы — бір кеңістік',
      'Үш бөлек бөлме, №3 бөлмеде жеке душ бар',
      'Кір жуу бөлмесі және шағын санузел жанындағы нәресте үстелі',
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
