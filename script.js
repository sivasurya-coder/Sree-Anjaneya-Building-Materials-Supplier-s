// Owner information for typing animation
const owners = [
  {
    name: 'Divakaran.L',
    phones: ['8248713720', '8148713720'],
    image: 'owner1.jpg'
  },
  {
    name: 'Karthick.L',
    phones: ['9791922290', '9791922280'],
    image: 'owner2.jpg'
  }
];

// Verify materials data exists
if (!window.materials || !Array.isArray(window.materials) || window.materials.length === 0) {
  console.error('No materials data found! Using defaults');
  window.materials = [
    {
      name: 'M-Sand (Manufactured Sand)',
      emoji: '🏗️',
      shortDesc: 'Artificially manufactured fine aggregate.',
      fullDesc: 'Strong, durable, eco-friendly alternative to river sand.',
      image: 'msand.jpg'
    }
    // Add other default materials if needed
  ];
}

// Original materials display
const materials = [
  {
    name: 'M-Sand (Manufactured Sand)',
    emoji: '🏗️',
    shortDesc: 'Artificially manufactured fine aggregate.',
    fullDesc: 'Strong, durable, eco-friendly alternative to river sand. Perfect for RCC, concrete blocks, and flooring.',
    image: 'M-Sand (Manufactured Sand).jpg'
  },
  {
    name: 'P-Sand (Plastering Sand)',
    emoji: '🏖️',
    shortDesc: 'Very fine sand, smooth finish.',
    fullDesc: 'Used in plastering, brickwork, and block laying. Prevents wall cracks and increases bonding.',
    image: 'P-Sand (Plastering Sand).jpg'
  },
  {
    name: '40mm Aggregate (Coarse Jally)',
    emoji: '🪨',
    shortDesc: 'Large angular stones.',
    fullDesc: 'Used in foundation bases, roadworks, and heavy-duty construction. Excellent for water drainage layers.',
    image: '40mm Aggregate (Coarse Jelly).jpg'
  },
  {
    name: '20mm Aggregate',
    emoji: '🪨',
    shortDesc: 'Standard-sized stones.',
    fullDesc: 'Widely used in slabs, beams, columns, and bridges. Gives strength to RCC structures.',
    image: '20mm Aggregate.jpg'
  },
  {
    name: '12mm Aggregate',
    emoji: '🪨',
    shortDesc: 'Medium-sized stones.',
    fullDesc: 'Best for flooring, driveways, and general concrete. Provides smooth finish in construction.',
    image: '12mm Aggregate.jpg'
  },
  {
    name: '6mm Jally (Baby Chips)',
    emoji: '🪨',
    shortDesc: 'Tiny chips used for flooring.',
    fullDesc: 'Used for flooring, pathways, and topping layers. Common in decorative concrete and finishing works.',
    image: '6mm Jally (Baby Chips).jpg'
  },
  {
    name: 'Stone Dust (Crusher Dust)',
    emoji: '🌫️',
    shortDesc: 'Powder-like fine material.',
    fullDesc: 'Used as filler, paver bedding, and for binding cement mixes. Improves strength and reduces voids.',
    image: 'Stone Dust (Crusher Dust).jpg'
  },
  {
    name: 'Boulders',
    emoji: '🗿',
    shortDesc: 'Large natural rocks.',
    fullDesc: 'Used in landscaping, boundary walls, and heavy-duty foundations. Symbol of durability and raw strength.',
    image: 'Boulders.jpg'
  },
  {
    name: 'Size Stones (Cut Stones)',
    emoji: '🧱',
    shortDesc: 'Pre-cut building stones.',
    fullDesc: 'Ideal for compound walls, house elevation, and decorative design. Adds strength + beauty.',
    image: 'Size Stones (Cut Stones).jpg'
  },
  {
    name: 'Gravel',
    emoji: '🪵',
    shortDesc: 'Small rounded stones.',
    fullDesc: 'Used in road bases, pathways, drainage systems. Durable and easy to compact.',
    image: 'Gravel.jpg'
  },
  {
    name: 'Flyash Bricks',
    emoji: '🧱',
    shortDesc: 'Eco-friendly alternative to clay bricks.',
    fullDesc: 'Lightweight, durable, and cost-efficient. Thermally efficient → keeps houses cool.',
    image: 'Flyash Bricks.jpg'
  }
];

// Modal functionality
const modal = document.getElementById('material-modal');
const modalBody = document.querySelector('.modal-body');
const closeModal = document.querySelector('.close-modal');

function showMaterialModal(material) {
  modalBody.innerHTML = `
    <div class="modal-image">
      ${material.image ? 
        `<img src="${material.image.startsWith('http') ? material.image : window.location.origin + '/' + material.image}" alt="${material.name}" onerror="this.src='${material.emoji}'">` : 
        `<div class="material-emoji">${material.emoji}</div>`}
    </div>
    <h2>${material.name}</h2>
    <p class="material-short-desc">${material.shortDesc}</p>
    <p class="material-full-desc">${material.fullDesc}</p>
  `;
  
  modal.style.display = 'flex';
}

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Function to check if image exists
function imageExists(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

// Create material card with image verification
async function createMaterialCard(material) {
  const card = document.createElement('div');
  card.className = 'material-card';
  
  const mediaContainer = document.createElement('div');
  mediaContainer.className = 'material-media';
  
  let imageLoaded = false;
  
  if (material.image) {
    const imageUrl = material.image.startsWith('http') 
      ? material.image 
      : window.location.origin + '/' + material.image;
    
    // Check if image exists
    const exists = await imageExists(imageUrl);
    
    if (exists) {
      const img = new Image();
      img.src = imageUrl;
      img.alt = material.name;
      img.className = 'material-image';
      mediaContainer.appendChild(img);
      imageLoaded = true;
    }
  }
  
  if (!imageLoaded) {
    // Show emoji fallback
    const emoji = document.createElement('div');
    emoji.className = 'material-emoji';
    emoji.textContent = material.emoji || '🏗️';
    mediaContainer.appendChild(emoji);
  }
  
  const content = document.createElement('div');
  content.className = 'material-content';
  content.innerHTML = `
    <h3 class="material-title">${material.name}</h3>
    <p class="material-short-desc">${material.shortDesc}</p>
  `;
  
  card.appendChild(mediaContainer);
  card.appendChild(content);
  
  card.addEventListener('click', () => {
    showMaterialModal(material);
  });
  
  return card;
}

// Initialize materials with async support
async function initMaterials() {
  const grid = document.querySelector('.materials-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  for (const material of materials) {
    const card = await createMaterialCard(material);
    grid.appendChild(card);
  }
}

// Verify interactive elements
function initInteractivity() {
  console.log('Initializing interactive elements...');
  
  // 1. Owner slider
  const ownerImages = document.querySelectorAll('.owner-image');
  if (ownerImages.length >= 2) {
    console.log('Owner slider initialized');
    setInterval(switchOwner, 5000);
  }
  
  // 2. Material cards
  const materialCards = document.querySelectorAll('.material-card');
  materialCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('expanded');
      console.log('Material card toggled');
    });
  });
  
  // 3. Smooth scroll for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href'))?.scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
  
  console.log('All interactive elements initialized');
}

// Mobile optimizations
function initMobileFeatures() {
  // Hamburger menu toggle
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.glowing-nav ul');
  
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('mobile-visible');
      hamburger.classList.toggle('active');
    });
  }
  
  // Touch ripple effects
  document.querySelectorAll('.glow-button').forEach(button => {
    button.addEventListener('touchstart', function(e) {
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      this.appendChild(ripple);
      
      const rect = this.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;
      
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// DOM Elements
const typingTextElement = document.querySelector('.typing-text');
const ownerImages = document.querySelectorAll('.owner-image');
const materialsGrid = document.querySelector('.materials-grid');

// Typing animation function
function typeWriter(text, element, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Function to switch owner
let currentOwnerIndex = 0;

function switchOwner() {
  // Fade out current owner
  ownerImages.forEach(img => {
    if (img.classList.contains('active')) {
      img.classList.remove('active');
      img.classList.add('fade-out');
    }
  });
  
  setTimeout(() => {
    // Update owner index
    currentOwnerIndex = (currentOwnerIndex + 1) % owners.length;
    const owner = owners[currentOwnerIndex];
    
    // Update image
    ownerImages.forEach(img => {
      img.classList.remove('fade-out');
      if (img.src.includes(owner.image)) {
        img.classList.add('active');
      }
    });
    
    // Update typing text
    const text = `👤 ${owner.name} → 📞 ${owner.phones.join(' / ')}`;
    typeWriter(text, typingTextElement);
  }, 500);
}

document.addEventListener('DOMContentLoaded', async () => {
  await initMaterials();
  initInteractivity();
  initMobileFeatures();
  
  // Type first owner info
  const firstOwner = owners[0];
  const text = `👤 ${firstOwner.name} → 📞 ${firstOwner.phones.join(' / ')}`;
  typeWriter(text, typingTextElement);
});
