const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    body: {
      type: String,
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    image: {
      type: String,
      default: null,
    },
    tags: [
      {
        type: String,
        lowercase: true,
        trim: true,
      },
    ],
    emotionTags: [
      {
        type: String,
        enum: [
          'joy',
          'sadness',
          'hopeful',
          'melancholy',
          'angry',
          'peaceful',
          'nostalgic',
          'inspired',
          'lost',
          'grateful',
        ],
      },
    ],
    readingTime: {
      type: Number,
      default: 1,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    likesCount: {
      type: Number,
      default: 0,
    },
    isAnonymous: {
      type: Boolean,
      default: false,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Calculate reading time (average 200 words per minute)
postSchema.pre('save', function (next) {
  const wordsCount = this.body.split(/\s+/).length;
  this.readingTime = Math.ceil(wordsCount / 200);
  next();
});

module.exports = mongoose.model('Post', postSchema);
