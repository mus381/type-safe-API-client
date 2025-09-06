import { ApiClient } from '../ApiClient';
import { Post } from '../interfaces/Post';
export declare class PostService extends ApiClient {
    constructor();
    getPosts(): Promise<Post[]>;
    getPost(id: number): Promise<Post>;
    createPost(data: Omit<Post, 'id'>): Promise<Post>;
}
//# sourceMappingURL=PostService.d.ts.map