import { seedGroups } from '../data/mock-data.js';

export class GroupModel {
  all() { return structuredClone(seedGroups); }
}
