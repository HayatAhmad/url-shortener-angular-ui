export interface CreateShortUrlResponse {
    id: number;
    shortCode: string;
    shortUrl: string;
    originalUrl: string;
    createdAt: string;
    updatedAt: string;
    active: boolean;
}