import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentOverview } from './component-overview';

describe('ComponentOverview', () => {
    let component: ComponentOverview;
    let fixture: ComponentFixture<ComponentOverview>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ComponentOverview],
        }).compileComponents();

        fixture = TestBed.createComponent(ComponentOverview);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
