import { classById } from '../data';
import type { Material } from '../types';

export function MaterialGrid({ materials, onOpen }: { materials: Material[]; onOpen: (m: Material) => void }) {
  return (
    <div className="material-grid">
      {materials.map((m) => {
        const cls = classById(m.classId);
        return (
          <button
            key={m.id}
            type="button"
            className="card material-card"
            style={{ borderTopColor: cls.color }}
            onClick={() => onOpen(m)}
          >
            <div>
              <div className="subj"><span className="dot" style={{ background: cls.color }} />{cls.name}</div>
              <h3>{m.title}</h3>
            </div>
            <div>
              <div className="progress-meta"><span>進捗</span><span>{m.progress}%</span></div>
              <div className="linear"><span style={{ width: `${m.progress}%`, background: cls.color }} /></div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function Materials({ materials, onOpen }: { materials: Material[]; onOpen: (m: Material) => void }) {
  return <MaterialGrid materials={materials} onOpen={onOpen} />;
}
