/**
 * Utilities for deterministic QR pattern generation, .ics calendar export, and CSV download.
 */

export function generateQrMatrix(seed, size = 21) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const matrix = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (startRow, startCol) => {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        matrix[startRow + r][startCol + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  const isReserved = (r, c) =>
    (r < 8 && c < 8) ||
    (r < 8 && c >= size - 8) ||
    (r >= size - 8 && c < 8);

  let state = hash >>> 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (isReserved(r, c)) continue;
      if (r === 6 || c === 6) {
        matrix[r][c] = (r + c) % 2 === 0;
        continue;
      }
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      matrix[r][c] = (state & 1) === 1;
    }
  }

  return matrix;
}

export function downloadEventIcs(event) {
  const safeTitle = (event.title || 'EventsGhuru Event').replace(/[,;\n]/g, ' ');
  const safeVenue = (event.venue || '').replace(/[,;\n]/g, ' ');
  const content = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//EventsGhuru//Ticketing Platform//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@eventsghuru.com`,
    `SUMMARY:${safeTitle}`,
    `LOCATION:${safeVenue}`,
    `DESCRIPTION:${(event.description || '').slice(0, 200).replace(/\n/g, ' ')}`,
    'DTSTART:20260824T133000Z',
    'DTEND:20260824T163000Z',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.id || 'event'}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadCsv(filename, rows) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const csvLines = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((h) => {
          const val = String(row[h] ?? '').replace(/"/g, '""');
          return `"${val}"`;
        })
        .join(',')
    ),
  ];
  const blob = new Blob([csvLines.join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
