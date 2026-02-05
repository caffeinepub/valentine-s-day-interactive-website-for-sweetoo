import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const storySegments = [
  {
    title: "Our College Story 🎓",
    lines: [
      "That day in college, when you walked up to me first...",
      "I didn't know courage could look so beautiful.",
      "Tumhari himmat ne mujhe tumhara deewana bana diya."
    ]
  },
  {
    title: "What I Admire 👑",
    lines: [
      "Your independence isn't just inspiring—it's magnetic.",
      "The way you work hard, chase your dreams...",
      "Tumhari mehnat aur hausla dekh kar dil khush ho jata hai."
    ]
  },
  {
    title: "My Promise 💍",
    lines: [
      "I don't promise a perfect love story,",
      "But I promise to stand by you through every chapter.",
      "Har mushkil mein, har khushi mein, hamesha saath."
    ]
  },
  {
    title: "Forever Support 🌟",
    lines: [
      "Your dreams are mine to protect,",
      "Your struggles are mine to share,",
      "Tumhara saath dena mera farz hai, mera pyaar hai."
    ]
  }
];

interface StorytellingProps {
  onComplete: () => void;
}

export default function StorytellingSection({ onComplete }: StorytellingProps) {
  const [currentSegment, setCurrentSegment] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    const segment = storySegments[currentSegment];
    if (currentLine < segment.lines.length) {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentSegment]);

  const handleNext = () => {
    if (currentSegment < storySegments.length - 1) {
      setCurrentSegment(currentSegment + 1);
      setCurrentLine(0);
    } else {
      onComplete();
    }
  };

  const segment = storySegments[currentSegment];
  const isComplete = currentLine >= segment.lines.length;

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-3xl w-full space-y-8">
        <Card className="p-8 md:p-12 bg-white/90 backdrop-blur-sm shadow-romantic border-romantic-border rounded-3xl">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-semibold text-romantic-primary text-center animate-fade-in">
              {segment.title}
            </h2>

            <div className="space-y-6 min-h-[250px]">
              {segment.lines.slice(0, currentLine).map((line, index) => (
                <p
                  key={index}
                  className="text-xl md:text-2xl text-romantic-text text-center font-light leading-relaxed animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  {line}
                </p>
              ))}
            </div>

            {isComplete && (
              <div className="flex justify-center animate-fade-in">
                <Button
                  onClick={handleNext}
                  className="bg-romantic-primary hover:bg-romantic-primary-dark text-white px-8 py-6 text-lg rounded-full shadow-romantic transition-all duration-300"
                >
                  {currentSegment < storySegments.length - 1 ? 'Continue 💕' : 'Final Message 💖'}
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Fun elements */}
        {currentSegment === 0 && (
          <div className="flex justify-center gap-8 animate-bounce-slow">
            <img 
              src="/assets/generated/penguin-wave-transparent.dim_200x200.png" 
              alt="Penguin" 
              className="w-24 h-24"
            />
          </div>
        )}

        {currentSegment === 1 && (
          <div className="flex justify-center gap-8">
            <Card className="p-4 bg-white/80 rounded-2xl shadow-md animate-float">
              <img 
                src="/assets/generated/cute-chocolate-transparent.dim_150x100.png" 
                alt="Chocolate" 
                className="w-20 h-auto"
              />
              <p className="text-center mt-2 text-sm">🍫</p>
            </Card>
            <Card className="p-4 bg-white/80 rounded-2xl shadow-md animate-float" style={{ animationDelay: '0.3s' }}>
              <img 
                src="/assets/generated/cute-chole-bhature-transparent.dim_150x100.png" 
                alt="Chole Bhature" 
                className="w-20 h-auto"
              />
              <p className="text-center mt-2 text-sm">🥘</p>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
