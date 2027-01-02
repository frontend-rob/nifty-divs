import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CodeTs } from './code-ts';

describe('CodeTs', () => {
    let component: CodeTs;
    let fixture: ComponentFixture<CodeTs>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CodeTs],
        }).compileComponents();

        fixture = TestBed.createComponent(CodeTs);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
