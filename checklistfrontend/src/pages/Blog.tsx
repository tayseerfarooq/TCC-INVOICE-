import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { API_BASE_URL } from "@/lib/api";

interface BlogPostPreview {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  authorName: string;
  publishedAt: string | null;
  createdAt: string;
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPostPreview[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blog`);
        if (res.ok) {
          const data = await res.json();
          setPosts(data.data || []);
        }
      } catch (err) {
        console.error("Failed to load blog posts:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Layout>
      <PageHero
        title="Our Blog"
        subtitle="Insights, updates, and expert guidance on compliance, legal frameworks, and business best practices."
        kicker="Knowledge Hub"
      />

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted rounded-2xl h-52 mb-4" />
                  <div className="bg-muted h-6 rounded w-3/4 mb-2" />
                  <div className="bg-muted h-4 rounded w-full mb-1" />
                  <div className="bg-muted h-4 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                No articles yet
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                We're working on bringing you valuable insights and updates.
                Check back soon!
              </p>
            </div>
          ) : (
            <>
              {/* Featured post (first post) */}
              {posts.length > 0 && (
                <Link to={`/blog/${posts[0].slug}`} className="block group mb-12">
                  <Card className="overflow-hidden border-border bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="grid lg:grid-cols-2 gap-0">
                      {posts[0].coverImage ? (
                        <div className="relative overflow-hidden aspect-[16/10] lg:aspect-auto">
                          <img
                            src={`${API_BASE_URL}/uploads/blog/${posts[0].coverImage}`}
                            alt={posts[0].title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-accent/10 via-accent/5 to-muted/30 flex items-center justify-center aspect-[16/10] lg:aspect-auto">
                          <BookOpen className="h-16 w-16 text-accent/30" />
                        </div>
                      )}
                      <CardContent className="p-8 lg:p-10 flex flex-col justify-center">
                        <span className="inline-block bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 w-fit">
                          Featured
                        </span>
                        <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors leading-tight">
                          {posts[0].title}
                        </h2>
                        {posts[0].excerpt && (
                          <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                            {posts[0].excerpt}
                          </p>
                        )}
                        <div className="flex items-center gap-5 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5" />
                            <span>{posts[0].authorName}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{formatDate(posts[0].publishedAt || posts[0].createdAt)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
              )}

              {/* Remaining posts grid */}
              {posts.length > 1 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {posts.slice(1).map((post, index) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.slug}`}
                      className="group block"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <Card className="overflow-hidden h-full border-border bg-card hover:shadow-xl hover:-translate-y-1 hover:border-accent/30 transition-all duration-300">
                        {post.coverImage ? (
                          <div className="relative overflow-hidden aspect-[16/10]">
                            <img
                              src={`${API_BASE_URL}/uploads/blog/${post.coverImage}`}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        ) : (
                          <div className="bg-gradient-to-br from-accent/10 via-accent/5 to-muted/30 flex items-center justify-center aspect-[16/10]">
                            <BookOpen className="h-10 w-10 text-accent/25" />
                          </div>
                        )}
                        <CardContent className="p-6">
                          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                            {post.title}
                          </h3>
                          {post.excerpt && (
                            <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                              {post.excerpt}
                            </p>
                          )}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                <span>{post.authorName}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
