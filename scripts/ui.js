/*
 * Core UI JavaScript
 * File: scripts/ui.js
 *
 * This file handles global UI interactions, such as custom navigation
 * and dynamic effects.
 */

// We wait for the document to be ready to ensure all elements are loaded.
$(document).ready(function() {

    // A single, delegated event handler for all navigation clicks.
    // This looks for clicks on any element with a `data-passage` attribute.
    $(document).on('click', '[data-passage]', function() {
        const passageName = $(this).data('passage');

        if (passageName && passageName.trim() !== '') {
            // Check if the SugarCube Engine is available
            if (window.Engine && typeof window.Engine.play === 'function') {

                // Play a subtle vibration sound effect on interaction, as per the design docs.
                // We check if the audio macro exists to prevent errors.
                if (window.Macro && Macro.get('audio')) {
                    Macro.get('audio').run('vibrate.mp3', 'play');
                }

                // Navigate to the specified passage.
                Engine.play(passageName);

            } else {
                console.error('SugarCube Engine is not available to navigate to passage:', passageName);
            }
        }
    });

});
