import { seedGrades } from '../data/mock-data.js';

export class GradeModel {
  all() { return structuredClone(seedGrades); }
  gpa() { return 3.42; }
}
