const express = require("express");
const router = express.Router();
const validateId = require("../middleware/validateId");
const {
  getApplications,
  getApplicationStats,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

router.get("/stats", getApplicationStats);

router.route("/").get(getApplications).post(createApplication);

router
  .route("/:id")
  .get(validateId, getApplicationById)
  .put(validateId, updateApplication)
  .delete(validateId, deleteApplication);

module.exports = router;
