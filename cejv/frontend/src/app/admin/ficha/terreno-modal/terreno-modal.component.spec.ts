import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerrenoModalComponent } from './terreno-modal.component';

describe('TerrenoModalComponent', () => {
  let component: TerrenoModalComponent;
  let fixture: ComponentFixture<TerrenoModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerrenoModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TerrenoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
