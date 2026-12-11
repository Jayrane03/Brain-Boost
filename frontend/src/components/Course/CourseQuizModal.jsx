import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "../../utils/api";
import { Alert, Badge, Button, Spinner } from "../ui/shadcn/primitives";
import { Dialog } from "../ui/shadcn/overlays";

const CourseQuizModal = ({ isOpen, onClose, courseId, courseTitle }) => {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!isOpen || !courseId) return;
    setLoading(true);
    setResult(null);
    setAnswers({});
    apiFetch(`/api/quizzes/${courseId}`)
      .then(setQuiz)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [isOpen, courseId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!quiz) return;
    const ordered = quiz.questions.map((q) => answers[q.index]);
    if (ordered.some((v) => v === undefined)) {
      return toast.error("Please answer all questions before submitting.");
    }
    setSubmitting(true);
    try {
      const res = await apiFetch(`/api/quizzes/${courseId}/submit`, {
        method: "POST",
        body: JSON.stringify({ answers: ordered }),
      });
      setResult(res);
      if (res.passed) toast.success(`Passed with ${res.percent}%! (+${res.xpAwarded} XP)`);
      else toast(`Scored ${res.percent}%. Review answers and try again!`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} title={`🧠 ${quiz?.title || courseTitle + " Quiz"}`} maxWidth={620}>
      {loading ? (
        <Spinner />
      ) : !quiz ? (
        <div style={{ color: "var(--muted-fg)" }}>No quiz found for this course yet.</div>
      ) : result ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Alert status={result.passed ? "success" : "error"}>
            Score: {result.score}/{result.total} ({result.percent}%) —{" "}
            {result.passed ? `Passed! +${result.xpAwarded} XP awarded` : `Need ${quiz.passingPercent}% to pass`}
          </Alert>
          {result.review.map((item, i) => (
            <div key={i} style={{ padding: 12, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                <strong style={{ fontSize: "0.86rem" }}>Q{i + 1}. {item.prompt}</strong>
                <Badge variant={item.isCorrect ? "green" : "red"}>{item.isCorrect ? "Correct" : "Incorrect"}</Badge>
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted-fg)" }}>{item.explanation}</div>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <Button variant="outline" onClick={() => { setResult(null); setAnswers({}); }}>Retake Quiz</Button>
            <Button onClick={onClose}>Done</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {quiz.questions.map((q) => (
            <div key={q.index} style={{ padding: 14, borderRadius: 10, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 10 }}>
                {q.index + 1}. {q.prompt}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {q.options.map((opt, optIdx) => (
                  <label key={optIdx} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.84rem", cursor: "pointer" }}>
                    <input
                      type="radio"
                      name={`q-${q.index}`}
                      checked={answers[q.index] === optIdx}
                      onChange={() => setAnswers((p) => ({ ...p, [q.index]: optIdx }))}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" loading={submitting}>Submit Quiz (+30 XP)</Button>
          </div>
        </form>
      )}
    </Dialog>
  );
};

export default CourseQuizModal;
