import { useState, type ReactNode } from 'react';
import { ClassPage } from './views/ClassPage';
import { Materials } from './views/Materials';
import { Today } from './views/Today';
import { Login } from './components/Login';
import { Welcome } from './components/Welcome';
import { Worksheet } from './components/Worksheet';
import { CLASSES, INITIAL_ASSIGNMENTS, INITIAL_POSTS, INITIAL_TASKS, MATERIALS, PROFILE, TODAY, classById } from './data';
import type { Assignment, ClassId, Material, Post, Task } from './types';

type Screen = 'login' | 'welcome' | 'app';
type View = { kind: 'today' } | { kind: 'class'; id: ClassId } | { kind: 'materials' };

function NavItem({ active, label, icon, dot, onClick }: { active: boolean; label: string; icon?: string; dot?: string; onClick: () => void }) {
  return (
    <button type="button" className={`nav-item${active ? ' active' : ''}`} onClick={onClick}>
      <span className="nav-icon">
        {dot ? <span className="dot" style={{ background: dot }} /> : <span className="material-symbols-outlined">{icon}</span>}
      </span>
      {label}
    </button>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [view, setView] = useState<View>({ kind: 'today' });
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [assignments, setAssignments] = useState<Assignment[]>(INITIAL_ASSIGNMENTS);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [worksheet, setWorksheet] = useState<Material | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  if (screen === 'login') return <Login onLogin={() => setScreen('welcome')} />;
  if (screen === 'welcome') return <Welcome name={PROFILE.name.split(' ')[0]} onDone={() => setScreen('app')} />;

  const go = (v: View) => { setView(v); setMenuOpen(false); };
  const title = view.kind === 'today' ? '今日' : view.kind === 'materials' ? '教材' : classById(view.id).name;

  const toggleTask = (id: number) => setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const submit = (id: number) => setAssignments((as) => as.map((a) => (a.id === id ? { ...a, status: 'submitted' } : a)));
  const addPost = (classId: ClassId, body: string) =>
    setPosts((ps) => [{ id: Date.now(), classId, author: PROFILE.name, date: TODAY, title: '', body, attachments: [] }, ...ps]);

  let content: ReactNode;
  if (view.kind === 'today') {
    content = <Today tasks={tasks} assignments={assignments} onToggleTask={toggleTask} />;
  } else if (view.kind === 'class') {
    content = (
      <ClassPage
        key={view.id}
        cls={classById(view.id)}
        posts={posts}
        assignments={assignments}
        materials={MATERIALS}
        onPost={addPost}
        onSubmit={submit}
        onOpenMaterial={setWorksheet}
      />
    );
  } else {
    content = <Materials materials={MATERIALS} onOpen={setWorksheet} />;
  }

  return (
    <div className="app app-enter">
      <aside className={`sidebar${menuOpen ? ' open' : ''}`}>
        <div className="brand"><span className="logo-mark">S</span><span>StudyHub</span></div>
        <nav className="nav">
          <NavItem active={view.kind === 'today'} icon="today" label="今日" onClick={() => go({ kind: 'today' })} />
          <div className="nav-title">クラス</div>
          {CLASSES.map((c) => (
            <NavItem
              key={c.id}
              active={view.kind === 'class' && view.id === c.id}
              dot={c.color}
              label={c.name}
              onClick={() => go({ kind: 'class', id: c.id })}
            />
          ))}
          <div className="nav-title">ツール</div>
          <NavItem active={view.kind === 'materials'} icon="menu_book" label="教材" onClick={() => go({ kind: 'materials' })} />
        </nav>
        <div className="profile">
          <span className="avatar">{PROFILE.name.charAt(0)}</span>
          <span>{PROFILE.name}<small>{PROFILE.grade}</small></span>
        </div>
      </aside>

      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button type="button" className="icon-btn menu-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label="メニュー">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1>{title}</h1>
        </header>
        <main className="content">{content}</main>
      </div>

      {worksheet && <Worksheet key={worksheet.id} material={worksheet} onClose={() => setWorksheet(null)} />}
    </div>
  );
}
