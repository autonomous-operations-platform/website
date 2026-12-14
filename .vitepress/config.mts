import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { readdirSync, readFileSync, statSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));

interface BlogPost {
  title: string;
  date: string;
  url: string;
}

function getBlogSidebar() {
  const blogDir = resolve(__dirname, "../blog");

  function collectMdFiles(dir: string): string[] {
    const results: string[] = [];
    for (const entry of readdirSync(dir)) {
      const full = resolve(dir, entry);
      if (statSync(full).isDirectory()) {
        results.push(...collectMdFiles(full));
      } else if (entry.endsWith(".md") && entry !== "index.md") {
        results.push(full);
      }
    }
    return results;
  }

  const posts: BlogPost[] = [];
  for (const file of collectMdFiles(blogDir)) {
    const content = readFileSync(file, "utf-8");
    const titleMatch = content.match(/^title:\s*["']?(.+?)["']?\s*$/m);
    const dateMatch = content.match(/^date:\s*(\S+)/m);
    const title = titleMatch?.[1] ?? file;
    const date = dateMatch?.[1] ?? "1970-01-01";
    const rel = file.slice(blogDir.length + 1).replace(/\\/g, "/");
    const url = "/blog/" + rel.replace(/\.md$/, ".html");
    posts.push({ title, date, url });
  }

  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const byYear = new Map<string, BlogPost[]>();
  for (const post of posts) {
    const year = new Date(post.date).getFullYear().toString();
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year)!.push(post);
  }

  return Array.from(byYear.entries())
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, yearPosts]) => ({
      text: year,
      items: yearPosts.map((p) => ({ text: p.title, link: p.url })),
    }));
}

// https://vitepress.dev/reference/site-config
const config = withMermaid(
  defineConfig({
    vite: {
      resolve: {
        alias: [
          {
            find: /^.*\/VPFeature\.vue$/,
            replacement: resolve(__dirname, "./theme/VPFeature.vue"),
          },
        ],
      },
      optimizeDeps: {
        include: [
          "fastdom",
          "fastdom/extensions/fastdom-promised.js",
          "cytoscape-fcose",
          "dayjs/plugin/duration",
        ],
      },
    },
    ignoreDeadLinks: [
      /^\.\/LICENSE$/,
      /^\.\/REUSE\.toml$/,
      /^\.\/AGENTS(\.md)?$/,
      /^\.\/outcomes$/,
    ],
    title: "Autonomous Operations",
    head: [
      [
        "link",
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/assets/img/logo/autonomous-operations-icon-color.svg",
        },
      ],
    ],
    description: "Run your infrastructure autonomously.",
    lastUpdated: true,
    themeConfig: {
      // https://vitepress.dev/reference/default-theme-config
      nav: [
        { text: "Home", link: "/" },
        { text: "Documentation", link: "/docs/", activeMatch: "/docs/" },
        { text: "Blog", link: "/blog/", activeMatch: "/blog/" },
      ],

      logo: {
        src: "/assets/img/logo/autonomous-operations-icon-color.svg",
        width: 24,
        height: 24,
      },

      socialLinks: [
        {
          icon: "github",
          link: "https://github.com/autonomous-operations-platform",
        },
      ],

      sidebar: {
        "/blog/": getBlogSidebar(),
        "/docs/": [
          {
            text: "Introduction",
            collapsed: true,
            link: "/docs/introduction/",
            items: [
              { text: "Motivation", link: "/docs/introduction/motivation" },
              {
                text: "Design Principles",
                link: "/docs/introduction/principles",
              },
              { text: "Architecture", link: "/docs/introduction/architecture" },
              {
                text: "Core Components",
                link: "/docs/introduction/components",
              },
            ],
          },
          {
            text: "Adoption Guide",
            collapsed: true,
            link: "/docs/adoption/",
            items: [
              {
                text: "Build Your Own Satellite",
                link: "/docs/adoption/build-your-own-satellite",
              },
              {
                text: "How To Deploy",
                link: "/docs/adoption/how-to-deploy",
              },
            ],
          },
          {
            text: "Autonomous Operations Satellite",
            collapsed: true,
            link: "/docs/aos/",
            items: [
              { text: "Overview", link: "/docs/aos/overview" },
              {
                text: "Design Principles",
                link: "/docs/aos/design-principles",
              },
              {
                text: "Architecture",
                collapsed: true,
                link: "/docs/aos/architecture",
                items: [
                  {
                    text: "Collectors",
                    link: "/docs/aos/architecture/collector",
                  },
                  {
                    text: "Observers",
                    link: "/docs/aos/architecture/observer",
                  },
                  {
                    text: "Operators",
                    link: "/docs/aos/architecture/operator",
                  },
                  {
                    text: "Satellite Record Store",
                    link: "/docs/aos/architecture/srs",
                  },
                ],
              },
              {
                text: "OCM Bundle",
                link: "/docs/aos/aos-ocm-bundle",
              },
            ],
          },
          {
            text: "Insight and Automation Platform",
            link: "/docs/iap/",
            collapsed: true,
            items: [],
          },
          {
            text: "Operational Context Graph",
            link: "https://operational-context-graph.dev",
            items: [],
          },
        ],
      },
    },
  }),
);

export default config;
