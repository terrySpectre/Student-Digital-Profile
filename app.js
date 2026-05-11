/* =============================================
   ЦПС · ПМ-ПУ СПбГУ — ЛОГИКА И ДАННЫЕ
============================================= */

// ================================================
// ДАННЫЕ: ГРУППЫ (с кураторами)
// ================================================
const GROUPS_DB = [
  { id:'24.Б10-пми1', year:1, level:'Бакалавриат', program:'Прикладная математика и информатика', count:22, curator:{ name:'Копылов Максим', group:'23.Б10-пми', yearLabel:'2 курс' } },
  { id:'24.Б10-пми2', year:1, level:'Бакалавриат', program:'Прикладная математика и информатика', count:21, curator:{ name:'Морозова Юлия', group:'23.Б10-пми', yearLabel:'2 курс' } },
  { id:'23.Б10-пми', year:2, level:'Бакалавриат', program:'Прикладная математика и информатика', count:24, curator:{ name:'Краснов Алексей', group:'22.Б10-пми1', yearLabel:'3 курс' } },
  { id:'23.Б11-фи',  year:2, level:'Бакалавриат', program:'Фундаментальная информатика и ИТ',    count:20, curator:{ name:'Ларина Вероника', group:'22.Б11-фи', yearLabel:'3 курс' } },
  { id:'22.Б10-пми1',year:3, level:'Бакалавриат', program:'Прикладная математика и информатика', count:23, curator:{ name:'Захаров Роман', group:'21.Б10-пми', yearLabel:'4 курс' } },
  { id:'22.Б10-пми2',year:3, level:'Бакалавриат', program:'Прикладная математика и информатика', count:22, curator:{ name:'Стрелкова Алина', group:'21.Б10-пми', yearLabel:'4 курс' } },
  { id:'22.Б11-фи',  year:3, level:'Бакалавриат', program:'Фундаментальная информатика и ИТ',    count:19, curator:{ name:'Киселёва Галина', group:'21.Б10-пми', yearLabel:'4 курс' } },
  { id:'21.Б10-пми', year:4, level:'Бакалавриат', program:'Прикладная математика и информатика', count:21, curator:{ name:'Павлов Андрей', group:'22.М01-пми', yearLabel:'Маг. 2' } },
  { id:'22.М01-пми', year:2, level:'Магистратура', program:'Прикладная математика и информатика', count:14, curator:null },
  { id:'23.М01-пми', year:1, level:'Магистратура', program:'Прикладная математика и информатика', count:16, curator:null },
];

// ================================================
// ДАННЫЕ: СТУДЕНТЫ
// ================================================
const STUDENTS_DB = [
  // --- 22.Б10-пми1 (3 курс) ---
  { initials:'АК', color:'v1', name:'Краснов Алексей',    group:'22.Б10-пми1', year:'3 курс', status:'открыт к предложениям',   gpa:4.6, skills:['Python','Machine Learning','SQL','NumPy','Git'],          curatorOf:'23.Б10-пми' },
  { initials:'АБ', color:'v2', name:'Белякова Анна',      group:'22.Б10-пми1', year:'3 курс', status:'открыта к предложениям',  gpa:4.8, skills:['R','Статистика','Python','SciPy','LaTeX'],                 curatorOf:null },
  { initials:'МС', color:'v3', name:'Соколов Михаил',     group:'22.Б10-пми1', year:'3 курс', status:'открыт к предложениям',   gpa:4.4, skills:['C++','Алгоритмы','OpenMP','CMake'],                        curatorOf:null },
  { initials:'ДВ', color:'v4', name:'Волкова Дарья',      group:'22.Б10-пми1', year:'3 курс', status:'ищет стажировку',         gpa:4.7, skills:['Java','Spring Boot','PostgreSQL','REST API'],               curatorOf:null },
  { initials:'ИТ', color:'v1', name:'Тихомиров Иван',     group:'22.Б10-пми1', year:'3 курс', status:'открыт к предложениям',   gpa:4.5, skills:['Go','React Native','Swift','Docker'],                      curatorOf:null },
  { initials:'ЕФ', color:'v2', name:'Фёдорова Екатерина', group:'22.Б10-пми1', year:'3 курс', status:'открыта к предложениям',  gpa:4.9, skills:['Deep Learning','PyTorch','CV','Python'],                   curatorOf:null },
  { initials:'АЗ', color:'v3', name:'Зайцев Артём',       group:'22.Б10-пми1', year:'3 курс', status:'ищет практику',           gpa:4.3, skills:['Django','React','JavaScript','PostgreSQL'],                 curatorOf:null },
  { initials:'ПС', color:'v4', name:'Смирнова Полина',    group:'22.Б10-пми1', year:'3 курс', status:'открыта к предложениям',  gpa:4.5, skills:['DevOps','Kubernetes','Docker','CI/CD'],                    curatorOf:null },
  // --- 22.Б10-пми2 (3 курс) ---
  { initials:'НО', color:'v1', name:'Орлов Никита',        group:'22.Б10-пми2', year:'3 курс', status:'открыт к предложениям',  gpa:4.3, skills:['Rust','Systems Programming','Linux','C'],                   curatorOf:null },
  { initials:'КН', color:'v2', name:'Новикова Ксения',     group:'22.Б10-пми2', year:'3 курс', status:'открыта к предложениям', gpa:4.6, skills:['Node.js','PostgreSQL','Redis','TypeScript'],                curatorOf:null },
  { initials:'РТ', color:'v3', name:'Туманов Роман',       group:'22.Б10-пми2', year:'3 курс', status:'открыт к предложениям',  gpa:4.1, skills:['Python','Django','HTML/CSS','SQLite'],                     curatorOf:null },
  { initials:'ВА', color:'v4', name:'Антонова Виктория',   group:'22.Б10-пми2', year:'3 курс', status:'ищет стажировку',        gpa:4.4, skills:['Data Analysis','Power BI','Excel','SQL'],                   curatorOf:null },
  // --- 22.Б11-фи (3 курс) ---
  { initials:'СГ', color:'v1', name:'Громов Сергей',       group:'22.Б11-фи', year:'3 курс', status:'открыт к предложениям',    gpa:4.7, skills:['Haskell','Formal Methods','Coq','Type Theory'],             curatorOf:null },
  { initials:'ВЛ', color:'v2', name:'Ларина Вероника',     group:'22.Б11-фи', year:'3 курс', status:'открыта к предложениям',   gpa:4.4, skills:['Computer Vision','OpenCV','PyTorch','NumPy'],              curatorOf:'23.Б11-фи' },
  { initials:'ДМ', color:'v3', name:'Мирошников Дмитрий',  group:'22.Б11-фи', year:'3 курс', status:'ищет практику',            gpa:4.2, skills:['Java','Алгоритмы','Competitive Programming'],              curatorOf:null },
  // --- 21.Б10-пми (4 курс) ---
  { initials:'АС', color:'v4', name:'Стрелкова Алина',     group:'21.Б10-пми', year:'4 курс', status:'ищет работу',             gpa:4.8, skills:['Optimization','MATLAB','Python','SciPy','Research'],        curatorOf:'22.Б10-пми2' },
  { initials:'РЗ', color:'v1', name:'Захаров Роман',        group:'21.Б10-пми', year:'4 курс', status:'ищет работу',             gpa:4.5, skills:['Game Theory','Python','Mathematical Modeling','LaTeX'],     curatorOf:'22.Б10-пми1' },
  { initials:'ГК', color:'v2', name:'Киселёва Галина',      group:'21.Б10-пми', year:'4 курс', status:'открыта к предложениям',  gpa:4.6, skills:['Statistics','R','SPSS','Data Mining'],                     curatorOf:'22.Б11-фи' },
  // --- 23.Б10-пми (2 курс) ---
  { initials:'МК', color:'v3', name:'Копылов Максим',      group:'23.Б10-пми', year:'2 курс', status:'открыт к предложениям',    gpa:4.2, skills:['C/C++','Linux','Low-level Programming'],                   curatorOf:'24.Б10-пми1' },
  { initials:'ЮМ', color:'v4', name:'Морозова Юлия',       group:'23.Б10-пми', year:'2 курс', status:'открыта к предложениям',   gpa:4.6, skills:['Python','SQL','Pandas','Matplotlib'],                     curatorOf:'24.Б10-пми2' },
  { initials:'АА', color:'v1', name:'Авдеев Александр',    group:'23.Б10-пми', year:'2 курс', status:'открыт к предложениям',    gpa:4.0, skills:['C++','Дискретная математика','Programming'],              curatorOf:null },
  // --- 23.Б11-фи (2 курс) ---
  { initials:'АК2',color:'v2', name:'Козлова Арина',        group:'23.Б11-фи', year:'2 курс', status:'открыта к предложениям',   gpa:4.4, skills:['Haskell','Логика','Теория типов'],                         curatorOf:null },
  { initials:'ПН', color:'v3', name:'Нечаев Пётр',          group:'23.Б11-фи', year:'2 курс', status:'открыт к предложениям',    gpa:4.2, skills:['Java','Дискретная математика','Алгебра'],                  curatorOf:null },
  // --- 24.Б10-пми1 (1 курс) ---
  { initials:'ЕЛ', color:'v4', name:'Лебедев Егор',         group:'24.Б10-пми1', year:'1 курс', status:'не ищет',               gpa:4.5, skills:['Python','Математика'],                                      curatorOf:null },
  { initials:'МН', color:'v1', name:'Никифорова Мария',     group:'24.Б10-пми1', year:'1 курс', status:'не ищет',               gpa:4.8, skills:['Математика','Программирование'],                           curatorOf:null },
  { initials:'ГР', color:'v2', name:'Романов Глеб',          group:'24.Б10-пми1', year:'1 курс', status:'не ищет',               gpa:4.3, skills:['C++','Алгоритмы (основы)'],                               curatorOf:null },
  { initials:'АГ', color:'v3', name:'Горбунова Алиса',       group:'24.Б10-пми1', year:'1 курс', status:'не ищет',               gpa:4.6, skills:['Python','Статистика (основы)'],                           curatorOf:null },
  // --- 24.Б10-пми2 (1 курс) ---
  { initials:'ТФ', color:'v4', name:'Фомин Тимур',           group:'24.Б10-пми2', year:'1 курс', status:'не ищет',               gpa:4.6, skills:['Java','Математика'],                                       curatorOf:null },
  { initials:'АХ', color:'v1', name:'Харитонова Анастасия', group:'24.Б10-пми2', year:'1 курс', status:'не ищет',               gpa:4.4, skills:['Python','LaTeX'],                                           curatorOf:null },
  { initials:'КШ', color:'v2', name:'Шестакова Кира',        group:'24.Б10-пми2', year:'1 курс', status:'не ищет',               gpa:4.7, skills:['Математика','C'],                                          curatorOf:null },
  // --- 22.М01-пми (Маг. 2) ---
  { initials:'АП', color:'v3', name:'Павлов Андрей',          group:'22.М01-пми', year:'Маг. 2', status:'ищет работу',            gpa:4.9, skills:['NLP','Transformers','BERT','Python','Research'],            curatorOf:'21.Б10-пми' },
  { initials:'НК', color:'v4', name:'Куликова Наталья',       group:'22.М01-пми', year:'Маг. 2', status:'ищет работу',            gpa:5.0, skills:['Numerical Methods','C++','MATLAB','Scientific Computing'],  curatorOf:null },
  // --- 23.М01-пми (Маг. 1) ---
  { initials:'ИБ', color:'v1', name:'Борисов Илья',           group:'23.М01-пми', year:'Маг. 1', status:'открыт к предложениям', gpa:4.7, skills:['Stochastic Processes','Finance Math','Python','R'],          curatorOf:null },
];

// ================================================
// ДАННЫЕ: ПРОЕКТНЫЕ ГРУППЫ
// ================================================
const PROJECTS_DB = [
  {
    id:1, status:'active', semester:'5–6 сем.',
    title:'Прогнозирование временных рядов методами машинного обучения',
    area:'Data Science', supervisor:'Круглов В.Н.',
    desc:'Разработка ансамблевых методов прогнозирования финансовых и метеорологических временных рядов. Сравнение LSTM, Prophet и классических методов ARIMA.',
    members:[
      { name:'Краснов Алексей',    group:'22.Б10-пми1', role:'Руководитель',        initials:'АК', color:'v1', lead:true },
      { name:'Белякова Анна',      group:'22.Б10-пми1', role:'Аналитик данных',     initials:'АБ', color:'v2', lead:false },
      { name:'Орлов Никита',       group:'22.Б10-пми2', role:'Разработчик моделей', initials:'НО', color:'v1', lead:false },
      { name:'Громов Сергей',      group:'22.Б11-фи',   role:'Инженер данных',      initials:'СГ', color:'v1', lead:false },
    ]
  },
  {
    id:2, status:'finished', semester:'4–5 сем.',
    title:'Игровые модели конкуренции на олигополистическом рынке',
    area:'Математическое моделирование', supervisor:'Круглов В.Н.',
    desc:'Формализация задачи конкуренции нескольких агентов в рамках теории игр. Нахождение равновесий по Нэшу и анализ устойчивости стратегий.',
    members:[
      { name:'Захаров Роман',      group:'21.Б10-пми',  role:'Руководитель',             initials:'РЗ', color:'v1', lead:true  },
      { name:'Стрелкова Алина',    group:'21.Б10-пми',  role:'Математическая постановка', initials:'АС', color:'v4', lead:false },
      { name:'Краснов Алексей',    group:'22.Б10-пми1', role:'Программная реализация',   initials:'АК', color:'v1', lead:false },
      { name:'Куликова Наталья',   group:'22.М01-пми',  role:'Научная экспертиза',        initials:'НК', color:'v4', lead:false },
    ]
  },
  {
    id:3, status:'active', semester:'5–6 сем.',
    title:'Мобильное приложение-ассистент для студентов ПМ-ПУ',
    area:'Разработка программного обеспечения', supervisor:'Степанов Р.М.',
    desc:'Кросс-платформенное мобильное приложение с расписанием, уведомлениями и доступом к учебным материалам. Интеграция с ЦПС.',
    members:[
      { name:'Тихомиров Иван',     group:'22.Б10-пми1', role:'Тимлид / iOS',     initials:'ИТ', color:'v1', lead:true  },
      { name:'Фёдорова Екатерина', group:'22.Б10-пми1', role:'ML-функции',       initials:'ЕФ', color:'v2', lead:false },
      { name:'Новикова Ксения',    group:'22.Б10-пми2', role:'Backend (Node.js)',initials:'КН', color:'v2', lead:false },
      { name:'Ларина Вероника',    group:'22.Б11-фи',   role:'UX/UI дизайн',    initials:'ВЛ', color:'v2', lead:false },
      { name:'Копылов Максим',     group:'23.Б10-пми',  role:'Тестирование/QA', initials:'МК', color:'v3', lead:false },
    ]
  },
  {
    id:4, status:'active', semester:'6 сем.',
    title:'Оптимизация учебного расписания методами теории игр',
    area:'Прикладная математика', supervisor:'Кириллова И.С.',
    desc:'Задача составления расписания формализуется как кооперативная игра. Алгоритм поиска оптимального расписания по критериям Парето.',
    members:[
      { name:'Соколов Михаил',  group:'22.Б10-пми1', role:'Руководитель',              initials:'МС', color:'v3', lead:true  },
      { name:'Волкова Дарья',   group:'22.Б10-пми1', role:'Математическая постановка', initials:'ДВ', color:'v4', lead:false },
      { name:'Громов Сергей',   group:'22.Б11-фи',   role:'Алгоритмическая часть',     initials:'СГ', color:'v1', lead:false },
    ]
  },
  {
    id:5, status:'active', semester:'5–6 сем.',
    title:'Нейросетевая классификация ЭКГ-сигналов',
    area:'Data Science / Биомедицина', supervisor:'Воронова Е.В.',
    desc:'Применение сверточных нейронных сетей для автоматической диагностики аритмий по данным ЭКГ. Датасет PhysioNet MIT-BIH.',
    members:[
      { name:'Белякова Анна',      group:'22.Б10-пми1', role:'Руководитель / ML',       initials:'АБ', color:'v2', lead:true  },
      { name:'Фёдорова Екатерина', group:'22.Б10-пми1', role:'Архитектура нейросети',   initials:'ЕФ', color:'v2', lead:false },
      { name:'Ларина Вероника',    group:'22.Б11-фи',   role:'Предобработка данных',    initials:'ВЛ', color:'v2', lead:false },
      { name:'Павлов Андрей',      group:'22.М01-пми',  role:'Интерпретация / публ.',   initials:'АП', color:'v3', lead:false },
      { name:'Мирошников Дмитрий', group:'22.Б11-фи',   role:'Инфраструктура/DevOps',  initials:'ДМ', color:'v3', lead:false },
      { name:'Морозова Юлия',      group:'23.Б10-пми',  role:'Сбор и разметка данных', initials:'ЮМ', color:'v4', lead:false },
    ]
  },
];

// ================================================
// ДАННЫЕ: АКТИВИЗМ
// ================================================
const ACTIVISM_DATA = {
  orgs:[
    { name:'Студенческий совет ПМ-ПУ', role:'Председатель учебной комиссии', since:'сентябрь 2023', desc:'Организация взаимодействия с деканатом по вопросам учебного процесса, защита интересов студентов, сбор предложений по расписанию и аттестациям.', icon:'ti-users', iconClass:'blue' },
    { name:'Культурно-массовый сектор',  role:'Организатор мероприятий',        since:'октябрь 2022',  desc:'Подготовка и проведение факультетских вечеров, тематических событий, координация команды ПМ-ПУ на Студвесне СПбГУ.', icon:'ti-confetti', iconClass:'purple' },
    { name:'Программа «Менторство»',     role:'Ментор первокурсников',          since:'сентябрь 2024', desc:'Куратор академической группы 23.Б10-пми: помощь в адаптации, знакомство с учебным процессом и жизнью факультета.', icon:'ti-user-star', iconClass:'green' },
    { name:'Научный кружок оптимизации', role:'Участник',                       since:'февраль 2023',  desc:'Еженедельные семинары по методам оптимизации и теории игр, презентация собственных исследований, разбор актуальных статей.', icon:'ti-math-function', iconClass:'gold' },
  ],
  events:[
    { date:'20 февраля 2025', title:'День открытых дверей ПМ-ПУ', org:'Культмасс', type:'culture', typeLabel:'Культмасс' },
    { date:'25 января 2025',  title:'Заседание студсовета (итоги сессии)', org:'Студсовет ПМ-ПУ', type:'council', typeLabel:'Студсовет' },
    { date:'20 декабря 2024', title:'Новогодний вечер факультета (ведущий)', org:'Культмасс', type:'culture', typeLabel:'Культмасс' },
    { date:'25 ноября 2024',  title:'Конкурс «Лучший студент ПМ-ПУ» — финалист', org:'Деканат ПМ-ПУ', type:'science', typeLabel:'Достижение' },
    { date:'5 октября 2024',  title:'Адаптационный лагерь — куратор группы 23.Б10-пми', org:'Менторство', type:'mentor', typeLabel:'Менторство' },
    { date:'15 сентября 2024','title':'Посвящение первокурсников ПМ-ПУ', org:'Культмасс + Менторство', type:'culture', typeLabel:'Культмасс' },
    { date:'16 мая 2024',     title:'Студенческая весна СПбГУ — координатор команды', org:'Культмасс', type:'culture', typeLabel:'Культмасс' },
    { date:'14 марта 2024',   title:'Встреча студсовета с деканатом', org:'Студсовет ПМ-ПУ', type:'council', typeLabel:'Студсовет' },
    { date:'14 февраля 2024', title:'Valentine\'s Day Party ПМ-ПУ (организатор)', org:'Культмасс', type:'culture', typeLabel:'Культмасс' },
    { date:'25 ноября 2023',  title:'Первый курсовой вечер 22.Б10-пми1 (организатор)', org:'Культмасс', type:'culture', typeLabel:'Культмасс' },
    { date:'14 октября 2023', title:'Чемпионат ПМ-ПУ по шахматам — 2 место', org:'Спортивный сектор', type:'sport', typeLabel:'Спорт' },
    { date:'5 сентября 2023', title:'Начало работы в студсовете ПМ-ПУ', org:'Студсовет ПМ-ПУ', type:'council', typeLabel:'Студсовет' },
  ]
};

// ================================================
// ДАННЫЕ: ЖУРНАЛ ПРЕПОДАВАТЕЛЯ
// ================================================
const GRADEBOOK_DATA = [
  {
    id:'tg22pmi1', name:'Теория игр', group:'22.Б10-пми1', semester:'5 семестр',
    students:[
      { name:'Белякова Анна',      hw:10, cont:9,  exam:18 },
      { name:'Волкова Дарья',      hw:9,  cont:10, exam:18 },
      { name:'Зайцев Артём',       hw:7,  cont:8,  exam:13 },
      { name:'Краснов Алексей',    hw:10, cont:9,  exam:19 },
      { name:'Смирнова Полина',    hw:8,  cont:9,  exam:15 },
      { name:'Соколов Михаил',     hw:9,  cont:8,  exam:18 },
      { name:'Тихомиров Иван',     hw:8,  cont:7,  exam:14 },
      { name:'Фёдорова Екатерина', hw:10, cont:10, exam:20 },
    ]
  },
  {
    id:'mo21pmi', name:'Методы оптимизации', group:'21.Б10-пми', semester:'7 семестр',
    students:[
      { name:'Захаров Роман',   hw:8,  cont:9,  exam:18 },
      { name:'Киселёва Галина', hw:9,  cont:8,  exam:16 },
      { name:'Стрелкова Алина', hw:10, cont:10, exam:20 },
    ]
  },
  {
    id:'io22m01', name:'Исследование операций', group:'22.М01-пми', semester:'3 семестр',
    students:[
      { name:'Борисов Илья',      hw:9,  cont:9,  exam:18 },
      { name:'Куликова Наталья',  hw:10, cont:10, exam:20 },
      { name:'Павлов Андрей',     hw:9,  cont:10, exam:19 },
    ]
  },
];

// ================================================
// ДАННЫЕ: ОТЗЫВЫ О КУРСАХ ПРЕПОДАВАТЕЛЯ
// ================================================
const TEACHER_REVIEWS = [
  { course:'Теория игр', sem:'5 семестр', stars:5, text:'Один из лучших курсов на факультете. Преподаватель объясняет сложные концепции на реальных примерах, разбирает прикладные задачи. Задания сложные, но очень полезные.', tags:['pos:понятно','pos:практика','Нэш','равновесие'] },
  { course:'Теория игр', sem:'5 семестр', stars:4, text:'Интересный курс, хотя темп высокий. Хотелось бы больше времени на разбор домашних заданий. Консультации всегда открыты — это большой плюс.', tags:['pos:доступен','neg:высокий темп'] },
  { course:'Методы оптимизации', sem:'7 семестр', stars:5, text:'Глубокое погружение в тему. Чувствуется, что преподаватель сам активно занимается исследованиями. Курс помог мне в работе над дипломом.', tags:['pos:научная глубина','pos:актуально','MATLAB'] },
  { course:'Методы оптимизации', sem:'7 семестр', stars:4, text:'Хороший курс, но некоторые лекции немного затянуты. Практическая часть на высоте. Рекомендую тем, кто планирует заниматься исследованиями.', tags:['pos:практика','neg:затянутые лекции'] },
  { course:'Исследование операций', sem:'3 семестр', stars:5, text:'Отличный курс для магистратуры. Охватывает современные методы, есть связь с реальными задачами из области финансовой математики.', tags:['pos:актуально','pos:прикладная польза'] },
];

// ================================================
// СОСТОЯНИЕ
// ================================================
let currentRole = 'student';
let currentModule = 'overview';
let starVal = 0;
let tlExpanded = false;
let searchTimeout = null;
let filteredStudents = [...STUDENTS_DB];

// ================================================
// ПЕРЕКЛЮЧЕНИЕ РОЛИ
// ================================================
function switchRole(role) {
  currentRole = role;

  document.getElementById('btn-role-student').classList.toggle('active', role === 'student');
  document.getElementById('btn-role-teacher').classList.toggle('active', role === 'teacher');

  document.getElementById('student-sidebar').style.display = role === 'student' ? '' : 'none';
  document.getElementById('teacher-sidebar').style.display = role === 'teacher' ? '' : 'none';
  document.getElementById('student-nav').style.display    = role === 'student' ? '' : 'none';
  document.getElementById('teacher-nav').style.display    = role === 'teacher' ? '' : 'none';

  const av = document.getElementById('topbar-avatar');
  if (role === 'teacher') {
    av.textContent = 'ВК'; av.title = 'Круглов Владимир Николаевич'; av.classList.add('teacher');
  } else {
    av.textContent = 'АК'; av.title = 'Краснов Алексей'; av.classList.remove('teacher');
  }

  switchModule(role === 'student' ? 'overview' : 'teacher-overview');
}

// ================================================
// НАВИГАЦИЯ ПО МОДУЛЯМ
// ================================================
function switchModule(name) {
  currentModule = name;
  document.querySelectorAll('.module-view').forEach(v => v.classList.remove('active'));
  const mod = document.getElementById('mod-' + name);
  if (mod) mod.classList.add('active');

  // Топ-навигация
  const nav = document.getElementById(currentRole === 'student' ? 'student-nav' : 'teacher-nav');
  if (nav) nav.querySelectorAll('button').forEach(b => {
    b.classList.toggle('active', b.dataset.mod === name);
  });

  // Боковое меню
  document.querySelectorAll('.sidebar-item').forEach(b => {
    b.classList.toggle('active', b.dataset.mod === name);
  });

  document.querySelector('.main').scrollTop = 0;

  // Ленивая отрисовка
  if (name === 'employer') renderStudents(filteredStudents, 'employer-list');
  if (name === 'activism') renderActivism();
  if (name === 'projects') renderProjects('projects-list');
  if (name === 'teacher-students') renderStudents(STUDENTS_DB, 'teacher-student-list');
  if (name === 'teacher-groups') renderGroups();
  if (name === 'teacher-projects') renderProjects('teacher-projects-list');
  if (name === 'teacher-reviews') renderTeacherReviews();
}

// ================================================
// РЕНДЕР: СТУДЕНТЫ (карточки)
// ================================================
function renderStudents(list, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!list.length) { el.innerHTML = '<p style="color:var(--text3);font-size:13px">Студенты не найдены</p>'; return; }
  el.innerHTML = list.map(s => `
    <article class="student-card" role="button" tabindex="0">
      <div class="mini-avatar ${s.color}">${s.initials}</div>
      <div>
        <div class="sc-name">${s.name}</div>
        <div class="sc-meta">${s.group} · ${s.year} · ${s.status}</div>
        <div class="sc-skills">${s.skills.map(sk => `<span class="skill-tag">${sk}</span>`).join('')}</div>
        ${s.curatorOf ? `<div class="curator-badge"><i class="ti ti-user-star" style="font-size:11px"></i>Куратор гр. ${s.curatorOf}</div>` : ''}
      </div>
      <div class="sc-gpa">
        <div class="sc-gpa-val">${s.gpa.toFixed(1)}</div>
        <div class="sc-gpa-lbl">ср. балл</div>
        <button class="contact-btn" onclick="event.stopPropagation(); showToast('Запрос на контакт отправлен студенту ${s.name.split(' ')[0]}')">Связаться</button>
      </div>
    </article>`).join('');
}

// ================================================
// РЕНДЕР: ПРОЕКТНЫЕ ГРУППЫ
// ================================================
function renderProjects(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PROJECTS_DB.map(p => `
    <div class="proj-card" onclick="openProject(${p.id})">
      <div class="proj-header">
        <div class="proj-title">${p.title}</div>
        <div class="proj-status ${p.status}">${p.status === 'active' ? 'Активный' : 'Завершён'}</div>
      </div>
      <div class="proj-area"><i class="ti ti-flask" style="font-size:11px"></i> ${p.area}</div>
      <div class="proj-desc">${p.desc}</div>
      <div class="proj-members">
        ${p.members.map(m => `<div class="proj-member-av mini-avatar ${m.color}" title="${m.name}: ${m.role}">${m.initials}</div>`).join('')}
        <span class="proj-member-count">${p.members.length} уч.</span>
      </div>
      <div class="proj-footer">
        <span class="proj-semester"><i class="ti ti-calendar" style="font-size:10px"></i> ${p.semester}</span>
        <span class="proj-supervisor">н.р.: ${p.supervisor}</span>
      </div>
    </div>`).join('');
}

// ================================================
// МОДАЛЬНОЕ ОКНО ПРОЕКТА
// ================================================
function openProject(id) {
  const p = PROJECTS_DB.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-area').textContent  = p.area + ' · ' + p.semester + ' · н.р.: ' + p.supervisor;
  document.getElementById('modal-desc').textContent  = p.desc;
  document.getElementById('modal-status').textContent = p.status === 'active' ? 'Активный' : 'Завершён';
  document.getElementById('modal-status').className   = 'proj-status ' + p.status;
  document.getElementById('modal-members').innerHTML  = p.members.map(m => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="mini-avatar ${m.color}" style="width:28px;height:28px;font-size:10px;flex-shrink:0">${m.initials}</div>
          ${m.name}
        </div>
      </td>
      <td><span class="tag" style="font-size:11px">${m.group}</span></td>
      <td><span class="role-badge ${m.lead ? 'lead' : ''}">${m.role}</span></td>
    </tr>`).join('');
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

// ================================================
// РЕНДЕР: АКТИВИЗМ
// ================================================
function renderActivism() {
  const orgEl = document.getElementById('activism-orgs');
  if (orgEl && !orgEl.dataset.rendered) {
    orgEl.dataset.rendered = '1';
    const iconColors = { blue:'background:var(--blue-bg);color:var(--blue)', purple:'background:var(--purple-bg);color:var(--purple)', green:'background:var(--green-bg);color:var(--green)', gold:'background:var(--gold-bg);color:var(--gold)' };
    orgEl.innerHTML = ACTIVISM_DATA.orgs.map(o => `
      <div class="org-card">
        <div class="org-header">
          <div class="org-icon" style="${iconColors[o.iconClass]}"><i class="ti ${o.icon}"></i></div>
          <div>
            <div class="org-name">${o.name}</div>
            <div class="org-role">${o.role}</div>
            <div class="org-since">с ${o.since}</div>
          </div>
        </div>
        <div class="org-desc">${o.desc}</div>
      </div>`).join('');
  }

  const tlEl = document.getElementById('activism-timeline');
  if (tlEl && !tlEl.dataset.rendered) {
    tlEl.dataset.rendered = '1';
    tlEl.innerHTML = ACTIVISM_DATA.events.map((e, i) => `
      <div class="tl-item ${i < 7 ? 'visible' : ''}">
        <div class="tl-dot"></div>
        <div class="tl-date">${e.date}</div>
        <div class="tl-title">${e.title}</div>
        <div class="tl-org">${e.org}</div>
        <span class="tl-type ${e.type}">${e.typeLabel}</span>
      </div>`).join('');
  }
}

function toggleTimeline() {
  const items = document.querySelectorAll('#activism-timeline .tl-item');
  tlExpanded = !tlExpanded;
  items.forEach(item => item.classList.toggle('visible', true));
  if (!tlExpanded) {
    items.forEach((item, i) => { if (i >= 7) item.classList.remove('visible'); });
  }
  const btn = document.getElementById('tl-more-btn');
  if (btn) btn.textContent = tlExpanded ? 'Свернуть' : 'Показать все события';
}

// ================================================
// РЕНДЕР: ГРУППЫ (вид преподавателя)
// ================================================
function renderGroups() {
  const el = document.getElementById('teacher-groups-list');
  if (!el || el.dataset.rendered) return;
  el.dataset.rendered = '1';
  const myGroups = ['22.Б10-пми1','21.Б10-пми','22.М01-пми'];
  const displayed = GROUPS_DB.filter(g => myGroups.includes(g.id));
  el.innerHTML = displayed.map(g => `
    <div class="group-row">
      <div>
        <div class="group-row-name">${g.id}</div>
        <div class="group-row-meta">${g.year} курс · ${g.level} · ${g.program} · ${g.count} студентов</div>
        ${g.curator ? `<div class="curator-chip" style="margin-top:6px"><i class="ti ti-user-star"></i>Куратор: ${g.curator.name} (${g.curator.group}, ${g.curator.yearLabel})</div>` : ''}
      </div>
      <button class="btn-outline" onclick="showToast('Журнал группы ${g.id} открывается...');switchModule(\'teacher-gradebook\')" style="font-size:12px">
        <i class="ti ti-notebook"></i> Журнал
      </button>
    </div>`).join('');
}

// ================================================
// РЕНДЕР: ЖУРНАЛ ПРЕПОДАВАТЕЛЯ
// ================================================
function renderGradebook(courseId) {
  const course = GRADEBOOK_DATA.find(c => c.id === courseId);
  if (!course) return;

  document.getElementById('grade-course-name').textContent = course.name + ' — ' + course.group + ' (' + course.semester + ')';
  const tbody = document.getElementById('grade-tbody');
  tbody.innerHTML = course.students.map(s => {
    const total = s.hw + s.cont + s.exam;
    let fg, fc;
    if (total >= 37) { fg=5; fc='gf5'; } else if (total >= 28) { fg=4; fc='gf4'; } else if (total >= 20) { fg=3; fc='gf3'; } else { fg=2; fc='gf2'; }
    return `
      <tr>
        <td>${s.name}</td>
        <td class="gv">${s.hw}/10</td>
        <td class="gv">${s.cont}/10</td>
        <td class="gv">${s.exam}/20</td>
        <td class="${fc}" onclick="showToast('Редактирование оценок — в полной версии системы')" style="cursor:pointer" title="Нажмите для редактирования">${fg}</td>
      </tr>`;
  }).join('');
}

// ================================================
// РЕНДЕР: ОТЗЫВЫ О КУРСАХ ПРЕПОДАВАТЕЛЯ
// ================================================
function renderTeacherReviews() {
  const el = document.getElementById('teacher-reviews-list');
  if (!el || el.dataset.rendered) return;
  el.dataset.rendered = '1';
  el.innerHTML = TEACHER_REVIEWS.map(r => `
    <article class="review-card">
      <div class="review-header">
        <div>
          <div class="review-subject">${r.course}</div>
          <div class="review-teacher">Анонимно · ${r.sem}</div>
        </div>
        <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
      </div>
      <div class="review-text">${r.text}</div>
      <div class="review-footer">
        ${r.tags.map(t => {
          if (t.startsWith('pos:')) return `<span class="tag pos">${t.slice(4)}</span>`;
          if (t.startsWith('neg:')) return `<span class="tag neg">${t.slice(4)}</span>`;
          return `<span class="tag">${t}</span>`;
        }).join('')}
      </div>
    </article>`).join('');
}

// ================================================
// ФИЛЬТРАЦИЯ ОТЗЫВОВ (модуль студента)
// ================================================
function filterReviews(btn, type) {
  document.querySelectorAll('.review-filters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#reviews-list .review-card').forEach(card => {
    card.style.display = (type === 'all' || card.dataset.type === type) ? '' : 'none';
  });
}

// ================================================
// ЗВЁЗДНЫЙ РЕЙТИНГ
// ================================================
function setStar(v) {
  starVal = v;
  document.querySelectorAll('#star-row .star-btn').forEach(b => {
    b.classList.toggle('lit', parseInt(b.dataset.v) <= v);
  });
}

// ================================================
// ОТПРАВКА ОТЗЫВА
// ================================================
function submitReview() {
  if (!starVal) { showToast('Пожалуйста, поставьте оценку (1–5 звёзд)'); return; }
  if (!document.getElementById('review-name').value.trim()) { showToast('Укажите название дисциплины или преподавателя'); return; }
  showToast('Отзыв успешно сохранён! Спасибо за обратную связь.');
  clearReviewForm();
}
function clearReviewForm() {
  document.getElementById('review-name').value = '';
  document.getElementById('review-text').value = '';
  starVal = 0;
  document.querySelectorAll('#star-row .star-btn').forEach(b => b.classList.remove('lit'));
}

// ================================================
// ПОИСК СТУДЕНТОВ (работодатель)
// ================================================
function doSearch() {
  const query  = document.getElementById('skill-search').value.trim().toLowerCase();
  const dir    = document.getElementById('f-dir').value;
  const year   = document.getElementById('f-year').value;
  const gpa    = document.getElementById('f-gpa').value;
  const status = document.getElementById('f-status').value;

  filteredStudents = STUDENTS_DB.filter(s => {
    if (query && !s.name.toLowerCase().includes(query) && !s.skills.some(sk => sk.toLowerCase().includes(query))) return false;
    if (dir !== 'Все программы' && !s.group.includes(dir === 'Прикладная математика и информатика' ? 'пми' : dir === 'Фундаментальная информатика' ? 'фи' : dir === 'Магистратура' ? 'М' : '')) return false;
    if (year !== 'Любой курс' && s.year !== year) return false;
    if (gpa === '4.0+' && s.gpa < 4.0) return false;
    if (gpa === '4.5+' && s.gpa < 4.5) return false;
    if (gpa === '5.0' && s.gpa < 5.0) return false;
    if (status !== 'Все' && s.status !== status.toLowerCase()) return false;
    return true;
  });
  renderStudents(filteredStudents, 'employer-list');
  showToast('Найдено студентов: ' + filteredStudents.length);
}

// ================================================
// ПОИСК СТУДЕНТОВ (преподаватель)
// ================================================
function teacherSearch() {
  const q = document.getElementById('teacher-search').value.trim().toLowerCase();
  const gr = document.getElementById('teacher-f-group').value;
  const list = STUDENTS_DB.filter(s => {
    if (q && !s.name.toLowerCase().includes(q) && !s.group.toLowerCase().includes(q)) return false;
    if (gr !== 'Все группы' && s.group !== gr) return false;
    return true;
  });
  renderStudents(list, 'teacher-student-list');
}

// ================================================
// TOAST
// ================================================
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ================================================
// ИНИЦИАЛИЗАЦИЯ
// ================================================
document.addEventListener('DOMContentLoaded', () => {
  renderStudents(STUDENTS_DB, 'employer-list');

  // Закрытие модалки кликом на фон
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Выбор курса в журнале преподавателя
  const sel = document.getElementById('grade-course-sel');
  if (sel) {
    GRADEBOOK_DATA.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name + ' — ' + c.group;
      sel.appendChild(opt);
    });
    renderGradebook(GRADEBOOK_DATA[0].id);
    sel.addEventListener('change', () => renderGradebook(sel.value));
  }
});
