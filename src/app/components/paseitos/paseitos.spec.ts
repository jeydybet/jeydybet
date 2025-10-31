import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paseitos } from './paseitos';

describe('Paseitos', () => {
  let component: Paseitos;
  let fixture: ComponentFixture<Paseitos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paseitos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Paseitos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
