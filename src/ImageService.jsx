// Image Service for Trading Cards
// Provides multiple image sources with fallbacks

// Available APIs you can use:
// 1. Unsplash (current) - Free, high-quality images
// 2. Picsum Photos - Random placeholder images  
// 3. Lorem Picsum - Another placeholder service
// 4. Pixabay - Free stock photos (requires API key)
// 5. Pexels - Free stock photos (requires API key)
// 6. Giphy - For animated GIFs (requires API key)

export const ImageService = {
  // Unsplash API - Free, high-quality images
  getUnsplashImage: (searchTerm, width = 300, height = 200) => {
    return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(searchTerm)}`
  },

  // Picsum Photos - Random placeholder images
  getPicsumImage: (id, width = 300, height = 200) => {
    return `https://picsum.photos/${width}/${height}?random=${id}`
  },

  // Lorem Picsum - Another placeholder service
  getLoremPicsum: (width = 300, height = 200) => {
    return `https://picsum.photos/${width}/${height}`
  },

  // Example: Pixabay API (requires API key)
  // getPixabayImage: (searchTerm, apiKey) => {
  //   return `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(searchTerm)}&image_type=photo&per_page=1`
  // },

  // Example: Pexels API (requires API key)
  // getPexelsImage: (searchTerm, apiKey) => {
  //   return `https://api.pexels.com/v1/search?query=${encodeURIComponent(searchTerm)}&per_page=1`
  // },

  // Category-specific search terms for better image relevance
  getSearchTerms: (category) => {
    const searchTerms = {
      'DeFi': 'cryptocurrency blockchain finance digital money',
      'Education': 'technology coding programming computer science',
      'Analysis': 'data analytics charts graphs business',
      'Bitcoin': 'bitcoin cryptocurrency digital money blockchain',
      'Trading': 'stock market trading charts finance',
      'NFT': 'nft digital art blockchain',
      'Web3': 'web3 blockchain technology future'
    }
    
    return searchTerms[category] || 'technology innovation'
  },

  // Main function to get image with fallbacks
  getImageForCard: (category, id) => {
    const searchTerm = ImageService.getSearchTerms(category)
    
    // Try Unsplash first, fallback to Picsum
    return {
      primary: ImageService.getUnsplashImage(searchTerm),
      fallback: ImageService.getPicsumImage(id)
    }
  }
}

export default ImageService
