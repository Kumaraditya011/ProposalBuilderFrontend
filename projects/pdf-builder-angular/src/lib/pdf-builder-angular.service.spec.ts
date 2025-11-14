import { TestBed } from '@angular/core/testing';

import { PdfBuilderAngularService } from './pdf-builder-angular.service';

describe('PdfBuilderAngularService', () => {
  let service: PdfBuilderAngularService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PdfBuilderAngularService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
