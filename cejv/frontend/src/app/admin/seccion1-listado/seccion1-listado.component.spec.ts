import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Seccion1ListadoComponent } from './seccion1-listado.component';

describe('Seccion1ListadoComponent', () => {
  let component: Seccion1ListadoComponent;
  let fixture: ComponentFixture<Seccion1ListadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seccion1ListadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Seccion1ListadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
