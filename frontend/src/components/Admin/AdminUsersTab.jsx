import { Badge, Button, Card, Select } from "../ui/shadcn/primitives";

const AdminUsersTab = ({ users, currentEmail, onUpdateUser, onDeleteUser }) => (
  <Card style={{ padding: 16 }}>
    <div className="sc-table-wrap">
      <table className="sc-table">
        <thead>
          <tr>
            <th>Name &amp; Email</th>
            <th>Role</th>
            <th>Courses / XP</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => {
            const isSelf = u.email === currentEmail;
            return (
              <tr key={u._id}>
                <td>
                  <div style={{ fontWeight: 700 }}>{u.firstName} {u.lastName}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted-fg)" }}>{u.email}</div>
                </td>
                <td>
                  <Select
                    style={{ width: 120, padding: "5px 8px", fontSize: "0.78rem" }}
                    value={u.role || "student"}
                    disabled={isSelf}
                    onChange={(e) => onUpdateUser(u._id, { role: e.target.value })}
                  >
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                  </Select>
                </td>
                <td style={{ fontSize: "0.78rem" }}>{u.courses?.length || 0} courses · ⚡{u.xp || 0}</td>
                <td>
                  <Badge variant={u.isBlocked ? "red" : "green"}>{u.isBlocked ? "Blocked" : "Active"}</Badge>
                </td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Button
                      size="xs"
                      variant={u.isBlocked ? "primary" : "amber"}
                      disabled={isSelf}
                      onClick={() => onUpdateUser(u._id, { isBlocked: !u.isBlocked })}
                    >
                      {u.isBlocked ? "Unblock" : "Block"}
                    </Button>
                    <Button size="xs" variant="destructive" disabled={isSelf} onClick={() => onDeleteUser(u._id)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </Card>
);

export default AdminUsersTab;
