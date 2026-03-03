import { useEffect, useState } from 'react';
import { supabase, Animal } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Heart, X, MapPin, Sparkles, Navigation } from 'lucide-react';

interface AnimalWithDistance extends Animal {
  distance?: number;
}

const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default function SwipeCards() {
  const { user } = useAuth();
  const [myAnimals, setMyAnimals] = useState<Animal[]>([]);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [currentCard, setCurrentCard] = useState<AnimalWithDistance | null>(null);
  const [loading, setLoading] = useState(true);
  const [swipeDisabled, setSwipeDisabled] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [maxDistance, setMaxDistance] = useState<number | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null);

  useEffect(() => {
    fetchMyAnimals();
  }, [user]);

  useEffect(() => {
    if (selectedAnimal) {
      fetchNextCard();
    }
  }, [selectedAnimal]);

  const fetchMyAnimals = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('animals')
      .select('*')
      .eq('owner_id', user.id);

    if (data && data.length > 0) {
      setMyAnimals(data);
      setSelectedAnimal(data[0]);
    }
    setLoading(false);
  };

  const fetchNextCard = async () => {
    if (!selectedAnimal) return;

    const { data: swipedIds } = await supabase
      .from('swipes')
      .select('swiped_animal_id')
      .eq('swiper_animal_id', selectedAnimal.id);

    const alreadySwipedIds = swipedIds?.map(s => s.swiped_animal_id) || [];

    let query = supabase
      .from('animals')
      .select('*')
      .neq('owner_id', user!.id)
      .neq('id', selectedAnimal.id);

    if (alreadySwipedIds.length > 0) {
      query = query.not('id', 'in', `(${alreadySwipedIds.join(',')})`);
    }

    const { data: animals } = await query.limit(50);

    if (animals && animals.length > 0) {
      let filtered = animals;

      if (selectedAnimal.latitude && selectedAnimal.longitude) {
        filtered = animals.map(animal => {
          if (animal.latitude && animal.longitude) {
            const distance = haversineDistance(
              selectedAnimal.latitude,
              selectedAnimal.longitude,
              animal.latitude,
              animal.longitude
            );
            return { ...animal, distance };
          }
          return animal;
        });
      }

      if (maxDistance) {
        filtered = filtered.filter(a => !a.distance || a.distance <= maxDistance);
      }

      if (filtered.length > 0) {
        setCurrentCard(filtered[0]);
      } else {
        setCurrentCard(null);
      }
    } else {
      setCurrentCard(null);
    }
  };

  const handleSwipe = async (action: 'like' | 'pass') => {
    if (!selectedAnimal || !currentCard || swipeDisabled) return;

    setSwipeDisabled(true);

    const { error } = await supabase
      .from('swipes')
      .insert({
        swiper_animal_id: selectedAnimal.id,
        swiped_animal_id: currentCard.id,
        action,
      });

    if (!error && action === 'like') {
      const { data: mutualSwipe } = await supabase
        .from('swipes')
        .select('*')
        .eq('swiper_animal_id', currentCard.id)
        .eq('swiped_animal_id', selectedAnimal.id)
        .eq('action', 'like')
        .maybeSingle();

      if (mutualSwipe) {
        setShowMatch(true);
        setTimeout(() => setShowMatch(false), 3000);
      }
    }

    setTimeout(() => {
      setCurrentCard(null);
      setSwipeDisabled(false);
      fetchNextCard();
    }, 300);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (myAnimals.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">No animals yet</h2>
          <p className="text-gray-500">Add an animal profile to start swiping!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-orange-50 p-2 sm:p-4">
      <div className="w-full max-w-md mx-auto pt-4 sm:pt-8">
        <div className="mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Swiping as:
            </label>
            <select
              value={selectedAnimal?.id || ''}
              onChange={(e) => {
                const animal = myAnimals.find(a => a.id === e.target.value);
                setSelectedAnimal(animal || null);
                setCurrentCard(null);
              }}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none text-base sm:text-lg font-semibold"
            >
              {myAnimals.map(animal => (
                <option key={animal.id} value={animal.id}>
                  {animal.name} ({animal.species})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Distance:
            </label>
            <div className="flex gap-2 flex-wrap">
              {[null, 5, 10, 25, 50].map(dist => (
                <button
                  key={dist}
                  onClick={() => {
                    setMaxDistance(dist);
                    setCurrentCard(null);
                    setTimeout(() => fetchNextCard(), 100);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    maxDistance === dist
                      ? 'bg-pink-500 text-white'
                      : 'bg-white border border-gray-300 text-gray-700 hover:border-pink-500'
                  }`}
                >
                  {dist ? `${dist}km` : 'Any'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative w-full aspect-video sm:h-[600px] max-h-[70vh]">
          {currentCard ? (
            <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="h-2/3 bg-gradient-to-br from-pink-200 to-orange-200 relative">
                {currentCard.photo_url ? (
                  <img
                    src={currentCard.photo_url}
                    alt={currentCard.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Heart className="w-32 h-32 text-white opacity-50" />
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-6 h-1/3 overflow-y-auto">
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 truncate">{currentCard.name}</h2>
                    <p className="text-sm sm:text-lg text-gray-600 truncate">
                      {currentCard.species} {currentCard.breed && `• ${currentCard.breed}`}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                    {currentCard.age} {currentCard.age === 1 ? 'yr' : 'yrs'}
                  </span>
                </div>

                <div className="space-y-2 mb-3">
                  {currentCard.city && (
                    <div className="flex items-center gap-1 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{currentCard.city}</span>
                    </div>
                  )}
                  {currentCard.distance !== undefined && (
                    <div className="flex items-center gap-1 text-gray-600">
                      <Navigation className="w-4 h-4" />
                      <span className="font-medium">{currentCard.distance.toFixed(1)} km away</span>
                    </div>
                  )}
                  {currentCard.location && (
                    <p className="text-xs text-gray-500">{currentCard.location}</p>
                  )}
                </div>

                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm font-medium capitalize">
                    {currentCard.looking_for}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm font-medium capitalize">
                    {currentCard.gender}
                  </span>
                </div>

                {currentCard.bio && (
                  <p className="text-gray-700 text-sm sm:text-base line-clamp-3">{currentCard.bio}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl flex items-center justify-center">
              <div className="text-center px-6">
                <Sparkles className="w-16 h-16 text-pink-300 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-700 mb-2">No more profiles</h2>
                <p className="text-gray-500">Check back later for new matches!</p>
              </div>
            </div>
          )}
        </div>

        {currentCard && (
          <div className="flex justify-center gap-4 sm:gap-6 mt-4 sm:mt-8 pb-4">
            <button
              onClick={() => handleSwipe('pass')}
              disabled={swipeDisabled}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition disabled:opacity-50"
            >
              <X className="w-6 h-6 sm:w-8 sm:h-8 text-red-500" />
            </button>
            <button
              onClick={() => handleSwipe('like')}
              disabled={swipeDisabled}
              className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-pink-500 to-red-500 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition disabled:opacity-50"
            >
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-white" />
            </button>
          </div>
        )}
      </div>

      {showMatch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 max-w-sm mx-4 text-center animate-bounce">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-white fill-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">It's a Match!</h2>
            <p className="text-gray-600">You both liked each other!</p>
          </div>
        </div>
      )}
    </div>
  );
}
