"use client";

import { CldUploadWidget } from "next-cloudinary";
import { Button } from "@/components/ui/button";

type ReceiptUploadProps = {
  value: string;
  onChange: (url: string) => void;
};

type CloudinaryUploadResult = {
  info?: {
    secure_url?: string;
  };
};

export default function ReceiptUpload({
  value,
  onChange,
}: ReceiptUploadProps) {
  return (
    <div className="space-y-3">
      <CldUploadWidget
        signatureEndpoint="/api/cloudinary/sign"
        options={{
          multiple: false,
          maxFiles: 1,
          resourceType: "image",
          clientAllowedFormats: ["jpg", "jpeg", "png", "webp"],
          folder: "ielts-prepa/receipts",
        }}
        onSuccess={(result) => {
          const uploadResult = result as CloudinaryUploadResult;
          const url = uploadResult.info?.secure_url;

          if (url) {
            onChange(url);
          }
        }}
      >
        {({ open }) => {
          return (
            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              onClick={() => open()}
            >
              Upload Receipt Image
            </Button>
          );
        }}
      </CldUploadWidget>

      {value && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-sm font-medium">Uploaded receipt:</p>
          <a
            href={value}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block break-all text-sm text-blue-500 hover:underline"
          >
            {value}
          </a>
        </div>
      )}
    </div>
  );
}