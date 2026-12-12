export const checkedOn = '2026-12-12';

const spring = {
  organizer: '新店崇光社區大學',
  opens: '2026-12-21T09:00',
  closes: '2027-04-29',
  period: 'evening',
  signupWindows: [
    { label: '現場報名', from: '2026/12/21', until: '2027/04/29' },
    { label: '網路報名', from: '2026/12/21 14:00', until: '2027/03/19 20:00' },
  ],
  signup: '以上為春季班公告時間，部分課程限現場。請向主辦確認這堂課的名額及報名方式。',
  announcement: 'https://ckccckgsh.wixsite.com/ckccckgsh/%E5%A0%B1%E5%90%8D%E6%B5%81%E7%A8%8B-1',
};

export const courses = [
  {
    ...spring, id: 'aerobics', title: '有氧燃脂運動', category: '運動健身', teacher: '李佩珍',
    day: 0, starts: '2027-03-07', hours: '每週日 19:00–20:40・共 12 週',
    place: '深坑第一市民活動中心', fee: '學分費 600 元＋保險費 200 元；其他費用依簡章',
    source: 'https://ckcc.twcu.org.tw/course/m_course_detail.php?u=0a4ed51a34f6e6f29c608e74afa365d1',
    code: '1161723',
  },
  {
    ...spring, id: 'floral', title: '歐式花藝', category: '藝文手作', teacher: '許寶秀',
    day: 3, starts: '2027-03-03', hours: '每週三 19:00–21:00・共 9 週',
    place: '深坑廳（深坑街，詳細地點請洽主辦）', fee: '學分費 0 元，另收保險與花材、花器費',
    source: 'https://ckcc.twcu.org.tw/course/m_course_detail.php?u=9326f9cb22dba7e2f142b22cc9568ce0',
    code: '1161524',
  },
  {
    id: 'dance', title: '律動舞蹈班', category: '舞蹈律動', teacher: '林寶蓮',
    organizer: '新北市深坑區婦女會・松年大學', day: 6, period: 'afternoon',
    starts: '2026-09-05', ends: '2026-12-19', hours: '每週六 14:00–17:00',
    place: '深坑第一市民活動中心', fee: '350 元', archived: true,
    signup: '原公告列為額滿。可進數位樂學網查詢下期課程。',
    source: 'https://ezlearn.ntpc.gov.tw/courses/detail/21807', code: 'E11509143',
  },
  {
    id: 'tea-walk', title: '茶香里山共學・深坑場', category: '藝文手作',
    organizer: '新北市立圖書館深坑分館等', day: 0, period: 'morning',
    starts: '2026-11-29', ends: '2026-11-29', hours: '11/29（日）09:00–12:00',
    place: '深坑青山香草教育農園', fee: '免費', archived: true,
    signup: '深坑場已結束。原公告包含其他行政區的場次。',
    source: 'https://atpass.ntpclib.gov.tw/activities/detail?cntId=ba80a2dcefa14b3e943acdd4d459f442&svcId=8e109e8bb57a4b44b21e31c34db87dba',
  },
];
