export type TitleKind = 'movie' | 'anime' | 'web_series'

export type TitleRecord = {
  id: string
  kind: TitleKind
  title: string
  year: number | null
  genre: string | null
  description: string | null
  poster_url: string | null
  created_by: string
  updated_by: string | null
  created_at: string
  updated_at: string
}

export type TitleInput = {
  title: string
  year: number | null
  genre: string | null
  description: string | null
  poster_url: string | null
}
