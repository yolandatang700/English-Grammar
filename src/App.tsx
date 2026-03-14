/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  BookOpen, 
  Trophy,
  Info,
  ExternalLink,
  GraduationCap,
  Flame,
  Star,
  Zap,
  Award
} from 'lucide-react';
import { questions } from './data/questions';
import { Question, UserAnswer } from './types';

const MASCOT_REACTIONS = {
  correct: [
    { emoji: '🎉', text: '太棒了！你简直是天才！' },
    { emoji: '🌟', text: '闪闪发光！语法之神降临！' },
    { emoji: '🚀', text: '起飞！这个知识点你拿捏了！' },
    { emoji: '🔥', text: '火热连击！谁也挡不住你！' },
  ],
  incorrect: [
    { emoji: '🧐', text: '哎呀，差一点点！再仔细看看？' },
    { emoji: '💡', text: '没关系，失败是成功之母！' },
    { emoji: '📚', text: '这个坑有点深，咱们把它填平！' },
    { emoji: '💪', text: '别气馁，下一题一定行！' },
  ],
  streak: [
    { emoji: '⚡', text: '超神了！连对 {n} 题！' },
    { emoji: '👑', text: '你是这里的国王！{n} 连斩！' },
  ]
};

const RANKS = [
  { minXp: 0, title: '语法小白', color: 'text-slate-400' },
  { minXp: 200, title: '初级学徒', color: 'text-emerald-500' },
  { minXp: 500, title: '语法先锋', color: 'text-blue-500' },
  { minXp: 1000, title: '句法大师', color: 'text-purple-500' },
  { minXp: 2000, title: '语法战神', color: 'text-orange-500' },
];

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<UserAnswer[]>([]);
  const [showFinalScore, setShowFinalScore] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [reaction, setReaction] = useState({ emoji: '👋', text: '准备好了吗？开始挑战吧！' });
  
  // New Addictive States
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [floatingXp, setFloatingXp] = useState<{ id: number; amount: number; x: number; y: number; text?: string }[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const currentRank = [...RANKS].reverse().find(r => xp >= r.minXp) || RANKS[0];
  const nextRank = RANKS[RANKS.indexOf(currentRank) + 1];
  const xpProgress = nextRank ? ((xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100 : 100;

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleOptionClick = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswer(option);
  };

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const addFloatingXp = (amount: number, isCombo: boolean) => {
    const id = Date.now();
    const texts = ['BAM!', 'ZAP!', 'BOOM!', 'PERFECT!', 'GENIUS!', 'WOW!'];
    const randomText = isCombo ? texts[Math.floor(Math.random() * texts.length)] : undefined;
    
    setFloatingXp(prev => [...prev, { 
      id, 
      amount, 
      x: Math.random() * 100 - 50, 
      y: -20,
      text: randomText
    }]);
    
    setTimeout(() => {
      setFloatingXp(prev => prev.filter(item => item.id !== id));
    }, 1200);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    const correct = selectedAnswer === currentQuestion.correctAnswer;
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect: correct,
    };
    
    setAnswersHistory([...answersHistory, newAnswer]);
    setIsSubmitted(true);

    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
      
      // Calculate XP with combo bonus
      const comboBonus = Math.min(newStreak * 15, 150);
      const baseXP = 50;
      const totalXP = baseXP + comboBonus;
      
      const oldLevel = Math.floor(xp / 500) + 1;
      const newXp = xp + totalXP;
      const newLevel = Math.floor(newXp / 500) + 1;
      
      setXp(newXp);
      addFloatingXp(totalXP, newStreak >= 2);

      // Level up logic
      if (newLevel > oldLevel) {
        setLevel(newLevel);
        setShowLevelUp(true);
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.5 },
          colors: ['#FFD700', '#FFA500', '#FFFFFF']
        });
      }
      
      // Trigger confetti for streaks
      if (newStreak >= 3) {
        confetti({
          particleCount: 100,
          spread: 50,
          origin: { y: 0.7 },
          colors: ['#4F46E5', '#10B981', '#F59E0B']
        });
        const r = MASCOT_REACTIONS.streak[Math.floor(Math.random() * MASCOT_REACTIONS.streak.length)];
        setReaction({ emoji: r.emoji, text: r.text.replace('{n}', newStreak.toString()) });
      } else {
        const r = MASCOT_REACTIONS.correct[Math.floor(Math.random() * MASCOT_REACTIONS.correct.length)];
        setReaction(r);
      }
    } else {
      setStreak(0);
      triggerShake();
      const r = MASCOT_REACTIONS.incorrect[Math.floor(Math.random() * MASCOT_REACTIONS.incorrect.length)];
      setReaction(r);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
      setReaction({ emoji: '🤔', text: '下一题来了，准备好了吗？' });
    } else {
      setShowFinalScore(true);
      if (answersHistory.filter(a => a.isCorrect).length === questions.length) {
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.5 }
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setAnswersHistory([]);
    setShowFinalScore(false);
    setStreak(0);
    setBestStreak(0);
    setXp(0);
    setLevel(1);
    setReaction({ emoji: '🔄', text: '重新开始，这次一定要全对！' });
  };

  const handleBackToHome = () => {
    setIsStarted(false);
    handleRestart();
  };

  const score = answersHistory.filter(a => a.isCorrect).length;

  const renderSentence = (sentence: string, selected: string | null) => {
    const parts = sentence.split('______');
    return (
      <div className="text-2xl md:text-3xl font-medium leading-relaxed text-slate-800">
        {parts[0]}
        <span 
          className={`inline-block min-w-[120px] border-b-2 mx-2 text-center transition-all duration-300 ${
            isSubmitted 
              ? isCorrect 
                ? 'text-emerald-600 border-emerald-600' 
                : 'text-rose-600 border-rose-600'
              : selected 
                ? 'text-indigo-600 border-indigo-600' 
                : 'text-slate-300 border-slate-300 italic'
          }`}
        >
          {selected || '______'}
        </span>
        {parts[1]}
      </div>
    );
  };

  const getBadges = (score: number, streak: number) => {
    const badges = [];
    if (score === questions.length) badges.push({ icon: <Award className="w-5 h-5" />, name: '语法满分王', color: 'bg-yellow-100 text-yellow-700' });
    if (streak >= 5) badges.push({ icon: <Flame className="w-5 h-5" />, name: '连胜大师', color: 'bg-orange-100 text-orange-700' });
    if (score >= questions.length * 0.8) badges.push({ icon: <Star className="w-5 h-5" />, name: '优等生', color: 'bg-blue-100 text-blue-700' });
    if (score > 0) badges.push({ icon: <Zap className="w-5 h-5" />, name: '初露锋芒', color: 'bg-purple-100 text-purple-700' });
    return badges;
  };

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-2xl w-full text-center"
        >
          <div className="mb-8 inline-flex p-6 bg-indigo-600 rounded-3xl shadow-lg shadow-indigo-200">
            <GraduationCap className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">GrammarMaster</h1>
          <p className="text-xl text-slate-500 mb-12 max-w-md mx-auto leading-relaxed">
            专为初中生设计的英语复合句语法填空互动练习平台，提供即时反馈与深度解析。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-indigo-600 font-bold text-xl mb-1">{questions.length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">精选题目</div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-indigo-600 font-bold text-xl mb-1">4+</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">核心考点</div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-indigo-600 font-bold text-xl mb-1">即时</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">反馈解析</div>
            </div>
          </div>

          <button 
            onClick={handleStart}
            className="group relative px-12 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 mx-auto w-full sm:w-auto"
          >
            开始练习
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="mt-8 text-slate-400 text-sm">
            准备好挑战你的英语语法了吗？
          </p>
        </motion.div>
      </div>
    );
  }

  if (showFinalScore) {
    const badges = getBadges(score, bestStreak);
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-lg w-full text-center"
        >
          <div className="mb-6 inline-flex p-4 bg-indigo-50 rounded-full">
            <Trophy className="w-12 h-12 text-indigo-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">练习完成！</h2>
          <p className="text-slate-500 mb-6">{score / questions.length === 1 ? '完美通关！' : '继续努力！'}</p>
          
          <div className="text-6xl font-black text-indigo-600 mb-2">
            {score} <span className="text-2xl text-slate-300">/ {questions.length}</span>
          </div>
          <div className="text-lg font-bold text-slate-400 mb-8">总计获得 {xp} XP</div>

          {badges.length > 0 && (
            <div className="mb-8">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">获得勋章</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {badges.map((badge, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold ${badge.color}`}
                  >
                    {badge.icon}
                    {badge.name}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <button 
              onClick={handleRestart}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              重新开始
            </button>
            <button 
              onClick={handleBackToHome}
              className="w-full py-4 bg-white text-slate-600 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-colors"
            >
              返回首页
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-100">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-black tracking-tight leading-none">GrammarMaster</h1>
              <span className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${currentRank.color}`}>
                {currentRank.title}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-8">
            {/* XP Bar */}
            <div className="hidden md:flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">LV. {level}</span>
                <span className="text-xs font-bold text-indigo-600">{xp} XP</span>
              </div>
              <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <motion.div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                />
              </div>
            </div>

            {/* Streak Counter */}
            <AnimatePresence mode="wait">
              {streak > 0 && (
                <motion.div 
                  key={streak}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ 
                    scale: [1, 1.4, 1.2], 
                    opacity: 1,
                    rotate: streak > 5 ? [0, -5, 5, -5, 0] : 0
                  }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border-2 shadow-sm ${
                    streak >= 10 ? 'bg-rose-600 text-white border-rose-400 animate-pulse' :
                    streak >= 5 ? 'bg-orange-500 text-white border-orange-300' :
                    'bg-orange-50 text-orange-600 border-orange-100'
                  }`}
                >
                  <Flame className={`w-5 h-5 ${streak >= 5 ? 'fill-white' : 'fill-current'}`} />
                  <span className="text-lg font-black">{streak}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">进度</span>
                <span className="text-sm font-mono font-bold text-indigo-600">{currentIndex + 1}/{questions.length}</span>
              </div>
              <div className="w-12 h-12 rounded-xl border-4 border-slate-100 flex items-center justify-center relative">
                <svg className="w-full h-full -rotate-90 absolute">
                  <circle
                    cx="20" cy="20" r="18"
                    stroke="currentColor" strokeWidth="4" fill="transparent"
                    className="text-indigo-600"
                    style={{
                      strokeDasharray: 113.1,
                      strokeDashoffset: 113.1 - (113.1 * (currentIndex + 1)) / questions.length,
                      transform: 'scale(1.1) translate(-2px, -2px)'
                    }}
                  />
                </svg>
                <span className="text-xs font-black text-slate-400">{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8">
          {/* Mascot Section */}
          <div className="flex items-center gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm relative">
            <motion.div 
              key={reaction.emoji}
              initial={{ scale: 0.5, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-5xl"
            >
              {reaction.emoji}
            </motion.div>
            <div className="flex-1">
              <p className="text-slate-600 font-bold text-lg">{reaction.text}</p>
            </div>
            
            {/* Floating XP Animation */}
            <AnimatePresence>
              {floatingXp.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 0, scale: 0.5 }}
                  animate={{ opacity: 1, y: -120, scale: 1.8 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-1/2 top-0 pointer-events-none flex flex-col items-center"
                  style={{ marginLeft: item.x }}
                >
                  {item.text && (
                    <motion.span 
                      initial={{ rotate: -10 }}
                      animate={{ rotate: [10, -10, 10] }}
                      className="text-2xl font-black text-orange-500 drop-shadow-md mb-1"
                    >
                      {item.text}
                    </motion.span>
                  )}
                  <span className="text-3xl font-black text-indigo-600">+{item.amount} XP</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Question Card */}
          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              rotate: isShaking ? [0, -1, 1, -1, 1, 0] : 0,
            }}
            transition={{ duration: isShaking ? 0.4 : 0.3 }}
            className={`bg-white rounded-[2.5rem] shadow-sm border-2 p-8 md:p-12 relative overflow-hidden transition-colors duration-300 ${
              isShaking ? 'border-rose-200 bg-rose-50/10' : 'border-slate-200'
            }`}
          >
            {/* Tags */}
            <div className="flex gap-2 mb-8">
              <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                currentQuestion.difficulty === '初级' ? 'bg-emerald-100 text-emerald-700' :
                currentQuestion.difficulty === '中级' ? 'bg-amber-100 text-amber-700' :
                'bg-rose-100 text-rose-700'
              }`}>
                {currentQuestion.difficulty}
              </span>
              <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest">
                {currentQuestion.category}
              </span>
            </div>

            {/* Sentence */}
            <div className="mb-12">
              {renderSentence(currentQuestion.sentence, selectedAnswer)}
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionClick(option)}
                  disabled={isSubmitted}
                  className={`group relative p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                    selectedAnswer === option
                      ? isSubmitted
                        ? option === currentQuestion.correctAnswer
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-lg shadow-emerald-100'
                          : 'bg-rose-50 border-rose-500 text-rose-700 shadow-lg shadow-rose-100'
                        : 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-lg shadow-indigo-100'
                      : isSubmitted && option === currentQuestion.correctAnswer
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold">{option}</span>
                    <div className="flex items-center gap-2">
                      {isSubmitted && option === currentQuestion.correctAnswer && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle2 className="w-6 h-6 text-emerald-500" /></motion.div>
                      )}
                      {isSubmitted && selectedAnswer === option && option !== currentQuestion.correctAnswer && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><XCircle className="w-6 h-6 text-rose-500" /></motion.div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Action Area */}
          <div className="flex flex-col items-center gap-6">
            {!isSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className={`px-16 py-5 rounded-2xl font-black text-xl shadow-xl transition-all duration-300 ${
                  selectedAnswer 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 shadow-indigo-200' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                确认提交
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-16 py-5 bg-slate-900 text-white rounded-2xl font-black text-xl shadow-xl hover:bg-slate-800 hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center gap-3"
              >
                {currentIndex === questions.length - 1 ? '查看最终战果' : '下一关'}
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Explanation Card */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="w-full"
                >
                  <div className={`rounded-[2rem] p-8 border-2 ${
                    isCorrect ? 'bg-emerald-50/50 border-emerald-100' : 'bg-rose-50/50 border-rose-100'
                  }`}>
                    <div className="flex items-start gap-6">
                      <div className={`p-4 rounded-2xl shadow-sm ${isCorrect ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        <Info className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className={`text-2xl font-black ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                            {isCorrect ? '完美解析' : '知识盲区'}
                          </h3>
                          {isCorrect && (
                            <div className="flex items-center gap-1 text-emerald-600 font-black">
                              <Zap className="w-4 h-4 fill-current" />
                              <span>COMBO BONUS!</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="space-y-8">
                          <div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">语法核心规则</h4>
                            <p className="text-slate-700 text-lg leading-relaxed font-medium">{currentQuestion.explanation.rule}</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-5 bg-white/80 rounded-2xl border border-white shadow-sm">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">地道例句</h4>
                              <p className="text-slate-800 italic font-bold text-lg">"{currentQuestion.explanation.example}"</p>
                            </div>
                            <div className="p-5 bg-white/80 rounded-2xl border border-white shadow-sm">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">避坑指南</h4>
                              <p className="text-slate-700 font-medium">{currentQuestion.explanation.commonMistake}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="h-px bg-slate-200 w-full mb-8" />
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
          © 2026 GrammarMaster · 你的语法进阶之路
        </p>
      </footer>

      {/* Level Up Overlay */}
      <AnimatePresence>
        {showLevelUp && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setShowLevelUp(false)}
          >
            <motion.div 
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 50 }}
              className="bg-white rounded-[3rem] p-12 max-w-sm w-full text-center shadow-2xl relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400" />
              <div className="mb-8 inline-flex p-6 bg-yellow-100 rounded-full">
                <Star className="w-16 h-16 text-yellow-600 fill-current" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-2 italic">LEVEL UP!</h2>
              <div className="text-6xl font-black text-indigo-600 mb-4">{level}</div>
              <p className="text-xl font-bold text-slate-500 mb-8">
                解锁新称号：<br/>
                <span className={`text-2xl font-black ${currentRank.color}`}>{currentRank.title}</span>
              </p>
              <button 
                onClick={() => setShowLevelUp(false)}
                className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xl shadow-xl hover:bg-indigo-700 transition-all"
              >
                继续战斗
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
