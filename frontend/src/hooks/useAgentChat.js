import { useDispatch, useSelector } from 'react-redux';
import { addMessage, setThinking, updateLastMessage } from '../store/agentSlice';

export const useAgentChat = () => {
  const dispatch = useDispatch();
  const { sessionId } = useSelector((state) => state.agent);

  const sendMessage = async (message, hcpId) => {
    dispatch(addMessage({ role: 'user', content: message }));
    dispatch(setThinking(true));
    dispatch(addMessage({ role: 'assistant', content: '' }));

    try {
      const response = await fetch('http://localhost:8000/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId, message, hcp_id: hcpId }),
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      dispatch(setThinking(false));

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.replace('data: ', '');
            if (dataStr === '[DONE]') break;
            
            try {
              const data = JSON.parse(dataStr);
              if (data.token) {
                dispatch(updateLastMessage(data.token));
              }
            } catch (e) {
              console.error('Error parsing SSE data', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Chat error:', error);
      dispatch(setThinking(false));
      dispatch(updateLastMessage('Error connecting to assistant.'));
    }
  };

  return { sendMessage };
};
