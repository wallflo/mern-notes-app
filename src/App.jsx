import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    // Fetch notes on load
    useEffect(() => {
        axios.get('http://localhost:5000/get')
            .then(res => setNotes(res.data))
            .catch(err => console.log(err));
    }, []);

    // Add Note
    const handleAdd = () => {
        axios.post('http://localhost:5000/add', { title, content })
            .then(res => {
                setNotes([...notes, res.data]); // Update state instantly without reload
                setTitle('');   // Clear input
                setContent(''); // Clear input
            })
            .catch(err => console.log(err));
    };

    // Delete Note
    const handleDelete = (id) => {
        axios.delete('http://localhost:5000/delete/' + id)
            .then(res => {
                setNotes(notes.filter(note => note._id !== id)); // Remove from UI instantly
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="container">
            <h1>My Notes</h1>

            {/* Input Form */}
            <div className="input-group">
                <input 
                    type="text" 
                    placeholder="Title" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} 
                />
                <textarea 
                    placeholder="Take a note..." 
                    rows="3"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                ></textarea>
                <button onClick={handleAdd}>Add Note</button>
            </div>

            {/* Notes Grid */}
            <div className="grid">
                {notes.map(note => (
                    <div className="card" key={note._id}>
                        <h3>{note.title}</h3>
                        <p>{note.content}</p>
                        <button 
                            className="delete-btn" 
                            onClick={() => handleDelete(note._id)}
                        >X</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;