import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShinyText } from './shiny-text';

describe('ShinyText', () => {
    let component: ShinyText;
    let fixture: ComponentFixture<ShinyText>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ShinyText],
        }).compileComponents();

        fixture = TestBed.createComponent(ShinyText);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
