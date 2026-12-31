// Цены за одну прядь используются в карточках и в калькуляторе.
const STRAND_RATES = { extension: 35, capsule: 10, correction: 50, removal: 10 };

// Единый прайс для главной и страницы услуг. Номер соответствует файлу service_N.jpg.
const STUDIO_SERVICES = [
  {
    id: 1,
    title: 'Окрашивание волос',
    price: '3 500–20 000 ₽',
    description: 'Подготовка волос перед наращиванием.',
    alt: 'Кисти с краской для волос'
  },
  {
    id: 2,
    title: 'Повторение рисунка волос для наращивания',
    price: '500 ₽',
    description: 'Повторение рисунка волос для наращивания под окрашивание волос клиента. Например: айртач, мелирование.',
    alt: 'Светлые пряди с плавным переходом от тёмных корней'
  },
  {
    id: 3,
    title: 'Окрашивание среза',
    price: '1 000–3 000 ₽',
    description: 'Окрашивание среза перед наращиванием волос. Омбре, полностью срез.',
    alt: 'Три оттенка краски для волос'
  },
  {
    id: 4,
    title: 'Коррекция наращенных волос',
    price: `${STRAND_RATES.correction} ₽`,
    description: 'В стоимость входит снятие наращенных волос, перекапсуляция и наращивание.',
    alt: 'Срез волос, ножницы и щипцы для коррекции'
  },
  {
    id: 5,
    title: 'Снятие волос',
    price: `${STRAND_RATES.removal} ₽`,
    description: 'Цена без последующего наращивания.',
    alt: 'Прядь волос и щётка'
  },
  {
    id: 6,
    title: 'Капсуляция волос',
    price: `${STRAND_RATES.capsule} ₽`,
    description: 'Капсуляция среза, капсуляция сформированных прядей.',
    alt: 'Срезы волос разных оттенков и гранулы кератина'
  },
  {
    id: 7,
    title: 'Наращивание волос',
    price: `${STRAND_RATES.extension} ₽`,
    description: 'Наращивание волос за одну прядь, капсуляция оплачивается дополнительно.',
    alt: 'Щипцы для капсульного наращивания'
  }
];

function setupStrandCalculator() {
  const section = document.getElementById('strand-calculator');
  if (!section) return;
  const { extension, capsule, correction, removal } = STRAND_RATES;
  const types = [
    { title: 'Наращивание', rate: extension },
    { title: 'Наращивание + капсуляция', rate: extension + capsule },
    { title: 'Коррекция', rate: correction },
    { title: 'Снятие', rate: removal }
  ];
  const choices = section.querySelector('#strandTypes');
  const range = section.querySelector('#strandRange');
  const count = section.querySelector('#strandCount');
  const formula = section.querySelector('#strandFormula');
  const total = section.querySelector('#strandTotal');
  const request = section.querySelector('#strandRequest');
  const format = new Intl.NumberFormat('ru-RU');

  choices.insertAdjacentHTML('beforeend', types.map(({ title, rate }, i) => `
    <label>
      <input type="radio" name="strandType" value="${i}" ${i === 0 ? 'checked' : ''}>
      <span>${title}</span>
      <strong>${rate} ₽/прядь</strong>
    </label>`).join(''));

  function update() {
    const { title, rate } = types[choices.querySelector('input:checked').value];
    const quantity = range.valueAsNumber;
    count.value = quantity;
    range.setAttribute('aria-valuetext', `${quantity} прядей`);
    range.style.setProperty('--progress', `${100 * (quantity - range.min) / (range.max - range.min)}%`);
    formula.textContent = `${quantity} прядей × ${rate} ₽`;
    total.value = `${format.format(quantity * rate)} ₽`;
    request.dataset.requestSubject = title;
    request.dataset.requestNote = `${formula.textContent} = ${total.value}.`;
  }
  choices.addEventListener('change', update);
  range.addEventListener('input', update);
  update();
}

setupStrandCalculator();
