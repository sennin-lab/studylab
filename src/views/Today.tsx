import { SUBJECT_CLASS, TIMETABLE, TODAY, classById } from '../data';
import type { Assignment, ClassId, Task } from '../types';

type Props = {
  tasks: Task[];
  assignments: Assignment[];
  onToggleTask: (id: number) => void;
};

const md = (date: string) => {
  const [, m, d] = date.split('-');
  return `${Number(m)}/${Number(d)}`;
};

type Item = {
  key: string;
  title: string;
  classId: ClassId | 'none';
  date: string;
  time: string;
  done: boolean;
  onToggle?: () => void;
};

function Row({ item }: { item: Item }) {
  const cls = item.classId === 'none' ? null : classById(item.classId);
  const due = item.date === TODAY ? `今日 ${item.time}` : `${md(item.date)} ${item.time}`;
  return (
    <div className={`task${item.done ? ' is-done' : ''}`}>
      {item.onToggle ? (
        <button type="button" className={`check${item.done ? ' on' : ''}`} onClick={item.onToggle} aria-pressed={item.done} aria-label="完了">
          {item.done ? '✓' : ''}
        </button>
      ) : (
        <span className="check asg material-symbols-outlined">assignment</span>
      )}
      <div className="task-main">
        <div className="task-title">{item.title}</div>
        <div className="task-meta">
          {cls && <span className="dot" style={{ background: cls.color }} />}
          <span>{cls ? cls.name : '個人'}</span>
          {!item.done && <span className={`due${item.date === TODAY ? ' today' : ''}`}>{due}</span>}
        </div>
      </div>
    </div>
  );
}

export function Today({ tasks, assignments, onToggleTask }: Props) {
  const open: Item[] = [
    ...tasks.filter((t) => !t.done).map((t) => ({ key: `t${t.id}`, title: t.title, classId: t.classId, date: t.date, time: t.time, done: false, onToggle: () => onToggleTask(t.id) })),
    ...assignments.filter((a) => a.status === 'pending').map((a) => ({ key: `a${a.id}`, title: a.title, classId: a.classId, date: a.date, time: a.time, done: false })),
  ].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const done: Item[] = tasks.filter((t) => t.done).map((t) => ({ key: `t${t.id}`, title: t.title, classId: t.classId, date: t.date, time: t.time, done: true, onToggle: () => onToggleTask(t.id) }));

  const groups: [string, Item[]][] = [
    ['期限切れ', open.filter((i) => i.date < TODAY)],
    ['今日まで', open.filter((i) => i.date === TODAY)],
    ['これから', open.filter((i) => i.date > TODAY)],
  ];

  const todayRows = TIMETABLE.map((row) => {
    const subject = row.fri;
    const cid = SUBJECT_CLASS[subject];
    return { period: row.period, time: row.time, subject, color: cid ? classById(cid).color : '#8A8F98' };
  });

  return (
    <div className="today-grid">
      <section>
        <div className="section-head">
          <h2>やること</h2>
          <span className="meta">未完了 {open.length} 件</span>
        </div>
        {groups.map(([label, items]) =>
          items.length === 0 ? null : (
            <div key={label}>
              <div className="group-title">{label} <span>{items.length}</span></div>
              {items.map((i) => <Row key={i.key} item={i} />)}
            </div>
          ),
        )}
        {open.length === 0 && <div className="empty-note">やることはありません。</div>}
        {done.length > 0 && (
          <div>
            <div className="group-title">完了 <span>{done.length}</span></div>
            {done.map((i) => <Row key={i.key} item={i} />)}
          </div>
        )}
      </section>

      <section>
        <div className="section-head">
          <h2>今日の時間割（金）</h2>
        </div>
        {todayRows.map((r) => (
          <div className="tl-item" key={r.period}>
            <div className="tl-time">{r.time}</div>
            <div className="tl-card">
              <span className="tl-dot" style={{ background: r.color }} />
              <span className="tl-body">
                <span className="tl-title">{r.subject}</span>
                <span className="tl-sub">{r.period}</span>
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
