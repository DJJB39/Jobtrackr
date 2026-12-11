import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";

type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const isStandalone = () =>
  window.matchMedia?.("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

export function InstallAppButton({ className = "" }: { className?: string }) {
  const [prompt, setPrompt] = useState<PromptEvent | null>(null);
  const [installed, setInstalled] = useState(isStandalone());

  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setPrompt(e as PromptEvent); };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed || (!prompt && !isIOS())) return null;

  const handle = async () => {
    if (prompt) {
      await prompt.prompt();
      await prompt.userChoice;
      setPrompt(null);
    } else {
      toast("Install Cornerman", {
        description: "Tap the Share button in Safari, then “Add to Home Screen”.",
      });
    }
  };

  return (
    <button type="button" onClick={handle} className={className} aria-label="Install app">
      <Download className="h-3.5 w-3.5" />
      <span className="cm-mono text-[11px] uppercase tracking-[0.14em]">Install</span>
    </button>
  );
}
