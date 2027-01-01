import { Component, DestroyRef, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UrlApiService } from '../services/url-api';
import { urlValidator } from '../validators/url.validator';
import { futureDateValidator } from '../validators/future-date.validator';
import { CreateShortUrlRequest } from '../models/create-short-url-request';
import { catchError, EMPTY, finalize, map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProblemDetail } from '../../../core/models/problem-detail.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-url-create',
  styleUrl: './url-create.scss',
  templateUrl: './url-create.html',
})
export class UrlCreate {

  private readonly urlApiService = inject(UrlApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly shortUrl = signal<string | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly fieldErrors = signal<Record<string, string>>({});
  readonly copied = signal(false);

  urlForm = new FormGroup({
    originalUrl: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(4096),
        urlValidator()
      ]
    }),
    customCode: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.minLength(3),
        Validators.maxLength(32),
        Validators.pattern(/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)+$/)
      ]
    }),
    expireAt: new FormControl('', {
      nonNullable: true,
      validators: [
        futureDateValidator()
      ]
    })
  });

  onSubmit(): void {

    this.urlForm.controls.expireAt.updateValueAndValidity();

    if(this.urlForm.invalid){
      this.urlForm.markAllAsTouched();
      return;
    }

    const formValue = this.urlForm.getRawValue();
    
    const request: CreateShortUrlRequest = {
      originalUrl: formValue.originalUrl,
      customCode: formValue.customCode || null,
      expiresAt: formValue.expireAt ? new Date(formValue.expireAt).toISOString() : null
    };

    if(this.loading()){
      return;
    }

    this.loading.set(true);
    this.shortUrl.set(null);
    this.errorMessage.set(null);
    this.fieldErrors.set({});

    this.urlApiService.createShortUrl(request)
    .pipe(
      map(response => response.shortUrl),
      catchError((error:HttpErrorResponse) => {
        this.handleError(error);

        return EMPTY;
      }),
      takeUntilDestroyed(this.destroyRef),
      finalize(() => {
        this.loading.set(false);
      })
    )
    .subscribe({
      next: shortUrl => {
        this.shortUrl.set(shortUrl);
      }
    });
  }

  private handleError(error: HttpErrorResponse): void {

    const problem: ProblemDetail |  null =
      error.error && typeof error.error === 'object' ?
      error.error : null;

    if(error.status === 0){
      this.errorMessage.set('Unable to connect to the server');
      return;
    }

    if(error.status === 409){
      this.errorMessage.set(problem?.detail ?? 'This short code already exists.');
      return;
    }

    if(error.status === 400){
      this.errorMessage.set(problem?.detail ?? 'Invalid request.');
      return;
    }

    this.errorMessage.set('Something went wrong. Please try again.');
  }

  async copyShortUrl(): Promise<void> {
    const url = this.shortUrl();

    if(!url){
      return;
    }

    try{
      await navigator.clipboard.writeText(url);
      this.copied.set(true);
    } catch{
      this.errorMessage.set('Unable to copy the URL');
    }
  }
}
