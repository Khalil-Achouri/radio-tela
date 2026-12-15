# Handoff notes for the Radio Tela team

## Scope
This implementation is only the `Accueil` page. Shared pieces are separated so they can be reused across the other pages.

## Reusable exports

```jsx
import Header from './components/shared/Header.jsx';
import Footer from './components/shared/Footer.jsx';
import BrandLogo from './components/shared/BrandLogo.jsx';
import NewsCard from './components/home/NewsCard.jsx';
import ArticleCard from './components/home/ArticleCard.jsx';
```

`NewsCard` receives `{ news }`; `ArticleCard` receives `{ article }`.

## Current interactive behavior

- Mobile menu opens/closes.
- Hero carousel indicators and previous/next controls change the featured story.
- News category chips filter the sample news data.
- News and article carousels can be scrolled with their arrow controls.
- Search currently shows a small “coming soon” message. It is not connected to a search service.

## Before merging

- Align the project-wide routing approach with the project lead, then add routes in `App.jsx`.
- Move any global header/footer styles into the team-wide stylesheet if a shared style system is introduced.
- Replace sample content and placeholder photography with approved content/assets.
- Confirm whether the final phone number, email and social destinations supplied in the visual are real project content or design placeholders.
