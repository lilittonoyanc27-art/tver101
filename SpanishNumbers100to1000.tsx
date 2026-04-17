import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Hash, 
  BookOpen, 
  ChevronRight, 
  RotateCcw, 
  Trophy, 
  Home,
  CheckCircle2,
  XCircle,
  Archive,
  Info
} from 'lucide-react';

// --- Types & Data ---

interface Question {
  id: number;
  number: number;
  options: string[];
  correct: string;
  explanation: string;
}

const GENERATE_QUESTIONS = (): Question[] => {
  const baseNumbers = [100, 105, 200, 250, 300, 380, 400, 415, 500, 505, 600, 675, 700, 703, 800, 890, 900, 999, 1000, 555];
  const mappings: Record<number, string> = {
    100: "cien",
    105: "ciento cinco",
    200: "doscientos",
    250: "doscientos cincuenta",
    300: "trescientos",
    380: "trescientos ochenta",
    400: "cuatrocientos",
    415: "cuatrocientos quince",
    500: "quinientos",
    505: "quinientos cinco",
    555: "quinientos cincuenta y cinco",
    600: "seiscientos",
    675: "seiscientos setenta y cinco",
    700: "setecientos",
    703: "setecientos tres",
    800: "ochocientos",
    890: "ochocientos noventa",
    900: "novecientos",
    999: "novecientos noventa y nueve",
    1000: "mil"
  };

  const allNames = Object.values(mappings);

  return baseNumbers.map((num, idx) => {
    const correct = mappings[num];
    let options = [correct];
    while (options.length < 3) {
      const random = allNames[Math.floor(Math.random() * allNames.length)];
      if (!options.includes(random)) options.push(random);
    }
    // Shuffle options
    options = options.sort(() => Math.random() - 0.5);

    return {
      id: idx + 1,
      number: num,
      options,
      correct,
      explanation: `${num}-ը իսպաներեն '${correct}' է:`
    };
  });
};

const QUESTIONS = GENERATE_QUESTIONS();

export default function SpanishNumbersQuest() {
  const [view, setView] = useState<'intro' | 'theory' | 'playing' | 'results'>('intro');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const handleAnswer = (option: string) => {
    if (isAnswering) return;
    setIsAnswering(true);

    const isCorrect = option === QUESTIONS[step].correct;
    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setIsAnswering(false);
      if (step < QUESTIONS.length - 1) {
        setStep(s => s + 1);
      } else {
        setView('results');
      }
    }, isCorrect ? 1500 : 3500);
  };

  const restart = () => {
    setScore(0);
    setStep(0);
    setView('intro');
  };

  return (
    <div className="min-h-screen bg-sky-950 text-white font-sans selection:bg-sky-500 selection:text-white p-4 md:p-8 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-sky-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        <AnimatePresence mode="wait">
          {view === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 md:p-20 rounded-[4rem] shadow-2xl text-center space-y-12"
            >
              <div className="space-y-6">
                <div className="w-32 h-32 bg-sky-500 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-sky-500/20 rotate-12">
                   <Hash className="w-16 h-16 text-white" />
                </div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-tight">
                  Números <br/> <span className="text-sky-400 italic">100 - 1000</span>
                </h1>
                <p className="text-slate-400 font-bold text-xl uppercase tracking-widest">Իսպաներենի վարժություն</p>
              </div>

              <div className="flex flex-col gap-4">
                <button
                  onClick={() => setView('theory')}
                  className="w-full py-8 bg-sky-500 hover:bg-sky-400 text-white rounded-full font-black text-3xl uppercase tracking-widest transition-all shadow-2xl flex items-center justify-center gap-6 group"
                >
                  <BookOpen className="w-10 h-10" />
                  Տեսություն
                </button>
                <button
                  onClick={() => setView('playing')}
                  className="w-full py-8 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full font-black text-3xl uppercase tracking-widest transition-all flex items-center justify-center gap-6 group"
                >
                  Բաց թողնել և Խաղալ
                  <ChevronRight className="w-10 h-10 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {view === 'theory' && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-16 rounded-[4rem] shadow-2xl space-y-10 max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <div className="flex items-center gap-6 border-b border-white/10 pb-6">
                <div className="p-4 bg-sky-500 rounded-2xl">
                  <Info className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl font-black uppercase tracking-tighter">Թվերի Կանոնները (100-1000)</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg font-bold">
                <div className="space-y-6">
                  <div className="p-6 bg-white/5 rounded-3xl space-y-3 border border-white/5">
                    <h3 className="text-sky-400 text-2xl font-black uppercase">100-ականներ</h3>
                    <ul className="space-y-2 text-slate-300">
                      <li><span className="text-white">100:</span> Cien (երբ ճիշտ 100 է)</li>
                      <li><span className="text-white">101-199:</span> Ciento... (օր. Ciento uno)</li>
                      <li><span className="text-white">200:</span> Doscientos</li>
                      <li><span className="text-white">300:</span> Trescientos</li>
                      <li><span className="text-white">400:</span> Cuatrocientos</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-rose-500/10 rounded-3xl space-y-3 border border-rose-500/20">
                    <h3 className="text-rose-400 text-2xl font-black uppercase">Բացառություններ!</h3>
                    <ul className="space-y-2 text-slate-300">
                      <li><span className="text-white">500:</span> <span className="text-rose-400 font-black">Quinientos</span></li>
                      <li><span className="text-white">700:</span> <span className="text-rose-400 font-black">Setecientos</span></li>
                      <li><span className="text-white">900:</span> <span className="text-rose-400 font-black">Novecientos</span></li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-white/5 rounded-3xl space-y-3 border border-white/5">
                    <h3 className="text-sky-400 text-2xl font-black uppercase">Մնացած 100-ները</h3>
                    <ul className="space-y-2 text-slate-300">
                      <li><span className="text-white">600:</span> Seiscientos</li>
                      <li><span className="text-white">800:</span> Ochocientos</li>
                      <li><span className="text-white">1000:</span> Mil</li>
                    </ul>
                  </div>

                  <div className="p-6 bg-sky-500/10 rounded-3xl border border-sky-500/20">
                     <p className="text-sky-300 italic">Իսպաներենում 100-ից հետո թվերը պարզապես ավելացվում են առանց "y" (և) բառի: Օրինակ՝ 150 = ciento cincuenta:</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setView('playing')}
                className="w-full py-8 bg-sky-500 hover:bg-sky-400 text-white rounded-full font-black text-3xl uppercase tracking-widest transition-all shadow-xl"
              >
                Անցնել Խաղին
              </button>
            </motion.div>
          )}

          {view === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              {/* HUD */}
              <div className="flex justify-between items-center bg-white/5 backdrop-blur-xl px-10 py-6 rounded-[2.5rem] border border-white/10 shadow-xl">
                 <div className="flex flex-col">
                   <div className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-400 mb-1">Հարց</div>
                   <div className="text-4xl font-black">{step + 1} <span className="text-white/20 text-xl">/ {QUESTIONS.length}</span></div>
                 </div>
                 <div className="text-right">
                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-400 mb-1">Միավոր</div>
                    <div className="text-4xl font-black">{score}</div>
                 </div>
              </div>

              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-12 md:p-20 rounded-[4rem] shadow-2xl space-y-12 relative overflow-hidden flex flex-col items-center">
                 <div className="space-y-4 text-center">
                   <div className="text-sm font-black uppercase tracking-[0.5em] text-sky-400">Գուշակեք թիվը</div>
                   <h2 className="text-9xl md:text-[12rem] font-black tracking-tighter leading-none text-white drop-shadow-2xl">
                      {QUESTIONS[step].number}
                   </h2>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                    {QUESTIONS[step].options.map((opt) => (
                      <button
                        key={opt}
                        disabled={isAnswering}
                        onClick={() => handleAnswer(opt)}
                        className={`group relative p-8 rounded-[2.5rem] font-black text-2xl md:text-3xl transition-all border-b-8 active:translate-y-2 active:border-b-0 flex flex-col items-center gap-4 ${
                          feedback === 'correct' && opt === QUESTIONS[step].correct
                            ? 'bg-emerald-500 border-emerald-700 text-white'
                            : feedback === 'wrong' && opt === QUESTIONS[step].correct
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                            : feedback === 'wrong' && opt !== QUESTIONS[step].correct
                            ? 'bg-rose-500 border-rose-800 text-white shadow-rose-500/20 shadow-xl'
                            : 'bg-white/10 border-white/5 hover:bg-white/20 text-white hover:scale-105'
                        }`}
                      >
                        <Archive className="w-10 h-10 mb-2 opacity-50 group-hover:scale-110 group-hover:opacity-100 transition-all" />
                        {opt}
                      </button>
                    ))}
                 </div>

                 {/* Feedback Overlay */}
                 <AnimatePresence>
                   {feedback && (
                     <motion.div
                       initial={{ opacity: 0, y: 20 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0 }}
                       className={`w-full p-8 rounded-[3rem] border-4 flex flex-col items-center gap-4 text-center ${feedback === 'correct' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}
                     >
                        <div className="flex items-center gap-4 text-4xl font-black uppercase italic">
                           {feedback === 'correct' ? <CheckCircle2 className="w-12 h-12" /> : <XCircle className="w-12 h-12" />}
                           {feedback === 'correct' ? "ՃԻՇՏ Է!" : "ՍԽԱԼ Է..."}
                        </div>
                        <p className="text-2xl font-bold text-white max-w-xl">
                           {QUESTIONS[step].explanation}
                        </p>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>
            </motion.div>
          )}

          {view === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/5 backdrop-blur-xl p-16 md:p-24 rounded-[5rem] shadow-2xl text-center space-y-12"
            >
              <div className="space-y-8">
                 <div className="w-48 h-48 bg-sky-500 rounded-[3rem] flex items-center justify-center mx-auto shadow-2xl shadow-sky-500/20 rotate-12">
                    <Trophy className="w-24 h-24 text-white" />
                 </div>
                 <div className="space-y-4">
                    <h2 className="text-7xl font-black tracking-tighter uppercase text-white leading-none">
                       ¡Felicidades!
                    </h2>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.5em] text-sm">Առաջադրանքն ավարտված է</p>
                 </div>
              </div>

              <div className="p-16 bg-white/5 rounded-[4rem] border border-white/10 space-y-4">
                 <div className="text-sm font-black uppercase tracking-[1em] text-slate-500">Վերջնական Արդյունք</div>
                 <div className="text-9xl font-black text-white tracking-tighter">
                    {score} <span className="text-sky-400 text-4xl">/ {QUESTIONS.length}</span>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <button
                   onClick={() => setView('intro')}
                   className="py-8 bg-white/10 hover:bg-white/20 text-white rounded-full font-black text-xl uppercase tracking-widest transition-all flex items-center justify-center gap-4"
                 >
                   <Home className="w-6 h-6" /> Գլխավոր էջ
                 </button>
                 <button
                   onClick={restart}
                   className="py-8 bg-sky-500 hover:bg-sky-400 text-white rounded-full font-black text-xl uppercase tracking-widest transition-all shadow-xl shadow-sky-500/20 flex items-center justify-center gap-4"
                 >
                   <RotateCcw className="w-6 h-6" /> Նորից Խաղալ
                 </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        
        .font-sans {
          font-family: 'Inter', system-ui, sans-serif;
        }

        h1, h2, h3, button, span, p, div {
          font-family: 'Inter', sans-serif !important;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  );
}
