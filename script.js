function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  const header = document.getElementById("header")

  if (section) {
    const headerHeight = header ? header.offsetHeight : 0
    const sectionTop = section.offsetTop - headerHeight

    window.scrollTo({
      top: sectionTop,
      behavior: "smooth",
    })
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href").substring(1)

      // Close mobile menu if open
      const mobileMenu = document.getElementById("mobileMenu")
      if (mobileMenu && mobileMenu.classList.contains("active")) {
        closeMobileMenu()
      }

      // Scroll to mapped section
      if (targetId === "portfolio" || targetId === "work") {
        scrollToSection("portfolio")
      } else if (targetId === "contact") {
        scrollToSection("contact")
      } else if (targetId === "services") {
        scrollToSection("services")
      } else if (targetId === "packages") {
        scrollToSection("packages")
      } else if (targetId) {
        scrollToSection(targetId)
      }
    })
  })

  // Strategy call buttons → contact form
  const strategyButtons = document.querySelectorAll(
    'a[href="#contact"], button[onclick*="scrollToSection(\'contact\')"]',
  )
  strategyButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault()
      scrollToSection("contact")
      closeMobileMenu()
    })
  })

  // View work buttons → portfolio
  const viewWorkButtons = document.querySelectorAll('a[href="#portfolio"], .btn-secondary')
  viewWorkButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault()
      scrollToSection("portfolio")
      closeMobileMenu()
    })
  })
})

function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu")
  const hamburger = document.querySelector(".hamburger")

  if (mobileMenu && hamburger) {
    mobileMenu.classList.toggle("active")
    hamburger.classList.toggle("active")

    // Prevent body scroll when menu is open
    document.body.style.overflow = mobileMenu.classList.contains("active") ? "hidden" : ""
  }
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu")
  const hamburger = document.querySelector(".hamburger")

  if (mobileMenu && hamburger) {
    mobileMenu.classList.remove("active")
    hamburger.classList.remove("active")
    document.body.style.overflow = ""
  }
}

// Add click handlers to hamburger icon
const hamburger = document.getElementById("hamburger")
if (hamburger) {
  hamburger.addEventListener("click", toggleMobileMenu)
}

// Close mobile menu on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.getElementById("mobileMenu").classList.contains("active")) {
    closeMobileMenu()
  }
})

// Enhanced header scroll effect
const header = document.getElementById("header")
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }
})

// ===== Contact Form Handling =====
const form = document.getElementById("contactForm")
const status = document.getElementById("formStatus")

if (form) {
  // Add real-time validation
  const inputs = form.querySelectorAll("input[required], select[required], textarea[required]")
  inputs.forEach((input) => {
    input.addEventListener("blur", validateField)
    input.addEventListener("input", clearFieldError)
  })

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const submitBtn = form.querySelector(".submit-btn")
    const btnText = submitBtn.querySelector(".btn-text")
    const btnLoading = submitBtn.querySelector(".btn-loading")

    // Validate all fields
    let isValid = true
    inputs.forEach((input) => {
      if (!validateField({ target: input })) {
        isValid = false
      }
    })

    if (!isValid) {
      status.textContent = "Please fill in all required fields correctly."
      status.className = "form-status error"
      return
    }

    // Show loading state
    submitBtn.classList.add("loading")
    submitBtn.disabled = true
    status.textContent = "Sending your request..."
    status.className = "form-status"

    try {
      // Submit to Formspree
      const formData = new FormData(form)
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        status.innerHTML = "✅ Success! We'll contact you within 24 hours with your strategy call details."
        status.className = "form-status success"
        form.reset()
      } else {
        throw new Error("Network response was not ok")
      }
    } catch (error) {
      status.textContent = "There was an error sending your message. Please try again or email us directly."
      status.className = "form-status error"
    } finally {
      submitBtn.classList.remove("loading")
      submitBtn.disabled = false
    }
  })
}

function validateField(e) {
  const field = e.target
  const value = field.value.trim()
  let isValid = true

  field.style.borderColor = ""

  if (field.hasAttribute("required") && !value) {
    field.style.borderColor = "#ef4444"
    isValid = false
  } else if (field.type === "email" && value && !isValidEmail(value)) {
    field.style.borderColor = "#ef4444"
    isValid = false
  }

  return isValid
}

function clearFieldError(e) {
  const field = e.target
  if (field.style.borderColor === "rgb(239, 68, 68)") {
    field.style.borderColor = ""
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// ===== Animations and Observers =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("show")
      }, index * 100) // Stagger animations
    }
  })
}, observerOptions)

document.querySelectorAll(".fade, .slide-in-left, .slide-in-right").forEach((el) => {
  observer.observe(el)
})

// Enhanced loading performance
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Lazy load images
  const images = document.querySelectorAll("img[data-src]")
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.removeAttribute("data-src")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))
})

// Hover micro-animations
document.querySelectorAll(".service, .pkg, .folio-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    if (window.innerWidth > 768) {
      card.style.transform = "translateY(-6px) scale(1.02)"
    }
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = ""
  })
})

// Handle window resize for mobile menu
window.addEventListener("resize", () => {
  const mobileMenu = document.getElementById("mobileMenu")
  if (window.innerWidth > 768 && mobileMenu && mobileMenu.classList.contains("active")) {
    closeMobileMenu()
  }
})

// Error handling for images
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", function () {
    console.log("[v0] Image failed to load:", this.src)
    this.style.display = "none"
    const parent = this.closest(".folio-thumb, .hero-demo, .testimonial-card")
    if (parent) {
      if (this.classList.contains("client-photo")) {
        const name = this.alt || "Client"
        const initials = name
          .split(" ")
          .map((n) => n[0])
          .join("")
        const fallback = document.createElement("div")
        fallback.style.cssText = `
          width: 60px; height: 60px; border-radius: 50%; 
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          display: flex; align-items: center; justify-content: center;
          color: white; font-weight: bold; font-size: 20px;
          border: 3px solid rgba(59, 130, 246, 0.3);
        `
        fallback.textContent = initials
        this.parentNode.replaceChild(fallback, this)
      } else {
        parent.style.background = "linear-gradient(135deg, var(--glass) 0%, var(--glass-strong) 100%)"
        if (!parent.querySelector(".fallback-text")) {
          const fallback = document.createElement("div")
          fallback.className = "fallback-text"
          fallback.style.cssText =
            "display:flex;align-items:center;justify-content:center;height:100%;color:var(--muted);font-size:14px;"
          fallback.textContent = "Preview Image"
          parent.appendChild(fallback)
        }
      }
    }
  })
})

