
import React, { useState, useCallback, useRef } from 'react';
// Fix: Import specific element types to ensure type safety in addElement.
import { CanvasElement, ImageElement, ShapeElement, TextElement } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';

const App: React.FC = () => {
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Fix: Refactored `addElement` to be type-safe by creating specific element types
  // within each case. This avoids unsafe type assertions and correctly handles
  // default values for different element properties.
  const addElement = useCallback((type: 'text' | 'rect' | 'circle' | 'image', data: Partial<CanvasElement> = {}) => {
    let newElement: CanvasElement;

    switch (type) {
      case 'text': {
        const textData = data as Partial<TextElement>;
        newElement = {
          id: crypto.randomUUID(),
          type: 'text',
          x: textData.x ?? 150,
          y: textData.y ?? 150,
          width: textData.width ?? 150,
          height: textData.height ?? 30,
          content: textData.content ?? 'Hello World',
          fontSize: textData.fontSize ?? 24,
          color: textData.color ?? '#ffffff',
        };
        break;
      }
      case 'rect': {
        const shapeData = data as Partial<ShapeElement>;
        newElement = {
          id: crypto.randomUUID(),
          type: 'rect',
          x: shapeData.x ?? 150,
          y: shapeData.y ?? 150,
          width: shapeData.width ?? 100,
          height: shapeData.height ?? 100,
          backgroundColor: shapeData.backgroundColor ?? '#3b82f6',
        };
        break;
      }
      case 'circle': {
        const shapeData = data as Partial<ShapeElement>;
        newElement = {
          id: crypto.randomUUID(),
          type: 'circle',
          x: shapeData.x ?? 150,
          y: shapeData.y ?? 150,
          width: shapeData.width ?? 100,
          height: shapeData.height ?? 100,
          backgroundColor: shapeData.backgroundColor ?? '#ef4444',
        };
        break;
      }
      case 'image': {
        const imageData = data as Partial<ImageElement>;
        if (!imageData.src) return;
        newElement = {
          id: crypto.randomUUID(),
          type: 'image',
          x: imageData.x ?? 150,
          y: imageData.y ?? 150,
          width: imageData.width ?? 200,
          height: imageData.height ?? 200,
          src: imageData.src,
        };
        break;
      }
      default:
        return;
    }
    setElements(prev => [...prev, newElement]);
    setSelectedElementId(newElement.id);
  }, []);

  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    setElements(prev => prev.map(el => (el.id === id ? { ...el, ...updates } : el)));
  }, []);

  const deleteElement = useCallback((id: string) => {
    setElements(prev => prev.filter(el => el.id !== id));
    setSelectedElementId(null);
  }, []);

  const selectedElement = elements.find(el => el.id === selectedElementId) || null;
  
  const deselectElement = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).id === 'canvas-bg') {
        setSelectedElementId(null);
    }
  }, []);

  return (
    <div className="flex flex-col h-screen font-sans">
      <Header canvasRef={canvasRef} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onAddElement={addElement} />
        <main className="flex-1 bg-gray-800 flex items-center justify-center overflow-auto p-4" id="canvas-bg" onClick={deselectElement}>
          <Canvas
            ref={canvasRef}
            elements={elements}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
            onUpdateElement={updateElement}
          />
        </main>
        <PropertiesPanel
          selectedElement={selectedElement}
          onUpdateElement={updateElement}
          onDeleteElement={deleteElement}
        />
      </div>
    </div>
  );
};

export default App;
