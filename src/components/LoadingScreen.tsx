import { useEffect, useState } from "react";
import logo from "@/assets/constems-logo-circle.png";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 1800);
    const done = setTimeout(onComplete, 2200);
    return () => { clearTimeout(timer); clearTimeout(done); };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-400 ${fadeOut ? "opacity-0" : "opacity-100"}`}>
      <img src={logo} alt="Constems AI" className="w-32 h-32" />
    </div>
  );
};

export default LoadingScreen;
