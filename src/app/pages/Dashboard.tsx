import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, TrendingDown, Award, AlertCircle } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { useUrges } from '../context/UrgeContext';
import { useMemo } from 'react';

export function Dashboard() {
  const { urges } = useUrges();

  // Stats
  const stats = useMemo(() => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const thisWeekUrges = urges.filter(
      (urge) => new Date(urge.timestamp) >= oneWeekAgo
    );

    const avgIntensity =
      urges.length > 0
        ? (urges.reduce((sum, urge) => sum + urge.intensity, 0) / urges.length).toFixed(1)
        : '0';

    const daysSinceLastUrge =
      urges.length > 0
        ? Math.floor(
            (new Date().getTime() - new Date(urges[0].timestamp).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        : 0;

    const toolsUsedSet = new Set(urges.filter(u => u.tool).map(u => u.tool));

    return {
      thisWeekCount: thisWeekUrges.length,
      avgIntensity,
      totalLogged: urges.length,
      daysClean: daysSinceLastUrge,
      toolsUsed: toolsUsedSet.size,
    };
  }, [urges]);

  // Bar chart data (last 7 days)
  const barChartData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const last7Days = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      const count = urges.filter((urge) => {
        const urgeDate = new Date(urge.timestamp);
        return urgeDate >= date && urgeDate < nextDate;
      }).length;

      last7Days.push({
        day: days[date.getDay()],
        count,
      });
    }

    return last7Days;
  }, [urges]);

  // Line chart data (last 10 urges)
  const lineChartData = useMemo(() => {
    if (urges.length === 0) {
      return [{ time: '', intensity: 0 }];
    }

    const last10 = urges.slice(0, 10).reverse();

    return last10.map((urge) => {
      const date = new Date(urge.timestamp);
      const timeStr = date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });

      return {
        time: timeStr,
        intensity: urge.intensity,
      };
    });
  }, [urges]);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 p-6 shadow-lg" style={{ backgroundColor: '#6B5010', borderColor: '#8B6914' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: '#18130A' }}>Days Clean</p>
              <p className="text-4xl font-bold text-zinc-950">{stats.daysClean}</p>
            </div>
            <Award className="w-12 h-12 opacity-30" style={{ color: '#18130A' }} />
          </div>
        </Card>

        <Card className="bg-red-950 border-2 border-red-900 p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: '#8B6914' }}>This Week's Urges</p>
              <p className="text-4xl font-bold" style={{ color: '#B8860B' }}>
                {stats.thisWeekCount}
              </p>
            </div>
            <TrendingDown className="w-12 h-12 opacity-30" style={{ color: '#8B6914' }} />
          </div>
        </Card>

        <Card className="border-2 p-6 shadow-lg" style={{ backgroundColor: '#8B6914', borderColor: '#B8860B' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: '#18130A' }}>Avg Intensity</p>
              <p className="text-4xl font-bold text-zinc-950">{stats.avgIntensity}</p>
            </div>
            <TrendingUp className="w-12 h-12 opacity-30" style={{ color: '#18130A' }} />
          </div>
        </Card>

        <Card className="bg-red-900 border-2 p-6 shadow-lg" style={{ borderColor: '#6B5010' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: '#8B6914' }}>Tools Used</p>
              <p className="text-4xl font-bold" style={{ color: '#B8860B' }}>
                {stats.toolsUsed}
              </p>
            </div>
            <AlertCircle className="w-12 h-12 opacity-30" style={{ color: '#8B6914' }} />
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="bg-zinc-900 border-2 p-6 shadow-lg" style={{ borderColor: '#6B5010' }}>
          <h3 className="text-xl font-bold mb-4" style={{ color: '#B8860B' }}>
            Daily Urges This Week
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#6B5010" />
              <XAxis dataKey="day" stroke="#8B6914" />
              <YAxis
                stroke="#8B6914"
                allowDecimals={false}
                domain={[0, (dataMax: number) => Math.max(3, dataMax + 1)]}
              />
              <Tooltip />
              <Bar dataKey="count" fill="#8B6914" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Line Chart */}
        <Card className="bg-zinc-900 border-2 p-6 shadow-lg" style={{ borderColor: '#6B5010' }}>
          <h3 className="text-xl font-bold mb-4" style={{ color: '#B8860B' }}>
            Craving Intensity Over Time
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#6B5010" />
              <XAxis dataKey="time" stroke="#8B6914" />
              <YAxis
                stroke="#8B6914"
                domain={[0, 10]}
                ticks={[0,1,2,3,4,5,6,7,8,9,10]}
                allowDecimals={false}
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="intensity"
                stroke="#991b1b"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-red-950 border-2 p-6 shadow-lg" style={{ borderColor: '#6B5010' }}>
        <h3 className="text-xl font-bold mb-4" style={{ color: '#B8860B' }}>Quick Actions</h3>
        <div className="grid grid-cols-3 gap-4">
          <Link to="/log-urge">Log Urge</Link>
          <Link to="/chat">Chat</Link>
          <Link to="/slot-machine">Slot Machine</Link>
        </div>
      </Card>
    </div>
  );
}