/*
 * Chat System JavaScript
 * File: scripts/chat.js
 *
 * This script provides a global 'Chat' object to manage the display
 * of conversations in a messenger-style interface.
 */

window.Chat = {
    /**
     * Initializes or clears the chat screen for a new conversation.
     * @param {object} config - Configuration for the chat header.
     * @param {object} config.character - Character details { avatar, name, badge }.
     * @param {string} config.backPassage - The passage to navigate to via the back arrow.
     */
    setup: function(config) {
        // Ensure the container elements exist. This allows any passage with the right
        // class to become a chat screen.
        if ($('.chat-container').length === 0) {
            console.error("Chat Error: The required '.chat-container' element is missing from the passage.");
            return;
        }

        const headerContent = `
            <img src="assets/icons/back_arrow.png" class="back-arrow" data-passage="${config.backPassage || 'Home'}">
            <img src="${config.character.avatar}" class="avatar">
            <span class="name">${config.character.name}</span>
            ${config.character.badge ? `<img src="${config.character.badge}" class="badge">` : ''}
        `;

        $('.chat-header').html(headerContent);
        $('.message-list').empty();
        $('.choices-container').empty().hide();
    },

    /**
     * Adds a message to the message list.
     * @param {string} characterName - The name of the character sending the message (or "Nadia" for player).
     * @param {string} text - The message content.
     * @param {string} type - 'incoming' or 'outgoing'.
     * @param {number} [delay=0] - Time in milliseconds to wait before showing the message.
     */
    addMessage: function(characterName, text, type, delay = 0) {
        setTimeout(() => {
            const messageEl = $(`<div class="message-bubble ${type}">${text}</div>`);
            $('.message-list').append(messageEl);
            // Automatically scroll to the newest message.
            $('.message-list').scrollTop($('.message-list')[0].scrollHeight);
        }, delay);
    },

    /**
     * Shows a typing indicator, then removes it after a set duration.
     * @param {number} [duration=2000] - How long the typing indicator should be visible.
     * @param {number} [delay=0] - Time to wait before showing the indicator.
     */
    showTyping: function(duration = 2000, delay = 0) {
        setTimeout(() => {
            const typingEl = $(`
                <div class="message-bubble incoming typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            `);
            $('.message-list').append(typingEl);
            $('.message-list').scrollTop($('.message-list')[0].scrollHeight);

            // Remove the indicator after the specified duration.
            setTimeout(() => {
                // A fade-out animation could be added here for smoothness.
                typingEl.remove();
            }, duration);
        }, delay);
    },

    /**
     * Renders a list of choices for the player.
     * @param {Array<object>} choices - An array of choice objects [{ text, passage }].
     * @param {number} [delay=0] - Time to wait before showing the choices.
     */
    renderChoices: function(choices, delay = 0) {
        setTimeout(() => {
            const choicesContainer = $('.choices-container');
            choicesContainer.empty();

            choices.forEach(choice => {
                // Use SugarCube's built-in wiki parser to create a functional link.
                // This is safer and more integrated than building the link manually.
                const linkEl = $(document.createElement('span')).wiki(`<<link "${choice.text}" "${choice.passage}">><</link>>`);
                choicesContainer.append(linkEl);
            });

            choicesContainer.show();
        }, delay);
    }
};

// Make the Chat object available in the Twine story context for easier access.
// This allows calling `Chat.setup()` instead of `window.Chat.setup()`.
$(document).on(':storyready', function() {
    State.variables.Chat = window.Chat;
});
