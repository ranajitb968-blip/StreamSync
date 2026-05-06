
// // server/routes/comment.js
// import express from "express";
// import {
//   addComment,
//   getComments,
//   likeComment,
//   dislikeComment,
// } from "../controllers/comment.js";

// const router = express.Router();


// router.post("/add", addComment);
// router.get("/all", getComments);
// router.patch("/like/:id", likeComment);
// router.patch("/dislike/:id", dislikeComment);

// export default router;


import express from "express";

import {
  addComment,
  getComments,
  likeComment,
  dislikeComment,
  updateComment,
  deleteComment,
} from "../controllers/comment.js";

const router = express.Router();

router.post("/add", addComment);
router.get("/all", getComments);
router.patch("/like/:id", likeComment);
router.patch("/dislike/:id", dislikeComment);

router.patch("/update/:id", updateComment);   // ✅
router.delete("/delete/:id", deleteComment); // ✅

export default router;


