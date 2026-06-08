import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteConfirmDialogComponent } from './delete-confirm-dialog.component';
import { Task } from '../task.model';

const TASK: Task = {
  id: 3,
  title: 'Fix accessible label',
  description: 'The search field is missing a label.',
  status: 'open',
  priority: 'high',
  timeEstimate: 1,
};

describe('DeleteConfirmDialogComponent', () => {
  let fixture: ComponentFixture<DeleteConfirmDialogComponent>;

  function createComponent(task: Task | null) {
    fixture = TestBed.createComponent(DeleteConfirmDialogComponent);
    fixture.componentRef.setInput('task', task);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteConfirmDialogComponent],
    }).compileComponents();
  });

  it('should create', () => {
    createComponent(null);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should not render the dialog when task is null', () => {
    createComponent(null);
    expect(fixture.nativeElement.querySelector('.dialog-box')).toBeNull();
  });

  it('should render the dialog when a task is provided', () => {
    createComponent(TASK);
    expect(fixture.nativeElement.querySelector('.dialog-box')).not.toBeNull();
  });

  it('should display the task title in the message', () => {
    createComponent(TASK);
    const message = fixture.nativeElement.querySelector('.dialog-message');
    expect(message.textContent).toContain('Fix accessible label');
  });

  it('should emit "cancelled" when Cancel is clicked', () => {
    createComponent(TASK);
    let cancelledCount = 0;
    fixture.componentInstance.cancelled.subscribe(() => cancelledCount++);
    fixture.nativeElement.querySelectorAll('button')[0].click();
    expect(cancelledCount).toBe(1);
  });

  it('should emit "confirmed" when Delete is clicked', () => {
    createComponent(TASK);
    let confirmedCount = 0;
    fixture.componentInstance.confirmed.subscribe(() => confirmedCount++);
    fixture.nativeElement.querySelectorAll('button')[1].click();
    expect(confirmedCount).toBe(1);
  });
});

