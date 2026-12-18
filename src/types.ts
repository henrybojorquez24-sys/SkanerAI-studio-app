export interface Tab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  isLoading?: boolean;
  groupId?: string;
  isPinned?: boolean;
  isIncognito?: boolean;
  history: string[];
  historyIndex: number;
}

export interface TabGroup {
  id: string;
  name: string;
  color: string;
}

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  icon?: string;
  folder?: string;
}

export interface HistoryItem {
  id: string;
  title: string;
  url: string;
  timestamp: string;
}

export interface DownloadItem {
  id: string;
  filename: string;
  size: string;
  progress: number;
  status: 'downloading' | 'completed' | 'paused';
}

export interface SearchResultData {
  title: string;
  summary: string;
  keyPoints: string[];
  sources: { title: string; url: string; snippet: string }[];
  relatedQueries: string[];
  category: string;
}

export interface WikiData {
  title: string;
  subtitle: string;
  overview: string;
  sections: { heading: string; content: string }[];
  infobox: { label: string; value: string }[];
  timeline: { year: string; event: string }[];
  references: string[];
}
