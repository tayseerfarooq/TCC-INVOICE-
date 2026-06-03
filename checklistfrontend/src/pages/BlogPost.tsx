import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, User, BookOpen } from "lucide-react";
import DOMPurify from "dompurify";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { API_BASE_URL } from "@/lib/api";

interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  authorName: string;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blog/post/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data.data);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };
    if (slug) fetchPost();
  }, [slug]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="pt-32 pb-20 max-w-4xl mx-auto px-4">
          <div className="animate-pulse space-y-6">
            <div className="bg-muted h-8 rounded w-1/3" />
            <div className="bg-muted h-12 rounded w-2/3" />
            <div className="bg-muted rounded-2xl h-80" />
            <div className="space-y-3">
              <div className="bg-muted h-4 rounded w-full" />
              <div className="bg-muted h-4 rounded w-full" />
              <div className="bg-muted h-4 rounded w-3/4" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="pt-32 pb-20 text-center">
          <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="h-10 w-10 text-accent" />
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-3">
            Post not found
          </h2>
          <p className="text-muted-foreground mb-8">
            This article may have been removed or is no longer available.
          </p>
          <Link to="/blog">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="pt-28 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          {/* Title */}
          <h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {post.title}
          </h1>

          {/* Author & Date */}
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-accent/10 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {post.authorName}
                </p>
                <p className="text-xs text-muted-foreground">Author</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(post.publishedAt || post.createdAt)}</span>
            </div>
          </div>

          {/* Cover Image */}
          {post.coverImage && (
            <div className="rounded-2xl overflow-hidden mb-10 border border-border shadow-lg">
              <img
                src={`${API_BASE_URL}/uploads/blog/${post.coverImage}`}
                alt={post.title}
                className="w-full h-auto max-h-[500px] object-cover"
              />
            </div>
          )}

          {/* Content — sanitized with DOMPurify to prevent XSS */}
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
          />

          {/* Bottom divider and back link */}
          <div className="mt-16 pt-8 border-t border-border">
            <Link to="/blog">
              <Button variant="outline" className="rounded-lg">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to all articles
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default BlogPost;
