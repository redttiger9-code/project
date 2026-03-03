import { useEffect, useState } from 'react';
import { supabase, Animal } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import AnimalForm from './AnimalForm';
import { Plus, Edit2, Trash2, MapPin, Heart } from 'lucide-react';

export default function MyAnimals() {
  const { user } = useAuth();
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | undefined>();

  const fetchAnimals = async () => {
    if (!user) return;

    setLoading(true);
    const { data, error } = await supabase
      .from('animals')
      .select('*')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setAnimals(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAnimals();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this animal profile?')) return;

    const { error } = await supabase
      .from('animals')
      .delete()
      .eq('id', id);

    if (!error) {
      fetchAnimals();
    }
  };

  const handleEdit = (animal: Animal) => {
    setEditingAnimal(animal);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingAnimal(undefined);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Animals</h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add Animal</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {animals.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">No animals yet</h2>
          <p className="text-gray-500 mb-6">Add your first animal to start finding matches!</p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition"
          >
            <Plus className="w-5 h-5" />
            Add Your First Animal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {animals.map((animal) => (
            <div key={animal.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="aspect-square bg-gradient-to-br from-pink-100 to-orange-100 relative">
                {animal.photo_url ? (
                  <img
                    src={animal.photo_url}
                    alt={animal.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Heart className="w-20 h-20 text-gray-300" />
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{animal.name}</h3>
                    <p className="text-gray-600">{animal.species} {animal.breed && `• ${animal.breed}`}</p>
                  </div>
                  <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">
                    {animal.age} {animal.age === 1 ? 'yr' : 'yrs'}
                  </span>
                </div>

                {animal.location && (
                  <div className="flex items-center gap-1 text-gray-600 text-sm mb-3">
                    <MapPin className="w-4 h-4" />
                    {animal.location}
                  </div>
                )}

                <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                  {animal.bio || 'No bio added yet.'}
                </p>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-gray-600">Looking for:</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium capitalize">
                    {animal.looking_for}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium capitalize">
                    {animal.gender}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(animal)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(animal.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-red-300 text-red-700 rounded-lg font-medium hover:bg-red-50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <AnimalForm
          animal={editingAnimal}
          onClose={handleCloseForm}
          onSuccess={fetchAnimals}
        />
      )}
    </div>
  );
}
