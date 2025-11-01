
import React, { ChangeEvent } from 'react';
import { CanvasElement, TextElement, ShapeElement } from '../types';

interface PropertiesPanelProps {
  selectedElement: CanvasElement | null;
  onUpdateElement: (id: string, updates: Partial<CanvasElement>) => void;
  onDeleteElement: (id: string) => void;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ selectedElement, onUpdateElement, onDeleteElement }) => {
  if (!selectedElement) {
    return (
      <aside className="w-64 bg-gray-900 p-4 border-l border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-300">Properties</h3>
        <p className="text-gray-500">Select an element to edit its properties.</p>
      </aside>
    );
  }

  const handleUpdate = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const updateValue = type === 'number' ? parseFloat(value) : value;
    onUpdateElement(selectedElement.id, { [name]: updateValue } as Partial<CanvasElement>);
  };

  const renderCommonProperties = () => (
    <>
      <PropertyInput label="X" name="x" value={selectedElement.x} onChange={handleUpdate} type="number" />
      <PropertyInput label="Y" name="y" value={selectedElement.y} onChange={handleUpdate} type="number" />
      <PropertyInput label="Width" name="width" value={selectedElement.width} onChange={handleUpdate} type="number" />
      <PropertyInput label="Height" name="height" value={selectedElement.height} onChange={handleUpdate} type="number" />
    </>
  );

  return (
    <aside className="w-64 bg-gray-900 p-4 border-l border-gray-700 flex flex-col">
      <h3 className="text-lg font-semibold mb-4 text-gray-300 capitalize">{selectedElement.type} Properties</h3>
      <div className="space-y-4 flex-1">
        {selectedElement.type === 'text' && (
          <>
            <PropertyTextarea
                label="Content"
                name="content"
                value={(selectedElement as TextElement).content}
                onChange={handleUpdate}
            />
            <PropertyInput
                label="Font Size"
                name="fontSize"
                type="number"
                value={(selectedElement as TextElement).fontSize}
                onChange={handleUpdate}
            />
            <PropertyInput
                label="Color"
                name="color"
                type="color"
                value={(selectedElement as TextElement).color}
                onChange={handleUpdate}
            />
          </>
        )}
        {(selectedElement.type === 'rect' || selectedElement.type === 'circle') && (
           <PropertyInput
                label="Background"
                name="backgroundColor"
                type="color"
                value={(selectedElement as ShapeElement).backgroundColor}
                onChange={handleUpdate}
            />
        )}
        {renderCommonProperties()}
      </div>
      <button
        onClick={() => onDeleteElement(selectedElement.id)}
        className="mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors w-full"
      >
        Delete Element
      </button>
    </aside>
  );
};

const PropertyInput: React.FC<{ label: string; name: string; value: string | number; onChange: (e: ChangeEvent<HTMLInputElement>) => void; type?: string }> = ({ label, name, value, onChange, type = 'text' }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            className={`w-full p-2 rounded-md bg-gray-700 border-gray-600 text-white focus:ring-blue-500 focus:border-blue-500 ${type === 'color' ? 'h-10' : ''}`}
        />
    </div>
);

const PropertyTextarea: React.FC<{ label: string; name: string; value: string; onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;}> = ({ label, name, value, onChange }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            rows={3}
            className="w-full p-2 rounded-md bg-gray-700 border-gray-600 text-white focus:ring-blue-500 focus:border-blue-500"
        />
    </div>
);

export default PropertiesPanel;
