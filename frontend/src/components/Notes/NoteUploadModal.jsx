import { useState } from "react";
import toast from "react-hot-toast";
import { apiFetch, validateFileSize } from "../../utils/api";
import { Button, Input, Label, Select, Textarea } from "../ui/shadcn/primitives";
import { Dialog } from "../ui/shadcn/overlays";

const SUBJECTS = ["General", "JavaScript", "React", "Python", "Java", "DSA", "AI/ML", "UI/UX", "Blockchain"];

const NoteUploadModal = ({ isOpen, onClose, onCreated }) => {
  const [form, setForm] = useState({ title: "", subject: "JavaScript", description: "", content: "", tags: "" });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleFile = (e) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    const err = validateFileSize(picked, 15);
    if (err) {
      toast.error(err);
      e.target.value = "";
      return;
    }
    setFile(picked);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("title", form.title.trim());
      fd.append("subject", form.subject);
      fd.append("description", form.description.trim());
      fd.append("content", form.content);
      fd.append("tags", form.tags);
      if (file) fd.append("file", file);

      const data = await apiFetch("/api/notes", { method: "POST", body: fd });
      toast.success("Note shared!");
      setForm({ title: "", subject: "JavaScript", description: "", content: "", tags: "" });
      setFile(null);
      onCreated(data.note);
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} title="📝 Share Study Notes / Resource">
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <Label>Title</Label>
          <Input placeholder="e.g. React Hooks Complete Summary" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required />
        </div>
        <div>
          <Label>Subject</Label>
          <Select value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}>
            {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </div>
        <div>
          <Label>Short Description</Label>
          <Input placeholder="What does this note cover?" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
        </div>
        <div>
          <Label>Note Content / Summary</Label>
          <Textarea rows={4} placeholder="Write key concepts, formulas, or code notes..." value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))} />
        </div>
        <div>
          <Label>Tags (comma separated)</Label>
          <Input placeholder="react, hooks, exam-prep" value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} />
        </div>
        <div>
          <Label>Attachment (PDF, Image, Doc — max 15MB)</Label>
          <Input type="file" accept=".pdf,image/*,.txt,.md,.doc,.docx" onChange={handleFile} />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 6 }}>
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={submitting}>Share Note</Button>
        </div>
      </form>
    </Dialog>
  );
};

export default NoteUploadModal;
