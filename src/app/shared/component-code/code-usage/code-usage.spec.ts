import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CodeUsage } from './code-usage';

describe('CodeUsage', () => {
    let component: CodeUsage;
    let fixture: ComponentFixture<CodeUsage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CodeUsage],
        }).compileComponents();

        fixture = TestBed.createComponent(CodeUsage);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
