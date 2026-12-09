export class Note {
    id;
    title;
    content;
    userId;
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        return `Note Title: ${this.title}
Content: ${this.content}`;
    }
    getAuthorInfo() {
        return {
            id: this.userId.id,
            name: this.userId.name,
            email: this.userId.email
        };
    }
}
