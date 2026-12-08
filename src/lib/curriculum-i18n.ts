/** Locale-aware curriculum data. English lives in ./curriculum; RU/UZ translations here. */

import { useI18n } from "@/i18n";
import {
  CAREER_OUTCOMES,
  ESL_STAGES,
  LESSON_GROUPS,
  ELP_VALUE_PROPS,
  ELP_AREAS,
  type OutcomeGroup,
} from "./curriculum";

type LessonGroup = { title: string; range: string; text: string };
type ValueProp = { title: string; text: string };

export type CurriculumDict = {
  careerOutcomes: OutcomeGroup[];
  eslStages: OutcomeGroup[];
  lessonGroups: LessonGroup[];
  elpValueProps: ValueProp[];
  elpAreas: string[];
};

const enDict: CurriculumDict = {
  careerOutcomes: CAREER_OUTCOMES,
  eslStages: ESL_STAGES,
  lessonGroups: LESSON_GROUPS,
  elpValueProps: ELP_VALUE_PROPS,
  elpAreas: ELP_AREAS,
};

/* ─────────────────────────── Русский ─────────────────────────── */

const RU_CAREER_OUTCOMES: OutcomeGroup[] = [
  {
    title: "Профессиональное представление и основы тракинга",
    items: [
      "Представлять себя и свою компанию, называть типы коммерческого транспорта.",
      "Называть основные части передней части грузовика: лобовое стекло, дворники, фары и решётку.",
      "Использовать терминологию седельно-сцепного устройства, шкворня и опор прицепа.",
      "Называть базовые инструменты — молоток, гаечный ключ, отвёртку и пассатижи — для мелкого ремонта.",
    ],
  },
  {
    title: "Осмотр и коммуникация по обслуживанию",
    items: [
      "Использовать фразы осмотра: «properly mounted», «no damage», «no leaks».",
      "Проверять и описывать уровни жидкостей (масло, охлаждающая жидкость) и состояние ремней и шлангов двигателя.",
      "Проверять давление в шинах, глубину протектора и состояние тормозных колодок.",
      "Понимать базовую терминологию пневматических тормозов и говорить о компрессорах, воздушных магистралях и соединительных головках.",
    ],
  },
  {
    title: "Склад и погрузка",
    items: [
      "Проходить регистрацию на объекте: общение с контрольно-пропускным пунктом и офисом отгрузки и приёмки.",
      "Сообщать информацию о погрузке и доставке, включая номера грузовика и заказа.",
      "Использовать команды и фразы для подъезда задним ходом к доку, сдвига тандема и установки противооткатных упоров.",
      "Понимать разницу между живой загрузкой и операцией drop-and-hook.",
      "Проверять коносамент (Bill of Lading), сверять номер пломбы и оформлять базовые документы.",
    ],
  },
  {
    title: "Общение с диспетчером",
    items: [
      "Использовать стандартные радиофразы: «Copy that», «10-4», «Heading to».",
      "Сообщать диспетчеру расчётное время прибытия и статус рейса.",
      "Чётко сообщать о пробках, ДТП, задержках и причинах опоздания.",
    ],
  },
  {
    title: "Дорожные знаки и дорожные условия",
    items: [
      "Понимать и обсуждать дорожные знаки: ограничения скорости, предупреждения о низком просвете, ограничения для грузовиков.",
      "Описывать зоны дорожных работ, объезды и перекрытия.",
      "Общаться о сложных условиях вождения: сильный снег, сильный ветер, гололёд.",
    ],
  },
  {
    title: "Вес, топливо и парковка",
    items: [
      "Понимать весовую терминологию: полная масса, нагрузка на ось и допустимые ограничения.",
      "Обсуждать решения при перегрузе: перераспределение груза или сдвиг тандема.",
      "Общаться на заправках о дизеле, DEF и топливных картах.",
      "Находить ночную парковку, использовать зоны отдыха и правильно говорить об аварийных знаках-треугольниках.",
    ],
  },
  {
    title: "Часы работы и электронные журналы",
    items: [
      "Понимать базовые понятия: 11-часовой лимит вождения, 14-часовой рабочий период и 10-часовой отдых.",
      "Понимать и использовать статусы электронного журнала: On-duty, Off-duty и Sleeper Berth.",
    ],
  },
  {
    title: "DOT-инспекции и правоохранительные органы",
    items: [
      "Следовать правильному процессу общения при дорожной инспекции.",
      "Знать, как безопасно остановиться, держать руки на виду и общаться с офицером.",
      "Предъявлять CDL, медицинскую карту, регистрацию и страховые документы по требованию.",
      "Готовиться к вопросам инспектора о маршруте, грузе и часах работы.",
      "Называть и обсуждать обязательное оборудование безопасности: огнетушители, аптечки и запасные предохранители.",
    ],
  },
  {
    title: "Технические проблемы и помощь на дороге",
    items: [
      "Связываться со службой помощи на дороге и чётко описывать проблемы: «Truck won't start».",
      "Достаточно подробно описывать неисправности диспетчеру для первичной диагностики.",
      "Запрашивать эвакуатор или помощь на дороге при необходимости.",
    ],
  },
  {
    title: "Аварии и чрезвычайные ситуации",
    items: [
      "Выполнять базовые процедуры общения после ДТП: обмен данными и фотофиксация повреждений.",
      "Чётко сообщать о травмах, точном местоположении, милевых маркерах и направлении движения.",
    ],
  },
  {
    title: "Груз и коммуникация по безопасности",
    items: [
      "Понимать базовые требования к перевозкам: информационные таблички, специальные документы и процедуры безопасности.",
      "Общаться о повреждённом грузе, отказах в приёмке и расхождениях.",
    ],
  },
  {
    title: "Простой, layover и обсуждение оплаты",
    items: [
      "Общаться и договариваться о простое (detention), layover и вопросах оплаты за пробег.",
    ],
  },
  {
    title: "Итоговое практическое применение",
    items: [
      "Успешно пройти симуляцию DOT-инспекции уровня 1.",
      "Профессионально обсуждать детали и результаты завершённого рейса с менеджером.",
    ],
  },
];

const RU_ESL_OUTCOMES: string[] = [
  "Здороваться, знакомиться и прощаться на английском.",
  "Рассказывать о себе, своей стране и национальности.",
  "Заселяться в отель и бронировать столик в ресторане.",
  "Рассказывать о семье и близких, описывать людей и вещи.",
  "Заказывать еду и напитки, говорить о повседневных привычках.",
  "Говорить о работе и времени, описывать обычный день.",
  "Описывать людей, места и предметы более подробно.",
  "Рассказывать о прошлом и делиться личными историями.",
  "Строить планы на будущее и обсуждать путешествия.",
  "Давать советы и говорить об обязанностях.",
  "Сравнивать людей, предметы и ситуации.",
  "Общаться в путешествиях: аэропорты, отели и магазины.",
  "Рассказывать о жизненном опыте и достижениях.",
  "Выражать мнение и участвовать в простых дискуссиях.",
  "Описывать привычки в прошлом и сравнивать их с настоящим.",
  "Строить условные предложения и говорить о гипотетических ситуациях.",
  "Понимать и пересказывать новости и события.",
  "Решать бытовые ситуации в поездках: жалобы, просьбы и обращения за помощью.",
  "Выражать предположения и делать выводы.",
  "Использовать пассивный залог для описания процессов.",
  "Передавать чужие слова и использовать косвенную речь.",
  "Обсуждать гипотетические и нереальные ситуации.",
  "Писать и понимать формальные и неформальные письма.",
  "Вести деловую переписку и проходить собеседования.",
  "Выражать сожаление и оценивать прошлые решения.",
  "Использовать эмфатические конструкции для усиления смысла.",
  "Обсуждать абстрактные темы: культура, психология и технологии.",
  "Распознавать и использовать идиомы и фразовые глаголы.",
  "Выражать согласие и несогласие, аргументируя своё мнение.",
  "Готовить и проводить презентации на профессиональные темы.",
  "Описывать характер и личность, используя широкий словарный запас.",
  "Обсуждать работу мечты и делиться профессиональным опытом.",
  "Рассказывать о детских воспоминаниях и личных историях.",
  "Анализировать фильмы, книги и произведения искусства.",
  "Обсуждать тайм-менеджмент, деньги и жизненные приоритеты.",
  "Выражать разрешение, обязанность и необходимость в сложных контекстах.",
];

const RU_ESL_STAGES: OutcomeGroup[] = [
  { title: "Стартовый — первый контакт", items: RU_ESL_OUTCOMES.slice(0, 6) },
  { title: "Повседневное общение", items: RU_ESL_OUTCOMES.slice(6, 12) },
  { title: "Опыт и мнение", items: RU_ESL_OUTCOMES.slice(12, 18) },
  { title: "Ситуации и нюансы", items: RU_ESL_OUTCOMES.slice(18, 24) },
  { title: "Профессиональный английский", items: RU_ESL_OUTCOMES.slice(24, 30) },
  { title: "Уверенный английский в реальной жизни", items: RU_ESL_OUTCOMES.slice(30) },
];

const RU_LESSON_GROUPS: LessonGroup[] = [
  { title: "Основы тракинга", range: "Уроки 1–3", text: "Знакомство, компании, типы транспорта и базовая терминология грузовиков." },
  { title: "Части грузовика и прицепа", range: "Уроки 4–6", text: "Передняя часть грузовика, седельно-сцепное устройство, шкворень, опоры прицепа и основное оборудование." },
  { title: "Инструменты и предрейсовый осмотр", range: "Уроки 7–9", text: "Базовые инструменты, фразы осмотра, уровни жидкостей, ремни, шланги и состояние транспорта." },
  { title: "Шины, тормоза и пневмосистемы", range: "Уроки 10–12", text: "Состояние шин, глубина протектора, тормозная терминология, пневматические тормоза, компрессоры и соединительные головки." },
  { title: "Регистрация и погрузка", range: "Уроки 13–15", text: "Регистрация на складе, общение по погрузке и доставке, доки, тандемы и противооткатные упоры." },
  { title: "Груз и документы", range: "Уроки 16–18", text: "Живая загрузка, drop-and-hook, коносамент, пломбы и основная транспортная документация." },
  { title: "Диспетчер и дорожное общение", range: "Уроки 19–21", text: "Радиообмен, время прибытия, статус рейса, пробки, аварии и задержки." },
  { title: "Дорожные знаки и условия", range: "Уроки 22–24", text: "Знаки для грузовиков, зоны дорожных работ, объезды, перекрытия и сложные погодные условия." },
  { title: "Вес, топливо и парковка", range: "Уроки 25–27", text: "Весовая терминология, перегруз, дизель, DEF, топливные карты, парковка и аварийное оборудование." },
  { title: "Часы работы и инспекции", range: "Уроки 28–30", text: "Часы работы (HOS), терминология электронных журналов, дорожные инспекции и общение с офицерами." },
  { title: "Поломки, аварии и ЧС", range: "Уроки 31–33", text: "Помощь на дороге, технические проблемы, аварии, травмы, местоположение и экстренное общение." },
  { title: "Проблемы с грузом и профессиональное общение", range: "Уроки 34–36", text: "Повреждённый груз, отказы в приёмке, простой, layover, вопросы пробега, симуляция DOT-инспекции и профессиональное обсуждение рейса." },
];

const RU_ELP_VALUE_PROPS: ValueProp[] = [
  { title: "Оцените перед наймом", text: "Выявите пробелы в коммуникации до того, как они станут операционной проблемой." },
  { title: "Оценка, специфичная для тракинга", text: "Оценивайте английский в ситуациях профессиональных грузоперевозок, а не только по общим вопросам." },
  { title: "Аудирование и говорение", text: "Проверьте, понимает ли водитель вопросы и может ли давать чёткие ответы." },
  { title: "Реальная коммуникация", text: "Оценка общения, связанного с диспетчеризацией, инспекциями, погрузкой и доставкой, дорожными ситуациями и безопасностью." },
  { title: "Обоснованные решения о найме", text: "Дайте команде найма более чёткое представление о практическом английском водителя." },
];

const RU_ELP_AREAS: string[] = [
  "Понимание речи на слух",
  "Навыки говорения",
  "Терминология тракинга",
  "Понимание вопросов и инструкций",
  "Общение с диспетчером",
  "Общение при погрузке и доставке",
  "Общение на дороге и при инспекциях",
  "Базовое общение по безопасности и эксплуатации",
];

const ruDict: CurriculumDict = {
  careerOutcomes: RU_CAREER_OUTCOMES,
  eslStages: RU_ESL_STAGES,
  lessonGroups: RU_LESSON_GROUPS,
  elpValueProps: RU_ELP_VALUE_PROPS,
  elpAreas: RU_ELP_AREAS,
};

/* ─────────────────────────── O'zbekcha ─────────────────────────── */

const UZ_CAREER_OUTCOMES: OutcomeGroup[] = [
  {
    title: "Professional tanishuv va trucking asoslari",
    items: [
      "O'zini va kompaniyasini tanishtirish, tijorat transporti turlarini aniqlash.",
      "Yuk mashinasining old qismini atash: old oyna, shisha tozalagichlar, faralar va radiator panjarasi.",
      "Beshinchi g'ildirak (fifth wheel), kingpin va tirkama tayanchlari terminologiyasini ishlatish.",
      "Kichik ta'mirlash uchun asosiy asboblarni — bolg'a, kalit, otvertka va qisqichni atash.",
    ],
  },
  {
    title: "Texnik ko'rik va xizmat bo'yicha muloqot",
    items: [
      "Ko'rik iboralarini ishlatish: «properly mounted», «no damage», «no leaks».",
      "Suyuqlik darajalarini (moy, sovutish suyuqligi) hamda dvigatel kamarlari va shlanglari holatini tekshirish va tasvirlash.",
      "Shina bosimi, protektor chuqurligi va tormoz kolodkalari holatini tekshirish.",
      "Havo tormozlari terminologiyasini tushunish va kompressorlar, havo magistrallari va ulanish karmaklari haqida gapirish.",
    ],
  },
  {
    title: "Ombor va yuklash",
    items: [
      "Obyektga kirish jarayonini bajarish: nazorat punkti va jo'natish/qabul qilish bo'limi bilan muloqot.",
      "Yuk mashinasi va buyurtma raqamlarini o'z ichiga olgan yuklash va yetkazish ma'lumotlarini yetkazish.",
      "Dokka orqa tomondan kirish, tandemni surish va g'ildirak tiygichlarini qo'yish iboralarini ishlatish.",
      "Jonli yuklash va drop-and-hook operatsiyasi orasidagi farqni tushunish.",
      "Bill of Lading ni tekshirish, plomba raqamini solishtirish va asosiy hujjatlarni to'ldirish.",
    ],
  },
  {
    title: "Dispetcher bilan muloqot",
    items: [
      "Standart radio iboralarni ishlatish: «Copy that», «10-4», «Heading to».",
      "Dispetcherga taxminiy yetib borish vaqtini va reys holatini xabar qilish.",
      "Tirbandliklar, avariyalar, kechikishlar va ularning sabablarini aniq yetkazish.",
    ],
  },
  {
    title: "Yo'l belgilari va yo'l sharoitlari",
    items: [
      "Yo'l belgilarini tushunish va muhokama qilish: tezlik cheklovlari, past balandlik ogohlantirishlari va yuk mashinalari uchun cheklovlar.",
      "Qurilish zonalari, aylanma yo'llar va yo'l yopilishlarini tasvirlash.",
      "Qiyin haydash sharoitlari haqida muloqot: kuchli qor, kuchli shamol va yashirin muz.",
    ],
  },
  {
    title: "Og'irlik, yoqilg'i va parking",
    items: [
      "Og'irlik terminologiyasini tushunish: umumiy og'irlik, o'qqa yuk va qonuniy cheklovlar.",
      "Ortiqcha yuk muammosini hal qilish usullarini muhokama qilish: yukni qayta taqsimlash yoki tandemni surish.",
      "Yoqilg'i shoxobchalarida dizel, DEF va yoqilg'i kartalari haqida muloqot qilish.",
      "Tungi parking topish, dam olish zonalaridan foydalanish va favqulodda uchburchak belgilar haqida to'g'ri gapirish.",
    ],
  },
  {
    title: "Ish soatlari va elektron jurnallar",
    items: [
      "Asosiy tushunchalarni bilish: 11 soatlik haydash limiti, 14 soatlik ish davri va 10 soatlik dam olish.",
      "Elektron jurnal statuslarini tushunish va ishlatish: On-duty, Off-duty va Sleeper Berth.",
    ],
  },
  {
    title: "DOT inspeksiyalari va huquq-tartibot organlari",
    items: [
      "Yo'l inspeksiyasida to'g'ri muloqot jarayoniga amal qilish.",
      "Xavfsiz to'xtash, qo'llarni ko'rinadigan ushlab turish va xodim bilan muloqot qilishni bilish.",
      "Talab qilinganda CDL, tibbiy karta, ro'yxatga olish va sug'urta hujjatlarini taqdim etish.",
      "Inspektorning marshrut, yuk va ish soatlari haqidagi savollariga tayyorlanish.",
      "Majburiy xavfsizlik jihozlarini aniqlash: o't o'chirgichlar, dorilar qutisi va ehtiyot saqlagichlar.",
    ],
  },
  {
    title: "Texnik muammolar va yo'ldagi yordam",
    items: [
      "Yo'l yordami xizmatiga murojaat qilish va muammolarni aniq tasvirlash: «Truck won't start».",
      "Dastlabki diagnostika uchun dispetcherga nosozliklarni batafsil tasvirlash.",
      "Zarur bo'lganda evakuator yoki yo'l yordamini so'rash.",
    ],
  },
  {
    title: "Avariyalar va favqulodda vaziyatlar",
    items: [
      "Avariyadan keyingi asosiy muloqot jarayonlarini bajarish: ma'lumot almashish va zararni foto bilan qayd etish.",
      "Jarohatlar, aniq joylashuv, mil belgilari va harakat yo'nalishini aniq xabar qilish.",
    ],
  },
  {
    title: "Yuk va xavfsizlik bo'yicha muloqot",
    items: [
      "Asosiy tashish talablarini tushunish: plakatlar, maxsus hujjatlar va xavfsizlik tartibi.",
      "Shikastlangan yuk, qabul qilishdan rad etish va nomuvofiqliklar haqida muloqot qilish.",
    ],
  },
  {
    title: "Detention, layover va to'lov muhokamasi",
    items: [
      "Detention, layover va kilometrga bog'liq to'lov masalalari bo'yicha muloqot va muzokara qilish.",
    ],
  },
  {
    title: "Yakuniy amaliy qo'llash",
    items: [
      "DOT 1-darajali inspeksiya simulyatsiyasini muvaffaqiyatli yakunlash.",
      "Yakunlangan reys tafsilotlari va natijasini menejer bilan professional muhokama qilish.",
    ],
  },
];

const UZ_ESL_OUTCOMES: string[] = [
  "Ingliz tilida salomlashish, tanishish va xayrlashish.",
  "O'zi, mamlakati va millati haqida gapirish.",
  "Mehmonxonaga joylashish va restoranda stol band qilish.",
  "Oila va yaqinlar haqida gapirish, odamlar va narsalarni tasvirlash.",
  "Ovqat va ichimlik buyurtma qilish, kundalik odatlar haqida gapirish.",
  "Ish va vaqt haqida gapirish, oddiy kunni tasvirlash.",
  "Odamlar, joylar va narsalarni batafsilroq tasvirlash.",
  "O'tmish haqida gapirish va shaxsiy hikoyalar bilan bo'lishish.",
  "Kelajak uchun reja tuzish va sayohatni muhokama qilish.",
  "Maslahat berish va majburiyatlar haqida gapirish.",
  "Odamlar, narsalar va vaziyatlarni solishtirish.",
  "Sayohatda kundalik muloqot: aeroportlar, mehmonxonalar va xaridlar.",
  "Hayotiy tajriba va yutuqlar haqida gapirish.",
  "Fikr bildirish va oddiy munozaralarda qatnashish.",
  "O'tmishdagi odatlarni tasvirlash va hozirgi bilan solishtirish.",
  "Shartli gaplar tuzish va gipotezik vaziyatlar haqida gapirish.",
  "Yangiliklar va voqealarni tushunib, qayta gapirib berish.",
  "Sayohatdagi kundalik vaziyatlarni hal qilish: shikoyatlar, so'rovlar va yordam so'rash.",
  "Taxmin bildirish va xulosa chiqarish.",
  "Jarayonlarni tasvirlash uchun passiv konstruksiyadan foydalanish.",
  "Boshqalarning so'zlarini yetkazish va bilvosita nutqdan foydalanish.",
  "Gipotezik va unreal vaziyatlarni muhokama qilish.",
  "Rasmiy va norasmiy xatlar yozish va tushunish.",
  "Professional yozishmalarni yuritish va ish suhbatlarida qatnashish.",
  "Afsuslanish bildirish va o'tmishdagi qarorlarni baholash.",
  "Ma'noni kuchaytirish uchun emfatik konstruksiyalardan foydalanish.",
  "Mavhum mavzularni muhokama qilish: madaniyat, psixologiya va texnologiya.",
  "Idioma va fraza fe'llarni tanish va ishlatish.",
  "Rozilik va norozilik bildirish, fikrni dalillar bilan qo'llab-quvvatlash.",
  "Professional mavzularda taqdimot tayyorlash va o'tkazish.",
  "Xarakter va shaxsni keng lug'at bilan tasvirlash.",
  "Orzudagi ish haqida gapirish va professional tajriba bilan bo'lishish.",
  "Bolalik xotiralari va shaxsiy hikoyalar haqida gapirish.",
  "Filmlar, kitoblar va san'at asarlarini tahlil qilish.",
  "Vaqt boshqaruvi, pul va hayotiy ustuvorliklarni muhokama qilish.",
  "Ruxsat, majburiyat va zaruratni murakkabroq kontekstlarda ifodalash.",
];

const UZ_ESL_STAGES: OutcomeGroup[] = [
  { title: "Starter — birinchi muloqot", items: UZ_ESL_OUTCOMES.slice(0, 6) },
  { title: "Kundalik muloqot", items: UZ_ESL_OUTCOMES.slice(6, 12) },
  { title: "Tajriba va fikr", items: UZ_ESL_OUTCOMES.slice(12, 18) },
  { title: "Vaziyatlar va nozikliklar", items: UZ_ESL_OUTCOMES.slice(18, 24) },
  { title: "Professional ingliz tili", items: UZ_ESL_OUTCOMES.slice(24, 30) },
  { title: "Ishonchli real ingliz tili", items: UZ_ESL_OUTCOMES.slice(30) },
];

const UZ_LESSON_GROUPS: LessonGroup[] = [
  { title: "Trucking asoslari", range: "1–3-darslar", text: "Tanishuv, kompaniyalar, transport turlari va asosiy yuk mashinasi terminologiyasi." },
  { title: "Yuk mashinasi va tirkama qismlari", range: "4–6-darslar", text: "Old qism detallari, fifth wheel, kingpin, tirkama tayanchlari va asosiy jihozlar terminologiyasi." },
  { title: "Asboblar va yo'l oldi ko'rik", range: "7–9-darslar", text: "Asosiy asboblar, ko'rik iboralari, suyuqlik darajalari, kamarlar, shlanglar va transport holati." },
  { title: "Shinalar, tormozlar va havo tizimlari", range: "10–12-darslar", text: "Shina holati, protektor chuqurligi, tormoz terminologiyasi, havo tormozlari, kompressorlar va ulanish karmaklari." },
  { title: "Kirish va yuklash", range: "13–15-darslar", text: "Omborga kirish, yuklash/yetkazish muloqoti, doklar, tandemlar va g'ildirak tiygichlari." },
  { title: "Yuk va hujjatlar", range: "16–18-darslar", text: "Jonli yuklash, drop-and-hook, Bill of Lading, plombalar va asosiy yuk hujjatlari." },
  { title: "Dispetcher va yo'l muloqoti", range: "19–21-darslar", text: "Radio muloqot, yetib borish vaqti, reys holati, tirbandlik, avariyalar va kechikishlar." },
  { title: "Yo'l belgilari va sharoitlar", range: "22–24-darslar", text: "Yuk mashinalari uchun belgilar, qurilish zonalari, aylanma yo'llar, yopilishlar va qiyin ob-havo." },
  { title: "Og'irlik, yoqilg'i va parking", range: "25–27-darslar", text: "Og'irlik terminologiyasi, ortiqcha yuk, dizel, DEF, yoqilg'i kartalari, parking va favqulodda jihozlar." },
  { title: "Ish soatlari va inspeksiyalar", range: "28–30-darslar", text: "Ish soatlari (HOS), elektron jurnal terminologiyasi, yo'l inspeksiyalari va xodimlar bilan muloqot." },
  { title: "Nosozliklar, avariyalar va favqulodda vaziyatlar", range: "31–33-darslar", text: "Yo'l yordami, texnik muammolar, avariyalar, jarohatlar, joylashuv va favqulodda muloqot." },
  { title: "Yuk muammolari va professional muloqot", range: "34–36-darslar", text: "Shikastlangan yuk, rad etilgan yuklar, detention, layover, kilometr masalalari, DOT inspeksiya simulyatsiyasi va professional reys muloqoti." },
];

const UZ_ELP_VALUE_PROPS: ValueProp[] = [
  { title: "Ishga olishdan oldin baholang", text: "Muloqotdagi bo'shliqlarni ular operatsion muammoga aylanishidan oldin aniqlang." },
  { title: "Truckingga maxsus baholash", text: "Ingliz tilini professional trucking vaziyatlarida baholang, faqat umumiy savollarga tayanmang." },
  { title: "Tinglash va gapirish", text: "Haydovchi savollarni tushunishi va aniq javob bera olishini tekshiring." },
  { title: "Real muloqot", text: "Dispetcher, inspeksiyalar, yuklash/yetkazish, yo'l vaziyatlari va xavfsizlikka oid muloqotni baholang." },
  { title: "Yaxshiroq ishga olish qarorlari", text: "Ishga olish jamoangizga haydovchining amaliy ingliz tili haqida aniqroq tasavvur bering." },
];

const UZ_ELP_AREAS: string[] = [
  "Tinglab tushunish",
  "Gapirish qobiliyati",
  "Trucking terminologiyasi",
  "Savol va ko'rsatmalarni tushunish",
  "Dispetcher bilan muloqot",
  "Yuklash va yetkazish muloqoti",
  "Yo'l va inspeksiya bilan bog'liq muloqot",
  "Asosiy xavfsizlik va operatsion muloqot",
];

const uzDict: CurriculumDict = {
  careerOutcomes: UZ_CAREER_OUTCOMES,
  eslStages: UZ_ESL_STAGES,
  lessonGroups: UZ_LESSON_GROUPS,
  elpValueProps: UZ_ELP_VALUE_PROPS,
  elpAreas: UZ_ELP_AREAS,
};

const DICTS = { en: enDict, ru: ruDict, uz: uzDict } as const;

/** Returns curriculum content in the current UI language. */
export function useCurriculum(): CurriculumDict {
  const { locale } = useI18n();
  return DICTS[locale];
}
