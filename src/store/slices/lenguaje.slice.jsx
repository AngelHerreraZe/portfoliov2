import { createSlice } from '@reduxjs/toolkit';

export const lenguaje = createSlice({
    name: 'lenguaje',
    initialState: "es",
    reducers: {
        changeLenguaje: (state, action) => {
            const changeLenguaje = action.payload;
            return changeLenguaje
        }
    }
})

export const changeLenguajeThunk = (value) => (dispatch) => {
    return dispatch(changeLenguaje(value))
}

export const { changeLenguaje } = lenguaje.actions;

export default lenguaje.reducer;
