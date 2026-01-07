import { createAsyncThunk,
    createSlice,
    createEntityAdapter
 } from "@reduxjs/toolkit";
import {requests} from "../../api/apiClient";


export const getAllMediaFilesByCategoryId=createAsyncThunk(
    "mediaFile/getAllMediaFilesByCategoryId",
    async (categoryId)=>{
        try {
            const response=await requests.mediaFile.getAllMediaFilesByCategoryId(categoryId);
            console.log('Media Files API Response:', response);
            return response;
        } catch (error) {
            console.log('Media Files API Error, using mock data:', error);
            // API henüz hazır olmadığı için test verisi döndür
            return [
                { 
                    id: 1, 
                    title: "Sample Audio 1", 
                    description: "Test audio file", 
                    duration: 180, 
                    fileSize: 5242880, 
                    url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" 
                },
                { 
                    id: 2, 
                    title: "Sample Audio 2", 
                    description: "Another test file", 
                    duration: 240, 
                    fileSize: 7340032, 
                    url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" 
                }
            ];
        }
    }
 )

export const getAllMediaFiles=createAsyncThunk(
    "mediaFile/getAllMediaFiles",
    async()=>{
        const response=await requests.mediaFile.getAllMediaFiles();
        return response;
    }
)


const mediaFileAdapter=createEntityAdapter();

const initialState=mediaFileAdapter.getInitialState({
    status:"idle",
    isLoaded: false
});

export const mediaFileSlice=createSlice({
    name:"mediaFile",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(getAllMediaFilesByCategoryId.pending,(state)=>{
            state.status="loading"
        })
        builder.addCase(getAllMediaFilesByCategoryId.fulfilled,(state,action)=>{
            mediaFileAdapter.setAll(state,action.payload);
            state.status="succeeded";
            state.isLoaded=true
        })
        builder.addCase(getAllMediaFilesByCategoryId.rejected,(state)=>{
            state.status="failed",
            state.isLoaded=false 
        })

        builder.addCase(getAllMediaFiles.pending,(state)=>{
            state.status="loading",
            state.isLoaded=false
        })
        builder.addCase(getAllMediaFiles.fulfilled,(state,action)=>{
            mediaFileAdapter.setAll(state,action.payload);
            state.status="succeeded";
            state.isLoaded=true
        })
        builder.addCase(getAllMediaFiles.rejected,(state)=>{
            state.status="failed",
            state.isLoaded=false 
        })
    }
})

export const {
    selectAll: selectAllMediaFiles,
}=mediaFileAdapter.getSelectors(state=>state.mediaFile);

// Additional selectors
export const selectMediaFileStatus = (state) => state.mediaFile.status;
export const selectMediaFileIsLoaded = (state) => state.mediaFile.isLoaded;

export default mediaFileSlice.reducer