
import React, { useRef } from 'react';
import { CanvasElement } from '../types';
import TextIcon from './icons/TextIcon';
import RectangleIcon from './icons/RectangleIcon';
import CircleIcon from './icons/CircleIcon';
import ImageIcon from './icons/ImageIcon';

interface SidebarProps {
  onAddElement: (type: 'text' | 'rect' | 'circle' | 'image', data?: Partial<CanvasElement>) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onAddElement }) => {
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result as string;
        const img = new Image();
        img.onload = () => {
            onAddElement('image', { src, width: img.width, height: img.height });
        };
        img.src = src;
      };
      reader.readAsDataURL(file);
    }
  };

  const SidebarButton = ({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) => (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center w-full p-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors duration-200"
    >
      {icon}
      <span className="text-xs mt-1">{label}</span>
    </button>
  );

  return (
    <aside className="w-20 bg-gray-900 p-2 flex flex-col items-center space-y-4 border-r border-gray-700">
      <SidebarButton
        icon={<TextIcon />}
        label="Text"
        onClick={() => onAddElement('text')}
      />
      <SidebarButton
        icon={<RectangleIcon />}
        label="Rectangle"
        onClick={() => onAddElement('rect')}
      />
      <SidebarButton
        icon={<CircleIcon />}
        label="Circle"
        onClick={() => onAddElement('circle')}
      />
      <SidebarButton
        icon={<ImageIcon />}
        label="Image"
        onClick={() => imageInputRef.current?.click()}
      />
      <input
        type="file"
        ref={imageInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleImageUpload}
      />
    </aside>
  );
};

export default Sidebar;
