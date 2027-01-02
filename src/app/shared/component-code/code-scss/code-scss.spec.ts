import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CodeScss } from './code-scss';

describe('CodeScss', () => {
    let component: CodeScss;
    let fixture: ComponentFixture<CodeScss>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CodeScss],
        }).compileComponents();

        fixture = TestBed.createComponent(CodeScss);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
