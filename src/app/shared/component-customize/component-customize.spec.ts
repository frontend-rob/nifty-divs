import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentCustomize } from './component-customize';

describe('ComponentCustomize', () => {
    let component: ComponentCustomize;
    let fixture: ComponentFixture<ComponentCustomize>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ComponentCustomize],
        }).compileComponents();

        fixture = TestBed.createComponent(ComponentCustomize);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
