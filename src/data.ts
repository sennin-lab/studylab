import type { Assignment, ClassId, ClassInfo, Material, Post, Task, TimetableRow } from './types';

export const TODAY = '2026-12-25';

export const CLASSES: ClassInfo[] = [
  { id: 'math', name: '数学', section: '2年A組', teacher: '佐藤 健一', room: '2年A組', color: '#3F5A8A' },
  { id: 'eng', name: '英語', section: '2年A組', teacher: '山田 美咲', room: '2年A組', color: '#3E6B5E' },
  { id: 'jp', name: '国語', section: '2年A組', teacher: '鈴木 誠', room: '2年A組', color: '#7A5A4A' },
  { id: 'sci', name: '理科', section: '2年A組', teacher: '伊藤 陽子', room: '第2理科室', color: '#4A5568' },
  { id: 'soc', name: '社会', section: '2年A組', teacher: '高橋 健太', room: '2年A組', color: '#5E567A' },
];

export const classById = (id: ClassId): ClassInfo => CLASSES.find((c) => c.id === id) ?? CLASSES[0];

export const SUBJECT_CLASS: Record<string, ClassId> = { 数学: 'math', 英語: 'eng', 国語: 'jp', 理科: 'sci', 社会: 'soc' };

export const TIMETABLE: TimetableRow[] = [
  { period: '1限', time: '08:50', mon: '数学', tue: '国語', wed: '英語', thu: '理科', fri: '数学' },
  { period: '2限', time: '09:50', mon: '英語', tue: '社会', wed: '数学', thu: '英語', fri: '国語' },
  { period: '3限', time: '10:50', mon: '理科', tue: '数学', wed: '国語', thu: '体育', fri: '英語' },
  { period: '4限', time: '11:50', mon: '社会', tue: '英語', wed: '理科', thu: '数学', fri: '理科' },
  { period: '5限', time: '13:30', mon: '国語', tue: '体育', wed: '社会', thu: '情報', fri: '社会' },
  { period: '6限', time: '14:30', mon: 'LHR', tue: '美術', wed: '音楽', thu: '総合', fri: '体育' },
];

export const INITIAL_POSTS: Post[] = [
  { id: 1, classId: 'math', author: '佐藤 健一', date: '2026-12-25', title: '冬休みの課題について', body: '冬休み明け最初の授業で、演習プリント No.4 を回収します。\n記名漏れがないか確認してください。', attachments: [{ id: 'p1a', name: '冬休み課題プリント.pdf', kind: 'pdf' }, { id: 'p1b', name: '解答例.jpg', kind: 'image' }] },
  { id: 2, classId: 'eng', author: '山田 美咲', date: '2026-12-23', title: '関係代名詞の練習', body: '来週の小テストは who / which / that の使い分けです。', attachments: [{ id: 'p2a', name: '関係代名詞プリント.pdf', kind: 'pdf' }] },
  { id: 3, classId: 'jp', author: '鈴木 誠', date: '2026-12-25', title: '冬休み明けのホームルーム', body: '課題を回収します。三者面談の日程は 12月28日までに担任へ連絡してください。', attachments: [] },
  { id: 4, classId: 'sci', author: '伊藤 陽子', date: '2026-12-23', title: '次回の実験の持ち物', body: '次回は第2理科室で行います。筆記用具と実験ノートを持参してください。', attachments: [{ id: 'p4a', name: '実験手順.pdf', kind: 'pdf' }, { id: 'p4b', name: '板書写真.jpg', kind: 'image' }] },
  { id: 5, classId: 'soc', author: '高橋 健太', date: '2026-12-18', title: '明治維新の年表', body: '年表のまとめを受け付けました。次回は大日本帝国憲法の範囲に入ります。', attachments: [] },
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  { id: 1, classId: 'math', title: '二次関数 演習プリント No.4', date: '2026-12-26', time: '23:59', status: 'pending' },
  { id: 2, classId: 'eng', title: '関係代名詞 ライティング課題', date: '2026-12-28', time: '23:59', status: 'pending' },
  { id: 3, classId: 'sci', title: '化学反応式と質量保存レポート', date: '2026-12-29', time: '17:00', status: 'pending' },
  { id: 4, classId: 'jp', title: '夏目漱石『こころ』読解シート', date: '2026-12-20', time: '23:59', status: 'submitted' },
  { id: 5, classId: 'soc', title: '明治維新の年表まとめ', date: '2026-12-18', time: '23:59', status: 'submitted' },
];

export const INITIAL_TASKS: Task[] = [
  { id: 1, title: '二次関数 ワーク p.42〜45', date: '2026-12-25', time: '17:00', done: false, classId: 'math' },
  { id: 2, title: 'Unit 5 単語テスト範囲の確認', date: '2026-12-25', time: '20:00', done: false, classId: 'eng' },
  { id: 3, title: '古文単語 51〜70 の暗記', date: '2026-12-26', time: '18:00', done: false, classId: 'jp' },
  { id: 4, title: '中和反応の実験レポート下書き', date: '2026-12-24', time: '23:59', done: true, classId: 'sci' },
];

export const MATERIALS: Material[] = [
  { id: 1, classId: 'math', title: '二次関数のグラフと頂点の求め方', progress: 65, question: '二次関数 y = (x - 2)² + 3 の頂点の座標として正しいものはどれですか？', options: ['(-2, 3)', '(2, 3)', '(2, -3)', '(-2, -3)'] },
  { id: 2, classId: 'eng', title: '関係代名詞 who / which / that', progress: 100, question: '次の空欄に入る最も適切な語を選びなさい。\nThe girl (   ) is playing the piano is my sister.', options: ['which', 'who', 'where', 'whose'] },
  { id: 3, classId: 'jp', title: '古文単語 重要100選', progress: 30, question: '古文単語「をかし」の主な意味として最も適切なものはどれですか？', options: ['かわいそうだ', '趣がある・美しい', '怖い', '恥ずかしい'] },
  { id: 4, classId: 'sci', title: '化学反応式と質量保存の法則', progress: 0, question: '化学反応の前後で、物質全体の質量はどうなりますか？', options: ['必ず増える', '必ず減る', '変わらない', '気体が発生すると増える'] },
  { id: 5, classId: 'soc', title: '近代日本の歩み（明治〜大正）', progress: 80, question: '1889年に発布された日本の近代的な憲法は何ですか？', options: ['日本国憲法', '大日本帝国憲法', '十七条の憲法', '五箇条の御誓文'] },
  { id: 6, classId: 'math', title: '三角比の基本（sin, cos, tan）', progress: 15, question: 'sin 30° の値として正しいものはどれですか？', options: ['1/2', '√2/2', '√3/2', '1'] },
];

export const PROFILE = { name: '田中 蓮', id: '2a18', email: '2a18@studyhub.edu.jp', grade: '2年A組・18番' };
