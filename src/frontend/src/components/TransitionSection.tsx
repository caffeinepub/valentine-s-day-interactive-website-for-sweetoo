import { useEffect } from 'react';

interface TransitionSectionProps {
  onComplete: () => void;
}

export default function TransitionSection({ onComplete }: TransitionSectionProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <div className="max-w-3xl w-full text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <p className="text-3xl md:text-4xl text-romantic-primary font-medium">
            Good choice 😌💘
          </p>
          <p className="text-2xl md:text-3xl text-romantic-text font-light leading-relaxed">
            Now that you chose me, Sweetoo…
          </p>
          <p className="text-2xl md:text-3xl text-romantic-text font-light leading-relaxed">
            let me ask you a few questions 💕
          </p>
        </div>

        {/* Floating emojis */}
        <div className="flex justify-center gap-8 text-6xl animate-float">
          <span className="animate-bounce-slow">💖</span>
          <span className="animate-bounce-slow" style={{ animationDelay: '0.2s' }}>✨</span>
          <span className="animate-bounce-slow" style={{ animationDelay: '0.4s' }}>🥰</span>
        </div>
      </div>
    </section>
  );
}
