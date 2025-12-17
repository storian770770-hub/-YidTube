
import React, { useState } from 'react';
import { Comment } from '../types';
import { ThumbsUp, Send } from 'lucide-react';

interface CommentsSectionProps {
  comments: Comment[];
  onAddComment: (text: string) => void;
}

const CommentsSection: React.FC<CommentsSectionProps> = ({ comments, onAddComment }) => {
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment(newComment);
    setNewComment('');
  };

  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold mb-6">{comments.length} תגובות</h3>
      
      <form onSubmit={handleSubmit} className="flex gap-4 mb-8">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shrink-0">
          א
        </div>
        <div className="flex-grow flex flex-col gap-2">
          <input 
            type="text" 
            placeholder="הוסף תגובה..." 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full border-b border-gray-300 py-2 focus:border-blue-600 outline-none transition-colors"
          />
          <div className="flex justify-end gap-2">
            <button 
              type="button" 
              onClick={() => setNewComment('')}
              className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded-full"
            >
              ביטול
            </button>
            <button 
              type="submit"
              disabled={!newComment.trim()}
              className="px-4 py-2 text-sm font-bold bg-blue-600 text-white rounded-full disabled:bg-gray-300"
            >
              תגובה
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold shrink-0">
              {comment.userName[0]}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold">{comment.userName}</span>
                <span className="text-[10px] text-gray-400">{comment.date}</span>
              </div>
              <p className="text-sm text-gray-800">{comment.text}</p>
              <div className="flex items-center gap-4 mt-1">
                <button className="flex items-center gap-1 text-gray-400 hover:text-blue-600">
                  <ThumbsUp size={14} />
                  <span className="text-[10px]">{comment.likes}</span>
                </button>
                <button className="text-[10px] font-bold text-gray-400 hover:text-gray-600">השב</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentsSection;
