
import React, { useState } from 'react';
import { MOCK_SHORTS, MOCK_COMMENTS } from '../constants';
import { ThumbsUp, MessageCircle, Share2, MoreVertical, Music2, Edit2, X, Scissors, Type, Wand2 } from 'lucide-react';
import CommentsSection from './CommentsSection';
import { User } from '../types';

interface ShortsFeedProps {
  currentUser: User | null;
}

const ShortsFeed: React.FC<ShortsFeedProps> = ({ currentUser }) => {
  const [showComments, setShowComments] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [activeShortId, setActiveShortId] = useState<string | null>(null);

  const handleEdit = (id: string) => {
    setActiveShortId(id);
    setShowEditor(true);
  };

  return (
    <div className="flex flex-col items-center gap-6 h-full w-full overflow-y-auto snap-y snap-mandatory pb-20">
      {MOCK_SHORTS.map((short) => {
        // Check if the logged in user is the author of this short
        const isOwner = currentUser && short.author === currentUser.name;

        return (
          <div 
            key={short.id}
            className="relative h-[calc(100vh-140px)] w-full max-w-[400px] bg-black rounded-2xl overflow-hidden snap-center flex-shrink-0 shadow-2xl border border-gray-100"
          >
            {/* Simulated Video Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-black">
               <div className="text-center">
                   <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <span className="text-white font-bold">▶</span>
                   </div>
                   <p className="text-gray-400 text-sm">קוסשר שורט - {short.title}</p>
               </div>
            </div>

            {/* Overlay UI */}
            <div className="absolute bottom-0 right-0 left-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center border border-white/30 backdrop-blur-sm">
                   <span className="text-xs font-bold">{short.author[0]}</span>
                </div>
                <span className="font-bold text-sm">@{short.author}</span>
                {!isOwner && (
                  <button className="bg-white text-black px-3 py-1 rounded-full text-xs font-bold hover:bg-gray-200">עקוב</button>
                )}
              </div>
              <p className="text-sm line-clamp-2 mb-4">{short.title}</p>
              <div className="flex items-center gap-2 text-xs">
                <Music2 className="w-3 h-3" />
                <span>מוזיקה מקורית - {short.author}</span>
              </div>
            </div>

            {/* Side Actions */}
            <div className="absolute bottom-16 left-4 flex flex-col gap-6 text-white items-center">
              {/* EDIT BUTTON: Only visible to the owner of the short */}
              {isOwner && (
                <button onClick={() => handleEdit(short.id)} className="flex flex-col items-center group animate-in zoom-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center group-hover:bg-blue-700 cursor-pointer backdrop-blur-md shadow-lg border-2 border-white/20">
                    <Edit2 className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] mt-1 font-bold">עריכה שלך</span>
                </button>
              )}

              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer backdrop-blur-md">
                  <ThumbsUp className="w-6 h-6" />
                </div>
                <span className="text-xs mt-1">{short.likes}</span>
              </div>
              <button onClick={() => setShowComments(true)} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer backdrop-blur-md">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-xs mt-1">{short.commentsCount}</span>
              </button>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer backdrop-blur-md">
                  <Share2 className="w-6 h-6" />
                </div>
                <span className="text-xs mt-1">שתף</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer backdrop-blur-md">
                <MoreVertical className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}

      {/* Comments Drawer */}
      {showComments && (
        <div className="fixed inset-0 z-[100] bg-black/60 flex items-end animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md mx-auto h-[70vh] rounded-t-3xl p-6 flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-black">תגובות</h3>
              <button onClick={() => setShowComments(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="flex-grow overflow-y-auto">
              <CommentsSection comments={MOCK_COMMENTS} onAddComment={() => {}} />
            </div>
          </div>
        </div>
      )}

      {/* Shorts Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 z-[110] bg-black flex flex-col animate-in zoom-in duration-300">
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-800">
            <button onClick={() => setShowEditor(false)} className="text-white">
              <X size={24} />
            </button>
            <h2 className="text-white font-black">עורך קוסשר-שורטס</h2>
            <button 
              onClick={() => { alert('הסרטון נשמר!'); setShowEditor(false); }}
              className="bg-blue-600 text-white px-6 py-1.5 rounded-full font-bold"
            >
              פרסם
            </button>
          </div>
          
          <div className="flex-grow flex items-center justify-center p-4">
            <div className="h-full aspect-[9/16] bg-gray-900 rounded-3xl border-2 border-gray-700 flex items-center justify-center relative overflow-hidden">
               <div className="text-center p-8">
                 <Wand2 size={48} className="text-blue-500 mx-auto mb-4 animate-pulse" />
                 <p className="text-white font-bold">מחיל פילטרים כשרים...</p>
                 <p className="text-gray-500 text-xs mt-2">מסנכרן עם YidTube</p>
               </div>
               <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-4 flex justify-around border border-white/10">
                 <button className="flex flex-col items-center gap-1 text-white opacity-60 hover:opacity-100">
                   <Scissors size={20} />
                   <span className="text-[10px]">חיתוך</span>
                 </button>
                 <button className="flex flex-col items-center gap-1 text-white opacity-60 hover:opacity-100">
                   <Type size={20} />
                   <span className="text-[10px]">טקסט</span>
                 </button>
                 <button className="flex flex-col items-center gap-1 text-white opacity-60 hover:opacity-100">
                   <Wand2 size={20} />
                   <span className="text-[10px]">שיפור</span>
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShortsFeed;
