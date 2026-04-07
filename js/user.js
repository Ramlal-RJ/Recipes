function toggleEditProfile() {
      const nameEl = document.getElementById('userName');
      const btn = document.getElementById('editProfileBtn');

      if (nameEl.isContentEditable) {
        // Save state
        nameEl.contentEditable = "false";
        nameEl.classList.remove('editing-border');
        btn.textContent = "Edit profile";
        
        // Remove empty state logic
        if(nameEl.textContent.trim() === '') {
          nameEl.textContent = 'User Name';
        }
      } else {
        // Edit state
        nameEl.contentEditable = "true";
        nameEl.classList.add('editing-border');
        nameEl.focus();
        btn.textContent = "Save profile";
        
        // Move cursor to the end
        nameEl.focus();
        const selection = window.getSelection();
        selection.selectAllChildren(nameEl);
        selection.collapseToEnd();
      }
    }

    // Allow saving by pressing Enter key
    document.getElementById('userName').addEventListener('keydown', function(event) {
      if (event.key === 'Enter') {
        event.preventDefault(); // prevent adding a line break
        toggleEditProfile();
      }
    });