import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../components/ui/card';
import { AlertCircle, TrendingUp, Clock, MapPin } from 'lucide-react';
import { useUrges } from '../context/UrgeContext';

export function LogUrge() {
  const navigate = useNavigate();
  const { addUrge } = useUrges();
  const [formData, setFormData] = useState({
    intensity: 5,
    trigger: '',
    location: '',
    emotions: '',
    thoughts: '',
    duration: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save urge to context (which saves to localStorage)
    addUrge(formData);
    
    // Show success message
    alert('✅ Urge logged successfully!\n\nYou can view it in your History and see it reflected in your Dashboard charts.');
    
    // Navigate back to dashboard
    navigate('/');
  };

  const intensityLabels = ['Very Low', 'Low', 'Moderate', 'High', 'Very High'];
  const currentIntensityLabel = intensityLabels[Math.floor((formData.intensity - 1) / 2)] || 'Moderate';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#B8860B' }}>
          Log New Urge
        </h1>
        <p className="text-zinc-400">
          Track your urges to identify patterns and measure your progress
        </p>
      </div>

      {/* Emergency Banner */}
      <Card className="bg-red-950 border-2 border-red-900 p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 flex-shrink-0" style={{ color: '#B8860B' }} />
          <div>
            <p className="font-semibold" style={{ color: '#B8860B' }}>
              In Crisis?
            </p>
            <p className="text-sm text-zinc-300">
              Call the National Problem Gambling Helpline:{' '}
              <a href="tel:1-800-522-4700" className="underline font-bold" style={{ color: '#D4A82E' }}>
                1-800-522-4700
              </a>
            </p>
          </div>
        </div>
      </Card>

      {/* Main Form */}
      <Card className="bg-zinc-900 border-2 p-8 shadow-xl" style={{ borderColor: '#6B5010' }}>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Intensity Slider */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold mb-3" style={{ color: '#B8860B' }}>
              <TrendingUp className="w-5 h-5" />
              Urge Intensity
            </label>
            <div className="space-y-4">
              <input
                type="range"
                min="1"
                max="10"
                value={formData.intensity}
                onChange={(e) => setFormData({ ...formData, intensity: parseInt(e.target.value) })}
                className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #8B6914 0%, #8B6914 ${(formData.intensity - 1) * 11.11}%, #3f3f46 ${(formData.intensity - 1) * 11.11}%, #3f3f46 100%)`
                }}
              />
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-sm">1 (Mild)</span>
                <div className="text-center">
                  <div className="text-4xl font-bold" style={{ color: '#B8860B' }}>
                    {formData.intensity}
                  </div>
                  <div className="text-sm" style={{ color: '#8B6914' }}>
                    {currentIntensityLabel}
                  </div>
                </div>
                <span className="text-zinc-400 text-sm">10 (Severe)</span>
              </div>
            </div>
          </div>

          {/* Trigger */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold mb-3" style={{ color: '#B8860B' }}>
              <AlertCircle className="w-5 h-5" />
              What triggered this urge?
            </label>
            <select
              value={formData.trigger}
              onChange={(e) => setFormData({ ...formData, trigger: e.target.value })}
              className="w-full p-3 rounded-lg border-2 bg-zinc-800 text-zinc-100 focus:outline-none focus:ring-2"
              style={{ borderColor: '#6B5010', focusRingColor: '#8B6914' }}
              required
            >
              <option value="">Select a trigger...</option>
              <option value="stress">Stress (work, life, relationships)</option>
              <option value="boredom">Boredom / Nothing to do</option>
              <option value="financial">Financial pressure</option>
              <option value="social">Social situation / Peer pressure</option>
              <option value="advertisement">Saw gambling ad / passed casino</option>
              <option value="emotions">Negative emotions (anger, sadness, loneliness)</option>
              <option value="celebration">Celebrating / Positive mood</option>
              <option value="money">Had money available</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold mb-3" style={{ color: '#B8860B' }}>
              <MapPin className="w-5 h-5" />
              Where were you?
            </label>
            <select
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full p-3 rounded-lg border-2 bg-zinc-800 text-zinc-100 focus:outline-none focus:ring-2"
              style={{ borderColor: '#6B5010' }}
              required
            >
              <option value="">Select location...</option>
              <option value="home">Home</option>
              <option value="work">Work</option>
              <option value="casino">Casino / Gambling venue</option>
              <option value="car">In car / Commuting</option>
              <option value="public">Public place</option>
              <option value="online">Online / On phone</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Emotions */}
          <div>
            <label className="block text-lg font-bold mb-3" style={{ color: '#B8860B' }}>
              What emotions were you feeling?
            </label>
            <input
              type="text"
              value={formData.emotions}
              onChange={(e) => setFormData({ ...formData, emotions: e.target.value })}
              placeholder="e.g., anxious, frustrated, excited, lonely"
              className="w-full p-3 rounded-lg border-2 bg-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2"
              style={{ borderColor: '#6B5010' }}
              required
            />
          </div>

          {/* Thoughts */}
          <div>
            <label className="block text-lg font-bold mb-3" style={{ color: '#B8860B' }}>
              What thoughts were going through your mind?
            </label>
            <textarea
              value={formData.thoughts}
              onChange={(e) => setFormData({ ...formData, thoughts: e.target.value })}
              placeholder="e.g., 'I can win it all back', 'Just one more bet', 'I deserve this'"
              rows={3}
              className="w-full p-3 rounded-lg border-2 bg-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2"
              style={{ borderColor: '#6B5010' }}
              required
            />
          </div>

          {/* Duration */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold mb-3" style={{ color: '#B8860B' }}>
              <Clock className="w-5 h-5" />
              How long did the urge last?
            </label>
            <select
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full p-3 rounded-lg border-2 bg-zinc-800 text-zinc-100 focus:outline-none focus:ring-2"
              style={{ borderColor: '#6B5010' }}
              required
            >
              <option value="">Select duration...</option>
              <option value="1-5">1-5 minutes</option>
              <option value="5-15">5-15 minutes</option>
              <option value="15-30">15-30 minutes</option>
              <option value="30-60">30-60 minutes</option>
              <option value="1-2">1-2 hours</option>
              <option value="2+">More than 2 hours</option>
              <option value="ongoing">Still ongoing</option>
            </select>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-lg font-bold mb-3" style={{ color: '#B8860B' }}>
              Additional Notes (Optional)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any other details you want to remember..."
              rows={3}
              className="w-full p-3 rounded-lg border-2 bg-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2"
              style={{ borderColor: '#6B5010' }}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 py-4 px-6 rounded-lg font-bold text-xl shadow-lg transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: '#8B6914', color: '#09090b' }}
            >
              Save Urge
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-4 rounded-lg font-bold border-2 transition-all duration-200"
              style={{ borderColor: '#6B5010', color: '#B8860B' }}
            >
              Cancel
            </button>
          </div>
        </form>
      </Card>

      {/* Helper Tips */}
      <Card className="bg-zinc-900 border-2 p-6" style={{ borderColor: '#6B5010' }}>
        <h3 className="font-bold mb-3" style={{ color: '#B8860B' }}>
          💡 Why Track Urges?
        </h3>
        <ul className="space-y-2 text-sm text-zinc-400">
          <li>• <strong className="text-zinc-300">Identify patterns</strong> - See what triggers your urges most often</li>
          <li>• <strong className="text-zinc-300">Measure progress</strong> - Watch urge frequency and intensity decrease over time</li>
          <li>• <strong className="text-zinc-300">Plan ahead</strong> - Know your high-risk situations and prepare coping strategies</li>
          <li>• <strong className="text-zinc-300">Celebrate wins</strong> - Every urge you resist is a victory worth tracking</li>
        </ul>
      </Card>
    </div>
  );
}