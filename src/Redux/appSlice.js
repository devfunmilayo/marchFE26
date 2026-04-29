import { createSlice } from "@reduxjs/toolkit";

export const appSlice = createSlice({
        name: "appSlice",
        initialState:{
            firstName:"Pampam",
            lastName:"",
            students:[],
            count:0
        },

        reducers:{
            increaseNum:(state)=>{
                state.count ++
            },
            increaseByNum:(state,action)=>{
                state.count= state.count + action.payload
            },
            decreaseNum:(state,actions)=>{
                state.count--
            },
            addToStudents:(state, actions)=>{
                state.students.push(actions.payload)
            },
            deleteStudent:(state,actions)=>{
                state.students.splice(actions.payload,1)
            },
            editStudents: (state, actions) => {
                state.students.splice(actions.payload.currentIndex, 1, actions.payload.name)
}
        }
})

export default appSlice.reducer

export const {increaseNum, increaseByNum, decreaseNum, addToStudents, deleteStudent, editStudents}= appSlice.actions
// export const {decreaseNum}= appSlice.actions