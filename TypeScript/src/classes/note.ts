
import { User } from "./user.js";

export class Note {
    public id: number;
    public title: string;
    public content: string;
    public userId: User;

    constructor(id: number, title: string, content: string, userId: User) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }

    public preview(): string {
        return `Note Title: ${this.title}
Content: ${this.content}`;
    }

    public getAuthorInfo() {
        return {
            id: this.userId.id,
            name: this.userId.name,
            email: this.userId.email
        };
    }
}
