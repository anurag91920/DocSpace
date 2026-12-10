
const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
      default: "Untitled Document"
    },

    content: {
      type: mongoose.Schema.Types.Mixed,
      default: () => ({
        type: "doc",
        content: [{ type: "paragraph" }]
      })
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    sharedWith: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);
