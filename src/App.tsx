/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  BookOpen, 
  Trophy,
  Info,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import { questions } from './data/questions';
import { Question, UserAnswer } from './types';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answersHistory, setAnswersHistory] = useState<UserAnswer[]>([]);
  const [showFinalScore, setShowFinalScore] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleOptionClick = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswer(option);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect: selectedAnswer === currentQuestion.correctAnswer,
    };
    
    setAnswersHistory([...answersHistory, newAnswer]);
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
    } else {
      setShowFinalScore(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setAnswersHistory([]);
    setShowFinalScore(false);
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

  const getEncouragement = (score: number, total: number) => {
    const ratio = score / total;
    if (ratio === 1) return "太棒了！你是语法大师！";
    if (ratio >= 0.8) return "做得好！继续保持！";
    if (ratio >= 0.6) return "不错，再接再厉！";
    return "加油，多练习会更好！";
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
          <p className="text-slate-500 mb-8">{getEncouragement(score, questions.length)}</p>
          
          <div className="text-6xl font-black text-indigo-600 mb-8">
            {score} <span className="text-2xl text-slate-300">/ {questions.length}</span>
          </div>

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
            <div className="pt-6 border-t border-slate-100">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">推荐复习</h4>
              <div className="grid grid-cols-1 gap-2">
                <a href="#" className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
                  <span className="flex items-center gap-2"><BookOpen className="w-4 h-4" /> 复合句基础知识</span>
                  <ExternalLink className="w-4 h-4 opacity-50" />
                </a>
                <a href="#" className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors">
                  <span className="flex items-center gap-2"><BookOpen className="w-4 h-4" /> 非谓语动词详解</span>
                  <ExternalLink className="w-4 h-4 opacity-50" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">GrammarMaster</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">进度</span>
              <span className="text-sm font-mono font-bold text-indigo-600">{currentIndex + 1} / {questions.length}</span>
            </div>
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-indigo-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8">
          {/* Question Card */}
          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 md:p-12 relative overflow-hidden"
          >
            {/* Tags */}
            <div className="flex gap-2 mb-8">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                currentQuestion.difficulty === '初级' ? 'bg-emerald-50 text-emerald-600' :
                currentQuestion.difficulty === '中级' ? 'bg-amber-50 text-amber-600' :
                'bg-rose-50 text-rose-600'
              }`}>
                {currentQuestion.difficulty}
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-bold uppercase tracking-wider">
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
                  className={`group relative p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                    selectedAnswer === option
                      ? isSubmitted
                        ? option === currentQuestion.correctAnswer
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                          : 'bg-rose-50 border-rose-500 text-rose-700'
                        : 'bg-indigo-50 border-indigo-500 text-indigo-700'
                      : isSubmitted && option === currentQuestion.correctAnswer
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium">{option}</span>
                    {isSubmitted && option === currentQuestion.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    )}
                    {isSubmitted && selectedAnswer === option && option !== currentQuestion.correctAnswer && (
                      <XCircle className="w-5 h-5 text-rose-500" />
                    )}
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
                className={`px-12 py-4 rounded-2xl font-bold text-lg shadow-lg transition-all duration-300 ${
                  selectedAnswer 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-1' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                提交答案
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-12 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
              >
                {currentIndex === questions.length - 1 ? '查看结果' : '下一题'}
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Explanation Card */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full"
                >
                  <div className={`rounded-3xl p-6 md:p-8 border ${
                    isCorrect ? 'bg-emerald-50/50 border-emerald-100' : 'bg-rose-50/50 border-rose-100'
                  }`}>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-2xl ${isCorrect ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        <Info className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-xl font-bold mb-4 ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                          {isCorrect ? '回答正确！' : '需要加油哦'}
                        </h3>
                        
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">语法详解</h4>
                            <p className="text-slate-700 leading-relaxed">{currentQuestion.explanation.rule}</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-4 bg-white/60 rounded-xl border border-white">
                              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">典型例句</h4>
                              <p className="text-slate-700 italic font-medium">"{currentQuestion.explanation.example}"</p>
                            </div>
                            <div className="p-4 bg-white/60 rounded-xl border border-white">
                              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">常见误区</h4>
                              <p className="text-slate-700">{currentQuestion.explanation.commonMistake}</p>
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
      <footer className="max-w-4xl mx-auto px-4 py-12 text-center text-slate-400 text-sm">
        <p>© 2026 GrammarMaster 教育科技 - 助力初中英语语法提升</p>
      </footer>
    </div>
  );
}
