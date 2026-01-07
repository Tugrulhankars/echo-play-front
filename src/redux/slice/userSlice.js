import {
    createAsyncThunk,
    createSlice,
    createEntityAdapter
} from '@reduxjs/toolkit';
import { requests } from "../../api/apiClient";

export const getCurrentUser = createAsyncThunk(
    "user/getCurrentUser",
    async (_, thunkAPI) => {
        try {
            console.log('getCurrentUser called - trying /getUserProfile endpoint');
            const response = await requests.user.getCurrentUser();
            console.log('getCurrentUser API Response:', response);
            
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
                    console.log('Parsed getCurrentUser response:', parsedResponse);
                } catch (error) {
                    console.error('JSON parse error:', error);
                    return thunkAPI.rejectWithValue("Invalid response format");
                }
            }
            
            return parsedResponse;
        } 
        catch (error) {
            console.error('GetCurrentUser error:', error);
            return thunkAPI.rejectWithValue("Kullanıcı bilgileri alınamadı");
        }
    }
);

const userAdapter = createEntityAdapter();

const initialState = userAdapter.getInitialState({
    status: "idle",
    error: null,
    isLoaded: false
});

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        clearUser: (state) => {
            userAdapter.removeAll(state);
            state.status = "idle";
            state.error = null;
            state.isLoaded = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCurrentUser.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getCurrentUser.fulfilled, (state, action) => {
                // Eğer response bir array ise, ilk elemanı al
                const userData = Array.isArray(action.payload) ? action.payload[0] : action.payload;
                userAdapter.setAll(state, [userData]);
                state.status = "succeeded";
                state.isLoaded = true;
                state.error = null;
            })
            .addCase(getCurrentUser.rejected, (state, action) => {
                state.status = "failed";
                state.isLoaded = false;
                state.error = action.payload || "Kullanıcı bilgileri alınamadı";
            });
    }
});

// Selectors
export const {
    selectAll: selectAllUsers,
    selectById: selectUserById,
    selectIds: selectUserIds,
} = userAdapter.getSelectors(state => state.user);

export const selectUserStatus = (state) => state.user.status;
export const selectUserError = (state) => state.user.error;
export const selectUserIsLoaded = (state) => state.user.isLoaded;
export const selectCurrentUser = (state) => {
    const users = selectAllUsers(state);
    return users.length > 0 ? users[0] : null;
};

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;    