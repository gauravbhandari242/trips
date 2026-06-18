import { createSlice } from '@reduxjs/toolkit';

const getInitialTheme = () => {
  const saved = localStorage.getItem('themeMode');
  if (saved) return saved === 'dark';
  // Default to dark mode for premium feel
  return true;
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    isDarkMode: getInitialTheme(),
  },
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
      localStorage.setItem('themeMode', state.isDarkMode ? 'dark' : 'light');
    },
    setThemeMode: (state, action) => {
      state.isDarkMode = action.payload;
      localStorage.setItem('themeMode', action.payload ? 'dark' : 'light');
    },
  },
});

export const { toggleTheme, setThemeMode } = themeSlice.actions;
export default themeSlice.reducer;
