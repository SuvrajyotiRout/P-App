import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavecartComponent } from './savecart.component';

describe('SavecartComponent', () => {
  let component: SavecartComponent;
  let fixture: ComponentFixture<SavecartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavecartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SavecartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
