import {
    createAsyncThunk,
    createSlice,
    createEntityAdapter
} from "@reduxjs/toolkit";
import {requests} from "../../api/apiClient";

export const login=createAsyncThunk(
    "auth/login",
    async(credentials,thunkAPI)=>{
        try{
           const response=await requests.auth.login(credentials);
           console.log('Login response:', response);
           
           // Eğer response string ise JSON parse et
           let parsedResponse = response;
           if (typeof response === 'string') {
               try {
                   // Duplicate data sorunu için string'i temizle
                   let cleanResponse = response;
                   
                   // Eğer aynı JSON objesi iki kez varsa, sadece ilkini al
                   if (response.includes('}{')) {
                       const firstObjectEnd = response.indexOf('}') + 1;
                       cleanResponse = response.substring(0, firstObjectEnd);
                   }
                   
                   parsedResponse = JSON.parse(cleanResponse);
                   console.log('Parsed response:', parsedResponse);
               } catch (error) {
                   console.error('JSON parse error:', error);
                   return thunkAPI.rejectWithValue("Invalid response format");
               }
           }
           
           // Farklı token field'larını dene
           const token = parsedResponse.jwtToken || parsedResponse.token || parsedResponse.accessToken || parsedResponse.data?.token || parsedResponse.data?.accessToken;
           console.log('Extracted token:', token);
           
           if (!token) {
               console.error('No token found in response');
               return thunkAPI.rejectWithValue("Token not found in response");
           }
           
           localStorage.setItem("token",token);
           return token
        }catch(err){
            console.error('Login error:', err);
            return thunkAPI.rejectWithValue("Login failed",err)

        }
    }
);


export const register=createAsyncThunk(
    "auth/register",
    async(userData,thunkAPI)=>{
        try{
           const response=await requests.auth.register(userData);
           return response
        }catch(err){
            return thunkAPI.rejectWithValue("Register failed",err)

        }
    }
)


export const getCurrentUser=createAsyncThunk(
    "auth/getCurrentUser",
    async(_,thunkAPI)=>{
        try{
            const response=await requests.auth.getCurrentUser();
            return response
         }catch(err){
             return thunkAPI.rejectWithValue("Register failed",err)
 
         }
    }
)

const authAdapter=createEntityAdapter();
const initialState=authAdapter.getInitialState({
    token: localStorage.getItem("token") || null,
    isAuthenticated: !!localStorage.getItem("token"),
    status:"idle",
    error:null,
    user:null,
    registerStatus:"idle",
    registerError:null,
})
   


const authSlice=createSlice({
    name:"auth",
    initialState,
    reducers: {
        logout:(state)=>{
            localStorage.removeItem("token");
            state.token=null;
            state.user=null;
            state.isAuthenticated=false;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(login.pending,(state)=>{
            state.status="loading"
        })
        .addCase(login.fulfilled,(state,action)=>{
            state.status="succeeded";
            state.token=action.payload;
            state.isAuthenticated=true;
        })
        .addCase(login.rejected,(state,action)=>{
            state.status="failed";
            state.error=action.payload;
        })
        .addCase(register.pending,(state)=>{
            state.registerStatus="loading"
        })
        .addCase(register.fulfilled,(state)=>{
            state.registerStatus="succeeded";
        })
        .addCase(register.rejected,(state,action)=>{
            state.registerStatus="failed";
            state.registerError=action.payload;
        })
        .addCase(getCurrentUser.fulfilled,(state,action)=>{
            state.user=action.payload;
        })
        .addCase(getCurrentUser.rejected,(state)=>{
            state.user=null;
            state.token=null;
            state.isAuthenticated=false
            localStorage.removeItem("token");
        })
    }
})

export const {logout}=authSlice.actions;

// Selectors
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUser = (state) => state.auth.user;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
export const selectRegisterStatus = (state) => state.auth.registerStatus;
export const selectRegisterError = (state) => state.auth.registerError;

export { authSlice };
export default authSlice.reducer