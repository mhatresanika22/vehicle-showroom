import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Automatic } from './automatic';

describe('Automatic', () => {
  let component: Automatic;
  let fixture: ComponentFixture<Automatic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Automatic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Automatic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
