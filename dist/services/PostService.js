// src/services/PostService.ts
import { ApiClient } from '../ApiClient';
// Convention: Class names should be in PascalCase (e.g., PostService)
export class PostService extends ApiClient {
    constructor() {
        // Correction: The URL should be a simple string without Markdown formatting.
        super('https://jsonplaceholder.typicode.com');
    }
    getPosts() {
        // Correction: The API endpoint is typically lowercase ('/posts').
        return this.get('/posts');
    }
    getPost(id) {
        // Correction: The API endpoint is '/posts/:id'.
        return this.get(`/posts/${id}`);
    }
    // Omit<Post, 'id'> is the correct type for creating a new post.
    createPost(data) {
        // Correction 1: Use the `post` method for creating new resources.
        // Correction 2: The endpoint to create a post is '/posts'.
        return this.post('/posts', data);
    }
}
//# sourceMappingURL=PostService.js.map