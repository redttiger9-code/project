import { useEffect, useState, useRef } from 'react';
import { supabase, Message, Animal } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Send, X, ArrowLeft } from 'lucide-react';

interface ChatProps {
  recipientId: string;
  recipientName: string;
  senderAnimal: Animal;
  recipientAnimal: Animal;
  conversationId?: string;
  onClose: () => void;
}

export default function Chat({
  recipientId,
  recipientName,
  senderAnimal,
  recipientAnimal,
  conversationId: initialConversationId,
  onClose,
}: ChatProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(initialConversationId || null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!conversationId) {
      getOrCreateConversation();
    } else {
      fetchMessages();
    }
  }, [user?.id]);

  useEffect(() => {
    if (!conversationId) return;

    fetchMessages();

    console.log('[Chat] Subscribing to conversation:', conversationId);

    const channel = supabase.channel(`messages:${conversationId}`);

    channel.on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`,
      },
      (payload) => {
        console.log('[Chat] Realtime message received:', payload.new);
        const newMsg = payload.new as Message;
        setMessages((prev) => {
          const messageExists = prev.some((msg) => msg.id === newMsg.id);
          if (messageExists) {
            console.log('[Chat] Message already exists, skipping duplicate');
            return prev;
          }
          console.log('[Chat] Adding new message to state');
          return [...prev, newMsg].sort(
            (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
          );
        });
      }
    );

    const subscription = channel.subscribe((status) => {
      console.log('[Chat] Subscription status:', status);
    });

    return () => {
      console.log('[Chat] Unsubscribing from conversation:', conversationId);
      supabase.removeChannel(channel);
    };
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getOrCreateConversation = async () => {
    if (!user) return;

    const user1 = user.id < recipientId ? user.id : recipientId;
    const user2 = user.id > recipientId ? user.id : recipientId;

    const { data: existingConversation } = await supabase
      .from('conversations')
      .select('id')
      .eq('user1_id', user1)
      .eq('user2_id', user2)
      .maybeSingle();

    if (existingConversation) {
      setConversationId(existingConversation.id);
    } else {
      const { data: newConversation } = await supabase
        .from('conversations')
        .insert({
          user1_id: user1,
          user2_id: user2,
          animal1_id: user.id === user1 ? senderAnimal.id : recipientAnimal.id,
          animal2_id: user.id === user2 ? senderAnimal.id : recipientAnimal.id,
        })
        .select('id')
        .single();

      if (newConversation) {
        setConversationId(newConversation.id);
      }
    }
  };

  const fetchMessages = async () => {
    if (!conversationId) return;

    setLoading(true);
    const { data } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (data) {
      setMessages(data);
    }
    setLoading(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !conversationId || !newMessage.trim() || sending) return;

    const messageContent = newMessage.trim();
    setSending(true);
    setNewMessage('');

    const optimisticMessage: Message = {
      id: `temp-${Date.now()}`,
      conversation_id: conversationId,
      sender_id: user.id,
      recipient_id: recipientId,
      sender_animal_id: senderAnimal.id,
      recipient_animal_id: recipientAnimal.id,
      content: messageContent,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, optimisticMessage]);

    try {
      const { data, error } = await supabase
        .from('messages')
        .insert({
          conversation_id: conversationId,
          sender_id: user.id,
          recipient_id: recipientId,
          sender_animal_id: senderAnimal.id,
          recipient_animal_id: recipientAnimal.id,
          content: messageContent,
        })
        .select()
        .single();

      if (error) throw error;

      setMessages((prev) =>
        prev.map((msg) => (msg.id === optimisticMessage.id ? data : msg))
      );

      await supabase
        .from('conversations')
        .update({
          last_message: messageContent,
          last_message_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', conversationId);
    } catch (err) {
      console.error('Failed to send message:', err);
      setMessages((prev) => prev.filter((msg) => msg.id !== optimisticMessage.id));
      setNewMessage(messageContent);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[80vh] sm:h-[600px] flex flex-col overflow-hidden">
        <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="font-bold text-lg">{recipientName}</h2>
              <p className="text-sm text-pink-100">
                {senderAnimal.name} & {recipientAnimal.name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-gray-500">Loading messages...</div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender_id === user?.id
                        ? 'justify-end'
                        : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs px-4 py-3 rounded-2xl ${
                        message.sender_id === user?.id
                          ? 'bg-gradient-to-br from-pink-500 to-red-500 text-white rounded-br-none'
                          : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                      }`}
                    >
                      <p className="break-words">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender_id === user?.id
                            ? 'text-pink-100'
                            : 'text-gray-500'
                        }`}
                      >
                        {new Date(message.created_at).toLocaleTimeString(
                          [],
                          {
                            hour: '2-digit',
                            minute: '2-digit',
                          }
                        )}
                      </p>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                  disabled={sending}
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim() || sending}
                  className="w-10 h-10 bg-gradient-to-br from-pink-500 to-red-500 text-white rounded-full flex items-center justify-center hover:shadow-lg transition disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
