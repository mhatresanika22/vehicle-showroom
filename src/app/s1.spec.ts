import { TestBed } from '@angular/core/testing';

import { S1 } from './s1';

describe('S1', () => {
  let service: S1;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
