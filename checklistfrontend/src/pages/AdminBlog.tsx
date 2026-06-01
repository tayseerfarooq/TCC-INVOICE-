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
  Bold, Italic, Underline, Strikethrough,
  Heading1, Heading2, Heading3, Heading4,
  List, ListOrdered, Quote, Link as LinkIcon,
  Type, Minus, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Subscript, Superscript, Indent, Outdent, Code, RemoveFormatting,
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

// ─── Toolbar Atoms ───────────────────────────────────────────────────────────

const ToolbarButton = ({
  onClick, active, children, title, disabled,
}: {
  onClick: () => void;
  active?: boolean;
  children: React.ReactNode;
  title: string;
  disabled?: boolean;
}) => (
  <button
    type="button"
    onMouseDown={(e) => { e.preventDefault(); onClick(); }}
    disabled={disabled}
    className={`p-1.5 rounded transition-colors flex items-center justify-center ${
      disabled
        ? "opacity-30 cursor-not-allowed"
        : active
        ? "bg-accent text-white"
        : "text-muted-foreground hover:text-foreground hover:bg-muted"
    }`}
    title={title}
  >
    {children}
  </button>
);

const Divider = () => <div className="w-px h-5 bg-border mx-1 flex-shrink-0" />;

// Font options
const FONTS = [
  { label: "Default", value: "" },
  { label: "Arial", value: "Arial, sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Times New Roman", value: "'Times New Roman', serif" },
  { label: "Trebuchet MS", value: "'Trebuchet MS', sans-serif" },
  { label: "Verdana", value: "Verdana, sans-serif" },
  { label: "Courier New", value: "'Courier New', monospace" },
  { label: "Palatino", value: "'Palatino Linotype', serif" },
  { label: "Garamond", value: "Garamond, serif" },
  { label: "Impact", value: "Impact, sans-serif" },
];

// Font size options
const FONT_SIZES = ["10", "11", "12", "14", "16", "18", "20", "24", "28", "32", "36", "48", "72"];

// Text colours
const TEXT_COLORS = [
  { label: "Black", value: "#000000" },
  { label: "Dark Gray", value: "#374151" },
  { label: "Gray", value: "#6b7280" },
  { label: "Red", value: "#dc2626" },
  { label: "Orange", value: "#ea580c" },
  { label: "Amber", value: "#d97706" },
  { label: "Yellow", value: "#ca8a04" },
  { label: "Green", value: "#16a34a" },
  { label: "Teal", value: "#0d9488" },
  { label: "Blue", value: "#2563eb" },
  { label: "Indigo", value: "#4f46e5" },
  { label: "Purple", value: "#9333ea" },
  { label: "Pink", value: "#db2777" },
  { label: "White", value: "#ffffff" },
];

// Highlight colours
const HIGHLIGHT_COLORS = [
  { label: "None", value: "transparent" },
  { label: "Yellow", value: "#fef08a" },
  { label: "Green", value: "#bbf7d0" },
  { label: "Blue", value: "#bfdbfe" },
  { label: "Pink", value: "#fbcfe8" },
  { label: "Orange", value: "#fed7aa" },
  { label: "Purple", value: "#e9d5ff" },
];

// ─── Colour Picker Dropdown ────────────────────────────────────────────────

const ColorPicker = ({
  colors, selectedColor, onSelect, label, triggerStyle,
}: {
  colors: { label: string; value: string }[];
  selectedColor: string;
  onSelect: (val: string) => void;
  label: string;
  triggerStyle?: React.CSSProperties;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); setOpen((o) => !o); }}
        title={label}
        className="p-1.5 rounded hover:bg-muted transition-colors flex flex-col items-center gap-0.5"
      >
        <span className="text-muted-foreground" style={{ fontSize: 11, lineHeight: 1, ...triggerStyle }}>A</span>
        <span
          className="w-4 h-1 rounded-sm border border-border"
          style={{ background: selectedColor === "transparent" ? "repeating-linear-gradient(45deg,#ccc 0,#ccc 2px,#fff 0,#fff 4px)" : selectedColor }}
        />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-background border border-border rounded-lg shadow-xl p-2 flex flex-wrap gap-1 w-40">
          {colors.map((c) => (
            <button
              key={c.value}
              type="button"
              title={c.label}
              onMouseDown={(e) => { e.preventDefault(); onSelect(c.value); setOpen(false); }}
              className={`w-6 h-6 rounded border-2 transition-transform hover:scale-110 ${
                selectedColor === c.value ? "border-accent" : "border-border"
              }`}
              style={{
                background: c.value === "transparent"
                  ? "repeating-linear-gradient(45deg,#ccc 0,#ccc 2px,#fff 0,#fff 4px)"
                  : c.value,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Main Component ─────────────────────────────────────────────────────────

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

  // Toolbar state
  const [selectedFont, setSelectedFont] = useState("");
  const [selectedSize, setSelectedSize] = useState("14");
  const [textColor, setTextColor] = useState("#000000");
  const [highlightColor, setHighlightColor] = useState("transparent");

  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { loadPosts(); }, []);

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch("/blog/admin/all");
      if (res.ok) {
        const data = await res.json();
        setPosts(data.data || []);
      }
    } catch {
      toast({ title: "Error", description: "Failed to load blog posts", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setTitle(""); setAuthorName(""); setExcerpt(""); setIsPublished(false);
    setCoverImageFile(null); setCoverImagePreview(null); setRemoveCoverImage(false);
    setEditingPost(null); setSelectedFont(""); setSelectedSize("14");
    setTextColor("#000000"); setHighlightColor("transparent");
    if (editorRef.current) editorRef.current.innerHTML = "";
  };

  const openCreate = () => { resetForm(); setDialogOpen(true); };

  const openEdit = (post: BlogPost) => {
    setEditingPost(post); setTitle(post.title); setAuthorName(post.authorName);
    setExcerpt(post.excerpt || ""); setIsPublished(post.isPublished);
    setCoverImageFile(null); setRemoveCoverImage(false);
    setCoverImagePreview(post.coverImage ? `${API_BASE_URL}/uploads/blog/${post.coverImage}` : null);
    setDialogOpen(true);
    setTimeout(() => { if (editorRef.current) editorRef.current.innerHTML = post.content; }, 100);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImageFile(file); setRemoveCoverImage(false);
      const reader = new FileReader();
      reader.onload = () => setCoverImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const removeCover = () => {
    setCoverImageFile(null); setCoverImagePreview(null); setRemoveCoverImage(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // ─── Editor commands ──────────────────────────────────────────────────────
  const execCmd = useCallback((cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    editorRef.current?.focus();
  }, []);

  const applyFont = useCallback((font: string) => {
    setSelectedFont(font);
    if (font) execCmd("fontName", font);
    else {
      // Remove font by clearing font-family on selection
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        document.execCommand("removeFormat");
      }
    }
  }, [execCmd]);

  const applySize = useCallback((size: string) => {
    setSelectedSize(size);
    // Use fontSize + span workaround for pixel-accurate sizes
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (range.collapsed) return;
    const span = document.createElement("span");
    span.style.fontSize = `${size}px`;
    range.surroundContents(span);
    sel.removeAllRanges();
    editorRef.current?.focus();
  }, []);

  const applyTextColor = useCallback((color: string) => {
    setTextColor(color);
    execCmd("foreColor", color);
  }, [execCmd]);

  const applyHighlight = useCallback((color: string) => {
    setHighlightColor(color);
    if (color === "transparent") {
      execCmd("removeFormat");
    } else {
      execCmd("hiliteColor", color);
    }
  }, [execCmd]);

  const insertLink = useCallback(() => {
    const url = prompt("Enter URL:");
    if (url) execCmd("createLink", url);
  }, [execCmd]);

  const insertInlineCode = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (range.collapsed) return;
    const code = document.createElement("code");
    code.style.cssText = "font-family:monospace;background:#f1f5f9;border-radius:3px;padding:1px 4px;font-size:0.9em;";
    range.surroundContents(code);
    sel.removeAllRanges();
    editorRef.current?.focus();
  }, []);

  // ─── Submit ───────────────────────────────────────────────────────────────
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
    formData.append("title", title); formData.append("authorName", authorName);
    formData.append("excerpt", excerpt); formData.append("content", content);
    formData.append("isPublished", String(isPublished));
    if (coverImageFile) formData.append("coverImage", coverImageFile);
    try {
      let res: Response;
      if (editingPost) {
        res = await apiFetch(`/blog/${editingPost.id}`, { method: "PATCH", body: formData });
      } else {
        res = await apiFetch("/blog", { method: "POST", body: formData });
      }
      if (res.ok) {
        toast({ title: editingPost ? "Blog post updated" : "Blog post created" });
        setDialogOpen(false); resetForm(); loadPosts();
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
      if (res.ok) { toast({ title: "Blog post deleted" }); loadPosts(); }
    } catch {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const togglePublish = async (post: BlogPost) => {
    const formData = new FormData();
    formData.append("isPublished", String(!post.isPublished));
    try {
      const res = await apiFetch(`/blog/${post.id}`, { method: "PATCH", body: formData });
      if (res.ok) { toast({ title: post.isPublished ? "Post unpublished" : "Post published" }); loadPosts(); }
    } catch {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  // ─── Render ───────────────────────────────────────────────────────────────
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
          <DialogContent className="max-w-5xl max-h-[92vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPost ? "Edit Blog Post" : "Create New Blog Post"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title & Author */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Title *</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Your blog post title" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Author Name *</label>
                  <Input value={authorName} onChange={(e) => setAuthorName(e.target.value)} placeholder="Author name" required />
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
                      <img src={coverImagePreview} alt="Cover preview" className="w-32 h-20 object-cover rounded-lg border border-border" />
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
                    <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageChange} className="hidden" id="cover-image-input" />
                    <Button type="button" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                      <ImageIcon className="h-4 w-4 mr-1.5" />
                      {coverImagePreview ? "Change Image" : "Upload Image"}
                    </Button>
                    <p className="text-xs text-muted-foreground mt-1">JPEG, PNG, WebP, GIF — max 5MB</p>
                  </div>
                </div>
              </div>

              {/* ─── Rich Text Editor ─── */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Content *</label>

                {/* ── Toolbar ── */}
                <div className="flex flex-wrap items-center gap-0.5 p-2 bg-muted/40 border border-border border-b-0 rounded-t-lg">

                  {/* Row 1: Font & Size */}
                  {/* Font family */}
                  <select
                    value={selectedFont}
                    onChange={(e) => applyFont(e.target.value)}
                    title="Font family"
                    className="h-7 text-xs rounded border border-border bg-background text-foreground px-1 cursor-pointer hover:bg-muted transition-colors"
                    style={{ maxWidth: 120 }}
                  >
                    {FONTS.map((f) => (
                      <option key={f.value} value={f.value} style={{ fontFamily: f.value || undefined }}>
                        {f.label}
                      </option>
                    ))}
                  </select>

                  {/* Font size */}
                  <select
                    value={selectedSize}
                    onChange={(e) => applySize(e.target.value)}
                    title="Font size"
                    className="h-7 text-xs rounded border border-border bg-background text-foreground px-1 cursor-pointer hover:bg-muted transition-colors w-14 ml-1"
                  >
                    {FONT_SIZES.map((s) => (
                      <option key={s} value={s}>{s}px</option>
                    ))}
                  </select>

                  <Divider />

                  {/* Headings */}
                  <ToolbarButton onClick={() => execCmd("formatBlock", "h1")} title="Heading 1">
                    <Heading1 className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("formatBlock", "h2")} title="Heading 2">
                    <Heading2 className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("formatBlock", "h3")} title="Heading 3">
                    <Heading3 className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("formatBlock", "h4")} title="Heading 4">
                    <Heading4 className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("formatBlock", "p")} title="Paragraph">
                    <Type className="h-4 w-4" />
                  </ToolbarButton>

                  <Divider />

                  {/* Basic formatting */}
                  <ToolbarButton onClick={() => execCmd("bold")} title="Bold (Ctrl+B)">
                    <Bold className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("italic")} title="Italic (Ctrl+I)">
                    <Italic className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("underline")} title="Underline (Ctrl+U)">
                    <Underline className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("strikeThrough")} title="Strikethrough">
                    <Strikethrough className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("subscript")} title="Subscript">
                    <Subscript className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("superscript")} title="Superscript">
                    <Superscript className="h-4 w-4" />
                  </ToolbarButton>

                  <Divider />

                  {/* Colour pickers */}
                  <div className="flex items-center gap-1">
                    {/* Text colour */}
                    <div className="relative group">
                      <ColorPicker
                        colors={TEXT_COLORS}
                        selectedColor={textColor}
                        onSelect={applyTextColor}
                        label="Text color"
                      />
                      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-muted-foreground whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">Text</span>
                    </div>
                    {/* Highlight */}
                    <div className="relative group">
                      <ColorPicker
                        colors={HIGHLIGHT_COLORS}
                        selectedColor={highlightColor}
                        onSelect={applyHighlight}
                        label="Highlight color"
                      />
                      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-muted-foreground whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">Highlight</span>
                    </div>
                  </div>

                  <Divider />

                  {/* Alignment */}
                  <ToolbarButton onClick={() => execCmd("justifyLeft")} title="Align Left">
                    <AlignLeft className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("justifyCenter")} title="Align Center">
                    <AlignCenter className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("justifyRight")} title="Align Right">
                    <AlignRight className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("justifyFull")} title="Justify">
                    <AlignJustify className="h-4 w-4" />
                  </ToolbarButton>

                  <Divider />

                  {/* Lists */}
                  <ToolbarButton onClick={() => execCmd("insertUnorderedList")} title="Bullet List">
                    <List className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("insertOrderedList")} title="Numbered List">
                    <ListOrdered className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("indent")} title="Indent">
                    <Indent className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("outdent")} title="Outdent">
                    <Outdent className="h-4 w-4" />
                  </ToolbarButton>

                  <Divider />

                  {/* Extras */}
                  <ToolbarButton onClick={() => execCmd("formatBlock", "blockquote")} title="Blockquote">
                    <Quote className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={insertInlineCode} title="Inline Code">
                    <Code className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={insertLink} title="Insert Link">
                    <LinkIcon className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("insertHorizontalRule")} title="Horizontal Rule">
                    <Minus className="h-4 w-4" />
                  </ToolbarButton>
                  <ToolbarButton onClick={() => execCmd("removeFormat")} title="Clear Formatting">
                    <RemoveFormatting className="h-4 w-4" />
                  </ToolbarButton>
                </div>

                {/* Editor area */}
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  className="min-h-[340px] max-h-[520px] overflow-y-auto p-4 border border-border rounded-b-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring blog-content text-sm"
                  style={{ lineHeight: "1.8" }}
                  data-placeholder="Start writing your blog post..."
                />

                {/* Hint */}
                <p className="text-xs text-muted-foreground mt-1.5">
                  Tip: Select text first, then apply font, size, or colour. Use Ctrl+B / Ctrl+I / Ctrl+U for quick formatting.
                </p>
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
                    {post.coverImage ? (
                      <div className="w-28 md:w-36 flex-shrink-0">
                        <img src={`${API_BASE_URL}/uploads/blog/${post.coverImage}`} alt="" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="w-28 md:w-36 flex-shrink-0 bg-muted/30 flex items-center justify-center">
                        <FileText className="h-8 w-8 text-muted-foreground/30" />
                      </div>
                    )}
                    <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-semibold text-foreground truncate">{post.title}</h3>
                            <p className="text-sm text-muted-foreground mt-0.5">
                              by {post.authorName} · {formatDate(post.createdAt)}
                            </p>
                          </div>
                          <Badge className={post.isPublished
                            ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 flex-shrink-0"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300 flex-shrink-0"
                          }>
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
                        <Button variant="outline" size="sm" onClick={() => togglePublish(post)}>
                          {post.isPublished ? (
                            <><EyeOff className="h-3.5 w-3.5 mr-1" /> Unpublish</>
                          ) : (
                            <><Eye className="h-3.5 w-3.5 mr-1" /> Publish</>
                          )}
                        </Button>
                        <Button
                          variant="ghost" size="sm"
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
