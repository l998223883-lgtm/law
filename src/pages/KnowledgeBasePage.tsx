import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen, Search, FileText, Globe, Trash2, MoreVertical, RefreshCw, Upload, Loader2 } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface KnowledgeItem {
  id: string;
  file_name: string;
  source_type: "file" | "url" | "text";
  status: "uploaded" | "processing" | "indexed" | "failed";
  created_at: string;
  file_size: number;
  storage_path: string | null;
  source_url: string | null;
}

const typeIcons: Record<string, React.ElementType> = { file: FileText, url: Globe, text: BookOpen };

const statusDot: Record<string, string> = {
  uploaded: "bg-[hsl(var(--warning))]",
  indexed: "bg-[hsl(var(--success))]",
  processing: "bg-[hsl(var(--warning))] animate-pulse",
  failed: "bg-destructive",
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function KnowledgeBasePage() {
  const [search, setSearch] = useState("");
  const [addMode, setAddMode] = useState<"none" | "url" | "text">("none");
  const [urlInput, setUrlInput] = useState("");
  const [textTitle, setTextTitle] = useState("");
  const [textContent, setTextContent] = useState("");
  const [items, setItems] = useState<KnowledgeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchItems = useCallback(async () => {
    const { data, error } = await supabase
      .from("knowledge_files")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("Failed to fetch knowledge files:", error);
    } else {
      setItems((data || []) as unknown as KnowledgeItem[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const handleFileUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    const files = Array.from(fileList);

    for (const file of files) {
      const path = `${Date.now()}_${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("knowledge-files")
        .upload(path, file);

      if (uploadError) {
        toast.error(`Failed to upload ${file.name}`);
        continue;
      }

      await supabase.from("knowledge_files").insert({
        file_name: file.name,
        file_type: file.type || "application/octet-stream",
        file_size: file.size,
        storage_path: path,
        source_type: "file",
        status: "uploaded",
      } as any);
    }

    toast.success(`${files.length} file(s) uploaded`);
    setUploading(false);
    fetchItems();
  };

  const handleAddUrl = async () => {
    if (!urlInput.trim()) return;
    await supabase.from("knowledge_files").insert({
      file_name: urlInput.trim(),
      source_type: "url",
      source_url: urlInput.trim(),
      status: "uploaded",
    } as any);
    setUrlInput("");
    setAddMode("none");
    toast.success("URL added!");
    fetchItems();
  };

  const handleAddText = async () => {
    if (!textTitle.trim() || !textContent.trim()) return;
    const blob = new Blob([textContent], { type: "text/plain" });
    const path = `${Date.now()}_${textTitle.replace(/\s+/g, "_")}.txt`;
    await supabase.storage.from("knowledge-files").upload(path, blob);
    await supabase.from("knowledge_files").insert({
      file_name: textTitle.trim(),
      file_type: "text/plain",
      file_size: blob.size,
      storage_path: path,
      source_type: "text",
      status: "uploaded",
    } as any);
    setTextTitle("");
    setTextContent("");
    setAddMode("none");
    toast.success("Text saved!");
    fetchItems();
  };

  const handleDelete = async (item: KnowledgeItem) => {
    if (item.storage_path) {
      await supabase.storage.from("knowledge-files").remove([item.storage_path]);
    }
    await supabase.from("knowledge_files").delete().eq("id", item.id);
    toast.success("Deleted");
    fetchItems();
  };

  const filtered = items.filter((i) => i.file_name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground tracking-tight">Knowledge Base</h1>
        <p className="text-sm text-muted-foreground mt-1">Upload documents and URLs for AI retrieval during calls</p>
      </div>

      {/* Upload zone */}
      <label className="flex items-center justify-center rounded-2xl border-2 border-dashed border-border p-12 hover:border-primary/50 transition-colors cursor-pointer bg-card shadow-card">
        <div className="text-center">
          {uploading ? (
            <Loader2 className="mx-auto h-8 w-8 text-primary animate-spin mb-2" />
          ) : (
            <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
          )}
          <p className="text-sm text-foreground font-medium">
            {uploading ? "Uploading..." : "Drop files here to upload"}
          </p>
          <p className="text-xs text-muted-foreground mt-1">PDF, DOCX, or TXT · Max 20 MB</p>
        </div>
        <input
          type="file"
          multiple
          accept=".pdf,.docx,.txt,.csv,.xlsx,.md"
          className="hidden"
          onChange={(e) => { handleFileUpload(e.target.files); e.target.value = ""; }}
        />
      </label>

      {/* Inline URL / Text add */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setAddMode(addMode === "url" ? "none" : "url")}
          className={`rounded-full px-3 py-1.5 text-xs border transition-colors ${addMode === "url" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}
        >
          <Globe className="inline mr-1 h-3 w-3" /> Add URL
        </button>
        <button
          onClick={() => setAddMode(addMode === "text" ? "none" : "text")}
          className={`rounded-full px-3 py-1.5 text-xs border transition-colors ${addMode === "text" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}
        >
          <BookOpen className="inline mr-1 h-3 w-3" /> Add Text
        </button>
      </div>

      {addMode === "url" && (
        <div className="flex items-center gap-2">
          <Input placeholder="https://docs.company.com/faq" value={urlInput} onChange={(e) => setUrlInput(e.target.value)} className="flex-1" />
          <Button size="sm" onClick={handleAddUrl}>Index</Button>
        </div>
      )}

      {addMode === "text" && (
        <div className="space-y-2">
          <Input placeholder="Title (e.g., Return Policy)" value={textTitle} onChange={(e) => setTextTitle(e.target.value)} />
          <Textarea placeholder="Paste your text content here..." rows={4} value={textContent} onChange={(e) => setTextContent(e.target.value)} />
          <Button size="sm" onClick={handleAddText}>Save & Index</Button>
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search knowledge base..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>

      {/* List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground text-sm">
          {items.length === 0 ? "No files yet. Upload your first document above." : "No results match your search."}
        </div>
      ) : (
        <div className="rounded-2xl bg-card shadow-card divide-y divide-border">
          {filtered.map((item) => {
            const TypeIcon = typeIcons[item.source_type] || FileText;
            return (
              <div key={item.id} className="group flex items-center gap-4 px-6 py-5 hover:bg-accent transition-colors first:rounded-t-2xl last:rounded-b-2xl">
                <TypeIcon className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.file_name}</p>
                  {item.file_size > 0 && <p className="text-[10px] text-muted-foreground">{(item.file_size / 1024).toFixed(0)} KB</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className={`h-2 w-2 rounded-full ${statusDot[item.status] || statusDot.uploaded}`} />
                  <span className="text-xs text-muted-foreground hidden sm:block">{timeAgo(item.created_at)}</span>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(item)}>
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
