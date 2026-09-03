import { configureStore } from '@reduxjs/toolkit';
import lenguajeSlice from './slices/lenguaje.slice';


export default configureStore({
    reducer: {
        lenguaje: lenguajeSlice
	}
})