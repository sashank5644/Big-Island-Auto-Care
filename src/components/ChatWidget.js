"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { trackChatOpened, trackChatClosed, trackMessageSent } from "@/lib/analytics";

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Aloha! How can I help you with your vehicle today?" }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [messageCount, setMessageCount] = useState(0);
    const [chatOpenTime, setChatOpenTime] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Track chat open/close
    useEffect(() => {
        if (isOpen && !chatOpenTime) {
            setChatOpenTime(Date.now());
            trackChatOpened();
        } else if (!isOpen && chatOpenTime) {
            const duration = Math.floor((Date.now() - chatOpenTime) / 1000);
            trackChatClosed(duration);
            setChatOpenTime(null);
        }
    }, [isOpen, chatOpenTime]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput("");
        setMessages(prev => [...prev, { role: "user", content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [...messages, { role: "user", content: userMessage }]
                }),
            });

            const data = await response.json();

            if (data.error) throw new Error(data.error);

            setMessages(prev => [...prev, { role: "assistant", content: data.content }]);
        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I'm having trouble connecting right now. Please try again later or call us directly." }]);
        } finally {
            setIsLoading(false);
            const newCount = messageCount + 1;
            setMessageCount(newCount);
            trackMessageSent(newCount);
        }
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-4 md:right-8 w-90vw md:w-400px h-500px bg-surface rounded-3xl shadow-2xl flex flex-col z-50 overflow-hidden border border-white-10"
                    >
                        {/* AI Badge */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                            <div className="bg-gradient-to-r from-primary to-secondary px-4 py-1 rounded-full text-xs font-bold text-black shadow-lg">
                                ✨ AI-Powered Assistant
                            </div>
                        </div>

                        {/* Header */}
                        <div className="relative p-4 bg-gradient-to-br from-primary to-secondary flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-light to-secondary-light flex items-center justify-center shadow-inner">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm text-white">AI Assistant</h3>
                                    <p className="text-xs text-white opacity-90">Ask anything</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 bg-gradient-to-br from-primary-light to-secondary-light rounded-full transition-colors shadow-inner"
                            >
                                <X className="w-5 h-5 text-white" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background" style={{ minHeight: 0 }}>
                            {messages.map((m, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    {m.role === "assistant" && (
                                        <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center flex-shrink-0">
                                            <Sparkles className="w-4 h-4 text-primary" />
                                        </div>
                                    )}
                                    <div
                                        className={`max-w-75 px-4 py-3 rounded-2xl text-sm leading-relaxed ${m.role === "user"
                                            ? "bg-gradient-to-br from-primary to-secondary text-black font-medium"
                                            : "bg-surface text-gray-200 border border-white-5"
                                            }`}
                                    >
                                        {m.content}
                                    </div>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex gap-2 justify-start"
                                >
                                    <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center">
                                        <Sparkles className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="bg-surface border border-white-5 px-4 py-3 rounded-2xl">
                                        <Loader2 className="w-4 h-4 animate-spin text-primary" />
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="p-4 bg-surface border-t border-white-10">
                            <div className="flex gap-3">
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSubmit(e);
                                        }
                                    }}
                                    placeholder="Ask anything"
                                    rows="1"
                                    style={{
                                        flex: 1,
                                        minWidth: 0,
                                        resize: 'none',
                                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                                        lineHeight: '1.5',
                                        overflow: 'hidden'
                                    }}
                                    className="bg-surface border-2 border-primary rounded-full py-3.5 px-6 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:shadow-primary-glow transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading || !input.trim()}
                                    className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full text-black hover:shadow-lg hover:shadow-primary-20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Promotional Banner */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="fixed bottom-24 right-4 md:right-8 bg-gradient-to-r from-primary to-secondary px-4 py-2 rounded-full shadow-lg z-50"
                    >
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-white" />
                            <span className="text-xs font-bold text-white">Instant Answers About Anything!</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-4 md:right-8 w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full shadow-xl flex items-center justify-center z-50 text-black"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
            </motion.button>
        </>
    );
}
