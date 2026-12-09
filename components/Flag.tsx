// Banderas simples en SVG (los emojis de bandera no se ven en Windows).
export default function Flag({ code }: { code: string }) {
  const common = { width: 26, height: 18, viewBox: '0 0 26 18', 'aria-hidden': true, className: 'flag' } as const;
  if (code === 'es') return ( // Argentina
    <svg {...common}><rect width="26" height="18" fill="#fff" /><rect width="26" height="6" fill="#74ACDF" /><rect y="12" width="26" height="6" fill="#74ACDF" /><circle cx="13" cy="9" r="2.2" fill="#F6B40E" /></svg>
  );
  if (code === 'en') return ( // Estados Unidos
    <svg {...common}><rect width="26" height="18" fill="#fff" />{[0, 2, 4, 6, 8, 10, 12, 14, 16].map((y) => y % 4 === 0 && <rect key={y} y={y * 1.0} width="26" height="2" fill="#B22234" />)}<rect y="0" width="26" height="2.6" fill="#B22234" /><rect width="11" height="9.6" fill="#3C3B6E" /></svg>
  );
  return ( // Brasil
    <svg {...common}><rect width="26" height="18" fill="#009C3B" /><path d="M13 2.2 23.2 9 13 15.8 2.8 9z" fill="#FFDF00" /><circle cx="13" cy="9" r="3.6" fill="#002776" /></svg>
  );
}
