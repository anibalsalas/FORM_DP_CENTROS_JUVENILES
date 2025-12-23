import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiciosEdificaComponent } from './servicios-edifica.component';

describe('TerrenoEdifica1Component', () => {
  let component: ServiciosEdificaComponent;
  let fixture: ComponentFixture<ServiciosEdificaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiciosEdificaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiciosEdificaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
