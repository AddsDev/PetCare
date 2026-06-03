import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RazasPage } from './razas.page';

describe('RazasPage', () => {
  let component: RazasPage;
  let fixture: ComponentFixture<RazasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RazasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
