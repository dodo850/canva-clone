
import React from 'react';

declare const htmlToImage: any;

interface HeaderProps {
  canvasRef: React.RefObject<HTMLDivElement>;
}

const Header: React.FC<HeaderProps> = ({ canvasRef }) => {
  const handleDownload = () => {
    if (canvasRef.current === null) {
      return;
    }

    htmlToImage.toPng(canvasRef.current, { cacheBust: true, pixelRatio: 2 })
      .then((dataUrl: string) => {
        const link = document.createElement('a');
        link.download = 'my-design.png';
        link.href = dataUrl;
        link.click();
      })
      .catch((err: Error) => {
        console.error('oops, something went wrong!', err);
      });
  };

  return (
    <header className="bg-gray-900 text-white p-4 flex justify-between items-center shadow-md z-10 border-b border-gray-700">
      <h1 className="text-xl font-bold">Pixel Palette</h1>
      <button
        onClick={handleDownload}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 ease-in-out flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 9.707a1 1 0 011.414 0L9 11.086V3a1 1 0 112 0v8.086l1.293-1.379a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        Download
      </button>
    </header>
  );
};

export default Header;
