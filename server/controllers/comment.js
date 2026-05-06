

// // server/controllers/comment.js
// import Comment from "../Modals/Comment.js";
// import axios from "axios";

// // add comment
// export const addComment = async (req, res) => {
//   const { username, text } = req.body;

//   // special char block
//   const regex = /^[a-zA-Z0-9\s]+$/;
//   if (!regex.test(text)) {
//     return res.json({ message: "Special characters not allowed" });
//   }

//   // city detect
//   const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
//   const loc = await axios.get(`https://ipapi.co/${ip}/json/`);
//   const city = loc.data.city;

//   const comment = await Comment.create({
//     username,
//     text,
//     city:"kolkata",
//     likes: 0,
//     dislikes: 0,
//   });

//   res.json(comment);
// };

// // get comments
// export const getComments = async (req, res) => {
//   const comments = await Comment.find();
//   res.json(comments);
// };

// // like
// export const likeComment = async (req, res) => {
//   const c = await Comment.findById(req.params.id);
//   c.likes += 1;
//   await c.save();
//   res.json(c);
// };

// // dislike
// export const dislikeComment = async (req, res) => {
//   const c = await Comment.findById(req.params.id);
//   c.dislikes += 1;

//   if (c.dislikes >= 2) {
//     await Comment.findByIdAndDelete(req.params.id);
//     return res.json({ message: "Deleted after 2 dislikes" });
//   }

//   await c.save();
//   res.json(c);
// };




// import Comment from "../Modals/Comment.js";

// // add comment
// export const addComment = async (req, res) => {
//   try {
//     const { username, text } = req.body;

//     // special char block
//     const regex = /^[a-zA-Z0-9\s]+$/;

//     if (!regex.test(text)) {
//       return res.json({
//         message: "Special characters not allowed",
//       });
//     }

//     const comment = await Comment.create({
//       username,
//       text,
//       city: "Kolkata",
//       likes: 0,
//       dislikes: 0,
//     });

//     res.json(comment);

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Error adding comment" });
//   }
// };

// // get comments
// export const getComments = async (req, res) => {
//   const comments = await Comment.find().sort({ _id: -1 });
//   res.json(comments);
// };

// // like
// export const likeComment = async (req, res) => {
//   const c = await Comment.findById(req.params.id);
//   c.likes += 1;
//   await c.save();
//   res.json(c);
// };

// // dislike
// export const dislikeComment = async (req, res) => {
//   const c = await Comment.findById(req.params.id);

//   c.dislikes += 1;

//   if (c.dislikes >= 2) {
//     await Comment.findByIdAndDelete(req.params.id);
//     return res.json({
//       message: "Deleted after 2 dislikes",
//     });
//   }

//   await c.save();
//   res.json(c);
// };






import Comment from "../Modals/Comment.js";
import axios from "axios";

// add comment
export const addComment = async (req, res) => {
  try {
    const { username, text } = req.body;

    const regex = /^[a-zA-Z0-9\s]+$/;
    if (!regex.test(text)) {
      return res.json({
        message: "Special characters not allowed",
      });
    }

    // 🌍 Real City Detect
    let city = "Unknown";

    try {
      const ip =
        req.headers["x-forwarded-for"] ||
        req.socket.remoteAddress ||
        "8.8.8.8";

      const loc = await axios.get(`https://ipapi.co/json/`);
      city = loc.data.city || "Unknown";
    } catch (error) {
      city = "Kolkata";
    }

    const comment = await Comment.create({
      username,
      text,
      city,
      likes: 0,
      dislikes: 0,
    });

    res.json(comment);
  } catch (error) {
    console.log(error);
  }
};

// get all
export const getComments = async (req, res) => {
  const comments = await Comment.find().sort({ _id: -1 });
  res.json(comments);
};

// like
export const likeComment = async (req, res) => {
  const c = await Comment.findById(req.params.id);
  c.likes += 1;
  await c.save();
  res.json(c);
};

// dislike
export const dislikeComment = async (req, res) => {
  const c = await Comment.findById(req.params.id);

  c.dislikes += 1;

  if (c.dislikes >= 2) {
    await Comment.findByIdAndDelete(req.params.id);
    return res.json({ message: "Deleted" });
  }

  await c.save();
  res.json(c);
};

// ✅ UPDATE COMMENT
export const updateComment = async (req, res) => {
  try {
    const { text } = req.body;

    const updated = await Comment.findByIdAndUpdate(
      req.params.id,
      { text },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.log(error);
  }
};

// ✅ DELETE COMMENT
export const deleteComment = async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    console.log(error);
  }
};




