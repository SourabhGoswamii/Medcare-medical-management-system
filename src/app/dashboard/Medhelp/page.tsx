"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  MicOff,
  Send,
  Image,
  X,
  Stethoscope,
  Heart,
  Paperclip,
  Brain,
  Activity,
  Sparkles,
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
  timestamp: string;
  image?: string;
}

interface ChatChoice {
  index: number;
  message: {
    role: string;
    content: string;
  };
  finish_reason: string;
}

interface ChatResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: ChatChoice[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

const mentalHealthPrompt = "You are a compassionate mental health assistant.";
const physicalHealthPrompt = "You are a knowledgeable physical health assistant.";

const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

const MedicalChatbot = () => {
  const [mode, setMode] = useState<"mental" | "physical">("physical");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm MedHelp, your AI medical assistant. I can help with both physical and mental health concerns. Use the toggle above to switch between modes. How can I assist you today?",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputText, setInputText] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showAttachMenu, setShowAttachMenu] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height =
        Math.min(inputRef.current.scrollHeight, 120) + "px";
    }
  }, [inputText]);

  const getBotResponse = async (userMessage: string, imageUrl?: string) => {
    setIsTyping(true);
    try {
      const apiMessages = messages
        .filter((msg) => msg.text.trim())
        .map((msg) => ({
          role: msg.sender === "bot" ? "assistant" : "user",
          content: msg.text,
        }));

      apiMessages.push({
        role: "user",
        content: userMessage,
      });

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                mode === "mental" ? mentalHealthPrompt : physicalHealthPrompt,
            },
            ...apiMessages,
          ],
          imageUrl,
        }),
      });

      const data = await response.json();
      const botMessage: Message = {
        id: Date.now(),
        text:
          data?.choices?.[0]?.message?.content ||
          "Sorry, I couldn't understand that.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : "Sorry, an error occurred. Please try again.";
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text: errMsg, sender: "bot", timestamp: new Date().toLocaleTimeString() },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() && !uploadedImage) return;
    setError(null);
    setIsSending(true);

    try {
      const newMessage: Message = {
        id: Date.now(),
        text: inputText.trim(),
        sender: "user",
        timestamp: new Date().toLocaleTimeString(),
        image: imagePreview || undefined,
      };
      setMessages((prev) => [...prev, newMessage]);
      setInputText("");
      setUploadedImage(null);
      setImagePreview(null);
      await getBotResponse(inputText.trim());
    } catch (error) {
      setError("Failed to send message.");
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (e) => audioChunksRef.current.push(e.data);
      recorder.onstop = () => {
        setInputText("Voice message: I feel tired and have a headache.");
        stream.getTracks().forEach((t) => t.stop());
      };

      recorder.start();
      setIsRecording(true);
      setShowAttachMenu(false);
    } catch {
      alert("Unable to access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const modeConfig = {
    physical: {
      gradient: "from-emerald-500 via-teal-500 to-cyan-600",
      textColor: "text-emerald-600",
      bgColor: "bg-emerald-500",
      lightBg: "bg-emerald-50",
    },
    mental: {
      gradient: "from-purple-500 via-violet-500 to-indigo-600",
      textColor: "text-purple-600",
      bgColor: "bg-purple-500",
      lightBg: "bg-purple-50",
    },
  };

  const currentConfig = modeConfig[mode];

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
      {/* Header */}
      <div
        className={`bg-gradient-to-r ${currentConfig.gradient} px-6 py-5 shadow-xl`}
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-1">
                MedHelp <Sparkles className="text-yellow-300 w-4 h-4" />
              </h1>
              <p className="text-white/80 text-sm">Your AI Health Assistant</p>
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="bg-white/20 backdrop-blur-lg rounded-2xl flex p-1 border border-white/40">
            <button
              onClick={() => setMode("physical")}
              className={cn(
                "px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-all",
                mode === "physical"
                  ? "bg-white text-emerald-600 shadow"
                  : "text-white hover:bg-white/10"
              )}
            >
              <Activity className="w-4 h-4" />
              Physical
            </button>
            <button
              onClick={() => setMode("mental")}
              className={cn(
                "px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-all",
                mode === "mental"
                  ? "bg-white text-purple-600 shadow"
                  : "text-white hover:bg-white/10"
              )}
            >
              <Brain className="w-4 h-4" />
              Mental
            </button>
          </div>
        </div>
      </div>

      {/* Messages (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "flex flex-col space-y-2",
              m.sender === "user" ? "items-end" : "items-start"
            )}
          >
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-md",
                m.sender === "bot"
                  ? "bg-white text-gray-800"
                  : `bg-gradient-to-r ${currentConfig.gradient} text-white`
              )}
            >
              {m.text}
            </div>
            <span className="text-xs text-gray-400">{m.timestamp}</span>
          </div>
        ))}

        {isTyping && (
          <p className="text-sm text-gray-500 animate-pulse">
            MedHelp is typing...
          </p>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Fixed Input Area */}
      <div className="sticky bottom-0 w-full bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-end p-4 space-x-3">
          <button
            onClick={() => setShowAttachMenu(!showAttachMenu)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <textarea
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="flex-1 resize-none border-none bg-transparent focus:outline-none text-sm text-gray-900"
            rows={1}
            style={{ maxHeight: "120px" }}
          />

          <button
            onClick={handleSendMessage}
            disabled={isSending || !inputText.trim()}
            className={cn(
              "p-2.5 rounded-xl transition shadow-md",
              isSending || !inputText.trim()
                ? "bg-gray-200 text-gray-400"
                : `bg-gradient-to-r ${currentConfig.gradient} text-white hover:shadow-lg`
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedicalChatbot;
