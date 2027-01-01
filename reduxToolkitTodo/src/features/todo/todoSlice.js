import { nanoid,createSlice } from "@reduxjs/toolkit";

const initialState = {
    todos : [{id:1, text:"Hello!"}]
}

export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTodo: (state,action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        //filter() method creates a new array containing only those elements that satisfy the given condition
        removeTodo: (state,action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        }
    }
}) 

export const {addTodo,removeTodo} = todoSlice.actions

export default todoSlice.reducer