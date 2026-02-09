
import React, { useState } from "react";
import Layout from "@/components/layout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TOKENS, Token } from "@/lib/mock-data";
import { ArrowDown, Info, Settings, Timer, Zap } from "lucide-react";
import { TokenInput } from "@/components/ui-custom";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function CreateIntent() {
  const [tokenIn, setTokenIn] = useState<Token>(TOKENS[0]);
  const [amountIn, setAmountIn] = useState<string>("");
  const [tokenOut, setTokenOut] = useState<Token>(TOKENS[1]);
  const [minOutput, setMinOutput] = useState<string>("");
  const [expiry, setExpiry] = useState([10]); // Minutes
  const [optimizeSlippage, setOptimizeSlippage] = useState(true);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = () => {
    if (!amountIn || !minOutput) {
        toast({
            title: "Invalid Input",
            description: "Please enter amounts for both tokens.",
            variant: "destructive"
        });
        return;
    }
    
    toast({
        title: "Intent Created!",
        description: `Successfully submitted intent to swap ${amountIn} ${tokenIn.symbol} for ${tokenOut.symbol}.`,
    });
    
    // Simulate navigation to detail after short delay
    setTimeout(() => {
        setLocation("/intent/INT-NEW-CREATED");
    }, 1000);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Create Trade Intent</h1>
            <p className="text-muted-foreground">Define your trade conditions. Solvers will compete to fill it.</p>
        </div>

        <Card className="border-border bg-card/80 backdrop-blur shadow-xl relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    Swap Details
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                        <Settings className="w-4 h-4" />
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                
                <TokenInput 
                    label="You Pay"
                    amount={amountIn}
                    setAmount={setAmountIn}
                    token={tokenIn}
                    setToken={setTokenIn}
                    placeholder="0.00"
                />

                <div className="relative h-8 flex items-center justify-center">
                    <Separator className="absolute w-full" />
                    <Button variant="outline" size="icon" className="rounded-full bg-background border-border relative z-10 w-8 h-8 hover:bg-muted hover:text-primary transition-colors">
                        <ArrowDown className="w-4 h-4" />
                    </Button>
                </div>

                <TokenInput 
                    label="You Receive (Min)"
                    amount={minOutput}
                    setAmount={setMinOutput}
                    token={tokenOut}
                    setToken={setTokenOut}
                    placeholder="0.00"
                />

                <div className="mt-8 space-y-6 p-4 rounded-xl bg-muted/30 border border-border/50">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <Label className="flex items-center gap-2">
                                <Timer className="w-4 h-4 text-primary" />
                                Intent Expiry
                            </Label>
                            <p className="text-xs text-muted-foreground">Time before intent is cancelled</p>
                        </div>
                        <span className="font-mono text-sm font-medium">{expiry[0]} mins</span>
                    </div>
                    <Slider 
                        value={expiry} 
                        onValueChange={setExpiry} 
                        max={60} 
                        step={1} 
                        className="py-2"
                    />

                    <Separator className="bg-border/50" />

                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <Label className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-amber-500" />
                                Smart Solver Matching
                            </Label>
                            <p className="text-xs text-muted-foreground">Optimize for best execution price</p>
                        </div>
                        <Switch checked={optimizeSlippage} onCheckedChange={setOptimizeSlippage} />
                    </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 flex gap-3 text-sm text-primary/80">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>Unlike regular swaps, your funds are locked in an escrow until a solver fulfills your request exactly as specified.</p>
                </div>

            </CardContent>
            <CardFooter>
                <Button size="lg" className="w-full text-lg font-semibold h-12 shadow-lg shadow-primary/20" onClick={handleSubmit}>
                    Submit Intent
                </Button>
            </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}
