import {User, Admin, Note , NoteBook, Storage} from "./classes/index.js"

const Mohamed = new User(1, "Mohamed", "mohamed@gmail.com", "123456", "01000000000", 22);
const Ali = new User(2, "Ahmed", "ahmed@gmail.com", "123456", "01100000000", 25);
const Anter = new Admin(3, "Anter", "anter@gmail.com", "anter123", "01200000000", 30);
Mohamed.displayInfo();

const TypeScript = new Note(1, "TypeScript", "Learning TypeScript", Mohamed);
const JavaScript = new Note(2, "JavaScript", "Learning JavaScript", Mohamed);
const NodeJS = new Note(3, "Node.js", "Learning backend development using Node.js and Express.", Ali);
console.log(NodeJS.preview());


const notebook1 = new NoteBook();
const notebook2 = new NoteBook();
notebook1.addNote(TypeScript);
notebook1.addNote(JavaScript);
notebook2.addNote(NodeJS);

Mohamed.addNotebook(notebook1);
Ali.addNotebook(notebook2);

// 8. Display All Notes
console.log(notebook1.getAllNotes());
console.log(notebook2.getAllNotes());

// 9. Remove Note
notebook1.removeNote(2);
console.log(notebook1.getAllNotes());



// 10. Admin Management
Anter.displayInfo();
Anter.manageNotes();



// 11. Generic Storage with Numbers
console.log("\n========== Number Storage ==========");
const numberStorage = new Storage<number>();
numberStorage.addItem(10);
numberStorage.addItem(20);
numberStorage.addItem(30);
console.log(numberStorage.getAllItems());
numberStorage.removeItem(20);
console.log(numberStorage.getAllItems());



// 12.Generic Storage with Notes
const noteStorage = new Storage<Note>();
noteStorage.addItem(TypeScript);
noteStorage.addItem(JavaScript);
noteStorage.addItem(NodeJS);
console.log(noteStorage.getAllItems());



const stringStorage = new Storage<string>();
stringStorage.addItem("Anter")
stringStorage.addItem("Mohamed")
stringStorage.addItem("Ali")
console.log(stringStorage.getAllItems());
