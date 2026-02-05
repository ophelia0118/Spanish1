export interface WordInfo {
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  meaning: string;
}

export interface StoryResponse {
  storyLines: string[];
  homophone: string;
  wordInfo: WordInfo;
  imagePrompt: string;
}

export interface StoryState {
  data: StoryResponse | null;
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}
