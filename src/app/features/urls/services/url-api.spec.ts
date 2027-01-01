import { TestBed } from '@angular/core/testing';
import { UrlApiService } from './url-api';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { CreateShortUrlResponse } from '../models/create-short-url-response';
import { CreateShortUrlRequest } from '../models/create-short-url-request';

describe('UrlApiService', () => {
  let service: UrlApiService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(UrlApiService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  })

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a short URL', () => {

    const request: CreateShortUrlRequest = {
      originalUrl: 'https://angular.dev',
      customCode: null,
      expiresAt: null
    }

    const mockResponse: CreateShortUrlResponse = {
      id: 1,
      shortCode: '0000001',
      shortUrl: 'http://localhost:8081/0000001',
      originalUrl: 'https://angular.dev',
      updatedAt: '2027-01-01T10:00:00Z',
      createdAt: '2027-01-01T10:00:00Z',
      active: true
    };

    let result: CreateShortUrlResponse | undefined;

    service.createShortUrl(request).subscribe(response => {
      result = response;
    });

    const req = httpTesting.expectOne('/api/urls');
    
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(request);
    req.flush(mockResponse, {
      status: 201,
      statusText: 'Created'
    });

    expect(result).toEqual(mockResponse);

  });

  it('should return conflict when short code already exist', () => {
    const request: CreateShortUrlRequest = {
      originalUrl: 'https://angular.dev',
      customCode: null,
      expiresAt: null
    }

    let result: HttpErrorResponse | undefined;

    const mockError = {
      status: 409,
      title: 'Duplicate Short Code',
      detail: 'Short code already exists'
    }

    service.createShortUrl(request).subscribe({
      next: () => {
        throw new Error('Expected request to fail');
      },
      error: error => {
        result = error;
      }
    });

    const req  = httpTesting.expectOne('/api/urls');

    req.flush(mockError, {
      status: 409,
      statusText: 'Conflict'
    });

    expect(result?.status).toBe(409);
    expect(result?.error).toEqual(mockError);

  });

});
