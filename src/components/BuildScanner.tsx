import { useEffect, useRef, useState } from 'react';
import Tesseract from 'tesseract.js';
import { getScanColumns, hasRecognizedFields, parseEchoLines } from '../buildScan';
import type { BuildScanResult } from '../buildScan';
import { loadEchoTemplates, loadScannerImage, matchEchoTemplate } from '../scannerTemplates';

interface BuildScannerProps {
  onComplete: (result: BuildScanResult) => boolean;
  onClose: () => void;
}

type Stage = 'idle' | 'preparing' | 'reading' | 'matching' | 'applying';

export default function BuildScanner({ onComplete, onClose }: BuildScannerProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jobRef = useRef(0);
  const workerRef = useRef<Tesseract.Worker | null>(null);
  const isScanning = stage !== 'idle';

  useEffect(() => () => {
    jobRef.current += 1;
    const worker = workerRef.current;
    workerRef.current = null;
    if (worker) void worker.terminate().catch(() => undefined);
  }, []);

  const close = () => {
    jobRef.current += 1;
    const worker = workerRef.current;
    workerRef.current = null;
    if (worker) void worker.terminate().catch(() => undefined);
    onClose();
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || isScanning) return;
    const job = ++jobRef.current;
    const active = () => jobRef.current === job;
    setStage('preparing');
    setProgress(0);
    setError(null);
    let worker: Tesseract.Worker | null = null;
    let installedWorker = false;
    try {
      const imageUrl = URL.createObjectURL(file);
      let image: HTMLImageElement;
      try { image = await loadScannerImage(imageUrl); }
      finally { URL.revokeObjectURL(imageUrl); }
      if (!active()) return;

      const cropHeight = Math.floor(image.height * 0.30);
      const cropY = image.height - cropHeight;
      const canvas = document.createElement('canvas');
      const scale = 0.5;
      canvas.width = image.width * scale;
      canvas.height = cropHeight * scale;
      const context = canvas.getContext('2d');
      if (!context || !canvas.width || !canvas.height) throw new Error('Image preparation failed');
      context.drawImage(image, 0, cropY, image.width, cropHeight, 0, 0, canvas.width, canvas.height);
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < imageData.data.length; i += 4) {
        imageData.data[i] = 255 - imageData.data[i];
        imageData.data[i + 1] = 255 - imageData.data[i + 1];
        imageData.data[i + 2] = 255 - imageData.data[i + 2];
      }
      context.putImageData(imageData, 0, 0);
      setStage('reading');
      worker = await Tesseract.createWorker('eng', 1, {
        logger: message => {
          if (active() && message.status === 'recognizing text') {
            setProgress(Math.round(message.progress * 100));
          }
        },
      });
      if (!active()) return;
      workerRef.current = worker;
      installedWorker = true;
      const result = await worker.recognize(canvas.toDataURL('image/png'), {}, { text: true, blocks: true });
      if (!active()) return;
      setStage('matching');
      const words = result.data.words?.length ? result.data.words : result.data.lines?.flatMap(line => line.words) || [];
      const columns = getScanColumns(words, canvas.width);
      const templates = await loadEchoTemplates();
      if (!active()) return;

      const echoes = columns.map((lines, index) => {
        const expectedCost = index === 0 ? 4 : index < 3 ? 3 : 1;
        const patch = parseEchoLines(lines, index, expectedCost);
        // Keep the existing icon crop, pixel comparison, and threshold.
        const sliceWidth = image.width / 5;
        const iconSize = Math.floor(sliceWidth * 0.25);
        const iconX = index * sliceWidth + Math.floor(sliceWidth * 0.05);
        const iconY = cropY + Math.floor(cropHeight * 0.05);
        const iconCanvas = document.createElement('canvas');
        iconCanvas.width = iconCanvas.height = 16;
        const iconContext = iconCanvas.getContext('2d');
        if (iconContext && iconSize > 0) {
          iconContext.drawImage(image, iconX, iconY, iconSize, iconSize, 0, 0, 16, 16);
          const echoId = matchEchoTemplate(iconContext.getImageData(0, 0, 16, 16).data, templates, expectedCost);
          if (echoId) patch.echoId = echoId;
        }
        return patch;
      }).filter(hasRecognizedFields);
      if (!active()) return;
      if (!echoes.length) {
        setError('No usable data recognized. Your build was kept. Try a clearer official build screenshot.');
        return;
      }
      setStage('applying');
      if (!onComplete({ echoes })) {
        setError('No usable data recognized for your current Echo slots. Your build was kept. Try a clearer screenshot.');
      }
    } catch {
      if (active()) setError('The image could not be scanned. Your build was kept. Try again with a clear official build screenshot.');
    } finally {
      if (worker && (!installedWorker || workerRef.current === worker)) {
        if (workerRef.current === worker) workerRef.current = null;
        await worker.terminate().catch(() => undefined);
      }
      if (active()) {
        setStage('idle');
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };

  const status = stage === 'preparing' ? 'Preparing image…' : stage === 'reading'
    ? `Reading text: ${progress}%. Matching and application follow.`
    : stage === 'matching' ? 'Interpreting stats and matching Echo icons…'
    : stage === 'applying' ? 'Applying recognized fields…' : 'Choose an official build screenshot.';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <section role="dialog" aria-modal="true" aria-labelledby="scanner-title" aria-describedby="scanner-description" className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/70">
          <h2 id="scanner-title" className="text-lg font-bold text-white">Import Build</h2>
          <button type="button" onClick={close} aria-label="Close scanner" className="text-slate-300 p-2">✕</button>
        </div>
        <div className="p-8 flex flex-col items-center text-center gap-4">
          <p id="scanner-description" className="text-sm text-slate-400">Recognized fields are applied to the matching Echo slots. Unrecognized values are kept for you to review.</p>
          <input aria-label="Build screenshot" type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} disabled={isScanning} className="sr-only" />
          <p role="status" aria-live="polite" className="text-sm text-slate-300">{status}</p>
          {stage === 'reading' && <progress aria-label="Text recognition" value={progress} max={100} className="w-full" />}
          <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isScanning} className="px-6 py-3 rounded-md text-sm font-bold w-full bg-indigo-600 text-white disabled:bg-slate-700 disabled:cursor-wait">{isScanning ? 'Scanning…' : 'Select Image'}</button>
          {isScanning && <button type="button" onClick={close} className="text-slate-300 underline">Cancel scan</button>}
          {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        </div>
      </section>
    </div>
  );
}
