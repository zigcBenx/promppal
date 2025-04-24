const categories = {
    "Social Media Posting": [
      {
        title: "LinkedIn Viral Post",
        prompt: "Write a viral LinkedIn post that talks about the unexpected lessons I learned while building {project or idea}. Keep it authentic and story-driven."
      },
      {
        title: "Tweet Thread Generator",
        prompt: "Create a Twitter thread summarizing this article: {URL or summary}. Hook the reader from the first tweet."
      }
    ],
    "Python Programming": [
      {
        title: "Script Generator",
        prompt: "Write a Python script that performs {task} using clean code principles and comments."
      },
      {
        title: "Code Refactor",
        prompt: "Refactor the following Python function to improve performance and readability: {code}"
      }
    ],
    "Web Development": [
      {
        title: "Debugging Help",
        prompt: "I'm having this issue in my web app: {describe bug}. Help me debug it."
      },
      {
        title: "HTML Layout",
        prompt: "Generate a modern responsive HTML/CSS layout for a {portfolio/blog/shop} website."
      }
    ],
    "Pickup Line Helpers": [
      {
        title: "Nerdy Opener",
        prompt: "Give me a clever nerdy pickup line about {science topic}."
      },
      {
        title: "Dating Bio",
        prompt: "Write a witty dating app bio for someone who loves {interests}."
      }
    ]
  };
  
  const createElement = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  
  const overlay = createElement('div', 'ai-overlay');
  const searchBox = createElement('input', 'ai-search');
  searchBox.placeholder = 'Search prompts...';
  
  const resultsContainer = createElement('div', 'ai-results');
  
  overlay.appendChild(searchBox);
  overlay.appendChild(resultsContainer);
  document.body.appendChild(overlay);
  
  let allPrompts = [];
  Object.entries(categories).forEach(([category, prompts]) => {
    prompts.forEach(p => {
      allPrompts.push({
        ...p,
        category
      });
    });
  });
  
  let filtered = [...allPrompts];
  let activeIndex = 0;
  
  const renderResults = () => {
    resultsContainer.innerHTML = '';
    filtered.forEach((p, index) => {
      const item = createElement('div', 'ai-result' + (index === activeIndex ? ' active' : ''));
      const title = createElement('div', 'title', p.title);
      const cat = createElement('div', 'category', p.category);
      const preview = createElement('div', 'body', p.prompt.slice(0, 100) + '...');
      item.appendChild(title);
      item.appendChild(cat);
      item.appendChild(preview);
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
      e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
      renderResults();
      e.preventDefault();
    } else if (e.key === 'Enter') {
      insertPrompt(filtered[activeIndex].prompt);
    }
  });
  
  const insertPrompt = (text) => {
    // ChatGPT input
    const chatgptInput = document.querySelector('textarea');
    if (chatgptInput) {
      chatgptInput.value = text;
      chatgptInput.focus();
      chatgptInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  
    // Claude input
    const claudeInput = document.querySelector('textarea');
    if (claudeInput) {
      claudeInput.value = text;
      claudeInput.focus();
      claudeInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  
    overlay.style.display = 'none';
  };
  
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
  