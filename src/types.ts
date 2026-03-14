export type Difficulty = '初级' | '中级' | '高级';

export type GrammarCategory = 
  | '定语从句' 
  | '状语从句' 
  | '名词性从句' 
  | '非谓语动词' 
  | '独立主格' 
  | '虚拟语气' 
  | '连词辨析';

export interface Question {
  id: string;
  sentence: string; // Use [blank] as placeholder
  options: string[];
  correctAnswer: string;
  explanation: {
    rule: string;
    example: string;
    commonMistake: string;
  };
  difficulty: Difficulty;
  category: GrammarCategory;
}

export interface UserAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
}
