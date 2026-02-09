
import React from "react";
import { Badge } from "@/components/ui/badge";
import { IntentStatus, TOKENS, Token } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// --- Status Badge ---
interface StatusBadgeProps {
  status: IntentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles = {
    pending: "bg-blue-500/15 text-blue-400 border-blue-500/30 hover:bg-blue-500/25",
    filled: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25",
    expired: "bg-slate-500/15 text-slate-400 border-slate-500/30 hover:bg-slate-500/25",
    cancelled: "bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25",
  };

  const labels = {
    pending: "Active Intent",
    filled: "Filled",
    expired: "Expired",
    cancelled: "Cancelled",
  };

  return (
    <Badge variant="outline" className={cn("uppercase tracking-wider font-mono text-[10px] h-6", styles[status], className)}>
      {labels[status]}
    </Badge>
  );
}

// --- Token Input ---
interface TokenInputProps {
  label: string;
  amount: string;
  setAmount: (val: string) => void;
  token: Token | undefined;
  setToken: (val: Token) => void;
  placeholder?: string;
}

export function TokenInput({ label, amount, setAmount, token, setToken, placeholder }: TokenInputProps) {
  return (
    <div className="bg-card/50 border border-border/50 rounded-xl p-4 hover:border-border transition-colors group">
      <div className="flex justify-between mb-2">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</label>
      </div>
      <div className="flex gap-4 items-center">
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={placeholder || "0.00"}
          className="bg-transparent border-none text-3xl font-mono font-medium p-0 h-auto focus-visible:ring-0 shadow-none placeholder:text-muted-foreground/30"
        />
        <div className="shrink-0">
            <Select 
                value={token?.symbol} 
                onValueChange={(val) => {
                    const t = TOKENS.find(t => t.symbol === val);
                    if (t) setToken(t);
                }}
            >
            <SelectTrigger className="w-[140px] bg-background border-border h-12 rounded-lg font-medium text-lg">
                <SelectValue placeholder="Select Token" />
            </SelectTrigger>
            <SelectContent>
                {TOKENS.map((t) => (
                <SelectItem key={t.symbol} value={t.symbol}>
                    <div className="flex items-center gap-2">
                    <div className={cn("w-4 h-4 rounded-full", t.logo)} />
                    <span>{t.symbol}</span>
                    </div>
                </SelectItem>
                ))}
            </SelectContent>
            </Select>
        </div>
      </div>
    </div>
  );
}

// --- Address Display ---
export function AddressDisplay({ address, className }: { address: string, className?: string }) {
    if (!address) return null;
    return (
        <span className={cn("font-mono text-muted-foreground bg-muted/30 px-1.5 py-0.5 rounded text-sm", className)}>
            {address.slice(0, 4)}...{address.slice(-4)}
        </span>
    )
}
