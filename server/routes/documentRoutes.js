
const express = require("express");
const mongoose = require("mongoose");
const Document = require("../models/Document");
const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);


const canAccess = (doc, userId) => {
  const ownerId = doc.owner?._id || doc.owner;

  const sharedIds = (doc.sharedWith || []).map(
    user => user?._id || user
  );

  return (
    ownerId.toString() === userId.toString() ||
    sharedIds.some(id => id.toString() === userId.toString())
  );
};


const populatedDocument = (query) => {
  return query
    .populate("owner", "name email")
    .populate("sharedWith", "name email");
};

// Get all owned and shared documents
router.get("/", async (req, res) => {
  try {
    const documents = await populatedDocument(
      Document.find({
        $or: [
          { owner: req.user._id },
          { sharedWith: req.user._id }
        ]
      }).sort({ updatedAt: -1 })
    );

    res.json({
      success: true,
      documents
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch documents"
    });
  }
});

// Create document
router.post("/", async (req, res) => {
  try {
    const title = req.body.title?.trim() || "Untitled Document";

    if (title.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Title cannot exceed 150 characters"
      });
    }

    const document = await Document.create({
      title,
      owner: req.user._id
    });

    res.status(201).json({
      success: true,
      document
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Document creation failed"
    });
  }
});

// Get one document
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID"
      });
    }

    const document = await populatedDocument(
      Document.findById(req.params.id)
    );

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found"
      });
    }

    if (!canAccess(document, req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "You do not have access to this document"
      });
    }

    res.json({
      success: true,
      document
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve document"
    });
  }
});

// Update title and content
router.patch("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID"
      });
    }

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found"
      });
    }

    if (!canAccess(document, req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    const { title, content } = req.body;

    if (title !== undefined) {
      if (
        typeof title !== "string" ||
        !title.trim() ||
        title.trim().length > 150
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid document title"
        });
      }

      document.title = title.trim();
    }

    if (content !== undefined) {
      if (
        !content ||
        typeof content !== "object" ||
        Array.isArray(content) ||
        content.type !== "doc"
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid editor content"
        });
      }

      document.content = content;
    }

    await document.save();

    res.json({
      success: true,
      message: "Document saved successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Document update failed"
    });
  }
});

// Share document with another registered user
router.post("/:id/share", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID"
      });
    }

    const email = req.body.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Recipient email is required"
      });
    }

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found"
      });
    }

    if (document.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Only the owner can share this document"
      });
    }

    const recipient = await User.findOne({ email });

    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: "Recipient account not found"
      });
    }

    if (recipient._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You already own this document"
      });
    }

    const alreadyShared = document.sharedWith.some(
      id => id.toString() === recipient._id.toString()
    );

    if (!alreadyShared) {
      document.sharedWith.push(recipient._id);
      await document.save();
    }

    await document.populate("owner", "name email");
    await document.populate("sharedWith", "name email");

    res.json({
      success: true,
      message: "Document shared successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Sharing failed"
    });
  }
});

// Remove a shared user's access
router.delete("/:id/share/:userId", async (req, res) => {
  try {
    const { id, userId } = req.params;

    if (
      !mongoose.isValidObjectId(id) ||
      !mongoose.isValidObjectId(userId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID"
      });
    }

    const document = await Document.findById(id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found"
      });
    }

    if (document.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Only the owner can remove access"
      });
    }

    document.sharedWith = document.sharedWith.filter(
      id => id.toString() !== userId
    );

    await document.save();

    res.json({
      success: true,
      message: "Access removed successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to remove access"
    });
  }
});

// Delete document (owner only)
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID"
      });
    }

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found"
      });
    }

    if (document.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Only the owner can delete this document"
      });
    }

    await document.deleteOne();

    res.json({
      success: true,
      message: "Document deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Document deletion failed"
    });
  }
});

module.exports = router;
