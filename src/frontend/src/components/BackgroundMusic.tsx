import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BackgroundMusicProps {
  shouldPlay: boolean;
}

export default function BackgroundMusic({ shouldPlay }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Create audio element for Tere Hawale (using YouTube embed as audio source)
    // Note: In production, you would use a proper audio file
    if (shouldPlay && !audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
      
      // Using a placeholder - in production, replace with actual audio file
      // For now, we'll use the YouTube embed approach
      setIsReady(true);
    }
  }, [shouldPlay]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  if (!shouldPlay) return null;

  return (
    <>
      {/* YouTube embed for background music - hidden but playing */}
      {isReady && (
        <iframe
          src="https://www.youtube.com/embed/Jt-5eKhEtAw?autoplay=1&loop=1&playlist=Jt-5eKhEtAw&controls=0&showinfo=0&modestbranding=1&rel=0"
          allow="autoplay; encrypted-media"
          className="hidden"
          title="Background Music"
        />
      )}
      
      {/* Mute/Unmute button */}
      <Button
        onClick={toggleMute}
        variant="outline"
        size="icon"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-white/90 backdrop-blur-sm shadow-romantic border-romantic-border hover:bg-romantic-light transition-all duration-300"
      >
        {isMuted ? (
          <VolumeX className="h-5 w-5 text-romantic-primary" />
        ) : (
          <Volume2 className="h-5 w-5 text-romantic-primary" />
        )}
      </Button>
    </>
  );
}
