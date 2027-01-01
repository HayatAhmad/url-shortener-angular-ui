import { signal, computed, Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class UrlService {

    private readonly _totalLinks = signal(128);
    private readonly _activeLinks = signal(112);
    private readonly _totalClicks = signal(4820);

    readonly totalLinks = this._totalLinks.asReadonly();
    readonly activeLinks = this._activeLinks.asReadonly();
    readonly totalClicks = this._totalClicks.asReadonly();
    
    readonly inactiveLinks = computed(
        () => this._totalLinks() - this._activeLinks()
    );

    createLink():void {
        this._totalLinks.update(value => value + 1);
        this._activeLinks.update(value => value + 1);
    }

}
