
import React from 'react';
import { Video } from '../types';
import { MoreVertical, CheckCircle } from 'lucide-react';

interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      className="group cursor-pointer flex flex-col gap-3"
      onClick={() => onClick(video)}
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
        />
        <div className="absolute bottom-2 left-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {video.duration}
        </div>
      </div>
      
      <div className="flex gap-3">
        <div className="w-9 h-9 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center border border-blue-200">
            <span className="text-blue-700 font-bold text-xs">{video.author[0]}</span>
        </div>
        <div className="flex flex-col flex-grow">
          <h3 className="text-sm font-bold line-clamp-2 text-gray-900 group-hover:text-blue-600 transition-colors">
            {video.title}
          </h3>
          <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
            <span>{video.author}</span>
            <CheckCircle className="w-3 h-3 text-blue-500 fill-blue-500/10" />
          </div>
          <div className="text-gray-500 text-xs mt-0.5">
            {video.views} • {video.uploadedAt}
          </div>
        </div>
        <button className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default VideoCard;
