const Application = require("../models/Application");

const allowedFields = [
  "companyName",
  "jobRole",
  "location",
  "applicationDate",
  "jobType",
  "status",
  "notes",
  "companyWebsite",
];

const pickFields = (body) => {
  const data = {};
  allowedFields.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
};

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getApplications = async (req, res, next) => {
  try {
    const { search, status, sort, limit } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search && search.trim() !== "") {
      const pattern = new RegExp(escapeRegex(search.trim()), "i");
      filter.$or = [{ companyName: pattern }, { jobRole: pattern }];
    }

    const sortOrder = sort === "oldest" ? 1 : -1;
    let query = Application.find(filter).sort({ applicationDate: sortOrder, createdAt: sortOrder });

    const limitNumber = parseInt(limit, 10);
    if (limitNumber > 0) {
      query = query.limit(limitNumber);
    }

    const applications = await query;
    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};

const getApplicationStats = async (req, res, next) => {
  try {
    const result = await Application.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const stats = { total: 0, Applied: 0, Assessment: 0, Interview: 0, Selected: 0, Rejected: 0 };
    result.forEach((item) => {
      stats[item._id] = item.count;
      stats.total += item.count;
    });

    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }
    res.status(200).json(application);
  } catch (error) {
    next(error);
  }
};

const createApplication = async (req, res, next) => {
  try {
    const application = await Application.create(pickFields(req.body));
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      pickFields(req.body),
      { new: true, runValidators: true }
    );
    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }
    res.status(200).json(application);
  } catch (error) {
    next(error);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      res.status(404);
      throw new Error("Application not found");
    }
    res.status(200).json({ message: "Application deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationStats,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};
