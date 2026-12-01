import { DocumentState, DemoFile } from '../types/document';

export const INITIAL_DEMO_CONTENT = `function greet(name) {
  return \`Hello, \${name}!\`;
}

// SyncForge Collaborative Demo
export default greet;`;

export const DEMO_FILES: DemoFile[] = [
  {
    id: 'file-index',
    name: 'index.js',
    language: 'javascript',
    content: INITIAL_DEMO_CONTENT,
  },
  {
    id: 'file-app',
    name: 'app.js',
    language: 'javascript',
    content: `import greet from './index.js';

console.log(greet('SyncForge'));
`,
  },
  {
    id: 'file-utils',
    name: 'utils.js',
    language: 'javascript',
    content: `export function add(a, b) {
  return a + b;
}
`,
  },
  {
    id: 'file-readme',
    name: 'README.md',
    language: 'markdown',
    content: `# SyncForge Demo

Real-time collaborative editor simulation with custom OT engine.
`,
  },
];

export function createInitialDocument(initialContent = INITIAL_DEMO_CONTENT): DocumentState {
  return {
    content: initialContent,
    version: 0,
  };
}
