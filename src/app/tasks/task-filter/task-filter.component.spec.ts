import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskFilterComponent } from './task-filter.component';

describe('TaskFilterComponent', () => {
  let fixture: ComponentFixture<TaskFilterComponent>;

  function createComponent(activeFilter: 'all' | 'open' | 'done') {
    fixture = TestBed.createComponent(TaskFilterComponent);
    fixture.componentRef.setInput('activeFilter', activeFilter);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFilterComponent],
    }).compileComponents();
  });

  it('should create', () => {
    createComponent('all');
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render three filter buttons', () => {
    createComponent('all');
    const buttons = fixture.nativeElement.querySelectorAll('.filter-btn');
    expect(buttons.length).toBe(3);
    expect(buttons[0].textContent?.trim()).toBe('All');
    expect(buttons[1].textContent?.trim()).toBe('Open');
    expect(buttons[2].textContent?.trim()).toBe('Done');
  });

  it('should mark the active filter button', () => {
    createComponent('open');
    const buttons = fixture.nativeElement.querySelectorAll('.filter-btn');
    expect(buttons[0].classList).not.toContain('filter-btn--active');
    expect(buttons[1].classList).toContain('filter-btn--active');
    expect(buttons[2].classList).not.toContain('filter-btn--active');
  });

  it('should emit filterChange with "open" when Open button is clicked', () => {
    createComponent('all');
    const emitted: string[] = [];
    fixture.componentInstance.filterChange.subscribe((v: string) => emitted.push(v));
    const buttons = fixture.nativeElement.querySelectorAll('.filter-btn');
    buttons[1].click();
    expect(emitted).toEqual(['open']);
  });

  it('should emit filterChange with "done" when Done button is clicked', () => {
    createComponent('all');
    const emitted: string[] = [];
    fixture.componentInstance.filterChange.subscribe((v: string) => emitted.push(v));
    const buttons = fixture.nativeElement.querySelectorAll('.filter-btn');
    buttons[2].click();
    expect(emitted).toEqual(['done']);
  });

  it('should emit filterChange with "all" when All button is clicked', () => {
    createComponent('open');
    const emitted: string[] = [];
    fixture.componentInstance.filterChange.subscribe((v: string) => emitted.push(v));
    const buttons = fixture.nativeElement.querySelectorAll('.filter-btn');
    buttons[0].click();
    expect(emitted).toEqual(['all']);
  });
});

