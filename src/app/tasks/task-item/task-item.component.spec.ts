import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskItemComponent } from './task-item.component';
import { Task } from '../task.model';

const OPEN_TASK: Task = {
  id: 1,
  title: 'Fix login bug',
  description: 'Users cannot log in after password reset.',
  status: 'open',
  priority: 'high',
  timeEstimate: 3,
};

const DONE_TASK: Task = {
  id: 2,
  title: 'Update README',
  description: 'Document setup steps.',
  status: 'done',
  priority: 'low',
  timeEstimate: 1,
};

describe('TaskItemComponent', () => {
  let fixture: ComponentFixture<TaskItemComponent>;

  function createComponent(task: Task) {
    fixture = TestBed.createComponent(TaskItemComponent);
    fixture.componentRef.setInput('task', task);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItemComponent],
    }).compileComponents();
  });

  it('should create', () => {
    createComponent(OPEN_TASK);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the task title', () => {
    createComponent(OPEN_TASK);
    const title = fixture.nativeElement.querySelector('.task-card__title');
    expect(title?.textContent?.trim()).toBe('Fix login bug');
  });

  it('should render the task description', () => {
    createComponent(OPEN_TASK);
    const desc = fixture.nativeElement.querySelector('.task-card__description');
    expect(desc?.textContent?.trim()).toBe('Users cannot log in after password reset.');
  });

  it('should render the time estimate', () => {
    createComponent(OPEN_TASK);
    const estimate = fixture.nativeElement.querySelector('.task-card__estimate');
    expect(estimate?.textContent?.trim()).toBe('3h');
  });

  it('should apply priority badge class', () => {
    createComponent(OPEN_TASK);
    const badge = fixture.nativeElement.querySelector('.badge--priority-high');
    expect(badge).not.toBeNull();
  });

  it('should apply status badge class', () => {
    createComponent(OPEN_TASK);
    const badge = fixture.nativeElement.querySelector('.badge--status-open');
    expect(badge).not.toBeNull();
  });

  it('should not apply task-card--done for an open task', () => {
    createComponent(OPEN_TASK);
    const card = fixture.nativeElement.querySelector('.task-card');
    expect(card?.classList).not.toContain('task-card--done');
  });

  it('should apply task-card--done for a done task', () => {
    createComponent(DONE_TASK);
    const card = fixture.nativeElement.querySelector('.task-card');
    expect(card?.classList).toContain('task-card--done');
  });

  it('should emit editRequested with the task when Edit is clicked', () => {
    createComponent(OPEN_TASK);
    const emitted: Task[] = [];
    fixture.componentInstance.editRequested.subscribe((t: Task) => emitted.push(t));
    const editBtn = fixture.nativeElement.querySelectorAll('button')[0];
    editBtn.click();
    expect(emitted).toEqual([OPEN_TASK]);
  });

  it('should emit deleteRequested with the task when Delete is clicked', () => {
    createComponent(OPEN_TASK);
    const emitted: Task[] = [];
    fixture.componentInstance.deleteRequested.subscribe((t: Task) => emitted.push(t));
    const deleteBtn = fixture.nativeElement.querySelector(':has(>mat-icon)');
    deleteBtn.click();
    expect(emitted).toEqual([OPEN_TASK]);
  });
});

