import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';

interface Question {
  text: string;
  emojis: string[];
  type: 'text' | 'choice';
  choices?: string[];
}

const questions: Question[] = [
  {
    text: "Why did you choose me, Sweetoo?",
    emojis: ['🥹', '❤️', '✨'],
    type: 'text'
  },
  {
    text: "What made you come to me first that day in college?",
    emojis: ['😌', '💫', '💕'],
    type: 'text'
  },
  {
    text: "What kind of future do you imagine with me by your side?",
    emojis: ['🌸', '🏡', '💍'],
    type: 'text'
  },
  {
    text: "What dream do you want me to support forever?",
    emojis: ['🌱', '🔥', '👑'],
    type: 'text'
  },
  {
    text: "Chole Bhature or Chocolate — what wins every time?",
    emojis: ['🥘', '🍫', '😂'],
    type: 'choice',
    choices: ['Chole Bhature 🥘', 'Chocolate 🍫', 'Both! 😋']
  },
  {
    text: "Who steals food more?",
    emojis: ['😏', '🍴', '💖'],
    type: 'choice',
    choices: ['You 😏', 'Me 🙈', 'We both do! 😂']
  },
  {
    text: "When do you feel safest with me?",
    emojis: ['🫶', '🤍', '🥺'],
    type: 'text'
  },
  {
    text: "What makes you feel calm when we're together?",
    emojis: ['🌙', '✨', '💞'],
    type: 'text'
  },
  {
    text: "Will you still hold my hand when life gets hard?",
    emojis: ['🤝', '❤️', '♾️'],
    type: 'choice',
    choices: ['Always 💕', 'Forever 🤝', 'In every lifetime ♾️']
  },
  {
    text: "Can we choose each other in every lifetime?",
    emojis: ['🔁', '💍', '🥹'],
    type: 'choice',
    choices: ['Yes, always 💍', 'In every universe 🌌', 'Till eternity 🥹']
  }
];

interface QuestionFlowProps {
  onComplete: () => void;
}

export default function QuestionFlow({ onComplete }: QuestionFlowProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState('');
  const [floatingEmojis, setFloatingEmojis] = useState<Array<{ id: number; emoji: string; x: number; y: number }>>([]);

  const handleSubmit = () => {
    if (!answer.trim()) return;

    // Create floating emojis
    const question = questions[currentQuestion];
    const newEmojis = question.emojis.map((emoji, index) => ({
      id: Date.now() + index,
      emoji,
      x: Math.random() * 80 + 10,
      y: Math.random() * 50 + 25
    }));
    setFloatingEmojis([...floatingEmojis, ...newEmojis]);

    // Clear after animation
    setTimeout(() => {
      setFloatingEmojis([]);
    }, 3000);

    // Move to next question
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setAnswer('');
      } else {
        onComplete();
      }
    }, 2000);
  };

  const question = questions[currentQuestion];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative">
      <div className="max-w-2xl w-full">
        <Card className="p-8 md:p-12 bg-white/90 backdrop-blur-sm shadow-romantic border-romantic-border rounded-3xl">
          <div className="space-y-8">
            {/* Progress indicator */}
            <div className="flex justify-center gap-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentQuestion
                      ? 'w-8 bg-romantic-primary'
                      : index < currentQuestion
                      ? 'w-2 bg-romantic-accent'
                      : 'w-2 bg-romantic-muted'
                  }`}
                />
              ))}
            </div>

            {/* Question */}
            <h2 className="text-2xl md:text-3xl font-medium text-romantic-primary text-center leading-relaxed animate-fade-in">
              {question.text}
            </h2>

            {/* Answer input */}
            <div className="space-y-4 animate-fade-in-up">
              {question.type === 'text' ? (
                <Textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Share your heart..."
                  className="min-h-[120px] text-lg border-romantic-border focus:border-romantic-primary rounded-2xl resize-none"
                />
              ) : (
                <div className="space-y-3">
                  {question.choices?.map((choice, index) => (
                    <Button
                      key={index}
                      onClick={() => {
                        setAnswer(choice);
                        setTimeout(handleSubmit, 300);
                      }}
                      variant="outline"
                      className="w-full py-6 text-lg border-romantic-border hover:bg-romantic-light hover:border-romantic-primary rounded-2xl transition-all duration-300"
                    >
                      {choice}
                    </Button>
                  ))}
                </div>
              )}

              {question.type === 'text' && (
                <Button
                  onClick={handleSubmit}
                  disabled={!answer.trim()}
                  className="w-full bg-romantic-primary hover:bg-romantic-primary-dark text-white py-6 text-lg rounded-2xl shadow-romantic transition-all duration-300"
                >
                  Continue 💕
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Floating emojis */}
      {floatingEmojis.map((item) => (
        <div
          key={item.id}
          className="fixed text-5xl animate-emoji-float pointer-events-none z-50"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`
          }}
        >
          {item.emoji}
        </div>
      ))}
    </section>
  );
}
