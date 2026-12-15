# Product: FavScreen (Movies, Anime & Web Series)

## Overview

**FavScreen** is a simple web app where people build a shared catalogue of **movies**, **anime** and **web series**.
Any registered user can add, view, edit and delete titles in the catalogue. Each user can also mark
titles as **favourites**, and their favourites appear on their own **profile page**.

## Users

| User | Can do |
|---|---|
| Visitor (not logged in) | Browse the Home, Movies, Anime and Web Series pages. Register or log in. |
| Registered user | Everything a visitor can do, plus: add, edit and delete titles; add or remove favourites; view their profile. |

## Pages

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Welcome page with links to the three categories. |
| Movies | `/movies` | List of all movies. Add, edit and delete buttons for logged-in users. |
| Anime | `/anime` | Same as Movies, for anime. |
| Web Series | `/web-series` | Same as Movies, for web series. |
| Login | `/login` | Log in with email and password. |
| Register | `/register` | Create an account with email and password. |
| User profile | `/user` | The user's email, their favourites grouped by Movies / Anime / Web Series, and a Log out button. |

The nav bar is on every page and has links to Home, Movies, Anime and Web Series. On the right is a
button that reads **Log in** when logged out and **User info** when logged in.

## Features

### 1. Accounts (Supabase Auth)
- Register with email and password (minimum 6 characters).
- Log in and log out.
- Your session stays active after you refresh the page.
- Pages that need an account send logged-out visitors to `/login`.

### 2. Catalogue CRUD (Movies, Anime, Web Series)
Every category works the same way.

- **Create:** a logged-in user adds a title with:
  - title (required)
  - release year
  - genre
  - short description
  - poster image URL
- **Read:** anyone can see the list, search it by title, and open a title's details.
- **Update:** any logged-in user can edit any title's details.
- **Delete:** any logged-in user can delete a title. The app asks them to confirm first.
- Each title records who added it and when, and who last edited it.

### 3. Favourites
- A logged-in user can mark any title as a favourite with a heart button, and can unmark it.
- A user can favourite each title only once.
- Favourites belong to that user only. Other users can't see or change them.
- The profile page shows the user's favourites in three groups: Movies, Anime and Web Series.
- Deleting a title also removes it from everyone's favourites.

## Data model (Supabase / Postgres)

```sql
-- One table for all three kinds of title
create table titles (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null check (kind in ('movie', 'anime', 'web_series')),
  title       text not null,
  year        int,
  genre       text,
  description text,
  poster_url  text,
  created_by  uuid references auth.users(id),
  updated_by  uuid references auth.users(id),
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

create table favorites (
  user_id    uuid references auth.users(id) on delete cascade,
  title_id   uuid references titles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, title_id)
);
```

### Access rules (Row Level Security)

| Table | Read | Insert | Update | Delete |
|---|---|---|---|---|
| `titles` | Everyone | Logged-in users | Logged-in users | Logged-in users |
| `favorites` | The owner only | The owner only | — | The owner only |

## Tech stack

- **Frontend:** React + TypeScript, built with Vite, with React Router for pages.
- **Backend:** Supabase (Auth + Postgres + Row Level Security). The app has no server code of its own.
- **Configuration:** `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. See `.env.example`.

## Current status

| Item | Status |
|---|---|
| Nav bar and page routes | Done |
| Login, sign up and log out (on one page) | Done |
| Separate Register page | To do |
| Movies / Anime / Web Series pages | Placeholder only |
| Catalogue CRUD | To do |
| Favourites | To do |
| Profile page with favourites | Shows the email only |

## Open questions

1. Should any user be able to edit or delete titles that **other** users added, or only their own?
   This document currently assumes anyone can.
2. Should users have to confirm their email before they can log in? This is Supabase's default.
3. Should profile pages be visible to other users, or only to their owner?

## Out of scope (for now)

- Ratings, reviews and comments
- Image uploads (posters are links to images only)
- Admin roles and moderation
