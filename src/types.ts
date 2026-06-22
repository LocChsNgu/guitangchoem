export interface PhotoMemory {
  id: string;
  url: string;
  caption: string;
  date: string;
  location?: string;
}

export interface Letter {
  id: string;
  title: string;
  sender: string;
  recipient: string;
  content: string;
  date: string;
  isUnlocked?: boolean;
}

export interface TulipSecret {
  id: string;
  color: 'red' | 'pink' | 'yellow' | 'white' | 'purple';
  message: string;
  meaning: string;
}
