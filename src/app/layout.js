import "./globals.css";
import { Outfit, Inter } from 'next/font/google';
import ChatWidget from "@/components/ChatWidget";
import Script from 'next/script';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-heading' });
const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: "Big Island Auto Care | Premium Detailing in Hilo, HI",
  description: "Expert auto detailing, ceramic coating, and paint correction services in Hilo, Hawaii. Family-owned and operated.",
};

export default function RootLayout({ children }) {
  const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body>
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-black-50 backdrop-blur-md border-b border-white-10">
          <div className="container mx-auto px-4 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Big Island Auto Care Logo" className="h-12 w-auto mix-blend-screen" />
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
              <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
              <a href="tel:8082388022" className="btn-primary text-sm">Book Now</a>
            </nav>
          </div>
        </header>
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <footer className="bg-surface border-t border-white-10 py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Big Island Auto Care</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Specializing in refinishing your vehicle. Ceramic coatings, paint correction, and premium detailing in Hilo, HI.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Contact</h4>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>1551 Auwae Rd, Hilo, HI 96720</p>
                  <p><a href="tel:8082388022" className="hover:text-primary">(808) 238-8022</a></p>
                  <p><a href="mailto:bigislandautocare@gmail.com" className="hover:text-primary">bigislandautocare@gmail.com</a></p>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-4">Hours</h4>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>Mon - Fri: 8:00 AM – 5:00 PM</p>
                  <p>Sat - Sun: Closed</p>
                </div>
              </div>
            </div>
            <div className="text-center text-xs text-gray-500 pt-8 border-t border-white-5">
              © {new Date().getFullYear()} Big Island Auto Care LLC. All rights reserved.
            </div>
          </div>
        </footer>
        <ChatWidget />
      </body>
    </html>
  );
}
