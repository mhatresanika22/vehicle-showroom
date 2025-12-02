import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteBike } from './delete-bike';

describe('DeleteBike', () => {
  let component: DeleteBike;
  let fixture: ComponentFixture<DeleteBike>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteBike]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteBike);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
