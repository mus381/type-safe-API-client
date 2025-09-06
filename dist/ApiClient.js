// src/ApiClient.ts
import axios from 'axios';
export class ApiClient {
    constructor(baseURL) {
        this.instance = axios.create({
            baseURL,
        });
    }
    async get(url) {
        const response = await this.instance.get(url);
        return response.data;
    }
    async post(url, data) {
        const response = await this.instance.post(url, data);
        return response.data;
    }
    async put(url, data) {
        const response = await this.instance.put(url, data);
        return response.data;
    }
    async delete(url) {
        const response = await this.instance.delete(url);
        return response.data;
    }
}
//# sourceMappingURL=ApiClient.js.map