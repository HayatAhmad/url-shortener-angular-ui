import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { CreateShortUrlRequest } from '../models/create-short-url-request';
import { CreateShortUrlResponse } from '../models/create-short-url-response';
import { Observable } from 'rxjs';

@Service()
export class UrlApiService {
    private readonly http = inject(HttpClient);

    private readonly baseUrl = '/api/urls';

    createShortUrl(
        request: CreateShortUrlRequest
    ): Observable<CreateShortUrlResponse> {

        return this.http.post<CreateShortUrlResponse>(
            this.baseUrl,
            request
        );
    }
}
