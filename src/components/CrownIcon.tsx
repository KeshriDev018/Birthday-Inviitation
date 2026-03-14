import { Crown } from "lucide-react";

const CrownIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Crown
    className="w-8 h-8 md:w-10 md:h-10 text-gold-light drop-shadow-gold"
    style={{
      animation: "glow 2.5s ease-in-out infinite",
    }}
    {...props}
  />
);

export default CrownIcon;
