import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewBike } from './add-new-bike';

describe('AddNewBike', () => {
  let component: AddNewBike;
  let fixture: ComponentFixture<AddNewBike>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewBike]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewBike);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
