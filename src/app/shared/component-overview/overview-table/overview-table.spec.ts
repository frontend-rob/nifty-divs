import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverviewTable } from './overview-table';

describe('OverviewTable', () => {
    let component: OverviewTable;
    let fixture: ComponentFixture<OverviewTable>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [OverviewTable],
        }).compileComponents();

        fixture = TestBed.createComponent(OverviewTable);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
