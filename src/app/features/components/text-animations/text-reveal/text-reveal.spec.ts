import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TextReveal } from './text-reveal';

describe('TextReveal', () => {
    let component: TextReveal;
    let fixture: ComponentFixture<TextReveal>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TextReveal],
        }).compileComponents();

        fixture = TestBed.createComponent(TextReveal);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
