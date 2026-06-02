import { useState, useEffect } from 'react';
import axios from 'axios';
import Card from './Card';
import './App.css';

const API_BASE_URL = 'https://27ca0e96a42febf5.mokky.dev';

interface Item {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
}

type SortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'title-asc'
  | 'title-desc';

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');

  useEffect(() => {
    axios
      .get<Item[]>(`${API_BASE_URL}/items`)
      .then(({ data }) => setItems(data))
      .catch(() => setError('Ошибка загрузки данных'))
      .finally(() => setLoading(false));
  }, []);

  const sortedItems = items
    .filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .sort((a, b) => {
      switch (sortOption) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

  if (loading) return <div className='loading'>Загрузка...</div>;
  if (error) return <div className='error'>{error}</div>;

  return (
    <div className='app'>
      <h1 className='app-title'>Каталог товаров</h1>

      <div className='controls'>
        <input
          type='text'
          placeholder='Поиск по названию...'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className='search-input'
        />

        <div className='sort-container'>
          <label htmlFor='sort'>Сортировка:</label>
          <select
            id='sort'
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className='sort-select'
          >
            <option value='default'>По умолчанию</option>
            <option value='price-asc'>Цена: по возрастанию</option>
            <option value='price-desc'>Цена: по убыванию</option>
            <option value='title-asc'>Название: А-Я</option>
            <option value='title-desc'>Название: Я-А</option>
          </select>
        </div>
      </div>

      <div className='cards-container'>
        {sortedItems.length > 0 ? (
          sortedItems.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
            />
          ))
        ) : (
          <p className='no-results'>Товары не найдены</p>
        )}
      </div>
    </div>
  );
}

export default App;
