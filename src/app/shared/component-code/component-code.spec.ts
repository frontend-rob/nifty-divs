import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentCode } from './component-code';

describe('ComponentCode', () => {
    let component: ComponentCode;
    let fixture: ComponentFixture<ComponentCode>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ComponentCode],
        }).compileComponents();

        fixture = TestBed.createComponent(ComponentCode);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
