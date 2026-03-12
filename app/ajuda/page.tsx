import HelpHeader from "@/src/components/help/HelpHeader";
import FaqAccordion from "@/src/components/help/FaqAccordion";
import QuickStartGuide from "@/src/components/help/QuickStartGuide";
import ContactCards from "@/src/components/help/ContactCards";

export default function HelpPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto animate-in fade-in duration-700 bg-primary min-h-screen">
      <HelpHeader />
      
      <div className="space-y-12">
        <QuickStartGuide />
        
        <div className="grid grid-cols-1 gap-12">
          <FaqAccordion />
          <ContactCards />
        </div>
      </div>
      
      <footer className="mt-12 text-center text-[10px] font-black text-text-muted/30 uppercase tracking-[0.5em]">
        <div>
          ListFlow v1.0 • Manaus/AM
        </div>
        <div>
          Made By - Levy Abreu
        </div>
      </footer>
    </div>
  );
}