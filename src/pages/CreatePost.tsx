import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Loader } from "../components/ui/Loader";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CommunitySelector } from "../components/community/CommunitySelector";

export function CreatePost() {
  const { user, isLoading } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [isPreview, setIsPreview] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">(
    "idle",
  );
  const navigate = useNavigate();

  const [groups, setGroups] = useState<any[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState("");

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/groups");
        const data = await res.json();
        setGroups(data);
        if (data.length > 0) setSelectedGroupId(data[0]._id);
      } catch (err) {
        console.error("Fetch groups failed:", err);
      }
    };
    fetchGroups();
  }, []);

  // Auto-save simulation
  useEffect(() => {
    if (!title && !content) return;

    setSaveStatus("saving");
    const timer = setTimeout(() => {
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2000);
    }, 1000);

    return () => clearTimeout(timer);
  }, [title, content, tags]);

  if (isLoading) return <Loader />;

  if (!user) {
    return (
      <div className="max-w-[680px] mx-auto text-center py-20">
        <h1 className="text-3xl font-heading mb-4">Sign in required</h1>
        <p className="text-[var(--color-text-secondary)]">
          Please sign in to create a post.
        </p>
      </div>
    );
  }

  const handlePublish = async () => {
    try {
      const token = localStorage.getItem('inkling_token');
      const res = await fetch("http://localhost:5000/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          content,
          groupId: selectedGroupId,
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to publish");
      }

      const data = await res.json();
      console.log("Post created:", data);
      navigate("/");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-[680px] mx-auto flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-heading">Write</h1>
        <div className="flex items-center gap-4">
          <span className="text-xs text-[var(--color-text-muted)] transition-opacity duration-300 min-h-[1rem]">
            {saveStatus === "saving"
              ? "Saving draft..."
              : saveStatus === "saved"
                ? "Draft saved"
                : ""}
          </span>
          <button
            onClick={() => setIsPreview(!isPreview)}
            className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] dark:hover:text-[var(--color-text-dark)] transition-colors"
          >
            {isPreview ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
            {isPreview ? "Edit" : "Preview"}
          </button>
          <button
            onClick={handlePublish}
            disabled={!title.trim() || !content.trim()}
            className="px-6 py-2 bg-[var(--color-text-primary)] dark:bg-[var(--color-text-dark)] text-[var(--color-bg-primary)] dark:text-[var(--color-bg-dark)] rounded-full text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Publish
          </button>
        </div>
      </div>

      {isPreview ? (
        <div className="prose dark:prose-invert max-w-none">
          <h1 className="text-4xl font-heading mb-6">{title || "Untitled"}</h1>
          <div className="whitespace-pre-wrap text-lg leading-relaxed text-[var(--color-text-secondary)]">
            {content || "No content yet..."}
          </div>
          {tags && (
            <div className="flex gap-2 mt-8">
              {tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
                .map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-black/5 dark:bg-white/5 rounded-full text-xs uppercase tracking-wider text-[var(--color-text-muted)]"
                  >
                    #{tag}
                  </span>
                ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <CommunitySelector 
            communities={groups}
            selectedId={selectedGroupId}
            onSelect={setSelectedGroupId}
          />

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent text-4xl font-heading focus:outline-none placeholder:text-black/20 dark:placeholder:text-white/20"
          />

          <textarea
            placeholder="Write your thoughts..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[400px] bg-transparent text-lg leading-relaxed focus:outline-none resize-y placeholder:text-black/20 dark:placeholder:text-white/20"
          />

          <div className="pt-6 border-t border-black/5 dark:border-white/5">
            <input
              type="text"
              placeholder="Add tags (comma separated)"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full bg-transparent text-sm focus:outline-none placeholder:text-black/30 dark:placeholder:text-white/30"
            />
          </div>
        </div>
      )}
    </div>
  );
}
