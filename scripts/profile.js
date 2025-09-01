/*
 * JavaScript for Character Profile Screen
 * File: scripts/profile.js
 *
 * This script handles interactivity on the profile screen,
 * primarily the customization of Nadia's profile.
 */

$(document).on('click', '#edit-profile-btn', function() {
    const profileContainer = $(this).closest('.profile-container');
    const isEditing = profileContainer.hasClass('editing');

    if (isEditing) {
        // --- SAVE CHANGES ---

        // Get new values from the input fields
        const newBio = profileContainer.find('textarea.edit-bio').val();
        const newName = profileContainer.find('input.edit-name').val();

        // Save to Twine variables for persistence
        // (Assuming a $nadia object is created in StoryInit)
        if (State.variables.nadia) {
            State.variables.nadia.bio = newBio;
            State.variables.nadia.name = newName;
        }

        // Revert UI from input fields back to static text
        profileContainer.find('.profile-name').text(newName);
        profileContainer.find('.profile-bio').text(newBio);

        // Exit editing mode
        profileContainer.removeClass('editing');
        $(this).text('Edit Profile');

    } else {
        // --- ENTER EDITING MODE ---

        profileContainer.addClass('editing');
        $(this).text('Save Changes');

        // Make name editable
        const nameEl = profileContainer.find('.profile-name');
        const currentName = nameEl.text();
        nameEl.html(`<input type="text" class="edit-name" value="${currentName}">`);

        // Make bio editable
        const bioEl = profileContainer.find('.profile-bio');
        const currentBio = bioEl.text();
        bioEl.html(`<textarea class="edit-bio">${currentBio}</textarea>`);
    }
});

// We can add some basic styles here via JS for the editing state,
// or rely on CSS in profile.css. CSS is cleaner.
// Example of what would go in profile.css:
/*
.profile-container:not(.editing) .edit-name,
.profile-container:not(.editing) .edit-bio {
    display: none;
}

.profile-container.editing .profile-name input,
.profile-container.editing .profile-bio textarea {
    width: 100%;
    padding: 8px;
    font-size: 1em;
    border: 1px solid #ccc;
    border-radius: 4px;
    text-align: center;
}
*/
