import { type APIResponse } from '@playwright/test';
export interface ApiClientOptions {
    baseURL?: string;
    extraHTTPHeaders?: Record<string, string>;
    timeout?: number;
}
export interface RequestOptions {
    params?: Record<string, string | number>;
    headers?: Record<string, string>;
    timeout?: number;
}
export declare class ApiClient {
    private context;
    private baseURL;
    defaultHeaders: Record<string, string>;
    constructor(options?: ApiClientOptions);
    /**
     * Initialize the API request context
     */
    init(): Promise<void>;
    initForum(fType: string): Promise<void>;
    /**
     * Dispose the API request context
     */
    dispose(): Promise<void>;
    /**
     * GET request
     */
    get(endpoint: string, options?: RequestOptions): Promise<APIResponse>;
    /**
     * POST request
     */
    post(endpoint: string, data?: any, options?: RequestOptions): Promise<APIResponse>;
    postMultipart(endpoint: string, multipartData: any): Promise<APIResponse>;
    /**
     * PUT request
     */
    put(endpoint: string, data?: any, options?: RequestOptions): Promise<APIResponse>;
    /**
     * PATCH request
     */
    patch(endpoint: string, data?: any, options?: RequestOptions): Promise<APIResponse>;
    /**
     * DELETE request
     */
    delete(endpoint: string, options?: RequestOptions): Promise<APIResponse>;
    /**
     * Set authentication token
     */
    setAuthToken(token: string): void;
    /**
     * Remove authentication token
     */
    removeAuthToken(): void;
    /**
     * Set custom header
     */
    setHeader(key: string, value: string): void;
    /**
     * Get response body as JSON
     */
    getJsonBody<T = any>(response: APIResponse): Promise<T>;
    /**
     * Get response body as text
     */
    getTextBody(response: APIResponse): Promise<string>;
    /**
     * Assert response status
     */
    assertStatus(response: APIResponse, expectedStatus: number): Promise<void>;
    /**
     * Assert response is OK (200-299)
     */
    assertOk(response: APIResponse): Promise<void>;
    /**
     * Log response details
     */
    private logResponse;
}
//# sourceMappingURL=api-client.d.ts.map