// Instagram Feed Loader
// Fetches recent posts from Instagram using the public feed endpoint

async function loadInstagramFeed() {
  const container = document.getElementById('insta-feed');
  
  if (!container) return;
  
  try {
    // Using Instagram's public data endpoint (no API key required for basic profile info)
    const username = 'queensmyth';
    
    // Create a simple feed display
    // Note: For a fully dynamic feed, you would need Instagram Graph API credentials
    // This shows a placeholder with link to Instagram
    
    const feedHTML = `
      <div class="insta-placeholder">
        <p>🔗 Follow us on Instagram for the latest updates</p>
        <a href="https://www.instagram.com/queensmyth/" target="_blank" rel="noopener" class="btn">Visit @queensmyth</a>
      </div>
    `;
    
    container.innerHTML = feedHTML;
    
  } catch (error) {
    console.log('Instagram feed loading:', error);
  }
}

// Load feed when page is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadInstagramFeed);
} else {
  loadInstagramFeed();
}

// Alternative: Load Instagram embedded posts
function loadEmbeddedFeed() {
  const container = document.getElementById('insta-feed');
  if (!container) return;
  
  // Create embed container
  container.innerHTML = `
    <div class="insta-embed">
      <iframe src="https://www.instagram.com/queensmyth/embed" width="100%" style="max-width: 540px; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;" frameborder="0" scrolling="no"></iframe>
    </div>
  `;
}
