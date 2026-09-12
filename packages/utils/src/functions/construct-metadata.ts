import { Metadata } from "next"

export function constructMetadata({
  title,
  fullTitle,
  description = "Turn client work into a profitable business. Figtree helps freelancers and agencies prevent scope creep, automate payments, and manage engagements seamlessly.",
  image = "https://assets.dub.co/thumbnail.jpg",
  video,
  icons = [
    {
      rel: "apple-touch-icon",
      sizes: "32x32",
      url: "https://74qvd2oqx6.ufs.sh/f/sZ5ZgtiCABhZHm5BZJf3oyiS6sRPgQL1vcBAa5pOUzjwnrX0",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      url: "https://74qvd2oqx6.ufs.sh/f/sZ5ZgtiCABhZHm5BZJf3oyiS6sRPgQL1vcBAa5pOUzjwnrX0",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      url: "https://74qvd2oqx6.ufs.sh/f/sZ5ZgtiCABhZrqqc5Fts0DQKX2tYFwx97SaCHhgojd4NG5em",
    },
  ],
  url,
  canonicalUrl,
  noIndex = false,
  manifest,
}: {
  title?: string
  fullTitle?: string
  description?: string
  image?: string | null
  video?: string | null
  icons?: Metadata["icons"]
  url?: string
  canonicalUrl?: string
  noIndex?: boolean
  manifest?: string | URL | null
} = {}): Metadata {
  return {
    title:
      fullTitle ||
      (title
        ? `${title} | Figtree`
        : "Figtree - Turn client work into a profitable business."),
    description,
    openGraph: {
      title,
      description,
      ...(image && {
        images: image,
      }),
      url,
      ...(video && {
        videos: video,
      }),
    },
    twitter: {
      title,
      description,
      ...(image && {
        card: "summary_large_image",
        images: [image],
      }),
      ...(video && {
        player: video,
      }),
      creator: "@jeanmako",
    },
    icons,
    metadataBase: new URL("https://figtree.com"),
    ...((url || canonicalUrl) && {
      alternates: {
        canonical: url || canonicalUrl,
      },
    }),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
    ...(manifest && {
      manifest,
    }),
  }
}
