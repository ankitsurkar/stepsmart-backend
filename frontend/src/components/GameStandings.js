import React from 'react';

const podiumStyles = {
  1: { background: '#fff8e5', borderColor: '#f1cf72', accent: '#b7790a', marker: '🏆' },
  2: { background: '#f5f7f8', borderColor: '#d8e0e5', accent: '#667985' },
  3: { background: '#fff5ee', borderColor: '#e9c7aa', accent: '#a86636' },
};

function getInitials(value) {
  const words = String(value || 'Player').trim().split(/\s+/).filter(Boolean);
  return words.length > 1
    ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
    : (words[0] || 'P').slice(0, 2).toUpperCase();
}

function PodiumCard({ row }) {
  const style = podiumStyles[row.rank];
  if (!style) return null;
  return (
    <div
      style={{
        minWidth: 0,
        minHeight: row.rank === 1 ? 128 : 114,
        padding: '0.7rem 0.35rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.28rem',
        border: row.rank === 1 ? '1px solid #f0c84d' : `1px solid ${style.borderColor}`,
        borderRadius: '14px',
        background: style.background,
        boxShadow: row.rank === 1 ? '0 7px 16px rgba(220, 166, 24, 0.2), inset 0 -3px 0 rgba(246, 199, 61, 0.55)' : '0 3px 10px rgba(15, 40, 80, 0.07)',
        transform: row.rank === 1 ? 'translateY(-5px)' : 'none',
        boxSizing: 'border-box',
      }}
      aria-label={`Rank ${row.rank}, ${row.displayName}, ${row.gamePoints} points`}
    >
      <span aria-hidden="true" style={{ color: style.accent, fontSize: row.rank === 1 ? '1.55rem' : '1.3rem', lineHeight: 1 }}>
        {style.marker}
      </span>
      <span style={{ width: row.rank === 1 ? 36 : 33, height: row.rank === 1 ? 36 : 33, display: 'grid', placeItems: 'center', marginTop: -7, borderRadius: '50%', background: row.rank === 1 ? '#ffd65a' : row.rank === 2 ? '#d9e1e6' : '#f3c19b', color: row.rank === 1 ? '#895a00' : style.accent, boxShadow: `0 2px 6px ${style.borderColor}`, fontSize: row.rank === 1 ? '1.05rem' : '0.95rem', fontWeight: 900, lineHeight: 1 }}>{row.rank}</span>
      <span title={row.displayName} style={{ width: '100%', minHeight: '2.15em', fontSize: '0.75rem', lineHeight: 1.08, fontWeight: 750, color: '#183849', textAlign: 'center', overflowWrap: 'anywhere', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {row.displayName || 'Player'}
      </span>
      <span style={{ color: '#183849', fontSize: '0.88rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
        {Number(row.gamePoints) || 0}<span style={{ fontSize: '0.68rem', marginLeft: '2px', fontWeight: 600 }}>pts</span>
      </span>
    </div>
  );
}

export default function GameStandings({ rows }) {
  const rankedRows = [...(rows || [])].sort((a, b) => (a.rank || Infinity) - (b.rank || Infinity));
  const topThree = rankedRows.filter(row => row.rank >= 1 && row.rank <= 3);
  const podiumRows = [2, 1, 3].map(rank => topThree.find(row => row.rank === rank)).filter(Boolean);
  const remainingRows = rankedRows.filter(row => row.rank > 3);
  const currentUser = rankedRows.find(row => row.isCurrentUser);
  const maxPoints = Math.max(0, ...rankedRows.map(row => Number(row.gamePoints) || 0));
  const initialsStyle = {
    width: 30,
    height: 30,
    flex: '0 0 30px',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '50%',
    background: '#e8f3f6',
    color: '#027A9B',
    fontSize: '0.67rem',
    fontWeight: 800,
  };

  return (
    <div
      role="region"
      aria-label="Game standings"
      tabIndex={0}
      style={{
        marginTop: 12,
        height: 520,
        maxHeight: 580,
        minHeight: 360,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        color: '#183849',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', padding: '0.05rem 0.1rem 0.35rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', minWidth: 0 }}>
          <span aria-hidden="true" style={{ fontSize: '1.45rem', lineHeight: 1 }}></span>
          <span style={{ fontSize: '1.08rem', fontWeight: 850, color: '#142b3a', whiteSpace: 'nowrap' }}>Game standings</span>
        </div>
        <span style={{ flex: '0 0 auto', padding: '0.32rem 0.55rem', border: '1px solid #42b8c3', borderRadius: 999, background: '#f4fcfd', color: '#027a9b', fontSize: '0.67rem', fontWeight: 750 }}>
          {rankedRows.length} {rankedRows.length === 1 ? 'Participant' : 'Participants'}
        </span>
      </div>
      <p style={{ margin: '0 0 0.6rem', color: '#526879', fontSize: '0.76rem', lineHeight: 1.4 }}>
        Each completed day earns 70 points plus up to 30 for finishing on time (IST).
      </p>
      <div aria-label="Top three participants" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', alignItems: 'end', gap: '0.4rem', padding: '0.45rem 0.1rem 0.65rem' }}>
        {podiumRows.map(row => <PodiumCard key={row.userId} row={row} />)}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.55rem 0.15rem', borderTop: '1px solid #e7eef2', borderBottom: '1px solid #e7eef2' }}>
        <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#183849' }}>All players</span>
        <span style={{ fontSize: '0.7rem', color: '#647b89' }}>{rankedRows.length} {rankedRows.length === 1 ? 'participant' : 'participants'}</span>
      </div>

      <div
        role="list"
        aria-label="Other rankings"
        className="no-scrollbar"
        style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', overflowX: 'hidden', padding: '0.35rem 0.05rem 1.1rem' }}
      >
        {remainingRows.map(row => {
          const score = Number(row.gamePoints) || 0;
          const fill = maxPoints > 0 ? Math.max(score > 0 ? 4 : 0, (score / maxPoints) * 100) : 0;
          return (
            <div
              role="listitem"
              key={row.userId}
              className="game-standing-row"
              style={{
                minWidth: 0,
                display: 'grid',
                gridTemplateColumns: '36px 34px minmax(0, 1fr) auto',
                alignItems: 'center',
                gap: '0.42rem',
                minHeight: 56,
                padding: '0.42rem 0.1rem',
                borderBottom: '1px solid #edf2f5',
                background: row.isCurrentUser ? '#f0fafb' : 'transparent',
                borderRadius: row.isCurrentUser ? '10px' : 0,
                boxSizing: 'border-box',
              }}
            >
              <span style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', minWidth: 36, height: 30, borderRadius: '999px', background: '#eef3f6', color: '#365363', fontSize: '0.75rem', fontWeight: 850 }}>
                #{row.rank}
              </span>
              <span aria-hidden="true" style={{ ...initialsStyle, width: 34, height: 34, flex: '0 0 34px', fontSize: '0.72rem' }}>{getInitials(row.displayName)}</span>
              <div style={{ minWidth: 0 }}>
                <div title={row.displayName} style={{ color: '#183849', fontSize: '0.79rem', fontWeight: row.isCurrentUser ? 800 : 750, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {row.displayName || 'Player'}
                </div>
                <div aria-hidden="true" style={{ height: 7, marginTop: 5, borderRadius: 999, background: '#e5edf1', overflow: 'hidden' }}>
                  <div style={{ width: `${fill}%`, height: '100%', background: '#0786a0', borderRadius: 999 }} />
                </div>
              </div>
              <span style={{ minWidth: 42, textAlign: 'right', color: '#026981', fontSize: '0.82rem', fontWeight: 850 }}>{score} <span style={{ fontSize: '0.69rem' }}>pts</span></span>
            </div>
          );
        })}
        {rankedRows.length === 0 && (
          <div role="status" style={{ padding: '1.25rem 0.25rem', color: '#647b89', fontSize: '0.78rem', textAlign: 'center' }}>
            Standings are not available yet.
          </div>
        )}
      </div>

      <div
        style={{
          flex: '0 0 auto',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.8rem 0.75rem',
          border: '1px solid #cce9ed',
          borderRadius: '12px',
          background: '#eff9fa',
          boxShadow: '0 -4px 12px rgba(15, 40, 80, 0.05)',
        }}
        aria-label="Your standing"
      >
        {currentUser ? (
          <div style={{ width: '100%', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#027A9B', fontSize: '0.66rem', fontWeight: 900, letterSpacing: '0.035em', textTransform: 'uppercase' }}>
                <span aria-hidden="true">◎</span> Your standing
              </div>
              <span style={{ padding: '0.18rem 0.45rem', border: '1px solid #48bdc9', borderRadius: 999, color: '#027a9b', background: '#f8ffff', fontSize: '0.6rem', fontWeight: 800, whiteSpace: 'nowrap' }}>Your position</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <span style={{ ...initialsStyle, width: 48, height: 48, flex: '0 0 48px', background: '#d7eff2', fontSize: '0.95rem' }}>{getInitials(currentUser.displayName)}</span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div title={currentUser.displayName} style={{ color: '#183849', fontSize: '0.84rem', fontWeight: 850, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser.displayName || 'You'}
                </div>
                <div style={{ color: '#5c7885', fontSize: '0.63rem', marginTop: 2 }}>Keep going! Every point counts.</div>
              </div>
              <div style={{ width: 1, alignSelf: 'stretch', background: '#b9e2e6' }} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2, flex: '0 0 auto', minWidth: 42 }}>
                <span style={{ color: '#183849', fontSize: '1.08rem', fontWeight: 900 }}>#{currentUser.rank || '—'}</span>
                <span style={{ color: '#026981', fontSize: '0.8rem', fontWeight: 850 }}>{Number(currentUser.gamePoints) || 0} pts</span>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ minWidth: 0 }}>
            <div style={{ color: '#027A9B', fontSize: '0.64rem', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Your standing</div>
            <div role="status" style={{ color: '#647b89', fontSize: '0.75rem' }}>Your ranking is not available yet.</div>
          </div>
        )}
      </div>
    </div>
  );
}
