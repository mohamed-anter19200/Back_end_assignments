export class NoteBook {
    notes = [];
    addNote(note) { this.notes.push(note); }
    removeNote(noteId) {
        this.notes = this.notes.filter(note => note.id !== noteId);
    }
    getAllNotes() {
        return this.notes.map(note => ({
            id: note.id,
            title: note.title,
            content: note.content,
            author: note.getAuthorInfo()
        }));
    }
}
