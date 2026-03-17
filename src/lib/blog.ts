import { supabase } from "./supabase";
import { renderMarkdown } from "./markdown";

export interface BlogPost {
  id: string;
  title: string;
  body: string;
  metadata: {
    slug?: string;
    meta_description?: string;
    target_keyword?: string;
    word_count?: number;
    h2_sections?: number;
  };
  published_at: string | null;
  created_at: string;
  agent_name: string | null;
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getSlug(post: BlogPost): string {
  return post.metadata?.slug || slugify(post.title);
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  if (!supabase) {
    console.warn("Supabase not configured — returning empty posts");
    return [];
  }

  const { data, error } = await supabase
    .from("marketing_content")
    .select("id, title, body, metadata, published_at, created_at, agent_name")
    .eq("content_type", "blog_post")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching posts:", error);
    return [];
  }

  return data || [];
}

export async function getPostBySlug(
  slug: string
): Promise<(BlogPost & { html: string }) | null> {
  const posts = await getPublishedPosts();
  const post = posts.find((p) => getSlug(p) === slug);

  if (!post) return null;

  const html = await renderMarkdown(post.body);
  return { ...post, html };
}

export async function getAllSlugs(): Promise<string[]> {
  const posts = await getPublishedPosts();
  return posts.map(getSlug);
}

export function getExcerpt(body: string, maxLength = 160): string {
  const plain = body
    .replace(/#{1,6}\s/g, "")
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\n/g, " ")
    .trim();
  return plain.length > maxLength
    ? plain.substring(0, maxLength) + "..."
    : plain;
}
