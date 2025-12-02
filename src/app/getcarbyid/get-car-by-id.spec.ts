import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetCarById } from './get-car-by-id';

describe('GetCarById', () => {
  let component: GetCarById;
  let fixture: ComponentFixture<GetCarById>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetCarById]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetCarById);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
