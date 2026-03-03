import { useEffect, useState } from 'react';
import { supabase, Animal, Profile } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import Chat from './Chat';
import { MessageCircle, ArrowRight } from 'lucide-react';

interface Conversation {
  id: string;
  otherUserId: string;
  otherUserName: string;
  otherAnimal: Animal;
  myAnimal: Animal;
  lastMessage?: string;
  lastMessageTime?: string;
}

interface MessagingProps {
  onMessageRead?: () => void;
}

export default function Messaging({ onMessageRead }: MessagingProps) {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  useEffect(() => {
    if (!user) return;

    fetchConversations();

    const conversationSubscription = supabase
      .channel(`conversations:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'conversations',
        },
        () => {
          fetchConversations();
        }
      )
      .subscribe();

    const messageSubscription = supabase
      .channel(`messages:user:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
        },
        () => {
          fetchConversations();
        }
      )
      .subscribe();

    return () => {
      conversationSubscription.unsubscribe();
      messageSubscription.unsubscribe();
    };
  }, [user?.id]);

  const fetchConversations = async () => {
    if (!user) return;

    setLoading(true);

    const { data: conversations } = await supabase
      .from('conversations')
      .select('*')
      .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
      .order('updated_at', { ascending: false });

    if (!conversations || conversations.length === 0) {
      setConversations([]);
      setLoading(false);
      return;
    }

    const formattedConversations: Conversation[] = [];

    for (const conv of conversations) {
      const otherUserId = conv.user1_id === user.id ? conv.user2_id : conv.user1_id;
      const myAnimalId = conv.user1_id === user.id ? conv.animal1_id : conv.animal2_id;
      const otherAnimalId = conv.user1_id === user.id ? conv.animal2_id : conv.animal1_id;

      const { data: otherProfile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', otherUserId)
        .maybeSingle();

      const { data: myAnimal } = await supabase
        .from('animals')
        .select('*')
        .eq('id', myAnimalId)
        .maybeSingle();

      const { data: otherAnimal } = await supabase
        .from('animals')
        .select('*')
        .eq('id', otherAnimalId)
        .maybeSingle();

      if (otherProfile && myAnimal && otherAnimal) {
        const lastMessageTime = conv.last_message_at
          ? formatTimestamp(new Date(conv.last_message_at))
          : 'Now';

        formattedConversations.push({
          id: conv.id,
          otherUserId,
          otherUserName: otherProfile.full_name,
          otherAnimal,
          myAnimal,
          lastMessage: conv.last_message || 'No messages yet',
          lastMessageTime,
        });
      }
    }

    setConversations(formattedConversations);
    setLoading(false);
  };

  const formatTimestamp = (date: Date): string => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const msgDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (msgDate.getTime() === today.getTime()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (msgDate.getTime() === yesterday.getTime()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Loading conversations...</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Messages</h1>
        <p className="text-sm sm:text-base text-gray-600">Chat with your matched connections</p>
      </div>

      {conversations.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl">
          <MessageCircle className="w-16 h-16 text-pink-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No conversations yet</h2>
          <p className="text-gray-500">Start a conversation with a match!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {conversations.map((conversation) => (
            <button
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation)}
              className="w-full bg-white rounded-xl shadow hover:shadow-lg transition p-3 sm:p-4 text-left flex items-start sm:items-center justify-between gap-3 sm:gap-4 group"
            >
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-1 truncate text-sm sm:text-base">
                  {conversation.otherUserName}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 line-clamp-1">
                  {conversation.myAnimal.name} & {conversation.otherAnimal.name}
                </p>
                <p className="text-xs text-gray-500 mt-2 line-clamp-1">
                  {conversation.lastMessage}
                </p>
              </div>
              <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  {conversation.lastMessageTime}
                </span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-pink-500 transition flex-shrink-0" />
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedConversation && (
        <Chat
          recipientId={selectedConversation.otherUserId}
          recipientName={selectedConversation.otherUserName}
          senderAnimal={selectedConversation.myAnimal}
          recipientAnimal={selectedConversation.otherAnimal}
          conversationId={selectedConversation.id}
          onClose={() => {
            setSelectedConversation(null);
            fetchConversations();
            onMessageRead?.();
          }}
        />
      )}
    </div>
  );
}
