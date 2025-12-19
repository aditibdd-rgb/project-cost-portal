import { TestBed } from '@angular/core/testing';

import { Costs } from './costs';

describe('Costs', () => {
  let service: Costs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Costs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
