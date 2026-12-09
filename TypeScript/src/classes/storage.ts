
export class Storage<T> {
    private items: T[] = [];
    public addItem(item: T): void {
        this.items.push(item);
    }
    public removeItem(item: T): void {
        this.items = this.items.filter(
            element => element !== item
        );
    }

    public getAllItems(): object[] {
        return this.items.map((item: any) => {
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