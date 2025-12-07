// Script to extract images from Caravela Beach Resort website pages
import https from 'https';
import http from 'http';
import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Pages based on Caravela Beach Resort menu structure
const pages = [
  { name: 'home', url: 'https://www.caravelabeachresortgoa.com/' },
  { name: 'rooms', url: 'https://www.caravelabeachresortgoa.com/rooms.html' },
  { name: 'dining', url: 'https://www.caravelabeachresortgoa.com/dining.html' },
  { name: 'experiences', url: 'https://www.caravelabeachresortgoa.com/experiences.html' },
  { name: 'weddings', url: 'https://www.caravelabeachresortgoa.com/weddings.html' },
  { name: 'events', url: 'https://www.caravelabeachresortgoa.com/events.html' },
  { name: 'about', url: 'https://www.caravelabeachresortgoa.com/about.html' },
  { name: 'gallery', url: 'https://www.caravelabeachresortgoa.com/gallery.html' },
  { name: 'offers', url: 'https://www.caravelabeachresortgoa.com/offers.html' },
];

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const urlObj = new URL(url);
    
    const options = {
      hostname: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      }
    };
    
    const req = protocol.request(options, (res) => {
      // Handle redirects
      if (res.statusCode === 301 || res.statusCode === 302) {
        const redirectUrl = res.headers.location;
        if (redirectUrl) {
          const absoluteUrl = redirectUrl.startsWith('http') 
            ? redirectUrl 
            : new URL(redirectUrl, url).href;
          return fetchHTML(absoluteUrl).then(resolve).catch(reject);
        }
      }
      
      // Only process successful responses
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}: ${res.statusMessage}`));
      }
      
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve(data));
    });
    
    req.on('error', reject);
    req.end();
  });
}

function extractImages(html, baseUrl) {
  const images = new Set();
  
  // Match img src attributes
  const imgRegex = /<img[^>]+src=["']([^"']+)["']/gi;
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    let src = match[1];
    
    // Convert relative URLs to absolute
    if (src.startsWith('//')) {
      src = 'https:' + src;
    } else if (src.startsWith('/')) {
      src = new URL(src, baseUrl).href;
    } else if (!src.startsWith('http')) {
      src = new URL(src, baseUrl).href;
    }
    
    // Filter out common non-image files
    if (src.match(/\.(jpg|jpeg|png|gif|webp|svg)/i) || src.includes('image') || src.includes('photo')) {
      images.add(src);
    }
  }
  
  // Match data-src attributes (lazy loading)
  const dataSrcRegex = /<img[^>]+data-src=["']([^"']+)["']/gi;
  while ((match = dataSrcRegex.exec(html)) !== null) {
    let src = match[1];
    
    if (src.startsWith('//')) {
      src = 'https:' + src;
    } else if (src.startsWith('/')) {
      src = new URL(src, baseUrl).href;
    } else if (!src.startsWith('http')) {
      src = new URL(src, baseUrl).href;
    }
    
    if (src.match(/\.(jpg|jpeg|png|gif|webp|svg)/i) || src.includes('image') || src.includes('photo')) {
      images.add(src);
    }
  }
  
  // Match background-image in style attributes
  const bgRegex = /background-image:\s*url\(["']?([^"')]+)["']?\)/gi;
  while ((match = bgRegex.exec(html)) !== null) {
    let src = match[1];
    
    if (src.startsWith('//')) {
      src = 'https:' + src;
    } else if (src.startsWith('/')) {
      src = new URL(src, baseUrl).href;
    } else if (!src.startsWith('http')) {
      src = new URL(src, baseUrl).href;
    }
    
    if (src.match(/\.(jpg|jpeg|png|gif|webp|svg)/i) || src.includes('image') || src.includes('photo')) {
      images.add(src);
    }
  }
  
  // Match background-image in CSS (style tags)
  const styleBgRegex = /background(?:-image)?:\s*url\(["']?([^"')]+)["']?\)/gi;
  while ((match = styleBgRegex.exec(html)) !== null) {
    let src = match[1];
    
    if (src.startsWith('//')) {
      src = 'https:' + src;
    } else if (src.startsWith('/')) {
      src = new URL(src, baseUrl).href;
    } else if (!src.startsWith('http')) {
      src = new URL(src, baseUrl).href;
    }
    
    if (src.match(/\.(jpg|jpeg|png|gif|webp|svg)/i) || src.includes('image') || src.includes('photo')) {
      images.add(src);
    }
  }
  
  return Array.from(images);
}

async function extractImagesFromPage(page) {
  try {
    console.log(`Extracting images from ${page.name} (${page.url})...`);
    const html = await fetchHTML(page.url);
    const images = extractImages(html, page.url);
    
    // Filter and clean image URLs
    const filteredImages = images
      .filter(img => {
        // Exclude common non-content images
        return !img.includes('icon') && 
               !img.includes('logo') && 
               !img.includes('sprite') &&
               !img.includes('button') &&
               !img.includes('placeholder') &&
               !img.includes('avatar') &&
               img.length < 500; // Filter out very long URLs
      })
      .slice(0, 50); // Limit to 50 images per page
    
    // Create directory if it doesn't exist
    const outputDir = join(__dirname, '..', 'public', 'images', page.name);
    try {
      await mkdir(outputDir, { recursive: true });
    } catch (err) {
      // Directory might already exist, ignore
    }
    
    const outputPath = join(outputDir, 'image-urls.json');
    await writeFile(outputPath, JSON.stringify({ 
      page: page.name,
      url: page.url,
      urls: filteredImages 
    }, null, 2));
    
    console.log(`✓ Found ${filteredImages.length} images for ${page.name}`);
    return filteredImages;
  } catch (error) {
    console.error(`✗ Error extracting images from ${page.name}:`, error.message);
    return [];
  }
}

async function main() {
  console.log('Starting image extraction from Caravela Beach Resort website...\n');
  
  const results = {};
  let totalImages = 0;
  
  for (const page of pages) {
    results[page.name] = await extractImagesFromPage(page);
    totalImages += results[page.name].length;
    // Small delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 1500));
  }
  
  // Create a summary file with all images
  const summaryPath = join(__dirname, '..', 'public', 'images', 'all-images-summary.json');
  await writeFile(summaryPath, JSON.stringify({
    extracted_at: new Date().toISOString(),
    total_pages: pages.length,
    total_images: totalImages,
    pages: results
  }, null, 2));
  
  console.log('\n✓ Image extraction complete!');
  console.log('\nSummary:');
  Object.entries(results).forEach(([name, images]) => {
    console.log(`  ${name}: ${images.length} images`);
  });
  console.log(`\n  Total: ${totalImages} images extracted`);
  console.log(`\n  Summary saved to: ${summaryPath}`);
}

main().catch(console.error);

