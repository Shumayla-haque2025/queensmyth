// Instagram Feed Loader
// Uses Instagram's native embed API to display live posts

function loadInstagramFeed() {
  const container = document.getElementById('insta-feed');
  
  if (!container) return;
  
  // Create Instagram embed for the profile
  container.innerHTML = `
    <div class="insta-grid">
      <iframe src="https://www.instagram.com/queensmyth/embed" width="100%" style="max-width: 540px; border: none; border-radius: 12px;" frameborder="0" scrolling="auto" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
    </div>
  `;
  
  // Load Instagram embed script
  if (window.instgrm) {
    window.instgrm.Embed.process();
  } else {
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = function() {
      if (window.instgrm) {
        window.instgrm.Embed.process();
      }
    };
    document.body.appendChild(script);
  }
}

// Load when page is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadInstagramFeed);
} else {
  loadInstagramFeed();
}


