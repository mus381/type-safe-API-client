import type { AxiosInstance } from 'axios';
export declare class ApiClient {
    protected readonly instance: AxiosInstance;
    constructor(baseURL: string);
    get<T>(url: string): Promise<T>;
    post<T>(url: string, data: unknown): Promise<T>;
    put<T>(url: string, data: unknown): Promise<T>;
    delete<T>(url: string): Promise<T>;
}
//# sourceMappingURL=ApiClient.d.ts.map