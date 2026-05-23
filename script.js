// Mock Data
const contacts = [
    {
        id: 1,
        name: "Alice Wonderland",
        avatar: "https://i.pravatar.cc/150?u=alice",
        status: "online",
        messages: [
            { id: 1, text: "Hey! How are you?", time: "10:30 AM", type: "received", status: "read" },
            { id: 2, text: "I'm doing great, thanks for asking! You?", time: "10:32 AM", type: "sent", status: "read" },
            { id: 3, text: "All good here. Did you see the new design?", time: "10:35 AM", type: "received", status: "read" }
        ],
        unread: 1
    },
    {
        id: 2,
        name: "Bob Builder",
        avatar: "https://i.pravatar.cc/150?u=bob",
        status: "last seen today at 9:00 AM",
        messages: [
            { id: 1, text: "Can we fix it?", time: "09:00 AM", type: "received", status: "read" },
            { id: 2, text: "Yes we can!", time: "09:05 AM", type: "sent", status: "read" }
        ],
        unread: 0
    },
    {
        id: 3,
        name: "Charlie Chaplin",
        avatar: "https://i.pravatar.cc/150?u=charlie",
        status: "typing...",
        messages: [
            { id: 1, text: "Haha that was a good one!", time: "Yesterday", type: "received", status: "read" }
        ],
        unread: 0
    },
    {
        id: 4,
        name: "Design Team",
        avatar: "https://i.pravatar.cc/150?u=design",
        status: "Alice, Bob, You",
        messages: [
            { id: 1, text: "Please review the Figma file", time: "Monday", type: "received", status: "read" },
            { id: 2, text: "Looks good to me.", time: "Monday", type: "sent", status: "read" }
        ],
        unread: 5
    }
];

let activeContactId = null;

// DOM Elements
const chatListEl = document.getElementById('chatList');
const chatMessagesEl = document.getElementById('chatMessages');
const activeAvatarEl = document.getElementById('activeAvatar');
const activeContactNameEl = document.getElementById('activeContactName');
const activeContactStatusEl = document.getElementById('activeContactStatus');
const chatInputAreaEl = document.getElementById('chatInputArea');
const messageInputEl = document.getElementById('messageInput');
const sendBtnEl = document.getElementById('sendBtn');
const micBtnEl = document.getElementById('micBtn');

// Initialize App
function init() {
    renderChatList();
    setupEventListeners();
}

// Render Chat List (Sidebar)
function renderChatList() {
    chatListEl.innerHTML = '';
    
    contacts.forEach(contact => {
        const lastMessage = contact.messages.length > 0 
            ? contact.messages[contact.messages.length - 1] 
            : { text: "", time: "" };
            
        const chatItem = document.createElement('div');
        chatItem.className = `chat-item ${activeContactId === contact.id ? 'active' : ''}`;
        chatItem.onclick = () => selectContact(contact.id);
        
        chatItem.innerHTML = `
            <img src="${contact.avatar}" alt="${contact.name}" class="avatar">
            <div class="chat-item-info">
                <div class="chat-item-header">
                    <h3>${contact.name}</h3>
                    <span class="time">${lastMessage.time}</span>
                </div>
                <div class="chat-item-last-msg">
                    <p>${lastMessage.type === 'sent' ? '✓✓ ' : ''}${lastMessage.text}</p>
                    ${contact.unread > 0 ? `<div class="unread-badge">${contact.unread}</div>` : ''}
                </div>
            </div>
        `;
        
        chatListEl.appendChild(chatItem);
    });
}

// Select a Contact
function selectContact(id) {
    activeContactId = id;
    const contact = contacts.find(c => c.id === id);
    
    // Clear unread
    contact.unread = 0;
    
    // Update Header
    activeAvatarEl.src = contact.avatar;
    activeContactNameEl.textContent = contact.name;
    activeContactStatusEl.textContent = contact.status;
    
    // Show Input Area
    chatInputAreaEl.style.display = 'flex';
    
    // Update active class in sidebar
    renderChatList();
    
    // Render Messages
    renderMessages(contact.messages);
    
    // On mobile, hide sidebar (basic implementation)
    if (window.innerWidth <= 768) {
        document.querySelector('.sidebar').classList.add('hidden');
    }
}

// Render Messages in Main Chat
function renderMessages(messages) {
    chatMessagesEl.innerHTML = '';
    
    if (messages.length === 0) {
        chatMessagesEl.innerHTML = `
            <div class="empty-state">
                <i class="ri-chat-smile-3-line"></i>
                <p>Send a message to start the conversation.</p>
            </div>
        `;
        return;
    }
    
    messages.forEach(msg => {
        const msgWrapper = document.createElement('div');
        msgWrapper.className = `message-wrapper ${msg.type}`;
        
        msgWrapper.innerHTML = `
            <div class="message ${msg.type}">
                <div class="message-content">${msg.text}</div>
                <div class="message-meta">
                    <span class="message-time">${msg.time}</span>
                    ${msg.type === 'sent' ? `<i class="ri-check-double-line message-status ${msg.status === 'read' ? 'read' : ''}"></i>` : ''}
                </div>
            </div>
        `;
        
        chatMessagesEl.appendChild(msgWrapper);
    });
    
    scrollToBottom();
}

// Send a Message
function sendMessage() {
    const text = messageInputEl.value.trim();
    if (!text || !activeContactId) return;
    
    const contact = contacts.find(c => c.id === activeContactId);
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const newMessage = {
        id: Date.now(),
        text: text,
        time: timeString,
        type: 'sent',
        status: 'sent'
    };
    
    contact.messages.push(newMessage);
    
    // Re-render
    renderMessages(contact.messages);
    renderChatList();
    
    // Clear Input
    messageInputEl.value = '';
    toggleSendMicButton();
    
    // Simulate Reply
    setTimeout(() => {
        receiveMockReply(contact.id);
    }, 1500);
}

// Simulate receiving a reply
function receiveMockReply(contactId) {
    const contact = contacts.find(c => c.id === contactId);
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const replies = ["That's interesting!", "Got it.", "I'll check and get back to you.", "Sounds good!", "Haha exactly!"];
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    
    const newMessage = {
        id: Date.now(),
        text: randomReply,
        time: timeString,
        type: 'received',
        status: 'read'
    };
    
    contact.messages.push(newMessage);
    
    if (activeContactId === contactId) {
        renderMessages(contact.messages);
    } else {
        contact.unread++;
    }
    
    renderChatList();
}

// Helpers
function scrollToBottom() {
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

function toggleSendMicButton() {
    if (messageInputEl.value.trim().length > 0) {
        sendBtnEl.style.display = 'flex';
        micBtnEl.style.display = 'none';
    } else {
        sendBtnEl.style.display = 'none';
        micBtnEl.style.display = 'flex';
    }
}

// Setup Event Listeners
function setupEventListeners() {
    messageInputEl.addEventListener('input', toggleSendMicButton);
    
    messageInputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    sendBtnEl.addEventListener('click', sendMessage);
    
    // Mobile: Show sidebar when back button pressed (for future implementation)
    // Could add a back button in chat header for mobile view
}

// Run
init();
