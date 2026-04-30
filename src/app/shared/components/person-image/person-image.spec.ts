import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonImage } from './person-image';

describe('PersonImage', () => {
  let component: PersonImage;
  let fixture: ComponentFixture<PersonImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonImage],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonImage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
