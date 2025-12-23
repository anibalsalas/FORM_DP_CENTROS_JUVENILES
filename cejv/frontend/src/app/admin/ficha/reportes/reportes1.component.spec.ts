import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteEstadisticoComponent } from './reportes1.component';

describe('ReportesComponent', () => {
  let component: ReporteEstadisticoComponent;
  let fixture: ComponentFixture<ReporteEstadisticoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReporteEstadisticoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteEstadisticoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
