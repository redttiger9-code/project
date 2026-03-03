import { useEffect, useState } from 'react';
import { supabase, Animal, Profile } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import Chat from './Chat';
import { Heart, MapPin, Sparkles, MessageCircle } from 'lucide-react';

interface Match {
  myAnimal: Animal;
  matchedAnimal: Animal;
  matchedUserId: string;
  matchedUserName: string;
}

export default function Matches() {
  const { user } = useAuth();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedChat, setSelectedChat] = useState<Match | null>(null);

  useEffect(() => {
    fetchMatches();
  }, [user]);

  const fetchMatches = async () => {
    if (!user) return;

    const { data: myAnimals } = await supabase
      .from('animals')
      .select('*')
      .eq('owner_id', user.id);

    if (!myAnimals) {
      setLoading(false);
      return;
    }

    const allMatches: Match[] = [];

    for (const myAnimal of myAnimals) {
      const { data: myLikes } = await supabase
        .from('swipes')
        .select('swiped_animal_id')
        .eq('swiper_animal_id', myAnimal.id)
        .eq('action', 'like');

      if (!myLikes) continue;

      const likedIds = myLikes.map(l => l.swiped_animal_id);

      if (likedIds.length === 0) continue;

      const { data: mutualLikes } = await supabase
        .from('swipes')
        .select('swiper_animal_id')
        .in('swiper_animal_id', likedIds)
        .eq('swiped_animal_id', myAnimal.id)
        .eq('action', 'like');

      if (!mutualLikes || mutualLikes.length === 0) continue;

      const matchedIds = mutualLikes.map(m => m.swiper_animal_id);

      const { data: matchedAnimals } = await supabase
        .from('animals')
        .select('*')
        .in('id', matchedIds);

      if (matchedAnimals) {
        for (const matchedAnimal of matchedAnimals) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', matchedAnimal.owner_id)
            .maybeSingle();

          allMatches.push({
            myAnimal,
            matchedAnimal,
            matchedUserId: matchedAnimal.owner_id,
            matchedUserName: profile?.full_name || 'Unknown',
          });
        }
      }
    }

    setMatches(allMatches);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Loading matches...</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Your Matches</h1>
        <p className="text-sm sm:text-base text-gray-600">Animals that liked each other</p>
      </div>

      {matches.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl">
          <Sparkles className="w-16 h-16 text-pink-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No matches yet</h2>
          <p className="text-gray-500">Keep swiping to find perfect matches!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {matches.map((match, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition flex flex-col">
              <div className="relative flex-1">
                <div className="grid grid-cols-2 h-full">
                  <div className="aspect-square bg-gradient-to-br from-pink-100 to-orange-100">
                    {match.myAnimal.photo_url ? (
                      <img
                        src={match.myAnimal.photo_url}
                        alt={match.myAnimal.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Heart className="w-12 h-12 text-gray-300" />
                      </div>
                    )}
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-orange-100 to-pink-100">
                    {match.matchedAnimal.photo_url ? (
                      <img
                        src={match.matchedAnimal.photo_url}
                        alt={match.matchedAnimal.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Heart className="w-12 h-12 text-gray-300" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                    <Heart className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{match.myAnimal.name}</h3>
                    <p className="text-sm text-gray-600">{match.myAnimal.species}</p>
                    <span className="inline-block mt-1 px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs">
                      {match.myAnimal.age} {match.myAnimal.age === 1 ? 'yr' : 'yrs'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{match.matchedAnimal.name}</h3>
                    <p className="text-sm text-gray-600">{match.matchedAnimal.species}</p>
                    <span className="inline-block mt-1 px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs">
                      {match.matchedAnimal.age} {match.matchedAnimal.age === 1 ? 'yr' : 'yrs'}
                    </span>
                  </div>
                </div>

                {match.matchedAnimal.location && (
                  <div className="flex items-center gap-1 text-gray-600 text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    {match.matchedAnimal.location}
                  </div>
                )}

                <button
                  onClick={() => setSelectedChat(match)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedChat && (
        <Chat
          recipientId={selectedChat.matchedUserId}
          recipientName={selectedChat.matchedUserName}
          senderAnimal={selectedChat.myAnimal}
          recipientAnimal={selectedChat.matchedAnimal}
          onClose={() => setSelectedChat(null)}
        />
      )}
    </div>
  );
}
