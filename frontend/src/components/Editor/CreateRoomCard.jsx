import { TOPICS, LANGUAGES } from "./roomConstants";
import { Button, Card, Input, Label, Select, Switch, Textarea } from "../ui/shadcn/primitives";

const CreateRoomCard = ({ createForm, setCreateForm, onGenerateId, onSubmit, creating }) => (
  <Card glow style={{ padding: 24 }}>
    <h2 style={{ margin: "0 0 16px", fontSize: "1.2rem", color: "var(--primary)" }}>
      + Create a Dynamic Code Room
    </h2>
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="bb-grid-2" style={{ gap: 14 }}>
        <div>
          <Label>Room Name *</Label>
          <Input
            placeholder="e.g. DSA Two-Pointers Practice"
            value={createForm.name}
            onChange={(e) => setCreateForm((p) => ({ ...p, name: e.target.value }))}
            required
          />
        </div>
        <div>
          <Label>Custom Room ID (optional)</Label>
          <div style={{ display: "flex", gap: 8 }}>
            <Input
              placeholder="Auto-generated if empty"
              value={createForm.roomId}
              onChange={(e) => setCreateForm((p) => ({ ...p, roomId: e.target.value }))}
            />
            <Button type="button" size="sm" variant="outline" onClick={onGenerateId}>
              Generate
            </Button>
          </div>
        </div>
        <div>
          <Label>Topic / Category</Label>
          <Select value={createForm.topic} onChange={(e) => setCreateForm((p) => ({ ...p, topic: e.target.value }))}>
            {TOPICS.filter((t) => t !== "All").map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
        </div>
        <div>
          <Label>Default Language</Label>
          <Select value={createForm.language} onChange={(e) => setCreateForm((p) => ({ ...p, language: e.target.value }))}>
            {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
          </Select>
        </div>
      </div>

      <div>
        <Label>Room Goal / Description</Label>
        <Textarea
          rows={2}
          placeholder="Describe what peers will study or build..."
          value={createForm.description}
          onChange={(e) => setCreateForm((p) => ({ ...p, description: e.target.value }))}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Switch
              checked={createForm.isPublic}
              onChange={(val) => setCreateForm((p) => ({ ...p, isPublic: val }))}
            />
            <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>
              {createForm.isPublic ? "🌐 Public Room" : "🔒 Private Room"}
            </span>
          </div>
          {!createForm.isPublic && (
            <Input
              style={{ width: 170 }}
              placeholder="Optional passcode"
              value={createForm.passcode}
              onChange={(e) => setCreateForm((p) => ({ ...p, passcode: e.target.value }))}
            />
          )}
        </div>

        <Button type="submit" loading={creating}>
          Create &amp; Enter Room →
        </Button>
      </div>
    </form>
  </Card>
);

export default CreateRoomCard;
