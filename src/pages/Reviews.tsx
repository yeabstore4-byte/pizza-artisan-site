import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Send } from 'lucide-react';
import { useApp, Review } from '../context/AppContext';
import { toast } from 'sonner';

const Reviews: React.FC = () => {
  const { reviews, addReview } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    comment: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.comment) {
      toast.error('Please fill in all fields');
      return;
    }

    const newReview: Review = {
      id: Date.now().toString(),
      customerName: formData.name,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date().toISOString().split('T')[0]
    };

    addReview(newReview);
    setFormData({ name: '', rating: 5, comment: '' });
    toast.success('Thank you for your feedback!');
  };

  return (
    <div className="min-h-screen py-20 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-6xl">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black uppercase italic text-amber-500 mb-6">Reviews</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            What our customers are saying about Aquare Pizza. Your satisfaction is our priority.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Submit Review */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-[#151515] p-8 rounded-3xl border border-white/5">
              <h3 className="text-2xl font-black uppercase italic mb-6">Leave a Review</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Rating</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className={`transition-colors ${star <= formData.rating ? 'text-amber-500' : 'text-gray-600'}`}
                      >
                        <Star size={24} fill={star <= formData.rating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Comment</label>
                  <textarea
                    rows={4}
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    placeholder="Share your experience..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-black py-4 rounded-xl transition-all flex items-center justify-center space-x-2"
                >
                  <Send size={18} />
                  <span>Submit Feedback</span>
                </button>
              </form>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-7 space-y-6">
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#151515] p-8 rounded-3xl border border-white/5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
                      <MessageSquare size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{review.customerName}</h4>
                      <p className="text-gray-500 text-xs uppercase tracking-widest">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < review.rating ? 'text-amber-500 fill-amber-500' : 'text-gray-700'}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;