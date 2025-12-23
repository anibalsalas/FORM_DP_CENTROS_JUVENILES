import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerrenoEdifica1Component } from './terreno-edifica1.component';

describe('TerrenoEdifica1Component', () => {
  let component: TerrenoEdifica1Component;
  let fixture: ComponentFixture<TerrenoEdifica1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerrenoEdifica1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TerrenoEdifica1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
