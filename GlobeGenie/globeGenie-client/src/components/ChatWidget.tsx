import React, { useState, useRef, useEffect } from 'react';
import { FaRobot, FaPaperPlane, FaTimes } from 'react-icons/fa';
import { useMutation } from '@tanstack/react-query';
import { sendChatMessage } from '../services/api';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
}

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Hello! I am your AI Travel Assistant. How can I help you today?', sender: 'ai' }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const { mutate, isPending } = useMutation({
        mutationFn: sendChatMessage,
        onSuccess: (data) => {
            const aiMessage: Message = {
                id: Date.now().toString(),
                text: data.response,
                sender: 'ai'
            };
            setMessages((prev) => [...prev, aiMessage]);
        },
        onError: () => {
            const errorMessage: Message = {
                id: Date.now().toString(),
                text: 'Sorry, I encountered an error. Please try again.',
                sender: 'ai'
            };
            setMessages((prev) => [...prev, errorMessage]);
        }
    });

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            sender: 'user'
        };

        setMessages((prev) => [...prev, userMessage]);
        mutate(input);
        setInput('');
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-base-100 w-80 h-96 rounded-2xl shadow-2xl flex flex-col mb-4 border border-base-200 overflow-hidden animate-fade-in-up">
                    {/* Header */}
                    <div className="bg-primary text-white p-4 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <FaRobot className="text-xl" />
                            <span className="font-bold">AI Travel Assistant</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:text-gray-200">
                            <FaTimes />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-base-200/50">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`chat ${msg.sender === 'user' ? 'chat-end' : 'chat-start'}`}>
                                <div className={`chat-bubble ${msg.sender === 'user' ? 'chat-bubble-primary' : 'chat-bubble-secondary'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isPending && (
                            <div className="chat chat-start">
                                <div className="chat-bubble chat-bubble-secondary">
                                    <span className="loading loading-dots loading-sm"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-3 bg-base-100 border-t border-base-200 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask me anything..."
                            className="input input-bordered input-sm flex-1"
                        />
                        <button type="submit" className="btn btn-primary btn-sm btn-circle text-white" disabled={isPending}>
                            <FaPaperPlane />
                        </button>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="btn btn-primary btn-circle btn-lg shadow-lg text-white animate-bounce"
                >
                    <FaRobot className="text-2xl" />
                </button>
            )}
        </div>
    );
};

export default ChatWidget;
