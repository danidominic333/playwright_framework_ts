"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiClient = void 0;
const test_1 = require("@playwright/test");
// import { logger } from '../utilities/logger';
const test_config_1 = require("../config/test-config");
class ApiClient {
    context;
    baseURL;
    defaultHeaders;
    constructor(options) {
        this.baseURL = options?.baseURL || test_config_1.config.baseURL;
        this.defaultHeaders = {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            ...options?.extraHTTPHeaders,
        };
    }
    /**
     * Initialize the API request context
     */
    async init() {
        this.context = await test_1.request.newContext({
            baseURL: this.baseURL,
            extraHTTPHeaders: this.defaultHeaders,
            ignoreHTTPSErrors: true,
        });
        // logger.info('API Client initialized', { baseURL: this.baseURL });
    }
    async initForum(fType) {
        // TODO: body of initForum() was not captured in any screenshot (it sits between init() and dispose()).
        // Copy it from the original file. It likely uses getApiTokenFromStorage(fType) from './api-setupUrl'.
    }
    /**
     * Dispose the API request context
     */
    async dispose() {
        if (this.context) {
            await this.context.dispose();
            // logger.info('API Client disposed');
        }
    }
    /**
     * GET request
     */
    async get(endpoint, options) {
        // logger.info(`Making GET request to ${this.baseURL}${endpoint} with params: ${JSON.stringify(options?.params)}`);
        // logger.info(`API GET Request`, { endpoint, params: options?.params });
        const startTime = Date.now();
        try {
            const response = await this.context.get(endpoint, {
                params: options?.params,
                headers: { ...this.defaultHeaders, ...options?.headers },
                timeout: options?.timeout,
            });
            const duration = Date.now() - startTime;
            this.logResponse(response, 'GET', endpoint, duration);
            return response;
        }
        catch (error) {
            // logger.error('API GET Request failed', { endpoint, error });
            throw error;
        }
    }
    /**
     * POST request
     */
    async post(endpoint, data, options) {
        // logger.info(`API POST Request`, { endpoint, hasData: !!data });
        const startTime = Date.now();
        // logger.info(`Making POST request to ${this.baseURL}${endpoint} with data: ${JSON.stringify(data)}`);
        try {
            const response = await this.context.post(endpoint, {
                data,
                params: options?.params,
                headers: { ...this.defaultHeaders, ...options?.headers },
                timeout: options?.timeout,
            });
            const duration = Date.now() - startTime;
            this.logResponse(response, 'POST', endpoint, duration);
            return response;
        }
        catch (error) {
            // logger.error('API POST Request failed', { endpoint, error });
            throw error;
        }
    }
    async postMultipart(endpoint, multipartData) {
        // logger.info(`API POST Multipart Request`, { endpoint, hasData: !!multipartData });
        const startTime = Date.now();
        // logger.info(`Making POST request to ${this.baseURL}${endpoint} with data: ${JSON.stringify(multipartData)}`);
        const newContextMultipart = await test_1.request.newContext({
            baseURL: this.baseURL,
            ignoreHTTPSErrors: true,
        });
        try {
            const response = await newContextMultipart.post(endpoint, {
                headers: { Authorization: this.defaultHeaders['Authorization'] },
                multipart: multipartData,
            });
            const duration = Date.now() - startTime;
            this.logResponse(response, 'POST_MULTIPART', endpoint, duration);
            return response;
        }
        catch (error) {
            // logger.error('API POST Multipart Request failed', { endpoint, error });
            throw error;
        }
        finally {
            await newContextMultipart.dispose();
        }
    }
    /**
     * PUT request
     */
    async put(endpoint, data, options) {
        // logger.info(`API PUT Request`, { endpoint, hasData: !!data });
        const startTime = Date.now();
        try {
            const response = await this.context.put(endpoint, {
                data,
                params: options?.params,
                headers: { ...this.defaultHeaders, ...options?.headers },
                timeout: options?.timeout,
            });
            const duration = Date.now() - startTime;
            this.logResponse(response, 'PUT', endpoint, duration);
            return response;
        }
        catch (error) {
            // logger.error('API PUT Request failed', { endpoint, error });
            throw error;
        }
    }
    /**
     * PATCH request
     */
    async patch(endpoint, data, options) {
        // logger.info(`API PATCH Request`, { endpoint, hasData: !!data });
        const startTime = Date.now();
        try {
            const response = await this.context.patch(endpoint, {
                data,
                params: options?.params,
                headers: { ...this.defaultHeaders, ...options?.headers },
                timeout: options?.timeout,
            });
            const duration = Date.now() - startTime;
            this.logResponse(response, 'PATCH', endpoint, duration);
            return response;
        }
        catch (error) {
            // logger.error('API PATCH Request failed', { endpoint, error });
            throw error;
        }
    }
    /**
     * DELETE request
     */
    async delete(endpoint, options) {
        // logger.info(`API DELETE Request`, { endpoint });
        const startTime = Date.now();
        try {
            const response = await this.context.delete(endpoint, {
                params: options?.params,
                headers: { ...this.defaultHeaders, ...options?.headers },
                timeout: options?.timeout,
            });
            const duration = Date.now() - startTime;
            this.logResponse(response, 'DELETE', endpoint, duration);
            return response;
        }
        catch (error) {
            // logger.error('API DELETE Request failed', { endpoint, error });
            throw error;
        }
    }
    /**
     * Set authentication token
     */
    setAuthToken(token) {
        this.defaultHeaders['Authorization'] = `Bearer ${token}`;
        // logger.info('Auth token set');
    }
    /**
     * Remove authentication token
     */
    removeAuthToken() {
        delete this.defaultHeaders['Authorization'];
        // logger.info('Auth token removed');
    }
    /**
     * Set custom header
     */
    setHeader(key, value) {
        this.defaultHeaders[key] = value;
        // logger.debug('Custom header set', { key });
    }
    /**
     * Get response body as JSON
     */
    async getJsonBody(response) {
        try {
            return await response.json();
        }
        catch (error) {
            // logger.error('Failed to parse JSON response', { error });
            throw error;
        }
    }
    /**
     * Get response body as text
     */
    async getTextBody(response) {
        try {
            return await response.text();
        }
        catch (error) {
            // logger.error('Failed to get text response', { error });
            throw error;
        }
    }
    /**
     * Assert response status
     */
    async assertStatus(response, expectedStatus) {
        const actualStatus = response.status();
        if (actualStatus !== expectedStatus) {
            const body = await this.getTextBody(response);
            // logger.error('Status assertion failed', {
            //     expected: expectedStatus,
            //     actual: actualStatus,
            //     body,
            // });
            throw new Error(`Expected status ${expectedStatus}, got ${actualStatus}`);
        }
        // logger.info('Status assertion passed', { status: expectedStatus });
    }
    /**
     * Assert response is OK (200-299)
     */
    async assertOk(response) {
        if (!response.ok()) {
            const body = await this.getTextBody(response);
            // logger.error('OK assertion failed', {
            //     status: response.status(),
            //     body,
            // });
            throw new Error(`Response not OK: ${response.status()}`);
        }
        // logger.info('OK assertion passed', { status: response.status() });
    }
    /**
     * Log response details
     */
    logResponse(response, method, endpoint, duration) {
        const status = response.status();
        const statusText = response.statusText();
        const level = status >= 400 ? 'error' : status >= 300 ? 'warn' : 'info';
        // logger[level](`API ${method} Response`, {
        //     endpoint,
        //     status,
        //     statusText,
        //     duration: `${duration}ms`,
        //     ok: response.ok(),
        // });
    }
}
exports.ApiClient = ApiClient;
//# sourceMappingURL=api-client.js.map