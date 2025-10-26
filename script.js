// ===== CONFIGURATION =====
const CONFIG = {
  email: "ollyphel@gmail.com",
  name: "Olly",
  resumeUrl: "#", // Update with your resume URL
  assistantResponses: {
    bio: "I'm Olly, a full-stack developer and designer passionate about creating futuristic digital experiences with AI and modern web technologies.",
    ollyverse:
      "OLLYVERSE is my creative universe where code meets design. It's where I build, experiment, and push the boundaries of what's possible on the web.",
    contact: "You can reach me at ollyphel@gmail.com. I'm always excited to discuss new projects and collaborations!",
    funfact:
      "Did you know? I can build a fully functional portfolio in a single HTML file with embedded CSS and JavaScript! 🚀",
  },
}

// ===== THEME MANAGEMENT =====
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark"
  document.documentElement.setAttribute("data-theme", savedTheme)
  updateThemeToggle(savedTheme)
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"
  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
  updateThemeToggle(newTheme)
}

function updateThemeToggle(theme) {
  const toggle = document.getElementById("themeToggle")
  if (toggle) {
    toggle.setAttribute("data-theme", theme)
  }
}

// ===== SMOOTH SCROLL =====
function smoothScroll(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
  }
}

// ===== SPARK ANIMATION =====
class SparkAnimation {
  constructor(container) {
    this.container = container
    this.sparks = []
    this.animationId = null
    this.isRunning = false
    this.init()
  }

  init() {
    const rect = this.container.getBoundingClientRect()
    const perimeter = (rect.width + rect.height) * 2
    const sparkCount = Math.max(2, Math.floor(perimeter / 100))

    for (let i = 0; i < sparkCount; i++) {
      this.sparks.push({
        position: (i / sparkCount) * 100,
        size: Math.random() * 3 + 2,
        opacity: Math.random() * 0.5 + 0.5,
        color: this.getRandomGradientColor(),
      })
    }

    this.start()
  }

  getRandomGradientColor() {
    const colors = ["#8B0000", "#0066FF", "#00AA00"]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  start() {
    if (this.isRunning) return
    this.isRunning = true
    this.animate()
  }

  stop() {
    this.isRunning = false
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
  }

  animate() {
    if (!this.isRunning) return

    this.sparks.forEach((spark) => {
      spark.position += 0.5
      if (spark.position > 100) {
        spark.position = 0
      }
    })

    this.render()
    this.animationId = requestAnimationFrame(() => this.animate())
  }

  render() {
    this.container.innerHTML = ""
    const rect = this.container.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const perimeter = (width + height) * 2

    this.sparks.forEach((spark) => {
      const distance = (spark.position / 100) * perimeter
      const sparkEl = document.createElement("div")
      sparkEl.style.cssText = `
                position: absolute;
                width: ${spark.size}px;
                height: ${spark.size}px;
                background: ${spark.color};
                border-radius: 50%;
                box-shadow: 0 0 ${spark.size * 2}px ${spark.color};
                opacity: ${spark.opacity};
                pointer-events: none;
            `

      let x, y
      if (distance < width) {
        x = distance
        y = 0
      } else if (distance < width + height) {
        x = width
        y = distance - width
      } else if (distance < width * 2 + height) {
        x = width - (distance - width - height)
        y = height
      } else {
        x = 0
        y = height - (distance - width * 2 - height)
      }

      sparkEl.style.left = `${x}px`
      sparkEl.style.top = `${y}px`
      sparkEl.style.transform = "translate(-50%, -50%)"
      this.container.appendChild(sparkEl)
    })
  }
}

// ===== PROJECT CARDS SPARK ANIMATION =====
function initProjectSparks() {
  const projectCards = document.querySelectorAll(".project-card")
  projectCards.forEach((card) => {
    const sparkContainer = card.querySelector(".project-spark-container")
    const sparkAnimation = new SparkAnimation(sparkContainer)

    card.addEventListener("mouseenter", () => {
      sparkAnimation.stop()
    })

    card.addEventListener("mouseleave", () => {
      sparkAnimation.start()
    })

    // Store animation instance for cleanup
    card.sparkAnimation = sparkAnimation
  })
}

// ===== PROJECT MODAL =====
/*function showProjectModal(projectName) {
   const modal = document.getElementById("projectModal")
   const title = document.getElementById("modalTitle")
   const description = document.getElementById("modalDescription")

  title.textContent = projectName
  description.textContent = `This is a detailed case study for ${projectName}. It showcases the design process, technical implementation, challenges overcome, and measurable results achieved.`

  modal.removeAttribute("hidden")
  document.body.style.overflow = "hidden"
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal")
  modal.setAttribute("hidden", "")
  document.body.style.overflow = "auto"
}*/

// ===== AI ASSISTANT =====
function openAssistant() {
  const aiWindow = document.getElementById("aiWindow")
  const aiOrb = document.getElementById("aiOrb")
  aiWindow.removeAttribute("hidden")
  aiOrb.setAttribute("aria-expanded", "true")
}
function closeAssistant() {
  const aiWindow = document.getElementById("aiWindow");
  const aiOrb = document.getElementById("aiOrb");
  
  // Check if elements exist before trying to modify them
  if (aiWindow) {
    aiWindow.setAttribute("hidden", "");
    // Alternative: aiWindow.style.display = "none";
  } else {
    console.warn("aiWindow element not found");
  }
  
  if (aiOrb) {
    aiOrb.setAttribute("aria-expanded", "false");
  } else {
    console.warn("aiOrb element not found");
  }
}

function handleAssistantAction(action) {
  const messagesContainer = document.getElementById("aiMessages")
  const response = CONFIG.assistantResponses[action] || "I'm not sure how to respond to that."

  // Clear previous messages
  messagesContainer.innerHTML = ""

  // Add response message
  const messageEl = document.createElement("div")
  messageEl.className = "ai-message"
  messageEl.textContent = response
  messagesContainer.appendChild(messageEl)

  // Handle special actions
  if (action === "projects") {
    setTimeout(() => {
      closeAssistant()
      smoothScroll("projects")
    }, 500)
  } else if (action === "contact") {
    setTimeout(() => {
      closeAssistant()
      smoothScroll("contact")
    }, 500)
  }
}

// ===== KEYBOARD SHORTCUTS =====
function handleKeyboardShortcuts(e) {
  // Ctrl+K or Cmd+K to open assistant
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault()
    const aiWindow = document.getElementById("aiWindow")
    if (aiWindow.hasAttribute("hidden")) {
      openAssistant()
    } else {
      closeAssistant()
    }
  }

  // Escape to close assistant
  if (e.key === "Escape") {
    closeAssistant()
    closeProjectModal()
  }
}

// ===== DOWNLOAD RESUME =====
function downloadResume(e) {
  e.preventDefault()
  if (CONFIG.resumeUrl && CONFIG.resumeUrl !== "#") {
    window.open(CONFIG.resumeUrl, "_blank")
  } else {
    alert("Resume URL not configured. Update CONFIG.resumeUrl in script.js")
  }
}

// ===== INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS =====
function initIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeIn 0.6s ease-out forwards"
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  document.querySelectorAll("section").forEach((section) => {
    observer.observe(section)
  })
}

// ===== MODAL CLICK OUTSIDE TO CLOSE =====
function setupModalClickHandlers() {
  const modal = document.getElementById("projectModal")
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeProjectModal()
    }
  })

  const aiWindow = document.getElementById("aiWindow")
  document.addEventListener("click", (e) => {
    const aiAssistant = document.getElementById("aiAssistant")
    if (!aiAssistant.contains(e.target) && !aiWindow.hasAttribute("hidden")) {
      closeAssistant()
    }
  })
}

// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", () => {
  // Initialize theme
  initTheme()

  // Setup theme toggle
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme)
  }

  // Setup AI assistant
  const aiOrb = document.getElementById("aiOrb")
  if (aiOrb) {
    aiOrb.addEventListener("click", openAssistant)
  }

  // Initialize project sparks
  initProjectSparks()

  // Setup modal handlers
  setupModalClickHandlers()

  // Initialize intersection observer for fade-in animations
  initIntersectionObserver()

  // Setup keyboard shortcuts
  document.addEventListener("keydown", handleKeyboardShortcuts)
})

// ===== CLEANUP ON PAGE UNLOAD =====
window.addEventListener("beforeunload", () => {
  document.querySelectorAll(".project-card").forEach((card) => {
    if (card.sparkAnimation) {
      card.sparkAnimation.stop()
    }
  })
})
