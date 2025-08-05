// Slice is used in name to show our intention that we are using RTK in the project
// in RTK reducer is called Slice 
// nanoid is used to create unique ids

import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{ id: 1, text: "HELLO WORLD !!!!!!" },
    ]
}

export const todoSlice = createSlice({
    name: 'todo',          // name is a fixed key its values can be anything as a string
    initialState: initialState,
    reducers: {            // we will always have access of state and action variables inside any function in reducers
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)  //here state.todos is used as the dict in line 8 is named todos
            console.log(state.todos)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
            console.log(state.todos)
        },
        updateTodo: (state, action) => {
            const { id, text } = action.payload;
            const todo = state.todos.find((todo) => todo.id === id);
            if (todo) {
                todo.text = text;
            }
        },


    }
})



export const { addTodo, removeTodo } = todoSlice.actions        //for different components to use
export default todoSlice.reducer                                // for store 




