import { BlogPageClient } from "@/components/BlogPageClient";
import { BLOG_POSTS } from "@/data/blogs";

export default function BlogPage() {
  return <BlogPageClient posts={BLOG_POSTS} />;
}
