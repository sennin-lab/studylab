import { useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import type { Tool } from '../types';

export const PEN_COLORS = ['#1A1C20', '#A13A3A', '#3F5A8A'];

type Props = {
  tool: Tool;
  onTool: (t: Tool) => void;
  color: string;
  onColor: (c: string) => void;
  onUndo: () => void;
  onClear: () => void;
  canUndo: boolean;
};

const TOOLS: { id: Tool; label: string; icon: string }[] = [
  { id: 'pen', label: 'ペン', icon: 'edit' },
  { id: 'highlighter', label: '蛍光', icon: 'stylus_highlighter' },
  { id: 'eraser', label: '消しゴム', icon: 'ink_eraser' },
];

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/** 画面上で動かせて、拡大縮小・折りたたみもできるペンのメニュー */
export function PenPalette({ tool, onTool, color, onColor, onUndo, onClear, canUndo }: Props) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [scale, setScale] = useState(1);
  const [open, setOpen] = useState(true);
  const paletteRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  const onHandleDown = (e: RPointerEvent<HTMLDivElement>) => {
    const el = paletteRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onHandleMove = (e: RPointerEvent<HTMLDivElement>) => {
    const el = paletteRef.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!drag.current || !el || !parent) return;
    const pr = parent.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = clamp(e.clientX - pr.left - drag.current.dx, 0, pr.width - r.width);
    const y = clamp(e.clientY - pr.top - drag.current.dy, 0, pr.height - r.height);
    setPos({ x, y });
  };

  const onHandleUp = () => { drag.current = null; };

  const style = pos
    ? { left: pos.x, top: pos.y, right: 'auto', transformOrigin: 'top left', transform: `scale(${scale})` }
    : { transform: `scale(${scale})` };

  return (
    <div ref={paletteRef} className="pen-palette" style={style} role="toolbar" aria-label="ペンのメニュー">
      <div
        className="pen-handle"
        onPointerDown={onHandleDown}
        onPointerMove={onHandleMove}
        onPointerUp={onHandleUp}
        onPointerCancel={onHandleUp}
      >
        <span className="material-symbols-outlined">drag_indicator</span>
        <span className="pen-title">ペン</span>
        <button
          type="button"
          className="pen-mini"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? '折りたたむ' : '開く'}
        >
          <span className="material-symbols-outlined">{open ? 'expand_less' : 'expand_more'}</span>
        </button>
      </div>

      <div className={`pen-body${open ? '' : ' collapsed'}`}>
        <div className="pen-inner">
          <div className="pen-tools">
            {TOOLS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`pen-tool${tool === t.id ? ' active' : ''}`}
                onClick={() => onTool(t.id)}
              >
                <span className="material-symbols-outlined">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
          <div className="pen-row">
            {PEN_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`swatch${color === c && tool !== 'eraser' ? ' active' : ''}`}
                style={{ background: c }}
                onClick={() => { onColor(c); onTool('pen'); }}
                aria-label={`色 ${c}`}
              />
            ))}
          </div>
          <div className="pen-row">
            <button type="button" className="pen-icon" onClick={onUndo} disabled={!canUndo} aria-label="1つ戻す">
              <span className="material-symbols-outlined">undo</span>
            </button>
            <button type="button" className="pen-icon" onClick={onClear} aria-label="すべて消す">
              <span className="material-symbols-outlined">delete_sweep</span>
            </button>
          </div>
          <div className="pen-row pen-scale">
            <button type="button" className="pen-icon" onClick={() => setScale((s) => clamp(+(s - 0.1).toFixed(2), 0.6, 1.6))} aria-label="縮小">
              <span className="material-symbols-outlined">remove</span>
            </button>
            <span className="pen-pct">{Math.round(scale * 100)}%</span>
            <button type="button" className="pen-icon" onClick={() => setScale((s) => clamp(+(s + 0.1).toFixed(2), 0.6, 1.6))} aria-label="拡大">
              <span className="material-symbols-outlined">add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
