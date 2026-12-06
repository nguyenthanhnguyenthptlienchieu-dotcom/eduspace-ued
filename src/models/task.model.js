import { seedTasks } from '../data/mock-data.js';

export class TaskModel {
  #tasks = structuredClone(seedTasks);

  all(filter = 'all') {
    if (filter === 'open') return this.#tasks.filter(task => !task.done);
    if (filter === 'done') return this.#tasks.filter(task => task.done);
    return [...this.#tasks];
  }

  toggle(id, done) {
    const task = this.#tasks.find(item => item.id === Number(id));
    if (!task) throw new Error('Không tìm thấy nhiệm vụ.');
    task.done = Boolean(done);
    return task;
  }

  add({ title, course, date }) {
    const task = { id: Date.now(), title, course, date, urgent: false, done: false };
    this.#tasks.unshift(task);
    return task;
  }

  counts() {
    return { all: this.#tasks.length, open: this.#tasks.filter(t => !t.done).length, done: this.#tasks.filter(t => t.done).length };
  }
}
