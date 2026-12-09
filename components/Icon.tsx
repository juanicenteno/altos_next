// Íconos de línea simples (24x24, trazo) para datos de las habitaciones.
const PATHS = {
  users: 'M16 20v-1.5a4 4 0 00-4-4H8a4 4 0 00-4 4V20M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a4 4 0 00-3-3.85M15.5 4.15a3.5 3.5 0 010 6.7',
  bed: 'M3 19v-9m0 6h18m0 3v-6a3 3 0 00-3-3h-8v6M7 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  coffee: 'M4 9h13v5a5 5 0 01-5 5H9a5 5 0 01-5-5zM17 10h1.5a2.5 2.5 0 010 5H17M8 3v3m4-3v3',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  tag: 'M3 12V4a1 1 0 011-1h8l9 9-9 9zM8 8h.01',
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}
