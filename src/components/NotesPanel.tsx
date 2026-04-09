import React, { useState, useEffect } from 'react';
import { useCalendar } from '../hooks/useCalendar';

interface NotesPanelProps {
  startDate: Date | null;
  endDate: Date | null;
  notesData: Record<string, string>;
  onSaveNote: (key: string, note: string) => void;
}

export const NotesPanel: React.FC<NotesPanelProps> = ({
  startDate,
  endDate,
  notesData,
  onSaveNote,
}) => {
  const { formatDateKey, isSameDay } = useCalendar();
  const [currentText, setCurrentText] = useState("");

  const getNoteKey = () => {
    if (startDate && endDate && !isSameDay(startDate, endDate)) {
      return `${formatDateKey(startDate)}:${formatDateKey(endDate)}`;
    } else if (startDate) {
      return formatDateKey(startDate);
    }
    return "general";
  };

  const currentKey = getNoteKey();

  useEffect(() => {
    setCurrentText(notesData[currentKey] || "");
  }, [currentKey, notesData]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setCurrentText(newText);
    onSaveNote(currentKey, newText);
  };

  const getTitle = () => {
    if (startDate && endDate && !isSameDay(startDate, endDate)) {
      return `Notes: ${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;
    } else if (startDate) {
      return `Notes: ${startDate.toLocaleDateString()}`;
    }
    return "Notes";
  };

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-6 pb-2">
      <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mb-2">
        {getTitle()}
      </h3>
      {/* Lined paper effect */}
      <div className="relative flex-1 min-h-[200px]">
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10"
          style={{
            backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, #000 31px, #000 32px)",
            backgroundPosition: "0 0",
          }}
        />
        <textarea
          className="w-full h-full text-sm text-zinc-700 dark:text-zinc-300 bg-transparent border-none focus:ring-0 focus:outline-none resize-none leading-[32px] pt-[6px]"
          placeholder=" "
          value={currentText}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};
