/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { RegistroReclamosService } from './registro-reclamos.service';

describe('Service: RegistroReclamos', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RegistroReclamosService]
    });
  });

  it('should ...', inject([RegistroReclamosService], (service: RegistroReclamosService) => {
    expect(service).toBeTruthy();
  }));
});
