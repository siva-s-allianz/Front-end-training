import { Component } from '@angular/core';
import { Task } from '../../models/task';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {

  constructor() {
    this.loadTasks();
  }

  tasks: Task[] = [
    {
      id: 1,
      title: 'Learn Angular',
      completed: false,
      progress: 0
    },
    {
      id: 2,
      title: 'Practice TypeScript',
      completed: false,
      progress: 50
    },
    {
      id: 3,
      title: 'Build To-Do App',
      completed: true,
      progress: 100
    }
  ];

  newTaskTitle: string = '';
  filter: string = 'all';

  addTask(): void {

    if (this.newTaskTitle.trim() === '') {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: this.newTaskTitle,
      completed: false,
      progress: 0
    };

    this.tasks.push(newTask);
    this.newTaskTitle = '';

    this.saveTasks();
  }

  toggleTask(task: Task): void {

  task.completed = !task.completed;

  this.saveTasks();
}

  deleteTask(taskId: number): void {

  this.tasks = this.tasks.filter(task => task.id !== taskId);

  this.saveTasks();
}


  get filteredTasks(): Task[] {

  if (this.filter === 'pending') {
    return this.tasks.filter(task => task.progress < 100);
  }

  if (this.filter === 'completed') {
    return this.tasks.filter(task => task.progress === 100);
  }

  return this.tasks;
}

  saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }


  loadTasks(): void {

    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks !== null) {
      this.tasks = JSON.parse(savedTasks);
    }

  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get progress(): number {

  if (this.totalTasks === 0) {
    return 0;
  }

  const totalProgress = this.tasks.reduce(
    (sum, task) => sum + task.progress,
    0
  );

  return Math.round(totalProgress / this.totalTasks);
}

  updateTaskProgress(task: Task): void {

  task.completed = task.progress === 100;

  this.saveTasks();
}



}