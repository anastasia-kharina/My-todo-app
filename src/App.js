import { useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
    const [count, setCount] = useState(0);
    // Задача 2. Список заметок
    // const [notes, setNotes] = useState([]);
    // const [noteText, setNoteText] = useState('');
    // const addNote = () => {
    //     if (noteText.trim() !== '') {
    //         setNotes([...notes, noteText]); // Создаём новый массив с новой заметкой
    //         setNoteText(''); // Очищаем поле ввода
    //     }
    // };

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);


    const [todos, setTodos] = useState([]);

    const [inputValue, setInputValue] = useState('');
    const handleAddTodo = (e) => {
        e.preventDefault();
        if (inputValue.trim() !== '') {
            setTodos([
                ...todos,
                { id: Date.now(), text: inputValue, isCompleted: false }
            ]);
            setInputValue('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div className="App">
            <h1>Счётчик: {count}</h1>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            {/*<h2>Список заметок</h2>*/}
            {/*<form onSubmit={(e) => { e.preventDefault(); addNote(); }}>*/}
            {/*    <input*/}
            {/*        type="text"*/}
            {/*        value={noteText}*/}
            {/*        onChange={(e) => setNoteText(e.target.value)}*/}
            {/*        placeholder="Введите заметку"*/}
            {/*    />*/}
            {/*    <button type="submit">Добавить</button>*/}
            {/*</form>*/}

            {/*<ul>*/}
            {/*    {notes.map((note, index) => (*/}
            {/*        <li key={index}>{note}</li>*/}
            {/*    ))}*/}
            {/*</ul>*/}
            <h1>Мой To-Do List</h1>
            <form onSubmit={handleAddTodo}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Введите задачу"
                />
                <button type="submit">Добавить</button>
            </form>

            <ul>
                {todos.map(todo => (
                    <li key={todo.id} style={{ textDecoration: todo.isCompleted ? 'line-through' : 'none' }}>
                        <input
                            type="checkbox"
                            checked={todo.isCompleted}
                            onChange={() => toggleTodo(todo.id)}
                        />
                        {todo.text}
                        <button onClick={() => deleteTodo(todo.id)}>Удалить</button>
                    </li>
                ))}
            </ul>
        </div>

    );
}

export default App;

