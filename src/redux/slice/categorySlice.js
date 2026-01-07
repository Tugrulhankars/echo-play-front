import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { requests } from "../../api/apiClient";

export const getAllCategories = createAsyncThunk(
    "category/getAllCategories",
    async () => {
        const response = await requests.category.getAllCategories();
        console.log('API Response:', response);
        
        // Eğer response string ise JSON parse et
        if (typeof response === 'string') {
            try {
                // Duplicate data sorunu için string'i temizle
                let cleanResponse = response;
                
                // Eğer aynı array iki kez varsa, sadece ilkini al
                if (response.includes('][')) {
                    const firstArrayEnd = response.indexOf(']') + 1;
                    cleanResponse = response.substring(0, firstArrayEnd);
                }
                
                const parsed = JSON.parse(cleanResponse);
                console.log('Parsed response:', parsed);
                return parsed;
            } catch (error) {
                console.error('JSON parse error:', error);
                return [];
            }
        }
        
        return response;
    }
);

export const getCategoryById = createAsyncThunk(
    "category/getCategoryById",
    async (id) => {
        const response = await requests.category.getCategoryById(id);
        return response;
    }
);

const initialState = {
    categories: [],
    selectedCategory: null,
    status: "idle",
    error: null,
    isLoaded: false
};

export const categorySlice = createSlice({
    name: "category",
    initialState,
    reducers: {
        setSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload;
        },
        clearSelectedCategory: (state) => {
            state.selectedCategory = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllCategories.pending, (state) => {
                state.status = "loading";
                state.isLoaded = false;
            })
            .addCase(getAllCategories.fulfilled, (state, action) => {
                console.log('CategorySlice - fulfilled:', action.payload);
                state.status = "succeeded";
                state.categories = action.payload;
                state.isLoaded = true;
            })
            .addCase(getAllCategories.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
                state.isLoaded = false;
            })
            .addCase(getCategoryById.pending, (state) => {
                state.status = "loading";
            })
            .addCase(getCategoryById.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.selectedCategory = action.payload;
            })
            .addCase(getCategoryById.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            });
    }
});

export const { setSelectedCategory, clearSelectedCategory } = categorySlice.actions;

export const selectAllCategories = (state) => state.category.categories;
export const selectSelectedCategory = (state) => state.category.selectedCategory;
export const selectCategoryStatus = (state) => state.category.status;
export const selectCategoryError = (state) => state.category.error;
export const selectCategoryIsLoaded = (state) => state.category.isLoaded;

export default categorySlice.reducer; 