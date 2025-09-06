// src/services/PostService.ts
import { ApiClient } from '../ApiClient';
import { Post } from '../interfaces/Post';

// Convention: Class names should be in PascalCase (e.g., PostService)
export class PostService extends ApiClient {
  public constructor() {
    // Correction: The URL should be a simple string without Markdown formatting.
    super('https://jsonplaceholder.typicode.com');
  }

  public getPosts(): Promise<Post[]> {
    // Correction: The API endpoint is typically lowercase ('/posts').
    return this.get<Post[]>('/posts');
  }

  public getPost(id: number): Promise<Post> {
    // Correction: The API endpoint is '/posts/:id'.
    return this.get<Post>(`/posts/${id}`);
  }

  // Omit<Post, 'id'> is the correct type for creating a new post.
  public createPost(data: Omit<Post, 'id'>): Promise<Post> {
    // Correction 1: Use the `post` method for creating new resources.
    // Correction 2: The endpoint to create a post is '/posts'.
    return this.post<Post>('/posts', data);
  }
}
