import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomColor } from './custom-color';

describe('CustomColor', () => {
    let component: CustomColor;
    let fixture: ComponentFixture<CustomColor>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CustomColor],
        }).compileComponents();

        fixture = TestBed.createComponent(CustomColor);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
