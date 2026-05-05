import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, Puzzle, Gamepad2, Orbit } from 'lucide-react';
import { playSuccessSound, playErrorSound, playTypingKeystroke, playSnakeEat } from '../utils/SoundEngine';
import './Games.css';

const grade9Words = [
  "Absolute", "Adventure", "Analyze", "Apparent", "Boundary", "Brilliant", "Campaign", "Capacity", "Character", "Collapse", 
  "Comedy", "Companion", "Constant", "Creative", "Curious", "Decision", "Dialogue", "Discover", "Dynamic", "Educate", 
  "Elephant", "Energy", "Enormous", "Familiar", "Fantasy", "Frequent", "Gallery", "Generous", "Hardware", "Horizon", 
  "Identity", "Illusion", "Imagine", "Journey", "Language", "Library", "Magnetic", "Maximum", "Mystery", "Navigate", 
  "Ordinary", "Parallel", "Physical", "Pleasant", "Pressure", "Relative", "Sequence", "Solution", "Strategy", "Universe"
];

const grade10Words = [
  "Abundance", "Accelerate", "Accessible", "Accumulate", "Adaptation", "Allocate", "Ambiguous", "Anonymous", "Anticipate", "Articulate", 
  "Atmosphere", "Beneficial", "Biological", "Camouflage", "Chronological", "Compensate", "Comprehensive", "Consequence", "Continuous", "Contradict", 
  "Coordinate", "Deficiency", "Deliberately", "Democratic", "Derivative", "Dictionary", "Earthquake", "Ecological", "Efficiency", "Equivalent", 
  "Exaggerate", "Explicitly", "Facilitate", "Formidable", "Foundation", "Hemisphere", "Hypothesis", "Illustrate", "Imperative", "Initiative", 
  "Laboratory", "Manuscript", "Metaphor", "Microscopic", "Millennium", "Phenomenon", "Philosopher", "Proportion", "Revolution", "Vocabulary"
];

const Games = () => {
  const [activeGame, setActiveGame] = useState(null);
  const [activeGrade, setActiveGrade] = useState(9);
  const currentWordList = activeGrade === 9 ? grade9Words : grade10Words;

  // --- TYPING GAME STATE ---
  const [typingScore, setTypingScore] = useState(0);
  const [currentTypingWord, setCurrentTypingWord] = useState('');
  const [typingTimeLeft, setTypingTimeLeft] = useState(100);
  const [inputValue, setInputValue] = useState('');
  const [isTypingGameOver, setIsTypingGameOver] = useState(false);

  // --- GRAMMAR GAME STATE ---
  const [grammarScore, setGrammarScore] = useState(0);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const sentences = [
    { text: "The quick brown fox jumps ____ the lazy dog.", missing: "over", options: ["under", "over", "through", "in"] },
    { text: "She has been working here ____ 2015.", missing: "since", options: ["for", "since", "from", "until"] },
    { text: "If it rains tomorrow, we ____ stay at home.", missing: "will", options: ["would", "will", "are", "do"] }
  ];
  const [grammarGameOver, setGrammarGameOver] = useState(false);

  // --- ARCADE STATE ---
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const flashcards = [
    { q: "What does HTML stand for?", a: "HyperText Markup Language" },
    { q: "What is CSS used for?", a: "Styling web pages" },
    { q: "What is a boolean?", a: "A true or false value" }
  ];
  const [currentCard, setCurrentCard] = useState(0);

  // --- SNAKE GAME STATE ---
  const GRID_SIZE = 20;
  const [snakeBody, setSnakeBody] = useState([{ x: 10, y: 10 }]);
  const [snakeDir, setSnakeDir] = useState({ x: 0, y: -1 });
  const [targetWord, setTargetWord] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [food, setFood] = useState({ x: 5, y: 5, letter: '' });
  const [snakeScore, setSnakeScore] = useState(0);
  const [isSnakeGameOver, setIsSnakeGameOver] = useState(false);
  
  // To prevent rapid reverse direction causing self-collision
  const dirRef = useRef(snakeDir); 

  // --- TYPING GAME LOGIC ---
  useEffect(() => {
    let timerInterval;

    if (activeGame === 'typing' && !isTypingGameOver) {
      if (!currentTypingWord) {
        setCurrentTypingWord(currentWordList[Math.floor(Math.random() * currentWordList.length)]);
        setTypingTimeLeft(100);
      }

      timerInterval = setInterval(() => {
        setTypingTimeLeft((prev) => {
          if (prev <= 0) {
            setIsTypingGameOver(true);
            return 0;
          }
          // Drain 2% every 100ms = 5 seconds total. Increases speed slightly with score.
          return prev - (1.5 + (typingScore / 200)); 
        });
      }, 100);
    }

    return () => clearInterval(timerInterval);
  }, [activeGame, isTypingGameOver, currentTypingWord, currentWordList, typingScore]);

  const handleTypingSubmit = (e) => {
    e.preventDefault();
    if (isTypingGameOver) return;
    const inputLower = inputValue.trim().toLowerCase();
    
    if (inputLower === currentTypingWord.toLowerCase()) {
      playSuccessSound();
      setTypingScore(prev => prev + 10);
      setCurrentTypingWord(currentWordList[Math.floor(Math.random() * currentWordList.length)]);
      setTypingTimeLeft(100); // reset time
      setInputValue('');
    } else {
      playErrorSound();
      setInputValue('');
    }
  };


  // --- GRAMMAR GAME LOGIC (Click instead of drag for better reliability) ---
  const handleGrammarSelect = (option) => {
    if (option === sentences[currentSentenceIndex].missing) {
      playSuccessSound();
      setGrammarScore(prev => prev + 1);
      setTimeout(() => {
        if (currentSentenceIndex < sentences.length - 1) {
          setCurrentSentenceIndex(prev => prev + 1);
        } else {
          setGrammarGameOver(true);
        }
      }, 500);
    } else {
      playErrorSound();
      alert("Syntax Error! Incorrect placement.");
    }
  };


  // --- SNAKE GAME LOGIC ---
  const initSnakeGame = useCallback(() => {
    const word = currentWordList[Math.floor(Math.random() * currentWordList.length)].toUpperCase();
    setTargetWord(word);
    setWordIndex(0);
    setSnakeBody([{ x: 10, y: 10 }]);
    const initialDir = { x: 0, y: -1 };
    setSnakeDir(initialDir);
    dirRef.current = initialDir;
    setSnakeScore(0);
    setIsSnakeGameOver(false);
    spawnFood(word[0], [{ x: 10, y: 10 }]);
  }, []);

  const spawnFood = (letter, currentSnake) => {
    let newX, newY;
    let isOccupied = true;
    while(isOccupied) {
      newX = Math.floor(Math.random() * GRID_SIZE);
      newY = Math.floor(Math.random() * GRID_SIZE);
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newX && segment.y === newY);
    }
    setFood({ x: newX, y: newY, letter });
  };

  useEffect(() => {
    if (activeGame === 'snake' && !isSnakeGameOver) {
      const handleKeyDown = (e) => {
        switch(e.key) {
          case 'ArrowUp':
            if (dirRef.current.y !== 1) setSnakeDir({ x: 0, y: -1 });
            break;
          case 'ArrowDown':
            if (dirRef.current.y !== -1) setSnakeDir({ x: 0, y: 1 });
            break;
          case 'ArrowLeft':
            if (dirRef.current.x !== 1) setSnakeDir({ x: -1, y: 0 });
            break;
          case 'ArrowRight':
            if (dirRef.current.x !== -1) setSnakeDir({ x: 1, y: 0 });
            break;
          default:
            break;
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [activeGame, isSnakeGameOver]);

  useEffect(() => {
    let snakeInterval;
    if (activeGame === 'snake' && !isSnakeGameOver) {
      snakeInterval = setInterval(() => {
        setSnakeBody(prevBody => {
          const head = prevBody[0];
          dirRef.current = snakeDir;
          const newHead = { x: head.x + snakeDir.x, y: head.y + snakeDir.y };

          // Check wall collision
          if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
            setIsSnakeGameOver(true);
            return prevBody;
          }

          // Check self collision
          if (prevBody.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
            setIsSnakeGameOver(true);
            return prevBody;
          }

          const newBody = [newHead, ...prevBody];

          // Check food collision
          if (newHead.x === food.x && newHead.y === food.y) {
            playSnakeEat();
            setSnakeScore(prev => prev + 10);
            const nextIndex = wordIndex + 1;
            if (nextIndex < targetWord.length) {
              setWordIndex(nextIndex);
              spawnFood(targetWord[nextIndex], newBody);
            } else {
              // Word complete! Get new word.
              playSuccessSound();
              setSnakeScore(prev => prev + 50); // bonus
              const newWord = currentWordList[Math.floor(Math.random() * currentWordList.length)].toUpperCase();
              setTargetWord(newWord);
              setWordIndex(0);
              spawnFood(newWord[0], newBody);
            }
          } else {
            newBody.pop(); // Remove tail if no food eaten
          }

          return newBody;
        });
      }, 150);
    }
    return () => clearInterval(snakeInterval);
  }, [activeGame, isSnakeGameOver, snakeDir, food, targetWord, wordIndex]);


  const renderGameViewport = () => {
    if (activeGame === 'typing') {
      return (
        <div className="typing-game-container" style={{ position: 'relative', width: '100%', minHeight: '600px', background: '#000', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {isTypingGameOver ? (
            <div className="game-over-screen">
              <h2>FIREWALL BREACHED</h2>
              <p>Final Score: {typingScore}</p>
              <button className="play-btn cyan-btn" onClick={() => {
                setTypingScore(0);
                setCurrentTypingWord('');
                setIsTypingGameOver(false);
              }}>Restart Protocol</button>
            </div>
          ) : (
            <div style={{ width: '100%', maxWidth: '600px', textAlign: 'center', padding: '2rem', zIndex: 10 }}>
              <div className="score-display" style={{ position: 'absolute', top: '1.5rem', right: '2rem', color: 'var(--accent-cyan)', fontSize: '2rem', fontFamily: 'var(--font-display)' }}>
                Score: {typingScore}
              </div>
              
              <h2 style={{ fontSize: '4rem', color: 'var(--accent-cyan)', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '2rem', textShadow: '0 0 20px rgba(0, 240, 255, 0.5)' }}>
                {currentTypingWord}
              </h2>
              
              <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', marginBottom: '3rem', overflow: 'hidden' }}>
                <div style={{ width: `${typingTimeLeft}%`, height: '100%', background: typingTimeLeft > 30 ? '#00f0ff' : '#ef4444', transition: 'width 0.1s linear, background 0.3s' }}></div>
              </div>
              
              <form className="terminal-input" onSubmit={handleTypingSubmit} style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(0, 240, 255, 0.1)', padding: '1rem 2rem', borderRadius: '30px', border: '1px solid var(--accent-cyan)' }}>
                <span style={{ color: 'var(--accent-cyan)', marginRight: '10px', fontSize: '1.5rem', fontWeight: 'bold' }}>&gt;</span>
                <input 
                  type="text" 
                  placeholder="Type word and press Enter..." 
                  value={inputValue}
                  onChange={(e) => {
                    playTypingKeystroke();
                    setInputValue(e.target.value);
                  }}
                  autoFocus 
                  style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem', outline: 'none', width: '350px' }}
                />
              </form>
            </div>
          )}
        </div>
      );
    }

    if (activeGame === 'grammar') {
      if (grammarGameOver) {
        return (
          <div className="game-over-screen">
            <h2>MODULE COMPLETE</h2>
            <p>Syntax Mastery: {grammarScore}/{sentences.length}</p>
            <button className="play-btn purple-btn" onClick={() => {
              setGrammarScore(0);
              setCurrentSentenceIndex(0);
              setGrammarGameOver(false);
            }}>Restart Protocol</button>
          </div>
        );
      }

      const currentQ = sentences[currentSentenceIndex];
      const parts = currentQ.text.split("____");
      
      return (
        <div className="grammar-game-container">
          <div className="grammar-score">Score: {grammarScore}</div>
          <div className="sentence-builder">
            {parts[0]}
            <span className="drop-zone">____</span>
            {parts[1]}
          </div>
          
          <div className="drag-items">
            {currentQ.options.map((opt, i) => (
              <button 
                key={i} 
                className="grammar-option-btn"
                onClick={() => handleGrammarSelect(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (activeGame === 'arcade') {
      return (
        <div className="arcade-game-container">
          <div className="flashcard-scene" onClick={() => setFlashcardFlipped(!flashcardFlipped)}>
            <motion.div 
              className="flashcard"
              initial={false}
              animate={{ rotateX: flashcardFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: 'spring' }}
            >
              <div className="flashcard-front glass-panel">
                <h4>Question {currentCard + 1}</h4>
                <p>{flashcards[currentCard].q}</p>
                <small>Click to flip</small>
              </div>
              <div className="flashcard-back glass-panel">
                <h4>Answer</h4>
                <p>{flashcards[currentCard].a}</p>
              </div>
            </motion.div>
          </div>
          <div className="flashcard-controls">
            <button onClick={() => {
              setFlashcardFlipped(false);
              setCurrentCard(prev => Math.max(0, prev - 1));
            }}>Previous</button>
            <button onClick={() => {
              setFlashcardFlipped(false);
              setCurrentCard(prev => Math.min(flashcards.length - 1, prev + 1));
            }}>Next</button>
          </div>
        </div>
      );
    }

    if (activeGame === 'snake') {
      return (
        <div className="snake-game-container">
          <div className="snake-header">
            <div className="snake-score">Score: {snakeScore}</div>
            <div className="snake-target-word">
              Target: 
              {targetWord.split('').map((char, i) => (
                <span key={i} className={i < wordIndex ? 'completed-char' : i === wordIndex ? 'active-char' : ''}>
                  {char}
                </span>
              ))}
            </div>
          </div>

          {isSnakeGameOver ? (
            <div className="game-over-screen snake">
              <h2>SIGNAL LOST</h2>
              <p>Final Score: {snakeScore}</p>
              <button className="play-btn green-btn" onClick={initSnakeGame}>Restart Protocol</button>
            </div>
          ) : (
            <div className="snake-grid">
              {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
                const x = idx % GRID_SIZE;
                const y = Math.floor(idx / GRID_SIZE);
                const isSnake = snakeBody.some(segment => segment.x === x && segment.y === y);
                const isHead = snakeBody[0].x === x && snakeBody[0].y === y;
                const isFood = food.x === x && food.y === y;

                return (
                  <div 
                    key={idx} 
                    className={`snake-cell ${isHead ? 'snake-head' : isSnake ? 'snake-body' : isFood ? 'snake-food' : ''}`}
                  >
                    {isFood && <span className="food-letter">{food.letter}</span>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className="games-container container">
      {activeGame === null ? (
        <>
          <header className="games-header">
            <h1>Training <span className="highlight">Holodeck</span></h1>
            <p>Engage in gamified simulations to enhance cognitive reflexes and retention.</p>
            
            <div className="grade-toggle" style={{ marginTop: '2rem' }}>
              <button 
                className={`toggle-btn ${activeGrade === 9 ? 'active cyan' : ''}`}
                onClick={() => setActiveGrade(9)}
              >
                Grade 9 Data
              </button>
              <button 
                className={`toggle-btn ${activeGrade === 10 ? 'active purple' : ''}`}
                onClick={() => setActiveGrade(10)}
              >
                Grade 10 Data
              </button>
            </div>
          </header>

          <div className="game-modules-grid">
            <motion.div 
              className="game-card glass-panel"
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(0, 240, 255, 0.2)' }}
              onClick={() => {
                setActiveGame('typing');
                setIsTypingGameOver(false);
                setTypingScore(0);
                setCurrentTypingWord('');
              }}
            >
              <div className="game-icon cyan">
                <Keyboard size={40} />
              </div>
              <h3>Velocity Typing</h3>
              <p>Intercept falling data packets by typing the correct syntax before they breach the firewall.</p>
              <button className="play-btn cyan-btn">Initiate</button>
            </motion.div>

            <motion.div 
              className="game-card glass-panel"
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(139, 92, 246, 0.2)' }}
              onClick={() => {
                setActiveGame('grammar');
                setCurrentSentenceIndex(0);
                setGrammarScore(0);
                setGrammarGameOver(false);
              }}
            >
              <div className="game-icon purple">
                <Puzzle size={40} />
              </div>
              <h3>Syntax Puzzle</h3>
              <p>Select the correct missing structure to reconstruct the fragmented sentence.</p>
              <button className="play-btn purple-btn">Initiate</button>
            </motion.div>

            <motion.div 
              className="game-card glass-panel"
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(16, 185, 129, 0.2)' }}
              onClick={() => {
                setActiveGame('snake');
                initSnakeGame();
              }}
            >
              <div className="game-icon green">
                <Orbit size={40} />
              </div>
              <h3>Syntax Snake</h3>
              <p>Navigate the grid to collect letters in the correct sequence and build the target word.</p>
              <button className="play-btn green-btn">Initiate</button>
            </motion.div>

            <motion.div 
              className="game-card glass-panel"
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(59, 130, 246, 0.2)' }}
              onClick={() => setActiveGame('arcade')}
            >
              <div className="game-icon blue">
                <Gamepad2 size={40} />
              </div>
              <h3>Arcade Sector</h3>
              <p>Access assorted rapid-fire quizzes, flashcard matching, and time-trial memory challenges.</p>
              <button className="play-btn blue-btn">Initiate</button>
            </motion.div>
          </div>
        </>
      ) : (
        <div className="active-game-view glass-panel">
          <div className="game-top-bar">
            <h2>{activeGame.toUpperCase()} MODULE ACTIVE</h2>
            <button className="exit-btn" onClick={() => setActiveGame(null)}>Abort Simulation</button>
          </div>
          <div className="game-viewport">
            {renderGameViewport()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Games;
