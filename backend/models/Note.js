import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Please add a title"],
            trim: true,
            minlength: 3,
            maxlength: 100,
        },

        content: {
            type: String,
            required : [true, "Note content is required"],
            trim: true,
        },

        tags: {
            type: [String],
            default: [],
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
        collection: 'Notes',
    }
)

// Indexes for faster note retrieval
noteSchema.index({ owner: 1, createdAt: -1 })
noteSchema.index({ owner: 1, tags: 1, createdAt: -1 })

const Note = mongoose.model('Note', noteSchema)

export default Note