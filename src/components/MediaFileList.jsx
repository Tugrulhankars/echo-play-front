import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllMediaFilesByCategoryId, selectAllMediaFiles, selectMediaFileStatus } from '../redux/slice/mediaFileSlice'
import { selectSelectedCategory } from '../redux/slice/categorySlice'

const MediaFileList = () => {
  const dispatch = useDispatch();
  const selectedCategory = useSelector(selectSelectedCategory);
  const mediaFiles = useSelector(selectAllMediaFiles);
  const status = useSelector(selectMediaFileStatus);
  const [currentPlaying, setCurrentPlaying] = useState(null);
  const [audio, setAudio] = useState(null);

  useEffect(() => {
    if (selectedCategory) {
      dispatch(getAllMediaFilesByCategoryId(selectedCategory.id));
    }
  }, [dispatch, selectedCategory]);

  useEffect(() => {
    // Component unmount olduğunda audio'yu temizle
    return () => {
      if (audio) {
        audio.pause();
        audio.src = '';
      }
    };
  }, [audio]);

  const handlePlay = (mediaFile) => {
    // Eğer başka bir dosya çalıyorsa durdur
    if (audio) {
      audio.pause();
      audio.src = '';
    }

    // Yeni audio objesi oluştur
    const newAudio = new Audio(mediaFile.url);
    newAudio.addEventListener('ended', () => {
      setCurrentPlaying(null);
      setAudio(null);
    });

    newAudio.addEventListener('error', () => {
      alert('Medya dosyası yüklenirken hata oluştu');
      setCurrentPlaying(null);
      setAudio(null);
    });

    newAudio.play();
    setCurrentPlaying(mediaFile.id);
    setAudio(newAudio);
  };

  const handlePause = () => {
    if (audio) {
      audio.pause();
      setCurrentPlaying(null);
      setAudio(null);
    }
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!selectedCategory) {
    return (
      <div className="p-6 bg-gray-100 min-h-screen">
        <h2 className="text-gray-600 font-medium mb-4">Lütfen bir kategori seçin</h2>
      </div>
    );
  }

  if (status === 'loading') {
    return (
      <div className="p-6 bg-gray-100 min-h-screen">
        <h2 className="text-gray-600 font-medium mb-4">{selectedCategory.name} - Medya Dosyaları Yükleniyor...</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-24 mb-4"></div>
                <div className="h-10 bg-gray-300 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="p-6 bg-gray-100 min-h-screen">
        <h2 className="text-red-600 font-medium mb-4">Medya dosyaları yüklenirken hata oluştu</h2>
        <button 
          onClick={() => dispatch(getAllMediaFilesByCategoryId(selectedCategory.id))}
          className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
        >
          Tekrar Dene
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-600 font-medium">{selectedCategory.name} - Medya Dosyaları</h2>
        <span className="text-sm text-gray-500">{mediaFiles.length} dosya</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mediaFiles.map((mediaFile) => (
          <div key={mediaFile.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-2 truncate">
                {mediaFile.title || mediaFile.name}
              </h3>
              <p className="text-xs text-gray-500 mb-3">
                {mediaFile.description || 'Açıklama yok'}
              </p>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-400">
                  {formatDuration(mediaFile.duration || 0)}
                </span>
                <span className="text-xs text-gray-400">
                  {mediaFile.fileSize ? `${(mediaFile.fileSize / 1024 / 1024).toFixed(1)} MB` : ''}
                </span>
              </div>

              <div className="flex space-x-2">
                {currentPlaying === mediaFile.id ? (
                  <button
                    onClick={handlePause}
                    className="flex-1 bg-pink-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-pink-700 transition flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Duraklat
                  </button>
                ) : (
                  <button
                    onClick={() => handlePlay(mediaFile)}
                    className="flex-1 bg-pink-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-pink-700 transition flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                    Oynat
                  </button>
                )}
                
                <button className="bg-gray-200 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-300 transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mediaFiles.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
          <p className="text-gray-500">Bu kategoride henüz medya dosyası bulunmuyor</p>
        </div>
      )}
    </div>
  );
};

export default MediaFileList;