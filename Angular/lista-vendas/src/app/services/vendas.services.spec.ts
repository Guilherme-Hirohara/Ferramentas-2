import { TestBed } from '@angular/core/testing';

import { VendasServices } from './vendas.services';

describe('VendasServices', () => {
  let service: VendasServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendasServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
