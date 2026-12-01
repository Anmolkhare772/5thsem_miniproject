import { InsertOperation, DeleteOperation } from '../types/operation';
import { generateId } from '../utils/id';

export interface CreateInsertParams {
  userId: string;
  position: number;
  text: string;
  baseVersion: number;
  sequence: number;
  timestamp?: number;
  id?: string;
}

export interface CreateDeleteParams {
  userId: string;
  position: number;
  length: number;
  baseVersion: number;
  sequence: number;
  timestamp?: number;
  id?: string;
}

export function createInsertOperation(params: CreateInsertParams): InsertOperation {
  return {
    id: params.id || generateId('op'),
    userId: params.userId,
    type: 'insert',
    position: params.position,
    text: params.text,
    baseVersion: params.baseVersion,
    sequence: params.sequence,
    timestamp: params.timestamp ?? Date.now(),
  };
}

export function createDeleteOperation(params: CreateDeleteParams): DeleteOperation {
  return {
    id: params.id || generateId('op'),
    userId: params.userId,
    type: 'delete',
    position: params.position,
    length: params.length,
    baseVersion: params.baseVersion,
    sequence: params.sequence,
    timestamp: params.timestamp ?? Date.now(),
  };
}
