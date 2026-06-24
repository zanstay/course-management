function courseApp() {
  return {
    courses: [],
    selectedCourse: null,
    loadingCourses: false,
    loadingCourse: false,
    saving: false,
    notice: "",
    noticeType: "success",

    async init() {
      await this.getCourses();
    },

    showNotice(message, type = "success") {
      this.notice = message;
      this.noticeType = type;
    },

    clearNotice() {
      this.notice = "";
    },

    async parseResponse(response) {
      let payload = {};

      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok) {
        const details = Array.isArray(payload.errors)
          ? ` ${payload.errors.join(" ")}`
          : "";

        throw new Error((payload.message || "Request failed.") + details);
      }

      return payload;
    },

    async getCourses() {
      this.loadingCourses = true;

      try {
        const response = await fetch("/api/courses");
        this.courses = await this.parseResponse(response);
      } catch (error) {
        console.error(error);
        this.showNotice(error.message, "error");
      } finally {
        this.loadingCourses = false;
      }
    },

    async editCourse(cid) {
      this.loadingCourse = true;
      this.clearNotice();

      try {
        const response = await fetch(`/api/courses/${cid}`);
        const course = await this.parseResponse(response);

        this.selectedCourse = {
          ...course,
          crhr: Number(course.crhr),
          semester: Number(course.semester)
        };

        requestAnimationFrame(() => {
          document.querySelector("#edit-panel")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        });
      } catch (error) {
        console.error(error);
        this.showNotice(error.message, "error");
      } finally {
        this.loadingCourse = false;
      }
    },

    cancelEdit() {
      this.selectedCourse = null;
      this.clearNotice();
    },

    async saveCourse() {
      if (!this.selectedCourse || this.saving) return;

      this.saving = true;
      this.clearNotice();

      try {
        const response = await fetch("/api/courses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(this.selectedCourse)
        });

        const result = await this.parseResponse(response);
        this.showNotice(result.message, "success");
        this.selectedCourse = null;
        await this.getCourses();
      } catch (error) {
        console.error(error);
        this.showNotice(error.message, "error");
      } finally {
        this.saving = false;
      }
    }
  };
}
