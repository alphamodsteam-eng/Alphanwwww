import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Diamond, Loader2, Coins, Bomb, Target, Info, ShieldAlert, Hash, IndianRupee } from 'lucide-react';

const GRID_SIZE = 25;

export default function App() {
  const [gameId, setGameId] = useState('');
  const [bet, setBet] = useState(10);
  const [mines, setMines] = useState(3);
  const [safetyBombs, setSafetyBombs] = useState(1);
  const [accuracy, setAccuracy] = useState(3);
  
  const [isPredicting, setIsPredicting] = useState(false);
  const [predictions, setPredictions] = useState<number[]>([]);

  const handlePredict = () => {
    if (!gameId) {
      alert('Please enter a valid Game ID to start prediction.');
      return;
    }
    
    setIsPredicting(true);
    setPredictions([]);
    
    // Simulate analyzing time for realism
    setTimeout(() => {
      const newPredictions: number[] = [];
      const safeSpotsToFind = accuracy;
      
      while (newPredictions.length < safeSpotsToFind) {
        const r = Math.floor(Math.random() * GRID_SIZE);
        if (!newPredictions.includes(r)) {
          newPredictions.push(r);
        }
      }
      setPredictions(newPredictions);
      setIsPredicting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-center p-0 sm:p-4 font-sans">
      {/* Mobile App Container container */}
      <div className="w-full max-w-md bg-[#0052cc] shadow-2xl sm:rounded-3xl overflow-hidden relative border border-[#003d99]/30 flex flex-col h-[100dvh] sm:h-[90vh] sm:max-h-[800px]">
        <div className="flex-1 overflow-y-auto flex flex-col pt-4">
          {/* Main Content Area */}
          <div className="p-3 sm:p-4 flex-1 flex flex-col relative z-0 hide-scrollbar justify-between">
            {/* Title */}
            <h1 className="text-center font-black text-xl sm:text-2xl tracking-widest text-[#e6f0ff] mb-2 sm:mb-4 drop-shadow-md shrink-0">
              MINES PREDICTOR
            </h1>

            {/* Game Grid Box */}
            <div className="bg-[#003d99] p-2 sm:p-3 rounded-xl shadow-inner border border-[#002966]/40 mb-3 sm:mb-4 shrink-0 mx-auto w-full max-w-[320px] sm:max-w-[400px]">
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {Array.from({ length: GRID_SIZE }).map((_, index) => {
                  const isPredicted = predictions.includes(index);
                  
                  return (
                    <div 
                      key={index}
                      className="relative aspect-square w-full rounded-md shadow-md"
                    >
                      <motion.div
                        className={`absolute inset-0 w-full h-full rounded-md flex items-center justify-center border-b-4 ${
                          isPredicted 
                            ? 'bg-yellow-400 border-yellow-600 shadow-[0_0_15px_rgba(250,204,21,0.6)] z-10' 
                            : 'bg-[#1a4a9c] border-[#0a2e6b]'
                        }`}
                        animate={
                          isPredicted 
                            ? { scale: [1, 1.15, 1], rotateY: [0, 180, 360] } 
                            : { scale: 1 }
                        }
                        transition={{ 
                          duration: 0.6, 
                          ease: "easeInOut",
                          delay: isPredicted ? predictions.indexOf(index) * 0.1 : 0 
                        }}
                      >
                        {isPredicted ? (
                          <Diamond className="text-[#0a2e6b]" fill="#0a2e6b" size={24} />
                        ) : (
                          <div className="w-1/3 h-1/3 rounded-full bg-[#3373cc]/40" />
                        )}
                      </motion.div>

                      {/* Ripple Effect for Prediction */}
                      <AnimatePresence>
                        {isPredicted && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0.8 }}
                            animate={{ scale: 2, opacity: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="absolute inset-0 bg-yellow-400 rounded-md -z-10 pointer-events-none"
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Prediction Configuration Form */}
            <div className="bg-[#004099]/60 backdrop-blur-sm rounded-xl p-3 sm:p-4 shadow-lg border border-white/5 space-y-3 shrink-0">
              {/* Game ID & Bet */}
              <div className="flex gap-2 sm:gap-3">
                <div className="flex-[2] space-y-0.5 sm:space-y-1">
                  <label className="text-[10px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider ml-1 opacity-80">Game ID</label>
                  <div className="relative">
                    <Hash className="absolute left-2.5 top-1/2 -translate-y-1/2 text-blue-300" size={14} />
                    <input 
                      type="text" 
                      placeholder="84210088" 
                      value={gameId}
                      onChange={(e) => setGameId(e.target.value)}
                      className="w-full bg-[#002d6b] text-white border border-[#0047b3] focus:border-yellow-400 rounded-lg py-1.5 sm:py-2 pl-8 pr-2 outline-none text-xs sm:text-sm font-medium transition-colors shadow-inner placeholder:text-[#0047b3]"
                    />
                  </div>
                </div>
                
                <div className="flex-1 space-y-0.5 sm:space-y-1">
                  <label className="text-[10px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider ml-1 opacity-80">Bet (₹)</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-2.5 top-1/2 -translate-y-1/2 text-blue-300" size={14} />
                    <input 
                      type="number" 
                      value={bet}
                      onChange={(e) => setBet(Number(e.target.value))}
                      className="w-full bg-[#002d6b] text-white border border-[#0047b3] focus:border-yellow-400 rounded-lg py-1.5 sm:py-2 pl-7 pr-2 outline-none text-xs sm:text-sm font-bold transition-colors shadow-inner text-right"
                    />
                  </div>
                </div>
              </div>

              {/* Game Settings Grid */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 pb-2 border-b border-white/10">
                <div className="space-y-0.5 sm:space-y-1">
                  <label className="text-[10px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider flex items-center gap-1 opacity-80">
                    <Bomb size={10} /> Total Mines
                  </label>
                  <select 
                    value={mines}
                    onChange={(e) => setMines(Number(e.target.value))}
                    className="w-full bg-[#002d6b] text-white border border-[#0047b3] focus:border-yellow-400 rounded-lg p-1.5 sm:p-2 outline-none text-xs sm:text-sm font-medium transition-colors appearance-none shadow-inner"
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i+1} value={i+1}>{i+1} Mines</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-0.5 sm:space-y-1">
                  <label className="text-[10px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider flex items-center gap-1 opacity-80">
                    <ShieldAlert size={10} /> Safety Bombs
                  </label>
                  <select 
                    value={safetyBombs}
                    onChange={(e) => setSafetyBombs(Number(e.target.value))}
                    className="w-full bg-[#002d6b] text-white border border-[#0047b3] focus:border-yellow-400 rounded-lg p-1.5 sm:p-2 outline-none text-xs sm:text-sm font-medium transition-colors appearance-none shadow-inner"
                  >
                    <option value={1}>1 Safety Bomb</option>
                    <option value={2}>2 Safety Bombs</option>
                  </select>
                </div>
              </div>

              {/* Accuracy Selector */}
              <div className="space-y-1 sm:space-y-2 pt-1">
                <label className="text-[10px] sm:text-xs font-semibold text-blue-200 uppercase tracking-wider flex items-center justify-between">
                  <span className="flex items-center gap-1 opacity-80"><Target size={10} /> Accurate Prediction Spots</span>
                  <span className="bg-[#002966] text-yellow-400 px-1.5 py-0.5 rounded-full text-[9px] shadow-inner font-bold">Safe Wins</span>
                </label>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {[3, 4, 5].map((val) => (
                    <button
                      key={val}
                      onClick={() => setAccuracy(val)}
                      className={`py-1.5 sm:py-2 rounded-lg font-bold text-xs sm:text-sm transition-all duration-200 border-b-2 shadow-sm ${
                        accuracy === val 
                          ? 'bg-blue-500 text-white border-blue-400 shadow-[inset_0_2px_4px_rgba(255,255,255,0.2)]' 
                          : 'bg-[#002d6b] text-blue-200 border-[#001f4d] hover:bg-[#003680]'
                      }`}
                    >
                      {val} Spots
                    </button>
                  ))}
                </div>
                <p className="text-[9px] sm:text-[10px] text-blue-300 opacity-70 flex items-start gap-1 p-0.5 leading-tight">
                  <Info size={10} className="shrink-0 mt-0.5" />
                  Select 3-5 spots for highest safety algorithm accuracy based on current parameters.
                </p>
              </div>

              {/* Predict Action Area */}
              <div className="pt-2">
                <button
                  onClick={handlePredict}
                  disabled={isPredicting}
                  className="w-full relative group overflow-hidden bg-gradient-to-b from-[#25d366] to-[#128c3e] hover:from-[#2deb6f] hover:to-[#128c3e] text-white font-black text-sm sm:text-xl py-3 sm:py-4 rounded-xl shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-80 disabled:cursor-not-allowed disabled:hover:scale-100 border-b-4 border-[#0e6e30]"
                >
                  <div className="absolute inset-0 bg-white/20 transform skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                    {isPredicting ? (
                      <>
                        <Loader2 className="animate-spin text-white drop-shadow-md" size={24} />
                        <span className="tracking-wide drop-shadow-md">ANALYZING SERVER...</span>
                      </>
                    ) : (
                      <>
                        <Target className="text-white drop-shadow-md" size={24} />
                        <span className="tracking-wide drop-shadow-md">GENERATE PREDICTION</span>
                      </>
                    )}
                  </div>
                </button>
              </div>

            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

