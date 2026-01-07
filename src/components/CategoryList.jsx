import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllCategories, setSelectedCategory, selectAllCategories, selectCategoryStatus } from '../redux/slice/categorySlice'
import { selectIsAuthenticated } from '../redux/slice/authSlice'

const CategoryList = ({ onSelectCategory }) => {
  const dispatch = useDispatch();
  const categories = useSelector(selectAllCategories);
  const status = useSelector(selectCategoryStatus);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  // Kategori ID'sine göre renk döndüren fonksiyon
  const getCategoryColor = (id) => {
    const colors = [
      'bg-pink-600',
      'bg-purple-600', 
      'bg-yellow-500',
      'bg-green-500',
      'bg-blue-600',
      'bg-red-500',
      'bg-indigo-600',
      'bg-teal-500'
    ];
    return colors[id % colors.length];
  };

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  const handleCategorySelect = (category) => {
    dispatch(setSelectedCategory(category));
    if (onSelectCategory) {
      onSelectCategory(category);
    }
  };

  // Loading durumu
  if (status === 'loading') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-white rounded-lg shadow-sm h-16 flex items-center">
                <div className="bg-gray-300 w-12 h-12 rounded-l-lg"></div>
                <div className="flex-1 px-4 py-2">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
    );
  }

  // Error durumu
  if (status === 'failed') {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">Kategoriler yüklenirken hata oluştu</p>
        <button 
          onClick={() => dispatch(getAllCategories())}
          className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition"
        >
          Tekrar Dene
        </button>
      </div>
    );
  }

  // Debug için console.log
  console.log('Categories from Redux:', categories);
  console.log('Status:', status);
  console.log('Categories type:', typeof categories);
  console.log('Is Array:', Array.isArray(categories));
  
  // categories'in array olduğundan emin ol
  let categoriesArray = [];
  
  if (Array.isArray(categories)) {
    categoriesArray = categories;
  } else if (typeof categories === 'string') {
    try {
      categoriesArray = JSON.parse(categories);
    } catch (error) {
      console.error('JSON parse error in component:', error);
      categoriesArray = [];
    }
  }
  console.log('CategoriesArray:', categoriesArray);
  console.log('CategoriesArray length:', categoriesArray.length);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categoriesArray.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleCategorySelect(cat)}
            className="cursor-pointer flex items-center bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition hover:bg-pink-50"
          >
            <div className={`${getCategoryColor(cat.id)} text-white font-bold w-12 h-12 flex items-center justify-center`}>
              {cat.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 px-4 py-2">
              <h3 className="text-sm font-semibold text-gray-800">{cat.name}</h3>
              <p className="text-sm text-gray-500">
                {isAuthenticated 
                  ? `${cat.mediaFiles ? cat.mediaFiles.length : 0} Medya Dosyası`
                  : 'Dinlemek için giriş yapın'
                }
              </p>
            </div>
            <div className="pr-4 text-gray-400 text-xl">⋮</div>
          </div>
        ))}
    </div>
  );
};

export default CategoryList;
