/* Конструктор спорядження: моделі захисту, підсумки, правила. */

/* reach: both = дістати обома руками, L / R = переважно лівою / правою, buddy = лише побратим */
window.SLOTS = {
  // фронт: 3 колонки × 2 ряди + нижній (кенгуру/напашник)
  F1: { face: 'front', x: 8,   y: 30,  w: 62, h: 70, reach: 'both' },
  F2: { face: 'front', x: 79,  y: 30,  w: 62, h: 70, reach: 'both' },
  F3: { face: 'front', x: 150, y: 30,  w: 62, h: 70, reach: 'both' },
  F4: { face: 'front', x: 8,   y: 110, w: 62, h: 70, reach: 'both' },
  F5: { face: 'front', x: 79,  y: 110, w: 62, h: 70, reach: 'both' },
  F6: { face: 'front', x: 150, y: 110, w: 62, h: 70, reach: 'both' },
  F7: { face: 'front', x: 30,  y: 190, w: 160, h: 56, reach: 'both' },
  // боки (камербанд)
  L1: { face: 'left',  x: 10, y: 120, w: 50, h: 60, reach: 'L' },
  L2: { face: 'left',  x: 70, y: 120, w: 50, h: 60, reach: 'L' },
  R1: { face: 'right', x: 10, y: 120, w: 50, h: 60, reach: 'R' },
  R2: { face: 'right', x: 70, y: 120, w: 50, h: 60, reach: 'R' },
  // спина
  B1: { face: 'back', x: 20,  y: 30,  w: 85, h: 100, reach: 'buddy' },
  B2: { face: 'back', x: 115, y: 30,  w: 85, h: 100, reach: 'buddy' },
  B3: { face: 'back', x: 20,  y: 145, w: 85, h: 90,  reach: 'buddy' },
  B4: { face: 'back', x: 115, y: 145, w: 85, h: 90,  reach: 'buddy' },
  // пояс РПС
  P1: { face: 'beltFront', x: 14,  y: 6, w: 50, h: 48, reach: 'both', belt: true },
  P2: { face: 'beltFront', x: 176, y: 6, w: 50, h: 48, reach: 'both', belt: true },
  P3: { face: 'beltLeft',  x: 40,  y: 6, w: 50, h: 48, reach: 'L', belt: true },
  P4: { face: 'beltRight', x: 40,  y: 6, w: 50, h: 48, reach: 'R', belt: true },
  P5: { face: 'beltBack',  x: 14,  y: 6, w: 60, h: 48, reach: 'rear', belt: true },
  P6: { face: 'beltBack',  x: 90,  y: 6, w: 60, h: 48, reach: 'rear', belt: true },
  P7: { face: 'beltBack',  x: 166, y: 6, w: 60, h: 48, reach: 'rear', belt: true }
};

window.CARRIERS = {
  pc_min: {
    name: { uk: 'Мінімалістична плитоноска', en: 'Minimal plate carrier' },
    desc: { uk: 'Лише плити, бічні еластичні стропи без MOLLE.', en: 'Plates only, elastic side straps without MOLLE.' },
    slots: ['F1','F2','F3','F4','F5','F6','B1','B2','B3','B4'],
    sides: 'strap', collar: false, groin: false, h: 240
  },
  pc_cumm: {
    name: { uk: 'Плитоноска з камербандом', en: 'Plate carrier with cummerbund' },
    desc: { uk: 'MOLLE на камербанді, можна вішати підсумки з боків.', en: 'MOLLE cummerbund, pouches can go on the sides.' },
    slots: ['F1','F2','F3','F4','F5','F6','L1','L2','R1','R2','B1','B2','B3','B4'],
    sides: 'molle', collar: false, groin: false, h: 250
  },
  pc_full: {
    name: { uk: 'Плитоноска з бічним захистом і напашником', en: 'Plate carrier with side plates and groin protector' },
    desc: { uk: 'Балістичний камербанд, напашник, нижній фронтальний слот.', en: 'Ballistic cummerbund, groin protector, lower front slot.' },
    slots: ['F1','F2','F3','F4','F5','F6','F7','L1','L2','R1','R2','B1','B2','B3','B4'],
    sides: 'armor', collar: false, groin: true, h: 260
  },
  vest: {
    name: { uk: 'Бронежилет повного захисту', en: 'Full-coverage body armour vest' },
    desc: { uk: 'М’який захист + плити, комір, захист плечей і паху.', en: 'Soft armour + plates, collar, shoulder and groin protection.' },
    slots: ['F1','F2','F3','F4','F5','F6','F7','L1','L2','R1','R2','B1','B2','B3','B4'],
    sides: 'armor', collar: true, groin: true, h: 270
  },
  rig: {
    name: { uk: 'Розвантажувальний жилет (чест-риг)', en: 'Chest rig (no armour)' },
    desc: { uk: 'Без балістичного захисту. Для цивільних, водіїв, тилу.', en: 'No ballistic protection. For civilians, drivers, rear echelon.' },
    slots: ['F1','F2','F3','F4','F5','F6','B1','B2'],
    sides: 'strap', collar: false, groin: false, h: 200, light: true
  },
  none: {
    name: { uk: 'Без жилета (лише пояс / одяг)', en: 'No vest (belt / clothing only)' },
    desc: { uk: 'Наприклад, цивільний з турнікетом на поясі.', en: 'For example, a civilian with a tourniquet on the belt.' },
    slots: [], sides: 'none', h: 0, hidden: true
  }
};

window.CAMO = {
  mm14:   { name: { uk: 'ММ-14 (піксель)', en: 'MM-14 (pixel)' }, colors: ['#6b6a45','#4b4a30','#8a7f58','#2f3322'] },
  multi:  { name: { uk: 'Мультикам', en: 'Multicam' },        colors: ['#8e7d5c','#6f6346','#a8987a','#4e5338'] },
  coyote: { name: { uk: 'Койот', en: 'Coyote' },              colors: ['#8c7553','#7d6849','#957e5c','#806b4c'] },
  olive:  { name: { uk: 'Олива', en: 'Olive' },               colors: ['#55573a','#4b4d33','#5d5f40','#505235'] },
  black:  { name: { uk: 'Чорний', en: 'Black' },              colors: ['#26272a','#1d1e20','#2d2e31','#222326'] }
};

/* tq = скільки турнікетів, ifak = чи це аптечка, open = відкритий холдер */
window.POUCHES = {
  tq_open:   { color: '#2b2b2b', tq: 1, open: true,  label: 'TQ',  name: { uk: 'Турнікет у відкритому холдері', en: 'Tourniquet in open holder' } },
  tq_double: { color: '#2b2b2b', tq: 2, open: true,  label: 'TQ×2', name: { uk: 'Подвійний холдер (2 турнікети)', en: 'Double holder (2 tourniquets)' } },
  tq_closed: { color: null,      tq: 1, open: false, label: 'TQ', name: { uk: 'Турнікет у закритому підсумку', en: 'Tourniquet in closed pouch' } },
  ifak_rip:  { color: '#a3261f', ifak: true, label: '✚', name: { uk: 'Аптечка відривна (rip-away)', en: 'Rip-away IFAK' } },
  ifak_vert: { color: '#a3261f', ifak: true, label: '✚', name: { uk: 'Аптечка вертикальна', en: 'Vertical IFAK pouch' } },
  ifak_mini: { color: '#a3261f', ifak: true, label: '✚', mini: true, name: { uk: 'Міні-аптечка (частина набору)', en: 'Mini kit (split kit part)' } },
  mag3:      { color: null, label: '▮▮▮', name: { uk: 'Магазинний потрійний', en: 'Triple magazine pouch' } },
  mag1:      { color: null, label: '▮', name: { uk: 'Магазинний одинарний', en: 'Single magazine pouch' } },
  radio:     { color: null, label: '📻', name: { uk: 'Рація', en: 'Radio' } },
  admin:     { color: null, label: '✎', name: { uk: 'Адмін-панель', en: 'Admin panel' } },
  grenade:   { color: null, label: '●', name: { uk: 'Гранатний', en: 'Grenade pouch' } },
  dump:      { color: null, label: '◡', name: { uk: 'Скидний мішок', en: 'Dump pouch' } },
  shears:    { color: '#3a3a3a', label: '✂', name: { uk: 'Ножиці + маркер', en: 'Shears + marker' } },
  hydra:     { color: null, label: '💧', backOnly: true, name: { uk: 'Гідратор', en: 'Hydration pack' } }
};

window.ROLES = {
  assault: {
    name: { uk: 'Штурмовик / піхота', en: 'Assault / infantry' },
    tips: {
      uk: ['Турнікети на грудях і з обох боків: поранена може бути будь-яка рука.', 'Аптечку краще відривну на поясі ззаду або збоку, щоб не заважала лежачи.', 'Мінімум речей на спині: ви часто лежите і повзете.'],
      en: ['Tourniquets on the chest and on both sides: either arm can be the wounded one.', 'A rip-away IFAK on the back or side of the belt does not get in the way when prone.', 'Keep the back light: you often lie down and crawl.']
    }
  },
  vehicle: {
    name: { uk: 'Водій / екіпаж техніки', en: 'Driver / vehicle crew' },
    tips: {
      uk: ['Нічого об’ємного на попереку і спині: заважає сидінню та евакуації з машини.', 'Турнікет на грудях, щоб дістати сидячи і з пристебнутим ременем.', 'У машині має бути окрема авто-аптечка.'],
      en: ['Nothing bulky on the lower back: it gets in the way of the seat and of getting out.', 'Tourniquet on the chest so you can reach it seated with the belt on.', 'Keep a separate vehicle kit in the vehicle.']
    }
  },
  support: {
    name: { uk: 'Артилерист / оператор БпЛА / зв’язок', en: 'Artillery / drone operator / signals' },
    tips: {
      uk: ['Перевірте, чи дістаєте аптечку в бліндажі, в окопі, сидячи.', 'Аптечка може бути розділена: частина на тілі, частина на позиції. На тілі завжди турнікет.'],
      en: ['Check you can reach the kit in a dugout, in a trench, seated.', 'The kit can be split: part on your body, part at the position. Always a tourniquet on your body.']
    }
  },
  medic: {
    name: { uk: 'Бойовий медик', en: 'Combat medic' },
    tips: {
      uk: ['Ваша власна аптечка — окремо від рюкзака медика! Вона для вас, не для інших.', 'Додаткові турнікети на видному місці, щоб швидко роздавати.'],
      en: ['Your own IFAK is separate from the medic bag! It is for you, not for others.', 'Extra tourniquets in a visible spot for quick hand-out.']
    }
  },
  civil: {
    name: { uk: 'Цивільний / волонтер', en: 'Civilian / volunteer' },
    tips: {
      uk: ['Турнікет на тілі (пояс, сумка через плече), а не на дні рюкзака.', 'Аптечка в машині і вдома на видному місці, про яке знають усі.'],
      en: ['Tourniquet on your body (belt, sling bag), not at the bottom of a backpack.', 'A kit in the car and at home in a visible place everyone knows.']
    }
  }
};
