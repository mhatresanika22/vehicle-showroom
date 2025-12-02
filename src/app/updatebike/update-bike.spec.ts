import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateBike } from './update-bike';

describe('UpdateBike', () => {
  let component: UpdateBike;
  let fixture: ComponentFixture<UpdateBike>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateBike]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateBike);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
