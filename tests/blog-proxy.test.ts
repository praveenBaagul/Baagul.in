import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { proxyBlog } from "@/lib/wordpress-blog-proxy";

const ORIGIN = "https://wp.example.test";

beforeEach(() => {
  vi.stubEnv("WORDPRESS_BLOG_ORIGIN", ORIGIN);
  vi.stubEnv("BLOG_PUBLIC_ORIGIN", "https://baagul.in");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("blog feed proxy", () => {
  it("busts the CDN cache upstream but never shows the parameter publicly", async () => {
    const fetchMock = vi.fn(async (input: URL | RequestInfo) => {
      const self = String(input); // WordPress echoes the request URL as atom:link rel="self"
      return new Response(
        `<rss><channel><atom:link href="${self}" rel="self" /><link>${ORIGIN}/</link></channel></rss>`,
        { headers: { "Content-Type": "application/rss+xml" } },
      );
    });
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyBlog(new Request("https://baagul.in/blog/feed?cachetest=1"));
    const body = await response.text();

    const upstream = new URL(String(fetchMock.mock.calls[0][0]));
    expect(upstream.pathname).toBe("/feed");
    expect(upstream.searchParams.get("_fresh")).toMatch(/^\d+$/);
    expect(response.status).toBe(200);
    expect(body).toContain('href="https://baagul.in/blog/feed"');
    expect(body).not.toContain("_fresh");
  });

  it("does not add the parameter to uploads, which keep their CDN copy", async () => {
    const fetchMock = vi.fn(async () => new Response(new Uint8Array([1, 2, 3]), { headers: { "Content-Type": "image/png" } }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyBlog(new Request("https://baagul.in/blog/wp-content/uploads/2026/11/a.png"));
    expect(response.status).toBe(200);
    expect(new URL(String((fetchMock.mock.calls[0] as unknown[])[0])).search).toBe("");
  });
});
