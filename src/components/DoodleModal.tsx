import React, { useRef, useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  RotateCcw, 
  Trash2, 
  Send, 
  Check, 
  Eraser, 
  Brush,
  Download
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSound } from '../utils/audio';

interface DoodleModalProps {
  onSendDoodle: (dataUrl: string, asSticker?: boolean) => void;
  onClose: () => void;
  soundEnabled?: boolean;
}

const PASTEL_PALETTE = [
  { name: 'Berry Pink', color: '#f43f5e' },
  { name: 'Pastel Rose', color: '#f472b6' },
  { name: 'Peach', color: '#fb923c' },
  { name: 'Honey Yellow', color: '#facc15' },
  { name: 'Matcha Mint', color: '#34d399' },
  { name: 'Sky Blue', color: '#38bdf8' },
  { name: 'Lavender', color: '#a855f7' },
  { name: 'Lilac', color: '#c084fc' },
  { name: 'Cozy Brown', color: '#78350f' },
  { name: 'Soft Dark', color: '#374151' },
  { name: 'Pure White', color: '#ffffff' },
];

const BRUSH_SIZES = [
  { label: 'Fine Pen', size: 3 },
  { label: 'Marker', size: 7 },
  { label: 'Crayon', size: 14 },
  { label: 'Highlighter', size: 24 },
];

export const DoodleModal: React.FC<DoodleModalProps> = ({
  onSendDoodle,
  onClose,
  soundEnabled = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState<string>('#f472b6');
  const [brushSize, setBrushSize] = useState<number>(7);
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [history, setHistory] = useState<ImageData[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill with soft transparent/white pastel paper
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Save initial state to history
    const initial = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory([initial]);
  }, []);

  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    } else {
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const { x, y } = getCanvasCoords(e);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = isEraser ? '#ffffff' : color;

    if (soundEnabled) {
      playSound('doodle');
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCanvasCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.closePath();
    // Record step in history
    const state = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => [...prev.slice(-15), state]);
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const newHistory = history.slice(0, -1);
    const prevState = newHistory[newHistory.length - 1];
    ctx.putImageData(prevState, 0, 0);
    setHistory(newHistory);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const state = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory([state]);
  };

  const handleSend = (asSticker = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    onSendDoodle(dataUrl, asSticker);

    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#f472b6', '#fed7aa', '#c7d2fe', '#86efac'],
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div 
        id="doodle-canvas-modal"
        className="w-full max-w-lg bg-white/95 dark:bg-[#201a30] rounded-3xl border border-pink-200 dark:border-purple-800 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 dark:border-purple-900/60 flex items-center justify-between bg-pink-50/50 dark:bg-purple-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-amber-200 dark:bg-amber-900 flex items-center justify-center text-lg shadow-xs">
              🎨
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-gray-800 dark:text-pink-100">
                Pastel Doodle Canvas
              </h3>
              <p className="text-xs text-pink-500 dark:text-purple-300">
                Draw cute sketches or hand-crafted stickers
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleUndo}
              disabled={history.length <= 1}
              title="Undo stroke"
              className="p-1.5 rounded-xl text-gray-500 dark:text-purple-300 hover:bg-pink-100 dark:hover:bg-purple-900/50 disabled:opacity-40"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={handleClear}
              title="Clear canvas"
              className="p-1.5 rounded-xl text-gray-500 dark:text-purple-300 hover:bg-rose-100 dark:hover:bg-rose-950/60 hover:text-rose-600"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-purple-200 hover:bg-pink-100 dark:hover:bg-purple-900/50 ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="p-4 flex justify-center bg-[#faf7f5] dark:bg-[#181324]">
          <div className="p-2 rounded-3xl bg-white shadow-md border-2 border-pink-200 dark:border-purple-800/80">
            <canvas
              ref={canvasRef}
              width={360}
              height={260}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="rounded-2xl cursor-crosshair touch-none bg-white block"
            />
          </div>
        </div>

        {/* Controls Toolbar */}
        <div className="p-3 border-t border-pink-100 dark:border-purple-900/50 space-y-3 bg-pink-50/30 dark:bg-purple-950/30">
          {/* Color Palette */}
          <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1 no-scrollbar">
            <div className="flex items-center gap-1.5">
              {PASTEL_PALETTE.map((p) => {
                const isSelected = !isEraser && color === p.color;
                return (
                  <button
                    key={p.color}
                    onClick={() => {
                      setColor(p.color);
                      setIsEraser(false);
                    }}
                    title={p.name}
                    className={`
                      w-6 h-6 rounded-full border-2 transition-transform hover:scale-115
                      ${isSelected ? 'scale-120 border-pink-600 ring-2 ring-pink-300 shadow-xs' : 'border-white shadow-2xs'}
                    `}
                    style={{ backgroundColor: p.color }}
                  />
                );
              })}
            </div>

            {/* Eraser Tool */}
            <button
              onClick={() => setIsEraser(!isEraser)}
              className={`
                p-2 rounded-xl border transition-all flex items-center gap-1 text-xs font-semibold
                ${isEraser 
                  ? 'bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-100 border-rose-400' 
                  : 'bg-white dark:bg-purple-950/60 text-gray-600 dark:text-purple-300 border-pink-200 dark:border-purple-800'}
              `}
              title="Eraser"
            >
              <Eraser className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Brush Sizes */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-bold text-gray-600 dark:text-purple-300">
              Brush Thickness:
            </span>
            <div className="flex items-center gap-1.5">
              {BRUSH_SIZES.map((b) => (
                <button
                  key={b.size}
                  onClick={() => setBrushSize(b.size)}
                  className={`
                    px-2.5 py-1 rounded-full text-xs font-semibold transition
                    ${brushSize === b.size 
                      ? 'bg-pink-300 dark:bg-purple-800 text-pink-950 dark:text-pink-100 shadow-xs' 
                      : 'bg-white/80 dark:bg-purple-950/40 text-gray-600 dark:text-purple-300'}
                  `}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-pink-100 dark:border-purple-900/60 flex items-center justify-end gap-2 bg-pink-50/50 dark:bg-purple-950/40">
          <button
            onClick={() => handleSend(true)}
            className="flex items-center gap-1 px-4 py-2 rounded-2xl text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 hover:bg-amber-200 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Save as Sticker 🧸</span>
          </button>

          <button
            id="btn-send-doodle-chat"
            onClick={() => handleSend(false)}
            className="flex items-center gap-1.5 px-5 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-md hover:scale-102 transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send to Chat 🌸</span>
          </button>
        </div>
      </div>
    </div>
  );
};
