import { TestBed } from '@angular/core/testing';

import { AchivebackendService } from './achivebackend.service';

describe('AchivebackendService', () => {
  let service: AchivebackendService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AchivebackendService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
