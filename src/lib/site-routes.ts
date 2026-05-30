export const siteRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  {
    path: "/excursions",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/briksdal-glacier-discovery",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/mount-stranda-panoramic-views",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/viking-heritage-village-walk",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/tvinnefossen-waterfall",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/private-nordfjordeid-highlights",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/nordfjordeid-port-guide",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/one-day-in-nordfjordeid",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/is-nordfjordeid-worth-visiting",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/best-time-to-visit-nordfjordeid",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
] as const;
