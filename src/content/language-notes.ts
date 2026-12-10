/**
 * Рубрика «Заметки о языках»: список всех статей сайта.
 * Новые статьи добавляйте в начало массива — они первыми попадут на главную.
 */

export type LanguageNoteRoute =
  | "/zametki/tayvanskiy-kitayskiy"
  | "/zametki/avstriyskiy-nemeckiy"
  | "/zametki/delo-ne-v-angliyskom"
  | "/zachem-uchit-angliyskiy-i-nemetskiy"
  | "/zachem-uchit-kitayskiy-yazyk";

export type LanguageNoteTopic = "Немецкий" | "Английский" | "Китайский" | "Языки и мир";

export interface LanguageNote {
  to: LanguageNoteRoute;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  topics: LanguageNoteTopic[];
  image: string;
  imageAlt: string;
  /** Дата публикации, YYYY-MM-DD */
  published: string;
  readingMinutes: number;
}

export const SITE_URL = "https://alexey-deutsch.ru";

export const languageNotes: LanguageNote[] = [
  {
    to: "/zametki/tayvanskiy-kitayskiy",
    title: "Тайваньский китайский: отличия от китайского в КНР",
    shortTitle: "Тайваньский китайский",
    description:
      "Традиционные иероглифы, чжуинь вместо пиньиня, мягкое произношение, другие слова и TOCFL вместо HSK — и почему 土豆 на Тайване значит «арахис».",
    category: "Китайский · Тайвань",
    topics: ["Китайский"],
    image: "/taichung-temple.jpg",
    imageAlt: "Один из множества храмов в Тайчунге, Тайвань",
    published: "2026-12-11",
    readingMinutes: 7,
  },
  {
    to: "/zametki/avstriyskiy-nemeckiy",
    title: "Австрийский немецкий: отличия от немецкого в Германии",
    shortTitle: "Австрийский немецкий",
    description:
      "Semmel вместо Brötchen, Jänner вместо Januar, диалект и слово Oida: чем австрийский немецкий отличается от германского и какой экзамен сдавать.",
    category: "Немецкий · Австрия",
    topics: ["Немецкий"],
    image: "/jku-linz-university.jpg",
    imageAlt: "Университет Кеплера JKU в Линце зимой",
    published: "2026-12-11",
    readingMinutes: 8,
  },
  {
    to: "/zametki/delo-ne-v-angliyskom",
    title: "Дело не в английском: как я помог 11-летнему ученику, которому мешало внимание, а не язык",
    shortTitle: "Дело не в английском",
    description:
      "История 11-летнего ученика: устно отвечал верно, а письменно ошибался. Как отличить «не знает» от «не слушает» и 7 приёмов, которые подняли оценки.",
    category: "Английский · школьникам",
    topics: ["Английский"],
    image: "/comic-kto-vinovat.png",
    imageAlt: "Комикс: родители думают, что ребёнок не знает английский, а дело во внимании",
    published: "2026-12-11",
    readingMinutes: 9,
  },
  {
    to: "/zachem-uchit-angliyskiy-i-nemetskiy",
    title: "Зачем учить английский и немецкий",
    shortTitle: "Зачем учить английский и немецкий",
    description:
      "О том, почему учебных записей недостаточно и как подготовить слух к живому языку в Европе.",
    category: "Английский и немецкий",
    topics: ["Немецкий", "Английский", "Языки и мир"],
    image: "/english_1.jpg",
    imageAlt: "Иллюстрация к статье об английском и немецком языках",
    published: "2026-12-03",
    readingMinutes: 6,
  },
  {
    to: "/zachem-uchit-kitayskiy-yazyk",
    title: "Зачем учить китайский язык",
    shortTitle: "Зачем учить китайский",
    description: "Китайский в современном мире, первые сложности языка и опыт учёбы на Тайване.",
    category: "Мандаринский китайский",
    topics: ["Китайский", "Языки и мир"],
    image: "/chines_1.jpg",
    imageAlt: "Иллюстрация к статье о китайском языке",
    published: "2026-12-03",
    readingMinutes: 6,
  },
];

export const getNote = (to: LanguageNoteRoute) => {
  const note = languageNotes.find((item) => item.to === to);
  if (!note) throw new Error(`Unknown note ${to}`);
  return note;
};

export const formatNoteDate = (date: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${date}T12:00:00Z`),
  );
