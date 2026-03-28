import { Calendar, Clock, TrendingUp, Filter, Trash2, MapPin, Brain } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useUrges } from '../context/UrgeContext';
import { useMemo } from 'react';

export function History() {
  const { urges, deleteUrge, clearAllUrges } = useUrges();

  // Sort urges by date (newest first)
  const sortedUrges = useMemo(() => {
    return [...urges].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [urges]);

  const getIntensityColor = (intensity: number) => {
    if (intensity >= 8) return '#991b1b';
    if (intensity >= 5) return '#B8860B';
    return '#166534';
  };

  const getTriggerLabel = (trigger: string) => {
    const labels: Record<string, string> = {
      stress: 'Stress',
      boredom: 'Boredom',
      financial: 'Financial',
      social: 'Social',
      advertisement: 'Advertisement',
      emotions: 'Negative Emotions',
      celebration: 'Celebration',
      money: 'Money Available',
      other: 'Other',
    };
    return labels[trigger] || trigger;
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this urge entry?')) {
      deleteUrge(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold" style={{ color: '#B8860B' }}>Activity History</h2>
          <p className="mt-1" style={{ color: '#8B6914' }}>Track your journey to recovery</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 text-zinc-950 font-bold rounded-lg shadow-lg transition-all" style={{ backgroundColor: '#8B6914' }}>
          <Filter className="w-4 h-4" />
          <span>Filter History</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-red-950 border-2 border-red-900 p-4 shadow-lg">
          <p className="text-sm" style={{ color: '#8B6914' }}>Total Urges Logged</p>
          <p className="text-3xl font-bold mt-1" style={{ color: '#B8860B' }}>{urges.length}</p>
        </Card>
        <Card className="border-2 p-4 shadow-lg" style={{ backgroundColor: '#6B5010', borderColor: '#8B6914' }}>
          <p className="text-sm" style={{ color: '#18130A' }}>Avg Intensity</p>
          <p className="text-3xl font-bold text-zinc-950 mt-1">
            {urges.length > 0 
              ? (urges.reduce((sum, u) => sum + u.intensity, 0) / urges.length).toFixed(1)
              : '0'}
          </p>
        </Card>
        <Card className="border-2 p-4 shadow-lg" style={{ backgroundColor: '#8B6914', borderColor: '#B8860B' }}>
          <p className="text-sm" style={{ color: '#18130A' }}>This Week</p>
          <p className="text-3xl font-bold text-zinc-950 mt-1">
            {urges.filter(u => {
              const weekAgo = new Date();
              weekAgo.setDate(weekAgo.getDate() - 7);
              return new Date(u.timestamp) >= weekAgo;
            }).length}
          </p>
        </Card>
      </div>

      {/* History Timeline */}
      <Card className="bg-zinc-900 border-2 p-6 shadow-lg" style={{ borderColor: '#6B5010' }}>
        <h3 className="text-xl font-bold mb-6 flex items-center" style={{ color: '#B8860B' }}>
          <Calendar className="w-6 h-6 mr-2" />
          Recent Activity
        </h3>

        <div className="space-y-4">
          {sortedUrges.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl mb-4" style={{ color: '#8B6914' }}>
                No urges logged yet
              </p>
              <p className="text-zinc-400 mb-6">
                Start tracking your urges to see your recovery progress
              </p>
              <a
                href="/log-urge"
                className="inline-block px-6 py-3 text-zinc-950 font-bold rounded-lg shadow-lg transition-all"
                style={{ backgroundColor: '#8B6914' }}
              >
                Log Your First Urge
              </a>
            </div>
          ) : (
            sortedUrges.map((urge) => (
              <div
                key={urge.id}
                className="bg-zinc-800/50 border-l-4 rounded-lg p-4 hover:bg-zinc-800/70 transition-all duration-200"
                style={{ borderColor: '#8B6914' }}
              >
                <div className="flex flex-col gap-3">
                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Badge style={{ backgroundColor: '#7f1d1d', color: '#B8860B' }}>
                        URGE
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4" style={{ color: getIntensityColor(urge.intensity) }} />
                        <span className="font-bold" style={{ color: getIntensityColor(urge.intensity) }}>
                          {urge.intensity}/10
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center space-x-2 text-sm" style={{ color: '#B8860B' }}>
                        <Clock className="w-4 h-4" />
                        <span>{new Date(urge.timestamp).toLocaleDateString()}</span>
                        <span>{new Date(urge.timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</span>
                      </div>
                      <button
                        onClick={() => handleDelete(urge.id)}
                        className="p-2 rounded-lg transition-all hover:bg-red-900"
                        style={{ color: '#B8860B' }}
                        title="Delete urge"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span style={{ color: '#8B6914' }}>🎯 Trigger:</span>
                      <Badge style={{ backgroundColor: '#6B5010', color: '#D4A82E' }}>
                        {getTriggerLabel(urge.trigger)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" style={{ color: '#8B6914' }} />
                      <span style={{ color: '#B8860B' }}>{urge.location}</span>
                    </div>
                  </div>

                  {/* Emotions */}
                  <div className="text-sm">
                    <span style={{ color: '#8B6914' }}>💭 Emotions: </span>
                    <span style={{ color: '#D4A82E' }}>{urge.emotions}</span>
                  </div>

                  {/* Thoughts */}
                  <div className="text-sm">
                    <Brain className="w-4 h-4 inline mr-2" style={{ color: '#8B6914' }} />
                    <span style={{ color: '#8B6914' }}>Thoughts: </span>
                    <span style={{ color: '#a1a1aa' }} className="italic">"{urge.thoughts}"</span>
                  </div>

                  {/* Duration */}
                  <div className="text-sm">
                    <Clock className="w-4 h-4 inline mr-2" style={{ color: '#8B6914' }} />
                    <span style={{ color: '#8B6914' }}>Duration: </span>
                    <span style={{ color: '#B8860B' }}>{urge.duration}</span>
                  </div>

                  {/* Notes */}
                  {urge.notes && (
                    <div className="text-sm pt-2 border-t border-zinc-700">
                      <span style={{ color: '#8B6914' }}>📝 Notes: </span>
                      <span style={{ color: '#a1a1aa' }}>{urge.notes}</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {sortedUrges.length > 0 && (
          <>
            <div className="mt-6 text-center">
              <button
                onClick={clearAllUrges}
                className="px-6 py-2 bg-red-900 hover:bg-red-800 font-bold rounded-lg shadow-lg transition-all"
                style={{ color: '#B8860B' }}
              >
                Clear All History
              </button>
            </div>
            <p className="text-sm mt-4 text-center" style={{ color: '#8B6914' }}>
              ✅ Connected to localStorage - {sortedUrges.length} urge{sortedUrges.length !== 1 ? 's' : ''} logged
            </p>
          </>
        )}
      </Card>

      {/* Export Options */}
      <Card className="bg-red-950 border-2 p-4 shadow-lg" style={{ borderColor: '#6B5010' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-medium" style={{ color: '#B8860B' }}>Export your data for personal records or therapy</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-zinc-950 font-bold rounded-lg transition-all" style={{ backgroundColor: '#8B6914' }}>
              Export as PDF
            </button>
            <button className="px-4 py-2 text-zinc-950 font-bold rounded-lg transition-all" style={{ backgroundColor: '#8B6914' }}>
              Export as CSV
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}