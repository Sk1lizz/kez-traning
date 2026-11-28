'use strict';
/* ═══════════════════════════════════════════════════════════
   KEZ — Тренажёр прокастов · Dota 2 · патч 7.42a
   ═══════════════════════════════════════════════════════════ */

/* ─────────────── ДАННЫЕ ─────────────── */

const ABIL = {
  katana: {
    Q: {
      key: 'Q', icon: 'ic-echo', name: 'Echo Slash', ru: 'Эхо-удар',
      type: 'No Target · линия 800', dmg: 'Физический',
      tags: ['Урон', 'Замедление'],
      desc: 'Кез делает выпад вперёд на 800 единиц и рубит катаной всех врагов в области, накладывая кратковременное 100% замедление. Через 1.2 секунды область атакуется повторно — эхо. Герои получают дополнительный урон.',
      stats: [['Урон атакой', '30% / 45% / 60% / 75%'], ['Базовый урон', '40 / 70 / 100 / 130'], ['Атак', '2 (эхо через 1.2с)'], ['Радиус', '200']],
      cd: '21 / 18 / 15 / 12', mana: '75 / 90 / 105 / 120',
      mn: 120, cdN: 12,
      lore: 'Кез и его наставник Кроу неустанно тренировали Казураи, чтобы сбивать с толку крылатых противников.',
      talent: '25: +1 атака'
    },
    W: {
      key: 'W', icon: 'ic-claw', name: 'Grappling Claw', ru: 'Крюк-кошка',
      type: 'Unit Target · юнит или дерево', dmg: 'Физический',
      tags: ['Мобильность', 'Замедление', 'Вампиризм'],
      desc: 'Кез бросает крюк в цель (юнита или дерево) и летит к ней. При столкновении крюка с целью та замедляется. По прибытии Кез наносит удар, восстанавливая 100% урона атакой (если цель — герой, лечит дополнительно).',
      stats: [['Замедление', '70% / 80% / 90% / 100%'], ['Длительность', '0.7 / 0.8 / 0.9 / 1с'], ['Вампиризм удара', '100%'], ['Дальность', '650 / 750 / 850 / 950']],
      cd: '13 / 11 / 9 / 7', mana: '40',
      mn: 40, cdN: 7,
      lore: 'Скорость и хватка Казураи позволяют стащить с неба даже самых высоких летунов.'
    },
    E: {
      key: 'E', icon: 'ic-kazurai', name: 'Kazurai Katana', ru: 'Катана Казураи',
      type: 'Пассивная · с Шардом активная', dmg: 'Физический',
      tags: ['Кровотечение', 'Контроль (с Шардом)'],
      desc: 'Пассивно: атаки и способности катаны вешают на врагов стакающееся кровотечение — 3/6/9/12% урона удара в секунду в течение 7 секунд, а также снижают регенерацию здоровья. С Шардом появляется активная часть «Пронзить»: Кез пронзает цель, она не может двигаться и поворачиваться 0.5с, а её стаки кровотечения взрываются мгновенным уроном.',
      stats: [['Кровотечение', '3% / 6% / 9% / 12% в сек'], ['Длительность стака', '7с'], ['Дальность пронзания', '200'], ['Кулдаун E', '24 / 18 / 12 / 6']],
      cd: '24 / 18 / 12 / 6', mana: '40',
      mn: 40, cdN: 6,
      lore: 'Чтобы противостоять Империи и её Королевской гвардии, Казураи освоили искусство изматывания.',
      talent: '20: +3.5% кровотечения',
      shard: {
        title: 'Aghanim\'s Shard — «Пронзить»',
        text: 'Активная часть: взрыв стаков (100% мгновенного урона, максимум 1000 стаков), 100% вампиризма с пронзания. Удар в спину дополнительно оглушает цель.'
      }
    },
    R: {
      key: 'R', icon: 'ic-raptor', name: 'Raptor Dance', ru: 'Танец раптора',
      type: 'No Target · AoE 425', dmg: 'Физический',
      tags: ['Ульт', 'Урон', 'Лечение', 'Диспел'],
      desc: 'Кез входит в неуправляемый транс на 1 секунду: первые 0.2с он неуязвим и получает базовое рассеивание. Затем наносит 4 круговых удара в радиусе 425: урон атакой плюс процент от максимального здоровья цели, восстанавливая 100% нанесённого героям урона.',
      stats: [['Ударов', '4'], ['Базовый урон', '50 / 100 / 150'], ['От макс. здоровья', '2.75% / 3.25% / 3.75%'], ['Вампиризм', '100%']],
      cd: '40 / 35 / 30', mana: '100 / 125 / 150',
      mn: 150, cdN: 30,
      lore: 'Выпусти внутреннюю ярость Бескрылого — и утоли голод сущностью врагов.',
      talent: '15: +1 удар · 10: +50 радиус'
    }
  },
  sai: {
    Q: {
      key: 'Q', icon: 'ic-falcon', name: 'Falcon Rush', ru: 'Рывок сокола',
      type: 'No Target · бафф', dmg: 'Физический',
      tags: ['Мобильность', 'Эхо-атаки'],
      desc: 'Кез получает способность бросаться к врагам (дальность рывка 525) и наносить эхо-удары с 30/35/40/45% урона. На время действия: фазовое движение и сопротивление замедлению 15/30/45/60%.',
      stats: [['Длительность', '3.75 / 4.5 / 5.25 / 6с'], ['Эхо-удар', '30% / 35% / 40% / 45%'], ['Сопр. замедлению', '15% / 30% / 45% / 60%'], ['Дальность рывка', '525']],
      cd: '21 / 18 / 15 / 12', mana: '85 / 90 / 95 / 100',
      mn: 100, cdN: 12,
      lore: 'Древний приём Шодо для охоты на быстрых крылатых врагов — украсть преимущество и нанести несколько ударов в один взмах.',
      talent: '20: +40 скорости атаки · 15: +2с длительности'
    },
    W: {
      key: 'W', icon: 'ic-talon', name: 'Talon Toss', ru: 'Бросок талона',
      type: 'Unit Target · AoE', dmg: 'Физический',
      tags: ['Урон', 'Сайленс'],
      desc: 'Кез метает сай в цель. Сай взрывается при попадании, нанося урон по области и накладывая тишину. Удар имеет True Strike.',
      stats: [['Урон', '80 / 140 / 200 / 260'], ['Тишина', '2 / 2.25 / 2.5 / 2.75с'], ['Дальность', '650 / 750 / 850 / 950'], ['True Strike', 'да']],
      cd: '13 / 11 / 9 / 7', mana: '60 / 65 / 70 / 75',
      mn: 75, cdN: 7,
      lore: 'Шодо выживали против превосходящих противников за счёт дистанции и дезориентации.'
    },
    E: {
      key: 'E', icon: 'ic-shodo', name: 'Shodo Sai', ru: 'Сай Шодо',
      type: 'Пассивная + активная', dmg: 'Физический',
      tags: ['Крит', 'Метка', 'Парирование'],
      desc: 'Пассивно: 24% шанс критического удара саями (крит. урон 125/150/175/200%). Атаки и способности могут вешать Метку (8с): цель замедлена, а следующая атака или способность Кеза получит True Strike, оглушит на 0.5/0.6/0.7/0.8с и нанесёт критический урон. Активно: «Парирование» — Кез обезоруживает себя и блокирует атаки в выбранном направлении 1.5с; отбитая атака героя оглушает его на 0.4с и вешает Метку.',
      stats: [['Шанс крита', '24%'], ['Крит. урон', '125% / 150% / 175% / 200%'], ['Стан метки', '0.5 / 0.6 / 0.7 / 0.8с'], ['Парирование', '1.5с']],
      cd: '24 / 18 / 12 / 6', mana: '30 / 20 / 10 / 0',
      mn: 0, cdN: 6,
      lore: 'Шодо сбились с пути, но Кез и Казураи используют их знания во благо людей.',
      talent: '25: +80% крит. урона',
      shard: {
        title: 'Aghanim\'s Shard — усиленная Метка',
        text: 'Парирование создаёт усиленную Метку: дополнительное оглушение и повышенный критический урон при срабатывании.'
      }
    },
    R: {
      key: 'R', icon: 'ic-veil', name: 'Raven\'s Veil', ru: 'Покров ворона',
      type: 'No Target · волна 1500', dmg: '—',
      tags: ['Ульт', 'Невидимость', 'Метка'],
      desc: 'Кез выпускает волну дыма (радиус 1500), которая вешает Метку на ближайших вражеских героев и на 4 секунды снижает их обзор. Сам Кез получает базовое рассеивание, бонус к скорости 15/25/35% и невидимость на 8/10/12с — до атаки или применения способности.',
      stats: [['Невидимость', '8 / 10 / 12с'], ['Скорость', '+15% / 25% / 35%'], ['Снижение обзора', '4с'], ['Радиус волны', '1500']],
      cd: '40 / 35 / 30', mana: '100 / 125 / 150',
      mn: 150, cdN: 30,
      lore: 'Мастера Шодо растворяются в тени, чтобы перевернуть условия любой схватки.'
    }
  }
};

const INNATE = {
  key: 'D', icon: 'ic-switch', name: 'Switch Discipline', ru: 'Смена стойки',
  type: 'Innate · No Target', dmg: '—',
  tags: ['Стойки', 'Бонусы смены'],
  desc: 'Кез переключается между катаной Казураи и саями Шодо. Каждое оружие даёт свои атаки и способности. Способности прокачиваются вместе: применив способность одной стойки, вы отправляете в кулдаун парную способность другой стойки. После смены на катану первый удар или способность наносят +12% урона; после смены на саи Кез получает +12% к скорости на 2 секунды.',
  stats: [
    ['Катана · дальность атаки', '225'], ['Катана · базовая скорость атаки', '1.9'],
    ['Саи · дальность атаки', '150'], ['Саи · базовая скорость атаки', '1.5'],
    ['Кулдаун смены', '8с (−0.25 за уровень, до 0.5с на 30)']
  ],
  cd: '8', mana: '0',
  mn: 0, cdN: 8,
  lore: 'Бывшие последователи Шодо, лидеры ордена Казураи мгновенно меняют дисциплины владения саем и клинком.',
  scepter: {
    title: 'Aghanim\'s Scepter',
    text: 'Первая способность в течение 3 секунд после смены стойки не отправляет парную способность в кулдаун. Применение способности не перезапускает уже идущий кулдаун парной. Любое применение способности перезаряжает Смену стойки.'
  }
};

const TALENTS = [
  { lvl: '10', side: 'Катана / Саи', text: '+6% к бонусам Смены стойки' },
  { lvl: '10', side: 'Катана', text: '+50 радиус Танца раптора' },
  { lvl: '15', side: 'Катана', text: '+1 удар Танца раптора' },
  { lvl: '15', side: 'Саи', text: '+2с длительности Рывка сокола' },
  { lvl: '20', side: 'Катана', text: '+3.5% кровотечения Катаны Казураи' },
  { lvl: '20', side: 'Саи', text: '+40 скорости атаки в Рывке сокола' },
  { lvl: '25', side: 'Катана', text: '+1 атака Эхо-удара' },
  { lvl: '25', side: 'Саи', text: '+80% к критическому урону Сая Шодо' }
];

/* прокасты: steps — {key, stance} (stance: katana|sai|switch) */
const COMBOS = [
  {
    id: 'c1', name: 'Крюк и танец', req: {}, stance:'katana',
    steps: [{ key: 'W', stance: 'katana' }, { key: 'Q', stance: 'katana' }, { key: 'R', stance: 'katana' }],
    desc: 'Крюк сокращает дистанцию и замедляет цель, Эхо-удар рубит и вешает кровотечение, Танец раптора добивает и лечит вас за весь нанесённый урон.'
  },
  {
    id: 'c2', name: 'Дуэль саями', req: {}, stance:'sai',
    steps: [{ key: 'W', stance: 'sai' }, { key: 'Q', stance: 'sai' }, { key: 'E', stance: 'sai' }],
    desc: 'Талон сайленсит цель и срывает её каст, Рывок сокола даёт догонку с эхо-ударами, Парирование защищает от ответной атаки.'
  },
  {
    id: 'c3', name: 'Ночная охота', req: {}, stance:'sai',
    steps: [{ key: 'R', stance: 'sai' }, { key: 'W', stance: 'sai' }, { key: 'Q', stance: 'sai' }],
    desc: 'Покров ворона даёт невидимость и метку, Талон из невидимости сайленсит, Рывок завершает серию.'
  },
  {
    id: 'c4', name: 'Смена темпа', req: {}, stance:'mix',
    steps: [{ key: 'Q', stance: 'katana' }, { key: 'D', stance: 'switch' }, { key: 'W', stance: 'sai' }, { key: 'Q', stance: 'sai' }],
    desc: 'Эхо-удар, мгновенная смена стойки, талон и рывок — две стойки в одной дуэли. Помни про общие кулдауны!'
  },
  {
    id: 'c5', name: 'Взрыв кровотечения', req: { shard: true }, stance:'katana',
    steps: [{ key: 'Q', stance: 'katana' }, { key: 'W', stance: 'katana' }, { key: 'E', stance: 'katana' }],
    desc: 'Эхо и крюк накапливают стаки кровотечения, а Пронзить (Шард) взрывает их мгновенным уроном и вампирит 100% урона.'
  },
  {
    id: 'c6', name: 'Удар в спину', req: { shard: true }, stance:'mix',
    steps: [{ key: 'D', stance: 'switch' }, { key: 'Q', stance: 'sai' }, { key: 'D', stance: 'switch' }, { key: 'E', stance: 'katana' }],
    desc: 'Рывок сокола заводит вас за спину цели, смена на катану — и Пронзить оглушает (Шард: удар со спины — стан).'
  },
  {
    id: 'c7', name: 'Каскад ультов', req: { aghs: true }, stance:'mix',
    steps: [{ key: 'D', stance: 'switch' }, { key: 'R', stance: 'sai' }, { key: 'D', stance: 'switch' }, { key: 'R', stance: 'katana' }],
    desc: 'С Аганимом первая способность после смены не трогает парную: Покров ворона и Танец раптора подряд!'
  },
  {
    id: 'c8', name: 'Бесконечный цикл', req: { aghs: true }, stance:'mix',
    steps: [{ key: 'D', stance: 'switch' }, { key: 'Q', stance: 'katana' }, { key: 'D', stance: 'switch' }, { key: 'W', stance: 'sai' }, { key: 'D', stance: 'switch' }, { key: 'R', stance: 'katana' }],
    desc: 'Каждый каст сбрасывает кулдаун Смены стойки — крути стойки и способности, пока есть мана.'
  },
  {
    id: 'c9', name: 'Вуаль и пронзание', req: { aghs: true, shard: true }, stance:'mix',
    steps: [{ key: 'D', stance: 'switch' }, { key: 'R', stance: 'sai' }, { key: 'D', stance: 'switch' }, { key: 'E', stance: 'katana' }],
    desc: 'Невидимость с Покрова, смена стойки в окно Аганима и Пронзить со спины — оглушение из ниоткуда.'
  },
  {
    id: 'c10', name: 'Полный каскад', req: { aghs: true, shard: true }, stance:'mix',
    steps: [{ key: 'Q', stance: 'katana' }, { key: 'D', stance: 'switch' }, { key: 'W', stance: 'sai' }, { key: 'D', stance: 'switch' }, { key: 'E', stance: 'katana' }],
    desc: 'Кровотечение эхо-ударом, талон для сайленса и контрольной точки, возврат на катану — и Пронзить детонирует стаки.'
  }
];

const QUIZ = [
  { q: 'В какую стойку переключает Switch Discipline с катаны?', o: ['В Shodo Sai (саи)', 'В Raptor Dance', 'В Kazurai Katana', 'Стойка не меняется'], c: 0, ex: 'Switch Discipline переключает между катаной Казураи и саями Шодо.' },
  { q: 'Что делает Aghanim\'s Scepter для Kez?', o: ['Добавляет новую способность', 'Первая способность после смены стойки не отправляет парную в кулдаун + каст сбрасывает кулдаун смены', 'Увеличивает урон всех способностей', 'Даёт неуязвимость'], c: 1, ex: 'Скипетр превращает 8 способностей в одну бесконечную цепь.' },
  { q: 'Какая способность находится на R в стойке Катаны?', o: ['Falcon Rush', 'Raven\'s Veil', 'Raptor Dance', 'Echo Slash'], c: 2, ex: 'Raptor Dance — ультимейт катаны; у саев на R — Raven\'s Veil.' },
  { q: 'Сколько ударов наносит Raptor Dance на 4 уровне (без талантов)?', o: ['3', '4', '5', '6'], c: 1, ex: '4 удара. Талант 15 уровня добавляет +1.' },
  { q: 'Какой тип урона у Raptor Dance в патче 7.42?', o: ['Чистый', 'Магический', 'Физический (атаки)', 'Игнорирует броню'], c: 2, ex: 'С 7.42 танец наносит физические атаки, которые срабатывают on-hit эффекты.' },
  { q: 'Что делает Talon Toss?', o: ['Только урон', 'Урон + тишина по области (True Strike)', 'Оглушение', 'Лечит Кеза'], c: 1, ex: 'Сай взрывается: урон и тишина 2–2.75с. True Strike — не промахнётся.' },
  { q: 'Дальность Grappling Claw на 4 уровне?', o: ['650', '750', '850', '950'], c: 3, ex: '650/750/850/950 по уровням.' },
  { q: 'Кулдаун Echo Slash на 4 уровне?', o: ['21с', '15с', '12с', '9с'], c: 2, ex: '21/18/15/12 по уровням.' },
  { q: 'Что даёт активная часть Kazurai Katana (с Шардом)?', o: ['Телепорт', 'Пронзить: взрыв стаков кровотечения + фиксация цели', 'Щит', 'Увеличение скорости'], c: 1, ex: 'Пронзить фиксирует цель на 0.5с и детонирует стаки кровотечения.' },
  { q: 'Шанс крита Shodo Sai в патче 7.42?', o: ['17%', '20%', '24%', '30%'], c: 2, ex: 'В 7.42 шанс крита подняли с 20% до 24%.' },
  { q: 'Что происходит при успешном парировании атаки героя?', o: ['Ничего', 'Он оглушается на 0.4с и получает Метку', 'Кез получает золото', 'Цель умирает'], c: 1, ex: 'Отбитая атака оглушает атакующего на 0.4с и вешает Метку (с Шардом — усиленную).' },
  { q: 'Сколько длится невидимость Raven\'s Veil на 4 уровне?', o: ['8с', '10с', '12с', '14с'], c: 2, ex: '8/10/12 секунд, пока Кез не атакует или не применит способность.' },
  { q: 'Какие способности вешают Метку?', o: ['Только Shodo Sai', 'Только Raven\'s Veil', 'Shodo Sai и Raven\'s Veil', 'Echo Slash'], c: 2, ex: 'Метку вешают сай-способности: Shodo Sai и Raven\'s Veil.' },
  { q: 'Что делает Falcon Rush?', o: ['Рывки к врагам + эхо-удары + сопротивление замедлению', 'Только ускоряет бег', 'Оглушает всех вокруг', 'Даёт невидимость'], c: 0, ex: 'Рывок 525 к цели, эхо-удары 30–45% урона, фазовое движение.' },
  { q: 'Бонус после смены стойки на катану?', o: ['+12% скорости', 'Первый удар/способность: +12% урона', '+100 урона', 'Невидимость'], c: 1, ex: 'На катану — +12% урона первым ударом, на саи — +12% скорости на 2с.' },
  { q: 'Дальность атаки катаны и саев?', o: ['225 и 150', '150 и 225', '300 и 300', '200 и 200'], c: 0, ex: 'Катана 225 (BAT 1.9), саи 150 (BAT 1.5).' },
  { q: 'Без Аганима: что произойдёт с Q саев, если применить Q катаны?', o: ['Ничего', 'Q саев уйдёт в кулдаун', 'Q катаны нельзя будет применить', 'Кулдауны сбросятся'], c: 1, ex: 'Парные способности делят кулдаун — это ключевая механика Kez.' },
  { q: 'Что даёт Shard для Shodo Sai?', o: ['+50% шанса крита', 'Усиленная Метка при парировании', 'Вечную невидимость', 'Новый ульт'], c: 1, ex: 'Шард усиливает Метку от парирования: доп. стан и крит.' },
  { q: 'Кулдаун Switch Discipline на 1 уровне?', o: ['4с', '6с', '8с', '12с'], c: 2, ex: '8с, снижается на 0.25 за уровень — до 0.5с на 30 уровне.' },
  { q: 'Талант 25 уровня для катаны?', o: ['+1 атака Эхо-удара', '+2 удара Танца', '+80% крита', '+40 скорости атаки'], c: 0, ex: '25 уровень: +1 атака Эхо-удара или +80% крит. урона Сая.' }
];

/* ─────────────── СОСТОЯНИЕ ─────────────── */

const state = {
  tab: 'learn',
  learnStance: 'katana',
  aghs: false,
  shard: false,
  /* песочница */
  stance: 'katana',
  hp: 1200, maxHp: 1200,
  mana: 500, maxMana: 500,
  cds: { Q: 0, W: 0, E: 0, R: 0, D: 0, F: 0 },
  heroBuffs: [],        // {id, icon, label, cls, until, perm?}
  dummyBuffs: [],       // то же для манекена
  dummyHp: 1500, dummyMax: 1500, dummyDead: false,
  bleed: [],            // {dps, until}
  katanaBonus: false,   // +12% первый удар катаны
  invisUntil: 0,
  parryUntil: 0,
  lastSwitch: 0, scepterWindowUsed: false,
  dummyState: 'idle', dummyTimer: 0, dummyWindup: null, dummyChannel: null,
  score: 0,
  recentCombos: {},
  actionBuffer: [],
  rushEchoes: 0,
  parryShardMark: false
};

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const svg = id => `<svg class="ico"><use href="#${id}"/></svg>`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const now = () => performance.now();

/* ─────────────── ТОСТЫ ─────────────── */
function toast(msg, cls = '') {
  const wrap = $('#toastWrap');
  const t = document.createElement('div');
  t.className = 'toast ' + cls;
  t.textContent = msg;
  wrap.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 380); }, 2600);
}

/* ─────────────── ТАБЫ ─────────────── */
$$('.tab').forEach(btn => btn.addEventListener('click', () => {
  $$('.tab').forEach(b => b.classList.toggle('active', b === btn));
  $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + btn.dataset.tab));
  state.tab = btn.dataset.tab;
  if (state.tab === 'sandbox') resizeArena();
  if (state.tab === 'quiz' && !quizStarted) renderQuizStart();
}));

/* ─────────────── ТОГЛЫ ПРЕДМЕТОВ ─────────────── */
function renderToggles() {
  const a = $('#aghsToggle'), s = $('#shardToggle');
  a.classList.toggle('on', state.aghs);
  a.querySelector('i').textContent = state.aghs ? 'включён' : 'выключен';
  s.classList.toggle('on', state.shard);
  s.querySelector('i').textContent = state.shard ? 'включён' : 'выключен';
  if (state.tab === 'learn') renderLearn();
  if (state.tab === 'sandbox') { renderSkillbar(); renderHints(); }
}
$('#aghsToggle').addEventListener('click', () => {
  state.aghs = !state.aghs;
  toast(state.aghs ? 'Aghanim\'s Scepter включён: окно 3с после смены стойки активно' : 'Aghanim\'s Scepter выключен', 'gold');
  renderToggles();
});
$('#shardToggle').addEventListener('click', () => {
  state.shard = !state.shard;
  toast(state.shard ? 'Aghanim\'s Shard включён: Пронзить и усиленная Метка доступны' : 'Aghanim\'s Shard выключен', 'sai');
  renderToggles();
});

/* ─────────────── ОБУЧЕНИЕ ─────────────── */

function abilityCard(a, stanceCls, slotKey) {
  const notes = [];
  if (a.scepter) notes.push(`<div class="aghs-note ${state.aghs ? '' : 'opacity-soft'}">${svg('ic-aghs')}<span><b>${a.scepter.title}</b> — ${a.scepter.text}</span></div>`);
  if (a.shard) notes.push(`<div class="aghs-note shard ${state.shard ? '' : 'opacity-soft'}">${svg('ic-shard')}<span><b>${a.shard.title}</b> — ${a.shard.text}</span></div>`);
  const stats = (a.stats || []).map(s => `<span class="stat-tag">${s[0]}: <b>${s[1]}</b></span>`).join('');
  return `
  <article class="ability-card ${stanceCls}">
    <div class="ab-head">
      <div class="ab-icon">${svg(a.icon)}</div>
      <div class="ab-title">
        <div class="ab-name">${a.name}<small>${a.ru}</small></div>
        <div class="ab-tags">
          <span class="key-badge">${slotKey}</span>
          ${(a.tags || []).map(t => `<span class="chip ${stanceCls === 'katana' ? 'katana' : stanceCls === 'sai' ? 'sai' : ''}">${t}</span>`).join('')}
        </div>
      </div>
    </div>
    <p class="ab-desc">${a.desc}</p>
    <div class="ab-stats">${stats}</div>
    ${a.talent ? `<div class="stat-tag">Талант: <b>${a.talent}</b></div>` : ''}
    ${notes.join('')}
    <div class="ab-footer">
      <span class="footer-stat">${svg('ic-cd')}Кулдаун <b>${a.cd}с</b></span>
      <span class="footer-stat">${svg('ic-mana')}Мана <b>${a.mana}</b></span>
      ${a.type ? `<span class="footer-stat">${svg('ic-range')}${a.type}</span>` : ''}
      ${a.lore ? `<span class="ab-lore">«${a.lore}»</span>` : ''}
    </div>
  </article>`;
}

function renderInnate() {
  return `
  <div class="innate-card panel ability-card neutral" style="margin-top:0">
    <div class="ab-head">
      <div class="ab-icon">${svg(INNATE.icon)}</div>
      <div class="ab-title">
        <div class="ab-name">${INNATE.name}<small>${INNATE.ru} · Innate</small></div>
        <div class="ab-tags">
          <span class="key-badge">${INNATE.key}</span>
          ${INNATE.tags.map(t => `<span class="chip">${t}</span>`).join('')}
        </div>
      </div>
    </div>
    <p class="ab-desc">${INNATE.desc}</p>
    <div class="ab-stats">${INNATE.stats.map(s => `<span class="stat-tag">${s[0]}: <b>${s[1]}</b></span>`).join('')}</div>
    <div class="aghs-note ${state.aghs ? '' : 'opacity-soft'}">${svg('ic-aghs')}<span><b>${INNATE.scepter.title}</b> — ${INNATE.scepter.text}</span></div>
    <div class="ab-footer">
      <span class="footer-stat">${svg('ic-cd')}Кулдаун <b>${INNATE.cd}с</b></span>
      <span class="ab-lore">«${INNATE.lore}»</span>
    </div>
  </div>`;
}

function renderTalents() {
  return `
  <h3 style="font-family:var(--font-disp);font-size:16px;letter-spacing:.8px;margin:26px 0 4px;color:var(--gold-soft)">Таланты</h3>
  <div class="talents-grid">
    ${TALENTS.map(t => `
      <div class="talent-row">
        <span class="talent-lvl">${t.lvl}</span>
        <span class="talent-text">${t.text}</span>
        <span class="talent-side" style="margin-left:auto">${t.side}</span>
      </div>`).join('')}
  </div>`;
}

function renderMech() {
  return `
  ${renderInnate()}
  <div class="mech-grid">
    <div class="mech-card panel">
      <h4>Общие кулдауны</h4>
      <ul>
        <li>Способности двух стоек <b>прокачиваются вместе</b> — 4 уровня на слот, а не на стойку.</li>
        <li>Применил <b>Q катаны</b> (Echo Slash) — <b>Q саев</b> (Falcon Rush) тоже уходит в кулдаун, и наоборот.</li>
        <li>Поэтому порядок стойки решает: катана — замедление и кровотечение, саи — тишина, метки и парирование.</li>
      </ul>
    </div>
    <div class="mech-card panel">
      <h4>Бонусы смены стойки</h4>
      <ul>
        <li>Смена на <b class="katana-text">катану</b>: первый удар или способность наносят <b>+12% урона</b>.</li>
        <li>Смена на <b class="sai-text">саи</b>: <b>+12% к скорости</b> передвижения на 2 секунды.</li>
        <li>Кулдаун смены — 8с, снижается на 0.25 за уровень героя (до 0.5с на 30).</li>
      </ul>
    </div>
    <div class="mech-card panel">
      <h4>${svg('ic-aghs')} Aghanim's Scepter</h4>
      <ul>
        <li>Первая способность <b>в течение 3с после смены</b> не отправляет парную в кулдаун.</li>
        <li>Каст <b>не перезапускает</b> уже идущий кулдаун парной способности.</li>
        <li>Любой каст <b>перезаряжает Смену стойки</b> — можно крутить стойки бесконечно.</li>
      </ul>
    </div>
    <div class="mech-card panel">
      <h4>${svg('ic-shard')} Aghanim's Shard</h4>
      <ul>
        <li><b>Kazurai Katana</b> получает активное «Пронзить»: взрыв стаков кровотечения, 100% вампиризма, стан при ударе в спину.</li>
        <li><b>Shodo Sai</b>: парирование создаёт усиленную Метку (доп. стан и крит).</li>
      </ul>
    </div>
  </div>
  <div class="mech-card panel" style="margin-top:16px">
    <h4>Сравнение стоек</h4>
    <table class="stance-compare">
      <tr><th></th><th class="k">Катана (Kazurai)</th><th class="s">Саи (Shodo)</th></tr>
      <tr><td>Дальность атаки</td><td>225</td><td>150</td></tr>
      <tr><td>Базовая скорость атаки</td><td>1.9</td><td>1.5</td></tr>
      <tr><td>Особенность атак</td><td>Кровотечение (E)</td><td>24% крит + Метки (E)</td></tr>
      <tr><td>Q</td><td>Echo Slash — урон + замедление</td><td>Falcon Rush — рывки + эхо-удары</td></tr>
      <tr><td>W</td><td>Grappling Claw — сближение</td><td>Talon Toss — урон + тишина</td></tr>
      <tr><td>R (ульт)</td><td>Raptor Dance — AoE + лечение</td><td>Raven's Veil — инвиз + метки</td></tr>
    </table>
  </div>
  ${renderTalents()}`;
}

function renderLearn() {
  const box = $('#learnContent');
  if (state.learnStance === 'katana' || state.learnStance === 'sai') {
    const abil = ABIL[state.learnStance];
    const cls = state.learnStance;
    box.innerHTML = `
      <div class="ability-grid">
        ${Object.entries(abil).map(([k, a]) => abilityCard(a, cls, k)).join('')}
      </div>
      ${renderInnate()}
      ${renderTalents()}`;
  } else {
    box.innerHTML = renderMech();
  }
}
$$('.stance-tab').forEach(btn => btn.addEventListener('click', () => {
  $$('.stance-tab').forEach(b => b.classList.toggle('active', b === btn));
  state.learnStance = btn.dataset.stance;
  renderLearn();
}));

/* ═══════════════ ПЕСОЧНИЦА ═══════════════ */

const arena = $('#arena');
const canvas = $('#arenaCanvas');
const ctx = canvas.getContext('2d');
let AR = null; // {w,h}

function resizeArena() {
  AR = { w: arena.clientWidth, h: arena.clientHeight };
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.max(1, Math.round(AR.w * dpr));
  canvas.height = Math.max(1, Math.round(AR.h * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', () => { if (state.tab === 'sandbox') resizeArena(); });

function heroPos() {
  const r = arena.getBoundingClientRect();
  const h = $('#heroUnit').getBoundingClientRect();
  return { x: h.left - r.left + h.width / 2, y: h.top - r.top + 90 };
}
function dummyPos() {
  const r = arena.getBoundingClientRect();
  const d = $('#dummyUnit').getBoundingClientRect();
  return { x: d.left - r.left + d.width / 2, y: d.top - r.top + 60 };
}

/* ── визуальные эффекты на канвасе ── */
const FX = { parts: [], rings: [], texts: [], arcs: [], lines: [] };

function spawnParticles(x, y, n, color, spread = 120, life = 800) {
  if (FX.parts.length > 240) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 40 + Math.random() * spread;
    FX.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, life: life * (0.5 + Math.random() * 0.8), max: life, color, size: 1.5 + Math.random() * 3 });
  }
}
function ringFx(x, y, maxR, color, width = 3, dur = 700) {
  if (FX.rings.length > 12) return;
  FX.rings.push({ x, y, r: 8, maxR, color, width, life: dur, max: dur });
}
function textFx(x, y, txt, color, size = 16) {
  if (FX.texts.length > 24) return;
  FX.texts.push({ x, y, txt, color, size, life: 1100, max: 1100 });
}
function arcFx(x, y, angle, len, color, dur = 300) {
  if (FX.arcs.length > 24) return;
  FX.arcs.push({ x, y, angle, len, color, life: dur, max: dur });
}
function lineFx(x1, y1, x2, y2, color, dur = 500) {
  if (FX.lines.length > 12) return;
  FX.lines.push({ x1, y1, x2, y2, color, life: dur, max: dur });
}
function shake() { arena.classList.remove('shake'); void arena.offsetWidth; arena.classList.add('shake'); }

let lastTick = now();
let lastFrameAt = 0;
function fxLoop(t) {
  const dt = t - lastTick; lastTick = t;
  if (state.tab !== 'sandbox') return scheduleFrame();
  if (!AR) return scheduleFrame();
  const { w, h } = AR;
  ctx.clearRect(0, 0, w, h);

  /* грунт */
  ctx.strokeStyle = 'rgba(230,180,92,.06)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(0, h * 0.82 - i * 28); ctx.lineTo(w, h * 0.82 - i * 28); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(w * 0.5, h * 0.85, 90, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(230,180,92,.14)'; ctx.stroke();
  ctx.beginPath(); ctx.arc(w * 0.5, h * 0.85, 140, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(230,180,92,.07)'; ctx.stroke();

  /* парирование — дуга перед героем */
  if (state.parryUntil > t) {
    const p = heroPos();
    const a = (state.parryUntil - t) / 1500;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 64, -0.9, 0.9);
    ctx.strokeStyle = `rgba(143,240,232,${0.5 + a * 0.4})`;
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 78, -0.6, 0.6);
    ctx.strokeStyle = `rgba(143,240,232,${0.3 * a + 0.15})`;
    ctx.lineWidth = 3; ctx.stroke();
  }

  /* проекции линий (крюк, талон) */
  for (const l of FX.lines) {
    const a = l.life / l.max;
    ctx.globalAlpha = a;
    ctx.strokeStyle = l.color; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  /* дуги ударов */
  for (const a of FX.arcs) {
    const k = 1 - a.life / a.max;
    ctx.save();
    ctx.translate(a.x, a.y); ctx.rotate(a.angle);
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = a.color;
    ctx.lineCap = 'round';
    /* слоистый «глоу» без shadowBlur */
    ctx.lineWidth = 11 * (1 - k) + 2;
    ctx.globalAlpha = (1 - k) * 0.18;
    ctx.beginPath(); ctx.arc(0, 0, a.len, -0.5 - k * 0.7, -0.15 - k * 0.7); ctx.stroke();
    ctx.globalAlpha = (1 - k) * 0.4;
    ctx.lineWidth = 7 * (1 - k) + 2;
    ctx.beginPath(); ctx.arc(0, 0, a.len, -0.5 - k * 0.7, -0.15 - k * 0.7); ctx.stroke();
    ctx.globalAlpha = 1 - k;
    ctx.lineWidth = 3.5 * (1 - k) + 1.5;
    ctx.beginPath(); ctx.arc(0, 0, a.len, -0.5 - k * 0.7, -0.15 - k * 0.7); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  /* кольца */
  for (const r of FX.rings) {
    const k = 1 - r.life / r.max;
    const rad = r.r + (r.maxR - r.r) * k;
    ctx.globalAlpha = (1 - k) * 0.9;
    ctx.strokeStyle = r.color; ctx.lineWidth = r.width * (1 - k) + 1;
    ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  /* частицы */
  for (const p of FX.parts) {
    p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000;
    p.vy += 260 * dt / 1000; p.life -= dt;
    const a = clamp(p.life / p.max, 0, 1);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }

  /* всплывающий текст */
  for (const t of FX.texts) {
    t.y -= 34 * dt / 1000; t.life -= dt;
    const a = clamp(t.life / t.max, 0, 1);
    ctx.globalAlpha = a;
    ctx.font = `800 ${t.size}px 'Russo One', sans-serif`;
    ctx.fillStyle = t.color;
    /* тень без shadowBlur: тёмная копия со сдвигом */
    ctx.fillStyle = 'rgba(0,0,0,.85)';
    ctx.fillText(t.txt, t.x - ctx.measureText(t.txt).width / 2 + 1.5, t.y + 1.5);
    ctx.fillStyle = t.color;
    ctx.fillText(t.txt, t.x - ctx.measureText(t.txt).width / 2, t.y);
    ctx.globalAlpha = 1;
  }

  FX.parts = FX.parts.filter(p => p.life > 0);
  FX.rings = FX.rings.filter(r => r.life > 0);
  FX.texts = FX.texts.filter(t => t.life > 0);
  FX.arcs = FX.arcs.filter(a => a.life > 0);
  FX.lines = FX.lines.filter(l => l.life > 0);
  lastFrameAt = t;
  scheduleFrame();
}
function scheduleFrame() {
  requestAnimationFrame(t => fxLoop(t));
}
requestAnimationFrame(t => fxLoop(t));
/* фолбэк: если rAF затроттлен (фоновая вкладка), рисуем по интервалу */
setInterval(() => {
  if (now() - lastFrameAt > 200) fxLoop(now());
}, 200);

/* ── баффы/дебаффы ── */
const BUFF_DEFS = {
  katanabonus: { icon: 'ic-kazurai', label: 'Катана +12%', cls: 'katana' },
  saispeed: { icon: 'ic-falcon', label: 'Скорость +12%', cls: 'sai' },
  rush: { icon: 'ic-falcon', label: 'Рывок сокола', cls: 'sai' },
  veil: { icon: 'ic-veil', label: 'Невидимость', cls: 'sai' },
  parry: { icon: 'ic-shodo', label: 'Парирование', cls: 'sai' },
  silence: { icon: 'ic-talon', label: 'Тишина', cls: 'bad' },
  slow: { icon: 'ic-claw', label: 'Замедление', cls: 'bad' },
  root: { icon: 'ic-kazurai', label: 'Пронзён', cls: 'bad' },
  stun: { icon: 'ic-shodo', label: 'Оглушение', cls: 'bad' },
  mark: { icon: 'ic-shodo', label: 'Метка', cls: 'sai' },
  vision: { icon: 'ic-veil', label: 'Обзор −', cls: 'bad' },
  bleed: { icon: 'ic-kazurai', label: 'Кровотечение', cls: 'katana' },
  silencedHero: { icon: 'ic-talon', label: 'Тишина', cls: 'bad' },
  slowHero: { icon: 'ic-claw', label: 'Замедлен', cls: 'bad' },
  disarmed: { icon: 'ic-shodo', label: 'Обезоружен', cls: 'bad' }
};

function addBuff(target, id, ms) {
  const list = target === 'hero' ? state.heroBuffs : state.dummyBuffs;
  const found = list.find(b => b.id === id);
  const until = ms ? now() + ms : Infinity;
  if (found) { found.until = Math.max(found.until, until); return; }
  list.push({ id, until });
}
function removeBuff(target, id) {
  const list = target === 'hero' ? state.heroBuffs : state.dummyBuffs;
  const i = list.findIndex(b => b.id === id);
  if (i >= 0) list.splice(i, 1);
}
function hasBuff(target, id) {
  const list = target === 'hero' ? state.heroBuffs : state.dummyBuffs;
  return list.some(b => b.id === id);
}
let lastBuffsSig = '';
function renderBuffs() {
  const t = now();
  state.heroBuffs = state.heroBuffs.filter(b => b.until > t);
  state.dummyBuffs = state.dummyBuffs.filter(b => b.until > t);
  const sig = JSON.stringify([
    state.heroBuffs.map(b => [b.id, b.until === Infinity ? 0 : Math.ceil((b.until - t) / 1000)]),
    state.dummyBuffs.map(b => [b.id, b.until === Infinity ? 0 : Math.ceil((b.until - t) / 1000)]),
    state.bleed.length
  ]);
  if (sig === lastBuffsSig) return;
  lastBuffsSig = sig;
  const hb = $('#heroBuffs');
  hb.innerHTML = state.heroBuffs.map(b => {
    const d = BUFF_DEFS[b.id];
    const secs = b.until === Infinity ? '' : Math.ceil((b.until - t) / 1000) + 'с';
    return `<span class="buff ${d.cls}">${svg(d.icon)}${d.label}${secs ? ' <i style="opacity:.7">' + secs + '</i>' : ''}</span>`;
  }).join('');
  const db = $('#dummyBuffs');
  const bleedTotal = state.bleed.length ? `<span class="buff katana">${svg('ic-kazurai')}Кровотечение ×${state.bleed.length}</span>` : '';
  db.innerHTML = bleedTotal + state.dummyBuffs.map(b => {
    const d = BUFF_DEFS[b.id];
    const secs = b.until === Infinity ? '' : Math.ceil((b.until - t) / 1000) + 'с';
    return `<span class="buff ${d.cls}">${svg(d.icon)}${d.label}${secs ? ' <i style="opacity:.7">' + secs + '</i>' : ''}</span>`;
  }).join('');
}

function updateBars() {
  $('#heroHpFill').style.width = clamp(state.hp / state.maxHp * 100, 0, 100) + '%';
  $('#heroManaFill').style.width = clamp(state.mana / state.maxMana * 100, 0, 100) + '%';
  $('#dummyHpFill').style.width = clamp(state.dummyHp / state.dummyMax * 100, 0, 100) + '%';
}
function addScore(n, msg) {
  state.score += n;
  $('#scoreValue').textContent = state.score;
  if (msg) log(msg, 'sys');
}

/* ── лог ── */
function log(msg, cls = '') {
  const lg = $('#arenaLog');
  const el = document.createElement('div');
  el.className = 'log-line ' + cls;
  el.textContent = msg;
  lg.prepend(el);
  while (lg.children.length > 7) lg.removeChild(lg.lastChild);
}

/* ── урон ── */
function dummyDamage(amount, opts = {}) {
  if (state.dummyDead) return 0;
  const { lifesteal, color, noShake } = opts;
  const p = dummyPos();
  let dmg = Math.round(amount);
  let mult = 1;
  let crit = !!opts.crit;
  let markConsumed = false;
  /* Метка: следующая атака/способность саев снимает её — оглушение + крит */
  if (opts.markable && hasBuff('dummy', 'mark')) {
    removeBuff('dummy', 'mark');
    removeBuff('dummy', 'slow');
    const stunMs = state.parryShardMark ? 1200 : 800;
    addBuff('dummy', 'stun', stunMs);
    $('#dummyUnit').classList.remove('marked');
    $('#dummyUnit').classList.add('stunned');
    setTimeout(() => $('#dummyUnit').classList.remove('stunned'), stunMs);
    crit = true;
    markConsumed = true;
    log('Метка сработала: оглушение + крит!', 'sai');
  }
  if (state.katanaBonus && opts.katana) {
    mult *= 1.12;
    state.katanaBonus = false;
    removeBuff('hero', 'katanabonus');
    log('Бонус катаны +12% израсходован', 'katana');
  }
  if (crit) mult *= 2;
  dmg = Math.round(dmg * mult);
  state.dummyHp = Math.max(0, state.dummyHp - dmg);
  textFx(p.x + (Math.random() * 30 - 15), p.y - 40, `${crit ? 'КРИТ! ' : ''}${dmg}`, crit ? '#ffd98f' : (color || '#ffb3a6'), crit ? 22 : 16);
  const du = $('#dummyUnit');
  if (!noShake) { du.classList.remove('hit'); void du.offsetWidth; du.classList.add('hit'); }
  spawnParticles(p.x, p.y, crit ? 14 : 7, crit ? '#ffd98f' : '#e05252', 90, 500);
  if (lifesteal) {
    const heal = Math.round(dmg * (lifesteal === true ? 1 : lifesteal));
    healHero(heal);
  }
  /* кровотечение от катаны */
  if (opts.bleed) {
    state.bleed.push({ dps: Math.round(dmg * 0.12), until: now() + 7000 });
  }
  /* метка от саев */
  if (opts.markable && !markConsumed) maybeMark();
  if (state.dummyHp <= 0) dummyDeath();
  updateBars();
  return dmg;
}
function healHero(n) {
  if (n <= 0 || state.hp >= state.maxHp) return;
  state.hp = Math.min(state.maxHp, state.hp + n);
  const p = heroPos();
  textFx(p.x, p.y - 80, `+${Math.round(n)}`, '#7ee29a', 15);
}
function dummyDeath() {
  state.dummyDead = true;
  $('#dummyUnit').classList.add('dead');
  state.bleed = [];
  state.dummyBuffs = [];
  renderBuffs();
  addScore(100, 'Манекен сломан! +100');
  log('Манекен сломан — скоро появится новый', 'good');
  setTimeout(() => {
    state.dummyDead = false; state.dummyHp = state.dummyMax;
    $('#dummyUnit').classList.remove('dead');
    updateBars();
    log('Новый манекен готов', 'sys');
  }, 3200);
}
function maybeMark() {
  /* шанс метки ~20%, метка уже есть — не обновляем */
  if (hasBuff('dummy', 'mark')) return;
  if (Math.random() < 0.35) {
    addBuff('dummy', 'mark', 8000);
    addBuff('dummy', 'slow', 8000);
    $('#dummyUnit').classList.add('marked');
    log('На манекене Метка: следующая атака оглушит и кританёт', 'sai');
  }
}

/* ── правила кулдаунов ── */
function applySlotCd(slot, cd, sourceStance) {
  const t = now();
  const altStance = sourceStance === 'katana' ? 'sai' : 'katana';
  const alreadyOnCd = state.cds[slot] > t;
  /* Аганим: первая способность в окне 3с после смены — парная не трогается */
  const inWindow = state.aghs && (t - state.lastSwitch < 3000) && !state.scepterWindowUsed;
  if (inWindow) {
    state.scepterWindowUsed = true;
    state.cds[slot] = t + cd * 1000;
    log(`Окно Аганима: ${altStance === 'katana' ? 'Katana' : 'Sai'} ${slot} не ушла в кулдаун!`, 'sys');
  } else if (state.aghs && alreadyOnCd) {
    /* не перезапускаем уже идущий кулдаун парной */
    state.cds[slot] = t + cd * 1000;
    log(`Аганим: кулдаун ${altStance} ${slot} не перезапущен`, 'sys');
  } else {
    state.cds[slot] = t + cd * 1000;
  }
  if (state.aghs) state.cds.D = 0; /* каст перезаряжает смену стойки */
  updateSkillbarCds();
}

/* ── применения способностей ── */
function canCast(slot, cost, cd) {
  const t = now();
  if (state.mana < cost) { toast('Не хватает маны!', 'bad'); return false; }
  if (state.cds[slot] > t) { toast(`Кулдаун ${slot}: ещё ${Math.ceil((state.cds[slot] - t) / 1000)}с`, 'bad'); return false; }
  if (state.dummyDead && (slot !== 'D')) { toast('Манекен сломан — подожди появления нового', 'bad'); return false; }
  return true;
}
function flashButton(sel) { const b = $(sel); if (!b) return; b.classList.remove('cast'); void b.offsetWidth; b.classList.add('cast'); }

function castSwitch() {
  const t = now();
  if (state.cds.D > t) { toast(`Смена стойки перезаряжается: ${Math.ceil((state.cds.D - t) / 1000)}с`, 'bad'); return; }
  state.stance = state.stance === 'katana' ? 'sai' : 'katana';
  state.cds.D = t + 8000;
  state.lastSwitch = t;
  state.scepterWindowUsed = false;
  state.parryUntil = 0; removeBuff('hero', 'parry');
  if (state.stance === 'katana') {
    state.katanaBonus = true;
    addBuff('hero', 'katanabonus', Infinity);
    log('Смена: КАТАНА. Первый удар нанесёт +12% урона', 'katana');
  } else {
    addBuff('hero', 'saispeed', 2000);
    log('Смена: САИ. +12% к скорости на 2 секунды', 'sai');
  }
  state.invisUntil = 0;
  $('#heroUnit').classList.remove('invis');
  updateStanceUI();
  renderSkillbar();
  flashButton('#sb-d');
  renderBuffs();
  recordAction('D', 'switch');
}

function castQ() {
  const a = ABIL[state.stance].Q;
  if (!canCast('Q', a.mn, a.cdN)) return;
  state.mana -= a.mn;
  flashButton('#sb-q');
  const hp = heroPos(), dp = dummyPos();
  if (state.stance === 'katana') {
    applySlotCd('Q', a.cdN, 'katana');
    log('Echo Slash! Удар и эхо через 1.2с', 'katana');
    for (let i = 0; i < 2; i++) arcFx(hp.x, hp.y, -0.35 + i * 0.4, 66, i ? '#ff8a7a' : '#ffd98f', 260);
    $('#heroUnit').classList.add('lunge');
    setTimeout(() => $('#heroUnit').classList.remove('lunge'), 300);
    dummyDamage(70 * 0.75 + 130, { katana: true, bleed: true, color: '#ffb3a6' });
    addBuff('dummy', 'slow', 250);
    setTimeout(() => {
      if (state.dummyDead) return;
      const dp2 = dummyPos();
      for (let i = 0; i < 2; i++) arcFx(dp2.x - 20, dp2.y - 10, -0.3 + i * 0.5, 58, '#ff8a7a', 260);
      dummyDamage(70 * 0.75 + 130, { katana: true, bleed: true, noShake: true });
    }, 1200);
  } else {
    applySlotCd('Q', a.cdN, 'sai');
    log('Falcon Rush! Рывок и серия эхо-ударов', 'sai');
    addBuff('hero', 'rush', 6000);
    const hu = $('#heroUnit');
    hu.classList.add('dashing');
    setTimeout(() => hu.classList.remove('dashing'), 500);
    state.rushEchoes = 4;
    let i = 0;
    const rushHit = () => {
      if (i >= state.rushEchoes) return;
      i++;
      const dp3 = dummyPos();
      arcFx(dp3.x - 10, dp3.y - 20, Math.random() * 0.6 - 0.3, 46, '#8ff0e8', 220);
      const crit = Math.random() < 0.24;
      dummyDamage(70 + 32, { markable: true, crit, color: crit ? '#ffd98f' : '#8ff0e8', noShake: i % 2 === 0 });
      setTimeout(rushHit, 750);
    };
    setTimeout(rushHit, 300);
  }
  updateBars(); renderSkillbar(); renderBuffs();
  recordAction('Q', state.stance);
}

function castW() {
  const a = ABIL[state.stance].W;
  if (!canCast('W', a.mn, a.cdN)) return;
  state.mana -= a.mn;
  flashButton('#sb-w');
  const hp = heroPos(), dp = dummyPos();
  if (state.stance === 'katana') {
    applySlotCd('W', a.cdN, 'katana');
    log('Grappling Claw! Летим к манекену', 'katana');
    lineFx(hp.x, hp.y, dp.x, dp.y, '#c9b28a', 600);
    setTimeout(() => {
      const hu = $('#heroUnit');
      hu.classList.add('dashing');
      setTimeout(() => hu.classList.remove('dashing'), 450);
    }, 380);
    setTimeout(() => {
      addBuff('dummy', 'slow', 1000);
      dummyDamage(70, { katana: true, bleed: true, lifesteal: 1 });
      log('Удар по прибытии: 100% вампиризма', 'katana');
    }, 550);
  } else {
    applySlotCd('W', a.cdN, 'sai');
    log('Talon Toss! Урон и тишина', 'sai');
    lineFx(hp.x, hp.y - 10, dp.x, dp.y - 20, '#8ff0e8', 420);
    setTimeout(() => {
      const dp2 = dummyPos();
      ringFx(dp2.x, dp2.y, 60, '#8f7ff0', 4, 500);
      spawnParticles(dp2.x, dp2.y, 18, '#b3a6ff', 110, 600);
      const wasChannel = interruptChannel('Тишина сорвала каст манекена!');
      if (wasChannel) addScore(150, 'Сайленс сорвал канал! +150');
      dummyDamage(260, { markable: true, color: '#c9b8ff' });
      addBuff('dummy', 'silence', 2750);
      $('#dummyUnit').classList.add('silenced');
      setTimeout(() => $('#dummyUnit').classList.remove('silenced'), 2750);
    }, 350);
  }
  updateBars(); renderSkillbar(); renderBuffs();
  recordAction('W', state.stance);
}

function castE() {
  const a = ABIL[state.stance].E;
  if (state.stance === 'katana' && !state.shard) {
    toast('Kazurai Katana — пассивная. Включи Shard для «Пронзить»', 'bad');
    return;
  }
  if (!canCast('E', a.mn, a.cdN)) return;
  state.mana -= a.mn;
  flashButton('#sb-e');
  const dp = dummyPos();
  if (state.stance === 'katana') {
    applySlotCd('E', a.cdN, 'katana');
    const stacks = state.bleed.reduce((s, b) => s + b.dps * 7, 0);
    const burst = Math.round(stacks * 1.0); /* Шард: 100% стаков */
    const fromBehind = hasBuff('dummy', 'slow') || state.dummyState === 'windup' || state.dummyState === 'channel';
    log(fromBehind ? 'Пронзить со спины: оглушение!' : 'Пронзить: взрыв кровотечения!', 'katana');
    for (let i = 0; i < 5; i++) {
      setTimeout(() => { const d = dummyPos(); lineFx(d.x - 10, d.y + 50, d.x + 20, d.y - 20, '#ff6a5a', 260); }, i * 60);
    }
    addBuff('dummy', 'root', 500);
    $('#dummyUnit').classList.add('rooted');
    setTimeout(() => $('#dummyUnit').classList.remove('rooted'), 500);
    if (fromBehind) {
      addBuff('dummy', 'stun', 800);
      $('#dummyUnit').classList.add('stunned');
      setTimeout(() => $('#dummyUnit').classList.remove('stunned'), 800);
    }
    const wasChannel = interruptChannel('Пронзить прервало каст манекена!');
    if (wasChannel) addScore(150, 'Пронзить сорвало канал! +150');
    if (burst > 0) {
      dummyDamage(burst, { lifesteal: 1, color: '#ff6a5a', noShake: false });
      state.bleed = [];
      log(`Взрыв кровотечения: ${burst} урона, 100% вампиризма`, 'katana');
    } else {
      log('Стаков кровотечения не было — взрыв впустую', 'bad');
    }
  } else {
    /* Парирование */
    applySlotCd('E', a.cdN, 'sai');
    state.parryUntil = now() + 1500;
    state.parryShardMark = !!state.shard;
    addBuff('hero', 'parry', 1500);
    addBuff('hero', 'disarmed', 1500);
    log('Парирование! Блокируем атаки 1.5с', 'sai');
    setTimeout(() => { state.parryUntil = 0; }, 1500);
  }
  updateBars(); renderSkillbar(); renderBuffs();
  recordAction('E', state.stance);
}

function castR() {
  const a = ABIL[state.stance].R;
  if (!canCast('R', a.mn, a.cdN)) return;
  state.mana -= a.mn;
  flashButton('#sb-r');
  const hp = heroPos();
  if (state.stance === 'katana') {
    applySlotCd('R', a.cdN, 'katana');
    log('Raptor Dance! Транс 1с...', 'katana');
    $('#heroUnit').classList.add('spin');
    ringFx(hp.x, hp.y, 120, '#e6b45c', 4, 1000);
    /* диспел */
    if (hasBuff('hero', 'slowHero') || hasBuff('hero', 'silencedHero')) {
      removeBuff('hero', 'slowHero'); removeBuff('hero', 'silencedHero');
      addScore(100, 'Диспел! Негативные эффекты сняты +100');
      log('Базовый диспел снял эффекты с Кеза', 'sys');
    }
    setTimeout(() => {
      $('#heroUnit').classList.remove('spin');
      shake();
      ringFx(hp.x, hp.y, 260, '#ff6a5a', 6, 600);
      let strikes = 0;
      const strike = () => {
        if (strikes >= 4) return;
        strikes++;
        const ang = Math.random() * Math.PI * 2;
        for (let i = 0; i < 3; i++) arcFx(hp.x, hp.y, ang + i * 0.5, 120, '#ffd98f', 240);
        const dmg = 150 + Math.round(1500 * 0.0375);
        if (!state.dummyDead) dummyDamage(dmg, { lifesteal: 1, color: '#ff9a8a', noShake: strikes % 2 === 1 });
        setTimeout(strike, 220);
      };
      strike();
    }, 1000);
  } else {
    applySlotCd('R', a.cdN, 'sai');
    log('Raven\'s Veil! Дымовая волна и невидимость', 'sai');
    /* диспел */
    if (hasBuff('hero', 'slowHero') || hasBuff('hero', 'silencedHero')) {
      removeBuff('hero', 'slowHero'); removeBuff('hero', 'silencedHero');
      addScore(100, 'Диспел! Негативные эффекты сняты +100');
    }
    ringFx(hp.x, hp.y, Math.max(AR.w, AR.h) * 0.75, '#8f9fc4', 5, 900);
    spawnParticles(hp.x, hp.y, 30, '#aebad6', 220, 1200);
    addBuff('hero', 'veil', 12000);
    state.invisUntil = now() + 12000;
    $('#heroUnit').classList.add('invis');
    if (!state.dummyDead) {
      maybeMarkForce();
      addBuff('dummy', 'vision', 4000);
    }
  }
  updateBars(); renderSkillbar(); renderBuffs();
  recordAction('R', state.stance);
}
function maybeMarkForce() {
  if (!hasBuff('dummy', 'mark')) {
    addBuff('dummy', 'mark', 8000);
    addBuff('dummy', 'slow', 8000);
    $('#dummyUnit').classList.add('marked');
  }
}

function interruptChannel(reason) {
  if (state.dummyState !== 'channel' || !state.dummyChannel) return false;
  state.dummyState = 'idle';
  state.dummyChannel = null;
  state.dummyTimer = 2200 + Math.random() * 1600;
  $('#channelWarn').classList.remove('show');
  log(reason, 'good');
  return true;
}

/* ── манекен: ИИ ── */
function dummyTick(t) {
  if (state.dummyDead) return;
  if (state.dummyState === 'idle') {
    state.dummyTimer -= 200;
    if (state.dummyTimer <= 0) {
      const roll = Math.random();
      if (roll < 0.45) {
        state.dummyState = 'windup';
        state.dummyTimer = 1200;
        state.dummyWindup = { heavy: true };
        $('#channelWarn').textContent = '⚔ Тяжёлый удар!';
        $('#channelWarn').classList.add('show', 'heavy');
      } else if (roll < 0.8) {
        state.dummyState = 'channel';
        state.dummyTimer = 3000;
        state.dummyChannel = { type: 'flame' };
        $('#channelWarn').textContent = '🔥 Канал: Пламя (сорви тишиной!)';
        $('#channelWarn').classList.add('show');
        $('#channelWarn').classList.remove('heavy');
      } else {
        state.dummyState = 'attack';
        state.dummyTimer = 500;
      }
    }
  } else if (state.dummyState === 'windup') {
    state.dummyTimer -= 200;
    if (state.dummyTimer <= 0) {
      state.dummyState = 'idle';
      state.dummyTimer = 2200 + Math.random() * 1800;
      $('#channelWarn').classList.remove('show', 'heavy');
      const p = heroPos();
      if (state.parryUntil > t) {
        /* парирование! */
        state.parryUntil = 0; removeBuff('hero', 'parry'); removeBuff('hero', 'disarmed');
        addScore(200, 'Парирование тяжёлого удара! +200');
        log('Парирование! Тяжёлый удар отбит, манекен оглушён', 'sai');
        addBuff('dummy', 'stun', 400);
        $('#dummyUnit').classList.add('parried');
        setTimeout(() => $('#dummyUnit').classList.remove('parried'), 450);
        maybeMarkForce();
        if (state.shard) state.parryShardMark = true;
        return;
      }
      state.hp -= 110;
      textFx(p.x, p.y - 70, '-110', '#ff6a5a', 17);
      spawnParticles(p.x, p.y, 10, '#e05252', 100, 500);
      log('Тяжёлый удар попал! Следующий раз — парируй (E в саях)', 'bad');
      if (state.hp <= 0) heroDeath();
      updateBars();
    }
  } else if (state.dummyState === 'channel') {
    state.dummyTimer -= 200;
    if (state.dummyTimer <= 0) {
      state.dummyState = 'idle';
      state.dummyTimer = 2600 + Math.random() * 2000;
      $('#channelWarn').classList.remove('show');
      state.hp -= 90;
      addBuff('hero', 'slowHero', 3000);
      const p = heroPos();
      textFx(p.x, p.y - 70, '-90', '#ff8a5a', 16);
      log('Пламя попало: урон и замедление! Сними диспелом (R)', 'bad');
      updateBars();
    }
  } else if (state.dummyState === 'attack') {
    state.dummyTimer -= 200;
    if (state.dummyTimer <= 0) {
      state.dummyState = 'idle';
      state.dummyTimer = 2200 + Math.random() * 1600;
      const t2 = now();
      if (state.parryUntil > t2) {
        state.parryUntil = 0; removeBuff('hero', 'parry'); removeBuff('hero', 'disarmed');
        addScore(200, 'Парирование! +200');
        log('Парирование! Атака отбита', 'sai');
        addBuff('dummy', 'stun', 400);
        $('#dummyUnit').classList.add('parried');
        setTimeout(() => $('#dummyUnit').classList.remove('parried'), 450);
        maybeMarkForce();
        if (state.shard) state.parryShardMark = true;
        return;
      }
      state.hp -= 38;
      const p = heroPos();
      textFx(p.x, p.y - 70, '-38', '#ff9a8a', 14);
      if (state.hp <= 0) heroDeath();
      updateBars();
    }
  }
}

function heroDeath() {
  log('Кез погиб! Арена перезапускается...', 'bad');
  toast('Кез погиб! Арена сброшена', 'bad');
  setTimeout(resetArena, 1800);
}

/* ── детектор прокастов ── */
function recordAction(key, stance) {
  const t = now();
  state.actionBuffer.push({ key, stance, t });
  if (state.actionBuffer.length > 10) state.actionBuffer.shift();
  for (const combo of COMBOS) {
    if (combo.req.aghs && !state.aghs) continue;
    if (combo.req.shard && !state.shard) continue;
    const lastDetected = state.recentCombos[combo.id];
    if (lastDetected && lastDetected > t - 6000) continue;
    const steps = combo.steps;
    const buf = state.actionBuffer;
    if (buf.length < steps.length) continue;
    let ok = true;
    for (let i = 0; i < steps.length; i++) {
      const b = buf[buf.length - steps.length + i];
      const s = steps[i];
      if (!b) { ok = false; break; }
      if (b.key !== s.key) { ok = false; break; }
      if (s.stance !== 'switch' && b.stance !== s.stance) { ok = false; break; }
      if (i > 0 && b.t - buf[buf.length - steps.length + i - 1].t > 4000) { ok = false; break; }
    }
    if (ok) {
      state.recentCombos[combo.id] = t;
      addScore(500, `Прокаст «${combo.name}» выполнен! +500`);
      const banner = $('#comboBanner');
      banner.textContent = `✦ ПРОКАСТ: ${combo.name.toUpperCase()} ✦`;
      banner.classList.remove('show'); void banner.offsetWidth; banner.classList.add('show');
      toast(`Прокаст «${combo.name}»! +500`, 'gold');
      break;
    }
  }
}

/* ── скиллбар ── */
function renderSkillbar() {
  const abil = ABIL[state.stance];
  const sb = $('#skillbar');
  const makeBtn = (id, key, a, cls, extra = '') => `
    <div class="skill-btn ${cls}" id="${id}" data-key="${key}" title="${a.name} — ${a.desc}">
      <span class="key">${key}</span>
      ${svg(a.icon)}
      <div class="sname">${a.name}${extra}</div>
      <div class="mana">${a.mn} маны</div>
    </div>`;
  sb.innerHTML = `
    ${makeBtn('sb-d', 'D', INNATE, 'switch-btn')}
    ${makeBtn('sb-q', 'Q', abil.Q, state.stance, `<br><small style="color:var(--dim)">${state.stance === 'katana' ? 'Саи: Falcon Rush' : 'Катана: Echo Slash'}</small>`)}
    ${makeBtn('sb-w', 'W', abil.W, state.stance, `<br><small style="color:var(--dim)">${state.stance === 'katana' ? 'Саи: Talon Toss' : 'Катана: Grappling Claw'}</small>`)}
    ${makeBtn('sb-e', 'E', abil.E, state.stance, state.stance === 'katana' && !state.shard ? `<span class="passive-note">Пассивно · Шард: активно</span>` : '')}
    ${makeBtn('sb-r', 'R', abil.R, state.stance)}
  `;
  ['sb-d', 'sb-q', 'sb-w', 'sb-e', 'sb-r'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', () => handleKeyPress(btn.dataset.key, 'click'));
  });
  for (const k in lastCdShown) delete lastCdShown[k];
  updateSkillbarCds();
  updateStanceUI();
}

const lastCdShown = {};
function updateSkillbarCds() {
  const t = now();
  const abil = ABIL[state.stance];
  const mapping = { Q: abil.Q, W: abil.W, E: abil.E, R: abil.R, D: INNATE };
  for (const [slot, a] of Object.entries(mapping)) {
    const btn = document.getElementById('sb-' + slot.toLowerCase());
    if (!btn) continue;
    const cdLeft = state.cds[slot] - t;
    const disabled = state.mana < a.mn || cdLeft > 0 ||
      (slot === 'E' && state.stance === 'katana' && !state.shard);
    const secs = cdLeft > 0 ? Math.ceil(cdLeft / 1000) : -1;
    const key = slot;
    if (lastCdShown[key] && lastCdShown[key].secs === secs && lastCdShown[key].disabled === disabled) continue;
    lastCdShown[key] = { secs, disabled };
    btn.classList.toggle('disabled', disabled);
    const overlay = btn.querySelector('.cd-overlay');
    if (secs > 0) {
      if (!overlay) { const o = document.createElement('div'); o.className = 'cd-overlay'; btn.appendChild(o); o.textContent = secs; }
      else overlay.textContent = secs;
    } else if (overlay) overlay.remove();
  }
}

function updateStanceUI() {
  const badge = $('#stanceBadge');
  badge.classList.toggle('katana', state.stance === 'katana');
  badge.classList.toggle('sai', state.stance === 'sai');
  badge.querySelector('b').textContent = state.stance === 'katana' ? 'КАТАНА' : 'САИ';
  badge.querySelector('i').textContent =
    state.stance === 'katana' ? (state.katanaBonus ? 'первый удар: +12% урона — ГОТОВ' : 'бонус первого удара потрачен') :
      'после смены: +12% скорости на 2с';
  const dot = badge.querySelector('.stance-dot');
  dot.className = 'stance-dot ' + state.stance;
}

/* ── клавиши ── */
const KEY_SLOTS = { Q: 'Q', W: 'W', E: 'E', R: 'R', D: 'D', F: 'F' };
function handleKeyPress(key, source) {
  key = key.toUpperCase();
  if (!(key in KEY_SLOTS)) return;
  if (comboTraining.active && state.tab === 'combos') { comboKey(key); return; }
  if (state.tab !== 'sandbox') return;
  switch (key) {
    case 'D': castSwitch(); break;
    case 'F':
      if (state.stance === 'sai' && state.parryUntil > now()) {
        state.parryUntil = 0; removeBuff('hero', 'parry'); removeBuff('hero', 'disarmed');
        log('Парирование отменено', 'sai');
      }
      break;
    case 'Q': castQ(); break;
    case 'W': castW(); break;
    case 'E': castE(); break;
    case 'R': castR(); break;
  }
  /* сброс невидимости при касте/атаке */
  if (key !== 'D' && key !== 'F' && state.invisUntil > now()) {
    state.invisUntil = 0;
    $('#heroUnit').classList.remove('invis');
    removeBuff('hero', 'veil');
    log('Невидимость спала: применена способность', 'sys');
  }
}
document.addEventListener('keydown', e => {
  if (e.repeat) return;
  if (['Q', 'W', 'E', 'R', 'D', 'F', 'q', 'w', 'e', 'r', 'd', 'f'].includes(e.key)) {
    e.preventDefault();
    handleKeyPress(e.key, 'key');
  }
});

/* ── подсказки ── */
function renderHints() {
  const box = $('#sandboxHints');
  const aghsHints = state.aghs
    ? '<li>Аганим активен: первая способность в течение 3с после смены не трогает парную — попробуй «Каскад ультов».</li>'
    : '<li>Включи Аганим в шапке и посмотри, как меняются правила кулдаунов.</li>';
  const shardHints = state.shard
    ? '<li>Шард активен: Kazurai Katana получила активное «Пронзить» — копи стаки и взрывай.</li>'
    : '<li>Включи Шард, чтобы открыть «Пронзить» и усиленное парирование.</li>';
  box.innerHTML = `
    <div class="hint-card panel">
      <b>Как тренироваться</b>
      <ul style="padding-left:18px;display:flex;flex-direction:column;gap:7px">
        <li>Собери связку из списка <b>«Прокасты»</b> — и повторяй её здесь по клавишам.</li>
        <li>Манекен живёт своей жизнью: кастует канал и бьёт тяжёлые удары.</li>
        <li>Выполненные прокасты автоматически засчитываются (+500).</li>
        ${aghsHints}
        ${shardHints}
      </ul>
    </div>
    <div class="hint-card panel">
      <b>Механики, которые стоит натренировать</b>
      <ul style="padding-left:18px;display:flex;flex-direction:column;gap:7px">
        <li><b style="display:inline;color:var(--sai-2)">Talon Toss</b> срывает канал манекена (+150).</li>
        <li><b style="display:inline;color:var(--sai-2)">Парирование</b> (E в саях) отбивает тяжёлый удар (+200) и вешает Метку.</li>
        <li><b style="display:inline;color:var(--katana-2)">Raptor Dance</b> и <b style="display:inline;color:var(--sai-2)">Raven's Veil</b> снимают замедление (диспел).</li>
        <li><b style="display:inline;color:var(--katana-2)">Кровотечение</b> копится от атак катаны — добивай «Пронзить».</li>
        <li>Парные способности делят кулдаун — следи за сменой стойки!</li>
      </ul>
    </div>`;
}

/* ── сброс арены ── */
function resetArena() {
  state.stance = 'katana';
  state.hp = state.maxHp; state.mana = state.maxMana;
  state.cds = { Q: 0, W: 0, E: 0, R: 0, D: 0, F: 0 };
  state.heroBuffs = []; state.dummyBuffs = [];
  state.dummyHp = state.dummyMax; state.dummyDead = false;
  state.bleed = []; state.katanaBonus = false;
  state.invisUntil = 0; state.parryUntil = 0;
  state.dummyState = 'idle'; state.dummyTimer = 1500;
  state.dummyWindup = null; state.dummyChannel = null;
  state.rushEchoes = 0;
  $('#dummyUnit').classList.remove('dead', 'stunned', 'marked', 'silenced', 'rooted');
  $('#heroUnit').classList.remove('invis', 'dashing', 'spin');
  $('#channelWarn').classList.remove('show', 'heavy');
  updateBars(); renderBuffs(); renderSkillbar();
  log('Арена сброшена', 'sys');
}
$('#resetArena').addEventListener('click', () => { resetArena(); toast('Арена сброшена', 'sys'); });

/* ── тик песочницы ── */
let lastBleedAt = 0;
setInterval(() => {
  if (state.tab !== 'sandbox') return;
  const t = now();
  /* реген */
  state.mana = Math.min(state.maxMana, state.mana + 0.64);
  state.hp = Math.min(state.maxHp, state.hp + 0.16);
  /* кровотечение: тик раз в секунду */
  if (!state.dummyDead && state.bleed.length && t - lastBleedAt > 1000) {
    lastBleedAt = t;
    const dps = state.bleed.reduce((s, b) => s + b.dps, 0);
    if (dps > 0) {
      state.dummyHp = Math.max(0, state.dummyHp - dps);
      const dp = dummyPos();
      spawnParticles(dp.x, dp.y + 40, 2, '#e05252', 40, 400);
    }
    state.bleed = state.bleed.filter(b => b.until > t);
    if (state.dummyHp <= 0 && !state.dummyDead) dummyDeath();
    updateBars();
  }
  dummyTick(t);
  renderBuffs();
  updateBars();
  updateSkillbarCds();
}, 200);

/* ═══════════════ ПРОКАСТЫ ═══════════════ */

const comboTraining = { active: false, combo: null, idx: 0, start: 0, errors: 0, stepTimes: [], stance: 'katana' };
const BEST = JSON.parse(localStorage.getItem('kez_best') || '{}');

function comboCard(c) {
  const reqChips = [];
  if (c.req.aghs) reqChips.push('<span class="req-chip aghs">Аганим</span>');
  if (c.req.shard) reqChips.push('<span class="req-chip shard">Шард</span>');
  const best = BEST[c.id];
  return `
  <div class="combo-card ${c.req.aghs ? 'aghs' : c.req.shard ? 'shard' : 'basic'}">
    <div class="combo-head">
      <span class="combo-name">${c.name}</span>${reqChips.join('')}
    </div>
    <div class="combo-steps">
      ${c.steps.map(s => {
        const cls = s.stance === 'switch' ? 'switch' : s.stance;
        const label = s.key === 'D' ? 'Смена' : ABIL[s.stance][s.key].name;
        return `<span class="step-chip ${cls}"><span class="sk">${s.key}</span>${label}</span>`;
      }).join('<span class="step-arrow">→</span>')}
    </div>
    <p class="combo-desc">${c.desc}</p>
    <div class="combo-score-line">
      <span class="best-score">Рекорд: ${best ? `<b>${best.grade}</b> (${best.time.toFixed(1)}с)` : '<b>—</b>'}</span>
      <button class="play-btn" data-combo="${c.id}">Тренировать</button>
    </div>
  </div>`;
}
function renderCombos() {
  $('#comboList').innerHTML = COMBOS.map(comboCard).join('');
  $$('.play-btn').forEach(b => b.addEventListener('click', () => startComboTraining(b.dataset.combo)));
}

function startComboTraining(id) {
  const c = COMBOS.find(x => x.id === id);
  if (!c) return;
  /* включаем нужные предметы */
  let changed = [];
  if (c.req.aghs && !state.aghs) { state.aghs = true; changed.push('Aghanim\'s Scepter'); }
  if (c.req.shard && !state.shard) { state.shard = true; changed.push('Aghanim\'s Shard'); }
  renderToggles();
  if (changed.length) toast('Включено: ' + changed.join(', '), 'gold');
  comboTraining.active = true;
  comboTraining.combo = c;
  comboTraining.idx = 0;
  comboTraining.errors = 0;
  comboTraining.stepTimes = [];
  comboTraining.start = now();
  comboTraining.lastStep = now();
  comboTraining.stance = c.steps[0].stance === 'switch' ? 'katana' : c.steps[0].stance;
  $('#comboList').classList.add('hidden');
  renderComboPlay();
}
function renderComboPlay() {
  const c = comboTraining.combo;
  const area = $('#comboPlayArea');
  area.classList.remove('hidden');
  area.innerHTML = `
    <div class="cp-top">
      <span class="cp-title">${c.name}</span>
      <span class="cp-errors">Ошибки: ${comboTraining.errors}</span>
      <span class="chip ${comboTraining.stance === 'katana' ? 'katana' : 'sai'}">Стойка: ${comboTraining.stance === 'katana' ? 'Катана' : 'Саи'}</span>
      <span class="cp-timer" id="cpTimer">0.0с</span>
      <button class="btn ghost" id="cpAbort">Остановить</button>
    </div>
    <div class="cp-steps" id="cpSteps">
      ${c.steps.map((s, i) => {
        const cls = s.stance === 'switch' ? 'switch' : s.stance;
        const label = s.key === 'D' ? 'Смена стойки' : ABIL[s.stance][s.key].name;
        const stLabel = s.stance === 'switch' ? 'любая' : s.stance === 'katana' ? 'катана' : 'саи';
        return `<div class="cp-step ${cls} ${i < comboTraining.idx ? 'done' : ''} ${i === comboTraining.idx ? 'current' : ''}">
          <span class="sk">${s.key}</span><span class="sn">${label}</span><span class="st">${stLabel}</span>
        </div>`;
      }).join('')}
    </div>
    <div class="cp-actions">
      <span style="color:var(--muted);font-size:12.5px">Жми клавиши: Q W E R · D — смена стойки</span>
    </div>`;
  $('#cpAbort').addEventListener('click', stopComboTraining);
  $('#cpTimer').textContent = '0.0с';
}

function comboKey(key) {
  const c = comboTraining.combo;
  const step = c.steps[comboTraining.idx];
  const stanceOk = step.stance === 'switch' ? true : (comboTraining.stance === step.stance);
  if (key === step.key && stanceOk) {
    comboTraining.stepTimes.push((now() - comboTraining.lastStep) / 1000);
    comboTraining.lastStep = now();
    comboTraining.idx++;
    if (step.stance === 'switch') comboTraining.stance = comboTraining.stance === 'katana' ? 'sai' : 'katana';
    renderComboPlay();
    if (comboTraining.idx >= c.steps.length) finishComboTraining();
  } else {
    comboTraining.errors++;
    const want = step.stance === 'switch' ? 'D' : `${step.key} в стойке ${step.stance === 'katana' ? 'Катана' : 'Саи'}`;
    toast(`Нужно: ${want}. Сейчас: ${key}`, 'bad');
    renderComboPlay();
  }
}
function finishComboTraining() {
  const c = comboTraining.combo;
  const total = (now() - comboTraining.start) / 1000;
  const avg = comboTraining.stepTimes.length ? comboTraining.stepTimes.reduce((a, b) => a + b, 0) / comboTraining.stepTimes.length : total / c.steps.length;
  let grade;
  if (comboTraining.errors === 0 && avg <= 0.7) grade = 'S';
  else if (comboTraining.errors <= 1 && avg <= 1.1) grade = 'A';
  else if (comboTraining.errors <= 3 && avg <= 1.7) grade = 'B';
  else grade = 'C';
  const prev = BEST[c.id];
  if (!prev || gradeRank(grade) > gradeRank(prev.grade) || (grade === prev.grade && total < prev.time)) {
    BEST[c.id] = { grade, time: total };
    localStorage.setItem('kez_best', JSON.stringify(BEST));
  }
  const area = $('#comboPlayArea');
  area.innerHTML = `
    <div class="cp-top">
      <span class="cp-title">${c.name} — результат</span>
    </div>
    <div class="cp-result">
      <div class="cp-grade ${grade === 'C' ? 'bad' : ''}">${grade}</div>
      <div class="cp-stats">
        <span class="cp-stat">Время: <b>${total.toFixed(1)}с</b></span>
        <span class="cp-stat">Средний шаг: <b>${avg.toFixed(2)}с</b></span>
        <span class="cp-stat">Ошибки: <b>${comboTraining.errors}</b></span>
      </div>
      <div class="cp-actions">
        <button class="play-btn" id="cpAgain">Ещё раз</button>
        <button class="btn ghost" id="cpBack">К списку</button>
      </div>
    </div>`;
  $('#cpAgain').addEventListener('click', () => startComboTraining(c.id));
  $('#cpBack').addEventListener('click', stopComboTraining);
  comboTraining.active = false;
}
function gradeRank(g) { return { S: 4, A: 3, B: 2, C: 1 }[g] || 0; }
function stopComboTraining() {
  comboTraining.active = false;
  $('#comboPlayArea').classList.add('hidden');
  $('#comboList').classList.remove('hidden');
  renderCombos();
}

/* ═══════════════ ТЕСТ ═══════════════ */

let quizState = null, quizStarted = false;
function renderQuizStart() {
  $('#quizBox').innerHTML = `
    <div class="quiz-start panel">
      <div style="font-size:52px">${svg('ic-switch')}</div>
      <h3 style="font-family:var(--font-disp);font-size:20px;margin-top:8px">Готов проверить себя?</h3>
      <p>10 случайных вопросов: способности, стойки, цифры и эффекты Аганима.<br>Учитываются знания «с предметами и без».</p>
      <button class="play-btn" id="quizGo" style="font-size:15px;padding:13px 30px">Начать тест</button>
    </div>`;
  $('#quizGo').addEventListener('click', startQuiz);
}
function startQuiz() {
  const pool = [...QUIZ].sort(() => Math.random() - 0.5).slice(0, 10);
  quizState = { pool, idx: 0, correct: 0, wrong: [] };
  quizStarted = true;
  renderQuizQuestion();
}
function renderQuizQuestion() {
  const s = quizState;
  const q = s.pool[s.idx];
  $('#quizBox').innerHTML = `
    <div class="panel" style="padding:24px">
      <div class="quiz-progress">
        <span class="quiz-count">Вопрос ${s.idx + 1} / ${s.pool.length}</span>
        <div class="bar"><i style="width:${s.idx / s.pool.length * 100}%"></i></div>
        <span class="quiz-count">Верно: ${s.correct}</span>
      </div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options">
        ${q.o.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join('')}
      </div>
      <div class="quiz-explain hidden" id="quizExplain"></div>
      <div class="cp-actions hidden" id="quizNextWrap">
        <button class="play-btn" id="quizNext">${s.idx + 1 < s.pool.length ? 'Дальше' : 'Результаты'}</button>
      </div>
    </div>`;
  $$('.quiz-opt').forEach(b => b.addEventListener('click', () => answerQuiz(+b.dataset.i)));
}
function answerQuiz(i) {
  const s = quizState;
  const q = s.pool[s.idx];
  const opts = $$('.quiz-opt');
  opts.forEach(b => b.disabled = true);
  opts[q.c].classList.add('correct');
  const explain = $('#quizExplain');
  explain.classList.remove('hidden');
  if (i === q.c) {
    s.correct++;
    explain.textContent = '✓ Верно! ' + q.ex;
  } else {
    opts[i].classList.add('wrong');
    s.wrong.push({ q: q.q, right: q.o[q.c], yours: q.o[i] });
    explain.textContent = '✗ Неверно. ' + q.ex;
  }
  $('#quizNextWrap').classList.remove('hidden');
  $('#quizNext').addEventListener('click', () => {
    s.idx++;
    if (s.idx < s.pool.length) renderQuizQuestion();
    else renderQuizResults();
  });
}
function renderQuizResults() {
  const s = quizState;
  const pct = s.correct / s.pool.length * 100;
  let grade;
  if (pct >= 90) grade = 'S';
  else if (pct >= 75) grade = 'A';
  else if (pct >= 55) grade = 'B';
  else grade = 'C';
  $('#quizBox').innerHTML = `
    <div class="quiz-results panel">
      <div class="quiz-grade ${grade === 'C' ? 'bad' : ''}">${grade}</div>
      <div class="quiz-score-num">${s.correct} из ${s.pool.length} · ${Math.round(pct)}%</div>
      ${s.wrong.length ? `<div class="quiz-review">
        ${s.wrong.map(w => `<div class="review-item bad"><span class="rq">${w.q}</span><br>Твой ответ: <span class="rw">${w.yours}</span><br>Правильно: <span class="ra">${w.right}</span></div>`).join('')}
      </div>` : '<p style="color:var(--good);font-size:15px;margin-bottom:18px">Идеально! Все ответы верные.</p>'}
      <button class="play-btn" id="quizRetry" style="font-size:14px;padding:12px 26px">Пройти ещё раз</button>
    </div>`;
  $('#quizRetry').addEventListener('click', startQuiz);
}

/* ═══════════════ ИНИЦИАЛИЗАЦИЯ ═══════════════ */

renderToggles();
renderLearn();
renderCombos();
renderQuizStart();
renderHints();
resetArena();
