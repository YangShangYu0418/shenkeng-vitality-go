import { checkedOn, courses } from './courses.js';

const filters = document.querySelector('#filters');
const results = document.querySelector('#results');
const count = document.querySelector('#count');
const quickButtons = [...document.querySelectorAll('[data-quick]')];
const cardTemplate = document.querySelector('#class-card');
const taipei = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Taipei', dateStyle: 'short', timeStyle: 'short', hourCycle: 'h23',
});
const clean = value => String(value ?? '').normalize('NFKC').trim().toLocaleLowerCase();
const dateLabel = value => value.replaceAll('-', '/');
let quick = 'all';
let submittedCourses = [];

function registration(course, now) {
  if (course.archived || now.slice(0, 10) > (course.closes || course.ends)) {
    return { archive: true, badge: '已截止／歷史', link: '看原始公告' };
  }
  if (course.opens && now < course.opens) return { badge: '即將開放個人報名', link: '查看主辦課程頁' };
  return { badge: '名額請洽主辦', link: '前往主辦查報名' };
}

function pair(list, label, value) {
  const row = document.createElement('div');
  const key = document.createElement('dt');
  const detail = document.createElement('dd');
  key.textContent = label;
  detail.textContent = value;
  row.append(key, detail);
  list.append(row);
}

function renderCard(course, state) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.id = course.id;
  const art = { aerobics: 'aerobics', floral: 'floral', dance: 'aerobics', 'tea-walk': 'shenkeng' }[course.id];
  if (art) {
    const image = new Image(108,108);
    image.alt = '';
    image.src = './' + art + '.webp';
    card.querySelector('.course-head').prepend(image);
  }
  card.querySelector('.category').textContent = course.category;
  const badge = card.querySelector('.badge');
  badge.textContent = state.badge;
  if (state.archive) badge.classList.add('archived');
  card.querySelector('h3').textContent = course.title;
  card.querySelector('.organizer').textContent = [course.organizer, course.teacher && `${course.teacher} 老師`].filter(Boolean).join('｜');
  const details = card.querySelector('dl');
  pair(details, '時段', course.hours);
  pair(details, course.ends ? '日期' : '開課', [course.starts, course.ends !== course.starts && course.ends].filter(Boolean).map(dateLabel).join(' ～ '));
  pair(details, '地點', course.place);
  pair(details, '費用', course.fee);
  if (course.signupWindows) {
    for (const { label, from, until } of course.signupWindows) pair(details, label, `${from} ～ ${until}`);
  } else if (course.closes) {
    pair(details, '報名截止', dateLabel(course.closes));
  }
  card.querySelector('.signup-note').textContent = course.signup;
  const source = card.querySelector('.source-link');
  source.href = course.source;
  source.textContent = `${state.link} ↗`;
  source.setAttribute('aria-label', `${course.title}：${state.link}（另開視窗）`);
  if (course.announcement) {
    const announcement = card.querySelector('.announcement-link');
    announcement.href = course.announcement;
    announcement.hidden = false;
  }
  return card;
}

function render() {
  const now = taipei.format(new Date()).replace(' ', 'T');
  const fields = new FormData(filters);
  const q = clean(fields.get('q'));
  const category = fields.get('category');
  const day = fields.get('day');
  const visible = [...submittedCourses, ...courses].map(course => ({ course, state: registration(course, now) })).filter(({ course, state }) => {
    if (Boolean(state.archive) !== (quick === 'archive')) return false;
    if (quick === 'evening' && course.period !== 'evening') return false;
    if (quick === 'weekend' && ![0, 6].includes(course.day)) return false;
    if (category && course.category !== category) return false;
    if (day !== '' && String(course.day) !== day) return false;
    return !q || q.split(/\s+/).every(word => clean([course.title, course.teacher, course.organizer, course.place, course.code].join(' ')).includes(word));
  });
  count.textContent = `找到 ${visible.length} 筆${quick === 'archive' ? '歷史紀錄' : '近期課程'}`;
  results.replaceChildren(...visible.map(({ course, state }) => renderCard(course, state)));
  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.append('目前沒有符合條件的課程。可調整篩選，或到');
    const link = document.createElement('a');
    link.href = '#sources';
    link.textContent = '在地資源';
    empty.append(link, '查最新消息。');
    results.append(empty);
  }
}

document.querySelector('#checked').textContent = `來源核對：${dateLabel(checkedOn)}`;
filters.addEventListener('submit', event => event.preventDefault());
filters.addEventListener('input', render);
quickButtons.forEach(button => button.addEventListener('click', () => {
  quick = button.dataset.quick;
  quickButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  render();
}));
render();

async function loadCatalog() {
  try {
    const response = await fetch('https://shenkeng-course-intake.jingmeigpt.chatgpt.site/catalog', { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('catalog unavailable');
    const data = await response.json();
    if (!Array.isArray(data.courses)) throw new Error('invalid catalog');
    submittedCourses = data.courses.filter(course => {
      try { return new URL(course.source).protocol === 'https:'; } catch { return false; }
    });
    render();
    const linkedCourse = submittedCourses.find(course => location.hash === '#' + course.id);
    if (linkedCourse) document.getElementById(linkedCourse.id)?.scrollIntoView();
  } catch {
    document.querySelector('#catalog-status').hidden = false;
  }
}
loadCatalog();
