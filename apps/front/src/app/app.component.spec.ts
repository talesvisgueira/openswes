import {TestBed} from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponente', () => {
    beforeEach(()=>{
        TestBed.configureTestingModule({
            declarations: [  AppComponent  ],
        }).compileComponents();
    });

    it(''), () => {
        const fixture = TestBed.createComponent(AppComponent);
        const app = fixture.debugElement.componentInstance;
        expect(app).toBeTruthy;
    };
});