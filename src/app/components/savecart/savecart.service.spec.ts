import { TestBed } from '@angular/core/testing';

import { SavecartService } from './savecart.service';

describe('SavecartService', () => {
  let service: SavecartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SavecartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
