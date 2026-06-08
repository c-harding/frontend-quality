import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UnsavedChangesDialogComponent } from './unsaved-changes-dialog.component';

describe('UnsavedChangesDialogComponent', () => {
  let fixture: ComponentFixture<UnsavedChangesDialogComponent>;

  function createComponent(open: boolean) {
    fixture = TestBed.createComponent(UnsavedChangesDialogComponent);
    fixture.componentRef.setInput('open', open);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnsavedChangesDialogComponent],
    }).compileComponents();
  });

  it('should create', () => {
    createComponent(false);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should not render the dialog when open is false', () => {
    createComponent(false);
    expect(fixture.nativeElement.querySelector('.dialog-box')).toBeNull();
  });

  it('should render the dialog when open is true', () => {
    createComponent(true);
    expect(fixture.nativeElement.querySelector('.dialog-box')).not.toBeNull();
  });

  it('should emit "kept" when Keep editing is clicked', () => {
    createComponent(true);
    let keptCount = 0;
    fixture.componentInstance.kept.subscribe(() => keptCount++);
    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[0].click();
    expect(keptCount).toBe(1);
  });

  it('should emit "discarded" when Discard changes is clicked', () => {
    createComponent(true);
    let discardedCount = 0;
    fixture.componentInstance.discarded.subscribe(() => discardedCount++);
    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[1].click();
    expect(discardedCount).toBe(1);
  });
});


