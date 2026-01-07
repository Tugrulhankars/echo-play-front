import {
    createSlice,
    createAsyncThunk,
    createEntityAdapter
} from '@reduxjs/toolkit';
import {requests} from '../../api/apiClient';


export const createPerformer=createAsyncThunk(
    "performer/createPerformer",
    async()=>{
       
    }
)