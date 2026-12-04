"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ImageUp, LoaderCircle, Search } from "lucide-react";
import { compressImage } from "./compressImage";
import { input, primaryBtn, sizeText, smallBtn, thumb } from "./ui";

const API = "/api/admin/media";

async function api(url, options) {
  const res = await fetch(url, options);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || `Request failed (${res.status})`);
  return body;
}

const MAX_INPUT_BYTES = 40 * 1024 * 1024; // what may be picked, before compression
const MAX_BYTES = 4 * 1024 * 1024; // what the server accepts

const readableSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/** Picks one of the uploaded pictures, or uploads a new one. */
export default function MediaBrowser({ onSelect }) {
  const [files, setFiles] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [query, setQuery] = useState("");
  const picker = useRef(null);

  const load = useCallback(async () => {
    try {
      setFiles((await api(API)).files);
    } catch (e) {
      setError(e.message);
      setFiles([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function upload(list) {
    setError("");
    setNote("");
    const added = [];
    let done = 0;
    let pickedBytes = 0;
    let storedBytes = 0;
    for (const file of list) {
      setBusy(`Uploading ${++done} of ${list.length}`);
      try {
        if (file.size > MAX_INPUT_BYTES) throw new Error("Image is larger than 40 MB.");
        const ready = await compressImage(file);
        if (ready.size > MAX_BYTES) throw new Error("Image is larger than 4 MB even after compression.");
        const body = new FormData();
        body.append("file", ready);
        added.push((await api(API, { method: "POST", body })).file);
        pickedBytes += file.size;
        storedBytes += ready.size;
      } catch (e) {
        setError(`${file.name}: ${e.message}`);
      }
    }
    setBusy("");
    const saved = storedBytes < pickedBytes ? `Compressed from ${readableSize(pickedBytes)} to ${readableSize(storedBytes)}` : "";
    setNote(saved);
    // Shown straight away; ImageKit's own list can take a few seconds to catch up.
    setFiles((current) => [...added.reverse(), ...(current || [])]);
    // The window closes after a single upload, so the saving is handed to the field to show.
    if (list.length === 1 && added[0]) onSelect(added[0].url, saved);
  }

  const shown = (files || []).filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-56 flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by file name"
            aria-label="Search images"
            className={`${input} pl-10`}
          />
        </label>
        <button type="button" className={primaryBtn} disabled={Boolean(busy)} onClick={() => picker.current.click()}>
          {busy ? <LoaderCircle size={18} className="animate-spin" /> : <ImageUp size={18} />}
          {busy || "Upload images"}
        </button>
        <input
          ref={picker}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          className="hidden"
          onChange={(e) => {
            const list = Array.from(e.target.files || []);
            e.target.value = "";
            if (list.length) upload(list);
          }}
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-base font-medium text-red-700">
          {error}
        </p>
      )}

      {note && (
        <p role="status" className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-base font-medium text-emerald-800">
          {note}
        </p>
      )}

      {files === null ? (
        <p className="py-16 text-center text-slate-500">Loading images...</p>
      ) : shown.length === 0 ? (
        <p className="py-16 text-center text-slate-500">No images found.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 items-start gap-2 sm:grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] sm:gap-3">
          {shown.map((f) => (
            <li key={f.id || f.url} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => onSelect(f.url)}
                className="block w-full bg-[conic-gradient(#e2e8f0_25%,#fff_0_50%,#e2e8f0_0_75%,#fff_0)] bg-[length:18px_18px] transition hover:opacity-80"
                title="Use this image"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(f.url)} alt={f.name} loading="lazy" width={f.width} height={f.height} className="h-auto w-full" />
              </button>
              <p className="truncate px-2 pt-2 text-sm sm:px-3 font-medium text-slate-600" title={f.name}>
                {f.name}
              </p>
              <p className="px-2 text-xs text-slate-500 sm:px-3">{sizeText(f.width, f.height)}</p>
              <div className="px-2 pb-2 pt-2 sm:px-3 sm:pb-3">
                <button type="button" className={smallBtn} onClick={() => onSelect(f.url)}>
                  Select
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
