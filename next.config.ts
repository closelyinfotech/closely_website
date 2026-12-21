export default {
  images: {
    imageSizes: [32, 48, 64, 96, 128, 160, 192, 256, 320, 384, 480, 560],
  },
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
    // Exclude the local fixtures from the client graph, even during precompilation.
    resolveAlias: {
      "@/components/ui/StoryPreview": process.env.NODE_ENV === "development"
        ? "./src/components/ui/StoryPreview.tsx"
        : "./src/components/ui/NoStoryPreview.tsx",
    },
  },
};
