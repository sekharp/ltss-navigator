import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  BarChart3, Users, FileText, Phone, 
  ExternalLink, Download, MessageSquare, Globe
} from "lucide-react";

interface AnalyticsEvent {
  event_type: string;
  timestamp: string;
  state: string;
  metadata?: Record<string, any>;
}

const Admin = () => {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [feedback, setFeedback] = useState<Array<{ helpful: boolean; notes: string; timestamp: string }>>([]);

  useEffect(() => {
    // Load analytics events from localStorage
    const savedEvents = localStorage.getItem('ltss-analytics-events');
    if (savedEvents) {
      try {
        const parsedEvents = JSON.parse(savedEvents);
        setEvents(parsedEvents);
      } catch (error) {
        console.error('Error parsing analytics events:', error);
      }
    }

    // Load feedback from localStorage
    const savedFeedback = localStorage.getItem('ltss-feedback');
    if (savedFeedback) {
      try {
        const parsedFeedback = JSON.parse(savedFeedback);
        setFeedback(parsedFeedback);
      } catch (error) {
        console.error('Error parsing feedback:', error);
      }
    }

    // Count unique users based on browser sessions
    const sessions = new Set();
    const allSessions = localStorage.getItem('ltss-user-sessions');
    if (allSessions) {
      try {
        const parsed = JSON.parse(allSessions);
        parsed.forEach((session: string) => sessions.add(session));
      } catch (error) {
        console.error('Error parsing user sessions:', error);
      }
    }
    setTotalUsers(sessions.size);
  }, []);

  // Aggregate analytics data
  const getEventCounts = () => {
    const counts: Record<string, number> = {};
    events.forEach(event => {
      counts[event.event_type] = (counts[event.event_type] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  };

  const getStateCounts = () => {
    const counts: Record<string, number> = {};
    events.forEach(event => {
      if (event.state && event.state !== 'unknown') {
        counts[event.state] = (counts[event.state] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  };

  const getReferralClicks = () => {
    const referralEvents = events.filter(e => e.event_type === 'referral_clicked');
    const counts: Record<string, number> = {};
    
    referralEvents.forEach(event => {
      const orgType = event.metadata?.org_type || 'unknown';
      counts[orgType] = (counts[orgType] || 0) + 1;
    });
    
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  };

  const getRecentActivity = () => {
    return events
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 20);
  };

  const eventCounts = getEventCounts();
  const stateCounts = getStateCounts();
  const referralClicks = getReferralClicks();
  const recentActivity = getRecentActivity();

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Aggregate usage data for LTSS Coach (no personal information stored)
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{totalUsers}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-secondary" />
              <div>
                <p className="text-2xl font-bold">{events.length}</p>
                <p className="text-sm text-muted-foreground">Total Events</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <Phone className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">
                  {events.filter(e => e.event_type === 'referral_clicked').length}
                </p>
                <p className="text-sm text-muted-foreground">Referral Clicks</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-amber-500" />
              <div>
                <p className="text-2xl font-bold">{feedback.length}</p>
                <p className="text-sm text-muted-foreground">User Feedback</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Feedback Section */}
        {feedback.length > 0 && (
          <Card className="p-6 mb-8">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              User Feedback & Notes
            </h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {feedback
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((item, index) => (
                  <div key={index} className="border border-muted rounded-lg p-4 bg-background">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant={item.helpful ? "default" : "secondary"}>
                        {item.helpful ? "👍 Helpful" : "👎 Needs Improvement"}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(item.timestamp).toLocaleString()}
                      </span>
                    </div>
                    {item.notes && (
                      <p className="text-sm text-foreground mt-2 p-3 bg-muted/30 rounded border-l-2 border-primary">
                        {item.notes}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Event Types Chart */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Event Types
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={eventCounts}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    fontSize={12}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0088FE" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* States Chart */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Top States
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stateCounts.slice(0, 5)}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {stateCounts.slice(0, 5).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Referral Clicks */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              Referral Organization Clicks
            </h3>
            <div className="space-y-3">
              {referralClicks.length > 0 ? (
                referralClicks.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="capitalize">{item.name.replace('_', ' ')}</span>
                    <Badge variant="secondary">{item.value}</Badge>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-sm">No referral clicks yet</p>
              )}
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Recent Activity
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {recentActivity.length > 0 ? (
                recentActivity.map((event, index) => (
                  <div key={index} className="flex justify-between items-center text-sm border-b border-muted pb-2">
                    <div>
                      <span className="font-medium">{event.event_type.replace('_', ' ')}</span>
                      {event.state && event.state !== 'unknown' && (
                        <Badge variant="outline" className="ml-2 text-xs">
                          {event.state}
                        </Badge>
                      )}
                    </div>
                    <span className="text-muted-foreground">
                      {new Date(event.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-sm">No recent activity</p>
              )}
            </div>
          </Card>
        </div>

        {/* Privacy Notice */}
        <Card className="p-6 mt-8 bg-muted/20">
          <h3 className="font-semibold mb-2">Privacy & Data Collection</h3>
          <div className="text-sm text-muted-foreground space-y-2">
            <p>• This dashboard shows only aggregate, anonymized usage data</p>
            <p>• No personal information, email addresses, or individual responses are stored or displayed</p>
            <p>• Users can opt-in to share their assessment answers when emailing plans to themselves</p>
            <p>• All data is stored locally in the browser and not transmitted to external servers</p>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Admin;