import { Operation } from '../types/operation';
import { createInsertOperation, createDeleteOperation } from '../collaboration/operationFactory';

export interface DemoScenario {
  id: string;
  name: string;
  description: string;
  operations: Operation[];
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'scenario-simultaneous-insert',
    name: '1. Simultaneous Insertion',
    description: 'Anmol and Rahul concurrently insert text at position 10 in document version 0.',
    operations: [
      createInsertOperation({
        userId: 'collab-anmol',
        position: 10,
        text: '/* Anmol */ ',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc1-anmol',
      }),
      createInsertOperation({
        userId: 'collab-rahul',
        position: 10,
        text: '/* Rahul */ ',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc1-rahul',
      }),
    ],
  },
  {
    id: 'scenario-insert-delete-conflict',
    name: '2. Insert & Delete Conflict',
    description: 'Anmol inserts code at position 12 while Rahul deletes 8 characters spanning position 10..18.',
    operations: [
      createInsertOperation({
        userId: 'collab-anmol',
        position: 12,
        text: 'const x = 1; ',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc2-anmol',
      }),
      createDeleteOperation({
        userId: 'collab-rahul',
        position: 10,
        length: 8,
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc2-rahul',
      }),
    ],
  },
  {
    id: 'scenario-multi-location',
    name: '3. Multi-Location Concurrent Edits',
    description: 'Anmol edits top of file, Rahul edits middle, and Priya edits end of file.',
    operations: [
      createInsertOperation({
        userId: 'collab-anmol',
        position: 0,
        text: '// Top Header\n',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc3-anmol',
      }),
      createInsertOperation({
        userId: 'collab-rahul',
        position: 25,
        text: '// Middle Note\n',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1005,
        id: 'op-sc3-rahul',
      }),
      createInsertOperation({
        userId: 'collab-priya',
        position: 50,
        text: '\n// Footer Note',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1010,
        id: 'op-sc3-priya',
      }),
    ],
  },
  {
    id: 'scenario-overlapping-delete',
    name: '4. Overlapping Deletion',
    description: 'Rahul and Priya issue overlapping deletion requests on adjacent code blocks.',
    operations: [
      createDeleteOperation({
        userId: 'collab-rahul',
        position: 5,
        length: 10,
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc4-rahul',
      }),
      createDeleteOperation({
        userId: 'collab-priya',
        position: 8,
        length: 10,
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc4-priya',
      }),
    ],
  },
  {
    id: 'scenario-three-user',
    name: '5. Three-User Concurrent Merge',
    description: 'Anmol, Rahul, and Priya edit simultaneously with tight timing window.',
    operations: [
      createInsertOperation({
        userId: 'collab-anmol',
        position: 15,
        text: '[Anmol]',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc5-anmol',
      }),
      createInsertOperation({
        userId: 'collab-rahul',
        position: 15,
        text: '[Rahul]',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc5-rahul',
      }),
      createInsertOperation({
        userId: 'collab-priya',
        position: 15,
        text: '[Priya]',
        baseVersion: 0,
        sequence: 1,
        timestamp: 1000,
        id: 'op-sc5-priya',
      }),
    ],
  },
];
