export type ThemeMode = 'light' | 'dark' | 'system';
export type Language = 'id' | 'en';

export interface ServiceItem {
  id: string;
  key: string;
  icon: string;
  title: string;
  description: string;
  whatsappMessage: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  categoryName: string;
  title: string;
  description: string;
  tags: string[];
  specs: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  isSummary?: boolean;
  summaryData?: {
    device?: string;
    issue?: string;
    service?: string;
  };
}

