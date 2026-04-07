 document.addEventListener('DOMContentLoaded', () => {
      const params = new URLSearchParams(window.location.search);
      const title = params.get('title');
      const image = params.get('image');
      
      if(title) {
        document.getElementById('dynamicRecipeTitle').textContent = title;
        document.title = title + " - Recipe Finder";
      }
      
      let bannerImage = image;
      if(image) {
        if(bannerImage.includes('w=400')) {
          bannerImage = bannerImage.replace('w=400', 'w=1200');
        }
        document.querySelector('.recipe-banner-img').src = bannerImage;
      }

      // Update Favorites button to use the new title/image
      const favBtn = document.getElementById('dynamicFavBtn');
      if (favBtn && title && image) {
        // Generate a simple ID out of the title
        const id = title.toLowerCase().replace(/[^a-z0-9]/g, '');
        favBtn.setAttribute('onclick', `addToFavorites('${id}', '${title.replace(/'/g, "\\'")}', '${bannerImage}', '30 mins | Easy'); return false;`);
      }
    });