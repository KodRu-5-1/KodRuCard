
import React from 'react';

interface BodyGraphProps {
  highlightedGate?: string;
  highlightedCenter?: string;
}

// Simplified gate positions within their centers
const GATE_POSITIONS: Record<string, { x: number; y: number }> = {
    // Glava
    '64': { x: 150, y: 30 }, '61': { x: 150, y: 50 }, '63': { x: 150, y: 70 },
    // Adžna
    '47': { x: 150, y: 110 }, '24': { x: 150, y: 130 }, '4': { x: 150, y: 150 }, '11': { x: 120, y: 130 }, '43': { x: 180, y: 130 }, '17': { x: 150, y: 170 },
    // Grlo
    '62': { x: 150, y: 210 }, '23': { x: 150, y: 230 }, '56': { x: 150, y: 250 }, '35': { x: 120, y: 240 }, '12': { x: 180, y: 240 }, '45': { x: 180, y: 220 }, '33': { x: 120, y: 220 }, '8': { x: 120, y: 260 }, '31': { x: 180, y: 260 }, '20': { x: 150, y: 270 }, '16': { x: 150, y: 290 },
    // G Centar
    '1': { x: 150, y: 330 }, '13': { x: 150, y: 350 }, '7': { x: 150, y: 370 }, '2': { x: 120, y: 340 }, '15': { x: 180, y: 340 }, '46': { x: 120, y: 360 }, '25': { x: 180, y: 360 }, '10': { x: 150, y: 390 },
    // Srce (Ego)
    '51': { x: 230, y: 330 }, '21': { x: 230, y: 350 }, '26': { x: 230, y: 370 }, '40': { x: 230, y: 390 },
    // Slezina
    '44': { x: 70, y: 330 }, '50': { x: 70, y: 350 }, '32': { x: 70, y: 370 }, '57': { x: 70, y: 390 }, '48': { x: 70, y: 410 }, '18': { x: 70, y: 430 }, '28': { x: 70, y: 450 },
    // Sakral
    '27': { x: 150, y: 440 }, '42': { x: 150, y: 460 }, '3': { x: 150, y: 480 }, '9': { x: 120, y: 460 }, '5': { x: 180, y: 460 }, '34': { x: 150, y: 500 }, '59': { x: 150, y: 520 }, '29': { x: 150, y: 540 },
    // Solarni Pleksus
    '6': { x: 230, y: 440 }, '36': { x: 230, y: 460 }, '22': { x: 230, y: 480 }, '37': { x: 230, y: 500 }, '55': { x: 230, y: 520 }, '30': { x: 230, y: 540 }, '49': { x: 230, y: 560 },
    // Koren
    '19': { x: 150, y: 580 }, '39': { x: 150, y: 600 }, '41': { x: 150, y: 620 }, '60': { x: 120, y: 600 }, '53': { x: 180, y: 600 }, '52': { x: 150, y: 640 }, '58': { x: 70, y: 600 }, '38': { x: 230, y: 600 }, '54': { x: 150, y: 660 },
};

const Center: React.FC<{ name: string; isHighlighted: boolean; children: React.ReactNode }> = ({ name, isHighlighted, children }) => {
  const baseClasses = "transition-all duration-500";
  const highlightedClasses = "fill-indigo-500/80 stroke-indigo-300";
  const defaultClasses = "fill-gray-700/50 stroke-gray-500";
  return <g className={`${baseClasses} ${isHighlighted ? highlightedClasses : defaultClasses}`}>{children}</g>;
};

export const BodyGraph: React.FC<BodyGraphProps> = ({ highlightedGate, highlightedCenter }) => {
  return (
    <div className="flex justify-center items-center p-2 bg-gray-900/30 rounded-lg">
      <svg viewBox="0 0 300 700" className="w-full h-auto">
        <Center name="Glava" isHighlighted={highlightedCenter === 'Glava'}>
            <polygon points="110,10 190,10 150,80" />
        </Center>
        <Center name="Adžna" isHighlighted={highlightedCenter === 'Adžna'}>
            <polygon points="110,180 190,180 150,100" />
        </Center>
        <Center name="Grlo" isHighlighted={highlightedCenter === 'Grlo'}>
            <rect x="110" y="200" width="80" height="80" />
        </Center>
        <Center name="G Centar" isHighlighted={highlightedCenter === 'G Centar'}>
            <polygon points="150,310 190,350 150,390 110,350" />
        </Center>
        <Center name="Srce (Ego)" isHighlighted={highlightedCenter === 'Srce (Ego)'}>
            <polygon points="190,320 270,320 230,400" />
        </Center>
        <Center name="Slezina" isHighlighted={highlightedCenter === 'Slezina'}>
            <polygon points="110,320 30,320 70,460" />
        </Center>
        <Center name="Sakral" isHighlighted={highlightedCenter === 'Sakral'}>
            <rect x="110" y="430" width="80" height="80" />
        </Center>
        <Center name="Solarni Pleksus" isHighlighted={highlightedCenter === 'Solarni Pleksus'}>
            <polygon points="190,430 270,430 230,570" />
        </Center>
        <Center name="Koren" isHighlighted={highlightedCenter === 'Koren'}>
            <rect x="110" y="580" width="80" height="80" />
        </Center>

        {Object.entries(GATE_POSITIONS).map(([gate, pos]) => (
          <text
            key={gate}
            x={pos.x}
            y={pos.y}
            fontSize="10"
            textAnchor="middle"
            alignmentBaseline="middle"
            className={`transition-all duration-500 ${
              gate === highlightedGate
                ? "fill-yellow-300 font-bold text-lg"
                : "fill-gray-400"
            }`}
          >
            {gate}
          </text>
        ))}
      </svg>
    </div>
  );
};
