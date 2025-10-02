const mongoose = require('mongoose');

const blogSectionSchema = new mongoose.Schema({
  sectionHeading: String,        // e.g., "Latest Blog"
  sectionSubheading: String,     // e.g., "an turn into your instructor your helper, your"
  bgText: String,                // e.g., "Best ways to create an extra ordinary cake"
  bgImage: String,               // URL or path of background image
  blogs: [
    {
      title: String,
      subtitle: String,
      
      description: String,
      image: String
    }
  ]
});

const BlogSection = mongoose.model("BlogSection", blogSectionSchema);

module.exports = BlogSection;
