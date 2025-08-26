import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { 
  MessageCircle, 
  Send, 
  Settings, 
  LogOut, 
  Shield, 
  Timer, 
  Bot,
  Search,
  MoreVertical,
  Phone,
  Video
} from 'lucide-react';
import { mockChats, mockMessages, mockUsers, saveToLocalStorage, getFromLocalStorage } from '../mock';

const MessengerApp = ({ onLogout }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Load data from localStorage
    const savedMessages = getFromLocalStorage('phantom_messages');
    if (savedMessages) {
      setMessages(savedMessages);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedChat]);

  const filteredChats = mockChats.filter(chat =>
    chat.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.participant.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentMessages = messages.filter(msg => msg.chatId === selectedChat?.id);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const newMsg = {
      id: Date.now(),
      chatId: selectedChat.id,
      senderId: 'me',
      text: newMessage,
      timestamp: new Date(),
      isEncrypted: selectedChat.isEncrypted,
      selfDestruct: false,
      isBot: false
    };

    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    saveToLocalStorage('phantom_messages', updatedMessages);

    // Simulate AI response if chatting with Phantom AI
    if (selectedChat.participant.isBot) {
      setTimeout(() => {
        const aiResponse = {
          id: Date.now() + 1,
          chatId: selectedChat.id,
          senderId: selectedChat.participant.id,
          text: generateAIResponse(newMessage),
          timestamp: new Date(),
          isEncrypted: false,
          selfDestruct: false,
          isBot: true
        };
        
        const messagesWithAI = [...updatedMessages, aiResponse];
        setMessages(messagesWithAI);
        saveToLocalStorage('phantom_messages', messagesWithAI);
      }, 1000);
    }

    setNewMessage('');
  };

  const generateAIResponse = (userMessage) => {
    const responses = [
      "I understand you're asking about: '" + userMessage + "'. How can I help you further?",
      "That's an interesting point! Let me think about that...",
      "Based on what you've shared, here's my perspective...",
      "I'm here to assist you with anything you need. What would you like to explore next?",
      "Thanks for sharing that with me. Is there anything specific you'd like help with?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="messenger-app h-screen bg-bg-primary">
      {/* Header */}
      <header className="dark-header">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-black" />
          </div>
          <span className="heading-2 text-white">Phantom Ink</span>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-text-muted hover:text-white">
            <Settings className="w-5 h-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-text-muted hover:text-white"
            onClick={onLogout}
          >
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="flex h-full pt-20">
        {/* Sidebar - Chat List */}
        <div className="w-80 bg-bg-secondary border-r border-border-subtle flex flex-col">
          {/* Search */}
          <div className="p-4 border-b border-border-subtle">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" />
              <Input
                placeholder="Search conversations..."
                className="pl-10 bg-bg-primary border-border-subtle text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Chat List */}
          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredChats.map((chat) => (
                <Card
                  key={chat.id}
                  className={`p-4 mb-2 cursor-pointer transition-all duration-200 ${
                    selectedChat?.id === chat.id
                      ? 'bg-brand-hover border-brand-primary'
                      : 'bg-bg-primary border-border-subtle hover:bg-bg-secondary'
                  }`}
                  onClick={() => setSelectedChat(chat)}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={chat.participant.avatar} />
                        <AvatarFallback className="bg-brand-primary text-black">
                          {chat.participant.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-bg-secondary ${getStatusColor(chat.participant.status)}`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-white truncate">{chat.participant.name}</h3>
                        <span className="text-xs text-text-muted">
                          {formatTime(chat.lastMessage.timestamp)}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-text-secondary truncate flex-1">
                          {chat.lastMessage.text}
                        </p>
                        <div className="flex items-center gap-2 ml-2">
                          {chat.isEncrypted && (
                            <Shield className="w-3 h-3 text-brand-primary" />
                          )}
                          {chat.participant.isBot && (
                            <Bot className="w-3 h-3 text-brand-primary" />
                          )}
                          {chat.unreadCount > 0 && (
                            <Badge className="bg-brand-primary text-black text-xs">
                              {chat.unreadCount}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-border-subtle bg-bg-secondary">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={selectedChat.participant.avatar} />
                        <AvatarFallback className="bg-brand-primary text-black">
                          {selectedChat.participant.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-bg-secondary ${getStatusColor(selectedChat.participant.status)}`} />
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-white flex items-center gap-2">
                        {selectedChat.participant.name}
                        {selectedChat.participant.isBot && (
                          <Bot className="w-4 h-4 text-brand-primary" />
                        )}
                      </h3>
                      <p className="text-sm text-text-muted">
                        {selectedChat.participant.status === 'online' ? 'Online' : 'Last seen recently'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {selectedChat.isEncrypted && (
                      <Badge variant="outline" className="border-brand-primary text-brand-primary">
                        <Shield className="w-3 h-3 mr-1" />
                        Encrypted
                      </Badge>
                    )}
                    <Button variant="ghost" size="sm" className="text-text-muted hover:text-white">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-text-muted hover:text-white">
                      <Video className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-text-muted hover:text-white">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {currentMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.senderId === 'me'
                            ? 'bg-brand-primary text-black'
                            : message.isBot
                            ? 'bg-purple-600 text-white'
                            : 'bg-bg-secondary text-white border border-border-subtle'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs opacity-70">
                            {formatTime(message.timestamp)}
                          </span>
                          <div className="flex items-center gap-1">
                            {message.isEncrypted && (
                              <Shield className="w-3 h-3" />
                            )}
                            {message.selfDestruct && (
                              <Timer className="w-3 h-3" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="p-4 border-t border-border-subtle bg-bg-secondary">
                <div className="flex items-center gap-3">
                  <Input
                    placeholder="Type a message..."
                    className="flex-1 bg-bg-primary border-border-subtle text-white"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button 
                    className="btn-primary"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            /* No Chat Selected */
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 text-brand-primary mx-auto mb-4" />
                <h3 className="heading-2 text-white mb-2">Welcome to Phantom Ink</h3>
                <p className="body-medium text-text-secondary">
                  Select a conversation to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessengerApp;