import { TestBed } from '@angular/core/testing';

import { AchBackendService } from './ach-backend.service';

describe('AchBackendService', () => {
  let service: AchBackendService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AchBackendService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
