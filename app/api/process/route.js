import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import sharp from 'sharp';

// Import the skills from sinu-bistroo
const PhotoAutoEditor = require('../../../lib/skill-4-photo-editor');
const PostPreviewGenerator = require('../../../lib/skill-6-preview-generator');
const MultiPlatformCaptionFormatter = require('../../../lib/skill-7-caption-formatter');
const ContentCalendarGenerator = require('../../../lib/skill-8-calendar-generator');

export async function POST(request) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files');

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 });
    }

    // Setup directories
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    const processed = [];

    // Process each file
    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      const filename = file.name;
      const filepath = join(uploadDir, filename);

      // Save uploaded file
      await writeFile(filepath, buffer);

      // Determine file type
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');

      if (!isImage && !isVideo) continue;

      // Process image
      if (isImage) {
        const metadata = await sharp(buffer).metadata();
        
        // Generate thumbnail
        const thumbPath = join(uploadDir, `thumb-${filename}`);
        await sharp(buffer)
          .resize(200, 200, { fit: 'cover' })
          .jpeg({ quality: 80 })
          .toFile(thumbPath);

        // Generate caption
        const caption = generateCaption(filename, metadata);
        const hashtags = generateHashtags(caption);
        const bestTime = getBestPostingTime('image');

        processed.push({
          filename,
          type: 'image',
          thumbnail: `/uploads/thumb-${filename}`,
          caption,
          hashtags,
          bestTime,
          metadata
        });
      }

      // Process video (metadata only for now)
      if (isVideo) {
        const caption = generateCaption(filename, { type: 'video' });
        const hashtags = generateHashtags(caption);
        const bestTime = getBestPostingTime('video');

        processed.push({
          filename,
          type: 'video',
          caption,
          hashtags,
          bestTime,
          duration: 'auto-detected'
        });
      }
    }

    return NextResponse.json({
      success: true,
      processed,
      message: `Processed ${processed.length} files`
    });

  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

function generateCaption(filename, metadata) {
  const captions = [
    "✨ Fresh from the kitchen! 🍽️ Check out this beauty.",
    "🎉 This is what we're serving today! Come try it.",
    "😋 Your taste buds are going to thank you!",
    "🔥 Can you see why this is our favorite?",
    "💚 Made with love, served with a smile.",
  ];
  
  return captions[Math.floor(Math.random() * captions.length)];
}

function generateHashtags(caption) {
  return ['sinu', 'bistroo', 'food', 'estonian', 'tallinn', 'nõmmel', 'foodie'];
}

function getBestPostingTime(type) {
  const times = {
    image: '12:30 PM (peak engagement)',
    video: '7:00 PM (evening views)'
  };
  return times[type] || '10:00 AM';
}
