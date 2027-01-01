export interface CreateShortUrlRequest {
    originalUrl: string;
    expiresAt: string | null;
    customCode: string | null;
}