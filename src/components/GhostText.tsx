import React, { useEffect, useState } from 'react';
import { Editor } from '@tiptap/react';

interface GhostTextProps {
  text: string;
  position: number;
  editor: Editor;
}

export const GhostText: React.FC<GhostTextProps> = ({ text, position, editor }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (editor && text) {
      try {
        const pos = editor.view.coordsAtPos(position);
        setCoords({ x: pos.left, y: pos.top });
      } catch (error) {
        console.warn('Could not get coordinates for ghost text position');
      }
    }
  }, [editor, position, text]);

  if (!text) return null;

  return (
    <div
      className="absolute pointer-events-none z-10 text-gray-400 whitespace-pre-wrap font-mono text-sm"
      style={{
        left: coords.x,
        top: coords.y,
        lineHeight: '1.6',
      }}
    >
      {text}
      <span className="text-xs text-gray-300 ml-2 bg-gray-100 px-1 py-0.5 rounded">
        Tab to accept
      </span>
    </div>
  );
};