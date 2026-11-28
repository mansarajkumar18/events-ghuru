import React, { useMemo } from 'react';
import { generateQrMatrix } from '../utils/qrCode';

const QRCodeSVG = ({ value, size = 144, className = '' }) => {
  const matrix = useMemo(() => generateQrMatrix(value || 'EGTK-DEMO', 21), [value]);
  const cellSize = 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${matrix.length} ${matrix.length}`}
      className={className}
      role="img"
      aria-label={`Ticket QR ${value}`}
    >
      <rect width={matrix.length} height={matrix.length} fill="#ffffff" />
      {matrix.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c * cellSize}
              y={r * cellSize}
              width={cellSize}
              height={cellSize}
              fill="#0F172A"
            />
          ) : null
        )
      )}
    </svg>
  );
};

export default QRCodeSVG;
