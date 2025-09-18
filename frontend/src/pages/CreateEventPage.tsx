import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, DollarSign, Upload, Users } from 'lucide-react';

interface CreateEventPageProps {
  onCreateEvent: (eventData: any) => void;
}

const CreateEventPage: React.FC<CreateEventPageProps> = ({ onCreateEvent }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    price: '',
    category: 'Music',
    capacity: '',
    image: ''
  });

  const categories = ['Music', 'Sports', 'Comedy', 'Art', 'Food', 'Tech', 'Theatre'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.date || !formData.location || !formData.price) {
      alert('Please fill in all required fields');
      return;
    }

    const eventData = {
      ...formData,
      id: Date.now().toString(),
      price: parseFloat(formData.price),
      capacity: parseInt(formData.capacity) || 100,
      image: formData.image || 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
      available: true
    };

    onCreateEvent(eventData);
    alert('🎉 Event created successfully! Your event is now live on Tixor.');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 bg-white border-3 border-gray-800 rounded-full px-6 py-3 font-bold text-gray-800 hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-playful mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Events</span>
        </button>

        <div className="bg-white border-3 border-gray-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-400 to-purple-500 p-6">
            <h1 className="text-3xl font-bold text-white font-playful">🎪 Create Your Event</h1>
            <p className="text-white/90 font-comic mt-2">List your event and start selling NFT tickets!</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Event Title */}
              <div className="md:col-span-2">
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  Event Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Summer Music Festival 2024"
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Event Date *
                </label>
                <input
                  type="datetime-local"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Central Park, New York"
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors"
                  required
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  Ticket Price (USD) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="89"
                  min="1"
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors"
                  required
                />
              </div>

              {/* Capacity */}
              <div>
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  <Users className="w-4 h-4 inline mr-2" />
                  Capacity
                </label>
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  placeholder="100"
                  min="1"
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  <Upload className="w-4 h-4 inline mr-2" />
                  Event Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://images.pexels.com/..."
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-gray-800 font-bold mb-2 font-playful">
                  Event Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Tell people about your amazing event..."
                  rows={4}
                  className="w-full border-2 border-gray-800 rounded-xl px-4 py-3 font-comic focus:outline-none focus:border-pink-500 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Preview */}
            {formData.title && (
              <div className="border-t-2 border-dashed border-gray-400 pt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 font-playful">📱 Preview</h3>
                <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-4 max-w-sm">
                  <div className="bg-white border-3 border-gray-800 rounded-t-3xl rounded-b-xl shadow-lg">
                    <div className="h-32 bg-gradient-to-r from-pink-200 to-purple-200 rounded-t-3xl flex items-center justify-center">
                      <span className="text-4xl">🎫</span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-gray-800 font-playful text-sm">{formData.title}</h4>
                      <p className="text-xs text-gray-600 font-comic mt-1">{formData.location}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-green-600 font-bold font-playful">${formData.price || '0'}</span>
                        <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2 py-1 rounded-full font-playful">
                          {formData.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="bg-gray-100 border-2 border-gray-800 rounded-xl px-8 py-3 font-bold text-gray-800 hover:bg-gray-200 transition-all duration-200 font-playful"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-gradient-to-r from-pink-400 to-purple-500 border-3 border-gray-800 rounded-xl px-8 py-3 font-bold text-white hover:from-pink-500 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-playful"
              >
                🚀 Create Event
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEventPage;