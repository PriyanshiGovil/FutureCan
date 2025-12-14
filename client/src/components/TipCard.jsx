import React from 'react';
import { Youtube, FileText } from 'lucide-react';

const TipCard = ({ tip }) => {
  const isVideo = tip.type === 'video';

  if (isVideo) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="aspect-w-16 aspect-h-9 ">
          <iframe
            src={`https://www.youtube.com/embed/${tip.videoId}`}
            title={tip.title}
            // frameBorder="0"
            allow=""
            allowFullScreen
            className="w-full h-64"
          ></iframe>
        </div>
        <div className="p-4">
          <div className="flex items-center text-red-600 mb-2">
            {/* <Youtube size={20} className="mr-2" /> */}
            <h3 className="font-bold text-gray-800">{tip.title}</h3>
          </div>
          <p className="text-sm text-gray-600">{tip.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-5 flex flex-col justify-between">
      <div>
        <div className="aspect-w-16 aspect-h-9">
          <img src={tip.image} alt={tip.title} className="object-cover w-full h-40" />
        </div>
        <div className="flex items-center text-blue-600 mb-2 pt-4">
          <FileText size={20} className="mr-2" />
          <h3 className="font-bold text-gray-800">{tip.title}</h3>
        </div>
        <p className="text-sm text-gray-600">{tip.description}</p>
      </div>
      <a href={tip.href} className="text-blue-500 font-semibold text-sm mt-4 self-start hover:underline pt-2">
        Read More →
      </a>
    </div>
  );
};

export default TipCard;