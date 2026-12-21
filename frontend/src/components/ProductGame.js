import React, { useEffect, useRef, useState } from 'react';

export const GAME_BATCH = 'course-game-pilot';
const GAME_URL = 'https://preview.d3dlv0xp5yp67p.amplifyapp.com/';

export default function ProductGame() {
  const dialog = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const modal = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modal.showModal();
    return () => {
      document.body.style.overflow = previous;
      modal.close();
    };
  }, [playing]);

  const button = {
    background: '#ffda60', color: '#152539', fontWeight: 800, fontSize: '1rem',
    border: '2px solid #152539', borderRadius: 10, padding: '10px 20px', cursor: 'pointer',
  };

  return (
    <section style={{ background: '#fff', padding: '2rem', borderRadius: 16 }}>
      <h2 style={{ marginTop: 0 }}>The Canteen Challenge</h2>
      <p>Use the same browser and device to continue your game. Progress is saved locally.</p>
      <button type="button" style={button} onClick={() => setPlaying(true)}>Start Game</button>
      {playing && (
        <dialog ref={dialog} aria-label="The Product Game" onCancel={() => setPlaying(false)}
          style={{ margin: 0, padding: 0, border: 0, width: '100%', maxWidth: 'none',
            height: '100%', maxHeight: 'none', display: 'flex', flexDirection: 'column', background: '#101715' }}>
          <header style={{ padding: 8, textAlign: 'right' }}>
            <button type="button" style={button} onClick={() => setPlaying(false)}>Exit to course</button>
          </header>
          <iframe title="The Product Game" src={GAME_URL} referrerPolicy="no-referrer"
            style={{ border: 0, width: '100%', flex: 1, minHeight: 0 }} />
        </dialog>
      )}
    </section>
  );
}
