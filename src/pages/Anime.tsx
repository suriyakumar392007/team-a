import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import './Anime.css'

export interface AnimeTitle {
  id: string
  kind: 'anime'
  title: string
  year: number | null
  genre: string | null
  description: string | null
  poster_url: string | null
  banner_url?: string | null
  score?: number | null
  isUpcoming?: boolean
  created_by?: string | null
  updated_by?: string | null
  created_at?: string
  updated_at?: string
  isSample?: boolean
}

const SAMPLE_ANIME: AnimeTitle[] = [
  {
    id: 'sample-naruto',
    kind: 'anime',
    title: 'NARUTO',
    year: 2002,
    genre: 'Action, Adventure',
    description:
      'Follows Naruto Uzumaki, a young ninja who dreams of becoming the strongest ninja in his village (Hokage), while seeking recognition and fighting inner demons.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/13/17405l.jpg',
    banner_url: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/20-HHxhPj5JD13a.jpg',
    isSample: true,
  },
  {
    id: 'sample-frieren',
    kind: 'anime',
    title: 'SOUSOU NO FRIEREN',
    year: 2023,
    genre: 'Fantasy, Drama',
    description:
      'After a ten-year quest to defeat the Demon King, the elven mage Frieren embarks on a new journey to understand human emotions and the meaning of time.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1015/138006l.jpg',
    banner_url: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/154587-ivXNJ23SM1xB.jpg',
    isSample: true,
  },
  {
    id: 'sample-gintama',
    kind: 'anime',
    title: 'GINTAMA',
    year: 2006,
    genre: 'Action, Comedy, Sci-Fi',
    description:
      'In an Edo conquered by aliens, eccentric samurai Gintoki Sakata takes on odd jobs with his friends Shinpachi and Kagura.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/10/73274l.jpg',
    banner_url: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/918-Y72f34r5r918.jpg',
    isSample: true,
  },
  {
    id: 'sample-aot',
    kind: 'anime',
    title: 'SHINGEKI NO KYOJIN',
    year: 2013,
    genre: 'Action, Dark Fantasy',
    description:
      'Humanity fights for survival behind massive walls against giant humanoid Titans. Eren Yeager vows to eradicate them all.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg',
    banner_url: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/16498-8jpFCOcDmneX.jpg',
    isSample: true,
  },
  {
    id: 'sample-hxh',
    kind: 'anime',
    title: 'HUNTER X HUNTER',
    year: 2011,
    genre: 'Action, Adventure',
    description:
      'Gon Freecss sets out to become a Hunter and find his missing father, meeting loyal friends and formidable foes along the way.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1337/99013l.jpg',
    isSample: true,
  },
  {
    id: 'sample-bleach',
    kind: 'anime',
    title: 'BLEACH: SENNEN KESSEN-HEN',
    year: 2022,
    genre: 'Action, Supernatural',
    description:
      'Ichigo Kurosaki and the Soul Society face their deadliest threat yet as the Quincy king Yhwach launches an all-out war.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1908/135431l.jpg',
    isSample: true,
  },
  {
    id: 'sample-kaguya',
    kind: 'anime',
    title: 'KAGUYA-SAMA WA KOKURASETAI',
    year: 2019,
    genre: 'Comedy, Romance',
    description:
      'Two prideful student council geniuses wage a psychological war to make the other confess their love first.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1295/106551l.jpg',
    isSample: true,
  },
  {
    id: 'sample-monster',
    kind: 'anime',
    title: 'MONSTER',
    year: 2004,
    genre: 'Mystery, Psychological Thriller',
    description:
      'Dr. Kenzo Tenma risks his career to save a young boy’s life, only to discover years later that the boy grew into a ruthless serial killer.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/10/18793l.jpg',
    isSample: true,
  },
  {
    id: 'sample-vinland',
    kind: 'anime',
    title: 'VINLAND SAGA 2',
    year: 2023,
    genre: 'Action, Historical Drama',
    description:
      'Stripped of his purpose, Thorfinn works as a slave on a farm in Denmark, searching for redemption and a true meaning of a warrior.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1170/124312l.jpg',
    isSample: true,
  },
  {
    id: 'sample-ippo',
    kind: 'anime',
    title: 'HAJIME NO IPPO',
    year: 2000,
    genre: 'Sports, Drama',
    description:
      'Timid high schooler Ippo Makunouchi discovers his hidden talent for boxing and strives to learn what it means to be strong.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/4/86334l.jpg',
    isSample: true,
  },
  {
    id: 'sample-geass',
    kind: 'anime',
    title: 'CODE GEASS',
    year: 2006,
    genre: 'Mecha, Sci-Fi, Thriller',
    description:
      'Exiled prince Lelouch vi Britannia gains the power of Geass and leads a rebellion against the Holy Britannian Empire.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1032/135088l.jpg',
    isSample: true,
  },
  {
    id: 'sample-jjk',
    kind: 'anime',
    title: 'JUJUTSU KAISEN 2ND SEASON',
    year: 2023,
    genre: 'Action, Supernatural',
    description:
      'The past of Satoru Gojo and Suguru Geto is revealed before the catastrophic Shibuya Incident unfolds.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1792/138022l.jpg',
    isSample: true,
  },
  {
    id: 'sample-demon-slayer',
    kind: 'anime',
    title: 'KIMETSU NO YAIBA',
    year: 2019,
    genre: 'Action, Dark Fantasy',
    description:
      'Tanjiro Kamado becomes a demon slayer to avenge his family and cure his younger sister Nezuko.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg',
    isSample: true,
  },
  {
    id: 'sample-one-piece',
    kind: 'anime',
    title: 'ONE PIECE',
    year: 1999,
    genre: 'Action, Adventure',
    description:
      'Monkey D. Luffy and his Straw Hat Pirates sail the Grand Line in search of the legendary treasure, One Piece.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1244/138851l.jpg',
    isSample: true,
  },
  {
    id: 'sample-death-note',
    kind: 'anime',
    title: 'DEATH NOTE',
    year: 2006,
    genre: 'Mystery, Psychological Thriller',
    description:
      'High school genius Light Yagami discovers a supernatural notebook that kills anyone whose name is written in it.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/9/9453l.jpg',
    isSample: true,
  },
  {
    id: 'sample-fmab',
    kind: 'anime',
    title: 'FULLMETAL ALCHEMIST: BROTHERHOOD',
    year: 2009,
    genre: 'Action, Adventure, Fantasy',
    description:
      'Two brothers search for the Philosopher’s Stone to restore their bodies after a failed alchemy ritual.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1208/94745l.jpg',
    isSample: true,
  },
  {
    id: 'sample-solo-leveling',
    kind: 'anime',
    title: 'SOLO LEVELING',
    year: 2024,
    genre: 'Action, Fantasy',
    description:
      'The weakest hunter of all mankind, Sung Jinwoo, gains a mysterious system that lets him level up without limits.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1926/140799l.jpg',
    isSample: true,
  },
  {
    id: 'sample-chainsaw',
    kind: 'anime',
    title: 'CHAINSAW MAN',
    year: 2022,
    genre: 'Action, Dark Fantasy',
    description:
      'Denji merges with his devil dog Pochita to become Chainsaw Man and hunts devils for Public Safety.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1806/126216l.jpg',
    isSample: true,
  },
  {
    id: 'sample-spy',
    kind: 'anime',
    title: 'SPY X FAMILY',
    year: 2022,
    genre: 'Action, Comedy',
    description:
      'A master spy, an assassin, and a telepathic child form a fake family while hiding their true identities.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1441/122795l.jpg',
    isSample: true,
  },
  {
    id: 'sample-edgerunners',
    kind: 'anime',
    title: 'CYBERPUNK: EDGERUNNERS',
    year: 2022,
    genre: 'Sci-Fi, Action',
    description:
      'A street kid tries to survive in a technology- and body-modification-obsessed city by becoming an edgerunner.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1818/126435l.jpg',
    isSample: true,
  },
  {
    id: 'sample-akame',
    kind: 'anime',
    title: 'AKAME GA KILL!',
    year: 2014,
    genre: 'Action, Dark Fantasy',
    description:
      'Tatsumi joins the assassin group Night Raid to fight against the corrupt Empire.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1429/95946l.jpg',
    isSample: true,
  },
  {
    id: 'sample-akudama',
    kind: 'anime',
    title: 'AKUDAMA DRIVE',
    year: 2020,
    genre: 'Action, Cyberpunk',
    description:
      'In a dystopian Kansai, a group of elite criminals known as Akudama are hired for a high-stakes heist.',
    poster_url: '/images/akudama-drive.jpg',
    isSample: true,
  },
  {
    id: 'sample-anohana',
    kind: 'anime',
    title: 'ANOHANA',
    year: 2011,
    genre: 'Drama, Supernatural',
    description:
      'A group of childhood friends reunite when the ghost of their late friend Menma appears to fulfill a forgotten wish.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/5/79697l.jpg',
    isSample: true,
  },
  {
    id: 'sample-another',
    kind: 'anime',
    title: 'ANOTHER',
    year: 2012,
    genre: 'Horror, Mystery, Supernatural',
    description:
      'A transfer student uncovers a deadly curse haunting his new middle school class.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/4/75509l.jpg',
    isSample: true,
  },
  {
    id: 'sample-beyond',
    kind: 'anime',
    title: 'BEYOND THE BOUNDARY',
    year: 2013,
    genre: 'Fantasy, Supernatural',
    description:
      'A half-youmu boy meets the sole surviving spirit world warrior of a cursed bloodline.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/3/85468l.jpg',
    isSample: true,
  },
  {
    id: 'sample-death-parade',
    kind: 'anime',
    title: 'DEATH PARADE',
    year: 2015,
    genre: 'Mystery, Psychological',
    description:
      'After death, souls are sent to Quindecim where they play bar games that reveal their true nature.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/5/71553l.jpg',
    isSample: true,
  },
  {
    id: 'sample-fire-force',
    kind: 'anime',
    title: 'FIRE FORCE',
    year: 2019,
    genre: 'Action, Sci-Fi',
    description:
      'Special fire brigades battle spontaneous human combustion and monstrous Infernals in Tokyo.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1664/103275l.jpg',
    isSample: true,
  },
  {
    id: 'sample-goblin-slayer',
    kind: 'anime',
    title: 'GOBLIN SLAYER',
    year: 2018,
    genre: 'Action, Dark Fantasy',
    description:
      'A lone adventurer dedicates his life to exterminating goblins using ruthless, practical tactics.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1719/95621l.jpg',
    isSample: true,
  },
  {
    id: 'sample-kakegurui',
    kind: 'anime',
    title: 'KAKEGURUI',
    year: 2017,
    genre: 'Mystery, Psychological',
    description:
      'At Hyakkaou Private Academy, social status is decided by high-stakes gambling.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/3/86578l.jpg',
    isSample: true,
  },
  {
    id: 'sample-mha',
    kind: 'anime',
    title: 'MY HERO ACADEMIA',
    year: 2016,
    genre: 'Action, Superhero',
    description:
      'Born without powers in a superhuman world, Izuku Midoriya inherits the quirk of the greatest hero.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/10/78745l.jpg',
    isSample: true,
  },
  {
    id: 'sample-ngnl',
    kind: 'anime',
    title: 'NO GAME NO LIFE',
    year: 2014,
    genre: 'Fantasy, Comedy',
    description:
      'Two undefeated gamer siblings are transported to a world where everything is decided by games.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1074/111944l.jpg',
    isSample: true,
  },
  {
    id: 'sample-perfect-blue',
    kind: 'anime',
    title: 'PERFECT BLUE',
    year: 1997,
    genre: 'Psychological, Thriller',
    description:
      'A pop idol leaves her group to become an actress, losing her grip on reality as a stalker closes in.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1254/134212l.jpg',
    isSample: true,
  },
  {
    id: 'sample-bunny-girl',
    kind: 'anime',
    title: 'RASCAL DOES NOT DREAM OF BUNNY GIRL SENPAI',
    year: 2018,
    genre: 'Romance, Supernatural',
    description:
      'Sakuta Azusagawa investigates Adolescence Syndrome after meeting an actress nobody else can see.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1301/93586l.jpg',
    isSample: true,
  },
  {
    id: 'sample-promised-neverland',
    kind: 'anime',
    title: 'THE PROMISED NEVERLAND',
    year: 2019,
    genre: 'Mystery, Thriller',
    description:
      'Orphans at Grace Field House discover a horrifying secret and plot a daring escape.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1830/118780l.jpg',
    isSample: true,
  },
  {
    id: 'sample-shield-hero',
    kind: 'anime',
    title: 'THE RISING OF THE SHIELD HERO',
    year: 2019,
    genre: 'Action, Fantasy',
    description:
      'Summoned as the Shield Hero and betrayed, Naofumi rises from nothing to defend the kingdom.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1490/101365l.jpg',
    isSample: true,
  },
  {
    id: 'sample-tokyo-ghoul',
    kind: 'anime',
    title: 'TOKYO GHOUL',
    year: 2014,
    genre: 'Action, Dark Fantasy',
    description:
      'College student Ken Kaneki becomes a half-ghoul after a fateful encounter and must survive in a hidden world.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1498/134443l.jpg',
    isSample: true,
  },
  {
    id: 'sample-wotakoi',
    kind: 'anime',
    title: 'WOTAKOI: LOVE IS HARD FOR OTAKU',
    year: 2018,
    genre: 'Comedy, Romance',
    description:
      'Two office-working otaku start dating and navigate relationships while hiding their hobbies.',
    poster_url: 'https://cdn.myanimelist.net/images/anime/1864/93518l.jpg',
    isSample: true,
  },
]

const FALLBACK_POSTER =
  'https://via.placeholder.com/300x450/1c1c22/f5a623?text=ANIME'

export default function Anime() {
  const { session } = useAuth()
  const user = session?.user ?? null
  const navigate = useNavigate()

  const [items, setItems] = useState<AnimeTitle[]>([])
  const [upcomingItems, setUpcomingItems] = useState<AnimeTitle[]>([])
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sortMode, setSortMode] = useState<'recent' | 'az'>('recent')
  const [bookmarksOnly, setBookmarksOnly] = useState(false)
  const [selectedGenre, setSelectedGenre] = useState<
    'All' | 'Action' | 'Comedy' | 'Romantic' | 'Thriller'
  >('All')
  const [heroIndex, setHeroIndex] = useState(0)
  const [topOffset, setTopOffset] = useState(0)
  const [popularOffset, setPopularOffset] = useState(0)

  // Modals
  const [selected, setSelected] = useState<AnimeTitle | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<AnimeTitle | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  // Form state
  const [formTitle, setFormTitle] = useState('')
  const [formYear, setFormYear] = useState('')
  const [formGenre, setFormGenre] = useState('')
  const [formDesc, setFormDesc] = useState('')
  const [formPoster, setFormPoster] = useState('')

  async function loadAnime() {
    setLoading(true)

    let dbItems: AnimeTitle[] = []
    if (supabase) {
      const { data, error } = await supabase
        .from('titles')
        .select('*')
        .eq('kind', 'anime')
        .order('created_at', { ascending: false })

      if (!error && data && data.length > 0) {
        dbItems = data as AnimeTitle[]
      }
    }

    // Fetch live anime + upcoming anime from Jikan (MyAnimeList) API
    let webItems: AnimeTitle[] = []
    let webUpcoming: AnimeTitle[] = []
    try {
      const [topRes, upcomingRes] = await Promise.all([
        fetch('https://api.jikan.moe/v4/top/anime?limit=25'),
        fetch('https://api.jikan.moe/v4/seasons/upcoming?limit=15'),
      ])

      if (topRes.ok) {
        const topJson = await topRes.json()
        webItems = (topJson.data ?? []).map((a: Record<string, unknown>) => ({
          id: `jikan-${a.mal_id}`,
          kind: 'anime' as const,
          title: String(a.title ?? '').toUpperCase(),
          year: (a.year as number | null) ?? null,
          genre:
            Array.isArray(a.genres) && a.genres.length > 0
              ? a.genres
                .map((g: { name?: string }) => g.name)
                .filter(Boolean)
                .join(', ')
              : null,
          description: (a.synopsis as string | null) ?? null,
          poster_url:
            ((a.images as { jpg?: { large_image_url?: string } })?.jpg
              ?.large_image_url as string | null) ?? null,
          isSample: true,
        }))
      }

      if (upcomingRes.ok) {
        const upJson = await upcomingRes.json()
        webUpcoming = (upJson.data ?? []).map((a: Record<string, unknown>) => ({
          id: `jikan-up-${a.mal_id}`,
          kind: 'anime' as const,
          title: String(a.title ?? '').toUpperCase(),
          year: (a.year as number | null) ?? null,
          genre:
            Array.isArray(a.genres) && a.genres.length > 0
              ? a.genres
                .map((g: { name?: string }) => g.name)
                .filter(Boolean)
                .join(', ')
              : null,
          description: (a.synopsis as string | null) ?? null,
          poster_url:
            ((a.images as { jpg?: { large_image_url?: string } })?.jpg
              ?.large_image_url as string | null) ?? null,
          isSample: true,
          isUpcoming: true,
        }))
      }
    } catch {
      // Fallback to SAMPLE_ANIME if offline
    }

    const baseList = dbItems.length > 0 ? dbItems : SAMPLE_ANIME
    const seen = new Set(baseList.map((i) => i.title.trim().toLowerCase()))
    const merged = [...baseList]
    for (const w of webItems) {
      const key = w.title.trim().toLowerCase()
      if (!seen.has(key)) {
        seen.add(key)
        merged.push(w)
      }
    }

    setItems(merged)
    setUpcomingItems(webUpcoming)
    setLoading(false)
  }

  async function loadFavorites() {
    if (!user || !supabase) {
      setFavoriteIds(new Set())
      return
    }
    const { data } = await supabase
      .from('favorites')
      .select('title_id')
      .eq('user_id', user.id)

    if (data) {
      setFavoriteIds(new Set(data.map((r) => r.title_id as string)))
    }
  }

  useEffect(() => {
    loadAnime()
  }, [])

  useEffect(() => {
    loadFavorites()
  }, [user])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = items.filter((item) => {
      if (q && !item.title.toLowerCase().includes(q)) return false
      if (bookmarksOnly && !favoriteIds.has(item.id)) return false
      if (selectedGenre !== 'All') {
        const g = (item.genre ?? '').toLowerCase()
        if (selectedGenre === 'Romantic') {
          if (!g.includes('romanc') && !g.includes('romantic')) return false
        } else if (!g.includes(selectedGenre.toLowerCase())) {
          return false
        }
      }
      return true
    })

    if (sortMode === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title))
    }

    // Recently added to old ones (newest year / created_at first)
    return [...list].sort((a, b) => {
      if (a.created_at && b.created_at) {
        return b.created_at.localeCompare(a.created_at)
      }
      return (b.year ?? 0) - (a.year ?? 0)
    })
  }, [items, search, bookmarksOnly, selectedGenre, sortMode, favoriteIds])

  const heroSlides = filtered.slice(0, 4)
  const activeHero = heroSlides[heroIndex % Math.max(heroSlides.length, 1)]

  const topSource = filtered.slice(0, 10)
  const topRow = topSource.slice(topOffset, topOffset + 5)
  const popularSource = filtered.length > 10 ? filtered.slice(10, 20) : filtered
  const popularRow = popularSource.slice(popularOffset, popularOffset + 5)
  const newReleasesSource = filtered.length > 20 ? filtered.slice(20) : filtered

  function openAddModal() {
    if (!user) {
      navigate('/login')
      return
    }
    setEditingItem(null)
    setFormTitle('')
    setFormYear('')
    setFormGenre('')
    setFormDesc('')
    setFormPoster('')
    setErrorMsg(null)
    setFormOpen(true)
  }

  function openEditModal(item: AnimeTitle) {
    if (!user) {
      navigate('/login')
      return
    }
    setEditingItem(item)
    setFormTitle(item.title)
    setFormYear(item.year ? String(item.year) : '')
    setFormGenre(item.genre ?? '')
    setFormDesc(item.description ?? '')
    setFormPoster(item.poster_url ?? '')
    setErrorMsg(null)
    setSelected(null)
    setFormOpen(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!user || !supabase) return
    if (!formTitle.trim()) {
      setErrorMsg('Title is required.')
      return
    }

    setSaving(true)
    setErrorMsg(null)

    const payload = {
      kind: 'anime' as const,
      title: formTitle.trim(),
      year: formYear ? Number(formYear) : null,
      genre: formGenre.trim() || null,
      description: formDesc.trim() || null,
      poster_url: formPoster.trim() || null,
      updated_by: user.id,
      updated_at: new Date().toISOString(),
    }

    if (editingItem && !editingItem.isSample) {
      const { error } = await supabase
        .from('titles')
        .update(payload)
        .eq('id', editingItem.id)

      if (error) {
        setErrorMsg(error.message)
        setSaving(false)
        return
      }
    } else {
      const { error } = await supabase.from('titles').insert({
        ...payload,
        created_by: user.id,
      })

      if (error) {
        setErrorMsg(error.message)
        setSaving(false)
        return
      }
    }

    setSaving(false)
    setFormOpen(false)
    await loadAnime()
  }

  async function handleDelete() {
    if (!selected || !user) return
    if (selected.isSample || !supabase) {
      setItems((prev) => prev.filter((i) => i.id !== selected.id))
      setSelected(null)
      setConfirmDelete(false)
      return
    }

    setSaving(true)
    const { error } = await supabase
      .from('titles')
      .delete()
      .eq('id', selected.id)

    setSaving(false)
    if (error) {
      setErrorMsg(error.message)
      return
    }
    setSelected(null)
    setConfirmDelete(false)
    await loadAnime()
  }

  async function toggleFavorite(e: React.MouseEvent, item: AnimeTitle) {
    e.stopPropagation()
    if (!user) {
      navigate('/login')
      return
    }
    if (item.isSample || !supabase) {
      setFavoriteIds((prev) => {
        const next = new Set(prev)
        if (next.has(item.id)) next.delete(item.id)
        else next.add(item.id)
        return next
      })
      return
    }

    const isFav = favoriteIds.has(item.id)
    if (isFav) {
      await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('title_id', item.id)
      setFavoriteIds((prev) => {
        const next = new Set(prev)
        next.delete(item.id)
        return next
      })
    } else {
      await supabase
        .from('favorites')
        .insert({ user_id: user.id, title_id: item.id })
      setFavoriteIds((prev) => new Set(prev).add(item.id))
    }
  }

  return (
    <div className="anime-page">
      {/* Top Bar */}
      <div className="anime-topbar">
        <div className="anime-subnav">
          <button
            type="button"
            className={`anime-nav-pill ${sortMode === 'az' ? 'active' : ''}`}
            onClick={() =>
              setSortMode((m) => (m === 'az' ? 'recent' : 'az'))
            }
          >
            A-Z
          </button>

          <button
            type="button"
            className={`anime-nav-pill ${bookmarksOnly ? 'active' : ''}`}
            onClick={() => setBookmarksOnly((b) => !b)}
          >
            Bookmarks
          </button>

          <select
            className="anime-genre-select"
            aria-label="Filter by genre"
            value={selectedGenre}
            onChange={(e) => {
              setSelectedGenre(
                e.target.value as
                | 'All'
                | 'Action'
                | 'Comedy'
                | 'Romantic'
                | 'Thriller',
              )
              setTopOffset(0)
              setPopularOffset(0)
            }}
          >
            <option value="All">Genre: All</option>
            <option value="Action">Action</option>
            <option value="Comedy">Comedy</option>
            <option value="Romantic">Romantic</option>
            <option value="Thriller">Thriller</option>
          </select>
        </div>

        <div className="anime-controls">
          <div className="anime-search-wrap">
            <input
              type="text"
              className="anime-search-input"
              placeholder="Search anime..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setTopOffset(0)
                setPopularOffset(0)
              }}
            />
            <span className="anime-search-icon">🔍</span>
          </div>

          <button
            type="button"
            className="anime-nav-pill"
            onClick={() => {
              if (filtered.length === 0) return
              const pick = filtered[Math.floor(Math.random() * filtered.length)]
              setConfirmDelete(false)
              setSelected(pick)
            }}
            title="Pick a random anime"
          >
            🎲 Surprise Me
          </button>

          <button type="button" className="btn-gold" onClick={openAddModal}>
            + Add Anime
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      {activeHero && (
        <section
          className="anime-hero"
          style={{
            backgroundImage: `url(${activeHero.banner_url || activeHero.poster_url || FALLBACK_POSTER})`,
          }}
        >
          <div className="anime-hero-overlay" />
          <div className="anime-hero-content">
            <div className="anime-hero-inner">
              <h2 className="anime-hero-title">{activeHero.title}</h2>

              <div className="anime-hero-badges">
                {activeHero.year && (
                  <span className="anime-badge anime-badge-gold">
                    {activeHero.year}
                  </span>
                )}
                {activeHero.genre && (
                  <span className="anime-badge">{activeHero.genre}</span>
                )}
                <span className="anime-badge">ANIME</span>
              </div>

              <p className="anime-hero-desc">
                {activeHero.description || 'No description available.'}
              </p>

              <div className="anime-hero-actions">
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    setConfirmDelete(false)
                    setSelected(activeHero)
                  }}
                >
                  View Details
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={(e) => toggleFavorite(e, activeHero)}
                >
                  {favoriteIds.has(activeHero.id)
                    ? '♥ Favourited'
                    : '♡ Add Favourite'}
                </button>
              </div>
            </div>
          </div>

          {heroSlides.length > 1 && (
            <div className="anime-hero-dots">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show ${slide.title}`}
                  className={`anime-dot ${idx === heroIndex % heroSlides.length ? 'active' : ''
                    }`}
                  onClick={() => setHeroIndex(idx)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {loading ? (
        <div className="anime-empty">Loading anime catalogue...</div>
      ) : filtered.length === 0 ? (
        <div className="anime-empty">
          No anime found matching "{search}".
        </div>
      ) : (
        <>
          {/* Section 1: Featured / Top Anime */}
          <section className="anime-section">
            <div className="anime-section-header">
              <h3 className="anime-section-title">TOP ANIME</h3>
              <div className="anime-section-line" />
            </div>

            <div className="anime-carousel-wrap">
              {topOffset > 0 && (
                <button
                  type="button"
                  className="anime-carousel-arrow left"
                  onClick={() => setTopOffset((o) => Math.max(0, o - 1))}
                  aria-label="Previous"
                >
                  ‹
                </button>
              )}

              <div className="anime-poster-grid">
                {topRow.map((item) => (
                  <div
                    key={item.id}
                    className="anime-poster-card"
                    onClick={() => {
                      setConfirmDelete(false)
                      setSelected(item)
                    }}
                  >
                    <div className="anime-poster-frame">
                      {item.year && (
                        <span className="anime-year-badge">{item.year}</span>
                      )}
                      <button
                        type="button"
                        className={`anime-fav-btn ${favoriteIds.has(item.id) ? 'is-fav' : ''
                          }`}
                        onClick={(e) => toggleFavorite(e, item)}
                        title="Toggle favourite"
                      >
                        {favoriteIds.has(item.id) ? '♥' : '♡'}
                      </button>
                      <img
                        className="anime-poster-img"
                        src={item.poster_url || FALLBACK_POSTER}
                        alt={item.title}
                        loading="lazy"
                      />
                    </div>
                    <p className="anime-poster-title">{item.title}</p>
                  </div>
                ))}
              </div>

              {topOffset + 5 < topSource.length && (
                <button
                  type="button"
                  className="anime-carousel-arrow"
                  onClick={() => setTopOffset((o) => o + 1)}
                  aria-label="Next"
                >
                  ›
                </button>
              )}
            </div>
          </section>

          {/* Section 2: Popular Series */}
          <section className="anime-section">
            <div className="anime-section-header">
              <h3 className="anime-section-title">POPULAR SERIES</h3>
              <div className="anime-section-line" />
            </div>

            <div className="anime-carousel-wrap">
              {popularOffset > 0 && (
                <button
                  type="button"
                  className="anime-carousel-arrow left"
                  onClick={() => setPopularOffset((o) => Math.max(0, o - 1))}
                  aria-label="Previous"
                >
                  ‹
                </button>
              )}

              <div className="anime-poster-grid">
                {popularRow.map((item) => (
                  <div
                    key={`pop-${item.id}`}
                    className="anime-poster-card"
                    onClick={() => {
                      setConfirmDelete(false)
                      setSelected(item)
                    }}
                  >
                    <div className="anime-poster-frame">
                      {item.year && (
                        <span className="anime-year-badge">{item.year}</span>
                      )}
                      <button
                        type="button"
                        className={`anime-fav-btn ${favoriteIds.has(item.id) ? 'is-fav' : ''
                          }`}
                        onClick={(e) => toggleFavorite(e, item)}
                        title="Toggle favourite"
                      >
                        {favoriteIds.has(item.id) ? '♥' : '♡'}
                      </button>
                      <img
                        className="anime-poster-img"
                        src={item.poster_url || FALLBACK_POSTER}
                        alt={item.title}
                        loading="lazy"
                      />
                    </div>
                    <p className="anime-poster-title">{item.title}</p>
                  </div>
                ))}
              </div>

              {popularOffset + 5 < popularSource.length && (
                <button
                  type="button"
                  className="anime-carousel-arrow"
                  onClick={() => setPopularOffset((o) => o + 1)}
                  aria-label="Next"
                >
                  ›
                </button>
              )}
            </div>
          </section>

          {/* Section 2.5: Upcoming Anime */}
          {upcomingItems.length > 0 && (
            <section className="anime-section">
              <div className="anime-section-header">
                <h3 className="anime-section-title">UPCOMING</h3>
                <div className="anime-section-line" />
              </div>

              <div className="anime-poster-grid">
                {upcomingItems.slice(0, 10).map((item) => (
                  <div
                    key={item.id}
                    className="anime-poster-card"
                    onClick={() => {
                      setConfirmDelete(false)
                      setSelected(item)
                    }}
                  >
                    <div className="anime-poster-frame">
                      {item.year && (
                        <span className="anime-year-badge">{item.year}</span>
                      )}
                      <span className="anime-upcoming-badge">Upcoming</span>
                      <button
                        type="button"
                        className={`anime-fav-btn ${favoriteIds.has(item.id) ? 'is-fav' : ''
                          }`}
                        onClick={(e) => toggleFavorite(e, item)}
                        title="Toggle favourite"
                      >
                        {favoriteIds.has(item.id) ? '♥' : '♡'}
                      </button>
                      <img
                        className="anime-poster-img"
                        src={item.poster_url || FALLBACK_POSTER}
                        alt={item.title}
                        loading="lazy"
                      />
                    </div>
                    <p className="anime-poster-title">{item.title}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section 3: New Releases / Full Catalogue */}
          <section className="anime-section">
            <div className="anime-section-header">
              <h3 className="anime-section-title">NEW RELEASES</h3>
              <div className="anime-section-line" />
            </div>

            <div className="anime-compact-grid">
              {newReleasesSource.map((item) => (
                <div
                  key={`grid-${item.id}`}
                  className="anime-compact-card"
                  onClick={() => {
                    setConfirmDelete(false)
                    setSelected(item)
                  }}
                >
                  <img
                    className="anime-compact-thumb"
                    src={item.poster_url || FALLBACK_POSTER}
                    alt={item.title}
                    loading="lazy"
                  />
                  <div className="anime-compact-info">
                    <h4 className="anime-compact-title">{item.title}</h4>
                    <p className="anime-compact-desc">
                      {item.description || 'No description available.'}
                    </p>
                    <span className="anime-compact-link">
                      VIEW DETAILS →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Details Modal */}
      {selected && (
        <div
          className="anime-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div className="anime-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="anime-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="anime-detail-layout">
              <img
                className="anime-detail-poster"
                src={selected.poster_url || FALLBACK_POSTER}
                alt={selected.title}
              />
              <div>
                <h2 style={{ margin: '0 0 0.5rem', textTransform: 'uppercase' }}>
                  {selected.title}
                </h2>
                <div className="anime-hero-badges">
                  <span className="anime-badge anime-badge-gold">
                    Launched: {selected.year ?? 'N/A'}
                  </span>
                  <span className="anime-badge">
                    Genre: {selected.genre || 'N/A'}
                  </span>
                  {selected.score && (
                    <span className="anime-badge anime-badge-gold">
                      ★ {selected.score.toFixed(1)}
                    </span>
                  )}
                </div>
                <p style={{ color: '#c8c8d2', lineHeight: 1.55, fontSize: '0.9rem' }}>
                  {selected.description || 'No description provided.'}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.6rem',
                    marginTop: '1.25rem',
                  }}
                >
                  <button
                    type="button"
                    className="btn-gold"
                    onClick={(e) => toggleFavorite(e, selected)}
                  >
                    {favoriteIds.has(selected.id)
                      ? '♥ Favourited'
                      : '♡ Favourite'}
                  </button>

                  {user && (
                    <>
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() => openEditModal(selected)}
                      >
                        Edit
                      </button>

                      {!confirmDelete ? (
                        <button
                          type="button"
                          className="btn-danger"
                          onClick={() => setConfirmDelete(true)}
                        >
                          Delete
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn-danger"
                          disabled={saving}
                          onClick={handleDelete}
                        >
                          {saving ? 'Deleting...' : 'Confirm Delete?'}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {formOpen && (
        <div
          className="anime-modal-backdrop"
          onClick={() => setFormOpen(false)}
        >
          <div className="anime-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="anime-modal-close"
              onClick={() => setFormOpen(false)}
              aria-label="Close"
            >
              ×
            </button>

            <h2 style={{ margin: '0 0 1.25rem', textTransform: 'uppercase' }}>
              {editingItem ? 'Edit Anime' : 'Add Anime'}
            </h2>

            {errorMsg && (
              <p style={{ color: '#ff6b6b', marginBottom: '1rem', fontSize: '0.85rem' }}>
                {errorMsg}
              </p>
            )}

            <form className="anime-form" onSubmit={handleSave}>
              <div className="anime-form-group">
                <label htmlFor="anime-title">Title *</label>
                <input
                  id="anime-title"
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Sousou no Frieren"
                />
              </div>

              <div className="anime-form-row">
                <div className="anime-form-group">
                  <label htmlFor="anime-year">Release Year</label>
                  <input
                    id="anime-year"
                    type="number"
                    value={formYear}
                    onChange={(e) => setFormYear(e.target.value)}
                    placeholder="2023"
                  />
                </div>
                <div className="anime-form-group">
                  <label htmlFor="anime-genre">Genre</label>
                  <input
                    id="anime-genre"
                    type="text"
                    value={formGenre}
                    onChange={(e) => setFormGenre(e.target.value)}
                    placeholder="Action, Fantasy"
                  />
                </div>
              </div>

              <div className="anime-form-group">
                <label htmlFor="anime-poster">Poster Image URL</label>
                <input
                  id="anime-poster"
                  type="url"
                  value={formPoster}
                  onChange={(e) => setFormPoster(e.target.value)}
                  placeholder="https://..."
                />
              </div>

              <div className="anime-form-group">
                <label htmlFor="anime-desc">Short Description</label>
                <textarea
                  id="anime-desc"
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Brief synopsis..."
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setFormOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-gold" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Anime'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
