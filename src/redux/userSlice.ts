// import { Iuser } from "@/models/user.model";
import { createSlice } from "@reduxjs/toolkit";
import mongoose from "mongoose";



interface Iuserr{
    user: mongoose.Types.ObjectId;
    name: string;
    email: string;
    password: string;
    image?: string;
    role?: "user" | "admin" | "delivery_boy";
    mobile?: string;
    createdAt: Date;
    updatedAt: Date;
}


interface IinitialState{
    userData:Iuserr | null
}

const  initialState  :IinitialState={
    userData:null
}


const userSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        setuserData:(state , action)=>{
            state.userData = action.payload;
        }
    }

})


export const {setuserData} = userSlice.actions;

export default userSlice.reducer;
