import React from 'react';

const headerCell = {
  padding: '12px 10px',
  textAlign: 'center',
  whiteSpace: 'nowrap',
  fontWeight: 700,
  fontSize: '0.8rem',
  letterSpacing: '0.02em',
  color: '#30536a',
  borderBottom: '1px solid #d5eaf0',
  background: '#eff6f8',
};

const bodyCell = {
  padding: '12px 10px',
  textAlign: 'center',
  verticalAlign: 'middle',
  borderBottom: '1px solid #e4edf1',
  fontVariantNumeric: 'tabular-nums',
};

const badgeBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '999px',
  padding: '4px 10px',
  fontSize: '0.8rem',
  fontWeight: 700,
  lineHeight: 1.2,
  whiteSpace: 'nowrap',
};

export default function GameStandings({ rows }) {
  const topRows = Array.isArray(rows) ? rows.slice(0, 5) : [];

  return (
    <div
      role="region"
      aria-label="Game standings"
      tabIndex={0}
      style={{ overflowX: 'auto', maxHeight: 580, marginTop: 12 }}
    >
      <table
        style={{
          borderCollapse: 'separate',
          borderSpacing: 0,
          width: '100%',
          fontSize: '0.85rem',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
          <tr>
            <th style={{ ...headerCell, width: '24%', borderTopLeftRadius: '10px' }} scope="col">
              Rank
            </th>
            <th style={{ ...headerCell, width: '48%' }} scope="col">
              Top 5
            </th>
            <th style={{ ...headerCell, width: '28%', borderTopRightRadius: '10px' }} scope="col">
              Points
            </th>
          </tr>
        </thead>
        <tbody>
          {topRows.map((row, index) => {
            const isLast = index === topRows.length - 1;
            const points = Number.isFinite(row.gamePoints)
              ? row.gamePoints
              : Number.isFinite(row.totalPoints)
                ? row.totalPoints
                : Number.isFinite(row.score)
                  ? row.score
                  : null;
            const rowBg = row.isCurrentUser ? '#e2f6fa' : '#ffffff';
            const borderBottom = isLast ? 'none' : '1px solid #e4edf1';

            return (
              <tr key={row.userId} style={{ background: rowBg, color: '#183849' }}>
                <td style={{ ...bodyCell, borderBottom }}>
                  <span
                    style={{
                      ...badgeBase,
                      background: row.isCurrentUser ? '#cceff7' : '#e8f5f8',
                      color: '#026981',
                      minWidth: '38px',
                    }}
                  >
                    #{row.rank}
                  </span>
                </td>
                <th
                  scope="row"
                  title={row.displayName}
                  style={{
                    ...bodyCell,
                    borderBottom,
                    fontWeight: row.isCurrentUser ? 700 : 600,
                    color: '#183849',
                    overflowWrap: 'anywhere',
                    lineHeight: 1.35,
                  }}
                >
                  {row.isCurrentUser ? 'You' : row.displayName}
                </th>
                <td style={{ ...bodyCell, borderBottom }}>
                  <span
                    style={{
                      ...badgeBase,
                      background: row.isCurrentUser ? '#cceff7' : '#e8f5f8',
                      color: '#026981',
                      minWidth: '54px',
                    }}
                  >
                    {points !== null ? points : '—'}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
