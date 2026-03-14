const PalaceSilhouette = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 800 400"
    aria-hidden="true"
    {...props}
  >
    <defs>
      <linearGradient id="palace-gradient" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="hsl(270 50% 80% / 0.1)" />
        <stop offset="50%" stopColor="hsl(320 50% 80% / 0.2)" />
        <stop offset="100%" stopColor="hsl(40 50% 80% / 0.3)" />
      </linearGradient>
    </defs>
    <path
      d="M100 350 L120 350 L120 250 L140 250 L140 200 L160 200 L160 150 L180 150 L180 100 L200 100 L200 150 L220 150 L220 200 L240 200 L240 250 L260 250 L260 350 L280 350 V 200 L300 180 L320 200 V 350 H 350 V 150 L370 120 L390 150 V 350 H 410 V 150 L430 120 L450 150 V 350 H 480 V 200 L500 180 L520 200 V 350 H 540 L540 250 L560 250 L560 200 L580 200 L580 150 L600 150 L600 100 L620 100 L620 150 L640 150 L640 200 L660 200 L660 250 L680 250 L680 350 H 700 L700 380 H 100 V 350 Z"
      fill="url(#palace-gradient)"
      stroke="hsl(40 50% 80% / 0.4)"
      strokeWidth="0.5"
    />
    <path d="M360 120 L370 100 L380 120 Z" fill="hsl(40 50% 80% / 0.5)" />
    <path d="M420 120 L430 100 L440 120 Z" fill="hsl(40 50% 80% / 0.5)" />
  </svg>
);

export default PalaceSilhouette;
