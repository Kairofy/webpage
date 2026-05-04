import React, { useState } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <div className="px-4 py-6 bg-transparent">
      <div className="relative flex items-end gap-2 px-4 py-2.5 bg-dashboard-surface-alt/50 rounded-2xl focus-within:bg-dashboard-surface-alt/80 transition-all">
        <textarea
          className="flex-1 bg-transparent border-none focus:ring-0 p-1 text-sm font-body text-dashboard-text-main placeholder:text-dashboard-text-main/30 resize-none min-h-[24px] max-h-[200px] leading-relaxed"
          placeholder="Pregúntame lo que sea..."
          rows={1}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
          disabled={disabled}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <button
          className="p-1.5 mb-0.5 bg-dashboard-primary text-white rounded-full hover:bg-dashboard-primary/90 disabled:bg-dashboard-text-main/5 disabled:text-dashboard-text-main/20 transition-all flex items-center justify-center shrink-0"
          onClick={handleSend}
          disabled={disabled || !text.trim()}
          title="Enviar"
        >
          <span className="material-symbols-outlined text-[18px] font-bold leading-none">
            arrow_upward
          </span>
        </button>
      </div>
    </div>
  );
};
