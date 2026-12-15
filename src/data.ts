export type Category = 'movie' | 'series' | 'anime'

export type MediaItem = {
  id: string
  title: string
  category: Category
  year: number
  rating: string
  genre: string
  runtime: string
  description: string
  poster: string
  backdrop: string
  badge?: string
}

const image = (id: string, width = 720) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const titles: MediaItem[] = [
  {
    id: 'after-the-fall', title: 'After the Fall', category: 'movie', year: 2025, rating: '8.7', genre: 'Sci-Fi · Thriller', runtime: '2h 08m',
    description: 'When the last city on Earth goes dark, one signal leads a lone survivor beyond the edge of everything they know.',
    poster: image('photo-1518709268805-4e9042af9f23'), backdrop: image('photo-1470770841072-f978cf4d019e', 1800), badge: 'CINEVERSE ORIGINAL',
  },
  {
    id: 'blue-hour', title: 'The Blue Hour', category: 'movie', year: 2024, rating: '8.2', genre: 'Drama · Mystery', runtime: '1h 54m',
    description: 'A quiet coastal town, a missing photograph, and the truth that only appears when the sun goes down.',
    poster: image('photo-1518837695005-2083093ee35b'), backdrop: image('photo-1500375592092-40eb2168fd21', 1800),
  },
  {
    id: 'wild-country', title: 'Wild Country', category: 'movie', year: 2025, rating: '7.9', genre: 'Adventure · Drama', runtime: '2h 16m',
    description: 'Two strangers cross a vast wilderness to deliver a message that could change the future of their home.',
    poster: image('photo-1472396961693-142e6e269027'), backdrop: image('photo-1472396961693-142e6e269027', 1800),
  },
  {
    id: 'neon-district', title: 'Neon District', category: 'movie', year: 2024, rating: '8.4', genre: 'Action · Crime', runtime: '1h 48m',
    description: 'In a city that never sleeps, a rookie detective follows a trail of light into the darkest corners.',
    poster: image('photo-1519608487953-e999c86e7455'), backdrop: image('photo-1519608487953-e999c86e7455', 1800), badge: 'TOP 10',
  },
  {
    id: 'the-deep', title: 'The Deep', category: 'movie', year: 2023, rating: '7.8', genre: 'Adventure · Sci-Fi', runtime: '2h 02m',
    description: 'A research crew beneath the ice discovers something that was never meant to be found.',
    poster: image('photo-1518837695005-2083093ee35b'), backdrop: image('photo-1464822759023-fed622ff2c3b', 1800),
  },
  {
    id: 'paper-moons', title: 'Paper Moons', category: 'movie', year: 2025, rating: '8.1', genre: 'Romance · Drama', runtime: '1h 42m',
    description: 'A chance encounter on the last train home becomes a story neither of them expected to tell.',
    poster: image('photo-1470252649378-9c29740c9fa8'), backdrop: image('photo-1470252649378-9c29740c9fa8', 1800),
  },
  {
    id: 'the-last-kingdom', title: 'The Last Kingdom', category: 'series', year: 2025, rating: '9.1', genre: 'Fantasy · Adventure', runtime: '2 Seasons',
    description: 'The fate of a fractured kingdom rests with a reluctant heir and the friends who become family.',
    poster: image('photo-1518709268805-4e9042af9f23'), backdrop: image('photo-1464822759023-fed622ff2c3b', 1800), badge: 'NEW EPISODES',
  },
  {
    id: 'north-of-nowhere', title: 'North of Nowhere', category: 'series', year: 2024, rating: '8.6', genre: 'Mystery · Drama', runtime: '1 Season',
    description: 'A small-town detective returns home to solve the case that made her leave.',
    poster: image('photo-1500530855697-b586d89ba3ee'), backdrop: image('photo-1500530855697-b586d89ba3ee', 1800),
  },
  {
    id: 'signal-lost', title: 'Signal Lost', category: 'series', year: 2025, rating: '8.8', genre: 'Sci-Fi · Thriller', runtime: '1 Season',
    description: 'The crew of a deep-space mission receives a message from a ship that vanished decades ago.',
    poster: image('photo-1446776811953-b23d57bd21aa'), backdrop: image('photo-1446776811953-b23d57bd21aa', 1800), badge: 'CINEVERSE ORIGINAL',
  },
  {
    id: 'golden-state', title: 'Golden State', category: 'series', year: 2023, rating: '8.0', genre: 'Crime · Drama', runtime: '3 Seasons',
    description: 'One family, one city, and the price of getting everything you thought you wanted.',
    poster: image('photo-1519608487953-e999c86e7455'), backdrop: image('photo-1519608487953-e999c86e7455', 1800),
  },
  {
    id: 'the-art-of-us', title: 'The Art of Us', category: 'series', year: 2025, rating: '7.9', genre: 'Romance · Comedy', runtime: '1 Season',
    description: 'Two rival artists share a studio, a deadline, and absolutely no interest in getting along.',
    poster: image('photo-1490750967868-88aa4486c946'), backdrop: image('photo-1490750967868-88aa4486c946', 1800),
  },
  {
    id: 'afterlight', title: 'Afterlight', category: 'series', year: 2024, rating: '8.3', genre: 'Fantasy · Mystery', runtime: '2 Seasons',
    description: 'Every night at midnight, the town changes. Only one person remembers what it was.',
    poster: image('photo-1511497584788-876760111969'), backdrop: image('photo-1511497584788-876760111969', 1800),
  },
  {
    id: 'starbound', title: 'Starbound', category: 'anime', year: 2025, rating: '9.3', genre: 'Adventure · Fantasy', runtime: '12 Episodes',
    description: 'A young cartographer charts a path across the stars to find a world lost to legend.',
    poster: image('photo-1462331940025-496dfbfc7564'), backdrop: image('photo-1462331940025-496dfbfc7564', 1800), badge: 'NEW SEASON',
  },
  {
    id: 'spirit-keepers', title: 'Spirit Keepers', category: 'anime', year: 2024, rating: '9.0', genre: 'Fantasy · Action', runtime: '24 Episodes',
    description: 'In a world shared with spirits, an unlikely guardian discovers the power of listening.',
    poster: image('photo-1511497584788-876760111969'), backdrop: image('photo-1470252649378-9c29740c9fa8', 1800),
  },
  {
    id: 'crimson-tide', title: 'Crimson Tide', category: 'anime', year: 2025, rating: '8.9', genre: 'Action · Sci-Fi', runtime: '10 Episodes',
    description: 'A fearless pilot and a mysterious android race to stop a war across the outer colonies.',
    poster: image('photo-1519608487953-e999c86e7455'), backdrop: image('photo-1519608487953-e999c86e7455', 1800), badge: 'TRENDING',
  },
  {
    id: 'beyond-the-clouds', title: 'Beyond the Clouds', category: 'anime', year: 2023, rating: '8.7', genre: 'Adventure · Drama', runtime: 'Movie',
    description: 'Two childhood friends build a flying machine to visit the world above the clouds.',
    poster: image('photo-1470252649378-9c29740c9fa8'), backdrop: image('photo-1470770841072-f978cf4d019e', 1800),
  },
  {
    id: 'little-witch-club', title: 'Little Witch Club', category: 'anime', year: 2024, rating: '8.5', genre: 'Comedy · Fantasy', runtime: '13 Episodes',
    description: 'A group of novice witches discover that the best magic is the friends they make along the way.',
    poster: image('photo-1490750967868-88aa4486c946'), backdrop: image('photo-1490750967868-88aa4486c946', 1800),
  },
  {
    id: 'echoes-of-eden', title: 'Echoes of Eden', category: 'anime', year: 2025, rating: '9.1', genre: 'Drama · Fantasy', runtime: '12 Episodes',
    description: 'A wandering musician finds a forgotten village where every song holds a memory.',
    poster: image('photo-1500530855697-b586d89ba3ee'), backdrop: image('photo-1500530855697-b586d89ba3ee', 1800),
  },
]

export const categoryLabels: Record<Category, string> = {
  movie: 'Movies',
  series: 'Web Series',
  anime: 'Anime',
}
