"use client";

import { useRef, useState } from "react";
import { ImagePlus, Images, RefreshCw, Sparkles, X } from "lucide-react";
import { UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";

interface ImageUploaderProps {
  previewUrl: string | null;
  fileName: string | null;
  isLoading: boolean;
  onSelectFile: (file: File) => void;
  onClear: () => void;
  onAnalyze: () => void;
}

export function ImageUploader({
  previewUrl,
  fileName,
  isLoading,
  onSelectFile,
  onClear,
  onAnalyze,
}: ImageUploaderProps) {
  const { lang, setPickerOpen } = useAppContext();
  const t = UI_TEXT[lang];
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || !files[0]) return;
    const file = files[0];
    if (!file.type.startsWith("image/")) return;
    onSelectFile(file);
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-xs space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[var(--ink)]">{t.uploadTitle}</h2>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{t.uploadSub}</p>
        </div>
        {previewUrl && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] hover:text-rose-600 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            {t.clearBtn}
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/bmp"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {!previewUrl ? (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={`rounded-xl border-2 border-dashed p-9 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
            isDragging
              ? "border-[var(--accent)] bg-[var(--accent-soft)]/60"
              : "border-[#cbd5cf] bg-[#fafbfa] hover:border-[var(--accent)]/60 hover:bg-[var(--accent-soft)]/30"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-3">
            <ImagePlus className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-[var(--ink)]">
            {t.dropTitle}{" "}
            <span className="text-[var(--accent)] underline underline-offset-2">
              {t.browseFiles}
            </span>
          </p>
          <p className="text-xs text-[var(--ink-muted)] mt-1.5">{t.dropHint}</p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPickerOpen(true);
            }}
            className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#cfe3d8] bg-white text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
          >
            <Images className="w-3.5 h-3.5" />
            <span>{t.choosePresetBtn}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative rounded-xl overflow-hidden border border-[var(--border)] bg-[#f2f4f2] aspect-square max-h-[360px] w-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Selected plant leaf"
              className="w-full h-full object-contain"
            />
          </div>
          {fileName && (
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] px-1 gap-2">
              <span className="truncate font-medium text-[var(--ink)]">{fileName}</span>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="text-[var(--ink-muted)] hover:text-[var(--accent)] cursor-pointer"
                >
                  {t.choosePresetBtn}
                </button>
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="text-[var(--accent)] hover:underline cursor-pointer"
                >
                  {t.replacePhoto}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onAnalyze}
        disabled={!previewUrl || isLoading}
        className="w-full h-11 rounded-lg bg-[var(--accent)] text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#164d33] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        {isLoading ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>{t.analyzingBtn}</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>{t.analyzeBtn}</span>
          </>
        )}
      </button>
    </div>
  );
}
