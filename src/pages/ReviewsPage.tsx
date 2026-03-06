import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '@/components/ui/button';

export const Reviews = () => {
  const { reviews, addReview } = useApp();
  const [formData, setFormData] = React.useState({ name: '', comment: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      addReview({
        id: Date.now().toString(),
        customerName: formData.name,
        comment: formData.comment,
        rating: formData.rating,
        date: new Date().toISOString().split('T')[0]
      });
      setFormData({ name: '', comment: '', rating: 5 });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="py-24 bg-zinc-950 min-h-screen pt-32">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Guest Experiences</h2>
          <p className="text-gray-400">Hear what our premium diners have to say about Aquare.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Review Form */}
          <div className="lg:col-span-1 bg-zinc-900/50 p-8 rounded-3xl border border-white/5 h-fit sticky top-32">
            <h3 className="text-2xl font-semibold text-white mb-6">Leave a Review</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Your Name</label>
                <input
                  required
                  type="text"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: num })}
                      className={`p-2 rounded-lg transition-colors ${formData.rating >= num ? 'text-amber-500' : 'text-zinc-700'}`}
                    >
                      <Star fill={formData.rating >= num ? 'currentColor' : 'none'} size={24} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Your Feedback</label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                  value={formData.comment}
                  onChange={e => setFormData({ ...formData, comment: e.target.value })}
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full bg-amber-600 hover:bg-amber-700">
                {isSubmitting ? 'Posting...' : 'Post Review'}
              </Button>
            </form>
          </div>

          {/* Review List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {reviews.map((review) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-zinc-900/30 p-8 rounded-3xl border border-white/5"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white">{review.customerName}</h4>
                      <p className="text-xs text-gray-500">{review.date}</p>
                    </div>
                    <div className="flex text-amber-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed italic">"{review.comment}"</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};