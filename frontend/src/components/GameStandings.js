import React from 'react';

const cell = { padding: '10px 7px', textAlign: 'right', whiteSpace: 'nowrap', borderBottom: '1px solid #e4edf1' };
const name = { ...cell, textAlign: 'left', whiteSpace: 'normal', overflowWrap: 'anywhere' };

export default function GameStandings({ rows }) {
  return (
    <div role="region" aria-label="Game standings" tabIndex={0} style={{ overflow: 'auto', maxHeight: 580, marginTop: 12 }}>
      <table style={{ borderSpacing: 0, width: '100%', fontSize: '0.8rem', fontVariantNumeric: 'tabular-nums' }}>
        <thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
          <tr style={{ background: '#eff6f8', color: '#30536a' }}>
            <th style={{ ...name, width: '1%', whiteSpace: 'nowrap' }} scope="col">Rank</th>
            <th style={name} scope="col">Name</th>
            <th style={cell} scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.userId} style={{ background: row.isCurrentUser ? '#e2f6fa' : 'white', color: '#183849' }}>
              <td style={{ ...cell, textAlign: 'left' }}>#{row.rank}</td>
              <th scope="row" title={row.displayName} style={name}>{row.isCurrentUser ? 'You' : row.displayName}</th>
              <td style={{ ...cell, fontWeight: 700, color: '#026981' }}>{row.gamePoints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
