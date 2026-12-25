import { useState, type CSSProperties } from 'react';
import { MaterialGrid } from './Materials';
import { TODAY } from '../data';
import type { Assignment, ClassInfo, ClassId, Material, Post } from '../types';

type Tab = 'stream' | 'assignments' | 'materials';

type Props = {
  cls: ClassInfo;
  posts: Post[];
  assignments: Assignment[];
  materials: Material[];
  onPost: (classId: ClassId, body: string) => void;
  onSubmit: (id: number) => void;
  onOpenMaterial: (m: Material) => void;
};

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'stream', label: 'ストリーム', icon: 'forum' },
  { id: 'assignments', label: '提出物', icon: 'assignment' },
  { id: 'materials', label: '教材', icon: 'menu_book' },
];

export function ClassPage({ cls, posts, assignments, materials, onPost, onSubmit, onOpenMaterial }: Props) {
  const [tab, setTab] = useState<Tab>('stream');
  const [draft, setDraft] = useState('');

  const classAssignments = assignments.filter((a) => a.classId === cls.id);
  const submitted = classAssignments.filter((a) => a.status === 'submitted').length;
  const pct = classAssignments.length ? Math.round((submitted / classAssignments.length) * 100) : 0;
  const classPosts = posts.filter((p) => p.classId === cls.id);
  const classMaterials = materials.filter((m) => m.classId === cls.id);

  const send = () => {
    if (!draft.trim()) return;
    onPost(cls.id, draft.trim());
    setDraft('');
  };

  return (
    <div className="class-layout">
      <aside className="card class-side">
        <div className="cs-name">
          <span className="dot" style={{ background: cls.color, width: 14, height: 14 }} />
          <h2>{cls.name}</h2>
        </div>
        <div className="cs-facts">
          <div><span>クラス</span><span>{cls.section}</span></div>
          <div><span>担当</span><span>{cls.teacher}</span></div>
          <div><span>教室</span><span>{cls.room}</span></div>
        </div>
        <div className="cs-bar">
          <div className="lbl"><span>提出状況</span><span>{submitted} / {classAssignments.length}</span></div>
          <div className="linear"><span style={{ width: `${pct}%`, background: cls.color }} /></div>
        </div>
        <div className="side-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`side-tab${tab === t.id ? ' active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              <span className="material-symbols-outlined">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </aside>

      {/* タブごとに同じ場所に表示し、透明度だけを変える。位置は動かさないので、カードがずれない */}
      <div className="class-main">
        <div key={tab} className="tab-panel">
          {tab === 'stream' && (
            <>
              <div className="card composer">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="クラスにコメントや質問を書く"
                  rows={3}
                />
                <div className="composer-foot">
                  <span className="muted small">{TODAY}</span>
                  <button type="button" className="btn btn-filled btn-sm" onClick={send} disabled={!draft.trim()}>投稿</button>
                </div>
              </div>
              {classPosts.length === 0 && <div className="empty-block">まだ投稿はありません</div>}
              {classPosts.map((p) => (
                <article className="notice" key={p.id}>
                  <div className="nt-head">
                    <span className="avatar" style={{ background: cls.color } as CSSProperties}>{p.author.charAt(0)}</span>
                    <div>
                      <div className="nt-name">{p.author}</div>
                      <div className="nt-date">{p.date.slice(5).replace('-', '/')} ・ {cls.name}</div>
                    </div>
                  </div>
                  {p.title && <div className="nt-title">{p.title}</div>}
                  {p.body && <div className="nt-text">{p.body}</div>}
                  {p.attachments.length > 0 && (
                    <div className="att-list">
                      {p.attachments.map((a) => (
                        <span className="att" key={a.id}>
                          <span className="material-symbols-outlined">{a.kind === 'pdf' ? 'picture_as_pdf' : 'image'}</span>
                          {a.name}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </>
          )}

          {tab === 'assignments' && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>課題名</th><th>提出期限</th><th className="right">操作</th></tr>
                </thead>
                <tbody>
                  {classAssignments.length === 0 && (
                    <tr><td colSpan={3} className="empty-block">このクラスの提出物はありません</td></tr>
                  )}
                  {classAssignments.map((a) => (
                    <tr key={a.id}>
                      <td>
                        <div className="strong">{a.title}</div>
                      </td>
                      <td className="num">{a.date.slice(5).replace('-', '/')} {a.time}</td>
                      <td className="right">
                        {a.status === 'pending' ? (
                          <button type="button" className="btn btn-filled btn-sm" onClick={() => onSubmit(a.id)}>提出</button>
                        ) : (
                          <span className="muted small">提出済み</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'materials' && (
            classMaterials.length === 0
              ? <div className="empty-block">このクラスの教材はありません</div>
              : <MaterialGrid materials={classMaterials} onOpen={onOpenMaterial} />
          )}
        </div>
      </div>
    </div>
  );
}
