import { useState } from 'react';

const TodoInput = ({ onAdd }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="relative flex flex-col sm:block mb-3 group"
        >
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="write anything and hit enter to add"
                className="w-full h-[56px] pl-6 pr-[110px] rounded-full border border-secondary bg-transparent text-customText 
                text-md md:text-xl outline-none transition-all "
            />

            <button
                type="submit"
                className="
                mt-3 sm:mt-0 w-full sm:w-auto sm:absolute sm:right-0 sm:top-0 sm:h-full md:py-0 py-[15px] px-[30px] bg-accent text-background 
                font-medium text-md md:text-xl rounded-full hover:brightness-110 active:scale-95 transition-all"
            >
                ADD
            </button>
        </form>
    );
};

export default TodoInput;