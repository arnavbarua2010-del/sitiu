const categories = [
  {
    id: 'computer-science',
    name: 'Computer Science',
    icon: '💻',
    description: 'Software, AI, systems, and future technologies.',
    universities: [
      'Massachusetts Institute of Technology (MIT)',
      'Stanford University',
      'Carnegie Mellon University',
      'University of California, Berkeley',
      'California Institute of Technology (Caltech)',
      'University of Oxford',
      'ETH Zurich',
      'University of Cambridge',
      'National University of Singapore (NUS)',
      'Tsinghua University',
      'University of Toronto',
      'Imperial College London',
      'University of Michigan',
      'University of Washington',
      'Peking University',
      'Georgia Institute of Technology',
      'University of California, Los Angeles (UCLA)',
      'University of Illinois Urbana-Champaign',
      'Hong Kong University of Science and Technology (HKUST)',
      'University of Edinburgh'
    ]
  },
  {
    id: 'engineering',
    name: 'Engineering',
    icon: '🛠️',
    description: 'Built environment, robotics, civil infrastructure, and aerospace.',
    universities: [
      'Massachusetts Institute of Technology (MIT)',
      'Stanford University',
      'University of Cambridge',
      'ETH Zurich',
      'University of California, Berkeley',
      'Tsinghua University',
      'Imperial College London',
      'California Institute of Technology (Caltech)',
      'University of Oxford',
      'National University of Singapore (NUS)',
      'Georgia Institute of Technology',
      'Nanyang Technological University (NTU)',
      'Delft University of Technology',
      'University of Toronto',
      'University of Michigan',
      'University of Illinois Urbana-Champaign',
      'University of Tokyo',
      'Seoul National University',
      'KTH Royal Institute of Technology',
      'University of Sydney'
    ]
  },
  {
    id: 'business',
    name: 'Business',
    icon: '📈',
    description: 'Strategy, finance, entrepreneurship, and global management.',
    universities: [
      'Harvard University',
      'Stanford University',
      'University of Pennsylvania (Wharton)',
      'London Business School',
      'INSEAD',
      'MIT Sloan School of Management',
      'University of Chicago (Booth)',
      'Columbia University',
      'HEC Paris',
      'IE Business School',
      'University of Cambridge (Judge)',
      'University of Oxford (Said)',
      'Northwestern University (Kellogg)',
      'National University of Singapore (NUS)',
      'University of California, Berkeley (Haas)',
      'Yale University',
      'Dartmouth College (Tuck)',
      'Duke University (Fuqua)',
      'Australian Graduate School of Management',
      'Imperial College London'
    ]
  },
  {
    id: 'medicine',
    name: 'Medicine',
    icon: '🩺',
    description: 'Clinical care, biomedical research, public health, and healthcare innovation.',
    universities: [
      'Harvard University',
      'Johns Hopkins University',
      'University of Oxford',
      'University of Cambridge',
      'Stanford University',
      'University College London (UCL)',
      'Karolinska Institute',
      'Imperial College London',
      'University of California, San Francisco',
      'Yale University',
      'University of Toronto',
      'University of Melbourne',
      'McGill University',
      'Columbia University',
      'University of Washington',
      'University of Sydney',
      'Peking University Health Science Center',
      'Seoul National University',
      'National University of Singapore (NUS)',
      'University of Edinburgh'
    ]
  },
  {
    id: 'law',
    name: 'Law',
    icon: '⚖️',
    description: 'International law, litigation, policy, and human rights.',
    universities: [
      'Harvard University',
      'Yale University',
      'Stanford University',
      'University of Cambridge',
      'University of Oxford',
      'New York University',
      'Columbia University',
      'London School of Economics and Political Science (LSE)',
      'University College London (UCL)',
      'University of Melbourne',
      'University of Toronto',
      'King’s College London',
      'National University of Singapore (NUS)',
      'Georgetown University',
      'Australian National University',
      'University of Hong Kong',
      'University of California, Berkeley',
      'University of Sydney',
      'University of Amsterdam',
      'Peking University'
    ]
  },
  {
    id: 'arts-humanities',
    name: 'Arts & Humanities',
    icon: '🎨',
    description: 'Culture, design, literature, philosophy, and creative practice.',
    universities: [
      'University of Oxford',
      'University of Cambridge',
      'Harvard University',
      'Yale University',
      'Princeton University',
      'Stanford University',
      'University of California, Berkeley',
      'University of Toronto',
      'Columbia University',
      'University College London (UCL)',
      'New York University',
      'University of Edinburgh',
      'King’s College London',
      'University of Melbourne',
      'Australian National University',
      'University of Chicago',
      'National University of Singapore (NUS)',
      'University of Hong Kong',
      'McGill University',
      'Bocconi University'
    ]
  },
  {
    id: 'natural-sciences',
    name: 'Natural Sciences',
    icon: '🔬',
    description: 'Physics, chemistry, biology, and scientific discovery.',
    universities: [
      'Massachusetts Institute of Technology (MIT)',
      'Stanford University',
      'Harvard University',
      'University of Cambridge',
      'University of Oxford',
      'California Institute of Technology (Caltech)',
      'ETH Zurich',
      'Princeton University',
      'University of Chicago',
      'Imperial College London',
      'University of California, Berkeley',
      'University of Tokyo',
      'University of Toronto',
      'National University of Singapore (NUS)',
      'Tsinghua University',
      'Peking University',
      'University of Michigan',
      'University of Edinburgh',
      'University of Melbourne',
      'University of Hong Kong'
    ]
  },
  {
    id: 'social-sciences',
    name: 'Social Sciences',
    icon: '🌍',
    description: 'Economics, sociology, politics, and global development.',
    universities: [
      'Harvard University',
      'Stanford University',
      'University of Oxford',
      'University of Cambridge',
      'London School of Economics and Political Science (LSE)',
      'Massachusetts Institute of Technology (MIT)',
      'Yale University',
      'Princeton University',
      'University of Chicago',
      'University of California, Berkeley',
      'University College London (UCL)',
      'Columbia University',
      'University of Toronto',
      'National University of Singapore (NUS)',
      'University of Amsterdam',
      'Australian National University',
      'University of Sydney',
      'Peking University',
      'Seoul National University',
      'University of Melbourne'
    ]
  },
  {
    id: 'design',
    name: 'Design',
    icon: '🧩',
    description: 'Product, graphic, UX/UI, architecture, and creative systems.',
    universities: [
      'Rhode Island School of Design (RISD)',
      'Parsons School of Design',
      'Royal College of Art',
      'University of the Arts London',
      'Massachusetts Institute of Technology (MIT)',
      'Stanford University',
      'California Institute of the Arts',
      'Pratt Institute',
      'Politecnico di Milano',
      'Delft University of Technology',
      'University of California, Los Angeles (UCLA)',
      'Aalto University',
      'Cooper Union',
      'Savannah College of Art and Design',
      'Hong Kong Polytechnic University',
      'KTH Royal Institute of Technology',
      'University of Michigan',
      'University of Toronto',
      'National University of Singapore (NUS)',
      'École Polytechnique Fédérale de Lausanne (EPFL)'
    ]
  },
  {
    id: 'architecture',
    name: 'Architecture',
    icon: '🏙️',
    description: 'Urban planning, sustainable architecture, and built design.',
    universities: [
      'Massachusetts Institute of Technology (MIT)',
      'Delft University of Technology',
      'University College London (UCL)',
      'ETH Zurich',
      'Politecnico di Milano',
      'Harvard University',
      'Princeton University',
      'University of Cambridge',
      'University of Tokyo',
      'TU Delft',
      'Royal College of Art',
      'Carnegie Mellon University',
      'University of California, Berkeley',
      'Aalto University',
      'Seoul National University',
      'University of Melbourne',
      'National University of Singapore (NUS)',
      'University of Hong Kong',
      'Columbia University',
      'Yale University'
    ]
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: '💰',
    description: 'Investment banking, asset management, and financial markets.',
    universities: [
      'University of Pennsylvania (Wharton)',
      'Harvard University',
      'Stanford University',
      'London School of Economics and Political Science (LSE)',
      'Massachusetts Institute of Technology (MIT)',
      'INSEAD',
      'University of Chicago (Booth)',
      'Columbia University',
      'New York University (Stern)',
      'University of Cambridge',
      'University of Oxford',
      'HEC Paris',
      'Imperial College London',
      'University of California, Berkeley (Haas)',
      'National University of Singapore (NUS)',
      'Duke University (Fuqua)',
      'London Business School',
      'University of Toronto',
      'University of Michigan',
      'Yale University'
    ]
  },
  {
    id: 'data-science',
    name: 'Data Science',
    icon: '📊',
    description: 'Analytics, machine learning, and big data insights.',
    universities: [
      'Massachusetts Institute of Technology (MIT)',
      'Stanford University',
      'Carnegie Mellon University',
      'University of California, Berkeley',
      'University of Washington',
      'Harvard University',
      'University of Oxford',
      'University of Cambridge',
      'ETH Zurich',
      'National University of Singapore (NUS)',
      'Tsinghua University',
      'University of Toronto',
      'Imperial College London',
      'University of Michigan',
      'University of California, Los Angeles (UCLA)',
      'Columbia University',
      'Peking University',
      'Hong Kong University of Science and Technology (HKUST)',
      'University of Edinburgh',
      'University of Illinois Urbana-Champaign'
    ]
  },
  {
    id: 'environmental-science',
    name: 'Environmental Science',
    icon: '🌱',
    description: 'Climate, sustainability, conservation, and Earth systems.',
    universities: [
      'Stanford University',
      'Harvard University',
      'University of Cambridge',
      'University of Oxford',
      'Massachusetts Institute of Technology (MIT)',
      'ETH Zurich',
      'University of California, Berkeley',
      'Imperial College London',
      'University of Toronto',
      'University of British Columbia',
      'Australian National University',
      'University of Melbourne',
      'Wageningen University',
      'Peking University',
      'University of Washington',
      'National University of Singapore (NUS)',
      'Seoul National University',
      'University of Sydney',
      'McGill University',
      'University of Tokyo'
    ]
  },
  {
    id: 'psychology',
    name: 'Psychology',
    icon: '🧠',
    description: 'Behavior, cognition, wellbeing, and mental health research.',
    universities: [
      'Stanford University',
      'Harvard University',
      'University of Cambridge',
      'University of Oxford',
      'University of California, Berkeley',
      'Yale University',
      'University of Michigan',
      'University of California, Los Angeles (UCLA)',
      'King’s College London',
      'University of Toronto',
      'University of Melbourne',
      'University of Edinburgh',
      'University of British Columbia',
      'National University of Singapore (NUS)',
      'University of Amsterdam',
      'University of Sydney',
      'Peking University',
      'University of Hong Kong',
      'Seoul National University',
      'University of Wisconsin-Madison'
    ]
  },
  {
    id: 'international-relations',
    name: 'International Relations',
    icon: '🗺️',
    description: 'Diplomacy, global policy, development, and security.',
    universities: [
      'London School of Economics and Political Science (LSE)',
      'Harvard University',
      'Stanford University',
      'University of Oxford',
      'University of Cambridge',
      'Sciences Po',
      'Johns Hopkins University',
      'Georgetown University',
      'University College London (UCL)',
      'Tufts University',
      'Australian National University',
      'University of Toronto',
      'National University of Singapore (NUS)',
      'King’s College London',
      'University of California, Berkeley',
      'Peking University',
      'Seoul National University',
      'University of Sydney',
      'Columbia University',
      'McGill University'
    ]
  }
];

const careerGrid = document.getElementById('careerGrid');
const universityList = document.getElementById('universityList');
const categoryFilter = document.getElementById('categoryFilter');
const searchInput = document.getElementById('searchInput');
const clearButton = document.getElementById('clearButton');
const selectedTitle = document.getElementById('selectedTitle');
const selectedDescription = document.getElementById('selectedDescription');

function buildCategoryCards(items) {
  careerGrid.innerHTML = items
    .map(category => {
      return `
        <article class="career-card" data-id="${category.id}">
          <div class="icon">${category.icon}</div>
          <div>
            <h3>${category.name}</h3>
            <p>${category.description}</p>
          </div>
        </article>
      `;
    })
    .join('');

  document.querySelectorAll('.career-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const category = categories.find(item => item.id === id);
      renderUniversities(category);
    });
  });
}

function renderUniversities(category) {
  selectedTitle.textContent = `${category.name} Universities`;
  selectedDescription.textContent = `Top 20 universities known for ${category.name.toLowerCase()} excellence.`;
  universityList.innerHTML = category.universities
    .map((name, index) => {
      return `
        <article class="university-card">
          <div class="rank">#${index + 1}</div>
          <div class="details">
            <span class="name">${name}</span>
            <span>${category.name}</span>
          </div>
        </article>
      `;
    })
    .join('');
}

function buildFilterOptions() {
  categoryFilter.innerHTML = '<option value="all">All fields</option>' +
    categories
      .map(category => `<option value="${category.id}">${category.name}</option>`)
      .join('');
}

function filterCategories() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  let filtered = categories;

  if (selectedCategory !== 'all') {
    filtered = filtered.filter(category => category.id === selectedCategory);
  }

  if (searchText) {
    filtered = filtered.filter(category => {
      const fieldText = `${category.name} ${category.description}`.toLowerCase();
      const uniText = category.universities.join(' ').toLowerCase();
      return fieldText.includes(searchText) || uniText.includes(searchText);
    });
  }

  if (filtered.length === 0) {
    careerGrid.innerHTML = `<p class="empty-state">No career fields match your search. Try another keyword.</p>`;
  } else {
    buildCategoryCards(filtered);
  }
}

searchInput.addEventListener('input', filterCategories);
categoryFilter.addEventListener('change', filterCategories);
clearButton.addEventListener('click', () => {
  searchInput.value = '';
  categoryFilter.value = 'all';
  filterCategories();
  selectedTitle.textContent = 'Top universities';
  selectedDescription.textContent = 'Select a career field to view its leading universities.';
  universityList.innerHTML = `<p class="empty-state">No category selected yet. Choose one above to see the top 20 universities for that field.</p>`;
});

buildFilterOptions();
buildCategoryCards(categories);
