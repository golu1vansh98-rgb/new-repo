
import React from "react";
import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { STATS, MOCK_INTENTS, Intent, TOKENS } from "@/lib/mock-data";
import { ArrowUpRight, ArrowRightLeft, Clock, Activity, TrendingUp, Zap } from "lucide-react";
import { StatusBadge } from "@/components/ui-custom";
import { Link } from "wouter";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";

const CHART_DATA = [
  { time: "00:00", value: 400 },
  { time: "04:00", value: 300 },
  { time: "08:00", value: 550 },
  { time: "12:00", value: 450 },
  { time: "16:00", value: 700 },
  { time: "20:00", value: 600 },
  { time: "24:00", value: 850 },
];

export default function Dashboard() {
  const activeIntents = MOCK_INTENTS.filter(i => i.status === 'pending');

  return (
    <Layout>
      <div className="space-y-8">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Overview of your intent-based trading activity.</p>
          </div>
          <Link href="/create">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">
              <Zap className="w-4 h-4 mr-2" />
              Create New Intent
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard 
                title="Total Volume" 
                value={STATS.totalVolume} 
                icon={TrendingUp} 
                trend="+12.5%" 
                trendColor="text-emerald-400"
            />
            <StatCard 
                title="Active Intents" 
                value={STATS.activeIntents.toString()} 
                icon={Activity} 
                trend="Live" 
                trendColor="text-primary"
            />
            <StatCard 
                title="Avg Fill Time" 
                value={STATS.avgFillTime} 
                icon={Clock} 
                trend="-2s" 
                trendColor="text-emerald-400"
            />
            <StatCard 
                title="Solvers Online" 
                value={STATS.solversOnline.toString()} 
                icon={Zap} 
                trend="Stable" 
                trendColor="text-muted-foreground"
            />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Chart Section */}
            <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                    <CardTitle>Volume History</CardTitle>
                    <CardDescription>Daily intent volume over the last 24 hours</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={CHART_DATA}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis 
                                dataKey="time" 
                                stroke="hsl(var(--muted-foreground))" 
                                fontSize={12} 
                                tickLine={false} 
                                axisLine={false} 
                            />
                            <YAxis 
                                stroke="hsl(var(--muted-foreground))" 
                                fontSize={12} 
                                tickLine={false} 
                                axisLine={false} 
                                tickFormatter={(value) => `$${value}`}
                            />
                            <Tooltip 
                                contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                                itemStyle={{ color: 'hsl(var(--foreground))' }}
                            />
                            <Area 
                                type="monotone" 
                                dataKey="value" 
                                stroke="hsl(var(--primary))" 
                                strokeWidth={2}
                                fillOpacity={1} 
                                fill="url(#colorValue)" 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* Recent Activity Section */}
            <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                    <CardTitle>Recent Intents</CardTitle>
                    <CardDescription>Your latest submitted trades</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {MOCK_INTENTS.slice(0, 4).map((intent) => (
                            <Link key={intent.id} href={`/intent/${intent.id}`}>
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border/50 group">
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center border border-border">
                                                <ArrowRightLeft className="w-4 h-4 text-muted-foreground" />
                                            </div>
                                            {intent.status === 'pending' && (
                                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary rounded-full border-2 border-card" />
                                            )}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1 font-medium text-sm">
                                                <span>{intent.amountIn} {intent.tokenIn.symbol}</span>
                                                <span className="text-muted-foreground">→</span>
                                                <span>{intent.tokenOut.symbol}</span>
                                            </div>
                                            <div className="text-xs text-muted-foreground font-mono">
                                                {intent.id}
                                            </div>
                                        </div>
                                    </div>
                                    <StatusBadge status={intent.status} />
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-border/50">
                        <Link href="/history">
                            <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:text-primary">
                                View All History <ArrowUpRight className="w-3 h-3 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>

        </div>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, icon: Icon, trend, trendColor }: { title: string, value: string, icon: any, trend: string, trendColor: string }) {
    return (
        <Card className="border-border/50 bg-card/50 backdrop-blur relative overflow-hidden group hover:border-primary/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 rounded-lg bg-background/50 border border-border/50 text-muted-foreground">
                        <Icon className="w-5 h-5" />
                    </div>
                    <div className={cn("text-xs font-medium px-2 py-1 rounded-full bg-background/50 border border-border/50", trendColor)}>
                        {trend}
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>
                    <div className="text-2xl font-bold font-mono-numbers">{value}</div>
                </div>
            </CardContent>
        </Card>
    )
}
