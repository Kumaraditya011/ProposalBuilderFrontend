import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfBuilderAngularComponent } from './pdf-builder-angular.component';

describe('PdfBuilderAngularComponent', () => {
  let component: PdfBuilderAngularComponent;
  let fixture: ComponentFixture<PdfBuilderAngularComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PdfBuilderAngularComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PdfBuilderAngularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
