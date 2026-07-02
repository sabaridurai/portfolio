import { TestBed } from '@angular/core/testing';

import { Cursor } from './cursor';

describe('Cursor', () => {
  let service: Cursor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Cursor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
