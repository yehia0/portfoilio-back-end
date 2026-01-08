
const mongoose = require('mongoose');

const ContentSchema = new mongoose.Schema({
  heroTitle: { 
    type: String, 
    required: true,
    default: 'Welcome to Everest Electronics' 
  },
  heroSubtitle: { 
    type: String, 
    required: true,
    default: 'Elevate Your Lifestyle with Premium Electronic Devices' 
  },
  aboutText: { 
    type: String, 
    required: true,
    default: 'At Everest, we bring the finest electronic devices that enhance your daily life.' 
  },
  headerText: { 
    type: String, 
    required: true,
    default: 'Everest' 
  },
  footerText: { 
    type: String, 
    required: true,
    default: '© 2024 Everest Electronics. All rights reserved.' 
  },
  contactEmail: { 
    type: String, 
    required: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    default: 'info@everest-electronics.com' 
  },
  contactPhone: { 
    type: String, 
    required: true,
    default: '+1 (555) 123-4567' 
  }
}, { 
  timestamps: true,
  collection: 'content'
});

// Static method to get content (Singleton)
ContentSchema.statics.getContent = async function() {
  let content = await this.findOne();
  if (!content) {
    content = await this.create({});
  }
  return content;
};

// Static method to update content
ContentSchema.statics.updateContent = async function(updates) {
  let content = await this.findOne();
  if (!content) {
    content = await this.create(updates);
  } else {
    Object.assign(content, updates);
    await content.save();
  }
  return content;
};

module.exports = mongoose.model('Content', ContentSchema);