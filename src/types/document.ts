export interface DocumentState {
  content: string;
  version: number;
}

export interface DocumentVersion {
  version: number;
  content: string;
  operationId: string;
  createdAt: number;
}

export interface DemoFile {
  id: string;
  name: string;
  language: string;
  content: string;
}
