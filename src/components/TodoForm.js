//форма добавления задачи
function TodoForm({ inputValue, setInputValue, handleAddTodo }) {
  return (
    <form onSubmit={handleAddTodo}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите задачу"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}

export default TodoForm;

export default TodoForm;