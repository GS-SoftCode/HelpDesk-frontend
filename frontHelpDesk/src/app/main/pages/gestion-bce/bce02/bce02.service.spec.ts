/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { Bce02Service } from './bce02.service';

describe('Service: Bce02', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [Bce02Service]
    });
  });

  it('should ...', inject([Bce02Service], (service: Bce02Service) => {
    expect(service).toBeTruthy();
  }));
});
