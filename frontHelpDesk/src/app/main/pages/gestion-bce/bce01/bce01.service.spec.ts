/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { Bce01Service } from './bce01.service';

describe('Service: Bce01', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [Bce01Service]
    });
  });

  it('should ...', inject([Bce01Service], (service: Bce01Service) => {
    expect(service).toBeTruthy();
  }));
});
