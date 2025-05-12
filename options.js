// Default prompts that come with the extension
const defaultPrompts = {
    "Development": [
        {
            title: "Standard Code Generation",
            prompt: "I need to implement [specific functionality] in [programming language].\nKey requirements:\n1. [Requirement 1]\n2. [Requirement 2]\n3. [Requirement 3]\nPlease consider:\n- Error handling\n- Edge cases\n- Performance optimization\n- Best practices for [language/framework]\nPlease do not unnecessarily remove any comments or code.\nGenerate the code with clear comments explaining the logic."
        }
        // ... other default prompts can be added here
    ]
};

// Maximum number of custom prompts for free users
const MAX_FREE_PROMPTS = 5;

// Initialize the UI
document.addEventListener('DOMContentLoaded', async () => {
    await loadPrompts();
    document.getElementById('addPrompt').addEventListener('click', () => addNewPrompt());
});

// Load prompts from storage
async function loadPrompts() {
    const result = await browser.storage.sync.get({
        customPrompts: [],
        isPremium: false
    });

    const promptList = document.getElementById('promptList');
    promptList.innerHTML = '';

    result.customPrompts.forEach((prompt, index) => {
        promptList.appendChild(createPromptElement(prompt, index));
    });

    // Show/hide premium notice
    const premiumNotice = document.getElementById('premiumNotice');
    if (!result.isPremium && result.customPrompts.length >= MAX_FREE_PROMPTS) {
        premiumNotice.style.display = 'block';
        document.getElementById('addPrompt').disabled = true;
    } else {
        premiumNotice.style.display = 'none';
        document.getElementById('addPrompt').disabled = false;
    }
}

// Create a new prompt element
function createPromptElement(prompt, index) {
    const div = document.createElement('div');
    div.className = 'prompt-item';
    div.innerHTML = `
        <input type="text" class="prompt-title" value="${escapeHtml(prompt.title)}" placeholder="Prompt Title">
        <textarea class="prompt-content" placeholder="Prompt Content">${escapeHtml(prompt.prompt)}</textarea>
        <select class="prompt-category">
            ${Object.keys(defaultPrompts).map(cat => 
                `<option value="${cat}" ${prompt.category === cat ? 'selected' : ''}>${cat}</option>`
            ).join('')}
        </select>
        <div class="prompt-controls">
            <button class="save">Save Changes</button>
            <button class="delete">Delete</button>
        </div>
    `;

    // Add event listeners
    div.querySelector('.save').addEventListener('click', () => savePrompt(index, div));
    div.querySelector('.delete').addEventListener('click', () => deletePrompt(index));

    return div;
}

// Add a new prompt
async function addNewPrompt() {
    const result = await browser.storage.sync.get({
        customPrompts: [],
        isPremium: false
    });

    if (!result.isPremium && result.customPrompts.length >= MAX_FREE_PROMPTS) {
        document.getElementById('premiumNotice').style.display = 'block';
        return;
    }

    const newPrompt = {
        title: '',
        prompt: '',
        category: Object.keys(defaultPrompts)[0]
    };

    result.customPrompts.push(newPrompt);
    await browser.storage.sync.set({ customPrompts: result.customPrompts });
    await loadPrompts();
}

// Save changes to a prompt
async function savePrompt(index, element) {
    const result = await browser.storage.sync.get({ customPrompts: [] });
    const customPrompts = result.customPrompts;

    customPrompts[index] = {
        title: element.querySelector('.prompt-title').value,
        prompt: element.querySelector('.prompt-content').value,
        category: element.querySelector('.prompt-category').value
    };

    await browser.storage.sync.set({ customPrompts });
    showSaveStatus();
}

// Delete a prompt
async function deletePrompt(index) {
    if (!confirm('Are you sure you want to delete this prompt?')) return;

    const result = await browser.storage.sync.get({ customPrompts: [] });
    const customPrompts = result.customPrompts;
    
    customPrompts.splice(index, 1);
    await browser.storage.sync.set({ customPrompts });
    await loadPrompts();
}

// Show save status message
function showSaveStatus() {
    const status = document.getElementById('saveStatus');
    status.style.display = 'block';
    setTimeout(() => {
        status.style.display = 'none';
    }, 2000);
}

// Helper function to escape HTML
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
