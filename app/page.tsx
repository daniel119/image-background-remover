"use client";

import { useState, useCallback, useRef } from "react";

export default function Home() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("请上传图片文件（JPG、PNG 等）");
      return;
    }

    setError(null);
    setResult(null);
    setPreview(URL.createObjectURL(file));
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/remove-bg", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "处理失败");
      }

      const blob = await response.blob();
      setResult(URL.createObjectURL(blob));
    } catch (err: unknown) {
      setError((err as Error).message || "处理失败，请重试");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleReset = () => {
    setPreview(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">图片背景移除</h1>
          <p className="text-slate-500">上传图片，一键去除背景，免费快速</p>
        </div>

        {/* Upload Area */}
        {!preview && (
          <div
            className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-colors ${
              dragging
                ? "border-blue-400 bg-blue-50"
                : "border-slate-300 hover:border-blue-400 hover:bg-blue-50"
            }`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <div className="text-5xl mb-4">🖼️</div>
            <p className="text-slate-600 text-lg font-medium mb-1">点击或拖拽上传图片</p>
            <p className="text-slate-400 text-sm">支持 JPG、PNG、WEBP 格式</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        )}

        {/* Processing State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-slate-600">正在处理中，请稍候...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 text-center mt-4">
            {error}
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <div className="mt-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200">
                <p className="text-xs text-slate-400 text-center py-2 bg-slate-50">原图</p>
                <img src={preview!} alt="原图" className="w-full object-contain max-h-64" />
              </div>
              <div
                className="rounded-2xl overflow-hidden shadow-sm border border-slate-200"
                style={{ background: "repeating-conic-gradient(#e2e8f0 0% 25%, white 0% 50%) 0 0 / 20px 20px" }}
              >
                <p className="text-xs text-slate-400 text-center py-2 bg-white/70">处理结果</p>
                <img src={result} alt="处理结果" className="w-full object-contain max-h-64" />
              </div>
            </div>

            <div className="flex gap-4 mt-6 justify-center">
              <a
                href={result}
                download="background-removed.png"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-medium transition-colors"
              >
                下载图片
              </a>
              <button
                onClick={handleReset}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-8 py-3 rounded-xl font-medium transition-colors"
              >
                重新上传
              </button>
            </div>
          </div>
        )}

        {/* Preview without result yet */}
        {preview && !result && !loading && (
          <div className="mt-6 text-center">
            <img src={preview} alt="预览" className="max-h-64 mx-auto rounded-xl shadow-sm" />
            <button
              onClick={handleReset}
              className="mt-4 text-slate-400 hover:text-slate-600 text-sm underline"
            >
              重新选择
            </button>
          </div>
        )}

        <p className="text-center text-slate-400 text-xs mt-8">
          Powered by Remove.bg · 图片仅在内存中处理，不会被存储
        </p>
      </div>
    </main>
  );
}
