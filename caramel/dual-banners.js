
document.addEventListener('DOMContentLoaded', function() {

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 2);
  endDate.setHours(12, 45, 0, 0); 

  function updateTimer() {
    const now = new Date();
    const timeLeft = endDate - now;

    if (timeLeft > 0) {
      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

      // Update display
      const timerItems = document.querySelectorAll('.timer-item');
      
      if (timerItems.length >= 3) {
        timerItems[0].querySelector('.timer-value').textContent = days.toString().padStart(2, '0');
        timerItems[1].querySelector('.timer-value').textContent = hours.toString().padStart(2, '0');
        timerItems[2].querySelector('.timer-value').textContent = minutes.toString().padStart(2, '0');
      }
    }
  }


  updateTimer();
  setInterval(updateTimer, 60000);
});