
import React, { useState, useRef, useEffect, forwardRef } from 'react';
import { CanvasElement, TextElement, ShapeElement, ImageElement } from '../types';

interface CanvasProps {
  elements: CanvasElement[];
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (id: string, updates: Partial<CanvasElement>) => void;
}

const Canvas = forwardRef<HTMLDivElement, CanvasProps>(({ elements, selectedElementId, onSelectElement, onUpdateElement }, ref) => {
  const [draggingElement, setDraggingElement] = useState<{ id: string, offsetX: number, offsetY: number } | null>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  
  const handleMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onSelectElement(id);
    const element = elements.find(el => el.id === id);
    if (element && canvasWrapperRef.current) {
        const rect = canvasWrapperRef.current.getBoundingClientRect();
        setDraggingElement({
            id,
            offsetX: e.clientX - element.x - rect.left,
            offsetY: e.clientY - element.y - rect.top,
        });
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!draggingElement || !canvasWrapperRef.current) return;
    const rect = canvasWrapperRef.current.getBoundingClientRect();
    const newX = e.clientX - draggingElement.offsetX - rect.left;
    const newY = e.clientY - draggingElement.offsetY - rect.top;
    onUpdateElement(draggingElement.id, { x: newX, y: newY });
  };
  
  const handleMouseUp = () => {
    setDraggingElement(null);
  };

  useEffect(() => {
    if (draggingElement) {
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draggingElement]);


  const renderElement = (element: CanvasElement) => {
    const isSelected = element.id === selectedElementId;
    const style: React.CSSProperties = {
      position: 'absolute',
      top: element.y,
      left: element.x,
      width: element.width,
      height: element.height,
      cursor: draggingElement ? 'grabbing' : 'grab',
      outline: isSelected ? '2px solid #3b82f6' : 'none',
      outlineOffset: '4px',
    };

    const sharedProps = {
      key: element.id,
      style,
      onMouseDown: (e: React.MouseEvent) => handleMouseDown(e, element.id),
    };

    switch (element.type) {
      case 'text':
        const textElement = element as TextElement;
        return (
          <div {...sharedProps} style={{...style, color: textElement.color, fontSize: `${textElement.fontSize}px`, userSelect: 'none' }}>
            {textElement.content}
          </div>
        );
      case 'rect':
        const rectElement = element as ShapeElement;
        return (
          <div {...sharedProps} style={{ ...style, backgroundColor: rectElement.backgroundColor }} />
        );
      case 'circle':
        const circleElement = element as ShapeElement;
        return (
          <div {...sharedProps} style={{ ...style, backgroundColor: circleElement.backgroundColor, borderRadius: '50%' }} />
        );
      case 'image':
        const imageElement = element as ImageElement;
        return (
          <div {...sharedProps}>
            <img src={imageElement.src} alt="canvas element" style={{ width: '100%', height: '100%', pointerEvents: 'none' }} draggable="false" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div ref={canvasWrapperRef} className="w-full h-full">
        <div
        ref={ref}
        className="relative w-[800px] h-[600px] bg-gray-700 shadow-lg"
        style={{ margin: 'auto' }}
        >
        {elements.map(renderElement)}
        </div>
    </div>
  );
});

Canvas.displayName = "Canvas";
export default Canvas;
