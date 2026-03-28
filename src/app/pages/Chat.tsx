import { useEffect, useRef, useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hey — I’m here with you. Tell me what’s going on, what urge you’re feeling, or what just happened.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = inputMessage.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      text: trimmed,
      sender: "user",
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history: updatedMessages.map((msg) => ({
            text: msg.text,
            sender: msg.sender,
          })),
        }),
      });

      const data = await response.json();

      const botMessage: Message = {
        id: crypto.randomUUID(),
        text:
          data?.reply ||
          "I’m here with you. Tell me a little more about what’s happening right now.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);

      const errorMessage: Message = {
        id: crypto.randomUUID(),
        text: "I couldn’t reach the server. Make sure your backend is running on port 3000, then try again.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 180px)" }}>
      <Card
        className="flex-1 bg-zinc-900 border-2 shadow-lg flex flex-col overflow-hidden"
        style={{ borderColor: "#6B5010" }}
      >
        <div
          className="bg-red-950 p-4 border-b-2"
          style={{ borderColor: "#6B5010" }}
        >
          <div className="flex items-center space-x-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#8B6914" }}
            >
              <Bot className="w-6 h-6" style={{ color: "#18130A" }} />
            </div>
            <div>
              <h3 className="text-lg font-bold" style={{ color: "#B8860B" }}>
                CBT Companion Bot
              </h3>
              <p className="text-xs" style={{ color: "#8B6914" }}>
                Real-time support chat
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-800/30">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex items-start space-x-2 max-w-[75%] ${
                  message.sender === "user"
                    ? "flex-row-reverse space-x-reverse"
                    : ""
                }`}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor:
                      message.sender === "user" ? "#8B6914" : "#7f1d1d",
                  }}
                >
                  {message.sender === "user" ? (
                    <User className="w-5 h-5" style={{ color: "#18130A" }} />
                  ) : (
                    <Bot className="w-5 h-5" style={{ color: "#B8860B" }} />
                  )}
                </div>

                <div>
                  <div
                    className={`rounded-lg p-4 shadow-lg ${
                      message.sender === "user" ? "text-zinc-950" : ""
                    }`}
                    style={
                      message.sender === "user"
                        ? { backgroundColor: "#8B6914" }
                        : { backgroundColor: "#450a0a", color: "#D4A82E" }
                    }
                  >
                    <p className="text-sm whitespace-pre-wrap">
                      {message.text}
                    </p>
                  </div>
                  <p
                    className="text-xs mt-1 px-2"
                    style={{ color: "#B8860B" }}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2 max-w-[75%]">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#7f1d1d" }}
                >
                  <Bot className="w-5 h-5" style={{ color: "#B8860B" }} />
                </div>

                <div>
                  <div
                    className="rounded-lg p-4 shadow-lg"
                    style={{ backgroundColor: "#450a0a", color: "#D4A82E" }}
                  >
                    <p className="text-sm animate-pulse">Typing...</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div
          className="bg-red-950 p-4 border-t-2"
          style={{ borderColor: "#6B5010" }}
        >
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <Input
              type="text"
              placeholder="Tell me what you're feeling..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-zinc-800 text-white placeholder:text-zinc-400"
              style={{ borderColor: "#6B5010" }}
            />
            <Button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="text-zinc-950 px-6"
              style={{ backgroundColor: "#8B6914" }}
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <p className="text-xs mt-2 text-center" style={{ color: "#8B6914" }}>
            Your messages are sent to your local AI backend.
          </p>
        </div>
      </Card>

      <Card
        className="mt-4 bg-red-950 border-2 p-4 shadow-lg"
        style={{ borderColor: "#6B5010" }}
      >
        <h4 className="text-sm font-bold mb-2" style={{ color: "#B8860B" }}>
          CBT Quick Tips
        </h4>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs"
          style={{ color: "#8B6914" }}
        >
          <div className="bg-zinc-900/50 p-2 rounded">
            <strong>Notice:</strong> What triggered this moment?
          </div>
          <div className="bg-zinc-900/50 p-2 rounded">
            <strong>Challenge:</strong> What thought is pushing you toward action?
          </div>
          <div className="bg-zinc-900/50 p-2 rounded">
            <strong>Delay:</strong> Give the urge a little time to peak and pass.
          </div>
        </div>
      </Card>
    </div>
  );
}