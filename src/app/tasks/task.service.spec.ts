import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { Task, TaskDraft } from './task.model';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    globalThis.localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should start with seed tasks when storage is empty', () => {
    expect(service.tasks().length).toBe(8);
  });

  it('should load tasks from localStorage when present', () => {
    const storedTasks: Task[] = [
      {
        id: 42,
        title: 'From storage',
        description: 'Loaded from browser storage',
        status: 'open',
        priority: 'medium',
        timeEstimate: 3,
      },
    ];

    globalThis.localStorage.setItem('my-tasks', JSON.stringify(storedTasks));
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const rehydratedService = TestBed.inject(TaskService);

    expect(rehydratedService.tasks().length).toBe(1);
    expect(rehydratedService.tasks()[0].id).toBe(42);
  });

  it('should fall back to seed tasks when storage content is malformed', () => {
    globalThis.localStorage.setItem('my-tasks', '{bad-json');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const rehydratedService = TestBed.inject(TaskService);

    expect(rehydratedService.tasks().length).toBe(8);
  });

  it('should add a task with a generated id', () => {
    const taskDraft: TaskDraft = {
      title: 'New from service',
      description: 'Created in unit test',
      status: 'open',
      priority: 'medium',
      timeEstimate: 2,
    };

    const created = service.addTask(taskDraft);

    expect(created.id).toBe(9);
    expect(service.tasks().length).toBe(9);
    expect(service.tasks()[8].title).toBe('New from service');
  });

  it('should persist added tasks to localStorage', () => {
    const taskDraft: TaskDraft = {
      title: 'Persist me',
      description: 'Store after add',
      status: 'open',
      priority: 'low',
      timeEstimate: 1,
    };

    service.addTask(taskDraft);

    const persisted = JSON.parse(globalThis.localStorage.getItem('my-tasks') ?? '[]') as Task[];
    expect(persisted.length).toBe(9);
    expect(persisted[8].title).toBe('Persist me');
  });

  it('should update an existing task', () => {
    const taskDraft: TaskDraft = {
      title: 'Updated title',
      description: 'Updated description',
      status: 'done',
      priority: 'high',
      timeEstimate: 5,
    };

    service.updateTask(2, taskDraft);

    const updated = service.tasks().find(task => task.id === 2);
    expect(updated?.title).toBe('Updated title');
    expect(updated?.status).toBe('done');
    expect(updated?.priority).toBe('high');
    expect(updated?.timeEstimate).toBe(5);
  });

  it('should persist updated tasks to localStorage', () => {
    const taskDraft: TaskDraft = {
      title: 'Stored update',
      description: 'Updated and persisted',
      status: 'done',
      priority: 'high',
      timeEstimate: 7,
    };

    service.updateTask(2, taskDraft);

    const persisted = JSON.parse(globalThis.localStorage.getItem('my-tasks') ?? '[]') as Task[];
    const updated = persisted.find(task => task.id === 2);
    expect(updated?.title).toBe('Stored update');
  });

  it('should delete an existing task', () => {
    service.deleteTask(1);

    expect(service.tasks().length).toBe(7);
    expect(service.tasks().find(task => task.id === 1)).toBeUndefined();
  });

  it('should persist deleted tasks to localStorage', () => {
    service.deleteTask(1);

    const persisted = JSON.parse(globalThis.localStorage.getItem('my-tasks') ?? '[]') as Task[];
    expect(persisted.length).toBe(7);
    expect(persisted.find(task => task.id === 1)).toBeUndefined();
  });
});
