import { createSlice } from '@reduxjs/toolkit';

const agentSlice = createSlice({
  name: 'agent',
  initialState: {
    messages: [],
    sessionId: Math.random().toString(36).substring(7),
    isThinking: false,
  },
  reducers: {
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setThinking: (state, action) => {
      state.isThinking = action.payload;
    },
    updateLastMessage: (state, action) => {
      if (state.messages.length > 0) {
        state.messages[state.messages.length - 1].content += action.payload;
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    }
  },
});

export const { addMessage, setThinking, updateLastMessage, clearMessages } = agentSlice.actions;
export default agentSlice.reducer;
