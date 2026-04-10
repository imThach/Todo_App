import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
    const inputId = `todo-${todo.id}`;

    return (
        <label
            htmlFor={inputId}
            className="flex items-center justify-between py-1 px-3 md:p-3 mb-3 rounded-xl bg-primary border border-transparent 
            hover:border-secondary/30 transition-all group">
            <div className="flex items-center gap-4 flex-1">
                <input
                    id={inputId}
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                    className="hidden"
                />
                {/* 2. Custom Checkbox bằng SVG */}
                <div className={`w-6 h-6 rounded-full border-2 flex cursor-pointer items-center justify-center transition-all duration-300
                    ${todo.completed ? 'bg-accent border-accent':'bg-transparent border-accent shadow-[0_0_10px_rgba(0,255,196,0.2)]'}`}>
                    {todo.completed && (
                        <svg
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                            height="20"
                            viewBox="0 -960 960 960"
                            width="20"
                            className="text-background"
                        >
                            <path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"></path>
                        </svg>
                    )}
                </div>
                <span className={`text-md md:text-2xl transition-all ${todo.completed
                        ? 'line-through text-secondary'
                        : 'text-customText'
                    }`}>
                    {todo.text}
                </span>
            </div>
            <button
                onClick={(e) => {
                    e.preventDefault();
                    onDelete(todo.id);
                }}
                className="p-2 text-secondary hover:text-red-400 transition-all cursor-pointer"
                title="Delete task"
            >
                <svg fill="currentColor" xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"></path></svg>
            </button>
        </label>
    );
};

export default TodoItem;