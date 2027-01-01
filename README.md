```pallette
FEFEFE
3A3053
E0DCE5
7B3BCB
FFFFFF
```

## Adding a portfolio project

1. Put a screenshot in `public/images/projects/`. Landscape, about 1600 x 1000 pixels, works best.
2. Add an entry to `src/data/projects.json`, or replace one of the examples:

```json
{
  "slug": "my-project",
  "title": "My project",
  "category": "Website",
  "summary": "Who it was for and what it helps them do.",
  "technologies": ["Next.js"],
  "image": "/images/projects/my-project.jpg",
  "url": "https://example.com",
  "featured": true,
  "published": true
}
```

- `slug` must be different for every project.
- `image` and `url` are optional. Leave the line out if you don't have one.
- `featured` also shows the project on the home page.
- `published: false` shows the project only when you run `npm run dev`, not on the live site.
