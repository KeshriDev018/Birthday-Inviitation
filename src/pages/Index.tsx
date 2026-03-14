import { useState, useRef } from "react";
import RoyalCurtain from "@/components/RoyalCurtain";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import FamilySection from "@/components/FamilySection";
import InvitationCard from "@/components/InvitationCard";
import CountdownSection from "@/components/CountdownSection";
import GallerySection from "@/components/GallerySection";
import BlessingsSection from "@/components/BlessingsSection";
import ClosingSection from "@/components/ClosingSection";

const Index = () => {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleCurtainOpen = () => {
    setCurtainOpen(true);
  };

  const handleCurtainComplete = () => {
    setShowContent(true);
  };

  const handleEnter = () => {
    contentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <RoyalCurtain isOpen={curtainOpen} onComplete={handleCurtainComplete} />

      {/* Auto-open curtain after 3 seconds or on click */}
      {!curtainOpen && (
        <div
          className="fixed inset-0 z-[60] cursor-pointer"
          onClick={handleCurtainOpen}
        />
      )}

      {/* Auto-open after delay */}
      {!curtainOpen && (
        <AutoOpen onOpen={handleCurtainOpen} delay={4000} />
      )}

      <HeroSection onEnter={handleEnter} />

      <div ref={contentRef}>
        <TimelineSection />
        <FamilySection />
        <InvitationCard />
        <CountdownSection />
        <GallerySection />
        <BlessingsSection />
        <ClosingSection />
      </div>
    </div>
  );
};

import { useEffect } from "react";

const AutoOpen = ({ onOpen, delay }: { onOpen: () => void; delay: number }) => {
  useEffect(() => {
    const id = setTimeout(onOpen, delay);
    return () => clearTimeout(id);
  }, [onOpen, delay]);

  return null;
};

export default Index;
