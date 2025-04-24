const categories = {
    "Social Media Content Strategy": [
      {
        title: "LinkedIn Thought Leadership Post",
        prompt: "Create a professional LinkedIn post that shares valuable insights from my experience building {project or idea}. The post should follow a narrative structure with a compelling hook, 2-3 key lessons learned, practical takeaways for my network, and a thoughtful question to encourage engagement. Target length: 250-300 words with appropriate paragraph breaks. Tone should be authentic, authoritative but humble, and focused on providing value rather than self-promotion. Include 3-5 relevant hashtags."
      },
      {
        title: "Twitter/X Thread Synthesizer",
        prompt: "Develop a comprehensive Twitter/X thread (8-10 tweets) that distills the core concepts from this article: {URL or summary}. The opening tweet should present a compelling hook or surprising statistic to drive engagement. Each subsequent tweet should build on the previous one while maintaining standalone value. Include one counterintuitive insight, cite 1-2 credible sources, and end with a thought-provoking question or call to action. Format for readability with appropriate numbering and connectors between tweets. If applicable, suggest 1-2 places where relevant data visualizations could enhance the thread."
      }
    ],
    "Python Development & Data Science": [
      {
        title: "Production-Ready Script Generator",
        prompt: "Develop a professional Python script that accomplishes {task} following industry best practices. The code should include: 1) Comprehensive docstrings in NumPy or Google format, 2) Proper error handling with specific exception types, 3) Type hints for function parameters and return values, 4) Logging implementation, 5) Command-line interface using argparse or click, 6) Unit tests for core functionality, and 7) Modular design with clearly separated concerns. The script should be compatible with Python 3.8+ and follow PEP 8 style guidelines. Include comments explaining any complex algorithms or design decisions, and provide example usage scenarios."
      },
      {
        title: "Code Optimization & Refactoring Analysis",
        prompt: "Analyze and refactor the following Python function to significantly improve both performance and readability: {code}. Provide a detailed breakdown of the issues in the original code including: 1) Performance bottlenecks with Big O analysis, 2) Readability concerns, 3) Potential bugs or edge cases. Then deliver a refactored version with: 1) Optimized algorithm(s), 2) Proper variable naming, 3) Effective use of Python's built-in functions and libraries, 4) Type hints, and 5) Comprehensive docstrings. Include before/after performance comparisons with example inputs of varying sizes, and explain the reasoning behind each significant change."
      }
    ],
    "Web Development & Architecture": [
      {
        title: "Systematic Debugging Framework",
        prompt: "I'm encountering this\n issue in my web application: {describe bug with environment details, expected behavior, actual behavior, and any error messages}. Please help me troubleshoot using a systematic approach. First, analyze the potential root causes categorized by frontend, backend, database, and network layers. Then, provide a step-by-step debugging methodology including: 1) Specific console commands or code snippets to diagnose the issue, 2) Logging strategies to isolate the problem, 3) Common pitfalls related to this type of bug, and 4) A verification process to confirm the fix. Additionally, suggest preventative measures I could implement to avoid similar issues in the future."
      },
      {
        title: "Responsive Component Architecture",
        prompt: "Design a modern, responsive, and accessible layout for a {portfolio/blog/shop} website that follows current industry best practices. The design should include: 1) Semantic HTML5 structure with proper ARIA attributes, 2) CSS organization using either BEM methodology or a CSS-in-JS approach, 3) Responsive breakpoints for mobile, tablet, and desktop with appropriate media queries, 4) Performance optimizations for Core Web Vitals, 5) Dark/light mode toggle functionality, and 6) Smooth loading transitions. Provide the complete code implementation with comments explaining your architectural decisions, accessibility considerations, and any third-party libraries you would recommend integrating. The solution should achieve a perfect Lighthouse score for accessibility and best practices."
      }
    ],
    "Interpersonal Communication": [
      {
        title: "Intellectual Conversation Starter",
        prompt: "Craft a sophisticated, intellectually engaging conversation opener that references {science topic} in a witty yet thoughtful way. The opener should demonstrate genuine knowledge of the subject matter, contain a subtle element of humor that showcases intelligence rather than forced cleverness, and naturally invite a response from someone with either familiarity or curiosity about the topic. Include a follow-up question that could deepen the conversation regardless of the recipient's expertise level. The tone should be warm, authentic, and designed to establish an intellectual connection rather than appearing rehearsed or overly forward."
      },
      {
        title: "Personal Brand Narrative",
        prompt: "Develop a compelling, authentic personal biography for a dating profile that effectively communicates the essence of someone passionate about {interests - provide 2-3 specific interests}. The narrative should be 150-200 words with a balanced structure that includes: 1) A memorable opening line that captures attention, 2) A brief professional snapshot without resume-style listing, 3) Genuine insights into values and character through specific examples, 4) Thoughtful mentions of the listed interests with one unexpected connection between them, 5) A subtle hint at relationship expectations, and 6) A conversation-starting closing line. The tone should convey confidence without arrogance, intelligence without pretension, and uniqueness without eccentricity. Incorporate natural humor that reflects authentic personality rather than generic jokes."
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
        let inputs = document.getElementsByClassName('ai-search');
        for (let input of inputs) {
            input.value = '';
        }
        insertPrompt(filtered[activeIndex].prompt);
    }
  });
  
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
  