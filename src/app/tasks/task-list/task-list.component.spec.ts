import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { Task } from '../task.model';

const TASKS: Task[] = [
  {
    id: 1,
    title: 'Task Alpha',
    description: 'First task.',
    status: 'open',
    priority: 'high',
    timeEstimate: 2,
  },
  {
    id: 2,
    title: 'Task Beta',
    description: 'Second task.',
    status: 'done',
    priority: 'low',
    timeEstimate: 1,
  },
];

describe('TaskListComponent', () => {
  let fixture: ComponentFixture<TaskListComponent>;

  function createComponent(tasks: Task[]) {
    fixture = TestBed.createComponent(TaskListComponent);
    fixture.componentRef.setInput('tasks', tasks);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent],
    }).compileComponents();
  });

  it('should create', () => {
    createComponent([]);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the empty state when no tasks are provided', () => {
    createComponent([]);
    const empty = fixture.nativeElement.querySelector('.empty-state');
    expect(empty).not.toBeNull();
    const list = fixture.nativeElement.querySelector('.task-list');
    expect(list).toBeNull();
  });

  it('should render one list item per task', () => {
    createComponent(TASKS);
    const items = fixture.nativeElement.querySelectorAll('li');
    expect(items.length).toBe(2);
  });

  it('should not show the empty state when tasks are provided', () => {
    createComponent(TASKS);
    const empty = fixture.nativeElement.querySelector('.empty-state');
    expect(empty).toBeNull();
  });

  it('should forward editRequested from a task item', () => {
    createComponent(TASKS);
    const emitted: Task[] = [];
    fixture.componentInstance.editRequested.subscribe((t: Task) => emitted.push(t));
    const editButtons = fixture.nativeElement.querySelectorAll('button');
    editButtons[0].click(); // first task's Edit button
    expect(emitted).toEqual([TASKS[0]]);
  });

  it('should forward deleteRequested from a task item', () => {
    createComponent(TASKS);
    const emitted: Task[] = [];
    fixture.componentInstance.deleteRequested.subscribe((t: Task) => emitted.push(t));
    const deleteControls = fixture.nativeElement.querySelector(':has(>mat-icon');
    deleteControls.click(); // first task's Delete control
    expect(emitted).toEqual([TASKS[0]]);
  });
});

