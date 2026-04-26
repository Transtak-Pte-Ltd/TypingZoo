/** Simple mascot SVG face with mood expressions */
export type MascotMood = 'idle' | 'happy' | 'sad';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
}

const MOUTH: Record<MascotMood, string> = {
  idle: 'M 36 56 Q 50 62 64 56',
  happy: 'M 34 54 Q 50 68 66 54',
  sad: 'M 34 62 Q 50 50 66 62',
};

export function Mascot({ mood = 'idle', size = 100 }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label={`Mascot feeling ${mood}`}
      role="img"
    >
      {/* Body */}
      <circle cx="50" cy="50" r="44" fill="#FCD34D" stroke="#F59E0B" strokeWidth="3" />
      {/* Eyes */}
      <circle cx="36" cy="40" r="6" fill="#1F2937" />
      <circle cx="64" cy="40" r="6" fill="#1F2937" />
      {/* Eye shine */}
      <circle cx="38" cy="37" r="2" fill="white" />
      <circle cx="66" cy="37" r="2" fill="white" />
      {/* Mouth */}
      <path
        d={MOUTH[mood]}
        fill="none"
        stroke="#1F2937"
        strokeWidth="3"
        strokeLinecap="round"
        className="transition-all duration-300"
      />
      {/* Happy blush */}
      {mood === 'happy' && (
        <>
          <ellipse cx="26" cy="55" rx="8" ry="5" fill="#FCA5A5" opacity="0.6" />
          <ellipse cx="74" cy="55" rx="8" ry="5" fill="#FCA5A5" opacity="0.6" />
        </>
      )}
    </svg>
  );
}
