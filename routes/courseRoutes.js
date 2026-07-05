import express from "express";
import { SQL } from "../utils/db.js";

const router = express.Router();

router.get("/courses", async (req, res) => {
  try {
    const courses = await SQL`
      SELECT cid, code, title, theory, lab
      FROM course
      ORDER BY cid
      LIMIT 100
    `;

    res.json(courses);
  } catch (error) {
    console.error("GET /api/courses failed:", error);
    res.status(500).json({ error: "Failed to fetch courses" });
  }
});

router.get("/failure-analysis", async (req, res) => {
  try {
    const analysis = await SQL`
      WITH student_course_totals AS (
        SELECT
          c.cid,
          c.title,
          m.regno,
          SUM(m.marks) AS total_marks
        FROM course c
        JOIN recap r ON c.cid = r.cid
        JOIN marks m ON r.rid = m.rid
        GROUP BY c.cid, c.title, m.regno
      )
      SELECT
        cid,
        title,
        COUNT(*) AS total_students,
        COUNT(CASE WHEN total_marks < 50 THEN 1 END) AS failed_students,
        ROUND(
          (
            COUNT(CASE WHEN total_marks < 50 THEN 1 END) * 100.0 / COUNT(*)
          )::numeric,
          2
        ) AS failure_rate,
        ROUND(AVG(total_marks)::numeric, 2) AS avg_marks
      FROM student_course_totals
      GROUP BY cid, title
      ORDER BY failure_rate DESC
      LIMIT 10
    `;

    res.json(analysis);
  } catch (error) {
    console.error("GET /api/failure-analysis failed:", error);
    res.status(500).json({ error: "Failed to fetch failure analysis" });
  }
});

router.get("/courses/:id", async (req, res) => {
  try {
    const [course] = await SQL`
      SELECT cid, code, title, theory, lab
      FROM course
      WHERE cid = ${Number(req.params.id)}
    `;

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    console.error("GET /api/courses/:id failed:", error);
    res.status(500).json({ error: "Failed to fetch course" });
  }
});

router.post("/courses/:id", async (req, res) => {
  const { code, title, theory, lab } = req.body;

  try {
    const [updatedCourse] = await SQL`
      UPDATE course
      SET 
        code = ${code},
        title = ${title},
        theory = ${Number(theory)},
        lab = ${Number(lab)}
      WHERE cid = ${Number(req.params.id)}
      RETURNING cid, code, title, theory, lab
    `;

    if (!updatedCourse) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(updatedCourse);
  } catch (error) {
    console.error("POST /api/courses/:id failed:", error);
    res.status(500).json({ error: "Failed to update course" });
  }
});

export default router;