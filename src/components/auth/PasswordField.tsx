import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PasswordField({ id, label = "Password", autoComplete = "current-password", minLength }: { id: string; label?: string; autoComplete?: string; minLength?: number }) {
  const [visible, setVisible] = useState(false);
  return <div>
    <label htmlFor={id} className="eyebrow">{label}</label>
    <div className="relative mt-3">
      <Input id={id} name={id} type={visible ? "text" : "password"} required minLength={minLength} autoComplete={autoComplete} className="h-12 rounded-none pr-12" />
      <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1.5" aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`} onClick={() => setVisible(v => !v)}>{visible ? <EyeOff /> : <Eye />}</Button>
    </div>
  </div>;
}