import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { classById } from '../data';
import type { Material, Stroke, Tool } from '../types';
import { PEN_COLORS, PenPalette } from './PenPalette';

const WIDTH: Record<Tool, number> = { pen: 3, highlighter: 16, eraser: 24 };
const CLOSE_MS = 260;

/** Canvasへ1本の線を描く（座標は0〜1の比率で保存しているので、リサイズしても崩れない） */
function paint(ctx: CanvasRenderingContext2D, s: Stroke, w: number, h: number) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = s.width;
  if (s.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = '#000';
  } else {
    ctx.strokeStyle = s.tool === 'highlighter' ? 'rgba(253, 224, 71, 0.55)' : s.color;
  }
  ctx.beginPath();
  s.points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x * w, y * h) : ctx.lineTo(x * w, y * h)));
  if (s.points.length === 1) ctx.lineTo(s.points[0][0] * w + 0.1, s.points[0][1] * h);
  ctx.stroke();
  ctx.restore();
}

export function Worksheet({ material, onClose }: { material: Material; onClose: () => void }) {
  const cls = classById(material.classId);
  const [closing, setClosing] = useState(false);
  const [tool, setTool] = useState<Tool>('pen');
  const [color, setColor] = useState(PEN_COLORS[0]);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [tick, setTick] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const size = useRef({ w: 0, h: 0 });
  const drawing = useRef<Stroke | null>(null);

  const close = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, CLOSE_MS);
  };

  // 大きさの変化を監視して再描画する
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => {
      const r = wrap.getBoundingClientRect();
      size.current = { w: r.width, h: r.height };
      setTick((t) => t + 1);
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // 線の一覧が変わったら、キャンバス全体を描き直す
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const { w, h } = size.current;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    strokes.forEach((s) => paint(ctx, s, w, h));
  }, [strokes, tick]);

  const pos = (e: RPointerEvent<HTMLCanvasElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };

  const onDown = (e: RPointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const s: Stroke = { tool, color, width: WIDTH[tool], points: [pos(e)] };
    drawing.current = s;
    setStrokes((prev) => [...prev, s]);
  };

  const onMove = (e: RPointerEvent<HTMLCanvasElement>) => {
    const cur = drawing.current;
    if (!cur) return;
    const next: Stroke = { ...cur, points: [...cur.points, pos(e)] };
    drawing.current = next;
    setStrokes((prev) => [...prev.slice(0, -1), next]);
  };

  const onUp = () => { drawing.current = null; };

  return (
    <div className={`ws-overlay${closing ? ' closing' : ''}`} role="dialog" aria-modal="true" aria-label={material.title}>
      <div className="ws-sheet">
        <header className="ws-head">
          <div className="ws-titles">
            <div className="ws-over">{cls.name} ・ ワークシート</div>
            <h2>{material.title}</h2>
          </div>
          <button type="button" className="ws-close" onClick={close} aria-label="閉じる">
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div className="ws-area" ref={wrapRef}>
          <div className="paper">
            <div className="paper-head">
              <span>{cls.name} 演習プリント</span>
              <span>2年A組 氏名：＿＿＿＿＿＿</span>
            </div>
            <p className="paper-q-label">問1. 次の問いに答えなさい。</p>
            <p className="paper-q">{material.question}</p>
            <ol className="paper-opts">
              {material.options.map((o) => <li key={o}>{o}</li>)}
            </ol>
            <div className="paper-foot">計算・メモ欄（指・タッチペン・マウスで書き込めます）</div>
          </div>
          <canvas
            ref={canvasRef}
            className="ws-canvas"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          />
          <PenPalette
            tool={tool}
            onTool={setTool}
            color={color}
            onColor={setColor}
            canUndo={strokes.length > 0}
            onUndo={() => setStrokes((p) => p.slice(0, -1))}
            onClear={() => setStrokes([])}
          />
        </div>
      </div>
    </div>
  );
}
