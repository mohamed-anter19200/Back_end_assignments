
import { Note } from "./note.js";

export class NoteBook {
    private notes: Note[] = [];

    public addNote(note: Note): void {this.notes.push(note);}

    public removeNote(noteId: number): void {
        this.notes = this.notes.filter(
            note => note.id !== noteId
        );
    }

    public getAllNotes() {
        return this.notes.map(note => ({
            id: note.id,
            title: note.title,
            content: note.content,
            author: note.getAuthorInfo()
        }));
    }
}
