
const talks = {{TALKS_JSON}};

document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule-container');
  const categorySearch = document.getElementById('category-search');

  const renderSchedule = (filter = '') => {
    scheduleContainer.innerHTML = '';
    let currentTime = new Date('2025-01-01T10:00:00');

    const formatTime = (date) => {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    talks
      .filter(talk => {
        if (!filter) return true;
        return talk.category.some(c => c.toLowerCase().includes(filter.toLowerCase()));
      })
      .forEach((talk, index) => {
        const startTime = new Date(currentTime);
        const endTime = new Date(startTime.getTime() + talk.duration * 60000);

        const talkElement = document.createElement('div');
        talkElement.classList.add('talk');

        talkElement.innerHTML = `
          <div class=\"time\">${formatTime(startTime)} - ${formatTime(endTime)}</div>
          <h2>${talk.title}</h2>
          <div class=\"speakers\">By: ${talk.speakers.join(', ')}</div>
          <p>${talk.description}</p>
          <div class=\"category\">
            ${talk.category.map(c => `<span>${c}</span>`).join('')}
          </div>
        `;

        scheduleContainer.appendChild(talkElement);

        currentTime = new Date(endTime.getTime() + 10 * 60000); // 10 minute break

        if (index === 2) { // Lunch break after the 3rd talk
          const lunchBreakElement = document.createElement('div');
          lunchBreakElement.classList.add('break');
          lunchBreakElement.textContent = 'Lunch Break (1 hour)';
          scheduleContainer.appendChild(lunchBreakElement);
          currentTime = new Date(currentTime.getTime() + 60 * 60000); // 1 hour lunch break
        }
      });
  };

  categorySearch.addEventListener('input', (e) => {
    renderSchedule(e.target.value);
  });

  renderSchedule();
});
