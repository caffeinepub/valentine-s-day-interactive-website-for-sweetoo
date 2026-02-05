import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

interface IntroSectionProps {
  onYesClick: () => void;
}

const poetryLines = [
  "Tumse milna ek ittefaq tha...",
  "Par tumhe jaanna ek khubsurat safar ban gaya.",
  "You walked into my life with courage,",
  "And I found a home in your smile. 💕"
];

export default function IntroSection({ onYesClick }: IntroSectionProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    if (currentLine < poetryLines.length) {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setShowQuestion(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentLine]);

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    setConfetti(true);
    setTimeout(() => {
      onYesClick();
    }, 2000);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <div className="max-w-3xl w-full text-center space-y-8">
        {/* Teddy waving */}
        <div className="animate-bounce-slow mb-8">
          <img 
            src="/assets/generated/teddy-wave-transparent.dim_200x200.png" 
            alt="Teddy waving" 
            className="w-32 h-32 mx-auto"
          />
        </div>

        {/* Welcome text */}
        <h1 className="text-5xl md:text-7xl font-bold text-romantic-primary animate-fade-in">
          Hi Sweetoo 💕
        </h1>

        {/* Poetry lines */}
        <div className="space-y-6 min-h-[200px]">
          {poetryLines.slice(0, currentLine).map((line, index) => (
            <p 
              key={index}
              className="text-2xl md:text-3xl text-romantic-text animate-fade-in-up font-light leading-relaxed"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Question and buttons */}
        {showQuestion && (
          <div className="space-y-8 animate-fade-in-up pt-12">
            <h2 className="text-4xl md:text-5xl font-semibold text-romantic-primary">
              Sweetoo, will you be my Valentine?
            </h2>
            
            <div className="flex gap-6 justify-center items-center flex-wrap">
              <Button
                onClick={handleYesClick}
                size="lg"
                className="bg-romantic-primary hover:bg-romantic-primary-dark text-white px-12 py-6 text-2xl rounded-full shadow-romantic transition-all duration-300 hover:scale-110"
              >
                Yes 💕
              </Button>
              
              <Button
                onMouseEnter={handleNoHover}
                size="lg"
                variant="outline"
                className="border-romantic-secondary text-romantic-secondary px-12 py-6 text-2xl rounded-full transition-all duration-200"
                style={{
                  transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                  pointerEvents: 'none'
                }}
              >
                No 🙄
              </Button>
            </div>
          </div>
        )}

        {/* Confetti hearts */}
        {confetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(30)].map((_, i) => (
              <Heart
                key={i}
                className="absolute text-romantic-accent animate-confetti-fall"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '-50px',
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                  fontSize: `${20 + Math.random() * 30}px`,
                  opacity: 0.7
                }}
                fill="currentColor"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
