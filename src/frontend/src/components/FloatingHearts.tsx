import { Heart } from 'lucide-react';

export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <Heart
          key={i}
          className="absolute text-romantic-accent/20 animate-float-hearts"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
            fontSize: `${20 + Math.random() * 40}px`
          }}
          fill="currentColor"
        />
      ))}
    </div>
  );
}
