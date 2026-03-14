import goldDivider from "@/assets/gold-divider.png";

const GoldDivider = ({ className = "" }: { className?: string }) => (
  <div className={`flex justify-center ${className}`}>
    <img src={goldDivider} alt="" className="w-48 md:w-64 opacity-70" />
  </div>
);

export default GoldDivider;
