import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksComponent } from './tasks.component';
import { TaskService } from './task.service';
import { createTaskServiceMock } from './task.service.mock';

describe('TasksComponent', () => {
  let fixture: ComponentFixture<TasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksComponent],
      providers: [{ provide: TaskService, useValue: createTaskServiceMock() }],
    }).compileComponents();
    fixture = TestBed.createComponent(TasksComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the My Tasks heading', () => {
    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1?.textContent?.trim()).toBe('My Tasks');
  });

  it('should show all 8 seed tasks when filter is "All"', () => {
    const items = fixture.nativeElement.querySelectorAll('.task-card');
    expect(items.length).toBe(8);
  });

  it('should show only open tasks when the Open filter is clicked', async () => {
    const filterButtons = fixture.nativeElement.querySelectorAll('.filter-btn');
    filterButtons[1].click(); // Open
    fixture.detectChanges();
    await fixture.whenStable();
    const items = fixture.nativeElement.querySelectorAll('.task-card');
    // seed has 5 open tasks
    expect(items.length).toBe(5);
  });

  it('should show only done tasks when the Done filter is clicked', async () => {
    const filterButtons = fixture.nativeElement.querySelectorAll('.filter-btn');
    filterButtons[2].click(); // Done
    fixture.detectChanges();
    await fixture.whenStable();
    const items = fixture.nativeElement.querySelectorAll('.task-card');
    // seed has 3 done tasks
    expect(items.length).toBe(3);
  });

  it('should return to all tasks when All filter is clicked after filtering', async () => {
    const filterButtons = fixture.nativeElement.querySelectorAll('.filter-btn');
    filterButtons[1].click(); // Open
    fixture.detectChanges();
    filterButtons[0].click(); // All
    fixture.detectChanges();
    await fixture.whenStable();
    const items = fixture.nativeElement.querySelectorAll('.task-card');
    expect(items.length).toBe(8);
  });

  it('should mark the active filter button', () => {
    const filterButtons = fixture.nativeElement.querySelectorAll('.filter-btn');
    expect(filterButtons[0].classList).toContain('filter-btn--active');
    expect(filterButtons[1].classList).not.toContain('filter-btn--active');
    expect(filterButtons[2].classList).not.toContain('filter-btn--active');
  });

  // Add / edit flow
  it('should not show the task form initially', () => {
    expect(fixture.nativeElement.querySelector('.form-overlay')).toBeNull();
  });

  it('should open the form with "New Task" heading when + Add Task is clicked', async () => {
    fixture.nativeElement.querySelector('.btn-primary').click();
    fixture.detectChanges();
    await fixture.whenStable();
    const heading = fixture.nativeElement.querySelector('.form-title');
    expect(heading.textContent.trim()).toBe('New Task');
  });

  it('should open the form with "Edit Task" heading when an edit button is clicked', async () => {
    const editButton = fixture.nativeElement.querySelectorAll('.task-card button')[0];
    editButton.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const heading = fixture.nativeElement.querySelector('.form-title');
    expect(heading.textContent.trim()).toBe('Edit Task');
  });

  it('should close the form after cancel', async () => {
    fixture.nativeElement.querySelector('.btn-primary').click();
    fixture.detectChanges();
    await fixture.whenStable();

    // Cancel button (no changes → no confirm dialog)
    fixture.nativeElement.querySelectorAll('.form-panel button')[1].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.form-overlay')).toBeNull();
  });

  it.skip('should add a new task and close the form after save', async () => {
    fixture.nativeElement.querySelector('.btn-primary').click();
    fixture.detectChanges();
    await fixture.whenStable();

    const titleInput = fixture.nativeElement.querySelector('#task-title');
    titleInput.value = 'Brand new task';
    titleInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    fixture.nativeElement.querySelectorAll('.form-panel button')[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.form-overlay')).toBeNull();
    const cards = fixture.nativeElement.querySelectorAll('.task-card');
    expect(cards.length).toBe(9);
    const titles = Array.from(cards).map((c: any) =>
      c.querySelector('.task-card__title').textContent.trim()
    );
    expect(titles).toContain('Brand new task');
  });

  // Delete flow
  it('should not show the delete dialog initially', () => {
    expect(fixture.nativeElement.querySelector('.dialog-box')).toBeNull();
  });

  it('should open the delete dialog when a Delete button is clicked', async () => {
    const deleteButton = fixture.nativeElement.querySelector('.task-card mat-icon');
    deleteButton.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.dialog-box')).not.toBeNull();
  });

  it('should show the task title in the delete dialog', async () => {
    const firstCard = fixture.nativeElement.querySelector('.task-card');
    const taskTitle = firstCard.querySelector('.task-card__title').textContent.trim();
    firstCard.querySelector(':has(>mat-icon)').click();
    fixture.detectChanges();
    await fixture.whenStable();
    const message = fixture.nativeElement.querySelector('.dialog-message');
    expect(message.textContent).toContain(taskTitle);
  });

  it('should close the delete dialog without removing the task when Cancel is clicked', async () => {
    const deleteControl = fixture.nativeElement.querySelector('.task-card :has(>mat-icon)');
    deleteControl.click();
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.nativeElement.querySelectorAll('.dialog-box button')[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.dialog-box')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.task-card').length).toBe(8);
  });

  it('should remove the task and close the dialog when Delete is confirmed', async () => {
    const deleteControl = fixture.nativeElement.querySelector('.task-card :has(>mat-icon)');
    deleteControl.click();
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.nativeElement.querySelectorAll('.dialog-box button')[1].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.dialog-box')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.task-card').length).toBe(7);
  });
});

