const express = require("express");
const { Register } = require("../controllers/UserController");

const router = express.Router();

// router.get("/",GetTask);
// router.get("/:id",GetSingleTask);

// router.get("/", GetTask);
// router.delete("/",AllTask);
// router.delete("/:id",DeleteSingleTask);
// router.put("/:id",UpdateSingleTask);

router.post("/", Register);
module.exports = router;
