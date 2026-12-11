import { useState } from "react";
import CodeEditor from "./CodeEditor";
import { LANGUAGES } from "./roomConstants";
import { Button, Select, Textarea } from "../ui/shadcn/primitives";
import { TabsList, TabsTrigger } from "../ui/shadcn/overlays";

const CodeWorkspace = ({
  language,
  code,
  notes,
  outputLines,
  htmlPreview,
  saving,
  publishingNotes,
  onLanguageChange,
  onCodeChange,
  onNotesChange,
  onRunCode,
  onShareSnippet,
  onSave,
  onPublishNotes,
  onClearOutput,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="bb-ide-main">
      <div style={{ padding: "10px 14px", background: "var(--card)", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <Select style={{ width: 155, padding: "6px 10px" }} value={language} onChange={onLanguageChange}>
            {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
          </Select>
          <Button size="sm" onClick={onRunCode}>▶ Run</Button>
          <TabsList>
            <TabsTrigger active={activeTab === 0} onClick={() => setActiveTab(0)}>💻 Code</TabsTrigger>
            <TabsTrigger active={activeTab === 1} onClick={() => setActiveTab(1)}>📝 Notes</TabsTrigger>
          </TabsList>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Button size="sm" variant="secondary" onClick={onShareSnippet}>📤 Share Code</Button>
          <Button size="sm" variant="outline" loading={saving} onClick={onSave}>💾 Save</Button>
        </div>
      </div>

      {activeTab === 0 ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
          <div style={{ flex: 1, minHeight: 240, overflow: "hidden" }}>
            <CodeEditor value={code} onChange={onCodeChange} />
          </div>
          {(outputLines.length > 0 || htmlPreview) && (
            <div style={{ height: 185, background: "#090b0e", borderTop: "1px solid var(--border-subtle)", padding: 12, overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <strong style={{ fontSize: "0.75rem", color: "var(--primary)" }}>OUTPUT / PREVIEW</strong>
                <Button size="xs" variant="ghost" onClick={onClearOutput}>Clear</Button>
              </div>
              {htmlPreview ? (
                <iframe
                  title="Live HTML Preview"
                  srcDoc={htmlPreview}
                  sandbox="allow-scripts"
                  style={{ width: "100%", height: 125, border: "1px solid var(--border-subtle)", borderRadius: 8, background: "#fff" }}
                />
              ) : (
                <div style={{ fontFamily: "monospace", fontSize: "0.78rem", display: "flex", flexDirection: "column", gap: 4 }}>
                  {outputLines.map((line, i) => <div key={i} style={{ whiteSpace: "pre-wrap" }}>{line}</div>)}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div style={{ flex: 1, padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>Synced live across peers in this room.</span>
            <Button size="xs" variant="secondary" loading={publishingNotes} onClick={onPublishNotes}>
              📚 Publish to Notes Hub
            </Button>
          </div>
          <Textarea
            style={{ flex: 1, minHeight: 320, fontFamily: "monospace" }}
            placeholder="Collaborate on problem statements, notes, or pseudocode..."
            value={notes}
            onChange={onNotesChange}
          />
        </div>
      )}
    </div>
  );
};

export default CodeWorkspace;
