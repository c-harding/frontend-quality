import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskFormComponent, TaskFormData } from './task-form.component';
import { Task } from '../task.model';

const EXISTING_TASK: Task = {
  id: 7,
  title: 'Review PR',
  description: 'Check the auth refactor.',
  status: 'open',
  priority: 'medium',
  timeEstimate: 2,
};

describe('TaskFormComponent', () => {
  let fixture: ComponentFixture<TaskFormComponent>;

  function createComponent(task: Task | null = null) {
    fixture = TestBed.createComponent(TaskFormComponent);
    fixture.componentRef.setInput('task', task);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent],
    }).compileComponents();
  });

  it('should create', () => {
    createComponent();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show "New Task" heading when no task is provided', () => {
    createComponent();
    const heading = fixture.nativeElement.querySelector('.form-title');
    expect(heading.textContent.trim()).toBe('New Task');
  });

  it('should show "Edit Task" heading when a task is provided', () => {
    createComponent(EXISTING_TASK);
    const heading = fixture.nativeElement.querySelector('.form-title');
    expect(heading.textContent.trim()).toBe('Edit Task');
  });

  it('should pre-fill fields with the existing task values', () => {
    createComponent(EXISTING_TASK);
    const titleInput = fixture.nativeElement.querySelector('#task-title');
    const prioritySelect = fixture.nativeElement.querySelector('#task-priority');
    const statusSelect = fixture.nativeElement.querySelector('#task-status');
    const estimateInput = fixture.nativeElement.querySelector('#task-estimate');
    expect(titleInput.value).toBe('Review PR');
    expect(prioritySelect.value).toBe('medium');
    expect(statusSelect.value).toBe('open');
    expect(estimateInput.value).toBe('2');
  });

  it('should disable the save button when title is empty', () => {
    createComponent();
    const saveBtn = fixture.nativeElement.querySelectorAll('button')[0];
    expect(saveBtn.disabled).toBe(true);
  });

  it('should enable the save button when title is non-empty', () => {
    createComponent(EXISTING_TASK);
    const saveBtn = fixture.nativeElement.querySelectorAll('button')[0];
    expect(saveBtn.disabled).toBe(false);
  });

  it.skip('should emit "saved" with the new task data when saving a new task', () => {
    createComponent();
    const emitted: TaskFormData[] = [];
    fixture.componentInstance.saved.subscribe((d: TaskFormData) => emitted.push(d));

    const titleInput = fixture.nativeElement.querySelector('#task-title');
    titleInput.value = 'New task title';
    titleInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    fixture.nativeElement.querySelectorAll('button')[0].click();

    expect(emitted.length).toBe(1);
    expect(emitted[0].title).toBe('New task title');
    expect(emitted[0].id).toBeUndefined();
  });

  it('should emit "saved" with the task id when saving an existing task', () => {
    createComponent(EXISTING_TASK);
    const emitted: TaskFormData[] = [];
    fixture.componentInstance.saved.subscribe((d: TaskFormData) => emitted.push(d));

    fixture.nativeElement.querySelectorAll('button')[0].click();

    expect(emitted.length).toBe(1);
    expect(emitted[0].id).toBe(7);
    expect(emitted[0].title).toBe('Review PR');
  });

  it('should emit "cancelled" immediately when cancel is clicked with no changes', () => {
    createComponent(EXISTING_TASK);
    let cancelledCount = 0;
    fixture.componentInstance.cancelled.subscribe(() => cancelledCount++);

    fixture.nativeElement.querySelectorAll('button')[1].click();

    expect(cancelledCount).toBe(1);
  });

  it('should show the discard confirm dialog when cancel is clicked with unsaved changes', () => {
    createComponent(EXISTING_TASK);
    const titleInput = fixture.nativeElement.querySelector('#task-title');
    titleInput.value = 'Changed title';
    titleInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    fixture.nativeElement.querySelectorAll('button')[1].click();
    fixture.detectChanges();

    const dialog = fixture.nativeElement.querySelector('.dialog-box');
    expect(dialog).not.toBeNull();
  });

  it('should emit "cancelled" after confirming discard', () => {
    createComponent(EXISTING_TASK);
    let cancelledCount = 0;
    fixture.componentInstance.cancelled.subscribe(() => cancelledCount++);

    const titleInput = fixture.nativeElement.querySelector('#task-title');
    titleInput.value = 'Changed title';
    titleInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    // open the confirm dialog
    fixture.nativeElement.querySelectorAll('button')[1].click();
    fixture.detectChanges();

    // click "Discard changes"
    const dialogButtons = fixture.nativeElement.querySelectorAll('.dialog-box button');
    dialogButtons[1].click();

    expect(cancelledCount).toBe(1);
  });

  it('should hide the discard dialog when "Keep editing" is clicked', () => {
    createComponent(EXISTING_TASK);
    const titleInput = fixture.nativeElement.querySelector('#task-title');
    titleInput.value = 'Changed title';
    titleInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    fixture.nativeElement.querySelectorAll('button')[1].click();
    fixture.detectChanges();

    // click "Keep editing"
    const dialogButtons = fixture.nativeElement.querySelectorAll('.dialog-box button');
    dialogButtons[0].click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.dialog-box')).toBeNull();
  });
});

