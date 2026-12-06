import { seedCourses } from '../data/mock-data.js';

export class CourseModel {
  #courses = structuredClone(seedCourses);

  all() { return [...this.#courses]; }

  search(query = '') {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return this.all();
    return this.#courses.filter(course =>
      course.name.toLowerCase().includes(normalized) || course.code.toLowerCase().includes(normalized)
    );
  }
}
