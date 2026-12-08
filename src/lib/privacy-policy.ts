import type { Locale } from "@/i18n";

export type PrivacyRow = {
  category: string;
  collect: string;
  why: string;
  retention: string;
};

export type PrivacyBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "table"; rows: PrivacyRow[] }
  | { kind: "email" }
  | { kind: "signature"; lines: string[] };

export type PrivacySection = { n: number; title: string; blocks: PrivacyBlock[] };

export type PrivacyPolicy = {
  entity: string;
  tableHead: { category: string; collect: string; why: string; retention: string };
  sections: PrivacySection[];
};

export const PRIVACY_POLICY: Record<Locale, PrivacyPolicy> = {
  en: {
    entity: `Skillway (I AND A FLEET SOLUTIONS)`,
    tableHead: { category: "Category", collect: "What we collect", why: "Why", retention: "Retention" },
    sections: [
      {
        n: 1,
        title: "WHO WE ARE",
        blocks: [
          {
            kind: "p",
            text: `This Privacy Policy explains how I AND A FLEET SOLUTIONS ("Skillway", "Company", "we", "us", "our"), registered in Tashkent, Uzbekistan, at Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona, collects, uses, and protects the personal data of people who use our website and educational services — Career English: Trucking, English as a Second Language, the English Language Proficiency Test, and related corporate training and testing services (together, the "Services").`,
          },
          {
            kind: "p",
            text: `If you have any questions about this Policy or about your personal data, you can contact us at skillwayenglish@gmail.com.`,
          },
        ],
      },
      {
        n: 2,
        title: "GOVERNING LAW",
        blocks: [
          {
            kind: "p",
            text: `This Policy is drafted primarily in accordance with the legislation of the Republic of Uzbekistan on personal data, including the Law of the Republic of Uzbekistan "On Personal Data" and related regulations. Because a significant part of our learners and corporate clients are located in the United States, we also aim, where reasonably possible, to apply core privacy principles widely recognized under United States privacy law — for example, being transparent about the data we collect and not selling personal data to third parties for their own independent marketing purposes. This Policy does not represent full compliance with any specific United States state privacy statute (such as the California Consumer Privacy Act) unless expressly stated, and does not apply the EU General Data Protection Regulation (GDPR) or United Kingdom data protection law, as Skillway does not currently offer Services to residents of the European Union or the United Kingdom.`,
          },
        ],
      },
      {
        n: 3,
        title: "PERSONAL DATA WE COLLECT",
        blocks: [
          { kind: "p", text: `We collect the following categories of personal data:` },
          {
            kind: "table",
            rows: [
              {
                category: "Contact & registration data",
                collect: "Name, phone number, email address",
                why: "Register you; communicate with you; provide trial lessons and Services",
                retention: "1 year after your course/relationship ends",
              },
              {
                category: "Payment evidence",
                collect: "Payment receipt/confirmation from Octobank (we do not receive your card number)",
                why: "Proof of payment; accounting",
                retention: "3 months after course/Service completion",
              },
              {
                category: "Attendance photos",
                collect: "A photo taken during each lesson",
                why: "Evidence the lesson took place and that you attended",
                retention: "1 year after course ends",
              },
              {
                category: "Learning & progress data",
                collect: "Homework, test/placement results, LMS records, progress notes",
                why: "Track and report your learning progress",
                retention: "1 year after course ends",
              },
              {
                category: "Communication records",
                collect: "Messages with teachers/support; trial lesson and corporate requests",
                why: "Respond to you; keep a record of agreements",
                retention: "1 year after the matter is closed",
              },
              {
                category: "Occasional lesson recordings",
                collect: "Audio/video of a specific lesson (not routine)",
                why: "Internal quality control only; not shared with third parties",
                retention: "Deleted once the quality review is complete",
              },
              {
                category: "Corporate client data",
                collect: "Names/contact details of drivers or employees, submitted by the corporate client",
                why: "Provide training/testing; report results to the requesting corporate client",
                retention: "1 year after the program ends",
              },
              {
                category: "Marketing data",
                collect:
                  "Information from your interactions with our pages on Instagram, Facebook, TikTok, Telegram, WhatsApp, Google, YouTube",
                why: "Communicate about our Services; run ad campaigns",
                retention: "Per platform policy; deleted from our records once no longer needed",
              },
              {
                category: "Website data",
                collect: "IP address, browser/device type, pages visited (via cookies/basic analytics)",
                why: "Website functioning and analytics",
                retention: "See Section 10 (Cookies)",
              },
            ],
          },
        ],
      },
      {
        n: 4,
        title: "HOW WE USE YOUR PERSONAL DATA",
        blocks: [
          { kind: "p", text: `We use the personal data described in Section 3 to:` },
          {
            kind: "ul",
            items: [
              "register you for and provide the Services you request, including trial lessons;",
              "verify that lessons and tests actually took place (through attendance photos and, in some cases, lesson recordings);",
              "track and report on your learning progress, including to corporate clients that requested training or testing for their employees;",
              "process payments through our payment partner, Octobank, and keep evidence of payment for accounting purposes;",
              "communicate with you about your course, schedule changes, and support requests;",
              "maintain and improve the quality of teaching, including through internal review of occasional lesson recordings;",
              "run advertising campaigns and communicate with you if you engage with our pages on Instagram, Facebook, TikTok, Telegram, WhatsApp, Google, or YouTube;",
              "comply with applicable legal, accounting, and regulatory requirements, including requirements of our acquiring bank.",
            ],
          },
          {
            kind: "p",
            text: `We do not sell personal data to third parties, and we do not use personal data for any purpose not described in this Policy without asking for your agreement first.`,
          },
        ],
      },
      {
        n: 5,
        title: "LEGAL BASIS FOR PROCESSING",
        blocks: [
          { kind: "p", text: `We process personal data on the following bases:` },
          {
            kind: "ul",
            items: [
              "your consent, given when you register for a trial lesson, course, or test, or when you interact with our pages on social media and messaging platforms;",
              "performance of the agreement between you (or the corporate client acting on your behalf) and Skillway;",
              "our legitimate business interests, such as quality control, safety, and fraud prevention, balanced against your rights; and",
              "compliance with legal obligations, including accounting and payment-related requirements under the legislation of the Republic of Uzbekistan.",
            ],
          },
        ],
      },
      {
        n: 6,
        title: "PAYMENT DATA",
        blocks: [
          {
            kind: "p",
            text: `Payments for our Services are processed through our acquiring partner, Octobank. Skillway does not receive, see, or store your bank card number or other card credentials — these are handled directly and securely by Octobank in accordance with applicable payment card industry requirements. Skillway keeps only the payment receipt/confirmation issued for a transaction, as evidence of payment for accounting purposes, for 3 (three) months after completion of the relevant course or Service.`,
          },
        ],
      },
      {
        n: 7,
        title: "CORPORATE CLIENTS",
        blocks: [
          {
            kind: "p",
            text: `Some drivers and employees are enrolled in our Services by a corporate client (for example, a trucking company arranging training or an English Language Proficiency Test for its drivers). In these cases, the corporate client provides us with the relevant contact information directly. The corporate client is responsible for informing its own employees or drivers that their personal data is being shared with Skillway for the purpose of training or testing.`,
          },
          {
            kind: "p",
            text: `Where a corporate client has paid for and requested the English Language Proficiency Test (or another Service) for its own drivers/employees, we share the relevant test results and certificate with that corporate client, as this is the purpose for which the test was requested and paid for.`,
          },
        ],
      },
      {
        n: 8,
        title: "THIRD PARTIES AND SERVICE PROVIDERS",
        blocks: [
          {
            kind: "p",
            text: `To provide the Services, we work with a limited number of trusted service providers, including:`,
          },
          {
            kind: "ul",
            items: [
              "Octobank, for payment processing (acquiring);",
              "video-conferencing platforms such as Zoom and Google Meet, used to deliver online lessons;",
              "CRM and LMS tools such as Zoho, amoCRM, Bitrix24, and/or 1C, used to manage student records, communication, and learning progress; and",
              "advertising and social platforms including Instagram, Facebook, TikTok, Telegram, WhatsApp, Google, and YouTube, used for marketing and communication.",
            ],
          },
          {
            kind: "p",
            text: `Some of these providers (including Zoom, Google, Meta [Instagram, Facebook, WhatsApp], and TikTok) are companies located outside of Uzbekistan and the United States, and personal data processed through their platforms may therefore be transferred to and processed in other countries. We only work with well-established, widely used providers and only share the minimum personal data necessary for them to provide their services to us.`,
          },
          {
            kind: "p",
            text: `We do not sell your personal data to any third party, and we do not share lesson recordings with any third party.`,
          },
        ],
      },
      {
        n: 9,
        title: "LESSON ATTENDANCE PHOTOS AND RECORDINGS",
        blocks: [
          {
            kind: "p",
            text: `As standard practice, a photo may be taken during each lesson as evidence that the lesson took place and that you attended. This is used only for attendance and quality verification purposes.`,
          },
          {
            kind: "p",
            text: `In addition, on an occasional (not routine) basis, a lesson may be recorded (audio and/or video) for internal quality control purposes. Such recordings are used only by Skillway internally and are not shared with any third party, including corporate clients, unless you are separately informed and agree otherwise.`,
          },
        ],
      },
      {
        n: 10,
        title: "COOKIES AND WEBSITE DATA",
        blocks: [
          {
            kind: "p",
            text: `Our website may use cookies and similar technologies (such as basic analytics tools) to help the website function properly and to understand how it is used. This may include technical information such as your IP address, browser type, device type, and pages visited. We do not intentionally collect any personal data beyond this standard technical information through the website itself. You can control cookies through your browser settings; disabling cookies may affect how the website functions.`,
          },
        ],
      },
      {
        n: 11,
        title: "DATA RETENTION",
        blocks: [
          {
            kind: "p",
            text: `We keep personal data only for as long as reasonably necessary for the purposes described in this Policy, and in particular:`,
          },
          {
            kind: "ul",
            items: [
              "contact/registration data, attendance photos, learning and progress data, and communication records: for 1 (one) year after the end of your course or the relevant engagement with Skillway;",
              "payment receipts and related evidence: for 3 (three) months after completion of the relevant course or Service;",
              "occasional lesson recordings: only for as long as necessary to complete the relevant quality review, after which they are deleted;",
              "corporate client data submitted for training/testing: for 1 (one) year after the end of the relevant program.",
            ],
          },
          {
            kind: "p",
            text: `These periods may be extended where required by applicable law (for example, accounting or tax legislation), or where necessary to resolve a dispute or complaint.`,
          },
        ],
      },
      {
        n: 12,
        title: "DATA SECURITY",
        blocks: [
          {
            kind: "p",
            text: `We take reasonable technical and organizational measures to protect personal data against unauthorized access, loss, or misuse, including limiting access to personal data to personnel who need it to perform their duties, and by relying on established, reputable third-party providers (such as Octobank for payments) rather than handling sensitive payment data ourselves. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.`,
          },
        ],
      },
      {
        n: 13,
        title: "MINIMUM AGE",
        blocks: [
          {
            kind: "p",
            text: `Our Services are intended for adults. The minimum age to use any Skillway Service — Career English: Trucking, English as a Second Language, and the English Language Proficiency Test — is 18 (eighteen) years old. We do not knowingly collect personal data from anyone under 18. If we learn that we have inadvertently collected personal data from someone under 18, we will take reasonable steps to delete it.`,
          },
        ],
      },
      {
        n: 14,
        title: "YOUR REQUESTS REGARDING YOUR PERSONAL DATA",
        blocks: [
          {
            kind: "p",
            text: `Skillway does not currently offer an automated self-service system for accessing, correcting, or deleting your personal data, as our records are maintained across several tools rather than in one central system. However, if you have a question or request regarding your personal data, you may contact us at skillwayenglish@gmail.com, and we will make reasonable efforts to respond and address your request within a reasonable time, taking into account our recordkeeping practices and any retention obligations described in this Policy.`,
          },
        ],
      },
      {
        n: 15,
        title: "CHANGES TO THIS POLICY",
        blocks: [
          {
            kind: "p",
            text: `We may update this Privacy Policy from time to time, for example to reflect changes in our Services or in applicable law. The updated version will be posted with a new "Last updated" date. Your continued use of the Services after an update means you accept the revised Policy.`,
          },
        ],
      },
      {
        n: 16,
        title: "CONTACT US",
        blocks: [
          {
            kind: "p",
            text: `If you have any questions about this Privacy Policy or about how we handle your personal data, please contact us:`,
          },
          { kind: "email" },
          {
            kind: "signature",
            lines: [
              `I AND A FLEET SOLUTIONS ("Skillway")`,
              `Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona`,
              `Tashkent, Uzbekistan`,
            ],
          },
        ],
      },
    ],
  },

  ru: {
    entity: `Skillway (I AND A FLEET SOLUTIONS)`,
    tableHead: {
      category: "Категория",
      collect: "Что мы собираем",
      why: "Зачем",
      retention: "Срок хранения",
    },
    sections: [
      {
        n: 1,
        title: "КТО МЫ",
        blocks: [
          {
            kind: "p",
            text: `Настоящая Политика конфиденциальности объясняет, каким образом компания I AND A FLEET SOLUTIONS («Skillway», «Компания», «мы», «нас», «наш»), зарегистрированная в городе Ташкент, Республика Узбекистан, по адресу: Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona, собирает, использует и защищает персональные данные лиц, пользующихся нашим сайтом и образовательными услугами — Career English: Trucking, English as a Second Language, English Language Proficiency Test, а также сопутствующими корпоративными услугами по обучению и тестированию (далее совместно — «Услуги»).`,
          },
          {
            kind: "p",
            text: `Если у вас есть вопросы относительно настоящей Политики или ваших персональных данных, вы можете связаться с нами по адресу skillwayenglish@gmail.com.`,
          },
        ],
      },
      {
        n: 2,
        title: "ПРИМЕНИМОЕ ЗАКОНОДАТЕЛЬСТВО",
        blocks: [
          {
            kind: "p",
            text: `Настоящая Политика составлена преимущественно в соответствии с законодательством Республики Узбекистан о персональных данных, включая Закон Республики Узбекистан «О персональных данных» и связанные с ним нормативные акты. Поскольку значительная часть наших учеников и корпоративных клиентов находится в Соединённых Штатах Америки, мы также стремимся, насколько это разумно возможно, применять основные принципы конфиденциальности, широко признанные в законодательстве США о конфиденциальности — например, прозрачность в отношении собираемых данных и отказ от продажи персональных данных третьим лицам в их собственных маркетинговых целях. Настоящая Политика не является подтверждением полного соответствия какому-либо конкретному закону штата США о конфиденциальности (например, Калифорнийскому закону о защите прав потребителей — CCPA), если иное прямо не указано, и не применяет Общий регламент по защите данных (GDPR) Европейского союза или законодательство Великобритании о защите данных, поскольку Skillway в настоящее время не предоставляет Услуги резидентам Европейского союза или Великобритании.`,
          },
        ],
      },
      {
        n: 3,
        title: "ПЕРСОНАЛЬНЫЕ ДАННЫЕ, КОТОРЫЕ МЫ СОБИРАЕМ",
        blocks: [
          { kind: "p", text: `Мы собираем следующие категории персональных данных:` },
          {
            kind: "table",
            rows: [
              {
                category: "Контактные и регистрационные данные",
                collect: "Имя, номер телефона, адрес электронной почты",
                why: "Регистрация; связь с вами; предоставление пробных уроков и Услуг",
                retention: "1 год после окончания курса/взаимодействия",
              },
              {
                category: "Подтверждение оплаты",
                collect: "Квитанция/подтверждение платежа от Octobank (номер карты мы не получаем)",
                why: "Доказательство оплаты; бухгалтерский учёт",
                retention: "3 месяца после завершения курса/Услуги",
              },
              {
                category: "Фотографии посещаемости",
                collect: "Фотография, сделанная во время каждого урока",
                why: "Доказательство того, что урок состоялся и что вы его посетили",
                retention: "1 год после окончания курса",
              },
              {
                category: "Данные об обучении и прогрессе",
                collect:
                  "Домашние задания, результаты тестов/вступительного тестирования, записи LMS, заметки о прогрессе",
                why: "Отслеживание и предоставление отчётов об учебном прогрессе",
                retention: "1 год после окончания курса",
              },
              {
                category: "Записи коммуникаций",
                collect:
                  "Переписка с преподавателями/поддержкой; заявки на пробный урок и корпоративные запросы",
                why: "Ответ на ваши обращения; ведение записи договорённостей",
                retention: "1 год после закрытия вопроса",
              },
              {
                category: "Отдельные записи уроков",
                collect: "Аудио/видеозапись конкретного урока (не на регулярной основе)",
                why: "Только внутренний контроль качества; не передаётся третьим лицам",
                retention: "Удаляется после завершения проверки качества",
              },
              {
                category: "Данные корпоративных клиентов",
                collect:
                  "Имена/контактные данные водителей или сотрудников, предоставленные корпоративным клиентом",
                why: "Предоставление обучения/тестирования; передача результатов заказавшему корпоративному клиенту",
                retention: "1 год после окончания программы",
              },
              {
                category: "Маркетинговые данные",
                collect:
                  "Информация из вашего взаимодействия с нашими страницами в Instagram, Facebook, TikTok, Telegram, WhatsApp, Google, YouTube",
                why: "Коммуникация об Услугах; проведение рекламных кампаний",
                retention: "Согласно политике платформы; удаляется, когда более не требуется",
              },
              {
                category: "Данные сайта",
                collect:
                  "IP-адрес, тип браузера/устройства, посещённые страницы (через cookie/базовую аналитику)",
                why: "Работа сайта и аналитика",
                retention: "См. раздел 10 (Cookie)",
              },
            ],
          },
        ],
      },
      {
        n: 4,
        title: "КАК МЫ ИСПОЛЬЗУЕМ ВАШИ ПЕРСОНАЛЬНЫЕ ДАННЫЕ",
        blocks: [
          { kind: "p", text: `Мы используем персональные данные, указанные в разделе 3, для того, чтобы:` },
          {
            kind: "ul",
            items: [
              "регистрировать вас и предоставлять запрошенные Услуги, включая пробные уроки;",
              "подтверждать, что уроки и тестирования действительно состоялись (с помощью фотографий, подтверждающих посещаемость, и, в отдельных случаях, записей уроков);",
              "отслеживать и предоставлять отчёты об учебном прогрессе, в том числе корпоративным клиентам, заказавшим обучение или тестирование для своих сотрудников;",
              "обрабатывать платежи через нашего платёжного партнёра Octobank и хранить подтверждение оплаты для целей бухгалтерского учёта;",
              "связываться с вами по вопросам курса, изменений расписания и запросов в поддержку;",
              "поддерживать и повышать качество преподавания, в том числе посредством внутреннего просмотра отдельных записей уроков;",
              "проводить рекламные кампании и связываться с вами, если вы взаимодействуете с нашими страницами в Instagram, Facebook, TikTok, Telegram, WhatsApp, Google или YouTube;",
              "соблюдать применимые юридические, бухгалтерские и регуляторные требования, включая требования нашего банка-эквайера.",
            ],
          },
          {
            kind: "p",
            text: `Мы не продаём персональные данные третьим лицам и не используем персональные данные в целях, не указанных в настоящей Политике, без предварительного получения вашего согласия.`,
          },
        ],
      },
      {
        n: 5,
        title: "ПРАВОВЫЕ ОСНОВАНИЯ ОБРАБОТКИ",
        blocks: [
          { kind: "p", text: `Мы обрабатываем персональные данные на следующих основаниях:` },
          {
            kind: "ul",
            items: [
              "ваше согласие, предоставляемое при регистрации на пробный урок, курс или тестирование, либо при взаимодействии с нашими страницами в социальных сетях и мессенджерах;",
              "исполнение договора между вами (либо корпоративным клиентом, действующим в ваших интересах) и Skillway;",
              "наши законные деловые интересы, такие как контроль качества, безопасность и предотвращение мошенничества, соотнесённые с вашими правами; и",
              "соблюдение юридических обязательств, включая требования законодательства Республики Узбекистан в области бухгалтерского учёта и платежей.",
            ],
          },
        ],
      },
      {
        n: 6,
        title: "ПЛАТЁЖНЫЕ ДАННЫЕ",
        blocks: [
          {
            kind: "p",
            text: `Оплата наших Услуг обрабатывается через нашего партнёра по эквайрингу — Octobank. Skillway не получает, не видит и не хранит номер вашей банковской карты или иные платёжные реквизиты — они обрабатываются напрямую и безопасно компанией Octobank в соответствии с применимыми требованиями индустрии платёжных карт. Skillway хранит только квитанцию/подтверждение платежа, выданное по операции, в качестве доказательства оплаты для целей бухгалтерского учёта, в течение 3 (трёх) месяцев после завершения соответствующего курса или Услуги.`,
          },
        ],
      },
      {
        n: 7,
        title: "КОРПОРАТИВНЫЕ КЛИЕНТЫ",
        blocks: [
          {
            kind: "p",
            text: `Некоторые водители и сотрудники регистрируются на наши Услуги корпоративным клиентом (например, транспортной компанией, организующей обучение или прохождение English Language Proficiency Test для своих водителей). В таких случаях соответствующие контактные данные предоставляются нам непосредственно корпоративным клиентом. Корпоративный клиент несёт ответственность за информирование своих сотрудников или водителей о том, что их персональные данные передаются компании Skillway в целях обучения или тестирования.`,
          },
          {
            kind: "p",
            text: `Если корпоративный клиент оплатил и заказал English Language Proficiency Test (или иную Услугу) для своих водителей/сотрудников, мы предоставляем этому корпоративному клиенту соответствующие результаты теста и сертификат, поскольку именно с этой целью тест был заказан и оплачен.`,
          },
        ],
      },
      {
        n: 8,
        title: "ТРЕТЬИ ЛИЦА И ПОСТАВЩИКИ УСЛУГ",
        blocks: [
          {
            kind: "p",
            text: `Для предоставления Услуг мы работаем с ограниченным числом надёжных поставщиков услуг, включая:`,
          },
          {
            kind: "ul",
            items: [
              "Octobank — для обработки платежей (эквайринг);",
              "платформы для видеосвязи, такие как Zoom и Google Meet, используемые для проведения онлайн-уроков;",
              "CRM- и LMS-системы, такие как Zoho, amoCRM, Bitrix24 и/или 1С, используемые для ведения учёта учеников, коммуникации и учебного прогресса; а также",
              "рекламные и социальные платформы, включая Instagram, Facebook, TikTok, Telegram, WhatsApp, Google и YouTube, используемые для маркетинга и коммуникации.",
            ],
          },
          {
            kind: "p",
            text: `Некоторые из этих поставщиков (включая Zoom, Google, Meta [Instagram, Facebook, WhatsApp] и TikTok) являются компаниями, расположенными за пределами Узбекистана и США, в связи с чем персональные данные, обрабатываемые через их платформы, могут передаваться и обрабатываться в других странах. Мы работаем только с проверенными, широко используемыми поставщиками и передаём им лишь минимально необходимый объём персональных данных, требуемый для оказания ими своих услуг нам.`,
          },
          {
            kind: "p",
            text: `Мы не продаём ваши персональные данные каким-либо третьим лицам и не передаём записи уроков третьим лицам.`,
          },
        ],
      },
      {
        n: 9,
        title: "ФОТОГРАФИИ ПОСЕЩАЕМОСТИ И ЗАПИСИ УРОКОВ",
        blocks: [
          {
            kind: "p",
            text: `В качестве стандартной практики в ходе каждого урока может быть сделана фотография в качестве доказательства того, что урок состоялся и что вы его посетили. Она используется исключительно в целях подтверждения посещаемости и контроля качества.`,
          },
          {
            kind: "p",
            text: `Кроме того, в отдельных случаях (не на регулярной основе) урок может быть записан (аудио- и/или видеозапись) в целях внутреннего контроля качества. Такие записи используются исключительно Skillway для внутренних целей и не передаются каким-либо третьим лицам, включая корпоративных клиентов, если только вы не были отдельно уведомлены и не согласились на иное.`,
          },
        ],
      },
      {
        n: 10,
        title: "ФАЙЛЫ COOKIE И ДАННЫЕ САЙТА",
        blocks: [
          {
            kind: "p",
            text: `Наш сайт может использовать файлы cookie и аналогичные технологии (в том числе базовые инструменты аналитики) для обеспечения корректной работы сайта и понимания того, как он используется. Это может включать техническую информацию, такую как ваш IP-адрес, тип браузера, тип устройства и посещённые страницы. Мы намеренно не собираем через сам сайт какие-либо персональные данные сверх указанной стандартной технической информации. Вы можете управлять файлами cookie через настройки вашего браузера; отключение файлов cookie может повлиять на работу сайта.`,
          },
        ],
      },
      {
        n: 11,
        title: "СРОКИ ХРАНЕНИЯ ДАННЫХ",
        blocks: [
          {
            kind: "p",
            text: `Мы храним персональные данные только в течение периода, разумно необходимого для целей, указанных в настоящей Политике, и, в частности:`,
          },
          {
            kind: "ul",
            items: [
              "контактные/регистрационные данные, фотографии посещаемости, данные об учебном прогрессе и записи коммуникаций — в течение 1 (одного) года после окончания вашего курса или соответствующего взаимодействия со Skillway;",
              "квитанции об оплате и связанные с ними доказательства — в течение 3 (трёх) месяцев после завершения соответствующего курса или Услуги;",
              "отдельные записи уроков — только в течение времени, необходимого для завершения соответствующей проверки качества, после чего они удаляются;",
              "данные корпоративных клиентов, предоставленные для обучения/тестирования — в течение 1 (одного) года после окончания соответствующей программы.",
            ],
          },
          {
            kind: "p",
            text: `Указанные сроки могут быть продлены, если это требуется применимым законодательством (например, законодательством о бухгалтерском учёте или налогах), либо если это необходимо для разрешения спора или жалобы.`,
          },
        ],
      },
      {
        n: 12,
        title: "БЕЗОПАСНОСТЬ ДАННЫХ",
        blocks: [
          {
            kind: "p",
            text: `Мы принимаем разумные технические и организационные меры для защиты персональных данных от несанкционированного доступа, утраты или неправомерного использования, в том числе ограничивая доступ к персональным данным сотрудниками, которым он необходим для выполнения своих обязанностей, а также полагаясь на надёжных сторонних поставщиков (таких как Octobank для платежей), а не обрабатывая чувствительные платёжные данные самостоятельно. Тем не менее ни один способ передачи или хранения данных не является абсолютно безопасным, и мы не можем гарантировать абсолютную безопасность.`,
          },
        ],
      },
      {
        n: 13,
        title: "МИНИМАЛЬНЫЙ ВОЗРАСТ",
        blocks: [
          {
            kind: "p",
            text: `Наши Услуги предназначены для совершеннолетних лиц. Минимальный возраст для использования любой Услуги Skillway — Career English: Trucking, English as a Second Language и English Language Proficiency Test — составляет 18 (восемнадцать) лет. Мы сознательно не собираем персональные данные лиц младше 18 лет. Если нам станет известно, что мы непреднамеренно собрали персональные данные лица младше 18 лет, мы предпримем разумные меры для их удаления.`,
          },
        ],
      },
      {
        n: 14,
        title: "ВАШИ ЗАПРОСЫ ОТНОСИТЕЛЬНО ВАШИХ ПЕРСОНАЛЬНЫХ ДАННЫХ",
        blocks: [
          {
            kind: "p",
            text: `В настоящее время Skillway не располагает автоматизированной системой самостоятельного доступа, исправления или удаления ваших персональных данных, поскольку наши записи ведутся в нескольких различных системах, а не в единой центральной системе. Однако если у вас есть вопрос или запрос относительно ваших персональных данных, вы можете обратиться к нам по адресу skillwayenglish@gmail.com, и мы предпримем разумные усилия для ответа и рассмотрения вашего запроса в разумный срок, с учётом практики ведения записей и сроков хранения, указанных в настоящей Политике.`,
          },
        ],
      },
      {
        n: 15,
        title: "ИЗМЕНЕНИЯ В НАСТОЯЩЕЙ ПОЛИТИКЕ",
        blocks: [
          {
            kind: "p",
            text: `Мы можем время от времени обновлять настоящую Политику конфиденциальности, например, в связи с изменениями в наших Услугах или в применимом законодательстве. Обновлённая версия будет опубликована с указанием новой даты «Последнее обновление». Продолжение использования Услуг после обновления означает ваше согласие с изменённой Политикой.`,
          },
        ],
      },
      {
        n: 16,
        title: "СВЯЗЬ С НАМИ",
        blocks: [
          {
            kind: "p",
            text: `Если у вас есть вопросы относительно настоящей Политики конфиденциальности или обработки ваших персональных данных, пожалуйста, свяжитесь с нами:`,
          },
          { kind: "email" },
          {
            kind: "signature",
            lines: [
              `I AND A FLEET SOLUTIONS («Skillway»)`,
              `Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona`,
              `г. Ташкент, Республика Узбекистан`,
            ],
          },
        ],
      },
    ],
  },

  uz: {
    entity: `Skillway (I AND A FLEET SOLUTIONS)`,
    tableHead: {
      category: "Toifa",
      collect: "Nima yig'amiz",
      why: "Nima uchun",
      retention: "Saqlash muddati",
    },
    sections: [
      {
        n: 1,
        title: "BIZ KIMMIZ",
        blocks: [
          {
            kind: "p",
            text: `Ushbu Maxfiylik siyosati Toshkent shahrida, O'zbekiston Respublikasida ro'yxatdan o'tgan, manzili: Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona bo'lgan I AND A FLEET SOLUTIONS kompaniyasi (bundan buyon «Skillway», «Kompaniya», «biz», «bizning») bizning veb-saytimiz va ta'lim xizmatlarimizdan — Career English: Trucking, English as a Second Language, English Language Proficiency Test, shuningdek tegishli korporativ o'qitish va testdan o'tkazish xizmatlaridan (bundan buyon birgalikda — «Xizmatlar») foydalanuvchi shaxslarning shaxsiy ma'lumotlarini qanday yig'ishi, ishlatishi va himoya qilishini tushuntiradi.`,
          },
          {
            kind: "p",
            text: `Ushbu Siyosat yoki shaxsiy ma'lumotlaringizga oid savollaringiz bo'lsa, biz bilan skillwayenglish@gmail.com orqali bog'lanishingiz mumkin.`,
          },
        ],
      },
      {
        n: 2,
        title: "AMAL QILUVCHI QONUNCHILIK",
        blocks: [
          {
            kind: "p",
            text: `Ushbu Siyosat asosan O'zbekiston Respublikasining shaxsiy ma'lumotlar to'g'risidagi qonunchiligiga, jumladan O'zbekiston Respublikasining «Shaxsga doir ma'lumotlar to'g'risida»gi Qonuniga va unga tegishli me'yoriy hujjatlarga muvofiq tuzilgan. O'quvchilarimiz va korporativ mijozlarimizning katta qismi Amerika Qo'shma Shtatlarida joylashganligi sababli, biz, oqilona imkon qadar, AQSh maxfiylik qonunchiligida keng tan olingan asosiy maxfiylik tamoyillarini ham qo'llashga intilamiz — masalan, yig'iladigan ma'lumotlar to'g'risida shaffoflik va shaxsiy ma'lumotlarni uchinchi shaxslarning o'z mustaqil marketing maqsadlari uchun sotmaslik. Ushbu Siyosat, agar alohida ko'rsatilmagan bo'lsa, AQShning biror alohida shtat maxfiylik qonuniga (masalan, Kaliforniya iste'molchilarni himoya qilish to'g'risidagi qonuni — CCPA) to'liq muvofiqlikni bildirmaydi va Yevropa Ittifoqining Umumiy ma'lumotlarni himoya qilish reglamentini (GDPR) yoki Buyuk Britaniyaning ma'lumotlarni himoya qilish qonunchiligini qo'llamaydi, chunki Skillway hozirda Yevropa Ittifoqi yoki Buyuk Britaniya rezidentlariga Xizmatlar taqdim etmaydi.`,
          },
        ],
      },
      {
        n: 3,
        title: "BIZ YIG'ADIGAN SHAXSIY MA'LUMOTLAR",
        blocks: [
          { kind: "p", text: `Biz quyidagi shaxsiy ma'lumotlar toifalarini yig'amiz:` },
          {
            kind: "table",
            rows: [
              {
                category: "Aloqa va ro'yxatga olish ma'lumotlari",
                collect: "Ism, telefon raqami, elektron pochta manzili",
                why: "Ro'yxatga olish; siz bilan bog'lanish; sinov darslari va Xizmatlarni taqdim etish",
                retention: "Kurs/munosabat tugaganidan keyin 1 yil",
              },
              {
                category: "To'lov isboti",
                collect: "Octobank'dan to'lov kvitansiyasi/tasdiqnomasi (karta raqamini olmaymiz)",
                why: "To'lov isboti; buxgalteriya hisobi",
                retention: "Kurs/Xizmat yakunlangandan keyin 3 oy",
              },
              {
                category: "Davomat fotosuratlari",
                collect: "Har bir dars davomida olingan fotosurat",
                why: "Dars bo'lib o'tganligi va qatnashganingizning isboti",
                retention: "Kurs tugaganidan keyin 1 yil",
              },
              {
                category: "O'quv va taraqqiyot ma'lumotlari",
                collect: "Uy vazifalari, test/kirish natijalari, LMS yozuvlari, taraqqiyot qaydlari",
                why: "O'quv taraqqiyotini kuzatish va hisobot berish",
                retention: "Kurs tugaganidan keyin 1 yil",
              },
              {
                category: "Aloqa yozuvlari",
                collect:
                  "O'qituvchilar/qo'llab-quvvatlash bilan yozishmalar; sinov darsi va korporativ so'rovlar",
                why: "Sizga javob berish; kelishuvlar yozuvini yuritish",
                retention: "Masala yopilganidan keyin 1 yil",
              },
              {
                category: "Alohida dars yozuvlari",
                collect: "Muayyan darsning audio/video yozuvi (doimiy emas)",
                why: "Faqat ichki sifat nazorati; uchinchi shaxslarga uzatilmaydi",
                retention: "Sifat tekshiruvi yakunlangandan keyin o'chiriladi",
              },
              {
                category: "Korporativ mijoz ma'lumotlari",
                collect:
                  "Korporativ mijoz tomonidan taqdim etilgan haydovchilar yoki xodimlarning ismi/aloqa ma'lumotlari",
                why: "O'qitish/testdan o'tkazishni ta'minlash; natijalarni buyurtma bergan korporativ mijozga yetkazish",
                retention: "Dastur tugaganidan keyin 1 yil",
              },
              {
                category: "Marketing ma'lumotlari",
                collect:
                  "Instagram, Facebook, TikTok, Telegram, WhatsApp, Google, YouTube'dagi sahifalarimiz bilan aloqangizdan olingan ma'lumot",
                why: "Xizmatlar haqida aloqa; reklama kampaniyalarini o'tkazish",
                retention: "Platforma siyosatiga muvofiq; kerak bo'lmay qolgach o'chiriladi",
              },
              {
                category: "Veb-sayt ma'lumotlari",
                collect:
                  "IP-manzil, brauzer/qurilma turi, ko'rilgan sahifalar (cookie/oddiy analitika orqali)",
                why: "Veb-saytning ishlashi va analitika",
                retention: "10-bo'limga qarang (Cookie)",
              },
            ],
          },
        ],
      },
      {
        n: 4,
        title: "SHAXSIY MA'LUMOTLARINGIZDAN QANDAY FOYDALANAMIZ",
        blocks: [
          { kind: "p", text: `Biz 3-bo'limda ko'rsatilgan shaxsiy ma'lumotlardan quyidagi maqsadlarda foydalanamiz:` },
          {
            kind: "ul",
            items: [
              "sizni ro'yxatga olish va so'ralgan Xizmatlarni, jumladan sinov darslarini taqdim etish;",
              "darslar va testlar haqiqatan ham bo'lib o'tganligini tasdiqlash (davomat fotosuratlari va ba'zi hollarda darslar yozuvlari orqali);",
              "o'quv jarayonidagi taraqqiyotni kuzatish va bu haqda hisobot berish, jumladan o'z xodimlari uchun o'qitish yoki test buyurtma qilgan korporativ mijozlarga;",
              "to'lovlarni bizning to'lov hamkorimiz Octobank orqali qayta ishlash va buxgalteriya hisobi maqsadlarida to'lov tasdiqnomasini saqlash;",
              "kurs, jadval o'zgarishlari va qo'llab-quvvatlash so'rovlari yuzasidan siz bilan bog'lanish;",
              "ba'zi darslar yozuvlarini ichki ko'rib chiqish orqali o'qitish sifatini saqlash va yaxshilash;",
              "Instagram, Facebook, TikTok, Telegram, WhatsApp, Google yoki YouTube'dagi sahifalarimiz bilan aloqa qilsangiz, reklama kampaniyalarini o'tkazish va siz bilan bog'lanish;",
              "amaldagi huquqiy, buxgalteriya va tartibga soluvchi talablarga, jumladan bizning ekvayer-bankimiz talablariga rioya qilish.",
            ],
          },
          {
            kind: "p",
            text: `Biz shaxsiy ma'lumotlarni uchinchi shaxslarga sotmaymiz va oldindan roziligizni olmasdan turib ularni ushbu Siyosatda ko'rsatilmagan maqsadlarda ishlatmaymiz.`,
          },
        ],
      },
      {
        n: 5,
        title: "QAYTA ISHLASHNING HUQUQIY ASOSLARI",
        blocks: [
          { kind: "p", text: `Biz shaxsiy ma'lumotlarni quyidagi asoslarda qayta ishlaymiz:` },
          {
            kind: "ul",
            items: [
              "sinov darsi, kurs yoki testga ro'yxatdan o'tganingizda, shuningdek ijtimoiy tarmoqlar va messenjerlardagi sahifalarimiz bilan aloqa qilganingizda beriladigan roziligiz;",
              "siz (yoki sizning manfaatingizni ko'zlab harakat qiluvchi korporativ mijoz) bilan Skillway o'rtasidagi shartnomani bajarish;",
              "sifat nazorati, xavfsizlik va firibgarlikning oldini olish kabi, sizning huquqlaringiz bilan muvozanatlashtirilgan qonuniy tijorat manfaatlarimiz; hamda",
              "O'zbekiston Respublikasi qonunchiligidagi buxgalteriya hisobi va to'lovlarga oid talablar kabi huquqiy majburiyatlarga rioya qilish.",
            ],
          },
        ],
      },
      {
        n: 6,
        title: "TO'LOV MA'LUMOTLARI",
        blocks: [
          {
            kind: "p",
            text: `Xizmatlarimiz uchun to'lovlar bizning ekvayring hamkorimiz Octobank orqali qayta ishlanadi. Skillway sizning bank kartangiz raqamini yoki boshqa karta rekvizitlarini olmaydi, ko'rmaydi va saqlamaydi — ular to'lov kartalari sanoatiga oid amaldagi talablarga muvofiq bevosita va xavfsiz tarzda Octobank tomonidan qayta ishlanadi. Skillway faqat operatsiya bo'yicha berilgan to'lov kvitansiyasi/tasdiqnomasini to'lov isboti sifatida, buxgalteriya hisobi maqsadida, tegishli kurs yoki xizmat yakunlangandan keyin 3 (uch) oy davomida saqlaydi.`,
          },
        ],
      },
      {
        n: 7,
        title: "KORPORATIV MIJOZLAR",
        blocks: [
          {
            kind: "p",
            text: `Ba'zi haydovchilar va xodimlar bizning Xizmatlarimizga korporativ mijoz tomonidan yozdiriladi (masalan, o'z haydovchilari uchun o'qitish yoki English Language Proficiency Test tashkil qiluvchi yuk tashish kompaniyasi). Bunday hollarda tegishli aloqa ma'lumotlari bizga bevosita korporativ mijoz tomonidan taqdim etiladi. Korporativ mijoz o'z xodimlari yoki haydovchilarini ularning shaxsiy ma'lumotlari o'qitish yoki testdan o'tkazish maqsadida Skillway'ga uzatilayotgani haqida xabardor qilish uchun javobgardir.`,
          },
          {
            kind: "p",
            text: `Agar korporativ mijoz o'z haydovchilari/xodimlari uchun English Language Proficiency Test (yoki boshqa Xizmat)ni to'lagan va buyurtma qilgan bo'lsa, biz tegishli test natijalari va sertifikatni ushbu korporativ mijozga taqdim etamiz, chunki test aynan shu maqsadda buyurtma qilingan va to'langan.`,
          },
        ],
      },
      {
        n: 8,
        title: "UCHINCHI SHAXSLAR VA XIZMAT KO'RSATUVCHILAR",
        blocks: [
          {
            kind: "p",
            text: `Xizmatlarni taqdim etish uchun biz cheklangan sonli ishonchli xizmat ko'rsatuvchilar bilan ishlaymiz, jumladan:`,
          },
          {
            kind: "ul",
            items: [
              "to'lovlarni qayta ishlash (ekvayring) uchun Octobank;",
              "onlayn darslarni o'tkazish uchun ishlatiladigan Zoom va Google Meet kabi video-konferensiya platformalari;",
              "o'quvchilar hisobini, aloqani va o'quv taraqqiyotini boshqarish uchun ishlatiladigan Zoho, amoCRM, Bitrix24 va/yoki 1C kabi CRM va LMS vositalari; hamda",
              "marketing va aloqa uchun ishlatiladigan Instagram, Facebook, TikTok, Telegram, WhatsApp, Google va YouTube kabi reklama va ijtimoiy platformalar.",
            ],
          },
          {
            kind: "p",
            text: `Ushbu xizmat ko'rsatuvchilarning ba'zilari (jumladan Zoom, Google, Meta [Instagram, Facebook, WhatsApp] va TikTok) O'zbekiston va AQSh hududidan tashqarida joylashgan kompaniyalar bo'lib, ularning platformalari orqali qayta ishlanadigan shaxsiy ma'lumotlar boshqa mamlakatlarga uzatilishi va u yerda qayta ishlanishi mumkin. Biz faqat obro'li, keng qo'llaniladigan xizmat ko'rsatuvchilar bilan ishlaymiz va ularga faqat o'z xizmatlarini bizga ko'rsatishi uchun zarur bo'lgan eng zaruriy shaxsiy ma'lumotlarni uzatamiz.`,
          },
          {
            kind: "p",
            text: `Biz sizning shaxsiy ma'lumotlaringizni hech qanday uchinchi shaxsga sotmaymiz va dars yozuvlarini hech qanday uchinchi shaxsga uzatmaymiz.`,
          },
        ],
      },
      {
        n: 9,
        title: "DARSGA QATNASHISH FOTOSURATLARI VA YOZUVLARI",
        blocks: [
          {
            kind: "p",
            text: `Standart amaliyot sifatida, har bir dars davomida dars bo'lib o'tganligi va siz unda qatnashganligingizning isboti sifatida fotosurat olinishi mumkin. Bu faqat davomatni va sifatni tasdiqlash maqsadida ishlatiladi.`,
          },
          {
            kind: "p",
            text: `Bundan tashqari, alohida hollarda (doimiy asosda emas) dars ichki sifat nazorati maqsadida yozib olinishi mumkin (audio va/yoki video). Bunday yozuvlar faqat Skillway tomonidan ichki maqsadlarda ishlatiladi va, agar sizga alohida xabar berilib boshqacha rozilik olinmagan bo'lsa, korporativ mijozlar ham kiritilgan holda, hech qanday uchinchi shaxsga uzatilmaydi.`,
          },
        ],
      },
      {
        n: 10,
        title: "COOKIE FAYLLARI VA VEB-SAYT MA'LUMOTLARI",
        blocks: [
          {
            kind: "p",
            text: `Bizning veb-saytimiz veb-saytning to'g'ri ishlashiga yordam berish va undan qanday foydalanilayotganini tushunish uchun cookie fayllari va shunga o'xshash texnologiyalardan (jumladan, oddiy analitika vositalaridan) foydalanishi mumkin. Bunga IP-manzilingiz, brauzer turi, qurilma turi va ko'rilgan sahifalar kabi texnik ma'lumotlar kirishi mumkin. Biz veb-sayt orqali ushbu standart texnik ma'lumotlardan tashqari boshqa hech qanday shaxsiy ma'lumotni ataylab yig'maymiz. Siz cookie fayllarini brauzeringiz sozlamalari orqali boshqarishingiz mumkin; cookie fayllarini o'chirib qo'yish veb-saytning ishlashiga ta'sir qilishi mumkin.`,
          },
        ],
      },
      {
        n: 11,
        title: "MA'LUMOTLARNI SAQLASH MUDDATLARI",
        blocks: [
          {
            kind: "p",
            text: `Biz shaxsiy ma'lumotlarni faqat ushbu Siyosatda ko'rsatilgan maqsadlar uchun oqilona zarur bo'lgan muddat davomida saqlaymiz, xususan:`,
          },
          {
            kind: "ul",
            items: [
              "aloqa/ro'yxatga olish ma'lumotlari, davomat fotosuratlari, o'quv taraqqiyoti ma'lumotlari va aloqa yozuvlari — kursingiz yoki Skillway bilan tegishli munosabatlaringiz tugaganidan keyin 1 (bir) yil davomida;",
              "to'lov kvitansiyalari va ular bilan bog'liq isbotlar — tegishli kurs yoki Xizmat yakunlangandan keyin 3 (uch) oy davomida;",
              "alohida dars yozuvlari — faqat tegishli sifat tekshiruvini yakunlash uchun zarur bo'lgan vaqt davomida, shundan so'ng ular o'chiriladi;",
              "o'qitish/test uchun taqdim etilgan korporativ mijoz ma'lumotlari — tegishli dastur tugaganidan keyin 1 (bir) yil davomida.",
            ],
          },
          {
            kind: "p",
            text: `Ushbu muddatlar amaldagi qonunchilik talab qilgan hollarda (masalan, buxgalteriya yoki soliq qonunchiligi) yoki nizo yoxud shikoyatni hal qilish uchun zarur bo'lgan hollarda uzaytirilishi mumkin.`,
          },
        ],
      },
      {
        n: 12,
        title: "MA'LUMOTLAR XAVFSIZLIGI",
        blocks: [
          {
            kind: "p",
            text: `Biz shaxsiy ma'lumotlarni ruxsatsiz kirish, yo'qotish yoki noto'g'ri foydalanishdan himoya qilish uchun oqilona texnik va tashkiliy choralarni ko'ramiz, jumladan shaxsiy ma'lumotlarga kirishni o'z vazifalarini bajarish uchun bunga muhtoj bo'lgan xodimlar bilan cheklash, shuningdek nozik to'lov ma'lumotlarini o'zimiz qayta ishlash o'rniga obro'li uchinchi tomon xizmat ko'rsatuvchilarga (to'lovlar uchun Octobank kabi) tayanish orqali. Shunga qaramay, hech qanday uzatish yoki saqlash usuli mutlaqo xavfsiz emas va biz mutlaq xavfsizlikni kafolatlay olmaymiz.`,
          },
        ],
      },
      {
        n: 13,
        title: "MINIMAL YOSH",
        blocks: [
          {
            kind: "p",
            text: `Bizning Xizmatlarimiz voyaga yetgan shaxslar uchun mo'ljallangan. Har qanday Skillway Xizmatidan — Career English: Trucking, English as a Second Language va English Language Proficiency Test — foydalanish uchun minimal yosh 18 (o'n sakkiz) yosh hisoblanadi. Biz 18 yoshga to'lmagan shaxslarning shaxsiy ma'lumotlarini ataylab yig'maymiz. Agar bizga 18 yoshga to'lmagan shaxsning shaxsiy ma'lumotlarini bilmasdan yig'ib qo'yganimiz ma'lum bo'lsa, biz ularni o'chirish uchun oqilona choralar ko'ramiz.`,
          },
        ],
      },
      {
        n: 14,
        title: "SHAXSIY MA'LUMOTLARINGIZGA OID SO'ROVLARINGIZ",
        blocks: [
          {
            kind: "p",
            text: `Hozirda Skillway shaxsiy ma'lumotlaringizga kirish, ularni tuzatish yoki o'chirish uchun avtomatlashtirilgan mustaqil xizmat tizimiga ega emas, chunki bizning yozuvlarimiz yagona markaziy tizimda emas, balki bir nechta turli vositalarda yuritiladi. Shunga qaramay, shaxsiy ma'lumotlaringizga oid savol yoki so'rovingiz bo'lsa, biz bilan skillwayenglish@gmail.com orqali bog'lanishingiz mumkin, va biz ushbu Siyosatda ko'rsatilgan yozuvlarni yuritish amaliyoti va saqlash majburiyatlarini hisobga olgan holda, sizning so'rovingizga oqilona muddatda javob berish va uni ko'rib chiqish uchun oqilona harakatlar qilamiz.`,
          },
        ],
      },
      {
        n: 15,
        title: "USHBU SIYOSATGA KIRITILADIGAN O'ZGARTIRISHLAR",
        blocks: [
          {
            kind: "p",
            text: `Biz vaqti-vaqti bilan ushbu Maxfiylik siyosatini, masalan Xizmatlarimizdagi yoki amaldagi qonunchilikdagi o'zgarishlarni aks ettirish uchun yangilashimiz mumkin. Yangilangan versiya yangi «Oxirgi yangilanish» sanasi bilan e'lon qilinadi. Yangilanishdan keyin Xizmatlardan foydalanishni davom ettirishingiz yangilangan Siyosatni qabul qilganingizni bildiradi.`,
          },
        ],
      },
      {
        n: 16,
        title: "BIZ BILAN BOG'LANISH",
        blocks: [
          {
            kind: "p",
            text: `Ushbu Maxfiylik siyosati yoki shaxsiy ma'lumotlaringiz bilan qanday ishlashimiz haqida savollaringiz bo'lsa, biz bilan bog'laning:`,
          },
          { kind: "email" },
          {
            kind: "signature",
            lines: [
              `I AND A FLEET SOLUTIONS («Skillway»)`,
              `Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona`,
              `Toshkent, O'zbekiston`,
            ],
          },
        ],
      },
    ],
  },
};
