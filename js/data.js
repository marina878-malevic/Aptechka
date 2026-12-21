/* Аптечка 100% — дані. Усі тексти двома мовами: uk / en.
   Перелік є чернеткою для перевірки інструктором. Змінюйте тут. */

window.CONFIG = {
  // Куди людина надсилає фото незрозумілого товару
  contactName: '@pixel.dok.ua',
  contactUrl: 'https://ig.me/m/pixel.dok.ua',
  videosUrl: 'https://www.youtube.com/@Takmed_pixel_ua',
  socials: [
    ['Instagram', 'https://www.instagram.com/pixel.dok.ua/'],
    ['YouTube', 'https://www.youtube.com/@Takmed_pixel_ua'],
    ['TikTok', 'https://www.tiktok.com/@pixel.dok.ua']
  ],
  // Посилання на донат (наприклад, банка Monobank). Порожнє = кнопка прихована.
  donateUrl: 'https://send.monobank.ua/jar/9k2csrBKkq',
  version: '0.4'
};

/* ---------- Позиції аптечки ---------- */
/* expires: чи має термін придатності; hint: ключ підказки "де знайти дату" */
window.ITEMS = {
  tourniquet: {
    icon: 'tq',
    name: { uk: 'Турнікет', en: 'Tourniquet' },
    why: {
      uk: 'Зупинка масивної кровотечі з кінцівки. Мінімум 2, але краще 4 і більше: по одному на кожну кінцівку. Тримайте у зоні досяжності обох рук.',
      en: 'Stops massive bleeding from a limb. Minimum 2, better 4 or more: one for each limb. Keep within reach of both hands.'
    },
    models: 'CAT Gen 7, SOF-T Wide, SAM XT, TMT',
    fake: true,
    expires: false,
    hint: 'tourniquet'
  },
  hemostatic: {
    icon: 'hemo',
    name: { uk: 'Гемостатичний бинт', en: 'Hemostatic gauze' },
    why: {
      uk: 'Тампонування рани там, де турнікет не накласти: пах, пахва, шия.',
      en: 'Wound packing where a tourniquet cannot be applied: groin, armpit, neck.'
    },
    models: 'QuikClot Combat Gauze, Celox Rapid, ChitoGauze PRO',
    fake: true,
    expires: true,
    hint: 'pack'
  },
  pressure: {
    icon: 'bandage',
    name: { uk: 'Компресійний (ізраїльський) бинт', en: 'Pressure (Israeli) bandage' },
    why: {
      uk: 'Тиснуча пов’язка поверх тампонування або на рану. Бинтів краще більше, ніж замало.',
      en: 'Pressure dressing over packing or on a wound. Better too many bandages than too few.'
    },
    models: 'Israeli Bandage 4"/6" (FirstCare), OLAES, H-Bandage',
    fake: true,
    expires: true,
    hint: 'pack'
  },
  gauze: {
    icon: 'gauze',
    name: { uk: 'Стиснений стерильний бинт (Z-fold)', en: 'Compressed sterile gauze (Z-fold)' },
    why: {
      uk: 'Тампонування рани і перев’язки, коли гемостатик закінчився.',
      en: 'Wound packing and dressings when hemostatic gauze has run out.'
    },
    models: 'Z-fold / Compressed Gauze',
    fake: false,
    expires: true,
    hint: 'pack'
  },
  chestseal: {
    icon: 'seal',
    name: { uk: 'Оклюзійна наліпка з клапаном', en: 'Vented chest seal' },
    why: {
      uk: 'Закриває проникаюче поранення грудної клітки. Беріть пару: вхідний і вихідний отвір.',
      en: 'Seals a penetrating chest wound. Carry a pair: entry and exit wound.'
    },
    models: 'HyFin Vent, SAM Chest Seal, Russell, Bolin',
    fake: true,
    expires: true,
    hint: 'seal'
  },
  npa: {
    icon: 'npa',
    name: { uk: 'Назофарингеальний повітровід 28Fr + лубрикант', en: 'Nasopharyngeal airway 28Fr + lubricant' },
    why: {
      uk: 'Прохідність дихальних шляхів у пораненого без свідомості. Лубрикант має окрему дату придатності.',
      en: 'Keeps the airway open in an unconscious casualty. The lubricant has its own expiry date.'
    },
    models: 'NPA 28Fr (Rusch, NAR)',
    fake: false,
    expires: true,
    hint: 'npa'
  },
  gloves: {
    icon: 'gloves',
    name: { uk: 'Нітрилові рукавички (пара)', en: 'Nitrile gloves (pair)' },
    why: {
      uk: 'Захист від крові та інфекцій. Чорні або темні не демаскують.',
      en: 'Protection from blood and infection. Black or dark ones do not stand out.'
    },
    models: '',
    fake: false,
    expires: true,
    hint: 'gloves'
  },
  shears: {
    icon: 'shears',
    name: { uk: 'Ножиці для одягу (травматичні)', en: 'Trauma shears' },
    why: {
      uk: 'Швидко розрізати одяг і дістатися до рани.',
      en: 'Cut clothing quickly to expose the wound.'
    },
    models: '',
    fake: false,
    expires: false,
    hint: 'none'
  },
  blanket: {
    icon: 'blanket',
    name: { uk: 'Термоковдра / набір від гіпотермії', en: 'Rescue blanket / hypothermia kit' },
    why: {
      uk: 'Поранений із кровотечею швидко замерзає, а холод погіршує зсідання крові. Навіть влітку. Взимку краще мати 2.',
      en: 'A bleeding casualty gets cold fast, and cold worsens clotting. Even in summer. In winter 2 are better.'
    },
    models: 'HPMK, Ready-Heat, Blizzard',
    fake: false,
    expires: false,
    hint: 'none'
  },
  marker: {
    icon: 'marker',
    name: { uk: 'Маркер + картка пораненого ТССС', en: 'Marker + TCCC casualty card' },
    why: {
      uk: 'Записати час накладання турнікета і надану допомогу.',
      en: 'Write down the tourniquet time and the care given.'
    },
    models: '',
    fake: false,
    expires: false,
    hint: 'none'
  },
  pillpack: {
    icon: 'pills',
    name: { uk: 'Пілпак (бойовий набір таблеток)', en: 'Pill pack (combat wound medication pack)' },
    why: {
      uk: 'Не при всіх травмах і пораненнях! Див. розділ «Пілпак». Зберігати в зіп-пакеті або тубусі з датою придатності.',
      en: 'Not for every injury or wound! See the "Pill pack" section. Keep in a zip bag or tube with the expiry date written on it.'
    },
    models: '',
    fake: false,
    expires: true,
    hint: 'pills'
  },
  tape: {
    icon: 'tape',
    name: { uk: 'Пластир-стрічка / тейп', en: 'Medical tape' },
    why: {
      uk: 'Закріпити пов’язку, повітровід, записку.',
      en: 'Secures dressings, the airway, notes.'
    },
    models: '',
    fake: false,
    expires: false,
    hint: 'none'
  },
  ducttape: {
    icon: 'tape',
    name: { uk: 'Армований скотч', en: 'Duct tape' },
    why: {
      uk: 'Закріпити пов’язку, шину, оклюзійну наліпку, записати час. Щоб не займав місце, намотайте кілька обертів на маркер або ножиці.',
      en: 'Secures dressings, splints, chest seals, lets you write the time. To save space, wrap a few turns around the marker or shears.'
    },
    models: '',
    fake: false,
    expires: false,
    hint: 'none'
  },
  cards: {
    icon: 'marker',
    name: { uk: 'Картки пораненого ТССС', en: 'TCCC casualty cards' },
    why: {
      uk: 'Одна картка на кожного пораненого: час турнікета, допомога, препарати. Передається на евакуацію.',
      en: 'One card per casualty: tourniquet time, care given, drugs. Goes with the casualty on evacuation.'
    },
    models: '',
    fake: false,
    expires: false,
    hint: 'none'
  },
  eyeshield: {
    icon: 'eye',
    name: { uk: 'Жорсткий щиток для ока', en: 'Rigid eye shield' },
    why: {
      uk: 'При пораненні ока: накрити, не тиснути.',
      en: 'For an eye injury: cover it, do not press.'
    },
    models: '',
    fake: false,
    expires: false,
    hint: 'none'
  },
  needle: {
    icon: 'needle',
    name: { uk: 'Голка для декомпресії 10G/14G 3.25"', en: 'Decompression needle 10G/14G 3.25"' },
    why: {
      uk: 'Лише якщо ви пройшли навчання! Напружений пневмоторакс.',
      en: 'Only if you are trained! Tension pneumothorax.'
    },
    models: 'ARS, SPEAR',
    fake: true,
    expires: true,
    hint: 'pack'
  },
  splint: {
    icon: 'splint',
    name: { uk: 'Шина SAM', en: 'SAM splint' },
    why: {
      uk: 'Іммобілізація переломів.',
      en: 'Immobilises fractures.'
    },
    models: 'SAM Splint',
    fake: true,
    expires: false,
    hint: 'none'
  },
  pelvic: {
    icon: 'pelvic',
    name: { uk: 'Тазовий пояс', en: 'Pelvic binder' },
    why: {
      uk: 'При підозрі на перелом тазу (вибух, падіння, ДТП), а також при високій ампутації ноги.',
      en: 'For a suspected pelvic fracture (blast, fall, crash), and for a high leg amputation.'
    },
    models: 'SAM Pelvic Sling II, T-POD',
    fake: true,
    expires: false,
    hint: 'none'
  }
};

/* ---------- Профілі аптечок ---------- */
/* [ключ позиції, мінімум, рекомендовано, обов'язкова?, максимум (необов'язково)] */
window.PROFILES = {
  ifak: {
    icon: 'soldier',
    name: { uk: 'Індивідуальна аптечка бійця (IFAK)', en: 'Individual First Aid Kit (IFAK)' },
    desc: { uk: 'Військові, добровольці, всі, хто на позиції.', en: 'Soldiers, volunteers, everyone on the line.' },
    items: [
      ['tourniquet', 2, 4, true],
      ['hemostatic', 1, 2, true],
      ['pressure', 1, 2, true, 2],
      ['gauze', 2, 3, true],
      ['chestseal', 2, 2, true],
      ['npa', 1, 1, true],
      ['gloves', 1, 2, true],
      ['shears', 1, 1, true],
      ['blanket', 1, 2, true],
      ['marker', 1, 1, true],
      ['eyeshield', 1, 1, true],
      ['ducttape', 1, 1, true],
      ['tape', 1, 1, true],
      ['pillpack', 0, 1, false]
    ]
  },
  civil: {
    icon: 'civil',
    name: { uk: 'Цивільна аптечка (з собою / вдома)', en: 'Civilian kit (carry / home)' },
    desc: { uk: 'Для навчання і щоденного життя під обстрілами.', en: 'For learning and daily life under shelling.' },
    items: [
      ['tourniquet', 1, 2, true],
      ['hemostatic', 1, 1, true],
      ['pressure', 1, 2, true],
      ['gauze', 1, 2, true],
      ['chestseal', 1, 2, true],
      ['gloves', 1, 2, true],
      ['shears', 1, 1, true],
      ['blanket', 1, 1, true],
      ['marker', 1, 1, true],
      ['tape', 0, 1, false]
    ]
  },
  car: {
    icon: 'car',
    name: { uk: 'Авто-аптечка', en: 'Vehicle kit' },
    desc: { uk: 'Для екіпажу та пасажирів, кількість на кількох людей.', en: 'For crew and passengers, quantities for several people.' },
    items: [
      ['tourniquet', 2, 4, true],
      ['hemostatic', 2, 3, true],
      ['pressure', 3, 6, true],
      ['gauze', 2, 4, true],
      ['chestseal', 2, 4, true],
      ['npa', 1, 2, false],
      ['gloves', 3, 5, true],
      ['shears', 1, 2, true],
      ['blanket', 2, 3, true],
      ['marker', 1, 2, true],
      ['splint', 1, 2, false],
      ['pelvic', 0, 1, false],
      ['tape', 1, 1, false]
    ]
  },
  medic: {
    icon: 'medic',
    name: { uk: 'Рюкзак/сумка медика підрозділу', en: 'Unit medic bag' },
    desc: { uk: 'Бойові медики, CLS. Мінімум на 6 бійців. Окремо від власного IFAK.', en: 'Combat medics, CLS. Minimum for 6 soldiers. Separate from your own IFAK.' },
    items: [
      ['tourniquet', 6, 12, true],
      ['hemostatic', 6, 8, true],
      ['pressure', 6, 12, true],
      ['gauze', 12, 18, true],
      ['chestseal', 6, 12, true],
      ['npa', 3, 6, true],
      ['needle', 2, 4, false],
      ['gloves', 12, 20, true],
      ['shears', 1, 2, true],
      ['blanket', 6, 12, true],
      ['marker', 2, 3, true],
      ['cards', 6, 12, true],
      ['splint', 3, 6, true],
      ['pelvic', 1, 2, true],
      ['eyeshield', 3, 6, true],
      ['ducttape', 1, 2, true],
      ['tape', 2, 3, true],
      ['pillpack', 0, 6, false]
    ]
  }
};

/* ---------- Зайве в аптечці ---------- */
window.EXTRAS = [
  { key: 'esmarch', name: { uk: 'Гумовий джгут Есмарха', en: 'Rubber Esmarch tourniquet' },
    why: { uk: 'Застарілий, важко накласти однією рукою, часто не перетискає артерію. Замініть на сертифікований турнікет.', en: 'Outdated, hard to apply one-handed, often fails to occlude the artery. Replace with a certified tourniquet.' } },
  { key: 'trainer', name: { uk: 'Тренувальний турнікет', en: 'Training tourniquet' },
    why: { uk: 'Тренувальні (часто сині або з позначкою TRAINER) зношені та не для бою. У бойовій аптечці лише новий справжній.', en: 'Trainers (often blue or marked TRAINER) are worn out and not for combat. Only a new genuine one in your kit.' } },
  { key: 'antiseptic', name: { uk: 'Зеленка, йод, перекис водню', en: 'Brilliant green, iodine, hydrogen peroxide' },
    why: { uk: 'Не зупиняють кровотечу і лише займають місце. Можуть розлитися.', en: 'They do not stop bleeding and only take up space. They can leak.' } },
  { key: 'cotton', name: { uk: 'Вата, звичайні нестерильні бинти', en: 'Cotton wool, ordinary non-sterile bandages' },
    why: { uk: 'Вата прилипає до рани. Замініть на стерильний стиснений бинт.', en: 'Cotton sticks to the wound. Replace with sterile compressed gauze.' } },
  { key: 'powder', name: { uk: 'Гемостатичний порошок / гранули', en: 'Hemostatic powder / granules' },
    why: { uk: 'Розлітається на вітрі та в очі, складно ввести в глибоку рану. ТССС рекомендує гемостатичний бинт.', en: 'Blows away in wind and into eyes, hard to get into a deep wound. TCCC recommends hemostatic gauze.' } },
  { key: 'nsaid', name: { uk: 'Аспірин, ібупрофен, диклофенак', en: 'Aspirin, ibuprofen, diclofenac' },
    why: { uk: 'Погіршують зсідання крові при пораненні. У пілпаку їх бути не повинно.', en: 'They impair blood clotting in a wounded person. They must not be in a pill pack.' } },
  { key: 'personal', name: { uk: 'Особисті речі: їжа, цигарки, гроші, зарядки', en: 'Personal items: food, cigarettes, money, chargers' },
    why: { uk: 'Індивідуальна аптечка лише для медицини. Побратим має знайти турнікет за секунди, а не шукати серед речей.', en: 'An individual kit is for medical items only. A buddy must find the tourniquet in seconds, not dig through your stuff.' } },
  { key: 'expired', name: { uk: 'Прострочені або відкриті упаковки', en: 'Expired or opened packages' },
    why: { uk: 'Стерильність порушена, властивості змінені. Замініть.', en: 'Sterility is lost, properties have changed. Replace them.' } },
  { key: 'unknown', name: { uk: 'Ліки чи засоби, якими ви не вмієте користуватися', en: 'Drugs or tools you are not trained to use' },
    why: { uk: 'У стресі вони шкодять більше, ніж допомагають. Спочатку навчання.', en: 'Under stress they do more harm than good. Training first.' } }
];

/* ---------- Де знайти дату придатності ---------- */
window.HINTS = {
  general: {
    uk: 'Шукайте на упаковці символ пісочного годинника ⌛ або напис EXP / Use by / Придатний до. Формат часто РРРР-ММ (наприклад 2028-05). Не плутайте з датою виготовлення: значок заводу 🏭 або MFG / Дата виготовлення.',
    en: 'Look for the hourglass symbol ⌛ or EXP / Use by on the package. The format is often YYYY-MM (e.g. 2028-05). Do not confuse it with the manufacture date: the factory symbol 🏭 or MFG.'
  },
  pack: {
    uk: 'На зворотному боці вакуумної упаковки, біля номера партії (LOT). Часто дрібним шрифтом біля краю шва.',
    en: 'On the back of the vacuum pack, next to the lot number (LOT). Often in small print near the sealed edge.'
  },
  seal: {
    uk: 'На зовнішньому фольгованому пакеті, біля краю або під штрихкодом. Пакет не відкривайте до використання.',
    en: 'On the outer foil pouch, near the edge or under the barcode. Do not open the pouch until use.'
  },
  npa: {
    uk: 'На стерильній упаковці повітроводу. Окремо перевірте дату на пакетику лубриканту: вона часто коротша.',
    en: 'On the airway\'s sterile pouch. Check the date on the lubricant sachet separately: it is often shorter.'
  },
  gloves: {
    uk: 'Дата на коробці. Перекладаючи рукавички в аптечку, запишіть дату маркером на зіп-пакеті.',
    en: 'The date is on the box. When moving gloves into your kit, write the date on the zip bag with a marker.'
  },
  pills: {
    uk: 'На краю блістера (часто витиснена). Вирізаючи таблетки з блістера, ви втрачаєте дату, тож обов’язково запишіть її на зіп-пакеті або тубусі.',
    en: 'On the blister edge (often embossed). Cutting tablets out of the blister loses the date, so always write it on the zip bag or tube.'
  },
  tourniquet: {
    uk: 'Турнікет зазвичай не має дати придатності, але має номер партії. Перевіряйте стан: липучка, тріщини на воротку, вигорання стрічки на сонці. Після реального накладання або частих тренувань замініть.',
    en: 'A tourniquet usually has no expiry date, but has a lot number. Check its condition: Velcro, cracks in the windlass, sun-faded strap. Replace after real use or heavy training.'
  },
  none: {
    uk: 'Для цієї позиції дата не критична. Перевіряйте цілісність і чистоту.',
    en: 'The date is not critical for this item. Check that it is intact and clean.'
  }
};
