import { useEffect, useState } from 'react';

export default function FinalMessage() {
  const [showMessage, setShowMessage] = useState(false);
  const [showCharacters, setShowCharacters] = useState(false);
  const [showTagline, setShowTagline] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowMessage(true), 500);
    const timer2 = setTimeout(() => setShowCharacters(true), 3000);
    const timer3 = setTimeout(() => setShowTagline(true), 5000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative">
      <div className="max-w-4xl w-full text-center space-y-12">
        {showMessage && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-semibold text-romantic-primary">
              Sweetoo, thank you for choosing me. ❤️
            </h2>
            
            <div className="space-y-6 text-xl md:text-2xl text-romantic-text font-light leading-relaxed">
              <p className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                I don't promise perfection —
              </p>
              <p className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                I promise honesty, respect, support,
              </p>
              <p className="animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
                and a love that will stand with you
              </p>
              <p className="animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
                through every struggle, every dream, and every lifetime.
              </p>
            </div>
          </div>
        )}

        {showCharacters && (
          <div className="flex justify-center animate-fade-in">
            <img 
              src="/assets/generated/teddy-penguin-hug-transparent.dim_300x200.png" 
              alt="Teddy and Penguin hugging" 
              className="w-64 h-auto animate-pulse-slow"
            />
          </div>
        )}

        {showTagline && (
          <div className="space-y-8 animate-fade-in">
            <div className="relative">
              <img 
                src="/assets/generated/sparkle-effects-transparent.dim_300x300.png" 
                alt="Sparkles" 
                className="w-32 h-32 mx-auto animate-spin-slow opacity-70"
              />
            </div>
            
            <p className="text-3xl md:text-4xl font-light text-romantic-primary animate-pulse-slow">
              Just... chosen 💖
            </p>

            <div className="flex justify-center gap-4 text-4xl animate-heartbeat">
              <span>💕</span>
              <span style={{ animationDelay: '0.2s' }}>💖</span>
              <span style={{ animationDelay: '0.4s' }}>💕</span>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="pt-16 text-romantic-muted-text text-sm animate-fade-in" style={{ animationDelay: '2s' }}>
          <p>© 2025. Built with 💕 using <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="hover:text-romantic-primary transition-colors">caffeine.ai</a></p>
        </footer>
      </div>
    </section>
  );
}
