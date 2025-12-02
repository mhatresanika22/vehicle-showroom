import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteCar } from './delete-car';

describe('DeleteCar', () => {
  let component: DeleteCar;
  let fixture: ComponentFixture<DeleteCar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteCar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteCar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
