import { Button, Card, Input, Label } from "../ui/shadcn/primitives";

const JoinRoomCard = ({
  joinRoomId,
  setJoinRoomId,
  joinPasscode,
  setJoinPasscode,
  username,
  joining,
  onJoin,
}) => (
  <Card glow style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>
      <h2 style={{ margin: "0 0 6px", fontSize: "1.2rem" }}>Join with Room ID</h2>
      <p style={{ margin: "0 0 16px", fontSize: "0.78rem", color: "var(--muted-fg)" }}>
        Have an invite code from a classmate or instructor? Enter it below.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <Label>Room ID</Label>
          <Input placeholder="e.g. room-a1b2c3d4" value={joinRoomId} onChange={(e) => setJoinRoomId(e.target.value)} />
        </div>
        <div>
          <Label>Passcode (if private)</Label>
          <Input type="password" placeholder="Leave blank if public" value={joinPasscode} onChange={(e) => setJoinPasscode(e.target.value)} />
        </div>
        <div>
          <Label>Joining as</Label>
          <Input value={username} readOnly />
        </div>
      </div>
    </div>
    <Button variant="secondary" loading={joining} onClick={onJoin} style={{ width: "100%", marginTop: 18 }}>
      Join Room
    </Button>
  </Card>
);

export default JoinRoomCard;
