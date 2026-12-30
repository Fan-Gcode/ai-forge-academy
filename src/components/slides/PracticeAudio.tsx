import { useLayoutEffect, useRef, useState } from 'react';

const lines = [
  [0, '主持人', '有人问，第一次闷蒸加多少水？'],
  [4, '讲师', '先看这个滤杯。加水之后让粉床变得均匀。'],
  [9, '讲师', '我用二十克粉。先把杯子和秤归零。'],
  [12, '讲师', '这一段加四十克水，沿中间到外圈绕一圈。'],
  [17, '讲师', '等三十秒，看粉床有没有均匀吸水。'],
  [22, '讲师', '这里说的是这杯练习，换粉量记得重算。'],
  [26, '主持人', '大家可以录下重量和秒数，再比较同一杯的变化。'],
] as const;

export type ClipChoice = 'C01' | 'C02' | 'C03';

const clips = [
  { id: 'C01', from: 0, to: 9, label: '候选开头', note: '有问题，答案尚未出现。' },
  { id: 'C02', from: 9, to: 22, label: '保留', note: '包含二十克粉、四十克水与等待时间。' },
  { id: 'C03', from: 12, to: 17, label: '拒绝', note: '只剩水量，丢失二十克粉的前提。' },
] as const;

const time = (seconds: number) => `00:${String(seconds).padStart(2, '0')}`;

export function PracticeAudio({ src, suggested, cue }: { src: string; suggested?: ClipChoice; cue?: number }) {
  const player = useRef<HTMLAudioElement>(null);
  const transcript = useRef<HTMLOListElement>(null);
  const range = useRef<{ from: number; to: number } | null>(null);
  const [activeClip, setActiveClip] = useState<ClipChoice | null>(null);
  const [position, setPosition] = useState(-1);
  const [error, setError] = useState('');
  const lineIndex = lines.findIndex(([from], index) => position >= from && position < (lines[index + 1]?.[0] ?? 30));

  useLayoutEffect(() => {
    const list = transcript.current;
    const row = list?.querySelector('[aria-current]');
    if (!list || !row) return;
    const bounds = list.getBoundingClientRect();
    const current = row.getBoundingClientRect();
    if (current.top < bounds.top) list.scrollTop += current.top - bounds.top;
    else if (current.bottom > bounds.bottom) list.scrollTop += current.bottom - bounds.bottom;
  }, [lineIndex]);

  function handleSeek(audio: HTMLAudioElement) {
    const segment = range.current;
    if (segment && (audio.currentTime < segment.from || audio.currentTime >= segment.to)) {
      range.current = null;
      setActiveClip(null);
    }
  }

  function playAt(from: number, to: number, clip?: ClipChoice) {
    const audio = player.current;
    if (!audio) return;
    range.current = { from, to };
    setActiveClip(clip ?? null);
    setPosition(from);
    setError('');
    audio.currentTime = from;
    audio.play().catch(() => setError('暂时无法播放，可以使用播放器重试。'));
  }

  return (
    <section className="practice-audio-workbench" aria-label="切片逐字稿与原音">
      <h3>听同一段原音，核对切片</h3>
      <audio ref={player} className="practice-audio" controls preload="metadata" src={src} aria-label="练习原音"
        onSeeking={(event) => handleSeek(event.currentTarget)}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          if (audio.seeking) handleSeek(audio);
          const segment = range.current;
          if (segment && audio.currentTime >= segment.to) {
            range.current = null;
            audio.pause();
            audio.currentTime = segment.to;
          }
          setPosition(audio.currentTime);
        }} />
      {error && <p role="status">{error}</p>}
      <ul className="practice-clip-list" aria-label="候选切片">
        {clips.map((clip) => (
          <li key={clip.id}>
            <button type="button" aria-pressed={activeClip === clip.id}
              data-suggested={suggested === clip.id || undefined}
              onClick={() => playAt(clip.from, clip.to, clip.id)}>
              <strong>{clip.id} · {clip.label}</strong>
              <span>{time(clip.from)}–{time(clip.to)} · {clip.note}</span>
            </button>
          </li>
        ))}
      </ul>
      <ol ref={transcript} className="practice-transcript" aria-label="可点击时间码的逐字稿">
        {lines.map(([start, speaker, text], index) => (
          <li key={start} aria-current={lineIndex === index ? 'true' : undefined}>
            <button type="button" data-suggested={cue === start || undefined}
              onClick={() => playAt(start, lines[index + 1]?.[0] ?? 30)}>{time(start)}</button>
            <span><strong>{speaker}</strong> {text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
