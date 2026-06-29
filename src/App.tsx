import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Lenis from "lenis";

import { LoadingScreen } from "@/components/LoadingScreen";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { Statistics } from "@/components/Statistics";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { WhyChoose } from "@/components/WhyChoose";
import { Process } from "@/components/Process";
import { Portfolio } from "@/components/Portfolio";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { Certificates } from "@/components/Certificates";
import { Awards } from "@/components/Awards";
import { GitHub } from "@/components/GitHub";
import { Blog } from "@/components/Blog";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingUI } from "@/components/FloatingUI";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background text-foreground overflow-x-hidden dark">
      <CustomCursor />
      <ScrollProgress />
      <LoadingScreen />
      
      <Navbar />
      
      <main className="flex flex-col w-full relative z-10">
        <Hero />
        <TrustedBy />
        <Statistics />
        <About />
        <Services />
        <TechStack />
        <WhyChoose />
        <Process />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <Certificates />
        <Awards />
        <GitHub />
        <Blog />
        <FAQ />
        <Contact />
      </main>
      
      <Footer />
      <FloatingUI />
    </div>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    
    return () => {
      lenis.destroy();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={Home} />
            <Route component={Home} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
