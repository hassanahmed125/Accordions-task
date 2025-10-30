const items = document.querySelectorAll('.accordion-item');

    items.forEach(item => {
      const header = item.querySelector('.accordion-header');
      const icon = item.querySelector('.accordion-icon');

      header.addEventListener('click', () => {
        const openItem = document.querySelector('.accordion-item.active');

        // Close any open accordion
        if (openItem && openItem !== item) {
          openItem.classList.remove('active');
          openItem.querySelector('.accordion-icon').textContent = '➕';
        }

        // Toggle current
        item.classList.toggle('active');

        // Update plus/minus icon
        if (item.classList.contains('active')) {
          icon.textContent = '➖';
        } else {
          icon.textContent = '➕';
        }
      });
    });