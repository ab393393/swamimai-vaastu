import React, { type CSSProperties } from 'react';

// Optical placements leave the central reading area open. Each tuple holds
// desktop and narrow-screen coordinates, followed by the depth layer.
const composition: [string, number, number, number, number, number][] = [
  ['N', 38, 18, 35, 17, 1],
  ['3', 69, 23, 69, 22, 2],
  ['E', 88, 38, 90, 32, 2],
  ['8', 15, 34, 9, 30, 2],
  ['2', 25, 23, 18, 21, 0],
  ['10', 52, 82, 49, 84, 1],
  ['4', 7, 57, 7, 64, 0],
  ['S', 73, 73, 73, 75, 1],
  ['1', 51, 27, 49, 25, 0],
  ['W', 20, 68, 19, 73, 1],
  ['6', 84, 16, 85, 16, 0],
  ['7', 32, 80, 34, 79, 2],
  ['5', 94, 63, 94, 67, 0],
  ['9', 62, 70, 63, 81, 0],
];

export function CosmicAura() {
  return (
    <>
      <div className="cosmic-aura" aria-hidden="true">
        <svg className="aura-orbits" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="currentColor" strokeWidth=".75" transform="rotate(-21 720 450)">
            <ellipse cx="720" cy="450" rx="825" ry="365" />
            <ellipse cx="720" cy="450" rx="841" ry="373" strokeDasharray="1 13" />
            <path d="M-72 533 Q 284 894 881 760 T 1537 274" />
          </g>
        </svg>
        <div className="aura-glyphs">
          {composition.map(([symbol, x, y, mx, my, depth], i) => (
            <i
              key={symbol}
              data-depth={depth}
              style={
                {
                  '--x': x + '%',
                  '--y': y + '%',
                  '--mx': mx + '%',
                  '--my': my + '%',
                  '--tilt': ((i * 17) % 21) - 10 + 'deg',
                } as CSSProperties
              }
            >
              {symbol}
            </i>
          ))}
        </div>
        <canvas />
      </div>
      <button
        hidden
        type="button"
        className="aura-toggle"
        aria-label="Pause background motion"
        title="Pause background motion"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <path className="aura-pause" d="M3 2h2v10H3zm6 0h2v10H9z" />
          <path className="aura-play" d="m3 1 9 6-9 6z" />
        </svg>
      </button>
    </>
  );
}
