"use client";

import Image from "next/image";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type ReceiptViewerProps = {
  receiptUrl: string;
};

export default function ReceiptViewer({ receiptUrl }: ReceiptViewerProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="block">
          <img
            src={receiptUrl}
            alt="Receipt preview"
            className="w-40 rounded-xl border border-slate-200 shadow-sm hover:opacity-90 dark:border-slate-700"
          />
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Receipt Preview</h2>

          <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
            <Image
              src={receiptUrl}
              alt="Receipt"
              width={1000}
              height={800}
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="flex gap-3">
            <a
              href={receiptUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Button className="rounded-xl">
                View Full Receipt
              </Button>
            </a>

            <a
              href={receiptUrl}
              download
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="outline" className="rounded-xl">
                Download
              </Button>
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}