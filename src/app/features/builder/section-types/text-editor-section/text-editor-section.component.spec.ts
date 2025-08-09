import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextEditorSectionComponent } from './text-editor-section.component';

describe('TextEditorSectionComponent', () => {
  let component: TextEditorSectionComponent;
  let fixture: ComponentFixture<TextEditorSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextEditorSectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TextEditorSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
