"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function LanguageToggle() {
  const [language, setLanguage] = useState<"EN" | "FR">("EN");

  return (
    <Button
      variant="outline"
      className="min-w-[64px] rounded-xl border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900"
      onClick={() => setLanguage(language === "EN" ? "FR" : "EN")}
    >
      {language}
    </Button>
  );
}