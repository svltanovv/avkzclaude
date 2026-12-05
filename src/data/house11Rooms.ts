import type { RoomZone } from './floorplans'

/** Rooms of house №11 for the 3D model (11 BURO drawings). Kept free of three.js so the main bundle stays light. */
export interface Room3D {
  id: string
  nameRu: string
  nameKz: string
  descRu: string
  descKz: string
  zone: RoomZone
  floor: 'wood' | 'tile' | 'light' | 'deck'
  rects: [number, number, number, number][]
  mezzanine?: boolean
}

export const HOUSE11_ROOMS: Room3D[] = [
  { id: '1', nameRu: 'Прихожая', nameKz: 'Кіреберіс', descRu: 'Входная дверь, встроенный шкаф.', descKz: 'Кіреберіс есігі, кіріктірілген шкаф.', zone: 'utility', floor: 'tile', rects: [[691, 857, 877, 1033]] },
  { id: '2', nameRu: 'Гардероб', nameKz: 'Гардероб', descRu: 'Гардеробная при гостевой комнате.', descKz: 'Қонақ бөлмесіне қарасты гардероб.', zone: 'utility', floor: 'light', rects: [[877, 963, 1018, 1192]] },
  { id: '3', nameRu: 'Санузел', nameKz: 'Санузел', descRu: 'Душ, унитаз, раковина, место под стиральную машину.', descKz: 'Душ, унитаз, раковина, кір жуғыш машинаға орын.', zone: 'wet', floor: 'tile', rects: [[443, 857, 691, 1033]] },
  { id: '4', nameRu: 'Гостевая', nameKz: 'Қонақтарға арналған бөлме', descRu: 'Диван, шкаф во всю высоту, своя гардеробная.', descKz: 'Диван, биік шкаф, жеке гардероб.', zone: 'bedroom', floor: 'wood', rects: [[1018, 857, 1336, 1192], [877, 857, 1018, 963]] },
  { id: '5', nameRu: 'Гостиная', nameKz: 'Қонақ бөлме', descRu: 'Угловой диван, ТВ-зона, открыта на кухню, выход на террасу.', descKz: 'Бұрыштық диван, ТВ аймағы, ас үйге ашық, террасаға шығу.', zone: 'living', floor: 'wood', rects: [[707, 515, 1497, 852]] },
  { id: '6', nameRu: 'Кухня', nameKz: 'Ас үй', descRu: 'Угловая кухня, холодильник в колонне, остеклённая стена на террасу.', descKz: 'Бұрыштық ас үй, тоңазытқыш, террасаға қарайтын әйнек қабырға.', zone: 'living', floor: 'wood', rects: [[889, 176, 1402, 515]] },
  { id: '7', nameRu: 'Детская', nameKz: 'Балалар бөлмесі', descRu: 'Две кровати 1200×2000, рабочее место, два шкафа.', descKz: 'Екі төсек 1200×2000, жұмыс орны, екі шкаф.', zone: 'bedroom', floor: 'wood', rects: [[1336, 852, 1793, 1192]] },
  { id: '8', nameRu: 'Детская', nameKz: 'Балалар бөлмесі', descRu: 'Второй свет — потолок до 5 м, рабочий стол, лестница на 2-й ярус.', descKz: 'Екінші жарық — төбесі 5 м-ге дейін, жұмыс үстелі, 2-қабатқа баспалдақ.', zone: 'bedroom', floor: 'wood', rects: [[281, 515, 707, 852]] },
  { id: '9', nameRu: 'Санузел', nameKz: 'Санузел', descRu: 'Ванна 1800 мм, унитаз, раковина.', descKz: 'Ванна 1800 мм, унитаз, раковина.', zone: 'wet', floor: 'tile', rects: [[281, 852, 443, 1074]] },
  { id: '10', nameRu: 'Санузел', nameKz: 'Санузел', descRu: 'Отдельностоящая ванна, унитаз, раковина. Вход из спальни.', descKz: 'Бөлек тұрған ванна, унитаз, раковина. Жатын бөлмеден кіру.', zone: 'wet', floor: 'tile', rects: [[281, 333, 535, 515]] },
  { id: '11', nameRu: 'Гардероб', nameKz: 'Гардероб', descRu: 'Гардеробная при спальне, стеллажи с двух сторон.', descKz: 'Жатын бөлмеге қарасты гардероб, екі жағында сөрелер.', zone: 'utility', floor: 'light', rects: [[281, 176, 535, 333]] },
  { id: '12', nameRu: 'Спальня', nameKz: 'Жатын бөлме', descRu: 'Кровать 2000 мм, вход в свою гардеробную и санузел.', descKz: 'Төсек 2000 мм, жеке гардероб пен санузелге кіру.', zone: 'bedroom', floor: 'wood', rects: [[535, 176, 889, 515]] },
  { id: '13', nameRu: 'Терраса', nameKz: 'Терраса', descRu: 'Крытая остеклённая терраса 32 м² с диванной группой.', descKz: 'Диван тобы бар 32 м² жабық әйнектелген терраса.', zone: 'terrace', floor: 'deck', rects: [[1402, 167, 1797, 512], [1497, 512, 1797, 859]] },
  { id: '14', nameRu: 'Топка', nameKz: 'Қазандық', descRu: 'Котельная, техническое помещение.', descKz: 'Қазандық, техникалық бөлме.', zone: 'utility', floor: 'tile', rects: [[281, 1074, 529, 1201]] },
  { id: '8а', nameRu: 'Детская · 2-й ярус', nameKz: 'Балалар бөлмесі · 2-қабат', descRu: 'Две кровати 1200×2000 над детской №8, подъём по лестнице.', descKz: '№8 балалар бөлмесінің үстінде екі төсек 1200×2000, баспалдақпен көтерілу.', zone: 'mezzanine', floor: 'wood', rects: [[281, 515, 630, 748]], mezzanine: true },
]

