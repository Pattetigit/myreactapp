import { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await fetch('/api/messages');
            if (response.ok) {
                const data = await response.json();
                setMessages(data);
            } else {
                console.error('Failed to fetch messages');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        try {
            const response = await fetch('/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: inputText }),
            });

            if (response.ok) {
                const newMessage = await response.json();
                setMessages([...messages, newMessage]);
                setInputText('');
            } else {
                console.error('Failed to save message');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div className="container">
            <header className="header">
                <h1>Spring Boot + React Demo</h1>
            </header>

            <main className="main-content">
                <div className="card form-card">
                    <h2>Send a Message</h2>
                    <form onSubmit={handleSubmit} className="message-form">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="e.g. hello world"
                            className="text-input"
                        />
                        <button type="submit" className="submit-btn">Submit</button>
                    </form>
                </div>

                <div className="card messages-card">
                    <h2>Message History</h2>
                    {messages.length === 0 ? (
                        <p className="empty-state">No messages yet. Send one above!</p>
                    ) : (
                        <ul className="message-list">
                            {messages.map((msg) => (
                                <li key={msg.id} className="message-item">
                                    <span className="msg-id">#{msg.id}</span>
                                    <span className="msg-text">{msg.text}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;
