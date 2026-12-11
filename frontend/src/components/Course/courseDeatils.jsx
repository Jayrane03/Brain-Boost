import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import CustomNav from "../Header/nav";
import EnrollModal from "./EnrollModal";
import CourseSyllabus from "./CourseSyllabus";
import CourseHero from "./CourseHero";
import CourseQuizModal from "./CourseQuizModal";
import { apiFetch } from "../../utils/api";
import { Badge, Button, Spinner } from "../ui/shadcn/primitives";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [launchingRoom, setLaunchingRoom] = useState(false);
  const [userData, setUserData] = useState({ firstName: "", lastName: "", email: "", phone: "", courses: [] });

  useEffect(() => {
    if (!localStorage.getItem("authToken")) return navigate("/");
    Promise.all([apiFetch(`/api/courses/${id}`), apiFetch("/profile")])
      .then(([courseData, profileData]) => {
        setCourse(courseData);
        setUserData({
          firstName: profileData.firstName || "",
          lastName: profileData.lastName || "",
          email: profileData.email || "",
          phone: profileData.phone || "",
          courses: Array.isArray(profileData.courses) ? profileData.courses : [],
        });
      })
      .catch((err) => console.error("Error loading course:", err.message))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const enrollment = userData.courses.find(
    (c) => c.courseId === Number(id) || (course && c.courseName?.toLowerCase() === course.title?.toLowerCase())
  );
  const isEnrolled = Boolean(enrollment);

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    if (!course) return;
    setEnrolling(true);
    try {
      const result = await apiFetch("/get-enroll", {
        method: "POST",
        body: JSON.stringify({
          courseId: course.courseId,
          courseName: course.title,
          coursePrice: course.price,
          category: course.category,
          phone: userData.phone,
        }),
      });
      setUserData((prev) => ({ ...prev, courses: result.user?.courses || prev.courses }));
      toast.success(result.message || "Enrolled!");
      setModalOpen(false);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setEnrolling(false);
    }
  };

  const toggleLesson = async (lessonId) => {
    if (!isEnrolled) return toast("Enroll in this course first to track progress.");
    try {
      const data = await apiFetch("/api/courses/progress", {
        method: "POST",
        body: JSON.stringify({ courseId: course.courseId, lessonId }),
      });
      setUserData((prev) => ({ ...prev, courses: data.user?.courses || prev.courses }));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const launchCourseCodeRoom = async (lesson = null) => {
    if (!course) return;
    setLaunchingRoom(true);
    try {
      const data = await apiFetch("/api/rooms", {
        method: "POST",
        body: JSON.stringify({
          name: lesson ? `${course.title}: ${lesson.title}` : `${course.title} Practice Lab`,
          description: lesson ? `Practice room for ${lesson.title}` : `Study room for ${course.title}`,
          topic: course.category || "General",
          language: lesson?.language || "javascript",
          isPublic: true,
          code: lesson?.codeStarter || undefined,
          notes: `# ${course.title}\n${lesson ? `## ${lesson.title}\n${lesson.content}` : course.description}\n`,
          courseRef: course.courseId,
        }),
      });
      const username = `${userData.firstName} ${userData.lastName}`.trim() || "Student";
      navigate(`/editor_page/${data.room.roomId}`, { state: { username, email: userData.email, roomId: data.room.roomId } });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLaunchingRoom(false);
    }
  };

  if (loading) return <div className="bb-page"><CustomNav /><Spinner /></div>;
  if (!course) {
    return (
      <div className="bb-page">
        <CustomNav />
        <div className="bb-container" style={{ textAlign: "center", padding: "64px 20px" }}>
          <h2>Course not found</h2>
          <Link to="/home"><Button>Back to Home</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bb-page">
      <CustomNav />
      <main className="bb-main">
        <div className="bb-container">
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <Link to="/home#course"><Button variant="outline" size="sm">← Back to Courses</Button></Link>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <Button variant="outline" size="sm" onClick={() => setQuizOpen(true)}>
                🧠 Take Course Quiz
              </Button>
              <Button variant="secondary" size="sm" loading={launchingRoom} onClick={() => launchCourseCodeRoom()}>
                💻 Open Code Room
              </Button>
              {isEnrolled ? (
                <Badge variant="green">✓ Enrolled ({enrollment?.progress || 0}%)</Badge>
              ) : (
                <Button size="sm" onClick={() => setModalOpen(true)}>
                  Enroll · ₹{course.price?.toLocaleString()}
                </Button>
              )}
            </div>
          </div>

          <CourseHero course={course} isEnrolled={isEnrolled} enrollment={enrollment} />
          <CourseSyllabus
            syllabus={course.syllabus}
            completedLessons={enrollment?.completedLessons || []}
            onToggleLesson={toggleLesson}
            onLaunchCodeRoom={launchCourseCodeRoom}
            launchingRoom={launchingRoom}
          />
        </div>
      </main>
      <EnrollModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        course={course}
        userData={userData}
        onPhoneChange={(e) => setUserData((p) => ({ ...p, phone: e.target.value }))}
        onSubmit={handleEnrollSubmit}
        enrolling={enrolling}
      />
      <CourseQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        courseId={course.courseId}
        courseTitle={course.title}
      />
    </div>
  );
};

export default CourseDetail;
