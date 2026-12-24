// Use a YouTube ID or share URL. The first entry for each ID wins.
const guides = [
  {
    id: 'vdvnhMSFX7s',
    title: 'Add sellers as an admin',
    description: 'Create a seller profile from the admin dashboard and enter the seller’s store details.'
  },
  {
    id: 'ftMuliv-1tU',
    title: 'Add products to your marketplace',
    description: 'Follow the steps to create a product listing with images, pricing and inventory details.'
  },
  {
    id: 'E_WmbE3uVJg',
    title: 'Prepare a bulk product upload via CSV',
    description: 'Organize product details in a CSV file to upload multiple listings at once.'
  },
  {
    id: 'HZdiQWclnwA',
    title: 'Process an order',
    description: 'Review an incoming order and follow its progress through fulfillment.'
  },
  {
    id: '5tk5tlFRprw',
    title: 'Set marketplace commissions',
    description: 'See how commission settings determine your share of each sale.'
  },
  {
    id: 'Jk6C7CpX_I8',
    title: 'Pay your sellers',
    description: 'Review seller balances and see how to record a payout.'
  }
]

function videoId(source) {
  const value = source.trim()
  const valid = /^[\w-]{11}$/
  if (valid.test(value)) return value
  let url
  try { url = new URL(value.includes('://') ? value : 'https://' + value) } catch { return }
  const [, type, video] = url.pathname.split('/')
  let id
  if (/^(www\.)?youtu\.be$/.test(url.hostname)) id = type
  else if (/(^|\.)youtube(-nocookie)?\.com$/.test(url.hostname)) {
    if (type === 'watch') id = url.searchParams.get('v')
    else if (['embed', 'shorts', 'live'].includes(type)) id = video
  }
  if (valid.test(id)) return id
}

export function normalizeVideos(entries) {
  const unique = new Map()
  for (const entry of entries) {
    const id = videoId(entry.id)
    if (id && !unique.has(id)) unique.set(id, { ...entry, id })
  }
  return [...unique.values()]
}

export const videos = normalizeVideos(guides)
