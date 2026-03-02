import { MetadataRoute } from "next";
import { projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://alexrivera.design";

    const staticPages = [
        { url: baseUrl, lastModified: new Date() },
        { url: `${baseUrl}/about`, lastModified: new Date() },
        { url: `${baseUrl}/services`, lastModified: new Date() },
        { url: `${baseUrl}/work`, lastModified: new Date() },
        { url: `${baseUrl}/case-studies`, lastModified: new Date() },
        { url: `${baseUrl}/contact`, lastModified: new Date() },
    ];

    const projectPages = projects.map((p) => ({
        url: `${baseUrl}/case-studies/${p.id}`,
        lastModified: new Date(),
    }));

    return [...staticPages, ...projectPages];
}
