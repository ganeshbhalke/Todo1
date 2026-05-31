import { TestBed } from '@angular/core/testing';

import { UIdServiceService } from './uid-service.service';

describe('UIdServiceService', () => {
  let service: UIdServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UIdServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
