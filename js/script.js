// 카운트다운: 페스티벌까지 남은 시간을 1초마다 다시 계산해서 보여 준다

const festival = new Date('2027-07-30T18:00:00+09:00');   // 페스티벌 시작 시각

function updateCountdown() {
  const diff = festival - new Date();                     // 남은 시간 (밀리초)

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const seconds = Math.floor(diff / 1000) % 60;

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

updateCountdown();                     // 처음 한 번 실행
setInterval(updateCountdown, 1000);    // 1초마다 다시 실행
