import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentToolbar } from './component-toolbar';

describe('ComponentToolbar', () => {
    let component: ComponentToolbar;
    let fixture: ComponentFixture<ComponentToolbar>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ComponentToolbar],
        }).compileComponents();

        fixture = TestBed.createComponent(ComponentToolbar);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
