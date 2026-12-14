import { createSlice } from "@reduxjs/toolkit"; 
let mycounter= createSlice({
    name:"counter",
    initialState:{
        count:1
    },
    reducers:{
        counterIncrement:( oldState,req )=>{
            oldState.count+=1
        },
        counterDecrement:(oldState,req)=>{
           oldState.count-=1
        }
    }
})

export const { counterIncrement, counterDecrement} = mycounter.actions
export default mycounter.reducer