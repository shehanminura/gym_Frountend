import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoouterComponent } from './foouter.component';

describe('FoouterComponent', () => {
  let component: FoouterComponent;
  let fixture: ComponentFixture<FoouterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoouterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoouterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
