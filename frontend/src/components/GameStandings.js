import React from 'react';

const cell = { padding: '10px 7px', textAlign: 'right', whiteSpace: 'nowrap', borderBottom: '1px solid #e4edf1' };
const name = { ...cell, textAlign: 'left', position: 'sticky', left: 0, background: 'inherit', maxWidth: 122, overflow: 'hidden', textOverflow: 'ellipsis' };

export default function GameStandings({ rows }) {
  const lastDay = rows.reduce((last, row) => Math.max(last, ...Object.keys(row.days || {}).map(Number)), 3);
  const days = Array.from({ length: Math.min(lastDay, 30) }, (_, i) => String(i + 1).padStart(2, '0'));
  return (
    <div role="region" aria-label="Game standings by day" tabIndex={0} style={{ overflow: 'auto', maxHeight: 580, marginTop: 12 }}>
      <table style={{ borderSpacing: 0, width: '100%', fontSize: '0.8rem', fontVariantNumeric: 'tabular-nums' }}>
        <thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
          <tr style={{ background: '#eff6f8', color: '#30536a' }}>
            <th style={name} scope="col">Rank · Student</th>
            <th style={cell} scope="col">Total</th>
            {days.map(day => <th key={day} style={cell} scope="col">Day {Number(day)}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.userId} style={{ background: row.isCurrentUser ? '#e2f6fa' : 'white', color: '#183849' }}>
              <th scope="row" title={row.displayName} style={name}>#{row.rank} {row.isCurrentUser ? 'You' : row.displayName}</th>
              <td style={{ ...cell, fontWeight: 700, color: '#026981' }}>{row.gamePoints}</td>
              {days.map(day => <td key={day} style={cell}>{row.days?.[day] ?? '—'}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
