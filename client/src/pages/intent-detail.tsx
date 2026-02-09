
import React from "react";
import Layout from "@/components/layout";
import { useRoute, Link } from "wouter";
import { MOCK_INTENTS, Intent } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { StatusBadge, AddressDisplay } from "@/components/ui-custom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Share2, ExternalLink, Copy, AlertTriangle } from "lucide-react";
import { format } from "date-fns";

export default function IntentDetail() {
  const [match, params] = useRoute("/intent/:id");
  
  // In a real app, fetch from API. Here we find in mock data or use a dummy fallback for the 'created' one
  let intent = MOCK_INTENTS.find(i => i.id === params?.id);
  
  if (!intent && params?.id === "INT-NEW-CREATED") {
      intent = MOCK_INTENTS[0]; // Just show the first one as a demo for the newly created flow
  }

  if (!intent) {
      return (
          <Layout>
              <div className="flex flex-col items-center justify-center h-[50vh] gap-4">
                  <h2 className="text-2xl font-bold">Intent Not Found</h2>
                  <Link href="/history"><Button>Go Back</Button></Link>
              </div>
          </Layout>
      )
  }

  return (
    <Layout>
        <div className="max-w-3xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <Link href="/history">
                    <Button variant="ghost" className="pl-0 hover:pl-2 transition-all">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to History
                    </Button>
                </Link>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4 mr-2" /> Share
                    </Button>
                    <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" /> View on Explorer
                    </Button>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                
                {/* Main Receipt Card */}
                <div className="md:col-span-2">
                    <Card className="border-border bg-card shadow-2xl overflow-hidden relative">
                         {/* Receipt jagged edge visual or similar could go here */}
                         <div className="h-2 bg-gradient-to-r from-primary via-purple-500 to-blue-500" />
                         
                         <CardHeader className="text-center pb-2">
                            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <div className="w-6 h-6 rounded-sm bg-primary" />
                            </div>
                            <h2 className="text-2xl font-bold tracking-tight">Intent Receipt</h2>
                            <p className="font-mono text-sm text-muted-foreground">{intent.id}</p>
                         </CardHeader>

                         <CardContent className="space-y-6 pt-6">
                            
                            <div className="flex justify-center mb-6">
                                <StatusBadge status={intent.status} className="scale-125" />
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Paying</div>
                                    <div className="text-xl font-bold">{intent.amountIn}</div>
                                    <div className="text-sm font-medium text-muted-foreground">{intent.tokenIn.symbol}</div>
                                </div>
                                <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Receiving (Min)</div>
                                    <div className="text-xl font-bold">{intent.minAmountOut}</div>
                                    <div className="text-sm font-medium text-muted-foreground">{intent.tokenOut.symbol}</div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Created At</span>
                                    <span className="font-medium">{format(new Date(intent.createdAt), "PPpp")}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Expires At</span>
                                    <span className="font-medium">{format(new Date(intent.expiresAt), "PPpp")}</span>
                                </div>
                                {intent.solver && (
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Solver</span>
                                        <AddressDisplay address={intent.solver} />
                                    </div>
                                )}
                                {intent.txHash && (
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Execution Tx</span>
                                        <div className="flex items-center gap-1 text-primary cursor-pointer hover:underline">
                                            <span className="font-mono">{intent.txHash}</span>
                                            <ExternalLink className="w-3 h-3" />
                                        </div>
                                    </div>
                                )}
                            </div>

                         </CardContent>
                         
                         <div className="bg-muted/20 p-4 border-t border-border/50 flex justify-center">
                             <div className="font-mono text-[10px] text-muted-foreground/50 tracking-[0.2em]">
                                VERIFIED ON SOLANA NETWORK
                             </div>
                         </div>
                    </Card>

                    {intent.status === "pending" && (
                         <div className="mt-4 flex justify-end">
                            <Button variant="destructive" className="bg-destructive/10 text-destructive hover:bg-destructive/20 border border-destructive/20">
                                Cancel Intent
                            </Button>
                         </div>
                    )}
                </div>

                {/* Sidebar Info */}
                <div className="space-y-4">
                     <Card className="bg-primary/5 border-primary/20">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-primary" />
                                What happens next?
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            {intent.status === 'pending' 
                                ? "Solvers are monitoring this intent. Once the market conditions match your minimum output, it will be executed atomically."
                                : "This intent has been finalized. The tokens have been settled to your wallet."
                            }
                        </CardContent>
                     </Card>

                     <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm">NFT Metadata</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                             <div className="text-xs font-mono bg-muted p-2 rounded break-all text-muted-foreground">
                                {`{
  "name": "Intent #${intent.id.split('-')[1]}",
  "status": "${intent.status}",
  "pair": "${intent.tokenIn.symbol}-${intent.tokenOut.symbol}"
}`}
                             </div>
                             <Button variant="ghost" size="sm" className="w-full text-xs">
                                <Copy className="w-3 h-3 mr-2" /> Copy Metadata
                             </Button>
                        </CardContent>
                     </Card>
                </div>

            </div>
        </div>
    </Layout>
  );
}
