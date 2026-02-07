
export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  template: string;
  icon: string;
}

export enum ModelType {
  FLASH = 'gemini-3-flash-preview',
  PRO = 'gemini-3-pro-preview'
}
