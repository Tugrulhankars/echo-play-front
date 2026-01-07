import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import CategoryList from '../components/CategoryList'
import MediaFileList from '../components/MediaFileList'
import { selectIsAuthenticated } from '../redux/slice/authSlice'

function HomePage() {
  const [showMediaFiles, setShowMediaFiles] = useState(false);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const handleCategorySelect = () => {
    if (!isAuthenticated) {
      alert('Medya dosyalarını dinlemek için giriş yapmalısınız!');
      return;
    }
    setShowMediaFiles(true);
  };

  const handleBackToCategories = () => {
    setShowMediaFiles(false);
  };

  // Eğer medya dosyaları görünüyorsa, sadece MediaFileList'i göster
  if (showMediaFiles) {
    return (
      <div>
        <div className="p-6 bg-gradient-to-r from-pink-500 to-purple-600 border-b">
          <button
            onClick={handleBackToCategories}
            className="flex items-center text-white hover:text-pink-200 transition"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Ana Sayfaya Dön
          </button>
        </div>
        <MediaFileList />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              EchoPlay
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Müzik ve ses dosyalarınızı keşfedin
            </p>
            {!isAuthenticated && (
              <div className="space-x-4">
                <button className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-pink-50 transition">
                  Giriş Yap
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition">
                  Kayıt Ol
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Neler Sunuyoruz?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Kolay Dinleme</h3>
              <p className="text-gray-600">Binlerce ses dosyasını kolayca dinleyin ve keşfedin</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Kategorize Edilmiş</h3>
              <p className="text-gray-600">Müziklerinizi kategorilere göre organize edin</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Kişiselleştirilmiş</h3>
              <p className="text-gray-600">Kendi müzik koleksiyonunuzu oluşturun</p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Kategoriler
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isAuthenticated 
                ? "Favori kategorinizi seçin ve müziklerinizi keşfedin"
                : "Müzikleri dinlemek için giriş yapın"
              }
            </p>
          </div>
          <CategoryList onSelectCategory={handleCategorySelect} />
        </div>
      </div>

      {/* Call to Action */}
      {!isAuthenticated && (
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Hemen Başlayın
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Müzik dünyasına katılmak için ücretsiz hesap oluşturun
            </p>
            <div className="space-x-4">
              <button className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-pink-50 transition">
                Ücretsiz Kayıt Ol
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition">
                Giriş Yap
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;