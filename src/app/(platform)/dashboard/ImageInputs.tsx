"use client";

// Image boxes for the dashboard forms: upload from your computer, or paste a link.
// They fill an ordinary form field, so saving works exactly as before.

import { useRef, useState } from "react";
import { ImagePlus, LoaderCircle, X } from "lucide-react";
import { ACCEPT, MAX_IMAGE_MB, uploadImage } from "@/lib/upload";
import { inputClass } from "./ui";

const uploadButton =
  "flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium ring-1 ring-stone-300 hover:bg-stone-100 disabled:opacity-50 dark:ring-stone-700 dark:hover:bg-stone-800";

function UploadButton({ multiple, busy, onFiles }: { multiple?: boolean; busy: boolean; onFiles: (files: File[]) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <button type="button" disabled={busy} onClick={() => ref.current?.click()} className={uploadButton}>
        {busy ? <LoaderCircle aria-hidden className="h-4 w-4 animate-spin" /> : <ImagePlus aria-hidden className="h-4 w-4" />}
        {busy ? "Uploading…" : multiple ? "Upload images" : "Upload image"}
      </button>
      <input
        ref={ref}
        type="file"
        accept={ACCEPT}
        multiple={multiple}
        hidden
        onChange={(e) => {
          onFiles(Array.from(e.target.files ?? []));
          e.target.value = ""; // allow choosing the same file again
        }}
      />
    </>
  );
}

// One image (thumbnail, profile photo, home photo)
export function ImageInput({
  id,
  name,
  userId,
  defaultValue,
  invalid,
}: {
  id: string;
  name: string;
  userId: string;
  defaultValue?: string | null;
  invalid?: boolean;
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  async function upload(files: File[]) {
    if (!files[0]) return;
    setBusy(true);
    setProblem(null);
    try {
      setValue(await uploadImage(files[0], userId));
    } catch (e) {
      setProblem((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-16 w-24 shrink-0 rounded-md bg-stone-100 object-cover dark:bg-stone-800" />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex gap-2">
            <UploadButton busy={busy} onFiles={upload} />
            {value && (
              <button type="button" onClick={() => setValue("")} className={uploadButton} aria-label="Remove image">
                <X aria-hidden className="h-4 w-4" />
              </button>
            )}
          </div>
          <input
            id={id}
            name={name}
            type="url"
            placeholder="…or paste an image link (https://…)"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-invalid={invalid}
            className={`${inputClass} ${invalid ? "!border-red-500" : ""}`}
          />
        </div>
      </div>
      <p className="text-xs text-stone-500 dark:text-stone-400">JPG, PNG, WebP or GIF, up to {MAX_IMAGE_MB} MB.</p>
      {problem && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{problem}</p>}
    </div>
  );
}

// Several images (gallery, creative process): one link per line in the form
export function ImageListInput({
  id,
  name,
  userId,
  defaultValue = [],
  invalid,
}: {
  id: string;
  name: string;
  userId: string;
  defaultValue?: string[];
  invalid?: boolean;
}) {
  const [text, setText] = useState(defaultValue.join("\n"));
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const links = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  async function upload(files: File[]) {
    if (files.length === 0) return;
    setBusy(true);
    setProblem(null);
    const added: string[] = [];
    for (const file of files) {
      try {
        added.push(await uploadImage(file, userId));
      } catch (e) {
        setProblem((e as Error).message);
      }
    }
    setText((t) => [...t.split(/\r?\n/).map((l) => l.trim()).filter(Boolean), ...added].join("\n"));
    setBusy(false);
  }

  const remove = (link: string) => setText(links.filter((l) => l !== link).join("\n"));

  return (
    <div className="flex flex-col gap-2">
      {links.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {links.map((link) => (
            <li key={link} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={link} alt="" className="h-16 w-24 rounded-md bg-stone-100 object-cover dark:bg-stone-800" />
              <button
                type="button"
                onClick={() => remove(link)}
                aria-label="Remove this image"
                className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-white shadow dark:bg-stone-100 dark:text-stone-900"
              >
                <X aria-hidden className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div>
        <UploadButton multiple busy={busy} onFiles={upload} />
      </div>
      <textarea
        id={id}
        name={name}
        rows={3}
        placeholder="…or paste image links, one per line"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-invalid={invalid}
        className={`${inputClass} ${invalid ? "!border-red-500" : ""}`}
      />
      <p className="text-xs text-stone-500 dark:text-stone-400">
        You can pick several images at once. JPG, PNG, WebP or GIF, up to {MAX_IMAGE_MB} MB each.
      </p>
      {problem && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{problem}</p>}
    </div>
  );
}
