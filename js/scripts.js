const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else entry.target.classList.remove('show');
    });
});

document.querySelectorAll('.project').forEach(project => observer.observe(project));

const navLinks = document.querySelectorAll('#links a');
const sections = [...navLinks].map((link) => document.querySelector(link.getAttribute('href')));

// Every time the page scrolls check which navigation link should be active
window.addEventListener('scroll', () => {

  // Mark which section is above the screens top 70 %
  let currentSectionId = null;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.7) {
      currentSectionId = section.id;
    }
  });

  // mark the matching link as active
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + currentSectionId);
  });
});

// ===== Project filter (Best / Web / Games) =====
// Each card has data-category="best web" etc. The HTML order is the order for Web and Games,
// and data-best-order sets the order for Best.
const projectsContainer = document.querySelector('#chosen_projects');
const filterButtons = document.querySelectorAll('#project_selection button');
const allProjects = [...projectsContainer.querySelectorAll('.project')];

function showProjects(filter) {
  let shownProjects = allProjects.filter((project) => project.dataset.category.split(' ').includes(filter));
  if (filter === 'best') {
    shownProjects.sort((first, second) => first.dataset.bestOrder - second.dataset.bestOrder);
  }
  const hiddenProjects = allProjects.filter((project) => !shownProjects.includes(project));

  hiddenProjects.forEach((project) => { project.hidden = true; });
  shownProjects.forEach((project) => { project.hidden = false; });

  // shown cards go first so the left/right zigzag (:nth-child(even)) stays correct
  projectsContainer.append(...shownProjects, ...hiddenProjects);

  filterButtons.forEach((button) => {
    button.classList.toggle('selected_type', button.dataset.filter === filter);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => showProjects(button.dataset.filter));
});

showProjects('best');

// ===== Smooth scroll for the intro buttons =====
// "Check my projects" and "Contact me" glide down instead of jumping (the nav links still jump)
document.querySelectorAll('#fast-buttons a').forEach((button) => {
  button.addEventListener('click', (event) => {
    const targetSection = document.querySelector(button.getAttribute('href'));
    if (!targetSection) return;

    event.preventDefault();
    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== Skill tree =====
// Edit this list to change the tree. Each branch: name + color (green / blue / red / yellow)
// Each skill: label (text inside the orb), name, level (shown under the name), info (shown on hover)
// locked: true = greyed out, for things to learn next
const skillTree = [
  {
    name: 'Frontend', color: 'green',
    skills: [
      { label: 'WEB', name: 'HTML + CSS + JS', level: 'Comfortable, not a wizard', info: 'The base of every web project here, from school exercises to the Deadlock shop.' },
      { label: 'React', name: 'React', level: 'Comfortable, not a wizard', info: 'Used at Vincit and in many school projects.' },
      { label: '?', name: 'Next skill', locked: true, info: 'Not unlocked yet.' },
    ],
  },
  {
    name: 'Languages', color: 'blue',
    skills: [
      { label: 'Py', name: 'Python', level: 'Familiar', info: 'Used for integrations during my summer job at Vincit, and in the Data Analysis & Machine Learning course.' },
      { label: 'C++', name: 'C++', level: 'Basics', info: 'Used for multiple courses at TAMK.' },
      { label: 'Java', name: 'Java', level: 'Basics', info: 'Used for a course at TAMK.' },
      { label: '?', name: 'Next skill', locked: true, info: 'Not unlocked yet.' },
    ],
  },
  {
    name: 'Games', color: 'red',
    skills: [
      { label: 'Unity', name: 'Unity + C#', level: 'Not used in a while', info: 'Vocational school projects, like the 2D roguelike prototype.' },
      { label: '?', name: 'Next skill', locked: true, info: 'Not unlocked yet.' },
    ],
  },
  {
    name: 'AI-assisted dev', color: 'yellow',
    skills: [
      { label: 'Copilot', name: 'GitHub Copilot', level: 'Used', info: 'Used in vocational school for a couple of projects.' },
      { label: 'GPT', name: 'ChatGPT', level: 'Used', info: 'Used for many projects in many ways, from planning to coding, and outside of coding too.' },
      { label: 'Claude', name: 'Claude + Claude Code', level: 'Used', info: 'First used in 2026 for a course about AI tools in software development, and in my projects since then. Some parts of this portfolio were assisted by Claude, and some ideas came from it.' },
      { label: '?', name: 'Next skill', locked: true, info: 'Not unlocked yet.' },
    ],
  },
];

// Builds the html for one skill (orb, name, level and hover description)
function renderSkill(skill) {
  return `
    <div class="node${skill.locked ? ' locked' : ''}">
      <div class="orb">${skill.label}</div>
      <span class="node-name">${skill.name}</span>
      ${skill.level ? `<span class="level">${skill.level}</span>` : ''}
      <div class="tooltip">
        <strong>${skill.name}</strong>
        <p>${skill.info}</p>
      </div>
    </div>`;
}

// Builds the html for one branch and all of its skills
function renderBranch(branch) {
  return `
    <div class="branch ${branch.color}">
      <h4 class="branch-title">${branch.name}</h4>
      ${branch.skills.map(renderSkill).join('')}
    </div>`;
}

const skillTreeElement = document.getElementById('skill-tree');
if (skillTreeElement) {
  skillTreeElement.innerHTML = skillTree.map(renderBranch).join('');
}