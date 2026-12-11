import { Suspense, lazy } from 'react';
import { CartProvider } from './context/CartContext';
import { PageLoader } from './components/PageLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DigitalMenuSection } from './components/DigitalMenuSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FloatingActions } from './components/FloatingActions';

const SignatureDrinks3D = lazy(() =>
  import('./components/SignatureDrinks3D').then((m) => ({ default: m.SignatureDrinks3D }))
);

export function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#F7F0E5] text-[#211812]">
        <PageLoader />
        <CustomCursor />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />

          <Suspense
            fallback={
              <div className="flex h-96 items-center justify-center bg-[#EFE4D3] text-xs font-semibold uppercase tracking-[0.28em] text-[#70452D]">
                Loading 3D Signature Bar...
              </div>
            }
          >
            <SignatureDrinks3D />
          </Suspense>

          <DigitalMenuSection />
          <GallerySection />
          <ContactSection />
        </main>

        <Footer />
        <CartDrawer />
        <FloatingActions />
      </div>
    </CartProvider>
  );
}

export default App;
