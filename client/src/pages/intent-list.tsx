
import React from "react";
import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MOCK_INTENTS, IntentStatus } from "@/lib/mock-data";
import { StatusBadge, AddressDisplay } from "@/components/ui-custom";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { Link } from "wouter";

export default function IntentList() {
  const [filter, setFilter] = React.useState<IntentStatus | "all">("all");

  const filteredIntents = MOCK_INTENTS.filter(i => filter === "all" ? true : i.status === filter);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Intent History</h1>
                <p className="text-muted-foreground">View past and active trade intents.</p>
            </div>
            
            <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search by ID or Token" className="pl-9 bg-background/50" />
                </div>
                <Select value={filter} onValueChange={(v) => setFilter(v as any)}>
                    <SelectTrigger className="w-[150px] bg-background/50">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="filled">Filled</SelectItem>
                        <SelectItem value="expired">Expired</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>

        <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-border/50">
                            <TableHead className="w-[100px]">ID</TableHead>
                            <TableHead>Pair</TableHead>
                            <TableHead>Amount In</TableHead>
                            <TableHead>Min Out</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredIntents.map((intent) => (
                            <TableRow key={intent.id} className="hover:bg-muted/50 border-border/50">
                                <TableCell className="font-mono text-xs text-muted-foreground">
                                    {intent.id.split('-')[1]}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 font-medium">
                                        <div className="flex -space-x-1">
                                            <div className={`w-5 h-5 rounded-full border-2 border-background ${intent.tokenIn.logo}`} />
                                            <div className={`w-5 h-5 rounded-full border-2 border-background ${intent.tokenOut.logo}`} />
                                        </div>
                                        <span>{intent.tokenIn.symbol}/{intent.tokenOut.symbol}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="font-mono">{intent.amountIn}</TableCell>
                                <TableCell className="font-mono">{intent.minAmountOut}</TableCell>
                                <TableCell className="text-muted-foreground text-sm">
                                    {format(new Date(intent.createdAt), "MMM d, HH:mm")}
                                </TableCell>
                                <TableCell>
                                    <StatusBadge status={intent.status} />
                                </TableCell>
                                <TableCell className="text-right">
                                    <Link href={`/intent/${intent.id}`}>
                                        <span className="text-primary hover:underline cursor-pointer text-sm font-medium">View</span>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
