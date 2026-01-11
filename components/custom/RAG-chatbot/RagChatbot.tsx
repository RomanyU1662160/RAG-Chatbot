'use client';

import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ai-elements/conversation';
import {
  Message,
  MessageContent,
  MessageResponse,
} from '@/components/ai-elements/message';
import {
  PromptInput,
  PromptInputActionAddAttachments,
  PromptInputActionMenu,
  PromptInputActionMenuContent,
  PromptInputActionMenuTrigger,
  PromptInputBody,
  PromptInputButton,
  PromptInputFooter,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from '@/components/ai-elements/prompt-input';
import { Loader } from '@/components/ai-elements/loader';
import { GlobeIcon, MicIcon } from 'lucide-react';

const RagChatbot = () => {
  const { messages, sendMessage, status } = useChat();
  const [useMicrophone, setUseMicrophone] = useState(false);
  const [useWebSearch, setUseWebSearch] = useState(false);
  const [input, setInput] = useState<string>('');

  const handleSubmit = async (message: PromptInputMessage) => {
    if (!message.text.trim()) return;
    setInput('');
    await sendMessage({ text: message.text });
  };

  return (
    <div className='flex flex-col h-full'>
      <Conversation className='flex-1 overflow-hidden'>
        <ConversationContent>
          {messages.map((message) => (
            <Message key={message.id} from={message.role}>
              <MessageContent>
                {message.parts.map((part, index) => {
                  switch (part.type) {
                    case 'text':
                      return message.role === 'user' ? (
                        <div key={index}>{part.text}</div>
                      ) : (
                        <MessageResponse key={index}>
                          {part.text}
                        </MessageResponse>
                      );
                    default:
                      return null;
                  }
                })}
              </MessageContent>
            </Message>
          ))}
          {(status === 'streaming' || status === 'submitted') && <Loader />}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      {/* prompt input  */}
      <PromptInput globalDrop multiple className='mt-4' onSubmit={handleSubmit}>
        <PromptInputBody>
          <PromptInputTextarea
            onChange={(event) => setInput(event.target.value)}
            value={input}
          />
        </PromptInputBody>
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputActionMenu>
              <PromptInputActionMenuTrigger />
              <PromptInputActionMenuContent>
                <PromptInputActionAddAttachments />
              </PromptInputActionMenuContent>
            </PromptInputActionMenu>
            <PromptInputButton
              onClick={() => setUseMicrophone(!useMicrophone)}
              variant={useMicrophone ? 'default' : 'ghost'}
            >
              <MicIcon size={16} />
              <span className='sr-only'>Microphone</span>
            </PromptInputButton>
            <PromptInputButton
              onClick={() => setUseWebSearch(!useWebSearch)}
              variant={useWebSearch ? 'default' : 'ghost'}
            >
              <GlobeIcon size={16} />
              <span>Search</span>
            </PromptInputButton>
          </PromptInputTools>
          <PromptInputSubmit
            disabled={!(input.trim() || status) || status === 'streaming'}
            status={status}
          />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
};

export default RagChatbot;
