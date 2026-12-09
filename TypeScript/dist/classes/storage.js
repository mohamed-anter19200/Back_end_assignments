export class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        this.items = this.items.filter(element => element !== item);
    }
    getAllItems() {
        return this.items.map((item) => {
            if (typeof item.getAuthorInfo === "function") {
                return {
                    id: item.id,
                    title: item.title,
                    content: item.content,
                    author: item.getAuthorInfo()
                };
            }
            return item;
        });
    }
}
