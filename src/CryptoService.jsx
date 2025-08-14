const BASE_URL = 'https://api.coingecko.com/api/v3'

// Get top cryptocurrencies with 24h data
export const getTopCryptos = async (limit = 10) => {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=true&price_change_percentage=24h,7d`
    )
    return await response.json()
  } catch (error) {
    console.error('Error fetching crypto data:', error)
    return []
  }
}

// Get global market stats
export const getGlobalStats = async () => {
  try {
    const response = await fetch(`${BASE_URL}/global`)
    const data = await response.json()
    return data.data
  } catch (error) {
    console.error('Error fetching global stats:', error)
    return null
  }
}

// Get trending cryptocurrencies
export const getTrendingCryptos = async () => {
  try {
    const response = await fetch(`${BASE_URL}/search/trending`)
    return await response.json()
  } catch (error) {
    console.error('Error fetching trending cryptos:', error)
    return { coins: [] }
  }
}

// Get fear and greed index
export const getFearGreedIndex = async () => {
  try {
    const response = await fetch('https://api.alternative.me/fng/')
    return await response.json()
  } catch (error) {
    console.error('Error fetching fear & greed index:', error)
    return null
  }
}