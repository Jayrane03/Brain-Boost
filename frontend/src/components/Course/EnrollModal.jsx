import { Button, Input, Label } from "../ui/shadcn/primitives";
import { Dialog } from "../ui/shadcn/overlays";

const EnrollModal = ({ isOpen, onClose, course, userData, onPhoneChange, onSubmit, enrolling }) => (
  <Dialog open={isOpen} onClose={onClose} title="Confirm Course Enrollment" maxWidth={460}>
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <Label>Student Name</Label>
        <Input value={`${userData.firstName} ${userData.lastName}`} readOnly />
      </div>
      <div>
        <Label>Email</Label>
        <Input value={userData.email} readOnly />
      </div>
      <div>
        <Label>Phone Number</Label>
        <Input type="tel" name="phone" value={userData.phone} onChange={onPhoneChange} placeholder="Enter phone number" />
      </div>
      <div>
        <Label>Course</Label>
        <Input value={course.title} readOnly />
      </div>
      <div>
        <Label>Price (₹)</Label>
        <Input value={course.price} readOnly />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 8 }}>
        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
        <Button type="submit" loading={enrolling}>Complete Enrollment (+25 XP)</Button>
      </div>
    </form>
  </Dialog>
);

export default EnrollModal;
