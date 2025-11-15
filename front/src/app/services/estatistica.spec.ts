import { TestBed } from '@angular/core/testing';

import { Estatistica } from './estatistica';

describe('Estatistica', () => {
  let service: Estatistica;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Estatistica);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
