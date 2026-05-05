import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import './Assessment.css';

const grade9Questions = [
  { id: 1, text: 'She ___ to the store yesterday to buy some groceries.', options: ['goes', 'went', 'going', 'gone'], answer: 'went' },
  { id: 2, text: 'I have lived in this city ___ 2015.', options: ['for', 'since', 'in', 'at'], answer: 'since' },
  { id: 3, text: 'If it rains tomorrow, we ___ at home and watch a movie.', options: ['will stay', 'stayed', 'would stay', 'stay'], answer: 'will stay' },
  { id: 4, text: 'My older brother is much taller ___ me.', options: ['then', 'than', 'to', 'from'], answer: 'than' },
  { id: 5, text: 'You ___ wear a uniform to school; it is the rule.', options: ['must', 'might', 'can', 'would'], answer: 'must' },
  { id: 6, text: 'I want to buy a snack, but I don\'t have ___ money left.', options: ['some', 'many', 'any', 'a'], answer: 'any' },
  { id: 7, text: 'He is the ___ student in the entire class.', options: ['smart', 'smarter', 'smartest', 'most smart'], answer: 'smartest' },
  { id: 8, text: 'The novel "The Adventures of Tom Sawyer" ___ written by Mark Twain.', options: ['is', 'was', 'has', 'had'], answer: 'was' },
  { id: 9, text: 'We ___ dinner when the phone suddenly rang.', options: ['eat', 'ate', 'were eating', 'are eating'], answer: 'were eating' },
  { id: 10, text: 'The teacher asked me where I ___.', options: ['live', 'lived', 'living', 'to live'], answer: 'lived' },
  { id: 11, text: 'Neither of the boys ___ the answer to the math problem.', options: ['know', 'knows', 'knowing', 'to know'], answer: 'knows' },
  { id: 12, text: 'He usually ___ coffee in the morning before work.', options: ['drink', 'drinks', 'is drinking', 'drank'], answer: 'drinks' },
  { id: 13, text: 'I look forward to ___ you at the party next week.', options: ['see', 'seeing', 'saw', 'be seen'], answer: 'seeing' },
  { id: 14, text: 'There are only ___ apples left on the table.', options: ['a little', 'a few', 'much', 'any'], answer: 'a few' },
  { id: 15, text: 'The documentary was so ___ that I fell asleep halfway through.', options: ['bored', 'boring', 'bore', 'bores'], answer: 'boring' },
  { id: 16, text: 'Choose the closest synonym for the word "Joyful":', options: ['Sad', 'Happy', 'Angry', 'Tired'], answer: 'Happy' },
  { id: 17, text: 'Choose the correct antonym for the word "Complex":', options: ['Hard', 'Difficult', 'Simple', 'Heavy'], answer: 'Simple' },
  { id: 18, text: 'The scientist conducted an ___ to test his new theory.', options: ['experience', 'experiment', 'expert', 'expect'], answer: 'experiment' },
  { id: 19, text: 'Please ___ the lights before you leave the classroom.', options: ['turn on', 'turn off', 'turn up', 'turn down'], answer: 'turn off' },
  { id: 20, text: 'My grandfather has a huge ___ of rare stamps.', options: ['collection', 'collect', 'collective', 'collecting'], answer: 'collection' },
  { id: 21, text: 'The teacher gave us a lot of ___ to complete over the weekend.', options: ['homeworks', 'homework', 'homeworking', 'home work'], answer: 'homework' },
  { id: 22, text: 'I forgot my wallet. Can I ___ some money from you?', options: ['lend', 'borrow', 'spend', 'save'], answer: 'borrow' },
  { id: 23, text: 'A person who writes books and novels is called an ___.', options: ['actor', 'author', 'artist', 'athlete'], answer: 'author' },
  { id: 24, text: 'The train is scheduled to ___ at the station at 5:00 PM.', options: ['arrive', 'reach', 'come', 'approach'], answer: 'arrive' },
  { id: 25, text: 'Can you give me some good ___ on how to study for exams?', options: ['advices', 'advise', 'advice', 'advising'], answer: 'advice' },
  { id: 26, text: 'Which of the following sentences is punctuated correctly?', options: ['I like apples oranges and bananas.', 'I like apples, oranges, and bananas.', 'I like apples oranges, and bananas.', 'I like, apples, oranges and bananas.'], answer: 'I like apples, oranges, and bananas.' },
  { id: 27, text: 'Identify the noun in this short sentence: "The fast car zoomed past."', options: ['fast', 'car', 'zoomed', 'past'], answer: 'car' },
  { id: 28, text: 'What is the "main idea" of a reading passage?', options: ['The small, specific details', 'The central message or point', 'The author\'s full name', 'The publication date'], answer: 'The central message or point' },
  { id: 29, text: '"Barking dogs seldom bite." This phrase is an example of a:', options: ['Proverb', 'Poem', 'Joke', 'Song'], answer: 'Proverb' },
  { id: 30, text: 'Which word is spelled correctly?', options: ['Recieve', 'Receive', 'Receve', 'Recive'], answer: 'Receive' }
];

const grade10Questions = [
  { id: 1, text: 'By the time we finally arrived at the station, the train ___.', options: ['left', 'has left', 'had left', 'leaves'], answer: 'had left' },
  { id: 2, text: 'If I ___ you, I would study harder for the final exams.', options: ['am', 'was', 'were', 'be'], answer: 'were' },
  { id: 3, text: 'The old library, ___ was built in 1920, desperately needs repairs.', options: ['who', 'which', 'that', 'where'], answer: 'which' },
  { id: 4, text: 'He asked me if I ___ the news about the upcoming school trip.', options: ['have heard', 'had heard', 'hear', 'hearing'], answer: 'had heard' },
  { id: 5, text: 'Rarely ___ such a beautifully painted landscape.', options: ['I have seen', 'have I seen', 'I saw', 'did I see'], answer: 'have I seen' },
  { id: 6, text: 'After months of practice, she is finally used to ___ up early.', options: ['wake', 'wakes', 'waking', 'woke'], answer: 'waking' },
  { id: 7, text: 'Despite ___, the team decided to go for a run outside.', options: ['the rain', 'it rained', 'raining', 'of the rain'], answer: 'the rain' },
  { id: 8, text: 'I wish I ___ more time to finish the science project.', options: ['have', 'had', 'will have', 'am having'], answer: 'had' },
  { id: 9, text: 'Not only ___ late to class, but he also forgot his textbook.', options: ['he was', 'was he', 'is he', 'he is'], answer: 'was he' },
  { id: 10, text: 'The new bridge ___ by next year.', options: ['will be finished', 'will have been finished', 'finishes', 'is finished'], answer: 'will have been finished' },
  { id: 11, text: 'It\'s high time you ___ thinking about your university major.', options: ['start', 'started', 'will start', 'have started'], answer: 'started' },
  { id: 12, text: 'Had I known you were sick, I ___ you a bowl of soup.', options: ['would bring', 'would have brought', 'will bring', 'brought'], answer: 'would have brought' },
  { id: 13, text: 'He suggested ___ for a walk along the river.', options: ['to go', 'going', 'go', 'went'], answer: 'going' },
  { id: 14, text: 'The teenager strongly objected ___ treated like a small child.', options: ['to be', 'to being', 'being', 'be'], answer: 'to being' },
  { id: 15, text: 'You have a terrible cough; you had better ___ a doctor soon.', options: ['see', 'to see', 'seeing', 'saw'], answer: 'see' },
  { id: 16, text: 'The new government policy had a profound ___ on the local economy.', options: ['affect', 'effect', 'afford', 'effort'], answer: 'effect' },
  { id: 17, text: 'She has a clear ___ for learning foreign languages quickly.', options: ['aptitude', 'altitude', 'attitude', 'attribute'], answer: 'aptitude' },
  { id: 18, text: 'His explanation of the math problem was completely ___ ; no one understood it.', options: ['coherent', 'incomprehensible', 'lucid', 'articulate'], answer: 'incomprehensible' },
  { id: 19, text: 'Please ___ from using your mobile phones during the examination.', options: ['retain', 'refrain', 'contain', 'maintain'], answer: 'refrain' },
  { id: 20, text: 'The twins are so identical, it\'s hard to ___ between them.', options: ['distract', 'distinguish', 'distribute', 'dissolve'], answer: 'distinguish' },
  { id: 21, text: 'He came up with a highly ___ plan to solve the environmental issue.', options: ['credible', 'credulous', 'credited', 'crediting'], answer: 'credible' },
  { id: 22, text: 'The successful company decided to ___ its operations overseas.', options: ['expand', 'expend', 'extend', 'pretend'], answer: 'expand' },
  { id: 23, text: 'Her relentless ___ to succeed finally paid off when she won the award.', options: ['determination', 'termination', 'extermination', 'destination'], answer: 'determination' },
  { id: 24, text: 'We need to sit down and find a ___ solution to this ongoing problem.', options: ['viable', 'variable', 'visible', 'valuable'], answer: 'viable' },
  { id: 25, text: 'After the trial, the suspect was completely ___ from all charges.', options: ['acquitted', 'acquired', 'required', 'inquired'], answer: 'acquitted' },
  { id: 26, text: 'What does the idiom "bite the bullet" mean?', options: ['To eat something very hard', 'To face a difficult or unpleasant situation bravely', 'To get angry quickly', 'To run away from danger'], answer: 'To face a difficult or unpleasant situation bravely' },
  { id: 27, text: 'Which sentence contains a "dangling modifier"?', options: ['Walking down the street, the trees were beautiful.', 'Walking down the street, I saw beautiful trees.', 'The trees were beautiful as I walked down the street.', 'I saw beautiful trees while walking down the street.'], answer: 'Walking down the street, the trees were beautiful.' },
  { id: 28, text: 'Identify the sentence written in the passive voice:', options: ['The famous chef cooked the delicious meal.', 'The delicious meal was cooked by the famous chef.', 'The famous chef is cooking the delicious meal.', 'The famous chef has cooked the delicious meal.'], answer: 'The delicious meal was cooked by the famous chef.' },
  { id: 29, text: 'Choose the correct spelling:', options: ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'], answer: 'Accommodate' },
  { id: 30, text: '"He was a lion in battle." This sentence is an example of a:', options: ['Simile', 'Metaphor', 'Personification', 'Hyperbole'], answer: 'Metaphor' }
];

const Assessment = () => {
  const [testActive, setTestActive] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  
  const questions = selectedGrade === 9 ? grade9Questions : grade10Questions;

  useEffect(() => {
    let timer;
    if (testActive && !testCompleted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && testActive && !testCompleted) {
      submitTest();
    }
    return () => clearInterval(timer);
  }, [testActive, testCompleted, timeLeft]);

  const startTest = (grade) => {
    setSelectedGrade(grade);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setTimeLeft(grade === 9 ? 60 * 60 : 75 * 60); // 60 mins for G9, 75 mins for G10
    setTestCompleted(false);
    setTestActive(true);
  };

  const handleOptionSelect = (option) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: option
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const submitTest = () => {
    setTestCompleted(true);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        score++;
      }
    });
    return score;
  };

  if (testCompleted) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="assessment-container container">
        <div className="active-test-environment glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--accent-cyan)' }}>DIAGNOSTIC COMPLETE</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>Operational evaluation has been processed.</p>
          
          <div style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', marginBottom: '2rem', color: percentage >= 70 ? '#0f0' : '#f00' }}>
            {percentage}%
          </div>
          
          <p style={{ marginBottom: '2rem' }}>You correctly answered {score} out of {questions.length} sequences.</p>
          
          <button className="start-test-btn" onClick={() => setTestActive(false)} style={{ maxWidth: '300px', margin: '0 auto' }}>
            Return to Command Center
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="assessment-container container">
      {!testActive ? (
        <>
          <header className="assessment-header">
            <ShieldAlert size={48} className="header-icon" />
            <h1>Diagnostic <span className="highlight">Command Center</span></h1>
            <p>Secure, distraction-free assessment environment. Select your operational level to begin.</p>
          </header>

          <div className="test-portals">
            <motion.div 
              className="test-card glass-panel"
              whileHover={{ scale: 1.02 }}
            >
              <div className="card-glitch-effect"></div>
              <h2>Grade 9 Diagnostic</h2>
              <ul className="test-details">
                <li><CheckCircle2 size={16} /> {grade9Questions.length} Questions</li>
                <li><CheckCircle2 size={16} /> 60 Minutes</li>
                <li><CheckCircle2 size={16} /> Core Foundations</li>
              </ul>
              <button className="start-test-btn" onClick={() => startTest(9)}>
                Initialize G9 Test
              </button>
            </motion.div>

            <motion.div 
              className="test-card glass-panel"
              whileHover={{ scale: 1.02 }}
            >
              <div className="card-glitch-effect"></div>
              <h2>Grade 10 Diagnostic</h2>
              <ul className="test-details">
                <li><CheckCircle2 size={16} /> {grade10Questions.length} Questions</li>
                <li><CheckCircle2 size={16} /> 75 Minutes</li>
                <li><CheckCircle2 size={16} /> Advanced Analytics</li>
              </ul>
              <button className="start-test-btn" onClick={() => startTest(10)}>
                Initialize G10 Test
              </button>
            </motion.div>
          </div>
        </>
      ) : (
        <div className="active-test-environment">
          <div className="test-header glass-panel">
            <div className="test-info">
              <span className="live-indicator"></span>
              <h3>GRADE {selectedGrade} DIAGNOSTIC</h3>
            </div>
            <div className="timer" style={{ color: timeLeft < 300 ? '#f00' : '#ef4444' }}>
              {timeLeft < 300 && <AlertTriangle size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />}
              Time Remaining: {formatTime(timeLeft)}
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar">
              <motion.div 
                className="progress-fill" 
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span className="progress-text">Sequence {currentQuestionIndex + 1} of {questions.length}</span>
          </div>

          <div className="question-container glass-panel">
            <h4 className="question-text">
              {questions[currentQuestionIndex].text}
            </h4>
            
            <div className="options-list">
              {questions[currentQuestionIndex].options.map((option, idx) => {
                const isSelected = answers[currentQuestionIndex] === option;
                return (
                  <div 
                    key={idx} 
                    className={`option ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleOptionSelect(option)}
                  >
                    {isSelected ? (
                      <CheckCircle2 size={20} className="text-cyan" />
                    ) : (
                      <Circle size={20} />
                    )}
                    <span>{option}</span>
                  </div>
                );
              })}
            </div>

            <div className="test-navigation">
              <button 
                className={`nav-btn-test ${currentQuestionIndex === 0 ? 'disabled' : ''}`} 
                onClick={prevQuestion}
                disabled={currentQuestionIndex === 0}
              >
                Previous
              </button>
              
              {currentQuestionIndex === questions.length - 1 ? (
                <button className="nav-btn-test primary" onClick={submitTest}>
                  Submit Diagnostic
                </button>
              ) : (
                <button className="nav-btn-test primary" onClick={nextQuestion}>
                  Next Sequence
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assessment;
