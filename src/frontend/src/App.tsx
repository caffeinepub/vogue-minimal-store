import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ContactSection from "./components/ContactSection";
import FeaturedCollections from "./components/FeaturedCollections";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import NewArrivals from "./components/NewArrivals";
import SiteFooter from "./components/SiteFooter";
import SpecialOffers from "./components/SpecialOffers";
import DraggableSection from "./components/editor/DraggableSection";
import EditToolbar from "./components/editor/EditToolbar";
import { EditModeProvider, useEditMode } from "./context/EditModeContext";

const queryClient = new QueryClient();

const sectionMap: Record<string, React.ReactNode> = {
  hero: <HeroSection />,
  collections: <FeaturedCollections />,
  arrivals: <NewArrivals />,
  offers: <SpecialOffers />,
  contact: <ContactSection />,
};

function AppContent() {
  const { sectionOrder } = useEditMode();

  return (
    <div className="min-h-screen bg-background text-foreground pb-14">
      <Header />
      <main>
        {sectionOrder.map((id, i) => (
          <DraggableSection key={id} id={id} index={i}>
            {sectionMap[id]}
          </DraggableSection>
        ))}
      </main>
      <SiteFooter />
      <EditToolbar />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <EditModeProvider>
        <AppContent />
        <Toaster position="top-right" />
      </EditModeProvider>
    </QueryClientProvider>
  );
}
