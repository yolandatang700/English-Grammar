import { Question } from '../types';

export const questions: Question[] = [
  {
    id: '1',
    sentence: '______ tired, she still finished the report on time.',
    options: ['Although', 'Because', 'Unless', 'If'],
    correctAnswer: 'Although',
    explanation: {
      rule: 'Although 引导让步状语从句，表示“尽管”。句意为“尽管很累，她还是按时完成了报告”。',
      example: 'Although it was raining, we went out for a walk.',
      commonMistake: '容易与 because (因为) 混淆，because 表示原因，不符合此处转折的语境。'
    },
    difficulty: '初级',
    category: '状语从句'
  },
  {
    id: '2',
    sentence: 'The girl ______ is standing under the tree is my sister.',
    options: ['who', 'which', 'whom', 'whose'],
    correctAnswer: 'who',
    explanation: {
      rule: 'who 引导定语从句，先行词是人 (The girl)，且 who 在从句中作主语。',
      example: 'The man who lives next door is a doctor.',
      commonMistake: 'which 只能指代物，不能指代人。'
    },
    difficulty: '初级',
    category: '定语从句'
  },
  {
    id: '3',
    sentence: 'I don\'t know ______ he will come back tomorrow.',
    options: ['whether', 'that', 'which', 'what'],
    correctAnswer: 'whether',
    explanation: {
      rule: 'whether 引导宾语从句，表示“是否”，常用于不确定的情况。',
      example: 'I wonder whether it will snow today.',
      commonMistake: 'that 引导宾语从句时通常不表示疑问或不确定，仅起连接作用。'
    },
    difficulty: '中级',
    category: '名词性从句'
  },
  {
    id: '4',
    sentence: '______ the homework, the boy went out to play football.',
    options: ['Having finished', 'Finished', 'To finish', 'Finish'],
    correctAnswer: 'Having finished',
    explanation: {
      rule: '现在分词的完成式 (Having done) 表示该动作发生在主句动作之前。男孩先完成作业，然后再出去踢球。',
      example: 'Having seen the film, I don\'t want to see it again.',
      commonMistake: 'Finished 是过去分词，通常表示被动；To finish 表示目的，不符合逻辑。'
    },
    difficulty: '高级',
    category: '非谓语动词'
  },
  {
    id: '5',
    sentence: 'This is the school ______ I studied three years ago.',
    options: ['where', 'which', 'that', 'when'],
    correctAnswer: 'where',
    explanation: {
      rule: 'where 引导定语从句，先行词是地点 (the school)，且 where 在从句中作地点状语。',
      example: 'This is the house where I was born.',
      commonMistake: 'which/that 在定语从句中作主语或宾语，而此处从句 "I studied three years ago" 结构完整，需要状语。'
    },
    difficulty: '中级',
    category: '定语从句'
  },
  {
    id: '6',
    sentence: 'If it ______ tomorrow, we will cancel the picnic.',
    options: ['rains', 'will rain', 'rained', 'is raining'],
    correctAnswer: 'rains',
    explanation: {
      rule: '在 if 引导的条件状语从句中，遵循“主将从现”原则，即主句用将来时，从句用一般现在时。',
      example: 'If you study hard, you will pass the exam.',
      commonMistake: '学生常受中文思维影响，在从句中也使用 will rain。'
    },
    difficulty: '初级',
    category: '状语从句'
  },
  {
    id: '7',
    sentence: 'The teacher entered the classroom, ______ a book in his hand.',
    options: ['holding', 'held', 'to hold', 'holds'],
    correctAnswer: 'holding',
    explanation: {
      rule: '现在分词 (holding) 作伴随状语，表示与主句动作同时发生且为主动态。',
      example: 'He sat there, reading a newspaper.',
      commonMistake: 'held 是过去分词，表示被动，而此处老师是主动拿着书。'
    },
    difficulty: '中级',
    category: '非谓语动词'
  },
  {
    id: '8',
    sentence: 'Weather ______, we will go for an outing this weekend.',
    options: ['permitting', 'permitted', 'permits', 'to permit'],
    correctAnswer: 'permitting',
    explanation: {
      rule: '独立主格结构。Weather 与 permit 之间是逻辑上的主谓关系，故用现在分词。',
      example: 'Time permitting, I will visit you.',
      commonMistake: '容易误用 permits，但此处不是完整的句子，不能直接用谓语动词。'
    },
    difficulty: '高级',
    category: '独立主格'
  }
];
