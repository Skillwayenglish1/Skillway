import type { Locale } from "@/i18n";

export type TermsBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "email" }
  | { kind: "signature"; lines: string[] };

export type TermsSection = { n: number; title: string; blocks: TermsBlock[] };

export type Terms = {
  entity: string;
  sections: TermsSection[];
};

export const TERMS: Record<Locale, Terms> = {
  en: {
    entity: `Skillway (I AND A FLEET SOLUTIONS)`,
    sections: [
      {
        n: 1,
        title: "GENERAL PROVISIONS",
        blocks: [
          {
            kind: "p",
            text: `1.1 These Terms and Conditions ("Terms") govern the use of the website and services provided by I AND A FLEET SOLUTIONS ("Skillway", "Company", "we", "us", "our"), a company registered in Tashkent, Uzbekistan (INN 311996013), at Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona, together with any educational or testing services offered under the Skillway brand (the "Services").`,
          },
          {
            kind: "p",
            text: `1.2 By submitting an order, making a payment, or otherwise using the Services, the person or entity doing so ("Client", "you") confirms that they have read, understood, and agree to be bound by these Terms. If you do not agree, you must not use the Services.`,
          },
          {
            kind: "p",
            text: `1.3 These Terms apply to individual learners as well as to corporate clients (companies) ordering Services for their employees or drivers ("Corporate Client"), except where a section expressly states otherwise.`,
          },
        ],
      },
      {
        n: 2,
        title: "SERVICES",
        blocks: [
          { kind: "p", text: `2.1 Skillway provides the following Services:` },
          {
            kind: "ul",
            items: [
              `Career English: Trucking — a professional English program for truck drivers in the United States;`,
              `English as a Second Language — general English instruction for everyday, professional, and social communication;`,
              `English Language Proficiency Test — a practical assessment of a driver's or learner's English communication ability, including for corporate hiring/assessment purposes.`,
            ],
          },
          {
            kind: "p",
            text: `2.2 Descriptions, program structure, pricing, and other details of the Services are published on the Skillway website and may be updated from time to time in accordance with Section 18 of these Terms.`,
          },
          {
            kind: "p",
            text: `2.3 Skillway does not claim, and these Terms do not represent, that the English Language Proficiency Test constitutes an FMCSA certification or approval. Skillway is aligned to FMCSA English Language Requirements in the design of the test, but does not issue FMCSA certification.`,
          },
        ],
      },
      {
        n: 3,
        title: "ELIGIBILITY",
        blocks: [
          {
            kind: "p",
            text: `3.1 The minimum age to use any Skillway Service is 18 (eighteen) years old. By ordering or paying for a Service, the Client confirms that they are at least 18 years old, or, in the case of a Corporate Client, that each individual enrolled by the Corporate Client is at least 18 years old.`,
          },
          { kind: "p", text: `3.2 Skillway does not knowingly provide Services to anyone under 18.` },
        ],
      },
      {
        n: 4,
        title: "NO USER ACCOUNTS",
        blocks: [
          {
            kind: "p",
            text: `4.1 The Skillway website does not currently support the creation of a personal user account or login. Orders, trial lesson requests, and payments are made through order/checkout forms on the website, without a persistent account.`,
          },
          {
            kind: "p",
            text: `4.2 Because no account exists, Skillway relies on the contact information (name, email, phone) and payment confirmation provided at the time of order to identify the Client for scheduling, support, and refund purposes. The Client is responsible for providing accurate and up-to-date contact information.`,
          },
        ],
      },
      {
        n: 5,
        title: "ORDERS AND PAYMENT",
        blocks: [
          {
            kind: "p",
            text: `5.1 To order a Service, the Client completes the relevant order/checkout form on the Skillway website, selects the desired Service, and completes payment.`,
          },
          {
            kind: "p",
            text: `5.2 Skillway uses an international payment acquiring service (provided through Octobank) to process payments. Payments are accepted only by international bank card (Visa/Mastercard) and are processed in United States Dollars (USD).`,
          },
          {
            kind: "p",
            text: `5.3 Skillway does not collect, see, or store the Client's card number or other card credentials. All card payment data is entered and processed directly and securely by Octobank's payment page in accordance with applicable payment card industry security standards.`,
          },
          {
            kind: "p",
            text: `5.4 Corporate Clients order and pay for Services in the same manner as individual Clients, through the website checkout, including for orders covering multiple drivers or employees in a single transaction (for example, an order for the English Language Proficiency Test for several drivers paid as one payment).`,
          },
          {
            kind: "p",
            text: `5.5 By completing payment, the Client confirms that they have read and accepted these Terms, the Privacy Policy, and (where applicable) any additional terms specific to the Service ordered.`,
          },
          {
            kind: "p",
            text: `5.6 Current prices for each Service are published on the Skillway website. Prices are subject to change; the price applicable to an order is the price displayed at the time payment is completed.`,
          },
          {
            kind: "p",
            text: `5.7 Bank transfer for Corporate Clients. As an alternative to the checkout described above, a Corporate Client may pay for Services by international bank transfer (SWIFT), in United States Dollars (USD), under a separate written services agreement between the Corporate Client and Skillway. In this case: the Corporate Client contacts Skillway (via the website or by email); Skillway issues the relevant services agreement and an invoice containing Skillway's payment requisites; and the Corporate Client completes payment by wire transfer to the account specified in the invoice. This payment option is available to Corporate Clients only and is not available to individual Clients.`,
          },
        ],
      },
      {
        n: 6,
        title: "TRIAL LESSON AND CAREER ENGLISH: TRUCKING PROGRAM STRUCTURE",
        blocks: [
          {
            kind: "p",
            text: `6.1 For Career English: Trucking, the program consists of 42 (forty-two) sessions in total over 3 (three) months, structured as 12 individual lessons and 2 group Speaking Club sessions per month.`,
          },
          {
            kind: "p",
            text: `6.2 The first lesson is a free trial lesson. The trial lesson is included within, and counted as part of, the 42 total sessions — it is not an additional or separate session.`,
          },
          {
            kind: "p",
            text: `6.3 For English as a Second Language, the Service consists of 12 individual lessons and 2 group Speaking Club sessions per month; overall duration is individualized based on the learner's needs and agreed with the Client.`,
          },
        ],
      },
      {
        n: 7,
        title: "RESCHEDULING AND CANCELLATION OF INDIVIDUAL LESSONS",
        blocks: [
          {
            kind: "p",
            text: `7.1 If a Client or learner is unable to attend a scheduled lesson, Skillway will use reasonable efforts to reschedule the lesson to another time, provided the Client notifies Skillway in advance in accordance with Skillway's standard scheduling practice.`,
          },
          {
            kind: "p",
            text: `7.2 Where a lesson cannot be attended for medical reasons (illness or another health-related force majeure affecting the learner), Skillway will freeze and reschedule the affected lesson(s) to a later date, provided the Client notifies Skillway at least 24 (twenty-four) hours before the scheduled start of the lesson. No refund is issued for lessons affected by medical or health-related circumstances; the remedy in this case is limited to rescheduling.`,
          },
          {
            kind: "p",
            text: `7.3 If notice is not given at least 24 hours in advance, the lesson may be treated as held for scheduling and payment purposes, in accordance with the applicable teacher and program policies.`,
          },
        ],
      },
      {
        n: 8,
        title: "REFUNDS",
        blocks: [
          {
            kind: "p",
            text: `8.1 General rule. Except as set out in this Section 8, amounts paid for Services are not refundable once the corresponding month or Service has been provided, reserved, or prepared for the Client (including reservation of the learner's place, assignment of a teacher, and preparation of materials).`,
          },
          { kind: "p", text: `8.2 Refunds are available only in the following cases:` },
          {
            kind: "ul",
            items: [
              `(a) Duplicate or erroneous payment. Where a payment was made in error or charged more than once due to a technical or processing error, Skillway will refund the erroneous or duplicate amount in full.`,
              `(b) Cancellation before training begins. Where the Client has paid for a Service but training has not yet begun (i.e., the trial lesson or first session has not taken place), the Client may request a full refund.`,
              `(c) Service not provided due to Skillway's fault. Where Skillway is unable to provide a Service that has already been paid for (for example, due to inability to assign a teacher, or a technical failure attributable to Skillway), Skillway will refund the portion of the payment corresponding to the Services not yet delivered, calculated proportionally to the remaining, not-yet-provided lessons or sessions.`,
            ],
          },
          {
            kind: "p",
            text: `8.3 Medical or health-related circumstances are addressed exclusively under Section 7.2 (rescheduling) and do not give rise to a refund under this Section 8.`,
          },
          {
            kind: "p",
            text: `8.4 Time limit for refund requests. A request for a refund under Section 8.2(b) must be submitted within 3 (three) days of the date of payment. A request for a refund under Section 8.2(a) or 8.2(c) must be submitted within 3 (three) days of the date the error or issue arose or was identified.`,
          },
          {
            kind: "p",
            text: `8.5 How to request a refund. Refund requests must be sent to skillwayenglish@gmail.com together with proof of payment (such as the payment receipt/confirmation issued at checkout). Skillway will review the request and, where the request qualifies under Section 8.2, will manually initiate the refund through Octobank, our payment acquiring partner.`,
          },
          {
            kind: "p",
            text: `8.6 Refund processing time. Once Skillway initiates a refund with Octobank, Octobank forwards the refund to the Client's issuing bank. Based on Octobank's stated practice, the time for the funds to actually appear back on the Client's card depends on the Client's issuing bank and typically ranges from 7 (seven) to 30 (thirty) days from the date the refund is initiated. Skillway is not responsible for delays occurring at the level of the Client's issuing bank once the refund has been correctly initiated with Octobank.`,
          },
          {
            kind: "p",
            text: `8.7 Corporate Client refunds. Where a Corporate Client has paid for multiple drivers or employees in a single transaction and a refund becomes due in relation to one or more of them (for example, a driver no longer requires the Service), the refund is issued to the same payment method and transaction used by the Corporate Client to make the original payment — refunds are not issued separately to individual drivers or employees.`,
          },
          {
            kind: "p",
            text: `8.8 Nothing in this Section 8 limits the Client's rights under applicable mandatory consumer protection legislation of the Republic of Uzbekistan, where such legislation applies and cannot be excluded by agreement.`,
          },
          {
            kind: "p",
            text: `8.9 Refunds for bank transfer payments. Where a Corporate Client has paid by bank transfer under Section 5.7, any refund due under this Section 8 is issued by an outgoing bank transfer from Skillway's account to the Corporate Client's account used for the original payment. The grounds for a refund (Section 8.2) and the 3-day request window (Section 8.4) apply in the same way. The actual time for the funds to arrive depends on the processing times of the parties' banks and any correspondent banks involved, and is outside Skillway's control once the transfer has been initiated.`,
          },
        ],
      },
      {
        n: 9,
        title: "CORPORATE CLIENTS",
        blocks: [
          {
            kind: "p",
            text: `9.1 A Corporate Client may order Career English: Trucking, English as a Second Language, and/or the English Language Proficiency Test on behalf of its drivers or employees.`,
          },
          {
            kind: "p",
            text: `9.2 The Corporate Client is responsible for providing accurate contact information for each driver or employee enrolled, and for informing each such individual that their personal data will be shared with Skillway for the purpose of providing the Service, in accordance with Skillway's Privacy Policy.`,
          },
          {
            kind: "p",
            text: `9.3 Where a Corporate Client has ordered and paid for the English Language Proficiency Test (or another Service) for its drivers or employees, Skillway will share the relevant results and certificate with that Corporate Client, as this is the purpose for which the Service was ordered and paid for.`,
          },
          {
            kind: "p",
            text: `9.4 Corporate discount pricing (currently a 5% discount applicable to 2 or more drivers/learners) is described on the Skillway website and applies as stated there at the time of order.`,
          },
          {
            kind: "p",
            text: `9.5 Corporate Clients paying by bank transfer under Section 5.7 are additionally bound by the terms of the separate services agreement executed with Skillway; in the event of any conflict between that agreement and these Terms in relation to payment, invoicing, or bank transfer refunds, the separate services agreement will prevail.`,
          },
        ],
      },
      {
        n: 10,
        title: "INTELLECTUAL PROPERTY",
        blocks: [
          {
            kind: "p",
            text: `10.1 All course materials, methodology, the Skillway trucking dictionary, grammar materials, tests, homework, Speaking Club materials, and any other educational content provided as part of the Services (the "Materials") are the exclusive intellectual property of Skillway.`,
          },
          {
            kind: "p",
            text: `10.2 The Client may use the Materials solely for their own personal learning (or, in the case of a Corporate Client, for the learning of the individuals it has enrolled) as part of the Services. The Client may not copy, reproduce, distribute, publish, sell, or otherwise share the Materials with any third party, or use them for any purpose outside the Services.`,
          },
          {
            kind: "p",
            text: `10.3 Nothing in these Terms transfers ownership of any Skillway intellectual property to the Client.`,
          },
        ],
      },
      {
        n: 11,
        title: "NO GUARANTEE OF RESULTS",
        blocks: [
          {
            kind: "p",
            text: `11.1 Skillway provides English language training and assessment services on a good-faith, professional basis, but does not guarantee any specific learning outcome, English proficiency level, test result, or employment outcome. Individual results depend on multiple factors outside Skillway's control, including the learner's effort, prior knowledge, and attendance.`,
          },
          {
            kind: "p",
            text: `11.2 References to FMCSA English Language Requirements describe the design basis of the English Language Proficiency Test and do not constitute a guarantee of compliance, certification, or approval by FMCSA or any other authority.`,
          },
        ],
      },
      {
        n: 12,
        title: "THIRD-PARTY PLATFORMS",
        blocks: [
          {
            kind: "p",
            text: `12.1 Services are delivered using third-party platforms, including but not limited to Zoom and Google Meet for lessons, and Octobank for payment processing. Skillway is not responsible for outages, errors, or unavailability of these third-party platforms, though Skillway will make reasonable efforts to reschedule affected lessons where a platform failure prevents a lesson from taking place.`,
          },
        ],
      },
      {
        n: 13,
        title: "LIMITATION OF LIABILITY",
        blocks: [
          {
            kind: "p",
            text: `13.1 To the maximum extent permitted by applicable law, Skillway's total liability to the Client in connection with the Services is limited to the amount actually paid by the Client for the specific Service giving rise to the claim.`,
          },
          {
            kind: "p",
            text: `13.2 Skillway is not liable for indirect, incidental, or consequential damages, including loss of income, loss of employment opportunity, or other economic loss, arising from the use of, or inability to use, the Services.`,
          },
          {
            kind: "p",
            text: `13.3 Nothing in this Section 13 excludes or limits liability that cannot be excluded or limited under the mandatory legislation of the Republic of Uzbekistan.`,
          },
        ],
      },
      {
        n: 14,
        title: "USER CONDUCT",
        blocks: [
          {
            kind: "p",
            text: `14.1 The Client agrees to use the Services respectfully and lawfully, and not to engage in abusive, threatening, or disruptive behavior toward Skillway staff or teachers.`,
          },
          {
            kind: "p",
            text: `14.2 Skillway may suspend or discontinue Services to a Client who breaches this Section 14 or these Terms generally, without a refund for the portion of Services already delivered.`,
          },
        ],
      },
      {
        n: 15,
        title: "PRIVACY",
        blocks: [
          {
            kind: "p",
            text: `15.1 Skillway processes personal data in accordance with its Privacy Policy, available on the Skillway website, which forms part of these Terms by reference.`,
          },
        ],
      },
      {
        n: 16,
        title: "FORCE MAJEURE",
        blocks: [
          {
            kind: "p",
            text: `16.1 Neither party is liable for full or partial failure to perform its obligations under these Terms where such failure results from circumstances of force majeure arising after the Client's order, which could not reasonably have been foreseen or prevented, including natural disasters, fire, epidemics or pandemics, war, acts of terrorism, civil unrest, actions of government authorities, power or internet outages, or failures of third-party platforms used to deliver the Services (such as Zoom, Google Meet, or Octobank), not caused by either party.`,
          },
        ],
      },
      {
        n: 17,
        title: "GOVERNING LAW AND DISPUTE RESOLUTION",
        blocks: [
          { kind: "p", text: `17.1 These Terms are governed by the legislation of the Republic of Uzbekistan.` },
          {
            kind: "p",
            text: `17.2 The parties will seek to resolve any dispute arising from or in connection with these Terms through negotiation. If no agreement is reached, the dispute will be resolved in the court having jurisdiction over the location of the Company, in accordance with the legislation of the Republic of Uzbekistan.`,
          },
        ],
      },
      {
        n: 18,
        title: "CHANGES TO THESE TERMS",
        blocks: [
          {
            kind: "p",
            text: `18.1 Skillway may update these Terms from time to time, for example to reflect changes in the Services or applicable law. The updated version will be posted on the website with a new "Last updated" date. Continued use of the Services after an update constitutes acceptance of the revised Terms. Orders placed and paid for before an update remain governed by the Terms in effect at the time of that order.`,
          },
        ],
      },
      {
        n: 19,
        title: "CONTACT US",
        blocks: [
          { kind: "p", text: `For questions about these Terms, please contact:` },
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
    sections: [
      {
        n: 1,
        title: "ОБЩИЕ ПОЛОЖЕНИЯ",
        blocks: [
          {
            kind: "p",
            text: `1.1 Настоящие Условия использования («Условия») регулируют использование веб-сайта и услуг, предоставляемых компанией I AND A FLEET SOLUTIONS («Skillway», «Компания», «мы», «нас», «наш»), зарегистрированной в городе Ташкент, Республика Узбекистан (ИНН 311996013), по адресу: Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona, включая любые образовательные услуги и услуги тестирования, предоставляемые под брендом Skillway (далее — «Услуги»).`,
          },
          {
            kind: "p",
            text: `1.2 Оформляя заказ, производя оплату либо иным образом используя Услуги, лицо или организация, совершающие эти действия («Клиент», «вы»), подтверждают, что ознакомились с настоящими Условиями, понимают их и согласны их соблюдать. Если вы не согласны с настоящими Условиями, вы не вправе использовать Услуги.`,
          },
          {
            kind: "p",
            text: `1.3 Настоящие Условия применяются как к индивидуальным учащимся, так и к корпоративным клиентам (компаниям), заказывающим Услуги для своих сотрудников или водителей («Корпоративный клиент»), за исключением случаев, когда в конкретном разделе прямо указано иное.`,
          },
        ],
      },
      {
        n: 2,
        title: "УСЛУГИ",
        blocks: [
          { kind: "p", text: `2.1 Skillway предоставляет следующие Услуги:` },
          {
            kind: "ul",
            items: [
              `Career English: Trucking — профессиональная программа английского языка для водителей грузовиков в США;`,
              `English as a Second Language — общий курс английского языка для повседневного, профессионального и социального общения;`,
              `English Language Proficiency Test — практическая оценка коммуникативных навыков английского языка водителя или учащегося, в том числе для целей корпоративной оценки при найме.`,
            ],
          },
          {
            kind: "p",
            text: `2.2 Описание, структура программ, стоимость и иные детали Услуг публикуются на сайте Skillway и могут периодически обновляться в соответствии с разделом 18 настоящих Условий.`,
          },
          {
            kind: "p",
            text: `2.3 Skillway не заявляет, и настоящие Условия не означают, что English Language Proficiency Test является сертификацией или одобрением FMCSA. При разработке теста Skillway ориентируется на требования FMCSA к владению английским языком (FMCSA English Language Requirements), однако не выдаёт сертификацию FMCSA.`,
          },
        ],
      },
      {
        n: 3,
        title: "ВОЗРАСТНЫЕ ОГРАНИЧЕНИЯ",
        blocks: [
          {
            kind: "p",
            text: `3.1 Минимальный возраст для использования любой Услуги Skillway составляет 18 (восемнадцать) лет. Оформляя заказ или производя оплату Услуги, Клиент подтверждает, что ему исполнилось 18 лет, а в случае Корпоративного клиента — что каждому лицу, зарегистрированному Корпоративным клиентом, исполнилось 18 лет.`,
          },
          { kind: "p", text: `3.2 Skillway сознательно не предоставляет Услуги лицам младше 18 лет.` },
        ],
      },
      {
        n: 4,
        title: "ОТСУТСТВИЕ ЛИЧНОГО КАБИНЕТА",
        blocks: [
          {
            kind: "p",
            text: `4.1 В настоящее время сайт Skillway не поддерживает создание личного кабинета или входа в аккаунт. Заказы, заявки на пробный урок и оплата производятся через формы заказа/оформления на сайте, без создания постоянного аккаунта.`,
          },
          {
            kind: "p",
            text: `4.2 В связи с отсутствием аккаунта Skillway идентифицирует Клиента для целей расписания, поддержки и возвратов на основании контактных данных (имя, email, телефон) и подтверждения оплаты, предоставленных при оформлении заказа. Клиент несёт ответственность за предоставление точных и актуальных контактных данных.`,
          },
        ],
      },
      {
        n: 5,
        title: "ЗАКАЗЫ И ОПЛАТА",
        blocks: [
          {
            kind: "p",
            text: `5.1 Для заказа Услуги Клиент заполняет соответствующую форму заказа/оформления на сайте Skillway, выбирает нужную Услугу и производит оплату.`,
          },
          {
            kind: "p",
            text: `5.2 Skillway использует международный эквайринг (через Octobank) для обработки платежей. Оплата принимается только международными банковскими картами (Visa/Mastercard) и обрабатывается в долларах США (USD).`,
          },
          {
            kind: "p",
            text: `5.3 Skillway не собирает, не видит и не хранит номер карты Клиента или иные платёжные реквизиты. Все данные по карте вводятся и обрабатываются непосредственно и безопасно на платёжной странице Octobank в соответствии с применимыми стандартами безопасности индустрии платёжных карт.`,
          },
          {
            kind: "p",
            text: `5.4 Корпоративные клиенты заказывают и оплачивают Услуги в том же порядке, что и индивидуальные клиенты, через оформление заказа на сайте, в том числе для заказов, охватывающих нескольких водителей или сотрудников в рамках одной транзакции (например, заказ English Language Proficiency Test для нескольких водителей, оплаченный одним платежом).`,
          },
          {
            kind: "p",
            text: `5.5 Завершая оплату, Клиент подтверждает, что ознакомился и согласен с настоящими Условиями, Политикой конфиденциальности, а также (если применимо) с любыми дополнительными условиями, относящимися к заказанной Услуге.`,
          },
          {
            kind: "p",
            text: `5.6 Актуальные цены на каждую Услугу публикуются на сайте Skillway. Цены могут изменяться; к заказу применяется цена, отображаемая на момент завершения оплаты.`,
          },
          {
            kind: "p",
            text: `5.7 Банковский перевод для корпоративных клиентов. В качестве альтернативы указанному выше способу оформления заказа, Корпоративный клиент вправе оплатить Услуги посредством международного банковского перевода (SWIFT) в долларах США (USD) на основании отдельного письменного договора оказания услуг между Корпоративным клиентом и Skillway. В этом случае: Корпоративный клиент связывается со Skillway (через сайт либо по электронной почте); Skillway направляет соответствующий договор оказания услуг и счёт (инвойс) с платёжными реквизитами Skillway; Корпоративный клиент производит оплату банковским переводом на счёт, указанный в счёте. Данный способ оплаты доступен только Корпоративным клиентам и не применяется к индивидуальным Клиентам.`,
          },
        ],
      },
      {
        n: 6,
        title: "ПРОБНЫЙ УРОК И СТРУКТУРА ПРОГРАММЫ CAREER ENGLISH: TRUCKING",
        blocks: [
          {
            kind: "p",
            text: `6.1 Программа Career English: Trucking включает 42 (сорок два) занятия в течение 3 (трёх) месяцев, из расчёта 12 индивидуальных занятий и 2 групповых занятий Speaking Club в месяц.`,
          },
          {
            kind: "p",
            text: `6.2 Первое занятие является бесплатным пробным уроком. Пробный урок включён в 42 занятия и засчитывается в их число — он не является дополнительным или отдельным занятием.`,
          },
          {
            kind: "p",
            text: `6.3 Услуга English as a Second Language включает 12 индивидуальных занятий и 2 групповых занятия Speaking Club в месяц; общая продолжительность определяется индивидуально исходя из потребностей учащегося и согласовывается с Клиентом.`,
          },
        ],
      },
      {
        n: 7,
        title: "ПЕРЕНОС И ОТМЕНА ИНДИВИДУАЛЬНЫХ ЗАНЯТИЙ",
        blocks: [
          {
            kind: "p",
            text: `7.1 Если Клиент или учащийся не может присутствовать на запланированном занятии, Skillway предпримет разумные усилия для переноса занятия на другое время при условии, что Клиент заблаговременно уведомил Skillway в соответствии со стандартной практикой планирования Skillway.`,
          },
          {
            kind: "p",
            text: `7.2 Если занятие не может состояться по медицинским причинам (болезнь или иные связанные со здоровьем обстоятельства непреодолимой силы, затрагивающие учащегося), Skillway заморозит и перенесёт соответствующее(ие) занятие(я) на более позднюю дату при условии, что Клиент уведомил Skillway не позднее чем за 24 (двадцать четыре) часа до начала занятия. Возврат денежных средств за занятия, затронутые медицинскими или связанными со здоровьем обстоятельствами, не производится; в таком случае единственной мерой является перенос занятия.`,
          },
          {
            kind: "p",
            text: `7.3 Если уведомление не поступило как минимум за 24 часа, занятие может быть засчитано как проведённое для целей расписания и оплаты в соответствии с применимой политикой преподавателя и программы.`,
          },
        ],
      },
      {
        n: 8,
        title: "ВОЗВРАТЫ",
        blocks: [
          {
            kind: "p",
            text: `8.1 Общее правило. За исключением случаев, указанных в настоящем разделе 8, суммы, уплаченные за Услуги, не подлежат возврату после того, как соответствующий месяц или Услуга были предоставлены, зарезервированы или подготовлены для Клиента (включая резервирование места учащегося, назначение преподавателя и подготовку материалов).`,
          },
          { kind: "p", text: `8.2 Возврат средств возможен только в следующих случаях:` },
          {
            kind: "ul",
            items: [
              `(a) Ошибочный или задвоенный платёж. Если платёж был совершён ошибочно либо списан более одного раза вследствие технической ошибки или сбоя обработки, Skillway возвращает ошибочную или задвоенную сумму в полном объёме.`,
              `(b) Отмена до начала обучения. Если Клиент оплатил Услугу, но обучение ещё не началось (то есть пробный урок или первое занятие ещё не проведены), Клиент вправе запросить полный возврат средств.`,
              `(c) Услуга не предоставлена по вине Skillway. Если Skillway не может предоставить уже оплаченную Услугу (например, из-за невозможности назначить преподавателя либо технического сбоя, произошедшего по вине Skillway), Skillway возвращает часть оплаты, соответствующую ещё не оказанным Услугам, рассчитанную пропорционально количеству оставшихся, ещё не проведённых занятий.`,
            ],
          },
          {
            kind: "p",
            text: `8.3 Обстоятельства, связанные со здоровьем, регулируются исключительно пунктом 7.2 (перенос занятия) и не являются основанием для возврата средств по настоящему разделу 8.`,
          },
          {
            kind: "p",
            text: `8.4 Срок подачи запроса на возврат. Запрос на возврат по п. 8.2(b) должен быть подан в течение 3 (трёх) дней с даты оплаты. Запрос на возврат по п. 8.2(a) или 8.2(c) должен быть подан в течение 3 (трёх) дней с даты возникновения либо выявления ошибки или проблемы.`,
          },
          {
            kind: "p",
            text: `8.5 Порядок обращения за возвратом. Запросы на возврат направляются на адрес skillwayenglish@gmail.com с приложением подтверждения оплаты (например, квитанции/чека, выданного при оформлении заказа). Skillway рассматривает запрос и, если он соответствует условиям п. 8.2, вручную инициирует возврат через Octobank — нашего партнёра по эквайрингу.`,
          },
          {
            kind: "p",
            text: `8.6 Сроки обработки возврата. После того как Skillway инициирует возврат через Octobank, Octobank направляет возврат в банк-эмитент карты Клиента. Согласно практике, о которой сообщил Octobank, срок фактического поступления средств на карту Клиента зависит от банка-эмитента Клиента и, как правило, составляет от 7 (семи) до 30 (тридцати) дней с даты инициирования возврата. Skillway не несёт ответственности за задержки, возникающие на уровне банка-эмитента Клиента, после того как возврат был корректно инициирован через Octobank.`,
          },
          {
            kind: "p",
            text: `8.7 Возвраты корпоративным клиентам. Если Корпоративный клиент оплатил Услугу за нескольких водителей или сотрудников одной транзакцией и возникло основание для возврата в отношении одного или нескольких из них (например, водитель более не нуждается в Услуге), возврат производится на тот же способ оплаты и ту же транзакцию, которые использовались Корпоративным клиентом для первоначальной оплаты; возврат отдельным водителям или сотрудникам не производится.`,
          },
          {
            kind: "p",
            text: `8.8 Ничто в настоящем разделе 8 не ограничивает права Клиента, предусмотренные применимым императивным законодательством Республики Узбекистан о защите прав потребителей, в случаях, когда такое законодательство подлежит применению и не может быть исключено соглашением сторон.`,
          },
          {
            kind: "p",
            text: `8.9 Возврат при оплате банковским переводом. Если Корпоративный клиент произвёл оплату банковским переводом в соответствии с п. 5.7, любой возврат, причитающийся по настоящему разделу 8, осуществляется исходящим банковским переводом со счёта Skillway на счёт Корпоративного клиента, использованный для первоначальной оплаты. Основания для возврата (п. 8.2) и трёхдневный срок подачи запроса (п. 8.4) применяются в том же порядке. Фактический срок поступления средств зависит от сроков обработки банками сторон и банками-корреспондентами и не зависит от Skillway после инициирования перевода.`,
          },
        ],
      },
      {
        n: 9,
        title: "КОРПОРАТИВНЫЕ КЛИЕНТЫ",
        blocks: [
          {
            kind: "p",
            text: `9.1 Корпоративный клиент вправе заказать Career English: Trucking, English as a Second Language и/или English Language Proficiency Test для своих водителей или сотрудников.`,
          },
          {
            kind: "p",
            text: `9.2 Корпоративный клиент несёт ответственность за предоставление точных контактных данных каждого зарегистрированного водителя или сотрудника, а также за информирование каждого такого лица о том, что его персональные данные будут переданы Skillway в целях предоставления Услуги, в соответствии с Политикой конфиденциальности Skillway.`,
          },
          {
            kind: "p",
            text: `9.3 Если Корпоративный клиент заказал и оплатил English Language Proficiency Test (или иную Услугу) для своих водителей или сотрудников, Skillway предоставит этому Корпоративному клиенту соответствующие результаты и сертификат, поскольку именно с этой целью Услуга была заказана и оплачена.`,
          },
          {
            kind: "p",
            text: `9.4 Корпоративная скидка (в настоящее время 5% при заказе от 2 водителей/учащихся) описана на сайте Skillway и применяется в соответствии с условиями, действующими на момент заказа.`,
          },
          {
            kind: "p",
            text: `9.5 Корпоративные клиенты, оплачивающие Услуги банковским переводом в соответствии с п. 5.7, дополнительно связаны условиями отдельного договора оказания услуг, заключённого со Skillway; в случае противоречия между таким договором и настоящими Условиями в части оплаты, выставления счетов либо возврата при банковском переводе, применяются условия отдельного договора оказания услуг.`,
          },
        ],
      },
      {
        n: 10,
        title: "ИНТЕЛЛЕКТУАЛЬНАЯ СОБСТВЕННОСТЬ",
        blocks: [
          {
            kind: "p",
            text: `10.1 Все учебные материалы, методология, словарь Skillway Trucking Dictionary, грамматические материалы, тесты, домашние задания, материалы Speaking Club и любой иной образовательный контент, предоставляемый в рамках Услуг («Материалы»), являются исключительной интеллектуальной собственностью Skillway.`,
          },
          {
            kind: "p",
            text: `10.2 Клиент вправе использовать Материалы исключительно для собственного обучения (либо, в случае Корпоративного клиента, — для обучения зарегистрированных им лиц) в рамках Услуг. Клиент не вправе копировать, воспроизводить, распространять, публиковать, продавать либо иным образом передавать Материалы третьим лицам, а также использовать их вне рамок Услуг.`,
          },
          {
            kind: "p",
            text: `10.3 Ничто в настоящих Условиях не передаёт Клиенту право собственности на объекты интеллектуальной собственности Skillway.`,
          },
        ],
      },
      {
        n: 11,
        title: "ОТСУТСТВИЕ ГАРАНТИИ РЕЗУЛЬТАТА",
        blocks: [
          {
            kind: "p",
            text: `11.1 Skillway добросовестно и профессионально оказывает услуги по обучению и оценке уровня английского языка, однако не гарантирует какой-либо конкретный результат обучения, уровень владения языком, результат теста или трудоустройство. Индивидуальные результаты зависят от множества факторов, находящихся вне контроля Skillway, включая усилия учащегося, исходный уровень знаний и посещаемость.`,
          },
          {
            kind: "p",
            text: `11.2 Упоминание требований FMCSA к владению английским языком (FMCSA English Language Requirements) описывает основу, на которую ориентируется English Language Proficiency Test при разработке, и не является гарантией соответствия, сертификации или одобрения со стороны FMCSA либо иного органа.`,
          },
        ],
      },
      {
        n: 12,
        title: "ПЛАТФОРМЫ ТРЕТЬИХ ЛИЦ",
        blocks: [
          {
            kind: "p",
            text: `12.1 Услуги предоставляются с использованием платформ третьих лиц, включая, помимо прочего, Zoom и Google Meet для проведения занятий, а также Octobank для обработки платежей. Skillway не несёт ответственности за сбои, ошибки или недоступность указанных платформ третьих лиц, однако предпримет разумные усилия для переноса затронутых занятий, если сбой платформы препятствует проведению занятия.`,
          },
        ],
      },
      {
        n: 13,
        title: "ОГРАНИЧЕНИЕ ОТВЕТСТВЕННОСТИ",
        blocks: [
          {
            kind: "p",
            text: `13.1 В максимально допустимой применимым законодательством степени, совокупная ответственность Skillway перед Клиентом в связи с Услугами ограничивается суммой, фактически уплаченной Клиентом за конкретную Услугу, в связи с которой возникло требование.`,
          },
          {
            kind: "p",
            text: `13.2 Skillway не несёт ответственности за косвенные, случайные или сопутствующие убытки, включая упущенный доход, упущенную возможность трудоустройства или иные экономические потери, возникшие в связи с использованием Услуг либо невозможностью их использования.`,
          },
          {
            kind: "p",
            text: `13.3 Ничто в настоящем разделе 13 не исключает и не ограничивает ответственность, которая не может быть исключена или ограничена в соответствии с императивными нормами законодательства Республики Узбекистан.`,
          },
        ],
      },
      {
        n: 14,
        title: "ПОВЕДЕНИЕ ПОЛЬЗОВАТЕЛЯ",
        blocks: [
          {
            kind: "p",
            text: `14.1 Клиент обязуется использовать Услуги уважительно и законно, не допуская оскорбительного, угрожающего или деструктивного поведения по отношению к сотрудникам или преподавателям Skillway.`,
          },
          {
            kind: "p",
            text: `14.2 Skillway вправе приостановить или прекратить оказание Услуг Клиенту, нарушившему настоящий раздел 14 либо настоящие Условия в целом, без возврата средств за уже оказанную часть Услуг.`,
          },
        ],
      },
      {
        n: 15,
        title: "КОНФИДЕНЦИАЛЬНОСТЬ",
        blocks: [
          {
            kind: "p",
            text: `15.1 Skillway обрабатывает персональные данные в соответствии с Политикой конфиденциальности, размещённой на сайте Skillway, которая является неотъемлемой частью настоящих Условий.`,
          },
        ],
      },
      {
        n: 16,
        title: "ФОРС-МАЖОР",
        blocks: [
          {
            kind: "p",
            text: `16.1 Ни одна из сторон не несёт ответственности за полное или частичное неисполнение обязательств по настоящим Условиям, если такое неисполнение явилось результатом обстоятельств непреодолимой силы, возникших после оформления заказа Клиентом, которые нельзя было разумно предвидеть или предотвратить, включая стихийные бедствия, пожары, эпидемии или пандемии, военные действия, акты терроризма, массовые беспорядки, действия органов государственной власти, отключение электроэнергии или сети Интернет, а также сбои платформ третьих лиц, используемых для оказания Услуг (таких как Zoom, Google Meet или Octobank), произошедшие не по вине сторон.`,
          },
        ],
      },
      {
        n: 17,
        title: "ПРИМЕНИМОЕ ПРАВО И РАЗРЕШЕНИЕ СПОРОВ",
        blocks: [
          { kind: "p", text: `17.1 Настоящие Условия регулируются законодательством Республики Узбекистан.` },
          {
            kind: "p",
            text: `17.2 Стороны стремятся разрешить любой спор, возникающий из настоящих Условий или в связи с ними, путём переговоров. При недостижении согласия спор подлежит рассмотрению в суде по месту нахождения Компании в соответствии с законодательством Республики Узбекистан.`,
          },
        ],
      },
      {
        n: 18,
        title: "ИЗМЕНЕНИЯ НАСТОЯЩИХ УСЛОВИЙ",
        blocks: [
          {
            kind: "p",
            text: `18.1 Skillway вправе периодически обновлять настоящие Условия, например, в связи с изменением Услуг либо применимого законодательства. Обновлённая версия публикуется на сайте с указанием новой даты «Последнее обновление». Продолжение использования Услуг после обновления означает согласие с изменёнными Условиями. Заказы, оформленные и оплаченные до обновления, регулируются Условиями, действовавшими на момент оформления такого заказа.`,
          },
        ],
      },
      {
        n: 19,
        title: "СВЯЗЬ С НАМИ",
        blocks: [
          { kind: "p", text: `По вопросам, связанным с настоящими Условиями, обращайтесь:` },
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
    sections: [
      {
        n: 1,
        title: "UMUMIY QOIDALAR",
        blocks: [
          {
            kind: "p",
            text: `1.1 Ushbu Foydalanish shartlari («Shartlar») Toshkent shahrida, O'zbekiston Respublikasida ro'yxatdan o'tgan (STIR 311996013), manzili Toshkent shahri, Mirzo Ulug'bek tumani, Nodirabegim MFY, Buyuk Ipak Yo'li ko'chasi, 233-uy, 1-xona bo'lgan I AND A FLEET SOLUTIONS kompaniyasi («Skillway», «Kompaniya», «biz», «bizning») tomonidan taqdim etiladigan veb-sayt va xizmatlardan, jumladan Skillway brendi ostida taqdim etiladigan har qanday ta'lim va test xizmatlaridan (bundan buyon — «Xizmatlar») foydalanishni tartibga soladi.`,
          },
          {
            kind: "p",
            text: `1.2 Buyurtma berish, to'lov amalga oshirish yoki Xizmatlardan boshqa tarzda foydalanish orqali, shunday harakatni amalga oshiruvchi shaxs yoki tashkilot («Mijoz», «siz») ushbu Shartlarni o'qib chiqqanini, tushunganini va ularga rioya qilishga rozi ekanini tasdiqlaydi. Agar siz ushbu Shartlarga rozi bo'lmasangiz, Xizmatlardan foydalanmasligingiz kerak.`,
          },
          {
            kind: "p",
            text: `1.3 Ushbu Shartlar alohida o'quvchilarga, shuningdek o'z xodimlari yoki haydovchilari uchun Xizmatlarni buyurtma qiluvchi korporativ mijozlarga (kompaniyalarga) («Korporativ mijoz») tatbiq etiladi, agar biror bo'limda alohida boshqacha ko'rsatilmagan bo'lsa.`,
          },
        ],
      },
      {
        n: 2,
        title: "XIZMATLAR",
        blocks: [
          { kind: "p", text: `2.1 Skillway quyidagi Xizmatlarni taqdim etadi:` },
          {
            kind: "ul",
            items: [
              `Career English: Trucking — AQShda ishlovchi yuk mashinasi haydovchilari uchun professional ingliz tili dasturi;`,
              `English as a Second Language — kundalik, professional va ijtimoiy muloqot uchun umumiy ingliz tili darslari;`,
              `English Language Proficiency Test — haydovchi yoki o'quvchining ingliz tilida muloqot qilish qobiliyatini, jumladan korporativ ishga qabul qilish maqsadlarida baholovchi amaliy test.`,
            ],
          },
          {
            kind: "p",
            text: `2.2 Xizmatlarning tavsifi, dastur tuzilishi, narxlari va boshqa tafsilotlari Skillway veb-saytida e'lon qilinadi va ushbu Shartlarning 18-bo'limiga muvofiq vaqti-vaqti bilan yangilanishi mumkin.`,
          },
          {
            kind: "p",
            text: `2.3 Skillway English Language Proficiency Test FMCSA sertifikati yoki tasdig'i ekanligini da'vo qilmaydi, va ushbu Shartlar buni anglatmaydi. Skillway testni ishlab chiqishda FMCSA ning ingliz tili talablariga (FMCSA English Language Requirements) asoslanadi, biroq FMCSA sertifikatini bermaydi.`,
          },
        ],
      },
      {
        n: 3,
        title: "YOSH CHEKLOVI",
        blocks: [
          {
            kind: "p",
            text: `3.1 Har qanday Skillway Xizmatidan foydalanish uchun minimal yosh 18 (o'n sakkiz) yosh hisoblanadi. Xizmatga buyurtma berish yoki to'lov amalga oshirish orqali Mijoz o'ziga 18 yosh to'lganini, Korporativ mijoz holatida esa Korporativ mijoz tomonidan ro'yxatga olingan har bir shaxsga 18 yosh to'lganini tasdiqlaydi.`,
          },
          { kind: "p", text: `3.2 Skillway 18 yoshga to'lmagan shaxslarga ataylab Xizmat ko'rsatmaydi.` },
        ],
      },
      {
        n: 4,
        title: "SHAXSIY KABINET MAVJUD EMASLIGI",
        blocks: [
          {
            kind: "p",
            text: `4.1 Hozirda Skillway veb-sayti shaxsiy kabinet yaratish yoki hisobga kirishni qo'llab-quvvatlamaydi. Buyurtmalar, sinov darsiga so'rovlar va to'lovlar doimiy hisob yaratmasdan, veb-saytdagi buyurtma/rasmiylashtirish formalari orqali amalga oshiriladi.`,
          },
          {
            kind: "p",
            text: `4.2 Hisob mavjud bo'lmaganligi sababli, Skillway jadval, qo'llab-quvvatlash va qaytarish maqsadlarida Mijozni buyurtma berish vaqtida taqdim etilgan aloqa ma'lumotlari (ism, email, telefon) va to'lov tasdiqnomasi asosida aniqlaydi. Mijoz aniq va dolzarb aloqa ma'lumotlarini taqdim etish uchun javobgardir.`,
          },
        ],
      },
      {
        n: 5,
        title: "BUYURTMALAR VA TO'LOV",
        blocks: [
          {
            kind: "p",
            text: `5.1 Xizmatga buyurtma berish uchun Mijoz Skillway veb-saytidagi tegishli buyurtma/rasmiylashtirish formasini to'ldiradi, kerakli Xizmatni tanlaydi va to'lovni amalga oshiradi.`,
          },
          {
            kind: "p",
            text: `5.2 Skillway to'lovlarni qayta ishlash uchun xalqaro ekvayring xizmatidan (Octobank orqali) foydalanadi. To'lovlar faqat xalqaro bank kartalari (Visa/Mastercard) orqali qabul qilinadi va AQSh dollarida (USD) qayta ishlanadi.`,
          },
          {
            kind: "p",
            text: `5.3 Skillway Mijozning karta raqamini yoki boshqa to'lov rekvizitlarini olmaydi, ko'rmaydi va saqlamaydi. Barcha karta ma'lumotlari to'lov kartalari sanoatiga oid amaldagi xavfsizlik standartlariga muvofiq, bevosita va xavfsiz tarzda Octobankning to'lov sahifasida kiritiladi va qayta ishlanadi.`,
          },
          {
            kind: "p",
            text: `5.4 Korporativ mijozlar Xizmatlarni xuddi alohida mijozlar kabi, veb-saytdagi buyurtmani rasmiylashtirish orqali buyurtma qiladi va to'laydi, jumladan bir nechta haydovchi yoki xodimni bitta tranzaksiyada qamrab oladigan buyurtmalar uchun (masalan, bir nechta haydovchi uchun English Language Proficiency Test buyurtmasi, bitta to'lov bilan amalga oshirilgan).`,
          },
          {
            kind: "p",
            text: `5.5 To'lovni yakunlash orqali Mijoz ushbu Shartlar, Maxfiylik siyosati, shuningdek (agar tegishli bo'lsa) buyurtma qilingan Xizmatga xos har qanday qo'shimcha shartlar bilan tanishganini va ularga rozi ekanini tasdiqlaydi.`,
          },
          {
            kind: "p",
            text: `5.6 Har bir Xizmatning joriy narxlari Skillway veb-saytida e'lon qilinadi. Narxlar o'zgarishi mumkin; buyurtmaga to'lov yakunlangan paytda ko'rsatilgan narx tatbiq etiladi.`,
          },
          {
            kind: "p",
            text: `5.7 Korporativ mijozlar uchun bank o'tkazmasi. Yuqorida ko'rsatilgan buyurtma rasmiylashtirish usuliga muqobil sifatida, Korporativ mijoz Xizmatlar uchun Korporativ mijoz va Skillway o'rtasida tuzilgan alohida yozma xizmat ko'rsatish shartnomasi asosida, AQSh dollarida (USD) xalqaro bank o'tkazmasi (SWIFT) orqali to'lov qilishi mumkin. Bunday holda: Korporativ mijoz Skillway bilan (veb-sayt orqali yoki elektron pochta orqali) bog'lanadi; Skillway tegishli xizmat ko'rsatish shartnomasini va Skillwayning to'lov rekvizitlari ko'rsatilgan hisob-fakturani (invoysni) yuboradi; Korporativ mijoz hisob-fakturada ko'rsatilgan hisobga bank o'tkazmasi orqali to'lovni amalga oshiradi. Ushbu to'lov usuli faqat Korporativ mijozlar uchun mavjud bo'lib, alohida Mijozlarga tatbiq etilmaydi.`,
          },
        ],
      },
      {
        n: 6,
        title: "SINOV DARSI VA CAREER ENGLISH: TRUCKING DASTURI TUZILISHI",
        blocks: [
          {
            kind: "p",
            text: `6.1 Career English: Trucking dasturi 3 (uch) oy davomida jami 42 (qirq ikki) darsdan iborat bo'lib, oyiga 12 ta individual dars va 2 ta guruh Speaking Club mashg'ulotidan tashkil topadi.`,
          },
          {
            kind: "p",
            text: `6.2 Birinchi dars bepul sinov darsi hisoblanadi. Sinov darsi 42 darsga kiritilgan va ularning tarkibiy qismi sifatida hisoblanadi — u qo'shimcha yoki alohida dars hisoblanmaydi.`,
          },
          {
            kind: "p",
            text: `6.3 English as a Second Language xizmati oyiga 12 ta individual dars va 2 ta guruh Speaking Club mashg'ulotidan iborat; umumiy davomiylik o'quvchining ehtiyojlariga qarab individual belgilanadi va Mijoz bilan kelishiladi.`,
          },
        ],
      },
      {
        n: 7,
        title: "INDIVIDUAL DARSLARNI KO'CHIRISH VA BEKOR QILISH",
        blocks: [
          {
            kind: "p",
            text: `7.1 Agar Mijoz yoki o'quvchi rejalashtirilgan darsda qatnasha olmasa, Mijoz Skillwayning standart rejalashtirish amaliyotiga muvofiq oldindan xabar bergan taqdirda, Skillway darsni boshqa vaqtga ko'chirish uchun oqilona harakatlar qiladi.`,
          },
          {
            kind: "p",
            text: `7.2 Agar dars tibbiy sabablarga ko'ra (o'quvchiga ta'sir qiluvchi kasallik yoki boshqa sog'liqqa oid yengib bo'lmas kuch holati) o'tkazilmasa, Mijoz darsning boshlanishidan kamida 24 (yigirma to'rt) soat oldin Skillwayni xabardor qilgan taqdirda, Skillway tegishli darsni(larni) muzlatadi va keyingi sanaga ko'chiradi. Tibbiy yoki sog'liqqa oid holatlar tufayli ta'sirlangan darslar uchun to'lov qaytarilmaydi; bunday holatda yagona chora — darsni ko'chirishdir.`,
          },
          {
            kind: "p",
            text: `7.3 Agar xabar kamida 24 soat oldin berilmagan bo'lsa, dars jadval va to'lov maqsadlarida, tegishli o'qituvchi va dastur siyosatiga muvofiq, o'tkazilgan deb hisoblanishi mumkin.`,
          },
        ],
      },
      {
        n: 8,
        title: "QAYTARISHLAR",
        blocks: [
          {
            kind: "p",
            text: `8.1 Umumiy qoida. Ushbu 8-bo'limda ko'rsatilgan hollar bundan mustasno, tegishli oy yoki Xizmat Mijoz uchun taqdim etilgan, band qilingan yoki tayyorlangandan so'ng (jumladan o'quvchining o'rni band qilinishi, o'qituvchi tayinlanishi va materiallar tayyorlanishi) Xizmatlar uchun to'langan summalar qaytarilmaydi.`,
          },
          { kind: "p", text: `8.2 Mablag'larni qaytarish faqat quyidagi hollarda mumkin:` },
          {
            kind: "ul",
            items: [
              `(a) Xato yoki ikki marta amalga oshirilgan to'lov. Agar to'lov xato tufayli amalga oshirilgan bo'lsa yoki texnik yoxud qayta ishlash xatosi tufayli bir necha marta yechilgan bo'lsa, Skillway xato yoki qo'shimcha yechilgan summani to'liq qaytaradi.`,
              `(b) O'qitish boshlanishidan oldin bekor qilish. Agar Mijoz Xizmat uchun to'lagan bo'lsa-yu, ammo o'qitish hali boshlanmagan bo'lsa (ya'ni sinov darsi yoki birinchi dars hali o'tkazilmagan bo'lsa), Mijoz to'liq qaytarishni so'rashga haqli.`,
              `(c) Xizmat Skillwayning aybi bilan taqdim etilmagan. Agar Skillway allaqachon to'langan Xizmatni taqdim eta olmasa (masalan, o'qituvchi tayinlash imkoni bo'lmaganligi yoki Skillwayga bog'liq texnik nosozlik tufayli), Skillway hali taqdim etilmagan Xizmatlarga to'g'ri keladigan to'lov qismini, qolgan, hali o'tkazilmagan darslar soniga proporsional ravishda hisoblab, qaytaradi.`,
            ],
          },
          {
            kind: "p",
            text: `8.3 Sog'liqqa oid holatlar faqat 7.2-bandga (darsni ko'chirish) muvofiq tartibga solinadi va ushbu 8-bo'lim bo'yicha qaytarish uchun asos bo'lmaydi.`,
          },
          {
            kind: "p",
            text: `8.4 Qaytarish so'rovini berish muddati. 8.2(b)-bandiga muvofiq qaytarish so'rovi to'lov sanasidan 3 (uch) kun ichida berilishi kerak. 8.2(a) yoki 8.2(c)-bandlariga muvofiq qaytarish so'rovi xato yoki muammo yuzaga kelgan yoxud aniqlangan sanadan 3 (uch) kun ichida berilishi kerak.`,
          },
          {
            kind: "p",
            text: `8.5 Qaytarishni so'rash tartibi. Qaytarish so'rovlari to'lov tasdiqnomasi (masalan, buyurtmani rasmiylashtirishda berilgan kvitansiya/chek) bilan birga skillwayenglish@gmail.com manziliga yuborilishi kerak. Skillway so'rovni ko'rib chiqadi va agar u 8.2-bandga muvofiq bo'lsa, bizning ekvayring hamkorimiz Octobank orqali qaytarishni qo'lda amalga oshiradi.`,
          },
          {
            kind: "p",
            text: `8.6 Qaytarishni qayta ishlash muddati. Skillway Octobank orqali qaytarishni boshlagandan so'ng, Octobank qaytarishni Mijozning karta emitent bankiga yo'naltiradi. Octobank bildirgan amaliyotga ko'ra, mablag'larning Mijozning kartasiga haqiqatan qaytib kelish muddati Mijozning emitent bankiga bog'liq bo'lib, odatda qaytarish boshlangan sanadan 7 (yetti) dan 30 (o'ttiz) kungacha davom etadi. Qaytarish Octobank orqali to'g'ri boshlangandan so'ng, Mijozning emitent banki darajasida yuzaga keladigan kechikishlar uchun Skillway javobgar emas.`,
          },
          {
            kind: "p",
            text: `8.7 Korporativ mijozlarga qaytarishlar. Agar Korporativ mijoz bir nechta haydovchi yoki xodim uchun bitta tranzaksiyada to'lov qilgan bo'lsa va ulardan biri yoki bir nechtasiga nisbatan qaytarish uchun asos yuzaga kelsa (masalan, haydovchi endi Xizmatga muhtoj bo'lmasa), qaytarish Korporativ mijoz dastlabki to'lovni amalga oshirishda foydalangan xuddi shu to'lov usuli va tranzaksiyaga qaytariladi; alohida haydovchi yoki xodimlarga qaytarish amalga oshirilmaydi.`,
          },
          {
            kind: "p",
            text: `8.8 Ushbu 8-bo'limdagi hech narsa, agar tegishli bo'lsa va tomonlar kelishuvi bilan istisno qilib bo'lmasa, O'zbekiston Respublikasining iste'molchilar huquqlarini himoya qilish to'g'risidagi amaldagi majburiy qonunchiligida nazarda tutilgan Mijoz huquqlarini cheklamaydi.`,
          },
          {
            kind: "p",
            text: `8.9 Bank o'tkazmasi orqali to'langan summalarni qaytarish. Agar Korporativ mijoz 5.7-bandga muvofiq bank o'tkazmasi orqali to'lov qilgan bo'lsa, ushbu 8-bo'lim bo'yicha tegishli har qanday qaytarish Skillway hisobidan Korporativ mijozning dastlabki to'lov uchun foydalanilgan hisobiga chiquvchi bank o'tkazmasi orqali amalga oshiriladi. Qaytarish asoslari (8.2-band) va so'rov berishning uch kunlik muddati (8.4-band) xuddi shu tartibda qo'llaniladi. Mablag'larning haqiqatan yetib kelish muddati tomonlarning banklari va vositachi (korrespondent) banklarning qayta ishlash muddatlariga bog'liq bo'lib, o'tkazma boshlangandan so'ng Skillwayga bog'liq emas.`,
          },
        ],
      },
      {
        n: 9,
        title: "KORPORATIV MIJOZLAR",
        blocks: [
          {
            kind: "p",
            text: `9.1 Korporativ mijoz o'z haydovchilari yoki xodimlari nomidan Career English: Trucking, English as a Second Language va/yoki English Language Proficiency Testni buyurtma qilishi mumkin.`,
          },
          {
            kind: "p",
            text: `9.2 Korporativ mijoz ro'yxatga olingan har bir haydovchi yoki xodimning aniq aloqa ma'lumotlarini taqdim etish, shuningdek Skillwayning Maxfiylik siyosatiga muvofiq, ularning shaxsiy ma'lumotlari Xizmatni taqdim etish maqsadida Skillwayga uzatilishi haqida har bir shunday shaxsni xabardor qilish uchun javobgardir.`,
          },
          {
            kind: "p",
            text: `9.3 Agar Korporativ mijoz o'z haydovchilari yoki xodimlari uchun English Language Proficiency Test (yoki boshqa Xizmat)ni buyurtma qilgan va to'lagan bo'lsa, Skillway tegishli natijalar va sertifikatni ushbu Korporativ mijozga taqdim etadi, chunki Xizmat aynan shu maqsadda buyurtma qilingan va to'langan.`,
          },
          {
            kind: "p",
            text: `9.4 Korporativ chegirma narxlari (hozirda 2 va undan ortiq haydovchi/o'quvchi uchun 5% chegirma) Skillway veb-saytida tavsiflangan bo'lib, buyurtma paytida amal qiluvchi shartlarga muvofiq qo'llaniladi.`,
          },
          {
            kind: "p",
            text: `9.5 5.7-bandga muvofiq bank o'tkazmasi orqali to'lov qiluvchi Korporativ mijozlar qo'shimcha ravishda Skillway bilan tuzilgan alohida xizmat ko'rsatish shartnomasi shartlariga bog'liq bo'ladi; ushbu shartnoma bilan ushbu Shartlar o'rtasida to'lov, hisob-faktura chiqarish yoki bank o'tkazmasi orqali qaytarishga oid nomuvofiqlik yuzaga kelgan taqdirda, alohida xizmat ko'rsatish shartnomasi shartlari qo'llaniladi.`,
          },
        ],
      },
      {
        n: 10,
        title: "INTELLEKTUAL MULK",
        blocks: [
          {
            kind: "p",
            text: `10.1 Xizmatlar doirasida taqdim etiladigan barcha kurs materiallari, metodologiya, Skillway trucking lug'ati, grammatik materiallar, testlar, uy vazifalari, Speaking Club materiallari va boshqa har qanday ta'limiy kontent («Materiallar») Skillwayning eksklyuziv intellektual mulki hisoblanadi.`,
          },
          {
            kind: "p",
            text: `10.2 Mijoz Materiallardan faqat o'zining shaxsiy o'qishi uchun (yoki Korporativ mijoz holatida — u ro'yxatga olgan shaxslarning o'qishi uchun) Xizmatlar doirasida foydalanishi mumkin. Mijoz Materiallarni nusxalashi, ko'paytirishi, tarqatishi, nashr etishi, sotishi yoki boshqa tarzda uchinchi shaxslarga uzatishi, shuningdek ularni Xizmatlar doirasidan tashqarida ishlatishi mumkin emas.`,
          },
          {
            kind: "p",
            text: `10.3 Ushbu Shartlardagi hech narsa Skillwayning intellektual mulk huquqini Mijozga o'tkazmaydi.`,
          },
        ],
      },
      {
        n: 11,
        title: "NATIJA KAFOLATLANMAYDI",
        blocks: [
          {
            kind: "p",
            text: `11.1 Skillway ingliz tili bo'yicha o'qitish va baholash xizmatlarini halol va professional tarzda taqdim etadi, biroq har qanday aniq o'quv natijasi, ingliz tili darajasi, test natijasi yoki ishga joylashish natijasini kafolatlamaydi. Individual natijalar Skillway nazorati ostida bo'lmagan ko'plab omillarga, jumladan o'quvchining sa'y-harakati, dastlabki bilim darajasi va davomatiga bog'liq.`,
          },
          {
            kind: "p",
            text: `11.2 FMCSA ning ingliz tili talablariga (FMCSA English Language Requirements) ishora qilinishi English Language Proficiency Test ishlab chiqilishida asos bo'lgan negizni tavsiflaydi va FMCSA yoki boshqa organ tomonidan muvofiqlik, sertifikatsiya yoki tasdiqni kafolatlamaydi.`,
          },
        ],
      },
      {
        n: 12,
        title: "UCHINCHI TOMON PLATFORMALARI",
        blocks: [
          {
            kind: "p",
            text: `12.1 Xizmatlar uchinchi tomon platformalari yordamida, jumladan darslar uchun Zoom va Google Meet, to'lovlarni qayta ishlash uchun esa Octobank yordamida taqdim etiladi. Skillway ushbu uchinchi tomon platformalarining ishdan chiqishi, xatolari yoki mavjud emasligi uchun javobgar emas, biroq platforma nosozligi darsning o'tkazilishiga to'sqinlik qilsa, ta'sirlangan darslarni ko'chirish uchun oqilona harakatlar qiladi.`,
          },
        ],
      },
      {
        n: 13,
        title: "JAVOBGARLIKNI CHEKLASH",
        blocks: [
          {
            kind: "p",
            text: `13.1 Amaldagi qonunchilik ruxsat bergan maksimal darajada, Skillwayning Xizmatlar bilan bog'liq holda Mijoz oldidagi umumiy javobgarligi Mijoz tomonidan da'voga sabab bo'lgan aniq Xizmat uchun haqiqatan to'langan summa bilan cheklanadi.`,
          },
          {
            kind: "p",
            text: `13.2 Skillway Xizmatlardan foydalanish yoki foydalana olmaslik natijasida yuzaga kelgan bilvosita, tasodifiy yoki oqibatli zararlar, jumladan daromad yo'qotilishi, ishga joylashish imkoniyatining yo'qotilishi yoki boshqa iqtisodiy zararlar uchun javobgar emas.`,
          },
          {
            kind: "p",
            text: `13.3 Ushbu 13-bo'limdagi hech narsa O'zbekiston Respublikasining majburiy qonun normalariga muvofiq istisno qilib yoki cheklab bo'lmaydigan javobgarlikni istisno qilmaydi yoki cheklamaydi.`,
          },
        ],
      },
      {
        n: 14,
        title: "FOYDALANUVCHI XULQ-ATVORI",
        blocks: [
          {
            kind: "p",
            text: `14.1 Mijoz Xizmatlardan hurmat bilan va qonuniy tarzda foydalanishga, Skillway xodimlari yoki o'qituvchilariga nisbatan haqoratli, tahdid soluvchi yoki buzg'unchi xatti-harakatlarga yo'l qo'ymaslikka rozilik bildiradi.`,
          },
          {
            kind: "p",
            text: `14.2 Skillway ushbu 14-bo'limni yoki umuman ushbu Shartlarni buzgan Mijozga nisbatan Xizmatlarni to'xtatib turishi yoki bekor qilishi mumkin, allaqachon ko'rsatilgan Xizmatlar qismi uchun mablag' qaytarilmaydi.`,
          },
        ],
      },
      {
        n: 15,
        title: "MAXFIYLIK",
        blocks: [
          {
            kind: "p",
            text: `15.1 Skillway shaxsiy ma'lumotlarni Skillway veb-saytida joylashtirilgan, ushbu Shartlarning ajralmas qismi hisoblangan Maxfiylik siyosatiga muvofiq qayta ishlaydi.`,
          },
        ],
      },
      {
        n: 16,
        title: "FORS-MAJOR",
        blocks: [
          {
            kind: "p",
            text: `16.1 Agar majburiyatlarning to'liq yoki qisman bajarilmasligi Mijoz buyurtma bergandan keyin yuzaga kelgan, oqilona choralar bilan oldindan ko'ra olmagan yoki oldini ololmagan yengib bo'lmas kuch holatlari natijasi bo'lsa — jumladan tabiiy ofatlar, yong'inlar, epidemiya yoki pandemiyalar, harbiy harakatlar, terrorchilik aktlari, ommaviy tartibsizliklar, davlat hokimiyati organlarining harakatlari, elektr energiyasi yoki Internet tarmog'i uzilishi, shuningdek Xizmatlarni taqdim etish uchun ishlatiladigan uchinchi tomon platformalari (Zoom, Google Meet yoki Octobank kabi)ning tomonlarning aybisiz yuz bergan nosozliklari — hech qaysi tomon ushbu Shartlar bo'yicha majburiyatlarni to'liq yoki qisman bajarmaganlik uchun javobgar bo'lmaydi.`,
          },
        ],
      },
      {
        n: 17,
        title: "AMAL QILUVCHI HUQUQ VA NIZOLARNI HAL QILISH",
        blocks: [
          { kind: "p", text: `17.1 Ushbu Shartlar O'zbekiston Respublikasi qonunchiligiga muvofiq tartibga solinadi.` },
          {
            kind: "p",
            text: `17.2 Tomonlar ushbu Shartlardan kelib chiqadigan yoki ular bilan bog'liq har qanday nizoni muzokaralar yo'li bilan hal qilishga intiladilar. Kelishuvga erishilmagan taqdirda, nizo O'zbekiston Respublikasi qonunchiligiga muvofiq Kompaniya joylashgan joy bo'yicha sudda ko'rib chiqiladi.`,
          },
        ],
      },
      {
        n: 18,
        title: "USHBU SHARTLARGA KIRITILADIGAN O'ZGARTIRISHLAR",
        blocks: [
          {
            kind: "p",
            text: `18.1 Skillway, masalan Xizmatlar yoki amaldagi qonunchilikdagi o'zgarishlarni aks ettirish uchun, ushbu Shartlarni vaqti-vaqti bilan yangilashi mumkin. Yangilangan versiya yangi «Oxirgi yangilanish» sanasi bilan veb-saytda e'lon qilinadi. Yangilanishdan keyin Xizmatlardan foydalanishni davom ettirish yangilangan Shartlarni qabul qilishni anglatadi. Yangilanishdan oldin berilgan va to'langan buyurtmalar shunday buyurtma berilgan paytda amal qilgan Shartlarga bo'ysunishda davom etadi.`,
          },
        ],
      },
      {
        n: 19,
        title: "BIZ BILAN BOG'LANISH",
        blocks: [
          { kind: "p", text: `Ushbu Shartlarga oid savollar bo'yicha bog'laning:` },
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
