import './style.css'

const deployTime = new Date(__DEPLOY_TIMESTAMP__)

// Format date & time
document.getElementById('deploy-date').textContent = deployTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
})

document.getElementById('deploy-time').textContent = deployTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
})

// Live elapsed counter
const elapsedEl = document.getElementById('elapsed')

function tick() {
    const diff = Date.now() - deployTime.getTime()
    const days = Math.floor(diff / 86400000)
    const hours = Math.floor((diff % 86400000) / 3600000)
    const minutes = Math.floor((diff % 3600000) / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)

    const parts = []
    if (days > 0) parts.push(`${days}d`)
    parts.push(`${String(hours).padStart(2, '0')}h`)
    parts.push(`${String(minutes).padStart(2, '0')}m`)
    parts.push(`${String(seconds).padStart(2, '0')}s`)

    elapsedEl.textContent = parts.join(' ')
}

tick()
setInterval(tick, 1000)
