import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Grid3x3, Download, Scissors, Sparkles } from "lucide-react";
import exampleImage from "./../assets/icon-library-example.png";

interface ExtractedIcon {
  id: string;
  dataUrl: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export function IconExtractor() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [gridRows, setGridRows] = useState(4);
  const [gridCols, setGridCols] = useState(4);
  const [extractedIcons, setExtractedIcons] = useState<ExtractedIcon[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [detectionMode, setDetectionMode] = useState<"grid" | "smart">("grid");
  const [padding, setPadding] = useState(5);
  const [includeText, setIncludeText] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Load example image on mount
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImage(img);
      setImageUrl(exampleImage);
    };
    img.src = exampleImage;
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setImage(img);
          setImageUrl(event.target?.result as string);
          setExtractedIcons([]);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const extractIconsGrid = () => {
    if (!image || !canvasRef.current) return;

    setIsExtracting(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const iconWidth = image.width / gridCols;
    const iconHeight = image.height / gridRows;
    const icons: ExtractedIcon[] = [];

    for (let row = 0; row < gridRows; row++) {
      for (let col = 0; col < gridCols; col++) {
        const x = col * iconWidth;
        const y = row * iconHeight;

        canvas.width = iconWidth;
        canvas.height = iconHeight;

        ctx.clearRect(0, 0, iconWidth, iconHeight);
        ctx.drawImage(
          image,
          x,
          y,
          iconWidth,
          iconHeight,
          0,
          0,
          iconWidth,
          iconHeight,
        );

        const dataUrl = canvas.toDataURL("image/png");
        icons.push({
          id: `icon-${row}-${col}`,
          dataUrl,
          x,
          y,
          width: iconWidth,
          height: iconHeight,
        });
      }
    }

    setExtractedIcons(icons);
    setIsExtracting(false);
  };

  const extractIconsSmart = () => {
    if (!image || !canvasRef.current) return;

    setIsExtracting(true);
    const canvas = canvasRef.current;
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.drawImage(image, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // Create a visited array
    const visited = new Array(canvas.width * canvas.height).fill(false);
    const icons: ExtractedIcon[] = [];

    // Helper function to check if pixel is not transparent and not background
    const isValidPixel = (x: number, y: number): boolean => {
      if (x < 0 || x >= canvas.width || y < 0 || y >= canvas.height)
        return false;
      const idx = (y * canvas.width + x) * 4;
      const alpha = data[idx + 3];

      // Check if pixel has sufficient alpha
      if (alpha < 50) return false;

      // Check if it's not a light background color (beige/cream)
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Skip very light colors that are likely background
      if (r > 230 && g > 220 && b > 200) return false;

      return true;
    };

    // Flood fill to find connected components with proximity grouping
    const floodFill = (
      startX: number,
      startY: number,
    ): { minX: number; minY: number; maxX: number; maxY: number } | null => {
      const stack: [number, number][] = [[startX, startY]];
      let minX = startX,
        maxX = startX,
        minY = startY,
        maxY = startY;
      let pixelCount = 0;

      while (stack.length > 0) {
        const [x, y] = stack.pop()!;
        const idx = y * canvas.width + x;

        if (visited[idx] || !isValidPixel(x, y)) continue;

        visited[idx] = true;
        pixelCount++;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);

        // Check 8 directions for better connectivity
        stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
        stack.push(
          [x + 1, y + 1],
          [x - 1, y - 1],
          [x + 1, y - 1],
          [x - 1, y + 1],
        );

        // Add proximity detection - check nearby pixels (within 15px) to connect separated elements
        const proximityRadius = 15;
        for (let dy = -proximityRadius; dy <= proximityRadius; dy += 5) {
          for (let dx = -proximityRadius; dx <= proximityRadius; dx += 5) {
            if (dx === 0 && dy === 0) continue;
            const nx = x + dx;
            const ny = y + dy;
            if (isValidPixel(nx, ny)) {
              const nidx = ny * canvas.width + nx;
              if (!visited[nidx]) {
                stack.push([nx, ny]);
              }
            }
          }
        }
      }

      // Filter out tiny regions (noise)
      const width = maxX - minX;
      const height = maxY - minY;
      if (pixelCount < 50 || width < 5 || height < 5) return null;
      if (width > canvas.width * 0.8 || height > canvas.height * 0.8)
        return null;

      return { minX, minY, maxX, maxY };
    };

    // Scan the image for icons
    for (let y = 0; y < canvas.height; y += 3) {
      for (let x = 0; x < canvas.width; x += 3) {
        const idx = y * canvas.width + x;
        if (!visited[idx] && isValidPixel(x, y)) {
          const bounds = floodFill(x, y);
          if (bounds) {
            icons.push({
              id: `icon-${icons.length}`,
              dataUrl: "",
              x: bounds.minX,
              y: bounds.minY,
              width: bounds.maxX - bounds.minX,
              height: bounds.maxY - bounds.minY,
            });
          }
        }
      }
    }

    // Merge nearby icons (for multi-part icons like star+heart+sparkles)
    const mergeDistance = 50;
    let merged = true;
    while (merged) {
      merged = false;
      for (let i = 0; i < icons.length; i++) {
        for (let j = i + 1; j < icons.length; j++) {
          const icon1 = icons[i];
          const icon2 = icons[j];

          // Calculate distance between icons
          const horizontalDistance = Math.min(
            Math.abs(icon1.x - (icon2.x + icon2.width)),
            Math.abs(icon2.x - (icon1.x + icon1.width)),
          );
          const verticalDistance = Math.min(
            Math.abs(icon1.y - (icon2.y + icon2.height)),
            Math.abs(icon2.y - (icon1.y + icon1.height)),
          );

          // Check if icons overlap or are very close
          const xOverlap =
            icon1.x < icon2.x + icon2.width && icon1.x + icon1.width > icon2.x;
          const yOverlap =
            icon1.y < icon2.y + icon2.height &&
            icon1.y + icon1.height > icon2.y;

          const shouldMerge =
            (xOverlap && verticalDistance < mergeDistance) ||
            (yOverlap && horizontalDistance < mergeDistance);

          if (shouldMerge) {
            // Merge icon2 into icon1
            const minX = Math.min(icon1.x, icon2.x);
            const minY = Math.min(icon1.y, icon2.y);
            const maxX = Math.max(icon1.x + icon1.width, icon2.x + icon2.width);
            const maxY = Math.max(
              icon1.y + icon1.height,
              icon2.y + icon2.height,
            );

            icon1.x = minX;
            icon1.y = minY;
            icon1.width = maxX - minX;
            icon1.height = maxY - minY;

            icons.splice(j, 1);
            merged = true;
            break;
          }
        }
        if (merged) break;
      }
    }

    // If not including text, try to remove text-like regions at the bottom of each icon
    if (!includeText) {
      icons.forEach((icon) => {
        // Analyze the bottom portion to detect text
        const textHeight = icon.height * 0.3; // Check bottom 30%
        const iconCanvas = document.createElement("canvas");
        iconCanvas.width = icon.width;
        iconCanvas.height = icon.height;
        const iconCtx = iconCanvas.getContext("2d");
        if (iconCtx) {
          iconCtx.drawImage(
            canvas,
            icon.x,
            icon.y,
            icon.width,
            icon.height,
            0,
            0,
            icon.width,
            icon.height,
          );
          const iconData = iconCtx.getImageData(0, 0, icon.width, icon.height);

          // Find the last row with significant content that isn't text-like
          let lastSignificantRow = icon.height;
          for (let y = icon.height - 1; y >= icon.height - textHeight; y--) {
            let pixelCount = 0;
            for (let x = 0; x < icon.width; x++) {
              const idx = (y * icon.width + x) * 4;
              const alpha = iconData.data[idx + 3];
              if (alpha > 50) pixelCount++;
            }
            // If this row has very little content, it might be text
            if (pixelCount < icon.width * 0.6) {
              lastSignificantRow = y;
            } else {
              break;
            }
          }

          // Adjust height if we found text
          if (lastSignificantRow < icon.height) {
            icon.height = lastSignificantRow;
          }
        }
      });
    }

    // Sort icons by position (top to bottom, left to right)
    icons.sort((a, b) => {
      const rowDiff = a.y - b.y;
      if (Math.abs(rowDiff) > 50) return rowDiff;
      return a.x - b.x;
    });

    // Extract the actual icon images
    icons.forEach((icon, index) => {
      // Add padding
      const minX = Math.max(0, icon.x - padding);
      const minY = Math.max(0, icon.y - padding);
      const maxX = Math.min(canvas.width, icon.x + icon.width + padding);
      const maxY = Math.min(canvas.height, icon.y + icon.height + padding);
      const width = maxX - minX;
      const height = maxY - minY;

      const iconCanvas = document.createElement("canvas");
      iconCanvas.width = width;
      iconCanvas.height = height;
      const iconCtx = iconCanvas.getContext("2d");
      if (iconCtx) {
        iconCtx.drawImage(
          canvas,
          minX,
          minY,
          width,
          height,
          0,
          0,
          width,
          height,
        );

        icon.id = `icon-${index + 1}`;
        icon.dataUrl = iconCanvas.toDataURL("image/png");
        icon.x = minX;
        icon.y = minY;
        icon.width = width;
        icon.height = height;
      }
    });

    setExtractedIcons(icons);
    setIsExtracting(false);
  };

  const handleExtract = () => {
    if (detectionMode === "smart") {
      extractIconsSmart();
    } else {
      extractIconsGrid();
    }
  };

  const downloadIcon = (icon: ExtractedIcon) => {
    const link = document.createElement("a");
    link.href = icon.dataUrl;
    link.download = `${icon.id}.png`;
    link.click();
  };

  const downloadAllIcons = () => {
    extractedIcons.forEach((icon, index) => {
      setTimeout(() => {
        downloadIcon(icon);
      }, index * 100);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">
      <div className="max-w-7xl mx-auto p-8">
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="mb-4 px-4 py-2 bg-orange-300 hover:bg-orange-400 rounded-full font-bold text-gray-800 transition-colors border-2 border-gray-700"
          >
            ← Back to Portfolio
          </button>
          <h1 className="text-3xl font-bold mb-2">Icon Library Extractor</h1>
          <p className="text-gray-600">
            Upload your icon library image and extract individual icons
            automatically or using a grid system.
          </p>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-5 h-5" />
              Upload Icon Library
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {imageUrl && (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
              <img
                src={imageUrl}
                alt="Icon library"
                className="max-w-full h-auto mx-auto"
                style={{ maxHeight: "400px" }}
              />
            </div>
          )}
        </div>

        {/* Extraction Configuration */}
        {image && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Extraction Settings</h2>

            {/* Detection Mode Toggle */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detection Mode
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setDetectionMode("smart")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                    detectionMode === "smart"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <Sparkles className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Smart Detection</div>
                    <div className="text-xs opacity-75">
                      Automatically detect icons
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => setDetectionMode("grid")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                    detectionMode === "grid"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <Grid3x3 className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Grid Mode</div>
                    <div className="text-xs opacity-75">
                      Use manual grid layout
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {detectionMode === "smart" ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Padding (pixels)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={padding}
                    onChange={(e) => setPadding(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Text Labels
                  </label>
                  <select
                    value={includeText ? "include" : "exclude"}
                    onChange={(e) =>
                      setIncludeText(e.target.value === "include")
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="include">Include Text</option>
                    <option value="exclude">Exclude Text</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={handleExtract}
                    disabled={isExtracting}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Sparkles className="w-5 h-5" />
                    {isExtracting ? "Detecting..." : "Auto-Detect Icons"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rows
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={gridRows}
                    onChange={(e) => setGridRows(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Columns
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={gridCols}
                    onChange={(e) => setGridCols(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    onClick={handleExtract}
                    disabled={isExtracting}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Scissors className="w-5 h-5" />
                    Extract Icons
                  </button>
                </div>
              </div>
            )}

            {detectionMode === "grid" && (
              <div className="text-sm text-gray-600">
                Total icons: {gridRows * gridCols} ({gridRows} × {gridCols})
              </div>
            )}
          </div>
        )}

        {/* Extracted Icons */}
        {extractedIcons.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">
                Extracted Icons ({extractedIcons.length})
              </h2>
              <button
                onClick={downloadAllIcons}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Download className="w-5 h-5" />
                Download All
              </button>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
              {extractedIcons.map((icon) => (
                <div
                  key={icon.id}
                  className="group relative aspect-square border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-500 transition-colors bg-white"
                >
                  <img
                    src={icon.dataUrl}
                    alt={icon.id}
                    className="w-full h-full object-contain p-2"
                  />
                  <button
                    onClick={() => downloadIcon(icon)}
                    className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Download className="w-6 h-6 text-white" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white text-xs p-1 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                    {icon.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hidden canvas for extraction */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
