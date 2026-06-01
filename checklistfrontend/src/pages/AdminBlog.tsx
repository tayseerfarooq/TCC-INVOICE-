import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  Plus, FileText, Edit, Trash2, Eye, EyeOff, Image as ImageIcon, X,
  Bold, Italic, Heading2, Heading3, List, ListOrdered, Quote, Link as LinkIcon,
  Type, Minus,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch, API_BASE_URL } from "@/lib/api";

interface BlogPost {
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
  updatedAt: string;
}

// ─── Rich Text Toolbar ───
const ToolbarButton = ({
  onClick, active, children, title,
}: {
  onClick: () => void;
  active?: boolean;
  children: React.ReactNode;
  title: string;
}) => (
  <button
    type="button"
    onMouseDown={(e) => { e.preventDefault(); onClick(); }}
    className={`p-1.5 rounded transition-colors ${active
      ? "bg-accent text-white"
      : "text-muted-foreground hover:text-foreground hover:bg-muted"
      }`}
    title={title}
  >
    {children}
  </button>
);

const AdminBlog = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);
  const [removeCoverImage, setRemoveCoverImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch("/blog/admin/all");
      if (res.ok) {
        const data = await res.json();
        setPosts(data.data || []);
      }
    } catch (err) {
      toast({ title: "Error", description: "Failed to load blog posts", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setAuthorName("");
    setExcerpt("");
    setIsPublished(false);
    setCoverImageFile(null);
    setCoverImagePreview(null);
    setRemoveCoverImage(false);
    setEditingPost(null);
    if (editorRef.current) editorRef.current.innerHTML = "";
  };

  const openCreate = () => {
    resetForm();
    setDialogOpen(true);
  };

  const openEdit = (post: BlogPost) => {
    setEditingPost(post);
    setTitle(post.title);
    setAuthorName(post.authorName);
    setExcerpt(post.excerpt || "");
    setIsPublished(post.isPublished);
    setCoverImageFile(null);
    setRemoveCoverImage(false);
    if (post.coverImage) {
      setCoverImagePreview(`${API_BASE_URL}/uploads/blog/${post.coverImage}`);
    } else {
      setCoverImagePreview(null);
    }
    setDialogOpen(true);
    // Set content after dialog opens
    setTimeout(() => {
      if (editorRef.current) editorRef.current.innerHTML = post.content;
    }, 100);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImageFile(file);
      setRemoveCoverImage(false);
      const reader = new FileReader();
      reader.onload = () => setCoverImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const removeCover = () => {
    setCoverImageFile(null);
    setCoverImagePreview(null);
    setRemoveCoverImage(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // ─── Rich text commands ───
  const execCmd = useCallback((cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    editorRef.current?.focus();
  }, []);

  const insertLink = useCallback(() => {
    const url = prompt("Enter URL:");
    if (url) execCmd("createLink", url);
  }, [execCmd]);

  // ─── Submit handler ───
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !authorName.trim()) {
      toast({ title: "Error", description: "Title and author name are required", variant: "destructive" });
      return;
    }

    const content = editorRef.current?.innerHTML || "";
    if (!content.trim() || content === "<br>") {
      toast({ title: "Error", description: "Blog content is required", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("authorName", authorName);
    formData.append("excerpt", excerpt);
    formData.append("content", content);
    formData.append("isPublished", String(isPublished));
    if (coverImageFile) {
      formData.append("coverImage", coverImageFile);
    }

    try {
      let res: Response;
      if (editingPost) {
        res = await apiFetch(`/blog/${editingPost.id}`, { method: "PATCH", body: formData });
      } else {
        res = await apiFetch("/blog", { method: "POST", body: formData });
      }

      if (res.ok) {
        toast({ title: editingPost ? "Blog post updated" : "Blog post created" });
        setDialogOpen(false);
        resetForm();
        loadPosts();
      } else {
        const d = await res.json();
        toast({ title: "Error", description: d.message || "Failed to save", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error", description: "Network error", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    try {
      const res = await apiFetch(`/blog/${post.id}`, { method: "DELETE" });
      if (res.ok) {
        toast({ title: "Blog post deleted" });
        loadPosts();
      }
    } catch {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const togglePublish = async (post: BlogPost) => {
    const formData = new FormData();
    formData.append("isPublished", String(!post.isPublished));
    try {
      const res = await apiFetch(`/blog/${post.id}`, { method: "PATCH", body: formData });
      if (res.ok) {
        toast({ title: post.isPublished ? "Post unpublished" : "Post published" });
        loadPosts();
      }
    } catch {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <FileText className="h-6 w-6" /> Blog Management
            </h1>
            <p className="text-muted-foreground text-sm mt-1">{posts.length} blog posts</p>
          </div>
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4 mr-2" /> New Post
          </Button>
        </div>

        {/* Create/Edit Dialog */}
        <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) { setDialogOpen(false); resetForm(); } else setDialogOpen(true); }}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPost ? "Edit Blog Post" : "Create New Blog Post"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title & Author */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Title *</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Your blog post title"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Author Name *</label>
                  <Input
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Author name"
                    required
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Excerpt <span className="text-muted-foreground font-normal">(preview text)</span></label>
                <textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="A short summary shown in blog listing..."
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-y min-h-[60px]"
                  rows={2}
                />
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Cover Image <span className="text-muted-foreground font-normal">(optional)</span>
                </label>
                <div className="flex items-start gap-4">
                  {coverImagePreview ? (
                    <div className="relative group">
                      <img
                        src={coverImagePreview}
                        alt="Cover preview"
                        className="w-32 h-20 object-cover rounded-lg border border-border"
                      />
                      <button
                        type="button"
                        onClick={removeCover}
                        className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : null}
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImageChange}
                      className="hidden"
                      id="cover-image-input"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <ImageIcon className="h-4 w-4 mr-1.5" />
                      {coverImagePreview ? "Change Image" : "Upload Image"}
                    </Button>
                    <p className="text-xs text-muted-foreground mt-1">JPEG, PNG, WebP, GIF — max 5MB</p>
                  </div>
                </div>
              </div>

              {/* Rich Text Editor */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Content *</label>
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-0.5 p-2 bg-muted/40 border border-border border-b-0 rounded-t-lg">
                  <ToolbarButton onClick={() => execCmd("bold")} title="Bold">
                    <Bold className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("italic")} title="Italic">
                    <Italic className="h-4 w-4" />
                  </ToolbarButton>
                  <div className="w-px h-5 bg-border mx-1" />
                  <ToolbarButton onClick={() => execCmd("formatBlock", "h2")} title="Heading 2">
                    <Heading2 className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("formatBlock", "h3")} title="Heading 3">
                    <Heading3 className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("formatBlock", "p")} title="Paragraph">
                    <Type className="h-4 w-4" />
                  </ToolbarButton>
                  <div className="w-px h-5 bg-border mx-1" />
                  <ToolbarButton onClick={() => execCmd("insertUnorderedList")} title="Bullet List">
                    <List className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("insertOrderedList")} title="Numbered List">
                    <ListOrdered className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("formatBlock", "blockquote")} title="Blockquote">
                    <Quote className="h-4 w-4" />
                  </ToolbarButton>
                  <div className="w-px h-5 bg-border mx-1" />
                  <ToolbarButton onClick={insertLink} title="Insert Link">
                    <LinkIcon className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("insertHorizontalRule")} title="Horizontal Rule">
                    <Minus className="h-4 w-4" />
                  </ToolbarButton>
                </div>
                {/* Editor area */}
                <div
                  ref={editorRef}
                  contentEditable
                  className="min-h-[300px] max-h-[500px] overflow-y-auto p-4 border border-border rounded-b-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring blog-content text-sm"
                  style={{ lineHeight: "1.7" }}
                  data-placeholder="Start writing your blog post..."
                />
              </div>

              {/* Publish toggle + Submit */}
              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="rounded border-input"
                  />
                  <span className="text-sm font-medium">
                    {isPublished ? (
                      <span className="text-green-600 dark:text-green-400 flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" /> Published
                      </span>
                    ) : (
                      <span className="text-muted-foreground flex items-center gap-1">
                        <EyeOff className="h-3.5 w-3.5" /> Draft
                      </span>
                    )}
                  </span>
                </label>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : editingPost ? "Update Post" : "Create Post"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Posts List */}
        {isLoading ? (
          <p className="text-center text-muted-foreground py-8">Loading posts...</p>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">No blog posts yet</p>
              <p className="text-sm mt-1">Create your first blog post to get started.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <div className="flex items-stretch">
                    {/* Thumbnail */}
                    {post.coverImage ? (
                      <div className="w-28 md:w-36 flex-shrink-0">
                        <img
                          src={`${API_BASE_URL}/uploads/blog/${post.coverImage}`}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-28 md:w-36 flex-shrink-0 bg-muted/30 flex items-center justify-center">
                        <FileText className="h-8 w-8 text-muted-foreground/30" />
                      </div>
                    )}
                    {/* Content */}
                    <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-semibold text-foreground truncate">{post.title}</h3>
                            <p className="text-sm text-muted-foreground mt-0.5">
                              by {post.authorName} · {formatDate(post.createdAt)}
                            </p>
                          </div>
                          <Badge
                            className={
                              post.isPublished
                                ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 flex-shrink-0"
                                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300 flex-shrink-0"
                            }
                          >
                            {post.isPublished ? "Published" : "Draft"}
                          </Badge>
                        </div>
                        {post.excerpt && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{post.excerpt}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <Button variant="outline" size="sm" onClick={() => openEdit(post)}>
                          <Edit className="h-3.5 w-3.5 mr-1" /> Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => togglePublish(post)}
                        >
                          {post.isPublished ? (
                            <><EyeOff className="h-3.5 w-3.5 mr-1" /> Unpublish</>
                          ) : (
                            <><Eye className="h-3.5 w-3.5 mr-1" /> Publish</>
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(post)}
                          className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminBlog;
