import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type counterstate={
    value:number;
}

const initialState:counterstate={
    value:0
}

const conuterslice=createSlice({
    name:"counter",
    initialState,
    reducers:{
        
        increment:(state)=>{state.value+=1},
        decrement:(state)=>{state.value-=1},
        incrementbyvalue:(state,action:PayloadAction<number>)=>{state.value+=action.payload},
        decrementbyvalue:(state,action:PayloadAction<number>)=>{state.value-=action.payload},
    }
})

export const {increment,decrement,incrementbyvalue,decrementbyvalue} =conuterslice.actions
export default conuterslice.reducer;