export interface NaturalLineDef {
  speaker: string;
  gender: 'female' | 'male';
  jp: string;
  romaji?: string;
  vi: string;
}

export interface NaturalSceneDef {
  title: string;
  context: string;
  lines: NaturalLineDef[];
}

export interface NaturalLessonMedia {
  scenes: NaturalSceneDef[];
  passage: {
    titleJp: string;
    titleVi: string;
    paragraphs: { jp: string; vi: string }[];
  };
}

