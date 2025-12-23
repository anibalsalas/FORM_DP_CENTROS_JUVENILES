import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerrenoEdifica3Component } from './terreno-edifica3.component';

describe('TerrenoEdifica3Component', () => {
  let component: TerrenoEdifica3Component;
  let fixture: ComponentFixture<TerrenoEdifica3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerrenoEdifica3Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TerrenoEdifica3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
