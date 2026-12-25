import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Props = { name: string; onDone: () => void };
type Phase = 'intro' | 'ready' | 'exiting' | 'choose' | 'leaving';
type View = { hello: boolean; name: boolean; hint: boolean; exit: boolean; q: boolean; up: boolean; start: boolean; leave: boolean };

const INITIAL: View = { hello: false, name: false, hint: false, exit: false, q: false, up: false, start: false, leave: false };

/** 1文字ずつ、ぼやけた状態から鮮明に現れるテキスト */
function Chars({ text, on, dx }: { text: string; on: boolean; dx?: number }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span
          key={i}
          className={`wc-ch${on ? ' wc-on' : ''}`}
          style={{ ['--i' as string]: i, ['--dx' as string]: dx !== undefined ? `${dx}px` : undefined } as CSSProperties}
        >
          {ch === ' ' ? '\u00a0' : ch}
        </span>
      ))}
    </>
  );
}

export function Welcome({ name, onDone }: Props) {
  const [view, setView] = useState<View>(INITIAL);
  const phase = useRef<Phase>('intro');
  const timers = useRef<number[]>([]);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  // 再生タイムライン：ようこそ → 名前 → 画面をタップ
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      phase.current = 'ready';
      setView({ ...INITIAL, hello: true, name: true, hint: true });
      return;
    }
    later(300, () => setView((v) => ({ ...v, hello: true })));
    later(2000, () => setView((v) => ({ ...v, name: true })));
    later(3400, () => {
      phase.current = 'ready';
      setView((v) => ({ ...v, hint: true }));
    });
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const tap = () => {
    if (phase.current !== 'ready') return;
    phase.current = 'exiting';
    setView((v) => ({ ...v, hint: false, exit: true }));
    later(600, () => setView((v) => ({ ...v, q: true })));
    later(2600, () => {
      phase.current = 'choose';
      setView((v) => ({ ...v, up: true, start: true }));
    });
  };

  const start = () => {
    if (phase.current !== 'choose') return;
    phase.current = 'leaving';
    setView((v) => ({ ...v, leave: true, start: false }));
    later(650, onDone);
  };

  // キーボード操作（Enter / Space）
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (phase.current === 'choose') start();
      else tap();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onDone]);

  return (
    <div
      className={`wc-overlay${view.leave ? ' wc-done' : ''}`}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('.wc-start')) return;
        tap();
      }}
    >
      <div className={`wc-main${view.exit ? ' wc-exit' : ''}`}>
        <span className={`wc-hello${view.name ? ' wc-small' : ''}`}>
          <Chars text="ようこそ" on={view.hello} />
        </span>
        <span className={`wc-name-wrap${view.name ? ' wc-open' : ''}`}>
          <span className="wc-name">
            <Chars text={`${name}さん`} on={view.name} dx={-28} />
          </span>
        </span>
      </div>

      <p className={`wc-q${view.up ? ' wc-up' : ''}`}>
        <Chars text="今日は何をしますか？" on={view.q} />
      </p>

      <button type="button" className={`wc-start${view.start ? ' wc-on' : ''}`} onClick={start}>
        <span className="material-symbols-outlined">arrow_forward</span>はじめる
      </button>

      <p className={`wc-hint${view.hint ? ' wc-on' : ''}`}>
        <span className="material-symbols-outlined">touch_app</span>画面をタップ
      </p>
    </div>
  );
}
