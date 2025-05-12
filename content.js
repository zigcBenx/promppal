const defaultCategories = {
    "Development": [
      {
        title: "Standard Code Generation",
        prompt: "I need to implement [specific functionality] in [programming language].<br>Key requirements:<br>1. [Requirement 1]<br>2. [Requirement 2]<br>3. [Requirement 3]<br>Please consider:<br>- Error handling<br>- Edge cases<br>- Performance optimization<br>- Best practices for [language/framework]<br>Please do not unnecessarily remove any comments or code.<br>Generate the code with clear comments explaining the logic."
      },
      {
        title: "Explain Code Section",
        prompt: "Can you explain the following part of the code in detail:<br>[paste code section]<br>Specifically:<br>1. What is the purpose of this section?<br>2. How does it work step-by-step?<br>3. Are there any potential issues or limitations with this approach?"
      },
      {
        title: "Code Review & Improvement",
        prompt: "Please review the following code:<br>[paste your code]<br>Consider:<br>1. Code quality and adherence to best practices<br>2. Potential bugs or edge cases<br>3. Performance optimizations<br>4. Readability and maintainability<br>5. Any security concerns<br>Suggest improvements and explain your reasoning for each suggestion."
      },
      {
        title: "Algorithm Implementation",
        prompt: "Implement a [name of algorithm] in [programming language].<br>Please include:<br>1. The main function with clear parameter and return types<br>2. Helper functions if necessary<br>3. Time and space complexity analysis<br>4. Example usage."
      },
      {
        title: "Class/Module Creation",
        prompt: "Create a [class/module] for [specific functionality] in [programming language].<br>Include:<br>1. Constructor/initialization<br>2. Main methods with clear docstrings<br>3. Any necessary private helper methods<br>4. Proper encapsulation and adherence to OOP principles."
      },
      {
        title: "Optimize Existing Code",
        prompt: "Here's a piece of code that needs optimization:<br>[paste code]<br>Please suggest optimizations to improve its performance. For each suggestion, explain the expected improvement and any trade-offs."
      },
      {
        title: "Generate Unit Tests",
        prompt: "Generate unit tests for the following function:<br>[paste function]<br>Include tests for:<br>1. Normal expected inputs<br>2. Edge cases<br>3. Invalid inputs<br>Use [preferred testing framework] syntax."
      }
    ],
  
    "Social Media Posting": [
      {
        title: "LinkedIn Thought Leadership Post",
        prompt: "Create a professional LinkedIn post sharing valuable insights from my experience building {project or idea}. Use a narrative structure with a compelling hook, 2–3 key lessons learned, practical takeaways, and a call-to-action question. Target length: 250–300 words with paragraph breaks. Tone: authentic, authoritative yet humble, value-focused. Include 3–5 relevant hashtags."
      },
      {
        title: "Twitter/X Thread Synthesizer",
        prompt: "Develop an 8–10 tweet Twitter/X thread distilling core concepts from this article: {URL or summary}. Opening tweet: surprising stat or hook. Each tweet: builds on the previous yet stands alone. Include one counterintuitive insight, cite 1–2 sources, and end with a thought-provoking question or CTA. Number tweets and suggest 1–2 spots for data visuals."
      },
      {
        title: "Reddit Post for r/YourSubreddit",
        prompt: "Craft a well-structured Reddit post for r/{subreddit}. Include:<br>1. A catchy title<br>2. Brief background or context of the topic<br>3. 3–4 bullet points highlighting main findings or questions<br>4. A direct question to spark discussion<br>Tone: friendly, inquisitive, and community-oriented."
      },
      {
        title: "Reddit Comment Reply",
        prompt: "Write a thoughtful reply to this Reddit comment: \"{comment text}\". Acknowledge the commenter’s point, add 1–2 new perspectives or resources, and end with an open-ended question to keep the thread alive. Tone: respectful, engaging, and concise."
      }
    ],
  
    "Prettify Text": [
      {
        title: "Grammar & Style Polisher",
        prompt: "Improve the clarity, grammar, and style of the following text:<br>\"{your text here}\"<br>Keep the original meaning, use active voice, and break into short paragraphs. Highlight any idioms or jargon you simplify."
      },
      {
        title: "Professional Email Refiner",
        prompt: "Refine this draft email to sound polished and professional:<br>Subject: {subject}<br>Body: \"{email body}\"<br>Ensure a friendly yet formal tone, correct grammar, and a clear call to action."
      },
      {
        title: "Bullet-List Summarizer",
        prompt: "Convert this paragraph into a concise bullet-list summary:<br>\"{long paragraph here}\"<br>Focus on 3–5 key points. Each bullet should be a single clear sentence."
      }
    ]
};

let categories = { ...defaultCategories };
let allPrompts = [];

const createElement = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
};

const overlay = createElement('div', 'ai-overlay');
const searchBox = createElement('input', 'ai-search');
searchBox.placeholder = 'Search prompts...';

const tipText = createElement('div', 'tip-text', 'Pro tip: Move with ↑ and ↓ arrow keys and press enter to apply prompt');

const resultsContainer = createElement('div', 'ai-results');

overlay.appendChild(searchBox);
overlay.appendChild(tipText);
overlay.appendChild(resultsContainer);
document.body.appendChild(overlay);

// Load custom prompts from storage
async function loadCustomPrompts() {
  const result = await browser.storage.sync.get({ customPrompts: [] });
  const customPrompts = result.customPrompts;

  // Add custom prompts to categories
  customPrompts.forEach(prompt => {
    if (!categories[prompt.category]) {
      categories[prompt.category] = [];
    }
    categories[prompt.category].push(prompt);
  });

  // Update allPrompts
  updateAllPrompts();
  renderResults();
}

function updateAllPrompts() {
  allPrompts = [];
  Object.entries(categories).forEach(([category, prompts]) => {
    prompts.forEach(p => {
      allPrompts.push({
        ...p,
        category
      });
    });
  });
  filtered = [...allPrompts];
}

// Initial load of custom prompts
loadCustomPrompts();

let filtered = [...allPrompts];
let activeIndex = 0;

const renderResults = () => {
  resultsContainer.innerHTML = '';
  if (filtered.length === 0) {
    const noResults = createElement('div', 'no-results', 'No prompts found');
    const settingsButton = createElement('button', 'ai-settings-button', 'Create Custom Prompt');
    settingsButton.addEventListener('click', () => {
      browser.runtime.sendMessage({ action: 'openSettings' });
      overlay.style.display = 'none';
    });
    resultsContainer.appendChild(noResults);
    resultsContainer.appendChild(settingsButton);
    return;
  }

  filtered.forEach((p, index) => {
    const item = createElement('div', 'ai-result' + (index === activeIndex ? ' active' : ''));
    const title = createElement('div', 'title', p.title);
    const cat = createElement('div', 'category', p.category);
    const preview = createElement('div', 'body', p.prompt.slice(0, 100) + '...');
    item.appendChild(title);
    item.appendChild(cat);
    item.appendChild(preview);
    
    // Add click handler
    item.addEventListener('click', () => {
      activeIndex = index;
      renderResults();
      insertPrompt(p.prompt);
    });
    
    resultsContainer.appendChild(item);
  });
};

const updateSearch = (q) => {
  const query = q.toLowerCase();
  filtered = allPrompts.filter(p =>
    p.title.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    p.prompt.toLowerCase().includes(query)
  );
  activeIndex = 0;
  renderResults();
};

searchBox.addEventListener('input', e => updateSearch(e.target.value));
searchBox.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') {
    activeIndex = (activeIndex + 1) % filtered.length;
    renderResults();
    scrollActiveItemIntoView();
    e.preventDefault();
  } else if (e.key === 'ArrowUp') {
    activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
    renderResults();
    scrollActiveItemIntoView();
    e.preventDefault();
  } else if (e.key === 'Enter') {
    let inputs = document.getElementsByClassName('ai-search');
    for (let input of inputs) {
      input.value = '';
    }
    insertPrompt(filtered[activeIndex].prompt);
  }
});

function scrollActiveItemIntoView() {
  const activeItem = document.getElementsByClassName('ai-result active');
  if (activeItem) {
    console.log(activeItem);
    for (item of activeItem) {
      item.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }
}

const insertPrompt = (text) => {  
  const promptInput = document.querySelector('[contenteditable="true"]');

  if (promptInput) {
    promptInput.children[0].innerHTML = text;
    promptInput.focus();
  
    const range = document.createRange();
    const selection = window.getSelection();
    
    range.selectNodeContents(promptInput.children[0]);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);

    promptInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  overlay.style.display = 'none';
};

// Listen for storage changes
browser.storage.onChanged.addListener((changes) => {
  if (changes.customPrompts) {
    loadCustomPrompts();
  }
});

document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'p') {
    overlay.style.display = 'block';
    searchBox.focus();
    updateSearch('');
    e.preventDefault();
  } else if (e.key === 'Escape') {
    overlay.style.display = 'none';
  }
});