import type { MetaRecord } from "nextra";

export default {
  index: {
    display: "hidden",
    theme: {
      layout: "full",
      toc: false,
      pagination: false,
      timestamp: false,
      breadcrumb: false,
      sidebar: false,
    },
  },
  halozat: { type: "page", title: "Hálózat" },
  py: { type: "page", title: "Python" },
  web: { type: "page", title: "Web" },
  gyakorlas: { type: "page", title: "Gyakorlás", theme: { timestamp: false } },
} satisfies MetaRecord;
