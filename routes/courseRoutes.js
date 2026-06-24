import express from "express";
import { SQL } from "../utils/db.js";

const router = express.Router();

router.get("/courses", async (req, res) => {
    try {
        const courses = await SQL`
            SELECT course_id, title, dept_name, credits
            FROM course
            ORDER BY course_id;
        `;

        res.status(200).json(courses);
    } catch (error) {
        console.error("GET /api/courses failed:", error);
        res.status(500).json({ message: "Failed to fetch courses" });
    }
});

router.get("/courses/:course_id", async (req, res) => {
    try {
        const { course_id } = req.params;

        const course = await SQL`
            SELECT course_id, title, dept_name, credits
            FROM course
            WHERE course_id = ${course_id};
        `;

        res.status(200).json(course[0]);
    } catch (error) {
        console.error("GET /api/courses/:course_id failed:", error);
        res.status(500).json({ message: "Failed to fetch course" });
    }
});

router.post("/courses", async (req, res) => {
    try {
        const { course_id, title, dept_name, credits } = req.body;

        const course = await SQL`
            UPDATE course
            SET
                title = ${title},
                dept_name = ${dept_name},
                credits = ${credits}
            WHERE course_id = ${course_id}
            RETURNING course_id, title, dept_name, credits;
        `;

        res.status(200).json(course[0]);
    } catch (error) {
        console.error("POST /api/courses failed:", error);
        res.status(500).json({ message: "Failed to update course" });
    }
});

export default router;