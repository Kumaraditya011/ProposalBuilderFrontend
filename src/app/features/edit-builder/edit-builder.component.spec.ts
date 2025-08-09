import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditBuilderComponent } from './edit-builder.component';

describe('EditBuilderComponent', () => {
  let component: EditBuilderComponent;
  let fixture: ComponentFixture<EditBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditBuilderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
