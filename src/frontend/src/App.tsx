import { useState, useEffect } from 'react';
import IntroSection from './components/IntroSection';
import TransitionSection from './components/TransitionSection';
import QuestionFlow from './components/QuestionFlow';
import StorytellingSection from './components/StorytellingSection';
import FinalMessage from './components/FinalMessage';
import FloatingHearts from './components/FloatingHearts';
import BackgroundMusic from './components/BackgroundMusic';

function App() {
  const [currentSection, setCurrentSection] = useState<'intro' | 'transition' | 'questions' | 'story' | 'final'>('intro');
  const [musicStarted, setMusicStarted] = useState(false);

  const handleYesClick = () => {
    setCurrentSection('transition');
    if (!musicStarted) {
      setMusicStarted(true);
    }
  };

  const handleTransitionComplete = () => {
    setCurrentSection('questions');
  };

  const handleQuestionsComplete = () => {
    setCurrentSection('story');
  };

  const handleStoryComplete = () => {
    setCurrentSection('final');
  };

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <FloatingHearts />
      <BackgroundMusic shouldPlay={musicStarted} />
      
      {currentSection === 'intro' && <IntroSection onYesClick={handleYesClick} />}
      {currentSection === 'transition' && <TransitionSection onComplete={handleTransitionComplete} />}
      {currentSection === 'questions' && <QuestionFlow onComplete={handleQuestionsComplete} />}
      {currentSection === 'story' && <StorytellingSection onComplete={handleStoryComplete} />}
      {currentSection === 'final' && <FinalMessage />}
    </div>
  );
}

export default App;
