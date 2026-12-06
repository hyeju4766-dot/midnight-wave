// 카운트다운 (메인 페이지에서만 사용)
// index.html의 id="days", "hours", "minutes", "seconds" 칸을 찾아서 남은 시간을 넣는다.
// HTML을 다 읽은 뒤에 실행되도록 script 태그를 body 맨 끝에 두었다.

const festival = new Date('2027-07-30T18:00:00+09:00');   // 페스티벌 시작 시각 (한국 시간)

function updateCountdown() {
  const diff = festival - new Date();   // 시작 시각 - 지금 시각 = 남은 시간 (밀리초 단위, 1초 = 1000밀리초)

  // 밀리초를 하루, 1시간, 1분, 1초의 길이로 나눠서 일·시·분·초를 구한다
  // Math.floor는 소수점 아래를 버림, % 24는 24로 나눈 나머지 (하루를 넘는 시간은 days에 들어가므로)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const seconds = Math.floor(diff / 1000) % 60;

  // id로 칸을 찾아서 글자(textContent)를 계산한 숫자로 바꾼다
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

updateCountdown();                     // 페이지가 열리자마자 한 번 실행
setInterval(updateCountdown, 1000);    // 그다음부터 1000밀리초(1초)마다 다시 실행
