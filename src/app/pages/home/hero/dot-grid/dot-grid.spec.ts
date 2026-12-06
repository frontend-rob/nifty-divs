import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DotGrid } from './dot-grid';

describe('DotGrid', () => {
    let component: DotGrid;
    let fixture: ComponentFixture<DotGrid>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DotGrid],
        }).compileComponents();

        fixture = TestBed.createComponent(DotGrid);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
