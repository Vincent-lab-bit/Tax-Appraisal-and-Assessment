import { useState, useRef, useEffect } from 'react';
import { X, MapPin, Trash2, Save, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface MapDrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (boundaries: any) => void;
}

export function MapDrawModal({ isOpen, onClose, onSave }: MapDrawModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [zoom, setZoom] = useState(1);
  const [boundaries, setBoundaries] = useState({
    north: '',
    south: '',
    east: '',
    west: ''
  });

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw satellite/terrain style background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#d4e7d4');
      gradient.addColorStop(0.3, '#c8ddb8');
      gradient.addColorStop(0.6, '#b8d4a8');
      gradient.addColorStop(1, '#a8c898');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw terrain patterns (fields/agriculture)
      drawTerrain(ctx, canvas.width, canvas.height);

      // Draw road network
      drawRoads(ctx, canvas.width, canvas.height);

      // Draw landmarks
      drawLandmarks(ctx, canvas.width, canvas.height);

      // Draw waterways
      drawWaterways(ctx, canvas.width, canvas.height);

      // Draw grid overlay (GPS coordinates style)
      drawGPSGrid(ctx, canvas.width, canvas.height);

      // Draw scale bar
      drawScaleBar(ctx, 20, canvas.height - 40);

      // Draw location marker (center on Magarao)
      drawLocationMarker(ctx, canvas.width / 2, canvas.height / 2);

      // Draw map info
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.fillRect(10, 10, 280, 80);
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, 280, 80);
      
      ctx.fillStyle = '#16a34a';
      ctx.font = 'bold 16px Arial';
      ctx.fillText('📍 Magarao, Camarines Sur', 20, 30);
      ctx.font = '12px Arial';
      ctx.fillStyle = '#666';
      ctx.fillText('Latitude: 13.6667° N', 20, 50);
      ctx.fillText('Longitude: 123.1667° E', 20, 68);

      // Draw compass rose
      drawCompassRose(ctx, canvas.width - 60, 60);

      // Redraw existing points
      if (points.length > 0) {
        drawPolygon(ctx);
      }

      // Draw instruction overlay
      if (points.length === 0) {
        ctx.fillStyle = 'rgba(22, 163, 74, 0.9)';
        ctx.fillRect(canvas.width / 2 - 150, canvas.height - 100, 300, 50);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Click on the map to mark boundary points', canvas.width / 2, canvas.height - 70);
      }
    }
  }, [isOpen, points, zoom]);

  const drawTerrain = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Agricultural fields pattern
    ctx.strokeStyle = 'rgba(100, 140, 80, 0.3)';
    ctx.lineWidth = 1;
    
    // Horizontal field lines
    for (let i = 0; i < height; i += 80) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i + 20);
      ctx.stroke();
    }

    // Add random field patches
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = 40 + Math.random() * 60;
      
      ctx.fillStyle = `rgba(${100 + Math.random() * 50}, ${130 + Math.random() * 30}, ${80 + Math.random() * 40}, 0.2)`;
      ctx.fillRect(x, y, size, size);
    }
  };

  const drawRoads = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Main provincial road (horizontal)
    ctx.strokeStyle = '#f5a623';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.4);
    ctx.lineTo(width, height * 0.4);
    ctx.stroke();
    
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.setLineDash([20, 10]);
    ctx.beginPath();
    ctx.moveTo(0, height * 0.4);
    ctx.lineTo(width, height * 0.4);
    ctx.stroke();
    ctx.setLineDash([]);

    // Municipal road (vertical)
    ctx.strokeStyle = '#f5a623';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(width * 0.5, 0);
    ctx.lineTo(width * 0.5, height);
    ctx.stroke();

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.setLineDash([15, 8]);
    ctx.beginPath();
    ctx.moveTo(width * 0.5, 0);
    ctx.lineTo(width * 0.5, height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Secondary roads
    const secondaryRoads = [
      { x1: 0, y1: height * 0.65, x2: width, y2: height * 0.65 },
      { x1: width * 0.25, y1: 0, x2: width * 0.25, y2: height },
      { x1: width * 0.75, y1: 0, x2: width * 0.75, y2: height },
    ];

    ctx.strokeStyle = '#daa520';
    ctx.lineWidth = 4;
    secondaryRoads.forEach(road => {
      ctx.beginPath();
      ctx.moveTo(road.x1, road.y1);
      ctx.lineTo(road.x2, road.y2);
      ctx.stroke();
    });

    // Road labels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = 'bold 11px Arial';
    ctx.textAlign = 'center';
    
    // Provincial Road label
    ctx.fillRect(width * 0.5 - 60, height * 0.4 - 20, 120, 18);
    ctx.fillStyle = '#666';
    ctx.fillText('Provincial Road', width * 0.5, height * 0.4 - 7);
  };

  const drawWaterways = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // River/Creek
    ctx.strokeStyle = '#4a90e2';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.2);
    ctx.quadraticCurveTo(width * 0.3, height * 0.25, width * 0.5, height * 0.2);
    ctx.quadraticCurveTo(width * 0.7, height * 0.15, width, height * 0.18);
    ctx.stroke();

    // Water highlight
    ctx.strokeStyle = '#6bb0f5';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.2 - 3);
    ctx.quadraticCurveTo(width * 0.3, height * 0.25 - 3, width * 0.5, height * 0.2 - 3);
    ctx.quadraticCurveTo(width * 0.7, height * 0.15 - 3, width, height * 0.18 - 3);
    ctx.stroke();

    // Creek label
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(width * 0.4, height * 0.2 - 25, 80, 16);
    ctx.fillStyle = '#4a90e2';
    ctx.font = 'italic 11px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Magarao Creek', width * 0.4 + 40, height * 0.2 - 12);
  };

  const drawLandmarks = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const landmarks = [
      { x: width * 0.3, y: height * 0.5, name: 'Municipal Hall', icon: '🏛️' },
      { x: width * 0.6, y: height * 0.55, name: 'Public Market', icon: '🏪' },
      { x: width * 0.4, y: height * 0.7, name: 'Church', icon: '⛪' },
      { x: width * 0.7, y: height * 0.35, name: 'School', icon: '🏫' },
      { x: width * 0.2, y: height * 0.8, name: 'Barangay Hall', icon: '🏢' },
    ];

    landmarks.forEach(landmark => {
      // Icon background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.beginPath();
      ctx.arc(landmark.x, landmark.y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Icon
      ctx.font = '20px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(landmark.icon, landmark.x, landmark.y + 7);

      // Label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      const textWidth = ctx.measureText(landmark.name).width;
      ctx.fillRect(landmark.x - textWidth / 2 - 4, landmark.y + 18, textWidth + 8, 16);
      ctx.fillStyle = '#333';
      ctx.font = '10px Arial';
      ctx.fillText(landmark.name, landmark.x, landmark.y + 30);
    });
  };

  const drawGPSGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    
    // Vertical lines
    for (let i = 0; i < width; i += 100) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    
    // Horizontal lines
    for (let i = 0; i < height; i += 100) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    // Coordinate labels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '9px monospace';
    for (let i = 0; i < width; i += 200) {
      ctx.fillText(`${(123.1667 + i / 10000).toFixed(4)}°E`, i + 5, height - 5);
    }
  };

  const drawScaleBar = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    const barWidth = 100;
    
    // Background
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(x, y, barWidth + 60, 30);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, barWidth + 60, 30);

    // Scale bar
    ctx.fillStyle = '#333';
    ctx.fillRect(x + 10, y + 8, barWidth / 2, 8);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + 10 + barWidth / 2, y + 8, barWidth / 2, 8);
    
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 10, y + 8, barWidth, 8);

    // Labels
    ctx.fillStyle = '#333';
    ctx.font = '10px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('0', x + 10, y + 26);
    ctx.textAlign = 'center';
    ctx.fillText('50m', x + 10 + barWidth / 2, y + 26);
    ctx.textAlign = 'right';
    ctx.fillText('100m', x + 10 + barWidth, y + 26);
  };

  const drawLocationMarker = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Pulsing circle
    ctx.fillStyle = 'rgba(22, 163, 74, 0.2)';
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(22, 163, 74, 0.4)';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawCompassRose = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    const size = 40;
    
    // Background circle
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.arc(x, y, size + 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Border circle
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.stroke();

    // North arrow
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.lineTo(x - 8, y - size + 15);
    ctx.lineTo(x + 8, y - size + 15);
    ctx.closePath();
    ctx.fill();

    // South arrow
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(x, y + size);
    ctx.lineTo(x - 8, y + size - 15);
    ctx.lineTo(x + 8, y + size - 15);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#666';
    ctx.stroke();

    // East/West markers
    ctx.fillStyle = '#666';
    ctx.beginPath();
    ctx.arc(x + size - 5, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x - size + 5, y, 4, 0, Math.PI * 2);
    ctx.fill();

    // Labels
    ctx.fillStyle = '#dc2626';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('N', x, y - size - 10);
    ctx.fillStyle = '#666';
    ctx.fillText('S', x, y + size + 18);
    ctx.fillText('E', x + size + 15, y + 5);
    ctx.fillText('W', x - size - 15, y + 5);
  };

  const drawPolygon = (ctx: CanvasRenderingContext2D) => {
    if (points.length < 2) return;

    // Draw lines
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    if (points.length > 2) {
      ctx.lineTo(points[0].x, points[0].y); // Close the polygon
    }
    ctx.stroke();

    // Fill semi-transparent
    if (points.length > 2) {
      ctx.fillStyle = 'rgba(22, 163, 74, 0.1)';
      ctx.fill();
    }

    // Draw points
    points.forEach((point, index) => {
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.fillStyle = '#16a34a';
      ctx.font = 'bold 12px Arial';
      ctx.fillText(`${index + 1}`, point.x + 12, point.y - 12);
    });
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPoints([...points, { x, y }]);

    // Auto-generate boundary descriptions
    if (points.length === 0) {
      setBoundaries(prev => ({ ...prev, north: 'First boundary point' }));
    } else if (points.length === 1) {
      setBoundaries(prev => ({ ...prev, east: 'Second boundary point' }));
    } else if (points.length === 2) {
      setBoundaries(prev => ({ ...prev, south: 'Third boundary point' }));
    } else if (points.length === 3) {
      setBoundaries(prev => ({ ...prev, west: 'Fourth boundary point' }));
    }
  };

  const handleClear = () => {
    setPoints([]);
    setBoundaries({ north: '', south: '', east: '', west: '' });
  };

  const handleSave = () => {
    if (points.length < 3) {
      alert('Please mark at least 3 boundary points to define the property area.');
      return;
    }

    // Calculate area (simplified polygon area calculation)
    let area = 0;
    for (let i = 0; i < points.length; i++) {
      const j = (i + 1) % points.length;
      area += points[i].x * points[j].y;
      area -= points[j].x * points[i].y;
    }
    area = Math.abs(area / 2);

    onSave({
      points,
      boundaries,
      estimatedArea: Math.round(area / 10) // Convert canvas units to approximate sqm
    });

    alert(`Boundary saved!\n\nPoints marked: ${points.length}\nEstimated area: ~${Math.round(area / 10)} sqm\n\nBoundary descriptions have been updated.`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-green-600 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6" />
            <div>
              <h2 className="text-2xl">Draw Property Boundaries</h2>
              <p className="text-green-100 text-sm">Click on the map to mark boundary points</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-green-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-2">📍 GPS Map Drawing Tool</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• <strong>Satellite view of Magarao municipality</strong> with roads, landmarks, and waterways</li>
              <li>• Click on the map to mark each boundary corner point of your property</li>
              <li>• Mark at least 3-4 points to outline the property boundary</li>
              <li>• The system will automatically connect points and calculate the area</li>
              <li>• Use landmarks and roads as reference points for accuracy</li>
              <li>• Click "Clear" to start over, "Save Boundary" when complete</li>
            </ul>
          </div>

          {/* Canvas Map */}
          <div className="border-4 border-green-600 rounded-lg overflow-hidden shadow-lg">
            <canvas
              ref={canvasRef}
              width={900}
              height={600}
              onClick={handleCanvasClick}
              className="cursor-crosshair bg-white"
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </div>

          {/* Map Legend */}
          <div className="bg-white border-2 border-gray-300 rounded-lg p-4">
            <h4 className="font-medium mb-3">Map Legend</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-1 bg-[#f5a623]"></div>
                <span>Main Road</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-1 bg-[#daa520]"></div>
                <span>Secondary Road</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-1 bg-[#4a90e2]"></div>
                <span>Waterway</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-600"></div>
                <span>Your Points</span>
              </div>
              <div className="flex items-center gap-2">
                <span>🏛️</span>
                <span>Municipal Hall</span>
              </div>
              <div className="flex items-center gap-2">
                <span>🏪</span>
                <span>Public Market</span>
              </div>
              <div className="flex items-center gap-2">
                <span>⛪</span>
                <span>Church</span>
              </div>
              <div className="flex items-center gap-2">
                <span>🏫</span>
                <span>School</span>
              </div>
            </div>
          </div>

          {/* Boundary Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium mb-3">Boundary Points Marked</h3>
              <div className="text-2xl font-bold text-green-600">{points.length}</div>
              {points.length > 0 && (
                <div className="mt-2 text-sm text-gray-600">
                  {points.length < 3 ? 'Mark at least 3 points' : '✓ Ready to save'}
                </div>
              )}
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium mb-3">Estimated Area</h3>
              <div className="text-2xl font-bold text-green-600">
                {points.length >= 3 ? `~${Math.round(Math.abs(points.reduce((area, point, i) => {
                  const j = (i + 1) % points.length;
                  return area + (point.x * points[j].y - points[j].x * point.y);
                }, 0)) / 20)} sqm` : '—'}
              </div>
              <div className="mt-2 text-sm text-gray-600">
                {points.length >= 3 ? 'Approximate calculation' : 'Mark boundary points first'}
              </div>
            </div>
          </div>

          {/* Boundary Descriptions */}
          <div>
            <h3 className="font-medium mb-4">Boundary Descriptions (Auto-generated)</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">North Boundary</label>
                <input
                  type="text"
                  value={boundaries.north}
                  onChange={(e) => setBoundaries({ ...boundaries, north: e.target.value })}
                  placeholder="e.g., Juan Dela Cruz Property"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">South Boundary</label>
                <input
                  type="text"
                  value={boundaries.south}
                  onChange={(e) => setBoundaries({ ...boundaries, south: e.target.value })}
                  placeholder="e.g., Provincial Road"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">East Boundary</label>
                <input
                  type="text"
                  value={boundaries.east}
                  onChange={(e) => setBoundaries({ ...boundaries, east: e.target.value })}
                  placeholder="e.g., Maria Santos Property"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">West Boundary</label>
                <input
                  type="text"
                  value={boundaries.west}
                  onChange={(e) => setBoundaries({ ...boundaries, west: e.target.value })}
                  placeholder="e.g., Creek"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleClear}
              className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear Map
            </button>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={points.length < 3}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  points.length < 3
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                <Save className="w-4 h-4" />
                Save Boundary
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}