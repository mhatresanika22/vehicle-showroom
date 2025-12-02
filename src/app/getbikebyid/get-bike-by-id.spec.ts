import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetBikeById } from './get-bike-by-id';

describe('GetBikeById', () => {
  let component: GetBikeById;
  let fixture: ComponentFixture<GetBikeById>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetBikeById]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetBikeById);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
