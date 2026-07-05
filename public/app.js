function courseApp() {
  return {
    activeView: "analysis",
    courses: [],
    failureAnalysis: [],
    selectedCourse: null,
    loadingCourses: false,
    loadingAnalysis: false,
    saving: false,
    notice: "",
    noticeType: "success",

    async init() {
      await this.getFailureAnalysis();
    },

    showNotice(message, type = "success") {
      this.notice = message;
      this.noticeType = type;
    },

    clearNotice() {
      this.notice = "";
    },

    async parseResponse(response) {
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "Request failed.");
      return payload;
    },

    async showCourses() {
      this.activeView = "courses";
      await this.getCourses();
    },

    async showAnalysis() {
      this.activeView = "analysis";
      await this.getFailureAnalysis();
    },

    async getFailureAnalysis() {
      this.loadingAnalysis = true;
      try {
        const response = await fetch("/api/failure-analysis");
        this.failureAnalysis = await this.parseResponse(response);
      } catch (error) {
        this.showNotice(error.message, "error");
      } finally {
        this.loadingAnalysis = false;
      }
    },

    async getCourses() {
      this.loadingCourses = true;
      try {
        const response = await fetch("/api/courses");
        this.courses = await this.parseResponse(response);
      } catch (error) {
        this.showNotice(error.message, "error");
      } finally {
        this.loadingCourses = false;
      }
    },

    async editCourse(cid) {
      try {
        const response = await fetch(`/api/courses/${cid}`);
        this.selectedCourse = await this.parseResponse(response);
      } catch (error) {
        this.showNotice(error.message, "error");
      }
    },

    cancelEdit() {
      this.selectedCourse = null;
    },

    async saveCourse() {
      this.saving = true;
      try {
        const response = await fetch(`/api/courses/${this.selectedCourse.cid}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(this.selectedCourse)
        });

        await this.parseResponse(response);
        this.showNotice("Course updated.", "success");
        this.selectedCourse = null;
        await this.getCourses();
        await this.getFailureAnalysis();
      } catch (error) {
        this.showNotice(error.message, "error");
      } finally {
        this.saving = false;
      }
    }
  };
}