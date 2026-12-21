export default {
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
