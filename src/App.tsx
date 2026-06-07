import { useState, useEffect } from 'react';
import WebApp from '@twa-dev/sdk';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, ChevronRight, ArrowLeft } from 'lucide-react';

// Types
type SpreadType = 'daily' | 'ppf' | 'question' | null;

interface Card {
  id: number;
  name: string;
  isReversed: boolean;
}

function App() {
  const [step, setStep] = useState<'onboarding' | 'menu' | 'reading' | 'result'>('onboarding');
  const [userData, setUserData] = useState({ name: '', dob: '' });
  const [spreadType, setSpreadType] = useState<SpreadType>(null);
  const [drawnCards, setDrawnCards] = useState<Card[]>([]);
  const [interpretation, setInterpretation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      // Try to get Telegram user data
      if (WebApp.initDataUnsafe?.user && WebApp.initDataUnsafe.user.first_name) {
        setUserData(prev => ({ ...prev, name: WebApp.initDataUnsafe.user!.first_name || '' }));
      }
      WebApp.expand();
      WebApp.ready();
    } catch (e) {
      console.warn("Telegram WebApp initialization error:", e);
      // Don't show error to user, just log warning for local dev
    }
  }, []);

  const handleStart = () => {
    if (userData.name) setStep('menu');
  };

  const startSpread = (type: SpreadType) => {
    setSpreadType(type);
    if (type === 'question') {
       setStep('reading');
    } else {
      setStep('reading');
    }
  };

  const getReading = async () => {
    setIsLoading(true);
    try {
      let endpoint = '';
      if (spreadType === 'daily') endpoint = '/api/daily';
      if (spreadType === 'ppf') endpoint = '/api/spread';
      if (spreadType === 'question') endpoint = '/api/daily'; // Use daily for now

      // Automatically works on Vercel
      const res = await fetch(endpoint).catch(() => null);
      
      if (res && res.ok) {
        const data = await res.json();
        setDrawnCards(data.cards || [data.card]);
        setInterpretation(data.interpretation);
      } else {
        // Mock data fallback
        setDrawnCards([{ id: 0, name: 'Шут', isReversed: true }]);
        setInterpretation('Шут (Перевернутая): Риск, глупость, хаос. Будьте осторожны в своих начинаниях!');
      }
      setStep('result');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-tarot-dark text-tarot-text font-sans overflow-x-hidden relative">
      {/* Background mystical elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 text-tarot-gold animate-pulse"><Star size={24} /></div>
        <div className="absolute top-40 right-20 text-tarot-gold animate-pulse delay-1000"><Star size={16} /></div>
        <div className="absolute bottom-20 left-1/4 text-tarot-gold animate-pulse delay-700"><Sparkles size={32} /></div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'onboarding' && (
          <motion.div 
            key="onboarding"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center min-h-screen p-6"
          >
            <div className="w-24 h-32 border-2 border-tarot-gold rounded-lg mb-8 flex items-center justify-center relative overflow-hidden bg-tarot-card">
              <Sparkles className="text-tarot-gold absolute opacity-50" size={48} />
            </div>
            <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-tarot-gold to-yellow-200">Таро Предсказания</h1>
            <p className="text-center text-gray-400 mb-8">Узнайте свое будущее и получите советы карт</p>
            
            <div className="w-full max-w-xs space-y-4">
              <input 
                type="text" 
                placeholder="Ваше имя" 
                className="w-full bg-tarot-card border border-tarot-purple rounded-xl p-4 text-white focus:outline-none focus:border-tarot-gold transition-colors relative z-10"
                value={userData.name}
                onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              />
              <button 
                onClick={handleStart}
                disabled={!userData.name}
                className="w-full bg-gradient-to-r from-tarot-purple to-indigo-600 text-white rounded-xl p-4 font-bold disabled:opacity-50 flex items-center justify-center gap-2 relative z-10"
              >
                Войти в мир Таро <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        )}

        {step === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="min-h-screen p-6 pt-12"
          >
            <h2 className="text-2xl font-bold mb-6">Привет, {userData.name} ✨</h2>
            <p className="text-gray-400 mb-8">Что вы хотите узнать сегодня?</p>

            <div className="space-y-4">
              <button onClick={() => startSpread('daily')} className="w-full bg-tarot-card border border-tarot-purple/30 p-5 rounded-2xl flex items-center justify-between hover:border-tarot-gold transition-colors text-left group z-10 relative">
                <div>
                  <h3 className="font-bold text-lg text-tarot-gold">Карта дня</h3>
                  <p className="text-sm text-gray-400">Один совет на сегодня</p>
                </div>
                <ChevronRight className="text-tarot-purple group-hover:text-tarot-gold transition-colors" />
              </button>
              
              <button onClick={() => startSpread('ppf')} className="w-full bg-tarot-card border border-tarot-purple/30 p-5 rounded-2xl flex items-center justify-between hover:border-tarot-gold transition-colors text-left group z-10 relative">
                <div>
                  <h3 className="font-bold text-lg text-tarot-gold">Прошлое, Настоящее, Будущее</h3>
                  <p className="text-sm text-gray-400">Глубокий анализ (3 карты)</p>
                </div>
                <ChevronRight className="text-tarot-purple group-hover:text-tarot-gold transition-colors" />
              </button>

              <button onClick={() => startSpread('question')} className="w-full bg-tarot-card border border-tarot-purple/30 p-5 rounded-2xl flex items-center justify-between hover:border-tarot-gold transition-colors text-left group z-10 relative">
                <div>
                  <h3 className="font-bold text-lg text-tarot-gold">Ответ на вопрос</h3>
                  <p className="text-sm text-gray-400">Спросите карты о важном</p>
                </div>
                <ChevronRight className="text-tarot-purple group-hover:text-tarot-gold transition-colors" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 'reading' && (
          <motion.div
            key="reading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex flex-col items-center justify-center p-6"
          >
            <h3 className="text-xl mb-8 text-center text-tarot-gold">Сосредоточьтесь на своем запросе...</h3>
            
            <div className="relative w-full h-64 flex items-center justify-center">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-32 h-48 bg-tarot-card border-2 border-tarot-gold rounded-xl flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"
                  style={{ zIndex: i }}
                  animate={{
                    x: Math.sin(i) * 10,
                    y: Math.cos(i) * 10,
                    rotate: i * 2 - 4
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                />
              ))}
            </div>

            <button 
              onClick={getReading}
              disabled={isLoading}
              className="mt-12 bg-tarot-gold text-tarot-dark px-8 py-3 rounded-full font-bold shadow-[0_0_15px_rgba(212,175,55,0.5)] z-10"
            >
              {isLoading ? 'Карты говорят...' : 'Вытянуть карты'}
            </button>
          </motion.div>
        )}

        {step === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="min-h-screen p-6 pb-24"
          >
            <button onClick={() => setStep('menu')} className="mb-6 flex items-center text-gray-400 hover:text-white relative z-10">
              <ArrowLeft size={20} className="mr-1" /> В меню
            </button>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8 relative z-10">
              {drawnCards.map((card, i) => (
                <div key={i} className="flex flex-col items-center">
                  <motion.div
                    initial={{ rotateY: 180, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1, rotateZ: card.isReversed ? 180 : 0 }}
                    transition={{ duration: 0.8, delay: i * 0.3 }}
                    className="w-32 h-48 bg-tarot-card border-2 border-tarot-gold rounded-xl flex items-center justify-center p-2 text-center bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"
                  >
                     <div className={`transition-all duration-500 ${card.isReversed ? 'rotate-180' : ''}`}>
                      <Sparkles size={24} className="text-tarot-gold opacity-50" />
                     </div>
                  </motion.div>
                  <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     transition={{ duration: 0.5, delay: i * 0.3 + 0.8 }}
                     className="mt-3 text-center"
                  >
                     <div className="text-xs text-tarot-gold mb-1">{card.isReversed ? 'Перевернутая' : 'Прямая'}</div>
                     <div className="font-bold text-sm bg-tarot-card/80 px-3 py-1 rounded-full border border-tarot-purple">{card.name}</div>
                  </motion.div>
                </div>
              ))}
            </div>

            <div className="bg-tarot-card/50 p-6 rounded-2xl border border-tarot-purple/50 backdrop-blur-sm relative z-10 mt-8">
              <h3 className="text-xl font-bold text-tarot-gold mb-4">Толкование</h3>
              <div className="whitespace-pre-wrap text-gray-300 leading-relaxed">
                {interpretation}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
